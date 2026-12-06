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
  topic?: "cost" | "meeting" | "delay" | "return";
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
          heading: "Airport taxi or pre-booked transfer?",
          paragraphs: [
            "You can also take a taxi from the rank outside arrivals. Agree the fare before you set off, and expect to pay in Moroccan dirhams. A pre-booked transfer costs more planning but gives you a price agreed in advance, a pickup arranged before you land and one vehicle for your whole group and luggage.",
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
          heading: "Taxi de l'aéroport ou transfert réservé ?",
          paragraphs: [
            "Vous pouvez aussi prendre un taxi à la station devant les arrivées. Mettez-vous d'accord sur le prix avant de partir et prévoyez des dirhams. Le transfert réservé demande un peu d'anticipation, mais le prix est convenu à l'avance, la prise en charge est organisée avant l'atterrissage et un seul véhicule prend tout le groupe et les bagages.",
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
          q: "Combien coûte un transfert de l'aéroport d'Agadir à mon hôtel ?",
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
        "Private transfer from Agadir airport (AGA) to hotels and surf camps in Taghazout and Tamraght: meeting point, surfboards, village drop-off and return trips.",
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
          a: "Board limits and any surcharge depend on the operator. Declare the number of boards and their length when you book so a suitable vehicle is sent. We show the operator's board policy next to the booking button once confirmed.",
        },
        {
          q: "Will the driver reach my surf camp door?",
          a: "Not always. Many lanes in Taghazout village are too narrow for cars, so the driver stops at the nearest accessible point. Ask your surf camp to meet you there.",
        },
        {
          q: "Is Tamraght covered too?",
          a: "Yes. Tamraght is on the same coast road, between Agadir and Taghazout, so this page covers both villages. Enter your exact address in Tamraght or Taghazout when you book.",
        },
        {
          q: "Who operates the ride?",
          a: "A licensed partner company. Atlas Bay Transfers is a referral website: the partner confirms the booking, takes payment and handles changes and refunds.",
        },
      ],
    },
    fr: {
      title: "Transfert aéroport Agadir – Taghazout et Tamraght | Atlas Bay",
      description:
        "Transfert privé de l'aéroport d'Agadir (AGA) vers les hôtels et surf camps de Taghazout et Tamraght : rendez-vous, planches de surf, dépose et retour.",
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
          a: "Le nombre de planches accepté et un éventuel supplément dépendent de l'opérateur. Indiquez le nombre et la longueur de vos planches à la réservation pour qu'un véhicule adapté soit prévu. Nous affichons la politique de l'opérateur à côté du bouton de réservation une fois confirmée.",
        },
        {
          q: "Le chauffeur peut-il me déposer devant mon surf camp ?",
          a: "Pas toujours. Beaucoup de ruelles du village sont trop étroites pour les voitures : le chauffeur s'arrête au point accessible le plus proche. Demandez à votre surf camp de vous y attendre.",
        },
        {
          q: "Tamraght est-il desservi ?",
          a: "Oui. Tamraght se trouve sur la même route côtière, entre Agadir et Taghazout : cette page couvre les deux villages. Indiquez votre adresse exacte à Tamraght ou Taghazout lors de la réservation.",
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
};
