import type { AirportCode, Localized } from "@/types";

/**
 * ATLASTAXITRANSFERS — the transport company itself (single source of truth for contact and fleet).
 * AtlasTaxiTransfers operates the rides with its own drivers, from bases near these airports.
 * Facts confirmed by the owner (2026-12-08) and on the Google Business Profile (Agadir).
 * Do not add prices, payment methods or policies here until the owner confirms them.
 */
export const COMPANY = {
  name: "AtlasTaxiTransfers",
  /** E.164, used for tel: and WhatsApp links. */
  phoneE164: "+212688844148",
  phoneDisplay: "06 88 84 41 48",
  phoneDisplayIntl: "+212 6 88 84 41 48",
  /** Same number on WhatsApp. */
  whatsapp: true,
  openingHours: { en: "Open 24/7", fr: "Ouvert 24h/24, 7j/7" } satisfies Localized,
  /** Only the Agadir base has a public address (Google Business Profile). */
  agadirAddress: "Bloc G1 B5 Dakhla, Agadir 80000, Maroc",
} as const;

/**
 * Airports where AtlasTaxiTransfers has a base. Every route that starts or ends at one of these airports is
 * booked directly with AtlasTaxiTransfers (WhatsApp / phone). Exported as a mutable Set so tests of the
 * partner path can clear it (same pattern as OFFERS).
 */
export const SERVED_AIRPORTS: Set<AirportCode> = new Set<AirportCode>(["AGA", "RAK", "CMN", "RBA", "TNG", "FEZ"]);

export interface VehicleType {
  id: "sedan" | "minivan" | "van";
  name: Localized;
  forWhom: Localized;
  /** Example models shown to travelers ("or similar"): the ones tourists prefer for airport trips. */
  examples: string;
}

/**
 * Customers book the vehicle TYPE; the model depends on which driver is available. Capacities not confirmed yet.
 * Fleet (owner, 2026-12-08): Peugeot 208, Clio 5, Accent, Tucson, Sportage, Logan, Sandero, Trafic, Vito, Superb,
 * Tipo, Renault Express, Dokker, Duster, Bigster, Jogger, Fiat Scudo. Only the models tourists prefer are shown as examples.
 */
export const VEHICLE_TYPES: VehicleType[] = [
  {
    id: "sedan",
    name: { en: "Sedan or SUV", fr: "Berline ou SUV" },
    forWhom: { en: "Most requested: couples and small families", fr: "La plus demandée : couples et petites familles" },
    examples: "Skoda Superb, Hyundai Tucson, Kia Sportage",
  },
  {
    id: "minivan",
    name: { en: "Minivan", fr: "Minivan" },
    forWhom: { en: "Families and small groups with luggage", fr: "Familles et petits groupes avec bagages" },
    examples: "Dacia Jogger",
  },
  {
    id: "van",
    name: { en: "Van", fr: "Van" },
    forWhom: { en: "Larger groups and lots of luggage", fr: "Groupes plus nombreux et beaucoup de bagages" },
    examples: "Mercedes Vito, Renault Trafic, Fiat Scudo",
  },
];

export const telHref = `tel:${COMPANY.phoneE164}`;

/** wa.me link with a prefilled message (the traveler completes it in WhatsApp; nothing is sent to us before). */
export function whatsappHref(message: string): string {
  return `https://wa.me/${COMPANY.phoneE164.replace(/^\+/, "")}?text=${encodeURIComponent(message)}`;
}
