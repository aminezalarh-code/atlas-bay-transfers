import Link from "next/link";
import type { Locale } from "@/types";
import { pathFor } from "@/lib/pages";
import { config } from "@/lib/config";
import { UI } from "@/content/ui";
import { COMPANY } from "@/data/company";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { ChatIcon } from "@/components/Icons";

/**
 * Sticky header: logo, the three things people look for (airports, how booking works, contact),
 * language and a WhatsApp shortcut that is always one tap away.
 * The header WhatsApp link has NO prefilled text on purpose: on route pages the first prefilled
 * link must stay the trip-specific one (checked by scripts/smoke.mjs).
 */
export function SiteHeader({ locale, pageId }: { locale: Locale; pageId: string }) {
  const ui = UI[locale];
  const en = locale === "en";
  const links = [
    { href: `${pathFor("home", locale)}#airports`, label: en ? "Airports" : "Aéroports" },
    { href: pathFor("driver", locale), label: en ? "Between towns" : "Entre villes" },
    { href: pathFor("how", locale), label: ui.nav.how },
    { href: pathFor("contact", locale), label: ui.nav.contact },
  ];
  const waPlain = `https://wa.me/${COMPANY.phoneE164.replace(/^\+/, "")}`;
  return (
    <header className="sticky top-0 z-30 border-b border-sand-200/70 bg-sand-50/85 backdrop-blur-md supports-[backdrop-filter]:bg-sand-50/70">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-50 focus:rounded focus:bg-white focus:px-3 focus:py-2"
      >
        {ui.skip}
      </a>
      <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-2.5 sm:gap-6">
        <Link href={pathFor("home", locale)} className="group flex shrink-0 items-center gap-2.5" aria-label="Atlas Bay Transfers">
          {/* eslint-disable-next-line @next/next/no-img-element -- tiny static SVG, no optimisation needed */}
          <img
            src={`${config.basePath}/brand/logo-mark.svg`}
            alt=""
            width={44}
            height={44}
            className="h-10 w-10 transition-transform duration-500 group-hover:-rotate-6 sm:h-11 sm:w-11"
          />
          <span className="leading-none">
            <span className="block font-display text-xl font-semibold text-ocean-800 sm:text-[1.35rem]">Atlas Bay</span>
            <span className="mt-0.5 block text-[0.62rem] font-bold uppercase tracking-[0.32em] text-clay-600">Transfers</span>
          </span>
        </Link>

        <nav aria-label={ui.nav.menu} className="ml-auto hidden md:block">
          <ul className="flex items-center gap-1 text-[0.95rem]">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="inline-flex min-h-11 items-center rounded-full px-3.5 font-medium text-ink-soft transition-colors hover:bg-sand-100 hover:text-ink"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="ml-auto flex items-center gap-2 md:ml-0">
          <LanguageSwitcher pageId={pageId} locale={locale} />
          <a
            href={waPlain}
            rel="nofollow noopener"
            target="_blank"
            className="inline-flex min-h-11 items-center gap-2 rounded-full bg-ocean-700 px-4 text-sm font-bold text-white shadow-soft transition hover:bg-ocean-800"
          >
            <ChatIcon className="h-5 w-5" />
            <span className="hidden sm:inline">WhatsApp</span>
            <span className="sr-only sm:hidden">WhatsApp {COMPANY.phoneDisplay}</span>
          </a>
        </div>
      </div>

      {/* Mobile: the same three links, scrollable, under the logo row. */}
      <nav aria-label={ui.nav.menu} className="border-t border-sand-200/60 md:hidden">
        <ul className="mx-auto flex max-w-6xl gap-1 overflow-x-auto whitespace-nowrap px-3 py-1 text-sm">
          {links.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="inline-flex min-h-10 items-center rounded-full px-3 font-medium text-ink-soft hover:bg-sand-100 hover:text-ink">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
