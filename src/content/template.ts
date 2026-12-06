import type { Locale, Route } from "@/types";
import { getAirport, getDestination } from "@/data/airports";
import { ROUTE_CONTENT, type FaqItem, type RouteContent, type Section } from "@/content/routes";

/**
 * Reusable route page template (EN/FR) for every airport and both directions.
 * Hand-written copy in src/content/routes.ts overrides it for a route when present.
 * Rules: general traveler guidance only — anything the operator decides (meeting point,
 * waiting, delays, returns, boards, child seats) comes from the verified offer, never from copy.
 */
export function routeContent(route: Route, locale: Locale): RouteContent {
  return ROUTE_CONTENT[route.id]?.[locale] ?? (locale === "en" ? english(route) : french(route));
}

/** Full brand suffix when it fits the 70-character title budget, short one otherwise. */
function brand(main: string): string {
  const full = `${main} | Atlas Bay Transfers`;
  return full.length <= 70 ? full : `${main} | Atlas Bay`;
}

function ctx(route: Route) {
  const a = getAirport(route.airport);
  const dest = getDestination(route.airport, route.destinationId);
  return {
    a,
    dest,
    code: a.code,
    medina: dest.traits.includes("medina"),
    surf: dest.traits.includes("surf"),
    bigCity: dest.traits.includes("big_city"),
    hub: dest.isAirportCity,
    outbound: route.direction === "from_airport",
  };
}

/* ──────────────────────────────── English ──────────────────────────────── */

