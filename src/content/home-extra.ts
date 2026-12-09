import type { Localized } from "@/types";
import type { AirportCode } from "@/types";

/**
 * Home page blocks added 2026-12-09: fleet, bases strip and FAQ. Only facts the owner confirmed
 * (src/data/company.ts): booking by WhatsApp or phone, price confirmed before the ride, door to door,
 * open 24/7, bases near six airports, three vehicle types. No prices, capacities, payment methods,
 * waiting times or extras (child seats, name signs…) until the owner confirms them.
 */
export const FLEET_UI: Localized<{ title: string; intro: string; examples: string; note: string }> = {
  en: {
    title: "Our cars",
    intro: "You book a type of vehicle. The exact model depends on the driver available for your trip.",
    examples: "For example",
    note: "Tell us how many people and how much luggage: we propose the right vehicle with the price, before the ride.",
  },
  fr: {
    title: "Nos véhicules",
    intro: "Vous réservez un type de véhicule. Le modèle exact dépend du chauffeur disponible pour votre trajet.",
    examples: "Par exemple",
    note: "Dites-nous combien de personnes et de bagages : nous proposons le bon véhicule avec le prix, avant le trajet.",
  },
};

/** North → south, as on a map. */
export const BASES_ORDER: AirportCode[] = ["TNG", "RBA", "FEZ", "CMN", "RAK", "AGA"];

export const BASES_UI: Localized<{ title: string; body: string; base: string }> = {
  en: {
    title: "Six bases, one number",
    body: "Our drivers start from bases near six airports, so a car is never far away. One WhatsApp number for all of them.",
    base: "Base",
  },
  fr: {
    title: "Six bases, un seul numéro",
    body: "Nos chauffeurs partent de bases proches de six aéroports : une voiture n'est jamais loin. Un seul numéro WhatsApp pour toutes.",
    base: "Base",
  },
};

export const HOME_FAQ: Localized<{ title: string; items: { q: string; a: string }[] }> = {
  en: {
    title: "Questions travelers ask",
    items: [
      {
        q: "How do I book a taxi?",
        a: "Choose your pickup (A) and drop-off (B) in the booking box, add the date, time and passengers, then press “Book on WhatsApp”: the message is written for you. You can also call us on 06 88 84 41 48. We reply with the vehicle and the price, and your trip is booked once you confirm.",
      },
      {
        q: "When do I know the price?",
        a: "Before the ride. We send it on WhatsApp or give it on the phone for your exact trip, vehicle and number of passengers.",
      },
      {
        q: "Can the driver pick me up at my hotel, riad or address?",
        a: "Yes. We drive door to door: airport, hotel, riad, apartment or any address. Write the exact address or the name of your hotel in the message.",
      },
      {
        q: "Do you only do airport transfers?",
        a: "No. We also drive between towns, for example Marrakech to Essaouira, Casablanca to Rabat or Fes to Chefchaouen. If your trip is not in the list, send it anyway and we tell you if we can do it.",
      },
      {
        q: "Which vehicle will I get?",
        a: "A sedan or SUV, a minivan or a van, depending on your group and your luggage. The exact model depends on the driver available; we confirm the vehicle with the price.",
      },
      {
        q: "Are you open at night and at weekends?",
        a: "Yes, we are open 24/7, including for early flights and late arrivals. Write or call at any time.",
      },
    ],
  },
  fr: {
    title: "Les questions des voyageurs",
    items: [
      {
        q: "Comment réserver un taxi ?",
        a: "Choisissez votre départ (A) et votre arrivée (B) dans le module de réservation, ajoutez la date, l'heure et le nombre de passagers, puis appuyez sur « Réserver sur WhatsApp » : le message est écrit pour vous. Vous pouvez aussi nous appeler au 06 88 84 41 48. Nous répondons avec le véhicule et le prix, et le trajet est réservé dès que vous confirmez.",
      },
      {
        q: "Quand est-ce que je connais le prix ?",
        a: "Avant le trajet. Nous l'envoyons sur WhatsApp ou le donnons au téléphone pour votre trajet exact, le véhicule et le nombre de passagers.",
      },
      {
        q: "Le chauffeur peut-il venir me chercher à mon hôtel, mon riad ou mon adresse ?",
        a: "Oui. Nous roulons de porte à porte : aéroport, hôtel, riad, appartement ou toute adresse. Écrivez l'adresse exacte ou le nom de votre hôtel dans le message.",
      },
      {
        q: "Faites-vous seulement des transferts aéroport ?",
        a: "Non. Nous roulons aussi entre les villes, par exemple Marrakech – Essaouira, Casablanca – Rabat ou Fès – Chefchaouen. Si votre trajet n'est pas dans la liste, envoyez-le quand même : nous vous disons si nous pouvons le faire.",
      },
      {
        q: "Quel véhicule vais-je avoir ?",
        a: "Une berline ou un SUV, un minivan ou un van, selon votre groupe et vos bagages. Le modèle exact dépend du chauffeur disponible ; nous confirmons le véhicule avec le prix.",
      },
      {
        q: "Êtes-vous ouverts la nuit et le week-end ?",
        a: "Oui, nous sommes ouverts 24h/24, 7j/7, y compris pour les vols très tôt et les arrivées tardives. Écrivez ou appelez à toute heure.",
      },
    ],
  },
};
