import type { Localized } from "@/types";
import type { Section } from "@/content/routes";

export interface StaticContent {
  title: string;
  description: string;
  h1: string;
  intro: string;
  sections: Section[];
  /** Draft pages show a visible "draft" notice. */
  draft?: boolean;
}

export interface HomeContent {
  title: string;
  description: string;
  h1: string;
  lead: string;
  citiesTitle: string;
  agadirBlurb: string;
  marrakechBlurb: string;
  howTitle: string;
  howSteps: { title: string; body: string }[];
  trustTitle: string;
  trustPoints: string[];
}

export const HOME: Localized<HomeContent> = {
  en: {
    title: "Morocco Airport Transfers: Agadir, Marrakech & more | AtlasTaxiTransfers",
    description:
      "Private airport transfers with our own drivers from Agadir, Marrakech, Casablanca, Rabat, Tangier and Fes airports: hotels, riads, surf towns. Book on WhatsApp, 24/7.",
    h1: "Private taxi and airport transfers in Morocco",
    lead: "From the airport to your hotel, or from one town to another, with your own car and driver. Choose your pickup and drop-off, then book on WhatsApp or by phone. Bases near the airports of Agadir, Marrakech, Casablanca, Rabat, Tangier and Fes.",
    citiesTitle: "Choose your airport",
    agadirBlurb:
      "Al Massira Airport (AGA), about 25 km from the city. Transfers to Agadir hotels and to the surf coast at Taghazout.",
    marrakechBlurb:
      "Menara Airport (RAK), close to the city. Transfers to hotels and medina riads, including the walk on pedestrian lanes.",
    howTitle: "How it works",
    howSteps: [
      {
        title: "Choose A and B",
        body: "Type your pickup and drop-off: an airport, a town or your hotel. Add the date, time and passengers.",
      },
      {
        title: "Send it on WhatsApp",
        body: "“Book on WhatsApp” opens a message with your trip already written. Add your exact address, flight and luggage, and send it. Or call us.",
      },
      {
        title: "We confirm, our driver meets you",
        body: "We confirm the vehicle type, the price and the meeting point before the ride. One of our drivers takes you door to door.",
      },
    ],
    trustTitle: "What we promise",
    trustPoints: [
      "A price confirmed before the ride, for the vehicle type you book.",
      "Our own drivers, 24 hours a day, 7 days a week.",
      "Clear information on every page: we never publish a price or a policy we have not confirmed.",
    ],
  },
  fr: {
    title: "Transferts aéroport au Maroc : Agadir, Marrakech… | AtlasTaxiTransfers",
    description:
      "Transferts aéroport privés avec nos chauffeurs depuis Agadir, Marrakech, Casablanca, Rabat, Tanger et Fès : hôtels, riads, spots de surf. Réservation WhatsApp 24h/24.",
    h1: "Taxi privé et transferts aéroport au Maroc",
    lead: "De l'aéroport à votre hôtel, ou d'une ville à l'autre, avec votre voiture et votre chauffeur. Choisissez le départ et l'arrivée, puis réservez sur WhatsApp ou par téléphone. Bases près des aéroports d'Agadir, Marrakech, Casablanca, Rabat, Tanger et Fès.",
    citiesTitle: "Choisissez votre aéroport",
    agadirBlurb:
      "Aéroport Al Massira (AGA), à environ 25 km de la ville. Transferts vers les hôtels d'Agadir et la côte surf de Taghazout.",
    marrakechBlurb:
      "Aéroport Menara (RAK), proche de la ville. Transferts vers les hôtels et les riads de la médina, y compris l'accès à pied par les ruelles.",
    howTitle: "Comment ça marche",
    howSteps: [
      {
        title: "Choisissez A et B",
        body: "Indiquez le départ et l'arrivée : un aéroport, une ville ou votre hôtel. Ajoutez la date, l'heure et le nombre de passagers.",
      },
      {
        title: "Envoyez-le sur WhatsApp",
        body: "« Réserver sur WhatsApp » ouvre un message avec votre trajet déjà écrit. Ajoutez l'adresse exacte, le vol et les bagages, puis envoyez. Ou appelez-nous.",
      },
      {
        title: "Nous confirmons, notre chauffeur vous attend",
        body: "Nous confirmons le type de véhicule, le prix et le point de rencontre avant le trajet. L'un de nos chauffeurs vous conduit de porte à porte.",
      },
    ],
    trustTitle: "Nos engagements",
    trustPoints: [
      "Un prix confirmé avant le trajet, pour le type de véhicule réservé.",
      "Nos propres chauffeurs, 24h/24 et 7j/7.",
      "Des informations claires : nous ne publions jamais un prix ou une règle que nous n'avons pas confirmés.",
    ],
  },
};

