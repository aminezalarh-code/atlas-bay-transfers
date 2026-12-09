import Link from "next/link";
import type { Locale } from "@/types";
import { getPage, pagePath } from "@/lib/pages";
import { UI } from "@/content/ui";

/** Links to the same page in the other language (preserves the current route). */
export function LanguageSwitcher({ pageId, locale }: { pageId: string; locale: Locale }) {
  const other: Locale = locale === "en" ? "fr" : "en";
  const page = getPage(pageId) ?? getPage("home")!;
  return (
    <Link
      href={pagePath(page, other)}
      hrefLang={other}
      lang={other}
      aria-label={UI[locale].switchLabel}
      className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-sand-300 bg-white/70 px-3 text-sm font-bold text-ink transition hover:border-ocean-700 hover:text-ocean-800"
    >
      {other.toUpperCase()}
      <span className="sr-only"> — {UI[locale].switchTo}</span>
    </Link>
  );
}
