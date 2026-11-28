// Conflicts that code found between rooms, drawn as two opposed cards with the critic's ruling.

import { ROOM_TITLES, type Conflict, type ConflictSide, type PositionVerdict, type Rebuttal, type Ruling } from "@/lib/contracts";
import { Sev } from "./bits";
import type { RunView } from "./view";

const WANTS: Record<ConflictSide["action"], string> = {
  add: "wants to add",
  remove: "wants to remove",
  change: "wants to change",
  keep: "wants to keep",
};

const VERDICT_WORDS: Record<PositionVerdict, string> = {
  confirmed: "Confirmed by the facts",
  partial: "Partly supported",
  refuted: "Contradicted by the facts",
  "needs-runtime": "Needs a real browser to settle",
};

function Side({ side, which, ruling, rebuttal }: { side: ConflictSide; which: "a" | "b"; ruling?: Ruling; rebuttal?: Rebuttal }) {
  const wins = ruling && (ruling.outcome === which || ruling.outcome === "compromise");
  const label = !ruling ? null : ruling.outcome === "compromise" ? "Kept, in the ruling's form" : ruling.outcome === which ? "Goes first" : "Waits";
  const position = ruling?.positions.find((p) => p.side === which);
  return (
    <div className={`min-w-0 rounded-[4px] border-2 bg-sheet p-4 ${wins ? "border-ink" : "border-rule"}`}>
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <p className="sign text-2xl">{ROOM_TITLES[side.room]}</p>
        {label && <p className={`text-sm font-bold ${wins ? "" : "text-ink-soft"}`}>{label}</p>}
      </div>
      <p className="mt-1 text-sm text-ink-soft">{WANTS[side.action]}</p>
      <p className="mt-1 leading-snug font-bold">{side.title}</p>
      <p className="mt-1 text-sm">{side.recommendation}</p>
      <div className="mt-2">
        <Sev s={side.severity} />
      </div>
      {rebuttal && (
        <div className="mt-3 border-t border-rule pt-2">
          <p className="text-sm font-bold">In reply{rebuttal.concedes ? ", conceding the point" : ""}:</p>
          <p className="mt-0.5 text-sm">{rebuttal.text}</p>
        </div>
      )}
      {position && (
        <div className="mt-3 border-t border-rule pt-2 text-sm">
          <p className="font-bold">{VERDICT_WORDS[position.verdict]}</p>
          <p className="mt-0.5 break-words text-ink-soft">{position.evidence}</p>
        </div>
      )}
    </div>
  );
}

function ConflictCard({ c, ruling, rebuttals }: { c: Conflict; ruling?: Ruling; rebuttals: Rebuttal[] }) {
  return (
    <article className="border-t-2 border-ink pt-4">
      <h3 className="text-xl leading-snug font-bold">{c.tradeoff}</h3>
      <p className="mt-0.5 text-sm text-ink-soft">
        {c.source === "table" ? "A known clash between these two checks, found by code." : "Opposite advice on the same thing, found by code."}
      </p>
      <div className="mt-3 grid gap-3 md:grid-cols-[1fr_auto_1fr] md:items-stretch">
        <Side side={c.a} which="a" ruling={ruling} rebuttal={rebuttals.find((r) => r.findingId === c.a.findingId)} />
        <p className="sign self-center text-center text-2xl text-ink-soft" aria-hidden="true">
          vs
        </p>
        <Side side={c.b} which="b" ruling={ruling} rebuttal={rebuttals.find((r) => r.findingId === c.b.findingId)} />
      </div>
      <div className="mt-3 rounded-[4px] bg-board p-4">
        {ruling ? (
          <>
            <p className="text-sm font-bold">Ruling</p>
            <p className="mt-0.5 text-lg leading-snug font-bold">{ruling.ruling}</p>
            <p className="mt-2">
              <span className="font-bold">Why: </span>
              {ruling.reason}
            </p>
            {ruling.fixAssessment && <p className="mt-1 text-sm">{ruling.fixAssessment}</p>}
            {c.rule && ruling.ruling !== c.rule && (
              <p className="mt-1 text-sm">
                <span className="font-bold">Standing rule for this pair: </span>
                {c.rule}
              </p>
            )}
            <p className="mt-2 text-sm text-ink-soft">
              {ruling.by === "critic" ? "Ruled by the critic, an AI agent, on the facts above. Code checked its answer." : "Ruled by code, because no AI critic was available."}
            </p>
          </>
        ) : (
          <p className="text-ink-soft">Waiting for the critic’s ruling.</p>
        )}
      </div>
    </article>
  );
}

export function Disagreements({ v }: { v: RunView }) {
  const c = v.prepass?.counts;
  return (
    <section aria-labelledby="dis-h">
      <h2 id="dis-h" className="sign text-4xl">
        Where the specialists disagreed
      </h2>
      {!v.prepass ? (
        <p className="mt-2 text-ink-soft">Code compares the specialists’ advice once all of them have reported.</p>
      ) : (
        <>
          <p className="mt-2">
            Code checked {c!.raised} findings: it merged {c!.merged} that said the same thing, dropped {c!.dropped} without evidence and found{" "}
            <strong>
              {c!.conflicts} {c!.conflicts === 1 ? "disagreement" : "disagreements"}
            </strong>
            .
          </p>
          {v.conflicts.length === 0 && (
            <p className="mt-2 text-ink-soft">Nothing for the critic to rule on: no two specialists gave opposite advice about the same part of this site.</p>
          )}
          <div className="mt-5 space-y-8">
            {v.conflicts.map((conflict) => (
              <ConflictCard
                key={conflict.id}
                c={conflict}
                ruling={v.rulings.find((r) => r.conflictId === conflict.id)}
                rebuttals={v.rebuttals.filter((r) => r.conflictId === conflict.id)}
              />
            ))}
          </div>
        </>
      )}
    </section>
  );
}
