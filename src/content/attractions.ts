import type { Locale } from "@/types";
import type { Attraction } from "@/data/attractions";
import { getMoroccoDestination } from "@/data/destinations";
import { ATTRACTION_COPY } from "@/content/place-copy";
import { destinationContent, shortName } from "@/content/destinations";

/**
 * Booking parts of a place page (the guide text itself is in attraction-copy.ts): WhatsApp message,
 * button label, the "getting there" band and the taxi FAQ. Same service facts as the destination pages:
 * our bases, WhatsApp booking, vehicle and price confirmed before the ride.
 */
export function attractionExtras(at: Attraction, locale: Locale) {
  const d = getMoroccoDestination(at.destinationId)!;
  const name = ATTRACTION_COPY[at.id][locale].name;
  const gettingThere = destinationContent(d, locale).gettingThere;
  const city = shortName(d, locale);

  if (d.noLocalService) {
    const dc = destinationContent(d, locale);
    return locale === "en"
      ? { bookLabel: "Plan your Morocco trip on WhatsApp", gettingThereTitle: dc.gettingThereTitle, gettingThere, waMessage: dc.waMessage, taxiFaq: { q: `Can you drive me to ${name}?`, a: gettingThere } }
      : { bookLabel: "Préparer mon voyage sur WhatsApp", gettingThereTitle: dc.gettingThereTitle, gettingThere, waMessage: dc.waMessage, taxiFaq: { q: "Pouvez-vous m'y conduire en taxi ?", a: gettingThere } };
  }

  if (locale === "en") {
    return {
      bookLabel: `Book a taxi to ${name}`,
      gettingThereTitle: "Getting there with a private driver",
      gettingThere,
      waMessage: `Hello AtlasTaxiTransfers, I would like a private taxi to ${name} (${city}).
From (airport, hotel or town):
Date and time:
Passengers:
Luggage:`,
      taxiFaq: { q: `How do I get to ${name} by taxi?`, a: gettingThere },
    };
  }
  return {
    bookLabel: "Réserver un taxi pour y aller",
    gettingThereTitle: "Y aller avec un chauffeur privé",
    gettingThere,
    waMessage: `Bonjour AtlasTaxiTransfers, je voudrais un taxi privé pour ${name} (${city}).
Départ (aéroport, hôtel ou ville) :
Date et heure :
Passagers :
Bagages :`,
    taxiFaq: { q: "Comment y aller en taxi depuis l'aéroport ou mon hôtel ?", a: gettingThere },
  };
}
