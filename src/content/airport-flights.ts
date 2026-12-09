import type { Locale } from "@/types";
import type { Section } from "@/content/routes";
import type { FlightAirport } from "@/data/morocco-airports";

/**
 * Copy of the per-airport "departures and arrivals" pages, built around the searches people make in
 * France ("aéroport agadir départ" 320/month, "aéroport casablanca départ" 390, "aéroport oujda arrivée" 170…,
 * docs/research/keyword-volumes-flights-2026-12-09.md) and in the UK ("agadir airport departures",
 * "casablanca airport arrivals today"). Facts only: the live board is Avionio's; our bases are the six
 * airports with `base: true`. No prices, distances or times we have not confirmed.
 */
export interface AirportFlightsContent {
  title: string;
  description: string;
  h1: string;
  intro: string;
  boardTitle: string;
  sections: Section[];
  faq: { q: string; a: string }[];
}

/** French "de X" with elision: "d'Agadir", "de Fès". */
export function deFr(city: string): string {
  return /^[aeiouyàâäéèêëîïôöùûü]/i.test(city) ? `d'${city}` : `de ${city}`;
}

const BASES_EN = "Agadir, Marrakech, Casablanca, Rabat, Tangier and Fes";
const BASES_FR = "Agadir, Marrakech, Casablanca, Rabat, Tanger et Fès";

