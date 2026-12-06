import type { MetadataRoute } from "next";
import { LOCALES } from "@/types";
import { PAGES, pagePath } from "@/lib/pages";
import { isPageIndexable } from "@/lib/indexability";
import { readConfig } from "@/lib/config";
import { absoluteUrl, alternates } from "@/lib/seo";

export const dynamic = "force-static";

/** Lists exactly the indexable pages, with reciprocal hreflang alternates. Empty on staging. */
export default function sitemap(): MetadataRoute.Sitemap {
  const cfg = readConfig();
  return PAGES.filter((p) => isPageIndexable(p, cfg)).flatMap((page) =>
    LOCALES.map((locale) => ({
      url: absoluteUrl(pagePath(page, locale)),
      alternates: { languages: alternates(page) },
    })),
  );
}
