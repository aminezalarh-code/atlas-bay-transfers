import type { PageDef } from "@/lib/pages";
import type { SiteConfig } from "@/lib/config";
import { getRoute } from "@/data/routes";
import { isSearchTarget } from "@/data/search-targets";
import { ROUTE_CONTENT } from "@/content/routes";
import { TOWN_CONTENT } from "@/content/town-routes";
import { isLaunched } from "@/lib/launch";

/**
 * Indexability rules (one place, unit-tested):
 * 1. Staging (SITE_INDEXABLE≠true, no SITE_URL, or DEMO_FIXTURES=true) → nothing is indexable.
 * 2. Route pages are indexable only when their direction is launched (AtlasTaxiTransfers runs it, or an approved
 *    partner offer — src/lib/launch.ts), it has hand-written EN/FR copy (src/content/routes.ts; pages on the
 *    generic template stay bookable and linked but out of search until written), and it is not held back
 *    in src/data/search-targets.ts.
 * 3. Draft legal pages stay noindex until the business details are confirmed.
 * 4. Town-to-town pages are indexable once their hand-written copy exists (src/content/town-routes.ts).
 * 5. Everything else (home, about, how booking works, contact) is indexable in production.
 * The sitemap lists exactly the indexable pages.
 */
const DRAFT_PAGES = new Set(["privacy", "legal"]);

export function hasHandWrittenContent(routeId: string): boolean {
  return routeId in ROUTE_CONTENT;
}

export function isPageIndexable(page: PageDef, cfg: SiteConfig): boolean {
  if (!cfg.indexable) return false;
  if (DRAFT_PAGES.has(page.kind)) return false;
  if (page.kind === "route") {
    const route = getRoute(page.routeId);
    if (!route) return false;
    return isLaunched(route) && hasHandWrittenContent(route.id) && isSearchTarget(route.id);
  }
  if (page.kind === "town") return page.townId !== undefined && page.townId in TOWN_CONTENT;
  return true;
}
