// Shield (PLAN step 4): passive security score. Observatory's method over the page's headers and
// cookies, the one TLS handshake of the page fetch, public DNS and HSTS preload lookups,
// security.txt, and a type-only scan for exposed secrets in the page and its own scripts.

import type { Room } from "@/lib/contracts";
import { collectShield } from "./collect";
import { interpretShield } from "./interpret";

export const room: Room = {
  id: "shield",
  collect: collectShield,
  interpret: interpretShield,
};
