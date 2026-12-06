import type { NextConfig } from "next";

const siteIndexable =
  process.env.SITE_INDEXABLE === "true" &&
  Boolean(process.env.SITE_URL) &&
  process.env.DEMO_FIXTURES !== "true";

const nextConfig: NextConfig = {
  trailingSlash: true,
  poweredByHeader: false,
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
};

export default nextConfig;
