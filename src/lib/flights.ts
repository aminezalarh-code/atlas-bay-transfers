import type { Locale } from "@/types";
import type { AirportCode } from "@/types";
import { config } from "@/lib/config";
import { hubRoute } from "@/data/routes";
import { isLinkable } from "@/lib/launch";
import { hubPageId } from "@/lib/seo";
import { pathFor } from "@/lib/pages";
import { FLIGHT_AIRPORTS } from "@/data/morocco-airports";

/** Airport code → our airport transfer page, for the airports where that page is linkable. */
export function flightHubs(locale: Locale): Record<string, string> {
  const hubs: Record<string, string> = {};
  for (const a of FLIGHT_AIRPORTS.filter((x) => x.base)) {
    const code = a.code as AirportCode;
    if (isLinkable(hubRoute(code), config)) hubs[a.code] = pathFor(hubPageId(code), locale);
  }
  return hubs;
}
