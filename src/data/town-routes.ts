import type { Localized } from "@/types";

/**
 * Town-to-town private taxi pages (no airport): one page per town pair, written for the main direction
 * and covering the return. Chosen from search volumes (France + UK, keyword_overview, 2026-12-09,
 * docs/research/keyword-volumes-2026-12-09.md). Copy lives in src/content/town-routes.ts.
 */
export interface TownRoute {
  id: string;
  from: Localized;
  to: Localized;
  slugs: Localized;
  /** Airport route from the same airport to the same destination, if any (cross-link). */
  airportRouteId?: string;
}

const t = (id: string, from: Localized, to: Localized, en: string, fr: string, airportRouteId?: string): TownRoute => ({
  id,
  from,
  to,
  slugs: { en, fr },
  airportRouteId,
});

const MARRAKECH = { en: "Marrakech", fr: "Marrakech" };
const AGADIR = { en: "Agadir", fr: "Agadir" };

export const TOWN_ROUTES: TownRoute[] = [
  t("marrakech-essaouira", MARRAKECH, { en: "Essaouira", fr: "Essaouira" }, "marrakech-to-essaouira-taxi", "taxi-marrakech-essaouira", "rak-essaouira"),
  t("marrakech-agadir", MARRAKECH, AGADIR, "marrakech-to-agadir-taxi", "taxi-marrakech-agadir", "rak-agadir"),
  t("agadir-taghazout", AGADIR, { en: "Taghazout & Tamraght", fr: "Taghazout et Tamraght" }, "agadir-to-taghazout-taxi", "taxi-agadir-taghazout", "aga-taghazout"),
  t("agadir-essaouira", AGADIR, { en: "Essaouira", fr: "Essaouira" }, "agadir-to-essaouira-taxi", "taxi-agadir-essaouira", "aga-essaouira"),
  t("marrakech-ouarzazate", MARRAKECH, { en: "Ouarzazate", fr: "Ouarzazate" }, "marrakech-to-ouarzazate-taxi", "taxi-marrakech-ouarzazate"),
  t("marrakech-casablanca", MARRAKECH, { en: "Casablanca", fr: "Casablanca" }, "marrakech-to-casablanca-taxi", "taxi-marrakech-casablanca", "rak-casablanca"),
  t("tangier-chefchaouen", { en: "Tangier", fr: "Tanger" }, { en: "Chefchaouen", fr: "Chefchaouen" }, "tangier-to-chefchaouen-taxi", "taxi-tanger-chefchaouen", "tng-chefchaouen"),
  t("fes-chefchaouen", { en: "Fes", fr: "Fès" }, { en: "Chefchaouen", fr: "Chefchaouen" }, "fes-to-chefchaouen-taxi", "taxi-fes-chefchaouen", "fez-chefchaouen"),
];

export function getTownRoute(id: string | undefined): TownRoute | undefined {
  return TOWN_ROUTES.find((r) => r.id === id);
}
