// Mozilla HTTP Observatory's scoring method, reimplemented over headers the page fetch already has.
// Modifiers re-typed from MDN's published recommendation matrix
// (https://observatory-api.mdn.mozilla.net/api/v2/recommendation_matrix, read 28 November 2026) and
// the method on https://developer.mozilla.org/en-US/observatory/docs/tests_and_scoring: start at
// 100, deduct penalties, add bonuses only when the result is 90 or more, minimum 0. The parsers are
// this app's own; no Observatory source is copied (it is MPL-2.0). MDN calls the numbers
// "essentially arbitrary". COOP and COEP appear in the matrix but not in the 145-point maximum, so
// they are shown and not scored.

export type TestState = "pass" | "fail" | "partial" | "untested";

export interface TestResult {
  test: string; // Observatory test name, e.g. "content-security-policy"
  code: string; // Observatory result name, e.g. "csp-not-implemented"
  modifier: number;
  state: TestState;
}

const r = (test: string, code: string, modifier: number, state?: TestState): TestResult => ({
  test,
  code,
  modifier,
  state: state ?? (modifier < 0 ? "fail" : "pass"),
});

// ---- Content-Security-Policy -----------------------------------------------------------------

export interface CspPolicy {
  directives: Record<string, string[]>;
  duplicates: boolean;
}

export function parseCsp(value: string): CspPolicy[] {
  // Several CSP headers arrive joined with ", "; each is enforced on its own.
  return value
    .split(",")
    .map((policy) => {
      const directives: Record<string, string[]> = {};
      let duplicates = false;
      for (const part of policy.split(";")) {
        const [name, ...tokens] = part.trim().split(/\s+/).filter(Boolean);
        if (!name) continue;
        const key = name.toLowerCase();
        if (key in directives) duplicates = true;
        else directives[key] = tokens.map((t) => (t.startsWith("'") ? t.toLowerCase() : t));
      }
      return { directives, duplicates };
    })
    .filter((p) => Object.keys(p.directives).length > 0);
}

const BROAD = new Set(["*", "http:", "https:", "data:", "blob:", "filesystem:"]);
const isBroad = (t: string) => BROAD.has(t.toLowerCase()) || t === "http://*" || t === "https://*";
const isHttpSource = (t: string) => /^http:/i.test(t); // "http:" or "http://host"

