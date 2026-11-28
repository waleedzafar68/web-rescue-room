// The guard chain before any spend (PLAN "Rate limits and the spend cap"): URL normalisation,
// the per-URL result cache, the per-IP daily limit on live runs, the global daily cap on AI runs,
// the budget-exhausted flag, and RECORDED_ONLY mode.
//
// Storage: Upstash Redis when UPSTASH_REDIS_REST_URL and UPSTASH_REDIS_REST_TOKEN are set.
// Otherwise an in-memory fallback. shortcut: the fallback is per warm serverless instance and
// resets on cold start, so it is not a real daily cap; configure Upstash before unattended judging.

import { createHash } from "node:crypto";
import { isIP } from "node:net";
import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";
import { type RunMode, type StreamEvent, TURNSTILE_ACTION } from "./contracts";
import { assertFetchableUrl, SafeFetchError } from "./safeFetch";

// Live runs (with or without AI) one visitor may start per day.
export const LIVE_RUNS_PER_IP_PER_DAY = 3;
// shortcut: AI runs per day across all visitors, the plan's "weekly budget / 7 / cost per run";
// sized for an unknown gateway budget. Re-size once the gateway's budget is known, then redeploy.
export const AI_RUNS_PER_DAY = 40;
const CACHE_TTL_LIVE_S = 24 * 3600;
const CACHE_TTL_CODE_ONLY_S = 3600;
const BUDGET_FLAG_TTL_S = 3600;
const MAX_CACHED_BYTES = 900_000; // Upstash free tier caps a request at 1 MB

// ---------------------------------------------------------------------------------------------
// URLs
// ---------------------------------------------------------------------------------------------

export type NormalisedUrl = { ok: true; url: string; host: string } | { ok: false; reason: string };

// Accept what a visitor types ("example.com", "https://Example.com/about#team"); return a
// canonical absolute URL or a plain-language reason. The same static rules run again on every
// fetch and redirect hop inside safeFetch.
export function normalizeUrl(input: unknown): NormalisedUrl {
  if (typeof input !== "string" || !input.trim()) return { ok: false, reason: "Enter a website address." };
  const raw = input.trim();
  if (raw.length > 2048) return { ok: false, reason: "That address is too long." };
  // "example.com:443/x" has no scheme; "javascript:..." and "ftp://..." do (and are then refused).
  const hasScheme = /^[a-z][a-z0-9+.-]*:\/\//i.test(raw) || /^(javascript|data|file|mailto|about|blob|vbscript):/i.test(raw);
  const withScheme = hasScheme ? raw : `https://${raw}`;
  try {
    const url = assertFetchableUrl(withScheme);
    url.hash = "";
    if ((url.protocol === "https:" && url.port === "443") || (url.protocol === "http:" && url.port === "80")) url.port = "";
    return { ok: true, url: url.href, host: url.hostname };
  } catch (err) {
    return { ok: false, reason: err instanceof SafeFetchError ? err.message : "That is not a valid web address." };
  }
}

function siteHost(u: string | URL): string {
  return new URL(String(u)).hostname.toLowerCase().replace(/\.$/, "").replace(/^www\./, "");
}

// Same site for the plan's purposes: the same host, ignoring a leading "www." and the scheme.
// A redirect anywhere else makes the page unreachable.
export function sameSite(a: string | URL, b: string | URL): boolean {
  try {
    return siteHost(a) === siteHost(b);
  } catch {
    return false;
  }
}

// The visitor's IP as Vercel reports it. One IPv6 subscriber usually holds a whole /64, so an
// IPv6 visitor is counted by its /64; otherwise rotating addresses would bypass the per-IP limit.
export function clientIp(req: Request): string {
  const ip = req.headers.get("x-real-ip") ?? req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (isIP(ip) !== 6 || ip.includes(".")) return ip;
  const [head, tail] = ip.toLowerCase().split("::");
  const h = head ? head.split(":") : [];
  const t = tail ? tail.split(":") : [];
  const full = tail === undefined ? h : [...h, ...Array<string>(8 - h.length - t.length).fill("0"), ...t];
  return `${full.slice(0, 4).map((g) => parseInt(g, 16).toString(16)).join(":")}::/64`;
}

export function recordedOnly(): boolean {
  return /^(1|true|yes)$/i.test(process.env.RECORDED_ONLY?.trim() ?? "");
}

// ---------------------------------------------------------------------------------------------
// Cloudflare Turnstile: bots must pass a challenge before a live audit. On only when both keys are set.
// ---------------------------------------------------------------------------------------------

