// POST /api/audit: one streamed response of newline-delimited JSON events (StreamEvent in
// src/lib/contracts.ts). Body: { "url": "example.com" } for an audit, or { "sample": true } for the
// recorded run. Guard order, cheapest first (PLAN "Rate limits and the spend cap"): RECORDED_ONLY,
// URL normalisation and the forgery rules, the Turnstile check (when its keys are set; body
// "token"), the per-URL cache, the per-IP daily limit, then the
// AI budget flag and the global daily AI cap, and only then PSI and the gateway.

import type { RecordedMeta, StreamEvent } from "@/lib/contracts";
import {
  budgetExhausted,
  clientIp,
  flagBudgetExhausted,
  normalizeUrl,
  readCache,
  recordedOnly,
  takeAiRun,
  takeLiveRun,
  turnstileSecret,
  verifyTurnstile,
  writeCache,
} from "@/lib/guard";
import { createLlmClient } from "@/lib/llm";
import { runAudit } from "@/lib/pipeline";
import { defaultRecordedRun, replay } from "@/lib/recorded";
import { redactSecrets } from "@/lib/secrets";

export const maxDuration = 300;

const RECORDED_REPLAY_MS = 12_000; // long enough to watch rooms fill in, short enough for a judge
const CACHED_REPLAY_MS = 6_000;
const MAX_BODY_BYTES = 8_192; // a 2 KB URL plus a 2 KB Turnstile token

const HEADERS = {
  "content-type": "application/x-ndjson; charset=utf-8",
  "cache-control": "no-store",
  "x-accel-buffering": "no",
  "x-content-type-options": "nosniff",
};

function line(e: StreamEvent): string {
  // Last line of defence: no secret-shaped string leaves the server, whichever room produced it.
  return `${redactSecrets(JSON.stringify(e))}\n`;
}

function oneShot(status: number, message: string, code: "invalid_url" | "bot_check" = "invalid_url"): Response {
  const e: StreamEvent = { type: "error", t: 0, code, message, fatal: true };
  return new Response(line(e), { status, headers: HEADERS });
}

function replayRecorded(emit: (e: StreamEvent) => void, signal: AbortSignal, notice: string) {
  const run = defaultRecordedRun();
  const { site, recordedAt, label, placeholder } = run.meta;
  const meta: RecordedMeta = { site, recordedAt, label, placeholder };
  return replay(run.events, emit, {
    maxDurationMs: RECORDED_REPLAY_MS,
    signal,
    patchRun: (e) => ({ ...e, mode: "recorded", recorded: meta, notice }),
  });
}

export async function POST(request: Request): Promise<Response> {
  const raw = await request.text().catch(() => "");
  if (raw.length > MAX_BODY_BYTES) return oneShot(413, "The request is too large.");
  let body: { url?: unknown; sample?: unknown; token?: unknown } = {};
  try {
    body = raw ? (JSON.parse(raw) as typeof body) : {};
  } catch {
    return oneShot(400, "The request was not valid JSON.");
  }

  const wantsRecording = recordedOnly() || body.sample === true;
  const norm = wantsRecording ? null : normalizeUrl(body.url);
  if (norm && !norm.ok) return oneShot(400, norm.reason);

  const secret = norm ? turnstileSecret() : null;
  if (secret && !(await verifyTurnstile(secret, body.token, clientIp(request))))
    return oneShot(403, "The quick bot check did not go through. Wait for it to finish, then press Examine this site again.", "bot_check");

  const encoder = new TextEncoder();
  const abort = new AbortController();
  request.signal.addEventListener("abort", () => abort.abort(), { once: true });

  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      const emit = (e: StreamEvent) => {
        try {
          controller.enqueue(encoder.encode(line(e)));
        } catch {
          abort.abort(); // the browser went away: stop spending
        }
      };
      try {
        if (!norm) {
          await replayRecorded(
            emit,
            abort.signal,
            recordedOnly()
              ? "Live audits are switched off. This is a recorded run of an example site, not your URL."
              : "This is a recorded run of an example site, not a live audit.",
          );
          return;
        }

        const cached = await readCache(norm.url);
        if (cached) {
          await replay(cached.events, emit, {
            maxDurationMs: CACHED_REPLAY_MS,
            signal: abort.signal,
            patchRun: (e) => ({ ...e, cachedFrom: cached.at }),
          });
          return;
        }

        if (!(await takeLiveRun(clientIp(request)))) {
          emit({
            type: "error",
            t: 0,
            code: "rate_limited",
            message: "You have used today's live audits. Here is a recorded run of an example site instead.",
            fatal: false,
          });
          await replayRecorded(emit, abort.signal, "Daily live-audit limit reached. This is a recorded run of an example site, not your URL.");
          return;
        }

        const llm = createLlmClient({ signal: abort.signal, onBudgetExceeded: flagBudgetExhausted });
        let mode: "live" | "code-only" = "live";
        let notice: string | undefined;
        if (!llm.available) {
          mode = "code-only";
          notice = "The AI gateway is not configured, so this audit shows code-only results.";
        } else if (await budgetExhausted()) {
          mode = "code-only";
          notice = "The AI budget for this demo is used up, so this audit shows code-only results: real scores, no AI debate.";
        } else if (!(await takeAiRun())) {
          mode = "code-only";
          notice = "Today's AI audits are used up, so this audit shows code-only results: real scores, no AI debate.";
        }

        const events: StreamEvent[] = [];
        const startedAt = new Date().toISOString();
        await runAudit({
          url: norm.url,
          mode,
          notice,
          llm,
          signal: abort.signal,
          emit: (e) => {
            events.push(JSON.parse(redactSecrets(JSON.stringify(e))) as StreamEvent);
            emit(e);
          },
        });
        const run = events[0];
        const finished = events.at(-1)?.type === "done";
        const unreachable = events.some((e) => e.type === "error" && e.fatal);
        if (finished && !unreachable && !abort.signal.aborted && run?.type === "run") {
          await writeCache(norm.url, { at: startedAt, mode: run.mode, events });
        }
      } catch (err) {
        console.error(`[audit] ${(err as Error)?.name ?? "error"}`);
        emit({ type: "error", t: 0, code: "internal", message: "Something went wrong while running the audit.", fatal: true });
      } finally {
        try {
          controller.close();
        } catch {
          /* already closed */
        }
      }
    },
    cancel() {
      abort.abort();
    },
  });

  return new Response(stream, { headers: HEADERS });
}
