import type { Locale } from "@/types";

const en = {
  langName: "English",
  switchTo: "Français",
  switchLabel: "Lire cette page en français",
  skip: "Skip to content",
  nav: {
    home: "Home",
    agadir: "Agadir airport",
    marrakech: "Marrakech airport",
    how: "How booking works",
    driver: "Private driver between towns",
    about: "About",
    contact: "Contact",
    privacy: "Privacy (draft)",
    legal: "Legal notice (draft)",
    menu: "Main menu",
    breadcrumb: "Breadcrumb",
  },
  selector: {
    title: "Find your transfer",
    airport: "Airport",
    destination: "Hotel area or town",
    go: "See transfer details",
    shortcuts: "Quick links",
    direction: "Direction",
    fromAirport: "From the airport",
    toAirport: "To the airport",
    reverse: "Reverse trip",
    allAirports: "All airports",
    notOpenShort: "not open yet",
    notOpen: "This trip is not open for booking yet. Call or message us on WhatsApp: we tell you what we can arrange.",
  },
  booking: {
    cta: "Check price and book",
    ctaLiveQuote: "See the price with our partner",
    ctaNote: "Opens the partner's booking page. You enter dates, passengers and luggage there.",
    perVehicle: "per vehicle",
    perPerson: "per person",
    from: "From",
    upTo: (p: number, b: number) => `up to ${p} passengers · ${b} suitcases`,
    liveQuote: "The partner shows the current total for your date and group before you pay.",
    operatedBy: (name: string) => `Rides are operated and confirmed by ${name}.`,
    unavailableTitle: "Booking for this trip is not open yet",
    unavailableBody:
      "We do not run this trip from one of our bases yet, so there is no booking button here. Call or message us on WhatsApp and we tell you what we can arrange. The practical travel information below still applies.",
    demoTitle: "DEMO MODE — test fixture, not a real partner",
    testingTitle: "TEST LINK — internal attribution test, not open to the public yet",
    demoBody:
      "This button goes to a local test page to check tracking. No ride is booked, no payment is taken and no traveler details are collected.",
    sampleLabel: "SAMPLE PRICE — placeholder, not a real fare",
    termsTitle: "Before you book",
    meetingPoint: "Meeting point",
    waiting: "Waiting time",
    delay: "Flight delays",
    cancellation: "Cancellation",
    childSeats: "Child seats",
    returnBooking: "Return trip",
    extras: "Extras",
    coverage: "Areas served",
    surfboards: "Surfboards",
    termsSource: "From the operator's booking terms",
    toConfirm: "Shown by the partner before you pay",
    disclosure: "Partner trips: AtlasTaxiTransfers may earn a commission if you book. It does not change your price.",
    disclosureLink: "How booking works",
  },
  direct: {
    title: "Book with AtlasTaxiTransfers",
    whatsapp: "Book on WhatsApp",
    call: "Call",
    note: "Send your date, time, flight number, address, passengers and luggage. We confirm the vehicle type and the price before the ride.",
    vehiclesTitle: "Vehicle types",
    examples: (models: string) => `For example ${models}, or similar`,
    vehicleNote: "You book the vehicle type, not the model: the model depends on which of our drivers is available.",
    operated: "AtlasTaxiTransfers runs this ride with its own drivers.",
    message: (from: string, to: string) =>
      `Hello AtlasTaxiTransfers, I would like a transfer: ${from} → ${to}.
Date and time: 
Flight number: 
Pickup or drop-off address: 
Passengers: 
Luggage: 
Vehicle type (sedan/SUV, minivan or van): `,
  },
  facts: {
    title: "Key facts",
    estimate: "Approximate",
    source: "Source",
    lastChecked: "Last checked",
  },
  faqTitle: "Questions travelers ask",
  sourcesTitle: "Sources",
  relatedTitle: "Other transfers",
  notFoundTitle: "Page not found",
  notFoundBody: "This page does not exist or has moved.",
  backHome: "Back to the home page",
  footer: {
    tagline:
      "AtlasTaxiTransfers is a tourist-transport company with bases near the airports of Agadir, Marrakech, Casablanca, Rabat, Tangier and Fes. Private transfers with our own drivers, 24/7.",
    rights: "AtlasTaxiTransfers",
    staging: "Staging build — not indexed by search engines.",
  },
};

export type Ui = typeof en;

