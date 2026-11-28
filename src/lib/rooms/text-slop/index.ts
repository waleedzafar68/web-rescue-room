// Text slop detector (PLAN step 8): flags generic and template content a visitor can see, never
// authorship. Checks A, A2, A3, A4, B, C, F and G are code (collect.ts); D and E share one optional
// LLM call (interpret.ts). Contract: src/lib/contracts.ts (Room). Guide: docs/ARCHITECTURE.md.

import type { Room } from "@/lib/contracts";
import { collect } from "./collect";
import { interpret } from "./interpret";

export const room: Room = {
  id: "text-slop",
  collect,
  interpret,
};
