/**
 * Runtime/build configuration from environment variables.
 * Pages are statically generated: rebuild after changing these values.
 */
export interface SiteConfig {
  siteUrl: string | null;
  /** True only when SITE_INDEXABLE=true, SITE_URL is set and demo fixtures are off. */
  indexable: boolean;
  demoFixtures: boolean;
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
  return {
    siteUrl,
    indexable: env.SITE_INDEXABLE === "true" && siteUrl !== null && !demoFixtures,
    demoFixtures,
    googleSiteVerification: env.GOOGLE_SITE_VERIFICATION || null,
    plausibleDomain: env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN || null,
    plausibleSrc: env.NEXT_PUBLIC_PLAUSIBLE_SRC || "https://plausible.io/js/script.tagged-events.js",
    staticExport: env.STATIC_EXPORT === "true",
    basePath: env.STATIC_EXPORT === "true" ? (env.BASE_PATH ?? "").replace(/\/$/, "") : "",
  };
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
  name: "Atlas Bay Transfers",
  /** Public contact details — fill in only once verified. */
  contactEmail: null as string | null,
  contactPhone: null as string | null,
};
