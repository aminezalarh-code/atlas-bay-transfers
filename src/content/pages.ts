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
    title: "Airport Transfers in Agadir & Marrakech | Atlas Bay Transfers",
    description:
      "Private airport transfers in Morocco: Agadir (AGA) to your hotel or Taghazout, Marrakech (RAK) to your hotel or riad. Clear meeting points, per-vehicle prices.",
    h1: "Private airport transfers in Agadir and Marrakech",
    lead: "Pick your airport, see how the pickup works on your exact route, then book with a licensed local partner.",
    citiesTitle: "Choose your airport",
    agadirBlurb:
      "Al Massira Airport (AGA), about 25 km from the city. Transfers to Agadir hotels and to the surf coast at Taghazout.",
    marrakechBlurb:
      "Menara Airport (RAK), close to the city. Transfers to hotels and medina riads, including the walk on pedestrian lanes.",
    howTitle: "How it works",
    howSteps: [
      {
        title: "Find your route",
        body: "Each route page explains the meeting point, the drop-off, luggage and what the price covers.",
      },
      {
        title: "Book with the partner",
        body: "“Check price and book” opens the partner's own booking page. You enter your dates and pay there.",
      },
      {
        title: "Meet your driver",
        body: "The partner confirms your booking and operates the ride. Changes and refunds follow the partner's terms.",
      },
    ],
    trustTitle: "What we promise",
    trustPoints: [
      "We only link to partners we have checked. Routes without a confirmed partner say so plainly.",
      "Prices shown here are confirmed starting prices for the whole vehicle, never invented.",
      "We may earn a commission when you book. It does not change your price.",
    ],
  },
  fr: {
    title: "Transferts aéroport à Agadir et Marrakech | Atlas Bay Transfers",
    description:
      "Transferts aéroport privés au Maroc : Agadir (AGA) vers votre hôtel ou Taghazout, Marrakech (RAK) vers votre hôtel ou riad. Rendez-vous clair, prix par véhicule.",
    h1: "Transferts aéroport privés à Agadir et Marrakech",
    lead: "Choisissez votre aéroport, découvrez comment se passe la prise en charge sur votre trajet, puis réservez auprès d'un partenaire local agréé.",
    citiesTitle: "Choisissez votre aéroport",
    agadirBlurb:
      "Aéroport Al Massira (AGA), à environ 25 km de la ville. Transferts vers les hôtels d'Agadir et la côte surf de Taghazout.",
    marrakechBlurb:
      "Aéroport Menara (RAK), proche de la ville. Transferts vers les hôtels et les riads de la médina, y compris l'accès à pied par les ruelles.",
    howTitle: "Comment ça marche",
    howSteps: [
      {
        title: "Trouvez votre trajet",
        body: "Chaque page trajet explique le point de rencontre, la dépose, les bagages et ce que comprend le prix.",
      },
      {
        title: "Réservez chez le partenaire",
        body: "« Voir le prix et réserver » ouvre la page de réservation du partenaire. Vous y indiquez vos dates et payez.",
      },
      {
        title: "Retrouvez votre chauffeur",
        body: "Le partenaire confirme la réservation et assure le trajet. Modifications et remboursements suivent ses conditions.",
      },
    ],
    trustTitle: "Nos engagements",
    trustPoints: [
      "Nous ne renvoyons que vers des partenaires vérifiés. Un trajet sans partenaire confirmé l'indique clairement.",
      "Les prix affichés ici sont des prix de départ confirmés, pour tout le véhicule, jamais inventés.",
      "Nous pouvons percevoir une commission si vous réservez. Cela ne change pas votre prix.",
    ],
  },
};

