import type { Destination, Direction, Localized, Route } from "@/types";
import { AIRPORTS, DESTINATIONS, getAirport } from "@/data/airports";

/**
 * Routes are generated from airports × destinations, in BOTH directions.
 * - Route ID: `${airport}-${destination}` (from airport) / `${destination}-${airport}` (to airport), lower-case.
 * - The from-airport route to the airport's own city is the airport hub.
 * - Commercial data (partner, link, fares…) lives per direction in src/data/offers.ts.
 *
 * URL patterns (the launch URLs below are kept exactly):
 *   hub      /en/{city}-airport-transfer/             /fr/transfert-aeroport-{city}/
 *   hub ←    /en/{city}-hotel-to-airport-transfer/    /fr/transfert-hotel-{city}-aeroport/
 *   dest →   /en/{city}-airport-to-{dest}/            /fr/transfert-aeroport-{city}-{dest}/
 *   dest ←   /en/{dest}-to-{city}-airport/            /fr/transfert-{dest}-aeroport-{city}/
 */
function slugsFor(dest: Destination, direction: Direction): Localized {
  const city = getAirport(dest.airport).citySlug;
  if (dest.isAirportCity) {
    return direction === "from_airport"
      ? { en: `${city.en}-airport-transfer`, fr: `transfert-aeroport-${city.fr}` }
      : { en: `${city.en}-hotel-to-airport-transfer`, fr: `transfert-hotel-${city.fr}-aeroport` };
  }
  return direction === "from_airport"
    ? { en: `${city.en}-airport-to-${dest.slug.en}`, fr: `transfert-aeroport-${city.fr}-${dest.slug.fr}` }
    : { en: `${dest.slug.en}-to-${city.en}-airport`, fr: `transfert-${dest.slug.fr}-aeroport-${city.fr}` };
}

function buildRoute(dest: Destination, direction: Direction): Route {
  const a = getAirport(dest.airport);
  const code = a.code;
  const lower = code.toLowerCase();
  const medina = dest.traits.includes("medina");
  const surf = dest.traits.includes("surf");
  const airportLabel: Localized = { en: `${a.name.en} (${code})`, fr: `${a.name.fr} (${code})` };

  // Place label for the city/destination end of the trip.
  const place: Localized = dest.isAirportCity
    ? medina
      ? { en: `Hotels and riads in ${a.city.en}`, fr: `Hôtels et riads à ${a.city.fr}` }
      : { en: `Hotels and apartments in ${a.city.en}`, fr: `Hôtels et appartements à ${a.city.fr}` }
    : surf
      ? { en: `Hotels and surf camps in ${dest.name.en}`, fr: `Hôtels et surf camps à ${dest.name.fr}` }
      : { en: dest.name.en, fr: dest.name.fr };

  // Short label used by selectors and breadcrumbs (direction-independent).
  const shortName: Localized = dest.isAirportCity
    ? medina
      ? { en: "Hotels & riads", fr: "Hôtels et riads" }
      : { en: `${a.city.en} hotels`, fr: `Hôtels ${a.cityOf.fr}` }
    : dest.name;

  const hubPlace: Localized = medina
    ? { en: "hotels and riads", fr: "hôtels et riads" }
    : { en: `${a.city.en} hotels`, fr: `les hôtels ${a.cityOf.fr}` };

  const name: Localized =
    direction === "from_airport"
      ? dest.isAirportCity
        ? { en: `${a.city.en} Airport (${code}) to ${hubPlace.en}`, fr: `Aéroport ${a.cityOf.fr} (${code}) vers ${hubPlace.fr}` }
        : { en: `${a.city.en} Airport (${code}) to ${dest.name.en}`, fr: `Aéroport ${a.cityOf.fr} (${code}) vers ${dest.name.fr}` }
      : dest.isAirportCity
        ? {
            en: `${a.city.en} ${medina ? "hotels and riads" : "hotels"} to ${a.city.en} Airport (${code})`,
            fr: `${medina ? "Hôtels et riads" : "Hôtels"} ${a.cityOf.fr} vers l'aéroport (${code})`,
          }
        : { en: `${dest.name.en} to ${a.city.en} Airport (${code})`, fr: `${dest.name.fr} vers l'aéroport ${a.cityOf.fr} (${code})` };

  const fromId = `${lower}-${dest.id}`;
  const toId = `${dest.id}-${lower}`;
  const outbound = direction === "from_airport";
  return {
    id: outbound ? fromId : toId,
    airport: code,
    destinationId: dest.id,
    direction,
    isHub: dest.isAirportCity && outbound,
    slugs: slugsFor(dest, direction),
    name,
    shortName,
    from: outbound ? airportLabel : place,
    to: outbound ? place : airportLabel,
    reverseId: outbound ? toId : fromId,
  };
}

export const ROUTES: Route[] = DESTINATIONS.flatMap((dest) => [
  buildRoute(dest, "from_airport"),
  buildRoute(dest, "to_airport"),
]);

export function getRoute(id: string | undefined): Route | undefined {
  return ROUTES.find((r) => r.id === id);
}

export function hubRoute(code: Route["airport"]): Route {
  return ROUTES.find((r) => r.airport === code && r.isHub)!;
}

export const AIRPORT_CODES = AIRPORTS.map((a) => a.code);
