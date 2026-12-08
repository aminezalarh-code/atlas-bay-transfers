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
