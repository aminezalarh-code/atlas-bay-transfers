/**
 * Runtime/build configuration from environment variables.
 * Pages are statically generated: rebuild after changing these values.
 */
export interface SiteConfig {
  siteUrl: string | null;
  /** True only when SITE_INDEXABLE=true, SITE_URL is set, and demo fixtures and testing offers are off. */
  indexable: boolean;
  demoFixtures: boolean;
  /**
   * TESTING_OFFERS=true: offers with status "testing" are bookable, so Amana can run the attribution
   * test through the real site handoff. Forces noindex sitewide. Never set it on the public production build.
   */
  testingOffers: boolean;
  /**
   * QA_FIXTURE_LAUNCH=true: loads a clearly labelled fixture partner, offers and approvals for the
   * Taghazout pair so QA can check the APPROVED production state. Honoured only when SITE_URL is a
   * reserved test domain (example.com/.net/.org, *.example, *.test, localhost).
   */
  qaFixtureLaunch: boolean;
  googleSiteVerification: string | null;
  plausibleDomain: string | null;
  plausibleSrc: string;
  /** Static export (GitHub Pages): no server, booking link built in the browser. */
  staticExport: boolean;
  /** Path prefix when the site is served from a subfolder (e.g. /atlas-bay-transfers). */
  basePath: string;
}

export function readConfig(env: Record<string, string | undefined> = process.env): SiteConfig {
  const siteUrl = normalizeOrigin(env.SITE_URL);
  const demoFixtures = env.DEMO_FIXTURES === "true";
  const testingOffers = env.TESTING_OFFERS === "true";
  return {
    siteUrl,
    indexable: env.SITE_INDEXABLE === "true" && siteUrl !== null && !demoFixtures && !testingOffers,
    demoFixtures,
    testingOffers,
    qaFixtureLaunch: env.QA_FIXTURE_LAUNCH === "true" && isReservedTestOrigin(siteUrl),
    googleSiteVerification: env.GOOGLE_SITE_VERIFICATION || null,
    plausibleDomain: env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN || null,
    plausibleSrc: env.NEXT_PUBLIC_PLAUSIBLE_SRC || "https://plausible.io/js/script.tagged-events.js",
    staticExport: env.STATIC_EXPORT === "true",
    basePath: env.STATIC_EXPORT === "true" ? (env.BASE_PATH ?? "").replace(/\/$/, "") : "",
  };
}

/** RFC 2606 / 6761 reserved names: safe for fixtures, never a real AtlasTaxiTransfers domain. */
export function isReservedTestOrigin(siteUrl: string | null): boolean {
  if (!siteUrl) return false;
  const host = new URL(siteUrl).hostname;
  return (
    /^(www\.)?example\.(com|net|org)$/.test(host) ||
    host.endsWith(".example") ||
    host.endsWith(".test") ||
    host === "localhost"
  );
}

function normalizeOrigin(value: string | undefined): string | null {
  if (!value) return null;
  try {
    const url = new URL(value);
    if (url.protocol !== "https:" && url.protocol !== "http:") return null;
    // Keep a sub-path (e.g. https://user.github.io/repo) without the trailing slash.
    return url.origin + url.pathname.replace(/\/$/, "");
  } catch {
    return null;
  }
}

export const config = readConfig();

/** Public base URL (origin + optional sub-path) used for canonical, hreflang and sitemap. */
export function origin(): string {
  return config.siteUrl ?? "http://localhost:3000";
}

export const BRAND = {
  name: "AtlasTaxiTransfers",
  /** Public contact details — fill in only once verified. */
  contactEmail: null as string | null,
  contactPhone: null as string | null,
};
