// Searchability (PLAN step 2): "searchability readiness", not rankings.
// Contract: src/lib/contracts.ts (Room). Guide: docs/ARCHITECTURE.md.

import type { Room } from "@/lib/contracts";
import { collectSearchability } from "./collect";
import { enrichWithLlm, interpretSearchability, rebutSearchability } from "./interpret";

export const room: Room = {
  id: "searchability",
  collect: collectSearchability,
  async interpret(input, llm) {
    const result = interpretSearchability(input);
    return llm ? enrichWithLlm(result, input.facts, input.siteType, llm) : result;
  },
  rebut: rebutSearchability,
};
