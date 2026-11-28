// Design slop detector (PLAN step 9): says "looks like a default", never "AI made this".
// Collect: src/lib/rooms/design-slop/collect.ts. Interpret: ./interpret.ts. Tables: ./tables.ts.

import type { Room } from "@/lib/contracts";
import { collectDesign } from "./collect";
import { interpretDesign } from "./interpret";

export const room: Room = {
  id: "design-slop",
  collect: collectDesign,
  interpret: ({ facts }, llm) => interpretDesign(facts, llm),
};
