import Link from "next/link";
import type { Locale } from "@/types";
import { pathFor } from "@/lib/pages";
import { getRoute } from "@/data/routes";
import { isLinkable } from "@/lib/launch";
import { config } from "@/lib/config";
import { UI } from "@/content/ui";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";

export function SiteHeader({ locale, pageId }: { locale: Locale; pageId: string }) {
  const ui = UI[locale];
  // Production links only to launched airport hubs; demo/staging link to both.
  const links = [
    ...(isLinkable(getRoute("aga-agadir")!, config) ? [{ href: pathFor("route:aga-agadir", locale), label: ui.nav.agadir }] : []),
    ...(isLinkable(getRoute("rak-marrakech")!, config) ? [{ href: pathFor("route:rak-marrakech", locale), label: ui.nav.marrakech }] : []),
    { href: pathFor("how", locale), label: ui.nav.how },
  ];
  return (
    <header className="border-b border-sand-200 bg-sand-50">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-50 focus:rounded focus:bg-white focus:px-3 focus:py-2"
      >
        {ui.skip}
      </a>
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-3">
        <Link href={pathFor("home", locale)} className="flex items-center gap-2.5" aria-label="Atlas Bay Transfers">
          {/* eslint-disable-next-line @next/next/no-img-element -- tiny static SVG, no optimisation needed */}
          <img src={`${config.basePath}/brand/logo-mark.svg`} alt="" width={40} height={40} className="h-10 w-10" />
          <span className="leading-none">
            <span className="block font-display text-xl font-bold tracking-tight text-ocean-800">Atlas Bay</span>
            <span className="block text-[0.65rem] font-bold uppercase tracking-[0.3em] text-clay-600">Transfers</span>
          </span>
        </Link>
        <LanguageSwitcher pageId={pageId} locale={locale} />
      </div>
      <nav aria-label={ui.nav.menu} className="mx-auto max-w-5xl overflow-x-auto px-4 pb-2">
        <ul className="flex gap-1 whitespace-nowrap text-sm">
          {links.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="inline-flex min-h-11 items-center rounded-full px-3 font-medium text-ink-soft hover:bg-sand-100 hover:text-ink">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
