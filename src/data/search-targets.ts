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
  "marrakech-rak": "Hub return page: waiting for verified departure content (riad pickup points, timing) of its own.",
};

export function isSearchTarget(routeId: string): boolean {
  return !(routeId in NOT_SEARCH_TARGETS);
}
