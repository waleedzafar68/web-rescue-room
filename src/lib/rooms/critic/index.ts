// Critic (PLAN "Critic: borrowed verification rules, an original conflict table"). One LLM call
// rules on every code-detected conflict; anything it leaves out, or gets wrong, falls back to the
// code ruling for that conflict. The critic sees only the conflicts, the rebuttals and the facts
// they cite. Posture and verdict scale adapted from the developer's own webapp-security-audit and
// competitive-website-audit skills; "a council that agrees is a mirror, not a board" adapted from
// coreyhaines31/marketingskills skills/marketing-council, MIT.

import { z } from "zod";
import { ROOM_TITLES, type Conflict, type CriticStage, type Rebuttal, type Ruling } from "@/lib/contracts";
import { zSeverity } from "@/lib/llm";
import { severityRank } from "@/lib/score";
import { codeRulingsFor, stronger } from "./rulings";

// Models often answer "CONFIRMED" or "needs_runtime"; accept those spellings.
const loose = <T extends z.ZodType>(schema: T) =>
  z.preprocess((v) => (typeof v === "string" ? v.trim().toLowerCase().replace(/_/g, "-") : v), schema);

const CriticAnswer = z.object({
  rulings: z.array(
    z.object({
      conflictId: z.string(),
      positions: z.array(
        z.object({
          side: loose(z.enum(["a", "b"])),
          verdict: loose(z.enum(["confirmed", "partial", "refuted", "needs-runtime"])),
          evidence: z.string(),
          factIds: z.array(z.string()).default([]),
        }),
      ),
      outcome: loose(z.enum(["a", "b", "compromise"])),
      ruling: z.string().min(1),
      reason: z.string().min(1),
      tradeoff: z.string().default(""),
      severity: loose(zSeverity),
      fixAssessment: z.string().optional(),
    }),
  ),
});
type CriticAnswer = z.infer<typeof CriticAnswer>;

const SYSTEM = `You are the Critic. Code has found conflicts between specialist rooms: pairs of recommendations that pull the same part of a website in different directions. Rule on each conflict.
For each position give a verdict: "confirmed" (the facts it cites directly support it), "partial" (true but overstated, incomplete or outweighed), "refuted" (the facts contradict it) or "needs-runtime" (only a real browser session or the owner could settle it). A position with no evidence cannot be confirmed. Quote or name the facts in "evidence".
Then pick the outcome: "a", "b" or "compromise". Give the ruling in one or two plain sentences, the reason, the underlying trade-off, a recommended severity, and a fix assessment: are the proposed fixes complete or over-engineered, and how do they interact?
Expect to demote, not only reorder: medium is the tier most often over-rated. Down-rate the theoretical and say so rather than inflating. Never rate a conflict above the more severe of its two findings.
Weigh the conflict's standing rule when it has one; depart from it only when the facts say so, and say why. Watch for unsupported claims, generic filler, mis-prioritised items and advice wrong for this kind of site.
A council that agrees is a mirror, not a board: do not split the difference by reflex. A rebuttal is a room arguing its own case, not evidence.`;

const MAX_TEXT = 400;

function describe(c: Conflict, rebuttals: Rebuttal[]): string {
  const sideText = (s: "a" | "b") => {
    const x = c[s];
    return `  ${s}: ${ROOM_TITLES[x.room]} says ${x.action} ${x.target} (${x.severity}): "${x.title}". Recommends: ${x.recommendation} Facts: ${x.factIds.join(", ")}`;
  };
  const replies = rebuttals
    .filter((r) => r.conflictId === c.id)
    .map((r) => `  reply from ${ROOM_TITLES[r.room]}${r.concedes ? " (concedes)" : ""}: ${r.text}`);
  return [`${c.id}: ${c.tradeoff}${c.rule ? `. Standing rule: ${c.rule}` : ""}`, sideText("a"), sideText("b"), ...replies].join("\n");
}

