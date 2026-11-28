import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@/lib/pipeline", () => ({ runAudit: vi.fn(async () => undefined) }));

import { runAudit } from "@/lib/pipeline";
import { POST } from "./route";

const SITEVERIFY = "https://challenges.cloudflare.com/turnstile/v0/siteverify";
let n = 0;

// A fresh URL and IP per call, so the per-URL cache and per-IP limit never interfere.
function post(body: Record<string, unknown>) {
  n++;
  return POST(
    new Request("https://rescue.example/api/audit", {
      method: "POST",
      headers: { "content-type": "application/json", host: "rescue.example", "x-real-ip": `203.0.113.${n}` },
      body: JSON.stringify({ url: `example.com/t${n}`, ...body }),
    }),
  );
}

function siteverify(reply: Record<string, unknown> | Error) {
  const f = vi.fn(async () => {
    if (reply instanceof Error) throw reply;
    return Response.json(reply);
  });
  vi.stubGlobal("fetch", f);
  return f;
}

const firstEvent = async (res: Response) => JSON.parse((await res.text()).split("\n")[0]);

beforeEach(() => {
  vi.stubEnv("LITELLM_BASE_URL", "");
  vi.stubEnv("LITELLM_API_KEY", "");
  vi.stubEnv("RECORDED_ONLY", "");
  vi.stubEnv("UPSTASH_REDIS_REST_URL", "");
  vi.stubEnv("UPSTASH_REDIS_REST_TOKEN", "");
  vi.mocked(runAudit).mockClear();
});
afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

describe("POST /api/audit with Turnstile configured", () => {
  beforeEach(() => {
    vi.stubEnv("TURNSTILE_SECRET_KEY", "real-secret");
    vi.stubEnv("NEXT_PUBLIC_TURNSTILE_SITE_KEY", "site-key");
  });

  it("refuses a live audit without a token, before any siteverify call or audit", async () => {
    const f = siteverify({ success: true });
    const res = await post({});
    expect(res.status).toBe(403);
    expect(await firstEvent(res)).toMatchObject({ type: "error", code: "bot_check", fatal: true });
    expect(f).not.toHaveBeenCalled();
    expect(runAudit).not.toHaveBeenCalled();
  });

  it("refuses a token Cloudflare rejects", async () => {
    siteverify({ success: false, "error-codes": ["invalid-input-response"] });
    const res = await post({ token: "bad" });
    expect(res.status).toBe(403);
    expect(await firstEvent(res)).toMatchObject({ code: "bot_check", fatal: true });
    expect(runAudit).not.toHaveBeenCalled();
  });

  it("fails closed when siteverify cannot be reached", async () => {
    siteverify(new TypeError("fetch failed"));
    const res = await post({ token: "tok" });
    expect(res.status).toBe(403);
    expect(runAudit).not.toHaveBeenCalled();
  });

  it("refuses a token solved for another action", async () => {
    siteverify({ success: true, hostname: "rescue.example", action: "login" });
    expect((await post({ token: "tok-action" })).status).toBe(403);
  });

  it("does not trust the request's Host header against the solved hostname", async () => {
    siteverify({ success: true, hostname: "rescue.example", action: "audit" });
    const res = await POST(
      new Request("https://rescue.example/api/audit", {
        method: "POST",
        headers: { host: "internal:8080", "x-forwarded-host": "other.example", "x-real-ip": "198.51.100.1" },
        body: JSON.stringify({ url: "example.com/host-header", token: "tok-host" }),
      }),
    );
    expect(res.status).toBe(200);
    await res.text();
  });

  it("refuses a token over 2048 characters without calling siteverify", async () => {
    const f = siteverify({ success: true, action: "audit" });
    expect((await post({ token: "x".repeat(2049) })).status).toBe(403);
    expect(f).not.toHaveBeenCalled();
  });

  it("fails closed on a timeout or a non-JSON reply, and bounds the call with a signal", async () => {
    const f = siteverify(new DOMException("The operation timed out.", "TimeoutError"));
    expect((await post({ token: "tok-timeout" })).status).toBe(403);
    expect((f.mock.calls[0] as unknown as [string, RequestInit])[1].signal).toBeInstanceOf(AbortSignal);
    vi.stubGlobal("fetch", vi.fn(async () => new Response("<html>Bad gateway</html>", { status: 502 })));
    expect((await post({ token: "tok-502" })).status).toBe(403);
    expect(runAudit).not.toHaveBeenCalled();
  });

  it("refuses a replayed token, also when the uses arrive together", async () => {
    siteverify({ success: true, hostname: "rescue.example", action: "audit" });
    const first = await post({ token: "tok-replay" });
    expect(first.status).toBe(200);
    await first.text();
    expect((await post({ token: "tok-replay" })).status).toBe(403);
    const both = await Promise.all([post({ token: "tok-race" }), post({ token: "tok-race" })]);
    expect(both.map((r) => r.status).sort()).toEqual([200, 403]);
    await Promise.all(both.map((r) => r.text()));
    expect(runAudit).toHaveBeenCalledTimes(2);
  });

  it("accepts Cloudflare's dummy test secret outside production only", async () => {
    vi.stubEnv("TURNSTILE_SECRET_KEY", "1x0000000000000000000000000000000AA");
    siteverify({ success: true, hostname: "example.com", action: "" });
    const dev = await post({ token: "tok-dummy-dev" });
    expect(dev.status).toBe(200);
    await dev.text();
    vi.stubEnv("NODE_ENV", "production");
    expect((await post({ token: "tok-dummy-prod" })).status).toBe(403);
  });

  it("sends secret, token and remoteip, and runs the audit on success", async () => {
    const f = siteverify({ success: true, hostname: "rescue.example", action: "audit" });
    const res = await post({ token: "good-token" });
    expect(res.status).toBe(200);
    await res.text();
    expect(runAudit).toHaveBeenCalledOnce();
    const [url, init] = f.mock.calls[0] as unknown as [string, RequestInit];
    expect(url).toBe(SITEVERIFY);
    const form = init.body as URLSearchParams;
    expect(Object.fromEntries(form)).toEqual({ secret: "real-secret", response: "good-token", remoteip: `203.0.113.${n}` });
  });

  it("serves the recorded example without a token", async () => {
    const f = siteverify({ success: false });
    const res = await post({ sample: true });
    expect(res.status).toBe(200);
    await res.body?.cancel();
    expect(f).not.toHaveBeenCalled();
  });
});

describe("POST /api/audit without Turnstile keys", () => {
  it("runs a live audit with no token and makes no siteverify call", async () => {
    vi.stubEnv("TURNSTILE_SECRET_KEY", "");
    vi.stubEnv("NEXT_PUBLIC_TURNSTILE_SITE_KEY", "");
    const f = siteverify({ success: false });
    const res = await post({});
    expect(res.status).toBe(200);
    await res.text();
    expect(runAudit).toHaveBeenCalledOnce();
    expect(f).not.toHaveBeenCalled();
  });

  it("stays off when only one of the two keys is set", async () => {
    vi.stubEnv("TURNSTILE_SECRET_KEY", "real-secret");
    vi.stubEnv("NEXT_PUBLIC_TURNSTILE_SITE_KEY", "");
    const f = siteverify({ success: false });
    const res = await post({});
    expect(res.status).toBe(200);
    await res.text();
    expect(f).not.toHaveBeenCalled();
  });
});
