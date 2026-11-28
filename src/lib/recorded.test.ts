import { describe, expect, it } from "vitest";
import type { StreamEvent } from "./contracts";
import { checkRecordedRun, defaultRecordedRun, RECORDED_RUNS, replay } from "./recorded";

describe("recorded runs", () => {
  it.each(RECORDED_RUNS.map((r) => [r.meta.id, r] as const))("%s passes the structural checks", (_id, run) => {
    expect(checkRecordedRun(run)).toEqual([]);
  });

  it("the placeholder is labelled as one", () => {
    const run = defaultRecordedRun();
    if (run.meta.placeholder) expect(run.meta.label).toMatch(/placeholder/i);
  });

  it("replays with the banner, compressed in time, without heartbeats", async () => {
    const run = defaultRecordedRun();
    const out: StreamEvent[] = [];
    const meta = { site: run.meta.site, recordedAt: run.meta.recordedAt, label: run.meta.label, placeholder: run.meta.placeholder };
    const started = Date.now();
    await replay(run.events, (e) => out.push(e), { maxDurationMs: 50, patchRun: (e) => ({ ...e, mode: "recorded", recorded: meta }) });
    expect(Date.now() - started).toBeLessThan(2_000);
    expect(out[0]).toMatchObject({ type: "run", mode: "recorded", recorded: meta });
    expect(out.some((e) => e.type === "heartbeat")).toBe(false);
    expect(out.at(-1)?.type).toBe("done");
  });
});