const fr: Ui = {
  langName: "Français",
  switchTo: "English",
  switchLabel: "Read this page in English",
  skip: "Aller au contenu",
  nav: {
    home: "Accueil",
    agadir: "Aéroport d'Agadir",
    marrakech: "Aéroport de Marrakech",
    how: "Comment fonctionne la réservation",
    driver: "Chauffeur privé entre villes",
    about: "À propos",
    contact: "Contact",
    privacy: "Confidentialité (brouillon)",
    legal: "Mentions légales (brouillon)",
    menu: "Menu principal",
    breadcrumb: "Fil d'Ariane",
  },
  selector: {
    title: "Trouver votre transfert",
    airport: "Aéroport",
    destination: "Ville ou lieu de séjour",
    go: "Voir le transfert",
    shortcuts: "Accès rapide",
    direction: "Sens",
    fromAirport: "Depuis l'aéroport",
    toAirport: "Vers l'aéroport",
    reverse: "Trajet inverse",
    allAirports: "Tous les aéroports",
    notOpenShort: "pas encore ouvert",
    notOpen: "Ce trajet n'est pas encore ouvert à la réservation. Appelez-nous ou écrivez-nous sur WhatsApp : nous vous disons ce que nous pouvons organiser.",
  },
  booking: {
    cta: "Voir le prix et réserver",
    ctaLiveQuote: "Voir le tarif chez notre partenaire",
    ctaNote:
      "Ouvre la page de réservation du partenaire. Vous y indiquez la date, les passagers et les bagages.",
    perVehicle: "par véhicule",
    perPerson: "par personne",
    from: "À partir de",
    upTo: (p: number, b: number) => `jusqu'à ${p} passagers · ${b} valises`,
    liveQuote: "Le partenaire affiche le prix total pour votre date et votre groupe avant le paiement.",
    operatedBy: (name: string) => `Les trajets sont assurés et confirmés par ${name}.`,
    unavailableTitle: "La réservation de ce trajet n'est pas encore ouverte",
    unavailableBody:
      "Nous n'assurons pas encore ce trajet depuis l'une de nos bases : il n'y a donc pas de bouton de réservation ici. Appelez-nous ou écrivez-nous sur WhatsApp, nous vous dirons ce que nous pouvons organiser. Les informations pratiques ci-dessous restent valables.",
    demoTitle: "MODE DÉMO — partenaire fictif de test",
    testingTitle: "LIEN DE TEST — test interne de suivi, pas encore ouvert au public",
    demoBody:
      "Ce bouton mène à une page de test locale pour vérifier le suivi. Aucun trajet n'est réservé, aucun paiement n'est pris et aucune donnée voyageur n'est collectée.",
    sampleLabel: "PRIX D'EXEMPLE — valeur fictive, pas un vrai tarif",
    termsTitle: "Avant de réserver",
    meetingPoint: "Point de rencontre",
    waiting: "Temps d'attente",
    delay: "Retard de vol",
    cancellation: "Annulation",
    childSeats: "Sièges enfant",
    returnBooking: "Trajet retour",
    extras: "Options",
    coverage: "Zones desservies",
    surfboards: "Planches de surf",
    termsSource: "Selon les conditions de réservation de l'opérateur",
    toConfirm: "Indiqué par le partenaire avant le paiement",
    disclosure:
      "Trajets partenaires : AtlasTaxiTransfers peut percevoir une commission si vous réservez. Cela ne change pas votre prix.",
    disclosureLink: "Comment fonctionne la réservation",
  },
  direct: {
    title: "Réserver avec AtlasTaxiTransfers",
    whatsapp: "Réserver sur WhatsApp",
    call: "Appeler",
    note: "Envoyez la date, l'heure, le numéro de vol, l'adresse, le nombre de passagers et les bagages. Nous confirmons le type de véhicule et le prix avant le trajet.",
    vehiclesTitle: "Types de véhicules",
    examples: (models: string) => `Par exemple ${models}, ou similaire`,
    vehicleNote: "Vous réservez un type de véhicule, pas un modèle : le modèle dépend du chauffeur disponible.",
    operated: "AtlasTaxiTransfers assure ce trajet avec ses propres chauffeurs.",
    message: (from: string, to: string) =>
      `Bonjour AtlasTaxiTransfers, je souhaite un transfert : ${from} → ${to}.
Date et heure : 
Numéro de vol : 
Adresse de prise en charge ou de dépose : 
Passagers : 
Bagages : 
Type de véhicule (berline/SUV, minivan ou van) : `,
  },
  facts: {
    title: "En bref",
    estimate: "Approximatif",
    source: "Source",
    lastChecked: "Dernière vérification",
  },
  faqTitle: "Questions fréquentes",
  sourcesTitle: "Sources",
  relatedTitle: "Autres transferts",
  notFoundTitle: "Page introuvable",
  notFoundBody: "Cette page n'existe pas ou a été déplacée.",
  backHome: "Retour à l'accueil",
  footer: {
    tagline:
      "AtlasTaxiTransfers est une société de transport touristique installée près des aéroports d'Agadir, Marrakech, Casablanca, Rabat, Tanger et Fès. Transferts privés avec nos propres chauffeurs, 24h/24 et 7j/7.",
    rights: "AtlasTaxiTransfers",
    staging: "Version de test — non indexée par les moteurs de recherche.",
  },
};

export const UI: Record<Locale, Ui> = { en, fr };
