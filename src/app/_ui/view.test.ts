import { describe, expect, it } from "vitest";
import type { StreamEvent } from "@/lib/contracts";
import { RECORDED_RUNS } from "@/lib/recorded";
import { deriveView, markRuns, reportedCount, scoreParts } from "./view";

describe("deriveView", () => {
  it("folds every recorded run into rooms, rulings and a plan", () => {
    for (const run of RECORDED_RUNS) {
      const v = deriveView(run.events);
      expect(v.done).toBe(true);
      expect(v.rooms[0].id).toBe("scout");
      expect(reportedCount(v)).toBeGreaterThan(0);
      expect(v.plan).not.toBeNull();
      expect(v.rulings.length).toBe(v.conflicts.length);
    }
  });

  it("keeps a room examining until it reports, and marks a timed-out room", () => {
    const start: StreamEvent = { type: "run", t: 0, runId: "r", url: "https://a.example/", mode: "code-only", rooms: [{ id: "speed", title: "Speed" }, { id: "access", title: "Access" }], startedAt: "", recorded: null };
    const v = deriveView([
      start,
      { type: "room_started", t: 1, room: "speed" },
      { type: "room_started", t: 1, room: "access" },
      { type: "room_finished", t: 2, room: "access", result: { room: "access", score: null, outOf: 100, scoreLabel: "", working: null, findings: [], notes: [], degraded: { reason: "timeout", detail: "" }, usedLlm: false } },
    ]);
    expect(v.rooms.map((r) => r.status)).toEqual(["examining", "timed-out"]);
    expect(v.done).toBe(false);
  });
});

describe("scoreParts", () => {
  it("shows Shield's grade, the coach's pattern count and Relevance's 0 to 3 scale", () => {
    const base = { score: 80, outOf: 100, scoreLabel: "", working: null, findings: [], notes: [], usedLlm: false };
    expect(scoreParts({ ...base, room: "shield", grade: "B" })).toEqual({ big: "B", small: "80/100" });
    expect(scoreParts({ ...base, room: "coach", score: 9, outOf: 11 })).toEqual({ big: "9", small: "of 11 patterns" });
    expect(scoreParts({ ...base, room: "relevance", score: 2, outOf: 3 })).toEqual({ big: "2", small: "of 3" });
    expect(scoreParts({ ...base, room: "speed", score: null })).toBeNull();
  });
});

describe("markRuns", () => {
  it("marks each flagged phrase, case-insensitively, and keeps the text whole", () => {
    const runs = markRuns("Look no further: a Seamless service.", ["look no further", "seamless"]);
    expect(runs.map((r) => r.text).join("")).toBe("Look no further: a Seamless service.");
    expect(runs.filter((r) => r.mark).map((r) => r.text)).toEqual(["Look no further", "Seamless"]);
  });
});
