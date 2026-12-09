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
 * Booking-specific facts (prices, waiting time, delay policy, board limits) are
 * confirmed with each booking; topic answers use verified data once available.
 */
export const ROUTE_CONTENT: Record<string, Localized<RouteContent>> = {
  "aga-agadir": {
    en: {
      title: "Agadir Airport Transfer & Taxi to Your Hotel | Atlas Bay",
      description:
        "Private transfer from Agadir Al Massira Airport (AGA) to your Agadir hotel: where to meet the driver, per-vehicle pricing, luggage, delays and the return trip.",
      h1: "Agadir airport transfer to your hotel",
      answer:
        "A private transfer from Agadir Al Massira Airport (AGA) is a car booked in advance for your group only. A driver collects you at the airport and takes you straight to your hotel or apartment; we confirm the exact meeting point with your booking. The airport is about 25 km from the city, so expect around half an hour on the road depending on traffic and where you are staying. Fares are usually set per vehicle, not per person, and we confirm the price before the ride.",
      sections: [
        {
          heading: "How the airport pickup works",
          paragraphs: [
            "After passport control and baggage claim, you come out into the public arrivals hall. We confirm where exactly the driver waits, and how you recognise them, on WhatsApp when you book, together with the driver's contact.",
            "Give your flight number when you book, not just your landing time, so we can follow your arrival. Ask us about waiting time when you book; we confirm it with your booking.",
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
            "When the price is per vehicle, as on most private transfers, a family of four often pays the same as a couple in the same car. Tell us how many passengers and suitcases you have so we send the right vehicle type (sedan or SUV, minivan or van), and mention golf bags, pushchairs or surfboards. Ask for child seats when you book; we confirm whether one is available.",
          ],
        },
        {
          heading: "Going back to the airport",
          paragraphs: [
            "Ask for the return trip in the same message when you book. Most travelers plan to reach the airport about two to three hours before an international departure; your airline's advice comes first.",
          ],
        },
      ],
      faq: [
        {
          q: "How much is a transfer from Agadir airport to my hotel?",
          topic: "cost",
          a: "The price depends on the vehicle type and your exact address. Send your trip on WhatsApp and we confirm a fixed price before the ride.",
        },
        {
          q: "Where do I meet the driver at Agadir airport?",
          topic: "meeting",
          a: "You come out into the public arrivals hall after baggage claim. We confirm the exact meeting point and the driver's contact on WhatsApp when you book.",
        },
        {
          q: "What happens if my flight is delayed?",
          topic: "delay",
          a: "Send your flight number when you book so we can follow your arrival. Ask us about waiting time and delays when you book; we confirm them with your booking.",
        },
        {
          q: "Can the driver take me to an apartment or holiday rental?",
          a: "Yes, as long as you give the full address. For gated residences, add the host's phone number so the driver can reach the right entrance.",
        },
        {
          q: "Which areas and hotels does this page cover?",
          topic: "coverage",
          a: "This page is for trips from the airport to hotels, apartments and holiday rentals in Agadir: the city centre and seafront, Founty, the Marina, Talborjt and the hotels along the bay, such as Riu Tikida Dunas or Iberostar Founty Beach. Tell us your exact address when you book; we confirm it and the price before the ride. Taghazout and Tamraght, north of the city, have their own page.",
        },
        {
          q: "Is there Uber at Agadir airport?",
          a: "Uber launched in Agadir on 1 July 2026, as reported in the Moroccan press. We have not verified whether it picks up at Al Massira Airport; check the app on arrival before relying on it. Taxis wait outside arrivals.",
        },
        {
          q: "Can I book the return to the airport at the same time?",
          topic: "return",
          a: "The return trip has its own page (use the Reverse trip switch). To book both legs, ask for both trips in the same message.",
        },
        {
          q: "How do I book?",
          a: "Send your trip on WhatsApp or call us: date, time, flight number, address, number of passengers, luggage and the vehicle type you want (sedan or SUV, minivan or van). We confirm the vehicle type and the price before the ride.",
        },
      ],
    },
    fr: {
      title: "Taxi aéroport Agadir – centre-ville et hôtels | Atlas Bay",
      description:
        "Taxi privé de l'aéroport Agadir Al Massira (AGA) au centre-ville et à votre hôtel : prix par véhicule, point de rencontre, bagages, retards, bus ou Uber, retour.",
      h1: "Transfert aéroport d'Agadir vers votre hôtel",
      answer:
        "Un transfert privé depuis l'aéroport Agadir Al Massira (AGA), c'est une voiture réservée à l'avance pour votre seul groupe. Un chauffeur vous prend en charge à l'aéroport et vous conduit directement à votre hôtel ou à votre location ; nous vous confirmons le point de rencontre exact à la réservation. L'aéroport se trouve à environ 25 km de la ville : comptez une demi-heure de route environ, selon la circulation et votre quartier. Le prix est en général fixé par véhicule, et non par personne ; nous vous le confirmons avant le trajet.",
      sections: [
        {
          heading: "Comment se passe la prise en charge",
          paragraphs: [
            "Après le contrôle des passeports et la récupération des bagages, vous sortez dans le hall public des arrivées. Nous vous confirmons sur WhatsApp, à la réservation, l'endroit exact où attend le chauffeur et la façon de le reconnaître, avec le contact du chauffeur.",
            "Indiquez votre numéro de vol à la réservation, pas seulement l'heure d'atterrissage, pour que nous puissions suivre votre arrivée. Interrogez-nous sur le temps d'attente au moment de réserver : nous le confirmons avec votre réservation.",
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
            "Lorsque le prix est par véhicule, comme pour la plupart des transferts privés, une famille de quatre paie souvent le même tarif qu'un couple dans la même voiture. Indiquez-nous le nombre de passagers et de valises pour que nous envoyions le bon type de véhicule (berline ou SUV, minivan ou van), et signalez un sac de golf, une poussette ou des planches de surf. Demandez un siège enfant à la réservation : nous vous confirmons s'il est disponible.",
          ],
        },
        {
          heading: "Le retour vers l'aéroport",
          paragraphs: [
            "Demandez le retour dans le même message que l'aller. Pour un vol international, on prévoit souvent d'arriver deux à trois heures avant le départ ; suivez d'abord les consignes de votre compagnie.",
          ],
        },
      ],
      faq: [
        {
          q: "Quel est le prix d'un taxi de l'aéroport d'Agadir au centre-ville ou à mon hôtel ?",
          topic: "cost",
          a: "Le prix dépend du type de véhicule et de votre adresse exacte. Envoyez votre trajet sur WhatsApp : nous vous confirmons un prix fixe avant le trajet.",
        },
        {
          q: "Où retrouver le chauffeur à l'aéroport d'Agadir ?",
          topic: "meeting",
          a: "Vous sortez dans le hall public des arrivées après les bagages. Nous vous confirmons le point de rencontre exact et le contact du chauffeur sur WhatsApp à la réservation.",
        },
        {
          q: "Que se passe-t-il si mon vol est en retard ?",
          topic: "delay",
          a: "Envoyez votre numéro de vol à la réservation pour que nous puissions suivre votre arrivée. Interrogez-nous sur le temps d'attente en cas de retard : nous le confirmons avec votre réservation.",
        },
        {
          q: "Le chauffeur peut-il me déposer dans un appartement ou une location ?",
          a: "Oui, si vous indiquez l'adresse complète. Pour une résidence fermée, ajoutez le téléphone de votre hôte pour que le chauffeur trouve la bonne entrée.",
        },
        {
          q: "Quels quartiers et hôtels sont desservis ?",
          topic: "coverage",
          a: "Cette page concerne les trajets de l'aéroport vers les hôtels, appartements et locations d'Agadir : centre-ville et front de mer, Founty, la Marina, Talborjt et les hôtels de la baie, comme le Riu Tikida Dunas ou l'Iberostar Founty Beach. Indiquez-nous votre adresse exacte à la réservation : nous vous confirmons la prise en charge et le prix avant le trajet. Taghazout et Tamraght, au nord de la ville, ont leur propre page.",
        },
        {
          q: "Y a-t-il Uber à l'aéroport d'Agadir ?",
          a: "Uber est arrivé à Agadir le 1er juillet 2026 (selon la presse marocaine). Nous n'avons pas vérifié qu'il prend des clients à l'aéroport Al Massira : vérifiez dans l'application à l'arrivée avant de compter dessus. Des taxis attendent devant les arrivées.",
        },
        {
          q: "Puis-je réserver le retour vers l'aéroport en même temps ?",
          topic: "return",
          a: "Le trajet retour a sa propre page (bouton « Trajet inverse »). Pour réserver les deux trajets, demandez-les dans le même message.",
        },
        {
          q: "Comment réserver ?",
          a: "Envoyez votre trajet sur WhatsApp ou appelez-nous : date, heure, numéro de vol, adresse, nombre de passagers, bagages et type de véhicule souhaité (berline ou SUV, minivan ou van). Nous vous confirmons le type de véhicule et le prix avant le trajet.",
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
        "A private transfer from your Agadir hotel or apartment to Agadir Al Massira Airport (AGA) is a car booked in advance for your group only. The driver collects you at your hotel entrance or the address you give and drives you to the terminal. The airport is about 25 km from the city according to the airport operator ONDA, so plan around half an hour on the road, more at rush hour or in summer. Prices are usually per vehicle, and we confirm the price before the ride.",
      sections: [
        {
          heading: "Choosing your pickup time",
          paragraphs: [
            "Give your flight time when you book. We confirm the pickup time; most travelers plan to reach the airport two to three hours before an international departure, and your airline's advice comes first.",
            "Traffic on the way out of Agadir decides most of the journey time. Leave extra margin at rush hour, in summer and on public holidays.",
          ],
        },
        {
          heading: "Pickup at hotels, apartments and residences",
          paragraphs: [
            "At a hotel, the driver usually waits at the entrance or reception; we confirm the exact point with your booking. Large resorts along the bay can have several entrances, so give the hotel's name and the entrance you will use.",
            "For an apartment or a holiday rental, enter the full address and a phone number. Some residences in Founty and around the Marina are gated: the driver may wait at the main gate.",
          ],
        },
        {
          heading: "Luggage, child seats and groups",
          paragraphs: [
            "When the price is per vehicle, a family of four often pays the same as a couple in the same car. Tell us how many passengers and suitcases you have so we send the right vehicle type (sedan or SUV, minivan or van), and mention golf bags, pushchairs or surfboards. Ask for child seats when you book; we confirm whether one is available.",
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
          a: "The price depends on the vehicle type and your exact address. Send your trip on WhatsApp and we confirm a fixed price before the ride.",
        },
        {
          q: "What time will the driver collect me?",
          topic: "meeting",
          a: "You give your flight time when you book, and we confirm the pickup time and the exact pickup point on WhatsApp.",
        },
        {
          q: "Can the driver collect me from an apartment or a hotel outside the centre?",
          topic: "coverage",
          a: "This page is for pickups at hotels, apartments and holiday rentals in Agadir: the city centre and seafront, Founty, the Marina, Talborjt and the hotels along the bay. Tell us your exact address when you book; we confirm it and the price before the ride. Taghazout and Tamraght have their own page.",
        },
        {
          q: "Can I book the trip from the airport at the same time?",
          topic: "return",
          a: "The arrival trip has its own page (use the Reverse trip switch). To book both legs, ask for both trips in the same message.",
        },
        {
          q: "How do I book?",
          a: "Send your trip on WhatsApp or call us: date, time, flight number, address, number of passengers, luggage and the vehicle type you want (sedan or SUV, minivan or van). We confirm the vehicle type and the price before the ride.",
        },
      ],
    },
    fr: {
      title: "Transfert hôtel Agadir – aéroport : taxi privé | Atlas Bay",
      description:
        "Transfert privé de votre hôtel, appartement ou location à Agadir vers l'aéroport Agadir Al Massira (AGA) : heure de départ, lieu de prise en charge, bagages, prix.",
      h1: "Transfert de votre hôtel d'Agadir à l'aéroport",
      answer:
        "Un transfert privé de votre hôtel ou appartement d'Agadir vers l'aéroport Agadir Al Massira (AGA), c'est une voiture réservée à l'avance pour votre seul groupe. Le chauffeur vous prend en charge à l'entrée de l'hôtel ou à l'adresse indiquée et vous conduit à l'aérogare. Selon l'ONDA, gestionnaire de l'aéroport, celui-ci se trouve à environ 25 km de la ville : comptez une demi-heure de route environ, davantage aux heures de pointe ou en été. Le prix est en général par véhicule ; nous vous le confirmons avant le trajet.",
      sections: [
        {
          heading: "Choisir l'heure de départ",
          paragraphs: [
            "Indiquez l'heure de votre vol à la réservation. Nous confirmons l'heure de prise en charge ; pour un vol international, on prévoit souvent d'arriver deux à trois heures avant le départ. Suivez d'abord les consignes de votre compagnie.",
            "La circulation à la sortie d'Agadir fait l'essentiel de la durée. Gardez de la marge aux heures de pointe, en été et les jours fériés.",
          ],
        },
        {
          heading: "Prise en charge à l'hôtel, en appartement ou en résidence",
          paragraphs: [
            "À l'hôtel, le chauffeur attend en général à l'entrée ou à la réception ; nous confirmons le lieu exact avec la réservation. Les grands complexes de la baie ont parfois plusieurs entrées : indiquez le nom de l'hôtel et l'entrée que vous utiliserez.",
            "Pour un appartement ou une location, indiquez l'adresse complète et un numéro de téléphone. Certaines résidences de Founty et des environs de la Marina sont fermées : le chauffeur peut attendre au portail principal.",
          ],
        },
        {
          heading: "Bagages, sièges enfant et groupes",
          paragraphs: [
            "Lorsque le prix est par véhicule, une famille de quatre paie souvent le même tarif qu'un couple dans la même voiture. Indiquez-nous le nombre de passagers et de valises pour que nous envoyions le bon type de véhicule (berline ou SUV, minivan ou van), et signalez un sac de golf, une poussette ou des planches de surf. Demandez un siège enfant à la réservation : nous vous confirmons s'il est disponible.",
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
          a: "Le prix dépend du type de véhicule et de votre adresse exacte. Envoyez votre trajet sur WhatsApp : nous vous confirmons un prix fixe avant le trajet.",
        },
        {
          q: "À quelle heure le chauffeur vient-il me chercher ?",
          topic: "meeting",
          a: "Vous nous donnez l'heure de votre vol à la réservation, et nous vous confirmons sur WhatsApp l'heure et le lieu exact de prise en charge.",
        },
        {
          q: "Le chauffeur peut-il me prendre en charge dans un appartement ou un hôtel hors du centre ?",
          topic: "coverage",
          a: "Cette page concerne les prises en charge dans les hôtels, appartements et locations d'Agadir : centre-ville et front de mer, Founty, la Marina, Talborjt et les hôtels de la baie. Indiquez-nous votre adresse exacte à la réservation : nous vous confirmons la prise en charge et le prix avant le trajet. Taghazout et Tamraght ont leur propre page.",
        },
        {
          q: "Puis-je réserver aussi le trajet depuis l'aéroport ?",
          topic: "return",
          a: "Le trajet d'arrivée a sa propre page (bouton « Trajet inverse »). Pour réserver les deux trajets, demandez-les dans le même message.",
        },
        {
          q: "Comment réserver ?",
          a: "Envoyez votre trajet sur WhatsApp ou appelez-nous : date, heure, numéro de vol, adresse, nombre de passagers, bagages et type de véhicule souhaité (berline ou SUV, minivan ou van). Nous vous confirmons le type de véhicule et le prix avant le trajet.",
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
        "Taghazout and Tamraght are neighbouring surf villages on the coast road north of Agadir, Tamraght first and Taghazout a little further on. A private transfer picks you up at Agadir Al Massira Airport (AGA), drives through Agadir and up the coast road, and drops you at your hotel, surf camp or apartment in either village. The airport is on the far side of Agadir, so this is a longer ride than a city transfer. Prices are usually per vehicle; tell us about surfboards when you book.",
      sections: [
        {
          heading: "Surfboards and bulky luggage",
          paragraphs: [
            "Boards are the main thing to plan. Declare how many boards you carry and their length when you book, because they decide the vehicle: a board bag rarely fits in a standard sedan. Groups with several boards usually need a minivan or a van: tell us when you book.",
            "We confirm before the ride whether and how we can carry your boards.",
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
            "The route goes from the airport through Agadir, then north along the coast past the beaches of Aourir and Tamraght. Journey time depends on traffic in Agadir, especially at rush hour and in summer. We confirm the expected time when you book.",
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
            "Early departures are common for surf trips. Ask for the return trip in the same message when you book, give the exact pickup point in the village and leave extra margin: the drive back crosses Agadir.",
          ],
        },
      ],
      faq: [
        {
          q: "How much is a transfer from Agadir airport to Taghazout or Tamraght?",
          topic: "cost",
          a: "The price depends on the vehicle type and your exact address; surfboards can change the vehicle type. Send your trip on WhatsApp and we confirm a fixed price before the ride.",
        },
        {
          q: "Can I bring my surfboard?",
          topic: "boards",
          a: "Tell us how many boards you have and their length when you book; we confirm before the ride whether and how we can carry them.",
        },
        {
          q: "Will the driver reach my surf camp door?",
          a: "Not always. Many lanes in Taghazout village are too narrow for cars, so the driver stops at the nearest accessible point. Ask your surf camp to meet you there.",
        },
        {
          q: "Which hotels and surf camps are covered: Taghazout, Taghazout Bay, Tamraght?",
          topic: "coverage",
          a: "This page is for trips to Taghazout village, the Taghazout Bay resort (hotels such as Fairmont, Hilton, Hyatt Place, Hyatt Regency, Radisson Blu, RIU Palace Tikida, White Beach) and Tamraght, which sit on the same coast road north of Agadir. Tell us the exact address of your hotel or surf camp when you book; we confirm it and the price before the ride.",
        },
        {
          q: "Which airport is closest to Taghazout?",
          a: "Agadir Al Massira Airport (AGA). Taghazout and Tamraght are on the coast road north of Agadir, so you cross the city on the way.",
        },
        {
          q: "Who operates the ride?",
          a: "Atlas Bay Transfers does, with its own drivers, from its base near Agadir airport. We confirm your booking, the vehicle type and the price on WhatsApp or by phone before the ride.",
        },
      ],
    },
    fr: {
      title: "Taxi aéroport Agadir – Taghazout et Tamraght | Atlas Bay",
      description:
        "Taxi privé de l'aéroport d'Agadir (AGA) vers Taghazout, Taghazout Bay et Tamraght : prix par véhicule, planches de surf, navette, bus ou Uber, retour.",
      h1: "Transfert de l'aéroport d'Agadir à Taghazout et Tamraght",
      answer:
        "Taghazout et Tamraght sont deux villages de surf voisins sur la route côtière au nord d'Agadir : Tamraght d'abord, Taghazout un peu plus loin. Le transfert privé vous prend en charge à l'aéroport Agadir Al Massira (AGA), traverse Agadir puis longe la côte jusqu'à votre hôtel, surf camp ou appartement dans l'un ou l'autre village. L'aéroport est de l'autre côté d'Agadir : le trajet est donc plus long qu'un transfert en ville. Le prix est en général par véhicule ; signalez vos planches de surf à la réservation.",
      sections: [
        {
          heading: "Planches de surf et bagages encombrants",
          paragraphs: [
            "Les planches sont le point à anticiper. Indiquez leur nombre et leur longueur à la réservation, car elles déterminent le véhicule : une housse de surf entre rarement dans une berline. Un groupe avec plusieurs planches a souvent besoin d'un minivan ou d'un van : précisez-le à la réservation.",
            "Nous vous confirmons avant le trajet si et comment nous pouvons transporter vos planches.",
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
            "Le trajet traverse Agadir, puis remonte la côte vers le nord en passant par les plages d'Aourir et de Tamraght. La durée dépend de la circulation dans Agadir, surtout aux heures de pointe et en été. Nous vous indiquons la durée prévue à la réservation.",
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
            "Les départs matinaux sont fréquents après un séjour surf. Demandez le retour dans le même message que l'aller, précisez le point de prise en charge dans le village et gardez de la marge : le trajet traverse Agadir.",
          ],
        },
      ],
      faq: [
        {
          q: "Combien coûte un transfert de l'aéroport d'Agadir à Taghazout ou Tamraght ?",
          topic: "cost",
          a: "Le prix dépend du type de véhicule et de votre adresse exacte ; les planches de surf peuvent changer le type de véhicule. Envoyez votre trajet sur WhatsApp : nous vous confirmons un prix fixe avant le trajet.",
        },
        {
          q: "Puis-je emporter ma planche de surf ?",
          topic: "boards",
          a: "Indiquez-nous le nombre et la longueur de vos planches à la réservation : nous vous confirmons avant le trajet si et comment nous pouvons les transporter.",
        },
        {
          q: "Le chauffeur peut-il me déposer devant mon surf camp ?",
          a: "Pas toujours. Beaucoup de ruelles du village sont trop étroites pour les voitures : le chauffeur s'arrête au point accessible le plus proche. Demandez à votre surf camp de vous y attendre.",
        },
        {
          q: "Quels hôtels et surf camps sont desservis : Taghazout, Taghazout Bay, Tamraght ?",
          topic: "coverage",
          a: "Cette page concerne les trajets vers le village de Taghazout, la station de Taghazout Bay (hôtels Fairmont, Hilton, Hyatt Place, Hyatt Regency, Radisson Blu, RIU Palace Tikida, White Beach…) et Tamraght, sur la même route côtière au nord d'Agadir. Indiquez-nous l'adresse exacte de votre hôtel ou surf camp à la réservation : nous vous confirmons la prise en charge et le prix avant le trajet.",
        },
        {
          q: "Quel aéroport pour Taghazout ?",
          a: "L'aéroport Agadir Al Massira (AGA). Taghazout et Tamraght sont sur la route côtière au nord d'Agadir : on traverse la ville en chemin.",
        },
        {
          q: "Qui assure le trajet ?",
          a: "Atlas Bay Transfers, avec ses propres chauffeurs, depuis sa base près de l'aéroport d'Agadir. Nous confirmons la réservation, le type de véhicule et le prix sur WhatsApp ou par téléphone avant le trajet.",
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
        "Marrakech Menara Airport (RAK) is close to the city: the official figure is about 3.5 km from the centre, so the drive is short. With a private transfer, a driver collects you at a meeting point we confirm with your booking and takes you to your hotel door. For a riad in the medina, the car usually stops at the nearest street open to traffic and someone walks you and your luggage the last stretch. Fares are usually per vehicle, and we confirm the price before the ride.",
      sections: [
        {
          heading: "Meeting your driver at Marrakech airport",
          paragraphs: [
            "After passport control and baggage claim, you come out into the public arrivals hall. We confirm the exact meeting point, and how to recognise your driver, on WhatsApp when you book, with a phone number to call if you cannot find the driver.",
            "Passport queues at Marrakech can be long at busy times. Send your flight number when you book and ask us about waiting time; we confirm it with your booking.",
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
            "Hotels outside the medina, in Gueliz, Hivernage, the Palmeraie or along the Ourika road, are reached by car up to the entrance. For resorts further out, ask us for the journey time when you book.",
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
          a: "The price depends on the vehicle type and your exact address. Send your trip on WhatsApp and we confirm a fixed price before the ride.",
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
          a: "You come out into the public arrivals hall after baggage claim. We confirm the exact meeting point and the driver's contact on WhatsApp when you book.",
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
        "L'aéroport Marrakech Menara (RAK) est proche de la ville : le chiffre officiel est d'environ 3,5 km du centre, le trajet est donc court. Avec un transfert privé, un chauffeur vous prend en charge à un point de rencontre que nous vous confirmons à la réservation, et vous conduit à la porte de votre hôtel. Pour un riad de la médina, la voiture s'arrête en général à la rue carrossable la plus proche et quelqu'un vous accompagne à pied avec vos bagages. Le prix est en général par véhicule ; nous vous le confirmons avant le trajet.",
      sections: [
        {
          heading: "Retrouver votre chauffeur à l'aéroport de Marrakech",
          paragraphs: [
            "Après le contrôle des passeports et la récupération des bagages, vous sortez dans le hall public des arrivées. Nous vous confirmons sur WhatsApp, à la réservation, le point de rencontre exact et la façon de reconnaître le chauffeur, avec un numéro à appeler si vous ne le trouvez pas.",
            "L'attente aux contrôles peut être longue aux heures chargées. Envoyez votre numéro de vol à la réservation et interrogez-nous sur le temps d'attente : nous le confirmons avec votre réservation.",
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
            "Les hôtels hors médina, à Guéliz, à l'Hivernage, dans la Palmeraie ou sur la route de l'Ourika, sont accessibles en voiture jusqu'à l'entrée. Pour les complexes plus éloignés, demandez-nous la durée du trajet à la réservation.",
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
          a: "Le prix dépend du type de véhicule et de votre adresse exacte. Envoyez votre trajet sur WhatsApp : nous vous confirmons un prix fixe avant le trajet.",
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
          a: "Vous sortez dans le hall public des arrivées après les bagages. Nous vous confirmons le point de rencontre exact et le contact du chauffeur sur WhatsApp à la réservation.",
        },
        {
          q: "Peut-on réserver le retour vers l'aéroport ?",
          topic: "return",
          a: "Demandez le retour dans le même message que l'aller, en indiquant le point de prise en charge le plus proche de votre riad. Nous vous confirmons l'heure et le prix avant le trajet.",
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
        "A private transfer from Taghazout or Tamraght to Agadir Al Massira Airport (AGA) is a car booked in advance for your group only. The driver collects you at your hotel, surf camp or the nearest point a car can reach in the village, then drives south along the coast road and through Agadir to the airport, which lies on the far side of the city. Because the route crosses Agadir, leave a generous margin before your flight. Prices are usually per vehicle, and we confirm the price before the ride.",
      sections: [
        {
          heading: "Choosing your pickup time",
          paragraphs: [
            "The airport is about 25 km from Agadir according to the airport operator ONDA, and Taghazout and Tamraght are further north up the coast, so this is not a short hop. Traffic in Agadir decides most of the journey time, especially at rush hour and in summer.",
            "Give your flight time when you book. We confirm the pickup time; most travelers plan to reach the airport two to three hours before an international departure, and your airline's advice comes first.",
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
            "Declare the number of boards and their length when you book. They decide the vehicle: a board bag rarely fits in a standard sedan, and groups with several boards usually need a larger vehicle. We confirm before the ride whether and how we can carry them.",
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
          a: "The price depends on the vehicle type and your exact address; surfboards can change the vehicle type. Send your trip on WhatsApp and we confirm a fixed price before the ride.",
        },
        {
          q: "What time should I leave Taghazout for my flight?",
          topic: "meeting",
          a: "It depends on your flight and on traffic in Agadir, which the route crosses. You give your flight time when you book, and we confirm the pickup time and the exact pickup point on WhatsApp.",
        },
        {
          q: "Can the driver collect me from Tamraght or a Taghazout Bay hotel too?",
          topic: "coverage",
          a: "This page is for pickups in Taghazout village, the Taghazout Bay resort (hotels such as Fairmont, Hilton, Hyatt Place, Hyatt Regency, Radisson Blu, RIU Palace Tikida, White Beach) and Tamraght, on the same coast road. Tell us your hotel, surf camp or the nearest point on the main road when you book; we confirm the pickup point and the price before the ride.",
        },
        {
          q: "Can I book the trip from the airport at the same time?",
          topic: "return",
          a: "The arrival trip has its own page (use the Reverse trip switch). To book both legs, ask for both trips in the same message.",
        },
        {
          q: "Is there Uber in Taghazout?",
          a: "Uber launched in Agadir on 1 July 2026, as reported in the Moroccan press. We have not verified whether it accepts pickups in Taghazout or Tamraght, or trips with surfboards; check the app at your pickup point before relying on it.",
        },
        {
          q: "How do I book?",
          a: "Send your trip on WhatsApp or call us: date, time, flight number, address, number of passengers, luggage and the vehicle type you want (sedan or SUV, minivan or van). We confirm the vehicle type and the price before the ride.",
        },
      ],
    },
    fr: {
      title: "Taxi Taghazout – aéroport d'Agadir : transfert privé | Atlas Bay",
      description:
        "Transfert privé de votre hôtel, surf camp ou appartement à Taghazout ou Tamraght vers l'aéroport Agadir Al Massira (AGA) : horaire, planches de surf, prix.",
      h1: "Transfert de Taghazout et Tamraght à l'aéroport d'Agadir",
      answer:
        "Un transfert privé de Taghazout ou Tamraght vers l'aéroport Agadir Al Massira (AGA), c'est une voiture réservée à l'avance pour votre seul groupe. Le chauffeur vous prend en charge à votre hôtel, à votre surf camp ou au point le plus proche accessible en voiture dans le village, puis descend la route côtière et traverse Agadir jusqu'à l'aéroport, situé de l'autre côté de la ville. Comme le trajet traverse Agadir, gardez une large marge avant votre vol. Le prix est en général par véhicule ; nous vous le confirmons avant le trajet.",
      sections: [
        {
          heading: "Choisir l'heure de départ",
          paragraphs: [
            "Selon l'ONDA, gestionnaire de l'aéroport, celui-ci se trouve à environ 25 km d'Agadir ; Taghazout et Tamraght sont plus au nord sur la côte. La circulation dans Agadir fait l'essentiel de la durée, surtout aux heures de pointe et en été.",
            "Indiquez l'heure de votre vol à la réservation. Nous confirmons l'heure de prise en charge ; pour un vol international, on prévoit souvent d'arriver deux à trois heures avant le départ. Suivez d'abord les consignes de votre compagnie.",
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
            "Indiquez le nombre et la longueur de vos planches à la réservation. Elles déterminent le véhicule : une housse de surf entre rarement dans une berline, et un groupe avec plusieurs planches a souvent besoin d'un véhicule plus grand. Nous vous confirmons avant le trajet si et comment nous pouvons les transporter.",
          ],
        },
        {
          heading: "Taxi, bus ou transfert réservé ?",
          paragraphs: [
            "Des bus locaux relient Taghazout au centre d'Agadir, et une autre ligne relie Agadir à l'aérogare : en transport public, il faut donc au moins une correspondance, peu pratique avec des planches. On trouve des taxis au village ; fixez le prix avant de partir. Pour un vol à l'aube, un groupe ou des bagages encombrants, la voiture réservée reste la solution la plus simple.",
          ],
        },
      ],
      faq: [
        {
          q: "Quel est le prix d'un taxi de Taghazout à l'aéroport d'Agadir ?",
          topic: "cost",
          a: "Le prix dépend du type de véhicule et de votre adresse exacte ; les planches de surf peuvent changer le type de véhicule. Envoyez votre trajet sur WhatsApp : nous vous confirmons un prix fixe avant le trajet.",
        },
        {
          q: "À quelle heure partir de Taghazout pour mon vol ?",
          topic: "meeting",
          a: "Cela dépend de votre vol et de la circulation dans Agadir, que le trajet traverse. Vous nous donnez l'heure de votre vol à la réservation, et nous vous confirmons sur WhatsApp l'heure et le lieu exact de prise en charge.",
        },
        {
          q: "Le chauffeur peut-il me prendre à Tamraght ou dans un hôtel de Taghazout Bay ?",
          topic: "coverage",
          a: "Cette page concerne les prises en charge dans le village de Taghazout, la station de Taghazout Bay (hôtels Fairmont, Hilton, Hyatt Place, Hyatt Regency, Radisson Blu, RIU Palace Tikida, White Beach…) et Tamraght, sur la même route côtière. Indiquez-nous votre hôtel, votre surf camp ou le point le plus proche sur la route principale à la réservation : nous vous confirmons le lieu de prise en charge et le prix avant le trajet.",
        },
        {
          q: "Puis-je réserver aussi le trajet depuis l'aéroport ?",
          topic: "return",
          a: "Le trajet d'arrivée a sa propre page (bouton « Trajet inverse »). Pour réserver les deux trajets, demandez-les dans le même message.",
        },
        {
          q: "Y a-t-il Uber à Taghazout ?",
          a: "Uber est arrivé à Agadir le 1er juillet 2026 (selon la presse marocaine). Nous n'avons pas vérifié qu'il prend des clients à Taghazout ou Tamraght, qu'il dépose à l'aéroport ou qu'il accepte les planches : vérifiez dans l'application à votre point de départ avant de compter dessus.",
        },
        {
          q: "Comment réserver ?",
          a: "Envoyez votre trajet sur WhatsApp ou appelez-nous : date, heure, numéro de vol, adresse, nombre de passagers, bagages et type de véhicule souhaité (berline ou SUV, minivan ou van). Nous vous confirmons le type de véhicule et le prix avant le trajet.",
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
            "Journey times quoted online vary a lot, from about 1 h 15 to 2 h, depending on the starting point and traffic in Agadir. We give you the expected time when you book.",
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
            "Declare the number of boards and their length when you book: they decide the vehicle, and a board bag rarely fits in a standard sedan. We confirm before the ride whether and how we can carry them.",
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
            "The reverse trip, from Imsouane to Agadir airport, has its own page: use the \"Reverse trip\" switch at the top of this page. Allow a wide margin before your flight, because the drive is long and crosses Agadir.",
          ],
        },
      ],
      faq: [
        {
          q: "How much is a taxi or transfer from Agadir airport to Imsouane?",
          topic: "cost",
          a: "The price depends on the vehicle type and your exact address; surfboards can change the vehicle type. Send your trip on WhatsApp and we confirm a fixed price before the ride.",
        },
        {
          q: "How far is Imsouane from Agadir airport?",
          a: "Guides give about 80 to 95 km from Agadir city, and the airport is on the other side of Agadir, so the trip is longer than that. Expect a ride of around two hours; we give you the expected time when you book.",
        },
        {
          q: "Where do I meet the driver at Agadir airport?",
          topic: "meeting",
          a: "You come out into the public arrivals area after baggage claim. We confirm the exact meeting point and the driver's contact on WhatsApp when you book.",
        },
        {
          q: "What happens if my flight is delayed?",
          topic: "delay",
          a: "Send your flight number when you book so we can follow your arrival. Ask us about waiting time and delays when you book; we confirm them with your booking.",
        },
        {
          q: "Is there a bus from Agadir airport to Imsouane?",
          a: "Not directly. Public transport means changing in Agadir and again further north, and shared surf shuttles run only on some days. A private transfer goes straight to the village.",
        },
        {
          q: "How do I book?",
          a: "Send your trip on WhatsApp or call us: date, time, flight number, address, number of passengers, luggage and the vehicle type you want (sedan or SUV, minivan or van). We confirm the vehicle type and the price before the ride.",
        },
      ],
    },
    fr: {
      title: "Taxi aéroport Agadir – Imsouane : transfert privé",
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
            "Les durées annoncées en ligne varient beaucoup, d'environ 1 h 15 à 2 h, selon le point de départ et la circulation dans Agadir. Nous vous indiquons la durée prévue à la réservation.",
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
            "Indiquez le nombre et la longueur de vos planches à la réservation : elles déterminent le véhicule, et une housse de surf entre rarement dans une berline. Nous vous confirmons avant le trajet si et comment nous pouvons les transporter.",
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
            "Le trajet inverse, d'Imsouane à l'aéroport d'Agadir, a sa propre page : utilisez le bouton « Trajet inverse » en haut de cette page. Gardez une large marge avant votre vol : la route est longue et traverse Agadir.",
          ],
        },
      ],
      faq: [
        {
          q: "Quel est le prix d'un taxi de l'aéroport d'Agadir à Imsouane ?",
          topic: "cost",
          a: "Le prix dépend du type de véhicule et de votre adresse exacte ; les planches de surf peuvent changer le type de véhicule. Envoyez votre trajet sur WhatsApp : nous vous confirmons un prix fixe avant le trajet.",
        },
        {
          q: "Quelle distance entre l'aéroport d'Agadir et Imsouane ?",
          a: "Les guides indiquent environ 80 à 95 km depuis Agadir ville, et l'aéroport se trouve de l'autre côté d'Agadir : le trajet est donc plus long. Comptez autour de deux heures ; nous vous indiquons la durée prévue à la réservation.",
        },
        {
          q: "Où retrouver le chauffeur à l'aéroport d'Agadir ?",
          topic: "meeting",
          a: "Vous sortez dans la zone publique des arrivées après les bagages. Nous vous confirmons le point de rencontre exact et le contact du chauffeur sur WhatsApp à la réservation.",
        },
        {
          q: "Que se passe-t-il si mon vol est en retard ?",
          topic: "delay",
          a: "Envoyez votre numéro de vol à la réservation pour que nous puissions suivre votre arrivée. Interrogez-nous sur le temps d'attente en cas de retard : nous le confirmons avec votre réservation.",
        },
        {
          q: "Y a-t-il une navette ou un bus de l'aéroport d'Agadir à Imsouane ?",
          a: "Pas en direct. En transport public, il faut changer à Agadir puis plus au nord, et les navettes surf partagées ne circulent que certains jours. Le transfert privé va directement au village.",
        },
        {
          q: "Comment réserver ?",
          a: "Envoyez votre trajet sur WhatsApp ou appelez-nous : date, heure, numéro de vol, adresse, nombre de passagers, bagages et type de véhicule souhaité (berline ou SUV, minivan ou van). Nous vous confirmons le type de véhicule et le prix avant le trajet.",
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
        "Essaouira is a walled port town on the Atlantic coast west of Marrakech; its medina has been a UNESCO World Heritage Site since 2001. A private transfer collects you at Marrakech Menara Airport (RAK) and drives you straight to the coast, a road trip of roughly three hours. Cars cannot drive into the medina, so for a riad the driver stops outside a gate and you walk the last stretch. Prices are usually per vehicle, and we confirm the price before the ride.",
      sections: [
        {
          heading: "The drive to the coast",
          paragraphs: [
            "Guides put the road distance from Marrakech to Essaouira at roughly 175 to 190 km, and scheduled buses take about three hours with a break. A private car leaves straight from the airport, so you avoid the trip into Marrakech to reach a bus station. We give you the expected journey time when you book.",
            "If you want a stop on the way, for example at an argan cooperative or for a meal, ask when you book. We confirm whether a stop is possible, and any extra cost, before the ride.",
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
          a: "The price depends on the vehicle type and your exact address. Send your trip on WhatsApp and we confirm a fixed price before the ride.",
        },
        {
          q: "How long is the drive from Marrakech airport to Essaouira?",
          a: "Roughly three hours by road, depending on traffic and stops. We give you the expected journey time when you book.",
        },
        {
          q: "Can the car reach my riad in the Essaouira medina?",
          a: "No. The walled medina is closed to cars, so the driver stops at the nearest gate or car park. Ask your riad which gate to use and whether someone can meet you there.",
        },
        {
          q: "Where do I meet the driver at Marrakech airport?",
          topic: "meeting",
          a: "You come out into the public arrivals area after baggage claim. We confirm the exact meeting point and the driver's contact on WhatsApp when you book.",
        },
        {
          q: "What happens if my flight is delayed?",
          topic: "delay",
          a: "Send your flight number when you book so we can follow your arrival. Ask us about waiting time and delays when you book; we confirm them with your booking.",
        },
        {
          q: "How do I book?",
          a: "Send your trip on WhatsApp or call us: date, time, flight number, address, number of passengers, luggage and the vehicle type you want (sedan or SUV, minivan or van). We confirm the vehicle type and the price before the ride.",
        },
      ],
    },
    fr: {
      title: "Transfert aéroport Marrakech – Essaouira : taxi privé",
      description:
        "Transfert privé de l'aéroport Marrakech Menara (RAK) à Essaouira : environ trois heures de route, dépose aux portes de la médina, riads, bagages et prix.",
      h1: "Transfert de l'aéroport de Marrakech à Essaouira",
      answer:
        "Essaouira est une ville portuaire fortifiée sur la côte atlantique, à l'ouest de Marrakech ; sa médina est inscrite au patrimoine mondial de l'UNESCO depuis 2001. Le transfert privé vous prend en charge à l'aéroport Marrakech Menara (RAK) et vous conduit directement sur la côte : environ trois heures de route. Les voitures n'entrent pas dans la médina : pour un riad, le chauffeur s'arrête devant une porte et vous finissez à pied. Le prix est en général par véhicule ; nous vous le confirmons avant le trajet.",
      sections: [
        {
          heading: "La route vers la côte",
          paragraphs: [
            "Les guides indiquent environ 175 à 190 km de route entre Marrakech et Essaouira, et les cars de ligne mettent environ trois heures, pause comprise. La voiture privée part directement de l'aéroport : pas besoin de rejoindre une gare routière en ville. Nous vous indiquons la durée prévue à la réservation.",
            "Si vous souhaitez une pause en route, par exemple dans une coopérative d'argan ou pour déjeuner, demandez-le à la réservation. Nous vous confirmons avant le trajet si l'arrêt est possible, et à quel prix.",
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
          a: "Le prix dépend du type de véhicule et de votre adresse exacte. Envoyez votre trajet sur WhatsApp : nous vous confirmons un prix fixe avant le trajet.",
        },
        {
          q: "Combien de temps dure le trajet de l'aéroport de Marrakech à Essaouira ?",
          a: "Environ trois heures de route, selon la circulation et les pauses. Nous vous indiquons la durée prévue à la réservation.",
        },
        {
          q: "La voiture peut-elle aller jusqu'à mon riad dans la médina d'Essaouira ?",
          a: "Non. La médina fortifiée est fermée aux voitures : le chauffeur s'arrête à la porte ou au parking le plus proche. Demandez à votre riad quelle porte utiliser et si quelqu'un peut vous y attendre.",
        },
        {
          q: "Où retrouver le chauffeur à l'aéroport de Marrakech ?",
          topic: "meeting",
          a: "Vous sortez dans la zone publique des arrivées après les bagages. Nous vous confirmons le point de rencontre exact et le contact du chauffeur sur WhatsApp à la réservation.",
        },
        {
          q: "Que se passe-t-il si mon vol est en retard ?",
          topic: "delay",
          a: "Envoyez votre numéro de vol à la réservation pour que nous puissions suivre votre arrivée. Interrogez-nous sur le temps d'attente en cas de retard : nous le confirmons avec votre réservation.",
        },
        {
          q: "Comment réserver ?",
          a: "Envoyez votre trajet sur WhatsApp ou appelez-nous : date, heure, numéro de vol, adresse, nombre de passagers, bagages et type de véhicule souhaité (berline ou SUV, minivan ou van). Nous vous confirmons le type de véhicule et le prix avant le trajet.",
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
        "A private transfer from Essaouira to Marrakech Menara Airport (RAK) is a car booked in advance for your group only. If you stay in the walled medina, the driver collects you at the nearest gate or car park, because cars cannot enter; hotels outside the walls are collected at the door. The road trip takes roughly three hours, so book a pickup time that leaves a wide margin for check-in. Prices are usually per vehicle, and we confirm the price before the ride.",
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
            "Guides put the road at roughly 175 to 190 km, about three hours of driving. Add time for the walk to the gate and for check-in: most travelers plan to reach the airport two to three hours before an international departure, and your airline's advice comes first. We confirm the pickup time with your booking.",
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
          a: "The price depends on the vehicle type and your exact address. Send your trip on WhatsApp and we confirm a fixed price before the ride.",
        },
        {
          q: "What time should I leave Essaouira for my flight?",
          topic: "meeting",
          a: "Count roughly three hours of driving, plus the walk to the gate and the time your airline asks for check-in. You give your flight time when you book, and we confirm the pickup time and the exact pickup point on WhatsApp.",
        },
        {
          q: "Can the driver pick me up at my riad door?",
          a: "Not inside the medina, which is closed to cars. The driver uses the nearest gate or car park; ask your riad which one and arrange help with luggage.",
        },
        {
          q: "Can I book the trip from the airport at the same time?",
          topic: "return",
          a: "The arrival trip has its own page (use the Reverse trip switch). To book both legs, ask for both trips in the same message.",
        },
        {
          q: "How do I book?",
          a: "Send your trip on WhatsApp or call us: date, time, flight number, address, number of passengers, luggage and the vehicle type you want (sedan or SUV, minivan or van). We confirm the vehicle type and the price before the ride.",
        },
      ],
    },
    fr: {
      title: "Transfert Essaouira – aéroport de Marrakech : taxi privé | Atlas Bay",
      description:
        "Transfert privé de votre riad ou hôtel à Essaouira vers l'aéroport Marrakech Menara (RAK) : prise en charge aux portes de la médina, trois heures de route, prix.",
      h1: "Transfert d'Essaouira à l'aéroport de Marrakech",
      answer:
        "Un transfert privé d'Essaouira vers l'aéroport Marrakech Menara (RAK), c'est une voiture réservée à l'avance pour votre seul groupe. Si vous logez dans la médina fortifiée, le chauffeur vous prend à la porte ou au parking le plus proche, car les voitures n'y entrent pas ; les hôtels hors des remparts sont desservis jusqu'à l'entrée. Comptez environ trois heures de route : choisissez une heure de départ qui laisse une large marge pour l'enregistrement. Le prix est en général par véhicule ; nous vous le confirmons avant le trajet.",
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
            "Les guides indiquent environ 175 à 190 km, soit environ trois heures de route. Ajoutez le trajet jusqu'à la porte et le temps d'enregistrement : pour un vol international, on prévoit souvent d'arriver deux à trois heures avant le départ. Suivez d'abord les consignes de votre compagnie ; nous confirmons l'heure de prise en charge.",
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
          a: "Le prix dépend du type de véhicule et de votre adresse exacte. Envoyez votre trajet sur WhatsApp : nous vous confirmons un prix fixe avant le trajet.",
        },
        {
          q: "À quelle heure partir d'Essaouira pour mon vol ?",
          topic: "meeting",
          a: "Comptez environ trois heures de route, plus le trajet jusqu'à la porte et le délai d'enregistrement demandé par votre compagnie. Vous nous donnez l'heure de votre vol à la réservation, et nous vous confirmons sur WhatsApp l'heure et le lieu exact de prise en charge.",
        },
        {
          q: "Le chauffeur peut-il venir jusqu'à la porte de mon riad ?",
          a: "Pas dans la médina, fermée aux voitures. Le chauffeur utilise la porte ou le parking le plus proche ; demandez lequel à votre riad et organisez l'aide pour les bagages.",
        },
        {
          q: "Puis-je réserver aussi le trajet depuis l'aéroport ?",
          topic: "return",
          a: "Le trajet d'arrivée a sa propre page (bouton « Trajet inverse »). Pour réserver les deux trajets, demandez-les dans le même message.",
        },
        {
          q: "Comment réserver ?",
          a: "Envoyez votre trajet sur WhatsApp ou appelez-nous : date, heure, numéro de vol, adresse, nombre de passagers, bagages et type de véhicule souhaité (berline ou SUV, minivan ou van). Nous vous confirmons le type de véhicule et le prix avant le trajet.",
        },
      ],
    },
  },

  "marrakech-rak": {
    en: {
      title: "Marrakech Riad & Hotel to Airport Transfer | Atlas Bay",
      description:
        "Private transfer from your Marrakech riad or hotel to Menara Airport (RAK): pickup point outside the medina, luggage to the car, pickup time. Book on WhatsApp.",
      h1: "Marrakech riad or hotel to airport transfer",
      answer:
        "A private transfer from your Marrakech riad or hotel to Menara Airport (RAK) is a car booked in advance for your group only. The airport is close to the city (the official figure is about 3.5 km from the centre), so the drive itself is short. If you stay in a medina riad, the car waits at the nearest point it can reach and you walk the last stretch with your luggage; hotels in Gueliz, Hivernage or the Palmeraie are collected at the entrance. The price depends on the vehicle type, and we confirm it before the ride.",
      sections: [
        {
          heading: "Leaving a riad in the medina",
          paragraphs: [
            "Most lanes (derbs) in the medina are too narrow for cars or are pedestrian only, so the driver cannot come to the riad door. Ask your riad where cars usually collect guests, often a gate, a square or a main street nearby, and put that point in your booking with the riad's name and phone number.",
            "Riad staff or a porter with a cart usually carry suitcases to the car. Arrange it with your riad the day before, and allow a few extra minutes for the walk.",
          ],
          list: [
            "Tell us the riad's name and the car pickup point it recommends.",
            "Keep your phone on: the driver calls or messages you on arrival.",
            "Keep some small change in dirhams for a porter's tip.",
          ],
        },
        {
          heading: "Choosing your pickup time",
          paragraphs: [
            "The drive to the airport is short, but the walk out of the medina, traffic around the old town and queues at the airport all take time. Enter your flight time when you book and we suggest a pickup time. Most travelers plan to reach the airport two to three hours before an international departure; your airline's advice comes first.",
          ],
        },
        {
          heading: "Hotels in Gueliz, Hivernage and the Palmeraie",
          paragraphs: [
            "Outside the medina, the driver collects you at the hotel entrance. For resorts further out, in the Palmeraie or along the Ourika road, the drive is longer: ask us for the journey time when you book.",
          ],
        },
        {
          heading: "Luggage and groups",
          paragraphs: [
            "Tell us the number of passengers and suitcases when you book: we send a sedan or SUV, a minivan or a van to fit. Ask for child seats when you book; we confirm them with your booking.",
          ],
        },
      ],
      faq: [
        {
          q: "How much is a transfer from my riad to Marrakech airport?",
          topic: "cost",
          a: "The price depends on the vehicle type and your exact address. Send your trip on WhatsApp and we confirm a fixed price before the ride.",
        },
        {
          q: "Can the driver come to my riad door?",
          a: "Usually not: most medina lanes are closed to cars. The driver waits at the nearest point a car can reach; ask your riad which one, and arrange for someone to help with your luggage.",
        },
        {
          q: "What time should I leave my riad for my flight?",
          topic: "meeting",
          a: "It depends on your flight and on the walk from the riad to the car. We agree the pickup time with you when you book and confirm the exact pickup point on WhatsApp.",
        },
        {
          q: "Can I book the trip from the airport too?",
          topic: "return",
          a: "Yes: the arrival trip has its own page (use the Reverse trip switch), or ask for both trips in the same WhatsApp message.",
        },
        {
          q: "How do I book?",
          a: "Send your trip on WhatsApp or call us: date, flight time, riad or hotel name and address, passengers, luggage and the vehicle type you prefer (sedan or SUV, minivan or van). We confirm the vehicle type and the price before the ride.",
        },
      ],
    },
    fr: {
      title: "Transfert riad ou hôtel Marrakech – aéroport Menara | Atlas Bay",
      description:
        "Transfert privé de votre riad ou hôtel à Marrakech vers l'aéroport Menara (RAK) : lieu de prise en charge hors médina, bagages, heure de départ. Réservation WhatsApp.",
      h1: "Transfert de votre riad ou hôtel à Marrakech vers l'aéroport",
      answer:
        "Un transfert privé de votre riad ou hôtel à Marrakech vers l'aéroport Menara (RAK), c'est une voiture réservée à l'avance pour votre seul groupe. L'aéroport est proche de la ville (environ 3,5 km du centre selon le chiffre officiel) : le trajet en voiture est court. Si vous logez dans un riad de la médina, la voiture vous attend au point accessible le plus proche et vous faites les derniers mètres à pied avec vos bagages ; dans les hôtels de Guéliz, de l'Hivernage ou de la Palmeraie, le chauffeur vous prend à l'entrée. Le prix dépend du type de véhicule, et nous le confirmons avant le trajet.",
      sections: [
        {
          heading: "Quitter un riad de la médina",
          paragraphs: [
            "La plupart des ruelles (derbs) de la médina sont trop étroites pour les voitures ou réservées aux piétons : le chauffeur ne peut pas venir jusqu'à la porte du riad. Demandez à votre riad où les voitures prennent habituellement les clients (souvent une porte, une place ou une rue principale proche) et indiquez ce point dans la réservation, avec le nom et le téléphone du riad.",
            "En général, le personnel du riad ou un porteur avec une charrette porte les valises jusqu'à la voiture. Organisez-le avec votre riad la veille, et prévoyez quelques minutes de plus pour la marche.",
          ],
          list: [
            "Indiquez-nous le nom du riad et le point de prise en charge qu'il recommande.",
            "Gardez votre téléphone allumé : le chauffeur vous appelle ou vous écrit à son arrivée.",
            "Prévoyez un peu de monnaie en dirhams pour le pourboire du porteur.",
          ],
        },
        {
          heading: "Choisir l'heure de départ",
          paragraphs: [
            "Le trajet en voiture est court, mais la marche jusqu'à la voiture, la circulation autour de la médina et les files d'attente à l'aéroport prennent du temps. Indiquez l'heure de votre vol à la réservation : nous vous proposons une heure de départ. Pour un vol international, on prévoit souvent d'arriver deux à trois heures avant le départ ; suivez d'abord les consignes de votre compagnie.",
          ],
        },
        {
          heading: "Hôtels à Guéliz, à l'Hivernage et dans la Palmeraie",
          paragraphs: [
            "Hors de la médina, le chauffeur vous prend à l'entrée de l'hôtel. Pour les complexes plus éloignés, dans la Palmeraie ou sur la route de l'Ourika, le trajet est plus long : demandez-nous la durée prévue à la réservation.",
          ],
        },
        {
          heading: "Bagages et groupes",
          paragraphs: [
            "Indiquez le nombre de passagers et de valises à la réservation : nous envoyons une berline ou un SUV, un minivan ou un van adapté. Demandez les sièges enfant à la réservation ; nous les confirmons avec elle.",
          ],
        },
      ],
      faq: [
        {
          q: "Combien coûte un transfert de mon riad à l'aéroport de Marrakech ?",
          topic: "cost",
          a: "Le prix dépend du type de véhicule et de votre adresse exacte. Envoyez votre trajet sur WhatsApp : nous vous confirmons un prix fixe avant le trajet.",
        },
        {
          q: "Le chauffeur peut-il venir jusqu'à la porte de mon riad ?",
          a: "En général non : la plupart des ruelles de la médina sont fermées aux voitures. Le chauffeur attend au point accessible le plus proche ; demandez à votre riad lequel, et prévoyez quelqu'un pour vous aider avec les bagages.",
        },
        {
          q: "À quelle heure quitter mon riad pour mon vol ?",
          topic: "meeting",
          a: "Cela dépend de votre vol et de la marche entre le riad et la voiture. Nous convenons avec vous de l'heure de prise en charge à la réservation et confirmons le lieu exact sur WhatsApp.",
        },
        {
          q: "Puis-je aussi réserver le trajet depuis l'aéroport ?",
          topic: "return",
          a: "Oui : le trajet d'arrivée a sa propre page (bouton « Trajet inverse »), ou demandez les deux trajets dans le même message WhatsApp.",
        },
        {
          q: "Comment réserver ?",
          a: "Envoyez votre trajet sur WhatsApp ou appelez-nous : date, heure du vol, nom et adresse du riad ou de l'hôtel, passagers, bagages et type de véhicule souhaité (berline ou SUV, minivan ou van). Nous confirmons le type de véhicule et le prix avant le trajet.",
        },
      ],
    },
  },

  "cmn-casablanca": {
    en: {
      title: "Casablanca Airport Transfer & Taxi to the City | Atlas Bay",
      description:
        "Private transfer from Casablanca Mohammed V Airport (CMN) to your hotel in the city: meeting point, train or taxi, how the price is set, return trip. Book on WhatsApp.",
      h1: "Casablanca airport transfer to your hotel",
      answer:
        "Casablanca Mohammed V Airport (CMN) is about 30 km south of the city, according to the airport operator ONDA. A private transfer is a car booked in advance for your group only: one of our drivers meets you at arrivals and drives you straight to your hotel or apartment in Casablanca, whether you stay in the centre, Maârif, Anfa or on the Corniche. Journey time depends on traffic, which can be heavy at rush hour. The price depends on the vehicle type (sedan or SUV, minivan, van), and we confirm it before the ride.",
      sections: [
        {
          heading: "Meeting your driver at Mohammed V airport",
          paragraphs: [
            "After passport control and baggage claim, you come out into the public arrivals hall. We confirm the exact meeting point and the driver's phone number on WhatsApp before you land.",
            "Give your flight number when you book, not just your landing time, so we can follow your arrival. Ask us about waiting time when you book; we confirm it with your booking.",
          ],
        },
        {
          heading: "Drop-off in Casablanca",
          paragraphs: [
            "Most visitors stay in the city centre, Maârif, the Anfa and Racine districts, near the Hassan II Mosque, or on the Corniche at Aïn Diab. Business travelers often stay around Sidi Maârouf, on the way in from the airport. The driver takes you to the hotel entrance.",
            "For an apartment, enter the full address and the host's phone number. In the old medina near the port, many lanes are too narrow for cars: the driver stops at the nearest point a car can reach.",
          ],
        },
        {
          heading: "Train, taxi or private transfer?",
          paragraphs: [
            "The airport has its own railway station, run by ONCF, with trains into Casablanca's main stations. It is the cheapest option for light luggage, but you still need a taxi from the station to your hotel. ONCF changed its timetables in 2026 because of rail works, so check current times on the ONCF website.",
            "Taxis wait outside arrivals; agree the fare before you set off. A pre-booked transfer gives you a price confirmed in advance, a driver waiting when you land and one vehicle for your whole group and luggage.",
          ],
          list: [
            "Late arrivals, families and groups usually find a pre-booked car simpler.",
            "Solo travelers with light luggage often take the train.",
          ],
        },
        {
          heading: "Luggage, child seats and groups",
          paragraphs: [
            "The price is for the vehicle, so a family or group often pays the same as a couple in the same vehicle type. Tell us the number of passengers and suitcases when you book: we send a sedan or SUV, a minivan or a van to fit. Ask for child seats when you book; we confirm them with your booking.",
          ],
        },
        {
          heading: "Going back to the airport",
          paragraphs: [
            "The return trip has its own page (use the Reverse trip switch), or ask for it in the same WhatsApp message. Most travelers plan to reach the airport two to three hours before an international departure, and leave extra time at rush hour; your airline's advice comes first.",
          ],
        },
      ],
      faq: [
        {
          q: "How much is a taxi or transfer from Casablanca airport to the city centre?",
          topic: "cost",
          a: "The price depends on the vehicle type and your exact address. Send your trip on WhatsApp and we confirm a fixed price before the ride.",
        },
        {
          q: "How do I get from Casablanca airport to the train station?",
          a: "The airport has its own ONCF station, with trains into Casablanca's main stations. Timetables changed in 2026 because of rail works: check the ONCF website. If you would rather go straight to your hotel, we can drive you there from arrivals.",
        },
        {
          q: "Where do I meet the driver at Casablanca airport?",
          topic: "meeting",
          a: "You come out into the public arrivals hall after baggage claim. We confirm the exact meeting point and the driver's phone number on WhatsApp before you land.",
        },
        {
          q: "What happens if my flight is delayed?",
          topic: "delay",
          a: "Send your flight number when you book so we can follow your arrival. Ask us about waiting time when you book; we confirm it with your booking.",
        },
        {
          q: "Which areas of Casablanca do you cover?",
          topic: "coverage",
          a: "This page is for hotels, apartments and rentals in Casablanca: the centre, Maârif, Anfa and Racine, the Hassan II Mosque area, the Corniche at Aïn Diab and Sidi Maârouf. Tell us your exact address when you book; we confirm the pickup point and the price before the ride. Trips to Rabat, Marrakech and other cities have their own pages.",
        },
        {
          q: "How do I book?",
          a: "Send your trip on WhatsApp or call us: date and time, flight number, address, passengers, luggage and the vehicle type you prefer (sedan or SUV, minivan or van). We confirm the vehicle type and the price before the ride.",
        },
      ],
    },
    fr: {
      title: "Taxi aéroport Casablanca – centre-ville et hôtels | Atlas Bay",
      description:
        "Transfert privé de l'aéroport Mohammed V de Casablanca (CMN) à votre hôtel : point de rencontre, train ou taxi, comment le prix est fixé, retour. Réservation WhatsApp.",
      h1: "Transfert de l'aéroport de Casablanca à votre hôtel",
      answer:
        "Selon l'ONDA, gestionnaire de l'aéroport, l'aéroport Mohammed V (CMN) se trouve à environ 30 km au sud de Casablanca. Un transfert privé, c'est une voiture réservée à l'avance pour votre seul groupe : l'un de nos chauffeurs vous attend aux arrivées et vous conduit directement à votre hôtel ou appartement, au centre-ville, à Maârif, à Anfa ou sur la Corniche. La durée dépend de la circulation, souvent dense aux heures de pointe. Le prix dépend du type de véhicule (berline ou SUV, minivan, van), et nous le confirmons avant le trajet.",
      sections: [
        {
          heading: "Retrouver votre chauffeur à l'aéroport Mohammed V",
          paragraphs: [
            "Après le contrôle des passeports et la récupération des bagages, vous sortez dans le hall public des arrivées. Nous vous confirmons sur WhatsApp le point de rencontre exact et le numéro du chauffeur avant votre atterrissage.",
            "Indiquez votre numéro de vol à la réservation, pas seulement l'heure d'atterrissage, pour que nous suivions votre arrivée. Demandez-nous le temps d'attente à la réservation ; nous le confirmons avec elle.",
          ],
        },
        {
          heading: "Dépose à Casablanca",
          paragraphs: [
            "La plupart des visiteurs séjournent au centre-ville, à Maârif, dans les quartiers d'Anfa et du Racine, près de la mosquée Hassan II ou sur la Corniche à Aïn Diab. Les voyageurs d'affaires logent souvent à Sidi Maârouf, sur la route de l'aéroport. Le chauffeur vous dépose à l'entrée de l'hôtel.",
            "Pour un appartement, indiquez l'adresse complète et le téléphone de votre hôte. Dans l'ancienne médina, près du port, beaucoup de ruelles sont trop étroites pour les voitures : le chauffeur s'arrête au point accessible le plus proche.",
          ],
        },
        {
          heading: "Train, taxi ou transfert privé ?",
          paragraphs: [
            "L'aéroport a sa propre gare ONCF, avec des trains vers les gares principales de Casablanca. C'est la solution la moins chère avec peu de bagages, mais il faut ensuite un taxi de la gare à l'hôtel. L'ONCF a modifié ses horaires en 2026 en raison de travaux : vérifiez les horaires en vigueur sur le site de l'ONCF.",
            "Des taxis attendent devant les arrivées ; fixez le prix avant de partir. Le transfert réservé vous donne un prix confirmé à l'avance, un chauffeur qui vous attend à l'atterrissage et un seul véhicule pour tout le groupe et les bagages.",
          ],
          list: [
            "Arrivée tardive, famille ou groupe : la voiture réservée est souvent plus simple.",
            "Voyageur seul avec peu de bagages : le train suffit souvent.",
          ],
        },
        {
          heading: "Bagages, sièges enfant et groupes",
          paragraphs: [
            "Le prix est celui du véhicule : une famille ou un groupe paie souvent le même tarif qu'un couple dans le même type de véhicule. Indiquez le nombre de passagers et de valises à la réservation : nous envoyons une berline ou un SUV, un minivan ou un van adapté. Demandez les sièges enfant à la réservation ; nous les confirmons avec elle.",
          ],
        },
        {
          heading: "Le retour vers l'aéroport",
          paragraphs: [
            "Le trajet retour a sa propre page (bouton « Trajet inverse »), ou demandez-le dans le même message WhatsApp. Pour un vol international, on prévoit souvent d'arriver deux à trois heures avant le départ, avec de la marge aux heures de pointe ; suivez d'abord les consignes de votre compagnie.",
          ],
        },
      ],
      faq: [
        {
          q: "Quel est le prix d'un taxi de l'aéroport de Casablanca au centre-ville ?",
          topic: "cost",
          a: "Le prix dépend du type de véhicule et de votre adresse exacte. Envoyez votre trajet sur WhatsApp : nous vous confirmons un prix fixe avant le trajet.",
        },
        {
          q: "Comment aller de l'aéroport de Casablanca à la gare ?",
          a: "L'aéroport a sa propre gare ONCF, avec des trains vers les gares principales de Casablanca. Les horaires ont changé en 2026 à cause des travaux : vérifiez sur le site de l'ONCF. Si vous préférez aller directement à votre hôtel, nous vous y conduisons depuis les arrivées.",
        },
        {
          q: "Où retrouver le chauffeur à l'aéroport de Casablanca ?",
          topic: "meeting",
          a: "Vous sortez dans le hall public des arrivées après les bagages. Nous vous confirmons sur WhatsApp le point de rencontre exact et le numéro du chauffeur avant votre atterrissage.",
        },
        {
          q: "Que se passe-t-il si mon vol est en retard ?",
          topic: "delay",
          a: "Indiquez votre numéro de vol à la réservation pour que nous suivions votre arrivée. Demandez-nous le temps d'attente à la réservation ; nous le confirmons avec elle.",
        },
        {
          q: "Quels quartiers de Casablanca desservez-vous ?",
          topic: "coverage",
          a: "Cette page concerne les hôtels, appartements et locations de Casablanca : centre-ville, Maârif, Anfa et Racine, quartier de la mosquée Hassan II, Corniche d'Aïn Diab et Sidi Maârouf. Indiquez votre adresse exacte à la réservation ; nous vous confirmons le lieu de prise en charge et le prix avant le trajet. Les trajets vers Rabat, Marrakech et les autres villes ont leur propre page.",
        },
        {
          q: "Comment réserver ?",
          a: "Envoyez votre trajet sur WhatsApp ou appelez-nous : date et heure, numéro de vol, adresse, passagers, bagages et type de véhicule souhaité (berline ou SUV, minivan ou van). Nous confirmons le type de véhicule et le prix avant le trajet.",
        },
      ],
    },
  },

  "casablanca-cmn": {
    en: {
      title: "Casablanca Hotel to Airport Transfer | Atlas Bay Transfers",
      description:
        "Private transfer from your Casablanca hotel or apartment to Mohammed V Airport (CMN): pickup time, rush-hour traffic, luggage and how the price is set. Book on WhatsApp.",
      h1: "Casablanca hotel to airport transfer",
      answer:
        "A private transfer from your Casablanca hotel or apartment to Mohammed V Airport (CMN) is a car booked in advance for your group only. Our driver collects you at your hotel entrance or address and drives you to the terminal, about 30 km south of the city according to the airport operator ONDA. Traffic leaving Casablanca can be heavy, so plan a generous margin before your flight. The price depends on the vehicle type, and we confirm it before the ride.",
      sections: [
        {
          heading: "Choosing your pickup time",
          paragraphs: [
            "Enter your flight time when you book; we suggest a pickup time based on your address and the time of day. Most travelers plan to reach the airport two to three hours before an international departure, and your airline's advice comes first.",
            "Rush hour in Casablanca can add a lot to the drive, especially from the centre and the Corniche. Leave extra margin on weekday mornings and evenings.",
          ],
        },
        {
          heading: "Pickup at hotels and apartments",
          paragraphs: [
            "At a hotel, the driver usually waits at the entrance; we confirm the exact point with your booking. For an apartment, enter the full address and a phone number. In the old medina, the driver waits at the nearest point a car can reach.",
          ],
        },
        {
          heading: "Luggage and groups",
          paragraphs: [
            "Tell us the number of passengers and suitcases when you book: we send a sedan or SUV, a minivan or a van to fit. Ask for child seats when you book; we confirm them with your booking.",
          ],
        },
        {
          heading: "Train or private car?",
          paragraphs: [
            "ONCF trains run from Casablanca's main stations to the airport station. ONCF changed its timetables in 2026 because of rail works, so check current times before you rely on them. A pre-booked car takes you from your door to the terminal, which is simpler for an early flight, a group or heavy luggage.",
          ],
        },
      ],
      faq: [
        {
          q: "How much is a transfer from my Casablanca hotel to the airport?",
          topic: "cost",
          a: "The price depends on the vehicle type and your exact address. Send your trip on WhatsApp and we confirm a fixed price before the ride.",
        },
        {
          q: "What time will the driver collect me?",
          topic: "meeting",
          a: "We agree the pickup time with you when you book, based on your flight and the traffic at that time of day, and confirm the exact pickup point on WhatsApp.",
        },
        {
          q: "Can you collect me from an apartment or a hotel outside the centre?",
          topic: "coverage",
          a: "Yes, from addresses in Casablanca, including Maârif, Anfa, the Corniche at Aïn Diab and Sidi Maârouf. Tell us your exact address when you book; we confirm the pickup point and the price before the ride.",
        },
        {
          q: "Can I book the trip from the airport too?",
          topic: "return",
          a: "Yes: the arrival trip has its own page (use the Reverse trip switch), or ask for both trips in the same WhatsApp message.",
        },
        {
          q: "How do I book?",
          a: "Send your trip on WhatsApp or call us: date and time, flight time, address, passengers, luggage and the vehicle type you prefer (sedan or SUV, minivan or van). We confirm the vehicle type and the price before the ride.",
        },
      ],
    },
    fr: {
      title: "Transfert hôtel Casablanca – aéroport Mohammed V | Atlas Bay",
      description:
        "Transfert privé de votre hôtel ou appartement à Casablanca vers l'aéroport Mohammed V (CMN) : heure de départ, circulation, bagages, comment le prix est fixé.",
      h1: "Transfert de votre hôtel à Casablanca vers l'aéroport",
      answer:
        "Un transfert privé de votre hôtel ou appartement à Casablanca vers l'aéroport Mohammed V (CMN), c'est une voiture réservée à l'avance pour votre seul groupe. Notre chauffeur vous prend en charge à l'entrée de l'hôtel ou à votre adresse et vous conduit à l'aérogare, à environ 30 km au sud de la ville selon l'ONDA, gestionnaire de l'aéroport. La circulation à la sortie de Casablanca peut être dense : gardez une large marge avant votre vol. Le prix dépend du type de véhicule, et nous le confirmons avant le trajet.",
      sections: [
        {
          heading: "Choisir l'heure de départ",
          paragraphs: [
            "Indiquez l'heure de votre vol à la réservation ; nous vous proposons une heure de départ selon votre adresse et le moment de la journée. Pour un vol international, on prévoit souvent d'arriver deux à trois heures avant le départ ; suivez d'abord les consignes de votre compagnie.",
            "Aux heures de pointe, la traversée de Casablanca peut allonger nettement le trajet, surtout depuis le centre et la Corniche. Gardez de la marge en semaine, le matin et le soir.",
          ],
        },
        {
          heading: "Prise en charge à l'hôtel ou en appartement",
          paragraphs: [
            "À l'hôtel, le chauffeur attend en général à l'entrée ; nous confirmons le lieu exact avec la réservation. Pour un appartement, indiquez l'adresse complète et un numéro de téléphone. Dans l'ancienne médina, le chauffeur attend au point accessible le plus proche.",
          ],
        },
        {
          heading: "Bagages et groupes",
          paragraphs: [
            "Indiquez le nombre de passagers et de valises à la réservation : nous envoyons une berline ou un SUV, un minivan ou un van adapté. Demandez les sièges enfant à la réservation ; nous les confirmons avec elle.",
          ],
        },
        {
          heading: "Train ou voiture réservée ?",
          paragraphs: [
            "Des trains ONCF relient les gares principales de Casablanca à la gare de l'aéroport. L'ONCF a modifié ses horaires en 2026 en raison de travaux : vérifiez les horaires en vigueur avant de compter dessus. La voiture réservée vous conduit de votre porte à l'aérogare, plus simple pour un vol tôt le matin, un groupe ou des bagages lourds.",
          ],
        },
      ],
      faq: [
        {
          q: "Combien coûte un transfert de mon hôtel à Casablanca vers l'aéroport ?",
          topic: "cost",
          a: "Le prix dépend du type de véhicule et de votre adresse exacte. Envoyez votre trajet sur WhatsApp : nous vous confirmons un prix fixe avant le trajet.",
        },
        {
          q: "À quelle heure le chauffeur vient-il me chercher ?",
          topic: "meeting",
          a: "Nous convenons avec vous de l'heure de prise en charge à la réservation, selon votre vol et la circulation à ce moment-là, et confirmons le lieu exact sur WhatsApp.",
        },
        {
          q: "Pouvez-vous me prendre dans un appartement ou un hôtel hors du centre ?",
          topic: "coverage",
          a: "Oui, à Casablanca, y compris à Maârif, Anfa, sur la Corniche d'Aïn Diab et à Sidi Maârouf. Indiquez votre adresse exacte à la réservation ; nous vous confirmons le lieu de prise en charge et le prix avant le trajet.",
        },
        {
          q: "Puis-je aussi réserver le trajet depuis l'aéroport ?",
          topic: "return",
          a: "Oui : le trajet d'arrivée a sa propre page (bouton « Trajet inverse »), ou demandez les deux trajets dans le même message WhatsApp.",
        },
        {
          q: "Comment réserver ?",
          a: "Envoyez votre trajet sur WhatsApp ou appelez-nous : date et heure, heure du vol, adresse, passagers, bagages et type de véhicule souhaité (berline ou SUV, minivan ou van). Nous confirmons le type de véhicule et le prix avant le trajet.",
        },
      ],
    },
  },

  "rba-rabat": {
    en: {
      title: "Rabat Airport Transfer & Taxi to the City Centre | Atlas Bay",
      description:
        "Private transfer from Rabat-Salé Airport (RBA) to your hotel in Rabat or Salé: meeting point, shuttle bus or taxi, how the price is set, return trip. Book on WhatsApp.",
      h1: "Rabat airport transfer to your hotel",
      answer:
        "Rabat-Salé Airport (RBA) is in Salé, on the other side of the Bouregreg river, about 10 km north-east of central Rabat (published figures vary from about 8 to 14 km). A private transfer is a car booked in advance for your group only: one of our drivers meets you at arrivals and drives you straight to your hotel or apartment in Rabat or Salé. The drive is usually short, but traffic on the bridges can slow it at rush hour. The price depends on the vehicle type (sedan or SUV, minivan, van), and we confirm it before the ride.",
      sections: [
        {
          heading: "Meeting your driver at Rabat-Salé airport",
          paragraphs: [
            "After passport control and baggage claim, you come out into the public arrivals area. We confirm the exact meeting point and the driver's phone number on WhatsApp before you land.",
            "Give your flight number when you book, not just your landing time, so we can follow your arrival. Ask us about waiting time when you book; we confirm it with your booking.",
          ],
        },
        {
          heading: "Drop-off in Rabat and Salé",
          paragraphs: [
            "Most visitors stay in the Hassan city centre, Agdal, Hay Riad or Souissi, or near the Kasbah of the Udayas and the medina. The driver takes you to the hotel entrance. In the medina and the Kasbah, lanes are too narrow for cars: the driver stops at the nearest point a car can reach.",
            "We also drive to Rabat's train stations (Rabat-Ville and Rabat-Agdal) and to addresses in Salé. For an apartment, enter the full address and the host's phone number.",
          ],
        },
        {
          heading: "Shuttle bus, taxi or private transfer?",
          paragraphs: [
            "Travel guides describe an airport shuttle bus into Rabat; it is cheap but runs on a timetable and does not reach every hotel, so check times on arrival. Taxis wait outside the terminal; agree the fare before you set off.",
            "A pre-booked transfer gives you a price confirmed in advance, a driver waiting when you land and one vehicle for your whole group and luggage, door to door.",
          ],
          list: [
            "Late arrivals, families and groups usually find a pre-booked car simpler.",
            "Solo travelers with light luggage often take the shuttle bus or a taxi.",
          ],
        },
        {
          heading: "Luggage, child seats and groups",
          paragraphs: [
            "The price is for the vehicle, so a family or group often pays the same as a couple in the same vehicle type. Tell us the number of passengers and suitcases when you book: we send a sedan or SUV, a minivan or a van to fit. Ask for child seats when you book; we confirm them with your booking.",
          ],
        },
        {
          heading: "Going back to the airport",
          paragraphs: [
            "The return trip has its own page (use the Reverse trip switch), or ask for it in the same WhatsApp message. Most travelers plan to reach the airport two to three hours before an international departure; your airline's advice comes first.",
          ],
        },
      ],
      faq: [
        {
          q: "How much is a taxi or transfer from Rabat airport to the city centre?",
          topic: "cost",
          a: "The price depends on the vehicle type and your exact address. Send your trip on WhatsApp and we confirm a fixed price before the ride.",
        },
        {
          q: "How far is Rabat-Salé airport from Rabat?",
          a: "About 10 km north-east of central Rabat, in Salé; published figures range from about 8 to 14 km depending on where they measure. The drive is usually short outside rush hour.",
        },
        {
          q: "Is there a shuttle bus from Rabat airport?",
          a: "Travel guides describe an airport shuttle bus into Rabat. Timetables change, so check them on arrival. If you prefer to go straight to your hotel or to a train station, we drive you there from arrivals.",
        },
        {
          q: "Where do I meet the driver at Rabat airport?",
          topic: "meeting",
          a: "You come out into the public arrivals area after baggage claim. We confirm the exact meeting point and the driver's phone number on WhatsApp before you land.",
        },
        {
          q: "Which areas do you cover?",
          topic: "coverage",
          a: "This page is for hotels, apartments and train stations in Rabat and Salé: the Hassan centre, Agdal, Hay Riad, Souissi, the medina and the Kasbah area. Tell us your exact address when you book; we confirm the pickup point and the price before the ride. Trips to Casablanca and other cities have their own pages.",
        },
        {
          q: "How do I book?",
          a: "Send your trip on WhatsApp or call us: date and time, flight number, address, passengers, luggage and the vehicle type you prefer (sedan or SUV, minivan or van). We confirm the vehicle type and the price before the ride.",
        },
      ],
    },
    fr: {
      title: "Taxi aéroport Rabat – centre-ville et hôtels | Atlas Bay",
      description:
        "Transfert privé de l'aéroport de Rabat-Salé (RBA) à votre hôtel à Rabat ou Salé : point de rencontre, navette ou taxi, comment le prix est fixé, retour. Réservation WhatsApp.",
      h1: "Transfert de l'aéroport de Rabat-Salé à votre hôtel",
      answer:
        "L'aéroport de Rabat-Salé (RBA) se trouve à Salé, de l'autre côté du Bouregreg, à environ 10 km au nord-est du centre de Rabat (les chiffres publiés vont d'environ 8 à 14 km). Un transfert privé, c'est une voiture réservée à l'avance pour votre seul groupe : l'un de nos chauffeurs vous attend aux arrivées et vous conduit directement à votre hôtel ou appartement à Rabat ou Salé. Le trajet est en général court, mais la circulation sur les ponts peut le ralentir aux heures de pointe. Le prix dépend du type de véhicule (berline ou SUV, minivan, van), et nous le confirmons avant le trajet.",
      sections: [
        {
          heading: "Retrouver votre chauffeur à l'aéroport de Rabat-Salé",
          paragraphs: [
            "Après le contrôle des passeports et la récupération des bagages, vous sortez dans la zone publique des arrivées. Nous vous confirmons sur WhatsApp le point de rencontre exact et le numéro du chauffeur avant votre atterrissage.",
            "Indiquez votre numéro de vol à la réservation, pas seulement l'heure d'atterrissage, pour que nous suivions votre arrivée. Demandez-nous le temps d'attente à la réservation ; nous le confirmons avec elle.",
          ],
        },
        {
          heading: "Dépose à Rabat et à Salé",
          paragraphs: [
            "La plupart des visiteurs séjournent au centre-ville (Hassan), à l'Agdal, à Hay Riad ou à Souissi, ou près de la kasbah des Oudayas et de la médina. Le chauffeur vous dépose à l'entrée de l'hôtel. Dans la médina et la kasbah, les ruelles sont trop étroites pour les voitures : le chauffeur s'arrête au point accessible le plus proche.",
            "Nous vous conduisons aussi aux gares de Rabat (Rabat-Ville et Rabat-Agdal) et à Salé. Pour un appartement, indiquez l'adresse complète et le téléphone de votre hôte.",
          ],
        },
        {
          heading: "Navette, taxi ou transfert privé ?",
          paragraphs: [
            "Les guides de voyage décrivent une navette en bus entre l'aéroport et Rabat : économique, mais elle suit des horaires et ne dessert pas tous les hôtels ; vérifiez les horaires à l'arrivée. Des taxis attendent devant l'aérogare ; fixez le prix avant de partir.",
            "Le transfert réservé vous donne un prix confirmé à l'avance, un chauffeur qui vous attend à l'atterrissage et un seul véhicule pour tout le groupe et les bagages, de porte à porte.",
          ],
          list: [
            "Arrivée tardive, famille ou groupe : la voiture réservée est souvent plus simple.",
            "Voyageur seul avec peu de bagages : la navette ou un taxi suffit souvent.",
          ],
        },
        {
          heading: "Bagages, sièges enfant et groupes",
          paragraphs: [
            "Le prix est celui du véhicule : une famille ou un groupe paie souvent le même tarif qu'un couple dans le même type de véhicule. Indiquez le nombre de passagers et de valises à la réservation : nous envoyons une berline ou un SUV, un minivan ou un van adapté. Demandez les sièges enfant à la réservation ; nous les confirmons avec elle.",
          ],
        },
        {
          heading: "Le retour vers l'aéroport",
          paragraphs: [
            "Le trajet retour a sa propre page (bouton « Trajet inverse »), ou demandez-le dans le même message WhatsApp. Pour un vol international, on prévoit souvent d'arriver deux à trois heures avant le départ ; suivez d'abord les consignes de votre compagnie.",
          ],
        },
      ],
      faq: [
        {
          q: "Quel est le prix d'un taxi de l'aéroport de Rabat au centre-ville ?",
          topic: "cost",
          a: "Le prix dépend du type de véhicule et de votre adresse exacte. Envoyez votre trajet sur WhatsApp : nous vous confirmons un prix fixe avant le trajet.",
        },
        {
          q: "À quelle distance de Rabat se trouve l'aéroport de Rabat-Salé ?",
          a: "À environ 10 km au nord-est du centre de Rabat, à Salé ; les chiffres publiés vont d'environ 8 à 14 km selon le point de mesure. Hors heures de pointe, le trajet est en général court.",
        },
        {
          q: "Y a-t-il une navette entre l'aéroport de Rabat et la gare ?",
          a: "Les guides de voyage décrivent une navette en bus vers Rabat. Les horaires changent : vérifiez-les à l'arrivée. Si vous préférez aller directement à votre hôtel ou à une gare (Rabat-Ville, Rabat-Agdal), nous vous y conduisons depuis les arrivées.",
        },
        {
          q: "Où retrouver le chauffeur à l'aéroport de Rabat ?",
          topic: "meeting",
          a: "Vous sortez dans la zone publique des arrivées après les bagages. Nous vous confirmons sur WhatsApp le point de rencontre exact et le numéro du chauffeur avant votre atterrissage.",
        },
        {
          q: "Quels quartiers desservez-vous ?",
          topic: "coverage",
          a: "Cette page concerne les hôtels, appartements et gares de Rabat et Salé : centre-ville (Hassan), Agdal, Hay Riad, Souissi, médina et quartier de la kasbah. Indiquez votre adresse exacte à la réservation ; nous vous confirmons le lieu de prise en charge et le prix avant le trajet. Les trajets vers Casablanca et les autres villes ont leur propre page.",
        },
        {
          q: "Comment réserver ?",
          a: "Envoyez votre trajet sur WhatsApp ou appelez-nous : date et heure, numéro de vol, adresse, passagers, bagages et type de véhicule souhaité (berline ou SUV, minivan ou van). Nous confirmons le type de véhicule et le prix avant le trajet.",
        },
      ],
    },
  },

  "rabat-rba": {
    en: {
      title: "Rabat Hotel to Airport Transfer | Atlas Bay Transfers",
      description:
        "Private transfer from your Rabat or Salé hotel, apartment or train station to Rabat-Salé Airport (RBA): pickup time, luggage and how the price is set.",
      h1: "Rabat hotel to airport transfer",
      answer:
        "A private transfer from your hotel or apartment in Rabat or Salé to Rabat-Salé Airport (RBA) is a car booked in advance for your group only. Our driver collects you at the hotel entrance or your address and drives you to the terminal, about 10 km north-east of central Rabat. The drive is usually short, but leave extra time at rush hour, when the bridges over the Bouregreg get busy. The price depends on the vehicle type, and we confirm it before the ride.",
      sections: [
        {
          heading: "Choosing your pickup time",
          paragraphs: [
            "Enter your flight time when you book and we suggest a pickup time based on your address and the time of day. Most travelers plan to reach the airport two to three hours before an international departure; your airline's advice comes first.",
          ],
        },
        {
          heading: "Pickup at hotels, apartments and stations",
          paragraphs: [
            "At a hotel, the driver usually waits at the entrance; we confirm the exact point with your booking. For an apartment, enter the full address and a phone number. In the medina or near the Kasbah, the driver waits at the nearest point a car can reach. Arriving by train? We can collect you at Rabat-Ville or Rabat-Agdal station.",
          ],
        },
        {
          heading: "Luggage and groups",
          paragraphs: [
            "Tell us the number of passengers and suitcases when you book: we send a sedan or SUV, a minivan or a van to fit. Ask for child seats when you book; we confirm them with your booking.",
          ],
        },
      ],
      faq: [
        {
          q: "How much is a transfer from my Rabat hotel to the airport?",
          topic: "cost",
          a: "The price depends on the vehicle type and your exact address. Send your trip on WhatsApp and we confirm a fixed price before the ride.",
        },
        {
          q: "What time will the driver collect me?",
          topic: "meeting",
          a: "We agree the pickup time with you when you book, based on your flight and the traffic at that time of day, and confirm the exact pickup point on WhatsApp.",
        },
        {
          q: "Can you collect me in Salé or at a train station?",
          topic: "coverage",
          a: "Yes: in Rabat and Salé, including Agdal, Hay Riad, Souissi and the Rabat-Ville and Rabat-Agdal stations. Tell us the exact address when you book; we confirm the pickup point and the price before the ride.",
        },
        {
          q: "Can I book the trip from the airport too?",
          topic: "return",
          a: "Yes: the arrival trip has its own page (use the Reverse trip switch), or ask for both trips in the same WhatsApp message.",
        },
        {
          q: "How do I book?",
          a: "Send your trip on WhatsApp or call us: date, flight time, address, passengers, luggage and the vehicle type you prefer (sedan or SUV, minivan or van). We confirm the vehicle type and the price before the ride.",
        },
      ],
    },
    fr: {
      title: "Transfert hôtel Rabat – aéroport de Rabat-Salé | Atlas Bay",
      description:
        "Transfert privé de votre hôtel, appartement ou gare à Rabat ou Salé vers l'aéroport de Rabat-Salé (RBA) : heure de départ, bagages, comment le prix est fixé.",
      h1: "Transfert de votre hôtel à Rabat vers l'aéroport",
      answer:
        "Un transfert privé de votre hôtel ou appartement à Rabat ou Salé vers l'aéroport de Rabat-Salé (RBA), c'est une voiture réservée à l'avance pour votre seul groupe. Notre chauffeur vous prend en charge à l'entrée de l'hôtel ou à votre adresse et vous conduit à l'aérogare, à environ 10 km au nord-est du centre de Rabat. Le trajet est en général court, mais gardez de la marge aux heures de pointe, quand les ponts sur le Bouregreg sont chargés. Le prix dépend du type de véhicule, et nous le confirmons avant le trajet.",
      sections: [
        {
          heading: "Choisir l'heure de départ",
          paragraphs: [
            "Indiquez l'heure de votre vol à la réservation : nous vous proposons une heure de départ selon votre adresse et le moment de la journée. Pour un vol international, on prévoit souvent d'arriver deux à trois heures avant le départ ; suivez d'abord les consignes de votre compagnie.",
          ],
        },
        {
          heading: "Prise en charge à l'hôtel, en appartement ou en gare",
          paragraphs: [
            "À l'hôtel, le chauffeur attend en général à l'entrée ; nous confirmons le lieu exact avec la réservation. Pour un appartement, indiquez l'adresse complète et un numéro de téléphone. Dans la médina ou près de la kasbah, le chauffeur attend au point accessible le plus proche. Vous arrivez en train ? Nous pouvons vous prendre à la gare de Rabat-Ville ou de Rabat-Agdal.",
          ],
        },
        {
          heading: "Bagages et groupes",
          paragraphs: [
            "Indiquez le nombre de passagers et de valises à la réservation : nous envoyons une berline ou un SUV, un minivan ou un van adapté. Demandez les sièges enfant à la réservation ; nous les confirmons avec elle.",
          ],
        },
      ],
      faq: [
        {
          q: "Combien coûte un transfert de mon hôtel à Rabat vers l'aéroport ?",
          topic: "cost",
          a: "Le prix dépend du type de véhicule et de votre adresse exacte. Envoyez votre trajet sur WhatsApp : nous vous confirmons un prix fixe avant le trajet.",
        },
        {
          q: "À quelle heure le chauffeur vient-il me chercher ?",
          topic: "meeting",
          a: "Nous convenons avec vous de l'heure de prise en charge à la réservation, selon votre vol et la circulation à ce moment-là, et confirmons le lieu exact sur WhatsApp.",
        },
        {
          q: "Pouvez-vous me prendre à Salé ou dans une gare ?",
          topic: "coverage",
          a: "Oui : à Rabat et à Salé, y compris à l'Agdal, à Hay Riad, à Souissi et aux gares de Rabat-Ville et Rabat-Agdal. Indiquez l'adresse exacte à la réservation ; nous vous confirmons le lieu de prise en charge et le prix avant le trajet.",
        },
        {
          q: "Puis-je aussi réserver le trajet depuis l'aéroport ?",
          topic: "return",
          a: "Oui : le trajet d'arrivée a sa propre page (bouton « Trajet inverse »), ou demandez les deux trajets dans le même message WhatsApp.",
        },
        {
          q: "Comment réserver ?",
          a: "Envoyez votre trajet sur WhatsApp ou appelez-nous : date, heure du vol, adresse, passagers, bagages et type de véhicule souhaité (berline ou SUV, minivan ou van). Nous confirmons le type de véhicule et le prix avant le trajet.",
        },
      ],
    },
  },

  "tng-tangier": {
    en: {
      title: "Tangier Airport Transfer & Taxi to the City Centre | Atlas Bay",
      description:
        "Private transfer from Tangier Ibn Battouta Airport (TNG) to your hotel, riad, the train station or the port: meeting point, taxi or bus, how the price is set. Book on WhatsApp.",
      h1: "Tangier airport transfer to your hotel or riad",
      answer:
        "Tangier Ibn Battouta Airport (TNG) is at Boukhalef, south-west of the city, roughly 11 to 15 km from the centre depending on the source. A private transfer is a car booked in advance for your group only: one of our drivers meets you at arrivals and drives you to your hotel, to the nearest car-accessible point for a riad in the medina or Kasbah, to Tanger-Ville train station or to the city port. The drive usually takes under half an hour, more when the Boukhalef road is busy. The price depends on the vehicle type (sedan or SUV, minivan, van), and we confirm it before the ride.",
      sections: [
        {
          heading: "Meeting your driver at Tangier airport",
          paragraphs: [
            "After passport control and baggage claim, you come out into the public arrivals area. We confirm the exact meeting point and the driver's phone number on WhatsApp before you land.",
            "Give your flight number when you book, not just your landing time, so we can follow your arrival. Ask us about waiting time when you book; we confirm it with your booking.",
          ],
        },
        {
          heading: "Getting to a riad in the medina or the Kasbah",
          paragraphs: [
            "Most lanes in the Tangier medina and the Kasbah are too narrow or too steep for cars. The driver stops at the nearest point a car can reach, often near the Grand Socco or a gate of the Kasbah. Ask your riad where cars drop guests and whether someone can help with luggage, and put the riad's phone number in your booking.",
          ],
        },
        {
          heading: "Hotels, the train station and the port",
          paragraphs: [
            "Hotels in the city centre, on the Malabata seafront, in Marshan or out towards Cap Spartel are reached by car up to the entrance. We also drive to Tanger-Ville station (trains to Rabat and Casablanca) and to the Tanger-Ville city port. Tanger Med port, far east of the city, is a separate, longer trip: ask us when you book.",
          ],
        },
        {
          heading: "Taxi, bus or private transfer?",
          paragraphs: [
            "Taxis wait outside the terminal. Travel guides mention a set fare for the trip into town; check the fare at the taxi rank before you set off. Guides also describe a bus into the city, which is cheaper but slower with luggage.",
            "A pre-booked transfer gives you a price confirmed in advance, a driver waiting when you land and a plan for the walk to your riad, which helps most late at night or on a first visit.",
          ],
        },
        {
          heading: "Luggage, child seats and groups",
          paragraphs: [
            "The price is for the vehicle, so a family or group often pays the same as a couple in the same vehicle type. Tell us the number of passengers and suitcases when you book: we send a sedan or SUV, a minivan or a van to fit. Ask for child seats when you book; we confirm them with your booking.",
          ],
        },
      ],
      faq: [
        {
          q: "How much is a taxi or transfer from Tangier airport to the city centre?",
          topic: "cost",
          a: "The price depends on the vehicle type and your exact address. Send your trip on WhatsApp and we confirm a fixed price before the ride.",
        },
        {
          q: "How far is Tangier airport from the city centre?",
          a: "Roughly 11 to 15 km, south-west of the city at Boukhalef; sources differ depending on where they measure. The drive usually takes under half an hour, longer when traffic is heavy.",
        },
        {
          q: "Can the car reach my riad in the medina or the Kasbah?",
          a: "Often not: many lanes are closed to cars or too steep. The driver uses the nearest accessible point; ask your riad to meet you there.",
        },
        {
          q: "Where do I meet the driver at Tangier airport?",
          topic: "meeting",
          a: "You come out into the public arrivals area after baggage claim. We confirm the exact meeting point and the driver's phone number on WhatsApp before you land.",
        },
        {
          q: "Can you take me to the train station or the port?",
          topic: "coverage",
          a: "Yes: Tanger-Ville station and the city port, as well as hotels and riads in Tangier. Tanger Med port is a longer trip; tell us the exact destination when you book and we confirm the price before the ride.",
        },
        {
          q: "How do I book?",
          a: "Send your trip on WhatsApp or call us: date and time, flight number, address, passengers, luggage and the vehicle type you prefer (sedan or SUV, minivan or van). We confirm the vehicle type and the price before the ride.",
        },
      ],
    },
    fr: {
      title: "Taxi aéroport Tanger – centre-ville, gare et port | Atlas Bay",
      description:
        "Transfert privé de l'aéroport Tanger Ibn Battouta (TNG) à votre hôtel, riad, la gare ou le port : point de rencontre, taxi ou bus, comment le prix est fixé. Réservation WhatsApp.",
      h1: "Transfert de l'aéroport de Tanger à votre hôtel ou riad",
      answer:
        "L'aéroport Tanger Ibn Battouta (TNG) se trouve à Boukhalef, au sud-ouest de la ville, à environ 11 à 15 km du centre selon les sources. Un transfert privé, c'est une voiture réservée à l'avance pour votre seul groupe : l'un de nos chauffeurs vous attend aux arrivées et vous conduit à votre hôtel, au point accessible le plus proche pour un riad de la médina ou de la kasbah, à la gare de Tanger-Ville ou au port de la ville. Le trajet prend en général moins d'une demi-heure, davantage quand la route de Boukhalef est chargée. Le prix dépend du type de véhicule (berline ou SUV, minivan, van), et nous le confirmons avant le trajet.",
      sections: [
        {
          heading: "Retrouver votre chauffeur à l'aéroport de Tanger",
          paragraphs: [
            "Après le contrôle des passeports et la récupération des bagages, vous sortez dans la zone publique des arrivées. Nous vous confirmons sur WhatsApp le point de rencontre exact et le numéro du chauffeur avant votre atterrissage.",
            "Indiquez votre numéro de vol à la réservation, pas seulement l'heure d'atterrissage, pour que nous suivions votre arrivée. Demandez-nous le temps d'attente à la réservation ; nous le confirmons avec elle.",
          ],
        },
        {
          heading: "Rejoindre un riad dans la médina ou la kasbah",
          paragraphs: [
            "La plupart des ruelles de la médina et de la kasbah de Tanger sont trop étroites ou trop pentues pour les voitures. Le chauffeur s'arrête au point accessible le plus proche, souvent près du Grand Socco ou d'une porte de la kasbah. Demandez à votre riad où les voitures déposent les clients et si quelqu'un peut aider pour les bagages, et indiquez le téléphone du riad dans la réservation.",
          ],
        },
        {
          heading: "Hôtels, gare et port",
          paragraphs: [
            "Les hôtels du centre-ville, du front de mer de Malabata, du Marshan ou de la route du cap Spartel sont accessibles en voiture jusqu'à l'entrée. Nous vous conduisons aussi à la gare de Tanger-Ville (trains vers Rabat et Casablanca) et au port de Tanger-Ville. Le port de Tanger Med, loin à l'est de la ville, est un trajet distinct et plus long : demandez-nous à la réservation.",
          ],
        },
        {
          heading: "Taxi, bus ou transfert privé ?",
          paragraphs: [
            "Des taxis attendent devant l'aérogare. Les guides de voyage mentionnent un tarif fixe pour aller en ville : vérifiez-le à la station de taxis avant de partir. Ils décrivent aussi un bus vers la ville, moins cher mais plus lent avec des bagages.",
            "Le transfert réservé vous donne un prix confirmé à l'avance, un chauffeur qui vous attend à l'atterrissage et une solution pour rejoindre votre riad, surtout utile tard le soir ou lors d'une première visite.",
          ],
        },
        {
          heading: "Bagages, sièges enfant et groupes",
          paragraphs: [
            "Le prix est celui du véhicule : une famille ou un groupe paie souvent le même tarif qu'un couple dans le même type de véhicule. Indiquez le nombre de passagers et de valises à la réservation : nous envoyons une berline ou un SUV, un minivan ou un van adapté. Demandez les sièges enfant à la réservation ; nous les confirmons avec elle.",
          ],
        },
      ],
      faq: [
        {
          q: "Quel est le prix d'un taxi de l'aéroport de Tanger au centre-ville ?",
          topic: "cost",
          a: "Le prix dépend du type de véhicule et de votre adresse exacte. Envoyez votre trajet sur WhatsApp : nous vous confirmons un prix fixe avant le trajet.",
        },
        {
          q: "À quelle distance du centre-ville se trouve l'aéroport de Tanger ?",
          a: "À environ 11 à 15 km, au sud-ouest de la ville, à Boukhalef ; les sources diffèrent selon le point de mesure. Le trajet prend en général moins d'une demi-heure, davantage quand la circulation est dense.",
        },
        {
          q: "La voiture peut-elle aller jusqu'à mon riad dans la médina ou la kasbah ?",
          a: "Souvent non : beaucoup de ruelles sont fermées aux voitures ou trop pentues. Le chauffeur utilise le point accessible le plus proche ; demandez à votre riad de vous y attendre.",
        },
        {
          q: "Où retrouver le chauffeur à l'aéroport de Tanger ?",
          topic: "meeting",
          a: "Vous sortez dans la zone publique des arrivées après les bagages. Nous vous confirmons sur WhatsApp le point de rencontre exact et le numéro du chauffeur avant votre atterrissage.",
        },
        {
          q: "Pouvez-vous me conduire à la gare ou au port ?",
          topic: "coverage",
          a: "Oui : à la gare de Tanger-Ville et au port de la ville, ainsi qu'aux hôtels et riads de Tanger. Le port de Tanger Med est un trajet plus long ; indiquez la destination exacte à la réservation et nous vous confirmons le prix avant le trajet.",
        },
        {
          q: "Comment réserver ?",
          a: "Envoyez votre trajet sur WhatsApp ou appelez-nous : date et heure, numéro de vol, adresse, passagers, bagages et type de véhicule souhaité (berline ou SUV, minivan ou van). Nous confirmons le type de véhicule et le prix avant le trajet.",
        },
      ],
    },
  },

  "tangier-tng": {
    en: {
      title: "Tangier Hotel & Riad to Airport Transfer | Atlas Bay",
      description:
        "Private transfer from your Tangier hotel, riad, the train station or the port to Ibn Battouta Airport (TNG): pickup point, timing, luggage and how the price is set.",
      h1: "Tangier hotel or riad to airport transfer",
      answer:
        "A private transfer from your Tangier hotel, riad or apartment to Ibn Battouta Airport (TNG) is a car booked in advance for your group only. Our driver collects you at the hotel entrance, at the nearest car-accessible point for a medina or Kasbah riad, or at Tanger-Ville station or the port, and drives you to the terminal at Boukhalef, south-west of the city. The price depends on the vehicle type, and we confirm it before the ride.",
      sections: [
        {
          heading: "Leaving a riad in the medina or the Kasbah",
          paragraphs: [
            "Cars cannot reach most riad doors in the medina and the Kasbah. Ask your riad where cars usually collect guests and whether someone can carry your luggage to the car, then put that point and the riad's phone number in your booking. Allow a few extra minutes for the walk.",
          ],
        },
        {
          heading: "Choosing your pickup time",
          paragraphs: [
            "Enter your flight time when you book and we suggest a pickup time based on your address and the time of day; the Boukhalef road can be busy in the late afternoon. Most travelers plan to reach the airport two to three hours before an international departure; your airline's advice comes first.",
          ],
        },
        {
          heading: "Luggage and groups",
          paragraphs: [
            "Tell us the number of passengers and suitcases when you book: we send a sedan or SUV, a minivan or a van to fit. Ask for child seats when you book; we confirm them with your booking.",
          ],
        },
      ],
      faq: [
        {
          q: "How much is a transfer from my Tangier hotel to the airport?",
          topic: "cost",
          a: "The price depends on the vehicle type and your exact address. Send your trip on WhatsApp and we confirm a fixed price before the ride.",
        },
        {
          q: "What time will the driver collect me?",
          topic: "meeting",
          a: "We agree the pickup time with you when you book, based on your flight and the traffic at that time of day, and confirm the exact pickup point on WhatsApp.",
        },
        {
          q: "Can you collect me at the train station or the port?",
          topic: "coverage",
          a: "Yes: Tanger-Ville station, the city port, and hotels, riads and apartments in Tangier. Tell us the exact pickup point when you book; we confirm it and the price before the ride.",
        },
        {
          q: "Can I book the trip from the airport too?",
          topic: "return",
          a: "Yes: the arrival trip has its own page (use the Reverse trip switch), or ask for both trips in the same WhatsApp message.",
        },
        {
          q: "How do I book?",
          a: "Send your trip on WhatsApp or call us: date, flight time, address or pickup point, passengers, luggage and the vehicle type you prefer (sedan or SUV, minivan or van). We confirm the vehicle type and the price before the ride.",
        },
      ],
    },
    fr: {
      title: "Transfert hôtel ou riad Tanger – aéroport | Atlas Bay",
      description:
        "Transfert privé de votre hôtel, riad, la gare ou le port de Tanger vers l'aéroport Ibn Battouta (TNG) : lieu de prise en charge, horaire, bagages, comment le prix est fixé.",
      h1: "Transfert de votre hôtel ou riad à Tanger vers l'aéroport",
      answer:
        "Un transfert privé de votre hôtel, riad ou appartement à Tanger vers l'aéroport Ibn Battouta (TNG), c'est une voiture réservée à l'avance pour votre seul groupe. Notre chauffeur vous prend en charge à l'entrée de l'hôtel, au point accessible le plus proche pour un riad de la médina ou de la kasbah, ou à la gare de Tanger-Ville ou au port, et vous conduit à l'aérogare, à Boukhalef, au sud-ouest de la ville. Le prix dépend du type de véhicule, et nous le confirmons avant le trajet.",
      sections: [
        {
          heading: "Quitter un riad de la médina ou de la kasbah",
          paragraphs: [
            "Les voitures n'accèdent pas à la plupart des portes de riads dans la médina et la kasbah. Demandez à votre riad où les voitures prennent habituellement les clients et si quelqu'un peut porter vos bagages jusqu'à la voiture, puis indiquez ce point et le téléphone du riad dans la réservation. Prévoyez quelques minutes de plus pour la marche.",
          ],
        },
        {
          heading: "Choisir l'heure de départ",
          paragraphs: [
            "Indiquez l'heure de votre vol à la réservation : nous vous proposons une heure de départ selon votre adresse et le moment de la journée ; la route de Boukhalef peut être chargée en fin d'après-midi. Pour un vol international, on prévoit souvent d'arriver deux à trois heures avant le départ ; suivez d'abord les consignes de votre compagnie.",
          ],
        },
        {
          heading: "Bagages et groupes",
          paragraphs: [
            "Indiquez le nombre de passagers et de valises à la réservation : nous envoyons une berline ou un SUV, un minivan ou un van adapté. Demandez les sièges enfant à la réservation ; nous les confirmons avec elle.",
          ],
        },
      ],
      faq: [
        {
          q: "Combien coûte un transfert de mon hôtel à Tanger vers l'aéroport ?",
          topic: "cost",
          a: "Le prix dépend du type de véhicule et de votre adresse exacte. Envoyez votre trajet sur WhatsApp : nous vous confirmons un prix fixe avant le trajet.",
        },
        {
          q: "À quelle heure le chauffeur vient-il me chercher ?",
          topic: "meeting",
          a: "Nous convenons avec vous de l'heure de prise en charge à la réservation, selon votre vol et la circulation à ce moment-là, et confirmons le lieu exact sur WhatsApp.",
        },
        {
          q: "Pouvez-vous me prendre à la gare ou au port ?",
          topic: "coverage",
          a: "Oui : à la gare de Tanger-Ville, au port de la ville et dans les hôtels, riads et appartements de Tanger. Indiquez le lieu exact à la réservation ; nous vous le confirmons avec le prix avant le trajet.",
        },
        {
          q: "Puis-je aussi réserver le trajet depuis l'aéroport ?",
          topic: "return",
          a: "Oui : le trajet d'arrivée a sa propre page (bouton « Trajet inverse »), ou demandez les deux trajets dans le même message WhatsApp.",
        },
        {
          q: "Comment réserver ?",
          a: "Envoyez votre trajet sur WhatsApp ou appelez-nous : date, heure du vol, adresse ou lieu de prise en charge, passagers, bagages et type de véhicule souhaité (berline ou SUV, minivan ou van). Nous confirmons le type de véhicule et le prix avant le trajet.",
        },
      ],
    },
  },

  "cmn-rabat": {
    en: {
      title: "Casablanca Airport to Rabat Taxi & Private Transfer | Atlas Bay",
      description:
        "Private transfer from Casablanca Mohammed V Airport (CMN) to your Rabat hotel, flat or medina address: about 105–120 km by motorway, no train change.",
      h1: "Casablanca airport to Rabat transfer",
      answer:
        "Casablanca Mohammed V Airport (CMN) lies about 30 km south of Casablanca, according to the airport operator ONDA, so the trip to Rabat goes around Casablanca and then north along the coast. A private transfer collects you in the arrivals area and drives you to your hotel or address in Rabat, or to the nearest car-accessible point for the medina. Sources put the drive at roughly 105 to 120 km and about one and a quarter to one and a half hours, longer in heavy traffic. The price depends on the vehicle type; we confirm it before the ride.",
      sections: [
        {
          heading: "The drive from the airport to Rabat",
          paragraphs: [
            "The route uses toll motorways: first around Casablanca, then up the coast to Rabat. Traffic near Casablanca and at the entrances to Rabat can add time at rush hour; we give you the expected time when you book. We tell you whether tolls are included when we confirm the price.",
            "Drop-off is at your hotel entrance or your building. For a flat, give the full address and a contact number in your booking.",
          ],
        },
        {
          heading: "Train, bus or private transfer?",
          paragraphs: [
            "Casablanca Mohammed V is the only Moroccan airport with its own train station. From there, ONCF trains run towards Casablanca, and reaching Rabat usually means a change, then a taxi from the station to your address. ONCF changed its timetables in 2026 because of rail works, so check current times on the ONCF website. Intercity coaches such as CTM leave from their own stations in the city, not from the airport.",
          ],
          list: [
            "The train costs less per person and suits light luggage and daytime arrivals.",
            "A private car goes door to door with no change: better for families, groups, heavy luggage and late arrivals.",
          ],
        },
        {
          heading: "Staying in the Rabat medina or near the Kasbah",
          paragraphs: [
            "Lanes in the Rabat medina and the Kasbah of the Udayas are too narrow for cars. The driver stops at the nearest point a car can reach; ask your guesthouse where cars drop guests and put its phone number in your booking.",
          ],
        },
        {
          heading: "Going back to the airport",
          paragraphs: [
            "The trip from Rabat to Casablanca airport has its own page (use the Reverse trip switch), or ask for both trips in the same WhatsApp message.",
          ],
        },
      ],
      faq: [
        {
          q: "How much is a taxi from Casablanca airport to Rabat?",
          topic: "cost",
          a: "The price depends on the vehicle type and your exact address. Send your trip on WhatsApp and we confirm a fixed price before the ride.",
        },
        {
          q: "How long is the drive from Casablanca airport to Rabat?",
          a: "Sources put it at roughly 105 to 120 km and about one and a quarter to one and a half hours by motorway, longer in heavy traffic. We give you the expected time when you book.",
        },
        {
          q: "Can I take the train from Casablanca airport to Rabat?",
          a: "Yes, the airport has its own station, but you usually change trains and then need a taxi from Rabat station. Timetables changed in 2026 because of rail works; check current times on the ONCF website.",
        },
        {
          q: "Where do I meet the driver at Casablanca airport?",
          topic: "meeting",
          a: "You come out into the public arrivals area after baggage claim. We confirm the exact meeting point and the driver's contact on WhatsApp before you land.",
        },
        {
          q: "Can I book the return trip to the airport too?",
          topic: "return",
          a: "Yes. The trip from Rabat to Casablanca airport has its own page (use the Reverse trip switch), or ask for both trips in the same WhatsApp message.",
        },
        {
          q: "How do I book?",
          a: "Send your trip on WhatsApp or call us: date and time, flight number, address, number of passengers, luggage and the vehicle type you want (sedan or SUV, minivan or van). We confirm the vehicle type and the price before the ride.",
        },
      ],
    },
    fr: {
      title: "Taxi aéroport Casablanca – Rabat : transfert privé | Atlas Bay",
      description:
        "Transfert privé de l'aéroport Mohammed V de Casablanca (CMN) à votre hôtel, appartement ou adresse en médina à Rabat : environ 105 à 120 km d'autoroute.",
      h1: "Transfert de l'aéroport de Casablanca à Rabat",
      answer:
        "Selon l'ONDA, l'aéroport Mohammed V (CMN) se trouve à environ 30 km au sud de Casablanca : pour rejoindre Rabat, on contourne Casablanca puis on remonte la côte. Le transfert privé vous prend en charge aux arrivées et vous conduit à votre hôtel ou à votre adresse à Rabat, ou au point accessible le plus proche pour la médina. Les sources indiquent environ 105 à 120 km, soit une heure et quart à une heure et demie de route, davantage en cas de bouchons. Le prix dépend du type de véhicule ; nous vous le confirmons avant le trajet.",
      sections: [
        {
          heading: "La route de l'aéroport à Rabat",
          paragraphs: [
            "Le trajet emprunte des autoroutes à péage : d'abord autour de Casablanca, puis le long de la côte jusqu'à Rabat. Aux heures de pointe, la circulation autour de Casablanca et aux entrées de Rabat peut rallonger le trajet ; nous vous indiquons la durée prévue à la réservation. Nous vous précisons si les péages sont inclus en confirmant le prix.",
            "Le chauffeur vous dépose à l'entrée de l'hôtel ou devant votre immeuble. Pour un appartement, indiquez l'adresse complète et un numéro de contact dans la réservation.",
          ],
        },
        {
          heading: "Train, car ou transfert privé ?",
          paragraphs: [
            "L'aéroport Mohammed V est le seul aéroport marocain doté de sa propre gare. Les trains de l'ONCF partent de là vers Casablanca ; pour Rabat, il faut en général changer, puis prendre un taxi de la gare jusqu'à votre adresse. L'ONCF a modifié ses horaires en 2026 en raison de travaux : vérifiez les horaires du jour sur le site de l'ONCF. Les cars comme ceux de la CTM partent de leurs propres gares en ville, pas de l'aéroport.",
          ],
          list: [
            "Le train coûte moins cher par personne et convient avec peu de bagages et une arrivée de jour.",
            "La voiture privée va de porte à porte, sans changement : idéale pour une famille, un groupe, beaucoup de bagages ou une arrivée tardive.",
          ],
        },
        {
          heading: "Loger dans la médina de Rabat ou près de la Kasbah",
          paragraphs: [
            "Les ruelles de la médina et de la Kasbah des Oudayas sont trop étroites pour les voitures. Le chauffeur s'arrête au point le plus proche accessible en voiture ; demandez à votre maison d'hôtes où les voitures déposent les clients et indiquez son numéro dans la réservation.",
          ],
        },
        {
          heading: "Le retour vers l'aéroport",
          paragraphs: [
            "Le trajet de Rabat à l'aéroport de Casablanca a sa propre page (bouton « Trajet inverse »), ou demandez les deux trajets dans le même message WhatsApp.",
          ],
        },
      ],
      faq: [
        {
          q: "Quel est le prix d'un taxi de l'aéroport de Casablanca à Rabat ?",
          topic: "cost",
          a: "Le prix dépend du type de véhicule et de votre adresse exacte. Envoyez votre trajet sur WhatsApp : nous vous confirmons un prix fixe avant le trajet.",
        },
        {
          q: "Combien de temps de l'aéroport de Casablanca à Rabat ?",
          a: "Les sources indiquent environ 105 à 120 km, soit une heure et quart à une heure et demie par l'autoroute, davantage en cas de bouchons. Nous vous indiquons la durée prévue à la réservation.",
        },
        {
          q: "Peut-on prendre le train de l'aéroport de Casablanca à Rabat ?",
          a: "Oui, l'aéroport a sa propre gare, mais il faut en général changer de train puis prendre un taxi depuis la gare de Rabat. Les horaires ont changé en 2026 à cause des travaux : vérifiez-les sur le site de l'ONCF.",
        },
        {
          q: "Où retrouver le chauffeur à l'aéroport de Casablanca ?",
          topic: "meeting",
          a: "Vous sortez dans la zone publique des arrivées après les bagages. Nous vous confirmons le point de rencontre exact et le contact du chauffeur sur WhatsApp avant votre atterrissage.",
        },
        {
          q: "Puis-je aussi réserver le retour vers l'aéroport ?",
          topic: "return",
          a: "Oui. Le trajet de Rabat à l'aéroport de Casablanca a sa propre page (bouton « Trajet inverse »), ou demandez les deux trajets dans le même message WhatsApp.",
        },
        {
          q: "Comment réserver ?",
          a: "Envoyez votre trajet sur WhatsApp ou appelez-nous : date et heure, numéro de vol, adresse, nombre de passagers, bagages et type de véhicule souhaité (berline ou SUV, minivan ou van). Nous vous confirmons le type de véhicule et le prix avant le trajet.",
        },
      ],
    },
  },

  "rabat-cmn": {
    en: {
      title: "Rabat to Casablanca Airport (CMN) Taxi & Transfer | Atlas Bay",
      description:
        "Private transfer from your Rabat hotel or address to Casablanca Mohammed V Airport (CMN): about 105–120 km by motorway, pickup time set for your flight.",
      h1: "Rabat to Casablanca airport transfer",
      answer:
        "A private transfer from Rabat to Casablanca Mohammed V Airport (CMN) is a car booked in advance for your group only. The driver collects you at your hotel or address in Rabat, or at the nearest car-accessible point if you stay in the medina, and drives south by motorway to the airport, about 30 km south of Casablanca according to ONDA. Sources put the drive at roughly 105 to 120 km and about one and a quarter to one and a half hours, so leave a wide margin for traffic. The price depends on the vehicle type; we confirm it before the ride.",
      sections: [
        {
          heading: "Choosing your pickup time",
          paragraphs: [
            "Add the drive, possible traffic around Rabat and Casablanca, and the check-in time your airline asks for; most travelers plan to reach the airport two to three hours before an international departure. We agree the pickup time with you when you book.",
            "We tell you whether motorway tolls are included when we confirm the price.",
          ],
        },
        {
          heading: "Pickup from the medina or the Kasbah",
          paragraphs: [
            "Cars cannot enter the lanes of the Rabat medina or the Kasbah of the Udayas. The driver waits at the nearest point a car can reach; ask your guesthouse which gate or street to use and put its phone number in your booking.",
          ],
        },
        {
          heading: "Train, bus or private transfer?",
          paragraphs: [
            "By rail, you take an ONCF train from Rabat towards Casablanca and usually change for the airport train, so allow for the connection with your luggage. ONCF changed its timetables in 2026 because of rail works; check current times on the ONCF website. Intercity coaches such as CTM serve Casablanca from their own stations, not the airport.",
          ],
          list: [
            "The train costs less per person and suits light luggage and daytime flights.",
            "A private car goes door to door with no change: better for families, groups, heavy luggage and early-morning flights.",
          ],
        },
      ],
      faq: [
        {
          q: "How much is a taxi from Rabat to Casablanca airport?",
          topic: "cost",
          a: "The price depends on the vehicle type and your exact address. Send your trip on WhatsApp and we confirm a fixed price before the ride.",
        },
        {
          q: "How long does it take to get from Rabat to Casablanca airport?",
          a: "Sources put the drive at roughly 105 to 120 km and about one and a quarter to one and a half hours, longer at rush hour. We give you the expected time when you book.",
        },
        {
          q: "When will the driver pick me up?",
          topic: "meeting",
          a: "You give us your flight time when you book, and we agree the pickup time and the exact pickup point with you, leaving a margin for traffic and check-in.",
        },
        {
          q: "Is there a direct train from Rabat to Casablanca airport?",
          a: "Usually you change in Casablanca for the airport train. Timetables changed in 2026 because of rail works; check current times on the ONCF website.",
        },
        {
          q: "Can I book the trip from the airport to Rabat too?",
          topic: "return",
          a: "Yes. The arrival trip has its own page (use the Reverse trip switch), or ask for both trips in the same WhatsApp message.",
        },
        {
          q: "How do I book?",
          a: "Send your trip on WhatsApp or call us: date and time, flight number, address, number of passengers, luggage and the vehicle type you want (sedan or SUV, minivan or van). We confirm the vehicle type and the price before the ride.",
        },
      ],
    },
    fr: {
      title: "Transfert Rabat – aéroport de Casablanca (CMN) | Atlas Bay",
      description:
        "Transfert privé de votre hôtel ou adresse à Rabat vers l'aéroport Mohammed V de Casablanca (CMN) : 105 à 120 km d'autoroute, départ calé sur votre vol.",
      h1: "Transfert de Rabat à l'aéroport de Casablanca",
      answer:
        "Un transfert privé de Rabat vers l'aéroport Mohammed V de Casablanca (CMN), c'est une voiture réservée à l'avance pour votre seul groupe. Le chauffeur vous prend à votre hôtel ou à votre adresse à Rabat, ou au point accessible le plus proche si vous logez dans la médina, puis descend par l'autoroute jusqu'à l'aéroport, situé à environ 30 km au sud de Casablanca selon l'ONDA. Les sources indiquent environ 105 à 120 km, soit une heure et quart à une heure et demie de route : prévoyez une bonne marge. Le prix dépend du type de véhicule ; nous vous le confirmons avant le trajet.",
      sections: [
        {
          heading: "Choisir l'heure de départ",
          paragraphs: [
            "Additionnez la route, la circulation possible autour de Rabat et de Casablanca et le délai d'enregistrement de votre compagnie ; pour un vol international, on prévoit souvent d'arriver deux à trois heures avant le départ. Nous convenons avec vous de l'heure de prise en charge à la réservation.",
            "Nous vous précisons si les péages sont inclus en confirmant le prix.",
          ],
        },
        {
          heading: "Départ depuis la médina ou la Kasbah",
          paragraphs: [
            "Les voitures n'entrent pas dans les ruelles de la médina de Rabat ni de la Kasbah des Oudayas. Le chauffeur vous attend au point le plus proche accessible en voiture ; demandez à votre maison d'hôtes quelle porte ou quelle rue indiquer, et notez son numéro dans la réservation.",
          ],
        },
        {
          heading: "Train, car ou transfert privé ?",
          paragraphs: [
            "En train, on prend un train de l'ONCF de Rabat vers Casablanca puis, en général, la navette ferroviaire de l'aéroport : prévoyez la correspondance avec vos bagages. L'ONCF a modifié ses horaires en 2026 en raison de travaux ; vérifiez les horaires du jour sur son site. Les cars comme ceux de la CTM desservent Casablanca depuis leurs propres gares, pas l'aéroport.",
          ],
          list: [
            "Le train coûte moins cher par personne et convient avec peu de bagages et un vol en journée.",
            "La voiture privée va de porte à porte, sans changement : idéale pour une famille, un groupe, beaucoup de bagages ou un vol très matinal.",
          ],
        },
      ],
      faq: [
        {
          q: "Quel est le prix d'un taxi de Rabat à l'aéroport de Casablanca ?",
          topic: "cost",
          a: "Le prix dépend du type de véhicule et de votre adresse exacte. Envoyez votre trajet sur WhatsApp : nous vous confirmons un prix fixe avant le trajet.",
        },
        {
          q: "Combien de temps de Rabat à l'aéroport de Casablanca ?",
          a: "Les sources indiquent environ 105 à 120 km, soit une heure et quart à une heure et demie de route, davantage aux heures de pointe. Nous vous indiquons la durée prévue à la réservation.",
        },
        {
          q: "À quelle heure le chauffeur vient-il me chercher ?",
          topic: "meeting",
          a: "Vous nous donnez l'heure de votre vol à la réservation, et nous convenons avec vous de l'heure et du lieu exact de prise en charge, avec une marge pour la circulation et l'enregistrement.",
        },
        {
          q: "Y a-t-il un train direct de Rabat à l'aéroport de Casablanca ?",
          a: "En général, il faut changer à Casablanca pour la navette ferroviaire de l'aéroport. Les horaires ont changé en 2026 à cause des travaux : vérifiez-les sur le site de l'ONCF.",
        },
        {
          q: "Puis-je aussi réserver le trajet de l'aéroport à Rabat ?",
          topic: "return",
          a: "Oui. Le trajet d'arrivée a sa propre page (bouton « Trajet inverse »), ou demandez les deux trajets dans le même message WhatsApp.",
        },
        {
          q: "Comment réserver ?",
          a: "Envoyez votre trajet sur WhatsApp ou appelez-nous : date et heure, numéro de vol, adresse, nombre de passagers, bagages et type de véhicule souhaité (berline ou SUV, minivan ou van). Nous vous confirmons le type de véhicule et le prix avant le trajet.",
        },
      ],
    },
  },

  "rba-casablanca": {
    en: {
      title: "Rabat Airport to Casablanca Taxi & Private Transfer | Atlas Bay",
      description:
        "Private transfer from Rabat-Salé Airport (RBA) to your Casablanca hotel or address: roughly 95–115 km by motorway, door to door, no taxi-and-train change.",
      h1: "Rabat airport to Casablanca transfer",
      answer:
        "Rabat-Salé Airport (RBA) is in Salé, about 10 km north-east of central Rabat, and Casablanca lies further south down the coast. A private transfer collects you in the arrivals area and drives you by motorway to your hotel or address in Casablanca. Sources put the drive at roughly 95 to 115 km and about one hour and ten minutes to one and a half hours, depending on traffic and where you stay in Casablanca. The price depends on the vehicle type; we confirm it before the ride.",
      sections: [
        {
          heading: "The drive to Casablanca",
          paragraphs: [
            "From the airport the route skirts Rabat and follows the toll motorway south along the coast to Casablanca. Casablanca traffic can be heavy at rush hour, so the last few kilometres often take longest; we give you the expected time when you book. We tell you whether tolls are included when we confirm the price.",
            "Drop-off is at your hotel entrance or your building. For a flat, give the full address and a contact number in your booking.",
          ],
        },
        {
          heading: "Train, bus or private transfer?",
          paragraphs: [
            "There is no train at Rabat-Salé Airport: you first need a taxi, or the airport bus, to a station in Rabat or Salé, then an ONCF train to Casablanca, then another taxi to your address. ONCF changed its timetables in 2026 because of rail works, so check current times on the ONCF website. Intercity coaches such as CTM also leave from city stations, not from the airport.",
          ],
          list: [
            "The train costs less per person and suits light luggage and daytime arrivals.",
            "A private car goes door to door in one ride: better for families, groups, heavy luggage and late arrivals.",
          ],
        },
        {
          heading: "Going back to the airport",
          paragraphs: [
            "The trip from Casablanca to Rabat airport has its own page (use the Reverse trip switch), or ask for both trips in the same WhatsApp message.",
          ],
        },
      ],
      faq: [
        {
          q: "How much is a taxi from Rabat airport to Casablanca?",
          topic: "cost",
          a: "The price depends on the vehicle type and your exact address. Send your trip on WhatsApp and we confirm a fixed price before the ride.",
        },
        {
          q: "How long is the drive from Rabat airport to Casablanca?",
          a: "Sources put it at roughly 95 to 115 km and about one hour and ten minutes to one and a half hours, depending on traffic and your address in Casablanca. We give you the expected time when you book.",
        },
        {
          q: "Can I take the train from Rabat airport to Casablanca?",
          a: "Not directly: you need a taxi, or the airport bus, to a station in Rabat or Salé first, then an ONCF train to Casablanca. Timetables changed in 2026 because of rail works; check current times on the ONCF website.",
        },
        {
          q: "Where do I meet the driver at Rabat airport?",
          topic: "meeting",
          a: "You come out into the public arrivals area after baggage claim. We confirm the exact meeting point and the driver's contact on WhatsApp before you land.",
        },
        {
          q: "Can I book the trip back to Rabat airport?",
          topic: "return",
          a: "Yes. The reverse trip has its own page (use the Reverse trip switch), or ask for both trips in the same WhatsApp message.",
        },
        {
          q: "How do I book?",
          a: "Send your trip on WhatsApp or call us: date and time, flight number, address, number of passengers, luggage and the vehicle type you want (sedan or SUV, minivan or van). We confirm the vehicle type and the price before the ride.",
        },
      ],
    },
    fr: {
      title: "Taxi aéroport Rabat – Casablanca : transfert privé | Atlas Bay",
      description:
        "Transfert privé de l'aéroport de Rabat-Salé (RBA) à votre hôtel ou adresse à Casablanca : environ 95 à 115 km d'autoroute, de porte à porte, sans changement.",
      h1: "Transfert de l'aéroport de Rabat à Casablanca",
      answer:
        "L'aéroport de Rabat-Salé (RBA) se trouve à Salé, à environ 10 km au nord-est du centre de Rabat ; Casablanca est plus au sud, le long de la côte. Le transfert privé vous prend en charge aux arrivées et vous conduit par l'autoroute à votre hôtel ou à votre adresse à Casablanca. Les sources indiquent environ 95 à 115 km, soit une heure dix à une heure et demie de route, selon la circulation et votre quartier. Le prix dépend du type de véhicule ; nous vous le confirmons avant le trajet.",
      sections: [
        {
          heading: "La route jusqu'à Casablanca",
          paragraphs: [
            "Depuis l'aéroport, on contourne Rabat puis on suit l'autoroute à péage vers le sud jusqu'à Casablanca. Aux heures de pointe, les derniers kilomètres dans Casablanca sont souvent les plus lents ; nous vous indiquons la durée prévue à la réservation. Nous vous précisons si les péages sont inclus en confirmant le prix.",
            "Le chauffeur vous dépose à l'entrée de l'hôtel ou devant votre immeuble. Pour un appartement, indiquez l'adresse complète et un numéro de contact dans la réservation.",
          ],
        },
        {
          heading: "Train, car ou transfert privé ?",
          paragraphs: [
            "Il n'y a pas de gare à l'aéroport de Rabat-Salé : il faut d'abord un taxi, ou le bus de l'aéroport, jusqu'à une gare de Rabat ou de Salé, puis un train de l'ONCF jusqu'à Casablanca, puis un autre taxi. L'ONCF a modifié ses horaires en 2026 en raison de travaux : vérifiez les horaires du jour sur son site. Les cars comme ceux de la CTM partent eux aussi de gares routières en ville, pas de l'aéroport.",
          ],
          list: [
            "Le train coûte moins cher par personne et convient avec peu de bagages et une arrivée de jour.",
            "La voiture privée vous conduit de porte à porte en un seul trajet : idéale pour une famille, un groupe, beaucoup de bagages ou une arrivée tardive.",
          ],
        },
        {
          heading: "Le retour vers l'aéroport",
          paragraphs: [
            "Le trajet de Casablanca à l'aéroport de Rabat a sa propre page (bouton « Trajet inverse »), ou demandez les deux trajets dans le même message WhatsApp.",
          ],
        },
      ],
      faq: [
        {
          q: "Quel est le prix d'un taxi de l'aéroport de Rabat à Casablanca ?",
          topic: "cost",
          a: "Le prix dépend du type de véhicule et de votre adresse exacte. Envoyez votre trajet sur WhatsApp : nous vous confirmons un prix fixe avant le trajet.",
        },
        {
          q: "Combien de temps de l'aéroport de Rabat à Casablanca ?",
          a: "Les sources indiquent environ 95 à 115 km, soit une heure dix à une heure et demie de route selon la circulation et votre adresse à Casablanca. Nous vous indiquons la durée prévue à la réservation.",
        },
        {
          q: "Peut-on aller en train de l'aéroport de Rabat à Casablanca ?",
          a: "Pas directement : il faut d'abord un taxi, ou le bus de l'aéroport, jusqu'à une gare de Rabat ou de Salé, puis un train de l'ONCF. Les horaires ont changé en 2026 à cause des travaux : vérifiez-les sur le site de l'ONCF.",
        },
        {
          q: "Où retrouver le chauffeur à l'aéroport de Rabat ?",
          topic: "meeting",
          a: "Vous sortez dans la zone publique des arrivées après les bagages. Nous vous confirmons le point de rencontre exact et le contact du chauffeur sur WhatsApp avant votre atterrissage.",
        },
        {
          q: "Puis-je réserver le retour vers l'aéroport de Rabat ?",
          topic: "return",
          a: "Oui. Le trajet inverse a sa propre page (bouton « Trajet inverse »), ou demandez les deux trajets dans le même message WhatsApp.",
        },
        {
          q: "Comment réserver ?",
          a: "Envoyez votre trajet sur WhatsApp ou appelez-nous : date et heure, numéro de vol, adresse, nombre de passagers, bagages et type de véhicule souhaité (berline ou SUV, minivan ou van). Nous vous confirmons le type de véhicule et le prix avant le trajet.",
        },
      ],
    },
  },

  "rak-rabat": {
    en: {
      title: "Marrakech Airport to Rabat Private Transfer | Atlas Bay",
      description:
        "Private transfer from Marrakech Menara Airport (RAK) to your Rabat hotel or address: roughly 320–345 km by motorway via Casablanca, one car, no changes.",
      h1: "Marrakech airport to Rabat transfer",
      answer:
        "Marrakech Menara Airport (RAK) is about 3.5 km from the centre of Marrakech, and Rabat is a long motorway drive north via Casablanca. A private transfer collects you in the arrivals area and drives you to your hotel or address in Rabat, or to the nearest car-accessible point for the medina. Sources put the drive at roughly 320 to 345 km and about three and a quarter to four hours, depending on traffic around Casablanca and Rabat. The price depends on the vehicle type; we confirm it before the ride.",
      sections: [
        {
          heading: "A long-distance road transfer",
          paragraphs: [
            "The route follows toll motorways north from Marrakech to Casablanca, then up the coast to Rabat. Traffic around Casablanca is the main variable; we give you the expected time when you book. We tell you whether tolls are included when we confirm the price.",
            "If you want a break on the way, ask when you book. We confirm whether a stop is possible, and any extra cost, before the ride.",
          ],
        },
        {
          heading: "Train, bus or private transfer?",
          paragraphs: [
            "There is no train at Marrakech airport. By rail, you take a taxi to Marrakech station, then an ONCF train to Rabat, sometimes with a change, then a taxi to your address. ONCF changed its timetables in 2026 because of rail works, so check current times on the ONCF website. Coach companies such as CTM also run between the two cities from their own stations.",
          ],
          list: [
            "The train costs less per person and suits light luggage and daytime arrivals.",
            "A private car goes door to door with no change: better for families, groups, heavy luggage and late arrivals.",
          ],
        },
        {
          heading: "Arriving in the Rabat medina",
          paragraphs: [
            "Lanes in the Rabat medina and the Kasbah of the Udayas are too narrow for cars. The driver stops at the nearest point a car can reach; ask your guesthouse where cars drop guests and put its phone number in your booking.",
          ],
        },
        {
          heading: "The trip back to Marrakech airport",
          paragraphs: [
            "The reverse trip has its own page (use the Reverse trip switch), or ask for both trips in the same WhatsApp message.",
          ],
        },
      ],
      faq: [
        {
          q: "How much is a transfer from Marrakech airport to Rabat?",
          topic: "cost",
          a: "The price depends on the vehicle type and your exact address. Send your trip on WhatsApp and we confirm a fixed price before the ride.",
        },
        {
          q: "How long is the drive from Marrakech airport to Rabat?",
          a: "Sources put it at roughly 320 to 345 km and about three and a quarter to four hours by motorway, depending on traffic. We give you the expected time when you book.",
        },
        {
          q: "Is there a train from Marrakech airport to Rabat?",
          a: "Not from the airport. You need a taxi to Marrakech station first, then an ONCF train to Rabat. Timetables changed in 2026 because of rail works; check current times on the ONCF website.",
        },
        {
          q: "Where do I meet the driver at Marrakech airport?",
          topic: "meeting",
          a: "You come out into the public arrivals area after baggage claim. We confirm the exact meeting point and the driver's contact on WhatsApp before you land.",
        },
        {
          q: "Can I book the trip back to Marrakech airport?",
          topic: "return",
          a: "Yes. The reverse trip has its own page (use the Reverse trip switch), or ask for both trips in the same WhatsApp message.",
        },
        {
          q: "How do I book?",
          a: "Send your trip on WhatsApp or call us: date and time, flight number, address, number of passengers, luggage and the vehicle type you want (sedan or SUV, minivan or van). We confirm the vehicle type and the price before the ride.",
        },
      ],
    },
    fr: {
      title: "Transfert aéroport Marrakech – Rabat : taxi privé | Atlas Bay",
      description:
        "Transfert privé de l'aéroport de Marrakech-Ménara (RAK) à votre hôtel ou adresse à Rabat : environ 320 à 345 km d'autoroute via Casablanca, sans changement.",
      h1: "Transfert de l'aéroport de Marrakech à Rabat",
      answer:
        "L'aéroport de Marrakech-Ménara (RAK) se trouve à environ 3,5 km du centre de Marrakech, et Rabat est à plusieurs heures d'autoroute plus au nord, via Casablanca. Le transfert privé vous prend en charge aux arrivées et vous conduit à votre hôtel ou à votre adresse à Rabat, ou au point accessible le plus proche pour la médina. Les sources indiquent environ 320 à 345 km, soit trois heures et quart à quatre heures de route selon la circulation autour de Casablanca et de Rabat. Le prix dépend du type de véhicule ; nous vous le confirmons avant le trajet.",
      sections: [
        {
          heading: "Un transfert routier longue distance",
          paragraphs: [
            "Le trajet suit l'autoroute à péage de Marrakech à Casablanca, puis la côte jusqu'à Rabat. La circulation autour de Casablanca est la principale inconnue ; nous vous indiquons la durée prévue à la réservation. Nous vous précisons si les péages sont inclus en confirmant le prix.",
            "Si vous souhaitez une pause en route, demandez-le à la réservation. Nous vous confirmons avant le trajet si l'arrêt est possible, et à quel prix.",
          ],
        },
        {
          heading: "Train, car ou transfert privé ?",
          paragraphs: [
            "Il n'y a pas de gare à l'aéroport de Marrakech. En train, il faut un taxi jusqu'à la gare de Marrakech, un train de l'ONCF vers Rabat, parfois avec un changement, puis un taxi jusqu'à votre adresse. L'ONCF a modifié ses horaires en 2026 en raison de travaux : vérifiez les horaires du jour sur son site. Des compagnies de cars comme la CTM relient aussi les deux villes depuis leurs propres gares.",
          ],
          list: [
            "Le train coûte moins cher par personne et convient avec peu de bagages et une arrivée de jour.",
            "La voiture privée va de porte à porte, sans changement : idéale pour une famille, un groupe, beaucoup de bagages ou une arrivée tardive.",
          ],
        },
        {
          heading: "Arriver dans la médina de Rabat",
          paragraphs: [
            "Les ruelles de la médina et de la Kasbah des Oudayas sont trop étroites pour les voitures. Le chauffeur s'arrête au point le plus proche accessible en voiture ; demandez à votre maison d'hôtes où les voitures déposent les clients et indiquez son numéro dans la réservation.",
          ],
        },
        {
          heading: "Le retour vers l'aéroport de Marrakech",
          paragraphs: [
            "Le trajet inverse a sa propre page (bouton « Trajet inverse »), ou demandez les deux trajets dans le même message WhatsApp.",
          ],
        },
      ],
      faq: [
        {
          q: "Quel est le prix d'un transfert de l'aéroport de Marrakech à Rabat ?",
          topic: "cost",
          a: "Le prix dépend du type de véhicule et de votre adresse exacte. Envoyez votre trajet sur WhatsApp : nous vous confirmons un prix fixe avant le trajet.",
        },
        {
          q: "Combien de temps de l'aéroport de Marrakech à Rabat ?",
          a: "Les sources indiquent environ 320 à 345 km, soit trois heures et quart à quatre heures d'autoroute selon la circulation. Nous vous indiquons la durée prévue à la réservation.",
        },
        {
          q: "Y a-t-il un train de l'aéroport de Marrakech à Rabat ?",
          a: "Pas depuis l'aéroport. Il faut d'abord un taxi jusqu'à la gare de Marrakech, puis un train de l'ONCF vers Rabat. Les horaires ont changé en 2026 à cause des travaux : vérifiez-les sur le site de l'ONCF.",
        },
        {
          q: "Où retrouver le chauffeur à l'aéroport de Marrakech ?",
          topic: "meeting",
          a: "Vous sortez dans la zone publique des arrivées après les bagages. Nous vous confirmons le point de rencontre exact et le contact du chauffeur sur WhatsApp avant votre atterrissage.",
        },
        {
          q: "Puis-je réserver le retour vers l'aéroport de Marrakech ?",
          topic: "return",
          a: "Oui. Le trajet inverse a sa propre page (bouton « Trajet inverse »), ou demandez les deux trajets dans le même message WhatsApp.",
        },
        {
          q: "Comment réserver ?",
          a: "Envoyez votre trajet sur WhatsApp ou appelez-nous : date et heure, numéro de vol, adresse, nombre de passagers, bagages et type de véhicule souhaité (berline ou SUV, minivan ou van). Nous vous confirmons le type de véhicule et le prix avant le trajet.",
        },
      ],
    },
  },

  "rba-tangier": {
    en: {
      title: "Rabat Airport to Tangier Private Transfer | Atlas Bay",
      description:
        "Private transfer from Rabat-Salé Airport (RBA) to your Tangier hotel, riad or address: roughly 240–255 km by coastal motorway, door to door, no changes.",
      h1: "Rabat airport to Tangier transfer",
      answer:
        "Rabat-Salé Airport (RBA) is in Salé, about 10 km north-east of central Rabat, and Tangier lies at the northern tip of the Atlantic coast. A private transfer collects you in the arrivals area and drives you north by motorway to your hotel or address in Tangier, or to the nearest car-accessible point for a medina riad. Sources put the drive at roughly 240 to 255 km and about two and three-quarter to three and a quarter hours. The price depends on the vehicle type; we confirm it before the ride.",
      sections: [
        {
          heading: "The drive north to Tangier",
          paragraphs: [
            "The route follows the toll motorway north along the Atlantic coast, past Kenitra, Larache and Asilah, to Tangier. Traffic is usually lighter than around Casablanca, but the city approaches can slow down at peak times; we give you the expected time when you book. We tell you whether tolls are included when we confirm the price.",
            "If you want a stop on the way, for example in Asilah, ask when you book. We confirm whether a stop is possible, and any extra cost, before the ride.",
          ],
        },
        {
          heading: "Al Boraq train, bus or private transfer?",
          paragraphs: [
            "The Al Boraq high-speed line links Rabat and Tangier, but there is no train at Rabat-Salé Airport: you first need a taxi, or the airport bus, to Rabat-Agdal station, the Al Boraq stop in Rabat, then a taxi from Tanger Ville station to your address. ONCF changed its timetables in 2026 because of rail works, so check current times on the ONCF website. Coach companies such as CTM also run between the two cities from their own stations.",
          ],
          list: [
            "The train costs less per person and suits light luggage and daytime arrivals.",
            "A private car goes door to door in one ride: better for families, groups, heavy luggage and late arrivals.",
          ],
        },
        {
          heading: "Arriving at a riad in the Tangier medina",
          paragraphs: [
            "The Tangier medina and Kasbah are a maze of steep, narrow lanes that cars cannot use. The driver stops at the nearest point a car can reach; ask your riad where cars drop guests and whether someone can help with luggage, and put its phone number in your booking.",
          ],
        },
        {
          heading: "The trip back to Rabat airport",
          paragraphs: [
            "The reverse trip has its own page (use the Reverse trip switch), or ask for both trips in the same WhatsApp message.",
          ],
        },
      ],
      faq: [
        {
          q: "How much is a transfer from Rabat airport to Tangier?",
          topic: "cost",
          a: "The price depends on the vehicle type and your exact address. Send your trip on WhatsApp and we confirm a fixed price before the ride.",
        },
        {
          q: "How far is Tangier from Rabat airport, and how long is the drive?",
          a: "Sources put it at roughly 240 to 255 km and about two and three-quarter to three and a quarter hours by motorway. We give you the expected time when you book.",
        },
        {
          q: "Can I take the Al Boraq train from Rabat airport to Tangier?",
          a: "Not from the airport itself: you need a taxi, or the airport bus, to Rabat-Agdal station first, then a taxi from Tanger Ville station. Timetables changed in 2026 because of rail works; check current times on the ONCF website.",
        },
        {
          q: "Where do I meet the driver at Rabat airport?",
          topic: "meeting",
          a: "You come out into the public arrivals area after baggage claim. We confirm the exact meeting point and the driver's contact on WhatsApp before you land.",
        },
        {
          q: "Can I book the trip back to Rabat airport?",
          topic: "return",
          a: "Yes. The reverse trip has its own page (use the Reverse trip switch), or ask for both trips in the same WhatsApp message.",
        },
        {
          q: "How do I book?",
          a: "Send your trip on WhatsApp or call us: date and time, flight number, address, number of passengers, luggage and the vehicle type you want (sedan or SUV, minivan or van). We confirm the vehicle type and the price before the ride.",
        },
      ],
    },
    fr: {
      title: "Transfert aéroport Rabat – Tanger : taxi privé | Atlas Bay",
      description:
        "Transfert privé de l'aéroport de Rabat-Salé (RBA) à votre hôtel, riad ou adresse à Tanger : environ 240 à 255 km d'autoroute côtière, sans changement.",
      h1: "Transfert de l'aéroport de Rabat à Tanger",
      answer:
        "L'aéroport de Rabat-Salé (RBA) se trouve à Salé, à environ 10 km au nord-est du centre de Rabat, et Tanger est tout au nord de la côte atlantique. Le transfert privé vous prend en charge aux arrivées et vous conduit par l'autoroute à votre hôtel ou à votre adresse à Tanger, ou au point accessible le plus proche pour un riad de la médina. Les sources indiquent une distance d'environ 240 à 255 km, soit deux heures trois quarts à trois heures et quart de route. Le prix dépend du type de véhicule ; nous vous le confirmons avant le trajet.",
      sections: [
        {
          heading: "La route vers Tanger",
          paragraphs: [
            "Le trajet suit l'autoroute à péage vers le nord le long de la côte atlantique, en passant par Kénitra, Larache et Asilah. La circulation est en général plus fluide qu'autour de Casablanca, mais les entrées de ville peuvent ralentir aux heures de pointe ; nous vous indiquons la durée prévue à la réservation. Nous vous précisons si les péages sont inclus en confirmant le prix.",
            "Si vous souhaitez une pause, par exemple à Asilah, demandez-le à la réservation. Nous vous confirmons avant le trajet si l'arrêt est possible, et à quel prix.",
          ],
        },
        {
          heading: "Al Boraq, car ou transfert privé ?",
          paragraphs: [
            "La ligne à grande vitesse Al Boraq relie Rabat et Tanger, mais il n'y a pas de gare à l'aéroport de Rabat-Salé : il faut un taxi, ou le bus de l'aéroport, jusqu'à la gare de Rabat-Agdal, où s'arrête Al Boraq, puis un taxi depuis la gare de Tanger Ville. L'ONCF a modifié ses horaires en 2026 en raison de travaux : vérifiez les horaires du jour sur son site. Des compagnies de cars comme la CTM relient aussi les deux villes depuis leurs propres gares.",
          ],
          list: [
            "Le train coûte moins cher par personne et convient avec peu de bagages et une arrivée de jour.",
            "La voiture privée vous conduit de porte à porte en un seul trajet : idéale pour une famille, un groupe, beaucoup de bagages ou une arrivée tardive.",
          ],
        },
        {
          heading: "Arriver à un riad dans la médina de Tanger",
          paragraphs: [
            "La médina et la Kasbah de Tanger forment un dédale de ruelles étroites et pentues, inaccessibles en voiture. Le chauffeur s'arrête au point le plus proche accessible en voiture ; demandez à votre riad où les voitures déposent les clients et si quelqu'un peut aider pour les bagages, et indiquez son numéro dans la réservation.",
          ],
        },
        {
          heading: "Le retour vers l'aéroport de Rabat",
          paragraphs: [
            "Le trajet inverse a sa propre page (bouton « Trajet inverse »), ou demandez les deux trajets dans le même message WhatsApp.",
          ],
        },
      ],
      faq: [
        {
          q: "Quel est le prix d'un transfert de l'aéroport de Rabat à Tanger ?",
          topic: "cost",
          a: "Le prix dépend du type de véhicule et de votre adresse exacte. Envoyez votre trajet sur WhatsApp : nous vous confirmons un prix fixe avant le trajet.",
        },
        {
          q: "Quelle distance entre l'aéroport de Rabat et Tanger, et combien de temps ?",
          a: "Les sources indiquent environ 240 à 255 km, soit deux heures trois quarts à trois heures et quart d'autoroute. Nous vous indiquons la durée prévue à la réservation.",
        },
        {
          q: "Peut-on prendre l'Al Boraq de l'aéroport de Rabat à Tanger ?",
          a: "Pas depuis l'aéroport : il faut d'abord un taxi, ou le bus de l'aéroport, jusqu'à la gare de Rabat-Agdal, puis un taxi depuis la gare de Tanger Ville. Les horaires ont changé en 2026 à cause des travaux : vérifiez-les sur le site de l'ONCF.",
        },
        {
          q: "Où retrouver le chauffeur à l'aéroport de Rabat ?",
          topic: "meeting",
          a: "Vous sortez dans la zone publique des arrivées après les bagages. Nous vous confirmons le point de rencontre exact et le contact du chauffeur sur WhatsApp avant votre atterrissage.",
        },
        {
          q: "Puis-je réserver le retour vers l'aéroport de Rabat ?",
          topic: "return",
          a: "Oui. Le trajet inverse a sa propre page (bouton « Trajet inverse »), ou demandez les deux trajets dans le même message WhatsApp.",
        },
        {
          q: "Comment réserver ?",
          a: "Envoyez votre trajet sur WhatsApp ou appelez-nous : date et heure, numéro de vol, adresse, nombre de passagers, bagages et type de véhicule souhaité (berline ou SUV, minivan ou van). Nous vous confirmons le type de véhicule et le prix avant le trajet.",
        },
      ],
    },
  },

  "tng-rabat": {
    en: {
      title: "Tangier Airport to Rabat Private Transfer | Atlas Bay",
      description:
        "Private transfer from Tangier Ibn Battouta Airport (TNG) to your Rabat hotel or address: roughly 240–255 km by coastal motorway, one car, no train change.",
      h1: "Tangier airport to Rabat transfer",
      answer:
        "Tangier Ibn Battouta Airport (TNG) is at Boukhalef, south-west of Tangier, which puts it on the way south towards Rabat. A private transfer collects you in the arrivals area and drives you by motorway down the Atlantic coast to your hotel or address in Rabat, or to the nearest car-accessible point for the medina. Sources put the drive at roughly 240 to 255 km and about two and a half to three and a quarter hours. The price depends on the vehicle type; we confirm it before the ride.",
      sections: [
        {
          heading: "The drive south to Rabat",
          paragraphs: [
            "The route follows the toll motorway south past Asilah, Larache and Kenitra to Rabat. Traffic is usually steady until the approaches to Rabat; we give you the expected time when you book. We tell you whether tolls are included when we confirm the price.",
            "If you want a stop on the way, ask when you book. We confirm whether a stop is possible, and any extra cost, before the ride.",
          ],
        },
        {
          heading: "Al Boraq train, bus or private transfer?",
          paragraphs: [
            "The Al Boraq high-speed line links Tangier and Rabat, but there is no train at Tangier airport: you need a taxi to Tanger Ville station, then a taxi from the station in Rabat to your address. ONCF changed its timetables in 2026 because of rail works, so check current times on the ONCF website. Coach companies such as CTM also run between the two cities from their own stations.",
          ],
          list: [
            "The train costs less per person and suits light luggage and daytime arrivals.",
            "A private car goes door to door in one ride: better for families, groups, heavy luggage and late arrivals.",
          ],
        },
        {
          heading: "Staying in the Rabat medina or near the Kasbah",
          paragraphs: [
            "Lanes in the Rabat medina and the Kasbah of the Udayas are too narrow for cars. The driver stops at the nearest point a car can reach; ask your guesthouse where cars drop guests and put its phone number in your booking.",
          ],
        },
        {
          heading: "The trip back to Tangier airport",
          paragraphs: [
            "The reverse trip has its own page (use the Reverse trip switch), or ask for both trips in the same WhatsApp message.",
          ],
        },
      ],
      faq: [
        {
          q: "How much is a transfer from Tangier airport to Rabat?",
          topic: "cost",
          a: "The price depends on the vehicle type and your exact address. Send your trip on WhatsApp and we confirm a fixed price before the ride.",
        },
        {
          q: "How long is the drive from Tangier airport to Rabat?",
          a: "Sources put it at roughly 240 to 255 km and about two and a half to three and a quarter hours by motorway. We give you the expected time when you book.",
        },
        {
          q: "Can I take the train from Tangier airport to Rabat?",
          a: "Not from the airport itself: take a taxi to Tanger Ville station for the Al Boraq high-speed train, then a taxi in Rabat. Timetables changed in 2026 because of rail works; check current times on the ONCF website.",
        },
        {
          q: "Where do I meet the driver at Tangier airport?",
          topic: "meeting",
          a: "You come out into the public arrivals area after baggage claim. We confirm the exact meeting point and the driver's contact on WhatsApp before you land.",
        },
        {
          q: "Can I book the trip back to Tangier airport?",
          topic: "return",
          a: "Yes. The reverse trip has its own page (use the Reverse trip switch), or ask for both trips in the same WhatsApp message.",
        },
        {
          q: "How do I book?",
          a: "Send your trip on WhatsApp or call us: date and time, flight number, address, number of passengers, luggage and the vehicle type you want (sedan or SUV, minivan or van). We confirm the vehicle type and the price before the ride.",
        },
      ],
    },
    fr: {
      title: "Transfert aéroport Tanger – Rabat : taxi privé | Atlas Bay",
      description:
        "Transfert privé de l'aéroport Ibn Battouta de Tanger (TNG) à votre hôtel ou adresse à Rabat : environ 240 à 255 km d'autoroute côtière, sans changement.",
      h1: "Transfert de l'aéroport de Tanger à Rabat",
      answer:
        "L'aéroport Ibn Battouta de Tanger (TNG) se trouve à Boukhalef, au sud-ouest de la ville, donc déjà sur la route de Rabat. Le transfert privé vous prend en charge aux arrivées et descend la côte atlantique par l'autoroute jusqu'à votre hôtel ou votre adresse à Rabat, ou jusqu'au point accessible le plus proche pour la médina. Les sources indiquent environ 240 à 255 km, soit deux heures et demie à trois heures et quart de route. Le prix dépend du type de véhicule ; nous vous le confirmons avant le trajet.",
      sections: [
        {
          heading: "La route vers Rabat",
          paragraphs: [
            "Le trajet suit l'autoroute à péage vers le sud, en passant par Asilah, Larache et Kénitra. La circulation est en général régulière jusqu'aux abords de Rabat ; nous vous indiquons la durée prévue à la réservation. Nous vous précisons si les péages sont inclus en confirmant le prix.",
            "Si vous souhaitez une pause en route, demandez-le à la réservation. Nous vous confirmons avant le trajet si l'arrêt est possible, et à quel prix.",
          ],
        },
        {
          heading: "Al Boraq, car ou transfert privé ?",
          paragraphs: [
            "La ligne à grande vitesse Al Boraq relie Tanger et Rabat, mais il n'y a pas de gare à l'aéroport de Tanger : il faut un taxi jusqu'à la gare de Tanger Ville, puis un autre depuis la gare de Rabat. L'ONCF a modifié ses horaires en 2026 en raison de travaux : vérifiez les horaires du jour sur son site. Des compagnies de cars comme la CTM relient aussi les deux villes depuis leurs propres gares.",
          ],
          list: [
            "Le train coûte moins cher par personne et convient avec peu de bagages et une arrivée de jour.",
            "La voiture privée vous conduit de porte à porte en un seul trajet : idéale pour une famille, un groupe, beaucoup de bagages ou une arrivée tardive.",
          ],
        },
        {
          heading: "Loger dans la médina de Rabat ou près de la Kasbah",
          paragraphs: [
            "Les ruelles de la médina et de la Kasbah des Oudayas sont trop étroites pour les voitures. Le chauffeur s'arrête au point le plus proche accessible en voiture ; demandez à votre maison d'hôtes où les voitures déposent les clients et indiquez son numéro dans la réservation.",
          ],
        },
        {
          heading: "Le retour vers l'aéroport de Tanger",
          paragraphs: [
            "Le trajet inverse a sa propre page (bouton « Trajet inverse »), ou demandez les deux trajets dans le même message WhatsApp.",
          ],
        },
      ],
      faq: [
        {
          q: "Quel est le prix d'un transfert de l'aéroport de Tanger à Rabat ?",
          topic: "cost",
          a: "Le prix dépend du type de véhicule et de votre adresse exacte. Envoyez votre trajet sur WhatsApp : nous vous confirmons un prix fixe avant le trajet.",
        },
        {
          q: "Combien de temps de l'aéroport de Tanger à Rabat ?",
          a: "Les sources indiquent environ 240 à 255 km, soit deux heures et demie à trois heures et quart d'autoroute. Nous vous indiquons la durée prévue à la réservation.",
        },
        {
          q: "Peut-on prendre le train de l'aéroport de Tanger à Rabat ?",
          a: "Pas depuis l'aéroport : prenez un taxi jusqu'à la gare de Tanger Ville pour l'Al Boraq, puis un taxi à Rabat. Les horaires ont changé en 2026 à cause des travaux : vérifiez-les sur le site de l'ONCF.",
        },
        {
          q: "Où retrouver le chauffeur à l'aéroport de Tanger ?",
          topic: "meeting",
          a: "Vous sortez dans la zone publique des arrivées après les bagages. Nous vous confirmons le point de rencontre exact et le contact du chauffeur sur WhatsApp avant votre atterrissage.",
        },
        {
          q: "Puis-je réserver le retour vers l'aéroport de Tanger ?",
          topic: "return",
          a: "Oui. Le trajet inverse a sa propre page (bouton « Trajet inverse »), ou demandez les deux trajets dans le même message WhatsApp.",
        },
        {
          q: "Comment réserver ?",
          a: "Envoyez votre trajet sur WhatsApp ou appelez-nous : date et heure, numéro de vol, adresse, nombre de passagers, bagages et type de véhicule souhaité (berline ou SUV, minivan ou van). Nous vous confirmons le type de véhicule et le prix avant le trajet.",
        },
      ],
    },
  },

  "rak-agadir": {
    en: {
      title: "Marrakech Airport to Agadir Transfer & Taxi | Atlas Bay",
      description:
        "Private transfer from Marrakech Menara Airport (RAK) to your Agadir hotel or apartment: roughly 250 km by motorway, no coach change, door to door, price confirmed.",
      h1: "Marrakech airport to Agadir transfer",
      answer:
        "A private transfer from Marrakech Menara Airport (RAK) to Agadir is a car booked in advance for your group only. The driver meets you at the airport and drives you over the High Atlas to your hotel or apartment in Agadir. Sources put the drive at roughly 250 to 260 km and about two and a half to three and a half hours, depending on traffic and stops. The price depends on the vehicle type; we confirm it before the ride.",
      sections: [
        {
          heading: "The drive from Marrakech to the coast",
          paragraphs: [
            "Most of the trip follows the toll motorway south-west from Marrakech, across the western High Atlas and down to the Souss plain. Journey time depends on traffic, the weather in the mountains and where you stay in Agadir; we give you the expected time when you book. We tell you whether tolls are included when we confirm the price.",
            "If you want a break on the way, for a meal or to stretch your legs, ask when you book. We confirm whether a stop is possible, and any extra cost, before the ride.",
          ],
        },
        {
          heading: "Bus or private transfer?",
          paragraphs: [
            "There is no train to Agadir: the city has no railway station. CTM and Supratours coaches run from Marrakech to Agadir, but they leave from stations in the city, not from the airport, so you first need a taxi into Marrakech, then a taxi again from the Agadir bus station to your hotel.",
          ],
          list: [
            "The coach costs less per person and suits light luggage and daytime arrivals.",
            "A private car goes door to door with no change, which suits families, groups, heavy luggage and late arrivals.",
          ],
        },
        {
          heading: "Drop-off in Agadir",
          paragraphs: [
            "Drivers take you to the hotel entrance or reception, whether you stay on the seafront, in Founty, at the Marina or in Talborjt. For an apartment or holiday rental, put the full address and the host's phone number in your booking; some residences are gated, so the driver may stop at the main gate.",
          ],
        },
        {
          heading: "Luggage and vehicle type",
          paragraphs: [
            "Tell us how many passengers and suitcases you have so we send the right vehicle type: sedan or SUV, minivan or van. Mention golf bags, pushchairs or surfboards; tell us about boards and we confirm whether and how we can carry them. Ask for a child seat when you book; we confirm whether one is available.",
          ],
        },
        {
          heading: "The trip back to Marrakech airport",
          paragraphs: [
            "The reverse trip has its own page (use the Reverse trip switch), or ask for both trips in the same WhatsApp message.",
          ],
        },
      ],
      faq: [
        {
          q: "How much is a taxi or transfer from Marrakech airport to Agadir?",
          topic: "cost",
          a: "The price depends on the vehicle type and your exact address. Send your trip on WhatsApp and we confirm a fixed price before the ride.",
        },
        {
          q: "How long is the drive from Marrakech airport to Agadir?",
          a: "Sources put it at roughly two and a half to three and a half hours for about 250 to 260 km, depending on traffic, mountain weather and stops. We give you the expected time when you book.",
        },
        {
          q: "Is there a bus or train from Marrakech airport to Agadir?",
          a: "There is no train, as Agadir has no railway station. CTM and Supratours coaches run from stations in Marrakech, not from the airport, so you need a taxi to the station first.",
        },
        {
          q: "Where do I meet the driver at Marrakech airport?",
          topic: "meeting",
          a: "You come out into the public arrivals area after baggage claim. We confirm the exact meeting point and the driver's contact on WhatsApp before you land.",
        },
        {
          q: "Can I book the return trip to Marrakech airport too?",
          topic: "return",
          a: "The reverse trip has its own page (use the Reverse trip switch), or ask for both trips in the same WhatsApp message.",
        },
        {
          q: "How do I book?",
          a: "Send your trip on WhatsApp or call us: date, time, flight number, address, number of passengers, luggage and the vehicle type you want (sedan or SUV, minivan or van). We confirm the vehicle type and the price before the ride.",
        },
      ],
    },
    fr: {
      title: "Transfert aéroport Marrakech – Agadir : taxi privé | Atlas Bay",
      description:
        "Transfert privé de l'aéroport Marrakech Menara (RAK) à votre hôtel ou appartement à Agadir : environ 250 km d'autoroute, porte à porte, prix confirmé avant.",
      h1: "Transfert de l'aéroport de Marrakech à Agadir",
      answer:
        "Un transfert privé de l'aéroport Marrakech Menara (RAK) à Agadir, c'est une voiture réservée à l'avance pour votre seul groupe. Le chauffeur vous accueille à l'aéroport et vous conduit, par-delà le Haut Atlas, jusqu'à votre hôtel ou appartement à Agadir. Les sources indiquent environ 250 à 260 km, soit deux heures et demie à trois heures et demie de route selon la circulation et les pauses. Le prix dépend du type de véhicule ; nous vous le confirmons avant le trajet.",
      sections: [
        {
          heading: "La route de Marrakech vers la côte",
          paragraphs: [
            "L'essentiel du trajet suit l'autoroute à péage vers le sud-ouest : traversée du Haut Atlas occidental, puis descente vers la plaine du Souss. La durée dépend de la circulation, de la météo en montagne et de votre adresse à Agadir ; nous vous indiquons la durée prévue à la réservation. Nous vous précisons si les péages sont inclus en confirmant le prix.",
            "Si vous souhaitez une pause en route, pour déjeuner ou vous dégourdir les jambes, demandez-le à la réservation. Nous vous confirmons avant le trajet si l'arrêt est possible, et à quel prix.",
          ],
        },
        {
          heading: "Car ou transfert privé ?",
          paragraphs: [
            "Il n'y a pas de train pour Agadir : la ville n'a pas de gare ferroviaire. Les cars CTM et Supratours relient Marrakech à Agadir, mais ils partent de gares en ville, pas de l'aéroport : il faut d'abord un taxi jusqu'à Marrakech, puis un autre taxi de la gare routière d'Agadir à votre hôtel.",
          ],
          list: [
            "Le car coûte moins cher par personne et convient avec peu de bagages et une arrivée de jour.",
            "La voiture privée va de porte à porte, sans changement : idéale pour une famille, un groupe, beaucoup de bagages ou une arrivée tardive.",
          ],
        },
        {
          heading: "Arrivée à Agadir",
          paragraphs: [
            "Le chauffeur vous dépose à l'entrée ou à la réception de l'hôtel, que vous logiez sur le front de mer, à Founty, à la Marina ou à Talborjt. Pour un appartement ou une location de vacances, indiquez l'adresse complète et le téléphone de l'hôte ; certaines résidences sont fermées, le chauffeur peut alors s'arrêter au portail.",
          ],
        },
        {
          heading: "Bagages et type de véhicule",
          paragraphs: [
            "Indiquez le nombre de passagers et de valises pour que nous envoyions le bon type de véhicule : berline ou SUV, minivan ou van. Signalez sacs de golf, poussettes ou planches de surf : parlez-nous des planches et nous vous confirmons si et comment nous pouvons les transporter. Demandez un siège enfant à la réservation ; nous vous confirmons s'il est disponible.",
          ],
        },
        {
          heading: "Le retour vers l'aéroport de Marrakech",
          paragraphs: [
            "Le trajet inverse a sa propre page (bouton « Trajet inverse »), ou demandez les deux trajets dans le même message WhatsApp.",
          ],
        },
      ],
      faq: [
        {
          q: "Quel est le prix d'un transfert de l'aéroport de Marrakech à Agadir ?",
          topic: "cost",
          a: "Le prix dépend du type de véhicule et de votre adresse exacte. Envoyez votre trajet sur WhatsApp : nous vous confirmons un prix fixe avant le trajet.",
        },
        {
          q: "Combien de temps de l'aéroport de Marrakech à Agadir ?",
          a: "Les sources indiquent deux heures et demie à trois heures et demie pour environ 250 à 260 km, selon la circulation, la météo en montagne et les pauses. Nous vous indiquons la durée prévue à la réservation.",
        },
        {
          q: "Y a-t-il un bus ou un train de l'aéroport de Marrakech à Agadir ?",
          a: "Pas de train : Agadir n'a pas de gare ferroviaire. Les cars CTM et Supratours partent de gares à Marrakech, pas de l'aéroport : il faut d'abord un taxi jusqu'à la gare.",
        },
        {
          q: "Où retrouver le chauffeur à l'aéroport de Marrakech ?",
          topic: "meeting",
          a: "Vous sortez dans la zone publique des arrivées après les bagages. Nous vous confirmons le point de rencontre exact et le contact du chauffeur sur WhatsApp avant votre atterrissage.",
        },
        {
          q: "Puis-je aussi réserver le retour vers l'aéroport de Marrakech ?",
          topic: "return",
          a: "Le trajet inverse a sa propre page (bouton « Trajet inverse »), ou demandez les deux trajets dans le même message WhatsApp.",
        },
        {
          q: "Comment réserver ?",
          a: "Envoyez votre trajet sur WhatsApp ou appelez-nous : date, heure, numéro de vol, adresse, nombre de passagers, bagages et type de véhicule souhaité (berline ou SUV, minivan ou van). Nous vous confirmons le type de véhicule et le prix avant le trajet.",
        },
      ],
    },
  },

  "aga-marrakech": {
    en: {
      title: "Agadir Airport to Marrakech Taxi & Transfer | Atlas Bay",
      description:
        "Private transfer from Agadir Al Massira Airport (AGA) to your Marrakech hotel or riad: about three hours by motorway, medina drop-off points, price confirmed first.",
      h1: "Agadir airport to Marrakech transfer",
      answer:
        "A private transfer from Agadir Al Massira Airport (AGA) to Marrakech is a car booked in advance for your group only. The driver meets you at the airport and drives you by motorway over the High Atlas to your hotel, or to the nearest car-accessible point for a riad in the medina. Sources put Agadir to Marrakech at roughly 250 to 260 km and about two and a half to three and a half hours; the airport lies on the far side of Agadir, so allow a little more. The price depends on the vehicle type; we confirm it before the ride.",
      sections: [
        {
          heading: "The road to Marrakech",
          paragraphs: [
            "From the airport, the route skirts Agadir and joins the toll motorway north towards Marrakech, crossing the western High Atlas. Journey time depends on traffic, mountain weather and your address in Marrakech; we give you the expected time when you book. We tell you whether tolls are included when we confirm the price.",
            "If you want a break on the way, ask when you book. We confirm whether a stop is possible, and any extra cost, before the ride.",
          ],
        },
        {
          heading: "Bus or private transfer?",
          paragraphs: [
            "There is no train between Agadir and Marrakech: Agadir has no railway station. CTM and Supratours coaches run between the two cities, but they leave from stations in Agadir, about 25 km from the airport, so you first need a taxi into the city. In Marrakech you then need another taxi from the bus station.",
          ],
          list: [
            "The coach costs less per person and suits light luggage and daytime arrivals.",
            "A private car goes door to door with no change, which suits families, groups, heavy luggage and late arrivals.",
          ],
        },
        {
          heading: "Arriving at a riad in the Marrakech medina",
          paragraphs: [
            "Most lanes in the Marrakech medina are too narrow for cars or are pedestrian only. The driver stops at the nearest point a car can reach; ask your riad where cars drop guests and whether someone can help with luggage, and put the riad's name and phone number in your booking. Hotels outside the medina, in Gueliz, Hivernage or the Palmeraie, are reached up to the entrance.",
          ],
        },
        {
          heading: "Luggage and the return trip",
          paragraphs: [
            "Tell us how many passengers and suitcases you have so we send the right vehicle type: sedan or SUV, minivan or van. The reverse trip has its own page (use the Reverse trip switch), or ask for both trips in the same WhatsApp message.",
          ],
        },
      ],
      faq: [
        {
          q: "How much is a taxi from Agadir airport to Marrakech?",
          topic: "cost",
          a: "The price depends on the vehicle type and your exact address. Send your trip on WhatsApp and we confirm a fixed price before the ride.",
        },
        {
          q: "How long is the drive from Agadir airport to Marrakech?",
          a: "Sources put Agadir to Marrakech at about two and a half to three and a half hours for roughly 250 to 260 km; from the airport, allow a little more. We give you the expected time when you book.",
        },
        {
          q: "Is there a bus from Agadir airport to Marrakech?",
          a: "CTM and Supratours coaches run from Agadir to Marrakech, but from stations in the city, not from the airport. You need a taxi to the station first; check current times with the coach company.",
        },
        {
          q: "Can the car reach my riad in the Marrakech medina?",
          a: "Usually not. The driver stops at the nearest point a car can reach; ask your riad where to meet and whether someone can help with luggage.",
        },
        {
          q: "Where do I meet the driver at Agadir airport?",
          topic: "meeting",
          a: "You come out into the public arrivals hall after baggage claim. We confirm the exact meeting point and the driver's contact on WhatsApp before you land.",
        },
        {
          q: "How do I book?",
          a: "Send your trip on WhatsApp or call us: date, time, flight number, address, number of passengers, luggage and the vehicle type you want (sedan or SUV, minivan or van). We confirm the vehicle type and the price before the ride.",
        },
      ],
    },
    fr: {
      title: "Aéroport d'Agadir – Marrakech : bus ou transfert | Atlas Bay",
      description:
        "Transfert privé de l'aéroport Agadir Al Massira (AGA) à votre hôtel ou riad à Marrakech : environ trois heures d'autoroute, dépose en médina, prix confirmé avant.",
      h1: "Transfert de l'aéroport d'Agadir à Marrakech",
      answer:
        "Un transfert privé de l'aéroport Agadir Al Massira (AGA) à Marrakech, c'est une voiture réservée à l'avance pour votre seul groupe. Le chauffeur vous accueille à l'aéroport et vous conduit par l'autoroute, à travers le Haut Atlas, jusqu'à votre hôtel, ou au point accessible le plus proche pour un riad de la médina. Les sources indiquent environ 250 à 260 km entre Agadir et Marrakech, soit deux heures et demie à trois heures et demie ; l'aéroport étant de l'autre côté d'Agadir, comptez un peu plus. Le prix dépend du type de véhicule ; nous vous le confirmons avant le trajet.",
      sections: [
        {
          heading: "La route vers Marrakech",
          paragraphs: [
            "Depuis l'aéroport, la route contourne Agadir et rejoint l'autoroute à péage vers le nord, à travers le Haut Atlas occidental. La durée dépend de la circulation, de la météo en montagne et de votre adresse à Marrakech ; nous vous indiquons la durée prévue à la réservation. Nous vous précisons si les péages sont inclus en confirmant le prix.",
            "Si vous souhaitez une pause en route, demandez-le à la réservation. Nous vous confirmons avant le trajet si l'arrêt est possible, et à quel prix.",
          ],
        },
        {
          heading: "Bus ou transfert privé ?",
          paragraphs: [
            "Il n'y a pas de train entre Agadir et Marrakech : Agadir n'a pas de gare ferroviaire. Les cars CTM et Supratours relient les deux villes, mais ils partent de gares à Agadir, à environ 25 km de l'aéroport : il faut d'abord un taxi jusqu'en ville, puis un autre taxi depuis la gare routière de Marrakech.",
          ],
          list: [
            "Le car coûte moins cher par personne et convient avec peu de bagages et une arrivée de jour.",
            "La voiture privée va de porte à porte, sans changement : idéale pour une famille, un groupe, beaucoup de bagages ou une arrivée tardive.",
          ],
        },
        {
          heading: "Arriver à un riad dans la médina de Marrakech",
          paragraphs: [
            "La plupart des ruelles de la médina sont trop étroites pour les voitures ou piétonnes. Le chauffeur s'arrête au point le plus proche accessible en voiture ; demandez à votre riad où les voitures déposent les clients et si quelqu'un peut aider pour les bagages, et indiquez son nom et son téléphone dans la réservation. Les hôtels hors médina, à Guéliz, à l'Hivernage ou à la Palmeraie, sont desservis jusqu'à l'entrée.",
          ],
        },
        {
          heading: "Bagages et trajet retour",
          paragraphs: [
            "Indiquez le nombre de passagers et de valises pour que nous envoyions le bon type de véhicule : berline ou SUV, minivan ou van. Le trajet inverse a sa propre page (bouton « Trajet inverse »), ou demandez les deux trajets dans le même message WhatsApp.",
          ],
        },
      ],
      faq: [
        {
          q: "Quel est le prix d'un taxi de l'aéroport d'Agadir à Marrakech ?",
          topic: "cost",
          a: "Le prix dépend du type de véhicule et de votre adresse exacte. Envoyez votre trajet sur WhatsApp : nous vous confirmons un prix fixe avant le trajet.",
        },
        {
          q: "Combien de temps de l'aéroport d'Agadir à Marrakech ?",
          a: "Les sources indiquent deux heures et demie à trois heures et demie pour environ 250 à 260 km entre Agadir et Marrakech ; depuis l'aéroport, comptez un peu plus. Nous vous indiquons la durée prévue à la réservation.",
        },
        {
          q: "Y a-t-il un bus de l'aéroport d'Agadir à Marrakech ?",
          a: "Les cars CTM et Supratours relient Agadir à Marrakech, mais depuis des gares en ville, pas depuis l'aéroport. Il faut d'abord un taxi jusqu'à la gare ; vérifiez les horaires auprès de la compagnie.",
        },
        {
          q: "La voiture peut-elle aller jusqu'à mon riad dans la médina ?",
          a: "En général, non. Le chauffeur s'arrête au point le plus proche accessible en voiture ; demandez à votre riad où vous retrouver et si quelqu'un peut aider pour les bagages.",
        },
        {
          q: "Où retrouver le chauffeur à l'aéroport d'Agadir ?",
          topic: "meeting",
          a: "Vous sortez dans le hall public des arrivées après les bagages. Nous vous confirmons le point de rencontre exact et le contact du chauffeur sur WhatsApp avant votre atterrissage.",
        },
        {
          q: "Comment réserver ?",
          a: "Envoyez votre trajet sur WhatsApp ou appelez-nous : date, heure, numéro de vol, adresse, nombre de passagers, bagages et type de véhicule souhaité (berline ou SUV, minivan ou van). Nous vous confirmons le type de véhicule et le prix avant le trajet.",
        },
      ],
    },
  },

  "rak-casablanca": {
    en: {
      title: "Marrakech Airport to Casablanca Transfer by Road | Atlas Bay",
      description:
        "Private transfer from Marrakech Menara Airport (RAK) to your Casablanca hotel or address: roughly 240 km by motorway, no station change, price confirmed first.",
      h1: "Marrakech airport to Casablanca transfer",
      answer:
        "A private transfer from Marrakech Menara Airport (RAK) to Casablanca is a car booked in advance for your group only. The driver meets you at the airport and drives you north by motorway straight to your hotel or address in Casablanca. Sources put the drive at roughly 240 to 250 km and about two and a half to three hours, plus city traffic at the Casablanca end. The price depends on the vehicle type; we confirm it before the ride.",
      sections: [
        {
          heading: "A motorway transfer north",
          paragraphs: [
            "The route follows the toll motorway from Marrakech towards Casablanca. Journey time depends on traffic, especially when entering Casablanca at rush hour, and on where you stay; we give you the expected time when you book. We tell you whether tolls are included when we confirm the price.",
            "If you want a stop on the way, ask when you book. We confirm whether a stop is possible, and any extra cost, before the ride.",
          ],
        },
        {
          heading: "Train, coach or private transfer?",
          paragraphs: [
            "There is no train from Marrakech airport. ONCF trains to Casablanca leave from Marrakech station in the city, so you first need a taxi there, then another one from the Casablanca station to your address. Coaches such as CTM also run the route from city stations. ONCF changed its timetables in 2026 because of rail works, so check current times on the ONCF website.",
          ],
          list: [
            "The train costs less per person and suits light luggage and daytime arrivals.",
            "A private car goes door to door with no change, which suits families, groups, heavy luggage and late arrivals.",
          ],
        },
        {
          heading: "Drop-off in Casablanca",
          paragraphs: [
            "Drivers take you to the hotel entrance or to your address, whether you stay in the city centre, near the Corniche in Ain Diab or in a business district. For an apartment, put the full address and a contact phone number in your booking.",
          ],
        },
        {
          heading: "Luggage and the reverse trip",
          paragraphs: [
            "Tell us how many passengers and suitcases you have so we send the right vehicle type: sedan or SUV, minivan or van. The reverse trip has its own page (use the Reverse trip switch), or ask for both trips in the same WhatsApp message.",
          ],
        },
      ],
      faq: [
        {
          q: "How much is a transfer from Marrakech airport to Casablanca?",
          topic: "cost",
          a: "The price depends on the vehicle type and your exact address. Send your trip on WhatsApp and we confirm a fixed price before the ride.",
        },
        {
          q: "How long is the drive from Marrakech airport to Casablanca?",
          a: "Sources put it at roughly two and a half to three hours for about 240 to 250 km, more at rush hour in Casablanca. We give you the expected time when you book.",
        },
        {
          q: "Can I take the train from Marrakech airport to Casablanca?",
          a: "Not from the airport itself. Trains leave from Marrakech station in the city, so you need a taxi there first. Timetables changed in 2026 because of rail works; check ONCF for current times.",
        },
        {
          q: "Where do I meet the driver at Marrakech airport?",
          topic: "meeting",
          a: "You come out into the public arrivals area after baggage claim. We confirm the exact meeting point and the driver's contact on WhatsApp before you land.",
        },
        {
          q: "Can I book the trip back to Marrakech airport too?",
          topic: "return",
          a: "The reverse trip has its own page (use the Reverse trip switch), or ask for both trips in the same WhatsApp message.",
        },
        {
          q: "How do I book?",
          a: "Send your trip on WhatsApp or call us: date, time, flight number, address, number of passengers, luggage and the vehicle type you want (sedan or SUV, minivan or van). We confirm the vehicle type and the price before the ride.",
        },
      ],
    },
    fr: {
      title: "Navette aéroport Marrakech – Casablanca : transfert | Atlas Bay",
      description:
        "Transfert privé de l'aéroport Marrakech Menara (RAK) à votre hôtel ou adresse à Casablanca : environ 240 km d'autoroute, sans gare ni changement, prix confirmé.",
      h1: "Transfert de l'aéroport de Marrakech à Casablanca",
      answer:
        "Un transfert privé de l'aéroport Marrakech Menara (RAK) à Casablanca, c'est une voiture réservée à l'avance pour votre seul groupe. Le chauffeur vous accueille à l'aéroport et remonte l'autoroute vers le nord jusqu'à votre hôtel ou votre adresse à Casablanca. Les sources indiquent environ 240 à 250 km, soit deux heures et demie à trois heures de route, plus la circulation à l'entrée de Casablanca. Le prix dépend du type de véhicule ; nous vous le confirmons avant le trajet.",
      sections: [
        {
          heading: "Un transfert par l'autoroute",
          paragraphs: [
            "Le trajet suit l'autoroute à péage de Marrakech vers Casablanca. La durée dépend de la circulation, surtout à l'entrée de Casablanca aux heures de pointe, et de votre adresse ; nous vous indiquons la durée prévue à la réservation. Nous vous précisons si les péages sont inclus en confirmant le prix.",
            "Si vous souhaitez une pause en route, demandez-le à la réservation. Nous vous confirmons avant le trajet si l'arrêt est possible, et à quel prix.",
          ],
        },
        {
          heading: "Train, car ou transfert privé ?",
          paragraphs: [
            "Il n'y a pas de train à l'aéroport de Marrakech. Les trains ONCF pour Casablanca partent de la gare de Marrakech, en ville : il faut d'abord un taxi, puis un autre taxi de la gare de Casablanca à votre adresse. Des cars, comme ceux de la CTM, font aussi le trajet depuis des gares en ville. L'ONCF a modifié ses horaires en 2026 en raison des travaux ferroviaires : vérifiez les horaires du jour sur le site de l'ONCF.",
          ],
          list: [
            "Le train coûte moins cher par personne et convient avec peu de bagages et une arrivée de jour.",
            "La voiture privée va de porte à porte, sans changement : idéale pour une famille, un groupe, beaucoup de bagages ou une arrivée tardive.",
          ],
        },
        {
          heading: "Arrivée à Casablanca",
          paragraphs: [
            "Le chauffeur vous dépose à l'entrée de l'hôtel ou à votre adresse, que vous logiez au centre-ville, près de la Corniche à Aïn Diab ou dans un quartier d'affaires. Pour un appartement, indiquez l'adresse complète et un téléphone de contact dans la réservation.",
          ],
        },
        {
          heading: "Bagages et trajet inverse",
          paragraphs: [
            "Indiquez le nombre de passagers et de valises pour que nous envoyions le bon type de véhicule : berline ou SUV, minivan ou van. Le trajet inverse a sa propre page (bouton « Trajet inverse »), ou demandez les deux trajets dans le même message WhatsApp.",
          ],
        },
      ],
      faq: [
        {
          q: "Quel est le prix d'une navette de l'aéroport de Marrakech à Casablanca ?",
          topic: "cost",
          a: "Le prix dépend du type de véhicule et de votre adresse exacte. Envoyez votre trajet sur WhatsApp : nous vous confirmons un prix fixe avant le trajet.",
        },
        {
          q: "Combien de temps de l'aéroport de Marrakech à Casablanca ?",
          a: "Les sources indiquent deux heures et demie à trois heures pour environ 240 à 250 km, davantage aux heures de pointe à Casablanca. Nous vous indiquons la durée prévue à la réservation.",
        },
        {
          q: "Peut-on prendre le train de l'aéroport de Marrakech à Casablanca ?",
          a: "Pas depuis l'aéroport. Les trains partent de la gare de Marrakech, en ville : il faut d'abord un taxi. Les horaires ont changé en 2026 à cause des travaux : vérifiez sur le site de l'ONCF.",
        },
        {
          q: "Où retrouver le chauffeur à l'aéroport de Marrakech ?",
          topic: "meeting",
          a: "Vous sortez dans la zone publique des arrivées après les bagages. Nous vous confirmons le point de rencontre exact et le contact du chauffeur sur WhatsApp avant votre atterrissage.",
        },
        {
          q: "Puis-je aussi réserver le retour vers l'aéroport de Marrakech ?",
          topic: "return",
          a: "Le trajet inverse a sa propre page (bouton « Trajet inverse »), ou demandez les deux trajets dans le même message WhatsApp.",
        },
        {
          q: "Comment réserver ?",
          a: "Envoyez votre trajet sur WhatsApp ou appelez-nous : date, heure, numéro de vol, adresse, nombre de passagers, bagages et type de véhicule souhaité (berline ou SUV, minivan ou van). Nous vous confirmons le type de véhicule et le prix avant le trajet.",
        },
      ],
    },
  },

  "casablanca-rak": {
    en: {
      title: "Casablanca to Marrakech Airport (RAK) Transfer | Atlas Bay",
      description:
        "Private transfer from your Casablanca hotel or address to Marrakech Menara Airport (RAK): about 240 km by motorway, pickup time for your flight, price confirmed.",
      h1: "Casablanca to Marrakech airport transfer",
      answer:
        "A private transfer from Casablanca to Marrakech Menara Airport (RAK) is a car booked in advance for your group only. The driver collects you at your hotel or address in Casablanca and drives south by motorway to the airport, about 3.5 km from central Marrakech. Sources put the drive at roughly 240 to 250 km and about two and a half to three hours, so choose a pickup time with a wide margin before your flight. The price depends on the vehicle type; we confirm it before the ride.",
      sections: [
        {
          heading: "Choosing your pickup time",
          paragraphs: [
            "Add the motorway drive, traffic leaving Casablanca and the time your airline asks for check-in; most travelers plan to reach the airport two to three hours before an international departure, and your airline's advice comes first. You give your flight time when you book, and we agree the pickup time with you.",
            "We tell you whether motorway tolls are included when we confirm the price.",
          ],
        },
        {
          heading: "Train or private transfer?",
          paragraphs: [
            "ONCF trains run from Casablanca to Marrakech station, and from there you need a taxi to the airport. Coaches such as CTM also run the route, arriving at stations in Marrakech. ONCF changed its timetables in 2026 because of rail works, so check current times on the ONCF website.",
          ],
          list: [
            "The train costs less per person and suits light luggage and flexible flight times.",
            "A private car goes from your door to the terminal with no change, which suits early flights, families, groups and heavy luggage.",
          ],
        },
        {
          heading: "Pickup in Casablanca",
          paragraphs: [
            "The driver collects you at the hotel entrance or at your address, in the city centre, on the Corniche or elsewhere in Casablanca. Put the full address and a phone number in your booking, and tell us how many passengers and suitcases you have so we send the right vehicle type: sedan or SUV, minivan or van.",
          ],
        },
        {
          heading: "Arriving from Marrakech airport too?",
          paragraphs: [
            "The reverse trip has its own page (use the Reverse trip switch), or ask for both trips in the same WhatsApp message.",
          ],
        },
      ],
      faq: [
        {
          q: "How much is a taxi from Casablanca to Marrakech airport?",
          topic: "cost",
          a: "The price depends on the vehicle type and your exact address. Send your trip on WhatsApp and we confirm a fixed price before the ride.",
        },
        {
          q: "How long is the drive from Casablanca to Marrakech airport?",
          a: "Sources put it at roughly two and a half to three hours for about 240 to 250 km, depending on traffic leaving Casablanca. We give you the expected time when you book.",
        },
        {
          q: "What time should I leave Casablanca for my flight?",
          topic: "meeting",
          a: "Count the drive, a margin for traffic and the check-in time your airline asks for. You give your flight time when you book, and we agree the pickup time and confirm the pickup point on WhatsApp.",
        },
        {
          q: "Is there a train from Casablanca to Marrakech airport?",
          a: "Trains go to Marrakech station, not to the airport, so you need a taxi for the last part. Check ONCF for current times, as timetables changed in 2026.",
        },
        {
          q: "Can I book the trip from Marrakech airport too?",
          topic: "return",
          a: "The reverse trip has its own page (use the Reverse trip switch), or ask for both trips in the same WhatsApp message.",
        },
        {
          q: "How do I book?",
          a: "Send your trip on WhatsApp or call us: date, time, flight number, address, number of passengers, luggage and the vehicle type you want (sedan or SUV, minivan or van). We confirm the vehicle type and the price before the ride.",
        },
      ],
    },
    fr: {
      title: "Taxi Casablanca – aéroport de Marrakech : transfert | Atlas Bay",
      description:
        "Transfert privé de votre hôtel ou adresse à Casablanca vers l'aéroport Marrakech Menara (RAK) : environ 240 km d'autoroute, heure de départ, prix confirmé avant.",
      h1: "Transfert de Casablanca à l'aéroport de Marrakech",
      answer:
        "Un transfert privé de Casablanca vers l'aéroport Marrakech Menara (RAK), c'est une voiture réservée à l'avance pour votre seul groupe. Le chauffeur vous prend à votre hôtel ou à votre adresse à Casablanca et descend l'autoroute jusqu'à l'aéroport, à environ 3,5 km du centre de Marrakech. Les sources indiquent environ 240 à 250 km, soit deux heures et demie à trois heures de route : choisissez une heure de départ avec une large marge avant votre vol. Le prix dépend du type de véhicule ; nous vous le confirmons avant le trajet.",
      sections: [
        {
          heading: "Choisir l'heure de départ",
          paragraphs: [
            "Additionnez la route, la circulation à la sortie de Casablanca et le délai d'enregistrement de votre compagnie ; pour un vol international, on prévoit souvent d'arriver deux à trois heures avant le départ. Suivez d'abord les consignes de votre compagnie. Vous nous donnez l'heure de votre vol à la réservation et nous convenons ensemble de l'heure de prise en charge.",
            "Nous vous précisons si les péages sont inclus en confirmant le prix.",
          ],
        },
        {
          heading: "Train ou transfert privé ?",
          paragraphs: [
            "Les trains ONCF relient Casablanca à la gare de Marrakech ; il faut ensuite un taxi jusqu'à l'aéroport. Des cars, comme ceux de la CTM, font aussi le trajet, jusqu'à des gares à Marrakech. L'ONCF a modifié ses horaires en 2026 en raison des travaux ferroviaires : vérifiez les horaires du jour sur le site de l'ONCF.",
          ],
          list: [
            "Le train coûte moins cher par personne et convient avec peu de bagages et un horaire de vol souple.",
            "La voiture privée va de votre porte au terminal sans changement : idéale pour un vol matinal, une famille, un groupe ou beaucoup de bagages.",
          ],
        },
        {
          heading: "Prise en charge à Casablanca",
          paragraphs: [
            "Le chauffeur vous prend à l'entrée de l'hôtel ou à votre adresse, au centre-ville, sur la Corniche ou ailleurs à Casablanca. Indiquez l'adresse complète et un téléphone dans la réservation, ainsi que le nombre de passagers et de valises, pour que nous envoyions le bon type de véhicule : berline ou SUV, minivan ou van.",
          ],
        },
        {
          heading: "Vous arrivez aussi par l'aéroport de Marrakech ?",
          paragraphs: [
            "Le trajet inverse a sa propre page (bouton « Trajet inverse »), ou demandez les deux trajets dans le même message WhatsApp.",
          ],
        },
      ],
      faq: [
        {
          q: "Quel est le prix d'un taxi de Casablanca à l'aéroport de Marrakech ?",
          topic: "cost",
          a: "Le prix dépend du type de véhicule et de votre adresse exacte. Envoyez votre trajet sur WhatsApp : nous vous confirmons un prix fixe avant le trajet.",
        },
        {
          q: "Combien de temps de Casablanca à l'aéroport de Marrakech ?",
          a: "Les sources indiquent deux heures et demie à trois heures pour environ 240 à 250 km, selon la circulation à la sortie de Casablanca. Nous vous indiquons la durée prévue à la réservation.",
        },
        {
          q: "À quelle heure partir de Casablanca pour mon vol ?",
          topic: "meeting",
          a: "Comptez la route, une marge pour la circulation et le délai d'enregistrement demandé par votre compagnie. Vous nous donnez l'heure de votre vol à la réservation : nous convenons de l'heure de prise en charge et vous confirmons le lieu sur WhatsApp.",
        },
        {
          q: "Y a-t-il un train de Casablanca à l'aéroport de Marrakech ?",
          a: "Les trains vont à la gare de Marrakech, pas à l'aéroport : il faut un taxi pour finir. Vérifiez les horaires sur le site de l'ONCF : ils ont changé en 2026.",
        },
        {
          q: "Puis-je aussi réserver le trajet depuis l'aéroport de Marrakech ?",
          topic: "return",
          a: "Le trajet inverse a sa propre page (bouton « Trajet inverse »), ou demandez les deux trajets dans le même message WhatsApp.",
        },
        {
          q: "Comment réserver ?",
          a: "Envoyez votre trajet sur WhatsApp ou appelez-nous : date, heure, numéro de vol, adresse, nombre de passagers, bagages et type de véhicule souhaité (berline ou SUV, minivan ou van). Nous vous confirmons le type de véhicule et le prix avant le trajet.",
        },
      ],
    },
  },

  "agadir-cmn": {
    en: {
      title: "Agadir to Casablanca Airport (CMN) Transfer | Atlas Bay",
      description:
        "Private transfer from your Agadir hotel to Casablanca Mohammed V Airport (CMN): roughly 440 to 470 km by motorway, about five hours, pickup time and price confirmed.",
      h1: "Agadir to Casablanca airport transfer",
      answer:
        "A private transfer from Agadir to Casablanca Mohammed V Airport (CMN) is a long road trip in a car booked for your group only. The driver collects you at your hotel or address in Agadir and drives north by motorway, past Marrakech, to the airport, which lies about 30 km south of Casablanca according to the airport operator ONDA. Sources put the drive at roughly 440 to 470 km and about four and a half to five hours of driving, more with breaks. The price depends on the vehicle type; we confirm it before the ride.",
      sections: [
        {
          heading: "A long-distance motorway transfer",
          paragraphs: [
            "The route crosses the western High Atlas by toll motorway, passes Marrakech and continues north towards Casablanca; the airport is reached before the city. We give you the expected journey time when you book, and we tell you whether tolls are included when we confirm the price.",
            "On a trip this long, most travelers want a break. Ask when you book; we confirm whether a stop is possible, and any extra cost, before the ride.",
          ],
        },
        {
          heading: "Choosing your pickup time",
          paragraphs: [
            "Add the drive, a break, possible traffic and the time your airline asks for check-in; most travelers plan to reach the airport two to three hours before an international departure, and your airline's advice comes first. You give your flight time when you book, and we agree the pickup time with you.",
          ],
        },
        {
          heading: "Coach and train or private transfer?",
          paragraphs: [
            "There is no train from Agadir, which has no railway station. CTM coaches run from Agadir to Casablanca, arriving in the city; from there you would need to reach the airport, for example by the airport train from Casablanca. ONCF changed its timetables in 2026 because of rail works, so check current times on the ONCF website.",
          ],
          list: [
            "Coach plus train costs less per person but means a long day with at least one change.",
            "A private car goes from your door to the terminal, which suits families, groups, heavy luggage and early flights.",
          ],
        },
        {
          heading: "Pickup in Agadir and the reverse trip",
          paragraphs: [
            "The driver collects you at the hotel entrance or at your address; for a gated residence, the driver may wait at the main gate. Tell us how many passengers and suitcases you have so we send the right vehicle type: sedan or SUV, minivan or van. The reverse trip has its own page (use the Reverse trip switch), or ask for both trips in the same WhatsApp message.",
          ],
        },
      ],
      faq: [
        {
          q: "How much is a taxi from Agadir to Casablanca airport?",
          topic: "cost",
          a: "The price depends on the vehicle type and your exact address. Send your trip on WhatsApp and we confirm a fixed price before the ride.",
        },
        {
          q: "How long is the drive from Agadir to Casablanca airport?",
          a: "Sources put it at roughly 440 to 470 km and about four and a half to five hours of driving, more with breaks and traffic. We give you the expected time when you book.",
        },
        {
          q: "What time should I leave Agadir for a flight from Casablanca?",
          topic: "meeting",
          a: "Count the drive, at least one break, a margin for traffic and your airline's check-in time. You give your flight time when you book, and we agree the pickup time and confirm the pickup point on WhatsApp.",
        },
        {
          q: "Is there a bus from Agadir to Casablanca airport?",
          a: "CTM coaches go from Agadir to Casablanca, not to the airport, so you need another connection for the last part. Check current times with the coach company and ONCF.",
        },
        {
          q: "Can I book the trip from Casablanca airport to Agadir too?",
          topic: "return",
          a: "The reverse trip has its own page (use the Reverse trip switch), or ask for both trips in the same WhatsApp message.",
        },
        {
          q: "How do I book?",
          a: "Send your trip on WhatsApp or call us: date, time, flight number, address, number of passengers, luggage and the vehicle type you want (sedan or SUV, minivan or van). We confirm the vehicle type and the price before the ride.",
        },
      ],
    },
    fr: {
      title: "Transfert Agadir – aéroport de Casablanca (CMN) | Atlas Bay",
      description:
        "Transfert privé de votre hôtel à Agadir vers l'aéroport Mohammed V de Casablanca (CMN) : environ 440 à 470 km d'autoroute, cinq heures, départ et prix confirmés.",
      h1: "Transfert d'Agadir à l'aéroport de Casablanca",
      answer:
        "Un transfert privé d'Agadir vers l'aéroport Mohammed V de Casablanca (CMN), c'est un long trajet routier dans une voiture réservée pour votre seul groupe. Le chauffeur vous prend à votre hôtel ou à votre adresse à Agadir et remonte l'autoroute, en passant par Marrakech, jusqu'à l'aéroport, situé à environ 30 km au sud de Casablanca selon l'ONDA. Les sources indiquent environ 440 à 470 km, soit quatre heures et demie à cinq heures de conduite, davantage avec les pauses. Le prix dépend du type de véhicule ; nous vous le confirmons avant le trajet.",
      sections: [
        {
          heading: "Un transfert longue distance par l'autoroute",
          paragraphs: [
            "Le trajet traverse le Haut Atlas occidental par l'autoroute à péage, passe à hauteur de Marrakech puis continue vers Casablanca ; l'aéroport se trouve avant la ville. Nous vous indiquons la durée prévue à la réservation et vous précisons si les péages sont inclus en confirmant le prix.",
            "Sur un trajet aussi long, la plupart des voyageurs souhaitent une pause. Demandez-le à la réservation : nous vous confirmons avant le trajet si l'arrêt est possible, et à quel prix.",
          ],
        },
        {
          heading: "Choisir l'heure de départ",
          paragraphs: [
            "Additionnez la route, une pause, la circulation possible et le délai d'enregistrement de votre compagnie ; pour un vol international, on prévoit souvent d'arriver deux à trois heures avant le départ. Suivez d'abord les consignes de votre compagnie. Vous nous donnez l'heure de votre vol à la réservation et nous convenons ensemble de l'heure de prise en charge.",
          ],
        },
        {
          heading: "Car et train ou transfert privé ?",
          paragraphs: [
            "Il n'y a pas de train au départ d'Agadir, qui n'a pas de gare ferroviaire. Les cars CTM relient Agadir à Casablanca, en ville ; il faut ensuite rejoindre l'aéroport, par exemple avec la navette ferroviaire depuis Casablanca. L'ONCF a modifié ses horaires en 2026 en raison des travaux : vérifiez les horaires du jour sur le site de l'ONCF.",
          ],
          list: [
            "Car et train coûtent moins cher par personne, mais c'est une longue journée avec au moins un changement.",
            "La voiture privée va de votre porte au terminal : idéale pour une famille, un groupe, beaucoup de bagages ou un vol matinal.",
          ],
        },
        {
          heading: "Prise en charge à Agadir et trajet inverse",
          paragraphs: [
            "Le chauffeur vous prend à l'entrée de l'hôtel ou à votre adresse ; pour une résidence fermée, il peut attendre au portail. Indiquez le nombre de passagers et de valises pour que nous envoyions le bon type de véhicule : berline ou SUV, minivan ou van. Le trajet inverse a sa propre page (bouton « Trajet inverse »), ou demandez les deux trajets dans le même message WhatsApp.",
          ],
        },
      ],
      faq: [
        {
          q: "Quel est le prix d'un taxi d'Agadir à l'aéroport de Casablanca ?",
          topic: "cost",
          a: "Le prix dépend du type de véhicule et de votre adresse exacte. Envoyez votre trajet sur WhatsApp : nous vous confirmons un prix fixe avant le trajet.",
        },
        {
          q: "Combien de temps d'Agadir à l'aéroport de Casablanca ?",
          a: "Les sources indiquent environ 440 à 470 km, soit quatre heures et demie à cinq heures de conduite, davantage avec les pauses et la circulation. Nous vous indiquons la durée prévue à la réservation.",
        },
        {
          q: "À quelle heure partir d'Agadir pour un vol à Casablanca ?",
          topic: "meeting",
          a: "Comptez la route, au moins une pause, une marge pour la circulation et le délai d'enregistrement de votre compagnie. Vous nous donnez l'heure de votre vol à la réservation : nous convenons de l'heure de prise en charge et vous confirmons le lieu sur WhatsApp.",
        },
        {
          q: "Y a-t-il un bus d'Agadir à l'aéroport de Casablanca ?",
          a: "Les cars CTM vont d'Agadir à Casablanca, pas à l'aéroport : il faut une autre correspondance pour finir. Vérifiez les horaires auprès de la compagnie et de l'ONCF.",
        },
        {
          q: "Puis-je aussi réserver le trajet de l'aéroport de Casablanca à Agadir ?",
          topic: "return",
          a: "Le trajet inverse a sa propre page (bouton « Trajet inverse »), ou demandez les deux trajets dans le même message WhatsApp.",
        },
        {
          q: "Comment réserver ?",
          a: "Envoyez votre trajet sur WhatsApp ou appelez-nous : date, heure, numéro de vol, adresse, nombre de passagers, bagages et type de véhicule souhaité (berline ou SUV, minivan ou van). Nous vous confirmons le type de véhicule et le prix avant le trajet.",
        },
      ],
    },
  },

  "rba-marrakech": {
    en: {
      title: "Rabat Airport to Marrakech Private Transfer | Atlas Bay",
      description:
        "Private transfer from Rabat-Salé Airport (RBA) to your Marrakech hotel or riad: roughly 330 km by motorway, no station change, medina drop-off, price confirmed.",
      h1: "Rabat airport to Marrakech transfer",
      answer:
        "A private transfer from Rabat-Salé Airport (RBA) to Marrakech is a long road trip in a car booked for your group only. The driver meets you at the airport in Salé, about 10 km north-east of central Rabat, and drives south by motorway, past Casablanca, to your hotel, or to the nearest car-accessible point for a medina riad. Sources put Rabat to Marrakech at roughly 320 to 330 km and about three and a quarter to three and a half hours; from the airport, allow a little more. The price depends on the vehicle type; we confirm it before the ride.",
      sections: [
        {
          heading: "A long-distance motorway transfer",
          paragraphs: [
            "The route follows the toll motorways south along the coast to Casablanca, then inland to Marrakech. Journey time depends on traffic around Rabat and Casablanca and on your address in Marrakech; we give you the expected time when you book. We tell you whether tolls are included when we confirm the price.",
            "If you want a break on the way, ask when you book. We confirm whether a stop is possible, and any extra cost, before the ride.",
          ],
        },
        {
          heading: "Train or private transfer?",
          paragraphs: [
            "There is no train at Rabat-Salé Airport. By rail, you first take a taxi, or the airport bus, to a Rabat station, then an ONCF train to Marrakech, then a taxi from Marrakech station to your hotel or riad. CTM coaches also run between the two cities from city stations. ONCF changed its timetables in 2026 because of rail works, so check current times on the ONCF website.",
          ],
          list: [
            "The train costs less per person and suits light luggage and daytime arrivals.",
            "A private car goes door to door with no change, which suits families, groups, heavy luggage and late arrivals.",
          ],
        },
        {
          heading: "Arriving at a riad in the Marrakech medina",
          paragraphs: [
            "Most lanes in the Marrakech medina are too narrow for cars or are pedestrian only. The driver stops at the nearest point a car can reach; ask your riad where cars drop guests and whether someone can help with luggage, and put the riad's name and phone number in your booking. Hotels in Gueliz, Hivernage or the Palmeraie are reached up to the entrance.",
          ],
        },
        {
          heading: "Luggage and the reverse trip",
          paragraphs: [
            "Tell us how many passengers and suitcases you have so we send the right vehicle type: sedan or SUV, minivan or van. The reverse trip has its own page (use the Reverse trip switch), or ask for both trips in the same WhatsApp message.",
          ],
        },
      ],
      faq: [
        {
          q: "How much is a transfer from Rabat airport to Marrakech?",
          topic: "cost",
          a: "The price depends on the vehicle type and your exact address. Send your trip on WhatsApp and we confirm a fixed price before the ride.",
        },
        {
          q: "How long is the drive from Rabat airport to Marrakech?",
          a: "Sources put Rabat to Marrakech at roughly 320 to 330 km and about three and a quarter to three and a half hours; from the airport in Salé, allow a little more. We give you the expected time when you book.",
        },
        {
          q: "Is there a train from Rabat airport to Marrakech?",
          a: "Not from the airport. You take a taxi, or the airport bus, to a Rabat station, then an ONCF train to Marrakech. Timetables changed in 2026 because of rail works; check ONCF for current times.",
        },
        {
          q: "Can the car reach my riad in the Marrakech medina?",
          a: "Usually not. The driver stops at the nearest point a car can reach; ask your riad where to meet and whether someone can help with luggage.",
        },
        {
          q: "Where do I meet the driver at Rabat airport?",
          topic: "meeting",
          a: "You come out into the public arrivals area after baggage claim. We confirm the exact meeting point and the driver's contact on WhatsApp before you land.",
        },
        {
          q: "How do I book?",
          a: "Send your trip on WhatsApp or call us: date, time, flight number, address, number of passengers, luggage and the vehicle type you want (sedan or SUV, minivan or van). We confirm the vehicle type and the price before the ride.",
        },
      ],
    },
    fr: {
      title: "Transfert aéroport de Rabat – Marrakech : taxi privé | Atlas Bay",
      description:
        "Transfert privé de l'aéroport Rabat-Salé (RBA) à votre hôtel ou riad à Marrakech : environ 330 km d'autoroute, sans changement de train, prix confirmé avant.",
      h1: "Transfert de l'aéroport de Rabat à Marrakech",
      answer:
        "Un transfert privé de l'aéroport Rabat-Salé (RBA) à Marrakech, c'est un long trajet routier dans une voiture réservée pour votre seul groupe. Le chauffeur vous accueille à l'aéroport, à Salé, à environ 10 km au nord-est du centre de Rabat, et descend l'autoroute, en passant par Casablanca, jusqu'à votre hôtel, ou au point accessible le plus proche pour un riad de la médina. Les sources indiquent environ 320 à 330 km entre Rabat et Marrakech, soit trois heures et quart à trois heures et demie ; depuis l'aéroport, comptez un peu plus. Le prix dépend du type de véhicule ; nous vous le confirmons avant le trajet.",
      sections: [
        {
          heading: "Un transfert longue distance par l'autoroute",
          paragraphs: [
            "Le trajet suit les autoroutes à péage le long de la côte jusqu'à Casablanca, puis vers l'intérieur jusqu'à Marrakech. La durée dépend de la circulation autour de Rabat et de Casablanca et de votre adresse à Marrakech ; nous vous indiquons la durée prévue à la réservation. Nous vous précisons si les péages sont inclus en confirmant le prix.",
            "Si vous souhaitez une pause en route, demandez-le à la réservation. Nous vous confirmons avant le trajet si l'arrêt est possible, et à quel prix.",
          ],
        },
        {
          heading: "Train ou transfert privé ?",
          paragraphs: [
            "Il n'y a pas de train à l'aéroport de Rabat-Salé. En train, il faut d'abord un taxi, ou le bus de l'aéroport, jusqu'à une gare de Rabat, puis un train ONCF pour Marrakech, puis un taxi de la gare de Marrakech à votre hôtel ou riad. Les cars CTM relient aussi les deux villes depuis des gares en ville. L'ONCF a modifié ses horaires en 2026 en raison des travaux ferroviaires : vérifiez les horaires du jour sur le site de l'ONCF.",
          ],
          list: [
            "Le train coûte moins cher par personne et convient avec peu de bagages et une arrivée de jour.",
            "La voiture privée va de porte à porte, sans changement : idéale pour une famille, un groupe, beaucoup de bagages ou une arrivée tardive.",
          ],
        },
        {
          heading: "Arriver à un riad dans la médina de Marrakech",
          paragraphs: [
            "La plupart des ruelles de la médina sont trop étroites pour les voitures ou piétonnes. Le chauffeur s'arrête au point le plus proche accessible en voiture ; demandez à votre riad où les voitures déposent les clients et si quelqu'un peut aider pour les bagages, et indiquez son nom et son téléphone dans la réservation. Les hôtels de Guéliz, de l'Hivernage ou de la Palmeraie sont desservis jusqu'à l'entrée.",
          ],
        },
        {
          heading: "Bagages et trajet inverse",
          paragraphs: [
            "Indiquez le nombre de passagers et de valises pour que nous envoyions le bon type de véhicule : berline ou SUV, minivan ou van. Le trajet inverse a sa propre page (bouton « Trajet inverse »), ou demandez les deux trajets dans le même message WhatsApp.",
          ],
        },
      ],
      faq: [
        {
          q: "Quel est le prix d'un transfert de l'aéroport de Rabat à Marrakech ?",
          topic: "cost",
          a: "Le prix dépend du type de véhicule et de votre adresse exacte. Envoyez votre trajet sur WhatsApp : nous vous confirmons un prix fixe avant le trajet.",
        },
        {
          q: "Combien de temps de l'aéroport de Rabat à Marrakech ?",
          a: "Les sources indiquent environ 320 à 330 km entre Rabat et Marrakech, soit trois heures et quart à trois heures et demie ; depuis l'aéroport de Salé, comptez un peu plus. Nous vous indiquons la durée prévue à la réservation.",
        },
        {
          q: "Y a-t-il un train de l'aéroport de Rabat à Marrakech ?",
          a: "Pas depuis l'aéroport. Il faut un taxi, ou le bus de l'aéroport, jusqu'à une gare de Rabat, puis un train ONCF pour Marrakech. Les horaires ont changé en 2026 à cause des travaux : vérifiez sur le site de l'ONCF.",
        },
        {
          q: "La voiture peut-elle aller jusqu'à mon riad dans la médina ?",
          a: "En général, non. Le chauffeur s'arrête au point le plus proche accessible en voiture ; demandez à votre riad où vous retrouver et si quelqu'un peut aider pour les bagages.",
        },
        {
          q: "Où retrouver le chauffeur à l'aéroport de Rabat ?",
          topic: "meeting",
          a: "Vous sortez dans la zone publique des arrivées après les bagages. Nous vous confirmons le point de rencontre exact et le contact du chauffeur sur WhatsApp avant votre atterrissage.",
        },
        {
          q: "Comment réserver ?",
          a: "Envoyez votre trajet sur WhatsApp ou appelez-nous : date, heure, numéro de vol, adresse, nombre de passagers, bagages et type de véhicule souhaité (berline ou SUV, minivan ou van). Nous vous confirmons le type de véhicule et le prix avant le trajet.",
        },
      ],
    },
  },

  "aga-essaouira": {
    en: {
      title: "Agadir Airport to Essaouira Transfer & Taxi | Atlas Bay",
      description:
        "Private transfer from Agadir Al Massira Airport (AGA) to Essaouira: about three hours up the coast, drop-off at the medina gates, surfboards, luggage and prices.",
      h1: "Agadir airport to Essaouira transfer",
      answer:
        "A private transfer from Agadir Al Massira Airport (AGA) to Essaouira is a car booked for your group only, waiting for you when you land. The driver crosses Agadir, follows the coast road north and drops you at your hotel or, for a riad, at the medina gate nearest to it, because cars cannot enter the walled medina. Sources put the drive at roughly 190 to 200 km and about three hours, often a little more with traffic in Agadir. The price depends on the vehicle type; we confirm it before the ride.",
      sections: [
        {
          heading: "The road from Agadir airport",
          paragraphs: [
            "The airport lies on the far side of Agadir, so the trip starts by crossing the city. The road then runs north along the coast past Tamraght, Taghazout and Tamri before turning through argan country towards Essaouira. It is an ordinary road, not a motorway, with winding and hilly stretches and slower traffic through villages.",
            "If you want a stop on the way, for example for a meal or at an argan cooperative, ask when you book. We confirm whether a stop is possible, and any extra cost, before the ride.",
          ],
        },
        {
          heading: "Arriving at a riad in the medina",
          paragraphs: [
            "The walled medina of Essaouira is closed to cars. The driver stops at the nearest point the car can reach, such as Bab Marrakech, Bab Sbaa near the port or Bab Doukkala in the north, depending on where your riad is.",
            "From the gate it is usually a short walk on cobbled lanes. Porters with hand carts work near the main gates; agree the price first. Ask your riad which gate to use and whether someone can meet you, and put the riad's name and phone number in your booking. Hotels outside the ramparts are reached by car up to the entrance.",
          ],
        },
        {
          heading: "Surfboards, kites and bulky luggage",
          paragraphs: [
            "Many travelers come to Essaouira for the wind and the waves. If you carry boards or a kite bag, tell us how many and their length when you book: they decide the vehicle type, and a board bag rarely fits in a standard sedan. We confirm before the ride whether and how we can carry them.",
          ],
        },
        {
          heading: "Bus or private transfer?",
          paragraphs: [
            "There is no train between Agadir and Essaouira. CTM coaches (and, according to some sources, Supratours) link the two cities and cost less per person, but they run on fixed times and the stations are not at your door, so check current times with the bus companies. A private transfer is priced per vehicle, leaves when you land and goes straight to your hotel or the gate nearest your riad, which suits families, groups, late arrivals and anyone with a lot of luggage.",
          ],
        },
        {
          heading: "Going back to the airport",
          paragraphs: [
            "The trip from Essaouira to Agadir airport has its own page (use the Reverse trip switch), or ask for both trips in the same WhatsApp message.",
          ],
        },
      ],
      faq: [
        {
          q: "How much is a taxi or transfer from Agadir airport to Essaouira?",
          topic: "cost",
          a: "The price depends on the vehicle type and your exact address. Send your trip on WhatsApp and we confirm a fixed price before the ride.",
        },
        {
          q: "How long is the drive from Agadir airport to Essaouira?",
          a: "Sources put it at roughly 190 to 200 km and about three hours, sometimes more with traffic in Agadir or stops. We give you the expected journey time when you book.",
        },
        {
          q: "Where do I meet the driver at Agadir airport?",
          topic: "meeting",
          a: "You come out into the public arrivals area after baggage claim. We confirm the exact meeting point and the driver's contact on WhatsApp before you land.",
        },
        {
          q: "Can the car reach my riad in the Essaouira medina?",
          a: "No. The walled medina is closed to cars, so the driver stops at the nearest gate or car park. Ask your riad which gate to use and whether someone can meet you there.",
        },
        {
          q: "Can I bring a surfboard or kite gear?",
          topic: "boards",
          a: "Tell us about boards and kite bags, with their number and length, when you book; we confirm whether and how we can carry them.",
        },
        {
          q: "How do I book?",
          a: "Send your trip on WhatsApp or call us: date, time, flight number, address, number of passengers, luggage and the vehicle type you want (sedan or SUV, minivan or van). We confirm the vehicle type and the price before the ride.",
        },
      ],
    },
    fr: {
      title: "Taxi aéroport Agadir – Essaouira : transfert privé | Atlas Bay",
      description:
        "Transfert privé de l'aéroport Agadir Al Massira (AGA) à Essaouira : environ trois heures par la côte, dépose aux portes de la médina, planches de surf, prix.",
      h1: "Transfert de l'aéroport d'Agadir à Essaouira",
      answer:
        "Un transfert privé de l'aéroport Agadir Al Massira (AGA) à Essaouira, c'est une voiture réservée pour votre seul groupe, qui vous attend à l'arrivée. Le chauffeur traverse Agadir, remonte la route côtière et vous dépose à votre hôtel ou, pour un riad, à la porte de la médina la plus proche, car les voitures n'entrent pas dans la médina fortifiée. Les sources indiquent environ 190 à 200 km et à peu près trois heures de route, souvent un peu plus selon la circulation dans Agadir. Le prix dépend du type de véhicule ; nous vous le confirmons avant le trajet.",
      sections: [
        {
          heading: "La route depuis l'aéroport d'Agadir",
          paragraphs: [
            "L'aéroport se trouve de l'autre côté d'Agadir : le trajet commence donc par la traversée de la ville. La route longe ensuite la côte vers le nord par Tamraght, Taghazout et Tamri, puis traverse la région de l'arganier jusqu'à Essaouira. Ce n'est pas une autoroute : virages, montées et passages plus lents dans les villages.",
            "Si vous souhaitez une pause en route, pour déjeuner ou dans une coopérative d'argan, demandez-le à la réservation. Nous vous confirmons avant le trajet si l'arrêt est possible, et à quel prix.",
          ],
        },
        {
          heading: "Arriver à un riad dans la médina",
          paragraphs: [
            "La médina fortifiée d'Essaouira est fermée aux voitures. Le chauffeur s'arrête au point le plus proche accessible en voiture, par exemple Bab Marrakech, Bab Sbaa côté port ou Bab Doukkala au nord, selon l'emplacement de votre riad.",
            "Depuis la porte, il reste en général quelques minutes à pied sur les pavés. Des porteurs avec chariot travaillent près des portes principales ; fixez le prix avant. Demandez à votre riad quelle porte utiliser et si quelqu'un peut venir vous chercher, et indiquez son nom et son téléphone dans la réservation. Les hôtels hors des remparts sont accessibles en voiture jusqu'à l'entrée.",
          ],
        },
        {
          heading: "Planches de surf, kites et bagages encombrants",
          paragraphs: [
            "Beaucoup de voyageurs viennent à Essaouira pour le vent et les vagues. Si vous avez des planches ou un sac de kite, indiquez leur nombre et leur longueur à la réservation : ils déterminent le type de véhicule, et une housse de surf entre rarement dans une berline. Nous vous confirmons avant le trajet si et comment nous pouvons les transporter.",
          ],
        },
        {
          heading: "Car ou transfert privé ?",
          paragraphs: [
            "Il n'y a pas de train entre Agadir et Essaouira. Les cars CTM (et, selon certaines sources, Supratours) relient les deux villes et coûtent moins cher par personne, mais ils partent à heures fixes et les gares ne sont pas à votre porte : vérifiez les horaires en vigueur auprès des compagnies. Le transfert privé est facturé par véhicule, part à votre arrivée et va directement à votre hôtel ou à la porte la plus proche de votre riad, pratique pour une famille, un groupe, une arrivée tardive ou beaucoup de bagages.",
          ],
        },
        {
          heading: "Le retour vers l'aéroport",
          paragraphs: [
            "Le trajet d'Essaouira à l'aéroport d'Agadir a sa propre page (bouton « Trajet inverse »), ou demandez les deux trajets dans le même message WhatsApp.",
          ],
        },
      ],
      faq: [
        {
          q: "Quel est le prix d'un taxi de l'aéroport d'Agadir à Essaouira ?",
          topic: "cost",
          a: "Le prix dépend du type de véhicule et de votre adresse exacte. Envoyez votre trajet sur WhatsApp : nous vous confirmons un prix fixe avant le trajet.",
        },
        {
          q: "Combien de temps de route entre l'aéroport d'Agadir et Essaouira ?",
          a: "Les sources indiquent environ 190 à 200 km et à peu près trois heures, parfois plus selon la circulation dans Agadir ou les pauses. Nous vous indiquons la durée prévue à la réservation.",
        },
        {
          q: "Où retrouver le chauffeur à l'aéroport d'Agadir ?",
          topic: "meeting",
          a: "Vous sortez dans la zone publique des arrivées après les bagages. Nous vous confirmons le point de rencontre exact et le contact du chauffeur sur WhatsApp avant votre atterrissage.",
        },
        {
          q: "La voiture peut-elle aller jusqu'à mon riad dans la médina d'Essaouira ?",
          a: "Non. La médina fortifiée est fermée aux voitures : le chauffeur s'arrête à la porte ou au parking le plus proche. Demandez à votre riad quelle porte utiliser et si quelqu'un peut vous y attendre.",
        },
        {
          q: "Puis-je emporter une planche de surf ou mon matériel de kite ?",
          topic: "boards",
          a: "Signalez-nous vos planches et sacs de kite, avec leur nombre et leur longueur, à la réservation : nous vous confirmons si et comment nous pouvons les transporter.",
        },
        {
          q: "Comment réserver ?",
          a: "Envoyez votre trajet sur WhatsApp ou appelez-nous : date, heure, numéro de vol, adresse, nombre de passagers, bagages et type de véhicule souhaité (berline ou SUV, minivan ou van). Nous vous confirmons le type de véhicule et le prix avant le trajet.",
        },
      ],
    },
  },

  "essaouira-aga": {
    en: {
      title: "Essaouira to Agadir Airport Transfer & Taxi | Atlas Bay",
      description:
        "Private transfer from your Essaouira riad or hotel to Agadir Al Massira Airport (AGA): pickup at the medina gates, about three hours by road, surfboards, timing.",
      h1: "Essaouira to Agadir airport transfer",
      answer:
        "A private transfer from Essaouira to Agadir Al Massira Airport (AGA) is a car booked in advance for your group only. If you stay in the walled medina, the driver collects you at the nearest gate or car park, because cars cannot enter; hotels outside the walls are collected at the door. Sources put the drive at roughly 190 to 200 km and about three hours, and the airport lies on the far side of Agadir, so leave a wide margin before your flight. The price depends on the vehicle type; we confirm it before the ride.",
      sections: [
        {
          heading: "Pickup from a riad in the medina",
          paragraphs: [
            "Cars cannot drive into the Essaouira medina, so the driver waits at the nearest point the car can reach. Ask your riad which gate is closest (often Bab Marrakech, Bab Sbaa near the port or Bab Doukkala in the north) and put that gate, the riad's name and a phone number in your booking.",
            "Plan the walk to the gate with your luggage: riad staff or a porter with a hand cart can usually help, if you arrange it the day before.",
          ],
        },
        {
          heading: "Choosing your pickup time",
          paragraphs: [
            "The road follows the coast south through Tamri, Taghazout and Tamraght, then crosses Agadir to reach the airport. It is not a motorway, and traffic in Agadir can add time, especially at rush hour and in summer.",
            "Give your flight time when you book; we agree the pickup time with you then. Most travelers plan to reach the airport two to three hours before an international departure, and your airline's advice comes first.",
          ],
        },
        {
          heading: "Surfboards and kite gear",
          paragraphs: [
            "Tell us about boards and kite bags, with their number and length, when you book. They decide the vehicle type, and a board bag rarely fits in a standard sedan. We confirm before the ride whether and how we can carry them.",
          ],
        },
        {
          heading: "Bus or private transfer?",
          paragraphs: [
            "There is no train on this route. CTM coaches (and, according to some sources, Supratours) link Essaouira and Agadir and cost less per person, but they run on fixed times and you still need to get from the station to the airport; check current times with the bus companies. A private transfer goes door to door with no change, which is simpler with an early flight, children, a group or a lot of luggage.",
          ],
        },
      ],
      faq: [
        {
          q: "How much is a transfer from Essaouira to Agadir airport?",
          topic: "cost",
          a: "The price depends on the vehicle type and your exact address. Send your trip on WhatsApp and we confirm a fixed price before the ride.",
        },
        {
          q: "How long does it take from Essaouira to Agadir airport?",
          a: "Sources put the drive at roughly 190 to 200 km and about three hours, sometimes more with traffic in Agadir. We give you the expected journey time when you book.",
        },
        {
          q: "What time will the driver pick me up?",
          topic: "meeting",
          a: "We agree the pickup time and the exact pickup point with you when you book, based on your flight time. Count about three hours of driving plus the time your airline asks for check-in.",
        },
        {
          q: "Can the driver pick me up at my riad door?",
          a: "Not inside the medina, which is closed to cars. The driver uses the nearest gate or car park; ask your riad which one and arrange help with luggage.",
        },
        {
          q: "Can I book the trip from the airport at the same time?",
          topic: "return",
          a: "The trip from Agadir airport to Essaouira has its own page (use the Reverse trip switch), or ask for both trips in the same WhatsApp message.",
        },
        {
          q: "How do I book?",
          a: "Send your trip on WhatsApp or call us: date, time, flight number, address, number of passengers, luggage and the vehicle type you want (sedan or SUV, minivan or van). We confirm the vehicle type and the price before the ride.",
        },
      ],
    },
    fr: {
      title: "Transfert Essaouira – aéroport d'Agadir : taxi privé | Atlas Bay",
      description:
        "Transfert privé de votre riad ou hôtel à Essaouira vers l'aéroport Agadir Al Massira (AGA) : prise en charge aux portes de la médina, trois heures de route, prix.",
      h1: "Transfert d'Essaouira à l'aéroport d'Agadir",
      answer:
        "Un transfert privé d'Essaouira vers l'aéroport Agadir Al Massira (AGA), c'est une voiture réservée à l'avance pour votre seul groupe. Si vous logez dans la médina fortifiée, le chauffeur vous prend à la porte ou au parking le plus proche, car les voitures n'y entrent pas ; les hôtels hors des remparts sont desservis jusqu'à l'entrée. Les sources indiquent environ 190 à 200 km et à peu près trois heures de route, et l'aéroport est de l'autre côté d'Agadir : gardez une large marge avant votre vol. Le prix dépend du type de véhicule ; nous vous le confirmons avant le trajet.",
      sections: [
        {
          heading: "Prise en charge depuis un riad de la médina",
          paragraphs: [
            "Les voitures n'entrent pas dans la médina d'Essaouira : le chauffeur attend au point le plus proche accessible en voiture. Demandez à votre riad quelle porte est la plus proche (souvent Bab Marrakech, Bab Sbaa côté port ou Bab Doukkala au nord) et indiquez cette porte, le nom du riad et un téléphone dans la réservation.",
            "Prévoyez le trajet à pied jusqu'à la porte avec vos bagages : un employé du riad ou un porteur avec chariot peut en général aider, si vous l'organisez la veille.",
          ],
        },
        {
          heading: "Choisir l'heure de départ",
          paragraphs: [
            "La route descend la côte par Tamri, Taghazout et Tamraght, puis traverse Agadir jusqu'à l'aéroport. Ce n'est pas une autoroute, et la circulation dans Agadir peut rallonger le trajet, surtout aux heures de pointe et en été.",
            "Indiquez l'heure de votre vol à la réservation : nous convenons alors avec vous de l'heure de prise en charge. Pour un vol international, on prévoit souvent d'arriver deux à trois heures avant le départ ; suivez d'abord les consignes de votre compagnie.",
          ],
        },
        {
          heading: "Planches de surf et matériel de kite",
          paragraphs: [
            "Signalez vos planches et sacs de kite, avec leur nombre et leur longueur, à la réservation. Ils déterminent le type de véhicule, et une housse de surf entre rarement dans une berline. Nous vous confirmons avant le trajet si et comment nous pouvons les transporter.",
          ],
        },
        {
          heading: "Car ou transfert privé ?",
          paragraphs: [
            "Il n'y a pas de train sur ce trajet. Les cars CTM (et, selon certaines sources, Supratours) relient Essaouira et Agadir et coûtent moins cher par personne, mais ils partent à heures fixes et il reste à rejoindre l'aéroport depuis la gare routière ; vérifiez les horaires en vigueur auprès des compagnies. Le transfert privé va de porte à porte sans correspondance, plus simple avec un vol matinal, des enfants, un groupe ou beaucoup de bagages.",
          ],
        },
      ],
      faq: [
        {
          q: "Quel est le prix d'un taxi d'Essaouira à l'aéroport d'Agadir ?",
          topic: "cost",
          a: "Le prix dépend du type de véhicule et de votre adresse exacte. Envoyez votre trajet sur WhatsApp : nous vous confirmons un prix fixe avant le trajet.",
        },
        {
          q: "Combien de temps faut-il d'Essaouira à l'aéroport d'Agadir ?",
          a: "Les sources indiquent environ 190 à 200 km et à peu près trois heures de route, parfois plus selon la circulation dans Agadir. Nous vous indiquons la durée prévue à la réservation.",
        },
        {
          q: "À quelle heure le chauffeur viendra-t-il me chercher ?",
          topic: "meeting",
          a: "Nous convenons avec vous de l'heure et du lieu exact de prise en charge à la réservation, selon l'heure de votre vol. Comptez environ trois heures de route, plus le délai d'enregistrement demandé par votre compagnie.",
        },
        {
          q: "Le chauffeur peut-il venir jusqu'à la porte de mon riad ?",
          a: "Pas dans la médina, fermée aux voitures. Le chauffeur utilise la porte ou le parking le plus proche ; demandez lequel à votre riad et organisez l'aide pour les bagages.",
        },
        {
          q: "Puis-je réserver aussi le trajet depuis l'aéroport ?",
          topic: "return",
          a: "Le trajet de l'aéroport d'Agadir à Essaouira a sa propre page (bouton « Trajet inverse »), ou demandez les deux trajets dans le même message WhatsApp.",
        },
        {
          q: "Comment réserver ?",
          a: "Envoyez votre trajet sur WhatsApp ou appelez-nous : date, heure, numéro de vol, adresse, nombre de passagers, bagages et type de véhicule souhaité (berline ou SUV, minivan ou van). Nous vous confirmons le type de véhicule et le prix avant le trajet.",
        },
      ],
    },
  },

  "rak-taghazout": {
    en: {
      title: "Marrakech Airport to Taghazout & Tamraght | Atlas Bay",
      description:
        "Private transfer from Marrakech Menara Airport (RAK) to Taghazout, Taghazout Bay and Tamraght: about three hours or more by road, surfboards, village drop-off.",
      h1: "Marrakech airport to Taghazout & Tamraght transfer",
      answer:
        "Taghazout and Tamraght are neighbouring surf villages on the coast road north of Agadir. A private transfer collects you at Marrakech Menara Airport (RAK), takes the A7 motorway towards Agadir, then the coast road north, and drops you at your hotel, surf camp or apartment, or at the nearest point a car can reach in the village. Sources put the drive at roughly 260 to 280 km and about three to three and a half hours. The price depends on the vehicle type; we confirm it before the ride.",
      sections: [
        {
          heading: "The drive from Marrakech",
          paragraphs: [
            "Most of the trip is on the A7 motorway across the High Atlas towards Agadir. Near Agadir the car leaves the motorway and heads north along the coast past Aourir to Tamraght, then Taghazout a little further on. Journey time depends on traffic around Agadir and on stops; we give you the expected time when you book.",
            "If you want a break on the way, ask when you book. We confirm whether a stop is possible, and any extra cost, before the ride. Tell us whether tolls matter to you: we tell you whether tolls are included when we confirm the price.",
          ],
        },
        {
          heading: "Surfboards and bulky luggage",
          paragraphs: [
            "Boards are the main thing to plan. Tell us how many boards you carry and their length when you book, because they decide the vehicle: a board bag rarely fits in a standard sedan, and groups with several boards usually need a minivan or a van.",
            "We confirm before the ride whether and how we can carry your boards.",
          ],
        },
        {
          heading: "Drop-off at hotels, surf camps and apartments",
          paragraphs: [
            "Taghazout village has narrow lanes and steps down to the beach, so cars cannot reach every door. The driver stops at the nearest point a car can reach. Many surf camps send someone to meet arrivals; tell your camp your arrival time and pass on the driver's contact.",
            "Hotels in the Taghazout Bay resort area, on the coast road near the village, and most places in Tamraght along the main road are reached by car up to the entrance.",
          ],
        },
        {
          heading: "Bus, shuttle or private transfer?",
          paragraphs: [
            "There is no train to Agadir or the surf coast. CTM and Supratours coaches run from Marrakech to Agadir and cost less per person, but they leave from stations in the city, not from the airport, and you then need a local bus or taxi up the coast. Shared surf shuttles also run, charged per seat; check their current times directly.",
            "A private transfer is priced per vehicle, leaves when you land and goes straight to the village with no change, which suits groups, families, late arrivals and anyone with boards.",
          ],
        },
        {
          heading: "Is Agadir airport closer?",
          paragraphs: [
            "Yes. Agadir Al Massira Airport is much closer to Taghazout, and that trip has its own page. Flying into Marrakech still makes sense if your flight is cheaper or you combine the coast with a stay in Marrakech. The return trip, from Taghazout to Marrakech airport, has its own page too (use the Reverse trip switch), or ask for both trips in the same WhatsApp message.",
          ],
        },
      ],
      faq: [
        {
          q: "How much is a transfer from Marrakech airport to Taghazout?",
          topic: "cost",
          a: "The price depends on the vehicle type and your exact address; surfboards can change the vehicle type. Send your trip on WhatsApp and we confirm a fixed price before the ride.",
        },
        {
          q: "How long is the drive from Marrakech airport to Taghazout or Tamraght?",
          a: "Sources put it at roughly 260 to 280 km and about three to three and a half hours, depending on traffic around Agadir and stops. We give you the expected journey time when you book.",
        },
        {
          q: "Where do I meet the driver at Marrakech airport?",
          topic: "meeting",
          a: "You come out into the public arrivals area after baggage claim. We confirm the exact meeting point and the driver's contact on WhatsApp before you land.",
        },
        {
          q: "Can I bring my surfboard?",
          topic: "boards",
          a: "Tell us how many boards you have and their length when you book; we confirm before the ride whether and how we can carry them.",
        },
        {
          q: "Which places are covered: Taghazout, Taghazout Bay, Tamraght?",
          topic: "coverage",
          a: "This page is for trips to Taghazout village, the Taghazout Bay resort area and Tamraght, on the same coast road north of Agadir. Tell us the exact address of your hotel or surf camp when you book; we confirm it and the price before the ride.",
        },
        {
          q: "How do I book?",
          a: "Send your trip on WhatsApp or call us: date, time, flight number, address, number of passengers, luggage and the vehicle type you want (sedan or SUV, minivan or van). We confirm the vehicle type and the price before the ride.",
        },
      ],
    },
    fr: {
      title: "Aéroport de Marrakech – Taghazout et Tamraght | Atlas Bay",
      description:
        "Transfert privé de l'aéroport Marrakech Menara (RAK) à Taghazout, Taghazout Bay et Tamraght : trois heures de route ou plus, planches de surf, dépose au village.",
      h1: "Transfert de l'aéroport de Marrakech à Taghazout et Tamraght",
      answer:
        "Taghazout et Tamraght sont deux villages de surf voisins sur la route côtière au nord d'Agadir. Le transfert privé vous prend en charge à l'aéroport Marrakech Menara (RAK), emprunte l'autoroute A7 vers Agadir puis la route côtière vers le nord, et vous dépose à votre hôtel, surf camp ou appartement, ou au point le plus proche accessible en voiture dans le village. Les sources indiquent environ 260 à 280 km et trois heures à trois heures et demie de route. Le prix dépend du type de véhicule ; nous vous le confirmons avant le trajet.",
      sections: [
        {
          heading: "La route depuis Marrakech",
          paragraphs: [
            "L'essentiel du trajet se fait sur l'autoroute A7, qui franchit le Haut Atlas vers Agadir. Près d'Agadir, la voiture quitte l'autoroute et remonte la côte vers le nord par Aourir jusqu'à Tamraght, puis Taghazout un peu plus loin. La durée dépend de la circulation autour d'Agadir et des pauses ; nous vous l'indiquons à la réservation.",
            "Si vous souhaitez une pause en route, demandez-le à la réservation : nous vous confirmons avant le trajet si l'arrêt est possible, et à quel prix. Nous vous disons aussi si les péages sont inclus quand nous confirmons le prix.",
          ],
        },
        {
          heading: "Planches de surf et bagages encombrants",
          paragraphs: [
            "Les planches sont le point à anticiper. Indiquez leur nombre et leur longueur à la réservation, car elles déterminent le véhicule : une housse de surf entre rarement dans une berline, et un groupe avec plusieurs planches a souvent besoin d'un minivan ou d'un van.",
            "Nous vous confirmons avant le trajet si et comment nous pouvons transporter vos planches.",
          ],
        },
        {
          heading: "Dépose aux hôtels, surf camps et appartements",
          paragraphs: [
            "Le village de Taghazout a des ruelles étroites et des escaliers vers la plage : une voiture n'accède pas à toutes les portes. Le chauffeur s'arrête au point le plus proche accessible. Beaucoup de surf camps viennent chercher les arrivants : donnez votre heure d'arrivée à votre camp et transmettez-lui le contact du chauffeur.",
            "Les hôtels de la station de Taghazout Bay, sur la route côtière près du village, et la plupart des adresses de Tamraght le long de la route principale sont accessibles en voiture jusqu'à l'entrée.",
          ],
        },
        {
          heading: "Car, navette ou transfert privé ?",
          paragraphs: [
            "Aucun train ne va jusqu'à Agadir ni sur la côte du surf. Les cars CTM et Supratours relient Marrakech à Agadir et coûtent moins cher par personne, mais ils partent de gares en ville, pas de l'aéroport, et il faut ensuite un bus local ou un taxi pour remonter la côte. Des navettes surf partagées existent aussi, au prix par place ; vérifiez leurs horaires directement auprès d'elles.",
            "Le transfert privé est facturé par véhicule, part à votre arrivée et va directement au village sans correspondance : idéal pour un groupe, une famille, une arrivée tardive ou des planches.",
          ],
        },
        {
          heading: "L'aéroport d'Agadir est-il plus proche ?",
          paragraphs: [
            "Oui. L'aéroport Agadir Al Massira est bien plus proche de Taghazout, et ce trajet a sa propre page. Arriver à Marrakech reste intéressant si le vol est moins cher ou si vous combinez la côte avec un séjour à Marrakech. Le retour, de Taghazout à l'aéroport de Marrakech, a aussi sa propre page (bouton « Trajet inverse »), ou demandez les deux trajets dans le même message WhatsApp.",
          ],
        },
      ],
      faq: [
        {
          q: "Combien coûte un transfert de l'aéroport de Marrakech à Taghazout ?",
          topic: "cost",
          a: "Le prix dépend du type de véhicule et de votre adresse exacte ; les planches de surf peuvent changer le type de véhicule. Envoyez votre trajet sur WhatsApp : nous vous confirmons un prix fixe avant le trajet.",
        },
        {
          q: "Combien de temps de route de l'aéroport de Marrakech à Taghazout ?",
          a: "Les sources indiquent environ 260 à 280 km et trois heures à trois heures et demie, selon la circulation autour d'Agadir et les pauses. Nous vous indiquons la durée prévue à la réservation.",
        },
        {
          q: "Où retrouver le chauffeur à l'aéroport de Marrakech ?",
          topic: "meeting",
          a: "Vous sortez dans la zone publique des arrivées après les bagages. Nous vous confirmons le point de rencontre exact et le contact du chauffeur sur WhatsApp avant votre atterrissage.",
        },
        {
          q: "Puis-je emporter ma planche de surf ?",
          topic: "boards",
          a: "Indiquez-nous le nombre et la longueur de vos planches à la réservation : nous vous confirmons avant le trajet si et comment nous pouvons les transporter.",
        },
        {
          q: "Quels lieux sont desservis : Taghazout, Taghazout Bay, Tamraght ?",
          topic: "coverage",
          a: "Cette page concerne les trajets vers le village de Taghazout, la station de Taghazout Bay et Tamraght, sur la même route côtière au nord d'Agadir. Indiquez-nous l'adresse exacte de votre hôtel ou surf camp à la réservation : nous vous confirmons la prise en charge et le prix avant le trajet.",
        },
        {
          q: "Comment réserver ?",
          a: "Envoyez votre trajet sur WhatsApp ou appelez-nous : date, heure, numéro de vol, adresse, nombre de passagers, bagages et type de véhicule souhaité (berline ou SUV, minivan ou van). Nous vous confirmons le type de véhicule et le prix avant le trajet.",
        },
      ],
    },
  },

  "taghazout-rak": {
    en: {
      title: "Taghazout to Marrakech Airport Transfer | Atlas Bay",
      description:
        "Private transfer from your Taghazout or Tamraght hotel, surf camp or apartment to Marrakech Menara Airport (RAK): about three hours or more, pickup time, surfboards.",
      h1: "Taghazout & Tamraght to Marrakech airport transfer",
      answer:
        "A private transfer from Taghazout or Tamraght to Marrakech Menara Airport (RAK) is a car booked in advance for your group only. The driver collects you at your hotel, surf camp or the nearest point a car can reach in the village, drives south along the coast towards Agadir and then takes the A7 motorway to Marrakech. Sources put the drive at roughly 260 to 280 km and about three to three and a half hours, so leave a generous margin before your flight. The price depends on the vehicle type; we confirm it before the ride.",
      sections: [
        {
          heading: "Choosing your pickup time",
          paragraphs: [
            "This is a long road trip: count about three to three and a half hours of driving, plus time for traffic around Agadir and for any stop. Give your flight time when you book; we agree the pickup time with you then.",
            "Most travelers plan to reach the airport two to three hours before an international departure, and your airline's advice comes first.",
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
            "Tell us the number of boards and their length when you book. They decide the vehicle: a board bag rarely fits in a standard sedan, and groups with several boards usually need a larger vehicle. We confirm before the ride whether and how we can carry them.",
          ],
        },
        {
          heading: "Bus, shuttle or private transfer?",
          paragraphs: [
            "There is no train from the surf coast. The public option is a local bus or taxi into Agadir, then a CTM or Supratours coach to Marrakech, then a taxi to the airport: cheaper per person, but several changes, fixed times and hard with boards. Shared surf shuttles also run, charged per seat; check their current times directly.",
            "A private transfer goes door to door with no change, which is simpler for an early flight, a group, a family or bulky luggage. We tell you whether motorway tolls are included when we confirm the price.",
          ],
        },
      ],
      faq: [
        {
          q: "How much is a taxi from Taghazout to Marrakech airport?",
          topic: "cost",
          a: "The price depends on the vehicle type and your exact address; surfboards can change the vehicle type. Send your trip on WhatsApp and we confirm a fixed price before the ride.",
        },
        {
          q: "How long does it take from Taghazout to Marrakech airport?",
          a: "Sources put the drive at roughly 260 to 280 km and about three to three and a half hours, depending on traffic around Agadir and stops. We give you the expected journey time when you book.",
        },
        {
          q: "What time will the driver pick me up?",
          topic: "meeting",
          a: "We agree the pickup time and the exact pickup point with you when you book, based on your flight time. Leave a wide margin: the drive is long and your airline sets the check-in time.",
        },
        {
          q: "Can I bring my surfboard?",
          topic: "boards",
          a: "Tell us how many boards you have and their length when you book; we confirm before the ride whether and how we can carry them.",
        },
        {
          q: "Can I book the trip from Marrakech airport at the same time?",
          topic: "return",
          a: "The trip from Marrakech airport to Taghazout has its own page (use the Reverse trip switch), or ask for both trips in the same WhatsApp message.",
        },
        {
          q: "How do I book?",
          a: "Send your trip on WhatsApp or call us: date, time, flight number, address, number of passengers, luggage and the vehicle type you want (sedan or SUV, minivan or van). We confirm the vehicle type and the price before the ride.",
        },
      ],
    },
    fr: {
      title: "Taxi Taghazout – aéroport de Marrakech | Atlas Bay",
      description:
        "Transfert privé de votre hôtel, surf camp ou appartement à Taghazout ou Tamraght vers l'aéroport Marrakech Menara (RAK) : trois heures de route ou plus, planches.",
      h1: "Transfert de Taghazout et Tamraght à l'aéroport de Marrakech",
      answer:
        "Un transfert privé de Taghazout ou Tamraght vers l'aéroport Marrakech Menara (RAK), c'est une voiture réservée à l'avance pour votre seul groupe. Le chauffeur vous prend à votre hôtel, à votre surf camp ou au point le plus proche accessible en voiture dans le village, descend la côte vers Agadir puis emprunte l'autoroute A7 jusqu'à Marrakech. Les sources indiquent environ 260 à 280 km et trois heures à trois heures et demie de route : gardez une large marge avant votre vol. Le prix dépend du type de véhicule ; nous vous le confirmons avant le trajet.",
      sections: [
        {
          heading: "Choisir l'heure de départ",
          paragraphs: [
            "C'est un long trajet : comptez trois heures à trois heures et demie de route, plus la circulation autour d'Agadir et les éventuelles pauses. Indiquez l'heure de votre vol à la réservation : nous convenons alors avec vous de l'heure de prise en charge.",
            "Pour un vol international, on prévoit souvent d'arriver deux à trois heures avant le départ ; suivez d'abord les consignes de votre compagnie.",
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
            "Indiquez le nombre et la longueur de vos planches à la réservation. Elles déterminent le véhicule : une housse de surf entre rarement dans une berline, et un groupe avec plusieurs planches a souvent besoin d'un véhicule plus grand. Nous vous confirmons avant le trajet si et comment nous pouvons les transporter.",
          ],
        },
        {
          heading: "Car, navette ou transfert privé ?",
          paragraphs: [
            "Aucun train ne dessert la côte du surf. En transport public, il faut un bus local ou un taxi jusqu'à Agadir, puis un car CTM ou Supratours jusqu'à Marrakech, puis un taxi jusqu'à l'aéroport : moins cher par personne, mais plusieurs correspondances, des horaires fixes et peu pratique avec des planches. Des navettes surf partagées existent aussi, au prix par place ; vérifiez leurs horaires directement auprès d'elles.",
            "Le transfert privé va de porte à porte sans correspondance, plus simple pour un vol matinal, un groupe, une famille ou des bagages encombrants. Nous vous disons si les péages d'autoroute sont inclus quand nous confirmons le prix.",
          ],
        },
      ],
      faq: [
        {
          q: "Quel est le prix d'un taxi de Taghazout à l'aéroport de Marrakech ?",
          topic: "cost",
          a: "Le prix dépend du type de véhicule et de votre adresse exacte ; les planches de surf peuvent changer le type de véhicule. Envoyez votre trajet sur WhatsApp : nous vous confirmons un prix fixe avant le trajet.",
        },
        {
          q: "Combien de temps faut-il de Taghazout à l'aéroport de Marrakech ?",
          a: "Les sources indiquent environ 260 à 280 km et trois heures à trois heures et demie de route, selon la circulation autour d'Agadir et les pauses. Nous vous indiquons la durée prévue à la réservation.",
        },
        {
          q: "À quelle heure le chauffeur viendra-t-il me chercher ?",
          topic: "meeting",
          a: "Nous convenons avec vous de l'heure et du lieu exact de prise en charge à la réservation, selon l'heure de votre vol. Gardez une large marge : la route est longue et votre compagnie fixe l'heure d'enregistrement.",
        },
        {
          q: "Puis-je emporter ma planche de surf ?",
          topic: "boards",
          a: "Indiquez-nous le nombre et la longueur de vos planches à la réservation : nous vous confirmons avant le trajet si et comment nous pouvons les transporter.",
        },
        {
          q: "Puis-je réserver aussi le trajet depuis l'aéroport de Marrakech ?",
          topic: "return",
          a: "Le trajet de l'aéroport de Marrakech à Taghazout a sa propre page (bouton « Trajet inverse »), ou demandez les deux trajets dans le même message WhatsApp.",
        },
        {
          q: "Comment réserver ?",
          a: "Envoyez votre trajet sur WhatsApp ou appelez-nous : date, heure, numéro de vol, adresse, nombre de passagers, bagages et type de véhicule souhaité (berline ou SUV, minivan ou van). Nous vous confirmons le type de véhicule et le prix avant le trajet.",
        },
      ],
    },
  },

  "imsouane-aga": {
    en: {
      title: "Imsouane to Agadir Airport Transfer & Taxi | Atlas Bay",
      description:
        "Private taxi transfer from Imsouane to Agadir Al Massira Airport (AGA): pickup at the Bay or the harbour, around two hours by road, surfboards and pickup time.",
      h1: "Imsouane to Agadir airport transfer",
      answer:
        "A private transfer from Imsouane to Agadir Al Massira Airport (AGA) is a car booked in advance for your group only. The driver collects you at your guesthouse or the nearest point a car can reach, climbs the narrow road out of the village, follows the N1 coast road south through Tamri, Taghazout and Tamraght, then crosses Agadir to the airport. Sources put the drive at roughly 110 to 120 km and about two hours. The price depends on the vehicle type; we confirm it before the ride.",
      sections: [
        {
          heading: "Pickup at the Bay or the harbour",
          paragraphs: [
            "Imsouane has two ends: the harbour side, with the Cathedral Point headland, and the long bay. Give the exact name of your accommodation and a phone number so the driver goes to the right end.",
            "Some guesthouses sit on lanes a car cannot use, so the driver waits at the nearest point the car can reach. Ask your host where cars usually collect guests and whether someone can help with luggage and boards.",
          ],
        },
        {
          heading: "Choosing your pickup time",
          paragraphs: [
            "The last stretch out of the village is narrow and winding, and the airport lies on the far side of Agadir, so traffic in the city can add time, especially at rush hour and in summer. Give your flight time when you book; we agree the pickup time with you then.",
            "Most travelers plan to reach the airport two to three hours before an international departure, and your airline's advice comes first.",
          ],
        },
        {
          heading: "Surfboards on the way home",
          paragraphs: [
            "Tell us the number of boards and their length when you book. They decide the vehicle: a board bag rarely fits in a standard sedan, and groups with several boards usually need a larger vehicle. We confirm before the ride whether and how we can carry them.",
          ],
        },
        {
          heading: "Grand taxi, shuttle or private transfer?",
          paragraphs: [
            "There is no train or direct public bus from Imsouane to the airport. Grand taxis and buses usually mean at least one change along the coast and another in Agadir, and negotiating fares; shared surf shuttles, charged per seat, also serve the coast and suit a solo traveler with flexible times.",
            "A private transfer is priced per vehicle and goes door to door with no change, which is simpler for an early flight, a group or anyone with boards.",
          ],
        },
      ],
      faq: [
        {
          q: "How much is a taxi from Imsouane to Agadir airport?",
          topic: "cost",
          a: "The price depends on the vehicle type and your exact address; surfboards can change the vehicle type. Send your trip on WhatsApp and we confirm a fixed price before the ride.",
        },
        {
          q: "How long does it take from Imsouane to Agadir airport?",
          a: "Sources put the drive at roughly 110 to 120 km and about two hours, a little more with traffic in Agadir. We give you the expected journey time when you book.",
        },
        {
          q: "What time will the driver pick me up?",
          topic: "meeting",
          a: "We agree the pickup time and the exact pickup point (Bay or harbour side) with you when you book, based on your flight time.",
        },
        {
          q: "Can I bring my surfboard?",
          topic: "boards",
          a: "Tell us how many boards you have and their length when you book; we confirm before the ride whether and how we can carry them.",
        },
        {
          q: "Can I book the trip from the airport at the same time?",
          topic: "return",
          a: "The trip from Agadir airport to Imsouane has its own page (use the Reverse trip switch), or ask for both trips in the same WhatsApp message.",
        },
        {
          q: "How do I book?",
          a: "Send your trip on WhatsApp or call us: date, time, flight number, address, number of passengers, luggage and the vehicle type you want (sedan or SUV, minivan or van). We confirm the vehicle type and the price before the ride.",
        },
      ],
    },
    fr: {
      title: "Taxi Imsouane – aéroport d'Agadir : transfert privé | Atlas Bay",
      description:
        "Transfert privé d'Imsouane vers l'aéroport Agadir Al Massira (AGA) : prise en charge côté baie ou côté port, environ deux heures de route, planches de surf, horaire.",
      h1: "Transfert d'Imsouane à l'aéroport d'Agadir",
      answer:
        "Un transfert privé d'Imsouane vers l'aéroport Agadir Al Massira (AGA), c'est une voiture réservée à l'avance pour votre seul groupe. Le chauffeur vous prend à votre maison d'hôtes ou au point le plus proche accessible en voiture, remonte la petite route qui sort du village, descend la route côtière N1 par Tamri, Taghazout et Tamraght, puis traverse Agadir jusqu'à l'aéroport. Les sources indiquent environ 110 à 120 km et à peu près deux heures de route. Le prix dépend du type de véhicule ; nous vous le confirmons avant le trajet.",
      sections: [
        {
          heading: "Prise en charge côté baie ou côté port",
          paragraphs: [
            "Imsouane a deux côtés : le port, avec le spot de Cathedral Point, et la longue baie. Indiquez le nom exact de votre hébergement et un téléphone pour que le chauffeur aille du bon côté.",
            "Certaines maisons d'hôtes donnent sur des ruelles non carrossables : le chauffeur attend alors au point le plus proche accessible en voiture. Demandez à votre hôte où les voitures prennent habituellement les clients et si quelqu'un peut aider pour les bagages et les planches.",
          ],
        },
        {
          heading: "Choisir l'heure de départ",
          paragraphs: [
            "La sortie du village se fait par une route étroite et sinueuse, et l'aéroport est de l'autre côté d'Agadir : la circulation en ville peut rallonger le trajet, surtout aux heures de pointe et en été. Indiquez l'heure de votre vol à la réservation : nous convenons alors avec vous de l'heure de prise en charge.",
            "Pour un vol international, on prévoit souvent d'arriver deux à trois heures avant le départ ; suivez d'abord les consignes de votre compagnie.",
          ],
        },
        {
          heading: "Planches de surf au retour",
          paragraphs: [
            "Indiquez le nombre et la longueur de vos planches à la réservation. Elles déterminent le véhicule : une housse de surf entre rarement dans une berline, et un groupe avec plusieurs planches a souvent besoin d'un véhicule plus grand. Nous vous confirmons avant le trajet si et comment nous pouvons les transporter.",
          ],
        },
        {
          heading: "Grand taxi, navette ou transfert privé ?",
          paragraphs: [
            "Il n'y a ni train ni bus direct d'Imsouane à l'aéroport. Grands taxis et bus imposent en général au moins une correspondance sur la côte, puis une autre à Agadir, et des prix à négocier ; des navettes surf partagées, au prix par place, desservent aussi la côte, pratiques pour un voyageur seul et flexible.",
            "Le transfert privé est facturé par véhicule et va de porte à porte sans correspondance : plus simple pour un vol matinal, un groupe ou des planches.",
          ],
        },
      ],
      faq: [
        {
          q: "Quel est le prix d'un taxi d'Imsouane à l'aéroport d'Agadir ?",
          topic: "cost",
          a: "Le prix dépend du type de véhicule et de votre adresse exacte ; les planches de surf peuvent changer le type de véhicule. Envoyez votre trajet sur WhatsApp : nous vous confirmons un prix fixe avant le trajet.",
        },
        {
          q: "Combien de temps faut-il d'Imsouane à l'aéroport d'Agadir ?",
          a: "Les sources indiquent environ 110 à 120 km et à peu près deux heures de route, un peu plus selon la circulation dans Agadir. Nous vous indiquons la durée prévue à la réservation.",
        },
        {
          q: "À quelle heure le chauffeur viendra-t-il me chercher ?",
          topic: "meeting",
          a: "Nous convenons avec vous de l'heure et du lieu exact de prise en charge (côté baie ou côté port) à la réservation, selon l'heure de votre vol.",
        },
        {
          q: "Puis-je emporter ma planche de surf ?",
          topic: "boards",
          a: "Indiquez-nous le nombre et la longueur de vos planches à la réservation : nous vous confirmons avant le trajet si et comment nous pouvons les transporter.",
        },
        {
          q: "Puis-je réserver aussi le trajet depuis l'aéroport ?",
          topic: "return",
          a: "Le trajet de l'aéroport d'Agadir à Imsouane a sa propre page (bouton « Trajet inverse »), ou demandez les deux trajets dans le même message WhatsApp.",
        },
        {
          q: "Comment réserver ?",
          a: "Envoyez votre trajet sur WhatsApp ou appelez-nous : date, heure, numéro de vol, adresse, nombre de passagers, bagages et type de véhicule souhaité (berline ou SUV, minivan ou van). Nous vous confirmons le type de véhicule et le prix avant le trajet.",
        },
      ],
    },
  },

  "tng-tetouan": {
    en: {
      title: "Tangier Airport to Tetouan Transfer & Taxi | Atlas Bay",
      description:
        "Private transfer from Tangier Ibn Battouta Airport (TNG) to Tetouan: about an hour by road, drop-off near the medina, hotels on the coast and per-vehicle prices.",
      h1: "Tangier airport to Tetouan transfer",
      answer:
        "Tetouan is a historic city between the Rif mountains and the Mediterranean, east of Tangier; its medina is a UNESCO World Heritage Site. A private transfer collects you at Tangier Ibn Battouta Airport (TNG) and drives you straight to your hotel, riad or apartment. Sources put the drive at roughly 60 to 75 km and about 1 hour to 1 hour 15 minutes, depending on traffic. Cars cannot drive into the medina, so for a riad the driver stops at the nearest point the car can reach. The price depends on the vehicle type; we confirm it before the ride.",
      sections: [
        {
          heading: "The drive from the airport",
          paragraphs: [
            "Tangier airport sits at Boukhalef, south-west of Tangier, so a private car heads east towards Tetouan without crossing the city centre. Sources put the road at roughly 60 to 75 km and about 1 hour to 1 hour 15 minutes; we give you the expected journey time when you book.",
            "If you want a stop on the way, ask when you book. We confirm whether a stop is possible, and any extra cost, before the ride.",
          ],
        },
        {
          heading: "Arriving at a riad in the Tetouan medina",
          paragraphs: [
            "The lanes of the medina are too narrow for cars. The driver stops at the nearest gate, square or car park, and you walk the last stretch, sometimes on steps or cobbles.",
            "Ask your riad which entrance to use and whether someone can meet you there, and put the riad's name and phone number in your booking.",
          ],
        },
        {
          heading: "Hotels in the new town and on the coast",
          paragraphs: [
            "Hotels and apartments in the newer parts of Tetouan, and resorts on the coast nearby such as Martil or Cabo Negro, are reached by car up to the entrance. Give the full address when you book; we confirm the destination and the price before the ride.",
          ],
        },
        {
          heading: "Bus, grand taxi or private transfer?",
          paragraphs: [
            "There is no train to Tetouan. CTM coaches and shared grand taxis link Tangier and Tetouan, but they leave from the city, not from the airport, so you first need a taxi into Tangier. They cost less per person.",
            "A private transfer is priced per vehicle, leaves when you land and goes door to door with no change, which suits families, groups, a lot of luggage and late arrivals.",
          ],
        },
        {
          heading: "Going back to the airport",
          paragraphs: [
            "The trip from Tetouan to Tangier airport has its own page (use the Reverse trip switch), or ask for both trips in the same WhatsApp message.",
          ],
        },
      ],
      faq: [
        {
          q: "How much is a taxi from Tangier airport to Tetouan?",
          topic: "cost",
          a: "The price depends on the vehicle type and your exact address. Send your trip on WhatsApp and we confirm a fixed price before the ride.",
        },
        {
          q: "How long is the drive from Tangier airport to Tetouan?",
          a: "Sources put it at roughly 60 to 75 km, about 1 hour to 1 hour 15 minutes depending on traffic. We give you the expected journey time when you book.",
        },
        {
          q: "Can the car reach my riad in the Tetouan medina?",
          a: "No. Cars cannot drive into the medina, so the driver stops at the nearest point the car can reach. Ask your riad which entrance to use and whether someone can meet you.",
        },
        {
          q: "Where do I meet the driver at Tangier airport?",
          topic: "meeting",
          a: "You come out into the public arrivals area after baggage claim. We confirm the exact meeting point and the driver's contact on WhatsApp before you land.",
        },
        {
          q: "Can I book the return trip at the same time?",
          topic: "return",
          a: "The trip from Tetouan to Tangier airport has its own page (use the Reverse trip switch). To book both, ask for both trips in the same WhatsApp message.",
        },
        {
          q: "How do I book?",
          a: "Send your trip on WhatsApp or call us: date, time, flight number, address, number of passengers, luggage and the vehicle type you want (sedan or SUV, minivan or van). We confirm the vehicle type and the price before the ride.",
        },
      ],
    },
    fr: {
      title: "Taxi aéroport Tanger – Tétouan : transfert privé | Atlas Bay",
      description:
        "Transfert privé de l'aéroport Tanger Ibn Battouta (TNG) à Tétouan : environ une heure de route, dépose près de la médina, hôtels de la côte, prix par véhicule.",
      h1: "Transfert de l'aéroport de Tanger à Tétouan",
      answer:
        "Tétouan est une ville historique entre le Rif et la Méditerranée, à l'est de Tanger ; sa médina est inscrite au patrimoine mondial de l'UNESCO. Le transfert privé vous prend en charge à l'aéroport Tanger Ibn Battouta (TNG) et vous conduit directement à votre hôtel, riad ou appartement. Les sources indiquent environ 60 à 75 km, soit 1 h à 1 h 15 de route selon la circulation. Les voitures n'entrent pas dans la médina : pour un riad, le chauffeur s'arrête au point accessible le plus proche. Le prix dépend du type de véhicule ; nous vous le confirmons avant le trajet.",
      sections: [
        {
          heading: "La route depuis l'aéroport",
          paragraphs: [
            "L'aéroport de Tanger se trouve à Boukhalef, au sud-ouest de la ville : la voiture part directement vers l'est sans traverser le centre de Tanger. Les sources indiquent environ 60 à 75 km et 1 h à 1 h 15 de route ; nous vous donnons la durée prévue à la réservation.",
            "Si vous souhaitez une pause en route, demandez-le à la réservation. Nous vous confirmons avant le trajet si l'arrêt est possible, et à quel prix.",
          ],
        },
        {
          heading: "Arriver à un riad dans la médina de Tétouan",
          paragraphs: [
            "Les ruelles de la médina sont trop étroites pour les voitures. Le chauffeur s'arrête à la porte, à la place ou au parking le plus proche, et vous finissez à pied, parfois sur des marches ou des pavés.",
            "Demandez à votre riad quelle entrée utiliser et si quelqu'un peut venir vous y chercher, et indiquez son nom et son téléphone dans la réservation.",
          ],
        },
        {
          heading: "Hôtels de la ville nouvelle et de la côte",
          paragraphs: [
            "Les hôtels et appartements des quartiers récents de Tétouan, ainsi que les stations balnéaires voisines comme Martil ou Cabo Negro, sont accessibles en voiture jusqu'à l'entrée. Indiquez l'adresse complète à la réservation ; nous vous confirmons la destination et le prix avant le trajet.",
          ],
        },
        {
          heading: "Car, grand taxi ou transfert privé ?",
          paragraphs: [
            "Il n'y a pas de train pour Tétouan. Les cars CTM et les grands taxis collectifs relient Tanger et Tétouan, mais ils partent de la ville, pas de l'aéroport : il faut d'abord un taxi jusqu'à Tanger. Ils coûtent moins cher par personne.",
            "Le transfert privé est facturé par véhicule, part à votre arrivée et va de porte à porte sans changement, pratique pour une famille, un groupe, beaucoup de bagages ou une arrivée tardive.",
          ],
        },
        {
          heading: "Le retour vers l'aéroport",
          paragraphs: [
            "Le trajet de Tétouan à l'aéroport de Tanger a sa propre page (bouton « Trajet inverse »), ou demandez les deux trajets dans le même message WhatsApp.",
          ],
        },
      ],
      faq: [
        {
          q: "Quel est le prix d'un taxi de l'aéroport de Tanger à Tétouan ?",
          topic: "cost",
          a: "Le prix dépend du type de véhicule et de votre adresse exacte. Envoyez votre trajet sur WhatsApp : nous vous confirmons un prix fixe avant le trajet.",
        },
        {
          q: "Combien de temps dure le trajet de l'aéroport de Tanger à Tétouan ?",
          a: "Les sources indiquent environ 60 à 75 km, soit 1 h à 1 h 15 selon la circulation. Nous vous donnons la durée prévue à la réservation.",
        },
        {
          q: "La voiture peut-elle aller jusqu'à mon riad dans la médina de Tétouan ?",
          a: "Non. Les voitures n'entrent pas dans la médina : le chauffeur s'arrête au point accessible le plus proche. Demandez à votre riad quelle entrée utiliser et si quelqu'un peut vous y attendre.",
        },
        {
          q: "Où retrouver le chauffeur à l'aéroport de Tanger ?",
          topic: "meeting",
          a: "Vous sortez dans la zone publique des arrivées après les bagages. Nous vous confirmons le point de rencontre exact et le contact du chauffeur sur WhatsApp avant votre atterrissage.",
        },
        {
          q: "Puis-je réserver aussi le trajet retour ?",
          topic: "return",
          a: "Le trajet de Tétouan à l'aéroport de Tanger a sa propre page (bouton « Trajet inverse »). Pour réserver les deux, demandez-les dans le même message WhatsApp.",
        },
        {
          q: "Comment réserver ?",
          a: "Envoyez votre trajet sur WhatsApp ou appelez-nous : date, heure, numéro de vol, adresse, nombre de passagers, bagages et type de véhicule souhaité (berline ou SUV, minivan ou van). Nous vous confirmons le type de véhicule et le prix avant le trajet.",
        },
      ],
    },
  },

  "tetouan-tng": {
    en: {
      title: "Tetouan to Tangier Airport Transfer & Taxi | Atlas Bay",
      description:
        "Private transfer from your Tetouan hotel or riad to Tangier Ibn Battouta Airport (TNG): pickup near the medina, about an hour by road, timing and prices.",
      h1: "Tetouan to Tangier airport transfer",
      answer:
        "A private transfer from Tetouan to Tangier Ibn Battouta Airport (TNG) is a car booked in advance for your group only. Hotels and apartments are collected at the door; if you stay in the medina, the driver waits at the nearest point the car can reach, because cars cannot enter the lanes. Sources put the drive at roughly 60 to 75 km and about 1 hour to 1 hour 15 minutes. The price depends on the vehicle type; we confirm it before the ride.",
      sections: [
        {
          heading: "Pickup from a riad in the medina",
          paragraphs: [
            "Cars cannot drive into the Tetouan medina. Ask your riad which gate, square or car park is closest and put it in your booking, with the riad's name and a phone number.",
            "Plan the walk out with your luggage: riad staff can often help if you ask the day before.",
          ],
        },
        {
          heading: "Choosing your pickup time",
          paragraphs: [
            "Sources put the road at roughly 60 to 75 km and about 1 hour to 1 hour 15 minutes, more in heavy traffic. Add the walk out of the medina and the check-in time your airline asks for: most travelers plan to reach the airport two to three hours before an international departure. We agree the pickup time with you when you book.",
          ],
        },
        {
          heading: "Bus, grand taxi or private transfer?",
          paragraphs: [
            "There is no train from Tetouan. CTM coaches and shared grand taxis go to Tangier, but they arrive in the city, not at the airport, so you would need another taxi for the last part. They cost less per person.",
            "A private transfer goes door to door with no change, which is simpler with an early flight, children or a lot of luggage.",
          ],
        },
        {
          heading: "Coming back to Tetouan",
          paragraphs: [
            "The trip from Tangier airport to Tetouan has its own page (use the Reverse trip switch), or ask for both trips in the same WhatsApp message.",
          ],
        },
      ],
      faq: [
        {
          q: "How much is a transfer from Tetouan to Tangier airport?",
          topic: "cost",
          a: "The price depends on the vehicle type and your exact address. Send your trip on WhatsApp and we confirm a fixed price before the ride.",
        },
        {
          q: "How long does it take to get from Tetouan to Tangier airport?",
          a: "Sources put the drive at roughly 60 to 75 km, about 1 hour to 1 hour 15 minutes depending on traffic. Leave a wide margin for check-in.",
        },
        {
          q: "Is there a bus from Tetouan to Tangier airport?",
          a: "Coaches and shared grand taxis run from Tetouan to Tangier city, not to the airport, so you need another taxi for the last part. A private transfer takes you straight to the terminal.",
        },
        {
          q: "When will the driver pick me up?",
          topic: "meeting",
          a: "You give your flight time when you book, and we agree the pickup time and the exact pickup point with you, confirmed on WhatsApp.",
        },
        {
          q: "Can I book the trip from the airport at the same time?",
          topic: "return",
          a: "The arrival trip has its own page (use the Reverse trip switch). To book both, ask for both trips in the same WhatsApp message.",
        },
        {
          q: "How do I book?",
          a: "Send your trip on WhatsApp or call us: date, time, flight number, address, number of passengers, luggage and the vehicle type you want (sedan or SUV, minivan or van). We confirm the vehicle type and the price before the ride.",
        },
      ],
    },
    fr: {
      title: "Tétouan – aéroport de Tanger : transfert privé | Atlas Bay",
      description:
        "Transfert privé de votre hôtel ou riad à Tétouan vers l'aéroport Tanger Ibn Battouta (TNG) : prise en charge près de la médina, environ une heure de route, prix.",
      h1: "Transfert de Tétouan à l'aéroport de Tanger",
      answer:
        "Un transfert privé de Tétouan vers l'aéroport Tanger Ibn Battouta (TNG), c'est une voiture réservée à l'avance pour votre seul groupe. Hôtels et appartements sont desservis jusqu'à l'entrée ; si vous logez dans la médina, le chauffeur vous attend au point accessible le plus proche, car les voitures n'entrent pas dans les ruelles. Les sources indiquent environ 60 à 75 km, soit 1 h à 1 h 15 de route. Le prix dépend du type de véhicule ; nous vous le confirmons avant le trajet.",
      sections: [
        {
          heading: "Prise en charge depuis un riad de la médina",
          paragraphs: [
            "Les voitures n'entrent pas dans la médina de Tétouan. Demandez à votre riad quelle porte, place ou parking est le plus proche et indiquez-le dans la réservation, avec le nom du riad et un téléphone.",
            "Prévoyez la sortie à pied avec vos bagages : le personnel du riad peut souvent aider si vous le demandez la veille.",
          ],
        },
        {
          heading: "Choisir l'heure de départ",
          paragraphs: [
            "Les sources indiquent environ 60 à 75 km et 1 h à 1 h 15 de route, davantage si la circulation est chargée. Ajoutez la sortie de la médina et le délai d'enregistrement de votre compagnie : pour un vol international, on prévoit souvent d'arriver deux à trois heures avant le départ. Nous fixons avec vous l'heure de prise en charge à la réservation.",
          ],
        },
        {
          heading: "Bus, grand taxi ou transfert privé ?",
          paragraphs: [
            "Il n'y a pas de train au départ de Tétouan. Les cars CTM et les grands taxis collectifs vont à Tanger, mais ils arrivent en ville, pas à l'aéroport : il faut ensuite un autre taxi. Ils coûtent moins cher par personne.",
            "Le transfert privé va de porte à porte sans changement, plus simple avec un vol matinal, des enfants ou beaucoup de bagages.",
          ],
        },
        {
          heading: "Le trajet dans l'autre sens",
          paragraphs: [
            "Le trajet de l'aéroport de Tanger à Tétouan a sa propre page (bouton « Trajet inverse »), ou demandez les deux trajets dans le même message WhatsApp.",
          ],
        },
      ],
      faq: [
        {
          q: "Quel est le prix d'un transfert de Tétouan à l'aéroport de Tanger ?",
          topic: "cost",
          a: "Le prix dépend du type de véhicule et de votre adresse exacte. Envoyez votre trajet sur WhatsApp : nous vous confirmons un prix fixe avant le trajet.",
        },
        {
          q: "Combien de temps faut-il pour aller de Tétouan à l'aéroport de Tanger ?",
          a: "Les sources indiquent environ 60 à 75 km, soit 1 h à 1 h 15 selon la circulation. Gardez une large marge pour l'enregistrement.",
        },
        {
          q: "Y a-t-il un bus de Tétouan à l'aéroport de Tanger ?",
          a: "Les cars et les grands taxis collectifs vont de Tétouan au centre de Tanger, pas à l'aéroport : il faut ensuite un autre taxi. Le transfert privé vous dépose directement au terminal.",
        },
        {
          q: "À quelle heure le chauffeur vient-il me chercher ?",
          topic: "meeting",
          a: "Vous nous donnez l'heure de votre vol à la réservation, et nous fixons avec vous l'heure et le lieu exact de prise en charge, confirmés sur WhatsApp.",
        },
        {
          q: "Puis-je réserver aussi le trajet depuis l'aéroport ?",
          topic: "return",
          a: "Le trajet d'arrivée a sa propre page (bouton « Trajet inverse »). Pour réserver les deux, demandez-les dans le même message WhatsApp.",
        },
        {
          q: "Comment réserver ?",
          a: "Envoyez votre trajet sur WhatsApp ou appelez-nous : date, heure, numéro de vol, adresse, nombre de passagers, bagages et type de véhicule souhaité (berline ou SUV, minivan ou van). Nous vous confirmons le type de véhicule et le prix avant le trajet.",
        },
      ],
    },
  },

  "tng-chefchaouen": {
    en: {
      title: "Tangier Airport to Chefchaouen Transfer | Atlas Bay",
      description:
        "Private transfer from Tangier Ibn Battouta Airport (TNG) to Chefchaouen: about two to two and a half hours through the Rif, drop-off near the medina and prices.",
      h1: "Tangier airport to Chefchaouen transfer",
      answer:
        "Chefchaouen is the blue-washed mountain town of the Rif, south-east of Tangier. A private transfer collects you at Tangier Ibn Battouta Airport (TNG) and drives you straight there, usually by way of Tetouan. Sources put the drive at roughly 115 to 125 km and about 2 to 2.5 hours, sometimes more on the mountain road. The medina is steep and closed to cars, so the driver stops at the nearest point the car can reach. The price depends on the vehicle type; we confirm it before the ride.",
      sections: [
        {
          heading: "The road into the Rif",
          paragraphs: [
            "From the airport, the road heads east towards Tetouan, then climbs south into the Rif mountains on a winding road. Sources put the trip at roughly 115 to 125 km and about 2 to 2.5 hours; we give you the expected journey time when you book.",
            "If anyone in your group gets car sick on bends, tell us when you book. If you want a stop on the way, ask: we confirm whether a stop is possible, and any extra cost, before the ride.",
          ],
        },
        {
          heading: "Arriving at a riad in the medina",
          paragraphs: [
            "The Chefchaouen medina is built on a hillside, with steep lanes and steps that cars cannot use. The driver stops at the nearest gate, square or car park, and you walk the last stretch, often uphill.",
            "Ask your riad which entrance is closest and whether someone can meet you to help with luggage, and put the riad's name and phone number in your booking. Pack light if you can: wheeled suitcases are hard work on the steps.",
          ],
        },
        {
          heading: "Bus or private transfer?",
          paragraphs: [
            "There is no train to Chefchaouen. CTM coaches run from Tangier, but they leave from the city, not from the airport, so you first need a taxi into Tangier, then a ride of several hours. Coaches cost less per person.",
            "A private transfer is priced per vehicle, leaves when you land and goes door to door with no change, which suits families, groups, a lot of luggage and late arrivals, when a mountain road is easier in a car booked in advance.",
          ],
        },
        {
          heading: "Going back to the airport",
          paragraphs: [
            "The trip from Chefchaouen to Tangier airport has its own page (use the Reverse trip switch), or ask for both trips in the same WhatsApp message.",
          ],
        },
      ],
      faq: [
        {
          q: "How much is a transfer from Tangier airport to Chefchaouen?",
          topic: "cost",
          a: "The price depends on the vehicle type and your exact address. Send your trip on WhatsApp and we confirm a fixed price before the ride.",
        },
        {
          q: "How long is the drive from Tangier airport to Chefchaouen?",
          a: "Sources put it at roughly 115 to 125 km and about 2 to 2.5 hours, depending on traffic and the mountain road. We give you the expected journey time when you book.",
        },
        {
          q: "Can the car reach my riad in Chefchaouen?",
          a: "Usually not. The medina is steep and closed to cars, so the driver stops at the nearest point the car can reach. Ask your riad which entrance to use and whether someone can help with luggage.",
        },
        {
          q: "Where do I meet the driver at Tangier airport?",
          topic: "meeting",
          a: "You come out into the public arrivals area after baggage claim. We confirm the exact meeting point and the driver's contact on WhatsApp before you land.",
        },
        {
          q: "Can I book the return trip at the same time?",
          topic: "return",
          a: "The trip from Chefchaouen to Tangier airport has its own page (use the Reverse trip switch). To book both, ask for both trips in the same WhatsApp message.",
        },
        {
          q: "How do I book?",
          a: "Send your trip on WhatsApp or call us: date, time, flight number, address, number of passengers, luggage and the vehicle type you want (sedan or SUV, minivan or van). We confirm the vehicle type and the price before the ride.",
        },
      ],
    },
    fr: {
      title: "Navette aéroport Tanger – Chefchaouen en privé | Atlas Bay",
      description:
        "Transfert privé de l'aéroport Tanger Ibn Battouta (TNG) à Chefchaouen : environ 2 h à 2 h 30 de route dans le Rif, dépose près de la médina, bagages et prix.",
      h1: "Navette privée de l'aéroport de Tanger à Chefchaouen",
      answer:
        "Chefchaouen est la ville bleue du Rif, au sud-est de Tanger. Le transfert privé vous prend en charge à l'aéroport Tanger Ibn Battouta (TNG) et vous y conduit directement, en général en passant par Tétouan. Les sources indiquent environ 115 à 125 km, soit 2 h à 2 h 30 de route, parfois davantage sur la route de montagne. La médina est en pente et fermée aux voitures : le chauffeur s'arrête au point accessible le plus proche. Le prix dépend du type de véhicule ; nous vous le confirmons avant le trajet.",
      sections: [
        {
          heading: "La route du Rif",
          paragraphs: [
            "Depuis l'aéroport, la route part vers l'est en direction de Tétouan, puis monte vers le sud dans les montagnes du Rif, avec de nombreux virages. Les sources indiquent environ 115 à 125 km et 2 h à 2 h 30 de trajet ; nous vous donnons la durée prévue à la réservation.",
            "Si quelqu'un dans votre groupe est sujet au mal des transports, dites-le-nous à la réservation. Pour une pause en route, demandez : nous vous confirmons avant le trajet si l'arrêt est possible, et à quel prix.",
          ],
        },
        {
          heading: "Arriver à un riad dans la médina",
          paragraphs: [
            "La médina de Chefchaouen est bâtie à flanc de colline, avec des ruelles en pente et des escaliers inaccessibles aux voitures. Le chauffeur s'arrête à la porte, à la place ou au parking le plus proche, et vous finissez à pied, souvent en montée.",
            "Demandez à votre riad quelle entrée est la plus proche et si quelqu'un peut venir vous aider avec les bagages, et indiquez son nom et son téléphone dans la réservation. Voyagez léger si possible : les valises à roulettes passent mal dans les escaliers.",
          ],
        },
        {
          heading: "Car ou transfert privé ?",
          paragraphs: [
            "Il n'y a pas de train pour Chefchaouen. Les cars CTM partent de Tanger, mais depuis la ville, pas depuis l'aéroport : il faut d'abord un taxi jusqu'à Tanger, puis plusieurs heures de route. Le car coûte moins cher par personne.",
            "Le transfert privé est facturé par véhicule, part à votre arrivée et va de porte à porte sans changement : pratique pour une famille, un groupe, beaucoup de bagages ou une arrivée tardive, quand la route de montagne se fait plus sereinement dans une voiture réservée à l'avance.",
          ],
        },
        {
          heading: "Le retour vers l'aéroport",
          paragraphs: [
            "Le trajet de Chefchaouen à l'aéroport de Tanger a sa propre page (bouton « Trajet inverse »), ou demandez les deux trajets dans le même message WhatsApp.",
          ],
        },
      ],
      faq: [
        {
          q: "Quel est le prix d'une navette de l'aéroport de Tanger à Chefchaouen ?",
          topic: "cost",
          a: "Le prix dépend du type de véhicule et de votre adresse exacte. Envoyez votre trajet sur WhatsApp : nous vous confirmons un prix fixe avant le trajet.",
        },
        {
          q: "Combien de temps dure le trajet de l'aéroport de Tanger à Chefchaouen ?",
          a: "Les sources indiquent environ 115 à 125 km, soit 2 h à 2 h 30 selon la circulation et la route de montagne. Nous vous donnons la durée prévue à la réservation.",
        },
        {
          q: "La voiture peut-elle aller jusqu'à mon riad à Chefchaouen ?",
          a: "En général, non. La médina est en pente et fermée aux voitures : le chauffeur s'arrête au point accessible le plus proche. Demandez à votre riad quelle entrée utiliser et si quelqu'un peut aider avec les bagages.",
        },
        {
          q: "Où retrouver le chauffeur à l'aéroport de Tanger ?",
          topic: "meeting",
          a: "Vous sortez dans la zone publique des arrivées après les bagages. Nous vous confirmons le point de rencontre exact et le contact du chauffeur sur WhatsApp avant votre atterrissage.",
        },
        {
          q: "Puis-je réserver aussi le trajet retour ?",
          topic: "return",
          a: "Le trajet de Chefchaouen à l'aéroport de Tanger a sa propre page (bouton « Trajet inverse »). Pour réserver les deux, demandez-les dans le même message WhatsApp.",
        },
        {
          q: "Comment réserver ?",
          a: "Envoyez votre trajet sur WhatsApp ou appelez-nous : date, heure, numéro de vol, adresse, nombre de passagers, bagages et type de véhicule souhaité (berline ou SUV, minivan ou van). Nous vous confirmons le type de véhicule et le prix avant le trajet.",
        },
      ],
    },
  },

  "chefchaouen-tng": {
    en: {
      title: "Chefchaouen to Tangier Airport Transfer | Atlas Bay",
      description:
        "Private transfer from your Chefchaouen riad or hotel to Tangier Ibn Battouta Airport (TNG): pickup near the medina, about 2 to 2.5 hours by road, timing, prices.",
      h1: "Chefchaouen to Tangier airport transfer",
      answer:
        "A private transfer from Chefchaouen to Tangier Ibn Battouta Airport (TNG) is a car booked in advance for your group only. The medina is steep and closed to cars, so the driver waits at the nearest point the car can reach; hotels outside the medina are collected at the door. Sources put the drive at roughly 115 to 125 km and about 2 to 2.5 hours on a mountain road, so book a pickup time with a wide margin. The price depends on the vehicle type; we confirm it before the ride.",
      sections: [
        {
          heading: "Pickup from a riad in the medina",
          paragraphs: [
            "Cars cannot drive up the lanes of the Chefchaouen medina. Ask your riad which gate, square or car park is closest and put it in your booking, with the riad's name and a phone number.",
            "The walk out is often downhill on steps and cobbles. Ask your riad the day before whether someone can help carry your luggage.",
          ],
        },
        {
          heading: "Choosing your pickup time",
          paragraphs: [
            "Sources put the road at roughly 115 to 125 km and about 2 to 2.5 hours, through the Rif and past Tetouan; some travelers allow up to three hours. Add the walk out of the medina and the check-in time your airline asks for: most travelers plan to reach the airport two to three hours before an international departure. We agree the pickup time with you when you book.",
          ],
        },
        {
          heading: "Bus or private transfer?",
          paragraphs: [
            "There is no train from Chefchaouen. CTM coaches go to Tangier, but they arrive in the city, not at the airport, so you would need another taxi for the last part. Coaches cost less per person.",
            "A private transfer goes door to door with no change, which is simpler with an early flight, children or a lot of luggage.",
          ],
        },
        {
          heading: "Coming back to Chefchaouen",
          paragraphs: [
            "The trip from Tangier airport to Chefchaouen has its own page (use the Reverse trip switch), or ask for both trips in the same WhatsApp message.",
          ],
        },
      ],
      faq: [
        {
          q: "How much is a transfer from Chefchaouen to Tangier airport?",
          topic: "cost",
          a: "The price depends on the vehicle type and your exact address. Send your trip on WhatsApp and we confirm a fixed price before the ride.",
        },
        {
          q: "How long does it take to get from Chefchaouen to Tangier airport?",
          a: "Sources put the drive at roughly 115 to 125 km and about 2 to 2.5 hours on a mountain road. Leave a wide margin for the walk out of the medina and for check-in.",
        },
        {
          q: "Can the driver pick me up at my riad door?",
          a: "Not inside the medina, which is steep and closed to cars. The driver waits at the nearest point the car can reach; ask your riad which one and arrange help with luggage.",
        },
        {
          q: "When will the driver pick me up?",
          topic: "meeting",
          a: "You give your flight time when you book, and we agree the pickup time and the exact pickup point with you, confirmed on WhatsApp.",
        },
        {
          q: "Can I book the trip from the airport at the same time?",
          topic: "return",
          a: "The arrival trip has its own page (use the Reverse trip switch). To book both, ask for both trips in the same WhatsApp message.",
        },
        {
          q: "How do I book?",
          a: "Send your trip on WhatsApp or call us: date, time, flight number, address, number of passengers, luggage and the vehicle type you want (sedan or SUV, minivan or van). We confirm the vehicle type and the price before the ride.",
        },
      ],
    },
    fr: {
      title: "Transfert Chefchaouen – aéroport de Tanger | Atlas Bay",
      description:
        "Transfert privé de votre riad ou hôtel à Chefchaouen vers l'aéroport Tanger Ibn Battouta (TNG) : prise en charge près de la médina, 2 h à 2 h 30 de route, prix.",
      h1: "Transfert de Chefchaouen à l'aéroport de Tanger",
      answer:
        "Un transfert privé de Chefchaouen vers l'aéroport Tanger Ibn Battouta (TNG), c'est une voiture réservée à l'avance pour votre seul groupe. La médina est en pente et fermée aux voitures : le chauffeur vous attend au point accessible le plus proche ; les hôtels hors de la médina sont desservis jusqu'à l'entrée. Les sources indiquent environ 115 à 125 km, soit 2 h à 2 h 30 sur une route de montagne : prévoyez une heure de départ avec une large marge. Le prix dépend du type de véhicule ; nous vous le confirmons avant le trajet.",
      sections: [
        {
          heading: "Prise en charge depuis un riad de la médina",
          paragraphs: [
            "Les voitures ne montent pas dans les ruelles de la médina de Chefchaouen. Demandez à votre riad quelle porte, place ou parking est le plus proche et indiquez-le dans la réservation, avec le nom du riad et un téléphone.",
            "La sortie à pied se fait souvent en descente, sur des marches et des pavés. Demandez la veille à votre riad si quelqu'un peut vous aider à porter les bagages.",
          ],
        },
        {
          heading: "Choisir l'heure de départ",
          paragraphs: [
            "Les sources indiquent environ 115 à 125 km et 2 h à 2 h 30 de route à travers le Rif, en passant par Tétouan ; certains voyageurs prévoient jusqu'à trois heures. Ajoutez la sortie de la médina et le délai d'enregistrement de votre compagnie : pour un vol international, on prévoit souvent d'arriver deux à trois heures avant le départ. Nous fixons avec vous l'heure de prise en charge à la réservation.",
          ],
        },
        {
          heading: "Car ou transfert privé ?",
          paragraphs: [
            "Il n'y a pas de train au départ de Chefchaouen. Les cars CTM vont à Tanger, mais ils arrivent en ville, pas à l'aéroport : il faut ensuite un autre taxi. Le car coûte moins cher par personne.",
            "Le transfert privé va de porte à porte sans changement, plus simple avec un vol matinal, des enfants ou beaucoup de bagages.",
          ],
        },
        {
          heading: "Le trajet dans l'autre sens",
          paragraphs: [
            "Le trajet de l'aéroport de Tanger à Chefchaouen a sa propre page (bouton « Trajet inverse »), ou demandez les deux trajets dans le même message WhatsApp.",
          ],
        },
      ],
      faq: [
        {
          q: "Quel est le prix d'un transfert de Chefchaouen à l'aéroport de Tanger ?",
          topic: "cost",
          a: "Le prix dépend du type de véhicule et de votre adresse exacte. Envoyez votre trajet sur WhatsApp : nous vous confirmons un prix fixe avant le trajet.",
        },
        {
          q: "Combien de temps faut-il pour aller de Chefchaouen à l'aéroport de Tanger ?",
          a: "Les sources indiquent environ 115 à 125 km, soit 2 h à 2 h 30 sur une route de montagne. Gardez une large marge pour la sortie de la médina et l'enregistrement.",
        },
        {
          q: "Le chauffeur peut-il venir jusqu'à la porte de mon riad ?",
          a: "Pas dans la médina, en pente et fermée aux voitures. Le chauffeur vous attend au point accessible le plus proche ; demandez lequel à votre riad et organisez l'aide pour les bagages.",
        },
        {
          q: "À quelle heure le chauffeur vient-il me chercher ?",
          topic: "meeting",
          a: "Vous nous donnez l'heure de votre vol à la réservation, et nous fixons avec vous l'heure et le lieu exact de prise en charge, confirmés sur WhatsApp.",
        },
        {
          q: "Puis-je réserver aussi le trajet depuis l'aéroport ?",
          topic: "return",
          a: "Le trajet d'arrivée a sa propre page (bouton « Trajet inverse »). Pour réserver les deux, demandez-les dans le même message WhatsApp.",
        },
        {
          q: "Comment réserver ?",
          a: "Envoyez votre trajet sur WhatsApp ou appelez-nous : date, heure, numéro de vol, adresse, nombre de passagers, bagages et type de véhicule souhaité (berline ou SUV, minivan ou van). Nous vous confirmons le type de véhicule et le prix avant le trajet.",
        },
      ],
    },
  },

  "cmn-fes": {
    en: {
      title: "Casablanca Airport to Fes Private Transfer | Atlas Bay",
      description:
        "Private transfer from Casablanca Mohammed V Airport (CMN) to your Fes hotel or riad: roughly 290–330 km by motorway, no train change, medina gate drop-off.",
      h1: "Casablanca airport to Fes transfer",
      answer:
        "A private transfer from Casablanca Mohammed V Airport (CMN) to Fes is a car booked in advance for your group only. The driver meets you at the airport, which lies about 30 km south of Casablanca according to the airport operator ONDA, and drives you by motorway to your hotel, or to the nearest medina gate a car can reach for a riad. Sources put the drive at roughly 290 to 330 km and about three to four hours. The price depends on the vehicle type; we confirm it before the ride.",
      sections: [
        {
          heading: "A long road trip, straight from arrivals",
          paragraphs: [
            "The route runs north past Rabat and then east towards Meknes and Fes on toll motorways. Journey time depends on traffic and on where you stay in Fes; we give you the expected time when you book. We tell you whether tolls are included when we confirm the price.",
            "Want a break on the way? Ask when you book; we confirm whether a stop is possible and any extra cost.",
          ],
        },
        {
          heading: "Train or private transfer?",
          paragraphs: [
            "ONCF trains leave from the station under Casablanca airport, and the journey to Fes usually means at least one change. From Fes station you still need a taxi to your hotel or riad. ONCF changed its timetables in 2026 because of rail works, so check current times on the ONCF website. Coach companies such as CTM also run between Casablanca and Fes, but not from the airport terminal.",
          ],
          list: [
            "The train costs less per person and suits light luggage and daytime arrivals.",
            "A private car goes door to door with no change: easier for families, groups, heavy luggage and late arrivals.",
          ],
        },
        {
          heading: "Arriving at a riad in the Fes medina",
          paragraphs: [
            "Cars cannot enter the lanes of the Fes medina. The driver stops at the nearest gate or car park a car can reach. Ask your riad which gate is closest and whether someone can meet you there to help with luggage, and put the riad's name and phone number in your booking.",
          ],
        },
        {
          heading: "Going back",
          paragraphs: [
            "The trip from Fes to Casablanca airport has its own page (use the Reverse trip switch), or ask for both trips in the same WhatsApp message.",
          ],
        },
      ],
      faq: [
        {
          q: "How much is a transfer from Casablanca airport to Fes?",
          topic: "cost",
          a: "The price depends on the vehicle type and your exact address. Send your trip on WhatsApp and we confirm a fixed price before the ride.",
        },
        {
          q: "How long is the drive from Casablanca airport to Fes?",
          a: "Sources put it at roughly 290 to 330 km and about three to four hours by motorway, depending on traffic and your address in Fes. We give you the expected time when you book.",
        },
        {
          q: "Can I take the train from Casablanca airport to Fes?",
          a: "Yes, ONCF trains leave from the airport station, but the trip to Fes usually involves a change and a taxi at the end. Timetables changed in 2026 because of rail works; check current times on the ONCF website.",
        },
        {
          q: "Where do I meet the driver at Casablanca airport?",
          topic: "meeting",
          a: "You come out into the public arrivals area after baggage claim. We confirm the exact meeting point and the driver's contact on WhatsApp before you land.",
        },
        {
          q: "Can the car drive to my riad in the medina?",
          a: "No car can enter the Fes medina lanes. The driver stops at the nearest gate a car can reach; ask your riad which one and whether someone can help with your bags.",
        },
        {
          q: "How do I book?",
          a: "Send your trip on WhatsApp or call us: date and time, flight number, address, number of passengers, luggage and the vehicle type you want (sedan or SUV, minivan or van). We confirm the vehicle type and the price before the ride.",
        },
      ],
    },
    fr: {
      title: "Aéroport Casablanca – Fès : transfert privé | Atlas Bay",
      description:
        "Transfert privé de l'aéroport Mohammed V de Casablanca (CMN) à votre hôtel ou riad à Fès : 290 à 330 km d'autoroute environ, sans changement, dépose à la médina.",
      h1: "Transfert de l'aéroport de Casablanca à Fès",
      answer:
        "Le transfert privé de l'aéroport Mohammed V (CMN) à Fès, c'est une voiture réservée à l'avance pour votre seul groupe. Le chauffeur vous attend à l'aéroport, situé à environ 30 km au sud de Casablanca selon l'ONDA, et vous conduit par l'autoroute jusqu'à votre hôtel, ou jusqu'à la porte de la médina la plus proche accessible en voiture si vous logez dans un riad. Les sources indiquent environ 290 à 330 km, soit trois à quatre heures de route. Le prix dépend du type de véhicule ; nous vous le confirmons avant le trajet.",
      sections: [
        {
          heading: "Un long trajet, directement depuis les arrivées",
          paragraphs: [
            "La route remonte vers Rabat puis file vers l'est en direction de Meknès et de Fès, par autoroute à péage. La durée dépend de la circulation et de votre adresse à Fès ; nous vous indiquons la durée prévue à la réservation. Nous vous précisons si les péages sont inclus en confirmant le prix.",
            "Envie d'une pause en route ? Demandez-le à la réservation : nous vous confirmons si l'arrêt est possible et son éventuel coût.",
          ],
        },
        {
          heading: "Train ou transfert privé ?",
          paragraphs: [
            "Les trains ONCF partent de la gare située sous l'aéroport, mais le trajet vers Fès demande en général au moins un changement, puis un taxi de la gare jusqu'à votre hôtel ou riad. L'ONCF a modifié ses horaires en 2026 en raison des travaux : vérifiez les horaires du jour sur le site de l'ONCF. Des compagnies comme la CTM relient aussi Casablanca à Fès en autocar, mais pas depuis le terminal de l'aéroport.",
          ],
          list: [
            "Le train coûte moins cher par personne et convient avec peu de bagages et une arrivée de jour.",
            "La voiture privée va de porte à porte, sans changement : plus simple pour une famille, un groupe, beaucoup de bagages ou une arrivée tardive.",
          ],
        },
        {
          heading: "Arriver à un riad dans la médina de Fès",
          paragraphs: [
            "Aucune voiture n'entre dans les ruelles de la médina de Fès. Le chauffeur s'arrête à la porte ou au parking le plus proche accessible en voiture. Demandez à votre riad quelle porte est la plus proche et si quelqu'un peut vous y accueillir pour les bagages, et indiquez son nom et son téléphone dans la réservation.",
          ],
        },
        {
          heading: "Le retour",
          paragraphs: [
            "Le trajet de Fès à l'aéroport de Casablanca a sa propre page (bouton « Trajet inverse »), ou demandez les deux trajets dans le même message WhatsApp.",
          ],
        },
      ],
      faq: [
        {
          q: "Quel est le prix d'un transfert de l'aéroport de Casablanca à Fès ?",
          topic: "cost",
          a: "Le prix dépend du type de véhicule et de votre adresse exacte. Envoyez votre trajet sur WhatsApp : nous vous confirmons un prix fixe avant le trajet.",
        },
        {
          q: "Combien de temps de l'aéroport de Casablanca à Fès ?",
          a: "Les sources indiquent environ 290 à 330 km, soit trois à quatre heures d'autoroute selon la circulation et votre adresse à Fès. Nous vous indiquons la durée prévue à la réservation.",
        },
        {
          q: "Peut-on aller de l'aéroport de Casablanca à Fès en train ?",
          a: "Oui, les trains ONCF partent de la gare de l'aéroport, mais il faut en général changer, puis prendre un taxi à l'arrivée. Les horaires ont changé en 2026 à cause des travaux : vérifiez sur le site de l'ONCF.",
        },
        {
          q: "Où retrouver le chauffeur à l'aéroport de Casablanca ?",
          topic: "meeting",
          a: "Vous sortez dans la zone publique des arrivées après les bagages. Nous vous confirmons le point de rencontre exact et le contact du chauffeur sur WhatsApp avant votre atterrissage.",
        },
        {
          q: "La voiture peut-elle aller jusqu'à mon riad dans la médina ?",
          a: "Aucune voiture n'entre dans les ruelles de la médina de Fès. Le chauffeur s'arrête à la porte la plus proche accessible en voiture ; demandez à votre riad laquelle et si quelqu'un peut aider pour les bagages.",
        },
        {
          q: "Comment réserver ?",
          a: "Envoyez votre trajet sur WhatsApp ou appelez-nous : date et heure, numéro de vol, adresse, nombre de passagers, bagages et type de véhicule souhaité (berline ou SUV, minivan ou van). Nous vous confirmons le type de véhicule et le prix avant le trajet.",
        },
      ],
    },
  },

  "fes-cmn": {
    en: {
      title: "Fes to Casablanca Airport (CMN) Taxi & Transfer | Atlas Bay",
      description:
        "Private transfer from your Fes hotel or riad to Casablanca Mohammed V Airport (CMN): about three to four hours by motorway, pickup at the nearest medina gate.",
      h1: "Fes to Casablanca airport transfer",
      answer:
        "A private transfer from Fes to Casablanca Mohammed V Airport (CMN) is a car booked in advance for your group only. The driver collects you at your hotel, or at the nearest medina gate a car can reach if you stay in a riad, and drives by motorway to the airport, about 30 km south of Casablanca according to ONDA. Sources put the trip at roughly 290 to 330 km and about three to four hours, so leave a wide margin before your flight. The price depends on the vehicle type; we confirm it before the ride.",
      sections: [
        {
          heading: "Choosing your pickup time",
          paragraphs: [
            "Add the drive, possible traffic around Rabat and Casablanca, and the check-in time your airline asks for; most travelers plan to reach the airport two to three hours before an international departure. We agree the pickup time with you when you book.",
          ],
        },
        {
          heading: "Pickup from a riad in the Fes medina",
          paragraphs: [
            "Cars cannot enter the medina lanes, so pickup is at the nearest gate or car park a car can reach. Ask your riad which gate to use and arrange help with luggage to that point; put the riad's name and phone number in your booking.",
          ],
        },
        {
          heading: "Train or private transfer?",
          paragraphs: [
            "By rail, ONCF trains run from Fes towards Casablanca, and you finish on the train to the airport station, usually with a change. ONCF changed its timetables in 2026 because of rail works; check current times on the ONCF website and allow for connections.",
          ],
          list: [
            "The train is cheaper per person and fine for light luggage and a relaxed schedule.",
            "A private car takes you from your door to the terminal with no change, which helps with an early flight, children or lots of luggage.",
          ],
        },
      ],
      faq: [
        {
          q: "How much is a taxi from Fes to Casablanca airport?",
          topic: "cost",
          a: "The price depends on the vehicle type and your exact address. Send your trip on WhatsApp and we confirm a fixed price before the ride.",
        },
        {
          q: "How long does it take to drive from Fes to Casablanca airport?",
          a: "Sources put it at roughly 290 to 330 km and about three to four hours by motorway, depending on traffic. Add your airline's check-in time and a margin.",
        },
        {
          q: "When will the driver pick me up?",
          topic: "meeting",
          a: "You give us your flight time when you book, and we agree the pickup time and the exact pickup point with you then, confirmed on WhatsApp.",
        },
        {
          q: "Is there a train from Fes to Casablanca airport?",
          a: "ONCF trains link Fes and Casablanca, and the airport has its own station, but the trip usually involves a change. Timetables changed in 2026; check the ONCF website.",
        },
        {
          q: "Can I book the trip from the airport to Fes too?",
          topic: "return",
          a: "The arrival trip has its own page (use the Reverse trip switch), or ask for both trips in the same WhatsApp message.",
        },
        {
          q: "How do I book?",
          a: "Send your trip on WhatsApp or call us: date and time, flight number, address, number of passengers, luggage and the vehicle type you want (sedan or SUV, minivan or van). We confirm the vehicle type and the price before the ride.",
        },
      ],
    },
    fr: {
      title: "Taxi Fès – aéroport de Casablanca : transfert privé | Atlas Bay",
      description:
        "Transfert privé de votre hôtel ou riad à Fès vers l'aéroport Mohammed V de Casablanca (CMN) : trois à quatre heures d'autoroute, départ à la porte de la médina.",
      h1: "Transfert de Fès à l'aéroport de Casablanca",
      answer:
        "Le transfert privé de Fès à l'aéroport Mohammed V de Casablanca (CMN), c'est une voiture réservée à l'avance pour votre seul groupe. Le chauffeur vous prend à votre hôtel, ou à la porte de la médina la plus proche accessible en voiture si vous logez dans un riad, puis rejoint par l'autoroute l'aéroport, situé à environ 30 km au sud de Casablanca selon l'ONDA. Les sources indiquent environ 290 à 330 km, soit trois à quatre heures : prévoyez une large marge avant votre vol. Le prix dépend du type de véhicule ; nous vous le confirmons avant le trajet.",
      sections: [
        {
          heading: "Choisir l'heure de départ",
          paragraphs: [
            "Additionnez la route, la circulation possible autour de Rabat et de Casablanca, et le délai d'enregistrement de votre compagnie ; pour un vol international, on prévoit souvent d'arriver deux à trois heures avant le départ. Nous convenons avec vous de l'heure de prise en charge à la réservation.",
          ],
        },
        {
          heading: "Départ depuis un riad de la médina de Fès",
          paragraphs: [
            "Les voitures n'entrent pas dans les ruelles de la médina : la prise en charge se fait à la porte ou au parking le plus proche. Demandez à votre riad quelle porte utiliser et organisez l'aide pour les bagages jusqu'à ce point ; indiquez le nom et le téléphone du riad dans la réservation.",
          ],
        },
        {
          heading: "Train ou transfert privé ?",
          paragraphs: [
            "En train, l'ONCF relie Fès à Casablanca, puis il faut rejoindre la gare de l'aéroport, en général avec un changement. L'ONCF a modifié ses horaires en 2026 en raison des travaux : vérifiez les horaires du jour sur son site et prévoyez les correspondances.",
          ],
          list: [
            "Le train coûte moins cher par personne et convient avec peu de bagages et un horaire souple.",
            "La voiture privée vous mène de votre porte au terminal sans changement : pratique pour un vol matinal, avec des enfants ou beaucoup de bagages.",
          ],
        },
      ],
      faq: [
        {
          q: "Quel est le prix d'un taxi de Fès à l'aéroport de Casablanca ?",
          topic: "cost",
          a: "Le prix dépend du type de véhicule et de votre adresse exacte. Envoyez votre trajet sur WhatsApp : nous vous confirmons un prix fixe avant le trajet.",
        },
        {
          q: "Combien de temps de route entre Fès et l'aéroport de Casablanca ?",
          a: "Les sources indiquent environ 290 à 330 km, soit trois à quatre heures d'autoroute selon la circulation. Ajoutez le délai d'enregistrement de votre compagnie et une marge.",
        },
        {
          q: "À quelle heure le chauffeur viendra-t-il me chercher ?",
          topic: "meeting",
          a: "Vous nous donnez l'heure de votre vol à la réservation ; nous convenons alors avec vous de l'heure et du lieu exact de prise en charge, confirmés sur WhatsApp.",
        },
        {
          q: "Y a-t-il un train de Fès à l'aéroport de Casablanca ?",
          a: "L'ONCF relie Fès à Casablanca et l'aéroport a sa propre gare, mais il faut en général changer. Les horaires ont changé en 2026 : vérifiez sur le site de l'ONCF.",
        },
        {
          q: "Puis-je aussi réserver le trajet de l'aéroport à Fès ?",
          topic: "return",
          a: "Le trajet d'arrivée a sa propre page (bouton « Trajet inverse »), ou demandez les deux trajets dans le même message WhatsApp.",
        },
        {
          q: "Comment réserver ?",
          a: "Envoyez votre trajet sur WhatsApp ou appelez-nous : date et heure, numéro de vol, adresse, nombre de passagers, bagages et type de véhicule souhaité (berline ou SUV, minivan ou van). Nous vous confirmons le type de véhicule et le prix avant le trajet.",
        },
      ],
    },
  },

  "cmn-tangier": {
    en: {
      title: "Casablanca Airport to Tangier Transfer by Road | Atlas Bay",
      description:
        "Private transfer from Casablanca Mohammed V Airport (CMN) to your Tangier hotel or riad: roughly 340–360 km by motorway, no change of train, door to door.",
      h1: "Casablanca airport to Tangier transfer",
      answer:
        "A private transfer from Casablanca Mohammed V Airport (CMN) to Tangier is a car booked in advance for your group only. The driver meets you at the airport, about 30 km south of Casablanca according to the airport operator ONDA, and drives north by motorway to your hotel in Tangier, or to the nearest point a car can reach for a medina riad. Sources put the distance at roughly 340 to 360 km and the drive at about three and a half to four hours. The price depends on the vehicle type; we confirm it before the ride.",
      sections: [
        {
          heading: "The road north along the coast",
          paragraphs: [
            "The route follows the toll motorway past Rabat and Kenitra to Tangier. Journey time depends on traffic and on your address in Tangier; we give you the expected time when you book. We tell you whether tolls are included when we confirm the price.",
            "If you want a stop on the way, ask; we confirm whether a stop is possible and any extra cost.",
          ],
        },
        {
          heading: "Al Boraq train or private transfer?",
          paragraphs: [
            "The Al Boraq high-speed line links Casablanca, Rabat, Kenitra and Tangier, and it is faster than the road once you are on it. From the airport, though, you first take the airport train into Casablanca and change, then need a taxi from Tangier station to your hotel. ONCF changed its timetables in 2026 because of rail works, so check current times on the ONCF website.",
          ],
          list: [
            "The train costs less per person and suits light luggage and daytime arrivals.",
            "A private car means no change and no station transfer: easier for families, groups, heavy luggage and late arrivals.",
          ],
        },
        {
          heading: "Arriving in the Tangier medina or kasbah",
          paragraphs: [
            "Many lanes in the Tangier medina and kasbah are too narrow or steep for cars. The driver stops at the nearest point a car can reach; ask your riad where cars drop guests and whether someone can help with luggage, and put its phone number in your booking.",
          ],
        },
        {
          heading: "The trip back",
          paragraphs: [
            "The trip from Tangier to Casablanca airport has its own page (use the Reverse trip switch), or ask for both trips in the same WhatsApp message.",
          ],
        },
      ],
      faq: [
        {
          q: "How much is a transfer from Casablanca airport to Tangier?",
          topic: "cost",
          a: "The price depends on the vehicle type and your exact address. Send your trip on WhatsApp and we confirm a fixed price before the ride.",
        },
        {
          q: "What is the distance from Casablanca airport to Tangier?",
          a: "Sources put it at roughly 340 to 360 km by road, about three and a half to four hours of driving depending on traffic and your address in Tangier.",
        },
        {
          q: "Can I take the Al Boraq train from Casablanca airport to Tangier?",
          a: "Not directly. You take the airport train into Casablanca, change for Al Boraq, then get a taxi in Tangier. Check current times on the ONCF website, as timetables changed in 2026.",
        },
        {
          q: "Where do I meet the driver at Casablanca airport?",
          topic: "meeting",
          a: "You come out into the public arrivals area after baggage claim. We confirm the exact meeting point and the driver's contact on WhatsApp before you land.",
        },
        {
          q: "How do I book?",
          a: "Send your trip on WhatsApp or call us: date and time, flight number, address, number of passengers, luggage and the vehicle type you want (sedan or SUV, minivan or van). We confirm the vehicle type and the price before the ride.",
        },
      ],
    },
    fr: {
      title: "Aéroport Casablanca – Tanger : distance et transfert | Atlas Bay",
      description:
        "Transfert privé de l'aéroport Mohammed V de Casablanca (CMN) à votre hôtel ou riad à Tanger : environ 340 à 360 km d'autoroute, sans changement de train.",
      h1: "Transfert de l'aéroport de Casablanca à Tanger",
      answer:
        "Le transfert privé de l'aéroport Mohammed V (CMN) à Tanger, c'est une voiture réservée à l'avance pour votre seul groupe. Le chauffeur vous attend à l'aéroport, situé à environ 30 km au sud de Casablanca selon l'ONDA, puis remonte l'autoroute jusqu'à votre hôtel à Tanger, ou jusqu'au point le plus proche accessible en voiture pour un riad de la médina. Les sources indiquent une distance d'environ 340 à 360 km, soit trois heures et demie à quatre heures de route. Le prix dépend du type de véhicule ; nous vous le confirmons avant le trajet.",
      sections: [
        {
          heading: "La route du nord, le long de la côte",
          paragraphs: [
            "Le trajet suit l'autoroute à péage par Rabat et Kénitra jusqu'à Tanger. La durée dépend de la circulation et de votre adresse à Tanger ; nous vous indiquons la durée prévue à la réservation. Nous vous précisons si les péages sont inclus en confirmant le prix.",
            "Pour une pause en route, demandez-le : nous vous confirmons si l'arrêt est possible et son éventuel coût.",
          ],
        },
        {
          heading: "Al Boraq ou transfert privé ?",
          paragraphs: [
            "La ligne à grande vitesse Al Boraq relie Casablanca, Rabat, Kénitra et Tanger, plus vite que la route une fois à bord. Depuis l'aéroport, il faut toutefois d'abord prendre la navette ferroviaire jusqu'à Casablanca et changer, puis un taxi de la gare de Tanger à votre hôtel. L'ONCF a modifié ses horaires en 2026 en raison des travaux : vérifiez les horaires du jour sur le site de l'ONCF.",
          ],
          list: [
            "Le train coûte moins cher par personne et convient avec peu de bagages et une arrivée de jour.",
            "La voiture privée évite le changement et le taxi en gare : plus simple pour une famille, un groupe, beaucoup de bagages ou une arrivée tardive.",
          ],
        },
        {
          heading: "Arriver dans la médina ou la kasbah de Tanger",
          paragraphs: [
            "Beaucoup de ruelles de la médina et de la kasbah sont trop étroites ou trop raides pour les voitures. Le chauffeur s'arrête au point le plus proche accessible en voiture ; demandez à votre riad où les voitures déposent les clients et si quelqu'un peut aider pour les bagages, et indiquez son téléphone dans la réservation.",
          ],
        },
        {
          heading: "Le trajet retour",
          paragraphs: [
            "Le trajet de Tanger à l'aéroport de Casablanca a sa propre page (bouton « Trajet inverse »), ou demandez les deux trajets dans le même message WhatsApp.",
          ],
        },
      ],
      faq: [
        {
          q: "Quel est le prix d'un transfert de l'aéroport de Casablanca à Tanger ?",
          topic: "cost",
          a: "Le prix dépend du type de véhicule et de votre adresse exacte. Envoyez votre trajet sur WhatsApp : nous vous confirmons un prix fixe avant le trajet.",
        },
        {
          q: "Quelle distance entre l'aéroport de Casablanca et Tanger ?",
          a: "Les sources indiquent environ 340 à 360 km de route, soit trois heures et demie à quatre heures selon la circulation et votre adresse à Tanger.",
        },
        {
          q: "Peut-on prendre Al Boraq de l'aéroport de Casablanca à Tanger ?",
          a: "Pas directement. Il faut prendre la navette ferroviaire jusqu'à Casablanca, changer pour Al Boraq, puis un taxi à Tanger. Les horaires ont changé en 2026 : vérifiez sur le site de l'ONCF.",
        },
        {
          q: "Où retrouver le chauffeur à l'aéroport de Casablanca ?",
          topic: "meeting",
          a: "Vous sortez dans la zone publique des arrivées après les bagages. Nous vous confirmons le point de rencontre exact et le contact du chauffeur sur WhatsApp avant votre atterrissage.",
        },
        {
          q: "Comment réserver ?",
          a: "Envoyez votre trajet sur WhatsApp ou appelez-nous : date et heure, numéro de vol, adresse, nombre de passagers, bagages et type de véhicule souhaité (berline ou SUV, minivan ou van). Nous vous confirmons le type de véhicule et le prix avant le trajet.",
        },
      ],
    },
  },

  "tangier-cmn": {
    en: {
      title: "Tangier to Casablanca Airport Transfer & Distance | Atlas Bay",
      description:
        "Private transfer from your Tangier hotel or riad to Casablanca Mohammed V Airport (CMN): roughly 340–360 km by motorway, pickup time set for your flight.",
      h1: "Tangier to Casablanca airport transfer",
      answer:
        "A private transfer from Tangier to Casablanca Mohammed V Airport (CMN) is a car booked in advance for your group only. The driver collects you at your hotel, or at the nearest point a car can reach for a medina riad, and drives south by motorway to the airport, about 30 km south of Casablanca according to ONDA. Sources put the distance at roughly 340 to 360 km and the drive at about three and a half to four hours, so plan a wide margin before your flight. The price depends on the vehicle type; we confirm it before the ride.",
      sections: [
        {
          heading: "Choosing your pickup time",
          paragraphs: [
            "Add the drive, possible traffic around Rabat and Casablanca, and your airline's check-in time; most travelers plan to reach the airport two to three hours before an international departure. We agree the pickup time with you when you book.",
          ],
        },
        {
          heading: "Al Boraq train or private transfer?",
          paragraphs: [
            "Al Boraq runs from Tangier to Casablanca quickly, but it does not stop at the airport: you change in Casablanca for the airport train, with your luggage, and allow for the connection. ONCF changed its timetables in 2026 because of rail works; check current times on the ONCF website.",
          ],
          list: [
            "The train is cheaper per person and works well with light luggage and time to spare.",
            "A private car goes from your door to the terminal with no change: simpler for early flights, families and groups.",
          ],
        },
        {
          heading: "Pickup in the Tangier medina",
          paragraphs: [
            "If you stay in the medina or the kasbah, pickup is at the nearest point a car can reach. Ask your riad where cars collect guests and arrange help with luggage; put the riad's name and phone number in your booking.",
          ],
        },
      ],
      faq: [
        {
          q: "How much is a transfer from Tangier to Casablanca airport?",
          topic: "cost",
          a: "The price depends on the vehicle type and your exact address. Send your trip on WhatsApp and we confirm a fixed price before the ride.",
        },
        {
          q: "How far is Casablanca airport from Tangier?",
          a: "Sources put it at roughly 340 to 360 km by road, about three and a half to four hours of driving depending on traffic. Add your airline's check-in time and a margin.",
        },
        {
          q: "When will the driver pick me up?",
          topic: "meeting",
          a: "You give us your flight time when you book, and we agree the pickup time and the exact pickup point with you then, confirmed on WhatsApp.",
        },
        {
          q: "Does the Al Boraq train go to Casablanca airport?",
          a: "No. Al Boraq ends in Casablanca, where you change for the airport train. Timetables changed in 2026; check the ONCF website.",
        },
        {
          q: "Can I book the trip from the airport to Tangier too?",
          topic: "return",
          a: "The arrival trip has its own page (use the Reverse trip switch), or ask for both trips in the same WhatsApp message.",
        },
        {
          q: "How do I book?",
          a: "Send your trip on WhatsApp or call us: date and time, flight number, address, number of passengers, luggage and the vehicle type you want (sedan or SUV, minivan or van). We confirm the vehicle type and the price before the ride.",
        },
      ],
    },
    fr: {
      title: "Tanger – aéroport de Casablanca : transfert privé | Atlas Bay",
      description:
        "Transfert privé de votre hôtel ou riad à Tanger vers l'aéroport Mohammed V de Casablanca (CMN) : environ 340 à 360 km d'autoroute, départ calé sur votre vol.",
      h1: "Transfert de Tanger à l'aéroport de Casablanca",
      answer:
        "Le transfert privé de Tanger à l'aéroport Mohammed V de Casablanca (CMN), c'est une voiture réservée à l'avance pour votre seul groupe. Le chauffeur vous prend à votre hôtel, ou au point le plus proche accessible en voiture pour un riad de la médina, puis descend l'autoroute jusqu'à l'aéroport, situé à environ 30 km au sud de Casablanca selon l'ONDA. Les sources indiquent environ 340 à 360 km, soit trois heures et demie à quatre heures de route : prévoyez une large marge avant votre vol. Le prix dépend du type de véhicule ; nous vous le confirmons avant le trajet.",
      sections: [
        {
          heading: "Choisir l'heure de départ",
          paragraphs: [
            "Additionnez la route, la circulation possible autour de Rabat et de Casablanca, et le délai d'enregistrement de votre compagnie ; pour un vol international, on prévoit souvent d'arriver deux à trois heures avant le départ. Nous convenons avec vous de l'heure de prise en charge à la réservation.",
          ],
        },
        {
          heading: "Al Boraq ou transfert privé ?",
          paragraphs: [
            "Al Boraq relie rapidement Tanger à Casablanca, mais ne dessert pas l'aéroport : il faut changer à Casablanca pour la navette ferroviaire, avec vos bagages, et prévoir la correspondance. L'ONCF a modifié ses horaires en 2026 en raison des travaux : vérifiez les horaires du jour sur son site.",
          ],
          list: [
            "Le train coûte moins cher par personne et convient avec peu de bagages et du temps devant soi.",
            "La voiture privée va de votre porte au terminal sans changement : plus simple pour un vol matinal, une famille ou un groupe.",
          ],
        },
        {
          heading: "Départ depuis la médina de Tanger",
          paragraphs: [
            "Si vous logez dans la médina ou la kasbah, la prise en charge se fait au point le plus proche accessible en voiture. Demandez à votre riad où les voitures prennent les clients et organisez l'aide pour les bagages ; indiquez le nom et le téléphone du riad dans la réservation.",
          ],
        },
      ],
      faq: [
        {
          q: "Quel est le prix d'un transfert de Tanger à l'aéroport de Casablanca ?",
          topic: "cost",
          a: "Le prix dépend du type de véhicule et de votre adresse exacte. Envoyez votre trajet sur WhatsApp : nous vous confirmons un prix fixe avant le trajet.",
        },
        {
          q: "Quelle distance entre Tanger et l'aéroport de Casablanca ?",
          a: "Les sources indiquent environ 340 à 360 km de route, soit trois heures et demie à quatre heures selon la circulation. Ajoutez le délai d'enregistrement de votre compagnie et une marge.",
        },
        {
          q: "À quelle heure le chauffeur viendra-t-il me chercher ?",
          topic: "meeting",
          a: "Vous nous donnez l'heure de votre vol à la réservation ; nous convenons alors avec vous de l'heure et du lieu exact de prise en charge, confirmés sur WhatsApp.",
        },
        {
          q: "Al Boraq va-t-il jusqu'à l'aéroport de Casablanca ?",
          a: "Non. Al Boraq s'arrête à Casablanca, où il faut changer pour la navette de l'aéroport. Les horaires ont changé en 2026 : vérifiez sur le site de l'ONCF.",
        },
        {
          q: "Puis-je aussi réserver le trajet de l'aéroport à Tanger ?",
          topic: "return",
          a: "Le trajet d'arrivée a sa propre page (bouton « Trajet inverse »), ou demandez les deux trajets dans le même message WhatsApp.",
        },
        {
          q: "Comment réserver ?",
          a: "Envoyez votre trajet sur WhatsApp ou appelez-nous : date et heure, numéro de vol, adresse, nombre de passagers, bagages et type de véhicule souhaité (berline ou SUV, minivan ou van). Nous vous confirmons le type de véhicule et le prix avant le trajet.",
        },
      ],
    },
  },

  "rba-fes": {
    en: {
      title: "Rabat Airport to Fes Transfer: Distance & Options | Atlas Bay",
      description:
        "Private transfer from Rabat-Salé Airport (RBA) to your Fes hotel or riad: roughly 190–205 km, about two hours by motorway, drop-off at the nearest medina gate.",
      h1: "Rabat airport to Fes transfer",
      answer:
        "A private transfer from Rabat-Salé Airport (RBA) to Fes is a car booked in advance for your group only. The driver meets you at the airport in Salé, about 10 km north-east of central Rabat, and drives east by motorway to your hotel in Fes, or to the nearest medina gate a car can reach for a riad. Sources put the drive at roughly 190 to 205 km and about two to two and a half hours. The price depends on the vehicle type; we confirm it before the ride.",
      sections: [
        {
          heading: "A short motorway run east",
          paragraphs: [
            "From the airport the route joins the toll motorway towards Meknes and Fes. Journey time depends on traffic and on where you stay in Fes; we give you the expected time when you book. We tell you whether tolls are included when we confirm the price.",
            "Planning a stop in Meknes on the way? Ask; we confirm whether a stop is possible and any extra cost.",
          ],
        },
        {
          heading: "Bus, train or private transfer?",
          paragraphs: [
            "There is no train station at Rabat-Salé airport. To go by rail, you first take a taxi, or the airport bus, to a station in Rabat or Salé, then an ONCF train to Fes, and another taxi at the end. ONCF changed its timetables in 2026 because of rail works, so check current times on the ONCF website. Coach companies such as CTM run between Rabat and Fes, also from town rather than from the terminal.",
          ],
          list: [
            "Bus and train cost less per person and suit light luggage and daytime arrivals.",
            "A private car goes from the arrivals hall to your door: easier for families, groups, luggage and late arrivals.",
          ],
        },
        {
          heading: "Arriving at a riad in the Fes medina",
          paragraphs: [
            "Cars cannot enter the lanes of the Fes medina. The driver stops at the nearest gate or car park a car can reach. Ask your riad which gate is closest and whether someone can meet you there, and put the riad's name and phone number in your booking.",
          ],
        },
        {
          heading: "Going back",
          paragraphs: [
            "Need the trip from Fes back to the airport? It has its own page (use the Reverse trip switch), or ask for both trips in the same WhatsApp message.",
          ],
        },
      ],
      faq: [
        {
          q: "How much is a transfer from Rabat airport to Fes?",
          topic: "cost",
          a: "The price depends on the vehicle type and your exact address. Send your trip on WhatsApp and we confirm a fixed price before the ride.",
        },
        {
          q: "What is the distance from Rabat airport to Fes?",
          a: "Sources put it at roughly 190 to 205 km by road, about two to two and a half hours of driving depending on traffic and your address in Fes.",
        },
        {
          q: "Is there a bus from Rabat airport to Fes?",
          a: "Not from the terminal as far as we know. Coaches to Fes, such as CTM, leave from Rabat, so you first need a taxi or the airport bus into town. Check the companies for current times.",
        },
        {
          q: "Where do I meet the driver at Rabat airport?",
          topic: "meeting",
          a: "You come out into the public arrivals area after baggage claim. We confirm the exact meeting point and the driver's contact on WhatsApp before you land.",
        },
        {
          q: "Can the car drive to my riad in the medina?",
          a: "No car can enter the Fes medina lanes. The driver stops at the nearest gate a car can reach; ask your riad which one and whether someone can help with your bags.",
        },
        {
          q: "How do I book?",
          a: "Send your trip on WhatsApp or call us: date and time, flight number, address, number of passengers, luggage and the vehicle type you want (sedan or SUV, minivan or van). We confirm the vehicle type and the price before the ride.",
        },
      ],
    },
    fr: {
      title: "Aéroport Rabat – Fès : distance et transfert privé | Atlas Bay",
      description:
        "Transfert privé de l'aéroport de Rabat-Salé (RBA) à votre hôtel ou riad à Fès : environ 190 à 205 km, deux heures d'autoroute, dépose à la porte de la médina.",
      h1: "Transfert de l'aéroport de Rabat à Fès",
      answer:
        "Le transfert privé de l'aéroport de Rabat-Salé (RBA) à Fès, c'est une voiture réservée à l'avance pour votre seul groupe. Le chauffeur vous attend à l'aéroport, à Salé, à environ 10 km au nord-est du centre de Rabat, puis prend l'autoroute vers l'est jusqu'à votre hôtel à Fès, ou jusqu'à la porte de la médina la plus proche accessible en voiture si vous logez dans un riad. Les sources indiquent environ 190 à 205 km, soit deux heures à deux heures et demie de route. Le prix dépend du type de véhicule ; nous vous le confirmons avant le trajet.",
      sections: [
        {
          heading: "Un trajet court par l'autoroute",
          paragraphs: [
            "Depuis l'aéroport, la route rejoint l'autoroute à péage vers Meknès et Fès. La durée dépend de la circulation et de votre adresse à Fès ; nous vous indiquons la durée prévue à la réservation. Nous vous précisons si les péages sont inclus en confirmant le prix.",
            "Envie de vous arrêter à Meknès en chemin ? Demandez-le : nous vous confirmons si l'arrêt est possible et son éventuel coût.",
          ],
        },
        {
          heading: "Bus, train ou transfert privé ?",
          paragraphs: [
            "L'aéroport de Rabat-Salé n'a pas de gare. Pour le train, il faut d'abord un taxi, ou le bus de l'aéroport, jusqu'à une gare de Rabat ou de Salé, puis un train ONCF pour Fès, et encore un taxi à l'arrivée. L'ONCF a modifié ses horaires en 2026 en raison des travaux : vérifiez les horaires du jour sur le site de l'ONCF. Des compagnies comme la CTM relient Rabat à Fès en autocar, au départ de la ville et non du terminal.",
          ],
          list: [
            "Le bus et le train coûtent moins cher par personne et conviennent avec peu de bagages et une arrivée de jour.",
            "La voiture privée vous mène du hall des arrivées à votre porte : plus simple pour une famille, un groupe, des bagages ou une arrivée tardive.",
          ],
        },
        {
          heading: "Arriver à un riad dans la médina de Fès",
          paragraphs: [
            "Aucune voiture n'entre dans les ruelles de la médina de Fès. Le chauffeur s'arrête à la porte ou au parking le plus proche accessible en voiture. Demandez à votre riad quelle porte est la plus proche et si quelqu'un peut vous y accueillir, et indiquez son nom et son téléphone dans la réservation.",
          ],
        },
        {
          heading: "Le retour",
          paragraphs: [
            "Le trajet de Fès vers l'aéroport a sa propre page (bouton « Trajet inverse »), ou demandez les deux trajets dans le même message WhatsApp.",
          ],
        },
      ],
      faq: [
        {
          q: "Quel est le prix d'un transfert de l'aéroport de Rabat à Fès ?",
          topic: "cost",
          a: "Le prix dépend du type de véhicule et de votre adresse exacte. Envoyez votre trajet sur WhatsApp : nous vous confirmons un prix fixe avant le trajet.",
        },
        {
          q: "Quelle distance entre l'aéroport de Rabat et Fès ?",
          a: "Les sources indiquent environ 190 à 205 km de route, soit deux heures à deux heures et demie selon la circulation et votre adresse à Fès.",
        },
        {
          q: "Y a-t-il un bus de l'aéroport de Rabat à Fès ?",
          a: "Pas depuis le terminal à notre connaissance. Les autocars pour Fès, comme ceux de la CTM, partent de Rabat : il faut d'abord un taxi ou le bus de l'aéroport jusqu'en ville. Vérifiez les horaires auprès des compagnies.",
        },
        {
          q: "Où retrouver le chauffeur à l'aéroport de Rabat ?",
          topic: "meeting",
          a: "Vous sortez dans la zone publique des arrivées après les bagages. Nous vous confirmons le point de rencontre exact et le contact du chauffeur sur WhatsApp avant votre atterrissage.",
        },
        {
          q: "La voiture peut-elle aller jusqu'à mon riad dans la médina ?",
          a: "Aucune voiture n'entre dans les ruelles de la médina de Fès. Le chauffeur s'arrête à la porte la plus proche accessible en voiture ; demandez à votre riad laquelle et si quelqu'un peut aider pour les bagages.",
        },
        {
          q: "Comment réserver ?",
          a: "Envoyez votre trajet sur WhatsApp ou appelez-nous : date et heure, numéro de vol, adresse, nombre de passagers, bagages et type de véhicule souhaité (berline ou SUV, minivan ou van). Nous vous confirmons le type de véhicule et le prix avant le trajet.",
        },
      ],
    },
  },

  "fez-fes": {
    en: {
      title: "Fes Airport Transfer to the Medina & Hotels | Atlas Bay",
      description:
        "Private transfer from Fes-Saïss Airport (FEZ) to your Fes riad or hotel: meeting point, medina gates, drive time. Own drivers, 24/7. Book on WhatsApp.",
      h1: "Fes airport transfer to your riad or hotel",
      answer:
        "A private transfer from Fes-Saïss Airport (FEZ) to Fes is a car booked in advance for your group only, with a driver waiting for your flight. The airport is south of the city: sources put the drive at roughly 13 to 18 km and about 20 to 40 minutes, depending on traffic and on where you stay. Hotels in the new town are reached at the entrance; for a riad in the medina (Fes el-Bali), the car stops at the nearest gate or point it can reach and you walk the last stretch. The price depends on the vehicle type, and we confirm it before the ride.",
      sections: [
        {
          heading: "Arriving at a riad in the Fes medina",
          paragraphs: [
            "Cars cannot drive into the lanes of Fes el-Bali. Drop-offs happen at gates and squares on its edge, such as Bab Boujloud, Bab Guissa or R'cif, depending on where your riad is. Ask your riad which point is closest and whether someone can meet you there with a cart for your luggage.",
            "Put the riad's name, its phone number and the meeting point it recommends in your booking: we pass them to the driver.",
          ],
          list: [
            "Tell us your riad's name and the drop-off point it recommends.",
            "Ask your riad to send someone to meet you, especially after dark.",
          ],
        },
        {
          heading: "Bus 16, grand taxi or a booked transfer",
          paragraphs: [
            "City bus 16 links the airport with the new town near the train station. It is the cheapest option, but it runs in the daytime only, it does not go into the medina, and with suitcases you still need a taxi for the last part. Grand taxis wait outside the terminal; agree the fare before you leave.",
            "A booked transfer costs more than the bus, but the driver is waiting when you land, the price is fixed before the ride, and you go straight to your hotel or the nearest medina gate. It is the simple choice for late arrivals, families and travelers with a lot of luggage.",
          ],
        },
        {
          heading: "Meeting your driver",
          paragraphs: [
            "Send your flight number when you book. We confirm the meeting point on WhatsApp before you land, and the driver follows your flight, so a delay does not mean a missed pickup. Keep your phone on after landing so the driver can reach you.",
          ],
        },
        {
          heading: "Vehicles and luggage",
          paragraphs: [
            "Tell us the number of passengers and suitcases: we send a sedan or SUV, a minivan or a van to fit. You book the vehicle type; the model depends on which driver is available. Ask for child seats when you book; we confirm them with your booking.",
          ],
        },
      ],
      faq: [
        {
          q: "How much is a transfer from Fes airport to the medina?",
          topic: "cost",
          a: "The price depends on the vehicle type and your exact address. Send your trip on WhatsApp and we confirm a fixed price before the ride.",
        },
        {
          q: "How long is the drive from Fes airport to the city?",
          a: "Sources put it at roughly 13 to 18 km and about 20 to 40 minutes, depending on traffic and on where you stay in Fes.",
        },
        {
          q: "Can the driver take me to my riad door?",
          a: "Usually not: cars cannot enter the lanes of the Fes medina. The driver stops at the nearest gate or point a car can reach; ask your riad which one and whether someone can meet you there.",
        },
        {
          q: "Where do I meet the driver at Fes airport?",
          topic: "meeting",
          a: "We confirm the meeting point on WhatsApp before you land. Send your flight number when you book and keep your phone on after landing.",
        },
        {
          q: "Can I book the trip back to the airport too?",
          topic: "return",
          a: "Yes: the trip to the airport has its own page (use the Reverse trip switch), or ask for both trips in the same WhatsApp message.",
        },
        {
          q: "How do I book?",
          a: "Send your trip on WhatsApp or call us: date, flight number and landing time, riad or hotel name and address, passengers, luggage and the vehicle type you prefer (sedan or SUV, minivan or van). We confirm the vehicle type and the price before the ride.",
        },
      ],
    },
    fr: {
      title: "Transfert aéroport Fès – médina et hôtels | Atlas Bay",
      description:
        "Transfert privé de l'aéroport Fès-Saïss (FEZ) à votre riad ou hôtel à Fès : point de rencontre, portes de la médina, durée. Chauffeurs 24h/24, réservation WhatsApp.",
      h1: "Transfert de l'aéroport de Fès à votre riad ou hôtel",
      answer:
        "Un transfert privé de l'aéroport Fès-Saïss (FEZ) vers Fès, c'est une voiture réservée à l'avance pour votre seul groupe, avec un chauffeur qui attend votre vol. L'aéroport est au sud de la ville : selon les sources, comptez environ 13 à 18 km et 20 à 40 minutes de route, selon la circulation et votre quartier. Dans la ville nouvelle, le chauffeur vous dépose à l'entrée de l'hôtel ; pour un riad de la médina (Fès el-Bali), la voiture s'arrête à la porte ou au point accessible le plus proche et vous faites les derniers mètres à pied. Le prix dépend du type de véhicule, et nous le confirmons avant le trajet.",
      sections: [
        {
          heading: "Arriver à un riad de la médina de Fès",
          paragraphs: [
            "Les voitures ne peuvent pas entrer dans les ruelles de Fès el-Bali. Les déposes se font aux portes et places en bordure de la médina, comme Bab Boujloud, Bab Guissa ou R'cif, selon l'emplacement du riad. Demandez à votre riad le point le plus proche et si quelqu'un peut vous y attendre avec une charrette pour les bagages.",
            "Indiquez dans la réservation le nom du riad, son téléphone et le point de rendez-vous qu'il recommande : nous les transmettons au chauffeur.",
          ],
          list: [
            "Donnez-nous le nom du riad et le point de dépose qu'il recommande.",
            "Demandez au riad d'envoyer quelqu'un vous accueillir, surtout le soir.",
          ],
        },
        {
          heading: "Bus 16, grand taxi ou transfert réservé",
          paragraphs: [
            "Le bus urbain 16 relie l'aéroport à la ville nouvelle, près de la gare. C'est l'option la moins chère, mais il ne circule qu'en journée, il ne va pas jusqu'à la médina et, avec des valises, il faut encore un taxi pour la fin du trajet. Des grands taxis attendent devant le terminal : mettez-vous d'accord sur le tarif avant de partir.",
            "Un transfert réservé coûte plus cher que le bus, mais le chauffeur vous attend à l'arrivée, le prix est fixé avant le trajet et vous allez directement à votre hôtel ou à la porte de la médina la plus proche. C'est le choix simple pour une arrivée tardive, en famille ou avec beaucoup de bagages.",
          ],
        },
        {
          heading: "Retrouver votre chauffeur",
          paragraphs: [
            "Envoyez votre numéro de vol à la réservation. Nous confirmons le point de rendez-vous sur WhatsApp avant votre atterrissage, et le chauffeur suit votre vol : un retard ne vous fait pas manquer la prise en charge. Gardez votre téléphone allumé après l'atterrissage.",
          ],
        },
        {
          heading: "Véhicules et bagages",
          paragraphs: [
            "Indiquez le nombre de passagers et de valises : nous envoyons une berline ou un SUV, un minivan ou un van adapté. Vous réservez le type de véhicule ; le modèle dépend du chauffeur disponible. Demandez les sièges enfant à la réservation ; nous les confirmons avec elle.",
          ],
        },
      ],
      faq: [
        {
          q: "Combien coûte un transfert de l'aéroport de Fès à la médina ?",
          topic: "cost",
          a: "Le prix dépend du type de véhicule et de votre adresse exacte. Envoyez votre trajet sur WhatsApp : nous vous confirmons un prix fixe avant le trajet.",
        },
        {
          q: "Combien de temps dure le trajet de l'aéroport à Fès ?",
          a: "Selon les sources, environ 13 à 18 km et 20 à 40 minutes de route, selon la circulation et votre quartier.",
        },
        {
          q: "Le chauffeur peut-il me déposer devant mon riad ?",
          a: "En général non : les voitures ne peuvent pas entrer dans les ruelles de la médina. Le chauffeur s'arrête à la porte ou au point accessible le plus proche ; demandez à votre riad lequel et si quelqu'un peut vous y attendre.",
        },
        {
          q: "Où retrouver le chauffeur à l'aéroport de Fès ?",
          topic: "meeting",
          a: "Nous confirmons le point de rendez-vous sur WhatsApp avant votre atterrissage. Envoyez votre numéro de vol à la réservation et gardez votre téléphone allumé.",
        },
        {
          q: "Puis-je aussi réserver le retour vers l'aéroport ?",
          topic: "return",
          a: "Oui : le trajet vers l'aéroport a sa propre page (bouton « Trajet inverse »), ou demandez les deux trajets dans le même message WhatsApp.",
        },
        {
          q: "Comment réserver ?",
          a: "Envoyez votre trajet sur WhatsApp ou appelez-nous : date, numéro et heure d'arrivée du vol, nom et adresse du riad ou de l'hôtel, passagers, bagages et type de véhicule souhaité (berline ou SUV, minivan ou van). Nous confirmons le type de véhicule et le prix avant le trajet.",
        },
      ],
    },
  },

  "fes-fez": {
    en: {
      title: "Fes Riad & Hotel to Airport Transfer | Atlas Bay",
      description:
        "Private transfer from your Fes riad or hotel to Fes-Saïss Airport (FEZ): pickup at the nearest medina gate, luggage, pickup time. Book on WhatsApp, 24/7.",
      h1: "Fes riad or hotel to airport transfer",
      answer:
        "A private transfer from your Fes riad or hotel to Fes-Saïss Airport (FEZ) is a car booked in advance for your group only. Sources put the drive at roughly 13 to 18 km and about 20 to 40 minutes. If you stay in the medina, the car waits at the nearest gate or point it can reach and you walk there with your luggage; hotels in the new town are collected at the entrance. The price depends on the vehicle type, and we confirm it before the ride.",
      sections: [
        {
          heading: "Leaving a riad in the medina",
          paragraphs: [
            "Cars cannot enter the lanes of Fes el-Bali, so the driver waits at a gate or square on its edge, such as Bab Boujloud, Bab Guissa or R'cif. Ask your riad which point it uses and arrange for someone to carry your bags there; put that point in your booking.",
          ],
          list: [
            "Tell us the riad's name and the pickup point it recommends.",
            "Allow extra time for the walk through the medina with luggage.",
            "Keep your phone on: the driver calls or messages when he arrives.",
          ],
        },
        {
          heading: "Choosing your pickup time",
          paragraphs: [
            "Enter your flight time when you book and we agree the pickup time with you. Count the walk to the car, the drive and the queues at the airport; your airline's advice on check-in time comes first.",
          ],
        },
        {
          heading: "Vehicles and luggage",
          paragraphs: [
            "Tell us the number of passengers and suitcases: we send a sedan or SUV, a minivan or a van to fit. Ask for child seats when you book; we confirm them with your booking.",
          ],
        },
      ],
      faq: [
        {
          q: "How much is a transfer from my Fes riad to the airport?",
          topic: "cost",
          a: "The price depends on the vehicle type and your exact address. Send your trip on WhatsApp and we confirm a fixed price before the ride.",
        },
        {
          q: "How long does the drive to Fes airport take?",
          a: "Sources put it at roughly 20 to 40 minutes for about 13 to 18 km, plus the walk from a medina riad to the car.",
        },
        {
          q: "What time should I leave for my flight?",
          topic: "meeting",
          a: "It depends on your flight and on the walk from your riad to the car. We agree the pickup time with you when you book and confirm the exact pickup point on WhatsApp.",
        },
        {
          q: "Can I book the trip from the airport too?",
          topic: "return",
          a: "Yes: the arrival trip has its own page (use the Reverse trip switch), or ask for both trips in the same WhatsApp message.",
        },
        {
          q: "How do I book?",
          a: "Send your trip on WhatsApp or call us: date, flight time, riad or hotel name and address, passengers, luggage and the vehicle type you prefer (sedan or SUV, minivan or van). We confirm the vehicle type and the price before the ride.",
        },
      ],
    },
    fr: {
      title: "Transfert riad ou hôtel Fès – aéroport Fès-Saïss | Atlas Bay",
      description:
        "Transfert privé de votre riad ou hôtel à Fès vers l'aéroport Fès-Saïss (FEZ) : prise en charge à la porte de la médina, bagages, heure de départ. WhatsApp 24h/24.",
      h1: "Transfert de votre riad ou hôtel à Fès vers l'aéroport",
      answer:
        "Un transfert privé de votre riad ou hôtel à Fès vers l'aéroport Fès-Saïss (FEZ), c'est une voiture réservée à l'avance pour votre seul groupe. Selon les sources, comptez environ 13 à 18 km et 20 à 40 minutes de route. Si vous logez dans la médina, la voiture attend à la porte ou au point accessible le plus proche, où vous la rejoignez avec vos bagages ; dans la ville nouvelle, le chauffeur vous prend à l'entrée de l'hôtel. Le prix dépend du type de véhicule, et nous le confirmons avant le trajet.",
      sections: [
        {
          heading: "Quitter un riad de la médina",
          paragraphs: [
            "Les voitures ne peuvent pas entrer dans les ruelles de Fès el-Bali : le chauffeur attend à une porte ou une place en bordure, comme Bab Boujloud, Bab Guissa ou R'cif. Demandez à votre riad quel point il utilise et organisez le transport des bagages jusque-là ; indiquez ce point dans la réservation.",
          ],
          list: [
            "Donnez-nous le nom du riad et le point de prise en charge qu'il recommande.",
            "Prévoyez du temps pour traverser la médina avec vos bagages.",
            "Gardez votre téléphone allumé : le chauffeur vous appelle ou vous écrit à son arrivée.",
          ],
        },
        {
          heading: "Choisir l'heure de départ",
          paragraphs: [
            "Indiquez l'heure de votre vol à la réservation : nous convenons avec vous de l'heure de prise en charge. Comptez la marche jusqu'à la voiture, la route et les files d'attente à l'aéroport ; suivez d'abord les consignes de votre compagnie.",
          ],
        },
        {
          heading: "Véhicules et bagages",
          paragraphs: [
            "Indiquez le nombre de passagers et de valises : nous envoyons une berline ou un SUV, un minivan ou un van adapté. Demandez les sièges enfant à la réservation ; nous les confirmons avec elle.",
          ],
        },
      ],
      faq: [
        {
          q: "Combien coûte un transfert de mon riad à l'aéroport de Fès ?",
          topic: "cost",
          a: "Le prix dépend du type de véhicule et de votre adresse exacte. Envoyez votre trajet sur WhatsApp : nous vous confirmons un prix fixe avant le trajet.",
        },
        {
          q: "Combien de temps faut-il pour aller à l'aéroport de Fès ?",
          a: "Selon les sources, environ 20 à 40 minutes pour 13 à 18 km, plus la marche entre le riad et la voiture.",
        },
        {
          q: "À quelle heure partir pour mon vol ?",
          topic: "meeting",
          a: "Cela dépend de votre vol et de la marche entre le riad et la voiture. Nous convenons avec vous de l'heure de prise en charge à la réservation et confirmons le lieu exact sur WhatsApp.",
        },
        {
          q: "Puis-je aussi réserver le trajet depuis l'aéroport ?",
          topic: "return",
          a: "Oui : le trajet d'arrivée a sa propre page (bouton « Trajet inverse »), ou demandez les deux trajets dans le même message WhatsApp.",
        },
        {
          q: "Comment réserver ?",
          a: "Envoyez votre trajet sur WhatsApp ou appelez-nous : date, heure du vol, nom et adresse du riad ou de l'hôtel, passagers, bagages et type de véhicule souhaité (berline ou SUV, minivan ou van). Nous confirmons le type de véhicule et le prix avant le trajet.",
        },
      ],
    },
  },

  "fez-meknes": {
    en: {
      title: "Fes Airport to Meknes Transfer | Atlas Bay Transfers",
      description:
        "Private transfer from Fes-Saïss Airport (FEZ) to Meknes: about an hour by road, door to door, no change in Fes. Own drivers, 24/7. Book on WhatsApp.",
      h1: "Fes airport to Meknes transfer",
      answer:
        "A private transfer from Fes-Saïss Airport (FEZ) to Meknes is a car booked in advance for your group only, from the arrivals area to your hotel or riad in Meknes. Sources put the drive at roughly 66 to 76 km and about 50 minutes to 1 hour 15. There is no direct public transport from the airport to Meknes, so the car saves a change in Fes. The price depends on the vehicle type, and we confirm it before the ride.",
      sections: [
        {
          heading: "Train or private transfer",
          paragraphs: [
            "Without a car, the usual way is the city bus 16 from the airport to the Fes new town, then an ONCF train from Fes to Meknes. It is cheaper per person, but it means two changes with your luggage, and the bus runs in the daytime only. Check current train times on the ONCF website.",
            "A private transfer goes straight from the airport to your address in Meknes, at any hour. It is the simple choice for late arrivals, families, groups and travelers with a lot of luggage.",
          ],
        },
        {
          heading: "Arriving in the Meknes medina",
          paragraphs: [
            "If your riad is inside the old medina, the car stops at the nearest point it can reach, often near Place el-Hedim or one of the gates, and you walk the last stretch. Ask your riad which point is closest and put it in your booking.",
          ],
        },
        {
          heading: "Meeting your driver",
          paragraphs: [
            "Send your flight number when you book. We confirm the meeting point on WhatsApp before you land, and the driver follows your flight. Keep your phone on after landing.",
          ],
        },
        {
          heading: "Vehicles and luggage",
          paragraphs: [
            "Tell us the number of passengers and suitcases: we send a sedan or SUV, a minivan or a van to fit. Ask for child seats when you book; we confirm them with your booking. Want to stop on the way? Ask; we confirm whether a stop is possible and any extra cost.",
          ],
        },
      ],
      faq: [
        {
          q: "How much is a transfer from Fes airport to Meknes?",
          topic: "cost",
          a: "The price depends on the vehicle type and your exact address. Send your trip on WhatsApp and we confirm a fixed price before the ride.",
        },
        {
          q: "How long is the drive from Fes airport to Meknes?",
          a: "Sources put it at roughly 66 to 76 km and about 50 minutes to 1 hour 15, depending on traffic and your address in Meknes.",
        },
        {
          q: "Is there a bus or train from Fes airport to Meknes?",
          a: "Not directly. You take bus 16 to the Fes new town, then the train from Fes to Meknes. Check current times on the ONCF website.",
        },
        {
          q: "Where do I meet the driver at Fes airport?",
          topic: "meeting",
          a: "We confirm the meeting point on WhatsApp before you land. Send your flight number when you book and keep your phone on after landing.",
        },
        {
          q: "Can I book the trip back to the airport too?",
          topic: "return",
          a: "Yes: Meknes to Fes airport has its own page (use the Reverse trip switch), or ask for both trips in the same WhatsApp message.",
        },
        {
          q: "How do I book?",
          a: "Send your trip on WhatsApp or call us: date, flight number and landing time, address in Meknes, passengers, luggage and the vehicle type you prefer (sedan or SUV, minivan or van). We confirm the vehicle type and the price before the ride.",
        },
      ],
    },
    fr: {
      title: "Transfert aéroport Fès – Meknès | Atlas Bay Transfers",
      description:
        "Transfert privé de l'aéroport Fès-Saïss (FEZ) à Meknès : environ une heure de route, de porte à porte, sans changement à Fès. Chauffeurs 24h/24, réservation WhatsApp.",
      h1: "Transfert de l'aéroport de Fès à Meknès",
      answer:
        "Un transfert privé de l'aéroport Fès-Saïss (FEZ) à Meknès, c'est une voiture réservée à l'avance pour votre seul groupe, de l'aéroport jusqu'à votre hôtel ou riad à Meknès. Selon les sources, comptez environ 66 à 76 km et entre 50 minutes et 1 h 15 de route. Il n'y a pas de transport public direct de l'aéroport à Meknès : la voiture vous évite un changement à Fès. Le prix dépend du type de véhicule, et nous le confirmons avant le trajet.",
      sections: [
        {
          heading: "Train ou transfert privé",
          paragraphs: [
            "Sans voiture, on prend en général le bus urbain 16 jusqu'à la ville nouvelle de Fès, puis un train ONCF de Fès à Meknès. C'est moins cher par personne, mais cela fait deux changements avec les bagages, et le bus ne circule qu'en journée. Vérifiez les horaires actuels sur le site de l'ONCF.",
            "Un transfert privé va directement de l'aéroport à votre adresse à Meknès, à toute heure. C'est le choix simple pour une arrivée tardive, en famille, en groupe ou avec beaucoup de bagages.",
          ],
        },
        {
          heading: "Arriver dans la médina de Meknès",
          paragraphs: [
            "Si votre riad est dans la médina, la voiture s'arrête au point accessible le plus proche, souvent près de la place el-Hedim ou d'une des portes, et vous faites les derniers mètres à pied. Demandez à votre riad le point le plus proche et indiquez-le dans la réservation.",
          ],
        },
        {
          heading: "Retrouver votre chauffeur",
          paragraphs: [
            "Envoyez votre numéro de vol à la réservation. Nous confirmons le point de rendez-vous sur WhatsApp avant votre atterrissage, et le chauffeur suit votre vol. Gardez votre téléphone allumé après l'atterrissage.",
          ],
        },
        {
          heading: "Véhicules et bagages",
          paragraphs: [
            "Indiquez le nombre de passagers et de valises : nous envoyons une berline ou un SUV, un minivan ou un van adapté. Demandez les sièges enfant à la réservation ; nous les confirmons avec elle. Envie d'un arrêt en route ? Demandez-nous : nous confirmons si c'est possible et le coût éventuel.",
          ],
        },
      ],
      faq: [
        {
          q: "Combien coûte un transfert de l'aéroport de Fès à Meknès ?",
          topic: "cost",
          a: "Le prix dépend du type de véhicule et de votre adresse exacte. Envoyez votre trajet sur WhatsApp : nous vous confirmons un prix fixe avant le trajet.",
        },
        {
          q: "Combien de temps de l'aéroport de Fès à Meknès ?",
          a: "Selon les sources, environ 66 à 76 km et entre 50 minutes et 1 h 15, selon la circulation et votre adresse à Meknès.",
        },
        {
          q: "Y a-t-il un bus ou un train de l'aéroport de Fès à Meknès ?",
          a: "Pas en direct. Il faut prendre le bus 16 jusqu'à la ville nouvelle de Fès, puis le train de Fès à Meknès. Vérifiez les horaires sur le site de l'ONCF.",
        },
        {
          q: "Où retrouver le chauffeur à l'aéroport de Fès ?",
          topic: "meeting",
          a: "Nous confirmons le point de rendez-vous sur WhatsApp avant votre atterrissage. Envoyez votre numéro de vol à la réservation et gardez votre téléphone allumé.",
        },
        {
          q: "Puis-je aussi réserver le retour vers l'aéroport ?",
          topic: "return",
          a: "Oui : le trajet Meknès – aéroport de Fès a sa propre page (bouton « Trajet inverse »), ou demandez les deux trajets dans le même message WhatsApp.",
        },
        {
          q: "Comment réserver ?",
          a: "Envoyez votre trajet sur WhatsApp ou appelez-nous : date, numéro et heure d'arrivée du vol, adresse à Meknès, passagers, bagages et type de véhicule souhaité (berline ou SUV, minivan ou van). Nous confirmons le type de véhicule et le prix avant le trajet.",
        },
      ],
    },
  },

  "meknes-fez": {
    en: {
      title: "Meknes to Fes Airport Transfer | Atlas Bay Transfers",
      description:
        "Private transfer from your Meknes hotel or riad to Fes-Saïss Airport (FEZ): about an hour by road, pickup time agreed when you book. Book on WhatsApp, 24/7.",
      h1: "Meknes to Fes airport transfer",
      answer:
        "A private transfer from Meknes to Fes-Saïss Airport (FEZ) is a car booked in advance for your group only, from your hotel or riad in Meknes to the departures area. Sources put the drive at roughly 66 to 76 km and about 50 minutes to 1 hour 15. We agree the pickup time with you from your flight time. The price depends on the vehicle type, and we confirm it before the ride.",
      sections: [
        {
          heading: "Train or private transfer",
          paragraphs: [
            "By public transport you take the ONCF train from Meknes to Fes, then city bus 16 or a taxi to the airport: two changes with luggage, and the bus runs in the daytime only. Check current train times on the ONCF website.",
            "A private transfer goes straight from your door to the airport, including early in the morning. It is the simple choice for families, groups and travelers with a lot of luggage.",
          ],
        },
        {
          heading: "Pickup in Meknes",
          paragraphs: [
            "Hotels are collected at the entrance. If your riad is inside the medina, the driver waits at the nearest point a car can reach; ask your riad which one and put it in your booking.",
          ],
        },
        {
          heading: "Choosing your pickup time",
          paragraphs: [
            "Enter your flight time when you book and we agree the pickup time with you, allowing for the drive of about an hour and the queues at the airport. Your airline's advice on check-in time comes first.",
          ],
        },
      ],
      faq: [
        {
          q: "How much is a transfer from Meknes to Fes airport?",
          topic: "cost",
          a: "The price depends on the vehicle type and your exact address. Send your trip on WhatsApp and we confirm a fixed price before the ride.",
        },
        {
          q: "How long is the drive from Meknes to Fes airport?",
          a: "Sources put it at roughly 66 to 76 km and about 50 minutes to 1 hour 15, depending on traffic and your pickup address.",
        },
        {
          q: "What time will the driver pick me up?",
          topic: "meeting",
          a: "We agree the pickup time with you when you book, from your flight time, and confirm the exact pickup point on WhatsApp.",
        },
        {
          q: "Can I book the trip from the airport too?",
          topic: "return",
          a: "Yes: Fes airport to Meknes has its own page (use the Reverse trip switch), or ask for both trips in the same WhatsApp message.",
        },
        {
          q: "How do I book?",
          a: "Send your trip on WhatsApp or call us: date, flight time, pickup address in Meknes, passengers, luggage and the vehicle type you prefer (sedan or SUV, minivan or van). We confirm the vehicle type and the price before the ride.",
        },
      ],
    },
    fr: {
      title: "Transfert Meknès – aéroport de Fès | Atlas Bay Transfers",
      description:
        "Transfert privé de votre hôtel ou riad à Meknès vers l'aéroport Fès-Saïss (FEZ) : environ une heure de route, heure de départ fixée à la réservation. WhatsApp 24h/24.",
      h1: "Transfert de Meknès à l'aéroport de Fès",
      answer:
        "Un transfert privé de Meknès à l'aéroport Fès-Saïss (FEZ), c'est une voiture réservée à l'avance pour votre seul groupe, de votre hôtel ou riad à Meknès jusqu'aux départs. Selon les sources, comptez environ 66 à 76 km et entre 50 minutes et 1 h 15 de route. Nous fixons avec vous l'heure de départ selon l'heure de votre vol. Le prix dépend du type de véhicule, et nous le confirmons avant le trajet.",
      sections: [
        {
          heading: "Train ou transfert privé",
          paragraphs: [
            "En transport public, on prend le train ONCF de Meknès à Fès, puis le bus urbain 16 ou un taxi jusqu'à l'aéroport : deux changements avec les bagages, et le bus ne circule qu'en journée. Vérifiez les horaires actuels sur le site de l'ONCF.",
            "Un transfert privé va directement de votre porte à l'aéroport, même tôt le matin. C'est le choix simple en famille, en groupe ou avec beaucoup de bagages.",
          ],
        },
        {
          heading: "Prise en charge à Meknès",
          paragraphs: [
            "Le chauffeur vous prend à l'entrée de l'hôtel. Si votre riad est dans la médina, il attend au point accessible le plus proche ; demandez à votre riad lequel et indiquez-le dans la réservation.",
          ],
        },
        {
          heading: "Choisir l'heure de départ",
          paragraphs: [
            "Indiquez l'heure de votre vol à la réservation : nous convenons avec vous de l'heure de prise en charge, en comptant environ une heure de route et les files d'attente à l'aéroport. Suivez d'abord les consignes de votre compagnie.",
          ],
        },
      ],
      faq: [
        {
          q: "Combien coûte un transfert de Meknès à l'aéroport de Fès ?",
          topic: "cost",
          a: "Le prix dépend du type de véhicule et de votre adresse exacte. Envoyez votre trajet sur WhatsApp : nous vous confirmons un prix fixe avant le trajet.",
        },
        {
          q: "Combien de temps de Meknès à l'aéroport de Fès ?",
          a: "Selon les sources, environ 66 à 76 km et entre 50 minutes et 1 h 15, selon la circulation et votre adresse de départ.",
        },
        {
          q: "À quelle heure le chauffeur viendra-t-il me chercher ?",
          topic: "meeting",
          a: "Nous fixons l'heure de prise en charge avec vous à la réservation, selon l'heure de votre vol, et confirmons le lieu exact sur WhatsApp.",
        },
        {
          q: "Puis-je aussi réserver le trajet depuis l'aéroport ?",
          topic: "return",
          a: "Oui : le trajet aéroport de Fès – Meknès a sa propre page (bouton « Trajet inverse »), ou demandez les deux trajets dans le même message WhatsApp.",
        },
        {
          q: "Comment réserver ?",
          a: "Envoyez votre trajet sur WhatsApp ou appelez-nous : date, heure du vol, adresse de départ à Meknès, passagers, bagages et type de véhicule souhaité (berline ou SUV, minivan ou van). Nous confirmons le type de véhicule et le prix avant le trajet.",
        },
      ],
    },
  },

  "fez-chefchaouen": {
    en: {
      title: "Fes Airport to Chefchaouen Transfer | Atlas Bay",
      description:
        "Private transfer from Fes-Saïss Airport (FEZ) to Chefchaouen: about 3.5 to 4 hours through the Rif, no change in Fes, drop-off near the medina. Book on WhatsApp.",
      h1: "Fes airport to Chefchaouen transfer",
      answer:
        "Chefchaouen, the blue town of the Rif mountains, is north of Fes. A private transfer collects you at Fes-Saïss Airport (FEZ) and drives you straight there, with no change in Fes. Sources put the drive at roughly 200 to 210 km and about 3.5 to 4 hours without stops, the last part on a winding mountain road. The medina is steep and closed to cars, so the driver stops at the nearest point the car can reach. The price depends on the vehicle type; we confirm it before the ride.",
      sections: [
        {
          heading: "The road to the Rif",
          paragraphs: [
            "From the airport, the road heads north across the plain, usually by way of Ouazzane, then climbs into the Rif mountains on a winding road. There is no motorway for the whole way. Sources put the trip at roughly 200 to 210 km and about 3.5 to 4 hours; we give you the expected journey time when you book.",
            "It is a long drive. If you want a stop on the way for a break or a meal, ask: we confirm whether a stop is possible, and any extra cost, before the ride. If anyone in your group gets car sick on bends, tell us when you book.",
          ],
        },
        {
          heading: "Arriving at a riad in the medina",
          paragraphs: [
            "The Chefchaouen medina is built on a hillside, with steep lanes and steps that cars cannot use. The driver stops at the nearest gate, square or car park, and you walk the last stretch, often uphill.",
            "Ask your riad which entrance is closest and whether someone can meet you to help with luggage, and put the riad's name and phone number in your booking. Wheeled suitcases are hard work on the steps.",
          ],
        },
        {
          heading: "Bus or private transfer?",
          paragraphs: [
            "There is no train to Chefchaouen. CTM coaches run from Fes, but they leave from the city, not from the airport: you first need a bus or taxi into Fes, then a coach ride of four hours or more. Coaches cost less per person.",
            "A private transfer leaves when you land and goes door to door with no change. It suits families, groups, a lot of luggage and late arrivals, when a long mountain road is easier in a car booked in advance.",
          ],
        },
        {
          heading: "Vehicles and luggage",
          paragraphs: [
            "Tell us the number of passengers and suitcases: we send a sedan or SUV, a minivan or a van to fit. You book the vehicle type; the model depends on which driver is available. Ask for child seats when you book; we confirm them with your booking.",
          ],
        },
      ],
      faq: [
        {
          q: "How much is a transfer from Fes airport to Chefchaouen?",
          topic: "cost",
          a: "The price depends on the vehicle type and your exact address. Send your trip on WhatsApp and we confirm a fixed price before the ride.",
        },
        {
          q: "How long is the drive from Fes airport to Chefchaouen?",
          a: "Sources put it at roughly 200 to 210 km and about 3.5 to 4 hours without stops, depending on traffic and the mountain road. We give you the expected journey time when you book.",
        },
        {
          q: "Is there a bus or train from Fes airport to Chefchaouen?",
          a: "There is no train to Chefchaouen. CTM coaches leave from Fes city, not from the airport, so you first need to get into Fes. Check current times with CTM.",
        },
        {
          q: "Where do I meet the driver at Fes airport?",
          topic: "meeting",
          a: "We confirm the meeting point on WhatsApp before you land. Send your flight number when you book and keep your phone on after landing.",
        },
        {
          q: "Can I book the trip back to the airport too?",
          topic: "return",
          a: "Yes: Chefchaouen to Fes airport has its own page (use the Reverse trip switch), or ask for both trips in the same WhatsApp message.",
        },
        {
          q: "How do I book?",
          a: "Send your trip on WhatsApp or call us: date, flight number and landing time, riad or hotel name and address, passengers, luggage and the vehicle type you prefer (sedan or SUV, minivan or van). We confirm the vehicle type and the price before the ride.",
        },
      ],
    },
    fr: {
      title: "Transfert aéroport Fès – Chefchaouen | Atlas Bay",
      description:
        "Transfert privé de l'aéroport Fès-Saïss (FEZ) à Chefchaouen : environ 3 h 30 à 4 h de route par le Rif, sans changement à Fès, dépose près de la médina. WhatsApp.",
      h1: "Transfert de l'aéroport de Fès à Chefchaouen",
      answer:
        "Chefchaouen, la ville bleue du Rif, se trouve au nord de Fès. Un transfert privé vous prend à l'aéroport Fès-Saïss (FEZ) et vous y conduit directement, sans changement à Fès. Selon les sources, comptez environ 200 à 210 km et 3 h 30 à 4 h de route sans arrêt, la fin du trajet sur une route de montagne sinueuse. La médina est en pente et fermée aux voitures : le chauffeur s'arrête au point accessible le plus proche. Le prix dépend du type de véhicule ; nous le confirmons avant le trajet.",
      sections: [
        {
          heading: "La route du Rif",
          paragraphs: [
            "Depuis l'aéroport, la route part vers le nord à travers la plaine, en général par Ouazzane, puis monte dans les montagnes du Rif sur une route sinueuse. Il n'y a pas d'autoroute sur tout le trajet. Selon les sources, comptez environ 200 à 210 km et 3 h 30 à 4 h ; nous vous donnons la durée prévue à la réservation.",
            "Le trajet est long. Pour une pause ou un repas en route, demandez-nous : nous confirmons si l'arrêt est possible, et son coût éventuel, avant le trajet. Si quelqu'un est sujet au mal des transports dans les virages, dites-le-nous à la réservation.",
          ],
        },
        {
          heading: "Arriver à un riad de la médina",
          paragraphs: [
            "La médina de Chefchaouen est bâtie à flanc de colline, avec des ruelles en pente et des escaliers que les voitures ne peuvent pas emprunter. Le chauffeur s'arrête à la porte, la place ou le parking le plus proche, et vous faites les derniers mètres à pied, souvent en montée.",
            "Demandez à votre riad l'entrée la plus proche et si quelqu'un peut vous aider avec les bagages, et indiquez le nom et le téléphone du riad dans la réservation. Les valises à roulettes sont difficiles à porter dans les escaliers.",
          ],
        },
        {
          heading: "Car ou transfert privé ?",
          paragraphs: [
            "Il n'y a pas de train pour Chefchaouen. Des cars CTM partent de Fès, mais de la ville, pas de l'aéroport : il faut d'abord rejoindre Fès en bus ou en taxi, puis compter quatre heures de car ou plus. Le car coûte moins cher par personne.",
            "Un transfert privé part à votre arrivée et va de porte à porte, sans changement. C'est le choix simple en famille, en groupe, avec beaucoup de bagages ou pour une arrivée tardive, quand une longue route de montagne est plus facile dans une voiture réservée à l'avance.",
          ],
        },
        {
          heading: "Véhicules et bagages",
          paragraphs: [
            "Indiquez le nombre de passagers et de valises : nous envoyons une berline ou un SUV, un minivan ou un van adapté. Vous réservez le type de véhicule ; le modèle dépend du chauffeur disponible. Demandez les sièges enfant à la réservation ; nous les confirmons avec elle.",
          ],
        },
      ],
      faq: [
        {
          q: "Combien coûte un transfert de l'aéroport de Fès à Chefchaouen ?",
          topic: "cost",
          a: "Le prix dépend du type de véhicule et de votre adresse exacte. Envoyez votre trajet sur WhatsApp : nous vous confirmons un prix fixe avant le trajet.",
        },
        {
          q: "Combien de temps de l'aéroport de Fès à Chefchaouen ?",
          a: "Selon les sources, environ 200 à 210 km et 3 h 30 à 4 h sans arrêt, selon la circulation et la route de montagne. Nous vous donnons la durée prévue à la réservation.",
        },
        {
          q: "Y a-t-il un car ou un train de l'aéroport de Fès à Chefchaouen ?",
          a: "Il n'y a pas de train pour Chefchaouen. Les cars CTM partent de la ville de Fès, pas de l'aéroport : il faut d'abord rejoindre Fès. Vérifiez les horaires actuels auprès de la CTM.",
        },
        {
          q: "Où retrouver le chauffeur à l'aéroport de Fès ?",
          topic: "meeting",
          a: "Nous confirmons le point de rendez-vous sur WhatsApp avant votre atterrissage. Envoyez votre numéro de vol à la réservation et gardez votre téléphone allumé.",
        },
        {
          q: "Puis-je aussi réserver le retour vers l'aéroport ?",
          topic: "return",
          a: "Oui : le trajet Chefchaouen – aéroport de Fès a sa propre page (bouton « Trajet inverse »), ou demandez les deux trajets dans le même message WhatsApp.",
        },
        {
          q: "Comment réserver ?",
          a: "Envoyez votre trajet sur WhatsApp ou appelez-nous : date, numéro et heure d'arrivée du vol, nom et adresse du riad ou de l'hôtel, passagers, bagages et type de véhicule souhaité (berline ou SUV, minivan ou van). Nous confirmons le type de véhicule et le prix avant le trajet.",
        },
      ],
    },
  },

  "chefchaouen-fez": {
    en: {
      title: "Chefchaouen to Fes Airport Transfer | Atlas Bay",
      description:
        "Private transfer from your Chefchaouen riad or hotel to Fes-Saïss Airport (FEZ): about 3.5 to 4 hours, pickup near the medina, time agreed when you book.",
      h1: "Chefchaouen to Fes airport transfer",
      answer:
        "A private transfer from Chefchaouen to Fes-Saïss Airport (FEZ) is a car booked in advance for your group only, from the nearest point to your riad or hotel to the departures area. Sources put the drive at roughly 200 to 210 km and about 3.5 to 4 hours without stops, starting on a winding mountain road. Because the trip is long, we agree the pickup time with you from your flight time. The price depends on the vehicle type; we confirm it before the ride.",
      sections: [
        {
          heading: "Leaving a riad in the medina",
          paragraphs: [
            "Cars cannot use the steep lanes and steps of the Chefchaouen medina. The driver waits at the nearest gate, square or car park; ask your riad which one it uses and arrange for help with your bags, then put that point in your booking.",
          ],
          list: [
            "Tell us the riad's name and the pickup point it recommends.",
            "Allow extra time for the walk down to the car with luggage.",
            "Keep your phone on: the driver calls or messages when he arrives.",
          ],
        },
        {
          heading: "Choosing your pickup time",
          paragraphs: [
            "Enter your flight time when you book and we agree the pickup time with you, counting the walk to the car, about 3.5 to 4 hours on the road and the queues at the airport. For an early flight, that can mean leaving Chefchaouen at night or the day before; your airline's advice on check-in time comes first.",
          ],
        },
        {
          heading: "Bus or private transfer?",
          paragraphs: [
            "There is no train from Chefchaouen. CTM coaches go to Fes city, not to the airport, so you would still need a bus or taxi from Fes to the airport. A private transfer goes straight to the terminal at the time you choose, and you can ask for a stop on the way: we confirm whether it is possible, and any extra cost, before the ride.",
          ],
        },
      ],
      faq: [
        {
          q: "How much is a transfer from Chefchaouen to Fes airport?",
          topic: "cost",
          a: "The price depends on the vehicle type and your exact address. Send your trip on WhatsApp and we confirm a fixed price before the ride.",
        },
        {
          q: "How long is the drive from Chefchaouen to Fes airport?",
          a: "Sources put it at roughly 200 to 210 km and about 3.5 to 4 hours without stops, plus the walk from a medina riad to the car.",
        },
        {
          q: "What time will the driver pick me up?",
          topic: "meeting",
          a: "We agree the pickup time with you when you book, from your flight time, and confirm the exact pickup point on WhatsApp.",
        },
        {
          q: "Can I book the trip from the airport too?",
          topic: "return",
          a: "Yes: Fes airport to Chefchaouen has its own page (use the Reverse trip switch), or ask for both trips in the same WhatsApp message.",
        },
        {
          q: "How do I book?",
          a: "Send your trip on WhatsApp or call us: date, flight time, riad or hotel name and address, passengers, luggage and the vehicle type you prefer (sedan or SUV, minivan or van). We confirm the vehicle type and the price before the ride.",
        },
      ],
    },
    fr: {
      title: "Transfert Chefchaouen – aéroport de Fès | Atlas Bay",
      description:
        "Transfert privé de votre riad ou hôtel à Chefchaouen vers l'aéroport Fès-Saïss (FEZ) : environ 3 h 30 à 4 h, départ près de la médina, heure fixée à la réservation.",
      h1: "Transfert de Chefchaouen à l'aéroport de Fès",
      answer:
        "Un transfert privé de Chefchaouen à l'aéroport Fès-Saïss (FEZ), c'est une voiture réservée à l'avance pour votre seul groupe, du point le plus proche de votre riad ou hôtel jusqu'aux départs. Selon les sources, comptez environ 200 à 210 km et 3 h 30 à 4 h de route sans arrêt, en commençant par une route de montagne sinueuse. Le trajet étant long, nous fixons avec vous l'heure de départ selon l'heure de votre vol. Le prix dépend du type de véhicule ; nous le confirmons avant le trajet.",
      sections: [
        {
          heading: "Quitter un riad de la médina",
          paragraphs: [
            "Les voitures ne peuvent pas emprunter les ruelles en pente et les escaliers de la médina de Chefchaouen. Le chauffeur attend à la porte, la place ou le parking le plus proche ; demandez à votre riad lequel il utilise, organisez l'aide pour les bagages et indiquez ce point dans la réservation.",
          ],
          list: [
            "Donnez-nous le nom du riad et le point de prise en charge qu'il recommande.",
            "Prévoyez du temps pour descendre jusqu'à la voiture avec vos bagages.",
            "Gardez votre téléphone allumé : le chauffeur vous appelle ou vous écrit à son arrivée.",
          ],
        },
        {
          heading: "Choisir l'heure de départ",
          paragraphs: [
            "Indiquez l'heure de votre vol à la réservation : nous convenons avec vous de l'heure de prise en charge, en comptant la marche jusqu'à la voiture, environ 3 h 30 à 4 h de route et les files d'attente à l'aéroport. Pour un vol matinal, cela peut vouloir dire partir de nuit ou la veille ; suivez d'abord les consignes de votre compagnie.",
          ],
        },
        {
          heading: "Car ou transfert privé ?",
          paragraphs: [
            "Il n'y a pas de train au départ de Chefchaouen. Les cars CTM vont jusqu'à la ville de Fès, pas jusqu'à l'aéroport : il faut encore un bus ou un taxi de Fès à l'aéroport. Un transfert privé va directement au terminal à l'heure choisie, et vous pouvez demander un arrêt en route : nous confirmons s'il est possible, et son coût éventuel, avant le trajet.",
          ],
        },
      ],
      faq: [
        {
          q: "Combien coûte un transfert de Chefchaouen à l'aéroport de Fès ?",
          topic: "cost",
          a: "Le prix dépend du type de véhicule et de votre adresse exacte. Envoyez votre trajet sur WhatsApp : nous vous confirmons un prix fixe avant le trajet.",
        },
        {
          q: "Combien de temps de Chefchaouen à l'aéroport de Fès ?",
          a: "Selon les sources, environ 200 à 210 km et 3 h 30 à 4 h sans arrêt, plus la marche entre le riad et la voiture.",
        },
        {
          q: "À quelle heure le chauffeur viendra-t-il me chercher ?",
          topic: "meeting",
          a: "Nous fixons l'heure de prise en charge avec vous à la réservation, selon l'heure de votre vol, et confirmons le lieu exact sur WhatsApp.",
        },
        {
          q: "Puis-je aussi réserver le trajet depuis l'aéroport ?",
          topic: "return",
          a: "Oui : le trajet aéroport de Fès – Chefchaouen a sa propre page (bouton « Trajet inverse »), ou demandez les deux trajets dans le même message WhatsApp.",
        },
        {
          q: "Comment réserver ?",
          a: "Envoyez votre trajet sur WhatsApp ou appelez-nous : date, heure du vol, nom et adresse du riad ou de l'hôtel, passagers, bagages et type de véhicule souhaité (berline ou SUV, minivan ou van). Nous confirmons le type de véhicule et le prix avant le trajet.",
        },
      ],
    },
  },

  "fez-ifrane": {
    en: {
      title: "Fes Airport to Ifrane Transfer | Atlas Bay",
      description:
        "Private transfer from Fes-Saïss Airport (FEZ) to Ifrane in the Middle Atlas: about an hour by road, door to door, winter snow advice. Book on WhatsApp, 24/7.",
      h1: "Fes airport to Ifrane transfer",
      answer:
        "Ifrane is a mountain town in the Middle Atlas, south of Fes, known for its cedar forests, its winter snow and Al Akhawayn University. A private transfer collects you at Fes-Saïss Airport (FEZ) and drives you straight to your hotel, residence or the university. Sources put the drive at roughly 57 to 65 km and about an hour, climbing to around 1,650 m. There is no direct public transport from the airport to Ifrane. The price depends on the vehicle type; we confirm it before the ride.",
      sections: [
        {
          heading: "The road up to Ifrane",
          paragraphs: [
            "From the airport, the road crosses the Saïss plain and climbs south into the Middle Atlas on the N8. Sources put the trip at roughly 57 to 65 km and about an hour; we give you the expected journey time when you book.",
            "Ifrane is well signposted and the town is easy to reach by car: the driver takes you to the entrance of your hotel, residence or the university gate.",
          ],
        },
        {
          heading: "Winter trips and snow",
          paragraphs: [
            "Ifrane sits high in the mountains and gets snow in winter, usually between December and February. Heavy snowfall can close roads around Ifrane and Azrou for a while until snowploughs clear them.",
            "If you travel in winter, tell us your flight time when you book. If snow is forecast, we tell you before the ride whether the trip time may change, and we keep in touch with you on WhatsApp on the day.",
          ],
        },
        {
          heading: "Taxi, bus or private transfer?",
          paragraphs: [
            "Without a booked car, you first go from the airport into Fes by city bus 16 or taxi, then take a grand taxi or a coach from Fes to Ifrane. It costs less per person, but it means a change in Fes with your luggage, and bus 16 runs in the daytime only.",
            "A private transfer leaves when you land and goes door to door with no change. It is the simple choice for students arriving with luggage, families, groups and late arrivals.",
          ],
        },
        {
          heading: "Vehicles, luggage and stops",
          paragraphs: [
            "Tell us the number of passengers and suitcases: we send a sedan or SUV, a minivan or a van to fit. Ask for child seats when you book; we confirm them with your booking. Want to see the cedar forest near Azrou on the way? Ask; we confirm whether a stop is possible and any extra cost before the ride.",
          ],
        },
      ],
      faq: [
        {
          q: "How much is a transfer from Fes airport to Ifrane?",
          topic: "cost",
          a: "The price depends on the vehicle type and your exact address. Send your trip on WhatsApp and we confirm a fixed price before the ride.",
        },
        {
          q: "How long is the drive from Fes airport to Ifrane?",
          a: "Sources put it at roughly 57 to 65 km and about an hour, depending on traffic and the weather. In winter, snow can slow the mountain road.",
        },
        {
          q: "Is there a bus from Fes airport to Ifrane?",
          a: "Not directly. You go into Fes first (city bus 16 or a taxi), then take a grand taxi or a coach from Fes to Ifrane.",
        },
        {
          q: "Can you take me to Al Akhawayn University?",
          topic: "coverage",
          a: "Yes: give us the university or residence address when you book and the driver takes you to the entrance.",
        },
        {
          q: "Where do I meet the driver at Fes airport?",
          topic: "meeting",
          a: "We confirm the meeting point on WhatsApp before you land. Send your flight number when you book and keep your phone on after landing.",
        },
        {
          q: "How do I book?",
          a: "Send your trip on WhatsApp or call us: date, flight number and landing time, address in Ifrane, passengers, luggage and the vehicle type you prefer (sedan or SUV, minivan or van). We confirm the vehicle type and the price before the ride. The trip back to the airport has its own page (use the Reverse trip switch), or ask for both trips in the same WhatsApp message.",
        },
      ],
    },
    fr: {
      title: "Transfert aéroport Fès – Ifrane | Atlas Bay",
      description:
        "Transfert privé de l'aéroport Fès-Saïss (FEZ) à Ifrane, dans le Moyen Atlas : environ une heure de route, de porte à porte, conseils neige en hiver. WhatsApp 24h/24.",
      h1: "Transfert de l'aéroport de Fès à Ifrane",
      answer:
        "Ifrane est une ville de montagne du Moyen Atlas, au sud de Fès, connue pour ses forêts de cèdres, sa neige en hiver et l'université Al Akhawayn. Un transfert privé vous prend à l'aéroport Fès-Saïss (FEZ) et vous conduit directement à votre hôtel, votre résidence ou l'université. Selon les sources, comptez environ 57 à 65 km et une heure de route, en montant jusqu'à environ 1 650 m. Il n'y a pas de transport public direct de l'aéroport à Ifrane. Le prix dépend du type de véhicule ; nous le confirmons avant le trajet.",
      sections: [
        {
          heading: "La route vers Ifrane",
          paragraphs: [
            "Depuis l'aéroport, la route traverse la plaine du Saïss puis monte vers le sud dans le Moyen Atlas par la N8. Selon les sources, comptez environ 57 à 65 km et une heure ; nous vous donnons la durée prévue à la réservation.",
            "Ifrane est bien indiquée et la ville est facile d'accès en voiture : le chauffeur vous dépose à l'entrée de votre hôtel, de votre résidence ou de l'université.",
          ],
        },
        {
          heading: "Trajets en hiver et neige",
          paragraphs: [
            "Ifrane est en altitude et reçoit de la neige en hiver, en général entre décembre et février. De fortes chutes de neige peuvent fermer pendant un temps les routes autour d'Ifrane et d'Azrou, jusqu'au passage des chasse-neige.",
            "Si vous voyagez en hiver, indiquez l'heure de votre vol à la réservation. Si de la neige est annoncée, nous vous disons avant le trajet si la durée peut changer, et nous restons en contact avec vous sur WhatsApp le jour même.",
          ],
        },
        {
          heading: "Taxi, car ou transfert privé ?",
          paragraphs: [
            "Sans voiture réservée, il faut d'abord rejoindre Fès en bus urbain 16 ou en taxi, puis prendre un grand taxi ou un car de Fès à Ifrane. C'est moins cher par personne, mais cela fait un changement à Fès avec les bagages, et le bus 16 ne circule qu'en journée.",
            "Un transfert privé part à votre arrivée et va de porte à porte, sans changement. C'est le choix simple pour les étudiants qui arrivent avec des bagages, les familles, les groupes et les arrivées tardives.",
          ],
        },
        {
          heading: "Véhicules, bagages et arrêts",
          paragraphs: [
            "Indiquez le nombre de passagers et de valises : nous envoyons une berline ou un SUV, un minivan ou un van adapté. Demandez les sièges enfant à la réservation ; nous les confirmons avec elle. Envie de voir la forêt de cèdres près d'Azrou en route ? Demandez-nous : nous confirmons si l'arrêt est possible et son coût éventuel avant le trajet.",
          ],
        },
      ],
      faq: [
        {
          q: "Combien coûte un transfert de l'aéroport de Fès à Ifrane ?",
          topic: "cost",
          a: "Le prix dépend du type de véhicule et de votre adresse exacte. Envoyez votre trajet sur WhatsApp : nous vous confirmons un prix fixe avant le trajet.",
        },
        {
          q: "Combien de temps de l'aéroport de Fès à Ifrane ?",
          a: "Selon les sources, environ 57 à 65 km et une heure, selon la circulation et la météo. En hiver, la neige peut ralentir la route de montagne.",
        },
        {
          q: "Y a-t-il un bus de l'aéroport de Fès à Ifrane ?",
          a: "Pas en direct. Il faut d'abord rejoindre Fès (bus urbain 16 ou taxi), puis prendre un grand taxi ou un car de Fès à Ifrane.",
        },
        {
          q: "Pouvez-vous me déposer à l'université Al Akhawayn ?",
          topic: "coverage",
          a: "Oui : indiquez l'adresse de l'université ou de la résidence à la réservation, et le chauffeur vous dépose à l'entrée.",
        },
        {
          q: "Où retrouver le chauffeur à l'aéroport de Fès ?",
          topic: "meeting",
          a: "Nous confirmons le point de rendez-vous sur WhatsApp avant votre atterrissage. Envoyez votre numéro de vol à la réservation et gardez votre téléphone allumé.",
        },
        {
          q: "Comment réserver ?",
          a: "Envoyez votre trajet sur WhatsApp ou appelez-nous : date, numéro et heure d'arrivée du vol, adresse à Ifrane, passagers, bagages et type de véhicule souhaité (berline ou SUV, minivan ou van). Nous confirmons le type de véhicule et le prix avant le trajet. Le retour vers l'aéroport a sa propre page (bouton « Trajet inverse »), ou demandez les deux trajets dans le même message WhatsApp.",
        },
      ],
    },
  },

  "ifrane-fez": {
    en: {
      title: "Ifrane to Fes Airport Transfer | Atlas Bay",
      description:
        "Private transfer from Ifrane to Fes-Saïss Airport (FEZ): about an hour by road, pickup at your hotel, residence or the university, winter snow advice. WhatsApp.",
      h1: "Ifrane to Fes airport transfer",
      answer:
        "A private transfer from Ifrane to Fes-Saïss Airport (FEZ) is a car booked in advance for your group only, from your hotel, residence or Al Akhawayn University to the departures area. Sources put the drive at roughly 57 to 65 km and about an hour, coming down from the Middle Atlas to the Saïss plain. We agree the pickup time with you from your flight time. The price depends on the vehicle type; we confirm it before the ride.",
      sections: [
        {
          heading: "Pickup in Ifrane",
          paragraphs: [
            "The driver collects you at the entrance of your hotel or residence, or at the university gate. Put the exact address and a phone number in your booking; the driver calls or messages when he arrives.",
          ],
        },
        {
          heading: "Choosing your pickup time",
          paragraphs: [
            "Enter your flight time when you book and we agree the pickup time with you, allowing for about an hour on the road and the queues at the airport. Your airline's advice on check-in time comes first.",
            "In winter, snow can slow or briefly close the roads around Ifrane. If snow is forecast, we tell you before the ride whether to leave earlier.",
          ],
        },
        {
          heading: "Taxi, bus or private transfer?",
          paragraphs: [
            "By public transport, you take a grand taxi or a coach from Ifrane to Fes, then a taxi or city bus 16 to the airport: a change in Fes with your luggage, and bus 16 runs in the daytime only. A private transfer goes straight from your door to the terminal at the time you choose.",
          ],
        },
      ],
      faq: [
        {
          q: "How much is a transfer from Ifrane to Fes airport?",
          topic: "cost",
          a: "The price depends on the vehicle type and your exact address. Send your trip on WhatsApp and we confirm a fixed price before the ride.",
        },
        {
          q: "How long is the drive from Ifrane to Fes airport?",
          a: "Sources put it at roughly 57 to 65 km and about an hour, depending on traffic and the weather.",
        },
        {
          q: "What time will the driver pick me up?",
          topic: "meeting",
          a: "We agree the pickup time with you when you book, from your flight time, and confirm the exact pickup point on WhatsApp. In winter, we may suggest leaving earlier if snow is forecast.",
        },
        {
          q: "Can I book the trip from the airport too?",
          topic: "return",
          a: "Yes: Fes airport to Ifrane has its own page (use the Reverse trip switch), or ask for both trips in the same WhatsApp message.",
        },
        {
          q: "How do I book?",
          a: "Send your trip on WhatsApp or call us: date, flight time, pickup address in Ifrane, passengers, luggage and the vehicle type you prefer (sedan or SUV, minivan or van). We confirm the vehicle type and the price before the ride.",
        },
      ],
    },
    fr: {
      title: "Transfert Ifrane – aéroport de Fès | Atlas Bay",
      description:
        "Transfert privé d'Ifrane vers l'aéroport Fès-Saïss (FEZ) : environ une heure de route, prise en charge à l'hôtel, la résidence ou l'université, conseils neige. WhatsApp.",
      h1: "Transfert d'Ifrane à l'aéroport de Fès",
      answer:
        "Un transfert privé d'Ifrane à l'aéroport Fès-Saïss (FEZ), c'est une voiture réservée à l'avance pour votre seul groupe, de votre hôtel, votre résidence ou l'université Al Akhawayn jusqu'aux départs. Selon les sources, comptez environ 57 à 65 km et une heure de route, en descendant du Moyen Atlas vers la plaine du Saïss. Nous fixons avec vous l'heure de départ selon l'heure de votre vol. Le prix dépend du type de véhicule ; nous le confirmons avant le trajet.",
      sections: [
        {
          heading: "Prise en charge à Ifrane",
          paragraphs: [
            "Le chauffeur vous prend à l'entrée de votre hôtel ou de votre résidence, ou à l'entrée de l'université. Indiquez l'adresse exacte et un numéro de téléphone dans la réservation ; le chauffeur vous appelle ou vous écrit à son arrivée.",
          ],
        },
        {
          heading: "Choisir l'heure de départ",
          paragraphs: [
            "Indiquez l'heure de votre vol à la réservation : nous convenons avec vous de l'heure de prise en charge, en comptant environ une heure de route et les files d'attente à l'aéroport. Suivez d'abord les consignes de votre compagnie.",
            "En hiver, la neige peut ralentir ou fermer brièvement les routes autour d'Ifrane. Si de la neige est annoncée, nous vous disons avant le trajet s'il vaut mieux partir plus tôt.",
          ],
        },
        {
          heading: "Taxi, car ou transfert privé ?",
          paragraphs: [
            "En transport public, on prend un grand taxi ou un car d'Ifrane à Fès, puis un taxi ou le bus urbain 16 jusqu'à l'aéroport : un changement à Fès avec les bagages, et le bus 16 ne circule qu'en journée. Un transfert privé va directement de votre porte au terminal à l'heure choisie.",
          ],
        },
      ],
      faq: [
        {
          q: "Combien coûte un transfert d'Ifrane à l'aéroport de Fès ?",
          topic: "cost",
          a: "Le prix dépend du type de véhicule et de votre adresse exacte. Envoyez votre trajet sur WhatsApp : nous vous confirmons un prix fixe avant le trajet.",
        },
        {
          q: "Combien de temps d'Ifrane à l'aéroport de Fès ?",
          a: "Selon les sources, environ 57 à 65 km et une heure, selon la circulation et la météo.",
        },
        {
          q: "À quelle heure le chauffeur viendra-t-il me chercher ?",
          topic: "meeting",
          a: "Nous fixons l'heure de prise en charge avec vous à la réservation, selon l'heure de votre vol, et confirmons le lieu exact sur WhatsApp. En hiver, nous pouvons conseiller de partir plus tôt si de la neige est annoncée.",
        },
        {
          q: "Puis-je aussi réserver le trajet depuis l'aéroport ?",
          topic: "return",
          a: "Oui : le trajet aéroport de Fès – Ifrane a sa propre page (bouton « Trajet inverse »), ou demandez les deux trajets dans le même message WhatsApp.",
        },
        {
          q: "Comment réserver ?",
          a: "Envoyez votre trajet sur WhatsApp ou appelez-nous : date, heure du vol, adresse de départ à Ifrane, passagers, bagages et type de véhicule souhaité (berline ou SUV, minivan ou van). Nous confirmons le type de véhicule et le prix avant le trajet.",
        },
      ],
    },
  },

  "fez-azrou": {
    en: {
      title: "Fes Airport to Azrou Transfer | Atlas Bay",
      description:
        "Private transfer from Fes-Saïss Airport (FEZ) to Azrou in the Middle Atlas: about 1h10 to 1h30 via Ifrane, door to door, cedar forest stop on request. WhatsApp.",
      h1: "Fes airport to Azrou transfer",
      answer:
        "Azrou is a Middle Atlas town south of Ifrane, at the edge of the cedar forests where Barbary macaques live. A private transfer collects you at Fes-Saïss Airport (FEZ) and drives you straight to your hotel, guesthouse or address in Azrou. Sources put the drive at roughly 70 to 80 km and about 1 hour 10 to 1 hour 30, usually by way of Ifrane. There is no direct public transport from the airport to Azrou. The price depends on the vehicle type; we confirm it before the ride.",
      sections: [
        {
          heading: "The road through Ifrane",
          paragraphs: [
            "From the airport, the road crosses the Saïss plain, climbs into the Middle Atlas and usually passes through Ifrane before reaching Azrou on the N8. Sources put the trip at roughly 70 to 80 km and about 1 hour 10 to 1 hour 30; we give you the expected journey time when you book.",
            "The driver takes you to the entrance of your hotel or guesthouse. For a farm stay or a lodge outside town, send us the location when you book so we can confirm the access.",
          ],
        },
        {
          heading: "The cedar forest and the macaques",
          paragraphs: [
            "Between Ifrane and Azrou, the road runs through cedar forest where Barbary macaques are often seen near the roadside and car parks. Many travelers like to stop there on the way.",
            "Want a stop in the forest or in Ifrane? Ask when you book: we confirm whether the stop is possible, and any extra cost, before the ride.",
          ],
        },
        {
          heading: "Winter trips and snow",
          paragraphs: [
            "Azrou and Ifrane are high in the mountains and get snow in winter, usually between December and February. Heavy snowfall can close roads around Ifrane and Azrou for a while until snowploughs clear them. If snow is forecast, we tell you before the ride whether the trip time may change, and we keep in touch with you on WhatsApp on the day.",
          ],
        },
        {
          heading: "Taxi, bus or private transfer?",
          paragraphs: [
            "Without a booked car, you first go from the airport into Fes by city bus 16 or taxi, then take a grand taxi or a coach from Fes to Azrou. It costs less per person, but it means a change in Fes with your luggage, and bus 16 runs in the daytime only.",
            "A private transfer leaves when you land and goes door to door with no change. Tell us the number of passengers and suitcases: we send a sedan or SUV, a minivan or a van to fit. Ask for child seats when you book; we confirm them with your booking.",
          ],
        },
      ],
      faq: [
        {
          q: "How much is a transfer from Fes airport to Azrou?",
          topic: "cost",
          a: "The price depends on the vehicle type and your exact address. Send your trip on WhatsApp and we confirm a fixed price before the ride.",
        },
        {
          q: "How long is the drive from Fes airport to Azrou?",
          a: "Sources put it at roughly 70 to 80 km and about 1 hour 10 to 1 hour 30, depending on traffic and the weather. In winter, snow can slow the mountain road.",
        },
        {
          q: "Can we stop to see the macaques on the way?",
          a: "Ask when you book. The cedar forest between Ifrane and Azrou is on the way; we confirm whether a stop is possible, and any extra cost, before the ride.",
        },
        {
          q: "Where do I meet the driver at Fes airport?",
          topic: "meeting",
          a: "We confirm the meeting point on WhatsApp before you land. Send your flight number when you book and keep your phone on after landing.",
        },
        {
          q: "Can I book the trip back to the airport too?",
          topic: "return",
          a: "Yes: Azrou to Fes airport has its own page (use the Reverse trip switch), or ask for both trips in the same WhatsApp message.",
        },
        {
          q: "How do I book?",
          a: "Send your trip on WhatsApp or call us: date, flight number and landing time, address in Azrou, passengers, luggage and the vehicle type you prefer (sedan or SUV, minivan or van). We confirm the vehicle type and the price before the ride.",
        },
      ],
    },
    fr: {
      title: "Transfert aéroport Fès – Azrou | Atlas Bay",
      description:
        "Transfert privé de l'aéroport Fès-Saïss (FEZ) à Azrou, dans le Moyen Atlas : environ 1 h 10 à 1 h 30 par Ifrane, de porte à porte, arrêt en forêt sur demande.",
      h1: "Transfert de l'aéroport de Fès à Azrou",
      answer:
        "Azrou est une ville du Moyen Atlas au sud d'Ifrane, en bordure des forêts de cèdres où vivent les singes magots. Un transfert privé vous prend à l'aéroport Fès-Saïss (FEZ) et vous conduit directement à votre hôtel, votre maison d'hôtes ou votre adresse à Azrou. Selon les sources, comptez environ 70 à 80 km et 1 h 10 à 1 h 30 de route, en général en passant par Ifrane. Il n'y a pas de transport public direct de l'aéroport à Azrou. Le prix dépend du type de véhicule ; nous le confirmons avant le trajet.",
      sections: [
        {
          heading: "La route par Ifrane",
          paragraphs: [
            "Depuis l'aéroport, la route traverse la plaine du Saïss, monte dans le Moyen Atlas et passe en général par Ifrane avant de rejoindre Azrou par la N8. Selon les sources, comptez environ 70 à 80 km et 1 h 10 à 1 h 30 ; nous vous donnons la durée prévue à la réservation.",
            "Le chauffeur vous dépose à l'entrée de votre hôtel ou de votre maison d'hôtes. Pour un gîte ou un lodge hors de la ville, envoyez-nous la localisation à la réservation pour que nous confirmions l'accès.",
          ],
        },
        {
          heading: "La forêt de cèdres et les singes magots",
          paragraphs: [
            "Entre Ifrane et Azrou, la route traverse une forêt de cèdres où l'on voit souvent des singes magots près de la route et des parkings. Beaucoup de voyageurs aiment s'y arrêter en chemin.",
            "Envie d'un arrêt dans la forêt ou à Ifrane ? Demandez-le à la réservation : nous confirmons si l'arrêt est possible, et son coût éventuel, avant le trajet.",
          ],
        },
        {
          heading: "Trajets en hiver et neige",
          paragraphs: [
            "Azrou et Ifrane sont en altitude et reçoivent de la neige en hiver, en général entre décembre et février. De fortes chutes de neige peuvent fermer pendant un temps les routes autour d'Ifrane et d'Azrou, jusqu'au passage des chasse-neige. Si de la neige est annoncée, nous vous disons avant le trajet si la durée peut changer, et nous restons en contact avec vous sur WhatsApp le jour même.",
          ],
        },
        {
          heading: "Taxi, car ou transfert privé ?",
          paragraphs: [
            "Sans voiture réservée, il faut d'abord rejoindre Fès en bus urbain 16 ou en taxi, puis prendre un grand taxi ou un car de Fès à Azrou. C'est moins cher par personne, mais cela fait un changement à Fès avec les bagages, et le bus 16 ne circule qu'en journée.",
            "Un transfert privé part à votre arrivée et va de porte à porte, sans changement. Indiquez le nombre de passagers et de valises : nous envoyons une berline ou un SUV, un minivan ou un van adapté. Demandez les sièges enfant à la réservation ; nous les confirmons avec elle.",
          ],
        },
      ],
      faq: [
        {
          q: "Combien coûte un transfert de l'aéroport de Fès à Azrou ?",
          topic: "cost",
          a: "Le prix dépend du type de véhicule et de votre adresse exacte. Envoyez votre trajet sur WhatsApp : nous vous confirmons un prix fixe avant le trajet.",
        },
        {
          q: "Combien de temps de l'aéroport de Fès à Azrou ?",
          a: "Selon les sources, environ 70 à 80 km et 1 h 10 à 1 h 30, selon la circulation et la météo. En hiver, la neige peut ralentir la route de montagne.",
        },
        {
          q: "Peut-on s'arrêter voir les singes magots en route ?",
          a: "Demandez-le à la réservation. La forêt de cèdres entre Ifrane et Azrou est sur le chemin ; nous confirmons si l'arrêt est possible, et son coût éventuel, avant le trajet.",
        },
        {
          q: "Où retrouver le chauffeur à l'aéroport de Fès ?",
          topic: "meeting",
          a: "Nous confirmons le point de rendez-vous sur WhatsApp avant votre atterrissage. Envoyez votre numéro de vol à la réservation et gardez votre téléphone allumé.",
        },
        {
          q: "Puis-je aussi réserver le retour vers l'aéroport ?",
          topic: "return",
          a: "Oui : le trajet Azrou – aéroport de Fès a sa propre page (bouton « Trajet inverse »), ou demandez les deux trajets dans le même message WhatsApp.",
        },
        {
          q: "Comment réserver ?",
          a: "Envoyez votre trajet sur WhatsApp ou appelez-nous : date, numéro et heure d'arrivée du vol, adresse à Azrou, passagers, bagages et type de véhicule souhaité (berline ou SUV, minivan ou van). Nous confirmons le type de véhicule et le prix avant le trajet.",
        },
      ],
    },
  },

  "azrou-fez": {
    en: {
      title: "Azrou to Fes Airport Transfer | Atlas Bay",
      description:
        "Private transfer from Azrou to Fes-Saïss Airport (FEZ): about 1h10 to 1h30 via Ifrane, pickup at your hotel or guesthouse, winter snow advice. Book on WhatsApp.",
      h1: "Azrou to Fes airport transfer",
      answer:
        "A private transfer from Azrou to Fes-Saïss Airport (FEZ) is a car booked in advance for your group only, from your hotel, guesthouse or address in Azrou to the departures area. Sources put the drive at roughly 70 to 80 km and about 1 hour 10 to 1 hour 30, usually by way of Ifrane. We agree the pickup time with you from your flight time. The price depends on the vehicle type; we confirm it before the ride.",
      sections: [
        {
          heading: "Pickup in Azrou",
          paragraphs: [
            "The driver collects you at the entrance of your hotel or guesthouse. For a farm stay or a lodge outside town, send us the location when you book so we can confirm the access. Put a phone number in your booking; the driver calls or messages when he arrives.",
          ],
        },
        {
          heading: "Choosing your pickup time",
          paragraphs: [
            "Enter your flight time when you book and we agree the pickup time with you, allowing for about 1 hour 10 to 1 hour 30 on the road and the queues at the airport. Your airline's advice on check-in time comes first.",
            "In winter, snow can slow or briefly close the roads around Azrou and Ifrane. If snow is forecast, we tell you before the ride whether to leave earlier.",
          ],
        },
        {
          heading: "Taxi, bus or private transfer?",
          paragraphs: [
            "By public transport, you take a grand taxi or a coach from Azrou to Fes, then a taxi or city bus 16 to the airport: a change in Fes with your luggage, and bus 16 runs in the daytime only. A private transfer goes straight from your door to the terminal at the time you choose. Want a last stop in the cedar forest or in Ifrane? Ask; we confirm whether it is possible, and any extra cost, before the ride.",
          ],
        },
      ],
      faq: [
        {
          q: "How much is a transfer from Azrou to Fes airport?",
          topic: "cost",
          a: "The price depends on the vehicle type and your exact address. Send your trip on WhatsApp and we confirm a fixed price before the ride.",
        },
        {
          q: "How long is the drive from Azrou to Fes airport?",
          a: "Sources put it at roughly 70 to 80 km and about 1 hour 10 to 1 hour 30, depending on traffic and the weather.",
        },
        {
          q: "What time will the driver pick me up?",
          topic: "meeting",
          a: "We agree the pickup time with you when you book, from your flight time, and confirm the exact pickup point on WhatsApp. In winter, we may suggest leaving earlier if snow is forecast.",
        },
        {
          q: "Can I book the trip from the airport too?",
          topic: "return",
          a: "Yes: Fes airport to Azrou has its own page (use the Reverse trip switch), or ask for both trips in the same WhatsApp message.",
        },
        {
          q: "How do I book?",
          a: "Send your trip on WhatsApp or call us: date, flight time, pickup address in Azrou, passengers, luggage and the vehicle type you prefer (sedan or SUV, minivan or van). We confirm the vehicle type and the price before the ride.",
        },
      ],
    },
    fr: {
      title: "Transfert Azrou – aéroport de Fès | Atlas Bay",
      description:
        "Transfert privé d'Azrou vers l'aéroport Fès-Saïss (FEZ) : environ 1 h 10 à 1 h 30 par Ifrane, prise en charge à l'hôtel ou la maison d'hôtes, conseils neige.",
      h1: "Transfert d'Azrou à l'aéroport de Fès",
      answer:
        "Un transfert privé d'Azrou à l'aéroport Fès-Saïss (FEZ), c'est une voiture réservée à l'avance pour votre seul groupe, de votre hôtel, votre maison d'hôtes ou votre adresse à Azrou jusqu'aux départs. Selon les sources, comptez environ 70 à 80 km et 1 h 10 à 1 h 30 de route, en général en passant par Ifrane. Nous fixons avec vous l'heure de départ selon l'heure de votre vol. Le prix dépend du type de véhicule ; nous le confirmons avant le trajet.",
      sections: [
        {
          heading: "Prise en charge à Azrou",
          paragraphs: [
            "Le chauffeur vous prend à l'entrée de votre hôtel ou de votre maison d'hôtes. Pour un gîte ou un lodge hors de la ville, envoyez-nous la localisation à la réservation pour que nous confirmions l'accès. Indiquez un numéro de téléphone ; le chauffeur vous appelle ou vous écrit à son arrivée.",
          ],
        },
        {
          heading: "Choisir l'heure de départ",
          paragraphs: [
            "Indiquez l'heure de votre vol à la réservation : nous convenons avec vous de l'heure de prise en charge, en comptant environ 1 h 10 à 1 h 30 de route et les files d'attente à l'aéroport. Suivez d'abord les consignes de votre compagnie.",
            "En hiver, la neige peut ralentir ou fermer brièvement les routes autour d'Azrou et d'Ifrane. Si de la neige est annoncée, nous vous disons avant le trajet s'il vaut mieux partir plus tôt.",
          ],
        },
        {
          heading: "Taxi, car ou transfert privé ?",
          paragraphs: [
            "En transport public, on prend un grand taxi ou un car d'Azrou à Fès, puis un taxi ou le bus urbain 16 jusqu'à l'aéroport : un changement à Fès avec les bagages, et le bus 16 ne circule qu'en journée. Un transfert privé va directement de votre porte au terminal à l'heure choisie. Envie d'un dernier arrêt dans la forêt de cèdres ou à Ifrane ? Demandez-nous : nous confirmons si c'est possible, et le coût éventuel, avant le trajet.",
          ],
        },
      ],
      faq: [
        {
          q: "Combien coûte un transfert d'Azrou à l'aéroport de Fès ?",
          topic: "cost",
          a: "Le prix dépend du type de véhicule et de votre adresse exacte. Envoyez votre trajet sur WhatsApp : nous vous confirmons un prix fixe avant le trajet.",
        },
        {
          q: "Combien de temps d'Azrou à l'aéroport de Fès ?",
          a: "Selon les sources, environ 70 à 80 km et 1 h 10 à 1 h 30, selon la circulation et la météo.",
        },
        {
          q: "À quelle heure le chauffeur viendra-t-il me chercher ?",
          topic: "meeting",
          a: "Nous fixons l'heure de prise en charge avec vous à la réservation, selon l'heure de votre vol, et confirmons le lieu exact sur WhatsApp. En hiver, nous pouvons conseiller de partir plus tôt si de la neige est annoncée.",
        },
        {
          q: "Puis-je aussi réserver le trajet depuis l'aéroport ?",
          topic: "return",
          a: "Oui : le trajet aéroport de Fès – Azrou a sa propre page (bouton « Trajet inverse »), ou demandez les deux trajets dans le même message WhatsApp.",
        },
        {
          q: "Comment réserver ?",
          a: "Envoyez votre trajet sur WhatsApp ou appelez-nous : date, heure du vol, adresse de départ à Azrou, passagers, bagages et type de véhicule souhaité (berline ou SUV, minivan ou van). Nous confirmons le type de véhicule et le prix avant le trajet.",
        },
      ],
    },
  },

  "fez-midelt": {
    en: {
      title: "Fes Airport to Midelt Transfer | Atlas Bay",
      description:
        "Private transfer from Fes-Saïss Airport (FEZ) to Midelt: about 3 to 3.5 hours via Ifrane, Azrou and the Col du Zad, door to door, winter snow advice. WhatsApp.",
      h1: "Fes airport to Midelt transfer",
      answer:
        "Midelt is a town on the high plateau between the Middle and High Atlas, and a common stop on the road from Fes to the desert. A private transfer collects you at Fes-Saïss Airport (FEZ) and drives you straight to your hotel or guesthouse in Midelt. Sources put the drive at roughly 190 to 200 km and about 3 to 3.5 hours without stops, through Ifrane and Azrou and over the Col du Zad pass. The price depends on the vehicle type; we confirm it before the ride.",
      sections: [
        {
          heading: "The road over the Col du Zad",
          paragraphs: [
            "From the airport, the road climbs into the Middle Atlas, passes Ifrane and Azrou, then follows the N13 south through cedar forest and over the Col du Zad, at about 2,180 m, before coming down to Midelt. Sources put the trip at roughly 190 to 200 km and about 3 to 3.5 hours; we give you the expected journey time when you book.",
            "It is a long mountain drive. Want a break on the way, in Ifrane, in the cedar forest near Azrou or for a meal? Ask when you book: we confirm whether a stop is possible, and any extra cost, before the ride.",
          ],
        },
        {
          heading: "Winter trips and snow",
          paragraphs: [
            "The Col du Zad is one of the highest points on the road and gets snow in winter, usually between December and February. Heavy snowfall can close the N13 between Azrou and Midelt for a day or more, until snowploughs clear it.",
            "If you travel in winter, tell us your flight time and your plans when you book. If snow is forecast or the pass is closed, we tell you as soon as we know and agree with you what to do, and we keep in touch with you on WhatsApp on the day.",
          ],
        },
        {
          heading: "Bus or private transfer?",
          paragraphs: [
            "There is no train to Midelt and no direct public transport from the airport. Without a booked car, you first go into Fes by city bus 16 or taxi, then take a coach or grand taxis south. It costs less per person, but it means changes with your luggage and a long day.",
            "A private transfer leaves when you land and goes door to door with no change. It suits families, groups, travelers heading on to the desert and late arrivals.",
          ],
        },
        {
          heading: "Vehicles and luggage",
          paragraphs: [
            "Tell us the number of passengers and suitcases: we send a sedan or SUV, a minivan or a van to fit. You book the vehicle type; the model depends on which driver is available. Ask for child seats when you book; we confirm them with your booking.",
          ],
        },
      ],
      faq: [
        {
          q: "How much is a transfer from Fes airport to Midelt?",
          topic: "cost",
          a: "The price depends on the vehicle type and your exact address. Send your trip on WhatsApp and we confirm a fixed price before the ride.",
        },
        {
          q: "How long is the drive from Fes airport to Midelt?",
          a: "Sources put it at roughly 190 to 200 km and about 3 to 3.5 hours without stops, depending on traffic and the weather. In winter, snow on the Col du Zad can slow or close the road.",
        },
        {
          q: "Can you take us further south, towards the desert?",
          topic: "coverage",
          a: "Send us your full plan on WhatsApp: we tell you which trips we can do and confirm the price before the ride.",
        },
        {
          q: "Where do I meet the driver at Fes airport?",
          topic: "meeting",
          a: "We confirm the meeting point on WhatsApp before you land. Send your flight number when you book and keep your phone on after landing.",
        },
        {
          q: "Can I book the trip back to the airport too?",
          topic: "return",
          a: "Yes: Midelt to Fes airport has its own page (use the Reverse trip switch), or ask for both trips in the same WhatsApp message.",
        },
        {
          q: "How do I book?",
          a: "Send your trip on WhatsApp or call us: date, flight number and landing time, address in Midelt, passengers, luggage and the vehicle type you prefer (sedan or SUV, minivan or van). We confirm the vehicle type and the price before the ride.",
        },
      ],
    },
    fr: {
      title: "Transfert aéroport Fès – Midelt | Atlas Bay",
      description:
        "Transfert privé de l'aéroport Fès-Saïss (FEZ) à Midelt : environ 3 h à 3 h 30 par Ifrane, Azrou et le col du Zad, de porte à porte, conseils neige. WhatsApp.",
      h1: "Transfert de l'aéroport de Fès à Midelt",
      answer:
        "Midelt est une ville du haut plateau entre le Moyen et le Haut Atlas, et une étape fréquente sur la route de Fès vers le désert. Un transfert privé vous prend à l'aéroport Fès-Saïss (FEZ) et vous conduit directement à votre hôtel ou maison d'hôtes à Midelt. Selon les sources, comptez environ 190 à 200 km et 3 h à 3 h 30 de route sans arrêt, par Ifrane, Azrou et le col du Zad. Le prix dépend du type de véhicule ; nous le confirmons avant le trajet.",
      sections: [
        {
          heading: "La route du col du Zad",
          paragraphs: [
            "Depuis l'aéroport, la route monte dans le Moyen Atlas, passe par Ifrane et Azrou, puis suit la N13 vers le sud à travers la forêt de cèdres et franchit le col du Zad, à environ 2 180 m, avant de redescendre vers Midelt. Selon les sources, comptez environ 190 à 200 km et 3 h à 3 h 30 ; nous vous donnons la durée prévue à la réservation.",
            "C'est un long trajet de montagne. Envie d'une pause en route, à Ifrane, dans la forêt de cèdres près d'Azrou ou pour un repas ? Demandez-le à la réservation : nous confirmons si l'arrêt est possible, et son coût éventuel, avant le trajet.",
          ],
        },
        {
          heading: "Trajets en hiver et neige",
          paragraphs: [
            "Le col du Zad est l'un des points les plus hauts du trajet et reçoit de la neige en hiver, en général entre décembre et février. De fortes chutes de neige peuvent fermer la N13 entre Azrou et Midelt pendant un jour ou plus, jusqu'au passage des chasse-neige.",
            "Si vous voyagez en hiver, indiquez l'heure de votre vol et votre programme à la réservation. Si de la neige est annoncée ou si le col est fermé, nous vous prévenons dès que nous le savons et convenons avec vous de la suite, en restant en contact sur WhatsApp le jour même.",
          ],
        },
        {
          heading: "Car ou transfert privé ?",
          paragraphs: [
            "Il n'y a pas de train pour Midelt ni de transport public direct depuis l'aéroport. Sans voiture réservée, il faut d'abord rejoindre Fès en bus urbain 16 ou en taxi, puis prendre un car ou des grands taxis vers le sud. C'est moins cher par personne, mais cela fait des changements avec les bagages et une longue journée.",
            "Un transfert privé part à votre arrivée et va de porte à porte, sans changement. C'est le choix simple en famille, en groupe, pour continuer vers le désert ou pour une arrivée tardive.",
          ],
        },
        {
          heading: "Véhicules et bagages",
          paragraphs: [
            "Indiquez le nombre de passagers et de valises : nous envoyons une berline ou un SUV, un minivan ou un van adapté. Vous réservez le type de véhicule ; le modèle dépend du chauffeur disponible. Demandez les sièges enfant à la réservation ; nous les confirmons avec elle.",
          ],
        },
      ],
      faq: [
        {
          q: "Combien coûte un transfert de l'aéroport de Fès à Midelt ?",
          topic: "cost",
          a: "Le prix dépend du type de véhicule et de votre adresse exacte. Envoyez votre trajet sur WhatsApp : nous vous confirmons un prix fixe avant le trajet.",
        },
        {
          q: "Combien de temps de l'aéroport de Fès à Midelt ?",
          a: "Selon les sources, environ 190 à 200 km et 3 h à 3 h 30 sans arrêt, selon la circulation et la météo. En hiver, la neige au col du Zad peut ralentir ou fermer la route.",
        },
        {
          q: "Pouvez-vous nous emmener plus au sud, vers le désert ?",
          topic: "coverage",
          a: "Envoyez-nous votre programme complet sur WhatsApp : nous vous disons quels trajets nous pouvons assurer et confirmons le prix avant le trajet.",
        },
        {
          q: "Où retrouver le chauffeur à l'aéroport de Fès ?",
          topic: "meeting",
          a: "Nous confirmons le point de rendez-vous sur WhatsApp avant votre atterrissage. Envoyez votre numéro de vol à la réservation et gardez votre téléphone allumé.",
        },
        {
          q: "Puis-je aussi réserver le retour vers l'aéroport ?",
          topic: "return",
          a: "Oui : le trajet Midelt – aéroport de Fès a sa propre page (bouton « Trajet inverse »), ou demandez les deux trajets dans le même message WhatsApp.",
        },
        {
          q: "Comment réserver ?",
          a: "Envoyez votre trajet sur WhatsApp ou appelez-nous : date, numéro et heure d'arrivée du vol, adresse à Midelt, passagers, bagages et type de véhicule souhaité (berline ou SUV, minivan ou van). Nous confirmons le type de véhicule et le prix avant le trajet.",
        },
      ],
    },
  },

  "midelt-fez": {
    en: {
      title: "Midelt to Fes Airport Transfer | Atlas Bay",
      description:
        "Private transfer from Midelt to Fes-Saïss Airport (FEZ): about 3 to 3.5 hours over the Col du Zad, pickup at your hotel, time agreed from your flight. WhatsApp.",
      h1: "Midelt to Fes airport transfer",
      answer:
        "A private transfer from Midelt to Fes-Saïss Airport (FEZ) is a car booked in advance for your group only, from your hotel or guesthouse in Midelt to the departures area. Sources put the drive at roughly 190 to 200 km and about 3 to 3.5 hours without stops, over the Col du Zad and through Azrou and Ifrane. Because the trip is long and crosses a high pass, we agree the pickup time with you from your flight time. The price depends on the vehicle type; we confirm it before the ride.",
      sections: [
        {
          heading: "Pickup in Midelt",
          paragraphs: [
            "The driver collects you at the entrance of your hotel or guesthouse. Arriving from the desert and staying one night in Midelt? Send us the address of your hotel when you book. Put a phone number in your booking; the driver calls or messages when he arrives.",
          ],
        },
        {
          heading: "Choosing your pickup time",
          paragraphs: [
            "Enter your flight time when you book and we agree the pickup time with you, allowing for about 3 to 3.5 hours on the road, any stop you ask for and the queues at the airport. Your airline's advice on check-in time comes first.",
            "In winter, snow can close the Col du Zad for a day or more. If snow is forecast, we tell you before the ride whether to leave earlier, and for a winter flight it can be safer to travel the day before.",
          ],
        },
        {
          heading: "Bus or private transfer?",
          paragraphs: [
            "There is no train from Midelt. Coaches and grand taxis go north to Fes city, not to the airport, so you would still need a taxi or city bus 16 to the terminal. A private transfer goes straight from your door to the airport at the time you choose, and you can ask for a stop in Azrou or Ifrane: we confirm whether it is possible, and any extra cost, before the ride.",
          ],
        },
      ],
      faq: [
        {
          q: "How much is a transfer from Midelt to Fes airport?",
          topic: "cost",
          a: "The price depends on the vehicle type and your exact address. Send your trip on WhatsApp and we confirm a fixed price before the ride.",
        },
        {
          q: "How long is the drive from Midelt to Fes airport?",
          a: "Sources put it at roughly 190 to 200 km and about 3 to 3.5 hours without stops, depending on traffic and the weather on the Col du Zad.",
        },
        {
          q: "What time will the driver pick me up?",
          topic: "meeting",
          a: "We agree the pickup time with you when you book, from your flight time, and confirm the exact pickup point on WhatsApp. In winter, we may suggest leaving earlier if snow is forecast.",
        },
        {
          q: "Can I book the trip from the airport too?",
          topic: "return",
          a: "Yes: Fes airport to Midelt has its own page (use the Reverse trip switch), or ask for both trips in the same WhatsApp message.",
        },
        {
          q: "How do I book?",
          a: "Send your trip on WhatsApp or call us: date, flight time, pickup address in Midelt, passengers, luggage and the vehicle type you prefer (sedan or SUV, minivan or van). We confirm the vehicle type and the price before the ride.",
        },
      ],
    },
    fr: {
      title: "Transfert Midelt – aéroport de Fès | Atlas Bay",
      description:
        "Transfert privé de Midelt vers l'aéroport Fès-Saïss (FEZ) : environ 3 h à 3 h 30 par le col du Zad, prise en charge à l'hôtel, heure fixée selon votre vol.",
      h1: "Transfert de Midelt à l'aéroport de Fès",
      answer:
        "Un transfert privé de Midelt à l'aéroport Fès-Saïss (FEZ), c'est une voiture réservée à l'avance pour votre seul groupe, de votre hôtel ou maison d'hôtes à Midelt jusqu'aux départs. Selon les sources, comptez environ 190 à 200 km et 3 h à 3 h 30 de route sans arrêt, par le col du Zad, Azrou et Ifrane. Le trajet étant long et passant par un col élevé, nous fixons avec vous l'heure de départ selon l'heure de votre vol. Le prix dépend du type de véhicule ; nous le confirmons avant le trajet.",
      sections: [
        {
          heading: "Prise en charge à Midelt",
          paragraphs: [
            "Le chauffeur vous prend à l'entrée de votre hôtel ou de votre maison d'hôtes. Vous revenez du désert et passez une nuit à Midelt ? Envoyez-nous l'adresse de l'hôtel à la réservation. Indiquez un numéro de téléphone ; le chauffeur vous appelle ou vous écrit à son arrivée.",
          ],
        },
        {
          heading: "Choisir l'heure de départ",
          paragraphs: [
            "Indiquez l'heure de votre vol à la réservation : nous convenons avec vous de l'heure de prise en charge, en comptant environ 3 h à 3 h 30 de route, les arrêts demandés et les files d'attente à l'aéroport. Suivez d'abord les consignes de votre compagnie.",
            "En hiver, la neige peut fermer le col du Zad pendant un jour ou plus. Si de la neige est annoncée, nous vous disons avant le trajet s'il vaut mieux partir plus tôt ; pour un vol en hiver, voyager la veille peut être plus sûr.",
          ],
        },
        {
          heading: "Car ou transfert privé ?",
          paragraphs: [
            "Il n'y a pas de train au départ de Midelt. Les cars et grands taxis vont jusqu'à la ville de Fès, pas jusqu'à l'aéroport : il faut encore un taxi ou le bus urbain 16 jusqu'au terminal. Un transfert privé va directement de votre porte à l'aéroport à l'heure choisie, et vous pouvez demander un arrêt à Azrou ou Ifrane : nous confirmons s'il est possible, et son coût éventuel, avant le trajet.",
          ],
        },
      ],
      faq: [
        {
          q: "Combien coûte un transfert de Midelt à l'aéroport de Fès ?",
          topic: "cost",
          a: "Le prix dépend du type de véhicule et de votre adresse exacte. Envoyez votre trajet sur WhatsApp : nous vous confirmons un prix fixe avant le trajet.",
        },
        {
          q: "Combien de temps de Midelt à l'aéroport de Fès ?",
          a: "Selon les sources, environ 190 à 200 km et 3 h à 3 h 30 sans arrêt, selon la circulation et la météo au col du Zad.",
        },
        {
          q: "À quelle heure le chauffeur viendra-t-il me chercher ?",
          topic: "meeting",
          a: "Nous fixons l'heure de prise en charge avec vous à la réservation, selon l'heure de votre vol, et confirmons le lieu exact sur WhatsApp. En hiver, nous pouvons conseiller de partir plus tôt si de la neige est annoncée.",
        },
        {
          q: "Puis-je aussi réserver le trajet depuis l'aéroport ?",
          topic: "return",
          a: "Oui : le trajet aéroport de Fès – Midelt a sa propre page (bouton « Trajet inverse »), ou demandez les deux trajets dans le même message WhatsApp.",
        },
        {
          q: "Comment réserver ?",
          a: "Envoyez votre trajet sur WhatsApp ou appelez-nous : date, heure du vol, adresse de départ à Midelt, passagers, bagages et type de véhicule souhaité (berline ou SUV, minivan ou van). Nous confirmons le type de véhicule et le prix avant le trajet.",
        },
      ],
    },
  },

  "fez-merzouga": {
    en: {
      title: "Fes Airport to Merzouga Transfer | Atlas Bay",
      description:
        "Private transfer from Fes-Saïss Airport (FEZ) to Merzouga and the Erg Chebbi dunes: about 7 to 8 hours via Midelt and the Ziz valley, stops on request. WhatsApp.",
      h1: "Fes airport to Merzouga transfer",
      answer:
        "Merzouga is the desert village at the foot of the Erg Chebbi dunes, in the south-east of Morocco. A private transfer collects you at Fes-Saïss Airport (FEZ) and drives you there in one day, through the Middle Atlas, Midelt and the Ziz valley. Sources put the trip at roughly 460 to 470 km and about 7 to 8 hours of driving, more with stops. The car takes you to your hotel or auberge in Merzouga, or to the meeting point your desert camp gives you. The price depends on the vehicle type; we confirm it before the ride.",
      sections: [
        {
          heading: "The road to the desert",
          paragraphs: [
            "From the airport, the road climbs into the Middle Atlas past Ifrane and Azrou, crosses the Col du Zad to Midelt, then goes down through the Ziz gorges to Errachidia, Erfoud and Rissani before reaching Merzouga. Sources put the trip at roughly 460 to 470 km and about 7 to 8 hours of driving; we give you the expected journey time when you book.",
            "It is a full day on the road. Ask for the stops you want, for example the cedar forest near Azrou, a meal in Midelt or a view over the Ziz valley: we confirm whether each stop is possible, and any extra cost, before the ride. Some travelers prefer to split the trip with a night in Midelt; ask us and we plan it with you.",
          ],
        },
        {
          heading: "Arriving at your hotel or desert camp",
          paragraphs: [
            "The road to Merzouga is paved, so the car reaches the village, the hotels and the auberges at the edge of the dunes. Desert camps are usually further out in the sand: the camp takes you the last stretch by its own 4x4 or by camel.",
            "If you stay in a camp, ask it where cars drop guests and where you can leave your main luggage, and put that meeting point and the camp's phone number in your booking. We pass them to the driver.",
          ],
        },
        {
          heading: "Winter trips and snow",
          paragraphs: [
            "The road crosses the Middle Atlas, where snow can close the Col du Zad for a day or more in winter, usually between December and February. If you travel in winter, tell us your plans when you book. If snow is forecast or the pass is closed, we tell you as soon as we know and agree with you what to do.",
          ],
        },
        {
          heading: "Bus or private transfer?",
          paragraphs: [
            "Coaches run from Fes towards Merzouga, but they leave from the city, not from the airport, and the trip takes most of a day. It costs less per person.",
            "A private transfer leaves when you land, goes door to door with no change and stops where you ask. Tell us the number of passengers and suitcases: we send a sedan or SUV, a minivan or a van to fit. Ask for child seats when you book; we confirm them with your booking.",
          ],
        },
      ],
      faq: [
        {
          q: "How much is a transfer from Fes airport to Merzouga?",
          topic: "cost",
          a: "The price depends on the vehicle type and your exact address. Send your trip on WhatsApp and we confirm a fixed price before the ride.",
        },
        {
          q: "How long is the drive from Fes airport to Merzouga?",
          a: "Sources put it at roughly 460 to 470 km and about 7 to 8 hours of driving, plus the stops you make. In winter, snow in the Middle Atlas can slow or close the road.",
        },
        {
          q: "Can you drive us to our desert camp?",
          topic: "coverage",
          a: "We drive you to Merzouga, to your hotel or to the meeting point your camp gives you. Camps in the dunes usually take guests the last stretch by their own 4x4 or by camel: ask your camp and send us its meeting point.",
        },
        {
          q: "Where do I meet the driver at Fes airport?",
          topic: "meeting",
          a: "We confirm the meeting point on WhatsApp before you land. Send your flight number when you book and keep your phone on after landing.",
        },
        {
          q: "Can I book the trip back to the airport too?",
          topic: "return",
          a: "Yes: Merzouga to Fes airport has its own page (use the Reverse trip switch), or ask for both trips in the same WhatsApp message.",
        },
        {
          q: "How do I book?",
          a: "Send your trip on WhatsApp or call us: date, flight number and landing time, hotel or camp in Merzouga and its meeting point, passengers, luggage, the stops you want and the vehicle type you prefer (sedan or SUV, minivan or van). We confirm the vehicle type and the price before the ride.",
        },
      ],
    },
    fr: {
      title: "Transfert aéroport Fès – Merzouga | Atlas Bay",
      description:
        "Transfert privé de l'aéroport Fès-Saïss (FEZ) à Merzouga et aux dunes de l'Erg Chebbi : environ 7 à 8 h par Midelt et la vallée du Ziz, arrêts sur demande.",
      h1: "Transfert de l'aéroport de Fès à Merzouga",
      answer:
        "Merzouga est le village du désert au pied des dunes de l'Erg Chebbi, dans le sud-est du Maroc. Un transfert privé vous prend à l'aéroport Fès-Saïss (FEZ) et vous y conduit en une journée, par le Moyen Atlas, Midelt et la vallée du Ziz. Selon les sources, comptez environ 460 à 470 km et 7 à 8 h de route, davantage avec les arrêts. La voiture vous dépose à votre hôtel ou auberge à Merzouga, ou au point de rendez-vous donné par votre bivouac. Le prix dépend du type de véhicule ; nous le confirmons avant le trajet.",
      sections: [
        {
          heading: "La route du désert",
          paragraphs: [
            "Depuis l'aéroport, la route monte dans le Moyen Atlas par Ifrane et Azrou, franchit le col du Zad jusqu'à Midelt, puis descend par les gorges du Ziz vers Errachidia, Erfoud et Rissani avant d'arriver à Merzouga. Selon les sources, comptez environ 460 à 470 km et 7 à 8 h de route ; nous vous donnons la durée prévue à la réservation.",
            "C'est une journée entière de route. Demandez les arrêts que vous souhaitez, par exemple la forêt de cèdres près d'Azrou, un repas à Midelt ou un point de vue sur la vallée du Ziz : nous confirmons si chaque arrêt est possible, et son coût éventuel, avant le trajet. Certains voyageurs préfèrent couper le trajet par une nuit à Midelt ; demandez-nous et nous l'organisons avec vous.",
          ],
        },
        {
          heading: "Arriver à votre hôtel ou bivouac",
          paragraphs: [
            "La route de Merzouga est goudronnée : la voiture rejoint le village, les hôtels et les auberges en bordure des dunes. Les bivouacs sont en général plus loin dans le sable : le camp vous emmène sur la dernière partie avec son propre 4x4 ou à dos de dromadaire.",
            "Si vous dormez en bivouac, demandez au camp où les voitures déposent les clients et où laisser les gros bagages, puis indiquez ce point de rendez-vous et le téléphone du camp dans la réservation. Nous les transmettons au chauffeur.",
          ],
        },
        {
          heading: "Trajets en hiver et neige",
          paragraphs: [
            "La route traverse le Moyen Atlas, où la neige peut fermer le col du Zad pendant un jour ou plus en hiver, en général entre décembre et février. Si vous voyagez en hiver, indiquez votre programme à la réservation. Si de la neige est annoncée ou si le col est fermé, nous vous prévenons dès que nous le savons et convenons avec vous de la suite.",
          ],
        },
        {
          heading: "Car ou transfert privé ?",
          paragraphs: [
            "Des cars relient Fès à Merzouga, mais ils partent de la ville, pas de l'aéroport, et le trajet prend la plus grande partie de la journée. C'est moins cher par personne.",
            "Un transfert privé part à votre arrivée, va de porte à porte sans changement et s'arrête où vous le demandez. Indiquez le nombre de passagers et de valises : nous envoyons une berline ou un SUV, un minivan ou un van adapté. Demandez les sièges enfant à la réservation ; nous les confirmons avec elle.",
          ],
        },
      ],
      faq: [
        {
          q: "Combien coûte un transfert de l'aéroport de Fès à Merzouga ?",
          topic: "cost",
          a: "Le prix dépend du type de véhicule et de votre adresse exacte. Envoyez votre trajet sur WhatsApp : nous vous confirmons un prix fixe avant le trajet.",
        },
        {
          q: "Combien de temps de l'aéroport de Fès à Merzouga ?",
          a: "Selon les sources, environ 460 à 470 km et 7 à 8 h de route, plus les arrêts. En hiver, la neige dans le Moyen Atlas peut ralentir ou fermer la route.",
        },
        {
          q: "Pouvez-vous nous conduire jusqu'à notre bivouac ?",
          topic: "coverage",
          a: "Nous vous conduisons à Merzouga, à votre hôtel ou au point de rendez-vous donné par votre camp. Les bivouacs dans les dunes emmènent en général leurs clients sur la dernière partie en 4x4 ou à dos de dromadaire : renseignez-vous auprès du camp et envoyez-nous son point de rendez-vous.",
        },
        {
          q: "Où retrouver le chauffeur à l'aéroport de Fès ?",
          topic: "meeting",
          a: "Nous confirmons le point de rendez-vous sur WhatsApp avant votre atterrissage. Envoyez votre numéro de vol à la réservation et gardez votre téléphone allumé.",
        },
        {
          q: "Puis-je aussi réserver le retour vers l'aéroport ?",
          topic: "return",
          a: "Oui : le trajet Merzouga – aéroport de Fès a sa propre page (bouton « Trajet inverse »), ou demandez les deux trajets dans le même message WhatsApp.",
        },
        {
          q: "Comment réserver ?",
          a: "Envoyez votre trajet sur WhatsApp ou appelez-nous : date, numéro et heure d'arrivée du vol, hôtel ou bivouac à Merzouga et son point de rendez-vous, passagers, bagages, arrêts souhaités et type de véhicule (berline ou SUV, minivan ou van). Nous confirmons le type de véhicule et le prix avant le trajet.",
        },
      ],
    },
  },

  "merzouga-fez": {
    en: {
      title: "Merzouga to Fes Airport Transfer | Atlas Bay",
      description:
        "Private transfer from Merzouga to Fes-Saïss Airport (FEZ): about 7 to 8 hours via the Ziz valley and Midelt, pickup at your hotel or camp meeting point. WhatsApp.",
      h1: "Merzouga to Fes airport transfer",
      answer:
        "A private transfer from Merzouga to Fes-Saïss Airport (FEZ) is a car booked in advance for your group only, from your hotel, auberge or your desert camp's meeting point to the departures area. Sources put the trip at roughly 460 to 470 km and about 7 to 8 hours of driving, through the Ziz valley, Midelt and the Middle Atlas. Because the drive is long, we plan the departure with you from your flight time. The price depends on the vehicle type; we confirm it before the ride.",
      sections: [
        {
          heading: "Pickup in Merzouga",
          paragraphs: [
            "The driver collects you at your hotel or auberge, or at the meeting point your desert camp uses, where the camp brings guests back from the dunes by 4x4 or camel. Ask your camp what time you will be back from the dunes and put the meeting point and the camp's phone number in your booking.",
          ],
        },
        {
          heading: "Planning around your flight",
          paragraphs: [
            "Enter your flight time when you book. With 7 to 8 hours of driving, stops and the queues at the airport, a same-day trip only works for an evening flight; for a morning flight, many travelers stop for a night in Midelt or near Fes. We agree the pickup time and any overnight stop with you. Your airline's advice on check-in time comes first.",
            "In winter, snow can close the Col du Zad for a day or more. If snow is forecast, we tell you before the ride, and for a winter flight it can be safer to leave a day earlier.",
          ],
        },
        {
          heading: "Bus or private transfer?",
          paragraphs: [
            "Coaches go from Merzouga to Fes city, not to the airport, so you would still need a taxi or city bus 16 to the terminal. A private transfer goes straight from Merzouga to the airport and stops where you ask: we confirm whether each stop is possible, and any extra cost, before the ride.",
          ],
        },
      ],
      faq: [
        {
          q: "How much is a transfer from Merzouga to Fes airport?",
          topic: "cost",
          a: "The price depends on the vehicle type and your exact address. Send your trip on WhatsApp and we confirm a fixed price before the ride.",
        },
        {
          q: "How long is the drive from Merzouga to Fes airport?",
          a: "Sources put it at roughly 460 to 470 km and about 7 to 8 hours of driving, plus the stops you make and the weather in the Middle Atlas.",
        },
        {
          q: "Can I catch a flight on the same day I leave the desert?",
          topic: "meeting",
          a: "Only for an evening flight, given 7 to 8 hours of driving. We agree the pickup time with you when you book, from your flight time, and confirm the meeting point on WhatsApp.",
        },
        {
          q: "Can I book the trip from the airport too?",
          topic: "return",
          a: "Yes: Fes airport to Merzouga has its own page (use the Reverse trip switch), or ask for both trips in the same WhatsApp message.",
        },
        {
          q: "How do I book?",
          a: "Send your trip on WhatsApp or call us: date, flight time, hotel or camp meeting point in Merzouga, passengers, luggage, the stops you want and the vehicle type you prefer (sedan or SUV, minivan or van). We confirm the vehicle type and the price before the ride.",
        },
      ],
    },
    fr: {
      title: "Transfert Merzouga – aéroport de Fès | Atlas Bay",
      description:
        "Transfert privé de Merzouga vers l'aéroport Fès-Saïss (FEZ) : environ 7 à 8 h par la vallée du Ziz et Midelt, prise en charge à l'hôtel ou au point du bivouac.",
      h1: "Transfert de Merzouga à l'aéroport de Fès",
      answer:
        "Un transfert privé de Merzouga à l'aéroport Fès-Saïss (FEZ), c'est une voiture réservée à l'avance pour votre seul groupe, de votre hôtel, votre auberge ou le point de rendez-vous de votre bivouac jusqu'aux départs. Selon les sources, comptez environ 460 à 470 km et 7 à 8 h de route, par la vallée du Ziz, Midelt et le Moyen Atlas. Le trajet étant long, nous organisons le départ avec vous selon l'heure de votre vol. Le prix dépend du type de véhicule ; nous le confirmons avant le trajet.",
      sections: [
        {
          heading: "Prise en charge à Merzouga",
          paragraphs: [
            "Le chauffeur vous prend à votre hôtel ou auberge, ou au point de rendez-vous de votre bivouac, là où le camp ramène ses clients des dunes en 4x4 ou à dos de dromadaire. Demandez au camp à quelle heure vous serez de retour des dunes et indiquez le point de rendez-vous et le téléphone du camp dans la réservation.",
          ],
        },
        {
          heading: "S'organiser selon votre vol",
          paragraphs: [
            "Indiquez l'heure de votre vol à la réservation. Avec 7 à 8 h de route, les arrêts et les files d'attente à l'aéroport, un trajet le jour même ne convient qu'à un vol en soirée ; pour un vol le matin, beaucoup de voyageurs passent une nuit à Midelt ou près de Fès. Nous convenons avec vous de l'heure de départ et d'une éventuelle étape. Suivez d'abord les consignes de votre compagnie.",
            "En hiver, la neige peut fermer le col du Zad pendant un jour ou plus. Si de la neige est annoncée, nous vous prévenons avant le trajet ; pour un vol en hiver, partir un jour plus tôt peut être plus sûr.",
          ],
        },
        {
          heading: "Car ou transfert privé ?",
          paragraphs: [
            "Les cars vont de Merzouga à la ville de Fès, pas à l'aéroport : il faut encore un taxi ou le bus urbain 16 jusqu'au terminal. Un transfert privé va directement de Merzouga à l'aéroport et s'arrête où vous le demandez : nous confirmons si chaque arrêt est possible, et son coût éventuel, avant le trajet.",
          ],
        },
      ],
      faq: [
        {
          q: "Combien coûte un transfert de Merzouga à l'aéroport de Fès ?",
          topic: "cost",
          a: "Le prix dépend du type de véhicule et de votre adresse exacte. Envoyez votre trajet sur WhatsApp : nous vous confirmons un prix fixe avant le trajet.",
        },
        {
          q: "Combien de temps de Merzouga à l'aéroport de Fès ?",
          a: "Selon les sources, environ 460 à 470 km et 7 à 8 h de route, plus les arrêts et selon la météo dans le Moyen Atlas.",
        },
        {
          q: "Puis-je prendre un vol le jour où je quitte le désert ?",
          topic: "meeting",
          a: "Seulement pour un vol en soirée, avec 7 à 8 h de route. Nous fixons l'heure de prise en charge avec vous à la réservation, selon l'heure de votre vol, et confirmons le point de rendez-vous sur WhatsApp.",
        },
        {
          q: "Puis-je aussi réserver le trajet depuis l'aéroport ?",
          topic: "return",
          a: "Oui : le trajet aéroport de Fès – Merzouga a sa propre page (bouton « Trajet inverse »), ou demandez les deux trajets dans le même message WhatsApp.",
        },
        {
          q: "Comment réserver ?",
          a: "Envoyez votre trajet sur WhatsApp ou appelez-nous : date, heure du vol, hôtel ou point de rendez-vous du bivouac à Merzouga, passagers, bagages, arrêts souhaités et type de véhicule (berline ou SUV, minivan ou van). Nous confirmons le type de véhicule et le prix avant le trajet.",
        },
      ],
    },
  },

  "fez-erfoud": {
    en: {
      title: "Fes Airport to Erfoud Transfer | Atlas Bay",
      description:
        "Private transfer from Fes-Saïss Airport (FEZ) to Erfoud: about 5.5 to 6.5 hours via Midelt and the Ziz valley, door to door, stops on request. Book on WhatsApp.",
      h1: "Fes airport to Erfoud transfer",
      answer:
        "Erfoud is an oasis town in the Tafilalet, in south-east Morocco, known for its dates and its fossil workshops, and a common base for the Erg Chebbi dunes about an hour further on. A private transfer collects you at Fes-Saïss Airport (FEZ) and drives you there in one day, through the Middle Atlas, Midelt and the Ziz valley. Sources put the trip at roughly 400 to 420 km and about 5.5 to 6.5 hours of driving, more with stops. The price depends on the vehicle type; we confirm it before the ride.",
      sections: [
        {
          heading: "The road to the Tafilalet",
          paragraphs: [
            "From the airport, the road climbs into the Middle Atlas past Ifrane and Azrou, crosses the Col du Zad to Midelt, then goes down through the Ziz gorges and the palm groves to Errachidia and Erfoud. Sources put the trip at roughly 400 to 420 km and about 5.5 to 6.5 hours of driving; we give you the expected journey time when you book.",
            "It is a long day on the road. Ask for the stops you want, for example the cedar forest near Azrou, a meal in Midelt or a view over the Ziz valley: we confirm whether each stop is possible, and any extra cost, before the ride.",
          ],
        },
        {
          heading: "Arriving in Erfoud",
          paragraphs: [
            "The road is paved all the way, so the driver takes you to the entrance of your hotel, kasbah or guesthouse, in town or in the palm grove around it. For a place on a track outside town, send us the location when you book so we can confirm the access.",
            "Going on to Merzouga and the dunes the next day, or staying in a desert camp? Tell us your full plan: Merzouga is about 50 to 55 km further, and Fes airport to Merzouga has its own page.",
          ],
        },
        {
          heading: "Winter trips and snow",
          paragraphs: [
            "The road crosses the Middle Atlas, where snow can close the Col du Zad for a day or more in winter, usually between December and February. If you travel in winter, tell us your plans when you book. If snow is forecast or the pass is closed, we tell you as soon as we know and agree with you what to do.",
          ],
        },
        {
          heading: "Bus or private transfer?",
          paragraphs: [
            "Coaches run from Fes towards Erfoud, but they leave from the city, not from the airport, and the trip takes most of a day. It costs less per person.",
            "A private transfer leaves when you land, goes door to door with no change and stops where you ask. Tell us the number of passengers and suitcases: we send a sedan or SUV, a minivan or a van to fit. Ask for child seats when you book; we confirm them with your booking.",
          ],
        },
      ],
      faq: [
        {
          q: "How much is a transfer from Fes airport to Erfoud?",
          topic: "cost",
          a: "The price depends on the vehicle type and your exact address. Send your trip on WhatsApp and we confirm a fixed price before the ride.",
        },
        {
          q: "How long is the drive from Fes airport to Erfoud?",
          a: "Sources put it at roughly 400 to 420 km and about 5.5 to 6.5 hours of driving, plus the stops you make. In winter, snow in the Middle Atlas can slow or close the road.",
        },
        {
          q: "Can you take us on to Merzouga?",
          topic: "coverage",
          a: "Send us your full plan on WhatsApp. Merzouga is about 50 to 55 km beyond Erfoud; we tell you which trips we can do and confirm the price before the ride.",
        },
        {
          q: "Where do I meet the driver at Fes airport?",
          topic: "meeting",
          a: "We confirm the meeting point on WhatsApp before you land. Send your flight number when you book and keep your phone on after landing.",
        },
        {
          q: "Can I book the trip back to the airport too?",
          topic: "return",
          a: "Yes: Erfoud to Fes airport has its own page (use the Reverse trip switch), or ask for both trips in the same WhatsApp message.",
        },
        {
          q: "How do I book?",
          a: "Send your trip on WhatsApp or call us: date, flight number and landing time, hotel or address in Erfoud, passengers, luggage, the stops you want and the vehicle type you prefer (sedan or SUV, minivan or van). We confirm the vehicle type and the price before the ride.",
        },
      ],
    },
    fr: {
      title: "Transfert aéroport Fès – Erfoud | Atlas Bay",
      description:
        "Transfert privé de l'aéroport Fès-Saïss (FEZ) à Erfoud : environ 5 h 30 à 6 h 30 par Midelt et la vallée du Ziz, de porte à porte, arrêts sur demande. WhatsApp.",
      h1: "Transfert de l'aéroport de Fès à Erfoud",
      answer:
        "Erfoud est une ville d'oasis du Tafilalet, dans le sud-est du Maroc, connue pour ses dattes et ses ateliers de fossiles, et une étape fréquente avant les dunes de l'Erg Chebbi, à environ une heure de route. Un transfert privé vous prend à l'aéroport Fès-Saïss (FEZ) et vous y conduit en une journée, par le Moyen Atlas, Midelt et la vallée du Ziz. Selon les sources, comptez environ 400 à 420 km et 5 h 30 à 6 h 30 de route, davantage avec les arrêts. Le prix dépend du type de véhicule ; nous le confirmons avant le trajet.",
      sections: [
        {
          heading: "La route du Tafilalet",
          paragraphs: [
            "Depuis l'aéroport, la route monte dans le Moyen Atlas par Ifrane et Azrou, franchit le col du Zad jusqu'à Midelt, puis descend par les gorges du Ziz et les palmeraies vers Errachidia et Erfoud. Selon les sources, comptez environ 400 à 420 km et 5 h 30 à 6 h 30 de route ; nous vous donnons la durée prévue à la réservation.",
            "C'est une longue journée de route. Demandez les arrêts que vous souhaitez, par exemple la forêt de cèdres près d'Azrou, un repas à Midelt ou un point de vue sur la vallée du Ziz : nous confirmons si chaque arrêt est possible, et son coût éventuel, avant le trajet.",
          ],
        },
        {
          heading: "Arriver à Erfoud",
          paragraphs: [
            "La route est goudronnée jusqu'au bout : le chauffeur vous dépose à l'entrée de votre hôtel, kasbah ou maison d'hôtes, en ville ou dans la palmeraie. Pour un établissement sur une piste hors de la ville, envoyez-nous la localisation à la réservation pour que nous confirmions l'accès.",
            "Vous continuez vers Merzouga et les dunes le lendemain, ou vous dormez en bivouac ? Indiquez-nous votre programme complet : Merzouga est à environ 50 à 55 km plus loin, et le trajet aéroport de Fès – Merzouga a sa propre page.",
          ],
        },
        {
          heading: "Trajets en hiver et neige",
          paragraphs: [
            "La route traverse le Moyen Atlas, où la neige peut fermer le col du Zad pendant un jour ou plus en hiver, en général entre décembre et février. Si vous voyagez en hiver, indiquez votre programme à la réservation. Si de la neige est annoncée ou si le col est fermé, nous vous prévenons dès que nous le savons et convenons avec vous de la suite.",
          ],
        },
        {
          heading: "Car ou transfert privé ?",
          paragraphs: [
            "Des cars relient Fès à Erfoud, mais ils partent de la ville, pas de l'aéroport, et le trajet prend la plus grande partie de la journée. C'est moins cher par personne.",
            "Un transfert privé part à votre arrivée, va de porte à porte sans changement et s'arrête où vous le demandez. Indiquez le nombre de passagers et de valises : nous envoyons une berline ou un SUV, un minivan ou un van adapté. Demandez les sièges enfant à la réservation ; nous les confirmons avec elle.",
          ],
        },
      ],
      faq: [
        {
          q: "Combien coûte un transfert de l'aéroport de Fès à Erfoud ?",
          topic: "cost",
          a: "Le prix dépend du type de véhicule et de votre adresse exacte. Envoyez votre trajet sur WhatsApp : nous vous confirmons un prix fixe avant le trajet.",
        },
        {
          q: "Combien de temps de l'aéroport de Fès à Erfoud ?",
          a: "Selon les sources, environ 400 à 420 km et 5 h 30 à 6 h 30 de route, plus les arrêts. En hiver, la neige dans le Moyen Atlas peut ralentir ou fermer la route.",
        },
        {
          q: "Pouvez-vous nous emmener ensuite à Merzouga ?",
          topic: "coverage",
          a: "Envoyez-nous votre programme complet sur WhatsApp. Merzouga est à environ 50 à 55 km après Erfoud ; nous vous disons quels trajets nous pouvons assurer et confirmons le prix avant le trajet.",
        },
        {
          q: "Où retrouver le chauffeur à l'aéroport de Fès ?",
          topic: "meeting",
          a: "Nous confirmons le point de rendez-vous sur WhatsApp avant votre atterrissage. Envoyez votre numéro de vol à la réservation et gardez votre téléphone allumé.",
        },
        {
          q: "Puis-je aussi réserver le retour vers l'aéroport ?",
          topic: "return",
          a: "Oui : le trajet Erfoud – aéroport de Fès a sa propre page (bouton « Trajet inverse »), ou demandez les deux trajets dans le même message WhatsApp.",
        },
        {
          q: "Comment réserver ?",
          a: "Envoyez votre trajet sur WhatsApp ou appelez-nous : date, numéro et heure d'arrivée du vol, hôtel ou adresse à Erfoud, passagers, bagages, arrêts souhaités et type de véhicule (berline ou SUV, minivan ou van). Nous confirmons le type de véhicule et le prix avant le trajet.",
        },
      ],
    },
  },

  "erfoud-fez": {
    en: {
      title: "Erfoud to Fes Airport Transfer | Atlas Bay",
      description:
        "Private transfer from Erfoud to Fes-Saïss Airport (FEZ): about 5.5 to 6.5 hours via the Ziz valley and Midelt, pickup at your hotel, time planned from your flight.",
      h1: "Erfoud to Fes airport transfer",
      answer:
        "A private transfer from Erfoud to Fes-Saïss Airport (FEZ) is a car booked in advance for your group only, from your hotel, kasbah or guesthouse to the departures area. Sources put the trip at roughly 400 to 420 km and about 5.5 to 6.5 hours of driving, through the Ziz valley, Midelt and the Middle Atlas. Because the drive is long, we plan the departure with you from your flight time. The price depends on the vehicle type; we confirm it before the ride.",
      sections: [
        {
          heading: "Pickup in Erfoud",
          paragraphs: [
            "The driver collects you at the entrance of your hotel, kasbah or guesthouse, in town or in the palm grove. For a place on a track outside town, send us the location when you book. Put a phone number in your booking; the driver calls or messages when he arrives.",
          ],
        },
        {
          heading: "Planning around your flight",
          paragraphs: [
            "Enter your flight time when you book. With 5.5 to 6.5 hours of driving, stops and the queues at the airport, a same-day trip suits an afternoon or evening flight; for a morning flight, many travelers stop for a night in Midelt or near Fes. We agree the pickup time and any overnight stop with you. Your airline's advice on check-in time comes first.",
            "In winter, snow can close the Col du Zad for a day or more. If snow is forecast, we tell you before the ride, and for a winter flight it can be safer to leave a day earlier.",
          ],
        },
        {
          heading: "Bus or private transfer?",
          paragraphs: [
            "Coaches go from Erfoud to Fes city, not to the airport, so you would still need a taxi or city bus 16 to the terminal. A private transfer goes straight from Erfoud to the airport and stops where you ask: we confirm whether each stop is possible, and any extra cost, before the ride.",
          ],
        },
      ],
      faq: [
        {
          q: "How much is a transfer from Erfoud to Fes airport?",
          topic: "cost",
          a: "The price depends on the vehicle type and your exact address. Send your trip on WhatsApp and we confirm a fixed price before the ride.",
        },
        {
          q: "How long is the drive from Erfoud to Fes airport?",
          a: "Sources put it at roughly 400 to 420 km and about 5.5 to 6.5 hours of driving, plus the stops you make and the weather in the Middle Atlas.",
        },
        {
          q: "Can I catch a flight on the same day I leave Erfoud?",
          topic: "meeting",
          a: "Yes for an afternoon or evening flight, given 5.5 to 6.5 hours of driving. We agree the pickup time with you when you book, from your flight time, and confirm the pickup point on WhatsApp.",
        },
        {
          q: "Can I book the trip from the airport too?",
          topic: "return",
          a: "Yes: Fes airport to Erfoud has its own page (use the Reverse trip switch), or ask for both trips in the same WhatsApp message.",
        },
        {
          q: "How do I book?",
          a: "Send your trip on WhatsApp or call us: date, flight time, hotel or address in Erfoud, passengers, luggage, the stops you want and the vehicle type you prefer (sedan or SUV, minivan or van). We confirm the vehicle type and the price before the ride.",
        },
      ],
    },
    fr: {
      title: "Transfert Erfoud – aéroport de Fès | Atlas Bay",
      description:
        "Transfert privé d'Erfoud vers l'aéroport Fès-Saïss (FEZ) : environ 5 h 30 à 6 h 30 par la vallée du Ziz et Midelt, prise en charge à l'hôtel, départ selon votre vol.",
      h1: "Transfert d'Erfoud à l'aéroport de Fès",
      answer:
        "Un transfert privé d'Erfoud à l'aéroport Fès-Saïss (FEZ), c'est une voiture réservée à l'avance pour votre seul groupe, de votre hôtel, kasbah ou maison d'hôtes jusqu'aux départs. Selon les sources, comptez environ 400 à 420 km et 5 h 30 à 6 h 30 de route, par la vallée du Ziz, Midelt et le Moyen Atlas. Le trajet étant long, nous organisons le départ avec vous selon l'heure de votre vol. Le prix dépend du type de véhicule ; nous le confirmons avant le trajet.",
      sections: [
        {
          heading: "Prise en charge à Erfoud",
          paragraphs: [
            "Le chauffeur vous prend à l'entrée de votre hôtel, kasbah ou maison d'hôtes, en ville ou dans la palmeraie. Pour un établissement sur une piste hors de la ville, envoyez-nous la localisation à la réservation. Indiquez un numéro de téléphone ; le chauffeur vous appelle ou vous écrit à son arrivée.",
          ],
        },
        {
          heading: "S'organiser selon votre vol",
          paragraphs: [
            "Indiquez l'heure de votre vol à la réservation. Avec 5 h 30 à 6 h 30 de route, les arrêts et les files d'attente à l'aéroport, un trajet le jour même convient à un vol l'après-midi ou le soir ; pour un vol le matin, beaucoup de voyageurs passent une nuit à Midelt ou près de Fès. Nous convenons avec vous de l'heure de départ et d'une éventuelle étape. Suivez d'abord les consignes de votre compagnie.",
            "En hiver, la neige peut fermer le col du Zad pendant un jour ou plus. Si de la neige est annoncée, nous vous prévenons avant le trajet ; pour un vol en hiver, partir un jour plus tôt peut être plus sûr.",
          ],
        },
        {
          heading: "Car ou transfert privé ?",
          paragraphs: [
            "Les cars vont d'Erfoud à la ville de Fès, pas à l'aéroport : il faut encore un taxi ou le bus urbain 16 jusqu'au terminal. Un transfert privé va directement d'Erfoud à l'aéroport et s'arrête où vous le demandez : nous confirmons si chaque arrêt est possible, et son coût éventuel, avant le trajet.",
          ],
        },
      ],
      faq: [
        {
          q: "Combien coûte un transfert d'Erfoud à l'aéroport de Fès ?",
          topic: "cost",
          a: "Le prix dépend du type de véhicule et de votre adresse exacte. Envoyez votre trajet sur WhatsApp : nous vous confirmons un prix fixe avant le trajet.",
        },
        {
          q: "Combien de temps d'Erfoud à l'aéroport de Fès ?",
          a: "Selon les sources, environ 400 à 420 km et 5 h 30 à 6 h 30 de route, plus les arrêts et selon la météo dans le Moyen Atlas.",
        },
        {
          q: "Puis-je prendre un vol le jour où je quitte Erfoud ?",
          topic: "meeting",
          a: "Oui pour un vol l'après-midi ou le soir, avec 5 h 30 à 6 h 30 de route. Nous fixons l'heure de prise en charge avec vous à la réservation, selon l'heure de votre vol, et confirmons le lieu sur WhatsApp.",
        },
        {
          q: "Puis-je aussi réserver le trajet depuis l'aéroport ?",
          topic: "return",
          a: "Oui : le trajet aéroport de Fès – Erfoud a sa propre page (bouton « Trajet inverse »), ou demandez les deux trajets dans le même message WhatsApp.",
        },
        {
          q: "Comment réserver ?",
          a: "Envoyez votre trajet sur WhatsApp ou appelez-nous : date, heure du vol, hôtel ou adresse à Erfoud, passagers, bagages, arrêts souhaités et type de véhicule (berline ou SUV, minivan ou van). Nous confirmons le type de véhicule et le prix avant le trajet.",
        },
      ],
    },
  },

  "fez-rissani": {
    en: {
      title: "Fes Airport to Rissani Transfer | Atlas Bay",
      description:
        "Private transfer from Fes-Saïss Airport (FEZ) to Rissani: about 6.5 to 7 hours via Midelt, the Ziz valley and Erfoud, door to door, stops on request. WhatsApp.",
      h1: "Fes airport to Rissani transfer",
      answer:
        "Rissani is a Tafilalet town south of Erfoud, beside the ruins of the old caravan city of Sijilmassa and known for its large market. A private transfer collects you at Fes-Saïss Airport (FEZ) and drives you there in one day, through the Middle Atlas, Midelt, the Ziz valley and Erfoud. Sources put the trip at roughly 427 to 436 km and about 6.5 to 7 hours of driving, more with stops. The price depends on the vehicle type; we confirm it before the ride.",
      sections: [
        {
          heading: "The road to Rissani",
          paragraphs: [
            "From the airport, the road climbs into the Middle Atlas past Ifrane and Azrou, crosses the Col du Zad to Midelt, goes down through the Ziz gorges to Errachidia and Erfoud, then continues about 20 km south to Rissani. Sources put the trip at roughly 427 to 436 km and about 6.5 to 7 hours of driving; we give you the expected journey time when you book.",
            "It is a long day on the road. Ask for the stops you want, for example the cedar forest near Azrou, a meal in Midelt or a view over the Ziz valley: we confirm whether each stop is possible, and any extra cost, before the ride.",
          ],
        },
        {
          heading: "Arriving in Rissani",
          paragraphs: [
            "The road is paved all the way, so the driver takes you to the entrance of your hotel, guesthouse or ksar. For a place on a track outside town, send us the location when you book so we can confirm the access.",
            "Rissani's market is busiest on its main souk days, which most sources give as Tuesday, Thursday and Sunday; the ruins of Sijilmassa and the mausoleum of Moulay Ali Cherif are close to town. Going on to Merzouga and the dunes? It is about 35 to 40 km further: tell us your full plan.",
          ],
        },
        {
          heading: "Winter trips and snow",
          paragraphs: [
            "The road crosses the Middle Atlas, where snow can close the Col du Zad for a day or more in winter, usually between December and February. If you travel in winter, tell us your plans when you book. If snow is forecast or the pass is closed, we tell you as soon as we know and agree with you what to do.",
          ],
        },
        {
          heading: "Bus or private transfer?",
          paragraphs: [
            "Coaches run from Fes to Rissani, but they leave from the city, not from the airport, and the trip takes the best part of a day or a night. It costs less per person.",
            "A private transfer leaves when you land, goes door to door with no change and stops where you ask. Tell us the number of passengers and suitcases: we send a sedan or SUV, a minivan or a van to fit. Ask for child seats when you book; we confirm them with your booking.",
          ],
        },
      ],
      faq: [
        {
          q: "How much is a transfer from Fes airport to Rissani?",
          topic: "cost",
          a: "The price depends on the vehicle type and your exact address. Send your trip on WhatsApp and we confirm a fixed price before the ride.",
        },
        {
          q: "How long is the drive from Fes airport to Rissani?",
          a: "Sources put it at roughly 427 to 436 km and about 6.5 to 7 hours of driving, plus the stops you make. In winter, snow in the Middle Atlas can slow or close the road.",
        },
        {
          q: "Can you take us on to Merzouga?",
          topic: "coverage",
          a: "Send us your full plan on WhatsApp. Merzouga is about 35 to 40 km beyond Rissani; we tell you which trips we can do and confirm the price before the ride.",
        },
        {
          q: "Where do I meet the driver at Fes airport?",
          topic: "meeting",
          a: "We confirm the meeting point on WhatsApp before you land. Send your flight number when you book and keep your phone on after landing.",
        },
        {
          q: "Can I book the trip back to the airport too?",
          topic: "return",
          a: "Yes: Rissani to Fes airport has its own page (use the Reverse trip switch), or ask for both trips in the same WhatsApp message.",
        },
        {
          q: "How do I book?",
          a: "Send your trip on WhatsApp or call us: date, flight number and landing time, hotel or address in Rissani, passengers, luggage, the stops you want and the vehicle type you prefer (sedan or SUV, minivan or van). We confirm the vehicle type and the price before the ride.",
        },
      ],
    },
    fr: {
      title: "Transfert aéroport Fès – Rissani | Atlas Bay",
      description:
        "Transfert privé de l'aéroport Fès-Saïss (FEZ) à Rissani : environ 6 h 30 à 7 h par Midelt, la vallée du Ziz et Erfoud, de porte à porte, arrêts sur demande.",
      h1: "Transfert de l'aéroport de Fès à Rissani",
      answer:
        "Rissani est une ville du Tafilalet au sud d'Erfoud, à côté des ruines de l'ancienne cité caravanière de Sijilmassa, connue pour son grand souk. Un transfert privé vous prend à l'aéroport Fès-Saïss (FEZ) et vous y conduit en une journée, par le Moyen Atlas, Midelt, la vallée du Ziz et Erfoud. Selon les sources, comptez environ 427 à 436 km et 6 h 30 à 7 h de route, davantage avec les arrêts. Le prix dépend du type de véhicule ; nous le confirmons avant le trajet.",
      sections: [
        {
          heading: "La route de Rissani",
          paragraphs: [
            "Depuis l'aéroport, la route monte dans le Moyen Atlas par Ifrane et Azrou, franchit le col du Zad jusqu'à Midelt, descend par les gorges du Ziz vers Errachidia et Erfoud, puis continue une vingtaine de kilomètres au sud jusqu'à Rissani. Selon les sources, comptez environ 427 à 436 km et 6 h 30 à 7 h de route ; nous vous donnons la durée prévue à la réservation.",
            "C'est une longue journée de route. Demandez les arrêts que vous souhaitez, par exemple la forêt de cèdres près d'Azrou, un repas à Midelt ou un point de vue sur la vallée du Ziz : nous confirmons si chaque arrêt est possible, et son coût éventuel, avant le trajet.",
          ],
        },
        {
          heading: "Arriver à Rissani",
          paragraphs: [
            "La route est goudronnée jusqu'au bout : le chauffeur vous dépose à l'entrée de votre hôtel, maison d'hôtes ou ksar. Pour un établissement sur une piste hors de la ville, envoyez-nous la localisation à la réservation pour que nous confirmions l'accès.",
            "Le souk de Rissani est le plus animé ses grands jours de marché, que la plupart des sources situent le mardi, le jeudi et le dimanche ; les ruines de Sijilmassa et le mausolée de Moulay Ali Cherif sont proches de la ville. Vous continuez vers Merzouga et les dunes ? C'est à environ 35 à 40 km : indiquez-nous votre programme complet.",
          ],
        },
        {
          heading: "Trajets en hiver et neige",
          paragraphs: [
            "La route traverse le Moyen Atlas, où la neige peut fermer le col du Zad pendant un jour ou plus en hiver, en général entre décembre et février. Si vous voyagez en hiver, indiquez votre programme à la réservation. Si de la neige est annoncée ou si le col est fermé, nous vous prévenons dès que nous le savons et convenons avec vous de la suite.",
          ],
        },
        {
          heading: "Car ou transfert privé ?",
          paragraphs: [
            "Des cars relient Fès à Rissani, mais ils partent de la ville, pas de l'aéroport, et le trajet prend presque une journée ou une nuit. C'est moins cher par personne.",
            "Un transfert privé part à votre arrivée, va de porte à porte sans changement et s'arrête où vous le demandez. Indiquez le nombre de passagers et de valises : nous envoyons une berline ou un SUV, un minivan ou un van adapté. Demandez les sièges enfant à la réservation ; nous les confirmons avec elle.",
          ],
        },
      ],
      faq: [
        {
          q: "Combien coûte un transfert de l'aéroport de Fès à Rissani ?",
          topic: "cost",
          a: "Le prix dépend du type de véhicule et de votre adresse exacte. Envoyez votre trajet sur WhatsApp : nous vous confirmons un prix fixe avant le trajet.",
        },
        {
          q: "Combien de temps de l'aéroport de Fès à Rissani ?",
          a: "Selon les sources, environ 427 à 436 km et 6 h 30 à 7 h de route, plus les arrêts. En hiver, la neige dans le Moyen Atlas peut ralentir ou fermer la route.",
        },
        {
          q: "Pouvez-vous nous emmener ensuite à Merzouga ?",
          topic: "coverage",
          a: "Envoyez-nous votre programme complet sur WhatsApp. Merzouga est à environ 35 à 40 km après Rissani ; nous vous disons quels trajets nous pouvons assurer et confirmons le prix avant le trajet.",
        },
        {
          q: "Où retrouver le chauffeur à l'aéroport de Fès ?",
          topic: "meeting",
          a: "Nous confirmons le point de rendez-vous sur WhatsApp avant votre atterrissage. Envoyez votre numéro de vol à la réservation et gardez votre téléphone allumé.",
        },
        {
          q: "Puis-je aussi réserver le retour vers l'aéroport ?",
          topic: "return",
          a: "Oui : le trajet Rissani – aéroport de Fès a sa propre page (bouton « Trajet inverse »), ou demandez les deux trajets dans le même message WhatsApp.",
        },
        {
          q: "Comment réserver ?",
          a: "Envoyez votre trajet sur WhatsApp ou appelez-nous : date, numéro et heure d'arrivée du vol, hôtel ou adresse à Rissani, passagers, bagages, arrêts souhaités et type de véhicule (berline ou SUV, minivan ou van). Nous confirmons le type de véhicule et le prix avant le trajet.",
        },
      ],
    },
  },

  "rissani-fez": {
    en: {
      title: "Rissani to Fes Airport Transfer | Atlas Bay",
      description:
        "Private transfer from Rissani to Fes-Saïss Airport (FEZ): about 6.5 to 7 hours via Erfoud, the Ziz valley and Midelt, pickup at your hotel, planned from your flight.",
      h1: "Rissani to Fes airport transfer",
      answer:
        "A private transfer from Rissani to Fes-Saïss Airport (FEZ) is a car booked in advance for your group only, from your hotel, guesthouse or ksar to the departures area. Sources put the trip at roughly 427 to 436 km and about 6.5 to 7 hours of driving, through Erfoud, the Ziz valley, Midelt and the Middle Atlas. Because the drive is long, we plan the departure with you from your flight time. The price depends on the vehicle type; we confirm it before the ride.",
      sections: [
        {
          heading: "Pickup in Rissani",
          paragraphs: [
            "The driver collects you at the entrance of your hotel, guesthouse or ksar. For a place on a track outside town, send us the location when you book. Put a phone number in your booking; the driver calls or messages when he arrives.",
          ],
        },
        {
          heading: "Planning around your flight",
          paragraphs: [
            "Enter your flight time when you book. With 6.5 to 7 hours of driving, stops and the queues at the airport, a same-day trip only suits a late afternoon or evening flight; for a morning flight, many travelers stop for a night in Midelt or near Fes. We agree the pickup time and any overnight stop with you. Your airline's advice on check-in time comes first.",
            "In winter, snow can close the Col du Zad for a day or more. If snow is forecast, we tell you before the ride, and for a winter flight it can be safer to leave a day earlier.",
          ],
        },
        {
          heading: "Bus or private transfer?",
          paragraphs: [
            "Coaches go from Rissani to Fes city, not to the airport, so you would still need a taxi or city bus 16 to the terminal. A private transfer goes straight from Rissani to the airport and stops where you ask: we confirm whether each stop is possible, and any extra cost, before the ride.",
          ],
        },
      ],
      faq: [
        {
          q: "How much is a transfer from Rissani to Fes airport?",
          topic: "cost",
          a: "The price depends on the vehicle type and your exact address. Send your trip on WhatsApp and we confirm a fixed price before the ride.",
        },
        {
          q: "How long is the drive from Rissani to Fes airport?",
          a: "Sources put it at roughly 427 to 436 km and about 6.5 to 7 hours of driving, plus the stops you make and the weather in the Middle Atlas.",
        },
        {
          q: "Can I catch a flight on the same day I leave Rissani?",
          topic: "meeting",
          a: "Only for a late afternoon or evening flight, given 6.5 to 7 hours of driving. We agree the pickup time with you when you book, from your flight time, and confirm the pickup point on WhatsApp.",
        },
        {
          q: "Can I book the trip from the airport too?",
          topic: "return",
          a: "Yes: Fes airport to Rissani has its own page (use the Reverse trip switch), or ask for both trips in the same WhatsApp message.",
        },
        {
          q: "How do I book?",
          a: "Send your trip on WhatsApp or call us: date, flight time, hotel or address in Rissani, passengers, luggage, the stops you want and the vehicle type you prefer (sedan or SUV, minivan or van). We confirm the vehicle type and the price before the ride.",
        },
      ],
    },
    fr: {
      title: "Transfert Rissani – aéroport de Fès | Atlas Bay",
      description:
        "Transfert privé de Rissani vers l'aéroport Fès-Saïss (FEZ) : environ 6 h 30 à 7 h par Erfoud, la vallée du Ziz et Midelt, prise en charge à l'hôtel, départ selon votre vol.",
      h1: "Transfert de Rissani à l'aéroport de Fès",
      answer:
        "Un transfert privé de Rissani à l'aéroport Fès-Saïss (FEZ), c'est une voiture réservée à l'avance pour votre seul groupe, de votre hôtel, maison d'hôtes ou ksar jusqu'aux départs. Selon les sources, comptez environ 427 à 436 km et 6 h 30 à 7 h de route, par Erfoud, la vallée du Ziz, Midelt et le Moyen Atlas. Le trajet étant long, nous organisons le départ avec vous selon l'heure de votre vol. Le prix dépend du type de véhicule ; nous le confirmons avant le trajet.",
      sections: [
        {
          heading: "Prise en charge à Rissani",
          paragraphs: [
            "Le chauffeur vous prend à l'entrée de votre hôtel, maison d'hôtes ou ksar. Pour un établissement sur une piste hors de la ville, envoyez-nous la localisation à la réservation. Indiquez un numéro de téléphone ; le chauffeur vous appelle ou vous écrit à son arrivée.",
          ],
        },
        {
          heading: "S'organiser selon votre vol",
          paragraphs: [
            "Indiquez l'heure de votre vol à la réservation. Avec 6 h 30 à 7 h de route, les arrêts et les files d'attente à l'aéroport, un trajet le jour même ne convient qu'à un vol en fin d'après-midi ou le soir ; pour un vol le matin, beaucoup de voyageurs passent une nuit à Midelt ou près de Fès. Nous convenons avec vous de l'heure de départ et d'une éventuelle étape. Suivez d'abord les consignes de votre compagnie.",
            "En hiver, la neige peut fermer le col du Zad pendant un jour ou plus. Si de la neige est annoncée, nous vous prévenons avant le trajet ; pour un vol en hiver, partir un jour plus tôt peut être plus sûr.",
          ],
        },
        {
          heading: "Car ou transfert privé ?",
          paragraphs: [
            "Les cars vont de Rissani à la ville de Fès, pas à l'aéroport : il faut encore un taxi ou le bus urbain 16 jusqu'au terminal. Un transfert privé va directement de Rissani à l'aéroport et s'arrête où vous le demandez : nous confirmons si chaque arrêt est possible, et son coût éventuel, avant le trajet.",
          ],
        },
      ],
      faq: [
        {
          q: "Combien coûte un transfert de Rissani à l'aéroport de Fès ?",
          topic: "cost",
          a: "Le prix dépend du type de véhicule et de votre adresse exacte. Envoyez votre trajet sur WhatsApp : nous vous confirmons un prix fixe avant le trajet.",
        },
        {
          q: "Combien de temps de Rissani à l'aéroport de Fès ?",
          a: "Selon les sources, environ 427 à 436 km et 6 h 30 à 7 h de route, plus les arrêts et selon la météo dans le Moyen Atlas.",
        },
        {
          q: "Puis-je prendre un vol le jour où je quitte Rissani ?",
          topic: "meeting",
          a: "Seulement pour un vol en fin d'après-midi ou le soir, avec 6 h 30 à 7 h de route. Nous fixons l'heure de prise en charge avec vous à la réservation, selon l'heure de votre vol, et confirmons le lieu sur WhatsApp.",
        },
        {
          q: "Puis-je aussi réserver le trajet depuis l'aéroport ?",
          topic: "return",
          a: "Oui : le trajet aéroport de Fès – Rissani a sa propre page (bouton « Trajet inverse »), ou demandez les deux trajets dans le même message WhatsApp.",
        },
        {
          q: "Comment réserver ?",
          a: "Envoyez votre trajet sur WhatsApp ou appelez-nous : date, heure du vol, hôtel ou adresse à Rissani, passagers, bagages, arrêts souhaités et type de véhicule (berline ou SUV, minivan ou van). Nous confirmons le type de véhicule et le prix avant le trajet.",
        },
      ],
    },
  },

  "fez-errachidia": {
    en: {
      title: "Fes Airport to Errachidia Transfer | Atlas Bay",
      description:
        "Private transfer from Fes-Saïss Airport (FEZ) to Errachidia: about 5 to 6 hours via Midelt and the Ziz gorges, door to door, stops on request. Book on WhatsApp.",
      h1: "Fes airport to Errachidia transfer",
      answer:
        "Errachidia is the main town of the Ziz valley, in south-east Morocco, on the road from Fes to Erfoud and the desert. A private transfer collects you at Fes-Saïss Airport (FEZ) and drives you there in one day, through the Middle Atlas, Midelt and the Ziz gorges. Sources put the trip at roughly 336 to 351 km and about 5 to 6 hours of driving, more with stops. The price depends on the vehicle type; we confirm it before the ride.",
      sections: [
        {
          heading: "The road through the Ziz gorges",
          paragraphs: [
            "From the airport, the road climbs into the Middle Atlas past Ifrane and Azrou and crosses the Col du Zad to Midelt. South of Midelt it goes over the Tizi n'Talghemt pass, then down through the Ziz gorges, past the tunnel cut by French Foreign Legion troops in the late 1920s, to Errachidia. Sources put the trip at roughly 336 to 351 km and about 5 to 6 hours of driving; we give you the expected journey time when you book.",
            "It is a long day on the road. Ask for the stops you want, for example the cedar forest near Azrou, a meal in Midelt or a view over the gorges: we confirm whether each stop is possible, and any extra cost, before the ride.",
          ],
        },
        {
          heading: "Arriving in Errachidia",
          paragraphs: [
            "The road is paved all the way, so the driver takes you to the entrance of your hotel, guesthouse or address in Errachidia. For a place on a track outside town, send us the location when you book so we can confirm the access.",
            "Going on to Erfoud, Rissani or Merzouga? Erfoud is about 75 km further south, and each of these trips has its own page from Fes airport: tell us your full plan.",
          ],
        },
        {
          heading: "Winter trips and snow",
          paragraphs: [
            "The road crosses the Middle Atlas, where snow can close the Col du Zad for a day or more in winter, usually between December and February. If you travel in winter, tell us your plans when you book. If snow is forecast or the pass is closed, we tell you as soon as we know and agree with you what to do.",
          ],
        },
        {
          heading: "Bus or private transfer?",
          paragraphs: [
            "Coaches run from Fes to Errachidia, but they leave from the city, not from the airport, and the trip takes most of a day. It costs less per person.",
            "A private transfer leaves when you land, goes door to door with no change and stops where you ask. Tell us the number of passengers and suitcases: we send a sedan or SUV, a minivan or a van to fit. Ask for child seats when you book; we confirm them with your booking.",
          ],
        },
      ],
      faq: [
        {
          q: "How much is a transfer from Fes airport to Errachidia?",
          topic: "cost",
          a: "The price depends on the vehicle type and your exact address. Send your trip on WhatsApp and we confirm a fixed price before the ride.",
        },
        {
          q: "How long is the drive from Fes airport to Errachidia?",
          a: "Sources put it at roughly 336 to 351 km and about 5 to 6 hours of driving, plus the stops you make. In winter, snow in the Middle Atlas can slow or close the road.",
        },
        {
          q: "Can you take us on to Erfoud or Merzouga?",
          topic: "coverage",
          a: "Send us your full plan on WhatsApp. Erfoud is about 75 km beyond Errachidia, and Merzouga further on; we tell you which trips we can do and confirm the price before the ride.",
        },
        {
          q: "Where do I meet the driver at Fes airport?",
          topic: "meeting",
          a: "We confirm the meeting point on WhatsApp before you land. Send your flight number when you book and keep your phone on after landing.",
        },
        {
          q: "Can I book the trip back to the airport too?",
          topic: "return",
          a: "Yes: Errachidia to Fes airport has its own page (use the Reverse trip switch), or ask for both trips in the same WhatsApp message.",
        },
        {
          q: "How do I book?",
          a: "Send your trip on WhatsApp or call us: date, flight number and landing time, hotel or address in Errachidia, passengers, luggage, the stops you want and the vehicle type you prefer (sedan or SUV, minivan or van). We confirm the vehicle type and the price before the ride.",
        },
      ],
    },
    fr: {
      title: "Transfert aéroport Fès – Errachidia | Atlas Bay",
      description:
        "Transfert privé de l'aéroport Fès-Saïss (FEZ) à Errachidia : environ 5 h à 6 h par Midelt et les gorges du Ziz, de porte à porte, arrêts sur demande. WhatsApp.",
      h1: "Transfert de l'aéroport de Fès à Errachidia",
      answer:
        "Errachidia est la principale ville de la vallée du Ziz, dans le sud-est du Maroc, sur la route de Fès vers Erfoud et le désert. Un transfert privé vous prend à l'aéroport Fès-Saïss (FEZ) et vous y conduit en une journée, par le Moyen Atlas, Midelt et les gorges du Ziz. Selon les sources, comptez environ 336 à 351 km et 5 h à 6 h de route, davantage avec les arrêts. Le prix dépend du type de véhicule ; nous le confirmons avant le trajet.",
      sections: [
        {
          heading: "La route des gorges du Ziz",
          paragraphs: [
            "Depuis l'aéroport, la route monte dans le Moyen Atlas par Ifrane et Azrou et franchit le col du Zad jusqu'à Midelt. Au sud de Midelt, elle passe le col de Tizi n'Talghemt, puis descend les gorges du Ziz, par le tunnel percé par la Légion étrangère à la fin des années 1920, jusqu'à Errachidia. Selon les sources, comptez environ 336 à 351 km et 5 h à 6 h de route ; nous vous donnons la durée prévue à la réservation.",
            "C'est une longue journée de route. Demandez les arrêts que vous souhaitez, par exemple la forêt de cèdres près d'Azrou, un repas à Midelt ou un point de vue sur les gorges : nous confirmons si chaque arrêt est possible, et son coût éventuel, avant le trajet.",
          ],
        },
        {
          heading: "Arriver à Errachidia",
          paragraphs: [
            "La route est goudronnée jusqu'au bout : le chauffeur vous dépose à l'entrée de votre hôtel, maison d'hôtes ou adresse à Errachidia. Pour un établissement sur une piste hors de la ville, envoyez-nous la localisation à la réservation pour que nous confirmions l'accès.",
            "Vous continuez vers Erfoud, Rissani ou Merzouga ? Erfoud est à environ 75 km plus au sud, et chacun de ces trajets a sa propre page depuis l'aéroport de Fès : indiquez-nous votre programme complet.",
          ],
        },
        {
          heading: "Trajets en hiver et neige",
          paragraphs: [
            "La route traverse le Moyen Atlas, où la neige peut fermer le col du Zad pendant un jour ou plus en hiver, en général entre décembre et février. Si vous voyagez en hiver, indiquez votre programme à la réservation. Si de la neige est annoncée ou si le col est fermé, nous vous prévenons dès que nous le savons et convenons avec vous de la suite.",
          ],
        },
        {
          heading: "Car ou transfert privé ?",
          paragraphs: [
            "Des cars relient Fès à Errachidia, mais ils partent de la ville, pas de l'aéroport, et le trajet prend la plus grande partie de la journée. C'est moins cher par personne.",
            "Un transfert privé part à votre arrivée, va de porte à porte sans changement et s'arrête où vous le demandez. Indiquez le nombre de passagers et de valises : nous envoyons une berline ou un SUV, un minivan ou un van adapté. Demandez les sièges enfant à la réservation ; nous les confirmons avec elle.",
          ],
        },
      ],
      faq: [
        {
          q: "Combien coûte un transfert de l'aéroport de Fès à Errachidia ?",
          topic: "cost",
          a: "Le prix dépend du type de véhicule et de votre adresse exacte. Envoyez votre trajet sur WhatsApp : nous vous confirmons un prix fixe avant le trajet.",
        },
        {
          q: "Combien de temps de l'aéroport de Fès à Errachidia ?",
          a: "Selon les sources, environ 336 à 351 km et 5 h à 6 h de route, plus les arrêts. En hiver, la neige dans le Moyen Atlas peut ralentir ou fermer la route.",
        },
        {
          q: "Pouvez-vous nous emmener ensuite à Erfoud ou Merzouga ?",
          topic: "coverage",
          a: "Envoyez-nous votre programme complet sur WhatsApp. Erfoud est à environ 75 km après Errachidia, et Merzouga plus loin ; nous vous disons quels trajets nous pouvons assurer et confirmons le prix avant le trajet.",
        },
        {
          q: "Où retrouver le chauffeur à l'aéroport de Fès ?",
          topic: "meeting",
          a: "Nous confirmons le point de rendez-vous sur WhatsApp avant votre atterrissage. Envoyez votre numéro de vol à la réservation et gardez votre téléphone allumé.",
        },
        {
          q: "Puis-je aussi réserver le retour vers l'aéroport ?",
          topic: "return",
          a: "Oui : le trajet Errachidia – aéroport de Fès a sa propre page (bouton « Trajet inverse »), ou demandez les deux trajets dans le même message WhatsApp.",
        },
        {
          q: "Comment réserver ?",
          a: "Envoyez votre trajet sur WhatsApp ou appelez-nous : date, numéro et heure d'arrivée du vol, hôtel ou adresse à Errachidia, passagers, bagages, arrêts souhaités et type de véhicule (berline ou SUV, minivan ou van). Nous confirmons le type de véhicule et le prix avant le trajet.",
        },
      ],
    },
  },

  "errachidia-fez": {
    en: {
      title: "Errachidia to Fes Airport Transfer | Atlas Bay",
      description:
        "Private transfer from Errachidia to Fes-Saïss Airport (FEZ): about 5 to 6 hours via the Ziz gorges and Midelt, pickup at your hotel, time planned from your flight.",
      h1: "Errachidia to Fes airport transfer",
      answer:
        "A private transfer from Errachidia to Fes-Saïss Airport (FEZ) is a car booked in advance for your group only, from your hotel, guesthouse or address to the departures area. Sources put the trip at roughly 336 to 351 km and about 5 to 6 hours of driving, up the Ziz gorges, through Midelt and across the Middle Atlas. Because the drive is long, we plan the departure with you from your flight time. The price depends on the vehicle type; we confirm it before the ride.",
      sections: [
        {
          heading: "Pickup in Errachidia",
          paragraphs: [
            "The driver collects you at the entrance of your hotel, guesthouse or address in Errachidia. For a place on a track outside town, send us the location when you book. Put a phone number in your booking; the driver calls or messages when he arrives.",
          ],
        },
        {
          heading: "Planning around your flight",
          paragraphs: [
            "Enter your flight time when you book. With 5 to 6 hours of driving, stops and the queues at the airport, a same-day trip suits an afternoon or evening flight; for a morning flight, some travelers stop for a night in Midelt or near Fes. We agree the pickup time and any overnight stop with you. Your airline's advice on check-in time comes first.",
            "In winter, snow can close the Col du Zad for a day or more. If snow is forecast, we tell you before the ride, and for a winter flight it can be safer to leave a day earlier.",
          ],
        },
        {
          heading: "Bus or private transfer?",
          paragraphs: [
            "Coaches go from Errachidia to Fes city, not to the airport, so you would still need a taxi or city bus 16 to the terminal. A private transfer goes straight from Errachidia to the airport and stops where you ask: we confirm whether each stop is possible, and any extra cost, before the ride.",
          ],
        },
      ],
      faq: [
        {
          q: "How much is a transfer from Errachidia to Fes airport?",
          topic: "cost",
          a: "The price depends on the vehicle type and your exact address. Send your trip on WhatsApp and we confirm a fixed price before the ride.",
        },
        {
          q: "How long is the drive from Errachidia to Fes airport?",
          a: "Sources put it at roughly 336 to 351 km and about 5 to 6 hours of driving, plus the stops you make and the weather in the Middle Atlas.",
        },
        {
          q: "Can I catch a flight on the same day I leave Errachidia?",
          topic: "meeting",
          a: "Yes for an afternoon or evening flight, given 5 to 6 hours of driving. We agree the pickup time with you when you book, from your flight time, and confirm the pickup point on WhatsApp.",
        },
        {
          q: "Can I book the trip from the airport too?",
          topic: "return",
          a: "Yes: Fes airport to Errachidia has its own page (use the Reverse trip switch), or ask for both trips in the same WhatsApp message.",
        },
        {
          q: "How do I book?",
          a: "Send your trip on WhatsApp or call us: date, flight time, hotel or address in Errachidia, passengers, luggage, the stops you want and the vehicle type you prefer (sedan or SUV, minivan or van). We confirm the vehicle type and the price before the ride.",
        },
      ],
    },
    fr: {
      title: "Transfert Errachidia – aéroport de Fès | Atlas Bay",
      description:
        "Transfert privé d'Errachidia vers l'aéroport Fès-Saïss (FEZ) : environ 5 h à 6 h par les gorges du Ziz et Midelt, prise en charge à l'hôtel, départ selon votre vol.",
      h1: "Transfert d'Errachidia à l'aéroport de Fès",
      answer:
        "Un transfert privé d'Errachidia à l'aéroport Fès-Saïss (FEZ), c'est une voiture réservée à l'avance pour votre seul groupe, de votre hôtel, maison d'hôtes ou adresse jusqu'aux départs. Selon les sources, comptez environ 336 à 351 km et 5 h à 6 h de route, en remontant les gorges du Ziz, par Midelt et à travers le Moyen Atlas. Le trajet étant long, nous organisons le départ avec vous selon l'heure de votre vol. Le prix dépend du type de véhicule ; nous le confirmons avant le trajet.",
      sections: [
        {
          heading: "Prise en charge à Errachidia",
          paragraphs: [
            "Le chauffeur vous prend à l'entrée de votre hôtel, maison d'hôtes ou adresse à Errachidia. Pour un établissement sur une piste hors de la ville, envoyez-nous la localisation à la réservation. Indiquez un numéro de téléphone ; le chauffeur vous appelle ou vous écrit à son arrivée.",
          ],
        },
        {
          heading: "S'organiser selon votre vol",
          paragraphs: [
            "Indiquez l'heure de votre vol à la réservation. Avec 5 h à 6 h de route, les arrêts et les files d'attente à l'aéroport, un trajet le jour même convient à un vol l'après-midi ou le soir ; pour un vol le matin, certains voyageurs passent une nuit à Midelt ou près de Fès. Nous convenons avec vous de l'heure de départ et d'une éventuelle étape. Suivez d'abord les consignes de votre compagnie.",
            "En hiver, la neige peut fermer le col du Zad pendant un jour ou plus. Si de la neige est annoncée, nous vous prévenons avant le trajet ; pour un vol en hiver, partir un jour plus tôt peut être plus sûr.",
          ],
        },
        {
          heading: "Car ou transfert privé ?",
          paragraphs: [
            "Les cars vont d'Errachidia à la ville de Fès, pas à l'aéroport : il faut encore un taxi ou le bus urbain 16 jusqu'au terminal. Un transfert privé va directement d'Errachidia à l'aéroport et s'arrête où vous le demandez : nous confirmons si chaque arrêt est possible, et son coût éventuel, avant le trajet.",
          ],
        },
      ],
      faq: [
        {
          q: "Combien coûte un transfert d'Errachidia à l'aéroport de Fès ?",
          topic: "cost",
          a: "Le prix dépend du type de véhicule et de votre adresse exacte. Envoyez votre trajet sur WhatsApp : nous vous confirmons un prix fixe avant le trajet.",
        },
        {
          q: "Combien de temps d'Errachidia à l'aéroport de Fès ?",
          a: "Selon les sources, environ 336 à 351 km et 5 h à 6 h de route, plus les arrêts et selon la météo dans le Moyen Atlas.",
        },
        {
          q: "Puis-je prendre un vol le jour où je quitte Errachidia ?",
          topic: "meeting",
          a: "Oui pour un vol l'après-midi ou le soir, avec 5 h à 6 h de route. Nous fixons l'heure de prise en charge avec vous à la réservation, selon l'heure de votre vol, et confirmons le lieu sur WhatsApp.",
        },
        {
          q: "Puis-je aussi réserver le trajet depuis l'aéroport ?",
          topic: "return",
          a: "Oui : le trajet aéroport de Fès – Errachidia a sa propre page (bouton « Trajet inverse »), ou demandez les deux trajets dans le même message WhatsApp.",
        },
        {
          q: "Comment réserver ?",
          a: "Envoyez votre trajet sur WhatsApp ou appelez-nous : date, heure du vol, hôtel ou adresse à Errachidia, passagers, bagages, arrêts souhaités et type de véhicule (berline ou SUV, minivan ou van). Nous confirmons le type de véhicule et le prix avant le trajet.",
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
        "Casablanca Mohammed V Airport (CMN) is about 30 km south of Casablanca, according to the airport operator ONDA, and Marrakech is a long road trip further south. A private transfer collects you at the airport and drives you by motorway straight to your hotel, or to the nearest car-accessible point for a medina riad. Sources put the drive at roughly 220 to 250 km and around two and a half to three hours. There is no direct train from the airport to Marrakech. Prices are per vehicle; we confirm the price before the ride.",
      sections: [
        {
          heading: "A long-distance road transfer",
          paragraphs: [
            "The route follows the toll motorway south from the airport to Marrakech. Journey time depends on traffic and on where you stay in Marrakech; we give you the expected time when you book. We tell you whether motorway tolls are included when we confirm the price.",
            "If you want a stop on the way, ask when you book. We confirm whether a stop is possible, and any extra cost, before the ride.",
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
          a: "The price depends on the vehicle type and your exact address. Send your trip on WhatsApp and we confirm a fixed price before the ride.",
        },
        {
          q: "How long is the drive from Casablanca airport to Marrakech?",
          a: "Around two and a half to three hours by motorway, depending on traffic and your address in Marrakech. We give you the expected time when you book.",
        },
        {
          q: "Is there a direct train from Casablanca airport to Marrakech?",
          a: "No. You take the airport train into Casablanca and change for Marrakech. Timetables changed in 2026 because of rail works; check ONCF for current times.",
        },
        {
          q: "Where do I meet the driver at Casablanca airport?",
          topic: "meeting",
          a: "You come out into the public arrivals area after baggage claim. We confirm the exact meeting point and the driver's contact on WhatsApp when you book.",
        },
        {
          q: "What happens if my flight is delayed?",
          topic: "delay",
          a: "Send your flight number when you book so we can follow your arrival. Ask us about waiting time and delays when you book; we confirm them with your booking.",
        },
        {
          q: "How do I book?",
          a: "Send your trip on WhatsApp or call us: date, time, flight number, address, number of passengers, luggage and the vehicle type you want (sedan or SUV, minivan or van). We confirm the vehicle type and the price before the ride.",
        },
      ],
    },
    fr: {
      title: "Transfert aéroport Casablanca – Marrakech : taxi privé",
      description:
        "Transfert privé de l'aéroport Mohammed V de Casablanca (CMN) à votre hôtel ou riad à Marrakech : autoroute, sans changement de train, prix par véhicule.",
      h1: "Transfert de l'aéroport de Casablanca à Marrakech",
      answer:
        "Selon l'ONDA, l'aéroport Mohammed V (CMN) se trouve à environ 30 km au sud de Casablanca, et Marrakech est à plusieurs heures de route plus au sud. Le transfert privé vous prend en charge à l'aéroport et vous conduit par l'autoroute jusqu'à votre hôtel, ou au point accessible le plus proche pour un riad de la médina. Les sources indiquent environ 220 à 250 km, soit deux heures et demie à trois heures. Il n'y a pas de train direct de l'aéroport à Marrakech. Le prix est par véhicule ; nous vous le confirmons avant le trajet.",
      sections: [
        {
          heading: "Un transfert routier longue distance",
          paragraphs: [
            "Le trajet suit l'autoroute à péage vers le sud jusqu'à Marrakech. La durée dépend de la circulation et de votre adresse à Marrakech ; nous vous indiquons la durée prévue à la réservation. Nous vous précisons si les péages sont inclus en confirmant le prix.",
            "Si vous souhaitez une pause en route, demandez-le à la réservation. Nous vous confirmons avant le trajet si l'arrêt est possible, et à quel prix.",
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
          a: "Le prix dépend du type de véhicule et de votre adresse exacte. Envoyez votre trajet sur WhatsApp : nous vous confirmons un prix fixe avant le trajet.",
        },
        {
          q: "Combien de temps de l'aéroport de Casablanca à Marrakech ?",
          a: "Environ deux heures et demie à trois heures par l'autoroute, selon la circulation et votre adresse à Marrakech. Nous vous indiquons la durée prévue à la réservation.",
        },
        {
          q: "Y a-t-il un train direct de l'aéroport de Casablanca à Marrakech ?",
          a: "Non. Il faut prendre la navette ferroviaire jusqu'à Casablanca puis changer pour Marrakech. Les horaires ont changé en 2026 à cause des travaux : vérifiez sur le site de l'ONCF.",
        },
        {
          q: "Où retrouver le chauffeur à l'aéroport de Casablanca ?",
          topic: "meeting",
          a: "Vous sortez dans la zone publique des arrivées après les bagages. Nous vous confirmons le point de rencontre exact et le contact du chauffeur sur WhatsApp à la réservation.",
        },
        {
          q: "Que se passe-t-il si mon vol est en retard ?",
          topic: "delay",
          a: "Envoyez votre numéro de vol à la réservation pour que nous puissions suivre votre arrivée. Interrogez-nous sur le temps d'attente en cas de retard : nous le confirmons avec votre réservation.",
        },
        {
          q: "Comment réserver ?",
          a: "Envoyez votre trajet sur WhatsApp ou appelez-nous : date, heure, numéro de vol, adresse, nombre de passagers, bagages et type de véhicule souhaité (berline ou SUV, minivan ou van). Nous vous confirmons le type de véhicule et le prix avant le trajet.",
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
        "A private transfer from Marrakech to Casablanca Mohammed V Airport (CMN) is a car booked in advance for your group only. The driver collects you at your hotel, or at the nearest car-accessible point for a medina riad, and drives north by motorway to the airport, which lies about 30 km south of Casablanca according to ONDA. Sources put the drive at roughly two and a half to three hours, so choose a pickup time with a wide margin before your flight. Prices are per vehicle; we confirm the price before the ride.",
      sections: [
        {
          heading: "Choosing your pickup time",
          paragraphs: [
            "Add the motorway drive, possible traffic and the time your airline asks for check-in; most travelers plan to reach the airport two to three hours before an international departure. We confirm the pickup time with your booking.",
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
          a: "The price depends on the vehicle type and your exact address. Send your trip on WhatsApp and we confirm a fixed price before the ride.",
        },
        {
          q: "How early should I leave Marrakech for a flight from Casablanca?",
          topic: "meeting",
          a: "Count roughly two and a half to three hours of driving, plus your airline's check-in time and a margin for traffic. You give your flight time when you book, and we confirm the pickup time and the exact pickup point on WhatsApp.",
        },
        {
          q: "Is there a direct train from Marrakech to Casablanca airport?",
          a: "No. You change in Casablanca for the airport train. Check ONCF for current times, as timetables changed in 2026.",
        },
        {
          q: "Can I book the trip from the airport too?",
          topic: "return",
          a: "The arrival trip has its own page (use the Reverse trip switch). To book both legs, ask for both trips in the same message.",
        },
        {
          q: "How do I book?",
          a: "Send your trip on WhatsApp or call us: date, time, flight number, address, number of passengers, luggage and the vehicle type you want (sedan or SUV, minivan or van). We confirm the vehicle type and the price before the ride.",
        },
      ],
    },
    fr: {
      title: "Taxi Marrakech – aéroport de Casablanca : transfert privé | Atlas Bay",
      description:
        "Transfert privé de votre hôtel ou riad à Marrakech vers l'aéroport Mohammed V de Casablanca (CMN) : heure de départ, autoroute, prise en charge en médina.",
      h1: "Transfert de Marrakech à l'aéroport de Casablanca",
      answer:
        "Un transfert privé de Marrakech vers l'aéroport Mohammed V de Casablanca (CMN), c'est une voiture réservée à l'avance pour votre seul groupe. Le chauffeur vous prend à votre hôtel, ou au point accessible le plus proche pour un riad de la médina, et remonte l'autoroute jusqu'à l'aéroport, situé à environ 30 km au sud de Casablanca selon l'ONDA. Les sources indiquent deux heures et demie à trois heures de route : choisissez une heure de départ avec une large marge avant votre vol. Le prix est par véhicule ; nous vous le confirmons avant le trajet.",
      sections: [
        {
          heading: "Choisir l'heure de départ",
          paragraphs: [
            "Additionnez la route, la circulation possible et le délai d'enregistrement de votre compagnie ; pour un vol international, on prévoit souvent d'arriver deux à trois heures avant le départ. Nous confirmons l'heure de prise en charge avec la réservation.",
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
          a: "Le prix dépend du type de véhicule et de votre adresse exacte. Envoyez votre trajet sur WhatsApp : nous vous confirmons un prix fixe avant le trajet.",
        },
        {
          q: "À quelle heure partir de Marrakech pour un vol à Casablanca ?",
          topic: "meeting",
          a: "Comptez environ deux heures et demie à trois heures de route, plus le délai d'enregistrement de votre compagnie et une marge pour la circulation. Vous nous donnez l'heure de votre vol à la réservation, et nous vous confirmons sur WhatsApp l'heure et le lieu exact de prise en charge.",
        },
        {
          q: "Y a-t-il un train direct de Marrakech à l'aéroport de Casablanca ?",
          a: "Non. Il faut changer à Casablanca pour la navette de l'aéroport. Vérifiez les horaires sur le site de l'ONCF : ils ont changé en 2026.",
        },
        {
          q: "Puis-je aussi réserver le trajet depuis l'aéroport ?",
          topic: "return",
          a: "Le trajet d'arrivée a sa propre page (bouton « Trajet inverse »). Pour réserver les deux trajets, demandez-les dans le même message.",
        },
        {
          q: "Comment réserver ?",
          a: "Envoyez votre trajet sur WhatsApp ou appelez-nous : date, heure, numéro de vol, adresse, nombre de passagers, bagages et type de véhicule souhaité (berline ou SUV, minivan ou van). Nous vous confirmons le type de véhicule et le prix avant le trajet.",
        },
      ],
    },
  },
};