function english(route: Route): RouteContent {
  const { a, dest, code, medina, surf, bigCity, hub, outbound } = ctx(route);
  const A = a.city.en;
  const AN = `${a.name.en} (${code})`;
  const D = dest.name.en;
  const stay = medina ? "hotel, riad or apartment" : surf ? "hotel, surf camp or apartment" : "hotel or apartment";
  const place = hub ? A : D;

  const title = outbound
    ? hub
      ? `${A} Airport Transfer to Your Hotel | Atlas Bay`
      : brand(`${A} Airport to ${D} Transfer`)
    : hub
      ? brand(`${A} Hotel to Airport Transfer`)
      : brand(`${D} to ${A} Airport Transfer`);

  const h1 = outbound
    ? hub
      ? `${A} airport transfer to your ${medina ? "hotel or riad" : "hotel"}`
      : `${A} airport to ${D} transfer`
    : hub
      ? `${A} hotel to airport transfer`
      : `${D} to ${A} airport transfer`;

  const description = outbound
    ? `Private transfer from ${AN} to your ${stay} in ${place}: meeting point, per-vehicle prices, luggage${medina ? ", medina access" : surf ? ", surfboards" : ""} and the return trip.`
    : `Private transfer from your ${stay} in ${place} to ${AN}: pickup time, per-vehicle prices, luggage${medina ? ", medina pickup points" : ""} and what to check before you book.`;

  const answer = outbound
    ? `A private transfer from ${AN}${hub ? "" : ` to ${D}`} is a car booked in advance for your group only. A driver collects you at the airport, at a meeting point the operator confirms with your booking, and drives you to your ${stay}${hub ? ` in ${A}` : ` in ${D}`}. Prices are usually set per vehicle, not per person, and the partner shows the total before you pay.`
    : `A private transfer from your ${stay} in ${place} to ${AN} is a car booked in advance for your group only. The driver picks you up at the time agreed with the operator and drives you to the departures area. Book with your flight time so the pickup leaves enough margin for check-in and security. Prices are usually per vehicle, and the partner shows the total before you pay.`;

  const sections: Section[] = [];
  if (outbound) {
    sections.push({
      heading: `Meeting your driver at ${A} airport`,
      paragraphs: [
        "After passport control and baggage claim, you come out into the public arrivals area. The exact meeting point, and how to recognise your driver, are set by the operator: we show the confirmed meeting point next to the booking button, and the operator's confirmation repeats it with a contact number.",
        "Give your flight number when you book, not just your landing time, so the operator can follow your arrival. Waiting time and the flight delay policy are the operator's own; check them before you pay.",
      ],
    });
  } else {
    sections.push({
      heading: `Pickup at your ${stay}`,
      paragraphs: [
        `Enter the exact address and name of your accommodation in ${place}, plus a phone number the driver can reach. The operator confirms the pickup time and place with your booking.`,
        "Most travelers plan to reach the airport two to three hours before an international departure. Your airline's advice comes first, and the operator can suggest a pickup time based on the distance and the time of day.",
      ],
    });
  }
  if (medina) {
    sections.push({
      heading: outbound ? `Getting to a riad in the ${place} medina` : `Leaving a riad in the ${place} medina`,
      paragraphs: [
        `Many lanes in the old town (medina) of ${place} are too narrow for cars or are pedestrian only. ${outbound ? "The driver stops" : "The driver waits"} at the nearest point a car can reach, often a gate, a square or a main street.`,
        `Ask your riad where cars ${outbound ? "drop" : "collect"} guests and whether someone can help with luggage between the riad and the car. Put the riad's name and phone number in your booking.`,
      ],
    });
  }
  if (bigCity) {
    sections.push({
      heading: "A road transfer between two cities",
      paragraphs: [
        outbound
          ? `The drive from ${A} airport to ${D} is a long-distance road transfer, not a city ride. The partner shows the expected journey time and the price for the whole vehicle before you pay.`
          : `The drive from ${D} to ${A} airport is a long-distance road transfer. Allow a generous margin before your flight: the partner shows the expected journey time when you book, and traffic can add to it.`,
        "If you want a stop on the way (a meal, a viewpoint, another pickup), ask when you book. Whether stops are possible, and at what cost, is the operator's decision and is shown in its terms.",
      ],
    });
  }
  if (surf) {
    sections.push({
      heading: "Surfboards and bulky luggage",
      paragraphs: [
        "Declare the number of boards and their length when you book: they decide the vehicle, and a board bag rarely fits in a standard sedan. Board limits and any surcharge are set by the operator and shown next to the booking button once confirmed.",
      ],
    });
  }
  sections.push({
    heading: "Luggage, child seats and groups",
    paragraphs: [
      "When the price is per vehicle, as on most private transfers, a family or group often pays the same as a couple in the same car. Check the passenger and suitcase capacity of each vehicle and choose a larger one for pushchairs, golf bags or extra luggage. Child seats depend on the operator: request them in the partner's booking flow.",
    ],
  });
  sections.push({
    heading: outbound ? "Going back to the airport" : "Arriving in Morocco",
    paragraphs: [
      outbound
        ? `The reverse trip, from ${place} to ${A} airport, has its own page and its own offer: use the "Reverse trip" switch at the top of this page.`
        : `Landing at ${A} airport? The transfer from the airport to ${place} has its own page and its own offer: use the "Reverse trip" switch at the top of this page.`,
    ],
  });

  const faq: FaqItem[] = [
    {
      q: outbound ? `How much is a transfer from ${A} airport to ${hub ? "my hotel" : D}?` : `How much is a transfer from ${place} to ${A} airport?`,
      topic: "cost",
      a: "No partner fare is confirmed for this route yet, so we do not show a price. Once a fare or a live-quote partner is confirmed, this answer gives the starting price per vehicle or a direct link to the current price.",
    },
    outbound
      ? {
          q: `Where do I meet the driver at ${A} airport?`,
          topic: "meeting",
          a: "You come out into the public arrivals area after baggage claim. The exact meeting point is set by the operator and given in your booking confirmation, with a contact number. We add it here once the operator confirms it.",
        }
      : {
          q: "What time will the driver pick me up?",
          topic: "meeting",
          a: "You choose or confirm the pickup time when you book, based on your flight. The operator confirms the time and the exact pickup point; we add their pickup rules here once confirmed.",
        },
    outbound
      ? {
          q: "What happens if my flight is delayed?",
          topic: "delay",
          a: "Delay and waiting rules belong to the operator who runs the ride. Book with your flight number and read the delay policy shown before payment.",
        }
      : {
          q: "Can I book the trip from the airport too?",
          topic: "return",
          a: "The arrival trip has its own page (use the Reverse trip switch). Whether both legs can go in one booking depends on the operator; we show it here once confirmed.",
        },
    {
      q: "Do I pay Atlas Bay Transfers?",
      a: "No. You book and pay on the partner's site, under the partner's terms. Atlas Bay may receive a commission from the partner; it does not change your price.",
    },
  ];
  if (medina) {
    faq.splice(3, 0, {
      q: `Can the car reach my riad in the ${place} medina?`,
      a: "Often not: many medina lanes are closed to cars. The driver uses the nearest accessible point; ask your riad to meet you there.",
    });
  }

  return { title, description, h1, answer, sections, faq };
}

/* ──────────────────────────────── Français ──────────────────────────────── */

