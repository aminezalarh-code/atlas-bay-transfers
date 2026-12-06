import type { NextConfig } from "next";

/**
 * Two build modes:
 * - Server (default, Hostinger VPS): `next start`, server-side /go/ handoff + click log.
 * - Static export (STATIC_EXPORT=true, GitHub Pages): plain files under BASE_PATH.
 *   Route handlers (*.server.ts) are left out; the booking link is built in the browser.
 */
const staticExport = process.env.STATIC_EXPORT === "true";
const basePath = staticExport ? (process.env.BASE_PATH ?? "") : "";

const siteIndexable =
  process.env.SITE_INDEXABLE === "true" &&
  Boolean(process.env.SITE_URL) &&
  process.env.DEMO_FIXTURES !== "true" &&
  process.env.TESTING_OFFERS !== "true";

const nextConfig: NextConfig = {
  trailingSlash: true,
  poweredByHeader: false,
  basePath: basePath || undefined,
  env: { NEXT_PUBLIC_BASE_PATH: basePath, NEXT_PUBLIC_STATIC_EXPORT: staticExport ? "true" : "false" },
  // "server.ts" files are route handlers that only exist in server mode.
  pageExtensions: staticExport ? ["tsx", "ts"] : ["tsx", "ts", "server.ts"],
  ...(staticExport
    ? { output: "export" as const, images: { unoptimized: true } }
    : {
        async redirects() {
          // "/" has no content of its own: English is the x-default.
          return [{ source: "/", destination: "/en/", permanent: false }];
        },
        async headers() {
          const headers = [
            { key: "X-Content-Type-Options", value: "nosniff" },
            { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
            { key: "X-Frame-Options", value: "SAMEORIGIN" },
          ];
          if (!siteIndexable) headers.push({ key: "X-Robots-Tag", value: "noindex, nofollow" });
          return [{ source: "/:path*", headers }];
        },
      }),
};

export default nextConfig;
