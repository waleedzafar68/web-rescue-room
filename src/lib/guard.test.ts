import { describe, expect, it } from "vitest";
import { AI_RUNS_PER_DAY, clientIp, LIVE_RUNS_PER_IP_PER_DAY, normalizeUrl, readCache, sameSite, takeAiRun, takeLiveRun, writeCache } from "./guard";

describe("clientIp", () => {
  const ip = (v: string) => clientIp(new Request("https://app.example/api/audit", { headers: { "x-real-ip": v } }));
  it("keeps IPv4 as is and counts IPv6 by its /64, so rotating addresses in one /64 shares one limit", () => {
    expect(ip("203.0.113.7")).toBe("203.0.113.7");
    expect(ip("2001:db8:1:2::1")).toBe("2001:db8:1:2::/64");
    expect(ip("2001:0DB8:0001:0002:aaaa:bbbb:cccc:dddd")).toBe("2001:db8:1:2::/64");
    expect(ip("2001:db8::5")).toBe("2001:db8:0:0::/64");
    expect(ip("::ffff:203.0.113.7")).toBe("::ffff:203.0.113.7");
  });
});

describe("normalizeUrl", () => {
  it("adds https, lower-cases the host, drops the fragment and default port", () => {
    expect(normalizeUrl("Example.com")).toEqual({ ok: true, url: "https://example.com/", host: "example.com" });
    expect(normalizeUrl("  https://Example.com:443/About?x=1#team ")).toMatchObject({ ok: true, url: "https://example.com/About?x=1" });
    expect(normalizeUrl("http://example.com:80/")).toMatchObject({ ok: true, url: "http://example.com/" });
    expect(normalizeUrl("example.com:443/menu")).toMatchObject({ ok: true, url: "https://example.com/menu" });
  });
  it("reads a host:port without scheme as a host, then applies the port rule", () => {
    expect(normalizeUrl("localhost:3123")).toMatchObject({ ok: false, reason: expect.stringMatching(/port/) });
    expect(normalizeUrl("javascript:alert(1)")).toMatchObject({ ok: false });
  });
  it.each(["", "   ", 42, null, "localhost", "http://10.0.0.1/", "ftp://example.com", "http://u:p@example.com", "intranet", "x".repeat(3000)])(
    "refuses %s with a reason",
    (input) => {
      const r = normalizeUrl(input);
      expect(r.ok).toBe(false);
      if (!r.ok) expect(r.reason.length).toBeGreaterThan(5);
    },
  );
});

describe("sameSite", () => {
  it("treats apex, www and scheme changes as the same site and anything else as off-site", () => {
    expect(sameSite("https://example.com/", "http://www.example.com/a")).toBe(true);
    expect(sameSite("https://www.example.com/", "https://example.com/")).toBe(true);
    expect(sameSite("https://shop.example.com/", "https://example.com/")).toBe(false);
    expect(sameSite("https://example.co.uk/", "https://example.com/")).toBe(false);
    expect(sameSite("not a url", "https://example.com/")).toBe(false);
  });
});

describe("in-memory fallback (no Upstash configured)", () => {
  it("limits live runs per IP and AI runs per day", async () => {
    for (let i = 0; i < LIVE_RUNS_PER_IP_PER_DAY; i++) expect(await takeLiveRun("203.0.113.1")).toBe(true);
    expect(await takeLiveRun("203.0.113.1")).toBe(false);
    expect(await takeLiveRun("203.0.113.2")).toBe(true);
    for (let i = 0; i < AI_RUNS_PER_DAY; i++) expect(await takeAiRun()).toBe(true);
    expect(await takeAiRun()).toBe(false);
  });
  it("caches a run by URL", async () => {
    expect(await readCache("https://cached.example/")).toBeNull();
    await writeCache("https://cached.example/", { at: "2026-11-28T00:00:00.000Z", mode: "code-only", events: [] });
    expect(await readCache("https://cached.example/")).toMatchObject({ mode: "code-only" });
  });
});

describe("budgetExhausted spend stop", () => {
  it("stops the AI path within $1 of the gateway cap, from /key/info", async () => {
    const { vi } = await import("vitest");
    vi.resetModules();
    const env = { ...process.env };
    process.env.LITELLM_BASE_URL = "https://gateway.example/litellm/v1";
    process.env.LITELLM_API_KEY = "test-key";
    const fetchMock = vi.fn().mockResolvedValue(new Response(JSON.stringify({ info: { spend: 24.2, max_budget: 25 } })));
    vi.stubGlobal("fetch", fetchMock);
    try {
      const { budgetExhausted } = await import("./guard");
      expect(await budgetExhausted()).toBe(true);
      expect(fetchMock.mock.calls[0][0]).toBe("https://gateway.example/litellm/key/info");
    } finally {
      process.env = env;
      vi.unstubAllGlobals();
    }
  });
});
