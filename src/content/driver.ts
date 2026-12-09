import type { Localized } from "@/types";

/**
 * Town-to-town private driver: form labels, the prefilled WhatsApp message and the trips people
 * search for most (keyword research 2026-12-06, docs/research/keywords-2026-12-06.csv: town-to-town
 * searches with no airport). Only town names here: no distances, prices or times.
 */
export const DRIVER_UI: Localized<{
  title: string;
  from: string;
  to: string;
  fromPlaceholder: string;
  toPlaceholder: string;
  swap: string;
  whatsapp: string;
  call: string;
  note: string;
  popular: string;
  message: (from: string, to: string) => string;
  trips: { from: string; to: string }[];
}> = {
  en: {
    title: "Where are you going?",
    from: "From (town, hotel or address)",
    to: "To",
    fromPlaceholder: "e.g. Taghazout",
    toPlaceholder: "e.g. Essaouira",
    swap: "Swap the two towns",
    whatsapp: "Send on WhatsApp",
    call: "Call",
    note: "WhatsApp opens with your trip filled in: add the date, time, exact addresses, passengers and luggage. We confirm whether we can do the trip, the vehicle type and the price before the ride.",
    popular: "Trips travelers often ask for",
    message: (from, to) =>
      `Hello Atlas Bay Transfers, I would like a private driver between two towns: ${from || "…"} → ${to || "…"}.
Date and time:
Pickup address:
Drop-off address:
Passengers:
Luggage:
One way or return (driver waits)?:
Vehicle type (sedan/SUV, minivan or van): `,
    trips: [
      { from: "Taghazout", to: "Essaouira" },
      { from: "Taghazout", to: "Imsouane" },
      { from: "Essaouira", to: "Imsouane" },
      { from: "Marrakech", to: "Essaouira" },
      { from: "Chefchaouen", to: "Akchour" },
      { from: "Chefchaouen", to: "Tetouan" },
      { from: "Tangier", to: "Asilah" },
      { from: "Asilah", to: "Chefchaouen" },
      { from: "Tetouan", to: "Martil" },
      { from: "Fes", to: "Chefchaouen" },
      { from: "Meknes", to: "Ifrane" },
      { from: "Fes", to: "Meknes" },
    ],
  },
  fr: {
    title: "Où allez-vous ?",
    from: "Départ (ville, hôtel ou adresse)",
    to: "Arrivée",
    fromPlaceholder: "ex. Taghazout",
    toPlaceholder: "ex. Essaouira",
    swap: "Inverser les deux villes",
    whatsapp: "Envoyer sur WhatsApp",
    call: "Appeler",
    note: "WhatsApp s'ouvre avec votre trajet déjà rempli : ajoutez la date, l'heure, les adresses exactes, les passagers et les bagages. Nous confirmons si le trajet est possible, le type de véhicule et le prix avant le trajet.",
    popular: "Trajets souvent demandés",
    message: (from, to) =>
      `Bonjour Atlas Bay Transfers, je souhaite un chauffeur privé entre deux villes : ${from || "…"} → ${to || "…"}.
Date et heure :
Adresse de départ :
Adresse d'arrivée :
Passagers :
Bagages :
Aller simple ou aller-retour (le chauffeur attend) ? :
Type de véhicule (berline/SUV, minivan ou van) : `,
    trips: [
      { from: "Taghazout", to: "Essaouira" },
      { from: "Taghazout", to: "Imsouane" },
      { from: "Essaouira", to: "Imsouane" },
      { from: "Marrakech", to: "Essaouira" },
      { from: "Chefchaouen", to: "Akchour" },
      { from: "Chefchaouen", to: "Tétouan" },
      { from: "Tanger", to: "Asilah" },
      { from: "Asilah", to: "Chefchaouen" },
      { from: "Tétouan", to: "Martil" },
      { from: "Fès", to: "Chefchaouen" },
      { from: "Meknès", to: "Ifrane" },
      { from: "Fès", to: "Meknès" },
    ],
  },
};
