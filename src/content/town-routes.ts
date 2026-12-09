import type { Localized } from "@/types";
import type { RouteContent } from "@/content/routes";

/**
 * Town-to-town private taxi page copy, keyed by town route ID (src/data/town-routes.ts).
 * Same shape and rules as route copy: no prices, no invented policies; facts as hedged ranges with sources
 * checked when written.
 */
export const TOWN_CONTENT: Record<string, Localized<RouteContent>> = {
"marrakech-essaouira": {
    en: {
      title: "Marrakech to Essaouira Taxi: Private Driver | Atlas Bay",
      description:
        "Private taxi from your Marrakech riad or hotel to Essaouira: roughly 175 to 195 km, about three hours, drop-off at the medina gates. Grand taxi and bus compared.",
      h1: "Marrakech to Essaouira taxi with a private driver",
      answer:
        "A private taxi from Marrakech to Essaouira is a car with a driver for your group only, from your riad, hotel or apartment in Marrakech to your accommodation on the coast. For a riad in either medina, pickup and drop-off happen at the nearest point a car can reach, agreed when you book. Sources put the drive at roughly 175 to 195 km and about two and a half to three hours, depending on where you start, traffic and stops. The price depends on the vehicle type; we confirm it before the ride.",
      sections: [
        {
          heading: "The road from Marrakech to the coast",
          paragraphs: [
            "The route leaves Marrakech to the west, passes Chichaoua and crosses argan country towards the Atlantic. It is an ordinary two-lane road for much of the way, not a motorway, with trucks and villages that slow traffic. We give you the expected journey time when you book.",
            "If you are flying out of Marrakech or Essaouira the same day, tell us your flight time so we can plan the pickup with enough margin.",
          ],
        },
        {
          heading: "Stops on the way",
          paragraphs: [
            "Travelers often ask for a coffee break, a meal or a visit to an argan cooperative. Ask us when you book: we confirm whether a stop is possible, and any extra cost, before the ride.",
          ],
        },
        {
          heading: "Private taxi, grand taxi or bus?",
          paragraphs: [
            "A grand taxi is a shared car: you pay per seat, it leaves when every seat is sold and you share it with strangers, often in tight space. Guides place the Marrakech grand taxis for Essaouira around Bab Doukkala. Supratours and CTM coaches also run from Marrakech to Essaouira and cost less per person; check current times with the bus companies. There is no train to Essaouira.",
          ],
          list: [
            "Grand taxi and coach: cheaper per person, fixed departure points, a taxi needed at each end with luggage.",
            "Private taxi: one price per vehicle, leaves when you are ready, from your door (or the nearest point a car can reach) to your door, which suits families, groups and heavy luggage.",
          ],
        },
        {
          heading: "Pickup and drop-off in the medinas",
          paragraphs: [
            "Cars cannot drive down most lanes of the Marrakech medina. If you stay in a riad, the driver waits at the nearest point a car can reach, which we agree when you book; ask your riad whether someone can walk you there with your bags.",
            "The walled medina of Essaouira is closed to cars. The driver stops at the nearest gate or car park, such as Bab Marrakech, Bab Sbaa near the port or Bab Doukkala in the north, depending on your riad. Hotels outside the ramparts are reached by car up to the entrance.",
          ],
        },
        {
          heading: "Day trip with the driver waiting",
          paragraphs: [
            "Some travelers visit Essaouira for the day and come back to Marrakech in the evening, which means about five to six hours on the road in total. If you want the driver to wait and drive you back, ask when you book: we confirm whether that is possible and the price.",
          ],
        },
      ],
      faq: [
        {
          q: "How much is a taxi from Marrakech to Essaouira?",
          topic: "cost",
          a: "The price depends on the vehicle type and your exact addresses. Send your trip on WhatsApp and we confirm a fixed price before the ride.",
        },
        {
          q: "How long is the drive from Marrakech to Essaouira?",
          a: "Sources put it at roughly 175 to 195 km and about two and a half to three hours, sometimes more with traffic or stops. We give you the expected journey time when you book.",
        },
        {
          q: "Can you pick us up at our riad or hotel in Marrakech?",
          a: "Yes. Hotels are served at the entrance. For a riad in the medina, the driver waits at the nearest point a car can reach, agreed when you book. In Essaouira, the same rule applies at the medina gates.",
        },
        {
          q: "Do you also drive from Essaouira to Marrakech?",
          topic: "return",
          a: "Yes, we also drive Essaouira to Marrakech: send the trip the other way on WhatsApp.",
        },
        {
          q: "Grand taxi or private taxi: which should I take?",
          a: "A grand taxi is shared and cheaper per seat, but it leaves when full from a taxi station. A private taxi is booked for your group only, priced per vehicle, and goes from your address to your address. With luggage, children or a group, the private car is usually simpler.",
        },
        {
          q: "How do I book?",
          a: "Send your trip on WhatsApp or call us: the two towns, date and time, exact pickup and drop-off addresses, number of passengers, luggage and the vehicle type you want (sedan or SUV, minivan or van). We confirm the vehicle type and the price before the ride.",
        },
      ],
    },
    fr: {
      title: "Taxi Marrakech Essaouira : chauffeur privé | Atlas Bay",
      description:
        "Taxi privé de votre riad ou hôtel à Marrakech jusqu'à Essaouira : 175 à 195 km environ, près de trois heures, dépose aux portes de la médina.",
      h1: "Taxi Marrakech – Essaouira avec chauffeur privé",
      answer:
        "Un taxi privé de Marrakech à Essaouira, c'est une voiture avec chauffeur pour votre seul groupe, de votre riad, hôtel ou appartement à Marrakech jusqu'à votre hébergement sur la côte. Pour un riad dans l'une ou l'autre médina, la prise en charge et la dépose se font au point le plus proche accessible en voiture, convenu à la réservation. Les sources indiquent environ 175 à 195 km, soit deux heures et demie à trois heures de route selon le point de départ, la circulation et les pauses. Le prix dépend du type de véhicule ; nous vous le confirmons avant le trajet.",
      sections: [
        {
          heading: "La route de Marrakech vers la côte",
          paragraphs: [
            "Le trajet quitte Marrakech vers l'ouest, passe par Chichaoua puis traverse la région de l'arganier jusqu'à l'Atlantique. C'est une route à deux voies sur une bonne partie du parcours, pas une autoroute, avec des camions et des villages qui ralentissent la circulation. Nous vous indiquons la durée prévue à la réservation.",
            "Si vous prenez l'avion à Marrakech ou à Essaouira le même jour, donnez-nous l'heure de votre vol pour que nous prévoyions la prise en charge avec assez de marge.",
          ],
        },
        {
          heading: "Les pauses en route",
          paragraphs: [
            "On nous demande souvent une pause café, un déjeuner ou la visite d'une coopérative d'argan. Demandez-le à la réservation : nous vous confirmons avant le trajet si l'arrêt est possible, et son éventuel coût.",
          ],
        },
        {
          heading: "Taxi privé, grand taxi ou car ?",
          paragraphs: [
            "Le grand taxi est une voiture partagée : vous payez la place, il part quand toutes les places sont vendues et vous voyagez avec des inconnus, souvent à l'étroit. Les guides situent les grands taxis pour Essaouira vers Bab Doukkala, à Marrakech. Les cars Supratours et CTM relient aussi Marrakech à Essaouira pour moins cher par personne ; vérifiez les horaires en vigueur auprès des compagnies. Il n'y a pas de train pour Essaouira.",
          ],
          list: [
            "Grand taxi et car : moins chers par personne, départ d'une station fixe, un taxi à prévoir à chaque bout avec les bagages.",
            "Taxi privé : un prix par véhicule, départ quand vous êtes prêts, de porte à porte (ou du point accessible le plus proche), idéal pour une famille, un groupe ou beaucoup de bagages.",
          ],
        },
        {
          heading: "Prise en charge et dépose dans les médinas",
          paragraphs: [
            "Les voitures ne circulent pas dans la plupart des ruelles de la médina de Marrakech. Si vous logez dans un riad, le chauffeur vous attend au point le plus proche accessible en voiture, convenu à la réservation ; demandez à votre riad si quelqu'un peut vous y accompagner avec vos bagages.",
            "La médina fortifiée d'Essaouira est fermée aux voitures. Le chauffeur s'arrête à la porte ou au parking le plus proche, par exemple Bab Marrakech, Bab Sbaa côté port ou Bab Doukkala au nord, selon votre riad. Les hôtels hors des remparts sont accessibles en voiture jusqu'à l'entrée.",
          ],
        },
        {
          heading: "Excursion à la journée avec le chauffeur",
          paragraphs: [
            "Certains voyageurs visitent Essaouira dans la journée et rentrent à Marrakech le soir, soit environ cinq à six heures de route au total. Si vous souhaitez que le chauffeur vous attende et vous ramène, demandez-le à la réservation : nous vous confirmons si c'est possible et le prix.",
          ],
        },
      ],
      faq: [
        {
          q: "Combien coûte un taxi de Marrakech à Essaouira ?",
          topic: "cost",
          a: "Le prix dépend du type de véhicule et de vos adresses exactes. Envoyez votre trajet sur WhatsApp : nous vous confirmons un prix fixe avant le trajet.",
        },
        {
          q: "Combien de temps faut-il pour aller de Marrakech à Essaouira ?",
          a: "Les sources indiquent environ 175 à 195 km et deux heures et demie à trois heures de route, parfois plus selon la circulation et les pauses. Nous vous indiquons la durée prévue à la réservation.",
        },
        {
          q: "Pouvez-vous nous prendre à notre riad ou à notre hôtel à Marrakech ?",
          a: "Oui. Les hôtels sont desservis jusqu'à l'entrée. Pour un riad dans la médina, le chauffeur vous attend au point le plus proche accessible en voiture, convenu à la réservation. À Essaouira, même principe aux portes de la médina.",
        },
        {
          q: "Faites-vous aussi le trajet Essaouira – Marrakech ?",
          topic: "return",
          a: "Oui, nous faisons aussi le trajet d'Essaouira à Marrakech : envoyez-nous le trajet dans l'autre sens sur WhatsApp.",
        },
        {
          q: "Grand taxi ou taxi privé : que choisir ?",
          a: "Le grand taxi est partagé et moins cher par place, mais il part d'une station quand il est plein. Le taxi privé est réservé pour votre seul groupe, facturé par véhicule, et va de votre adresse à votre adresse. Avec des bagages, des enfants ou en groupe, la voiture privée est en général plus simple.",
        },
        {
          q: "Comment réserver ?",
          a: "Envoyez votre trajet sur WhatsApp ou appelez-nous : les deux villes, la date et l'heure, les adresses exactes de départ et d'arrivée, le nombre de passagers, les bagages et le type de véhicule souhaité (berline ou SUV, minivan ou van). Nous vous confirmons le type de véhicule et le prix avant le trajet.",
        },
      ],
    },
  },

  "marrakech-agadir": {
    en: {
      title: "Marrakech to Agadir Taxi: Private Driver | Atlas Bay",
      description:
        "Private taxi from your Marrakech riad or hotel to Agadir: about 250 km on the A7 motorway over the High Atlas, door to door. Grand taxi and coach options compared.",
      h1: "Marrakech to Agadir taxi with a private driver",
      answer:
        "A private taxi from Marrakech to Agadir is a car with a driver for your group only, from your riad, hotel or apartment in Marrakech to your hotel or apartment in Agadir. For a riad in the Marrakech medina, pickup is at the nearest point a car can reach, agreed when you book. Sources put the drive at roughly 235 to 260 km and about two and a half to three and a half hours, depending on traffic, mountain weather and stops. The price depends on the vehicle type; we confirm it before the ride.",
      sections: [
        {
          heading: "Over the High Atlas by motorway",
          paragraphs: [
            "Most of the trip follows the A7 toll motorway south-west from Marrakech, past Chichaoua and over the western High Atlas, then down to the Souss plain and Agadir. We tell you whether tolls are included when we confirm the price, and we give you the expected journey time when you book.",
            "If you are flying out of Agadir the same day, tell us your flight time so we plan the pickup with enough margin.",
          ],
        },
        {
          heading: "Breaks on the way",
          paragraphs: [
            "Three hours is a fair stretch with children. If you want a break for a meal or to stretch your legs, ask when you book: we confirm whether a stop is possible, and any extra cost, before the ride.",
          ],
        },
        {
          heading: "Private taxi, grand taxi or coach?",
          paragraphs: [
            "There is no train to Agadir: the city has no railway station. CTM and Supratours coaches run between Marrakech and Agadir and cost less per person, but they leave from stations, so you need a taxi at each end; check current times with the bus companies. Grand taxis are shared cars that leave when every seat is sold.",
          ],
          list: [
            "Coach or grand taxi: cheaper per person, fixed departure points, changes with luggage.",
            "Private taxi: one price per vehicle, from your address to your address with no change, which suits families, groups and heavy luggage.",
          ],
        },
        {
          heading: "Pickup in the Marrakech medina, drop-off in Agadir",
          paragraphs: [
            "Cars cannot drive down most lanes of the Marrakech medina. If you stay in a riad, the driver waits at the nearest point a car can reach, agreed when you book; ask your riad whether someone can walk you there with your bags. Hotels outside the medina are served at the entrance.",
            "In Agadir, the driver takes you to the hotel entrance or reception, on the seafront, in Founty, at the Marina or in Talborjt. For an apartment, put the full address and the host's phone number in your booking; some residences are gated, so the driver may stop at the main gate.",
          ],
        },
        {
          heading: "Day trip or one way?",
          paragraphs: [
            "With some five to seven hours of driving in total, a same-day return is long, and most travelers book one way and the return on another day. If you do want the driver to wait and bring you back the same day, ask when you book: we confirm whether that is possible and the price.",
          ],
        },
      ],
      faq: [
        {
          q: "How much is a taxi from Marrakech to Agadir?",
          topic: "cost",
          a: "The price depends on the vehicle type and your exact addresses. Send your trip on WhatsApp and we confirm a fixed price before the ride.",
        },
        {
          q: "How long is the drive from Marrakech to Agadir?",
          a: "Sources put it at roughly 235 to 260 km and about two and a half to three and a half hours, depending on traffic, mountain weather and stops. We give you the expected time when you book.",
        },
        {
          q: "Can you pick us up at our riad or hotel in Marrakech?",
          a: "Yes. Hotels are served at the entrance. For a riad in the medina, the driver waits at the nearest point a car can reach, agreed when you book.",
        },
        {
          q: "Do you also drive from Agadir to Marrakech?",
          topic: "return",
          a: "Yes, we also drive Agadir to Marrakech: send the trip the other way on WhatsApp.",
        },
        {
          q: "Grand taxi or private taxi: which should I take?",
          a: "A grand taxi is shared and cheaper per seat, but it leaves when full from a taxi station. A private taxi is booked for your group only, priced per vehicle, and goes from your address to your address. With luggage, children or a group, the private car is usually simpler.",
        },
        {
          q: "How do I book?",
          a: "Send your trip on WhatsApp or call us: the two towns, date and time, exact pickup and drop-off addresses, number of passengers, luggage and the vehicle type you want (sedan or SUV, minivan or van). We confirm the vehicle type and the price before the ride.",
        },
      ],
    },
    fr: {
      title: "Taxi Marrakech Agadir : chauffeur privé | Atlas Bay",
      description:
        "Taxi privé de votre riad ou hôtel à Marrakech jusqu'à Agadir : environ 250 km par l'autoroute A7 à travers le Haut Atlas, porte à porte. Grand taxi et car comparés.",
      h1: "Taxi Marrakech – Agadir avec chauffeur privé",
      answer:
        "Un taxi privé de Marrakech à Agadir, c'est une voiture avec chauffeur pour votre seul groupe, de votre riad, hôtel ou appartement à Marrakech jusqu'à votre hôtel ou appartement à Agadir. Pour un riad dans la médina de Marrakech, la prise en charge se fait au point le plus proche accessible en voiture, convenu à la réservation. Les sources indiquent environ 235 à 260 km, soit deux heures et demie à trois heures et demie de route selon la circulation, la météo en montagne et les pauses. Le prix dépend du type de véhicule ; nous vous le confirmons avant le trajet.",
      sections: [
        {
          heading: "Le Haut Atlas par l'autoroute",
          paragraphs: [
            "L'essentiel du trajet suit l'autoroute à péage A7 vers le sud-ouest : Chichaoua, la traversée du Haut Atlas occidental, puis la descente vers la plaine du Souss et Agadir. Nous vous précisons si les péages sont inclus en confirmant le prix, et nous vous indiquons la durée prévue à la réservation.",
            "Si vous prenez l'avion à Agadir le même jour, donnez-nous l'heure de votre vol pour que nous prévoyions la prise en charge avec assez de marge.",
          ],
        },
        {
          heading: "Les pauses en route",
          paragraphs: [
            "Trois heures de route, c'est long avec des enfants. Pour une pause déjeuner ou pour vous dégourdir les jambes, demandez-le à la réservation : nous vous confirmons avant le trajet si l'arrêt est possible, et son éventuel coût.",
          ],
        },
        {
          heading: "Taxi privé, grand taxi ou car ?",
          paragraphs: [
            "Il n'y a pas de train pour Agadir : la ville n'a pas de gare ferroviaire. Les cars CTM et Supratours relient Marrakech à Agadir pour moins cher par personne, mais ils partent de gares routières : il faut un taxi à chaque bout ; vérifiez les horaires en vigueur auprès des compagnies. Le grand taxi est une voiture partagée qui part quand toutes les places sont vendues.",
          ],
          list: [
            "Car ou grand taxi : moins chers par personne, départ d'une station fixe, changements avec les bagages.",
            "Taxi privé : un prix par véhicule, de votre adresse à votre adresse sans changement, idéal pour une famille, un groupe ou beaucoup de bagages.",
          ],
        },
        {
          heading: "Départ de la médina de Marrakech, arrivée à Agadir",
          paragraphs: [
            "Les voitures ne circulent pas dans la plupart des ruelles de la médina de Marrakech. Si vous logez dans un riad, le chauffeur vous attend au point le plus proche accessible en voiture, convenu à la réservation ; demandez à votre riad si quelqu'un peut vous y accompagner avec vos bagages. Les hôtels hors médina sont desservis jusqu'à l'entrée.",
            "À Agadir, le chauffeur vous dépose à l'entrée ou à la réception de l'hôtel, sur le front de mer, à Founty, à la Marina ou à Talborjt. Pour un appartement, indiquez l'adresse complète et le téléphone de l'hôte ; certaines résidences sont fermées, le chauffeur peut alors s'arrêter au portail.",
          ],
        },
        {
          heading: "Aller simple ou aller-retour dans la journée ?",
          paragraphs: [
            "Avec cinq à sept heures de route au total, l'aller-retour dans la journée est long : la plupart des voyageurs réservent l'aller, puis le retour un autre jour. Si vous souhaitez que le chauffeur vous attende et vous ramène le jour même, demandez-le à la réservation : nous vous confirmons si c'est possible et le prix.",
          ],
        },
      ],
      faq: [
        {
          q: "Combien coûte un taxi de Marrakech à Agadir ?",
          topic: "cost",
          a: "Le prix dépend du type de véhicule et de vos adresses exactes. Envoyez votre trajet sur WhatsApp : nous vous confirmons un prix fixe avant le trajet.",
        },
        {
          q: "Combien de temps faut-il pour aller de Marrakech à Agadir ?",
          a: "Les sources indiquent environ 235 à 260 km et deux heures et demie à trois heures et demie de route, selon la circulation, la météo en montagne et les pauses. Nous vous indiquons la durée prévue à la réservation.",
        },
        {
          q: "Pouvez-vous nous prendre à notre riad ou à notre hôtel à Marrakech ?",
          a: "Oui. Les hôtels sont desservis jusqu'à l'entrée. Pour un riad dans la médina, le chauffeur vous attend au point le plus proche accessible en voiture, convenu à la réservation.",
        },
        {
          q: "Faites-vous aussi le trajet Agadir – Marrakech ?",
          topic: "return",
          a: "Oui, nous faisons aussi le trajet d'Agadir à Marrakech : envoyez-nous le trajet dans l'autre sens sur WhatsApp.",
        },
        {
          q: "Grand taxi ou taxi privé : que choisir ?",
          a: "Le grand taxi est partagé et moins cher par place, mais il part d'une station quand il est plein. Le taxi privé est réservé pour votre seul groupe, facturé par véhicule, et va de votre adresse à votre adresse. Avec des bagages, des enfants ou en groupe, la voiture privée est en général plus simple.",
        },
        {
          q: "Comment réserver ?",
          a: "Envoyez votre trajet sur WhatsApp ou appelez-nous : les deux villes, la date et l'heure, les adresses exactes de départ et d'arrivée, le nombre de passagers, les bagages et le type de véhicule souhaité (berline ou SUV, minivan ou van). Nous vous confirmons le type de véhicule et le prix avant le trajet.",
        },
      ],
    },
  },

  "agadir-taghazout": {
    en: {
      title: "Agadir to Taghazout & Tamraght Taxi: Private Driver | Atlas Bay",
      description:
        "Private taxi from your Agadir hotel or apartment to Taghazout, Taghazout Bay or Tamraght: about 20 to 40 minutes up the coast road. Surfboards, grand taxi and bus.",
      h1: "Agadir to Taghazout & Tamraght taxi with a private driver",
      answer:
        "A private taxi from Agadir to Taghazout or Tamraght is a car with a driver for your group only, from your hotel or apartment in Agadir to your hotel, surf camp or rental in the surf villages north of the city. Sources put Taghazout at roughly 19 to 25 km from central Agadir, about 20 to 40 minutes by road depending on traffic and where you start; Tamraght comes a little before it. In the village lanes, the driver stops at the nearest point a car can reach. The price depends on the vehicle type; we confirm it before the ride.",
      sections: [
        {
          heading: "The coast road north of Agadir",
          paragraphs: [
            "The route leaves Agadir northwards along the coast, past Anza and the beaches of Aourir, then Tamraght, and on to Taghazout and the Taghazout Bay resort area. Traffic in Agadir decides most of the journey time, especially at rush hour and in summer, and the ride is longer if you start from Founty or the south of the city. We give you the expected time when you book.",
            "If you are flying out of Agadir the same day, tell us your flight time: the airport is on the far side of Agadir, so we plan the pickup with enough margin.",
          ],
        },
        {
          heading: "Surfboards and bulky luggage",
          paragraphs: [
            "Tell us about boards when you book: how many, and their length. A board bag rarely fits in a standard sedan, so boards often decide the vehicle type. We confirm whether and how we can carry them before the ride.",
          ],
        },
        {
          heading: "Private taxi, grand taxi or bus?",
          paragraphs: [
            "Guides describe local buses running from central Agadir up the coast to Tamraght and Taghazout. They are cheap but slow, run on fixed times and are awkward with board bags; Agadir's city bus network has been changing operator, so check current lines and times locally. Shared grand taxis also run along the coast road and leave when full.",
          ],
          list: [
            "Bus or grand taxi: cheapest per person, fine with a small bag and time to spare.",
            "Private taxi: one price per vehicle, from your door to the nearest point a car can reach at your camp or hotel, which suits groups, families, luggage and boards.",
          ],
        },
        {
          heading: "Pickup in Agadir, drop-off in the villages",
          paragraphs: [
            "In Agadir, the driver picks you up at your hotel entrance or apartment building; give the full address and, for a rental, the host's phone number.",
            "Taghazout village has narrow lanes and steps down to the beach, so cars cannot reach every door: the driver stops at the nearest point a car can reach, and many surf camps send someone to meet guests there. Hotels in the Taghazout Bay resort area are reached by car up to the entrance.",
          ],
        },
        {
          heading: "Surf session or lunch with the driver waiting",
          paragraphs: [
            "Staying in Agadir and only going up for the day? You can book the ride there and back, with a set pickup time for the return. If you want the driver to wait during a surf session or a lunch, ask when you book: we confirm whether that is possible and the price.",
          ],
        },
      ],
      faq: [
        {
          q: "How much is a taxi from Agadir to Taghazout or Tamraght?",
          topic: "cost",
          a: "The price depends on the vehicle type and your exact addresses; surfboards can change the vehicle type. Send your trip on WhatsApp and we confirm a fixed price before the ride.",
        },
        {
          q: "How long is the drive from Agadir to Taghazout?",
          a: "Sources put it at roughly 19 to 25 km and about 20 to 40 minutes, depending on traffic in Agadir and where you start. Tamraght is a few minutes closer. We give you the expected time when you book.",
        },
        {
          q: "Can you pick us up at our hotel in Agadir and drop us at our surf camp?",
          a: "Yes. The driver picks you up at your hotel or apartment in Agadir. In Taghazout village, where many lanes are too narrow for cars, the driver stops at the nearest point a car can reach; ask your surf camp to meet you there.",
        },
        {
          q: "Do you also drive from Taghazout or Tamraght to Agadir?",
          topic: "return",
          a: "Yes, we also drive Taghazout and Tamraght to Agadir: send the trip the other way on WhatsApp.",
        },
        {
          q: "Grand taxi or private taxi: which should I take?",
          a: "A shared grand taxi is cheaper per seat but leaves when full and has little room for board bags. A private taxi is booked for your group only, priced per vehicle, and goes from your address to your accommodation. With boards, luggage or a group, the private car is usually simpler.",
        },
        {
          q: "How do I book?",
          a: "Send your trip on WhatsApp or call us: the two places, date and time, exact pickup and drop-off addresses, number of passengers, luggage, surfboards and the vehicle type you want (sedan or SUV, minivan or van). We confirm the vehicle type and the price before the ride.",
        },
      ],
    },
    fr: {
      title: "Taxi Agadir Taghazout et Tamraght : chauffeur privé | Atlas Bay",
      description:
        "Taxi privé de votre hôtel ou appartement à Agadir vers Taghazout, Taghazout Bay ou Tamraght : 20 à 40 minutes par la route côtière. Planches, grand taxi et bus.",
      h1: "Taxi Agadir – Taghazout et Tamraght avec chauffeur privé",
      answer:
        "Un taxi privé d'Agadir à Taghazout ou Tamraght, c'est une voiture avec chauffeur pour votre seul groupe, de votre hôtel ou appartement à Agadir jusqu'à votre hôtel, surf camp ou location dans les villages de surf au nord de la ville. Les sources situent Taghazout à environ 19 à 25 km du centre d'Agadir, soit 20 à 40 minutes de route selon la circulation et le point de départ ; Tamraght se trouve un peu avant. Dans les ruelles du village, le chauffeur s'arrête au point le plus proche accessible en voiture. Le prix dépend du type de véhicule ; nous vous le confirmons avant le trajet.",
      sections: [
        {
          heading: "La route côtière au nord d'Agadir",
          paragraphs: [
            "Le trajet quitte Agadir vers le nord en longeant la côte : Anza, les plages d'Aourir, Tamraght, puis Taghazout et la station de Taghazout Bay. La circulation dans Agadir fait l'essentiel de la durée, surtout aux heures de pointe et en été, et le trajet est plus long au départ de Founty ou du sud de la ville. Nous vous indiquons la durée prévue à la réservation.",
            "Si vous prenez l'avion à Agadir le même jour, donnez-nous l'heure de votre vol : l'aéroport est de l'autre côté d'Agadir, nous prévoyons donc assez de marge.",
          ],
        },
        {
          heading: "Planches de surf et bagages encombrants",
          paragraphs: [
            "Parlez-nous de vos planches à la réservation : leur nombre et leur longueur. Une housse de surf entre rarement dans une berline, les planches déterminent donc souvent le type de véhicule. Nous vous confirmons avant le trajet si et comment nous pouvons les transporter.",
          ],
        },
        {
          heading: "Taxi privé, grand taxi ou bus ?",
          paragraphs: [
            "Les guides décrivent des bus locaux qui remontent la côte du centre d'Agadir jusqu'à Tamraght et Taghazout. Ils sont bon marché mais lents, partent à heures fixes et sont peu pratiques avec des housses de surf ; le réseau de bus d'Agadir a changé d'exploitant, vérifiez donc les lignes et horaires sur place. Des grands taxis partagés circulent aussi sur la route côtière et partent quand ils sont pleins.",
          ],
          list: [
            "Bus ou grand taxi : le moins cher par personne, très bien avec un petit sac et du temps devant soi.",
            "Taxi privé : un prix par véhicule, de votre porte jusqu'au point accessible le plus proche de votre camp ou hôtel, idéal pour un groupe, une famille, des bagages ou des planches.",
          ],
        },
        {
          heading: "Départ d'Agadir, arrivée dans les villages",
          paragraphs: [
            "À Agadir, le chauffeur vous prend à l'entrée de votre hôtel ou de votre résidence ; indiquez l'adresse complète et, pour une location, le téléphone de l'hôte.",
            "Le village de Taghazout a des ruelles étroites et des escaliers vers la plage : une voiture n'accède pas à toutes les portes. Le chauffeur s'arrête au point le plus proche accessible, et beaucoup de surf camps envoient quelqu'un y accueillir leurs clients. Les hôtels de la station de Taghazout Bay sont accessibles en voiture jusqu'à l'entrée.",
          ],
        },
        {
          heading: "Session de surf ou déjeuner, chauffeur en attente",
          paragraphs: [
            "Vous logez à Agadir et ne montez que pour la journée ? Réservez l'aller et le retour, avec une heure fixe pour le retour. Si vous souhaitez que le chauffeur attende pendant une session de surf ou un déjeuner, demandez-le à la réservation : nous vous confirmons si c'est possible et le prix.",
          ],
        },
      ],
      faq: [
        {
          q: "Combien coûte un taxi d'Agadir à Taghazout ou Tamraght ?",
          topic: "cost",
          a: "Le prix dépend du type de véhicule et de vos adresses exactes ; les planches de surf peuvent changer le type de véhicule. Envoyez votre trajet sur WhatsApp : nous vous confirmons un prix fixe avant le trajet.",
        },
        {
          q: "Combien de temps faut-il pour aller d'Agadir à Taghazout ?",
          a: "Les sources indiquent environ 19 à 25 km et 20 à 40 minutes de route, selon la circulation dans Agadir et votre point de départ. Tamraght est à quelques minutes de moins. Nous vous indiquons la durée prévue à la réservation.",
        },
        {
          q: "Pouvez-vous nous prendre à notre hôtel à Agadir et nous déposer à notre surf camp ?",
          a: "Oui. Le chauffeur vous prend à votre hôtel ou appartement à Agadir. Dans le village de Taghazout, où beaucoup de ruelles sont trop étroites pour les voitures, il s'arrête au point accessible le plus proche ; demandez à votre surf camp de vous y attendre.",
        },
        {
          q: "Faites-vous aussi le trajet Taghazout – Agadir ?",
          topic: "return",
          a: "Oui, nous faisons aussi le trajet de Taghazout et Tamraght à Agadir : envoyez-nous le trajet dans l'autre sens sur WhatsApp.",
        },
        {
          q: "Grand taxi ou taxi privé : que choisir ?",
          a: "Le grand taxi partagé est moins cher par place, mais il part quand il est plein et laisse peu de place aux housses de surf. Le taxi privé est réservé pour votre seul groupe, facturé par véhicule, et va de votre adresse à votre hébergement. Avec des planches, des bagages ou en groupe, la voiture privée est en général plus simple.",
        },
        {
          q: "Comment réserver ?",
          a: "Envoyez votre trajet sur WhatsApp ou appelez-nous : les deux lieux, la date et l'heure, les adresses exactes de départ et d'arrivée, le nombre de passagers, les bagages, les planches de surf et le type de véhicule souhaité (berline ou SUV, minivan ou van). Nous vous confirmons le type de véhicule et le prix avant le trajet.",
        },
      ],
    },
  },

  "agadir-essaouira": {
    en: {
      title: "Agadir to Essaouira Taxi: Private Driver | Atlas Bay",
      description:
        "Private taxi from your Agadir hotel or apartment to Essaouira: roughly 175 to 185 km up the coast road, about three hours, drop-off at the medina gates.",
      h1: "Agadir to Essaouira taxi with a private driver",
      answer:
        "A private taxi from Agadir to Essaouira is a car with a driver for your group only, from your hotel or apartment in Agadir to your hotel or riad in Essaouira. For a riad, the driver stops at the medina gate nearest to it, because cars cannot enter the walled medina. Sources put the drive at roughly 175 to 185 km and about two and a half to three hours, sometimes more with traffic in Agadir or stops. The price depends on the vehicle type; we confirm it before the ride.",
      sections: [
        {
          heading: "The coast road north",
          paragraphs: [
            "The route leaves Agadir along the coast, past Tamraght, Taghazout and Tamri, then turns inland through argan country before reaching Essaouira. It is an ordinary road, not a motorway, with winding and hilly stretches and slower traffic through villages. We give you the expected journey time when you book.",
            "If you are flying out of Agadir or Essaouira the same day, tell us your flight time so we plan the pickup with enough margin.",
          ],
        },
        {
          heading: "Stops on the way",
          paragraphs: [
            "A coffee with a sea view, a meal or an argan cooperative are common requests. Ask when you book: we confirm whether a stop is possible, and any extra cost, before the ride. Tell us too about surfboards or kite bags; we confirm whether and how we can carry them.",
          ],
        },
        {
          heading: "Private taxi, grand taxi or bus?",
          paragraphs: [
            "There is no train between Agadir and Essaouira. CTM coaches link the two towns and cost less per person, but they run on fixed times from stations, so check current times with the bus company. Guides say shared grand taxis for Essaouira often leave from Inezgane, south of Agadir, and go when every seat is sold.",
          ],
          list: [
            "Coach or grand taxi: cheaper per person, fixed departure points, a taxi needed at each end with luggage.",
            "Private taxi: one price per vehicle, from your door to your hotel or the gate nearest your riad, which suits families, groups and heavy luggage.",
          ],
        },
        {
          heading: "Pickup in Agadir, drop-off at the Essaouira medina",
          paragraphs: [
            "In Agadir, the driver picks you up at your hotel entrance or apartment building; give the full address and, for a rental, the host's phone number.",
            "The walled medina of Essaouira is closed to cars. The driver stops at the nearest gate or car park, such as Bab Marrakech, Bab Sbaa near the port or Bab Doukkala in the north, depending on your riad. Porters with hand carts work near the main gates; agree the price first. Hotels outside the ramparts are reached by car up to the entrance.",
          ],
        },
        {
          heading: "Day trip with the driver waiting",
          paragraphs: [
            "Essaouira is a popular day out from Agadir, though it means about five to six hours on the road in total. If you want the driver to wait while you visit and bring you back in the evening, ask when you book: we confirm whether that is possible and the price.",
          ],
        },
      ],
      faq: [
        {
          q: "How much is a taxi from Agadir to Essaouira?",
          topic: "cost",
          a: "The price depends on the vehicle type and your exact addresses. Send your trip on WhatsApp and we confirm a fixed price before the ride.",
        },
        {
          q: "How long is the drive from Agadir to Essaouira?",
          a: "Sources put it at roughly 175 to 185 km and about two and a half to three hours, sometimes more with traffic in Agadir or stops. We give you the expected journey time when you book.",
        },
        {
          q: "Can you pick us up at our hotel and drop us at our riad?",
          a: "Yes. The driver picks you up at your hotel or apartment in Agadir. In Essaouira, cars cannot enter the walled medina, so the driver stops at the gate nearest your riad; ask your riad whether someone can meet you there.",
        },
        {
          q: "Do you also drive from Essaouira to Agadir?",
          topic: "return",
          a: "Yes, we also drive Essaouira to Agadir: send the trip the other way on WhatsApp.",
        },
        {
          q: "Grand taxi or private taxi: which should I take?",
          a: "A grand taxi is shared and cheaper per seat, but it leaves when full from a taxi station, often outside central Agadir. A private taxi is booked for your group only, priced per vehicle, and goes from your address to your address. With luggage, children or a group, the private car is usually simpler.",
        },
        {
          q: "How do I book?",
          a: "Send your trip on WhatsApp or call us: the two towns, date and time, exact pickup and drop-off addresses, number of passengers, luggage and the vehicle type you want (sedan or SUV, minivan or van). We confirm the vehicle type and the price before the ride.",
        },
      ],
    },
    fr: {
      title: "Taxi Agadir Essaouira : chauffeur privé | Atlas Bay",
      description:
        "Taxi privé de votre hôtel ou appartement à Agadir jusqu'à Essaouira : environ 175 à 185 km par la côte, près de trois heures, dépose aux portes de la médina.",
      h1: "Taxi Agadir – Essaouira avec chauffeur privé",
      answer:
        "Un taxi privé d'Agadir à Essaouira, c'est une voiture avec chauffeur pour votre seul groupe, de votre hôtel ou appartement à Agadir jusqu'à votre hôtel ou riad à Essaouira. Pour un riad, le chauffeur s'arrête à la porte de la médina la plus proche, car les voitures n'entrent pas dans la médina fortifiée. Les sources indiquent environ 175 à 185 km, soit deux heures et demie à trois heures de route, parfois plus selon la circulation dans Agadir et les pauses. Le prix dépend du type de véhicule ; nous vous le confirmons avant le trajet.",
      sections: [
        {
          heading: "La route côtière vers le nord",
          paragraphs: [
            "Le trajet quitte Agadir par la côte, passe par Tamraght, Taghazout et Tamri, puis traverse la région de l'arganier jusqu'à Essaouira. Ce n'est pas une autoroute : virages, montées et passages plus lents dans les villages. Nous vous indiquons la durée prévue à la réservation.",
            "Si vous prenez l'avion à Agadir ou à Essaouira le même jour, donnez-nous l'heure de votre vol pour que nous prévoyions la prise en charge avec assez de marge.",
          ],
        },
        {
          heading: "Les pauses en route",
          paragraphs: [
            "Un café face à l'océan, un déjeuner ou une coopérative d'argan : demandez-le à la réservation. Nous vous confirmons avant le trajet si l'arrêt est possible, et son éventuel coût. Signalez-nous aussi vos planches de surf ou sacs de kite : nous vous confirmons si et comment nous pouvons les transporter.",
          ],
        },
        {
          heading: "Taxi privé, grand taxi ou car ?",
          paragraphs: [
            "Il n'y a pas de train entre Agadir et Essaouira. Les cars CTM relient les deux villes pour moins cher par personne, mais ils partent à heures fixes de gares routières : vérifiez les horaires en vigueur auprès de la compagnie. Selon les guides, les grands taxis partagés pour Essaouira partent souvent d'Inezgane, au sud d'Agadir, quand toutes les places sont vendues.",
          ],
          list: [
            "Car ou grand taxi : moins chers par personne, départ d'une station fixe, un taxi à prévoir à chaque bout avec les bagages.",
            "Taxi privé : un prix par véhicule, de votre porte à votre hôtel ou à la porte la plus proche de votre riad, idéal pour une famille, un groupe ou beaucoup de bagages.",
          ],
        },
        {
          heading: "Départ d'Agadir, arrivée à la médina d'Essaouira",
          paragraphs: [
            "À Agadir, le chauffeur vous prend à l'entrée de votre hôtel ou de votre résidence ; indiquez l'adresse complète et, pour une location, le téléphone de l'hôte.",
            "La médina fortifiée d'Essaouira est fermée aux voitures. Le chauffeur s'arrête à la porte ou au parking le plus proche, par exemple Bab Marrakech, Bab Sbaa côté port ou Bab Doukkala au nord, selon votre riad. Des porteurs avec chariot travaillent près des portes principales ; fixez le prix avant. Les hôtels hors des remparts sont accessibles en voiture jusqu'à l'entrée.",
          ],
        },
        {
          heading: "Excursion à la journée avec le chauffeur",
          paragraphs: [
            "Essaouira est une sortie à la journée appréciée depuis Agadir, même si cela représente environ cinq à six heures de route au total. Si vous souhaitez que le chauffeur vous attende pendant la visite et vous ramène le soir, demandez-le à la réservation : nous vous confirmons si c'est possible et le prix.",
          ],
        },
      ],
      faq: [
        {
          q: "Combien coûte un taxi d'Agadir à Essaouira ?",
          topic: "cost",
          a: "Le prix dépend du type de véhicule et de vos adresses exactes. Envoyez votre trajet sur WhatsApp : nous vous confirmons un prix fixe avant le trajet.",
        },
        {
          q: "Combien de temps faut-il pour aller d'Agadir à Essaouira ?",
          a: "Les sources indiquent environ 175 à 185 km et deux heures et demie à trois heures de route, parfois plus selon la circulation dans Agadir et les pauses. Nous vous indiquons la durée prévue à la réservation.",
        },
        {
          q: "Pouvez-vous nous prendre à notre hôtel et nous déposer à notre riad ?",
          a: "Oui. Le chauffeur vous prend à votre hôtel ou appartement à Agadir. À Essaouira, les voitures n'entrent pas dans la médina fortifiée : le chauffeur s'arrête à la porte la plus proche de votre riad ; demandez à votre riad si quelqu'un peut vous y attendre.",
        },
        {
          q: "Faites-vous aussi le trajet Essaouira – Agadir ?",
          topic: "return",
          a: "Oui, nous faisons aussi le trajet d'Essaouira à Agadir : envoyez-nous le trajet dans l'autre sens sur WhatsApp.",
        },
        {
          q: "Grand taxi ou taxi privé : que choisir ?",
          a: "Le grand taxi est partagé et moins cher par place, mais il part d'une station quand il est plein, souvent hors du centre d'Agadir. Le taxi privé est réservé pour votre seul groupe, facturé par véhicule, et va de votre adresse à votre adresse. Avec des bagages, des enfants ou en groupe, la voiture privée est en général plus simple.",
        },
        {
          q: "Comment réserver ?",
          a: "Envoyez votre trajet sur WhatsApp ou appelez-nous : les deux villes, la date et l'heure, les adresses exactes de départ et d'arrivée, le nombre de passagers, les bagages et le type de véhicule souhaité (berline ou SUV, minivan ou van). Nous vous confirmons le type de véhicule et le prix avant le trajet.",
        },
      ],
    },
  },

"marrakech-ouarzazate": {
    en: {
      title: "Marrakech to Ouarzazate Taxi over the Tichka Pass | Atlas Bay",
      description:
        "Private taxi from your Marrakech hotel or riad to Ouarzazate over the High Atlas by the Tizi n'Tichka pass: about 4 hours on a mountain road, door to door.",
      h1: "Marrakech to Ouarzazate taxi",
      answer:
        "This is a private taxi with your own driver from Marrakech to Ouarzazate, over the High Atlas by the Tizi n'Tichka pass. The driver picks you up at your hotel, riad or address in Marrakech (for a medina riad, at the nearest point a car can reach) and drops you at your address in Ouarzazate. Sources put the drive at roughly 190 to 200 km and about 3.5 to 4.5 hours without stops, on a mountain road with many bends. The price depends on the vehicle type; we confirm it before the ride.",
      sections: [
        {
          heading: "The road over the High Atlas",
          paragraphs: [
            "From Marrakech the road heads south-east, then climbs into the High Atlas to the Tizi n'Tichka pass, at over 2,000 metres, before coming down towards Ouarzazate. Sources put the trip at roughly 190 to 200 km and about 3.5 to 4.5 hours without stops. It is not a motorway: the climb has long series of bends, and lorries and roadworks can slow traffic. We give you the expected journey time when you book.",
            "In winter, roughly from December to February, snow can close the pass for a few hours or more. If the weather forecast or the state of the pass affects your date, we confirm the trip with you before you set off. If anyone in your group gets car sick on bends, tell us when you book.",
          ],
        },
        {
          heading: "Stops on the way, Aït Ben Haddou",
          paragraphs: [
            "The road crosses Berber villages and viewpoints in the mountains, and the ksar of Aït Ben Haddou is near the end of the route, before Ouarzazate. If you want to stop there or anywhere else for a break, photos or a meal, ask us: we confirm whether a stop is possible and any extra cost before the ride.",
          ],
        },
        {
          heading: "Private taxi, grand taxi or bus?",
          paragraphs: [
            "There is no train to Ouarzazate. CTM and Supratours coaches run the route from their stations in Marrakech; they cost less per person but you first need to get to the station, and the coach takes longer than a car. Shared grand taxis also run between the two towns: you pay per seat and the car leaves when it is full. Check current times locally.",
          ],
          list: [
            "The coach or a shared grand taxi is cheaper per person and suits solo travelers with light luggage.",
            "A private taxi leaves at the time you choose, goes door to door and stops only for your group, which suits families, groups and a lot of luggage on a long mountain road.",
          ],
        },
        {
          heading: "Pickup in Marrakech, drop-off in Ouarzazate",
          paragraphs: [
            "Most lanes of the Marrakech medina are too narrow for cars or are pedestrian only. For a riad, the driver waits at the nearest point a car can reach, agreed when you book; ask your riad where cars collect guests and whether someone can help with luggage. Hotels outside the medina are collected at the door.",
            "In Ouarzazate, the driver takes you to your hotel, kasbah guesthouse or address. Put the full name, address and a contact phone number in your booking.",
          ],
        },
        {
          heading: "Day trip or the way back",
          paragraphs: [
            "A day trip from Marrakech to Ouarzazate and back means seven to eight hours or more on the road, so most travelers stay at least one night. If you want the driver to wait and bring you back, ask: we confirm whether that is possible and the price.",
            "We have no base in Ouarzazate. For a pickup in Ouarzazate back to Marrakech, ask us; we confirm availability and the price when you book.",
          ],
        },
      ],
      faq: [
        {
          q: "How much is a taxi from Marrakech to Ouarzazate?",
          topic: "cost",
          a: "The price depends on the vehicle type and your exact address. Send your trip on WhatsApp and we confirm a fixed price before the ride.",
        },
        {
          q: "How long is the drive from Marrakech to Ouarzazate?",
          a: "Sources put it at roughly 190 to 200 km and about 3.5 to 4.5 hours without stops, over the Tizi n'Tichka pass. Bends, traffic and winter weather can add time. We give you the expected journey time when you book.",
        },
        {
          q: "Can you pick us up at our riad or hotel in Marrakech?",
          a: "Yes. Hotels are collected at the door. For a riad in the medina, the driver waits at the nearest point a car can reach, agreed when you book.",
        },
        {
          q: "Can we book Ouarzazate to Marrakech too?",
          topic: "return",
          a: "Yes, we also drive Ouarzazate to Marrakech: send the trip the other way on WhatsApp. We have no base in Ouarzazate, so ask us; we confirm the pickup and the price when you book.",
        },
        {
          q: "Grand taxi or private taxi?",
          a: "A shared grand taxi is paid per seat and leaves when it is full. A private taxi is for your group only, leaves at your time, picks you up at your address and can stop on the way if we confirm it before the ride.",
        },
        {
          q: "How do I book?",
          a: "Send your trip on WhatsApp or call us: the two towns, date and time, exact pickup and drop-off addresses, number of passengers, luggage and the vehicle type (sedan or SUV, minivan or van). If you are flying out the same day, tell us your flight time. We confirm the vehicle type and the price before the ride.",
        },
      ],
    },
    fr: {
      title: "Taxi Marrakech Ouarzazate par le Tichka | Atlas Bay",
      description:
        "Taxi privé de votre hôtel ou riad à Marrakech jusqu'à Ouarzazate par le col du Tizi n'Tichka : environ 4 h de route de montagne, de porte à porte, prix confirmé.",
      h1: "Taxi Marrakech – Ouarzazate",
      answer:
        "C'est un taxi privé avec chauffeur de Marrakech à Ouarzazate, par le Haut Atlas et le col du Tizi n'Tichka. Le chauffeur vous prend à votre hôtel, riad ou adresse à Marrakech (pour un riad de la médina, au point accessible en voiture le plus proche) et vous dépose à votre adresse à Ouarzazate. Les sources indiquent environ 190 à 200 km, soit 3 h 30 à 4 h 30 sans arrêt, sur une route de montagne avec beaucoup de virages. Le prix dépend du type de véhicule ; nous vous le confirmons avant le trajet.",
      sections: [
        {
          heading: "La route du Haut Atlas",
          paragraphs: [
            "Depuis Marrakech, la route part vers le sud-est, monte dans le Haut Atlas jusqu'au col du Tizi n'Tichka, à plus de 2 000 mètres, puis redescend vers Ouarzazate. Les sources indiquent environ 190 à 200 km et 3 h 30 à 4 h 30 sans arrêt. Ce n'est pas une autoroute : la montée enchaîne les lacets, et les camions ou les travaux peuvent ralentir la circulation. Nous vous donnons la durée prévue à la réservation.",
            "En hiver, surtout de décembre à février, la neige peut fermer le col quelques heures, parfois davantage. Si la météo ou l'état du col concerne votre date, nous vous confirmons le trajet avant le départ. Si quelqu'un est sujet au mal des transports, dites-le-nous à la réservation.",
          ],
        },
        {
          heading: "Pauses en route, Aït Ben Haddou",
          paragraphs: [
            "La route traverse des villages berbères et des points de vue dans la montagne, et le ksar d'Aït Ben Haddou se trouve en fin de parcours, avant Ouarzazate. Pour vous y arrêter, ou ailleurs pour une pause, des photos ou un repas, demandez-nous : nous vous confirmons avant le trajet si l'arrêt est possible, et à quel prix.",
          ],
        },
        {
          heading: "Taxi privé, grand taxi ou car ?",
          paragraphs: [
            "Il n'y a pas de train pour Ouarzazate. Les cars CTM et Supratours font le trajet depuis leurs gares de Marrakech : moins chers par personne, mais il faut d'abord rejoindre la gare, et le car met plus longtemps qu'une voiture. Des grands taxis collectifs relient aussi les deux villes : on paie la place et la voiture part quand elle est pleine. Vérifiez les horaires sur place.",
          ],
          list: [
            "Le car ou le grand taxi collectif coûte moins cher par personne et convient à un voyageur seul avec peu de bagages.",
            "Le taxi privé part à l'heure choisie, va de porte à porte et ne transporte que votre groupe : pratique pour une famille, un groupe ou beaucoup de bagages sur une longue route de montagne.",
          ],
        },
        {
          heading: "Prise en charge à Marrakech, arrivée à Ouarzazate",
          paragraphs: [
            "La plupart des ruelles de la médina de Marrakech sont trop étroites pour les voitures ou piétonnes. Pour un riad, le chauffeur vous attend au point accessible en voiture le plus proche, convenu à la réservation ; demandez à votre riad où les voitures prennent les clients et si quelqu'un peut aider avec les bagages. Les hôtels hors médina sont desservis à la porte.",
            "À Ouarzazate, le chauffeur vous dépose à votre hôtel, à votre maison d'hôtes ou à votre adresse. Indiquez le nom complet, l'adresse et un téléphone de contact dans la réservation.",
          ],
        },
        {
          heading: "Aller-retour dans la journée ou retour",
          paragraphs: [
            "Un aller-retour Marrakech – Ouarzazate dans la journée représente sept à huit heures de route, voire plus : la plupart des voyageurs restent au moins une nuit. Si vous souhaitez que le chauffeur attende et vous ramène, demandez : nous vous confirmons si c'est possible, et le prix.",
            "Nous n'avons pas de base à Ouarzazate. Pour une prise en charge à Ouarzazate vers Marrakech, demandez-nous : nous vous confirmons la disponibilité et le prix à la réservation.",
          ],
        },
      ],
      faq: [
        {
          q: "Quel est le prix d'un taxi de Marrakech à Ouarzazate ?",
          topic: "cost",
          a: "Le prix dépend du type de véhicule et de votre adresse exacte. Envoyez votre trajet sur WhatsApp : nous vous confirmons un prix fixe avant le trajet.",
        },
        {
          q: "Combien de temps de Marrakech à Ouarzazate en voiture ?",
          a: "Les sources indiquent environ 190 à 200 km, soit 3 h 30 à 4 h 30 sans arrêt, par le col du Tizi n'Tichka. Les virages, la circulation et la météo d'hiver peuvent allonger le trajet. Nous vous donnons la durée prévue à la réservation.",
        },
        {
          q: "Pouvez-vous venir nous chercher à notre riad ou hôtel à Marrakech ?",
          a: "Oui. Les hôtels sont desservis à la porte. Pour un riad de la médina, le chauffeur vous attend au point accessible en voiture le plus proche, convenu à la réservation.",
        },
        {
          q: "Faites-vous aussi Ouarzazate – Marrakech ?",
          topic: "return",
          a: "Oui, nous faisons aussi le trajet d'Ouarzazate à Marrakech : envoyez le trajet dans l'autre sens sur WhatsApp. Nous n'avons pas de base à Ouarzazate : demandez-nous, nous vous confirmons la prise en charge et le prix à la réservation.",
        },
        {
          q: "Grand taxi ou taxi privé ?",
          a: "Le grand taxi collectif se paie à la place et part quand il est plein. Le taxi privé est réservé à votre groupe, part à votre heure, vient vous chercher à votre adresse et peut s'arrêter en route si nous le confirmons avant le trajet.",
        },
        {
          q: "Comment réserver ?",
          a: "Envoyez votre trajet sur WhatsApp ou appelez-nous : les deux villes, la date et l'heure, les adresses exactes de départ et d'arrivée, le nombre de passagers, les bagages et le type de véhicule (berline ou SUV, minivan ou van). Si vous prenez l'avion le jour même, indiquez l'heure de votre vol. Nous vous confirmons le type de véhicule et le prix avant le trajet.",
        },
      ],
    },
  },

  "marrakech-casablanca": {
    en: {
      title: "Marrakech to Casablanca Taxi: Private Driver | Atlas Bay",
      description:
        "Private taxi from your Marrakech hotel or riad to your Casablanca address: about 240 km by motorway, roughly 2.5 to 3 hours, door to door. Train compared honestly.",
      h1: "Marrakech to Casablanca taxi",
      answer:
        "This is a private taxi with your own driver from Marrakech to Casablanca. The driver picks you up at your hotel, riad or address in Marrakech (for a medina riad, at the nearest point a car can reach) and drives you by motorway to your hotel or address in Casablanca. Sources put the drive at roughly 240 to 250 km and about 2.5 to 3 hours, plus city traffic in Casablanca. The price depends on the vehicle type; we confirm it before the ride.",
      sections: [
        {
          heading: "A motorway drive north",
          paragraphs: [
            "The route follows the toll motorway from Marrakech north to Casablanca. Sources put it at roughly 240 to 250 km and about 2.5 to 3 hours; rush hour at the Casablanca end and your exact address can add time. We give you the expected journey time when you book, and we tell you whether tolls are included when we confirm the price.",
          ],
        },
        {
          heading: "Stops on the way",
          paragraphs: [
            "The motorway has service areas for a break. If you want a stop somewhere else on the way, ask us: we confirm whether a stop is possible and any extra cost before the ride.",
          ],
        },
        {
          heading: "Train, coach, grand taxi or private taxi?",
          paragraphs: [
            "The ONCF train is a real alternative here: trains run from Marrakech station to Casablanca, and sources put the journey at about 2 h 40 to 3 h or more, depending on the train. It costs much less per person. You still need a taxi from your riad to Marrakech station, and another one from the Casablanca station to your address. ONCF changed its timetables in 2026 because of rail works, so check current times on the ONCF website.",
            "CTM coaches also run the route from their stations, and shared grand taxis, paid per seat and leaving when full, link big towns too; both are cheaper per person and slower door to door.",
          ],
          list: [
            "The train suits solo travelers and couples with light luggage who are staying near a station.",
            "A private taxi goes door to door with no change, which suits families, groups, heavy luggage, early or late departures, and anyone catching a flight in Casablanca the same day.",
          ],
        },
        {
          heading: "Pickup at a Marrakech riad, drop-off in Casablanca",
          paragraphs: [
            "Most lanes of the Marrakech medina are too narrow for cars or are pedestrian only. For a riad, the driver waits at the nearest point a car can reach, agreed when you book; ask your riad whether someone can help with luggage. Hotels outside the medina are collected at the door.",
            "In Casablanca, the driver takes you to the hotel entrance or your address, whether you stay in the city centre, near the Corniche in Ain Diab or in a business district. For an apartment, put the full address and a contact phone number in your booking.",
          ],
        },
        {
          heading: "Day trip or the way back",
          paragraphs: [
            "A day in Casablanca from Marrakech, for example to visit the Hassan II Mosque, means about five to six hours on the road in total. If you want the driver to wait and bring you back the same day, ask: we confirm whether that is possible and the price.",
          ],
        },
      ],
      faq: [
        {
          q: "How much is a taxi from Marrakech to Casablanca?",
          topic: "cost",
          a: "The price depends on the vehicle type and your exact address. Send your trip on WhatsApp and we confirm a fixed price before the ride.",
        },
        {
          q: "How long is the drive from Marrakech to Casablanca?",
          a: "Sources put it at roughly 240 to 250 km and about 2.5 to 3 hours by motorway, more at rush hour in Casablanca. We give you the expected journey time when you book.",
        },
        {
          q: "Can you pick us up at our riad or hotel in Marrakech?",
          a: "Yes. Hotels are collected at the door. For a riad in the medina, the driver waits at the nearest point a car can reach, agreed when you book.",
        },
        {
          q: "Do you also drive Casablanca to Marrakech?",
          topic: "return",
          a: "Yes, we also drive Casablanca to Marrakech: send the trip the other way on WhatsApp.",
        },
        {
          q: "Train, grand taxi or private taxi?",
          a: "The train is cheaper per person and takes a similar time station to station, but you need a taxi at each end. A shared grand taxi is paid per seat and leaves when full. A private taxi goes from your door to your door at the time you choose, for your group only.",
        },
        {
          q: "How do I book?",
          a: "Send your trip on WhatsApp or call us: the two towns, date and time, exact pickup and drop-off addresses, number of passengers, luggage and the vehicle type (sedan or SUV, minivan or van). If you are flying out the same day, tell us your flight time. We confirm the vehicle type and the price before the ride.",
        },
      ],
    },
    fr: {
      title: "Taxi Marrakech Casablanca : chauffeur privé | Atlas Bay",
      description:
        "Taxi privé de votre hôtel ou riad à Marrakech jusqu'à votre adresse à Casablanca : environ 240 km d'autoroute, 2 h 30 à 3 h, de porte à porte. Et le train ?",
      h1: "Taxi Marrakech – Casablanca",
      answer:
        "C'est un taxi privé avec chauffeur de Marrakech à Casablanca. Le chauffeur vous prend à votre hôtel, riad ou adresse à Marrakech (pour un riad de la médina, au point accessible en voiture le plus proche) et vous conduit par l'autoroute jusqu'à votre hôtel ou votre adresse à Casablanca. Les sources indiquent environ 240 à 250 km, soit 2 h 30 à 3 h de route, plus la circulation à Casablanca. Le prix dépend du type de véhicule ; nous vous le confirmons avant le trajet.",
      sections: [
        {
          heading: "Par l'autoroute vers le nord",
          paragraphs: [
            "Le trajet suit l'autoroute à péage de Marrakech à Casablanca. Les sources indiquent environ 240 à 250 km et 2 h 30 à 3 h ; les heures de pointe à Casablanca et votre adresse exacte peuvent l'allonger. Nous vous donnons la durée prévue à la réservation et vous précisons si les péages sont inclus en confirmant le prix.",
          ],
        },
        {
          heading: "Pauses en route",
          paragraphs: [
            "L'autoroute compte des aires de service pour une pause. Pour un arrêt ailleurs sur le trajet, demandez-nous : nous vous confirmons avant le trajet si l'arrêt est possible, et à quel prix.",
          ],
        },
        {
          heading: "Train, car, grand taxi ou taxi privé ?",
          paragraphs: [
            "Ici, le train ONCF est une vraie alternative : des trains relient la gare de Marrakech à Casablanca, en 2 h 40 à 3 h ou plus selon les sources et le train. Il coûte bien moins cher par personne. Il faut quand même un taxi de votre riad à la gare de Marrakech, puis un autre de la gare de Casablanca à votre adresse. L'ONCF a modifié ses horaires en 2026 en raison des travaux ferroviaires : vérifiez les horaires du jour sur le site de l'ONCF.",
            "Les cars CTM font aussi le trajet depuis leurs gares, et des grands taxis collectifs, payés à la place et qui partent une fois pleins, relient les grandes villes : moins chers par personne, mais plus lents de porte à porte.",
          ],
          list: [
            "Le train convient à un voyageur seul ou à un couple avec peu de bagages, logé près d'une gare.",
            "Le taxi privé va de porte à porte sans changement : idéal pour une famille, un groupe, beaucoup de bagages, un départ tôt ou tard, ou un vol à prendre à Casablanca le jour même.",
          ],
        },
        {
          heading: "Départ d'un riad à Marrakech, arrivée à Casablanca",
          paragraphs: [
            "La plupart des ruelles de la médina de Marrakech sont trop étroites pour les voitures ou piétonnes. Pour un riad, le chauffeur vous attend au point accessible en voiture le plus proche, convenu à la réservation ; demandez à votre riad si quelqu'un peut aider avec les bagages. Les hôtels hors médina sont desservis à la porte.",
            "À Casablanca, le chauffeur vous dépose à l'entrée de l'hôtel ou à votre adresse, au centre-ville, près de la Corniche à Aïn Diab ou dans un quartier d'affaires. Pour un appartement, indiquez l'adresse complète et un téléphone de contact dans la réservation.",
          ],
        },
        {
          heading: "Aller-retour dans la journée ou retour",
          paragraphs: [
            "Une journée à Casablanca depuis Marrakech, par exemple pour visiter la mosquée Hassan II, représente environ cinq à six heures de route au total. Si vous souhaitez que le chauffeur attende et vous ramène le jour même, demandez : nous vous confirmons si c'est possible, et le prix.",
          ],
        },
      ],
      faq: [
        {
          q: "Quel est le prix d'un taxi de Marrakech à Casablanca ?",
          topic: "cost",
          a: "Le prix dépend du type de véhicule et de votre adresse exacte. Envoyez votre trajet sur WhatsApp : nous vous confirmons un prix fixe avant le trajet.",
        },
        {
          q: "Combien de temps de Marrakech à Casablanca en voiture ?",
          a: "Les sources indiquent environ 240 à 250 km, soit 2 h 30 à 3 h par l'autoroute, davantage aux heures de pointe à Casablanca. Nous vous donnons la durée prévue à la réservation.",
        },
        {
          q: "Pouvez-vous venir nous chercher à notre riad ou hôtel à Marrakech ?",
          a: "Oui. Les hôtels sont desservis à la porte. Pour un riad de la médina, le chauffeur vous attend au point accessible en voiture le plus proche, convenu à la réservation.",
        },
        {
          q: "Faites-vous aussi Casablanca – Marrakech ?",
          topic: "return",
          a: "Oui, nous faisons aussi le trajet de Casablanca à Marrakech : envoyez le trajet dans l'autre sens sur WhatsApp.",
        },
        {
          q: "Train, grand taxi ou taxi privé ?",
          a: "Le train coûte moins cher par personne et met un temps comparable de gare à gare, mais il faut un taxi à chaque bout. Le grand taxi collectif se paie à la place et part quand il est plein. Le taxi privé va de votre porte à votre destination, à l'heure choisie, pour votre seul groupe.",
        },
        {
          q: "Comment réserver ?",
          a: "Envoyez votre trajet sur WhatsApp ou appelez-nous : les deux villes, la date et l'heure, les adresses exactes de départ et d'arrivée, le nombre de passagers, les bagages et le type de véhicule (berline ou SUV, minivan ou van). Si vous prenez l'avion le jour même, indiquez l'heure de votre vol. Nous vous confirmons le type de véhicule et le prix avant le trajet.",
        },
      ],
    },
  },

  "tangier-chefchaouen": {
    en: {
      title: "Tangier to Chefchaouen Taxi & Private Transfer | Atlas Bay",
      description:
        "Private taxi from your Tangier hotel or riad to Chefchaouen: about 2 to 2.5 hours through the Rif, dropped as close to your riad as a car can go. Book on WhatsApp.",
      h1: "Tangier to Chefchaouen taxi",
      answer:
        "This is a private taxi with your own driver from Tangier to Chefchaouen, the blue town of the Rif mountains. The driver picks you up at your hotel, riad or address in Tangier (for a medina riad, at the nearest point a car can reach) and drops you at your hotel in Chefchaouen, or at the nearest point to your riad. Sources put the drive at roughly 110 to 120 km and about 2 to 2.5 hours, the last part on a winding mountain road. The price depends on the vehicle type; we confirm it before the ride.",
      sections: [
        {
          heading: "The road into the Rif",
          paragraphs: [
            "From Tangier the road usually runs by way of Tetouan, then climbs south into the Rif mountains. Sources put the trip at roughly 110 to 120 km and about 2 to 2.5 hours; the mountain stretch is slower than the map suggests. We give you the expected journey time when you book.",
            "If anyone in your group gets car sick on bends, tell us when you book.",
          ],
        },
        {
          heading: "Stops on the way",
          paragraphs: [
            "Some travelers like a break in Tetouan or at a viewpoint in the mountains. Ask us: we confirm whether a stop is possible and any extra cost before the ride.",
          ],
        },
        {
          heading: "Private taxi, grand taxi or bus?",
          paragraphs: [
            "There is no train to Chefchaouen. CTM coaches run from the Tangier bus station, a taxi ride from most hotels, and arrive at the Chefchaouen bus station, below the medina. Shared grand taxis also run, paid per seat and leaving when full; some travelers change in Tetouan. Both cost less per person. Check current times locally.",
          ],
          list: [
            "The coach or a shared grand taxi suits solo travelers with light luggage.",
            "A private taxi leaves at the time you choose and goes door to door with no change, which suits families, groups and a lot of luggage on a mountain road.",
          ],
        },
        {
          heading: "Medina pickup and drop-off",
          paragraphs: [
            "In Tangier, cars cannot reach most riads inside the medina or the kasbah; the driver waits at the nearest point a car can reach, agreed when you book. Hotels in the new town are collected at the door.",
            "The Chefchaouen medina is built on a hillside, with steep lanes and steps that cars cannot use. The driver stops at the nearest gate, square or car park, and you walk the last stretch, often uphill. Ask your riad which entrance is closest and whether someone can help with luggage, and put the riad's name and phone number in your booking.",
          ],
        },
        {
          heading: "Day trip or the way back",
          paragraphs: [
            "Chefchaouen is close enough for a long day trip from Tangier: about four to five hours on the road in total, plus your time in the blue streets. If you want the driver to wait and bring you back the same day, ask: we confirm whether that is possible and the price.",
          ],
        },
      ],
      faq: [
        {
          q: "How much is a taxi from Tangier to Chefchaouen?",
          topic: "cost",
          a: "The price depends on the vehicle type and your exact address. Send your trip on WhatsApp and we confirm a fixed price before the ride.",
        },
        {
          q: "How long is the drive from Tangier to Chefchaouen?",
          a: "Sources put it at roughly 110 to 120 km and about 2 to 2.5 hours, depending on traffic and the mountain road. We give you the expected journey time when you book.",
        },
        {
          q: "Can you pick us up at our riad or hotel in Tangier?",
          a: "Yes. Hotels are collected at the door. For a riad in the medina or the kasbah, the driver waits at the nearest point a car can reach, agreed when you book.",
        },
        {
          q: "Do you also drive Chefchaouen to Tangier?",
          topic: "return",
          a: "Yes, we also drive Chefchaouen to Tangier: send the trip the other way on WhatsApp.",
        },
        {
          q: "Grand taxi or private taxi?",
          a: "A shared grand taxi is paid per seat, leaves when it is full and may mean a change in Tetouan. A private taxi is for your group only, leaves at your time and goes from your address in Tangier to the nearest point to your riad in Chefchaouen.",
        },
        {
          q: "How do I book?",
          a: "Send your trip on WhatsApp or call us: the two towns, date and time, exact pickup and drop-off addresses, number of passengers, luggage and the vehicle type (sedan or SUV, minivan or van). If you are flying out the same day, tell us your flight time. We confirm the vehicle type and the price before the ride.",
        },
      ],
    },
    fr: {
      title: "Taxi Tanger Chefchaouen : chauffeur privé | Atlas Bay",
      description:
        "Taxi privé de votre hôtel ou riad à Tanger jusqu'à Chefchaouen : environ 2 h à 2 h 30 de route dans le Rif, dépose au plus près de votre riad. Réservez sur WhatsApp.",
      h1: "Taxi Tanger – Chefchaouen",
      answer:
        "C'est un taxi privé avec chauffeur de Tanger à Chefchaouen, la ville bleue du Rif. Le chauffeur vous prend à votre hôtel, riad ou adresse à Tanger (pour un riad de la médina, au point accessible en voiture le plus proche) et vous dépose à votre hôtel à Chefchaouen, ou au plus près de votre riad. Les sources indiquent environ 110 à 120 km, soit 2 h à 2 h 30 de route, la fin sur une route de montagne sinueuse. Le prix dépend du type de véhicule ; nous vous le confirmons avant le trajet.",
      sections: [
        {
          heading: "La route du Rif",
          paragraphs: [
            "Depuis Tanger, la route passe en général par Tétouan, puis monte vers le sud dans les montagnes du Rif. Les sources indiquent environ 110 à 120 km et 2 h à 2 h 30 ; la partie en montagne est plus lente que ne le laisse croire la carte. Nous vous donnons la durée prévue à la réservation.",
            "Si quelqu'un dans votre groupe est sujet au mal des transports, dites-le-nous à la réservation.",
          ],
        },
        {
          heading: "Pauses en route",
          paragraphs: [
            "Certains voyageurs aiment faire une pause à Tétouan ou à un point de vue dans la montagne. Demandez-nous : nous vous confirmons avant le trajet si l'arrêt est possible, et à quel prix.",
          ],
        },
        {
          heading: "Taxi privé, grand taxi ou car ?",
          paragraphs: [
            "Il n'y a pas de train pour Chefchaouen. Les cars CTM partent de la gare routière de Tanger, à un trajet en taxi de la plupart des hôtels, et arrivent à la gare routière de Chefchaouen, en contrebas de la médina. Des grands taxis collectifs font aussi le trajet, payés à la place et qui partent une fois pleins ; certains voyageurs changent à Tétouan. Les deux coûtent moins cher par personne. Vérifiez les horaires sur place.",
          ],
          list: [
            "Le car ou le grand taxi collectif convient à un voyageur seul avec peu de bagages.",
            "Le taxi privé part à l'heure choisie et va de porte à porte sans changement : pratique pour une famille, un groupe ou beaucoup de bagages sur une route de montagne.",
          ],
        },
        {
          heading: "Départ et arrivée dans les médinas",
          paragraphs: [
            "À Tanger, les voitures n'atteignent pas la plupart des riads de la médina ou de la kasbah : le chauffeur vous attend au point accessible en voiture le plus proche, convenu à la réservation. Les hôtels de la ville nouvelle sont desservis à la porte.",
            "La médina de Chefchaouen est bâtie à flanc de colline, avec des ruelles en pente et des escaliers inaccessibles aux voitures. Le chauffeur s'arrête à la porte, à la place ou au parking le plus proche, et vous finissez à pied, souvent en montée. Demandez à votre riad quelle entrée est la plus proche et si quelqu'un peut aider avec les bagages, et indiquez son nom et son téléphone dans la réservation.",
          ],
        },
        {
          heading: "Aller-retour dans la journée ou retour",
          paragraphs: [
            "Chefchaouen se visite en une longue journée depuis Tanger : environ quatre à cinq heures de route au total, plus le temps dans les ruelles bleues. Si vous souhaitez que le chauffeur attende et vous ramène le jour même, demandez : nous vous confirmons si c'est possible, et le prix.",
          ],
        },
      ],
      faq: [
        {
          q: "Quel est le prix d'un taxi de Tanger à Chefchaouen ?",
          topic: "cost",
          a: "Le prix dépend du type de véhicule et de votre adresse exacte. Envoyez votre trajet sur WhatsApp : nous vous confirmons un prix fixe avant le trajet.",
        },
        {
          q: "Combien de temps de Tanger à Chefchaouen en voiture ?",
          a: "Les sources indiquent environ 110 à 120 km, soit 2 h à 2 h 30 selon la circulation et la route de montagne. Nous vous donnons la durée prévue à la réservation.",
        },
        {
          q: "Pouvez-vous venir nous chercher à notre riad ou hôtel à Tanger ?",
          a: "Oui. Les hôtels sont desservis à la porte. Pour un riad de la médina ou de la kasbah, le chauffeur vous attend au point accessible en voiture le plus proche, convenu à la réservation.",
        },
        {
          q: "Faites-vous aussi Chefchaouen – Tanger ?",
          topic: "return",
          a: "Oui, nous faisons aussi le trajet de Chefchaouen à Tanger : envoyez le trajet dans l'autre sens sur WhatsApp.",
        },
        {
          q: "Grand taxi ou taxi privé ?",
          a: "Le grand taxi collectif se paie à la place, part quand il est plein et peut imposer un changement à Tétouan. Le taxi privé est réservé à votre groupe, part à votre heure et va de votre adresse à Tanger jusqu'au plus près de votre riad à Chefchaouen.",
        },
        {
          q: "Comment réserver ?",
          a: "Envoyez votre trajet sur WhatsApp ou appelez-nous : les deux villes, la date et l'heure, les adresses exactes de départ et d'arrivée, le nombre de passagers, les bagages et le type de véhicule (berline ou SUV, minivan ou van). Si vous prenez l'avion le jour même, indiquez l'heure de votre vol. Nous vous confirmons le type de véhicule et le prix avant le trajet.",
        },
      ],
    },
  },

  "fes-chefchaouen": {
    en: {
      title: "Fes to Chefchaouen Taxi & Private Transfer | Atlas Bay",
      description:
        "Private taxi from your Fes riad or hotel to Chefchaouen: about 3.5 to 4 hours through Ouazzane and the Rif, from the medina gate to near your riad. Book on WhatsApp.",
      h1: "Fes to Chefchaouen taxi",
      answer:
        "This is a private taxi with your own driver from Fes to Chefchaouen, the blue town of the Rif mountains. The driver picks you up at your hotel or address in Fes, or for a riad in the medina at a gate on its edge such as Bab Boujloud, and drops you at your hotel in Chefchaouen or the nearest point to your riad. Sources put the drive at roughly 195 to 210 km and about 3.5 to 4 hours without stops, the last part on a winding mountain road. The price depends on the vehicle type; we confirm it before the ride.",
      sections: [
        {
          heading: "The road north to the Rif",
          paragraphs: [
            "From Fes the road heads north across farmland, usually by way of Ouazzane, then climbs into the Rif mountains on a winding road. There is no motorway for the whole way. Sources put the trip at roughly 195 to 210 km and about 3.5 to 4 hours without stops; map apps are often too optimistic on the mountain stretch. We give you the expected journey time when you book.",
            "If anyone in your group gets car sick on bends, tell us when you book.",
          ],
        },
        {
          heading: "Stops on the way",
          paragraphs: [
            "It is a long drive, and many travelers want a break for coffee or a meal, for example around Ouazzane. Ask us: we confirm whether a stop is possible and any extra cost before the ride.",
          ],
        },
        {
          heading: "Private taxi, grand taxi or bus?",
          paragraphs: [
            "There is no train to Chefchaouen. CTM coaches run from Fes, from their station in the new town, and sources put the ride at four hours or more. Sources disagree on shared grand taxis: some describe direct cars from Fes, others a change in Ouazzane. They are paid per seat and leave when full. Coach and grand taxi cost less per person; check current times locally.",
          ],
          list: [
            "The coach suits solo travelers with light luggage who do not mind getting to the station.",
            "A private taxi leaves at the time you choose and goes from the medina gate to Chefchaouen with no change, which suits families, groups and a lot of luggage on a long mountain road.",
          ],
        },
        {
          heading: "Leaving the Fes medina, arriving in Chefchaouen",
          paragraphs: [
            "Cars cannot enter the lanes of the Fes medina (Fes el-Bali). For a riad, the driver waits at a gate or square on its edge, such as Bab Boujloud, Bab Guissa or R'cif, agreed when you book. Ask your riad which gate is closest and whether someone can carry your luggage there. Hotels in the new town are collected at the door.",
            "The Chefchaouen medina is built on a hillside, with steep lanes and steps that cars cannot use. The driver stops at the nearest gate, square or car park, and you walk the last stretch, often uphill. Put the riad's name and phone number in your booking.",
          ],
        },
        {
          heading: "Day trip or the way back",
          paragraphs: [
            "A day trip from Fes to Chefchaouen and back means seven to eight hours on the road, so most travelers stay at least one night. If you still want the driver to wait and bring you back the same day, ask: we confirm whether that is possible and the price.",
          ],
        },
      ],
      faq: [
        {
          q: "How much is a taxi from Fes to Chefchaouen?",
          topic: "cost",
          a: "The price depends on the vehicle type and your exact address. Send your trip on WhatsApp and we confirm a fixed price before the ride.",
        },
        {
          q: "How long is the drive from Fes to Chefchaouen?",
          a: "Sources put it at roughly 195 to 210 km and about 3.5 to 4 hours without stops, depending on traffic and the mountain road. We give you the expected journey time when you book.",
        },
        {
          q: "Can you pick us up at our riad or hotel in Fes?",
          a: "Hotels are collected at the door. For a riad in the medina, the driver waits at a gate or square on its edge, such as Bab Boujloud, Bab Guissa or R'cif, agreed when you book.",
        },
        {
          q: "Do you also drive Chefchaouen to Fes?",
          topic: "return",
          a: "Yes, we also drive Chefchaouen to Fes: send the trip the other way on WhatsApp.",
        },
        {
          q: "Grand taxi or private taxi?",
          a: "A shared grand taxi is paid per seat, leaves when it is full and may mean a change in Ouazzane. A private taxi is for your group only, leaves at your time and goes from the edge of the Fes medina, or your hotel, to the nearest point to your riad in Chefchaouen.",
        },
        {
          q: "How do I book?",
          a: "Send your trip on WhatsApp or call us: the two towns, date and time, exact pickup and drop-off addresses, number of passengers, luggage and the vehicle type (sedan or SUV, minivan or van). If you are flying out the same day, tell us your flight time. We confirm the vehicle type and the price before the ride.",
        },
      ],
    },
    fr: {
      title: "Taxi Fès Chefchaouen : chauffeur privé | Atlas Bay",
      description:
        "Taxi privé de votre riad ou hôtel à Fès jusqu'à Chefchaouen : environ 3 h 30 à 4 h par Ouazzane et le Rif, de la porte de la médina au plus près de votre riad.",
      h1: "Taxi Fès – Chefchaouen",
      answer:
        "C'est un taxi privé avec chauffeur de Fès à Chefchaouen, la ville bleue du Rif. Le chauffeur vous prend à votre hôtel ou adresse à Fès, ou, pour un riad de la médina, à une porte en bordure comme Bab Boujloud, et vous dépose à votre hôtel à Chefchaouen ou au plus près de votre riad. Les sources indiquent environ 195 à 210 km, soit 3 h 30 à 4 h sans arrêt, la fin sur une route de montagne sinueuse. Le prix dépend du type de véhicule ; nous vous le confirmons avant le trajet.",
      sections: [
        {
          heading: "Vers le nord et le Rif",
          paragraphs: [
            "Depuis Fès, la route traverse les plaines agricoles vers le nord, en général par Ouazzane, puis monte dans les montagnes du Rif avec de nombreux virages. Il n'y a pas d'autoroute sur tout le trajet. Les sources indiquent environ 195 à 210 km et 3 h 30 à 4 h sans arrêt ; les applications de cartes sont souvent trop optimistes sur la partie en montagne. Nous vous donnons la durée prévue à la réservation.",
            "Si quelqu'un dans votre groupe est sujet au mal des transports, dites-le-nous à la réservation.",
          ],
        },
        {
          heading: "Pauses en route",
          paragraphs: [
            "Le trajet est long, et beaucoup de voyageurs veulent une pause café ou repas, par exemple vers Ouazzane. Demandez-nous : nous vous confirmons avant le trajet si l'arrêt est possible, et à quel prix.",
          ],
        },
        {
          heading: "Taxi privé, grand taxi ou car ?",
          paragraphs: [
            "Il n'y a pas de train pour Chefchaouen. Les cars CTM partent de leur gare de la ville nouvelle de Fès, et les sources indiquent quatre heures de trajet ou plus. Les sources ne s'accordent pas sur les grands taxis collectifs : certaines décrivent des voitures directes depuis Fès, d'autres un changement à Ouazzane. Ils se paient à la place et partent une fois pleins. Car et grand taxi coûtent moins cher par personne ; vérifiez les horaires sur place.",
          ],
          list: [
            "Le car convient à un voyageur seul avec peu de bagages, prêt à rejoindre la gare.",
            "Le taxi privé part à l'heure choisie et va de la porte de la médina jusqu'à Chefchaouen sans changement : pratique pour une famille, un groupe ou beaucoup de bagages sur une longue route de montagne.",
          ],
        },
        {
          heading: "Départ de la médina de Fès, arrivée à Chefchaouen",
          paragraphs: [
            "Les voitures n'entrent pas dans les ruelles de la médina de Fès (Fès el-Bali). Pour un riad, le chauffeur vous attend à une porte ou une place en bordure, comme Bab Boujloud, Bab Guissa ou R'cif, convenue à la réservation. Demandez à votre riad quelle porte est la plus proche et si quelqu'un peut y porter vos bagages. Les hôtels de la ville nouvelle sont desservis à la porte.",
            "La médina de Chefchaouen est bâtie à flanc de colline, avec des ruelles en pente et des escaliers inaccessibles aux voitures. Le chauffeur s'arrête à la porte, à la place ou au parking le plus proche, et vous finissez à pied, souvent en montée. Indiquez le nom et le téléphone du riad dans la réservation.",
          ],
        },
        {
          heading: "Aller-retour dans la journée ou retour",
          paragraphs: [
            "Un aller-retour Fès – Chefchaouen dans la journée représente sept à huit heures de route : la plupart des voyageurs restent au moins une nuit. Si vous souhaitez tout de même que le chauffeur attende et vous ramène le jour même, demandez : nous vous confirmons si c'est possible, et le prix.",
          ],
        },
      ],
      faq: [
        {
          q: "Quel est le prix d'un taxi de Fès à Chefchaouen ?",
          topic: "cost",
          a: "Le prix dépend du type de véhicule et de votre adresse exacte. Envoyez votre trajet sur WhatsApp : nous vous confirmons un prix fixe avant le trajet.",
        },
        {
          q: "Combien de temps de Fès à Chefchaouen en voiture ?",
          a: "Les sources indiquent environ 195 à 210 km, soit 3 h 30 à 4 h sans arrêt selon la circulation et la route de montagne. Nous vous donnons la durée prévue à la réservation.",
        },
        {
          q: "Pouvez-vous venir nous chercher à notre riad ou hôtel à Fès ?",
          a: "Les hôtels sont desservis à la porte. Pour un riad de la médina, le chauffeur vous attend à une porte ou une place en bordure, comme Bab Boujloud, Bab Guissa ou R'cif, convenue à la réservation.",
        },
        {
          q: "Faites-vous aussi Chefchaouen – Fès ?",
          topic: "return",
          a: "Oui, nous faisons aussi le trajet de Chefchaouen à Fès : envoyez le trajet dans l'autre sens sur WhatsApp.",
        },
        {
          q: "Grand taxi ou taxi privé ?",
          a: "Le grand taxi collectif se paie à la place, part quand il est plein et peut imposer un changement à Ouazzane. Le taxi privé est réservé à votre groupe, part à votre heure et va de la médina de Fès, ou de votre hôtel, jusqu'au plus près de votre riad à Chefchaouen.",
        },
        {
          q: "Comment réserver ?",
          a: "Envoyez votre trajet sur WhatsApp ou appelez-nous : les deux villes, la date et l'heure, les adresses exactes de départ et d'arrivée, le nombre de passagers, les bagages et le type de véhicule (berline ou SUV, minivan ou van). Si vous prenez l'avion le jour même, indiquez l'heure de votre vol. Nous vous confirmons le type de véhicule et le prix avant le trajet.",
        },
      ],
    },
  },
};