const SITEVERIFY_URL = "https://challenges.cloudflare.com/turnstile/v0/siteverify";
const TOKEN_SEEN_TTL_S = 300; // a Turnstile token is valid for 300 s

export function turnstileSecret(): string | null {
  const secret = process.env.TURNSTILE_SECRET_KEY?.trim();
  return secret && process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY?.trim() ? secret : null;
}

// Verifies a Turnstile token with Cloudflare. Fails closed: a missing token, a network error, a
// timeout or an unreadable reply all count as not verified. The solved hostname is enforced by the
// widget's hostname list in the Cloudflare dashboard, not here: the request's Host is caller-set.
export async function verifyTurnstile(secret: string, token: unknown, ip: string): Promise<boolean> {
  if (typeof token !== "string" || !token || token.length > 2048) return false;
  const form = new URLSearchParams({ secret, response: token });
  if (ip !== "unknown" && !ip.endsWith("/64")) form.set("remoteip", ip); // optional; an IPv6 /64 is not an address
  try {
    const res = await fetch(SITEVERIFY_URL, { method: "POST", body: form, signal: AbortSignal.timeout(5000) });
    const j = (await res.json()) as { success?: unknown; action?: unknown };
    if (j.success !== true) return false;
    // Cloudflare's dummy test secrets answer with an empty action; accept them outside production only.
    const testSecret = /^[123]x0+AA$/.test(secret) && process.env.NODE_ENV !== "production";
    if (!testSecret && j.action !== TURNSTILE_ACTION) return false;
    return await firstUseOf(token);
  } catch (err) {
    console.warn(`[guard] Turnstile verification failed (${(err as Error).name})`);
    return false;
  }
}

// Cloudflare's own reuse detection is eventually consistent, so closely spaced replays of one
// token can each pass siteverify. Record each verified token once; a second use is refused.
async function firstUseOf(token: string): Promise<boolean> {
  const key = `wrr:ts:${createHash("sha256").update(token).digest("hex")}`;
  const r = getRedis();
  if (r) {
    try {
      return (await r.set(key, "1", { nx: true, ex: TOKEN_SEEN_TTL_S })) !== null;
    } catch (err) {
      console.warn(`[guard] token store failed (${(err as Error).name}); using memory`);
    }
  }
  const now = Date.now();
  if (memTokens.size >= 1000) for (const [k, exp] of memTokens) if (exp <= now) memTokens.delete(k);
  if ((memTokens.get(key) ?? 0) > now) return false;
  memTokens.set(key, now + TOKEN_SEEN_TTL_S * 1000);
  return true;
}

// ---------------------------------------------------------------------------------------------
// Storage: Upstash or in-memory
// ---------------------------------------------------------------------------------------------

let redis: Redis | null | undefined;
function getRedis(): Redis | null {
  if (redis === undefined) {
    const url = process.env.UPSTASH_REDIS_REST_URL?.trim();
    const token = process.env.UPSTASH_REDIS_REST_TOKEN?.trim();
    redis = url && token ? new Redis({ url, token }) : null;
  }
  return redis;
}

const memCounters = new Map<string, { n: number; resetAt: number }>();
const memCache = new Map<string, { expires: number; value: string }>();
const memTokens = new Map<string, number>(); // seen Turnstile token hash -> expiry ms
let memBudgetFlagUntil = 0;

function memTake(key: string, limit: number): boolean {
  const now = Date.now();
  const c = memCounters.get(key);
  if (!c || c.resetAt <= now) {
    memCounters.set(key, { n: 1, resetAt: now + 86_400_000 });
    return true;
  }
  if (c.n >= limit) return false;
  c.n++;
  return true;
}

let limiters: { ip: Ratelimit; ai: Ratelimit } | null = null;
function getLimiters(r: Redis) {
  limiters ??= {
    ip: new Ratelimit({ redis: r, limiter: Ratelimit.fixedWindow(LIVE_RUNS_PER_IP_PER_DAY, "1 d"), prefix: "wrr:ip" }),
    ai: new Ratelimit({ redis: r, limiter: Ratelimit.fixedWindow(AI_RUNS_PER_DAY, "1 d"), prefix: "wrr:ai" }),
  };
  return limiters;
}

// Consume one of this visitor's live runs for today. False when used up.
export async function takeLiveRun(ip: string): Promise<boolean> {
  const r = getRedis();
  if (r) {
    try {
      return (await getLimiters(r).ip.limit(ip)).success;
    } catch (err) {
      console.warn(`[guard] rate limit store failed (${(err as Error).name}); using memory`);
    }
  }
  return memTake(`ip:${ip}`, LIVE_RUNS_PER_IP_PER_DAY);
}

