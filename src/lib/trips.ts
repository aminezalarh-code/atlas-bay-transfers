import type { Locale } from "@/types";
import type { TripOption } from "@/components/TripSelector";
import { AIRPORTS, DESTINATIONS } from "@/data/airports";
import { ROUTES } from "@/data/routes";
import { pathFor, routePath } from "@/lib/pages";
import { hubPageId } from "@/lib/seo";
import { hasLiveOffer } from "@/lib/booking";
import { config, type SiteConfig } from "@/lib/config";
import { UI } from "@/content/ui";

/**
 * Selector options built from airport/destination data (single source of truth).
 *
 * Production (cfg.indexable): only directions with a live, verified offer get a link. A destination
 * with no live direction is left out, an airport with no live destination is left out, and the hub
 * shortcut is shown only when the hub itself is live. With no live offer at all the selector shows
 * "not open yet" and no link. This keeps the site from advertising trips no partner fulfils.
 * Demo and staging list every route (as before), so the preview can show the whole network.
 */
export function tripOptions(locale: Locale, cfg: Pick<SiteConfig, "indexable"> = config): TripOption[] {
  const liveOnly = cfg.indexable;
  const open = (r: (typeof ROUTES)[number]) => !liveOnly || hasLiveOffer(r);
  return AIRPORTS.map((a) => {
    const hub = ROUTES.find((r) => r.airport === a.code && r.isHub)!;
    return {
      airport: a.code,
      airportLabel: `${a.city[locale]} (${a.code})`,
      hubHref: open(hub) ? pathFor(hubPageId(a.code), locale) : null,
      destinations: DESTINATIONS.filter((d) => d.airport === a.code)
        .map((d) => {
          const out = ROUTES.find((r) => r.airport === a.code && r.destinationId === d.id && r.direction === "from_airport")!;
          const back = ROUTES.find((r) => r.id === out.reverseId)!;
          return {
            id: d.id,
            label: out.shortName[locale],
            href: {
              from_airport: open(out) ? routePath(out, locale) : null,
              to_airport: open(back) ? routePath(back, locale) : null,
            },
          };
        })
        .filter((d) => d.href.from_airport || d.href.to_airport),
    };
  }).filter((o) => o.destinations.length > 0);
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
    notOpen: ui.notOpen,
  };
}
