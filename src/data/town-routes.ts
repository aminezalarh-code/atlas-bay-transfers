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
const FES = { en: "Fes", fr: "Fès" };
const TANGIER = { en: "Tangier", fr: "Tanger" };
const CASABLANCA = { en: "Casablanca", fr: "Casablanca" };
const CHEFCHAOUEN = { en: "Chefchaouen", fr: "Chefchaouen" };

export const TOWN_ROUTES: TownRoute[] = [
  t("marrakech-essaouira", MARRAKECH, { en: "Essaouira", fr: "Essaouira" }, "marrakech-to-essaouira-taxi", "taxi-marrakech-essaouira", "rak-essaouira"),
  t("marrakech-agadir", MARRAKECH, AGADIR, "marrakech-to-agadir-taxi", "taxi-marrakech-agadir", "rak-agadir"),
  t("agadir-taghazout", AGADIR, { en: "Taghazout & Tamraght", fr: "Taghazout et Tamraght" }, "agadir-to-taghazout-taxi", "taxi-agadir-taghazout", "aga-taghazout"),
  t("agadir-essaouira", AGADIR, { en: "Essaouira", fr: "Essaouira" }, "agadir-to-essaouira-taxi", "taxi-agadir-essaouira", "aga-essaouira"),
  t("marrakech-ouarzazate", MARRAKECH, { en: "Ouarzazate", fr: "Ouarzazate" }, "marrakech-to-ouarzazate-taxi", "taxi-marrakech-ouarzazate"),
  t("marrakech-casablanca", MARRAKECH, { en: "Casablanca", fr: "Casablanca" }, "marrakech-to-casablanca-taxi", "taxi-marrakech-casablanca", "rak-casablanca"),
  t("tangier-chefchaouen", TANGIER, CHEFCHAOUEN, "tangier-to-chefchaouen-taxi", "taxi-tanger-chefchaouen", "tng-chefchaouen"),
  t("fes-chefchaouen", FES, CHEFCHAOUEN, "fes-to-chefchaouen-taxi", "taxi-fes-chefchaouen", "fez-chefchaouen"),
  // Added 2026-12-09 from the same keyword data (smaller volumes, 10–20 searches a month per market).
  t("marrakech-taghazout", MARRAKECH, { en: "Taghazout", fr: "Taghazout" }, "marrakech-to-taghazout-taxi", "taxi-marrakech-taghazout", "rak-taghazout"),
  t("fes-meknes", FES, { en: "Meknes", fr: "Meknès" }, "fes-to-meknes-taxi", "taxi-fes-meknes", "fez-meknes"),
  t("tangier-tetouan", TANGIER, { en: "Tetouan", fr: "Tétouan" }, "tangier-to-tetouan-taxi", "taxi-tanger-tetouan", "tng-tetouan"),
  t("tangier-asilah", TANGIER, { en: "Asilah", fr: "Asilah" }, "tangier-to-asilah-taxi", "taxi-tanger-asilah", "tng-asilah"),
  t("casablanca-rabat", CASABLANCA, { en: "Rabat", fr: "Rabat" }, "casablanca-to-rabat-taxi", "taxi-casablanca-rabat", "cmn-rabat"),
  t("casablanca-fes", CASABLANCA, FES, "casablanca-to-fes-taxi", "taxi-casablanca-fes", "cmn-fes"),
  t("casablanca-tangier", CASABLANCA, TANGIER, "casablanca-to-tangier-taxi", "taxi-casablanca-tanger", "cmn-tangier"),
  t("casablanca-chefchaouen", CASABLANCA, CHEFCHAOUEN, "casablanca-to-chefchaouen-taxi", "taxi-casablanca-chefchaouen", "cmn-chefchaouen"),
  t("rabat-chefchaouen", { en: "Rabat", fr: "Rabat" }, CHEFCHAOUEN, "rabat-to-chefchaouen-taxi", "taxi-rabat-chefchaouen"),
  t("marrakech-fes", MARRAKECH, FES, "marrakech-to-fes-taxi", "taxi-marrakech-fes", "rak-fes"),
  t("marrakech-imlil", MARRAKECH, { en: "Imlil", fr: "Imlil" }, "marrakech-to-imlil-taxi", "taxi-marrakech-imlil"),
  t("marrakech-ourika", MARRAKECH, { en: "Ourika Valley", fr: "vallée de l'Ourika" }, "marrakech-to-ourika-taxi", "taxi-marrakech-ourika"),
  t("marrakech-merzouga", MARRAKECH, { en: "Merzouga", fr: "Merzouga" }, "marrakech-to-merzouga-taxi", "taxi-marrakech-merzouga"),
  // Added 2026-12-10: towns the owner confirmed we serve (Safi from Marrakech/Casablanca, Al Hoceima and Oujda from Fes/Tangier).
  t("fes-al-hoceima", { en: "Fes", fr: "Fès" }, { en: "Al Hoceima", fr: "Al Hoceima" }, "fes-to-al-hoceima-taxi", "taxi-fes-al-hoceima"),
  t("tangier-al-hoceima", { en: "Tangier", fr: "Tanger" }, { en: "Al Hoceima", fr: "Al Hoceima" }, "tangier-to-al-hoceima-taxi", "taxi-tanger-al-hoceima"),
  t("fes-oujda", { en: "Fes", fr: "Fès" }, { en: "Oujda & Saïdia", fr: "Oujda et Saïdia" }, "fes-to-oujda-taxi", "taxi-fes-oujda"),
  t("marrakech-safi", { en: "Marrakech", fr: "Marrakech" }, { en: "Safi", fr: "Safi" }, "marrakech-to-safi-taxi", "taxi-marrakech-safi"),
  t("casablanca-safi", { en: "Casablanca", fr: "Casablanca" }, { en: "Safi", fr: "Safi" }, "casablanca-to-safi-taxi", "taxi-casablanca-safi"),
  // Added 2026-12-10: towns served from a base that had no trip page (El Jadida, Imsouane, Taroudant, Tafraout, Mirleft/Sidi Ifni, Ouzoud, Ifrane, Merzouga from Fes).
  t("casablanca-el-jadida", { en: "Casablanca", fr: "Casablanca" }, { en: "El Jadida", fr: "El Jadida" }, "casablanca-to-el-jadida-taxi", "taxi-casablanca-el-jadida"),
  t("agadir-imsouane", { en: "Agadir", fr: "Agadir" }, { en: "Imsouane", fr: "Imsouane" }, "agadir-to-imsouane-taxi", "taxi-agadir-imsouane"),
  t("agadir-taroudant", { en: "Agadir", fr: "Agadir" }, { en: "Taroudant", fr: "Taroudant" }, "agadir-to-taroudant-taxi", "taxi-agadir-taroudant"),
  t("agadir-tafraout", { en: "Agadir", fr: "Agadir" }, { en: "Tafraout", fr: "Tafraout" }, "agadir-to-tafraout-taxi", "taxi-agadir-tafraout"),
  t("agadir-sidi-ifni", { en: "Agadir", fr: "Agadir" }, { en: "Mirleft & Sidi Ifni", fr: "Mirleft et Sidi Ifni" }, "agadir-to-sidi-ifni-taxi", "taxi-agadir-sidi-ifni"),
  t("marrakech-ouzoud", { en: "Marrakech", fr: "Marrakech" }, { en: "Ouzoud Falls", fr: "Ouzoud" }, "marrakech-to-ouzoud-taxi", "taxi-marrakech-ouzoud"),
  t("fes-ifrane", { en: "Fes", fr: "Fès" }, { en: "Ifrane", fr: "Ifrane" }, "fes-to-ifrane-taxi", "taxi-fes-ifrane"),
  t("fes-merzouga", { en: "Fes", fr: "Fès" }, { en: "Merzouga", fr: "Merzouga" }, "fes-to-merzouga-taxi", "taxi-fes-merzouga"),
];

export function getTownRoute(id: string | undefined): TownRoute | undefined {
  return TOWN_ROUTES.find((r) => r.id === id);
}