export function airportFlightsContent(a: FlightAirport, locale: Locale): AirportFlightsContent {
  const code = a.code;
  if (locale === "en") {
    const c = a.city.en;
    const transfer: Section = a.base
      ? {
          heading: `Private taxi from ${c} airport`,
          paragraphs: [
            `AtlasTaxiTransfers has a base near ${c} airport. Your driver takes you door to door to your hotel, riad or any address, in a car for your group only. Send us your flight number on WhatsApp: we confirm the vehicle and the price before the ride, and we are open 24/7.`,
          ],
        }
      : {
          heading: `Taxi from ${c} airport`,
          paragraphs: [
            `Our drivers start from bases near the airports of ${BASES_EN}; ${c} is not one of them. Send us your trip on WhatsApp anyway: we tell you quickly if we can do it, and we confirm the vehicle and the price before the ride.`,
          ],
        };
    return {
      title: `${c} Airport Arrivals & Departures Today (${code}) | AtlasTaxiTransfers`,
      description: `Live departures and arrivals of ${c} ${a.name} airport (${code}) today: times, flight numbers, delays. Landing in ${c}? Book a private taxi on WhatsApp 24/7.`,
      h1: `${c} airport: departures and arrivals today`,
      intro: `Today's flights at ${c} ${a.name} airport (${code}), updated live: departure and arrival times, flight numbers and delays. Landing soon? Book your private taxi from the airport in one message.`,
      boardTitle: `${c} airport (${code}) live flights`,
      sections: [
        {
          heading: `Departures from ${c} airport today`,
          paragraphs: [
            `The board shows today's departures from ${c} airport: scheduled time, destination, flight number and status (check-in open, boarding, departed or delayed). Flying out? Check the status before you leave for the airport.`,
          ],
        },
        {
          heading: `Arrivals at ${c} airport`,
          paragraphs: [
            `Press Arrivals to see the flights landing at ${c} today and whether they are on time. Picking someone up? Follow their flight here. Arriving yourself? Book your transfer so a driver is waiting for you.`,
          ],
        },
        transfer,
      ],
      faq: [
        {
          q: `How can I see today's departures from ${c} airport?`,
          a: `Open the board on this page: Departures lists the flights leaving ${c} (${code}) today with their time and status, and Arrivals lists the flights landing. It updates on its own.`,
        },
        {
          q: `Can I book a taxi from ${c} airport?`,
          a: a.base
            ? `Yes. Press "Book on WhatsApp", add your flight number, drop-off address and passengers. We confirm the vehicle and the price before the ride.`
            : `Send us your trip on WhatsApp. ${c} is not one of our bases (${BASES_EN}), so we tell you first if we can do it, then confirm the vehicle and the price.`,
        },
        {
          q: "Are these flight times official?",
          a: "The board is a free service of Avionio.com shown inside this page. Times can change at the last minute: always check with your airline.",
        },
      ],
    };
  }

  const c = a.city.fr;
  const de = deFr(c);
  const transfer: Section = a.base
    ? {
        heading: `Taxi privé depuis l'aéroport ${de}`,
        paragraphs: [
          `AtlasTaxiTransfers a une base près de l'aéroport ${de}. Votre chauffeur vous conduit de porte à porte à votre hôtel, riad ou adresse, dans une voiture pour votre groupe seulement. Envoyez-nous votre numéro de vol sur WhatsApp : nous confirmons le véhicule et le prix avant le trajet, 24h/24 et 7j/7.`,
        ],
      }
    : {
        heading: `Taxi depuis l'aéroport ${de}`,
        paragraphs: [
          `Nos chauffeurs partent de bases proches des aéroports ${deFr("Agadir")}, de Marrakech, de Casablanca, de Rabat, de Tanger et de Fès ; ${c} n'en fait pas partie. Envoyez-nous quand même votre trajet sur WhatsApp : nous vous disons vite si nous pouvons le faire, puis nous confirmons le véhicule et le prix avant le trajet.`,
        ],
      };
  return {
    title: `Aéroport ${de} : départs et arrivées du jour (${code}) | AtlasTaxiTransfers`,
    description: `Départs et arrivées en direct de l'aéroport ${de} (${code}) aujourd'hui : horaires, numéros de vol, retards. Taxi privé depuis l'aéroport sur WhatsApp 24h/24.`,
    h1: `Aéroport ${de} : départs et arrivées du jour`,
    intro: `Les vols du jour à l'aéroport ${de} ${a.name} (${code}), mis à jour en direct : horaires de départ et d'arrivée, numéros de vol et retards. Vous atterrissez bientôt ? Réservez votre taxi depuis l'aéroport en un message.`,
    boardTitle: `Vols en direct, aéroport ${de} (${code})`,
    sections: [
      {
        heading: `Départs de l'aéroport ${de} aujourd'hui`,
        paragraphs: [
          `Le tableau affiche les départs du jour de l'aéroport ${de} : heure prévue, destination, numéro de vol et statut (enregistrement ouvert, embarquement, décollé ou retardé). Vous partez ? Vérifiez le statut avant de prendre la route.`,
        ],
      },
      {
        heading: `Arrivées à l'aéroport ${de}`,
        paragraphs: [
          `Appuyez sur Arrivées pour voir les vols qui atterrissent à ${c} aujourd'hui et s'ils sont à l'heure. Vous venez chercher quelqu'un ? Suivez son vol ici. Vous arrivez vous-même ? Réservez votre transfert pour qu'un chauffeur vous attende.`,
        ],
      },
      transfer,
    ],
    faq: [
      {
        q: `Comment voir les départs de l'aéroport ${de} aujourd'hui ?`,
        a: `Ouvrez le tableau sur cette page : Départs liste les vols qui quittent ${c} (${code}) aujourd'hui avec leur heure et leur statut, et Arrivées les vols qui atterrissent. Il se met à jour tout seul.`,
      },
      {
        q: `Peut-on réserver un taxi depuis l'aéroport ${de} ?`,
        a: a.base
          ? `Oui. Appuyez sur « Réserver sur WhatsApp », ajoutez votre numéro de vol, l'adresse d'arrivée et le nombre de passagers. Nous confirmons le véhicule et le prix avant le trajet.`
          : `Envoyez-nous votre trajet sur WhatsApp. ${c} ne fait pas partie de nos bases (${BASES_FR}) : nous vous disons d'abord si nous pouvons le faire, puis nous confirmons le véhicule et le prix.`,
      },
      {
        q: "Ces horaires sont-ils officiels ?",
        a: "Le tableau est un service gratuit d'Avionio.com affiché dans cette page. Les horaires peuvent changer au dernier moment : vérifiez toujours auprès de votre compagnie.",
      },
    ],
  };
}