// Consume one AI run from today's global cap. False when the cap is reached.
export async function takeAiRun(): Promise<boolean> {
  const r = getRedis();
  if (r) {
    try {
      return (await getLimiters(r).ai.limit("global")).success;
    } catch (err) {
      console.warn(`[guard] AI cap store failed (${(err as Error).name}); using memory`);
    }
  }
  return memTake("ai:global", AI_RUNS_PER_DAY);
}

const BUDGET_KEY = "wrr:flag:budget";

// Stop the AI path this many dollars before the gateway's hard cap, so no run is cut off midway.
const SPEND_RESERVE_USD = 1;
const SPEND_CHECK_TTL_MS = 5 * 60_000;
let spendCheck: { at: number; low: boolean } | null = null;

// Reads live spend from LiteLLM's /key/info. Unknown spend (no key, gateway down) does not block.
async function spendNearCap(): Promise<boolean> {
  if (spendCheck && Date.now() - spendCheck.at < SPEND_CHECK_TTL_MS) return spendCheck.low;
  const base = process.env.LITELLM_BASE_URL?.trim().replace(/\/+$/, "").replace(/\/v1$/, "");
  const key = process.env.LITELLM_API_KEY?.trim();
  if (!base || !key) return false;
  let low = false;
  try {
    const res = await fetch(`${base}/key/info`, { headers: { authorization: `Bearer ${key}` }, signal: AbortSignal.timeout(5000) });
    const j = (await res.json()) as { info?: { spend?: number; max_budget?: number | null } };
    const { spend, max_budget } = j.info ?? {};
    low = typeof spend === "number" && typeof max_budget === "number" && spend >= max_budget - SPEND_RESERVE_USD;
  } catch {
    /* unknown spend: the gateway's own budget_exceeded flag still applies */
  }
  spendCheck = { at: Date.now(), low };
  return low;
}

export async function budgetExhausted(): Promise<boolean> {
  if (await spendNearCap()) return true;
  const r = getRedis();
  if (r) {
    try {
      return (await r.get(BUDGET_KEY)) !== null;
    } catch {
      /* fall through */
    }
  }
  return memBudgetFlagUntil > Date.now();
}

// Set when the gateway says budget_exceeded, so later visitors skip the AI path for an hour.
export async function flagBudgetExhausted(): Promise<void> {
  memBudgetFlagUntil = Date.now() + BUDGET_FLAG_TTL_S * 1000;
  const r = getRedis();
  if (r) await r.set(BUDGET_KEY, "1", { ex: BUDGET_FLAG_TTL_S }).catch(() => undefined);
}

// ---------------------------------------------------------------------------------------------
// Per-URL result cache: the same URL shows the same result for the cache lifetime
// ---------------------------------------------------------------------------------------------

export interface CachedRun {
  at: string; // ISO time of the original run
  mode: RunMode;
  events: StreamEvent[];
}

function cacheKey(url: string): string {
  return `wrr:run:v1:${createHash("sha256").update(url).digest("hex")}`;
}

export async function readCache(url: string): Promise<CachedRun | null> {
  const key = cacheKey(url);
  const r = getRedis();
  if (r) {
    try {
      const v = await r.get<CachedRun | string>(key);
      if (v) return typeof v === "string" ? (JSON.parse(v) as CachedRun) : v;
      return null;
    } catch {
      /* fall through */
    }
  }
  const m = memCache.get(key);
  if (!m || m.expires <= Date.now()) return null;
  return JSON.parse(m.value) as CachedRun;
}

// Cache a finished run: a day for live runs, an hour for code-only ones so a later AI run can
// replace them. Runs over the size limit are not cached.
export async function writeCache(url: string, run: CachedRun): Promise<void> {
  const value = JSON.stringify(run);
  if (value.length > MAX_CACHED_BYTES) return;
  const ttl = run.mode === "live" ? CACHE_TTL_LIVE_S : CACHE_TTL_CODE_ONLY_S;
  const key = cacheKey(url);
  const r = getRedis();
  if (r) {
    try {
      await r.set(key, value, { ex: ttl });
      return;
    } catch {
      /* fall through */
    }
  }
  if (memCache.size >= 50) memCache.delete(memCache.keys().next().value as string);
  memCache.set(key, { expires: Date.now() + ttl * 1000, value });
}
