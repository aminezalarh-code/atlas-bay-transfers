import type { PageDef } from "@/lib/pages";
import type { SiteConfig } from "@/lib/config";
import { getRoute } from "@/data/routes";
import { isSearchTarget } from "@/data/search-targets";
import { isLaunched } from "@/lib/launch";

/**
 * Indexability rules (one place, unit-tested):
 * 1. Staging (SITE_INDEXABLE≠true, no SITE_URL, or DEMO_FIXTURES=true) → nothing is indexable.
 * 2. Route pages are indexable only when THEIR OWN direction is launched — verified partner offer AND
 *    Launch Lead approval with evidence for the five proofs (src/data/launch.ts) — and the direction is
 *    not held back as "not a search target yet" (src/data/search-targets.ts).
 * 3. Draft legal pages stay noindex until the business details are confirmed.
 * 4. Everything else (home, about, how booking works, contact) is indexable in production.
 * The sitemap lists exactly the indexable pages.
 */
const DRAFT_PAGES = new Set(["privacy", "legal"]);

export function isPageIndexable(page: PageDef, cfg: SiteConfig): boolean {
  if (!cfg.indexable) return false;
  if (DRAFT_PAGES.has(page.kind)) return false;
  if (page.kind === "route") {
    const route = getRoute(page.routeId);
    if (!route) return false;
    return isLaunched(route) && isSearchTarget(route.id);
  }
  return true;
}
