import Link from "next/link";
import type { Locale, Route, ServiceTerms } from "@/types";
import type { BookingState } from "@/lib/booking";
import type { Placement } from "@/lib/attribution";
import { pathFor } from "@/lib/pages";
import { config } from "@/lib/config";
import { UI } from "@/content/ui";
import { BookingButton } from "@/components/BookingButton";

type Bookable = Exclude<BookingState, { state: "unavailable" }>;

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

/** No-JavaScript fallback on static hosting: the partner's own link (keeps their attribution). */
function staticFallbackHref(baseUrl: string): string {
  return /^https?:\/\//.test(baseUrl) ? baseUrl : `${config.basePath}/${baseUrl}`;
}

/**
 * The tracked booking action. Label depends on the offer:
 * confirmed starting fare → "Check price and book"; live quote only → "See the price with our partner".
 */
export function BookingCta({
  route,
  booking,
  locale,
  pageType,
  placement,
}: Omit<Props, "booking"> & { booking: Bookable }) {
  const ui = UI[locale].booking;
  const { partner } = booking;
  return (
    <BookingButton
      href={config.staticExport ? staticFallbackHref(partner.handoff.baseUrl) : handoffHref(route.id, locale, placement)}
      staticHandoff={config.staticExport ? { partner, routeParams: booking.routeParams } : undefined}
      label={booking.offer === "live_quote" ? ui.ctaLiveQuote : ui.cta}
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
  "extras",
];

/** Booking action + verified terms, or an honest unavailable state. Never a fake confirmation. */
export function BookingPanel({ route, booking, locale, pageType, placement }: Props) {
  const ui = UI[locale].booking;

  if (booking.state === "unavailable") {
    return (
      <div className="rounded-2xl border border-sand-200 bg-sand-100 p-5" role="status">
        <p className="font-bold text-ink">{ui.unavailableTitle}</p>
        <p className="mt-2 text-sm leading-relaxed text-ink-soft">{ui.unavailableBody}</p>
        <p className="mt-3 text-sm">
          <Link href={pathFor("how", locale)} className="font-semibold text-ocean-700 underline underline-offset-4">
            {ui.disclosureLink}
          </Link>
        </p>
      </div>
    );
  }

  const { partner, fares } = booking;
  const isDemo = booking.state === "demo";
  const priceUnit = partner.pricingModel === "per_vehicle" ? ui.perVehicle : ui.perPerson;
  const fmt = new Intl.NumberFormat(locale === "en" ? "en-GB" : "fr-FR", {
    style: "currency",
    currency: partner.currency,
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
  };
  const hasVerifiedTerms = TERM_KEYS.some((k) => route.terms[k]);

  return (
    <div className="rounded-2xl border border-sand-200 bg-white p-5 shadow-sm">
      {isDemo && (
        <p role="note" className="mb-3 rounded-md border-2 border-dashed border-warn-700 bg-warn-50 px-3 py-1.5 text-xs font-bold text-warn-700">
          {ui.demoTitle}
        </p>
      )}

      {fares.length > 0 && (
        <ul className="mb-3 grid gap-2">
          {fares.map((f) => (
            <li key={f.vehicle.en} className="flex flex-wrap items-baseline justify-between gap-x-4 rounded-lg bg-sand-50 px-4 py-2">
              <span>
                <span className="font-semibold">{f.vehicle[locale]}</span>
                <span className="block text-sm text-ink-soft">{ui.upTo(f.maxPassengers, f.maxSuitcases)}</span>
              </span>
              <span className="text-right">
                <span className="text-sm text-ink-soft">{ui.from} </span>
                <span className="text-xl font-bold">{fmt.format(f.fromPrice)}</span>
                <span className="block text-sm text-ink-soft">{priceUnit}</span>
                {f.status === "sample" && (
                  <span className="mt-1 block text-xs font-bold uppercase text-warn-700">{ui.sampleLabel}</span>
                )}
              </span>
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
        {TERM_KEYS.map((key) => {
          const value = route.terms[key]?.[locale];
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
