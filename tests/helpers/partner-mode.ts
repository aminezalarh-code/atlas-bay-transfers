import { afterEach, beforeEach } from "vitest";
import { SERVED_AIRPORTS } from "@/data/company";
import type { AirportCode } from "@/types";

/**
 * Partner-path tests: switch off AtlasTaxiTransfers's own bases so routes fall back to partner offers
 * (verified offer + launch approval). Restored after each test.
 */
export function withPartnerMode() {
  let saved: AirportCode[] = [];
  beforeEach(() => {
    saved = [...SERVED_AIRPORTS];
    SERVED_AIRPORTS.clear();
  });
  afterEach(() => {
    SERVED_AIRPORTS.clear();
    for (const a of saved) SERVED_AIRPORTS.add(a);
  });
}
