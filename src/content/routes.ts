import type { Localized } from "@/types";

export interface Section {
  heading: string;
  paragraphs: string[];
  list?: string[];
}
export interface FaqItem {
  q: string;
  /** For a `topic` item this is the fallback, used until verified data exists (see src/lib/faq.ts). */
  a: string;
  /** Answers built from verified offer/terms data when available. */
  topic?: "cost" | "meeting" | "delay" | "return" | "coverage" | "boards";
}
export interface RouteContent {
  title: string;
  description: string;
  h1: string;
  /** Short direct answer at the top of the page (AEO / featured answer). */
  answer: string;
  sections: Section[];
  faq: FaqItem[];
}

/**
 * Route page copy, keyed by route ID. Only general traveler guidance lives here.
 * Partner-specific facts (prices, waiting time, delay policy, board limits) come
 * from the route/partner data and appear only once verified.
 */
export const ROUTE_CONTENT: Record<string, Localized<RouteContent>> = {
  "aga-agadir": {
    en: {
      title: "Agadir Airport Transfer & Taxi to Your Hotel | Atlas Bay",
      description:
        "Private transfer from Agadir Al Massira Airport (AGA) to your Agadir hotel: where to meet the driver, per-vehicle pricing, luggage, delays and the return trip.",
      h1: "Agadir airport transfer to your hotel",
      answer:
        "A private transfer from Agadir Al Massira Airport (AGA) is a car booked in advance for your group only. A driver collects you at the airport and takes you straight to your hotel or apartment; the operator confirms the exact meeting point with your booking. The airport is about 25 km from the city, so expect around half an hour on the road depending on traffic and where you are staying. Fares are usually set per vehicle, not per person, and the partner shows the total before you pay.",
      sections: [
        {
          heading: "How the airport pickup works",
          paragraphs: [
            "After passport control and baggage claim, you come out into the public arrivals hall. Where exactly the driver waits, and how you recognise them, is set by the operator: we show the confirmed meeting point next to the booking button, and the operator repeats it with a contact number in your booking confirmation.",
            "Give your flight number when you book, not just your landing time, so the operator can follow your arrival. Waiting time and the flight delay policy are the operator's own; we list them next to the booking button once confirmed. Until then, check them on the partner's page before you pay.",
          ],
        },
        {
          heading: "Drop-off at Agadir hotels and apartments",
          paragraphs: [
            "Most travelers stay along the bay: the seafront hotel strip, Founty, the Marina, Talborjt or the resorts south of the centre. Drivers take you to the hotel entrance or reception.",
            "For an apartment or a holiday rental, enter the full address and the host's phone number in the booking. Some residences are gated, so the driver may stop at the main gate.",
          ],
        },
        {
          heading: "Airport taxi, bus, Uber or pre-booked transfer?",
          paragraphs: [
            "You can also take a taxi from the rank outside arrivals. Agree the fare before you set off, and expect to pay in Moroccan dirhams. A pre-booked transfer costs more planning but gives you a price agreed in advance, a pickup arranged before you land and one vehicle for your whole group and luggage.",
            "Travel guides describe an airport bus into central Agadir, which is cheap but slow with luggage and does not reach every hotel. Agadir's city bus network has been changing operator, so check current times on arrival.",
            "Uber launched in Agadir on 1 July 2026 (UberX and UberXL, as reported in the Moroccan press). We have not verified that it picks up at the airport: check the app before you rely on it.",
          ],
          list: [
            "Late-night arrivals, families and groups usually find a pre-booked car simpler.",
            "Solo travelers with light luggage often take a taxi or the airport bus.",
          ],
        },
        {
          heading: "Luggage, child seats and groups",
          paragraphs: [
            "When the price is per vehicle, as on most private transfers, a family of four often pays the same as a couple in the same car. Check the passenger and suitcase capacity of each vehicle, and choose a larger one for golf bags, pushchairs or surfboards. Ask for child seats in the partner's booking flow; availability depends on the operator.",
          ],
        },
        {
          heading: "Going back to the airport",
          paragraphs: [
            "Whether the return trip can go in the same booking depends on the operator; we show it next to the booking button once confirmed. Most travelers plan to reach the airport about two to three hours before an international departure; your airline's advice comes first.",
          ],
        },
      ],
      faq: [
        {
          q: "How much is a transfer from Agadir airport to my hotel?",
          topic: "cost",
          a: "No partner fare is confirmed for this route yet, so we do not show a price. As soon as one is, this answer gives the starting price per vehicle and what it includes.",
        },
        {
          q: "Where do I meet the driver at Agadir airport?",
          topic: "meeting",
          a: "You come out into the public arrivals hall after baggage claim. The exact meeting point is set by the operator and given in your booking confirmation, with a contact number. We add it here once the operator confirms it.",
        },
        {
          q: "What happens if my flight is delayed?",
          topic: "delay",
          a: "Delay and waiting rules belong to the operator who runs the ride. Book with your flight number and read the delay policy shown before payment.",
        },
        {
          q: "Can the driver take me to an apartment or holiday rental?",
          a: "Yes, as long as you give the full address. For gated residences, add the host's phone number so the driver can reach the right entrance.",
        },
        {
          q: "Which areas and hotels does this page cover?",
          topic: "coverage",
          a: "This page is for trips from the airport to hotels, apartments and holiday rentals in Agadir: the city centre and seafront, Founty, the Marina, Talborjt and the hotels along the bay, such as Riu Tikida Dunas or Iberostar Founty Beach. Whether your exact address is served, and at what price, is confirmed by the partner: enter the full address when you book and check the price shown before you pay. Taghazout and Tamraght, north of the city, have their own page.",
        },
        {
          q: "Is there Uber at Agadir airport?",
          a: "Uber launched in Agadir on 1 July 2026, as reported in the Moroccan press. We have not verified whether it picks up at Al Massira Airport; check the app on arrival before relying on it. Taxis wait outside arrivals.",
        },
        {
          q: "Can I book the return to the airport at the same time?",
          topic: "return",
          a: "The return trip has its own page (use the Reverse trip switch). Whether both legs can go in one booking depends on the operator; we show it here once confirmed.",
        },
        {
          q: "Do I pay Atlas Bay Transfers?",
          a: "No. You book and pay on the partner's site, under the partner's terms. Atlas Bay may receive a commission from the partner; it does not change your price.",
        },
      ],
    },
    fr: {
      title: "Taxi aéroport Agadir – centre-ville et hôtels : prix | Atlas Bay",
      description:
        "Taxi privé de l'aéroport Agadir Al Massira (AGA) au centre-ville et à votre hôtel : prix par véhicule, point de rencontre, bagages, retards, bus ou Uber, retour.",
      h1: "Transfert aéroport d'Agadir vers votre hôtel",
      answer:
        "Un transfert privé depuis l'aéroport Agadir Al Massira (AGA), c'est une voiture réservée à l'avance pour votre seul groupe. Un chauffeur vous prend en charge à l'aéroport et vous conduit directement à votre hôtel ou à votre location ; l'opérateur confirme le point de rencontre exact avec la réservation. L'aéroport se trouve à environ 25 km de la ville : comptez une demi-heure de route environ, selon la circulation et votre quartier. Le prix est en général fixé par véhicule, et non par personne ; le partenaire affiche le total avant le paiement.",
      sections: [
        {
          heading: "Comment se passe la prise en charge",
          paragraphs: [
            "Après le contrôle des passeports et la récupération des bagages, vous sortez dans le hall public des arrivées. L'endroit exact où attend le chauffeur, et la façon de le reconnaître, sont fixés par l'opérateur : nous affichons le point de rencontre confirmé à côté du bouton de réservation, et l'opérateur le rappelle avec un numéro de contact dans votre confirmation.",
            "Indiquez votre numéro de vol à la réservation, pas seulement l'heure d'atterrissage, pour que l'opérateur suive votre arrivée. Le temps d'attente et la politique en cas de retard sont ceux de l'opérateur ; nous les indiquons à côté du bouton de réservation une fois confirmés. En attendant, vérifiez-les sur la page du partenaire avant de payer.",
          ],
        },
        {
          heading: "Dépose dans les hôtels et appartements d'Agadir",
          paragraphs: [
            "La plupart des voyageurs séjournent le long de la baie : le front de mer, Founty, la Marina, Talborjt ou les complexes au sud du centre. Le chauffeur vous dépose à l'entrée ou à la réception de l'hôtel.",
            "Pour un appartement ou une location de vacances, indiquez l'adresse complète et le téléphone de votre hôte. Certaines résidences sont fermées : le chauffeur peut alors s'arrêter au portail principal.",
          ],
        },
        {
          heading: "Taxi, bus, Uber ou transfert réservé ?",
          paragraphs: [
            "Vous pouvez aussi prendre un taxi à la station devant les arrivées. Mettez-vous d'accord sur le prix avant de partir et prévoyez des dirhams. Le transfert réservé demande un peu d'anticipation, mais le prix est convenu à l'avance, la prise en charge est organisée avant l'atterrissage et un seul véhicule prend tout le groupe et les bagages.",
            "Les guides de voyage décrivent un bus de l'aéroport vers le centre d'Agadir : économique, mais lent avec des bagages, et il ne dessert pas tous les hôtels. Le réseau de bus d'Agadir a changé d'exploitant : vérifiez les horaires en vigueur à l'arrivée.",
            "Uber est arrivé à Agadir le 1er juillet 2026 (UberX et UberXL, selon la presse marocaine). Nous n'avons pas vérifié qu'il prend des clients à l'aéroport : vérifiez dans l'application avant de compter dessus.",
          ],
          list: [
            "Arrivée tardive, famille ou groupe : la voiture réservée est souvent plus simple.",
            "Voyageur seul avec peu de bagages : le taxi ou le bus de l'aéroport suffit souvent.",
          ],
        },
        {
          heading: "Bagages, sièges enfant et groupes",
          paragraphs: [
            "Lorsque le prix est par véhicule, comme pour la plupart des transferts privés, une famille de quatre paie souvent le même tarif qu'un couple dans la même voiture. Vérifiez le nombre de passagers et de valises de chaque véhicule, et choisissez-en un plus grand pour un sac de golf, une poussette ou des planches de surf. Les sièges enfant se demandent dans la réservation du partenaire, selon les disponibilités de l'opérateur.",
          ],
        },
        {
          heading: "Le retour vers l'aéroport",
          paragraphs: [
            "La possibilité d'ajouter le retour dans la même réservation dépend de l'opérateur ; nous l'indiquons à côté du bouton de réservation une fois confirmée. Pour un vol international, on prévoit souvent d'arriver deux à trois heures avant le départ ; suivez d'abord les consignes de votre compagnie.",
          ],
        },
      ],
      faq: [
        {
          q: "Quel est le prix d'un taxi de l'aéroport d'Agadir au centre-ville ou à mon hôtel ?",
          topic: "cost",
          a: "Aucun tarif partenaire n'est encore confirmé pour ce trajet : nous n'affichons donc pas de prix. Dès qu'il le sera, cette réponse donnera le prix de départ par véhicule et ce qu'il comprend.",
        },
        {
          q: "Où retrouver le chauffeur à l'aéroport d'Agadir ?",
          topic: "meeting",
          a: "Vous sortez dans le hall public des arrivées après les bagages. Le point de rencontre exact est fixé par l'opérateur et indiqué dans votre confirmation, avec un numéro de contact. Nous l'ajouterons ici dès que l'opérateur l'aura confirmé.",
        },
        {
          q: "Que se passe-t-il si mon vol est en retard ?",
          topic: "delay",
          a: "Les règles d'attente et de retard sont celles de l'opérateur qui assure le trajet. Réservez avec votre numéro de vol et lisez la politique affichée avant le paiement.",
        },
        {
          q: "Le chauffeur peut-il me déposer dans un appartement ou une location ?",
          a: "Oui, si vous indiquez l'adresse complète. Pour une résidence fermée, ajoutez le téléphone de votre hôte pour que le chauffeur trouve la bonne entrée.",
        },
        {
          q: "Quels quartiers et hôtels sont desservis ?",
          topic: "coverage",
          a: "Cette page concerne les trajets de l'aéroport vers les hôtels, appartements et locations d'Agadir : centre-ville et front de mer, Founty, la Marina, Talborjt et les hôtels de la baie, comme le Riu Tikida Dunas ou l'Iberostar Founty Beach. La prise en charge à votre adresse et son prix sont confirmés par le partenaire : indiquez l'adresse complète à la réservation et vérifiez le prix avant de payer. Taghazout et Tamraght, au nord de la ville, ont leur propre page.",
        },
        {
          q: "Y a-t-il Uber à l'aéroport d'Agadir ?",
          a: "Uber est arrivé à Agadir le 1er juillet 2026 (selon la presse marocaine). Nous n'avons pas vérifié qu'il prend des clients à l'aéroport Al Massira : vérifiez dans l'application à l'arrivée avant de compter dessus. Des taxis attendent devant les arrivées.",
        },
        {
          q: "Puis-je réserver le retour vers l'aéroport en même temps ?",
          topic: "return",
          a: "Le trajet retour a sa propre page (bouton « Trajet inverse »). La possibilité de réserver les deux trajets ensemble dépend de l'opérateur ; nous l'indiquerons ici une fois confirmée.",
        },
        {
          q: "Est-ce que je paie Atlas Bay Transfers ?",
          a: "Non. Vous réservez et payez sur le site du partenaire, selon ses conditions. Atlas Bay peut recevoir une commission du partenaire ; cela ne change pas votre prix.",
        },
      ],
    },
  },

  "agadir-aga": {
    en: {
      title: "Agadir Hotel to Airport Transfer | Atlas Bay Transfers",
      description:
        "Private transfer from your Agadir hotel, apartment or holiday rental to Agadir Al Massira Airport (AGA): pickup time, pickup point, luggage and price per vehicle.",
      h1: "Agadir hotel to airport transfer",
      answer:
        "A private transfer from your Agadir hotel or apartment to Agadir Al Massira Airport (AGA) is a car booked in advance for your group only. The driver collects you at your hotel entrance or the address you give and drives you to the terminal. The airport is about 25 km from the city according to the airport operator ONDA, so plan around half an hour on the road, more at rush hour or in summer. Prices are usually per vehicle, and the partner shows the total before you pay.",
      sections: [
        {
          heading: "Choosing your pickup time",
          paragraphs: [
            "Enter your flight time when you book. The operator confirms the pickup time; most travelers plan to reach the airport two to three hours before an international departure, and your airline's advice comes first.",
            "Traffic on the way out of Agadir decides most of the journey time. Leave extra margin at rush hour, in summer and on public holidays.",
          ],
        },
        {
          heading: "Pickup at hotels, apartments and residences",
          paragraphs: [
            "At a hotel, the driver usually waits at the entrance or reception; the operator confirms the exact point with your booking. Large resorts along the bay can have several entrances, so give the hotel's name and the entrance you will use.",
            "For an apartment or a holiday rental, enter the full address and a phone number. Some residences in Founty and around the Marina are gated: the driver may wait at the main gate.",
          ],
        },
        {
          heading: "Luggage, child seats and groups",
          paragraphs: [
            "When the price is per vehicle, a family of four often pays the same as a couple in the same car. Check the passenger and suitcase capacity of each vehicle, and choose a larger one for golf bags, pushchairs or surfboards. Ask for child seats in the partner's booking flow; availability depends on the operator.",
          ],
        },
        {
          heading: "Taxi, bus, Uber or pre-booked car?",
          paragraphs: [
            "Your hotel reception can call a taxi; agree the fare before you set off. Travel guides describe an airport bus from central Agadir, which is cheap but slow with luggage. Uber launched in Agadir on 1 July 2026 (as reported in the Moroccan press); we have not verified that it drives to the airport, so check the app before you rely on it.",
            "A pre-booked car is the simplest option for an early flight, a group or bulky luggage: the time and price are fixed before the day.",
          ],
        },
      ],
      faq: [
        {
          q: "How much is a transfer from my Agadir hotel to the airport?",
          topic: "cost",
          a: "No partner fare is confirmed for this route yet, so we do not show a price. Once a fare or a live-quote partner is confirmed, this answer gives the starting price per vehicle or a direct link to the current price.",
        },
        {
          q: "What time will the driver collect me?",
          topic: "meeting",
          a: "You choose or confirm the pickup time when you book, based on your flight; the operator confirms the time and the exact pickup point. We add the operator's pickup rules here once confirmed.",
        },
        {
          q: "Can the driver collect me from an apartment or a hotel outside the centre?",
          topic: "coverage",
          a: "This page is for pickups at hotels, apartments and holiday rentals in Agadir: the city centre and seafront, Founty, the Marina, Talborjt and the hotels along the bay. Whether your exact address is served, and at what price, is confirmed by the partner: enter the full address when you book and check the price shown before you pay. Taghazout and Tamraght have their own page.",
        },
        {
          q: "Can I book the trip from the airport at the same time?",
          topic: "return",
          a: "The arrival trip has its own page (use the Reverse trip switch). Whether both legs can go in one booking depends on the operator; we show it here once confirmed.",
        },
        {
          q: "Do I pay Atlas Bay Transfers?",
          a: "No. You book and pay on the partner's site, under the partner's terms. Atlas Bay may receive a commission from the partner; it does not change your price.",
        },
      ],
    },
    fr: {
      title: "Transfert hôtel Agadir – aéroport : taxi privé | Atlas Bay",
      description:
        "Transfert privé de votre hôtel, appartement ou location à Agadir vers l'aéroport Agadir Al Massira (AGA) : heure de départ, lieu de prise en charge, bagages, prix.",
      h1: "Transfert de votre hôtel d'Agadir à l'aéroport",
      answer:
        "Un transfert privé de votre hôtel ou appartement d'Agadir vers l'aéroport Agadir Al Massira (AGA), c'est une voiture réservée à l'avance pour votre seul groupe. Le chauffeur vous prend en charge à l'entrée de l'hôtel ou à l'adresse indiquée et vous conduit à l'aérogare. Selon l'ONDA, gestionnaire de l'aéroport, celui-ci se trouve à environ 25 km de la ville : comptez une demi-heure de route environ, davantage aux heures de pointe ou en été. Le prix est en général par véhicule ; le partenaire affiche le total avant le paiement.",
      sections: [
        {
          heading: "Choisir l'heure de départ",
          paragraphs: [
            "Indiquez l'heure de votre vol à la réservation. L'opérateur confirme l'heure de prise en charge ; pour un vol international, on prévoit souvent d'arriver deux à trois heures avant le départ. Suivez d'abord les consignes de votre compagnie.",
            "La circulation à la sortie d'Agadir fait l'essentiel de la durée. Gardez de la marge aux heures de pointe, en été et les jours fériés.",
          ],
        },
        {
          heading: "Prise en charge à l'hôtel, en appartement ou en résidence",
          paragraphs: [
            "À l'hôtel, le chauffeur attend en général à l'entrée ou à la réception ; l'opérateur confirme le lieu exact avec la réservation. Les grands complexes de la baie ont parfois plusieurs entrées : indiquez le nom de l'hôtel et l'entrée que vous utiliserez.",
            "Pour un appartement ou une location, indiquez l'adresse complète et un numéro de téléphone. Certaines résidences de Founty et des environs de la Marina sont fermées : le chauffeur peut attendre au portail principal.",
          ],
        },
        {
          heading: "Bagages, sièges enfant et groupes",
          paragraphs: [
            "Lorsque le prix est par véhicule, une famille de quatre paie souvent le même tarif qu'un couple dans la même voiture. Vérifiez le nombre de passagers et de valises de chaque véhicule, et choisissez-en un plus grand pour un sac de golf, une poussette ou des planches de surf. Les sièges enfant se demandent dans la réservation du partenaire, selon les disponibilités de l'opérateur.",
          ],
        },
        {
          heading: "Taxi, bus, Uber ou voiture réservée ?",
          paragraphs: [
            "La réception de votre hôtel peut appeler un taxi ; fixez le prix avant de partir. Les guides de voyage décrivent un bus du centre d'Agadir vers l'aéroport : économique, mais lent avec des bagages. Uber est arrivé à Agadir le 1er juillet 2026 (selon la presse marocaine) ; nous n'avons pas vérifié qu'il aille jusqu'à l'aéroport. Vérifiez dans l'application avant de compter dessus.",
            "Pour un vol tôt le matin, un groupe ou des bagages encombrants, la voiture réservée reste la solution la plus simple : l'heure et le prix sont fixés à l'avance.",
          ],
        },
      ],
      faq: [
        {
          q: "Combien coûte un transfert de mon hôtel d'Agadir à l'aéroport ?",
          topic: "cost",
          a: "Aucun tarif partenaire n'est encore confirmé pour ce trajet : nous n'affichons donc pas de prix. Dès qu'un tarif ou un partenaire à devis en direct sera confirmé, cette réponse donnera le prix de départ par véhicule ou un lien direct vers le tarif du jour.",
        },
        {
          q: "À quelle heure le chauffeur vient-il me chercher ?",
          topic: "meeting",
          a: "Vous choisissez ou confirmez l'heure de prise en charge à la réservation, selon votre vol ; l'opérateur confirme l'heure et le lieu exact. Nous ajouterons ses règles ici une fois confirmées.",
        },
        {
          q: "Le chauffeur peut-il me prendre en charge dans un appartement ou un hôtel hors du centre ?",
          topic: "coverage",
          a: "Cette page concerne les prises en charge dans les hôtels, appartements et locations d'Agadir : centre-ville et front de mer, Founty, la Marina, Talborjt et les hôtels de la baie. La prise en charge à votre adresse et son prix sont confirmés par le partenaire : indiquez l'adresse complète à la réservation et vérifiez le prix avant de payer. Taghazout et Tamraght ont leur propre page.",
        },
        {
          q: "Puis-je réserver aussi le trajet depuis l'aéroport ?",
          topic: "return",
          a: "Le trajet d'arrivée a sa propre page (bouton « Trajet inverse »). La possibilité de réserver les deux trajets ensemble dépend de l'opérateur ; nous l'indiquerons ici une fois confirmée.",
        },
        {
          q: "Est-ce que je paie Atlas Bay Transfers ?",
          a: "Non. Vous réservez et payez sur le site du partenaire, selon ses conditions. Atlas Bay peut recevoir une commission du partenaire ; cela ne change pas votre prix.",
        },
      ],
    },
  },

  "aga-taghazout": {
    en: {
      title: "Agadir Airport to Taghazout & Tamraght | Atlas Bay Transfers",
      description:
        "Private taxi transfer from Agadir airport (AGA) to Taghazout, Taghazout Bay and Tamraght: price per car, surfboards, late arrivals, bus and Uber options, return trip.",
      h1: "Agadir airport to Taghazout & Tamraght transfer",
      answer:
        "Taghazout and Tamraght are neighbouring surf villages on the coast road north of Agadir, Tamraght first and Taghazout a little further on. A private transfer picks you up at Agadir Al Massira Airport (AGA), drives through Agadir and up the coast road, and drops you at your hotel, surf camp or apartment in either village. The airport is on the far side of Agadir, so this is a longer ride than a city transfer. Prices are usually per vehicle; tell the partner about surfboards when you book.",
      sections: [
        {
          heading: "Surfboards and bulky luggage",
          paragraphs: [
            "Boards are the main thing to plan. Declare how many boards you carry and their length when you book, because they decide the vehicle: a board bag rarely fits in a standard sedan. Groups with several boards usually need a van with a roof rack or a large boot.",
            "Board limits and any surcharge are set by the partner. We show them next to the booking button once they are confirmed.",
          ],
        },
        {
          heading: "Drop-off at hotels, surf camps and apartments",
          paragraphs: [
            "Taghazout village has narrow lanes and steps down to the beach, so cars cannot reach every door. The driver stops at the nearest point a car can reach. Many surf camps send someone to meet arrivals; tell your camp your arrival time and pass on the driver's contact.",
            "Hotels in the Taghazout Bay resort area, on the coast road near the village, are reached by car up to the entrance.",
          ],
        },
        {
          heading: "The road from the airport",
          paragraphs: [
            "The route goes from the airport through Agadir, then north along the coast past the beaches of Aourir and Tamraght. Journey time depends on traffic in Agadir, especially at rush hour and in summer. The partner confirms the expected time when you book.",
          ],
        },
        {
          heading: "Taxi, bus or Uber?",
          paragraphs: [
            "There is no direct public bus from the airport to Taghazout. Travel guides describe taking the airport bus into Agadir and changing to a local bus or a grand taxi there: at least one change, which is awkward with board bags. Agadir's city bus network has been changing operator, so check current times locally.",
            "Uber launched in Agadir on 1 July 2026 (UberX and UberXL, as reported in the Moroccan press). We have not verified that it picks up at the airport or drives to Taghazout, or takes surfboards: check the app before you rely on it.",
            "Taxis wait outside arrivals; agree the price before you set off. A pre-booked car is the simplest choice late at night, for a group, or with boards.",
          ],
        },
        {
          heading: "Going back for an early flight",
          paragraphs: [
            "Early departures are common for surf trips. If the operator offers return bookings, book the return at the same time, give the exact pickup point in the village and leave extra margin: the drive back crosses Agadir.",
          ],
        },
      ],
      faq: [
        {
          q: "How much is a transfer from Agadir airport to Taghazout or Tamraght?",
          topic: "cost",
          a: "No partner fare is confirmed for this route yet, so we do not show a price. Surfboards can change the vehicle and the price. Once a fare is confirmed, this answer gives the starting price per vehicle and what it includes.",
        },
        {
          q: "Can I bring my surfboard?",
          topic: "boards",
          a: "Board limits and any surcharge depend on the operator. Declare the number of boards and their length when you book so a suitable vehicle is sent. We show the operator's board policy next to the booking button once confirmed.",
        },
        {
          q: "Will the driver reach my surf camp door?",
          a: "Not always. Many lanes in Taghazout village are too narrow for cars, so the driver stops at the nearest accessible point. Ask your surf camp to meet you there.",
        },
        {
          q: "Which hotels and surf camps are covered: Taghazout, Taghazout Bay, Tamraght?",
          topic: "coverage",
          a: "This page is for trips to Taghazout village, the Taghazout Bay resort (hotels such as Fairmont, Hilton, Hyatt Place, Hyatt Regency, Radisson Blu, RIU Palace Tikida, White Beach) and Tamraght, which sit on the same coast road north of Agadir. Whether your exact hotel or surf camp is served, and at what price, is confirmed by the partner: enter the full address when you book and check the price shown before you pay.",
        },
        {
          q: "Which airport is closest to Taghazout?",
          a: "Agadir Al Massira Airport (AGA). Taghazout and Tamraght are on the coast road north of Agadir, so you cross the city on the way.",
        },
        {
          q: "Who operates the ride?",
          a: "A licensed partner company. Atlas Bay Transfers is a referral website: the partner confirms the booking, takes payment and handles changes and refunds.",
        },
      ],
    },
    fr: {
      title: "Taxi aéroport Agadir – Taghazout et Tamraght : prix | Atlas Bay",
      description:
        "Taxi privé de l'aéroport d'Agadir (AGA) vers Taghazout, Taghazout Bay et Tamraght : prix par véhicule, planches de surf, navette, bus ou Uber, retour.",
      h1: "Transfert de l'aéroport d'Agadir à Taghazout et Tamraght",
      answer:
        "Taghazout et Tamraght sont deux villages de surf voisins sur la route côtière au nord d'Agadir : Tamraght d'abord, Taghazout un peu plus loin. Le transfert privé vous prend en charge à l'aéroport Agadir Al Massira (AGA), traverse Agadir puis longe la côte jusqu'à votre hôtel, surf camp ou appartement dans l'un ou l'autre village. L'aéroport est de l'autre côté d'Agadir : le trajet est donc plus long qu'un transfert en ville. Le prix est en général par véhicule ; signalez vos planches de surf à la réservation.",
      sections: [
        {
          heading: "Planches de surf et bagages encombrants",
          paragraphs: [
            "Les planches sont le point à anticiper. Indiquez leur nombre et leur longueur à la réservation, car elles déterminent le véhicule : une housse de surf entre rarement dans une berline. Un groupe avec plusieurs planches a souvent besoin d'un van avec galerie ou grand coffre.",
            "Le nombre de planches accepté et un éventuel supplément dépendent du partenaire. Nous les affichons près du bouton de réservation dès qu'ils sont confirmés.",
          ],
        },
        {
          heading: "Dépose aux hôtels, surf camps et appartements",
          paragraphs: [
            "Le village de Taghazout a des ruelles étroites et des escaliers vers la plage : une voiture n'accède pas à toutes les portes. Le chauffeur s'arrête au point le plus proche accessible. Beaucoup de surf camps viennent chercher les arrivants : donnez votre heure d'arrivée à votre camp.",
            "Les hôtels de la station de Taghazout Bay, sur la route côtière près du village, sont accessibles en voiture jusqu'à l'entrée.",
          ],
        },
        {
          heading: "La route depuis l'aéroport",
          paragraphs: [
            "Le trajet traverse Agadir, puis remonte la côte vers le nord en passant par les plages d'Aourir et de Tamraght. La durée dépend de la circulation dans Agadir, surtout aux heures de pointe et en été. Le partenaire indique la durée prévue à la réservation.",
          ],
        },
        {
          heading: "Taxi, navette, bus ou Uber ?",
          paragraphs: [
            "Il n'y a pas de bus direct de l'aéroport à Taghazout. Les guides de voyage décrivent le bus de l'aéroport jusqu'à Agadir, puis un bus local ou un grand taxi : au moins une correspondance, peu pratique avec des housses de surf. Le réseau de bus d'Agadir a changé d'exploitant : vérifiez les horaires en vigueur sur place.",
            "Uber est arrivé à Agadir le 1er juillet 2026 (UberX et UberXL, selon la presse marocaine). Nous n'avons pas vérifié qu'il prend des clients à l'aéroport, qu'il va jusqu'à Taghazout ou qu'il accepte les planches : vérifiez dans l'application avant de compter dessus.",
            "Des taxis attendent devant les arrivées ; fixez le prix avant de partir. Une voiture réservée reste la solution la plus simple tard le soir, en groupe ou avec des planches.",
          ],
        },
        {
          heading: "Le retour pour un vol tôt le matin",
          paragraphs: [
            "Les départs matinaux sont fréquents après un séjour surf. Si l'opérateur propose le retour, réservez-le en même temps, précisez le point de prise en charge dans le village et gardez de la marge : le trajet traverse Agadir.",
          ],
        },
      ],
      faq: [
        {
          q: "Combien coûte un transfert de l'aéroport d'Agadir à Taghazout ou Tamraght ?",
          topic: "cost",
          a: "Aucun tarif partenaire n'est encore confirmé pour ce trajet : nous n'affichons donc pas de prix. Les planches de surf peuvent changer le véhicule et le prix. Dès qu'un tarif sera confirmé, cette réponse donnera le prix de départ par véhicule et ce qu'il comprend.",
        },
        {
          q: "Puis-je emporter ma planche de surf ?",
          topic: "boards",
          a: "Le nombre de planches accepté et un éventuel supplément dépendent de l'opérateur. Indiquez le nombre et la longueur de vos planches à la réservation pour qu'un véhicule adapté soit prévu. Nous affichons la politique de l'opérateur à côté du bouton de réservation une fois confirmée.",
        },
        {
          q: "Le chauffeur peut-il me déposer devant mon surf camp ?",
          a: "Pas toujours. Beaucoup de ruelles du village sont trop étroites pour les voitures : le chauffeur s'arrête au point accessible le plus proche. Demandez à votre surf camp de vous y attendre.",
        },
        {
          q: "Quels hôtels et surf camps sont desservis : Taghazout, Taghazout Bay, Tamraght ?",
          topic: "coverage",
          a: "Cette page concerne les trajets vers le village de Taghazout, la station de Taghazout Bay (hôtels Fairmont, Hilton, Hyatt Place, Hyatt Regency, Radisson Blu, RIU Palace Tikida, White Beach…) et Tamraght, sur la même route côtière au nord d'Agadir. La prise en charge de votre hôtel ou surf camp et son prix sont confirmés par le partenaire : indiquez l'adresse complète à la réservation et vérifiez le prix avant de payer.",
        },
        {
          q: "Quel aéroport pour Taghazout ?",
          a: "L'aéroport Agadir Al Massira (AGA). Taghazout et Tamraght sont sur la route côtière au nord d'Agadir : on traverse la ville en chemin.",
        },
        {
          q: "Qui assure le trajet ?",
          a: "Une société partenaire agréée. Atlas Bay Transfers est un site de mise en relation : le partenaire confirme la réservation, encaisse le paiement et gère les modifications et remboursements.",
        },
      ],
    },
  },

  "rak-marrakech": {
    en: {
      title: "Marrakech Airport Transfer to Hotels & Riads | Atlas Bay",
      description:
        "Private transfer from Marrakech Menara Airport (RAK) to your hotel or medina riad: driver meeting point, what happens on pedestrian lanes, luggage and prices.",
      h1: "Marrakech airport transfer to your hotel or riad",
      answer:
        "Marrakech Menara Airport (RAK) is close to the city: the official figure is about 3.5 km from the centre, so the drive is short. With a private transfer, a driver collects you at a meeting point the operator confirms with your booking and takes you to your hotel door. For a riad in the medina, the car usually stops at the nearest street open to traffic and someone walks you and your luggage the last stretch. Fares are usually per vehicle, and the partner shows the total before you pay.",
      sections: [
        {
          heading: "Meeting your driver at Marrakech airport",
          paragraphs: [
            "After passport control and baggage claim, you come out into the public arrivals hall. The exact meeting point, and how to recognise your driver, are set by the operator: we show the confirmed meeting point next to the booking button, and the operator's confirmation repeats it with a phone number to call if you cannot find the driver.",
            "Passport queues at Marrakech can be long at busy times. Book with your flight number and check the partner's waiting time and delay policy before you pay.",
          ],
        },
        {
          heading: "Getting to a riad in the medina",
          paragraphs: [
            "Most lanes (derbs) in the Marrakech medina are too narrow for cars or are pedestrian only. The driver stops at the closest point a car can reach, often a gate, a square or a main street near your riad.",
            "From there, a riad staff member or a porter usually walks you to the door, often with a hand cart for suitcases. Arrange this with your riad before you travel:",
          ],
          list: [
            "Send the riad your flight time and ask where cars drop guests.",
            "Put the riad's name, address and phone number in your booking.",
            "Keep some small change in dirhams for a porter's tip.",
          ],
        },
        {
          heading: "Hotels in Gueliz, Hivernage and the Palmeraie",
          paragraphs: [
            "Hotels outside the medina, in Gueliz, Hivernage, the Palmeraie or along the Ourika road, are reached by car up to the entrance. For resorts further out, check the journey time the partner shows.",
          ],
        },
        {
          heading: "Airport taxi or pre-booked transfer?",
          paragraphs: [
            "Taxis wait outside the terminal. Agree the fare before getting in and have dirhams ready. A pre-booked transfer gives you a price agreed in advance, a pickup arranged before you land and a clear plan for the walk to your riad, which helps most on a first visit to Marrakesh or late at night.",
          ],
        },
      ],
      faq: [
        {
          q: "How much is a transfer from Marrakech airport to the medina?",
          topic: "cost",
          a: "No partner fare is confirmed for this route yet, so we do not show a price. Once a fare or a live-quote partner is confirmed, this answer gives the starting price per vehicle or a direct link to the current price.",
        },
        {
          q: "Can the car drive to my riad door?",
          a: "Often not. Most medina lanes are closed to cars, so the driver stops at the nearest accessible point. Ask your riad to send someone to meet you there.",
        },
        {
          q: "Who carries the luggage to the riad?",
          a: "Usually riad staff or a local porter with a cart. Arrange it with your riad in advance; porters expect a small tip.",
        },
        {
          q: "Where is the meeting point at Marrakech Menara Airport?",
          topic: "meeting",
          a: "You come out into the public arrivals hall after baggage claim. The exact meeting point is set by the operator and given in your booking confirmation, with a contact number. We add it here once the operator confirms it.",
        },
        {
          q: "Is it Marrakech or Marrakesh?",
          a: "Both spellings name the same city. Marrakech is the French and local spelling used on road signs; Marrakesh is common in English.",
        },
      ],
    },
    fr: {
      title: "Transfert aéroport Marrakech vers hôtels et riads | Atlas Bay",
      description:
        "Transfert privé de l'aéroport Marrakech Menara (RAK) à votre hôtel ou riad : point de rencontre, accès aux ruelles piétonnes de la médina, bagages et prix.",
      h1: "Transfert aéroport de Marrakech vers votre hôtel ou riad",
      answer:
        "L'aéroport Marrakech Menara (RAK) est proche de la ville : le chiffre officiel est d'environ 3,5 km du centre, le trajet est donc court. Avec un transfert privé, un chauffeur vous prend en charge à un point de rencontre confirmé par l'opérateur avec la réservation, et vous conduit à la porte de votre hôtel. Pour un riad de la médina, la voiture s'arrête en général à la rue carrossable la plus proche et quelqu'un vous accompagne à pied avec vos bagages. Le prix est en général par véhicule ; le partenaire affiche le total avant le paiement.",
      sections: [
        {
          heading: "Retrouver votre chauffeur à l'aéroport de Marrakech",
          paragraphs: [
            "Après le contrôle des passeports et la récupération des bagages, vous sortez dans le hall public des arrivées. Le point de rencontre exact, et la façon de reconnaître le chauffeur, sont fixés par l'opérateur : nous affichons le point de rencontre confirmé à côté du bouton de réservation, et la confirmation de l'opérateur le rappelle avec un numéro à appeler si vous ne trouvez pas le chauffeur.",
            "L'attente aux contrôles peut être longue aux heures chargées. Réservez avec votre numéro de vol et vérifiez le temps d'attente et la politique de retard avant de payer.",
          ],
        },
        {
          heading: "Rejoindre un riad dans la médina",
          paragraphs: [
            "La plupart des ruelles (derbs) de la médina sont trop étroites pour les voitures ou réservées aux piétons. Le chauffeur s'arrête au point le plus proche accessible en voiture : souvent une porte de la médina, une place ou une rue principale près du riad.",
            "Ensuite, un employé du riad ou un porteur vous accompagne en général jusqu'à la porte, souvent avec un chariot pour les valises. Organisez-le avec votre riad avant le départ :",
          ],
          list: [
            "Envoyez votre heure de vol au riad et demandez où les voitures déposent les clients.",
            "Indiquez le nom, l'adresse et le téléphone du riad dans votre réservation.",
            "Gardez un peu de monnaie en dirhams pour le pourboire du porteur.",
          ],
        },
        {
          heading: "Hôtels à Guéliz, Hivernage et dans la Palmeraie",
          paragraphs: [
            "Les hôtels hors médina, à Guéliz, à l'Hivernage, dans la Palmeraie ou sur la route de l'Ourika, sont accessibles en voiture jusqu'à l'entrée. Pour les complexes plus éloignés, vérifiez la durée indiquée par le partenaire.",
          ],
        },
        {
          heading: "Taxi de l'aéroport ou transfert réservé ?",
          paragraphs: [
            "Des taxis attendent devant le terminal. Mettez-vous d'accord sur le prix avant de monter et prévoyez des dirhams. Le transfert réservé vous donne un prix convenu à l'avance, une prise en charge organisée avant l'atterrissage et un plan clair pour rejoindre votre riad à pied : un vrai confort pour une première visite ou une arrivée tardive.",
          ],
        },
      ],
      faq: [
        {
          q: "Combien coûte un transfert de l'aéroport de Marrakech à la médina ?",
          topic: "cost",
          a: "Aucun tarif partenaire n'est encore confirmé pour ce trajet : nous n'affichons donc pas de prix. Dès qu'un tarif ou un partenaire à devis en direct sera confirmé, cette réponse donnera le prix de départ par véhicule ou un lien direct vers le tarif du jour.",
        },
        {
          q: "La voiture peut-elle aller jusqu'à la porte de mon riad ?",
          a: "Souvent non. La plupart des ruelles de la médina sont fermées aux voitures : le chauffeur s'arrête au point accessible le plus proche. Demandez à votre riad d'envoyer quelqu'un vous y chercher.",
        },
        {
          q: "Qui porte les bagages jusqu'au riad ?",
          a: "En général un employé du riad ou un porteur avec un chariot. Organisez-le à l'avance avec votre riad ; un petit pourboire est d'usage.",
        },
        {
          q: "Où est le point de rencontre à l'aéroport Marrakech Menara ?",
          topic: "meeting",
          a: "Vous sortez dans le hall public des arrivées après les bagages. Le point de rencontre exact est fixé par l'opérateur et indiqué dans votre confirmation, avec un numéro de contact. Nous l'ajouterons ici dès que l'opérateur l'aura confirmé.",
        },
        {
          q: "Peut-on réserver le retour vers l'aéroport ?",
          topic: "return",
          a: "Cela dépend de l'opérateur. S'il le propose, ajoutez le retour dans la même réservation et indiquez le point de prise en charge le plus proche de votre riad. Nous l'indiquerons ici une fois confirmé.",
        },
      ],
    },
  },

  /* ───────────── Added 2026-12-06 (Agent 5). Facts and sources: internal launch fact sheet. ───────────── */

  "taghazout-aga": {
    en: {
      title: "Taghazout & Tamraght to Agadir Airport Transfer | Atlas Bay",
      description:
        "Private transfer from your Taghazout or Tamraght hotel, surf camp or apartment to Agadir Al Massira Airport (AGA): pickup time, surfboards, village pickup points.",
      h1: "Taghazout & Tamraght to Agadir airport transfer",
      answer:
        "A private transfer from Taghazout or Tamraght to Agadir Al Massira Airport (AGA) is a car booked in advance for your group only. The driver collects you at your hotel, surf camp or the nearest point a car can reach in the village, then drives south along the coast road and through Agadir to the airport, which lies on the far side of the city. Because the route crosses Agadir, leave a generous margin before your flight. Prices are usually per vehicle, and the partner shows the total before you pay.",
      sections: [
        {
          heading: "Choosing your pickup time",
          paragraphs: [
            "The airport is about 25 km from Agadir according to the airport operator ONDA, and Taghazout and Tamraght are further north up the coast, so this is not a short hop. Traffic in Agadir decides most of the journey time, especially at rush hour and in summer.",
            "Enter your flight time when you book. The operator confirms the pickup time; most travelers plan to reach the airport two to three hours before an international departure, and your airline's advice comes first.",
          ],
        },
        {
          heading: "Pickup in the village",
          paragraphs: [
            "Many lanes in Taghazout village are narrow or stepped, so a car cannot reach every door. Ask your surf camp or host where cars usually collect guests (often the main road through the village) and put that point, with a phone number, in your booking.",
            "Hotels in the Taghazout Bay resort area, and most places in Tamraght along the main road, can usually be reached by car up to the entrance. Check with your accommodation if you are unsure.",
          ],
        },
        {
          heading: "Surfboards on the way home",
          paragraphs: [
            "Declare the number of boards and their length when you book. They decide the vehicle: a board bag rarely fits in a standard sedan, and groups with several boards usually need a larger vehicle. Board limits and any surcharge are set by the operator and shown next to the booking button once confirmed.",
          ],
        },
        {
          heading: "Other ways to reach the airport",
          paragraphs: [
            "Local buses run between Taghazout and central Agadir, and a separate airport bus links Agadir to the terminal, so public transport means at least one change and is hard with boards. Taxis can be found in the village; agree the fare before you set off. A pre-booked car is the simplest option for an early flight, a group or bulky luggage.",
          ],
        },
      ],
      faq: [
        {
          q: "How much is a transfer from Taghazout to Agadir airport?",
          topic: "cost",
          a: "No partner fare is confirmed for this route yet, so we do not show a price. Surfboards can change the vehicle and the price. Once a fare or a live-quote partner is confirmed, this answer gives the starting price per vehicle or a direct link to the current price.",
        },
        {
          q: "What time should I leave Taghazout for my flight?",
          topic: "meeting",
          a: "It depends on your flight and on traffic in Agadir, which the route crosses. You choose or confirm the pickup time when you book; the operator confirms the time and the exact pickup point. We add the operator's pickup rules here once confirmed.",
        },
        {
          q: "Can the driver collect me from Tamraght or a Taghazout Bay hotel too?",
          topic: "coverage",
          a: "This page is for pickups in Taghazout village, the Taghazout Bay resort (hotels such as Fairmont, Hilton, Hyatt Place, Hyatt Regency, Radisson Blu, RIU Palace Tikida, White Beach) and Tamraght, on the same coast road. Whether your exact address is served, and at what price, is confirmed by the partner: enter your hotel, surf camp or the nearest point on the main road when you book, and check the price shown before you pay.",
        },
        {
          q: "Can I book the trip from the airport at the same time?",
          topic: "return",
          a: "The arrival trip has its own page (use the Reverse trip switch). Whether both legs can go in one booking depends on the operator; we show it here once confirmed.",
        },
        {
          q: "Is there Uber in Taghazout?",
          a: "Uber launched in Agadir on 1 July 2026, as reported in the Moroccan press. We have not verified whether it accepts pickups in Taghazout or Tamraght, or trips with surfboards; check the app at your pickup point before relying on it.",
        },
        {
          q: "Do I pay Atlas Bay Transfers?",
          a: "No. You book and pay on the partner's site, under the partner's terms. Atlas Bay may receive a commission from the partner; it does not change your price.",
        },
      ],
    },
    fr: {
      title: "Taxi Taghazout – aéroport d'Agadir : prix, transfert privé | Atlas Bay",
      description:
        "Transfert privé de votre hôtel, surf camp ou appartement à Taghazout ou Tamraght vers l'aéroport Agadir Al Massira (AGA) : horaire, planches de surf, prix.",
      h1: "Transfert de Taghazout et Tamraght à l'aéroport d'Agadir",
      answer:
        "Un transfert privé de Taghazout ou Tamraght vers l'aéroport Agadir Al Massira (AGA), c'est une voiture réservée à l'avance pour votre seul groupe. Le chauffeur vous prend en charge à votre hôtel, à votre surf camp ou au point le plus proche accessible en voiture dans le village, puis descend la route côtière et traverse Agadir jusqu'à l'aéroport, situé de l'autre côté de la ville. Comme le trajet traverse Agadir, gardez une large marge avant votre vol. Le prix est en général par véhicule ; le partenaire affiche le total avant le paiement.",
      sections: [
        {
          heading: "Choisir l'heure de départ",
          paragraphs: [
            "Selon l'ONDA, gestionnaire de l'aéroport, celui-ci se trouve à environ 25 km d'Agadir ; Taghazout et Tamraght sont plus au nord sur la côte. La circulation dans Agadir fait l'essentiel de la durée, surtout aux heures de pointe et en été.",
            "Indiquez l'heure de votre vol à la réservation. L'opérateur confirme l'heure de prise en charge ; pour un vol international, on prévoit souvent d'arriver deux à trois heures avant le départ. Suivez d'abord les consignes de votre compagnie.",
          ],
        },
        {
          heading: "Prise en charge dans le village",
          paragraphs: [
            "Beaucoup de ruelles de Taghazout sont étroites ou en escaliers : une voiture n'accède pas à toutes les portes. Demandez à votre surf camp ou à votre hôte où les voitures prennent habituellement les clients (souvent la route principale) et indiquez ce point, avec un numéro de téléphone, dans la réservation.",
            "Les hôtels de la station de Taghazout Bay, et la plupart des adresses de Tamraght le long de la route principale, sont en général accessibles en voiture jusqu'à l'entrée. En cas de doute, vérifiez avec votre hébergement.",
          ],
        },
        {
          heading: "Planches de surf au retour",
          paragraphs: [
            "Indiquez le nombre et la longueur de vos planches à la réservation. Elles déterminent le véhicule : une housse de surf entre rarement dans une berline, et un groupe avec plusieurs planches a souvent besoin d'un véhicule plus grand. Les limites et un éventuel supplément sont fixés par l'opérateur et affichés près du bouton de réservation une fois confirmés.",
          ],
        },
        {
          heading: "Taxi, bus ou transfert réservé ?",
          paragraphs: [
            "Des bus locaux relient Taghazout au centre d'Agadir, et une autre ligne relie Agadir à l'aérogare : en transport public, il faut donc au moins une correspondance, peu pratique avec des planches. On trouve des taxis au village ; fixez le prix avant de partir. Pas de navette publique tôt le matin : pour un vol à l'aube, un groupe ou des bagages encombrants, la voiture réservée reste la solution la plus simple.",
          ],
        },
      ],
      faq: [
        {
          q: "Quel est le prix d'un taxi de Taghazout à l'aéroport d'Agadir ?",
          topic: "cost",
          a: "Aucun tarif partenaire n'est encore confirmé pour ce trajet : nous n'affichons donc pas de prix. Les planches de surf peuvent changer le véhicule et le prix. Dès qu'un tarif ou un partenaire à devis en direct sera confirmé, cette réponse donnera le prix de départ par véhicule ou un lien direct vers le tarif du jour.",
        },
        {
          q: "À quelle heure partir de Taghazout pour mon vol ?",
          topic: "meeting",
          a: "Cela dépend de votre vol et de la circulation dans Agadir, que le trajet traverse. Vous choisissez ou confirmez l'heure de prise en charge à la réservation ; l'opérateur confirme l'heure et le lieu exact. Nous ajouterons ses règles ici une fois confirmées.",
        },
        {
          q: "Le chauffeur peut-il me prendre à Tamraght ou dans un hôtel de Taghazout Bay ?",
          topic: "coverage",
          a: "Cette page concerne les prises en charge dans le village de Taghazout, la station de Taghazout Bay (hôtels Fairmont, Hilton, Hyatt Place, Hyatt Regency, Radisson Blu, RIU Palace Tikida, White Beach…) et Tamraght, sur la même route côtière. La prise en charge à votre adresse et son prix sont confirmés par le partenaire : indiquez votre hôtel, surf camp ou le point le plus proche sur la route principale à la réservation, et vérifiez le prix avant de payer.",
        },
        {
          q: "Puis-je réserver aussi le trajet depuis l'aéroport ?",
          topic: "return",
          a: "Le trajet d'arrivée a sa propre page (bouton « Trajet inverse »). La possibilité de réserver les deux trajets ensemble dépend de l'opérateur ; nous l'indiquerons ici une fois confirmée.",
        },
        {
          q: "Y a-t-il Uber à Taghazout ?",
          a: "Uber est arrivé à Agadir le 1er juillet 2026 (selon la presse marocaine). Nous n'avons pas vérifié qu'il prend des clients à Taghazout ou Tamraght, qu'il dépose à l'aéroport ou qu'il accepte les planches : vérifiez dans l'application à votre point de départ avant de compter dessus.",
        },
        {
          q: "Est-ce que je paie Atlas Bay Transfers ?",
          a: "Non. Vous réservez et payez sur le site du partenaire, selon ses conditions. Atlas Bay peut recevoir une commission du partenaire ; cela ne change pas votre prix.",
        },
      ],
    },
  },

  "aga-imsouane": {
    en: {
      title: "Agadir Airport to Imsouane Transfer & Taxi | Atlas Bay Transfers",
      description:
        "Private transfer from Agadir Al Massira Airport (AGA) to Imsouane: the coast road via Taghazout and Tamri, the last stretch down to the bay, surfboards and prices.",
      h1: "Agadir airport to Imsouane transfer",
      answer:
        "Imsouane is a small fishing and surf village on the Atlantic coast north of Agadir, beyond Taghazout and Tamri. A private transfer collects you at Agadir Al Massira Airport (AGA), crosses Agadir, follows the N1 coast road north and then a narrow side road down to the village. Travel guides put Imsouane roughly 80 to 95 km from Agadir, and the airport adds the drive across the city, so plan on a long ride of around two hours. Prices are usually per vehicle; declare surfboards when you book.",
      sections: [
        {
          heading: "The road to Imsouane",
          paragraphs: [
            "From the airport the car crosses Agadir, then follows the N1 north along the coast through Tamraght, Taghazout and Tamri. A signposted turn-off leads west to the village; the last kilometres are narrow and wind down from the cliffs to the sea.",
            "Journey times quoted online vary a lot, from about 1 h 15 to 2 h, depending on the starting point and traffic in Agadir. The partner shows the expected time when you book.",
          ],
        },
        {
          heading: "Where in Imsouane? The Bay or the harbour",
          paragraphs: [
            "The village has two ends: the harbour side, with the Cathedral Point headland, and the long bay where most beginners and improving surfers stay. Give your exact accommodation name and a phone number so the driver can stop at the right end.",
            "Some guesthouses sit on lanes a car cannot use. Ask your host where cars drop guests and whether someone can help with luggage and boards.",
          ],
        },
        {
          heading: "Surfboards and bulky luggage",
          paragraphs: [
            "Declare the number of boards and their length when you book: they decide the vehicle, and a board bag rarely fits in a standard sedan. Board limits and any surcharge are set by the operator and shown next to the booking button once confirmed.",
          ],
        },
        {
          heading: "Private transfer, shared shuttle or grand taxi?",
          paragraphs: [
            "There is no direct public bus from the airport. Shared surf shuttles run on some days and charge per seat, which suits a solo traveler with flexible times. Grand taxis run from Agadir and from Tamri, but they mean changes and negotiating the fare. A private transfer is priced per vehicle, leaves when you land and goes straight to your door, which suits groups, late arrivals and anyone with boards.",
          ],
        },
        {
          heading: "Going back to the airport",
          paragraphs: [
            "The reverse trip, from Imsouane to Agadir airport, has its own page and its own offer: use the \"Reverse trip\" switch at the top of this page. Allow a wide margin before your flight, because the drive is long and crosses Agadir.",
          ],
        },
      ],
      faq: [
        {
          q: "How much is a taxi or transfer from Agadir airport to Imsouane?",
          topic: "cost",
          a: "No partner fare is confirmed for this route yet, so we do not show a price. Surfboards can change the vehicle and the price. Once a fare or a live-quote partner is confirmed, this answer gives the starting price per vehicle or a direct link to the current price.",
        },
        {
          q: "How far is Imsouane from Agadir airport?",
          a: "Guides give about 80 to 95 km from Agadir city, and the airport is on the other side of Agadir, so the trip is longer than that. Expect a ride of around two hours; the partner shows the expected time for your booking.",
        },
        {
          q: "Where do I meet the driver at Agadir airport?",
          topic: "meeting",
          a: "You come out into the public arrivals area after baggage claim. The exact meeting point is set by the operator and given in your booking confirmation, with a contact number. We add it here once the operator confirms it.",
        },
        {
          q: "What happens if my flight is delayed?",
          topic: "delay",
          a: "Delay and waiting rules belong to the operator who runs the ride. Book with your flight number and read the delay policy shown before payment.",
        },
        {
          q: "Is there a bus from Agadir airport to Imsouane?",
          a: "Not directly. Public transport means changing in Agadir and again further north, and shared surf shuttles run only on some days. A private transfer goes straight to the village.",
        },
        {
          q: "Do I pay Atlas Bay Transfers?",
          a: "No. You book and pay on the partner's site, under the partner's terms. Atlas Bay may receive a commission from the partner; it does not change your price.",
        },
      ],
    },
    fr: {
      title: "Taxi aéroport Agadir – Imsouane : transfert privé et prix",
      description:
        "Transfert privé de l'aéroport Agadir Al Massira (AGA) à Imsouane : route côtière par Taghazout et Tamri, descente vers la baie, planches de surf et prix.",
      h1: "Transfert de l'aéroport d'Agadir à Imsouane",
      answer:
        "Imsouane est un petit village de pêcheurs et de surf sur la côte atlantique au nord d'Agadir, après Taghazout et Tamri. Le transfert privé vous prend en charge à l'aéroport Agadir Al Massira (AGA), traverse Agadir, remonte la route côtière N1 puis une petite route étroite qui descend jusqu'au village. Les guides situent Imsouane à environ 80 à 95 km d'Agadir, et l'aéroport ajoute la traversée de la ville : comptez un long trajet, autour de deux heures. Le prix est en général par véhicule ; signalez vos planches à la réservation.",
      sections: [
        {
          heading: "La route jusqu'à Imsouane",
          paragraphs: [
            "Depuis l'aéroport, la voiture traverse Agadir puis suit la N1 vers le nord le long de la côte, par Tamraght, Taghazout et Tamri. Une bifurcation indiquée part vers l'ouest ; les derniers kilomètres sont étroits et sinueux, de la falaise jusqu'à la mer.",
            "Les durées annoncées en ligne varient beaucoup, d'environ 1 h 15 à 2 h, selon le point de départ et la circulation dans Agadir. Le partenaire indique la durée prévue à la réservation.",
          ],
        },
        {
          heading: "Où à Imsouane ? La baie ou le port",
          paragraphs: [
            "Le village a deux côtés : le port, avec la pointe de Cathedral, et la longue baie où logent la plupart des débutants et surfeurs intermédiaires. Indiquez le nom exact de votre hébergement et un téléphone pour que le chauffeur s'arrête du bon côté.",
            "Certaines maisons d'hôtes donnent sur des ruelles non carrossables. Demandez à votre hôte où les voitures déposent les clients et si quelqu'un peut aider pour les bagages et les planches.",
          ],
        },
        {
          heading: "Planches de surf et bagages encombrants",
          paragraphs: [
            "Indiquez le nombre et la longueur de vos planches à la réservation : elles déterminent le véhicule, et une housse de surf entre rarement dans une berline. Les limites et un éventuel supplément sont fixés par l'opérateur et affichés près du bouton de réservation une fois confirmés.",
          ],
        },
        {
          heading: "Transfert privé, navette ou grand taxi ?",
          paragraphs: [
            "Il n'y a pas de bus direct depuis l'aéroport. Des navettes surf partagées circulent certains jours, au prix par place : pratique pour un voyageur seul et flexible. Les grands taxis partent d'Agadir et de Tamri, mais il faut changer et négocier le prix. Le transfert privé est facturé par véhicule, part à votre arrivée et va directement au village : idéal pour un groupe, une arrivée tardive ou des planches.",
          ],
        },
        {
          heading: "Le retour vers l'aéroport",
          paragraphs: [
            "Le trajet inverse, d'Imsouane à l'aéroport d'Agadir, a sa propre page et sa propre offre : utilisez le bouton « Trajet inverse » en haut de cette page. Gardez une large marge avant votre vol : la route est longue et traverse Agadir.",
          ],
        },
      ],
      faq: [
        {
          q: "Quel est le prix d'un taxi de l'aéroport d'Agadir à Imsouane ?",
          topic: "cost",
          a: "Aucun tarif partenaire n'est encore confirmé pour ce trajet : nous n'affichons donc pas de prix. Les planches de surf peuvent changer le véhicule et le prix. Dès qu'un tarif ou un partenaire à devis en direct sera confirmé, cette réponse donnera le prix de départ par véhicule ou un lien direct vers le tarif du jour.",
        },
        {
          q: "Quelle distance entre l'aéroport d'Agadir et Imsouane ?",
          a: "Les guides indiquent environ 80 à 95 km depuis Agadir ville, et l'aéroport se trouve de l'autre côté d'Agadir : le trajet est donc plus long. Comptez autour de deux heures ; le partenaire indique la durée prévue pour votre réservation.",
        },
        {
          q: "Où retrouver le chauffeur à l'aéroport d'Agadir ?",
          topic: "meeting",
          a: "Vous sortez dans la zone publique des arrivées après les bagages. Le point de rencontre exact est fixé par l'opérateur et indiqué dans votre confirmation, avec un numéro de contact. Nous l'ajouterons ici dès que l'opérateur l'aura confirmé.",
        },
        {
          q: "Que se passe-t-il si mon vol est en retard ?",
          topic: "delay",
          a: "Les règles d'attente et de retard sont celles de l'opérateur qui assure le trajet. Réservez avec votre numéro de vol et lisez la politique affichée avant le paiement.",
        },
        {
          q: "Y a-t-il une navette ou un bus de l'aéroport d'Agadir à Imsouane ?",
          a: "Pas en direct. En transport public, il faut changer à Agadir puis plus au nord, et les navettes surf partagées ne circulent que certains jours. Le transfert privé va directement au village.",
        },
        {
          q: "Est-ce que je paie Atlas Bay Transfers ?",
          a: "Non. Vous réservez et payez sur le site du partenaire, selon ses conditions. Atlas Bay peut recevoir une commission du partenaire ; cela ne change pas votre prix.",
        },
      ],
    },
  },

  "rak-essaouira": {
    en: {
      title: "Marrakech Airport to Essaouira Transfer & Taxi | Atlas Bay",
      description:
        "Private transfer from Marrakech Menara Airport (RAK) to Essaouira: about three hours by road, drop-off at the medina gates, riads, luggage and per-vehicle prices.",
      h1: "Marrakech airport to Essaouira transfer",
      answer:
        "Essaouira is a walled port town on the Atlantic coast west of Marrakech; its medina has been a UNESCO World Heritage Site since 2001. A private transfer collects you at Marrakech Menara Airport (RAK) and drives you straight to the coast, a road trip of roughly three hours. Cars cannot drive into the medina, so for a riad the driver stops outside a gate and you walk the last stretch. Prices are usually per vehicle, and the partner shows the total before you pay.",
      sections: [
        {
          heading: "The drive to the coast",
          paragraphs: [
            "Guides put the road distance from Marrakech to Essaouira at roughly 175 to 190 km, and scheduled buses take about three hours with a break. A private car leaves straight from the airport, so you avoid the trip into Marrakech to reach a bus station. The partner shows the expected journey time when you book.",
            "If you want a stop on the way, for example at an argan cooperative or for a meal, ask when you book. Whether stops are possible, and at what cost, is the operator's decision.",
          ],
        },
        {
          heading: "Arriving at a riad in the medina",
          paragraphs: [
            "The walled medina of Essaouira is closed to cars. Drivers stop at the nearest gate or car park, such as Bab Marrakech, Bab Sbaa near the port or Bab Doukkala in the north, depending on where your riad is.",
            "From the gate, it is usually a short walk on cobbled lanes. Porters with hand carts work near the main gates; agree the price first. Ask your riad which gate to use and whether someone can meet you, and put the riad's name and phone number in your booking.",
          ],
        },
        {
          heading: "Hotels outside the walls",
          paragraphs: [
            "Hotels along the beach road and in the newer districts outside the ramparts are reached by car up to the entrance. Give the full address when you book.",
          ],
        },
        {
          heading: "Bus or private transfer?",
          paragraphs: [
            "Supratours and CTM coaches run from Marrakech to Essaouira, but they leave from stations in the city, not from the airport, so you first need a taxi into Marrakech. Coaches cost less per person; a private transfer is priced per vehicle, leaves when you land and drops you at the gate nearest your riad, which suits families, groups and late arrivals.",
          ],
        },
      ],
      faq: [
        {
          q: "How much is a taxi or transfer from Marrakech airport to Essaouira?",
          topic: "cost",
          a: "No partner fare is confirmed for this route yet, so we do not show a price. Once a fare or a live-quote partner is confirmed, this answer gives the starting price per vehicle or a direct link to the current price.",
        },
        {
          q: "How long is the drive from Marrakech airport to Essaouira?",
          a: "Roughly three hours by road, depending on traffic and stops. The partner shows the expected journey time when you book.",
        },
        {
          q: "Can the car reach my riad in the Essaouira medina?",
          a: "No. The walled medina is closed to cars, so the driver stops at the nearest gate or car park. Ask your riad which gate to use and whether someone can meet you there.",
        },
        {
          q: "Where do I meet the driver at Marrakech airport?",
          topic: "meeting",
          a: "You come out into the public arrivals area after baggage claim. The exact meeting point is set by the operator and given in your booking confirmation, with a contact number. We add it here once the operator confirms it.",
        },
        {
          q: "What happens if my flight is delayed?",
          topic: "delay",
          a: "Delay and waiting rules belong to the operator who runs the ride. Book with your flight number and read the delay policy shown before payment.",
        },
        {
          q: "Do I pay Atlas Bay Transfers?",
          a: "No. You book and pay on the partner's site, under the partner's terms. Atlas Bay may receive a commission from the partner; it does not change your price.",
        },
      ],
    },
    fr: {
      title: "Transfert aéroport Marrakech – Essaouira : taxi privé et prix",
      description:
        "Transfert privé de l'aéroport Marrakech Menara (RAK) à Essaouira : environ trois heures de route, dépose aux portes de la médina, riads, bagages et prix.",
      h1: "Transfert de l'aéroport de Marrakech à Essaouira",
      answer:
        "Essaouira est une ville portuaire fortifiée sur la côte atlantique, à l'ouest de Marrakech ; sa médina est inscrite au patrimoine mondial de l'UNESCO depuis 2001. Le transfert privé vous prend en charge à l'aéroport Marrakech Menara (RAK) et vous conduit directement sur la côte : environ trois heures de route. Les voitures n'entrent pas dans la médina : pour un riad, le chauffeur s'arrête devant une porte et vous finissez à pied. Le prix est en général par véhicule ; le partenaire affiche le total avant le paiement.",
      sections: [
        {
          heading: "La route vers la côte",
          paragraphs: [
            "Les guides indiquent environ 175 à 190 km de route entre Marrakech et Essaouira, et les cars de ligne mettent environ trois heures, pause comprise. La voiture privée part directement de l'aéroport : pas besoin de rejoindre une gare routière en ville. Le partenaire indique la durée prévue à la réservation.",
            "Si vous souhaitez une pause en route, par exemple dans une coopérative d'argan ou pour déjeuner, demandez-le à la réservation. La possibilité de s'arrêter, et son coût, relèvent de l'opérateur.",
          ],
        },
        {
          heading: "Arriver à un riad dans la médina",
          paragraphs: [
            "La médina fortifiée d'Essaouira est fermée aux voitures. Le chauffeur s'arrête à la porte ou au parking le plus proche, par exemple Bab Marrakech, Bab Sbaa côté port ou Bab Doukkala au nord, selon l'emplacement de votre riad.",
            "Depuis la porte, il reste en général quelques minutes à pied sur les pavés. Des porteurs avec chariot travaillent près des portes principales ; fixez le prix avant. Demandez à votre riad quelle porte utiliser et si quelqu'un peut venir vous chercher, et indiquez son nom et son téléphone dans la réservation.",
          ],
        },
        {
          heading: "Hôtels hors des remparts",
          paragraphs: [
            "Les hôtels du front de mer et des quartiers récents hors des remparts sont accessibles en voiture jusqu'à l'entrée. Indiquez l'adresse complète à la réservation.",
          ],
        },
        {
          heading: "Bus, taxi ou transfert privé ?",
          paragraphs: [
            "Les cars Supratours et CTM relient Marrakech à Essaouira, mais ils partent de gares en ville, pas de l'aéroport : il faut d'abord un taxi jusqu'à Marrakech. Le car coûte moins cher par personne ; le transfert privé est facturé par véhicule, part à votre arrivée et vous dépose à la porte la plus proche de votre riad, pratique pour une famille, un groupe ou une arrivée tardive.",
          ],
        },
      ],
      faq: [
        {
          q: "Quel est le prix d'un taxi de l'aéroport de Marrakech à Essaouira ?",
          topic: "cost",
          a: "Aucun tarif partenaire n'est encore confirmé pour ce trajet : nous n'affichons donc pas de prix. Dès qu'un tarif ou un partenaire à devis en direct sera confirmé, cette réponse donnera le prix de départ par véhicule ou un lien direct vers le tarif du jour.",
        },
        {
          q: "Combien de temps dure le trajet de l'aéroport de Marrakech à Essaouira ?",
          a: "Environ trois heures de route, selon la circulation et les pauses. Le partenaire indique la durée prévue à la réservation.",
        },
        {
          q: "La voiture peut-elle aller jusqu'à mon riad dans la médina d'Essaouira ?",
          a: "Non. La médina fortifiée est fermée aux voitures : le chauffeur s'arrête à la porte ou au parking le plus proche. Demandez à votre riad quelle porte utiliser et si quelqu'un peut vous y attendre.",
        },
        {
          q: "Où retrouver le chauffeur à l'aéroport de Marrakech ?",
          topic: "meeting",
          a: "Vous sortez dans la zone publique des arrivées après les bagages. Le point de rencontre exact est fixé par l'opérateur et indiqué dans votre confirmation, avec un numéro de contact. Nous l'ajouterons ici dès que l'opérateur l'aura confirmé.",
        },
        {
          q: "Que se passe-t-il si mon vol est en retard ?",
          topic: "delay",
          a: "Les règles d'attente et de retard sont celles de l'opérateur qui assure le trajet. Réservez avec votre numéro de vol et lisez la politique affichée avant le paiement.",
        },
        {
          q: "Est-ce que je paie Atlas Bay Transfers ?",
          a: "Non. Vous réservez et payez sur le site du partenaire, selon ses conditions. Atlas Bay peut recevoir une commission du partenaire ; cela ne change pas votre prix.",
        },
      ],
    },
  },

  "essaouira-rak": {
    en: {
      title: "Essaouira to Marrakech Airport Transfer & Taxi | Atlas Bay",
      description:
        "Private transfer from your Essaouira riad or hotel to Marrakech Menara Airport (RAK): pickup at the medina gates, about three hours by road, timing and prices.",
      h1: "Essaouira to Marrakech airport transfer",
      answer:
        "A private transfer from Essaouira to Marrakech Menara Airport (RAK) is a car booked in advance for your group only. If you stay in the walled medina, the driver collects you at the nearest gate or car park, because cars cannot enter; hotels outside the walls are collected at the door. The road trip takes roughly three hours, so book a pickup time that leaves a wide margin for check-in. Prices are usually per vehicle, and the partner shows the total before you pay.",
      sections: [
        {
          heading: "Pickup from a riad in the medina",
          paragraphs: [
            "Cars cannot drive into the Essaouira medina. Ask your riad which gate is closest (often Bab Marrakech, Bab Sbaa near the port or Bab Doukkala in the north) and put that gate, the riad's name and a phone number in your booking.",
            "Plan the walk to the gate with your luggage: riad staff or a porter with a hand cart can usually help, if you arrange it the day before.",
          ],
        },
        {
          heading: "Choosing your pickup time",
          paragraphs: [
            "Guides put the road at roughly 175 to 190 km, about three hours of driving. Add time for the walk to the gate and for check-in: most travelers plan to reach the airport two to three hours before an international departure, and your airline's advice comes first. The operator confirms the pickup time with your booking.",
          ],
        },
        {
          heading: "Bus or private transfer?",
          paragraphs: [
            "Supratours and CTM coaches go to stations in Marrakech, not to the airport, so you would need a taxi for the last part. A private transfer goes door to door, which is simpler with an early flight, children or a lot of luggage.",
          ],
        },
      ],
      faq: [
        {
          q: "How much is a transfer from Essaouira to Marrakech airport?",
          topic: "cost",
          a: "No partner fare is confirmed for this route yet, so we do not show a price. Once a fare or a live-quote partner is confirmed, this answer gives the starting price per vehicle or a direct link to the current price.",
        },
        {
          q: "What time should I leave Essaouira for my flight?",
          topic: "meeting",
          a: "Count roughly three hours of driving, plus the walk to the gate and the time your airline asks for check-in. You choose or confirm the pickup time when you book; the operator confirms the time and the exact pickup point.",
        },
        {
          q: "Can the driver pick me up at my riad door?",
          a: "Not inside the medina, which is closed to cars. The driver uses the nearest gate or car park; ask your riad which one and arrange help with luggage.",
        },
        {
          q: "Can I book the trip from the airport at the same time?",
          topic: "return",
          a: "The arrival trip has its own page (use the Reverse trip switch). Whether both legs can go in one booking depends on the operator; we show it here once confirmed.",
        },
        {
          q: "Do I pay Atlas Bay Transfers?",
          a: "No. You book and pay on the partner's site, under the partner's terms. Atlas Bay may receive a commission from the partner; it does not change your price.",
        },
      ],
    },
    fr: {
      title: "Transfert Essaouira – aéroport de Marrakech : taxi privé | Atlas Bay",
      description:
        "Transfert privé de votre riad ou hôtel à Essaouira vers l'aéroport Marrakech Menara (RAK) : prise en charge aux portes de la médina, trois heures de route, prix.",
      h1: "Transfert d'Essaouira à l'aéroport de Marrakech",
      answer:
        "Un transfert privé d'Essaouira vers l'aéroport Marrakech Menara (RAK), c'est une voiture réservée à l'avance pour votre seul groupe. Si vous logez dans la médina fortifiée, le chauffeur vous prend à la porte ou au parking le plus proche, car les voitures n'y entrent pas ; les hôtels hors des remparts sont desservis jusqu'à l'entrée. Comptez environ trois heures de route : choisissez une heure de départ qui laisse une large marge pour l'enregistrement. Le prix est en général par véhicule ; le partenaire affiche le total avant le paiement.",
      sections: [
        {
          heading: "Prise en charge depuis un riad de la médina",
          paragraphs: [
            "Les voitures n'entrent pas dans la médina d'Essaouira. Demandez à votre riad quelle porte est la plus proche (souvent Bab Marrakech, Bab Sbaa côté port ou Bab Doukkala au nord) et indiquez cette porte, le nom du riad et un téléphone dans la réservation.",
            "Prévoyez le trajet à pied jusqu'à la porte avec vos bagages : un employé du riad ou un porteur avec chariot peut en général aider, si vous l'organisez la veille.",
          ],
        },
        {
          heading: "Choisir l'heure de départ",
          paragraphs: [
            "Les guides indiquent environ 175 à 190 km, soit environ trois heures de route. Ajoutez le trajet jusqu'à la porte et le temps d'enregistrement : pour un vol international, on prévoit souvent d'arriver deux à trois heures avant le départ. Suivez d'abord les consignes de votre compagnie ; l'opérateur confirme l'heure de prise en charge.",
          ],
        },
        {
          heading: "Car ou transfert privé ?",
          paragraphs: [
            "Les cars Supratours et CTM arrivent dans des gares de Marrakech, pas à l'aéroport : il faut ensuite un taxi. Le transfert privé va de porte à porte, plus simple avec un vol matinal, des enfants ou beaucoup de bagages.",
          ],
        },
      ],
      faq: [
        {
          q: "Quel est le prix d'un taxi d'Essaouira à l'aéroport de Marrakech ?",
          topic: "cost",
          a: "Aucun tarif partenaire n'est encore confirmé pour ce trajet : nous n'affichons donc pas de prix. Dès qu'un tarif ou un partenaire à devis en direct sera confirmé, cette réponse donnera le prix de départ par véhicule ou un lien direct vers le tarif du jour.",
        },
        {
          q: "À quelle heure partir d'Essaouira pour mon vol ?",
          topic: "meeting",
          a: "Comptez environ trois heures de route, plus le trajet jusqu'à la porte et le délai d'enregistrement demandé par votre compagnie. Vous choisissez ou confirmez l'heure à la réservation ; l'opérateur confirme l'heure et le lieu exact.",
        },
        {
          q: "Le chauffeur peut-il venir jusqu'à la porte de mon riad ?",
          a: "Pas dans la médina, fermée aux voitures. Le chauffeur utilise la porte ou le parking le plus proche ; demandez lequel à votre riad et organisez l'aide pour les bagages.",
        },
        {
          q: "Puis-je réserver aussi le trajet depuis l'aéroport ?",
          topic: "return",
          a: "Le trajet d'arrivée a sa propre page (bouton « Trajet inverse »). La possibilité de réserver les deux trajets ensemble dépend de l'opérateur ; nous l'indiquerons ici une fois confirmée.",
        },
        {
          q: "Est-ce que je paie Atlas Bay Transfers ?",
          a: "Non. Vous réservez et payez sur le site du partenaire, selon ses conditions. Atlas Bay peut recevoir une commission du partenaire ; cela ne change pas votre prix.",
        },
      ],
    },
  },

  "cmn-marrakech": {
    en: {
      title: "Casablanca Airport to Marrakech Transfer by Road | Atlas Bay",
      description:
        "Private transfer from Casablanca Mohammed V Airport (CMN) to your Marrakech hotel or riad: about 220–250 km by motorway, no train change, per-vehicle prices.",
      h1: "Casablanca airport to Marrakech transfer",
      answer:
        "Casablanca Mohammed V Airport (CMN) is about 30 km south of Casablanca, according to the airport operator ONDA, and Marrakech is a long road trip further south. A private transfer collects you at the airport and drives you by motorway straight to your hotel, or to the nearest car-accessible point for a medina riad. Sources put the drive at roughly 220 to 250 km and around two and a half to three hours. There is no direct train from the airport to Marrakech. Prices are per vehicle; the partner shows the total before you pay.",
      sections: [
        {
          heading: "A long-distance road transfer",
          paragraphs: [
            "The route follows the toll motorway south from the airport to Marrakech. Journey time depends on traffic and on where you stay in Marrakech; the partner shows the expected time when you book. Ask the partner whether motorway tolls are included in the price.",
            "If you want a stop on the way, ask when you book. Whether stops are possible, and at what cost, is the operator's decision and is shown in its terms.",
          ],
        },
        {
          heading: "Train or private transfer?",
          paragraphs: [
            "By rail, you take the airport train into Casablanca and change for a Marrakech train, then need a taxi from Marrakech station to your hotel or riad. ONCF changed its timetables in 2026 because of high-speed line works, so check current times on the ONCF website.",
          ],
          list: [
            "The train costs less per person and suits light luggage and daytime arrivals.",
            "A private car avoids the change and suits families, groups, heavy luggage and late arrivals.",
          ],
        },
        {
          heading: "Arriving at a riad in the Marrakech medina",
          paragraphs: [
            "Most lanes in the Marrakech medina are too narrow for cars or are pedestrian only. The driver stops at the nearest point a car can reach; ask your riad where cars drop guests and whether someone can help with luggage, and put the riad's phone number in your booking.",
          ],
        },
      ],
      faq: [
        {
          q: "How much is a transfer from Casablanca airport to Marrakech?",
          topic: "cost",
          a: "No partner fare is confirmed for this route yet, so we do not show a price. Once a fare or a live-quote partner is confirmed, this answer gives the starting price per vehicle or a direct link to the current price.",
        },
        {
          q: "How long is the drive from Casablanca airport to Marrakech?",
          a: "Around two and a half to three hours by motorway, depending on traffic and your address in Marrakech. The partner shows the expected time when you book.",
        },
        {
          q: "Is there a direct train from Casablanca airport to Marrakech?",
          a: "No. You take the airport train into Casablanca and change for Marrakech. Timetables changed in 2026 because of rail works; check ONCF for current times.",
        },
        {
          q: "Where do I meet the driver at Casablanca airport?",
          topic: "meeting",
          a: "You come out into the public arrivals area after baggage claim. The exact meeting point is set by the operator and given in your booking confirmation, with a contact number. We add it here once the operator confirms it.",
        },
        {
          q: "What happens if my flight is delayed?",
          topic: "delay",
          a: "Delay and waiting rules belong to the operator who runs the ride. Book with your flight number and read the delay policy shown before payment.",
        },
        {
          q: "Do I pay Atlas Bay Transfers?",
          a: "No. You book and pay on the partner's site, under the partner's terms. Atlas Bay may receive a commission from the partner; it does not change your price.",
        },
      ],
    },
    fr: {
      title: "Transfert aéroport Casablanca – Marrakech : taxi privé et prix",
      description:
        "Transfert privé de l'aéroport Mohammed V de Casablanca (CMN) à votre hôtel ou riad à Marrakech : autoroute, sans changement de train, prix par véhicule.",
      h1: "Transfert de l'aéroport de Casablanca à Marrakech",
      answer:
        "Selon l'ONDA, l'aéroport Mohammed V (CMN) se trouve à environ 30 km au sud de Casablanca, et Marrakech est à plusieurs heures de route plus au sud. Le transfert privé vous prend en charge à l'aéroport et vous conduit par l'autoroute jusqu'à votre hôtel, ou au point accessible le plus proche pour un riad de la médina. Les sources indiquent environ 220 à 250 km, soit deux heures et demie à trois heures. Il n'y a pas de train direct de l'aéroport à Marrakech. Le prix est par véhicule ; le partenaire affiche le total avant le paiement.",
      sections: [
        {
          heading: "Un transfert routier longue distance",
          paragraphs: [
            "Le trajet suit l'autoroute à péage vers le sud jusqu'à Marrakech. La durée dépend de la circulation et de votre adresse à Marrakech ; le partenaire indique la durée prévue à la réservation. Demandez si les péages sont inclus dans le prix.",
            "Si vous souhaitez une pause en route, demandez-le à la réservation. La possibilité de s'arrêter, et son coût éventuel, relèvent de l'opérateur et figurent dans ses conditions.",
          ],
        },
        {
          heading: "Train ou transfert privé ?",
          paragraphs: [
            "En train, il faut prendre la navette ferroviaire de l'aéroport jusqu'à Casablanca, changer pour un train vers Marrakech, puis prendre un taxi de la gare jusqu'à votre hôtel ou riad. L'ONCF a modifié ses horaires en 2026 en raison des travaux de la ligne à grande vitesse : vérifiez les horaires du jour sur le site de l'ONCF.",
          ],
          list: [
            "Le train coûte moins cher par personne et convient avec peu de bagages et une arrivée de jour.",
            "La voiture privée évite le changement : idéale pour une famille, un groupe, beaucoup de bagages ou une arrivée tardive.",
          ],
        },
        {
          heading: "Arriver à un riad dans la médina de Marrakech",
          paragraphs: [
            "La plupart des ruelles de la médina sont trop étroites pour les voitures ou piétonnes. Le chauffeur s'arrête au point le plus proche accessible en voiture ; demandez à votre riad où les voitures déposent les clients et si quelqu'un peut aider pour les bagages, et indiquez son téléphone dans la réservation.",
          ],
        },
      ],
      faq: [
        {
          q: "Quel est le prix d'un taxi de l'aéroport de Casablanca à Marrakech ?",
          topic: "cost",
          a: "Aucun tarif partenaire n'est encore confirmé pour ce trajet : nous n'affichons donc pas de prix. Dès qu'un tarif ou un partenaire à devis en direct sera confirmé, cette réponse donnera le prix de départ par véhicule ou un lien direct vers le tarif du jour.",
        },
        {
          q: "Combien de temps de l'aéroport de Casablanca à Marrakech ?",
          a: "Environ deux heures et demie à trois heures par l'autoroute, selon la circulation et votre adresse à Marrakech. Le partenaire indique la durée prévue à la réservation.",
        },
        {
          q: "Y a-t-il un train direct de l'aéroport de Casablanca à Marrakech ?",
          a: "Non. Il faut prendre la navette ferroviaire jusqu'à Casablanca puis changer pour Marrakech. Les horaires ont changé en 2026 à cause des travaux : vérifiez sur le site de l'ONCF.",
        },
        {
          q: "Où retrouver le chauffeur à l'aéroport de Casablanca ?",
          topic: "meeting",
          a: "Vous sortez dans la zone publique des arrivées après les bagages. Le point de rencontre exact est fixé par l'opérateur et indiqué dans votre confirmation, avec un numéro de contact. Nous l'ajouterons ici dès que l'opérateur l'aura confirmé.",
        },
        {
          q: "Que se passe-t-il si mon vol est en retard ?",
          topic: "delay",
          a: "Les règles d'attente et de retard sont celles de l'opérateur qui assure le trajet. Réservez avec votre numéro de vol et lisez la politique affichée avant le paiement.",
        },
        {
          q: "Est-ce que je paie Atlas Bay Transfers ?",
          a: "Non. Vous réservez et payez sur le site du partenaire, selon ses conditions. Atlas Bay peut recevoir une commission du partenaire ; cela ne change pas votre prix.",
        },
      ],
    },
  },

  "marrakech-cmn": {
    en: {
      title: "Marrakech to Casablanca Airport (CMN) Private Transfer | Atlas Bay",
      description:
        "Private transfer from your Marrakech hotel or riad to Casablanca Mohammed V Airport (CMN): pickup time for your flight, motorway drive, medina pickup points.",
      h1: "Marrakech to Casablanca airport transfer",
      answer:
        "A private transfer from Marrakech to Casablanca Mohammed V Airport (CMN) is a car booked in advance for your group only. The driver collects you at your hotel, or at the nearest car-accessible point for a medina riad, and drives north by motorway to the airport, which lies about 30 km south of Casablanca according to ONDA. Sources put the drive at roughly two and a half to three hours, so choose a pickup time with a wide margin before your flight. Prices are per vehicle; the partner shows the total before you pay.",
      sections: [
        {
          heading: "Choosing your pickup time",
          paragraphs: [
            "Add the motorway drive, possible traffic and the time your airline asks for check-in; most travelers plan to reach the airport two to three hours before an international departure. The operator confirms the pickup time with your booking.",
          ],
        },
        {
          heading: "Pickup from a riad in the medina",
          paragraphs: [
            "Cars cannot reach most riads in the Marrakech medina. Ask your riad where cars collect guests and arrange help with luggage to that point; put the riad's name and phone number in your booking.",
          ],
        },
        {
          heading: "Train or private transfer?",
          paragraphs: [
            "By rail, you go from Marrakech station to Casablanca and change for the airport train, so allow for the connection. ONCF changed its timetables in 2026 because of high-speed line works; check current times on the ONCF website. A private car goes door to door without changes.",
          ],
        },
      ],
      faq: [
        {
          q: "How much is a transfer from Marrakech to Casablanca airport?",
          topic: "cost",
          a: "No partner fare is confirmed for this route yet, so we do not show a price. Once a fare or a live-quote partner is confirmed, this answer gives the starting price per vehicle or a direct link to the current price.",
        },
        {
          q: "How early should I leave Marrakech for a flight from Casablanca?",
          topic: "meeting",
          a: "Count roughly two and a half to three hours of driving, plus your airline's check-in time and a margin for traffic. You choose or confirm the pickup time when you book; the operator confirms the time and the exact pickup point.",
        },
        {
          q: "Is there a direct train from Marrakech to Casablanca airport?",
          a: "No. You change in Casablanca for the airport train. Check ONCF for current times, as timetables changed in 2026.",
        },
        {
          q: "Can I book the trip from the airport too?",
          topic: "return",
          a: "The arrival trip has its own page (use the Reverse trip switch). Whether both legs can go in one booking depends on the operator; we show it here once confirmed.",
        },
        {
          q: "Do I pay Atlas Bay Transfers?",
          a: "No. You book and pay on the partner's site, under the partner's terms. Atlas Bay may receive a commission from the partner; it does not change your price.",
        },
      ],
    },
    fr: {
      title: "Taxi Marrakech – aéroport de Casablanca : transfert privé | Atlas Bay",
      description:
        "Transfert privé de votre hôtel ou riad à Marrakech vers l'aéroport Mohammed V de Casablanca (CMN) : heure de départ, autoroute, prise en charge en médina.",
      h1: "Transfert de Marrakech à l'aéroport de Casablanca",
      answer:
        "Un transfert privé de Marrakech vers l'aéroport Mohammed V de Casablanca (CMN), c'est une voiture réservée à l'avance pour votre seul groupe. Le chauffeur vous prend à votre hôtel, ou au point accessible le plus proche pour un riad de la médina, et remonte l'autoroute jusqu'à l'aéroport, situé à environ 30 km au sud de Casablanca selon l'ONDA. Les sources indiquent deux heures et demie à trois heures de route : choisissez une heure de départ avec une large marge avant votre vol. Le prix est par véhicule ; le partenaire affiche le total avant le paiement.",
      sections: [
        {
          heading: "Choisir l'heure de départ",
          paragraphs: [
            "Additionnez la route, la circulation possible et le délai d'enregistrement de votre compagnie ; pour un vol international, on prévoit souvent d'arriver deux à trois heures avant le départ. L'opérateur confirme l'heure de prise en charge avec la réservation.",
          ],
        },
        {
          heading: "Prise en charge depuis un riad de la médina",
          paragraphs: [
            "Les voitures n'accèdent pas à la plupart des riads de la médina. Demandez à votre riad où les voitures prennent les clients et organisez l'aide pour les bagages jusqu'à ce point ; indiquez le nom et le téléphone du riad dans la réservation.",
          ],
        },
        {
          heading: "Train ou transfert privé ?",
          paragraphs: [
            "En train, il faut aller de la gare de Marrakech à Casablanca puis changer pour la navette de l'aéroport : prévoyez la correspondance. L'ONCF a modifié ses horaires en 2026 en raison des travaux de la ligne à grande vitesse ; vérifiez les horaires du jour sur son site. La voiture privée va de porte à porte, sans changement.",
          ],
        },
      ],
      faq: [
        {
          q: "Quel est le prix d'un taxi de Marrakech à l'aéroport de Casablanca ?",
          topic: "cost",
          a: "Aucun tarif partenaire n'est encore confirmé pour ce trajet : nous n'affichons donc pas de prix. Dès qu'un tarif ou un partenaire à devis en direct sera confirmé, cette réponse donnera le prix de départ par véhicule ou un lien direct vers le tarif du jour.",
        },
        {
          q: "À quelle heure partir de Marrakech pour un vol à Casablanca ?",
          topic: "meeting",
          a: "Comptez environ deux heures et demie à trois heures de route, plus le délai d'enregistrement de votre compagnie et une marge pour la circulation. Vous choisissez ou confirmez l'heure à la réservation ; l'opérateur confirme l'heure et le lieu exact.",
        },
        {
          q: "Y a-t-il un train direct de Marrakech à l'aéroport de Casablanca ?",
          a: "Non. Il faut changer à Casablanca pour la navette de l'aéroport. Vérifiez les horaires sur le site de l'ONCF : ils ont changé en 2026.",
        },
        {
          q: "Puis-je aussi réserver le trajet depuis l'aéroport ?",
          topic: "return",
          a: "Le trajet d'arrivée a sa propre page (bouton « Trajet inverse »). La possibilité de réserver les deux trajets ensemble dépend de l'opérateur ; nous l'indiquerons ici une fois confirmée.",
        },
        {
          q: "Est-ce que je paie Atlas Bay Transfers ?",
          a: "Non. Vous réservez et payez sur le site du partenaire, selon ses conditions. Atlas Bay peut recevoir une commission du partenaire ; cela ne change pas votre prix.",
        },
      ],
    },
  },
};
