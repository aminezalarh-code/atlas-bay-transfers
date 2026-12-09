import Link from "next/link";
import type { Locale, Route, ServiceTerms } from "@/types";
import type { BookingState, Bookable, PartnerBooking } from "@/lib/booking";
import { buildPartnerUrl, type Placement } from "@/lib/attribution";
import { pathFor } from "@/lib/pages";
import { config } from "@/lib/config";
import { UI } from "@/content/ui";
import { getDestination } from "@/data/airports";
import { BookingButton } from "@/components/BookingButton";
import { DirectBooking } from "@/components/DirectBooking";
import { COMPANY, VEHICLE_TYPES, telHref, whatsappHref } from "@/data/company";
import { CarIcon } from "@/components/Icons";

interface Props {
  route: Route;
  booking: BookingState;
  locale: Locale;
  pageType: "hub" | "route";
  placement: Placement;
}

export function handoffHref(routeId: string, locale: Locale, placement: Placement): string {
  return `/go/${routeId}/?lang=${locale}&placement=${placement}`;
}

/**
 * Static hosting only: href used when JavaScript is off — the route-specific partner link with
 * referral ID and a sub-ID marked "nojs". With JavaScript, BookingButton builds a fresh sub-ID.
 */
function staticFallbackHref(booking: PartnerBooking, routeId: string, locale: Locale, placement: Placement): string {
  const placeholder = "https://static.invalid/";
  const url = buildPartnerUrl({
    partner: booking.partner,
    offer: booking.offer,
    ctx: { routeId, locale, placement, clickId: "nojs" },
    origin: placeholder,
  }).toString();
  return url.startsWith(placeholder) ? `${config.basePath}/${url.slice(placeholder.length)}` : url;
}

/**
 * The tracked booking action for ONE route direction. Label depends on the offer:
 * confirmed starting fare → "Check price and book"; live quote → "See the price with our partner".
 */
export function BookingCta({
  route,
  booking,
  locale,
  pageType,
  placement,
  compact,
}: Omit<Props, "booking"> & { booking: Bookable; compact?: boolean }) {
  const ui = UI[locale].booking;
  if (booking.state === "direct") {
    const d = UI[locale].direct;
    return (
      <DirectBooking
        whatsappHref={whatsappHref(d.message(route.from[locale], route.to[locale]))}
        telHref={telHref}
        whatsappLabel={d.whatsapp}
        callLabel={d.call}
        routeId={route.id}
        lang={locale}
        pageType={pageType}
        placement={placement}
        compact={compact}
      />
    );
  }
  const { partner, offer } = booking;
  return (
    <BookingButton
      href={config.staticExport ? staticFallbackHref(booking, route.id, locale, placement) : handoffHref(route.id, locale, placement)}
      staticHandoff={
        config.staticExport
          ? { partner, offer: { bookingUrl: offer.bookingUrl, bookingUrlByLocale: offer.bookingUrlByLocale, referral: offer.referral, currency: offer.currency } }
          : undefined
      }
      tracking={{ subIdMaxLength: partner.tracking.subIdMaxLength, subIdFormat: partner.tracking.subIdFormat }}
      label={offer.priceMode === "live_quote" ? ui.ctaLiveQuote : ui.cta}
      routeId={route.id}
      lang={locale}
      pageType={pageType}
      partnerId={partner.id}
      placement={placement}
      bookingState={booking.state}
    />
  );
}

const TERM_KEYS: (keyof ServiceTerms)[] = [
  "meetingPoint",
  "waitingTime",
  "flightDelay",
  "cancellation",
  "childSeats",
  "returnBooking",
  "coverage",
  "surfboards",
  "extras",
];

/**
 * Rows always shown (with "shown by the partner before you pay" until confirmed), plus optional rows:
 * areas served only once confirmed, surfboards on surf destinations or once confirmed.
 */
function shownTerm(key: keyof ServiceTerms, route: Route, terms: ServiceTerms): boolean {
  if (terms[key]) return true;
  if (key === "coverage") return false;
  if (key === "surfboards") return getDestination(route.airport, route.destinationId).traits.includes("surf");
  return true;
}

