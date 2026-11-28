import { describe, expect, it } from "vitest";
import type { Finding } from "./contracts";
import { detectConflicts, prepass } from "./conflicts";
import { codePlan, codeRulings, enforceNowLimit } from "./deliberation";
import { finalScore } from "./score";

function finding(over: Partial<Finding> & Pick<Finding, "id" | "room" | "target" | "action">): Finding {
  return {
    kind: "issue",
    title: over.id,
    severity: "medium",
    status: "measured",
    confidence: "likely",
    factIds: ["f.1"],
    effort: "hours",
    impact: "medium",
    recommendation: "Do it.",
    ...over,
  };
}

const facts = new Set(["f.1", "f.2", "f.3"]);

describe("prepass", () => {
  it("drops findings with no recorded evidence and strips unknown fact ids", () => {
    const r = prepass(
      [
        finding({ id: "seo.a", room: "searchability", target: "title_tag", action: "change", factIds: ["nope.x"] }),
        finding({ id: "seo.b", room: "searchability", target: "meta_description", action: "add", factIds: ["f.1", "nope.y"] }),
      ],
      facts,
    );
    expect(r.dropped).toEqual([{ findingId: "seo.a", room: "searchability", reason: expect.stringMatching(/No evidence/) }]);
    expect(r.findings[0].factIds).toEqual(["f.1"]);
    expect(r.counts).toEqual({ raised: 2, merged: 0, dropped: 1, verified: 1 });
  });

  it("merges the same target and action from two rooms into one higher-confidence item", () => {
    const r = prepass(
      [
        finding({ id: "searchability.alt", room: "searchability", target: "image_alt", action: "add", severity: "medium", factIds: ["f.1"] }),
        finding({ id: "access.alt", room: "access", target: "image_alt", action: "add", severity: "high", factIds: ["f.2"], evidence: ["<img src=a>"] }),
      ],
      facts,
    );
    expect(r.findings).toHaveLength(1);
    expect(r.findings[0]).toMatchObject({ id: "access.alt", severity: "high", confidence: "confirmed", mergedFrom: ["searchability", "access"] });
    expect(r.findings[0].factIds.sort()).toEqual(["f.1", "f.2"]);
    expect(r.counts.merged).toBe(1);
  });

  it("does not merge a pair the conflict table says conflicts", () => {
    const r = prepass(
      [
        finding({ id: "design-slop.hero", room: "design-slop", target: "hero_image", action: "change" }),
        finding({ id: "speed.hero", room: "speed", target: "hero_image", action: "change", severity: "high" }),
      ],
      facts,
    );
    expect(r.findings).toHaveLength(2);
    const conflicts = detectConflicts(r.findings);
    expect(conflicts).toHaveLength(1);
    expect(conflicts[0]).toMatchObject({ source: "table", tradeoff: "Real photography against a lighter hero", a: { room: "design-slop" }, b: { room: "speed" } });
  });

  it("merges the coach's typeface item with design-slop's whatever the actions", () => {
    const r = prepass(
      [
        finding({ id: "coach.fonts", room: "coach", target: "typeface", action: "change" }),
        finding({ id: "design-slop.font", room: "design-slop", target: "typeface", action: "add" }),
      ],
      facts,
    );
    expect(r.findings).toHaveLength(1);
  });
});

describe("detectConflicts", () => {
  it("finds cross-target table pairs and same-target opposite actions, ignoring advisory items", () => {
    const list = [
      finding({ id: "speed.scripts", room: "speed", target: "third_party_scripts", action: "remove", severity: "high" }),
      finding({ id: "searchability.analytics", room: "searchability", target: "analytics_tag", action: "keep", kind: "strength" }),
      finding({ id: "shield.cookies", room: "shield", target: "cookie_banner", action: "add" }),
      finding({ id: "speed.cookies", room: "speed", target: "cookie_banner", action: "remove" }),
      finding({ id: "content.copy", room: "content", target: "body_copy", action: "add", kind: "advisory" }),
      finding({ id: "text-slop.copy", room: "text-slop", target: "body_copy", action: "change" }),
    ];
    const c = detectConflicts(list);
    expect(c.map((x) => x.source).sort()).toEqual(["opposing-actions", "table"]);
    expect(c[0].id).toBe("conflict.1");
    const table = c.find((x) => x.source === "table")!;
    expect(table.rule).toMatch(/analytics/);
    expect(c.some((x) => x.a.room === "content" || x.b.room === "content")).toBe(false);
  });
  it("reports no conflict when rooms agree", () => {
    expect(detectConflicts([finding({ id: "a.x", room: "access", target: "image_alt", action: "add" })])).toEqual([]);
  });
});

describe("scores and fallbacks", () => {
  it("caps by the worst measured issue and never rounds up to perfect", () => {
    expect(finalScore(99.8, [])).toEqual({ score: 99 });
    expect(finalScore(100, [])).toEqual({ score: 100 });
    const crit = finding({ id: "text-slop.chatbot", room: "text-slop", target: "chatbot_text", action: "remove", severity: "critical" });
    expect(finalScore(96, [crit])).toEqual({ score: 49, cap: { severity: "critical", max: 49, findingId: "text-slop.chatbot" } });
    expect(finalScore(96, [{ ...crit, kind: "advisory" }])).toEqual({ score: 96 });
    expect(finalScore(96, [{ ...crit, status: "not-measured" }])).toEqual({ score: 96 });
  });

  it("code plan keeps NOW to three, most damaging first, and demotes ruled-against items", () => {
    const list = ["critical", "high", "high", "medium", "medium", "low"].map((s, i) =>
      finding({ id: `shield.f${i}`, room: "shield", target: "csp_header", action: "add", severity: s as Finding["severity"] }),
    );
    const plan = codePlan(list, [], []);
    expect(plan.now.map((p) => p.findingId)).toEqual(["shield.f0", "shield.f1", "shield.f2"]);
    expect(plan.verdict).toBe("critical-issues");
    expect(plan.by).toBe("code");
    const many = enforceNowLimit({ ...plan, now: [...plan.now, ...plan.next] });
    expect(many.now).toHaveLength(3);
    expect(many.next[0].findingId).toBe(plan.next[0].findingId);
  });

  it("code rulings let the more severe side win and quote the table rule", () => {
    const [c] = detectConflicts(
      prepass(
        [
          finding({ id: "design-slop.hero", room: "design-slop", target: "hero_image", action: "change" }),
          finding({ id: "speed.hero", room: "speed", target: "hero_image", action: "change", severity: "high" }),
        ],
        facts,
      ).findings,
    );
    const [r] = codeRulings([c]);
    expect(r).toMatchObject({ outcome: "b", by: "code", severity: "high", ruling: c.rule });
    expect(r.positions).toHaveLength(2);
  });
});
