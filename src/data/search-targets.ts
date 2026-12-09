/**
 * Route directions that stay `noindex` (and out of the sitemap) EVEN WHEN they are live and bookable.
 * Use it for a return page that has no verified departure content of its own yet, so Google is not
 * offered a thin copy of the hub. The page still works, keeps its own self-canonical (never a canonical
 * to the hub) and stays in the trip selector; only search indexing waits.
 *
 * To release a page: remove its line once its hand-written EN/FR copy in src/content/routes.ts is
 * verified. Reason text is for the team only; it is never rendered.
 */
export const NOT_SEARCH_TARGETS: Readonly<Record<string, string>> = {
  // Hand-written EN/FR copy exists (src/content/routes.ts), but keyword research found no query of its own
  // (internal keyword-page-map: 0 EN, 0 FR); Google rewrites "hotel → airport" to the hub's wording.
  // Folded into the hub for search; the page stays bookable and linked once approved.
  "agadir-aga": "No search demand of its own: folded into the Agadir hub for search (keyword research 2026-12-06).",
  "casablanca-cmn": "No search demand of its own (keyword research 2026-12-06: 0 EN, 0 FR); folded into the Casablanca hub. Copy is hand-written; bookable and linked.",
  "rabat-rba": "No search demand of its own (keyword research 2026-12-06: 0 EN, 0 FR); folded into the Rabat hub. Copy is hand-written; bookable and linked.",
  "tangier-tng": "No search demand of its own (keyword research 2026-12-06: 0 EN, 0 FR); folded into the Tangier hub. Copy is hand-written; bookable and linked.",
  "marrakech-rak": "No search demand of its own (keyword research 2026-12-06: 0 EN, 0 FR; riads' own pages dominate). Copy is hand-written; bookable and linked.",
  "fes-fez": "No search demand of its own (keyword research 2026-12-06: Fès-airport demand is on the arrival direction); folded into the Fès hub. Copy is hand-written; bookable and linked.",
};

export function isSearchTarget(routeId: string): boolean {
  return !(routeId in NOT_SEARCH_TARGETS);
}
