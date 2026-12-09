import type { Locale, ServiceTerms } from "@/types";
import type { FaqItem } from "@/content/routes";
import type { BookingState, PartnerBooking } from "@/lib/booking";

export interface ResolvedFaq {
  q: string;
  a: string;
  /** Render the tracked booking link inside this answer. */
  action: boolean;
}

/**
 * AtlasTaxiTransfers's own routes (state "direct"): the hand-written answers already speak as the operator;
 * the price question gets the WhatsApp booking action.
 * Partner routes: FAQ answers on operator topics come from the verified offer of THIS direction:
 * - cost: confirmed starting fare per vehicle (with capacity and conditions) or the live-quote link;
 * - meeting / delay / return: the operator's confirmed terms.
 * Without verified data the honest fallback copy is used.
 */
export function resolveFaq(items: FaqItem[], booking: BookingState, locale: Locale): ResolvedFaq[] {
  return items.map((item) => {
    if (booking.state === "direct") return { q: item.q, a: item.a, action: item.topic === "cost" };
    const answer = item.topic && booking.state !== "unavailable" ? topicAnswer(item.topic, booking, locale) : null;
    return { q: item.q, ...(answer ?? { a: item.a, action: false }) };
  });
}

function topicAnswer(topic: NonNullable<FaqItem["topic"]>, booking: PartnerBooking, locale: Locale): Omit<ResolvedFaq, "q"> | null {
  const en = locale === "en";
  const t: ServiceTerms = booking.offer.terms;
  const cite = en ? "(From the operator's booking terms.)" : "(Selon les conditions de réservation de l'opérateur.)";
  switch (topic) {
    case "cost":
      return costAnswer(booking, locale);
    case "meeting":
      return t.meetingPoint ? { a: `${t.meetingPoint[locale]} ${cite}`, action: false } : null;
    case "delay": {
      const colon = en ? ":" : " :";
      const parts = [
        t.waitingTime && `${en ? "Waiting time" : "Temps d'attente"}${colon} ${t.waitingTime[locale]}`,
        t.flightDelay && `${en ? "Flight delays" : "Retard de vol"}${colon} ${t.flightDelay[locale]}`,
      ].filter(Boolean);
      return parts.length ? { a: `${parts.join(". ")}. ${cite}`, action: false } : null;
    }
    case "coverage":
      return t.coverage ? { a: `${t.coverage[locale]} ${cite}`, action: false } : null;
    case "boards":
      return t.surfboards ? { a: `${t.surfboards[locale]} ${cite}`, action: false } : null;
    case "return":
      return t.returnBooking ? { a: `${t.returnBooking[locale]} ${cite}`, action: false } : null;
  }
}

function costAnswer({ state, partner, offer }: PartnerBooking, locale: Locale): Omit<ResolvedFaq, "q"> {
  const en = locale === "en";
  const sample = state === "demo";
  const perVehicle = offer.pricingBasis === "per_vehicle";

  if (offer.priceMode === "live_quote") {
    const who = sample ? (en ? "the demo partner" : "le partenaire de démo") : partner.name;
    return {
      a: en
        ? `Prices on this route are quoted live by ${who} for your date, group size and address. Use the link below to see the current total before you book; the price is${perVehicle ? " for the whole vehicle" : " per person"}.`
        : `Sur ce trajet, ${who} calcule le prix en direct selon votre date, votre groupe et votre adresse. Le lien ci-dessous affiche le total du jour avant de réserver ; le prix est${perVehicle ? " pour tout le véhicule" : " par personne"}.`,
      action: true,
    };
  }

  const fmt = new Intl.NumberFormat(en ? "en-GB" : "fr-FR", { style: "currency", currency: offer.currency, maximumFractionDigits: 0 });
  const unit = perVehicle ? (en ? "per vehicle" : "par véhicule") : en ? "per person" : "par personne";
  const lines = offer.vehicles
    .filter((v) => v.fromPrice !== undefined)
    .sort((a, b) => a.fromPrice! - b.fromPrice!)
    .map((v) =>
      en
        ? `${v.vehicle.en}: from ${fmt.format(v.fromPrice!)} ${unit}, up to ${v.maxPassengers} passengers and ${v.maxSuitcases} suitcases`
        : `${v.vehicle.fr} : à partir de ${fmt.format(v.fromPrice!)} ${unit}, jusqu'à ${v.maxPassengers} passagers et ${v.maxSuitcases} valises`,
    );
  const prefix = sample ? (en ? "SAMPLE prices for testing only — " : "Prix d'EXEMPLE pour test uniquement — ") : "";
  const tail = en
    ? "The partner confirms the final total for your date, time and address before you pay."
    : "Le partenaire confirme le total définitif pour votre date, votre heure et votre adresse avant le paiement.";
  return { a: `${prefix}${lines.join(". ")}. ${tail}`, action: true };
}