/** Booking action + verified offer for this direction, or an honest unavailable state. */
export function BookingPanel({ route, booking, locale, pageType, placement }: Props) {
  const ui = UI[locale].booking;

  if (booking.state === "direct") {
    const d = UI[locale].direct;
    return (
      <div className="overflow-hidden rounded-card border border-sand-200 bg-white shadow-lift">
        <div className="zellige-light relative bg-ocean-800 px-5 pb-5 pt-5 text-white">
          <p className="font-display text-xl font-semibold">{d.title}</p>
          <p className="mt-1 flex items-center gap-2 text-sm text-ocean-100">
            <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-saffron-400 opacity-60" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-saffron-400" />
            </span>
            {COMPANY.openingHours[locale]} · {COMPANY.phoneDisplay}
          </p>
        </div>
        <div className="p-5">
        <div>
          <BookingCta route={route} booking={booking} locale={locale} pageType={pageType} placement={placement} />
        </div>
        <p className="mt-3 text-sm leading-relaxed text-ink-soft">{d.note}</p>
        <h3 className="mt-5 text-xs font-bold uppercase tracking-[0.16em] text-ink-soft">{d.vehiclesTitle}</h3>
        <ul className="mt-2 grid gap-2">
          {VEHICLE_TYPES.map((v) => (
            <li key={v.id} className="flex gap-3 rounded-xl bg-sand-50 px-3.5 py-2.5">
              <CarIcon className="mt-0.5 h-5 w-5 shrink-0 text-ocean-700" />
              <span>
                <span className="font-semibold">{v.name[locale]}</span>
                <span className="block text-sm text-ink-soft">{v.forWhom[locale]}</span>
                <span className="block text-xs text-ink-soft">{d.examples(v.examples)}</span>
              </span>
            </li>
          ))}
        </ul>
        <p className="mt-2 text-xs leading-relaxed text-ink-soft">{d.vehicleNote}</p>
        <p className="mt-4 border-t border-sand-200 pt-3 text-xs text-ink-soft">
          {d.operated}{" "}
          <Link href={pathFor("how", locale)} className="underline underline-offset-2">
            {ui.disclosureLink}
          </Link>
        </p>
        </div>
      </div>
    );
  }

  if (booking.state === "unavailable") {
    return (
      <div className="rounded-2xl border border-sand-200 bg-sand-100 p-5" role="status">
        <p className="font-bold text-ink">{ui.unavailableTitle}</p>
        <p className="mt-2 text-sm leading-relaxed text-ink-soft">{ui.unavailableBody}</p>
        <p className="mt-2 text-sm">
          <a href={telHref} className="font-semibold text-ocean-700 underline underline-offset-4">
            {COMPANY.phoneDisplay}
          </a>{" "}
          <span className="text-ink-soft">({COMPANY.openingHours[locale]})</span>
        </p>
        <p className="mt-3 text-sm">
          <Link href={pathFor("how", locale)} className="font-semibold text-ocean-700 underline underline-offset-4">
            {ui.disclosureLink}
          </Link>
        </p>
      </div>
    );
  }

  const { partner, offer } = booking;
  const isDemo = booking.state === "demo";
  const fixed = offer.priceMode === "fixed_from";
  const priceUnit = offer.pricingBasis === "per_vehicle" ? ui.perVehicle : ui.perPerson;
  const fmt = new Intl.NumberFormat(locale === "en" ? "en-GB" : "fr-FR", {
    style: "currency",
    currency: offer.currency,
    maximumFractionDigits: 0,
  });
  const termLabels: Record<keyof ServiceTerms, string> = {
    meetingPoint: ui.meetingPoint,
    waitingTime: ui.waiting,
    flightDelay: ui.delay,
    cancellation: ui.cancellation,
    childSeats: ui.childSeats,
    returnBooking: ui.returnBooking,
    extras: ui.extras,
    coverage: ui.coverage,
    surfboards: ui.surfboards,
  };
  const hasVerifiedTerms = TERM_KEYS.some((k) => offer.terms[k]);

  return (
    <div className="rounded-2xl border border-sand-200 bg-white p-5 shadow-sm">
      {booking.state === "testing" && (
        <p role="note" className="mb-3 rounded-md border-2 border-dashed border-warn-700 bg-warn-50 px-3 py-1.5 text-xs font-bold text-warn-700">
          {ui.testingTitle}
        </p>
      )}
      {isDemo && (
        <p role="note" className="mb-3 rounded-md border-2 border-dashed border-warn-700 bg-warn-50 px-3 py-1.5 text-xs font-bold text-warn-700">
          {ui.demoTitle}
        </p>
      )}

      {offer.vehicles.length > 0 && (
        <ul className="mb-3 grid gap-2">
          {offer.vehicles.map((v) => (
            <li key={v.vehicle.en} className="flex flex-wrap items-baseline justify-between gap-x-4 rounded-lg bg-sand-50 px-4 py-2">
              <span>
                <span className="font-semibold">{v.vehicle[locale]}</span>
                <span className="block text-sm text-ink-soft">{ui.upTo(v.maxPassengers, v.maxSuitcases)}</span>
              </span>
              {fixed && v.fromPrice !== undefined && (
                <span className="text-right">
                  <span className="text-sm text-ink-soft">{ui.from} </span>
                  <span className="text-xl font-bold">{fmt.format(v.fromPrice)}</span>
                  <span className="block text-sm text-ink-soft">{priceUnit}</span>
                  {isDemo && <span className="mt-1 block text-xs font-bold uppercase text-warn-700">{ui.sampleLabel}</span>}
                </span>
              )}
            </li>
          ))}
        </ul>
      )}

      <BookingCta route={route} booking={booking} locale={locale} pageType={pageType} placement={placement} />
      <p className="mt-2 text-sm text-ink-soft">{ui.ctaNote}</p>
      {isDemo && <p className="mt-1 text-sm font-semibold text-warn-700">{ui.demoBody}</p>}
      <p className="mt-1 text-sm text-ink-soft">{ui.liveQuote}</p>

      <h3 className="mt-5 text-sm font-bold uppercase tracking-wider text-ink-soft">{ui.termsTitle}</h3>
      <dl className="mt-2 grid gap-x-4 gap-y-1 text-sm sm:grid-cols-[max-content_1fr]">
        {TERM_KEYS.filter((key) => shownTerm(key, route, offer.terms)).map((key) => {
          const value = offer.terms[key]?.[locale];
          return (
            <div key={key} className="contents">
              <dt className="font-semibold">{termLabels[key]}</dt>
              <dd className={value ? "" : "text-ink-soft"}>{value ?? ui.toConfirm}</dd>
            </div>
          );
        })}
      </dl>
      {hasVerifiedTerms && (
        <p className="mt-2 text-xs text-ink-soft">
          {partner.termsUrl ? (
            <a href={partner.termsUrl} rel="noopener" className="underline underline-offset-2">
              {ui.termsSource}
            </a>
          ) : (
            ui.termsSource
          )}
        </p>
      )}

      <p className="mt-4 border-t border-sand-200 pt-3 text-xs text-ink-soft">
        {booking.state === "live" && <>{ui.operatedBy(partner.operator?.legalName ?? partner.name)} </>}
        {ui.disclosure}{" "}
        <Link href={pathFor("how", locale)} className="underline underline-offset-2">
          {ui.disclosureLink}
        </Link>
      </p>
    </div>
  );
}
