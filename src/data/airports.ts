import type { Airport, AirportCode, Destination, Localized } from "@/types";

/**
 * Airports served. Facts are shown on the airport hub only when sourced (see src/data/sources.ts).
 * `cityOf` carries French elision for generated copy: "d'Agadir", "de Fès".
 */
export const AIRPORTS: (Airport & { cityOf: Localized; citySlug: Localized })[] = [
  {
    code: "AGA",
    icao: "GMAD",
    city: { en: "Agadir", fr: "Agadir" },
    cityOf: { en: "Agadir", fr: "d'Agadir" },
    citySlug: { en: "agadir", fr: "agadir" },
    name: { en: "Agadir Al Massira Airport", fr: "Aéroport Agadir Al Massira" },
    facts: [
      {
        label: { en: "Distance airport → city", fr: "Distance aéroport → ville" },
        value: { en: "About 25 km", fr: "Environ 25 km" },
        status: "estimate",
        sourceId: "onda-aga",
      },
      {
        label: { en: "Airport codes", fr: "Codes aéroport" },
        value: { en: "AGA (IATA) · GMAD (ICAO)", fr: "AGA (IATA) · GMAD (OACI)" },
        status: "estimate",
        sourceId: "onda-aga",
      },
    ],
  },
  {
    code: "RAK",
    icao: "GMMX",
    city: { en: "Marrakech", fr: "Marrakech" },
    cityOf: { en: "Marrakech", fr: "de Marrakech" },
    citySlug: { en: "marrakech", fr: "marrakech" },
    name: { en: "Marrakech Menara Airport", fr: "Aéroport Marrakech Menara" },
    facts: [
      {
        label: { en: "Distance airport → city centre", fr: "Distance aéroport → centre-ville" },
        value: { en: "About 3.5 km (official figure)", fr: "Environ 3,5 km (chiffre officiel)" },
        status: "estimate",
        sourceId: "onda-rak",
      },
      {
        label: { en: "Airport codes", fr: "Codes aéroport" },
        value: { en: "RAK (IATA) · GMMX (ICAO)", fr: "RAK (IATA) · GMMX (OACI)" },
        status: "estimate",
        sourceId: "onda-rak",
      },
    ],
  },
  {
    code: "CMN",
    icao: "GMMN",
    city: { en: "Casablanca", fr: "Casablanca" },
    cityOf: { en: "Casablanca", fr: "de Casablanca" },
    citySlug: { en: "casablanca", fr: "casablanca" },
    name: { en: "Casablanca Mohammed V Airport", fr: "Aéroport Mohammed V de Casablanca" },
    facts: [],
  },
  {
    code: "RBA",
    icao: "GMME",
    city: { en: "Rabat", fr: "Rabat" },
    cityOf: { en: "Rabat", fr: "de Rabat" },
    citySlug: { en: "rabat", fr: "rabat" },
    name: { en: "Rabat-Salé Airport", fr: "Aéroport de Rabat-Salé" },
    facts: [],
  },
  {
    code: "FEZ",
    icao: "GMFF",
    city: { en: "Fes", fr: "Fès" },
    cityOf: { en: "Fes", fr: "de Fès" },
    citySlug: { en: "fes", fr: "fes" },
    name: { en: "Fes-Saïss Airport", fr: "Aéroport Fès-Saïss" },
    facts: [],
  },
  {
    code: "TNG",
    icao: "GMTT",
    city: { en: "Tangier", fr: "Tanger" },
    cityOf: { en: "Tangier", fr: "de Tanger" },
    citySlug: { en: "tangier", fr: "tanger" },
    name: { en: "Tangier Ibn Battouta Airport", fr: "Aéroport Tanger Ibn Battouta" },
    facts: [],
  },
];

const d = (
  airport: AirportCode,
  id: string,
  name: Localized,
  traits: Destination["traits"] = [],
  slug: Localized = { en: id, fr: id },
  isAirportCity = false,
): Destination => ({ airport, id, name, slug, traits, isAirportCity });

/** Traits of each airport city, reused when that city is a destination from another airport. */
const CITY_TRAITS: Record<AirportCode, Destination["traits"]> = {
  AGA: ["resort_city"],
  RAK: ["medina"],
  CMN: [],
  RBA: [],
  FEZ: ["medina"],
  TNG: ["medina"],
};