function french(route: Route): RouteContent {
  const { a, dest, code, medina, surf, bigCity, hub, outbound } = ctx(route);
  const A = a.city.fr;
  const Ade = a.cityOf.fr; // "d'Agadir", "de Fès"
  const AN = `${a.name.fr} (${code})`;
  const lAN = `l'${AN.charAt(0).toLowerCase()}${AN.slice(1)}`; // "l'aéroport Agadir Al Massira (AGA)"
  const D = dest.name.fr;
  const stay = medina ? "hôtel, riad ou appartement" : surf ? "hôtel, surf camp ou appartement" : "hôtel ou appartement";
  const place = hub ? A : D;

  const title = outbound
    ? hub
      ? `Transfert aéroport ${A} vers votre hôtel | Atlas Bay`
      : brand(`Transfert aéroport ${A} – ${D}`)
    : hub
      ? brand(`Transfert hôtel ${A} → aéroport`)
      : `Transfert ${D} → aéroport ${Ade} | Atlas Bay`;

  const h1 = outbound
    ? hub
      ? `Transfert aéroport ${Ade} vers votre ${medina ? "hôtel ou riad" : "hôtel"}`
      : `Transfert de l'aéroport ${Ade} à ${D}`
    : hub
      ? `Transfert de votre hôtel à l'aéroport ${Ade}`
      : `Transfert de ${D} à l'aéroport ${Ade}`;

  const description = outbound
    ? `Transfert privé de ${lAN} vers votre ${stay} à ${place} : point de rencontre, prix par véhicule, bagages${medina ? ", accès à la médina" : surf ? ", planches de surf" : ""} et retour.`
    : `Transfert privé de votre ${stay} à ${place} vers ${lAN} : heure de prise en charge, prix par véhicule, bagages${medina ? ", médina" : ""} et points à vérifier.`;

  const answer = outbound
    ? `Un transfert privé depuis ${lAN}${hub ? "" : ` vers ${D}`}, c'est une voiture réservée à l'avance pour votre seul groupe. Un chauffeur vous prend en charge à l'aéroport, à un point de rencontre confirmé par l'opérateur avec la réservation, et vous conduit à votre ${stay} à ${place}. Le prix est en général fixé par véhicule, et non par personne ; le partenaire affiche le total avant le paiement.`
    : `Un transfert privé de votre ${stay} à ${place} vers ${lAN}, c'est une voiture réservée à l'avance pour votre seul groupe. Le chauffeur vous prend en charge à l'heure convenue avec l'opérateur et vous dépose aux départs. Réservez avec l'heure de votre vol pour garder assez de marge pour l'enregistrement et les contrôles. Le prix est en général par véhicule ; le partenaire affiche le total avant le paiement.`;

  const sections: Section[] = [];
  if (outbound) {
    sections.push({
      heading: `Retrouver votre chauffeur à l'aéroport ${Ade}`,
      paragraphs: [
        "Après le contrôle des passeports et la récupération des bagages, vous sortez dans la zone publique des arrivées. Le point de rencontre exact, et la façon de reconnaître le chauffeur, sont fixés par l'opérateur : nous affichons le point de rencontre confirmé à côté du bouton de réservation, et la confirmation de l'opérateur le rappelle avec un numéro de contact.",
        "Indiquez votre numéro de vol à la réservation, pas seulement l'heure d'atterrissage, pour que l'opérateur suive votre arrivée. Le temps d'attente et la politique en cas de retard sont ceux de l'opérateur ; vérifiez-les avant de payer.",
      ],
    });
  } else {
    sections.push({
      heading: `Prise en charge à votre ${stay}`,
      paragraphs: [
        `Indiquez l'adresse exacte et le nom de votre hébergement à ${place}, ainsi qu'un numéro de téléphone joignable. L'opérateur confirme l'heure et le lieu de prise en charge avec la réservation.`,
        "Pour un vol international, on prévoit souvent d'arriver à l'aéroport deux à trois heures avant le départ. Suivez d'abord les consignes de votre compagnie ; l'opérateur peut proposer une heure de départ selon la distance et le moment de la journée.",
      ],
    });
  }
  if (medina) {
    sections.push({
      heading: outbound ? `Rejoindre un riad dans la médina de ${place}` : `Quitter un riad dans la médina de ${place}`,
      paragraphs: [
        `Beaucoup de ruelles de la médina de ${place} sont trop étroites pour les voitures ou réservées aux piétons. Le chauffeur ${outbound ? "s'arrête" : "vous attend"} au point le plus proche accessible en voiture : souvent une porte, une place ou une rue principale.`,
        `Demandez à votre riad où les voitures ${outbound ? "déposent" : "prennent"} les clients et si quelqu'un peut aider pour les bagages entre le riad et la voiture. Indiquez le nom et le téléphone du riad dans la réservation.`,
      ],
    });
  }
  if (bigCity) {
    sections.push({
      heading: "Un transfert routier entre deux villes",
      paragraphs: [
        outbound
          ? `Le trajet de l'aéroport ${Ade} à ${D} est un transfert routier longue distance, pas une course en ville. Le partenaire affiche la durée prévue et le prix pour tout le véhicule avant le paiement.`
          : `Le trajet de ${D} à l'aéroport ${Ade} est un transfert routier longue distance. Gardez une large marge avant votre vol : le partenaire indique la durée prévue à la réservation, et la circulation peut l'allonger.`,
        "Si vous souhaitez une pause en route (repas, point de vue, autre prise en charge), demandez-le à la réservation. La possibilité de s'arrêter, et son coût éventuel, relèvent de l'opérateur et figurent dans ses conditions.",
      ],
    });
  }
  if (surf) {
    sections.push({
      heading: "Planches de surf et bagages encombrants",
      paragraphs: [
        "Indiquez le nombre et la longueur de vos planches à la réservation : elles déterminent le véhicule, et une housse de surf entre rarement dans une berline. Les limites et un éventuel supplément sont fixés par l'opérateur et affichés près du bouton de réservation une fois confirmés.",
      ],
    });
  }
  sections.push({
    heading: "Bagages, sièges enfant et groupes",
    paragraphs: [
      "Lorsque le prix est par véhicule, comme pour la plupart des transferts privés, une famille ou un groupe paie souvent le même tarif qu'un couple dans la même voiture. Vérifiez le nombre de passagers et de valises de chaque véhicule, et choisissez-en un plus grand pour une poussette, un sac de golf ou des bagages en plus. Les sièges enfant dépendent de l'opérateur : demandez-les dans la réservation du partenaire.",
    ],
  });
  sections.push({
    heading: outbound ? "Le retour vers l'aéroport" : "À l'arrivée au Maroc",
    paragraphs: [
      outbound
        ? `Le trajet inverse, de ${place} à l'aéroport ${Ade}, a sa propre page et sa propre offre : utilisez le bouton « Trajet inverse » en haut de cette page.`
        : `Vous atterrissez à l'aéroport ${Ade} ? Le transfert de l'aéroport vers ${place} a sa propre page et sa propre offre : utilisez le bouton « Trajet inverse » en haut de cette page.`,
    ],
  });

  const faq: FaqItem[] = [
    {
      q: outbound ? `Combien coûte un transfert de l'aéroport ${Ade} à ${hub ? "mon hôtel" : D} ?` : `Combien coûte un transfert de ${place} à l'aéroport ${Ade} ?`,
      topic: "cost",
      a: "Aucun tarif partenaire n'est encore confirmé pour ce trajet : nous n'affichons donc pas de prix. Dès qu'un tarif ou un partenaire à devis en direct sera confirmé, cette réponse donnera le prix de départ par véhicule ou un lien direct vers le tarif du jour.",
    },
    outbound
      ? {
          q: `Où retrouver le chauffeur à l'aéroport ${Ade} ?`,
          topic: "meeting",
          a: "Vous sortez dans la zone publique des arrivées après les bagages. Le point de rencontre exact est fixé par l'opérateur et indiqué dans votre confirmation, avec un numéro de contact. Nous l'ajouterons ici dès que l'opérateur l'aura confirmé.",
        }
      : {
          q: "À quelle heure le chauffeur viendra-t-il me chercher ?",
          topic: "meeting",
          a: "Vous choisissez ou confirmez l'heure de prise en charge à la réservation, selon votre vol. L'opérateur confirme l'heure et le lieu exact ; nous ajouterons ses règles ici une fois confirmées.",
        },
    outbound
      ? {
          q: "Que se passe-t-il si mon vol est en retard ?",
          topic: "delay",
          a: "Les règles d'attente et de retard sont celles de l'opérateur qui assure le trajet. Réservez avec votre numéro de vol et lisez la politique affichée avant le paiement.",
        }
      : {
          q: "Puis-je aussi réserver le trajet depuis l'aéroport ?",
          topic: "return",
          a: "Le trajet d'arrivée a sa propre page (bouton « Trajet inverse »). La possibilité de réserver les deux trajets ensemble dépend de l'opérateur ; nous l'indiquerons ici une fois confirmée.",
        },
    {
      q: "Est-ce que je paie Atlas Bay Transfers ?",
      a: "Non. Vous réservez et payez sur le site du partenaire, selon ses conditions. Atlas Bay peut recevoir une commission du partenaire ; cela ne change pas votre prix.",
    },
  ];
  if (medina) {
    faq.splice(3, 0, {
      q: `La voiture peut-elle aller jusqu'à mon riad dans la médina de ${place} ?`,
      a: "Souvent non : beaucoup de ruelles de la médina sont fermées aux voitures. Le chauffeur utilise le point accessible le plus proche ; demandez à votre riad de vous y attendre.",
    });
  }

  return { title, description, h1, answer, sections, faq };
}
