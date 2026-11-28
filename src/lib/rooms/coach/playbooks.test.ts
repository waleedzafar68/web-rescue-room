// Build tests for the playbook data (PLAN step 10, "The static data shape"): they fail the build
// when a quote is too long, off its exemplar's domain or not in the verified source playbook, when
// a check cites an exemplar that fails it, when excluded material reappears, or when review_by
// has passed.

import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { SITE_TYPES } from "@/lib/contracts";
import { isVerbatim } from "@/lib/llm";
import { PLAYBOOKS, PlaybookSchema, RAW_PLAYBOOKS, type Playbook } from "./playbooks";

// Items the playbook verifiers removed or could not confirm. None may reappear in the data.
const BANNED = ["$153 for 2 nights", "Let's go!", "bonney", "unbeatable service", "call center phone lines", "so many ways to serve you"];

const words = (s: string) => s.split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length;
const host = (u: string) => new URL(u).hostname.replace(/^www\./, "");

describe("playbook data", () => {
  it("has one valid playbook per category except 'other'", () => {
    for (const raw of RAW_PLAYBOOKS) {
      const r = PlaybookSchema.safeParse(raw);
      expect(r.success, r.success ? "" : JSON.stringify(r.error.issues.slice(0, 3))).toBe(true);
    }
    expect(Object.keys(PLAYBOOKS).sort()).toEqual(SITE_TYPES.filter((t) => t !== "other").sort());
  });

  describe.each(Object.values(PLAYBOOKS).map((p) => [p!.category, p!] as const))("%s", (category, pb: Playbook) => {
    const source = readFileSync(join(process.cwd(), pb.source), "utf8");
    const exemplars = new Map(pb.exemplars.map((e) => [e.id, e]));

    it("is current: review_by has not passed and dates are consistent", () => {
      expect(pb.source).toBe(`docs/exemplars/${category}.md`);
      expect(new Date(`${pb.review_by}T23:59:59Z`).getTime()).toBeGreaterThanOrEqual(Date.now());
      expect(pb.verified >= pb.fetched).toBe(true);
    });

    it("keeps quotes short, attributed, on their exemplar's domain and verbatim from the verified playbook", () => {
      const ids = new Set<string>();
      const perExemplar = new Map<string, number>();
      for (const q of pb.quotes) {
        expect(ids.has(q.id), q.id).toBe(false);
        ids.add(q.id);
        const ex = exemplars.get(q.exemplar);
        expect(ex, q.id).toBeDefined();
        expect(words(q.text), q.id).toBeLessThanOrEqual(25);
        expect(q.text.length, q.id).toBeLessThanOrEqual(160);
        expect(ex!.urls.some((u) => host(q.url).endsWith(host(u)) || host(u).endsWith(host(q.url))), q.id).toBe(true);
        expect(isVerbatim(q.text, source), `${q.id} not in ${pb.source}`).toBe(true);
        perExemplar.set(q.exemplar, (perExemplar.get(q.exemplar) ?? 0) + 1);
      }
      for (const [id, n] of perExemplar) expect(n, id).toBeLessThanOrEqual(4);
    });

    it("never cites an exemplar for a check that exemplar fails", () => {
      const quotes = new Map(pb.quotes.map((q) => [q.id, q]));
      for (const c of pb.checks) {
        for (const id of c.exemplar_pass) expect(exemplars.has(id), `${c.id}: ${id}`).toBe(true);
        for (const qid of c.quote_ids) {
          const q = quotes.get(qid);
          expect(q, `${c.id}: ${qid}`).toBeDefined();
          expect(c.exemplar_pass, `${c.id}: ${qid}`).toContain(q!.exemplar);
        }
        for (const e of pb.exemplars) if (c.template.includes(e.name)) expect(c.exemplar_pass, `${c.id} names ${e.name}`).toContain(e.id);
      }
    });

    it("labels levels from the exemplar pass counts and gives every coach check one detector", () => {
      const ids = new Set<string>();
      for (const c of pb.checks) {
        expect(ids.has(c.id), c.id).toBe(false);
        ids.add(c.id);
        const eligible = Array.isArray(c.applies_to) ? pb.exemplars.filter((e) => (c.applies_to as string[]).includes(e.subtype ?? "")).length : 5;
        if (Array.isArray(c.applies_to)) for (const s of c.applies_to) expect(pb.subtypes, c.id).toContain(s);
        const n = c.exemplar_pass.length;
        if (c.level === "pattern") expect(n >= 4 || n === eligible, c.id).toBe(true);
        if (c.level === "differentiator") expect(n <= 3 && n < eligible, c.id).toBe(true);
        if (c.owner === "coach") expect(Boolean(c.shared) !== Boolean(c.detect), c.id).toBe(true);
        else expect(c.shared === null && c.detect === null, c.id).toBe(true);
      }
    });

    it("contains nothing a verifier removed", () => {
      const text = JSON.stringify([pb.quotes, pb.checks]).toLowerCase();
      for (const b of BANNED) expect(text.includes(b.toLowerCase()), b).toBe(false);
    });
  });
});