function task(conflicts: Conflict[], rebuttals: Rebuttal[], siteType: string): string {
  return `The site is classified as: ${siteType}.
Conflicts:
${conflicts.map((c) => describe(c, rebuttals)).join("\n\n")}

Answer with one ruling per conflict in exactly this shape:
{"rulings":[{"conflictId":"conflict.1","positions":[{"side":"a","verdict":"confirmed","evidence":"hdr.csp_present is false: no Content-Security-Policy header","factIds":["hdr.csp_present"]},{"side":"b","verdict":"partial","evidence":"speed.inline_css_bytes is 14000: the inline CSS is real but small","factIds":["speed.inline_css_bytes"]}],"outcome":"compromise","ruling":"Add the policy and allow the inline CSS by hash instead of 'unsafe-inline'.","reason":"Both facts hold; a hash keeps the fast first paint and the protection.","tradeoff":"A strict security policy against inlined critical CSS","severity":"medium","fixAssessment":"Adding the policy alone would break the inline CSS; the hash does both."}]}`;
}

const clip = (s: string) => (s.length > MAX_TEXT ? `${s.slice(0, MAX_TEXT - 3)}...` : s).trim();

// Lay one AI ruling over the code ruling for the same conflict, keeping only what checks out.
function merge(base: Ruling, c: Conflict, ai: CriticAnswer["rulings"][number], known: Set<string>): Ruling {
  const positions = base.positions.map((p) => {
    const m = ai.positions.find((q) => q.side === p.side);
    if (!m || !m.evidence.trim()) return p; // evidence is mandatory: keep the code position
    const ids = m.factIds.filter((id) => known.has(id) && c[p.side].factIds.includes(id));
    const verdict = m.verdict === "confirmed" && !ids.length ? "partial" : m.verdict;
    return { ...p, verdict, evidence: clip(m.evidence), factIds: ids.length ? ids : p.factIds };
  });
  const verdictOf = (s: "a" | "b") => positions.find((p) => p.side === s)!.verdict;
  let outcome = ai.outcome;
  if (outcome !== "compromise" && verdictOf(outcome) === "refuted") {
    const other = outcome === "a" ? "b" : "a";
    outcome = verdictOf(other) === "refuted" ? "compromise" : other;
  }
  // The model's own ruling text names the side it picked; when code overrides that, say so instead.
  const overridden = outcome !== ai.outcome;
  const ruling = !overridden
    ? clip(ai.ruling)
    : outcome === "compromise"
      ? `The facts contradict both rooms, so neither change goes ahead as proposed.`
      : `${ROOM_TITLES[c[outcome].room]}'s point stands: ${c[outcome].recommendation}`;
  const reason = overridden ? `The critic found the facts contradict ${ROOM_TITLES[c[ai.outcome as "a" | "b"].room]}'s position, so it cannot win.` : clip(ai.reason);
  const ceiling = stronger(c.a.severity, c.b.severity);
  const severity = severityRank(ai.severity) < severityRank(ceiling) ? ceiling : ai.severity; // demote only
  const fix = ai.fixAssessment?.trim();
  return {
    conflictId: c.id,
    positions,
    outcome,
    ruling,
    reason,
    tradeoff: clip(ai.tradeoff) || c.tradeoff,
    severity,
    ...(fix ? { fixAssessment: clip(fix) } : base.fixAssessment ? { fixAssessment: base.fixAssessment } : {}),
    by: "critic",
  };
}

export const critic: CriticStage = {
  async rule({ conflicts, rebuttals, facts, siteType }, llm) {
    const base = codeRulingsFor(conflicts, facts, rebuttals);
    if (!llm || !conflicts.length) return base;
    const r = await llm.json({
      system: SYSTEM,
      task: task(conflicts, rebuttals, siteType.type),
      facts,
      schema: CriticAnswer,
      maxTokens: Math.min(2400, 400 + 260 * conflicts.length),
      tier: "main",
    });
    if (!r.ok) return base;
    const known = new Set(facts.map((f) => f.id));
    return base.map((b, i) => {
      const ai = r.data.rulings.find((x) => x.conflictId === b.conflictId);
      return ai ? merge(b, conflicts[i], ai, known) : b;
    });
  },
};