export const STATIC_PAGES: Record<"about" | "how" | "contact" | "privacy" | "legal", Localized<StaticContent>> = {
  about: {
    en: {
      title: "About Atlas Bay Transfers | Airport Transfer Referrals",
      description:
        "Atlas Bay Transfers is a referral website for airport transfers in Agadir and Marrakech. Who we are, what we check and how we choose partners.",
      h1: "About Atlas Bay Transfers",
      intro:
        "Atlas Bay Transfers helps travelers arriving in Agadir and Marrakech find a private airport transfer that fits their trip. We are a referral website: we do not own vehicles or employ drivers.",
      sections: [
        {
          heading: "What we do",
          paragraphs: [
            "We publish one clear page per route, written for travelers from the UK and France, in English and French. Each page explains where you meet the driver, how the drop-off works at your hotel, riad or surf camp, and what to check before you pay.",
            "When a licensed partner company covers a route, we link to its booking page. The partner confirms the booking, takes the payment, operates the ride and handles changes and refunds under its own terms.",
          ],
        },
        {
          heading: "What we check before linking to a partner",
          paragraphs: ["A route gets a booking button only after we have confirmed, in writing:"],
          list: [
            "that the partner covers the route and is allowed to operate it;",
            "its prices and how they are calculated (per vehicle or per person);",
            "its waiting time, flight delay and cancellation terms;",
            "a public support contact for travelers.",
          ],
        },
        {
          heading: "How we are paid",
          paragraphs: [
            "We may receive a commission from the partner when a booking made through our link is completed. You pay the partner's normal price. Read more on the How booking works page.",
          ],
        },
      ],
    },
    fr: {
      title: "À propos d'Atlas Bay Transfers | Mise en relation transferts",
      description:
        "Atlas Bay Transfers est un site de mise en relation pour les transferts aéroport à Agadir et Marrakech. Qui nous sommes, ce que nous vérifions, nos partenaires.",
      h1: "À propos d'Atlas Bay Transfers",
      intro:
        "Atlas Bay Transfers aide les voyageurs qui arrivent à Agadir et à Marrakech à trouver un transfert aéroport privé adapté à leur séjour. Nous sommes un site de mise en relation : nous ne possédons pas de véhicules et n'employons pas de chauffeurs.",
      sections: [
        {
          heading: "Ce que nous faisons",
          paragraphs: [
            "Nous publions une page claire par trajet, en français et en anglais, pour les voyageurs venant de France et du Royaume-Uni. Chaque page explique où retrouver le chauffeur, comment se passe la dépose à l'hôtel, au riad ou au surf camp, et ce qu'il faut vérifier avant de payer.",
            "Lorsqu'une société partenaire agréée dessert un trajet, nous renvoyons vers sa page de réservation. Le partenaire confirme la réservation, encaisse le paiement, assure le trajet et gère les modifications et remboursements selon ses propres conditions.",
          ],
        },
        {
          heading: "Ce que nous vérifions avant de recommander un partenaire",
          paragraphs: ["Un trajet n'a de bouton de réservation qu'après confirmation écrite :"],
          list: [
            "que le partenaire dessert le trajet et est autorisé à l'exploiter ;",
            "de ses prix et de leur mode de calcul (par véhicule ou par personne) ;",
            "de ses conditions d'attente, de retard de vol et d'annulation ;",
            "d'un contact d'assistance public pour les voyageurs.",
          ],
        },
        {
          heading: "Notre rémunération",
          paragraphs: [
            "Nous pouvons recevoir une commission du partenaire lorsqu'une réservation faite via notre lien est réalisée. Vous payez le prix normal du partenaire. Plus de détails sur la page Comment fonctionne la réservation.",
          ],
        },
      ],
    },
  },
  how: {
    en: {
      title: "How Booking Works & How We Earn Commission | Atlas Bay",
      description:
        "Who you book with, who you pay, who operates your airport transfer and how Atlas Bay Transfers earns a commission. Plain answers, no small print.",
      h1: "How booking works",
      intro:
        "You book and pay with a licensed partner company, not with Atlas Bay Transfers. Here is what happens at each step and how we are paid.",
      sections: [
        {
          heading: "1. You choose your route on our site",
          paragraphs: [
            "Our route pages explain the trip: meeting point, drop-off, luggage and the partner's terms when they are confirmed. We do not ask for your name, email, flight or payment details.",
          ],
        },
        {
          heading: "2. “Check price and book” takes you to the partner",
          paragraphs: [
            "The button opens the partner's own booking page. The link carries a short reference (for example the route and language of the page you came from) so the partner can tell that you came from Atlas Bay. It contains no personal information.",
            "On the partner's page you choose the date, passengers, luggage and options, and see the full price before paying.",
          ],
        },
        {
          heading: "3. The partner confirms and operates your ride",
          paragraphs: [
            "The partner sends your booking confirmation, the driver's meeting details and its support contact. Payment, changes, cancellations and refunds are handled by the partner under its terms.",
          ],
        },
        {
          heading: "How Atlas Bay earns money",
          paragraphs: [
            "When a booking made through our link is completed, the partner may pay us a commission. The commission comes out of the partner's revenue: you pay the same price as if you had gone to the partner directly.",
            "The commission does not decide which information we publish. A route only gets a booking button when its partner meets the checks described on our About page.",
          ],
        },
      ],
    },
    fr: {
      title: "Comment fonctionne la réservation et notre commission | Atlas Bay",
      description:
        "Avec qui vous réservez, qui vous payez, qui assure votre transfert aéroport et comment Atlas Bay Transfers perçoit une commission. Des réponses claires.",
      h1: "Comment fonctionne la réservation",
      intro:
        "Vous réservez et payez auprès d'une société partenaire agréée, et non auprès d'Atlas Bay Transfers. Voici ce qui se passe à chaque étape et comment nous sommes rémunérés.",
      sections: [
        {
          heading: "1. Vous choisissez votre trajet sur notre site",
          paragraphs: [
            "Nos pages trajet expliquent le voyage : point de rencontre, dépose, bagages et conditions du partenaire lorsqu'elles sont confirmées. Nous ne vous demandons ni nom, ni e-mail, ni vol, ni données de paiement.",
          ],
        },
        {
          heading: "2. « Voir le prix et réserver » vous mène chez le partenaire",
          paragraphs: [
            "Le bouton ouvre la page de réservation du partenaire. Le lien contient une courte référence (par exemple le trajet et la langue de la page d'origine) pour que le partenaire sache que vous venez d'Atlas Bay. Elle ne contient aucune donnée personnelle.",
            "Sur la page du partenaire, vous choisissez la date, les passagers, les bagages et les options, et voyez le prix total avant de payer.",
          ],
        },
        {
          heading: "3. Le partenaire confirme et assure le trajet",
          paragraphs: [
            "Le partenaire envoie la confirmation, les consignes de rendez-vous avec le chauffeur et son contact d'assistance. Paiement, modifications, annulations et remboursements relèvent du partenaire, selon ses conditions.",
          ],
        },
        {
          heading: "Comment Atlas Bay est rémunéré",
          paragraphs: [
            "Lorsqu'une réservation faite via notre lien est réalisée, le partenaire peut nous verser une commission. Elle est prise sur le chiffre d'affaires du partenaire : vous payez le même prix qu'en passant directement par lui.",
            "La commission ne décide pas des informations que nous publions. Un trajet n'obtient un bouton de réservation que si son partenaire remplit les vérifications décrites sur notre page À propos.",
          ],
        },
      ],
    },
  },
  contact: {
    en: {
      title: "Contact Atlas Bay Transfers",
      description:
        "How to reach Atlas Bay Transfers, and who to contact about an existing airport transfer booking in Agadir or Marrakech.",
      h1: "Contact",
      intro:
        "For a question about an existing booking, a change or a refund, contact the partner company that confirmed your ride: its contact details are in your booking confirmation. Atlas Bay cannot change bookings or take payments.",
      sections: [
        {
          heading: "Contacting Atlas Bay",
          paragraphs: [
            "Our public contact address is being set up and will appear here once it is active. We will not publish a phone number or email address that nobody answers.",
          ],
        },
      ],
    },
    fr: {
      title: "Contacter Atlas Bay Transfers",
      description:
        "Comment joindre Atlas Bay Transfers, et qui contacter pour une réservation de transfert aéroport existante à Agadir ou Marrakech.",
      h1: "Contact",
      intro:
        "Pour une question sur une réservation, une modification ou un remboursement, contactez la société partenaire qui a confirmé votre trajet : ses coordonnées figurent dans votre confirmation. Atlas Bay ne peut ni modifier une réservation ni encaisser de paiement.",
      sections: [
        {
          heading: "Joindre Atlas Bay",
          paragraphs: [
            "Notre adresse de contact publique est en cours de mise en place et apparaîtra ici dès qu'elle sera active. Nous ne publierons pas de numéro ou d'adresse sans personne pour y répondre.",
          ],
        },
      ],
    },
  },
  privacy: {
    en: {
      title: "Privacy Policy (Draft) | Atlas Bay Transfers",
      description: "Draft privacy policy for Atlas Bay Transfers: what data the site handles and what it does not.",
      h1: "Privacy policy (draft)",
      draft: true,
      intro:
        "DRAFT — to be completed with the legal entity, address and final analytics choice before launch, and reviewed by a qualified person.",
      sections: [
        {
          heading: "What we do not collect",
          paragraphs: [
            "This site has no booking form, account or payment page. We do not ask for your name, email, phone, flight or payment details. Bookings happen on the partner's site under the partner's privacy policy.",
          ],
        },
        {
          heading: "Referral links",
          paragraphs: [
            "When you click a booking button, we record a referral click: the page, language, route, button position, time and a random reference. It contains no personal data. The same reference is added to the partner link so commissions can be matched to pages.",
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
      title: "Politique de confidentialité (brouillon) | Atlas Bay Transfers",
      description: "Projet de politique de confidentialité d'Atlas Bay Transfers : les données traitées par le site, et celles qu'il ne traite pas.",
      h1: "Politique de confidentialité (brouillon)",
      draft: true,
      intro:
        "BROUILLON — à compléter avec l'entité juridique, l'adresse et le choix définitif de l'outil de mesure avant le lancement, puis à faire relire par une personne qualifiée.",
      sections: [
        {
          heading: "Ce que nous ne collectons pas",
          paragraphs: [
            "Ce site n'a ni formulaire de réservation, ni compte, ni page de paiement. Nous ne demandons ni nom, ni e-mail, ni téléphone, ni vol, ni données bancaires. La réservation se fait sur le site du partenaire, selon sa propre politique de confidentialité.",
          ],
        },
        {
          heading: "Liens de mise en relation",
          paragraphs: [
            "Lorsque vous cliquez sur un bouton de réservation, nous enregistrons un clic de mise en relation : la page, la langue, le trajet, l'emplacement du bouton, l'heure et une référence aléatoire. Il ne contient aucune donnée personnelle. La même référence est ajoutée au lien du partenaire pour rapprocher les commissions des pages.",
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
      title: "Legal Notice (Draft) | Atlas Bay Transfers",
      description: "Draft legal notice for Atlas Bay Transfers, a referral website for airport transfers in Morocco.",
      h1: "Legal notice (draft)",
      draft: true,
      intro:
        "DRAFT — the publisher details below must be completed and checked before the site goes live.",
      sections: [
        {
          heading: "Publisher",
          paragraphs: ["[To complete] Legal name, legal form, registered address, registration number, publication director."],
        },
        {
          heading: "Hosting",
          paragraphs: ["[To complete] Hosting provider name and address."],
        },
        {
          heading: "Nature of the service",
          paragraphs: [
            "Atlas Bay Transfers is a referral website. It does not sell, operate or guarantee transport services. Rides are operated by independent partner companies under their own terms and licences.",
          ],
        },
      ],
    },
    fr: {
      title: "Mentions légales (brouillon) | Atlas Bay Transfers",
      description: "Projet de mentions légales d'Atlas Bay Transfers, site de mise en relation pour les transferts aéroport au Maroc.",
      h1: "Mentions légales (brouillon)",
      draft: true,
      intro:
        "BROUILLON — les informations sur l'éditeur ci-dessous doivent être complétées et vérifiées avant la mise en ligne.",
      sections: [
        {
          heading: "Éditeur",
          paragraphs: ["[À compléter] Raison sociale, forme juridique, adresse du siège, numéro d'immatriculation, directeur de la publication."],
        },
        {
          heading: "Hébergement",
          paragraphs: ["[À compléter] Nom et adresse de l'hébergeur."],
        },
        {
          heading: "Nature du service",
          paragraphs: [
            "Atlas Bay Transfers est un site de mise en relation. Il ne vend, n'exploite ni ne garantit aucun service de transport. Les trajets sont assurés par des sociétés partenaires indépendantes, selon leurs propres conditions et autorisations.",
          ],
        },
      ],
    },
  },
};
