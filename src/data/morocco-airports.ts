import type { Localized } from "@/types";

/**
 * Moroccan airports with a live arrivals/departures board (Avionio free widget, checked 2026-12-09:
 * every code below returned a board). `base`: AtlasTaxiTransfers has a base there (src/data/company.ts).
 * Order: our six bases first, then the other airports by name.
 */
export interface FlightAirport {
  code: string;
  city: Localized;
  name: string;
  base: boolean;
}

const a = (code: string, en: string, fr: string, name: string, base = false): FlightAirport => ({ code, city: { en, fr }, name, base });

export const FLIGHT_AIRPORTS: FlightAirport[] = [
  a("AGA", "Agadir", "Agadir", "Al Massira", true),
  a("RAK", "Marrakech", "Marrakech", "Menara", true),
  a("CMN", "Casablanca", "Casablanca", "Mohammed V", true),
  a("RBA", "Rabat", "Rabat", "Rabat-Salé", true),
  a("TNG", "Tangier", "Tanger", "Ibn Battouta", true),
  a("FEZ", "Fes", "Fès", "Saïss", true),
  a("AHU", "Al Hoceima", "Al Hoceima", "Cherif Al Idrissi"),
  a("BEM", "Beni Mellal", "Béni Mellal", "Beni Mellal"),
  a("UAR", "Bouarfa", "Bouarfa", "Bouarfa"),
  a("VIL", "Dakhla", "Dakhla", "Dakhla"),
  a("ERH", "Errachidia", "Errachidia", "Moulay Ali Cherif"),
  a("ESU", "Essaouira", "Essaouira", "Mogador"),
  a("GLN", "Guelmim", "Guelmim", "Guelmim"),
  a("EUN", "Laayoune", "Laâyoune", "Hassan I"),
  a("NDR", "Nador", "Nador", "Al Aroui"),
  a("OZZ", "Ouarzazate", "Ouarzazate", "Ouarzazate"),
  a("OUD", "Oujda", "Oujda", "Angads"),
  a("TTA", "Tan-Tan", "Tan-Tan", "Plage Blanche"),
  a("TTU", "Tetouan", "Tétouan", "Sania R'mel"),
];

export function getFlightAirport(code: string): FlightAirport | undefined {
  return FLIGHT_AIRPORTS.find((x) => x.code === code);
}
