import type { Localized } from "@/types";

/**
 * Wording of the A → B trip planner (home page and "between towns" page). No prices, capacities or
 * policies: the form only prepares the WhatsApp message; we confirm the trip, vehicle and price.
 */
export interface PlannerTrip {
  from: string;
  to: string;
  date: string;
  time: string;
  passengers: string;
}

export const PLANNER_UI: Localized<{
  title: string;
  from: string;
  to: string;
  fromPlaceholder: string;
  toPlaceholder: string;
  swap: string;
  date: string;
  time: string;
  passengers: string;
  airports: string;
  towns: string;
  typed: (text: string) => string;
  whatsapp: string;
  call: string;
  details: string;
  note: string;
  popular: string;
  message: (t: PlannerTrip) => string;
}> = {
  en: {
    title: "Where do you want to go?",
    from: "From",
    to: "To",
    fromPlaceholder: "Airport, town or hotel",
    toPlaceholder: "Airport, town or hotel",
    swap: "Swap pickup and drop-off",
    date: "Date",
    time: "Time",
    passengers: "Passengers",
    airports: "Airports",
    towns: "Towns",
    typed: (text) => `Use “${text}”`,
    whatsapp: "Book on WhatsApp",
    call: "Call us",
    details: "See this trip: route, time and questions",
    note: "WhatsApp opens with your trip written for you. Add your exact address and luggage, press send, and we confirm the vehicle and the price before the ride.",
    popular: "Popular trips",
    message: (t) =>
      [
        `Hello AtlasTaxiTransfers, I would like to book a private taxi: ${t.from || "…"} → ${t.to || "…"}.`,
        `Date: ${t.date}`,
        `Time: ${t.time}`,
        `Passengers: ${t.passengers}`,
        "Luggage:",
        "Exact pickup address or flight number:",
      ].join("\n"),
  },
  fr: {
    title: "Où voulez-vous aller ?",
    from: "Départ",
    to: "Arrivée",
    fromPlaceholder: "Aéroport, ville ou hôtel",
    toPlaceholder: "Aéroport, ville ou hôtel",
    swap: "Inverser départ et arrivée",
    date: "Date",
    time: "Heure",
    passengers: "Passagers",
    airports: "Aéroports",
    towns: "Villes",
    typed: (text) => `Utiliser « ${text} »`,
    whatsapp: "Réserver sur WhatsApp",
    call: "Appeler",
    details: "Voir ce trajet : itinéraire, durée et questions",
    note: "WhatsApp s'ouvre avec votre trajet déjà écrit. Ajoutez l'adresse exacte et les bagages, envoyez, et nous confirmons le véhicule et le prix avant le trajet.",
    popular: "Trajets populaires",
    message: (t) =>
      [
        `Bonjour AtlasTaxiTransfers, je voudrais réserver un taxi privé : ${t.from || "…"} → ${t.to || "…"}.`,
        `Date : ${t.date}`,
        `Heure : ${t.time}`,
        `Passagers : ${t.passengers}`,
        "Bagages :",
        "Adresse exacte de prise en charge ou numéro de vol :",
      ].join("\n"),
  },
};
