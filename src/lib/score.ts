// Shared score rules for every score the app computes itself (PLAN "Repeatable scores"): cap by
// the worst open severity, never round up to a perfect score, show the cap in the working.
// Lighthouse's own category scores are shown unmodified and never pass through here.

import type { Finding, ScoreWorking, Severity } from "./contracts";

// The app's own cap values: a site with an open critical finding can never look healthy.
export const SEVERITY_CAPS: Record<Severity, number> = {
  critical: 49,
  high: 79,
  medium: 94,
  low: 99,
  info: 100,
};

const RANK: Record<Severity, number> = { critical: 0, high: 1, medium: 2, low: 3, info: 4 };

// Turn a raw 0-100 score into the shown score: clamp, round down (99.6 stays 99), then apply the
// cap of the worst measured issue. Advisory, strength and not-measured findings never cap.
export function finalScore(raw: number, findings: Finding[]): { score: number; cap?: ScoreWorking["cap"] } {
  let score = Math.floor(Math.min(100, Math.max(0, raw)));
  const worst = findings
    .filter((f) => f.kind === "issue" && f.status === "measured")
    .sort((a, b) => RANK[a.severity] - RANK[b.severity])[0];
  if (worst && score > SEVERITY_CAPS[worst.severity]) {
    score = SEVERITY_CAPS[worst.severity];
    return { score, cap: { severity: worst.severity, max: score, findingId: worst.id } };
  }
  return { score };
}

export function severityRank(s: Severity): number {
  return RANK[s];
}
