import type { Localized } from "@/types";

export interface Section {
  heading: string;
  paragraphs: string[];
  list?: string[];
}
export interface FaqItem {
  q: string;
  a: string;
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
        "A private transfer from Agadir Al Massira Airport (AGA) is a car booked in advance for your group only. The driver meets you in the arrivals hall and takes you straight to your hotel or apartment. The airport is about 25 km from the city, so expect around half an hour on the road depending on traffic and where you are staying. Fares are usually set per vehicle, not per person, and the partner shows the total before you pay.",
      sections: [
        {
          heading: "How the airport pickup works",
          paragraphs: [
            "After passport control and baggage claim, walk out into the public arrivals hall. Your driver waits there with a sign showing your name. The partner sends the exact meeting instructions and a contact number with your booking confirmation.",
            "Give your flight number when you book, not just your landing time. It lets the operator follow your arrival. Check the partner's waiting time and delay policy before you pay; we show them next to the booking button once they are confirmed.",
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
          heading: "Airport taxi or pre-booked transfer?",
          paragraphs: [
            "You can also take a taxi from the rank outside arrivals. Agree the fare before you set off, and expect to pay in Moroccan dirhams. A pre-booked transfer costs more planning but gives you a fixed price in advance, a driver waiting in the hall and one vehicle for your whole group and luggage.",
          ],
          list: [
            "Late-night arrivals, families and groups usually find a pre-booked car simpler.",
            "Solo travelers with light luggage often take a taxi or the airport bus.",
          ],
        },
        {
          heading: "Luggage, child seats and groups",
          paragraphs: [
            "Because the price is per vehicle, a family of four often pays the same as a couple in the same car. Check the passenger and suitcase capacity of each vehicle, and choose a larger one for golf bags, pushchairs or surfboards. Ask for child seats in the partner's booking flow; availability depends on the operator.",
          ],
        },
        {
          heading: "Going back to the airport",
          paragraphs: [
            "You can usually add the return trip in the same booking. Most travelers plan to reach the airport about two to three hours before an international departure; your airline's advice comes first.",
          ],
        },
      ],
      faq: [
        {
          q: "How much is a transfer from Agadir airport to my hotel?",
          a: "It depends on the vehicle, the time of day and your exact address. Prices are normally per vehicle. We show a starting price only when the partner has confirmed it; otherwise the partner shows the current total for your date before you pay.",
        },
        {
          q: "Where do I meet the driver at Agadir airport?",
          a: "In the public arrivals hall, after baggage claim. The driver holds a sign with your name. Your booking confirmation from the partner includes the meeting details and a phone number.",
        },
        {
          q: "What happens if my flight is delayed?",
          a: "Delay and waiting rules belong to the partner who operates the ride. Book with your flight number and read the delay policy shown before payment.",
        },
        {
          q: "Can the driver take me to an apartment or holiday rental?",
          a: "Yes, as long as you give the full address. For gated residences, add the host's phone number so the driver can reach the right entrance.",
        },
        {
          q: "Do I pay Atlas Bay Transfers?",
          a: "No. You book and pay on the partner's site, under the partner's terms. Atlas Bay may receive a commission from the partner; it does not change your price.",
        },
      ],
    },
    fr: {
      title: "Transfert aéroport Agadir : taxi privé vers votre hôtel",
      description:
        "Transfert privé de l'aéroport Agadir Al Massira (AGA) à votre hôtel : point de rencontre, prix par véhicule, bagages, retards de vol et trajet retour.",
      h1: "Transfert aéroport d'Agadir vers votre hôtel",
      answer:
        "Un transfert privé depuis l'aéroport Agadir Al Massira (AGA), c'est une voiture réservée à l'avance pour votre seul groupe. Le chauffeur vous attend dans le hall des arrivées et vous conduit directement à votre hôtel ou à votre location. L'aéroport se trouve à environ 25 km de la ville : comptez une demi-heure de route environ, selon la circulation et votre quartier. Le prix est en général fixé par véhicule, et non par personne ; le partenaire affiche le total avant le paiement.",
      sections: [
        {
          heading: "Comment se passe la prise en charge",
          paragraphs: [
            "Après le contrôle des passeports et la récupération des bagages, sortez dans le hall public des arrivées. Votre chauffeur vous y attend avec une pancarte à votre nom. Le partenaire vous envoie les consignes exactes et un numéro de contact avec la confirmation.",
            "Indiquez votre numéro de vol à la réservation, pas seulement l'heure d'atterrissage : l'opérateur peut ainsi suivre votre arrivée. Vérifiez le temps d'attente et la politique en cas de retard avant de payer ; nous les affichons à côté du bouton de réservation dès qu'ils sont confirmés.",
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
          heading: "Taxi de l'aéroport ou transfert réservé ?",
          paragraphs: [
            "Vous pouvez aussi prendre un taxi à la station devant les arrivées. Mettez-vous d'accord sur le prix avant de partir et prévoyez des dirhams. Le transfert réservé demande un peu d'anticipation, mais vous connaissez le prix à l'avance, le chauffeur vous attend dans le hall et un seul véhicule prend tout le groupe et les bagages.",
          ],
          list: [
            "Arrivée tardive, famille ou groupe : la voiture réservée est souvent plus simple.",
            "Voyageur seul avec peu de bagages : le taxi ou le bus de l'aéroport suffit souvent.",
          ],
        },
        {
          heading: "Bagages, sièges enfant et groupes",
          paragraphs: [
            "Comme le prix est par véhicule, une famille de quatre paie souvent le même tarif qu'un couple dans la même voiture. Vérifiez le nombre de passagers et de valises de chaque véhicule, et choisissez-en un plus grand pour un sac de golf, une poussette ou des planches de surf. Les sièges enfant se demandent dans la réservation du partenaire, selon les disponibilités de l'opérateur.",
          ],
        },
        {
          heading: "Le retour vers l'aéroport",
          paragraphs: [
            "Le trajet retour peut en général s'ajouter dans la même réservation. Pour un vol international, on prévoit souvent d'arriver deux à trois heures avant le départ ; suivez d'abord les consignes de votre compagnie.",
          ],
        },
      ],
      faq: [
        {
          q: "Combien coûte un transfert de l'aéroport d'Agadir à mon hôtel ?",
          a: "Cela dépend du véhicule, de l'heure et de votre adresse exacte. Le prix est normalement par véhicule. Nous n'affichons un prix « à partir de » que s'il a été confirmé par le partenaire ; sinon, le partenaire affiche le total du jour avant le paiement.",
        },
        {
          q: "Où retrouver le chauffeur à l'aéroport d'Agadir ?",
          a: "Dans le hall public des arrivées, après la récupération des bagages. Le chauffeur tient une pancarte à votre nom. La confirmation du partenaire précise le point de rencontre et donne un numéro de téléphone.",
        },
        {
          q: "Que se passe-t-il si mon vol est en retard ?",
          a: "Les règles d'attente et de retard sont celles du partenaire qui assure le trajet. Réservez avec votre numéro de vol et lisez la politique affichée avant le paiement.",
        },
        {
          q: "Le chauffeur peut-il me déposer dans un appartement ou une location ?",
          a: "Oui, si vous indiquez l'adresse complète. Pour une résidence fermée, ajoutez le téléphone de votre hôte pour que le chauffeur trouve la bonne entrée.",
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
      title: "Agadir Airport to Taghazout Transfer | Atlas Bay Transfers",
      description:
        "Private transfer from Agadir airport (AGA) to Taghazout hotels and surf camps: meeting point, surfboards and bulky luggage, village drop-off and return trips.",
      h1: "Agadir airport to Taghazout transfer",
      answer:
        "Taghazout is a surf village on the coast north of Agadir. A private transfer picks you up in the arrivals hall at Agadir Al Massira Airport (AGA), drives through Agadir and up the coast road, and drops you at your hotel, surf camp or apartment. The airport is on the far side of Agadir, so this is a longer ride than a city transfer. Prices are usually per vehicle; tell the partner about surfboards when you book.",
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
            "Hotels in the newer resort area south of the village are reached by car up to the entrance.",
          ],
        },
        {
          heading: "The road from the airport",
          paragraphs: [
            "The route goes from the airport through Agadir, then north along the coast past the beaches of Aourir and Tamraght. Journey time depends on traffic in Agadir, especially at rush hour and in summer. The partner confirms the expected time when you book.",
          ],
        },
        {
          heading: "Going back for an early flight",
          paragraphs: [
            "Early departures are common for surf trips. Book the return at the same time, give the exact pickup point in the village and leave extra margin: the drive back crosses Agadir.",
          ],
        },
      ],
      faq: [
        {
          q: "How much is a transfer from Agadir airport to Taghazout?",
          a: "It depends on the vehicle you need, especially if you carry surfboards. Prices are usually per vehicle. We show a starting price only once a partner has confirmed it; otherwise the partner shows the current total before you pay.",
        },
        {
          q: "Can I bring my surfboard?",
          a: "Usually yes, but declare the number of boards and their length when you book so the partner sends a suitable vehicle. Limits and any extra charge are the partner's.",
        },
        {
          q: "Will the driver reach my surf camp door?",
          a: "Not always. Many lanes in Taghazout village are too narrow for cars, so the driver stops at the nearest accessible point. Ask your surf camp to meet you there.",
        },
        {
          q: "Is Tamraght covered too?",
          a: "Tamraght is on the same coast road, between Agadir and Taghazout. We are preparing a separate page and will publish it once a partner confirms the route.",
        },
        {
          q: "Who operates the ride?",
          a: "A licensed partner company. Atlas Bay Transfers is a referral website: the partner confirms the booking, takes payment and handles changes and refunds.",
        },
      ],
    },
    fr: {
      title: "Transfert aéroport Agadir – Taghazout | Atlas Bay Transfers",
      description:
        "Transfert privé de l'aéroport d'Agadir (AGA) vers les hôtels et surf camps de Taghazout : rendez-vous, planches de surf, dépose dans le village et retour.",
      h1: "Transfert de l'aéroport d'Agadir à Taghazout",
      answer:
        "Taghazout est un village de surf sur la côte, au nord d'Agadir. Le transfert privé vous prend dans le hall des arrivées de l'aéroport Agadir Al Massira (AGA), traverse Agadir puis longe la côte jusqu'à votre hôtel, surf camp ou appartement. L'aéroport est de l'autre côté d'Agadir : le trajet est donc plus long qu'un transfert en ville. Le prix est en général par véhicule ; signalez vos planches de surf à la réservation.",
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
            "Les hôtels de la zone touristique récente, au sud du village, sont accessibles en voiture jusqu'à l'entrée.",
          ],
        },
        {
          heading: "La route depuis l'aéroport",
          paragraphs: [
            "Le trajet traverse Agadir, puis remonte la côte vers le nord en passant par les plages d'Aourir et de Tamraght. La durée dépend de la circulation dans Agadir, surtout aux heures de pointe et en été. Le partenaire indique la durée prévue à la réservation.",
          ],
        },
        {
          heading: "Le retour pour un vol tôt le matin",
          paragraphs: [
            "Les départs matinaux sont fréquents après un séjour surf. Réservez le retour en même temps, précisez le point de prise en charge dans le village et gardez de la marge : le trajet traverse Agadir.",
          ],
        },
      ],
      faq: [
        {
          q: "Combien coûte un transfert de l'aéroport d'Agadir à Taghazout ?",
          a: "Cela dépend du véhicule nécessaire, surtout avec des planches de surf. Le prix est en général par véhicule. Nous n'affichons un prix « à partir de » qu'une fois confirmé par un partenaire ; sinon, le partenaire affiche le total avant le paiement.",
        },
        {
          q: "Puis-je emporter ma planche de surf ?",
          a: "En général oui, mais indiquez le nombre de planches et leur longueur à la réservation pour que le partenaire prévoie le bon véhicule. Les limites et suppléments sont ceux du partenaire.",
        },
        {
          q: "Le chauffeur peut-il me déposer devant mon surf camp ?",
          a: "Pas toujours. Beaucoup de ruelles du village sont trop étroites pour les voitures : le chauffeur s'arrête au point accessible le plus proche. Demandez à votre surf camp de vous y attendre.",
        },
        {
          q: "Tamraght est-il desservi ?",
          a: "Tamraght se trouve sur la même route côtière, entre Agadir et Taghazout. Nous préparons une page dédiée, publiée dès qu'un partenaire aura confirmé ce trajet.",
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
        "Marrakech Menara Airport (RAK) is close to the city: the official figure is about 3.5 km from the centre, so the drive is short. A private transfer means a driver waits for you in the arrivals hall and takes you to your hotel door. For a riad in the medina, the car usually stops at the nearest street open to traffic and someone walks you and your luggage the last stretch. Fares are usually per vehicle, and the partner shows the total before you pay.",
      sections: [
        {
          heading: "Meeting your driver at Marrakech airport",
          paragraphs: [
            "After passport control and baggage claim, go out to the public arrivals hall. Your driver waits there holding a sign with your name. The partner's confirmation gives the meeting details and a phone number to call if you cannot see the driver.",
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
            "Taxis wait outside the terminal. Agree the fare before getting in and have dirhams ready. A pre-booked transfer gives you a fixed price in advance, a driver waiting in the hall and a clear plan for the walk to your riad, which helps most on a first visit to Marrakesh or late at night.",
          ],
        },
      ],
      faq: [
        {
          q: "How much is a transfer from Marrakech airport to the medina?",
          a: "It depends on the vehicle, the time and the drop-off point. Prices are usually per vehicle. We show a starting price only when the partner has confirmed it; otherwise the partner shows the current total before you pay.",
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
          a: "In the public arrivals hall after baggage claim. The driver holds a sign with your name. The partner's confirmation gives the details and a contact number.",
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
        "L'aéroport Marrakech Menara (RAK) est proche de la ville : le chiffre officiel est d'environ 3,5 km du centre, le trajet est donc court. Avec un transfert privé, un chauffeur vous attend dans le hall des arrivées et vous conduit à la porte de votre hôtel. Pour un riad de la médina, la voiture s'arrête en général à la rue carrossable la plus proche et quelqu'un vous accompagne à pied avec vos bagages. Le prix est en général par véhicule ; le partenaire affiche le total avant le paiement.",
      sections: [
        {
          heading: "Retrouver votre chauffeur à l'aéroport de Marrakech",
          paragraphs: [
            "Après le contrôle des passeports et la récupération des bagages, sortez dans le hall public des arrivées. Votre chauffeur vous y attend avec une pancarte à votre nom. La confirmation du partenaire précise le point de rencontre et un numéro à appeler si vous ne le voyez pas.",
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
            "Des taxis attendent devant le terminal. Mettez-vous d'accord sur le prix avant de monter et prévoyez des dirhams. Le transfert réservé vous donne un prix fixé à l'avance, un chauffeur qui attend dans le hall et un plan clair pour rejoindre votre riad à pied : un vrai confort pour une première visite ou une arrivée tardive.",
          ],
        },
      ],
      faq: [
        {
          q: "Combien coûte un transfert de l'aéroport de Marrakech à la médina ?",
          a: "Cela dépend du véhicule, de l'heure et du point de dépose. Le prix est en général par véhicule. Nous n'affichons un prix « à partir de » que s'il a été confirmé par le partenaire ; sinon, le partenaire affiche le total avant le paiement.",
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
          a: "Dans le hall public des arrivées, après les bagages. Le chauffeur tient une pancarte à votre nom. La confirmation du partenaire donne les détails et un numéro de contact.",
        },
        {
          q: "Peut-on réserver le retour vers l'aéroport ?",
          a: "Oui, lorsque le partenaire le propose : ajoutez-le dans la même réservation et indiquez le point de prise en charge le plus proche de votre riad.",
        },
      ],
    },
  },
};
