// Small shared pieces of the report: severity marks, quotes, fact lines and score working.

import { EFFORT_LABELS, type Fact, type FactValue, type Finding, type ScoreWorking } from "@/lib/contracts";
import { SEVERITY_NAMES } from "./view";

export function Sev({ s }: { s: Finding["severity"] }) {
  return <span className={`sev sev-${s} text-sm font-bold whitespace-nowrap`}>{SEVERITY_NAMES[s]}</span>;
}

export function Quote({ children }: { children: string }) {
  return <blockquote className="quote">{children}</blockquote>;
}

// Reveal a finding inside the board: open every enclosing <details>, then scroll and focus it.
export function revealFinding(id: string): boolean {
  const el = document.getElementById(`f-${id}`);
  if (!el) return false;
  for (let p = el.parentElement; p; p = p.parentElement) if (p instanceof HTMLDetailsElement) p.open = true;
  const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  el.scrollIntoView({ behavior: smooth ? "smooth" : "auto", block: "center" });
  el.focus({ preventScroll: true });
  return true;
}

export function shortValue(v: FactValue): string {
  if (v === null) return "none";
  if (typeof v === "boolean") return v ? "yes" : "no";
  if (typeof v === "number") return String(v);
  if (typeof v === "string") return v.startsWith("data:") ? "[image]" : v.length > 90 ? `${v.slice(0, 90)}…` : v || "empty";
  if (Array.isArray(v)) {
    if (!v.length) return "none";
    const items = v.slice(0, 3).map((x) => (typeof x === "object" && x !== null ? JSON.stringify(x).slice(0, 40) : shortValue(x)));
    return `${items.join("; ")}${v.length > 3 ? `; and ${v.length - 3} more` : ""}`;
  }
  return JSON.stringify(v).slice(0, 90);
}

const KIND_NOTE: Partial<Record<Finding["kind"], string>> = { "needs-input": "Your call", advisory: "Not scored" };
const STATUS_NOTE: Partial<Record<Finding["status"], string>> = { "not-measured": "Could not be measured", untested: "Could not be tested" };

export function FindingItem({ f, facts, roomTitle }: { f: Finding; facts: Map<string, Fact>; roomTitle?: (id: Finding["room"]) => string }) {
  const cited = f.factIds.map((id) => facts.get(id)).filter((x): x is Fact => !!x);
  const others = (f.mergedFrom ?? []).filter((r) => r !== f.room);
  return (
    <article id={`f-${f.id}`} tabIndex={-1} className="scroll-mt-24 py-4 first:pt-1">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
        <Sev s={f.severity} />
        {KIND_NOTE[f.kind] && <span className="text-sm text-ink-soft">{KIND_NOTE[f.kind]}</span>}
        {STATUS_NOTE[f.status] && <span className="text-sm text-ink-soft">{STATUS_NOTE[f.status]}</span>}
      </div>
      <h4 className="mt-1 text-lg leading-snug font-bold">{f.title}</h4>
      <p className="mt-1">{f.recommendation}</p>
      {!!f.evidence?.length && (
        <div className="mt-2 space-y-1.5">
          {f.evidence.map((q, i) => (
            <Quote key={i}>{q}</Quote>
          ))}
        </div>
      )}
      <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-ink-soft">
        <span>Effort: {EFFORT_LABELS[f.effort]}</span>
        <span>Impact: {f.impact}</span>
        <span>Confidence: {f.confidence}</span>
        {others.length > 0 && roomTitle && <span>Also raised by {others.map(roomTitle).join(" and ")}</span>}
      </p>
      {(f.learnMoreUrl || cited.length > 0) && (
        <div className="mt-1.5 flex flex-wrap items-baseline gap-x-4 text-sm">
          {f.learnMoreUrl && (
            <a href={f.learnMoreUrl} target="_blank" rel="noreferrer" className="font-bold underline">
              How to fix it (opens a guide)
            </a>
          )}
          {cited.length > 0 && (
            <details className="min-w-0 basis-full sm:basis-auto">
              <summary className="text-ink-soft">
                <span className="disclose" />
                What this rests on ({cited.length} measured {cited.length === 1 ? "fact" : "facts"})
              </summary>
              <ul className="mt-1 space-y-0.5 text-ink-soft">
                {cited.map((c) => (
                  <li key={c.id} className="break-words">
                    {c.label ?? c.id}: <span className="text-ink">{shortValue(c.value)}</span>
                  </li>
                ))}
              </ul>
            </details>
          )}
        </div>
      )}
    </article>
  );
}

const RESULT_WORDS: Record<ScoreWorking["lines"][number]["result"], string> = {
  pass: "Pass",
  fail: "Fail",
  partial: "Partly",
  untested: "Untested",
  "not-measured": "Not measured",
  advisory: "Shown only",
};

function points(l: ScoreWorking["lines"][number]): string {
  if (l.result === "not-measured" || l.result === "untested" || l.result === "advisory") return "";
  if (l.outOf !== undefined) return `${l.points} of ${l.outOf}`;
  return l.points > 0 ? `+${l.points}` : String(l.points);
}

export function Working({ w, findings }: { w: ScoreWorking; findings: Finding[] }) {
  const capBy = w.cap ? findings.find((f) => f.id === w.cap!.findingId) : undefined;
  return (
    <details className="mt-3">
      <summary className="font-bold">
        <span className="disclose" />
        How this score was worked out
      </summary>
      <p className="mt-2 text-ink-soft">{w.method}</p>
      <div className="mt-2 overflow-x-auto">
        <table className="w-full min-w-[20rem] text-left text-sm">
          <thead>
            <tr className="border-b-2 border-ink">
              <th className="py-1 pr-3 font-bold">Check</th>
              <th className="py-1 pr-3 font-bold">Result</th>
              <th className="py-1 text-right font-bold">Points</th>
            </tr>
          </thead>
          <tbody>
            {w.lines.map((l, i) => (
              <tr key={i} className="border-b border-rule align-top">
                <td className="py-1.5 pr-3">{l.check}</td>
                <td className="py-1.5 pr-3 whitespace-nowrap">{RESULT_WORDS[l.result]}</td>
                <td className="figures py-1.5 text-right text-base whitespace-nowrap">{points(l)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {w.cap && (
        <p className="mt-2 text-sm">
          Capped at {w.cap.max}: a site with an open {w.cap.severity} issue can never score higher
          {capBy ? ` (here: “${capBy.title}”)` : ""}.
        </p>
      )}
    </details>
  );
}

export function Notes({ notes }: { notes: string[] }) {
  if (!notes.length) return null;
  return (
    <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-ink-soft">
      {notes.map((n, i) => (
        <li key={i}>{n}</li>
      ))}
    </ul>
  );
}

export { EFFORT_LABELS };
