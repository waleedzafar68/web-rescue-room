import { describe, expect, it } from "vitest";
import {
  evalCookies,
  evalCorp,
  evalCors,
  evalCsp,
  evalHsts,
  evalRedirect,
  evalReferrer,
  evalSri,
  evalXcto,
  evalXfo,
  grade,
  observatoryScore,
  parseCsp,
  parseSetCookie,
  type CookieInfo,
} from "./observatory";

const NOW = new Date("2026-11-28T12:00:00Z");
const cookie = (line: string) => parseSetCookie(line, NOW)!;

describe("CSP", () => {
  it("parses directives and flags duplicates", () => {
    const [p] = parseCsp("default-src 'self'; script-src 'SELF' https://cdn.example; script-src 'none'");
    expect(p.directives["script-src"]).toEqual(["'self'", "https://cdn.example"]);
    expect(p.duplicates).toBe(true);
  });
  it.each([
    [null, null, false, "csp-not-implemented", -25],
    [null, null, true, "csp-not-implemented-but-reporting-enabled", -25],
    [";;", null, false, "csp-header-invalid", -25],
    ["default-src 'self'; script-src 'self' 'unsafe-inline'", null, false, "csp-implemented-with-unsafe-inline", -20],
    ["frame-ancestors 'self'", null, false, "csp-implemented-with-unsafe-inline", -20],
    ["default-src 'self'; script-src https:", null, false, "csp-implemented-with-unsafe-inline", -20],
    ["default-src 'self'; script-src 'self' 'unsafe-eval'", null, false, "csp-implemented-with-unsafe-eval", -10],
    ["default-src 'self'; script-src 'self' http://cdn.example", null, false, "csp-implemented-with-insecure-scheme", -20],
    ["default-src 'self'; connect-src http://api.example", null, false, "csp-implemented-with-insecure-scheme", -20],
    ["default-src 'self'; img-src http://img.example", null, false, "csp-implemented-with-insecure-scheme-in-passive-content-only", -10],
    ["default-src 'self'; style-src 'self' 'unsafe-inline'", null, false, "csp-implemented-with-unsafe-inline-in-style-src-only", 0],
    ["default-src 'self'", null, false, "csp-implemented-with-no-unsafe", 5],
    ["default-src 'none'; script-src 'self'; img-src 'self'", null, false, "csp-implemented-with-no-unsafe-default-src-none", 10],
    [null, "default-src 'self'", false, "csp-implemented-with-no-unsafe", 5],
  ])("%s / meta %s / report-only %s -> %s", (header, meta, ro, code, mod) => {
    const t = evalCsp(header, meta, ro);
    expect([t.code, t.modifier]).toEqual([code, mod]);
  });
  it("treats unsafe-inline as neutralised by a nonce or strict-dynamic", () => {
    expect(evalCsp("default-src 'self'; script-src 'nonce-abc' 'unsafe-inline' 'self'; object-src 'none'; base-uri 'none'", null, false).code).not.toBe(
      "csp-implemented-with-unsafe-inline",
    );
    expect(evalCsp("script-src 'strict-dynamic' 'nonce-x' https: 'unsafe-inline'; object-src 'none'", null, false).modifier).toBe(5);
  });
  it("reports frame-ancestors only from the header", () => {
    expect(evalCsp("frame-ancestors 'none'", null, false).frameAncestors).toBe(true);
    expect(evalCsp(null, "frame-ancestors 'none'", false).frameAncestors).toBe(false);
  });
});

describe("cookies", () => {
  it("parses flags, keeps no value, drops deletion cookies", () => {
    expect(cookie("sessionid=abc123; Path=/; Secure; HttpOnly; SameSite=Lax")).toEqual({
      name: "sessionid",
      secure: true,
      httpOnly: true,
      sameSite: "Lax",
      session: true,
      csrf: false,
    });
    expect(JSON.stringify(cookie("token=s3cr3tvalue; Secure"))).not.toContain("s3cr3tvalue");
    expect(parseSetCookie("old=1; Max-Age=0", NOW)).toBeNull();
    expect(parseSetCookie("old=1; Expires=Thu, 01 Jan 1970 00:00:00 GMT", NOW)).toBeNull();
  });
  const cases: [string, CookieInfo[], boolean, boolean, string, number][] = [
    ["none", [], true, false, "cookies-not-found", 0],
    ["session no secure", [cookie("PHPSESSID=x; HttpOnly")], true, false, "cookies-session-without-secure-flag", -40],
    ["session no secure, HSTS", [cookie("PHPSESSID=x; HttpOnly")], true, true, "cookies-session-without-secure-flag-but-protected-by-hsts", -10],
    ["session no httponly", [cookie("PHPSESSID=x; Secure")], true, false, "cookies-session-without-httponly-flag", -30],
    ["plain no secure", [cookie("theme=dark")], true, false, "cookies-without-secure-flag", -20],
    ["plain no secure, HSTS", [cookie("theme=dark; SameSite=Lax")], true, true, "cookies-without-secure-flag-but-protected-by-hsts", -5],
    ["secure flag over http", [cookie("theme=dark; Secure")], false, false, "cookies-without-secure-flag", -20],
    ["bad samesite", [cookie("theme=dark; Secure; SameSite=Maybe")], true, false, "cookies-samesite-flag-invalid", -20],
    ["csrf no samesite", [cookie("csrftoken=x; Secure")], true, false, "cookies-anticsrf-without-samesite-flag", -20],
    ["all good", [cookie("sid=x; Secure; HttpOnly; SameSite=Strict"), cookie("theme=d; Secure; SameSite=Lax")], true, false, "cookies-secure-with-httponly-sessions-and-samesite", 5],
    ["good, no samesite", [cookie("sid=x; Secure; HttpOnly")], true, false, "cookies-secure-with-httponly-sessions", 0],
  ];
  it.each(cases)("%s", (_n, list, https, hsts, code, mod) => {
    const t = evalCookies(list, https, hsts);
    expect([t.code, t.modifier]).toEqual([code, mod]);
  });
});

