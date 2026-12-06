import { config } from "@/lib/config";
import { QA_FIXTURE_APPROVALS } from "@/data/qa-fixture";

/**
 * LAUNCH APPROVALS — the Launch Lead's sign-off, one entry per route DIRECTION.
 *
 * The launch sequence has no circular step:
 *
 *  1. TEST LINK      Offer status "testing" (real tracked links). Build with TESTING_OFFERS=true (always noindex)
 *                    on staging or the production server before launch; Amana runs the attribution test through
 *                    the site's /go/ handoff.                                        → evidence: attributionTested
 *  2. VERIFIED       Partner terms + attribution confirmed → offer status "verified". In the production build the
 *                    page is now bookable but still noindex, out of the sitemap and not linked from navigation.
 *  3. PREFLIGHT      On the real production domain: the page returns 200, canonical/hreflang use SITE_URL, robots
 *                    allows crawling (robots.txt), the mobile booking handoff opens the correct trip, /go/ never
 *                    redirects to localhost.                                          → evidence: productionPreflight
 *  4. APPROVAL       Add the entry below with the five evidence references → redeploy → the page becomes indexable,
 *                    enters sitemap.xml and production navigation.
 *  5. AFTER LAUNCH   Submit the sitemap in Search Console, then record Google's ACTUAL status in `googleIndexing`
 *                    (URL Inspection). This is a record, not a gate: it can only exist after launch.
 *
 * Evidence values are short references to private records (internal/launch/…), never secrets,
 * commission rates or competitor prices — this file is public.
 */
export interface LaunchApproval {
  routeId: string;
  approvedOn: string;
  approvedBy: string;
  evidence: {
    /** Proof 1: the partner confirmed in writing that it fulfils this exact direction. */
    partnerCoversDirection: string;
    /** Proof 2: the confirmed fare shows, or the tracked live-quote link opens the correct trip. */
    fareOrQuoteWorks: string;
    /** Proof 3: EN and FR pages answer route questions with verified information. */
    contentVerified: string;
    /** Proof 4: a test booking made through the site's handoff appears in the partner's report with our sub-ID. */
    attributionTested: string;
    /** Proof 5 (pre-launch): production build on the real domain checked BEFORE approval (see step 3). */
    productionPreflight: string;
  };
  /** Recorded AFTER launch (step 5). Not required for approval. */
  googleIndexing?: {
    checkedOn: string;
    /** As shown by Search Console URL Inspection. */
    status: "submitted" | "discovered_not_indexed" | "crawled_not_indexed" | "indexed" | "excluded";
    evidence: string;
  }[];
}

/**
 * Real approvals go in REAL_APPROVALS. Empty: no direction has passed the five proofs yet.
 * The QA fixture approvals load only in a QA_FIXTURE_LAUNCH build on a reserved test domain.
 */
const REAL_APPROVALS: LaunchApproval[] = [];

export const LAUNCH_APPROVALS: LaunchApproval[] = [...REAL_APPROVALS, ...(config.qaFixtureLaunch ? QA_FIXTURE_APPROVALS : [])];

export function isLaunchApproved(routeId: string, approvals: LaunchApproval[] = LAUNCH_APPROVALS): boolean {
  const a = approvals.find((x) => x.routeId === routeId);
  const required: (keyof LaunchApproval["evidence"])[] = [
    "partnerCoversDirection",
    "fareOrQuoteWorks",
    "contentVerified",
    "attributionTested",
    "productionPreflight",
  ];
  return !!a && required.every((k) => typeof a.evidence?.[k] === "string" && a.evidence[k].trim().length > 0);
}
