import { describe, expect, it } from "vitest";
import { FACT_PREFIXES, ROOM_IDS } from "@/lib/contracts";
import { fakePageContext, OTHER_SITE } from "@/lib/testing";
import { AUDIT_ROOMS, chair, critic } from "./registry";

describe("registry", () => {
  it("lists every audit room once, in screen order", () => {
    expect(AUDIT_ROOMS.map((r) => r.id)).toEqual(ROOM_IDS.filter((id) => id !== "critic" && id !== "chair"));
  });

  it.each(AUDIT_ROOMS.map((r) => [r.id, r] as const))("%s honours the Room contract on a fixture page", async (id, room) => {
    const facts = await room.collect(fakePageContext());
    for (const f of facts) expect(FACT_PREFIXES[id].some((p) => f.id.startsWith(`${p}.`))).toBe(true);
    const result = await room.interpret({ facts, siteType: id === "scout" ? null : OTHER_SITE });
    expect(result.room).toBe(id);
    for (const f of result.findings) {
      expect(f.room).toBe(id);
      expect(f.id.startsWith(`${id}.`)).toBe(true);
      expect(f.factIds.every((fid) => facts.some((x) => x.id === fid))).toBe(true);
    }
    if (id === "scout") expect(result.siteType).toBeDefined();
  });

  it("critic and chair stubs return their code fallbacks", async () => {
    expect(await critic.rule({ conflicts: [], rebuttals: [], facts: [], siteType: OTHER_SITE })).toEqual([]);
    const plan = await chair.plan({ findings: [], rulings: [], results: [], siteType: OTHER_SITE });
    expect(plan).toMatchObject({ now: [], next: [], later: [], by: "code" });
  });
});
