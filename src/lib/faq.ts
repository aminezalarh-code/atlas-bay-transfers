import type { Locale, Route } from "@/types";
import type { FaqItem } from "@/content/routes";
import type { BookingState } from "@/lib/booking";

export interface ResolvedFaq {
  q: string;
  a: string;
  /** Render the tracked booking link inside this answer. */
  action: boolean;
}

/**
 * FAQ answers on operator topics come from verified data:
 * - cost: confirmed starting fare per vehicle (with conditions), or the live-quote link;
 * - meeting / delay / return: the operator's confirmed terms.
 * Without verified data the honest fallback copy from src/content/routes.ts is used.
 */
export function resolveFaq(items: FaqItem[], route: Route, booking: BookingState, locale: Locale): ResolvedFaq[] {
  return items.map((item) => {
    const answer = item.topic ? topicAnswer(item.topic, route, booking, locale) : null;
    return { q: item.q, ...(answer ?? { a: item.a, action: false }) };
  });
}

function topicAnswer(
  topic: NonNullable<FaqItem["topic"]>,
  route: Route,
  booking: BookingState,
  locale: Locale,
): Omit<ResolvedFaq, "q"> | null {
  const en = locale === "en";
  const t = route.terms;
  switch (topic) {
    case "cost":
      return costAnswer(booking, locale);
    case "meeting":
      return t.meetingPoint ? { a: `${t.meetingPoint[locale]} ${src(en)}`, action: false } : null;
    case "delay": {
      const colon = en ? ":" : " :";
      const parts = [
        t.waitingTime && `${en ? "Waiting time" : "Temps d'attente"}${colon} ${t.waitingTime[locale]}`,
        t.flightDelay && `${en ? "Flight delays" : "Retard de vol"}${colon} ${t.flightDelay[locale]}`,
      ].filter(Boolean);
      if (parts.length === 0) return null;
      return { a: `${parts.join(". ")}. ${src(en)}`, action: false };
    }
    case "return":
      return t.returnBooking ? { a: `${t.returnBooking[locale]} ${src(en)}`, action: false } : null;
  }
}

function src(en: boolean): string {
  return en ? "(From the operator's booking terms.)" : "(Selon les conditions de réservation de l'opérateur.)";
}

function costAnswer(booking: BookingState, locale: Locale): Omit<ResolvedFaq, "q"> | null {
  if (booking.state === "unavailable") return null;
  const en = locale === "en";
  const { partner, fares } = booking;
  const sample = booking.state === "demo";

  if (booking.offer === "live_quote") {
    const who = sample ? (en ? "the demo partner" : "le partenaire de démo") : partner.name;
    return {
      a: en
        ? `Prices on this route are quoted live by ${who} for your date, group size and drop-off address. Use the link below to see the current total before you book; the price is${partner.pricingModel === "per_vehicle" ? " for the whole vehicle" : " per person"}.`
        : `Sur ce trajet, ${who} calcule le prix en direct selon votre date, votre groupe et votre adresse de dépose. Le lien ci-dessous affiche le total du jour avant de réserver ; le prix est${partner.pricingModel === "per_vehicle" ? " pour tout le véhicule" : " par personne"}.`,
      action: true,
    };
  }

  const fmt = new Intl.NumberFormat(en ? "en-GB" : "fr-FR", { style: "currency", currency: partner.currency, maximumFractionDigits: 0 });
  const unit = partner.pricingModel === "per_vehicle" ? (en ? "per vehicle" : "par véhicule") : en ? "per person" : "par personne";
  const sorted = [...fares].sort((a, b) => a.fromPrice - b.fromPrice);
  const lines = sorted.map((f) =>
    en
      ? `${f.vehicle.en}: from ${fmt.format(f.fromPrice)} ${unit}, up to ${f.maxPassengers} passengers and ${f.maxSuitcases} suitcases`
      : `${f.vehicle.fr} : à partir de ${fmt.format(f.fromPrice)} ${unit}, jusqu'à ${f.maxPassengers} passagers et ${f.maxSuitcases} valises`,
  );
  const prefix = sample ? (en ? "SAMPLE prices for testing only — " : "Prix d'EXEMPLE pour test uniquement — ") : "";
  const tail = en
    ? "The partner confirms the final total for your date, time and address before you pay."
    : "Le partenaire confirme le total définitif pour votre date, votre heure et votre adresse avant le paiement.";
  return { a: `${prefix}${lines.join(". ")}. ${tail}`, action: true };
}
