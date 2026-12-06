import type { Locale } from "@/types";
import type { TripOption } from "@/components/TripSelector";
import { PUBLISHED_ROUTES } from "@/data/routes";
import { pathFor, routePath } from "@/lib/pages";
import { HUB_PAGE_BY_CITY } from "@/lib/seo";
import { UI } from "@/content/ui";

/** Selector options built from published route data (single source of truth). */
export function tripOptions(locale: Locale): TripOption[] {
  const ui = UI[locale].selector;
  const airports = [
    { code: "AGA", city: "agadir" as const, label: ui.agadirShort },
    { code: "RAK", city: "marrakech" as const, label: ui.marrakechShort },
  ];
  return airports.map((a) => ({
    airport: a.code,
    airportLabel: a.label,
    hubHref: pathFor(HUB_PAGE_BY_CITY[a.city], locale),
    destinations: PUBLISHED_ROUTES.filter((r) => r.airportCode === a.code && r.direction === "from_airport").map((r) => ({
      routeId: r.id,
      label: r.shortName[locale],
      href: routePath(r, locale),
    })),
  }));
}

export function selectorLabels(locale: Locale) {
  const ui = UI[locale].selector;
  return { title: ui.title, airport: ui.airport, destination: ui.destination, go: ui.go, shortcuts: ui.shortcuts };
}