/** Local destinations per airport (the airport's own city and nearby places). */
const LOCAL: Destination[] = [
  d("AGA", "agadir", { en: "Agadir", fr: "Agadir" }, CITY_TRAITS.AGA, undefined, true),
  // Taghazout and Tamraght are one place (same coast road, same trip). Slug kept for the launch URL.
  d("AGA", "taghazout", { en: "Taghazout & Tamraght", fr: "Taghazout et Tamraght" }, ["surf"], { en: "taghazout", fr: "taghazout" }),
  d("AGA", "imsouane", { en: "Imsouane", fr: "Imsouane" }, ["surf"]),
  // Added from keyword research 2026-12-06 (docs/research/keyword-research-2026-12-06.md)
  d("AGA", "essaouira", { en: "Essaouira", fr: "Essaouira" }, ["medina"]),

  d("RAK", "marrakech", { en: "Marrakech", fr: "Marrakech" }, CITY_TRAITS.RAK, undefined, true),
  d("RAK", "essaouira", { en: "Essaouira", fr: "Essaouira" }, ["medina"]),
  d("RAK", "imsouane", { en: "Imsouane", fr: "Imsouane" }, ["surf"]),
  d("RAK", "taghazout", { en: "Taghazout & Tamraght", fr: "Taghazout et Tamraght" }, ["surf"], { en: "taghazout", fr: "taghazout" }),
  // Long-distance trips found in the keyword research (2026-12-06), added 2026-12-09.
  d("RAK", "chefchaouen", { en: "Chefchaouen", fr: "Chefchaouen" }, ["medina"]),
  d("RAK", "tetouan", { en: "Tetouan", fr: "Tétouan" }, ["medina"]),

  d("CMN", "casablanca", { en: "Casablanca", fr: "Casablanca" }, CITY_TRAITS.CMN, undefined, true),
  d("CMN", "imsouane", { en: "Imsouane", fr: "Imsouane" }, ["surf"]),
  // Added 2026-12-09 from the keyword research (2026-12-06).
  d("CMN", "essaouira", { en: "Essaouira", fr: "Essaouira" }, ["medina"]),
  d("CMN", "meknes", { en: "Meknes", fr: "Meknès" }, ["medina"]),
  d("CMN", "chefchaouen", { en: "Chefchaouen", fr: "Chefchaouen" }, ["medina"]),
  d("CMN", "taghazout", { en: "Taghazout & Tamraght", fr: "Taghazout et Tamraght" }, ["surf"], { en: "taghazout", fr: "taghazout" }),
  d("CMN", "tetouan", { en: "Tetouan", fr: "Tétouan" }, ["medina"]),

  d("RBA", "rabat", { en: "Rabat", fr: "Rabat" }, CITY_TRAITS.RBA, undefined, true),
  // Added 2026-12-09 from the keyword research (2026-12-06).
  d("RBA", "meknes", { en: "Meknes", fr: "Meknès" }, ["medina"]),

  d("FEZ", "fes", { en: "Fes", fr: "Fès" }, CITY_TRAITS.FEZ, { en: "fes", fr: "fes" }, true),
  d("FEZ", "meknes", { en: "Meknes", fr: "Meknès" }, ["medina"]),
  d("FEZ", "chefchaouen", { en: "Chefchaouen", fr: "Chefchaouen" }, ["medina"]),
  // Ifrane and Azrou: Middle Atlas mountain towns (no medina, no surf → no extra trait). Booked directly from
  // the Fès base (2026-12-09). On the partner path Ifrane would stay draft-only (DRAFT_ONLY_ROUTES).
  d("FEZ", "ifrane", { en: "Ifrane", fr: "Ifrane" }, []),
  d("FEZ", "azrou", { en: "Azrou", fr: "Azrou" }, []),
  // Midelt: Middle Atlas town over the Col du Zad, a stop on the road to the desert (2026-12-09).
  d("FEZ", "midelt", { en: "Midelt", fr: "Midelt" }, []),
  // Merzouga: desert village at the Erg Chebbi dunes, a full day from Fès (2026-12-09). The car stops in the
  // village or at the camp meeting point; camps take guests into the dunes themselves.
  // Errachidia: main town of the Ziz valley, on the N13 between Midelt and Erfoud (2026-12-09).
  d("FEZ", "errachidia", { en: "Errachidia", fr: "Errachidia" }, []),
  // Erfoud: Tafilalet oasis town (dates, fossils), about 50-55 km before Merzouga (2026-12-09).
  d("FEZ", "erfoud", { en: "Erfoud", fr: "Erfoud" }, []),
  // Rissani: Tafilalet town by the Sijilmassa ruins, about 20 km south of Erfoud (2026-12-09).
  d("FEZ", "rissani", { en: "Rissani", fr: "Rissani" }, []),
  d("FEZ", "merzouga", { en: "Merzouga", fr: "Merzouga" }, []),

  d("TNG", "tangier", { en: "Tangier", fr: "Tanger" }, CITY_TRAITS.TNG, { en: "tangier", fr: "tanger" }, true),
  d("TNG", "asilah", { en: "Asilah", fr: "Asilah" }, ["medina"]),
  d("TNG", "tetouan", { en: "Tetouan", fr: "Tétouan" }, ["medina"]),
  d("TNG", "chefchaouen", { en: "Chefchaouen", fr: "Chefchaouen" }, ["medina"]),
];

/**
 * Big-city network: from every airport to every OTHER airport city (Casablanca airport → Agadir,
 * Rabat airport → Agadir, Tangier airport → Fes…). Generated, so adding an airport adds its city everywhere.
 */
const BIG_CITIES: Destination[] = AIRPORTS.flatMap((airport) => {
  const local = LOCAL.filter((x) => x.airport === airport.code);
  return AIRPORTS.filter((city) => city.code !== airport.code).map((city) => {
    const hub = LOCAL.find((x) => x.airport === city.code && x.isAirportCity)!;
    return d(airport.code, hub.id, city.city, [...CITY_TRAITS[city.code], "big_city"], city.citySlug);
  }).filter((dest) => !local.some((x) => x.id === dest.id));
});

/**
 * All destinations. Each one produces two routes (from and to the airport). New routes are drafts:
 * noindex and out of the sitemap until a verified offer exists for that direction (src/data/offers.ts).
 */
export const DESTINATIONS: Destination[] = [...LOCAL, ...BIG_CITIES];

export function getAirport(code: AirportCode) {
  const airport = AIRPORTS.find((a) => a.code === code);
  if (!airport) throw new Error(`Unknown airport ${code}`);
  return airport;
}

export function getDestination(airport: AirportCode, id: string): Destination {
  const dest = DESTINATIONS.find((x) => x.airport === airport && x.id === id);
  if (!dest) throw new Error(`Unknown destination ${airport}/${id}`);
  return dest;
}
