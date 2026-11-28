// Chair (PLAN "Chair: borrowed plan structure, an original capacity limit"). Code schedules every
// merged finding into NOW / NEXT / LATER as a dependency graph; one LLM call may move the top items
// between buckets and rewrite their why and checkIt lines and the summary. Code then re-applies
// the hard rules: critical items first, at most three NOW items, nothing scheduled before
// what it depends on (prerequisites move up). The verdict and "what's working" come from code. Validate-act checks
// adapted from AgriciDaniel/claude-seo skills/seo/references/thinking-framework-validate-act.md, MIT.

import { z } from "zod";
import { ROOM_TITLES, SEVERITIES, type ChairStage, type Ruling } from "@/lib/contracts";
import { NOW_LIMIT } from "@/lib/deliberation";
import { assemble, codePlanFor, schedule, type Bucket, type Schedule } from "./plan";

const OFFERED = 15; // items shown to the model; the rest keep their code bucket and wording
const MAX_TEXT = 400;

const ChairAnswer = z.object({
  now: z.array(z.string()).default([]),
  next: z.array(z.string()).default([]),
  later: z.array(z.string()).default([]),
  items: z.array(z.object({ findingId: z.string(), why: z.string().default(""), checkIt: z.string().default("") })).default([]),
  summary: z.string().default(""),
});

const SYSTEM = `You are the Chair. The specialist rooms' findings are merged and the critic has ruled on their conflicts. Turn them into a repair plan a non-technical owner can follow.
NOW is this week and holds at most three items; NEXT is within a month; LATER is the backlog. Order the top tier by damage, not effort: fix what blocks visitors first, polish later. Within a severity prefer high impact and low effort, and do first whatever unblocks other items. Never put an item before an item it depends on.
Before keeping an item, ask: would it make the page worse for a human reader, and is it realistic for a small team to ship? Follow the critic's rulings.
For each item write "why" in one sentence: "Affects [who] and blocks [what]" for critical and high items, "Improves [what] for [who]" for the others. Write "checkIt" as one sentence saying how the owner will know the fix failed, using something they can do themselves.
Write a summary of 3 to 5 sentences: the biggest strength, the top three priorities as "First fix ... because ... Then address ... Finally ...", and the verdict you are given.`;

function rulingLine(r: Ruling): string {
  const win = r.outcome === "compromise" ? "compromise" : `side ${r.outcome} wins`;
  return `- ${r.conflictId} (${win}): ${r.ruling}`;
}

function task(sched: Schedule, rulings: Ruling[], site: string): string {
  const BUCKET = ["now", "next", "later"];
  const rows = sched.order.slice(0, OFFERED).map((s) => {
    const deps = s.deps.length ? ` | do after: ${s.deps.join(", ")}` : "";
    return `- ${s.f.id} | ${ROOM_TITLES[s.f.room]} | ${s.f.target} | ${SEVERITIES[s.rank]} | effort ${s.f.effort} | impact ${s.f.impact} | code bucket ${BUCKET[sched.bucket.get(s.f.id)!]}${deps} | ${s.f.title} | ${s.f.recommendation}`;
  });
  return `Site type: ${site}. Verdict (computed in code; use it): ${sched.verdict}.
What's working: ${sched.working.join(" / ") || "nothing recorded"}.
Critic's rulings:
${rulings.map(rulingLine).join("\n") || "- none"}
Items (id | room | target | severity | effort | impact | code bucket | title | recommendation):
${rows.join("\n")}

Answer in exactly this shape, using only the ids above, each id once:
{"now":["shield.hsts_missing"],"next":["speed.hero_image"],"later":[],"items":[{"findingId":"shield.hsts_missing","why":"Affects every visitor and blocks the browser's protection against downgraded connections.","checkIt":"Open the page in your browser's developer tools: if Strict-Transport-Security is missing from the response headers, the fix failed."}],"summary":"Your pages load over HTTPS everywhere. First fix ... because ... Then address ... Finally ... Verdict: needs work."}`;
}

const clip = (s: string) => {
  const t = s.trim();
  return t.length > MAX_TEXT ? `${t.slice(0, MAX_TEXT - 3)}...` : t;
};

export const chair: ChairStage = {
  async plan(input, llm) {
    if (!llm) return codePlanFor(input);
    const sched = schedule(input);
    if (!sched.order.length) return codePlanFor(input);
    const r = await llm.json({
      system: SYSTEM,
      task: task(sched, input.rulings, input.siteType.type),
      schema: ChairAnswer,
      maxTokens: 1800,
      tier: "main",
    });
    if (!r.ok) return codePlanFor(input);

    const offered = new Set(sched.order.slice(0, OFFERED).map((s) => s.f.id));
    const bucket = new Map<string, Bucket>();
    ([r.data.now, r.data.next, r.data.later] as const).forEach((ids, b) => {
      for (const id of ids) if (offered.has(id) && !bucket.has(id)) bucket.set(id, b as Bucket);
    });
    for (const s of sched.order) {
      if (!bucket.has(s.f.id)) bucket.set(s.f.id, sched.bucket.get(s.f.id)!);
      if (s.rank === 0) bucket.set(s.f.id, 0); // critical goes first: order by damage, not effort
    }
    // Nothing goes before what it depends on: a prerequisite moves up to its dependent's bucket.
    for (let changed = true, guard = 0; changed && guard <= sched.order.length; guard++) {
      changed = false;
      for (const s of sched.order)
        for (const d of s.deps)
          if (bucket.get(d)! > bucket.get(s.f.id)!) {
            bucket.set(d, bucket.get(s.f.id)!);
            changed = true;
          }
    }
    // NOW holds three; the code order (prerequisites first) decides who stays.
    sched.order.filter((s) => bucket.get(s.f.id) === 0).slice(NOW_LIMIT).forEach((s) => bucket.set(s.f.id, 1));

    const texts = new Map<string, { why?: string; checkIt?: string }>();
    for (const it of r.data.items)
      if (offered.has(it.findingId) && !texts.has(it.findingId)) texts.set(it.findingId, { why: clip(it.why), checkIt: clip(it.checkIt) });
    const said = r.data.summary.trim();
    const summary = said.length >= 40 && said.length <= 900 ? said : undefined;
    return assemble({ ...sched, bucket }, "chair", texts, summary);
  },
};
