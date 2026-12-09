import Link from "next/link";
import type { Locale } from "@/types";
import { pathFor } from "@/lib/pages";
import { UI } from "@/content/ui";
import { COMPANY } from "@/data/company";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { ChatIcon } from "@/components/Icons";
import { Logo } from "@/components/Logo";

/**
 * Sticky white header: logo, the six things people look for (airport transfers, between towns,
 * places to visit, live flights, how booking works, contact), language and a WhatsApp button with the number on it.
 * The header WhatsApp link has NO prefilled text on purpose: on route pages the first prefilled
 * link must stay the trip-specific one (checked by scripts/smoke.mjs).
 */
export function SiteHeader({ locale, pageId }: { locale: Locale; pageId: string }) {
  const ui = UI[locale];
  const en = locale === "en";
  const links = [
    { href: `${pathFor("home", locale)}#airports`, label: en ? "Airport transfers" : "Transferts aéroport" },
    { href: pathFor("driver", locale), label: en ? "Between towns" : "Entre villes" },
    { href: pathFor("destinations", locale), label: en ? "Places to visit" : "Que visiter" },
    { href: pathFor("flights", locale), label: en ? "Live flights" : "Vols en direct" },
    { href: pathFor("how", locale), label: en ? "How it works" : "Comment réserver" },
    { href: pathFor("contact", locale), label: ui.nav.contact },
  ];
  const waPlain = `https://wa.me/${COMPANY.phoneE164.replace(/^\+/, "")}`;
  return (
    <header className="sticky top-0 z-40 border-b border-sand-200 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/85">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-50 focus:rounded focus:bg-white focus:px-3 focus:py-2"
      >
        {ui.skip}
      </a>
      <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-2.5 xl:gap-6">
        <Link href={pathFor("home", locale)} className="shrink-0" aria-label="AtlasTaxiTransfers">
          <Logo />
        </Link>

        <nav aria-label={ui.nav.menu} className="ml-auto hidden xl:block">
          <ul className="flex items-center gap-0.5 text-[0.9rem]">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="inline-flex min-h-11 items-center whitespace-nowrap rounded-lg px-2.5 font-semibold text-ink-soft transition-colors hover:bg-sand-100 hover:text-ocean-800"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="ml-auto flex shrink-0 items-center gap-2 xl:ml-0">
          <LanguageSwitcher pageId={pageId} locale={locale} />
          <a
            href={waPlain}
            rel="nofollow noopener"
            target="_blank"
            className="inline-flex min-h-11 items-center gap-2 whitespace-nowrap rounded-lg bg-clay-600 px-3.5 text-sm font-bold text-white shadow-soft transition hover:bg-clay-700"
          >
            <ChatIcon className="h-5 w-5" />
            <span className="hidden sm:inline">{COMPANY.phoneDisplay}</span>
            <span className="sr-only sm:hidden">WhatsApp {COMPANY.phoneDisplay}</span>
          </a>
        </div>
      </div>

      {/* Small screens: the same links, scrollable, under the logo row. */}
      <nav aria-label={ui.nav.menu} className="border-t border-sand-200 xl:hidden">
        <ul className="mx-auto flex max-w-6xl gap-1 overflow-x-auto whitespace-nowrap px-3 py-1 text-sm">
          {links.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="inline-flex min-h-10 items-center rounded-lg px-3 font-semibold text-ink-soft hover:bg-sand-100 hover:text-ocean-800">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