export const STATIC_PAGES: Record<"driver" | "about" | "how" | "contact" | "privacy" | "legal" | "flights", Localized<StaticContent>> = {
  driver: {
    en: {
      title: "Private Driver Between Towns in Morocco | AtlasTaxiTransfers",
      description:
        "Private driver from one Moroccan town to another: Taghazout to Essaouira, Chefchaouen to Akchour, Meknes to Ifrane and more. Book on WhatsApp, price confirmed first.",
      h1: "Private driver between towns",
      intro:
        "Not going to an airport? Our drivers also take you from one town to another in Morocco, in a car booked for your group only. Type the two towns below and send your trip on WhatsApp: we confirm whether we can do it, the vehicle type and the price before the ride.",
      sections: [
        {
          heading: "Where we drive",
          paragraphs: [
            "Our drivers are based near the airports of Agadir, Marrakech, Casablanca, Rabat, Tangier and Fes, so trips around those regions are the easiest for us: along the surf coast north of Agadir, between Marrakech and the Atlantic coast, around Tangier and the Rif, and between Fes, Meknes and the Middle Atlas.",
            "For a trip that starts far from our bases, send it anyway: we tell you honestly whether we can do it before you commit.",
          ],
        },
        {
          heading: "Trips travelers ask for",
          paragraphs: ["Some of the town-to-town trips travelers look for most:"],
          list: [
            "between the surf towns: Taghazout or Tamraght to Imsouane, Taghazout to Essaouira, Essaouira to Imsouane;",
            "from Marrakech to Essaouira, or back;",
            "in the north: Tangier to Asilah, Asilah or Tetouan to Chefchaouen, Tetouan to Martil;",
            "day trips such as Chefchaouen to Akchour: tell us if the driver should wait and bring you back, and we confirm whether that is possible and the price;",
            "between Fes, Meknes, Ifrane and Chefchaouen.",
          ],
        },
        {
          heading: "Private driver or grand taxi?",
          paragraphs: [
            "Shared grand taxis and coaches cost less per seat, and they work well if you travel light. A shared grand taxi usually leaves when it is full, from its own taxi stand, and you share the car with other passengers.",
            "A private driver picks you up at your door at the time you choose, takes only your group and luggage, and drops you at your next hotel or riad, or at the nearest point a car can reach.",
          ],
        },
        {
          heading: "How booking works",
          paragraphs: [
            "Send the two towns, the date and time, the exact pickup and drop-off addresses, the number of passengers and the luggage. Say whether you want a one-way trip or a return with the driver waiting.",
            "You book a vehicle type: sedan or SUV, minivan or van. We confirm the vehicle type and the price before the ride, and we tell you whether tolls are included if the trip uses a motorway. If you want to stop on the way, ask: we confirm whether each stop is possible, and any extra cost.",
          ],
        },
      ],
    },
    fr: {
      title: "Chauffeur privé entre villes au Maroc | AtlasTaxiTransfers",
      description:
        "Chauffeur privé d'une ville à l'autre au Maroc : Taghazout–Essaouira, Chefchaouen–Akchour, Meknès–Ifrane et plus. Réservation WhatsApp, prix confirmé avant le trajet.",
      h1: "Chauffeur privé entre deux villes",
      intro:
        "Vous n'allez pas à l'aéroport ? Nos chauffeurs vous conduisent aussi d'une ville à l'autre au Maroc, dans une voiture réservée pour votre seul groupe. Indiquez les deux villes ci-dessous et envoyez votre trajet sur WhatsApp : nous confirmons si le trajet est possible, le type de véhicule et le prix avant le départ.",
      sections: [
        {
          heading: "Où nous roulons",
          paragraphs: [
            "Nos chauffeurs sont basés près des aéroports d'Agadir, Marrakech, Casablanca, Rabat, Tanger et Fès : les trajets autour de ces régions sont les plus simples pour nous, le long de la côte surf au nord d'Agadir, entre Marrakech et la côte atlantique, autour de Tanger et du Rif, et entre Fès, Meknès et le Moyen Atlas.",
            "Pour un trajet qui part loin de nos bases, envoyez-le quand même : nous vous disons franchement si nous pouvons le faire avant que vous vous engagiez.",
          ],
        },
        {
          heading: "Les trajets les plus demandés",
          paragraphs: ["Quelques trajets de ville à ville que les voyageurs recherchent le plus :"],
          list: [
            "entre les villages de surf : Taghazout ou Tamraght vers Imsouane, Taghazout vers Essaouira, Essaouira vers Imsouane ;",
            "de Marrakech à Essaouira, ou retour ;",
            "dans le Nord : Tanger vers Asilah, Asilah ou Tétouan vers Chefchaouen, Tétouan vers Martil ;",
            "les excursions comme Chefchaouen–Akchour : dites-nous si le chauffeur doit attendre et vous ramener, nous confirmons si c'est possible et le prix ;",
            "entre Fès, Meknès, Ifrane et Chefchaouen.",
          ],
        },
        {
          heading: "Chauffeur privé ou grand taxi ?",
          paragraphs: [
            "Les grands taxis collectifs et les cars coûtent moins cher par place, et conviennent si vous voyagez léger. Un grand taxi collectif part en général quand il est plein, depuis sa station, et vous partagez la voiture avec d'autres passagers.",
            "Un chauffeur privé vient vous chercher à votre porte à l'heure choisie, ne transporte que votre groupe et vos bagages, et vous dépose à votre prochain hôtel ou riad, ou au point le plus proche accessible en voiture.",
          ],
        },
        {
          heading: "Comment réserver",
          paragraphs: [
            "Envoyez les deux villes, la date et l'heure, les adresses exactes de départ et d'arrivée, le nombre de passagers et les bagages. Précisez s'il s'agit d'un aller simple ou d'un aller-retour avec attente du chauffeur.",
            "Vous réservez un type de véhicule : berline ou SUV, minivan ou van. Nous confirmons le type de véhicule et le prix avant le trajet, et nous vous disons si les péages sont inclus quand le trajet passe par l'autoroute. Si vous voulez vous arrêter en chemin, demandez-le : nous confirmons si chaque arrêt est possible, et son coût éventuel.",
          ],
        },
      ],
    },
  },
  about: {
    en: {
      title: "About AtlasTaxiTransfers | Private Airport Transfers in Morocco",
      description:
        "AtlasTaxiTransfers is a tourist-transport company with bases near the airports of Agadir, Marrakech, Casablanca, Rabat, Tangier and Fes. Our drivers, our vehicles.",
      h1: "About AtlasTaxiTransfers",
      intro:
        "AtlasTaxiTransfers is a tourist-transport company. We run private transfers with our own drivers from bases near the airports of Agadir, Marrakech, Casablanca, Rabat, Tangier and Fes, 24 hours a day.",
      sections: [
        {
          heading: "What we do",
          paragraphs: [
            "Airport transfers to and from hotels, riads, apartments and surf towns, and trips between cities. Most of our travelers land in Agadir, Marrakech and Casablanca.",
            "We publish one clear page per route, in English and French. Each page explains where you meet the driver, how the drop-off works at your hotel, riad or surf camp, and what to tell us when you book.",
          ],
        },
        {
          heading: "Our vehicles",
          paragraphs: [
            "Three vehicle types: sedan or SUV (the most requested), minivan, and van for groups. You book the type, not the model: the model depends on which of our drivers is available.",
          ],
        },
        {
          heading: "Why travelers book with us",
          paragraphs: ["Travelers choose a pre-booked transfer with us for:"],
          list: [
            "a price confirmed before the ride, often cheaper than ride-hailing apps for the same trip;",
            "a driver who knows the airport and the drop-off at your hotel or riad;",
            "one vehicle for your whole group and luggage.",
          ],
        },
      ],
    },
    fr: {
      title: "À propos d'AtlasTaxiTransfers | Transferts aéroport au Maroc",
      description:
        "AtlasTaxiTransfers est une société de transport touristique installée près des aéroports d'Agadir, Marrakech, Casablanca, Rabat, Tanger et Fès. Nos chauffeurs, nos véhicules.",
      h1: "À propos d'AtlasTaxiTransfers",
      intro:
        "AtlasTaxiTransfers est une société de transport touristique. Nous assurons des transferts privés avec nos propres chauffeurs, depuis nos bases près des aéroports d'Agadir, Marrakech, Casablanca, Rabat, Tanger et Fès, 24h/24.",
      sections: [
        {
          heading: "Ce que nous faisons",
          paragraphs: [
            "Des transferts entre l'aéroport et votre hôtel, riad, appartement ou spot de surf, et des trajets entre villes. La plupart de nos voyageurs arrivent à Agadir, Marrakech et Casablanca.",
            "Nous publions une page claire par trajet, en français et en anglais. Chaque page explique où retrouver le chauffeur, comment se passe la dépose à l'hôtel, au riad ou au surf camp, et ce qu'il faut nous indiquer à la réservation.",
          ],
        },
        {
          heading: "Nos véhicules",
          paragraphs: [
            "Trois types de véhicules : berline ou SUV (le plus demandé), minivan, et van pour les groupes. Vous réservez le type, pas le modèle : le modèle dépend du chauffeur disponible.",
          ],
        },
        {
          heading: "Pourquoi les voyageurs nous choisissent",
          paragraphs: ["Les voyageurs réservent leur transfert avec nous pour :"],
          list: [
            "un prix confirmé avant le trajet, souvent moins cher qu'une application de VTC pour le même trajet ;",
            "un chauffeur qui connaît l'aéroport et l'accès à votre hôtel ou riad ;",
            "un seul véhicule pour tout le groupe et les bagages.",
          ],
        },
      ],
    },
  },
  how: {
    en: {
      title: "How Booking Works | AtlasTaxiTransfers",
      description:
        "How to book a private airport transfer with AtlasTaxiTransfers: send your trip on WhatsApp or call, we confirm the vehicle type, price and meeting point.",
      h1: "How booking works",
      intro: "You book directly with AtlasTaxiTransfers, on WhatsApp or by phone. Here is what happens at each step.",
      sections: [
        {
          heading: "1. Send us your trip",
          paragraphs: [
            "On any route page, “Book on WhatsApp” opens a message with the trip already filled in. Add the date and time, your flight number, the address, the number of passengers, your luggage and the vehicle type you prefer. You can also call us.",
          ],
        },
        {
          heading: "2. We confirm before the ride",
          paragraphs: [
            "We reply with the vehicle type, the price and the meeting point. Nothing is booked until we have confirmed it with you. Ask for the return trip in the same message if you need it.",
          ],
        },
        {
          heading: "3. Our driver meets you",
          paragraphs: [
            "One of our drivers collects you at the airport or at your address and takes you to your destination. If your plans change, message us on WhatsApp.",
          ],
        },
        {
          heading: "What this website records",
          paragraphs: [
            "The website has no booking form. When you click a WhatsApp or call button, we count the click with the page and route, without any personal data. What you write to us on WhatsApp stays in that conversation.",
          ],
        },
      ],
    },
    fr: {
      title: "Comment fonctionne la réservation | AtlasTaxiTransfers",
      description:
        "Comment réserver un transfert aéroport privé avec AtlasTaxiTransfers : envoyez votre trajet sur WhatsApp ou appelez, nous confirmons véhicule, prix et rendez-vous.",
      h1: "Comment fonctionne la réservation",
      intro:
        "Vous réservez directement avec AtlasTaxiTransfers, sur WhatsApp ou par téléphone. Voici ce qui se passe à chaque étape.",
      sections: [
        {
          heading: "1. Envoyez-nous votre trajet",
          paragraphs: [
            "Sur chaque page trajet, « Réserver sur WhatsApp » ouvre un message avec le trajet déjà rempli. Ajoutez la date et l'heure, votre numéro de vol, l'adresse, le nombre de passagers, vos bagages et le type de véhicule souhaité. Vous pouvez aussi nous appeler.",
          ],
        },
        {
          heading: "2. Nous confirmons avant le trajet",
          paragraphs: [
            "Nous vous répondons avec le type de véhicule, le prix et le point de rencontre. Rien n'est réservé tant que nous ne l'avons pas confirmé avec vous. Demandez le retour dans le même message si besoin.",
          ],
        },
        {
          heading: "3. Notre chauffeur vous attend",
          paragraphs: [
            "L'un de nos chauffeurs vous prend en charge à l'aéroport ou à votre adresse et vous conduit à destination. Si vos plans changent, écrivez-nous sur WhatsApp.",
          ],
        },
        {
          heading: "Ce que le site enregistre",
          paragraphs: [
            "Le site n'a pas de formulaire de réservation. Quand vous cliquez sur un bouton WhatsApp ou d'appel, nous comptons le clic avec la page et le trajet, sans donnée personnelle. Ce que vous nous écrivez sur WhatsApp reste dans cette conversation.",
          ],
        },
      ],
    },
  },
  contact: {
    en: {
      title: "Contact AtlasTaxiTransfers",
      description:
        "Contact AtlasTaxiTransfers 24/7 by phone or WhatsApp to book or change an airport transfer in Agadir, Marrakech, Casablanca, Rabat or Tangier.",
      h1: "Contact",
      intro:
        "To book, change or ask about a transfer, call us or write on WhatsApp. We answer 24 hours a day, 7 days a week.",
      sections: [
        {
          heading: "Phone and WhatsApp",
          paragraphs: ["06 88 84 41 48 (from abroad: +212 6 88 84 41 48)."],
        },
        {
          heading: "Agadir base",
          paragraphs: ["Bloc G1 B5 Dakhla, Agadir 80000, Morocco, next to Agadir Al Massira Airport."],
        },
      ],
    },
    fr: {
      title: "Contacter AtlasTaxiTransfers",
      description:
        "Contactez AtlasTaxiTransfers 24h/24 par téléphone ou WhatsApp pour réserver ou modifier un transfert aéroport à Agadir, Marrakech, Casablanca, Rabat ou Tanger.",
      h1: "Contact",
      intro:
        "Pour réserver, modifier ou poser une question sur un transfert, appelez-nous ou écrivez-nous sur WhatsApp. Nous répondons 24h/24 et 7j/7.",
      sections: [
        {
          heading: "Téléphone et WhatsApp",
          paragraphs: ["06 88 84 41 48 (depuis l'étranger : +212 6 88 84 41 48)."],
        },
        {
          heading: "Base d'Agadir",
          paragraphs: ["Bloc G1 B5 Dakhla, Agadir 80000, Maroc, à côté de l'aéroport Agadir Al Massira."],
        },
      ],
    },
  },
  privacy: {
    en: {
      title: "Privacy Policy (Draft) | AtlasTaxiTransfers",
      description: "Draft privacy policy for AtlasTaxiTransfers: what data the site handles and what it does not.",
      h1: "Privacy policy (draft)",
      draft: true,
      intro:
        "DRAFT — to be completed with the legal entity, address and final analytics choice before launch, and reviewed by a qualified person.",
      sections: [
        {
          heading: "What the website does not collect",
          paragraphs: [
            "This site has no booking form, account or payment page. It does not ask for your name, email, phone, flight or payment details. When you book, you send those details to us yourself on WhatsApp or by phone, and we use them only to organise your transfer.",
          ],
        },
        {
          heading: "Booking clicks",
          paragraphs: [
            "When you click a WhatsApp or call button, we count the click with the page, language, route and button position. It contains no personal data.",
          ],
        },
        {
          heading: "Analytics",
          paragraphs: [
            "[To confirm] If enabled, we use a cookieless analytics tool that counts page views and booking clicks without personal identifiers.",
          ],
        },
        {
          heading: "Hosting and server logs",
          paragraphs: ["[To complete] Hosting provider, server log retention period and data controller details."],
        },
      ],
    },
    fr: {
      title: "Politique de confidentialité (brouillon) | AtlasTaxiTransfers",
      description: "Projet de politique de confidentialité d'AtlasTaxiTransfers : les données traitées par le site, et celles qu'il ne traite pas.",
      h1: "Politique de confidentialité (brouillon)",
      draft: true,
      intro:
        "BROUILLON — à compléter avec l'entité juridique, l'adresse et le choix définitif de l'outil de mesure avant le lancement, puis à faire relire par une personne qualifiée.",
      sections: [
        {
          heading: "Ce que le site ne collecte pas",
          paragraphs: [
            "Ce site n'a ni formulaire de réservation, ni compte, ni page de paiement. Il ne demande ni nom, ni e-mail, ni téléphone, ni vol, ni données bancaires. Pour réserver, vous nous envoyez vous-même ces informations sur WhatsApp ou par téléphone, et nous les utilisons uniquement pour organiser votre transfert.",
          ],
        },
        {
          heading: "Clics de réservation",
          paragraphs: [
            "Quand vous cliquez sur un bouton WhatsApp ou d'appel, nous comptons le clic avec la page, la langue, le trajet et l'emplacement du bouton. Il ne contient aucune donnée personnelle.",
          ],
        },
        {
          heading: "Mesure d'audience",
          paragraphs: [
            "[À confirmer] Si elle est activée, nous utilisons une mesure d'audience sans cookie qui compte les pages vues et les clics de réservation, sans identifiant personnel.",
          ],
        },
        {
          heading: "Hébergement et journaux serveur",
          paragraphs: ["[À compléter] Hébergeur, durée de conservation des journaux et coordonnées du responsable de traitement."],
        },
      ],
    },
  },
  legal: {
    en: {
      title: "Legal Notice (Draft) | AtlasTaxiTransfers",
      description: "Draft legal notice for AtlasTaxiTransfers, a tourist-transport company for airport transfers in Morocco.",
      h1: "Legal notice (draft)",
      draft: true,
      intro: "DRAFT — the company details below must be completed and checked before the site goes live.",
      sections: [
        {
          heading: "Publisher",
          paragraphs: [
            "[To complete] Legal name, legal form, registered address, registration number, tourist-transport licence, publication director.",
          ],
        },
        {
          heading: "Hosting",
          paragraphs: ["[To complete] Hosting provider name and address."],
        },
        {
          heading: "Nature of the service",
          paragraphs: [
            "AtlasTaxiTransfers is a tourist-transport company. It operates private transfers with its own drivers from bases near the airports of Agadir, Marrakech, Casablanca, Rabat, Tangier and Fes.",
          ],
        },
      ],
    },
    fr: {
      title: "Mentions légales (brouillon) | AtlasTaxiTransfers",
      description: "Projet de mentions légales d'AtlasTaxiTransfers, société de transport touristique pour les transferts aéroport au Maroc.",
      h1: "Mentions légales (brouillon)",
      draft: true,
      intro: "BROUILLON — les informations sur la société ci-dessous doivent être complétées et vérifiées avant la mise en ligne.",
      sections: [
        {
          heading: "Éditeur",
          paragraphs: [
            "[À compléter] Raison sociale, forme juridique, adresse du siège, numéro d'immatriculation, autorisation de transport touristique, directeur de la publication.",
          ],
        },
        {
          heading: "Hébergement",
          paragraphs: ["[À compléter] Nom et adresse de l'hébergeur."],
        },
        {
          heading: "Nature du service",
          paragraphs: [
            "AtlasTaxiTransfers est une société de transport touristique. Elle assure des transferts privés avec ses propres chauffeurs, depuis ses bases près des aéroports d'Agadir, Marrakech, Casablanca, Rabat, Tanger et Fès.",
          ],
        },
      ],
    },
  },
  flights: {
    en: {
      title: "Morocco Airports Live Arrivals & Departures | AtlasTaxiTransfers",
      description:
        "Live arrivals and departures of Agadir, Marrakech, Casablanca, Rabat, Tangier, Fes and every Moroccan airport, then book your private transfer on WhatsApp 24/7.",
      h1: "Morocco airports: live arrivals and departures",
      intro:
        "Choose an airport to see its flights of the day, updated live. Landing soon? Book your private transfer: your driver takes you from the airport to your hotel, riad or address.",
      sections: [
        {
          heading: "How to read the board",
          paragraphs: [
            "Switch between Arrivals and Departures at the top of the board. Each line shows the scheduled time, the city, the flight number and the status. Times can change: always check with your airline before you travel.",
          ],
        },
        {
          heading: "Arriving in Morocco? Book your transfer",
          paragraphs: [
            "Send us your flight number on WhatsApp or by phone with your drop-off address and the number of passengers. We confirm the vehicle and the price before the ride. Our drivers start from bases near the airports of Agadir, Marrakech, Casablanca, Rabat, Tangier and Fes.",
          ],
        },
        {
          heading: "Where the flight times come from",
          paragraphs: [
            "The boards are a free service of Avionio.com, shown inside this page. AtlasTaxiTransfers does not publish or change these times.",
          ],
        },
      ],
    },
    fr: {
      title: "Aéroports du Maroc : arrivées et départs en direct | AtlasTaxiTransfers",
      description:
        "Arrivées et départs en direct des aéroports d'Agadir, Marrakech, Casablanca, Rabat, Tanger, Fès et de tout le Maroc, puis réservez votre transfert privé sur WhatsApp 24h/24.",
      h1: "Aéroports du Maroc : arrivées et départs en direct",
      intro:
        "Choisissez un aéroport pour voir ses vols du jour, mis à jour en direct. Vous atterrissez bientôt ? Réservez votre transfert privé : votre chauffeur vous conduit de l'aéroport à votre hôtel, riad ou adresse.",
      sections: [
        {
          heading: "Comment lire le tableau",
          paragraphs: [
            "Passez des Arrivées aux Départs en haut du tableau. Chaque ligne indique l'heure prévue, la ville, le numéro de vol et le statut. Les horaires peuvent changer : vérifiez toujours auprès de votre compagnie avant de partir.",
          ],
        },
        {
          heading: "Vous arrivez au Maroc ? Réservez votre transfert",
          paragraphs: [
            "Envoyez-nous votre numéro de vol sur WhatsApp ou par téléphone avec votre adresse d'arrivée et le nombre de passagers. Nous confirmons le véhicule et le prix avant le trajet. Nos chauffeurs partent de bases proches des aéroports d'Agadir, Marrakech, Casablanca, Rabat, Tanger et Fès.",
          ],
        },
        {
          heading: "D'où viennent les horaires",
          paragraphs: [
            "Les tableaux sont un service gratuit d'Avionio.com, affiché dans cette page. AtlasTaxiTransfers ne publie ni ne modifie ces horaires.",
          ],
        },
      ],
    },
  },
};
