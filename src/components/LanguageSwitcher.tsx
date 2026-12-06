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
      className="inline-flex min-h-11 items-center rounded-full border border-ink/20 px-4 text-sm font-semibold hover:bg-sand-100"
    >
      {other.toUpperCase()}
      <span className="sr-only"> — {UI[locale].switchTo}</span>
    </Link>
  );
}
