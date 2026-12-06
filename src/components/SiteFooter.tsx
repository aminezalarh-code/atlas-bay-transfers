import Link from "next/link";
import type { Locale } from "@/types";
import { pathFor } from "@/lib/pages";
import { config } from "@/lib/config";
import { UI } from "@/content/ui";
import { AIRPORTS } from "@/data/airports";
import { airportLabel, hubPageId } from "@/lib/seo";
import { hubRoute } from "@/data/routes";
import { isLinkable } from "@/lib/launch";

export function SiteFooter({ locale }: { locale: Locale }) {
  const ui = UI[locale];
  const links = [
    // Production links only to launched airport hubs; demo/staging link to all.
    ...AIRPORTS.filter((a) => isLinkable(hubRoute(a.code), config)).map((a) => ({ id: hubPageId(a.code), label: airportLabel(a.code, locale) })),
    { id: "how", label: ui.nav.how },
    { id: "about", label: ui.nav.about },
    { id: "contact", label: ui.nav.contact },
    { id: "privacy", label: ui.nav.privacy },
    { id: "legal", label: ui.nav.legal },
  ];
  return (
    <footer className="mt-auto bg-ink text-sand-100">
      <div className="mx-auto max-w-5xl px-4 py-10">
        <p className="max-w-2xl text-sm leading-relaxed text-sand-200">{ui.footer.tagline}</p>
        <ul className="mt-6 grid grid-cols-1 gap-x-6 gap-y-1 text-sm sm:grid-cols-2 md:grid-cols-4">
          {links.map((l) => (
            <li key={l.id}>
              <Link href={pathFor(l.id, locale)} className="inline-flex min-h-11 items-center underline-offset-4 hover:underline">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-xs text-sand-200/80">
          © {new Date().getFullYear()} {ui.footer.rights}
          {!config.indexable && <> · {ui.footer.staging}</>}
        </p>
      </div>
    </footer>
  );
}
