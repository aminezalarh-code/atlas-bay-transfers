import type { Locale } from "@/types";
import { COMPANY, telHref } from "@/data/company";
import { ChatIcon, PhoneIcon } from "@/components/Icons";

/** Closing band on general pages: message or call us. Route pages use their trip-specific booking panel instead. */
/** `bg`: section background, so it never matches the section above it. */
export function CallToAction({ locale, title, body, bg = "bg-sand-50" }: { locale: Locale; title: string; body: string; bg?: string }) {
  const en = locale === "en";
  const wa = `https://wa.me/${COMPANY.phoneE164.replace(/^\+/, "")}`;
  return (
    <section aria-labelledby="cta-title" className={bg}>
      <div className="mx-auto max-w-6xl px-4 py-14">
        <div className="relative overflow-hidden rounded-2xl bg-saffron-600 px-6 py-10 text-ink shadow-lift sm:px-12 sm:py-12">
          <div aria-hidden="true" className="zellige absolute inset-0" />
                    <div className="relative grid gap-6 md:grid-cols-[1fr_auto] md:items-center">
            <div>
              <h2 id="cta-title" className="font-display text-3xl sm:text-4xl">{title}</h2>
              <p className="mt-3 max-w-2xl leading-relaxed text-ink/80">{body}</p>
              <p className="mt-3 text-sm font-bold text-ink">{COMPANY.openingHours[locale]}</p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-1">
              <a
                href={wa}
                rel="nofollow noopener"
                target="_blank"
                className="inline-flex min-h-13 items-center justify-center gap-2 rounded-xl bg-clay-600 px-6 text-lg font-bold text-white shadow-soft transition hover:bg-clay-500"
              >
                <ChatIcon className="h-6 w-6" />
                {en ? "Message us on WhatsApp" : "Écrire sur WhatsApp"}
              </a>
              <a
                href={telHref}
                className="inline-flex min-h-13 items-center justify-center gap-2 rounded-xl border-2 border-ink bg-white/40 px-6 text-lg font-bold text-ink transition hover:bg-white"
              >
                <PhoneIcon className="h-5 w-5" />
                {COMPANY.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
