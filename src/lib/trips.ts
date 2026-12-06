import type { Locale } from "@/types";
import type { TripOption } from "@/components/TripSelector";
import { AIRPORTS, DESTINATIONS } from "@/data/airports";
import { ROUTES } from "@/data/routes";
import { pathFor, routePath } from "@/lib/pages";
import { hubPageId } from "@/lib/seo";
import { UI } from "@/content/ui";

/** Selector options built from airport/destination data (single source of truth). */
export function tripOptions(locale: Locale): TripOption[] {
  return AIRPORTS.map((a) => ({
    airport: a.code,
    airportLabel: `${a.city[locale]} (${a.code})`,
    hubHref: pathFor(hubPageId(a.code), locale),
    destinations: DESTINATIONS.filter((d) => d.airport === a.code).map((d) => {
      const out = ROUTES.find((r) => r.airport === a.code && r.destinationId === d.id && r.direction === "from_airport")!;
      const back = ROUTES.find((r) => r.id === out.reverseId)!;
      return {
        id: d.id,
        label: out.shortName[locale],
        href: { from_airport: routePath(out, locale), to_airport: routePath(back, locale) },
      };
    }),
  }));
}

export function selectorLabels(locale: Locale) {
  const ui = UI[locale].selector;
  return {
    title: ui.title,
    direction: ui.direction,
    fromAirport: ui.fromAirport,
    toAirport: ui.toAirport,
    airport: ui.airport,
    destination: ui.destination,
    go: ui.go,
    shortcuts: ui.shortcuts,
  };
}
