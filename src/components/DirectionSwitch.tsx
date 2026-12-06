import Link from "next/link";
import type { Locale, Route } from "@/types";
import { getRoute } from "@/data/routes";
import { routePath } from "@/lib/pages";
import { airportLabel } from "@/lib/seo";
import { UI } from "@/content/ui";
import { config } from "@/lib/config";
import { isLinkable } from "@/lib/launch";

/**
 * Reverse-trip selector shown on every route page: two links, airport → place and
 * place → airport. Works without JavaScript; the current direction is marked aria-current.
 * In production the other direction is a link only once it is launched; otherwise it is shown as
 * "not open yet" so the site never sends travelers to an unproven trip.
 */
export function DirectionSwitch({ route, locale }: { route: Route; locale: Locale }) {
  const reverse = getRoute(route.reverseId);
  if (!reverse) return null;
  const outbound = route.direction === "from_airport" ? route : reverse;
  const inbound = route.direction === "from_airport" ? reverse : route;
  const airport = airportLabel(route.airport, locale);
  const place = outbound.shortName[locale];
  const items = [
    { r: outbound, label: `${airport} → ${place}` },
    { r: inbound, label: `${place} → ${airport}` },
  ];
  return (
    <nav aria-label={UI[locale].selector.reverse} className="mt-4">
      <p className="mb-1 text-xs font-bold uppercase tracking-wider text-ink-soft">⇄ {UI[locale].selector.reverse}</p>
      <ul className="grid grid-cols-1 gap-1 rounded-xl bg-white p-1 shadow-sm sm:inline-grid sm:grid-cols-2">
        {items.map(({ r, label }) => {
          const current = r.id === route.id;
          if (!current && !isLinkable(r, config)) {
            return (
              <li key={r.id}>
                <span className="flex min-h-11 flex-col items-center justify-center rounded-lg px-4 text-center text-sm text-ink-soft">
                  {label}
                  <span className="text-xs">{UI[locale].selector.notOpenShort}</span>
                </span>
              </li>
            );
          }
          return (
            <li key={r.id}>
              <Link
                href={routePath(r, locale)}
                aria-current={current ? "page" : undefined}
                className={`flex min-h-11 items-center justify-center rounded-lg px-4 text-sm ${
                  current ? "bg-ocean-700 font-bold text-white" : "font-semibold text-ocean-800 hover:bg-ocean-50"
                }`}
              >
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
