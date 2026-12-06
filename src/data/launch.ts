/**
 * LAUNCH APPROVALS — the Launch Lead's sign-off, one entry per route DIRECTION.
 *
 * A direction is launched (indexable, in the production sitemap, linked from production pages)
 * only when ALL of these are true:
 *   1. it has a verified offer from a verified partner (src/data/offers.ts), and
 *   2. it is listed here with evidence for each of the five readiness proofs, and
 *   3. it is not held back in src/data/search-targets.ts (search indexing only).
 *
 * Evidence values are short references to private records (internal/launch/…), never secrets,
 * commission rates or competitor prices — this file is public.
 *
 * Example (do not add until every proof is real):
 * {
 *   routeId: "aga-taghazout",
 *   approvedOn: "2027-01-20",
 *   approvedBy: "Launch Lead + Amana",
 *   evidence: {
 *     partnerCoversDirection: "Partner email 2027-01-12 (internal/launch/sprint-taghazout/evidence/)",
 *     fareOrQuoteWorks: "QA 2027-01-18: deep link opens AGA→Taghazout quote, EUR, mobile + desktop",
 *     contentVerified: "fact-sheet.md rows 12–20 + operator terms 2027-01-12",
 *     attributionTested: "Test booking ref XXXX, sub-ID seen in partner report 2027-01-19, cancelled",
 *     productionChecked: "QA 2027-01-20: URL Inspection OK, sitemap, mobile handoff",
 *   },
 * }
 */
export interface LaunchApproval {
  routeId: string;
  approvedOn: string;
  approvedBy: string;
  evidence: {
    /** Proof 1: the partner confirmed it fulfils this exact direction. */
    partnerCoversDirection: string;
    /** Proof 2: the confirmed fare shows, or the live quote opens the correct trip. */
    fareOrQuoteWorks: string;
    /** Proof 3: EN and FR pages answer route questions with verified information. */
    contentVerified: string;
    /** Proof 4: a test booking was attributed to Atlas Bay in the partner's reporting. */
    attributionTested: string;
    /** Proof 5: Google can access the production page and the mobile booking flow works. */
    productionChecked: string;
  };
}

/** Empty: no direction has passed the five proofs yet. */
export const LAUNCH_APPROVALS: LaunchApproval[] = [];

export function isLaunchApproved(routeId: string, approvals: LaunchApproval[] = LAUNCH_APPROVALS): boolean {
  const a = approvals.find((x) => x.routeId === routeId);
  return !!a && Object.values(a.evidence).every((v) => v.trim().length > 0);
}
