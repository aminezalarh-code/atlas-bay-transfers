import type { MetadataRoute } from "next";
import { readConfig } from "@/lib/config";
import { absoluteUrl } from "@/lib/seo";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  const cfg = readConfig();
  if (!cfg.indexable) {
    // Staging / demo: keep everything out of search engines.
    return { rules: [{ userAgent: "*", disallow: "/" }] };
  }
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/go/", "/demo-partner/"] }],
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
