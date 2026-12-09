import type { DirectionOffer, Route } from "@/types";
import type { SiteConfig } from "@/lib/config";
import { OFFERS } from "@/data/offers";
import { LAUNCH_APPROVALS, isLaunchApproved, type LaunchApproval } from "@/data/launch";
import { hasLiveOffer, isDirect } from "@/lib/booking";

/**
 * A direction is LAUNCHED (bookable in production and linked from navigation) when:
 * - AtlasTaxiTransfers operates it directly (base near the airport, src/data/company.ts), or
 * - for a route AtlasTaxiTransfers does not cover: a verified partner offer AND the Launch Lead's approval
 *   with evidence for all five readiness proofs (src/data/launch.ts).
 */
export function isLaunched(
  route: Route,
  offers: DirectionOffer[] = OFFERS,
  approvals: LaunchApproval[] = LAUNCH_APPROVALS,
): boolean {
  return isDirect(route) || (hasLiveOffer(route, offers) && isLaunchApproved(route.id, approvals));
}

/**
 * Whether other pages may LINK to this direction.
 * Production (indexable build): only launched directions, so the site never advertises trips
 * nobody runs. Demo and staging: every direction, so the preview shows the whole network.
 */
export function isLinkable(
  route: Route,
  cfg: Pick<SiteConfig, "indexable">,
  offers: DirectionOffer[] = OFFERS,
  approvals: LaunchApproval[] = LAUNCH_APPROVALS,
): boolean {
  return !cfg.indexable || isLaunched(route, offers, approvals);
}