function evalPolicy(p: CspPolicy): TestResult {
  const T = "content-security-policy";
  const src = (name: string) => p.directives[name] ?? p.directives["default-src"];
  const script = src("script-src");
  const object = src("object-src");
  const strictDynamic = script?.includes("'strict-dynamic'") ?? false;
  const nonceOrHash = script?.some((t) => /^'(nonce-|sha256-|sha384-|sha512-)/.test(t)) ?? false;
  // A nonce, hash or strict-dynamic makes browsers ignore 'unsafe-inline' (and host sources).
  const scriptUnsafe =
    !script ||
    (script.includes("'unsafe-inline'") && !nonceOrHash && !strictDynamic) ||
    script.some((t) => t.toLowerCase() === "data:") ||
    (!strictDynamic && script.some(isBroad));
  const objectUnsafe = !object || (!object.includes("'none'") && object.some(isBroad));
  if (scriptUnsafe || objectUnsafe) return r(T, "csp-implemented-with-unsafe-inline", -20);
  const active = ["script-src", "style-src", "object-src", "connect-src", "frame-src", "font-src"].flatMap((d) => src(d) ?? []);
  if (active.some(isHttpSource)) return r(T, "csp-implemented-with-insecure-scheme", -20);
  if (script.includes("'unsafe-eval'")) return r(T, "csp-implemented-with-unsafe-eval", -10);
  const passive = ["img-src", "media-src"].flatMap((d) => src(d) ?? []);
  if (passive.some(isHttpSource)) return r(T, "csp-implemented-with-insecure-scheme-in-passive-content-only", -10);
  const style = src("style-src");
  if (style && (style.includes("'unsafe-inline'") || style.some(isBroad))) return r(T, "csp-implemented-with-unsafe-inline-in-style-src-only", 0, "partial");
  if (p.duplicates) return r(T, "csp-implemented-but-duplicate-directives", 0, "partial");
  if (p.directives["default-src"]?.includes("'none'")) return r(T, "csp-implemented-with-no-unsafe-default-src-none", 10);
  return r(T, "csp-implemented-with-no-unsafe", 5);
}

// header: Content-Security-Policy value; meta: <meta http-equiv> value; reportOnly: a
// Content-Security-Policy-Report-Only header exists.
export function evalCsp(header: string | null, meta: string | null, reportOnly: boolean): TestResult & { frameAncestors: boolean } {
  const T = "content-security-policy";
  const policies = [...(header ? parseCsp(header) : []), ...(meta ? parseCsp(meta) : [])];
  // frame-ancestors is ignored in a meta policy.
  const frameAncestors = header ? parseCsp(header).some((p) => "frame-ancestors" in p.directives) : false;
  if (!header && !meta) {
    return { ...r(T, reportOnly ? "csp-not-implemented-but-reporting-enabled" : "csp-not-implemented", -25), frameAncestors };
  }
  if (policies.length === 0) return { ...r(T, "csp-header-invalid", -25), frameAncestors };
  // Browsers enforce every policy, so the strictest one bounds what runs.
  // shortcut: takes the best single policy instead of intersecting them; fine for real-world headers.
  const best = policies.map(evalPolicy).sort((a, b) => b.modifier - a.modifier)[0];
  return { ...best, frameAncestors };
}

// ---- Cookies ----------------------------------------------------------------------------------

export interface CookieInfo {
  name: string;
  secure: boolean;
  httpOnly: boolean;
  sameSite: string | null;
  session: boolean; // looks like a session identifier (the app's own name heuristic)
  csrf: boolean;
}

const SESSION_NAME = /sess|^sid$|_sid$|auth|token|login|jwt|PHPSESSID|JSESSIONID|ASP\.NET_SessionId|connect\.sid/i;
const CSRF_NAME = /csrf|xsrf/i;

// Parse one raw Set-Cookie line. The value is never kept. Returns null for a deletion cookie.
export function parseSetCookie(line: string, now: Date): CookieInfo | null {
  const [pair, ...attrs] = line.split(";");
  const eq = pair.indexOf("=");
  const name = (eq >= 0 ? pair.slice(0, eq) : pair).trim().slice(0, 80);
  if (!name) return null;
  let secure = false;
  let httpOnly = false;
  let sameSite: string | null = null;
  for (const a of attrs) {
    const [k, ...v] = a.trim().split("=");
    const key = k.trim().toLowerCase();
    const val = v.join("=").trim();
    if (key === "secure") secure = true;
    else if (key === "httponly") httpOnly = true;
    else if (key === "samesite") sameSite = val || "";
    else if (key === "max-age" && Number(val) <= 0) return null;
    else if (key === "expires" && Date.parse(val) < now.getTime()) return null;
  }
  const csrf = CSRF_NAME.test(name);
  return { name, secure, httpOnly, sameSite, session: !csrf && SESSION_NAME.test(name), csrf };
}

export function evalCookies(cookies: CookieInfo[], https: boolean, hstsOn: boolean): TestResult {
  const T = "cookies";
  if (cookies.length === 0) return r(T, "cookies-not-found", 0);
  const secure = (c: CookieInfo) => c.secure && https;
  const results: TestResult[] = [];
  if (cookies.some((c) => c.session && !secure(c)))
    results.push(hstsOn && https ? r(T, "cookies-session-without-secure-flag-but-protected-by-hsts", -10) : r(T, "cookies-session-without-secure-flag", -40));
  if (cookies.some((c) => c.session && !c.httpOnly)) results.push(r(T, "cookies-session-without-httponly-flag", -30));
  if (cookies.some((c) => !c.session && !secure(c)))
    results.push(hstsOn && https ? r(T, "cookies-without-secure-flag-but-protected-by-hsts", -5) : r(T, "cookies-without-secure-flag", -20));
  if (cookies.some((c) => c.sameSite !== null && !/^(strict|lax|none)$/i.test(c.sameSite))) results.push(r(T, "cookies-samesite-flag-invalid", -20));
  if (cookies.some((c) => c.csrf && c.sameSite === null)) results.push(r(T, "cookies-anticsrf-without-samesite-flag", -20));
  if (results.length) return results.sort((a, b) => a.modifier - b.modifier)[0];
  return cookies.every((c) => c.sameSite !== null)
    ? r(T, "cookies-secure-with-httponly-sessions-and-samesite", 5)
    : r(T, "cookies-secure-with-httponly-sessions", 0);
}

// ---- CORS -------------------------------------------------------------------------------------

// Passive only: without sending an Origin header, "universal" can only be seen as a wildcard or
// null origin combined with credentials. crossdomain.xml is a guessed path and is never fetched.
export function evalCors(allowOrigin: string | null, allowCredentials: string | null): TestResult {
  const T = "cross-origin-resource-sharing";
  if (!allowOrigin) return r(T, "cross-origin-resource-sharing-not-implemented", 0);
  const o = allowOrigin.trim();
  if ((o === "*" || o === "null") && /^true$/i.test(allowCredentials?.trim() ?? ""))
    return r(T, "cross-origin-resource-sharing-implemented-with-universal-access", -50);
  return o === "*"
    ? r(T, "cross-origin-resource-sharing-implemented-with-public-access", 0)
    : r(T, "cross-origin-resource-sharing-implemented-with-restricted-access", 0);
}

// ---- Redirection ------------------------------------------------------------------------------

export type RedirectOutcome = "to_https" | "off_host" | "initial_http" | "not_https" | "missing" | "no_http" | "invalid_cert" | "untested";

export function evalRedirect(outcome: RedirectOutcome): TestResult {
  const T = "redirection";
  switch (outcome) {
    case "to_https":
      return r(T, "redirection-to-https", 0);
    case "no_http":
      return r(T, "redirection-not-needed-no-http", 0);
    case "off_host":
      return r(T, "redirection-off-host-from-http", -5);
    case "initial_http":
      return r(T, "redirection-not-to-https-on-initial-redirection", -10);
    case "not_https":
      return r(T, "redirection-not-to-https", -20);
    case "missing":
      return r(T, "redirection-missing", -20);
    case "invalid_cert":
      return r(T, "redirection-invalid-cert", -20);
    default:
      return r(T, "untested", 0, "untested");
  }
}

// ---- Referrer-Policy --------------------------------------------------------------------------

const REF_PRIVATE = new Set(["no-referrer", "same-origin", "strict-origin", "strict-origin-when-cross-origin"]);
const REF_UNSAFE = new Set(["origin", "origin-when-cross-origin", "unsafe-url", "no-referrer-when-downgrade"]);

export function evalReferrer(header: string | null, meta: string | null): TestResult {
  const T = "referrer-policy";
  const raw = header ?? meta;
  if (!raw) return r(T, "referrer-policy-not-implemented", 0);
  // Browsers use the last token they recognise.
  const known = raw
    .split(",")
    .map((t) => t.trim().toLowerCase())
    .filter((t) => REF_PRIVATE.has(t) || REF_UNSAFE.has(t));
  const last = known.at(-1);
  if (!last) return r(T, "referrer-policy-header-invalid", -5);
  return REF_PRIVATE.has(last) ? r(T, "referrer-policy-private", 5) : r(T, "referrer-policy-unsafe", -5);
}

// ---- Strict-Transport-Security ----------------------------------------------------------------

export const SIX_MONTHS = 15_768_000;

export function hstsMaxAge(value: string | null): number | null {
  const m = value?.match(/max-age\s*=\s*"?(\d+)"?/i);
  return m ? Number(m[1]) : null;
}

export function evalHsts(value: string | null, https: boolean, preloaded: boolean): TestResult {
  const T = "strict-transport-security";
  if (!https) return r(T, "hsts-not-implemented-no-https", -20);
  if (preloaded) return r(T, "hsts-preloaded", 5);
  if (!value) return r(T, "hsts-not-implemented", -20);
  const age = hstsMaxAge(value);
  if (age === null) return r(T, "hsts-header-invalid", -20);
  return age < SIX_MONTHS ? r(T, "hsts-implemented-max-age-less-than-six-months", -10) : r(T, "hsts-implemented-max-age-at-least-six-months", 0);
}

// ---- Subresource integrity --------------------------------------------------------------------

export interface ScriptSummary {
  total: number; // <script src> tags
  external: number; // not on the site or its subdomains
  external_with_sri: number;
  insecure: number; // external and loaded over http: or a protocol-relative URL on an http page
  with_sri: number;
}

export function evalSri(s: ScriptSummary): TestResult {
  const T = "subresource-integrity";
  if (s.total === 0) return r(T, "sri-not-implemented-but-no-scripts-loaded", 0);
  if (s.external === 0)
    return s.with_sri === s.total
      ? r(T, "sri-implemented-and-all-scripts-loaded-securely", 5)
      : r(T, "sri-not-implemented-but-all-scripts-loaded-from-secure-origin", 0);
  if (s.external_with_sri === s.external)
    return s.insecure === 0
      ? r(T, "sri-implemented-and-external-scripts-loaded-securely", 5)
      : r(T, "sri-implemented-but-external-scripts-not-loaded-securely", -20);
  return s.insecure > 0
    ? r(T, "sri-not-implemented-and-external-scripts-not-loaded-securely", -50)
    : r(T, "sri-not-implemented-but-external-scripts-loaded-securely", -5);
}

// ---- X-Content-Type-Options, X-Frame-Options, CORP, COOP --------------------------------------

export function evalXcto(value: string | null): TestResult {
  const T = "x-content-type-options";
  if (!value) return r(T, "x-content-type-options-not-implemented", -5);
  return value.trim().toLowerCase() === "nosniff" ? r(T, "x-content-type-options-nosniff", 0) : r(T, "x-content-type-options-header-invalid", -5);
}

export function evalXfo(value: string | null, cspFrameAncestors: boolean): TestResult {
  const T = "x-frame-options";
  if (cspFrameAncestors) return r(T, "x-frame-options-implemented-via-csp", 5);
  if (!value) return r(T, "x-frame-options-not-implemented", -20);
  const v = value.trim().toLowerCase();
  if (v === "deny" || v === "sameorigin") return r(T, "x-frame-options-sameorigin-or-deny", 5);
  if (v.startsWith("allow-from")) return r(T, "x-frame-options-allow-from-origin", 0);
  return r(T, "x-frame-options-header-invalid", -20);
}

export function evalCorp(value: string | null): TestResult {
  const T = "cross-origin-resource-policy";
  if (!value) return r(T, "corp-not-implemented", 0);
  const v = value.trim().toLowerCase();
  if (v === "same-origin") return r(T, "corp-implemented-with-same-origin", 10);
  if (v === "same-site") return r(T, "corp-implemented-with-same-site", 10);
  if (v === "cross-origin") return r(T, "corp-implemented-with-cross-origin", 0);
  return r(T, "corp-header-invalid", -5);
}

// ---- The total --------------------------------------------------------------------------------

// Round one deducts penalties from 100; round two adds bonuses only if the result is 90 or more.
export function observatoryScore(results: TestResult[]): { score: number; bonusApplied: boolean } {
  const base = 100 + results.reduce((s, t) => s + Math.min(0, t.modifier), 0);
  const bonusApplied = base >= 90;
  const bonus = bonusApplied ? results.reduce((s, t) => s + Math.max(0, t.modifier), 0) : 0;
  return { score: Math.max(0, base + bonus), bonusApplied };
}

// Observatory's grade bands (100 and over is A+).
export function grade(score: number): string {
  const bands: [number, string][] = [
    [100, "A+"],
    [90, "A"],
    [85, "A-"],
    [80, "B+"],
    [70, "B"],
    [65, "B-"],
    [60, "C+"],
    [50, "C"],
    [45, "C-"],
    [40, "D+"],
    [30, "D"],
    [25, "D-"],
  ];
  return bands.find(([min]) => score >= min)?.[1] ?? "F";
}