describe("other headers", () => {
  it("CORS", () => {
    expect(evalCors(null, null).modifier).toBe(0);
    expect(evalCors("*", null).code).toBe("cross-origin-resource-sharing-implemented-with-public-access");
    expect(evalCors("*", "true").modifier).toBe(-50);
    expect(evalCors("https://app.example", "true").modifier).toBe(0);
  });
  it.each([
    ["to_https", 0],
    ["no_http", 0],
    ["off_host", -5],
    ["initial_http", -10],
    ["not_https", -20],
    ["missing", -20],
    ["invalid_cert", -20],
  ] as const)("redirection %s = %d", (o, mod) => expect(evalRedirect(o).modifier).toBe(mod));
  it("redirection untested neither earns nor loses", () => expect(evalRedirect("untested")).toMatchObject({ modifier: 0, state: "untested" }));
  it("Referrer-Policy uses the last recognised token, header before meta", () => {
    expect(evalReferrer(null, null).modifier).toBe(0);
    expect(evalReferrer("strict-origin-when-cross-origin", null).modifier).toBe(5);
    expect(evalReferrer("no-referrer, unsafe-url", null).modifier).toBe(-5);
    expect(evalReferrer("unsafe-url, foo-bar, same-origin", null).modifier).toBe(5);
    expect(evalReferrer("nonsense", null).code).toBe("referrer-policy-header-invalid");
    expect(evalReferrer(null, "no-referrer").modifier).toBe(5);
  });
  it("HSTS", () => {
    expect(evalHsts(null, true, false).modifier).toBe(-20);
    expect(evalHsts("includeSubDomains", true, false).code).toBe("hsts-header-invalid");
    expect(evalHsts("max-age=86400", true, false).modifier).toBe(-10);
    expect(evalHsts("max-age=31536000; includeSubDomains", true, false).modifier).toBe(0);
    expect(evalHsts(null, true, true).modifier).toBe(5);
    expect(evalHsts("max-age=31536000", false, false).code).toBe("hsts-not-implemented-no-https");
  });
  it("SRI", () => {
    const s = (total: number, external: number, external_with_sri: number, insecure: number, with_sri = external_with_sri) => ({
      total,
      external,
      external_with_sri,
      insecure,
      with_sri,
    });
    expect(evalSri(s(0, 0, 0, 0)).modifier).toBe(0);
    expect(evalSri(s(3, 0, 0, 0)).code).toBe("sri-not-implemented-but-all-scripts-loaded-from-secure-origin");
    expect(evalSri(s(2, 0, 0, 0, 2)).modifier).toBe(5);
    expect(evalSri(s(2, 1, 1, 0)).modifier).toBe(5);
    expect(evalSri(s(2, 1, 1, 1)).modifier).toBe(-20);
    expect(evalSri(s(2, 1, 0, 0)).modifier).toBe(-5);
    expect(evalSri(s(2, 1, 0, 1)).modifier).toBe(-50);
  });
  it("X-Content-Type-Options, X-Frame-Options, CORP", () => {
    expect(evalXcto("nosniff").modifier).toBe(0);
    expect(evalXcto(null).modifier).toBe(-5);
    expect(evalXcto("sniff").modifier).toBe(-5);
    expect(evalXfo(null, false).modifier).toBe(-20);
    expect(evalXfo(null, true).code).toBe("x-frame-options-implemented-via-csp");
    expect(evalXfo("SAMEORIGIN", false).modifier).toBe(5);
    expect(evalXfo("ALLOW-FROM https://x.example", false).modifier).toBe(0);
    expect(evalXfo("yes", false).modifier).toBe(-20);
    expect(evalCorp(null).modifier).toBe(0);
    expect(evalCorp("same-site").modifier).toBe(10);
    expect(evalCorp("cross-origin").modifier).toBe(0);
    expect(evalCorp("bogus").modifier).toBe(-5);
  });
});

describe("total and grade", () => {
  const t = (modifier: number) => ({ test: "x", code: "x", modifier, state: "pass" as const });
  it("adds bonuses only from 90", () => {
    expect(observatoryScore([t(-5), t(-5), t(10)])).toEqual({ score: 100, bonusApplied: true });
    expect(observatoryScore([t(-20), t(10)])).toEqual({ score: 80, bonusApplied: false });
    expect(observatoryScore([t(-60), t(-60)]).score).toBe(0);
  });
  it("maps scores to Observatory bands", () => {
    expect([100, 145, 95, 85, 82, 72, 65, 60, 55, 45, 40, 35, 25, 24, 0].map(grade)).toEqual([
      "A+", "A+", "A", "A-", "B+", "B", "B-", "C+", "C", "C-", "D+", "D", "D-", "F", "F",
    ]);
  });
  it("tops out at 145 with every scored bonus", () => {
    const best = [
      evalCsp("default-src 'none'; script-src 'self'", null, false),
      evalCookies([cookie("sid=x; Secure; HttpOnly; SameSite=Strict")], true, true),
      evalCors(null, null),
      evalRedirect("to_https"),
      evalReferrer("no-referrer", null),
      evalHsts(null, true, true),
      evalSri({ total: 1, external: 1, external_with_sri: 1, insecure: 0, with_sri: 1 }),
      evalXcto("nosniff"),
      evalXfo(null, true),
      evalCorp("same-origin"),
    ];
    expect(observatoryScore(best).score).toBe(145);
  });
});
