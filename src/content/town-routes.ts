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
      title: "Marrakech to Essaouira Taxi: Private Driver | AtlasTaxiTransfers",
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
      title: "Taxi Marrakech Essaouira : chauffeur privé | AtlasTaxiTransfers",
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
      title: "Marrakech to Agadir Taxi: Private Driver | AtlasTaxiTransfers",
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
      title: "Taxi Marrakech Agadir : chauffeur privé | AtlasTaxiTransfers",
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
      title: "Agadir to Taghazout & Tamraght Taxi: Private Driver | AtlasTaxiTransfers",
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
      title: "Taxi Agadir Taghazout et Tamraght : chauffeur privé | AtlasTaxiTransfers",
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
      title: "Agadir to Essaouira Taxi: Private Driver | AtlasTaxiTransfers",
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
      title: "Taxi Agadir Essaouira : chauffeur privé | AtlasTaxiTransfers",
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
      title: "Marrakech to Ouarzazate Taxi over the Tichka Pass | AtlasTaxiTransfers",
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
      title: "Taxi Marrakech Ouarzazate par le Tichka | AtlasTaxiTransfers",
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
      title: "Marrakech to Casablanca Taxi: Private Driver | AtlasTaxiTransfers",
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
      title: "Taxi Marrakech Casablanca : chauffeur privé | AtlasTaxiTransfers",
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
      title: "Tangier to Chefchaouen Taxi & Private Transfer | AtlasTaxiTransfers",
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
      title: "Taxi Tanger Chefchaouen : chauffeur privé | AtlasTaxiTransfers",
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
      title: "Fes to Chefchaouen Taxi & Private Transfer | AtlasTaxiTransfers",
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
      title: "Taxi Fès Chefchaouen : chauffeur privé | AtlasTaxiTransfers",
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
  "tangier-tetouan": {
    en: {
      title: "Tangier to Tetouan Taxi & Private Driver | AtlasTaxiTransfers",
      description:
        "Private taxi from your Tangier hotel or riad to Tetouan: about an hour by road, dropped as close to your riad as a car can go. Price confirmed on WhatsApp.",
      h1: "Tangier to Tetouan taxi",
      answer:
        "This is a private taxi with your own driver from Tangier to Tetouan, the white city between the Rif mountains and the Mediterranean. The driver picks you up at your hotel, riad or address in Tangier (for a medina riad, at the nearest point a car can reach) and drops you at your hotel in Tetouan, or at the nearest point to your riad. Sources put the drive at roughly 57 to 65 km and about 1 hour to 1 hour 15 minutes, depending on traffic. The price depends on the vehicle type; we confirm it before the ride.",
      sections: [
        {
          heading: "The road from Tangier to Tetouan",
          paragraphs: [
            "Tetouan lies east of Tangier, inland from the Mediterranean coast. Sources put the trip at roughly 57 to 65 km and about an hour; traffic coming into Tetouan, especially at weekends, can add time. We give you the expected journey time when you book.",
            "Some travelers ask for a stop on the way, for example for photos or a coffee. Ask us: we confirm whether a stop is possible and any extra cost before the ride.",
          ],
        },
        {
          heading: "Private taxi, grand taxi or bus?",
          paragraphs: [
            "There is no train to Tetouan. CTM coaches link the Tangier and Tetouan bus stations, and shared grand taxis run between the two cities: they are paid per seat and leave when all seats are sold, which can mean a wait. Both cost less per person. Check current times locally.",
          ],
          list: [
            "The coach or a shared grand taxi suits solo travelers with light luggage.",
            "A private taxi is for your group only, leaves at the time you choose and goes from door to door with no station transfer, which suits families, groups and a lot of luggage.",
          ],
        },
        {
          heading: "Medina pickup and drop-off",
          paragraphs: [
            "In Tangier, cars cannot reach most riads inside the medina or the kasbah; the driver waits at the nearest point a car can reach, agreed when you book. Hotels in the new town are collected at the door.",
            "The lanes of the Tetouan medina are too narrow for cars. The driver stops at the nearest gate, square or car park, and you walk the last stretch. Ask your riad which entrance to use and whether someone can meet you, and put the riad's name and phone number in your booking. Hotels in the new town, or on the coast nearby such as Martil or Cabo Negro, are reached by car up to the entrance: give the full address.",
          ],
        },
        {
          heading: "Day trip or the way back",
          paragraphs: [
            "Tetouan is close enough for a day trip from Tangier: about two hours on the road in total, leaving most of the day for the medina. If you want the driver to wait and bring you back the same day, ask: we confirm whether that is possible and the price.",
          ],
        },
      ],
      faq: [
        {
          q: "How much is a taxi from Tangier to Tetouan?",
          topic: "cost",
          a: "The price depends on the vehicle type and your exact address. Send your trip on WhatsApp and we confirm a fixed price before the ride.",
        },
        {
          q: "How long is the drive from Tangier to Tetouan?",
          a: "Sources put it at roughly 57 to 65 km and about 1 hour to 1 hour 15 minutes, depending on traffic. We give you the expected journey time when you book.",
        },
        {
          q: "Can you pick us up at our riad or hotel in Tangier?",
          a: "Yes. Hotels are collected at the door. For a riad in the medina or the kasbah, the driver waits at the nearest point a car can reach, agreed when you book.",
        },
        {
          q: "Do you also drive Tetouan to Tangier?",
          topic: "return",
          a: "Yes, we also drive Tetouan to Tangier: send the trip the other way on WhatsApp.",
        },
        {
          q: "Grand taxi or private taxi?",
          a: "A shared grand taxi is paid per seat, leaves when it is full and runs from taxi stand to taxi stand. A private taxi is for your group only, leaves at your time and goes from your address in Tangier to your hotel, or the nearest point to your riad, in Tetouan.",
        },
        {
          q: "How do I book?",
          a: "Send your trip on WhatsApp or call us: the two towns, date and time, exact pickup and drop-off addresses, number of passengers, luggage and the vehicle type (sedan or SUV, minivan or van). If you are flying out the same day, tell us your flight time. We confirm the vehicle type and the price before the ride.",
        },
      ],
    },
    fr: {
      title: "Taxi Tanger Tétouan : chauffeur privé | AtlasTaxiTransfers",
      description:
        "Taxi privé de votre hôtel ou riad à Tanger jusqu'à Tétouan : environ une heure de route, dépose au plus près de votre riad. Prix confirmé sur WhatsApp.",
      h1: "Taxi Tanger – Tétouan",
      answer:
        "C'est un taxi privé avec chauffeur de Tanger à Tétouan, la ville blanche entre le Rif et la Méditerranée. Le chauffeur vous prend à votre hôtel, riad ou adresse à Tanger (pour un riad de la médina, au point accessible en voiture le plus proche) et vous dépose à votre hôtel à Tétouan, ou au plus près de votre riad. Les sources indiquent environ 57 à 65 km, soit 1 h à 1 h 15 de route selon la circulation. Le prix dépend du type de véhicule ; nous vous le confirmons avant le trajet.",
      sections: [
        {
          heading: "La route de Tanger à Tétouan",
          paragraphs: [
            "Tétouan se trouve à l'est de Tanger, en retrait de la côte méditerranéenne. Les sources indiquent environ 57 à 65 km et une heure de route ; l'entrée dans Tétouan, surtout le week-end, peut rallonger le trajet. Nous vous donnons la durée prévue à la réservation.",
            "Certains voyageurs demandent une pause en route, pour une photo ou un café. Demandez-nous : nous vous confirmons avant le trajet si l'arrêt est possible, et à quel prix.",
          ],
        },
        {
          heading: "Taxi privé, grand taxi ou car ?",
          paragraphs: [
            "Il n'y a pas de train pour Tétouan. Les cars CTM relient les gares routières de Tanger et de Tétouan, et des grands taxis collectifs font le trajet entre les deux villes : ils se paient à la place et partent une fois toutes les places vendues, ce qui peut imposer une attente. Les deux coûtent moins cher par personne. Vérifiez les horaires sur place.",
          ],
          list: [
            "Le car ou le grand taxi collectif convient à un voyageur seul avec peu de bagages.",
            "Le taxi privé est réservé à votre groupe, part à l'heure choisie et va de porte à porte sans passer par une gare : pratique pour une famille, un groupe ou beaucoup de bagages.",
          ],
        },
        {
          heading: "Départ et arrivée dans les médinas",
          paragraphs: [
            "À Tanger, les voitures n'atteignent pas la plupart des riads de la médina ou de la kasbah : le chauffeur vous attend au point accessible en voiture le plus proche, convenu à la réservation. Les hôtels de la ville nouvelle sont desservis à la porte.",
            "Les ruelles de la médina de Tétouan sont trop étroites pour les voitures. Le chauffeur s'arrête à la porte, à la place ou au parking le plus proche, et vous finissez à pied. Demandez à votre riad quelle entrée utiliser et si quelqu'un peut vous accueillir, et indiquez son nom et son téléphone dans la réservation. Les hôtels de la ville nouvelle, ou de la côte voisine comme Martil ou Cabo Negro, sont desservis jusqu'à l'entrée : donnez l'adresse complète.",
          ],
        },
        {
          heading: "Aller-retour dans la journée ou retour",
          paragraphs: [
            "Tétouan se visite en une journée depuis Tanger : environ deux heures de route au total, ce qui laisse l'essentiel de la journée pour la médina. Si vous souhaitez que le chauffeur attende et vous ramène le jour même, demandez : nous vous confirmons si c'est possible, et le prix.",
          ],
        },
      ],
      faq: [
        {
          q: "Quel est le prix d'un taxi de Tanger à Tétouan ?",
          topic: "cost",
          a: "Le prix dépend du type de véhicule et de votre adresse exacte. Envoyez votre trajet sur WhatsApp : nous vous confirmons un prix fixe avant le trajet.",
        },
        {
          q: "Combien de temps de Tanger à Tétouan en voiture ?",
          a: "Les sources indiquent environ 57 à 65 km, soit 1 h à 1 h 15 selon la circulation. Nous vous donnons la durée prévue à la réservation.",
        },
        {
          q: "Pouvez-vous venir nous chercher à notre riad ou hôtel à Tanger ?",
          a: "Oui. Les hôtels sont desservis à la porte. Pour un riad de la médina ou de la kasbah, le chauffeur vous attend au point accessible en voiture le plus proche, convenu à la réservation.",
        },
        {
          q: "Faites-vous aussi Tétouan – Tanger ?",
          topic: "return",
          a: "Oui, nous faisons aussi le trajet de Tétouan à Tanger : envoyez le trajet dans l'autre sens sur WhatsApp.",
        },
        {
          q: "Grand taxi ou taxi privé ?",
          a: "Le grand taxi collectif se paie à la place, part quand il est plein et va de station en station. Le taxi privé est réservé à votre groupe, part à votre heure et va de votre adresse à Tanger jusqu'à votre hôtel, ou au plus près de votre riad, à Tétouan.",
        },
        {
          q: "Comment réserver ?",
          a: "Envoyez votre trajet sur WhatsApp ou appelez-nous : les deux villes, la date et l'heure, les adresses exactes de départ et d'arrivée, le nombre de passagers, les bagages et le type de véhicule (berline ou SUV, minivan ou van). Si vous prenez l'avion le jour même, indiquez l'heure de votre vol. Nous vous confirmons le type de véhicule et le prix avant le trajet.",
        },
      ],
    },
  },

  "tangier-asilah": {
    en: {
      title: "Tangier to Asilah Taxi & Private Driver | AtlasTaxiTransfers",
      description:
        "Private taxi from your Tangier hotel or riad to Asilah on the Atlantic coast: about 40 to 50 minutes, dropped outside the medina walls. Book on WhatsApp.",
      h1: "Tangier to Asilah taxi",
      answer:
        "This is a private taxi with your own driver from Tangier to Asilah, the small walled seaside town south of Tangier. The driver picks you up at your hotel, riad or address in Tangier (for a medina riad, at the nearest point a car can reach) and drops you at your hotel in Asilah, or at the nearest gate or car park for a riad in the walled medina. Sources put the drive at roughly 40 to 48 km and about 40 to 50 minutes, depending on traffic and where you start in Tangier. The price depends on the vehicle type; we confirm it before the ride.",
      sections: [
        {
          heading: "The road south along the coast",
          paragraphs: [
            "Asilah lies south of Tangier on the Atlantic coast. Sources put the trip at roughly 40 to 48 km and 40 to 50 minutes; the time depends mostly on traffic leaving Tangier. We give you the expected journey time when you book.",
            "If you want a stop on the way, for example at a beach or viewpoint, ask us: we confirm whether a stop is possible and any extra cost before the ride.",
          ],
        },
        {
          heading: "Private taxi, train or grand taxi?",
          paragraphs: [
            "Asilah has an ONCF train station on the line from Tangier, and the ride is short, but you need a taxi to Tangier station and the Asilah station lies outside the old town. Check current times on the ONCF website. Shared grand taxis also run between the two towns, paid per seat and leaving when full. Train and grand taxi cost less per person.",
          ],
          list: [
            "The train or a shared grand taxi suits solo travelers with light luggage.",
            "A private taxi is for your group only, leaves at your time and goes door to door with no change, which suits families, groups and a lot of luggage.",
          ],
        },
        {
          heading: "Medina pickup and drop-off",
          paragraphs: [
            "In Tangier, cars cannot reach most riads inside the medina or the kasbah; the driver waits at the nearest point a car can reach, agreed when you book. Hotels in the new town are collected at the door.",
            "The walled medina of Asilah is closed to cars. The driver stops at the nearest gate or car park outside the walls, and you walk the last stretch. Ask your riad which gate to use and whether someone can meet you, and put the riad's name and phone number in your booking. Hotels and apartments outside the walls are reached by car up to the entrance.",
          ],
        },
        {
          heading: "Day trip or the way back",
          paragraphs: [
            "Asilah is an easy day trip from Tangier: well under two hours on the road in total, with the rest of the day for the whitewashed lanes, the ramparts and the seafront. If you want the driver to wait and bring you back the same day, ask: we confirm whether that is possible and the price.",
          ],
        },
      ],
      faq: [
        {
          q: "How much is a taxi from Tangier to Asilah?",
          topic: "cost",
          a: "The price depends on the vehicle type and your exact address. Send your trip on WhatsApp and we confirm a fixed price before the ride.",
        },
        {
          q: "How long is the drive from Tangier to Asilah?",
          a: "Sources put it at roughly 40 to 48 km and about 40 to 50 minutes, depending on traffic. We give you the expected journey time when you book.",
        },
        {
          q: "Can you pick us up at our riad or hotel in Tangier?",
          a: "Yes. Hotels are collected at the door. For a riad in the medina or the kasbah, the driver waits at the nearest point a car can reach, agreed when you book.",
        },
        {
          q: "Do you also drive Asilah to Tangier?",
          topic: "return",
          a: "Yes, we also drive Asilah to Tangier: send the trip the other way on WhatsApp.",
        },
        {
          q: "Grand taxi or private taxi?",
          a: "A shared grand taxi is paid per seat, leaves when it is full and runs between taxi stands. A private taxi is for your group only, leaves at your time and goes from your address in Tangier to your hotel, or the nearest gate to your riad, in Asilah.",
        },
        {
          q: "How do I book?",
          a: "Send your trip on WhatsApp or call us: the two towns, date and time, exact pickup and drop-off addresses, number of passengers, luggage and the vehicle type (sedan or SUV, minivan or van). If you are flying out the same day, tell us your flight time. We confirm the vehicle type and the price before the ride.",
        },
      ],
    },
    fr: {
      title: "Taxi Tanger Asilah : chauffeur privé | AtlasTaxiTransfers",
      description:
        "Taxi privé de votre hôtel ou riad à Tanger jusqu'à Asilah, sur l'Atlantique : environ 40 à 50 minutes, dépose au pied des remparts. Réservez sur WhatsApp.",
      h1: "Taxi Tanger – Asilah",
      answer:
        "C'est un taxi privé avec chauffeur de Tanger à Asilah, la petite ville fortifiée au bord de l'Atlantique, au sud de Tanger. Le chauffeur vous prend à votre hôtel, riad ou adresse à Tanger (pour un riad de la médina, au point accessible en voiture le plus proche) et vous dépose à votre hôtel à Asilah, ou à la porte ou au parking le plus proche pour un riad dans la médina. Les sources indiquent environ 40 à 48 km, soit 40 à 50 minutes de route selon la circulation et votre point de départ à Tanger. Le prix dépend du type de véhicule ; nous vous le confirmons avant le trajet.",
      sections: [
        {
          heading: "La route du sud, le long de la côte",
          paragraphs: [
            "Asilah se trouve au sud de Tanger, sur la côte atlantique. Les sources indiquent environ 40 à 48 km et 40 à 50 minutes ; la durée dépend surtout de la circulation à la sortie de Tanger. Nous vous donnons la durée prévue à la réservation.",
            "Si vous souhaitez une pause en route, à une plage ou un point de vue, demandez-nous : nous vous confirmons avant le trajet si l'arrêt est possible, et à quel prix.",
          ],
        },
        {
          heading: "Taxi privé, train ou grand taxi ?",
          paragraphs: [
            "Asilah a une gare ONCF sur la ligne de Tanger, et le trajet est court, mais il faut un taxi jusqu'à la gare de Tanger, et la gare d'Asilah est en dehors de la vieille ville. Vérifiez les horaires sur le site de l'ONCF. Des grands taxis collectifs relient aussi les deux villes, payés à la place et qui partent une fois pleins. Train et grand taxi coûtent moins cher par personne.",
          ],
          list: [
            "Le train ou le grand taxi collectif convient à un voyageur seul avec peu de bagages.",
            "Le taxi privé est réservé à votre groupe, part à votre heure et va de porte à porte sans changement : pratique pour une famille, un groupe ou beaucoup de bagages.",
          ],
        },
        {
          heading: "Départ et arrivée dans les médinas",
          paragraphs: [
            "À Tanger, les voitures n'atteignent pas la plupart des riads de la médina ou de la kasbah : le chauffeur vous attend au point accessible en voiture le plus proche, convenu à la réservation. Les hôtels de la ville nouvelle sont desservis à la porte.",
            "La médina fortifiée d'Asilah est fermée aux voitures. Le chauffeur s'arrête à la porte ou au parking le plus proche, à l'extérieur des remparts, et vous finissez à pied. Demandez à votre riad quelle porte utiliser et si quelqu'un peut vous accueillir, et indiquez son nom et son téléphone dans la réservation. Les hôtels et appartements hors des remparts sont desservis jusqu'à l'entrée.",
          ],
        },
        {
          heading: "Aller-retour dans la journée ou retour",
          paragraphs: [
            "Asilah se visite facilement dans la journée depuis Tanger : bien moins de deux heures de route au total, et le reste du temps pour les ruelles blanches, les remparts et le front de mer. Si vous souhaitez que le chauffeur attende et vous ramène le jour même, demandez : nous vous confirmons si c'est possible, et le prix.",
          ],
        },
      ],
      faq: [
        {
          q: "Quel est le prix d'un taxi de Tanger à Asilah ?",
          topic: "cost",
          a: "Le prix dépend du type de véhicule et de votre adresse exacte. Envoyez votre trajet sur WhatsApp : nous vous confirmons un prix fixe avant le trajet.",
        },
        {
          q: "Combien de temps de Tanger à Asilah en voiture ?",
          a: "Les sources indiquent environ 40 à 48 km, soit 40 à 50 minutes selon la circulation. Nous vous donnons la durée prévue à la réservation.",
        },
        {
          q: "Pouvez-vous venir nous chercher à notre riad ou hôtel à Tanger ?",
          a: "Oui. Les hôtels sont desservis à la porte. Pour un riad de la médina ou de la kasbah, le chauffeur vous attend au point accessible en voiture le plus proche, convenu à la réservation.",
        },
        {
          q: "Faites-vous aussi Asilah – Tanger ?",
          topic: "return",
          a: "Oui, nous faisons aussi le trajet d'Asilah à Tanger : envoyez le trajet dans l'autre sens sur WhatsApp.",
        },
        {
          q: "Grand taxi ou taxi privé ?",
          a: "Le grand taxi collectif se paie à la place, part quand il est plein et va de station en station. Le taxi privé est réservé à votre groupe, part à votre heure et va de votre adresse à Tanger jusqu'à votre hôtel, ou à la porte la plus proche de votre riad, à Asilah.",
        },
        {
          q: "Comment réserver ?",
          a: "Envoyez votre trajet sur WhatsApp ou appelez-nous : les deux villes, la date et l'heure, les adresses exactes de départ et d'arrivée, le nombre de passagers, les bagages et le type de véhicule (berline ou SUV, minivan ou van). Si vous prenez l'avion le jour même, indiquez l'heure de votre vol. Nous vous confirmons le type de véhicule et le prix avant le trajet.",
        },
      ],
    },
  },

  "rabat-chefchaouen": {
    en: {
      title: "Rabat to Chefchaouen Taxi & Private Transfer | AtlasTaxiTransfers",
      description:
        "Private taxi from your Rabat hotel or riad to Chefchaouen: roughly 245 to 250 km, about 4 hours north into the Rif, dropped near your riad. Book on WhatsApp.",
      h1: "Rabat to Chefchaouen taxi",
      answer:
        "This is a private taxi with your own driver from Rabat to Chefchaouen, the blue town of the Rif mountains. The driver picks you up at your hotel, riad or address in Rabat (for a medina riad, at the nearest point a car can reach) and drops you at your hotel in Chefchaouen, or at the nearest point to your riad. Sources put the drive at roughly 245 to 250 km and about 3 hours 45 minutes to 4 hours 30 minutes, the last part on winding mountain roads. The price depends on the vehicle type; we confirm it before the ride.",
      sections: [
        {
          heading: "Motorway north, then the Rif",
          paragraphs: [
            "The route heads north from Rabat along the coast by motorway, then turns inland for slower, winding roads into the Rif mountains. Sources put the trip at roughly 245 to 250 km and about 3 hours 45 minutes to 4 hours 30 minutes before breaks. We give you the expected journey time when you book, and we tell you whether tolls are included when we confirm the price.",
            "If anyone in your group gets car sick on bends, tell us when you book.",
          ],
        },
        {
          heading: "Stops on the way",
          paragraphs: [
            "On a drive of around four hours, many travelers want a break for coffee or lunch. Ask us: we confirm whether a stop is possible and any extra cost before the ride.",
          ],
        },
        {
          heading: "Private taxi, bus or train?",
          paragraphs: [
            "There is no train to Chefchaouen. CTM runs coaches from Rabat to the Chefchaouen bus station, below the medina; sources list few departures and around five hours on board. Another option is the Al Boraq high-speed train from Rabat-Agdal to Tangier, then about two to two and a half hours by road. ONCF changed its timetables in 2026 because of rail works, so check current times on the ONCF and CTM websites. Coach and train cost less per person.",
          ],
          list: [
            "The coach suits solo travelers with light luggage and a flexible schedule.",
            "A private taxi leaves at the time you choose and goes door to door with no change, which suits families, groups and a lot of luggage on a mountain road.",
          ],
        },
        {
          heading: "Medina pickup and drop-off",
          paragraphs: [
            "In Rabat, cars cannot drive into the lanes of the medina or the Kasbah of the Udayas; for a riad, the driver waits at the nearest point a car can reach, agreed when you book. Hotels in the newer districts are collected at the door.",
            "The Chefchaouen medina is built on a hillside, with steep lanes and steps that cars cannot use. The driver stops at the nearest gate, square or car park, and you walk the last stretch, often uphill. Ask your riad which entrance is closest and whether someone can help with luggage, and put the riad's name and phone number in your booking.",
          ],
        },
        {
          heading: "Day trip or the way back",
          paragraphs: [
            "A same-day return from Rabat means around eight hours on the road, so most travelers stay at least one night in Chefchaouen and book the return separately. If you still want the driver to wait and bring you back the same day, ask: we confirm whether that is possible and the price.",
          ],
        },
      ],
      faq: [
        {
          q: "How much is a taxi from Rabat to Chefchaouen?",
          topic: "cost",
          a: "The price depends on the vehicle type and your exact address. Send your trip on WhatsApp and we confirm a fixed price before the ride.",
        },
        {
          q: "How long is the drive from Rabat to Chefchaouen?",
          a: "Sources put it at roughly 245 to 250 km and about 3 hours 45 minutes to 4 hours 30 minutes, before breaks, depending on traffic and the mountain roads. We give you the expected journey time when you book.",
        },
        {
          q: "Can you pick us up at our riad or hotel in Rabat?",
          a: "Yes. Hotels are collected at the door. For a riad in the medina or the Kasbah of the Udayas, the driver waits at the nearest point a car can reach, agreed when you book.",
        },
        {
          q: "Do you also drive Chefchaouen to Rabat?",
          topic: "return",
          a: "Yes, we also drive Chefchaouen to Rabat: send the trip the other way on WhatsApp.",
        },
        {
          q: "Grand taxi or private taxi?",
          a: "Shared grand taxis mostly run shorter hops between neighbouring towns, so going from Rabat to Chefchaouen that way usually means several changes. A private taxi is for your group only, leaves at your time and goes from your address in Rabat to the nearest point to your riad in Chefchaouen with no change.",
        },
        {
          q: "How do I book?",
          a: "Send your trip on WhatsApp or call us: the two towns, date and time, exact pickup and drop-off addresses, number of passengers, luggage and the vehicle type (sedan or SUV, minivan or van). If you are flying out the same day, tell us your flight time. We confirm the vehicle type and the price before the ride.",
        },
      ],
    },
    fr: {
      title: "Taxi Rabat Chefchaouen : chauffeur privé | AtlasTaxiTransfers",
      description:
        "Taxi privé de votre hôtel ou riad à Rabat jusqu'à Chefchaouen : environ 245 à 250 km, près de 4 h de route vers le Rif, dépose au plus près du riad.",
      h1: "Taxi Rabat – Chefchaouen",
      answer:
        "C'est un taxi privé avec chauffeur de Rabat à Chefchaouen, la ville bleue du Rif. Le chauffeur vous prend à votre hôtel, riad ou adresse à Rabat (pour un riad de la médina, au point accessible en voiture le plus proche) et vous dépose à votre hôtel à Chefchaouen, ou au plus près de votre riad. Les sources indiquent environ 245 à 250 km, soit 3 h 45 à 4 h 30 de route, la fin sur des routes de montagne sinueuses. Le prix dépend du type de véhicule ; nous vous le confirmons avant le trajet.",
      sections: [
        {
          heading: "Autoroute vers le nord, puis le Rif",
          paragraphs: [
            "La route remonte vers le nord le long de la côte par l'autoroute, puis part dans les terres sur des routes plus lentes et sinueuses à travers le Rif. Les sources indiquent environ 245 à 250 km et 3 h 45 à 4 h 30 hors pauses. Nous vous donnons la durée prévue à la réservation, et nous vous disons si les péages sont inclus en confirmant le prix.",
            "Si quelqu'un dans votre groupe est sujet au mal des transports, dites-le-nous à la réservation.",
          ],
        },
        {
          heading: "Pauses en route",
          paragraphs: [
            "Sur environ quatre heures de route, beaucoup de voyageurs veulent une pause café ou déjeuner. Demandez-nous : nous vous confirmons avant le trajet si l'arrêt est possible, et à quel prix.",
          ],
        },
        {
          heading: "Taxi privé, car ou train ?",
          paragraphs: [
            "Il n'y a pas de train pour Chefchaouen. La CTM assure des cars de Rabat jusqu'à la gare routière de Chefchaouen, en contrebas de la médina ; les sources indiquent peu de départs et environ cinq heures de trajet. Autre option : le train à grande vitesse Al Boraq de Rabat-Agdal à Tanger, puis environ 2 h à 2 h 30 de route. L'ONCF a modifié ses horaires en 2026 en raison de travaux : vérifiez les horaires sur les sites de l'ONCF et de la CTM. Car et train coûtent moins cher par personne.",
          ],
          list: [
            "Le car convient à un voyageur seul avec peu de bagages et un emploi du temps souple.",
            "Le taxi privé part à l'heure choisie et va de porte à porte sans changement : pratique pour une famille, un groupe ou beaucoup de bagages sur une route de montagne.",
          ],
        },
        {
          heading: "Départ et arrivée dans les médinas",
          paragraphs: [
            "À Rabat, les voitures n'entrent pas dans les ruelles de la médina ni de la kasbah des Oudayas : pour un riad, le chauffeur vous attend au point accessible en voiture le plus proche, convenu à la réservation. Les hôtels des quartiers modernes sont desservis à la porte.",
            "La médina de Chefchaouen est bâtie à flanc de colline, avec des ruelles en pente et des escaliers inaccessibles aux voitures. Le chauffeur s'arrête à la porte, à la place ou au parking le plus proche, et vous finissez à pied, souvent en montée. Demandez à votre riad quelle entrée est la plus proche et si quelqu'un peut aider avec les bagages, et indiquez son nom et son téléphone dans la réservation.",
          ],
        },
        {
          heading: "Aller-retour dans la journée ou retour",
          paragraphs: [
            "Un aller-retour dans la journée depuis Rabat représente environ huit heures de route : la plupart des voyageurs passent au moins une nuit à Chefchaouen et réservent le retour à part. Si vous souhaitez malgré tout que le chauffeur attende et vous ramène le jour même, demandez : nous vous confirmons si c'est possible, et le prix.",
          ],
        },
      ],
      faq: [
        {
          q: "Quel est le prix d'un taxi de Rabat à Chefchaouen ?",
          topic: "cost",
          a: "Le prix dépend du type de véhicule et de votre adresse exacte. Envoyez votre trajet sur WhatsApp : nous vous confirmons un prix fixe avant le trajet.",
        },
        {
          q: "Combien de temps de Rabat à Chefchaouen en voiture ?",
          a: "Les sources indiquent environ 245 à 250 km, soit 3 h 45 à 4 h 30 hors pauses, selon la circulation et les routes de montagne. Nous vous donnons la durée prévue à la réservation.",
        },
        {
          q: "Pouvez-vous venir nous chercher à notre riad ou hôtel à Rabat ?",
          a: "Oui. Les hôtels sont desservis à la porte. Pour un riad de la médina ou de la kasbah des Oudayas, le chauffeur vous attend au point accessible en voiture le plus proche, convenu à la réservation.",
        },
        {
          q: "Faites-vous aussi Chefchaouen – Rabat ?",
          topic: "return",
          a: "Oui, nous faisons aussi le trajet de Chefchaouen à Rabat : envoyez le trajet dans l'autre sens sur WhatsApp.",
        },
        {
          q: "Grand taxi ou taxi privé ?",
          a: "Les grands taxis collectifs font surtout de courts trajets entre villes voisines : aller de Rabat à Chefchaouen de cette façon impose en général plusieurs changements. Le taxi privé est réservé à votre groupe, part à votre heure et va sans changement de votre adresse à Rabat jusqu'au plus près de votre riad à Chefchaouen.",
        },
        {
          q: "Comment réserver ?",
          a: "Envoyez votre trajet sur WhatsApp ou appelez-nous : les deux villes, la date et l'heure, les adresses exactes de départ et d'arrivée, le nombre de passagers, les bagages et le type de véhicule (berline ou SUV, minivan ou van). Si vous prenez l'avion le jour même, indiquez l'heure de votre vol. Nous vous confirmons le type de véhicule et le prix avant le trajet.",
        },
      ],
    },
  },

  "casablanca-chefchaouen": {
    en: {
      title: "Casablanca to Chefchaouen Taxi & Transfer | AtlasTaxiTransfers",
      description:
        "Private taxi from your Casablanca hotel to Chefchaouen: roughly 335 to 345 km, about 4.5 to 5.5 hours of driving north into the Rif. Price confirmed on WhatsApp.",
      h1: "Casablanca to Chefchaouen taxi",
      answer:
        "This is a private taxi with your own driver from Casablanca to Chefchaouen, the blue town of the Rif mountains: a long drive in a car booked for your group only. The driver picks you up at your hotel, apartment or address in Casablanca (for a medina address, at the nearest point a car can reach) and drops you at your hotel in Chefchaouen, or at the nearest point to your riad. Sources put the drive at roughly 335 to 345 km and about 4.5 to 5.5 hours of driving, before breaks. The price depends on the vehicle type; we confirm it before the ride.",
      sections: [
        {
          heading: "Motorway north, then the Rif",
          paragraphs: [
            "The route follows the toll motorway north past Rabat and Kenitra, then leaves it for slower, winding roads into the Rif mountains for the last part. With a break, many travelers count five to six hours door to door. We give you the expected journey time when you book, and we tell you whether tolls are included when we confirm the price.",
            "If anyone in your group gets car sick on bends, tell us when you book.",
          ],
        },
        {
          heading: "Stops on the way",
          paragraphs: [
            "On a trip this long, most travelers want at least one break, and some like to see Rabat or another town on the way. Ask us: we confirm whether each stop is possible, and any extra cost, before the ride.",
          ],
        },
        {
          heading: "Private taxi, train or bus?",
          paragraphs: [
            "Chefchaouen has no train station. By rail, you take the Al Boraq high-speed train from Casa-Voyageurs to Tangier, then travel about two to two and a half hours by road. ONCF changed its timetables in 2026 because of rail works, so check current times on the ONCF website. CTM also runs a coach from Casablanca to Chefchaouen; sources list few departures and around six hours or more on board. Train and coach cost less per person.",
          ],
          list: [
            "The train or coach suits solo travelers and couples with light luggage.",
            "A private taxi leaves at the time you choose and goes door to door with no change, which suits families, groups, heavy luggage and a long mountain road.",
          ],
        },
        {
          heading: "Pickup in Casablanca, drop-off in the blue town",
          paragraphs: [
            "In Casablanca, hotels and apartments are collected at the door. For an address in the old medina, the driver waits at the nearest point a car can reach, agreed when you book.",
            "The Chefchaouen medina is built on a hillside, with steep lanes and steps that cars cannot use. The driver stops at the nearest gate, square or car park, and you walk the last stretch, often uphill. Ask your riad which entrance is closest and whether someone can help with luggage, and put the riad's name and phone number in your booking.",
          ],
        },
        {
          heading: "One way, or the way back on another day",
          paragraphs: [
            "With around ten hours on the road for a round trip, Casablanca to Chefchaouen is not a day trip for most people. Travelers usually stay a few nights and book the return for another day, or go on to Tangier, Tetouan or Fes. Ask us and we plan the trips with you; we confirm each price before the ride.",
          ],
        },
      ],
      faq: [
        {
          q: "How much is a taxi from Casablanca to Chefchaouen?",
          topic: "cost",
          a: "The price depends on the vehicle type and your exact address. Send your trip on WhatsApp and we confirm a fixed price before the ride.",
        },
        {
          q: "How long is the drive from Casablanca to Chefchaouen?",
          a: "Sources put it at roughly 335 to 345 km and about 4.5 to 5.5 hours of driving, before breaks, depending on traffic and the mountain roads. We give you the expected journey time when you book.",
        },
        {
          q: "Can you pick us up at our hotel in Casablanca?",
          a: "Yes. Hotels and apartments are collected at the door. For an address in the old medina, the driver waits at the nearest point a car can reach, agreed when you book.",
        },
        {
          q: "Do you also drive Chefchaouen to Casablanca?",
          topic: "return",
          a: "Yes, we also drive Chefchaouen to Casablanca: send the trip the other way on WhatsApp.",
        },
        {
          q: "Grand taxi or private taxi?",
          a: "Shared grand taxis mostly run shorter hops between neighbouring towns, so Casablanca to Chefchaouen that way means several changes over a long day. A private taxi is for your group only, leaves at your time and goes from your address in Casablanca to the nearest point to your riad in Chefchaouen with no change.",
        },
        {
          q: "How do I book?",
          a: "Send your trip on WhatsApp or call us: the two towns, date and time, exact pickup and drop-off addresses, number of passengers, luggage and the vehicle type (sedan or SUV, minivan or van). If you are flying out the same day, tell us your flight time. We confirm the vehicle type and the price before the ride.",
        },
      ],
    },
    fr: {
      title: "Taxi Casablanca Chefchaouen : chauffeur privé | AtlasTaxiTransfers",
      description:
        "Taxi privé de votre hôtel à Casablanca jusqu'à Chefchaouen : environ 335 à 345 km, 4 h 30 à 5 h 30 de route vers le Rif. Prix confirmé sur WhatsApp.",
      h1: "Taxi Casablanca – Chefchaouen",
      answer:
        "C'est un taxi privé avec chauffeur de Casablanca à Chefchaouen, la ville bleue du Rif : un long trajet dans une voiture réservée à votre seul groupe. Le chauffeur vous prend à votre hôtel, appartement ou adresse à Casablanca (pour une adresse dans la médina, au point accessible en voiture le plus proche) et vous dépose à votre hôtel à Chefchaouen, ou au plus près de votre riad. Les sources indiquent environ 335 à 345 km, soit 4 h 30 à 5 h 30 de conduite hors pauses. Le prix dépend du type de véhicule ; nous vous le confirmons avant le trajet.",
      sections: [
        {
          heading: "Autoroute vers le nord, puis le Rif",
          paragraphs: [
            "La route suit l'autoroute à péage vers le nord, après Rabat et Kénitra, puis la quitte pour des routes plus lentes et sinueuses à travers le Rif sur la dernière partie. Avec une pause, beaucoup de voyageurs comptent cinq à six heures de porte à porte. Nous vous donnons la durée prévue à la réservation, et nous vous disons si les péages sont inclus en confirmant le prix.",
            "Si quelqu'un dans votre groupe est sujet au mal des transports, dites-le-nous à la réservation.",
          ],
        },
        {
          heading: "Pauses en route",
          paragraphs: [
            "Sur un trajet aussi long, la plupart des voyageurs veulent au moins une pause, et certains aiment voir Rabat ou une autre ville en chemin. Demandez-nous : nous vous confirmons avant le trajet si chaque arrêt est possible, et à quel prix.",
          ],
        },
        {
          heading: "Taxi privé, train ou car ?",
          paragraphs: [
            "Chefchaouen n'a pas de gare. En train, vous prenez l'Al Boraq à grande vitesse de Casa-Voyageurs à Tanger, puis environ 2 h à 2 h 30 de route. L'ONCF a modifié ses horaires en 2026 en raison de travaux : vérifiez les horaires sur le site de l'ONCF. La CTM assure aussi un car de Casablanca à Chefchaouen ; les sources indiquent peu de départs et six heures de trajet ou plus. Train et car coûtent moins cher par personne.",
          ],
          list: [
            "Le train ou le car convient à un voyageur seul ou à un couple avec peu de bagages.",
            "Le taxi privé part à l'heure choisie et va de porte à porte sans changement : pratique pour une famille, un groupe, de gros bagages et une longue route de montagne.",
          ],
        },
        {
          heading: "Départ à Casablanca, arrivée dans la ville bleue",
          paragraphs: [
            "À Casablanca, les hôtels et appartements sont desservis à la porte. Pour une adresse dans l'ancienne médina, le chauffeur vous attend au point accessible en voiture le plus proche, convenu à la réservation.",
            "La médina de Chefchaouen est bâtie à flanc de colline, avec des ruelles en pente et des escaliers inaccessibles aux voitures. Le chauffeur s'arrête à la porte, à la place ou au parking le plus proche, et vous finissez à pied, souvent en montée. Demandez à votre riad quelle entrée est la plus proche et si quelqu'un peut aider avec les bagages, et indiquez son nom et son téléphone dans la réservation.",
          ],
        },
        {
          heading: "Aller simple, ou retour un autre jour",
          paragraphs: [
            "Avec une dizaine d'heures de route pour l'aller-retour, Casablanca – Chefchaouen n'est pas une excursion à la journée pour la plupart des voyageurs. On reste en général quelques nuits et on réserve le retour pour un autre jour, ou on continue vers Tanger, Tétouan ou Fès. Demandez-nous et nous organisons les trajets avec vous ; nous vous confirmons chaque prix avant le trajet.",
          ],
        },
      ],
      faq: [
        {
          q: "Quel est le prix d'un taxi de Casablanca à Chefchaouen ?",
          topic: "cost",
          a: "Le prix dépend du type de véhicule et de votre adresse exacte. Envoyez votre trajet sur WhatsApp : nous vous confirmons un prix fixe avant le trajet.",
        },
        {
          q: "Combien de temps de Casablanca à Chefchaouen en voiture ?",
          a: "Les sources indiquent environ 335 à 345 km, soit 4 h 30 à 5 h 30 de conduite hors pauses, selon la circulation et les routes de montagne. Nous vous donnons la durée prévue à la réservation.",
        },
        {
          q: "Pouvez-vous venir nous chercher à notre hôtel à Casablanca ?",
          a: "Oui. Les hôtels et appartements sont desservis à la porte. Pour une adresse dans l'ancienne médina, le chauffeur vous attend au point accessible en voiture le plus proche, convenu à la réservation.",
        },
        {
          q: "Faites-vous aussi Chefchaouen – Casablanca ?",
          topic: "return",
          a: "Oui, nous faisons aussi le trajet de Chefchaouen à Casablanca : envoyez le trajet dans l'autre sens sur WhatsApp.",
        },
        {
          q: "Grand taxi ou taxi privé ?",
          a: "Les grands taxis collectifs font surtout de courts trajets entre villes voisines : aller de Casablanca à Chefchaouen de cette façon impose plusieurs changements sur une longue journée. Le taxi privé est réservé à votre groupe, part à votre heure et va sans changement de votre adresse à Casablanca jusqu'au plus près de votre riad à Chefchaouen.",
        },
        {
          q: "Comment réserver ?",
          a: "Envoyez votre trajet sur WhatsApp ou appelez-nous : les deux villes, la date et l'heure, les adresses exactes de départ et d'arrivée, le nombre de passagers, les bagages et le type de véhicule (berline ou SUV, minivan ou van). Si vous prenez l'avion le jour même, indiquez l'heure de votre vol. Nous vous confirmons le type de véhicule et le prix avant le trajet.",
        },
      ],
    },
  },

  "casablanca-tangier": {
    en: {
      title: "Casablanca to Tangier Taxi by Road, Door to Door | AtlasTaxiTransfers",
      description:
        "Private taxi from your Casablanca hotel to your Tangier hotel or riad: roughly 335 to 345 km by motorway, about 3.5 to 4 hours, no change. Book on WhatsApp.",
      h1: "Casablanca to Tangier taxi",
      answer:
        "This is a private taxi with your own driver from Casablanca to Tangier, in a car booked for your group only. The driver picks you up at your hotel, apartment or address in Casablanca (for a medina address, at the nearest point a car can reach) and drives north by motorway to your hotel in Tangier, or to the nearest point a car can reach for a riad in the medina or the kasbah. Sources put the drive at roughly 335 to 345 km and about 3.5 to 4 hours, depending on traffic. The price depends on the vehicle type; we confirm it before the ride.",
      sections: [
        {
          heading: "The motorway north along the coast",
          paragraphs: [
            "The route follows the toll motorway north past Rabat and Kenitra to Tangier. Sources put it at roughly 335 to 345 km and about 3.5 to 4 hours; traffic leaving Casablanca and around Rabat makes the biggest difference. We give you the expected journey time when you book, and we tell you whether tolls are included when we confirm the price.",
          ],
        },
        {
          heading: "Stops on the way",
          paragraphs: [
            "Some travelers break the trip in Rabat or Asilah, or simply want a coffee stop. Ask us: we confirm whether each stop is possible, and any extra cost, before the ride.",
          ],
        },
        {
          heading: "Al Boraq train or private taxi?",
          paragraphs: [
            "The Al Boraq high-speed train links Casa-Voyageurs to Tanger-Ville by way of Rabat-Agdal and Kenitra, and sources put the ride at a little over two hours, faster than the road. You still need a taxi to Casa-Voyageurs and another from Tanger-Ville station to your hotel. ONCF changed its timetables in 2026 because of rail works, so check current times on the ONCF website. CTM coaches also run between the two cities, more slowly. Train and coach cost less per person.",
          ],
          list: [
            "The train suits solo travelers and couples with light luggage who are happy to change at the stations.",
            "A private taxi goes door to door with no change and leaves when you want: easier for families, groups, heavy luggage, late departures and stops on the way.",
          ],
        },
        {
          heading: "Pickup in Casablanca, drop-off in the Tangier medina",
          paragraphs: [
            "In Casablanca, hotels and apartments are collected at the door. For an address in the old medina, the driver waits at the nearest point a car can reach, agreed when you book.",
            "Many lanes in the Tangier medina and kasbah are too narrow or steep for cars. The driver stops at the nearest point a car can reach; ask your riad where cars drop guests and whether someone can help with luggage, and put its name and phone number in your booking.",
          ],
        },
        {
          heading: "One way, or the way back on another day",
          paragraphs: [
            "With seven hours or more on the road for a round trip, most travelers do this trip one way and book the return for another day, or come back by train. If you want the driver to wait and bring you back the same day, ask: we confirm whether that is possible and the price.",
          ],
        },
      ],
      faq: [
        {
          q: "How much is a taxi from Casablanca to Tangier?",
          topic: "cost",
          a: "The price depends on the vehicle type and your exact address. Send your trip on WhatsApp and we confirm a fixed price before the ride.",
        },
        {
          q: "How long is the drive from Casablanca to Tangier?",
          a: "Sources put it at roughly 335 to 345 km and about 3.5 to 4 hours by motorway, depending on traffic and your exact addresses. We give you the expected journey time when you book.",
        },
        {
          q: "Can you pick us up at our hotel in Casablanca?",
          a: "Yes. Hotels and apartments are collected at the door. For an address in the old medina, the driver waits at the nearest point a car can reach, agreed when you book.",
        },
        {
          q: "Do you also drive Tangier to Casablanca?",
          topic: "return",
          a: "Yes, we also drive Tangier to Casablanca: send the trip the other way on WhatsApp.",
        },
        {
          q: "Grand taxi or private taxi?",
          a: "Shared grand taxis mostly run shorter hops between neighbouring towns, so they are not a practical way to cover Casablanca to Tangier in one go; the train or a coach is the usual budget option. A private taxi is for your group only and goes from your address in Casablanca to your hotel or riad in Tangier with no change.",
        },
        {
          q: "How do I book?",
          a: "Send your trip on WhatsApp or call us: the two towns, date and time, exact pickup and drop-off addresses, number of passengers, luggage and the vehicle type (sedan or SUV, minivan or van). If you are flying out the same day, tell us your flight time. We confirm the vehicle type and the price before the ride.",
        },
      ],
    },
    fr: {
      title: "Taxi Casablanca Tanger : chauffeur privé | AtlasTaxiTransfers",
      description:
        "Taxi privé de votre hôtel à Casablanca jusqu'à votre hôtel ou riad à Tanger : environ 335 à 345 km d'autoroute, 3 h 30 à 4 h, sans changement.",
      h1: "Taxi Casablanca – Tanger",
      answer:
        "C'est un taxi privé avec chauffeur de Casablanca à Tanger, dans une voiture réservée à votre seul groupe. Le chauffeur vous prend à votre hôtel, appartement ou adresse à Casablanca (pour une adresse dans la médina, au point accessible en voiture le plus proche) et remonte vers le nord par l'autoroute jusqu'à votre hôtel à Tanger, ou jusqu'au point accessible en voiture le plus proche pour un riad de la médina ou de la kasbah. Les sources indiquent environ 335 à 345 km, soit 3 h 30 à 4 h de route selon la circulation. Le prix dépend du type de véhicule ; nous vous le confirmons avant le trajet.",
      sections: [
        {
          heading: "L'autoroute du nord, le long de la côte",
          paragraphs: [
            "La route suit l'autoroute à péage vers le nord, par Rabat et Kénitra, jusqu'à Tanger. Les sources indiquent environ 335 à 345 km et 3 h 30 à 4 h ; la circulation à la sortie de Casablanca et autour de Rabat fait la plus grande différence. Nous vous donnons la durée prévue à la réservation, et nous vous disons si les péages sont inclus en confirmant le prix.",
          ],
        },
        {
          heading: "Pauses en route",
          paragraphs: [
            "Certains voyageurs font une étape à Rabat ou à Asilah, ou veulent simplement une pause café. Demandez-nous : nous vous confirmons avant le trajet si chaque arrêt est possible, et à quel prix.",
          ],
        },
        {
          heading: "Train Al Boraq ou taxi privé ?",
          paragraphs: [
            "Le train à grande vitesse Al Boraq relie Casa-Voyageurs à Tanger-Ville via Rabat-Agdal et Kénitra ; les sources indiquent un peu plus de deux heures, plus rapide que la route. Il faut tout de même un taxi jusqu'à Casa-Voyageurs, puis un autre de la gare de Tanger-Ville à votre hôtel. L'ONCF a modifié ses horaires en 2026 en raison de travaux : vérifiez les horaires sur le site de l'ONCF. Des cars CTM relient aussi les deux villes, plus lentement. Train et car coûtent moins cher par personne.",
          ],
          list: [
            "Le train convient à un voyageur seul ou à un couple avec peu de bagages, à l'aise avec les correspondances en gare.",
            "Le taxi privé va de porte à porte sans changement et part quand vous voulez : pratique pour une famille, un groupe, de gros bagages, un départ tardif ou des pauses en route.",
          ],
        },
        {
          heading: "Départ à Casablanca, arrivée dans la médina de Tanger",
          paragraphs: [
            "À Casablanca, les hôtels et appartements sont desservis à la porte. Pour une adresse dans l'ancienne médina, le chauffeur vous attend au point accessible en voiture le plus proche, convenu à la réservation.",
            "Beaucoup de ruelles de la médina et de la kasbah de Tanger sont trop étroites ou trop raides pour les voitures. Le chauffeur s'arrête au point accessible le plus proche ; demandez à votre riad où les voitures déposent les clients et si quelqu'un peut aider avec les bagages, et indiquez son nom et son téléphone dans la réservation.",
          ],
        },
        {
          heading: "Aller simple, ou retour un autre jour",
          paragraphs: [
            "Avec sept heures de route ou plus pour l'aller-retour, la plupart des voyageurs font ce trajet en aller simple et réservent le retour pour un autre jour, ou rentrent en train. Si vous souhaitez que le chauffeur attende et vous ramène le jour même, demandez : nous vous confirmons si c'est possible, et le prix.",
          ],
        },
      ],
      faq: [
        {
          q: "Quel est le prix d'un taxi de Casablanca à Tanger ?",
          topic: "cost",
          a: "Le prix dépend du type de véhicule et de votre adresse exacte. Envoyez votre trajet sur WhatsApp : nous vous confirmons un prix fixe avant le trajet.",
        },
        {
          q: "Combien de temps de Casablanca à Tanger en voiture ?",
          a: "Les sources indiquent environ 335 à 345 km, soit 3 h 30 à 4 h d'autoroute selon la circulation et vos adresses exactes. Nous vous donnons la durée prévue à la réservation.",
        },
        {
          q: "Pouvez-vous venir nous chercher à notre hôtel à Casablanca ?",
          a: "Oui. Les hôtels et appartements sont desservis à la porte. Pour une adresse dans l'ancienne médina, le chauffeur vous attend au point accessible en voiture le plus proche, convenu à la réservation.",
        },
        {
          q: "Faites-vous aussi Tanger – Casablanca ?",
          topic: "return",
          a: "Oui, nous faisons aussi le trajet de Tanger à Casablanca : envoyez le trajet dans l'autre sens sur WhatsApp.",
        },
        {
          q: "Grand taxi ou taxi privé ?",
          a: "Les grands taxis collectifs font surtout de courts trajets entre villes voisines : ce n'est pas une solution pratique pour Casablanca – Tanger d'une traite ; le train ou le car est l'option économique habituelle. Le taxi privé est réservé à votre groupe et va sans changement de votre adresse à Casablanca jusqu'à votre hôtel ou riad à Tanger.",
        },
        {
          q: "Comment réserver ?",
          a: "Envoyez votre trajet sur WhatsApp ou appelez-nous : les deux villes, la date et l'heure, les adresses exactes de départ et d'arrivée, le nombre de passagers, les bagages et le type de véhicule (berline ou SUV, minivan ou van). Si vous prenez l'avion le jour même, indiquez l'heure de votre vol. Nous vous confirmons le type de véhicule et le prix avant le trajet.",
        },
      ],
    },
  },
  "casablanca-rabat": {
    en: {
      title: "Casablanca to Rabat Taxi: Private Driver | AtlasTaxiTransfers",
      description:
        "Private taxi from your Casablanca hotel or address to Rabat: about 90 km by motorway, roughly 1 to 1.5 hours, door to door. Train, bus and grand taxi compared.",
      h1: "Casablanca to Rabat taxi",
      answer:
        "This is a private taxi with your own driver from Casablanca to Rabat. The driver picks you up at your hotel, apartment or address in Casablanca and drives you by motorway to your hotel or address in Rabat; for a riad in the Rabat medina or the Kasbah of the Udayas, drop-off is at the nearest point a car can reach, agreed when you book. Sources put the drive at roughly 87 to 95 km and about 1 to 1.5 hours, depending on traffic at both ends. The price depends on the vehicle type; we confirm it before the ride.",
      sections: [
        {
          heading: "A short motorway drive up the coast",
          paragraphs: [
            "The route follows the toll motorway north along the Atlantic coast from Casablanca to Rabat. Sources put it at roughly 87 to 95 km and about an hour without traffic; rush hour in Casablanca or at the entrance to Rabat can add a lot. We give you the expected journey time when you book, and we tell you whether tolls are included when we confirm the price.",
            "If you are flying out the same day, tell us your flight time so we can plan the pickup with enough margin.",
          ],
        },
        {
          heading: "Stops on the way",
          paragraphs: [
            "The trip is short, but some travelers want a stop on the way or a detour in Casablanca before leaving, for example to see the Hassan II Mosque from outside. Ask us: we confirm whether a stop is possible and any extra cost before the ride.",
          ],
        },
        {
          heading: "Train, bus, grand taxi or private taxi?",
          paragraphs: [
            "The ONCF train is the obvious alternative on this route: sources describe trains about every hour from Casa Port or Casa Voyageurs to Rabat Ville or Rabat Agdal, in about an hour, and Al Boraq high-speed trains also stop at Rabat Agdal. It costs much less per person. You still need a taxi to the station in Casablanca and another one from the Rabat station to your address. ONCF changed its timetables in 2026 because of rail works, so check current times on the ONCF website.",
            "CTM coaches also run between the two cities, and shared grand taxis link them too: paid per seat, they leave when all six seats are sold, with very little room for bags. Sources disagree on where they leave from in Casablanca, so ask locally.",
          ],
          list: [
            "The train suits solo travelers and couples with light luggage who are staying near a station.",
            "A private taxi goes door to door at the time you choose, for your group only, which suits families, groups, heavy luggage and early or late departures.",
          ],
        },
        {
          heading: "Pickup in Casablanca, drop-off in the Rabat medina",
          paragraphs: [
            "In Casablanca, the driver collects you at the hotel entrance or your address, whether you stay in the city centre, near the Corniche in Ain Diab or in a business district. For an apartment, put the full address and a contact phone number in your booking.",
            "Cars cannot drive into the lanes of the Rabat medina or the Kasbah of the Udayas. For a riad, the driver stops at the nearest gate or street a car can reach, agreed when you book; ask your riad which point is closest and whether someone can help with luggage. Hotels in the new town and in Agdal are reached at the door.",
          ],
        },
        {
          heading: "Day trip to Rabat with the driver waiting",
          paragraphs: [
            "Rabat is close enough for a day trip from Casablanca: about two to three hours on the road in total, plus your visit to the Kasbah, the Hassan Tower or the medina. If you want the driver to wait and bring you back the same day, ask when you book: we confirm whether that is possible and the price.",
          ],
        },
      ],
      faq: [
        {
          q: "How much is a taxi from Casablanca to Rabat?",
          topic: "cost",
          a: "The price depends on the vehicle type and your exact addresses. Send your trip on WhatsApp and we confirm a fixed price before the ride.",
        },
        {
          q: "How long is the drive from Casablanca to Rabat?",
          a: "Sources put it at roughly 87 to 95 km and about 1 to 1.5 hours by motorway, more at rush hour. We give you the expected journey time when you book.",
        },
        {
          q: "Can you pick us up at our hotel in Casablanca and drop us at our riad in Rabat?",
          a: "Yes. Hotels and addresses in Casablanca are collected at the door. For a riad in the Rabat medina or the Kasbah, the driver stops at the nearest point a car can reach, agreed when you book.",
        },
        {
          q: "Do you also drive Rabat to Casablanca?",
          topic: "return",
          a: "Yes, we also drive Rabat to Casablanca: send the trip the other way on WhatsApp.",
        },
        {
          q: "Train, grand taxi or private taxi?",
          a: "The train is cheaper per person and takes about an hour station to station, but you need a taxi at each end. A shared grand taxi is paid per seat and leaves when full. A private taxi goes from your door to your door at the time you choose, for your group only.",
        },
        {
          q: "How do I book?",
          a: "Send your trip on WhatsApp or call us: the two towns, date and time, exact pickup and drop-off addresses, number of passengers, luggage and the vehicle type (sedan or SUV, minivan or van). If you are flying out the same day, tell us your flight time. We confirm the vehicle type and the price before the ride.",
        },
      ],
    },
    fr: {
      title: "Taxi Casablanca Rabat : transfert et chauffeur privé | AtlasTaxiTransfers",
      description:
        "Taxi privé de votre hôtel ou adresse à Casablanca jusqu'à Rabat : environ 90 km d'autoroute, 1 h à 1 h 30 de porte à porte. Train, car et grand taxi comparés.",
      h1: "Taxi Casablanca – Rabat",
      answer:
        "C'est un taxi privé avec chauffeur de Casablanca à Rabat. Le chauffeur vous prend à votre hôtel, appartement ou adresse à Casablanca et vous conduit par l'autoroute jusqu'à votre hôtel ou votre adresse à Rabat ; pour un riad de la médina ou de la kasbah des Oudayas, la dépose se fait au point accessible en voiture le plus proche, convenu à la réservation. Les sources indiquent environ 87 à 95 km, soit 1 h à 1 h 30 de route selon la circulation aux deux bouts. Le prix dépend du type de véhicule ; nous vous le confirmons avant le trajet.",
      sections: [
        {
          heading: "Un court trajet d'autoroute le long de la côte",
          paragraphs: [
            "Le trajet suit l'autoroute à péage vers le nord, le long de la côte atlantique, de Casablanca à Rabat. Les sources indiquent environ 87 à 95 km et une heure de route sans embouteillage ; les heures de pointe à Casablanca ou à l'entrée de Rabat peuvent l'allonger nettement. Nous vous donnons la durée prévue à la réservation et vous précisons si les péages sont inclus en confirmant le prix.",
            "Si vous prenez l'avion le jour même, indiquez l'heure de votre vol pour que nous prévoyions une marge suffisante.",
          ],
        },
        {
          heading: "Pauses en route",
          paragraphs: [
            "Le trajet est court, mais certains voyageurs veulent un arrêt en chemin ou un détour dans Casablanca avant de partir, par exemple pour voir la mosquée Hassan II de l'extérieur. Demandez-nous : nous vous confirmons avant le trajet si l'arrêt est possible, et à quel prix.",
          ],
        },
        {
          heading: "Train, car, grand taxi ou taxi privé ?",
          paragraphs: [
            "Sur ce trajet, le train ONCF est l'alternative évidente : les sources décrivent des trains environ toutes les heures de Casa Port ou Casa Voyageurs vers Rabat Ville ou Rabat Agdal, en une heure environ, et le TGV Al Boraq s'arrête aussi à Rabat Agdal. Il coûte bien moins cher par personne. Il faut quand même un taxi jusqu'à la gare à Casablanca, puis un autre de la gare de Rabat à votre adresse. L'ONCF a modifié ses horaires en 2026 en raison des travaux ferroviaires : vérifiez les horaires du jour sur le site de l'ONCF.",
            "Les cars CTM relient aussi les deux villes, tout comme les grands taxis collectifs : payés à la place, ils partent quand les six places sont vendues, avec très peu de place pour les bagages. Les sources ne s'accordent pas sur leur point de départ à Casablanca : renseignez-vous sur place.",
          ],
          list: [
            "Le train convient à un voyageur seul ou à un couple avec peu de bagages, logé près d'une gare.",
            "Le taxi privé va de porte à porte à l'heure choisie, pour votre seul groupe : idéal pour une famille, un groupe, beaucoup de bagages ou un départ tôt ou tard.",
          ],
        },
        {
          heading: "Départ à Casablanca, arrivée dans la médina de Rabat",
          paragraphs: [
            "À Casablanca, le chauffeur vous prend à l'entrée de l'hôtel ou à votre adresse, au centre-ville, près de la Corniche à Aïn Diab ou dans un quartier d'affaires. Pour un appartement, indiquez l'adresse complète et un téléphone de contact dans la réservation.",
            "Les voitures n'entrent pas dans les ruelles de la médina de Rabat ni dans la kasbah des Oudayas. Pour un riad, le chauffeur s'arrête à la porte ou à la rue accessible en voiture la plus proche, convenue à la réservation ; demandez à votre riad quel point est le plus proche et si quelqu'un peut aider avec les bagages. Les hôtels de la ville nouvelle et de l'Agdal sont desservis à la porte.",
          ],
        },
        {
          heading: "Rabat dans la journée, avec le chauffeur qui attend",
          paragraphs: [
            "Rabat se visite facilement dans la journée depuis Casablanca : environ deux à trois heures de route au total, plus la visite de la kasbah, de la tour Hassan ou de la médina. Si vous souhaitez que le chauffeur attende et vous ramène le jour même, demandez à la réservation : nous vous confirmons si c'est possible, et le prix.",
          ],
        },
      ],
      faq: [
        {
          q: "Quel est le prix d'un taxi de Casablanca à Rabat ?",
          topic: "cost",
          a: "Le prix dépend du type de véhicule et de vos adresses exactes. Envoyez votre trajet sur WhatsApp : nous vous confirmons un prix fixe avant le trajet.",
        },
        {
          q: "Combien de temps de Casablanca à Rabat en voiture ?",
          a: "Les sources indiquent environ 87 à 95 km, soit 1 h à 1 h 30 par l'autoroute, davantage aux heures de pointe. Nous vous donnons la durée prévue à la réservation.",
        },
        {
          q: "Pouvez-vous nous prendre à l'hôtel à Casablanca et nous déposer à notre riad à Rabat ?",
          a: "Oui. Les hôtels et adresses à Casablanca sont desservis à la porte. Pour un riad de la médina de Rabat ou de la kasbah, le chauffeur s'arrête au point accessible en voiture le plus proche, convenu à la réservation.",
        },
        {
          q: "Faites-vous aussi Rabat – Casablanca ?",
          topic: "return",
          a: "Oui, nous faisons aussi le trajet de Rabat à Casablanca : envoyez le trajet dans l'autre sens sur WhatsApp.",
        },
        {
          q: "Train, grand taxi ou taxi privé ?",
          a: "Le train coûte moins cher par personne et met environ une heure de gare à gare, mais il faut un taxi à chaque bout. Le grand taxi collectif se paie à la place et part quand il est plein. Le taxi privé va de votre porte à votre destination, à l'heure choisie, pour votre seul groupe.",
        },
        {
          q: "Comment réserver ?",
          a: "Envoyez votre trajet sur WhatsApp ou appelez-nous : les deux villes, la date et l'heure, les adresses exactes de départ et d'arrivée, le nombre de passagers, les bagages et le type de véhicule (berline ou SUV, minivan ou van). Si vous prenez l'avion le jour même, indiquez l'heure de votre vol. Nous vous confirmons le type de véhicule et le prix avant le trajet.",
        },
      ],
    },
  },

  "casablanca-fes": {
    en: {
      title: "Casablanca to Fes Taxi: Private Driver | AtlasTaxiTransfers",
      description:
        "Private taxi from your Casablanca hotel or address to Fes: roughly 290 to 300 km by motorway, about 3 to 3.5 hours, to your hotel or the medina gate near your riad.",
      h1: "Casablanca to Fes taxi",
      answer:
        "This is a private taxi with your own driver from Casablanca to Fes. The driver picks you up at your hotel, apartment or address in Casablanca and drives you by motorway to your hotel in Fes, or for a riad in the medina to a gate or square on its edge, agreed when you book. Sources put the drive at roughly 290 to 300 km and about 3 to 3.5 hours without stops, plus city traffic. The price depends on the vehicle type; we confirm it before the ride.",
      sections: [
        {
          heading: "By motorway via Rabat and Meknes",
          paragraphs: [
            "The route follows toll motorways north to Rabat, then east past Meknes to Fes. Sources put it at roughly 290 to 300 km and about 3 to 3.5 hours without stops; rush hour in Casablanca and your exact address in Fes can add time. We give you the expected journey time when you book, and we tell you whether tolls are included when we confirm the price.",
            "If you are flying out the same day, tell us your flight time so we can plan the pickup with enough margin.",
          ],
        },
        {
          heading: "Stops on the way",
          paragraphs: [
            "The motorway has service areas for a break. Some travelers like to stop in Rabat or Meknes on the way, or to see the Roman ruins of Volubilis with a detour. Ask us: we confirm whether a stop is possible and any extra cost before the ride.",
          ],
        },
        {
          heading: "Train, bus, grand taxi or private taxi?",
          paragraphs: [
            "ONCF runs direct trains from Casablanca to Fes via Rabat and Meknes, and sources put the journey at about 3 h 40 to 4 h 10. It costs much less per person, but you need a taxi to the station in Casablanca and another one from the Fes station, in the new town, to your hotel or the medina. ONCF changed its timetables in 2026 because of rail works, so check current times on the ONCF website.",
            "CTM coaches also run the route, and sources put them at about four to five hours. Sources disagree on shared grand taxis: some mention direct cars, others a trip in several legs with changes in Rabat or Meknes. They are paid per seat and leave when full.",
          ],
          list: [
            "The train suits solo travelers and couples with light luggage who are staying near a station.",
            "A private taxi goes from your door to your hotel or medina gate with no change, which suits families, groups, heavy luggage and early or late departures.",
          ],
        },
        {
          heading: "Pickup in Casablanca, arrival at a Fes riad",
          paragraphs: [
            "In Casablanca, the driver collects you at the hotel entrance or your address. For an apartment, put the full address and a contact phone number in your booking.",
            "Cars cannot enter the lanes of the Fes medina (Fes el-Bali). For a riad, the driver stops at a gate or square on its edge, such as Bab Boujloud, Bab Guissa or R'cif, agreed when you book. Ask your riad which point is closest and whether someone can meet you there for the luggage, and put its name and phone number in your booking. Hotels in the new town are reached at the door.",
          ],
        },
        {
          heading: "Day trip or the way back",
          paragraphs: [
            "A day trip from Casablanca to Fes and back means six to seven hours on the road, so most travelers stay at least one night. If you still want the driver to wait and bring you back the same day, ask: we confirm whether that is possible and the price.",
          ],
        },
      ],
      faq: [
        {
          q: "How much is a taxi from Casablanca to Fes?",
          topic: "cost",
          a: "The price depends on the vehicle type and your exact addresses. Send your trip on WhatsApp and we confirm a fixed price before the ride.",
        },
        {
          q: "How long is the drive from Casablanca to Fes?",
          a: "Sources put it at roughly 290 to 300 km and about 3 to 3.5 hours by motorway without stops, more with traffic in Casablanca. We give you the expected journey time when you book.",
        },
        {
          q: "Can you drop us at our riad in Fes?",
          a: "Hotels are reached at the door. For a riad in the medina, the driver stops at a gate or square on its edge, such as Bab Boujloud, Bab Guissa or R'cif, agreed when you book.",
        },
        {
          q: "Do you also drive Fes to Casablanca?",
          topic: "return",
          a: "Yes, we also drive Fes to Casablanca: send the trip the other way on WhatsApp.",
        },
        {
          q: "Train, grand taxi or private taxi?",
          a: "The direct train is cheaper per person and takes about four hours station to station, but you need a taxi at each end. A shared grand taxi is paid per seat, leaves when full and may mean changes on the way. A private taxi goes from your door to your hotel or medina gate at the time you choose, for your group only.",
        },
        {
          q: "How do I book?",
          a: "Send your trip on WhatsApp or call us: the two towns, date and time, exact pickup and drop-off addresses, number of passengers, luggage and the vehicle type (sedan or SUV, minivan or van). If you are flying out the same day, tell us your flight time. We confirm the vehicle type and the price before the ride.",
        },
      ],
    },
    fr: {
      title: "Taxi Casablanca Fès : chauffeur privé | AtlasTaxiTransfers",
      description:
        "Taxi privé de votre hôtel ou adresse à Casablanca jusqu'à Fès : 290 à 300 km d'autoroute environ, 3 h à 3 h 30, jusqu'à votre hôtel ou la porte de la médina.",
      h1: "Taxi Casablanca – Fès",
      answer:
        "C'est un taxi privé avec chauffeur de Casablanca à Fès. Le chauffeur vous prend à votre hôtel, appartement ou adresse à Casablanca et vous conduit par l'autoroute jusqu'à votre hôtel à Fès ou, pour un riad de la médina, jusqu'à une porte ou une place en bordure, convenue à la réservation. Les sources indiquent environ 290 à 300 km, soit 3 h à 3 h 30 sans arrêt, plus la circulation en ville. Le prix dépend du type de véhicule ; nous vous le confirmons avant le trajet.",
      sections: [
        {
          heading: "Par l'autoroute via Rabat et Meknès",
          paragraphs: [
            "Le trajet suit l'autoroute à péage vers le nord jusqu'à Rabat, puis vers l'est en passant par Meknès jusqu'à Fès. Les sources indiquent environ 290 à 300 km et 3 h à 3 h 30 sans arrêt ; les heures de pointe à Casablanca et votre adresse exacte à Fès peuvent l'allonger. Nous vous donnons la durée prévue à la réservation et vous précisons si les péages sont inclus en confirmant le prix.",
            "Si vous prenez l'avion le jour même, indiquez l'heure de votre vol pour que nous prévoyions une marge suffisante.",
          ],
        },
        {
          heading: "Pauses en route",
          paragraphs: [
            "L'autoroute compte des aires de service pour une pause. Certains voyageurs aiment s'arrêter à Rabat ou à Meknès, ou faire un détour par les ruines romaines de Volubilis. Demandez-nous : nous vous confirmons avant le trajet si l'arrêt est possible, et à quel prix.",
          ],
        },
        {
          heading: "Train, car, grand taxi ou taxi privé ?",
          paragraphs: [
            "L'ONCF propose des trains directs de Casablanca à Fès via Rabat et Meknès, en 3 h 40 à 4 h 10 environ selon les sources. Il coûte bien moins cher par personne, mais il faut un taxi jusqu'à la gare à Casablanca, puis un autre de la gare de Fès, dans la ville nouvelle, jusqu'à votre hôtel ou la médina. L'ONCF a modifié ses horaires en 2026 en raison des travaux ferroviaires : vérifiez les horaires du jour sur le site de l'ONCF.",
            "Les cars CTM font aussi le trajet, en quatre à cinq heures environ selon les sources. Les sources ne s'accordent pas sur les grands taxis collectifs : certaines évoquent des voitures directes, d'autres un trajet en plusieurs étapes avec changement à Rabat ou à Meknès. Ils se paient à la place et partent une fois pleins.",
          ],
          list: [
            "Le train convient à un voyageur seul ou à un couple avec peu de bagages, logé près d'une gare.",
            "Le taxi privé va de votre porte à votre hôtel ou à la porte de la médina sans changement : idéal pour une famille, un groupe, beaucoup de bagages ou un départ tôt ou tard.",
          ],
        },
        {
          heading: "Départ à Casablanca, arrivée à un riad de Fès",
          paragraphs: [
            "À Casablanca, le chauffeur vous prend à l'entrée de l'hôtel ou à votre adresse. Pour un appartement, indiquez l'adresse complète et un téléphone de contact dans la réservation.",
            "Les voitures n'entrent pas dans les ruelles de la médina de Fès (Fès el-Bali). Pour un riad, le chauffeur s'arrête à une porte ou une place en bordure, comme Bab Boujloud, Bab Guissa ou R'cif, convenue à la réservation. Demandez à votre riad quel point est le plus proche et si quelqu'un peut vous y attendre pour les bagages, et indiquez son nom et son téléphone dans la réservation. Les hôtels de la ville nouvelle sont desservis à la porte.",
          ],
        },
        {
          heading: "Aller-retour dans la journée ou retour",
          paragraphs: [
            "Un aller-retour Casablanca – Fès dans la journée représente six à sept heures de route : la plupart des voyageurs restent au moins une nuit. Si vous souhaitez tout de même que le chauffeur attende et vous ramène le jour même, demandez : nous vous confirmons si c'est possible, et le prix.",
          ],
        },
      ],
      faq: [
        {
          q: "Quel est le prix d'un taxi de Casablanca à Fès ?",
          topic: "cost",
          a: "Le prix dépend du type de véhicule et de vos adresses exactes. Envoyez votre trajet sur WhatsApp : nous vous confirmons un prix fixe avant le trajet.",
        },
        {
          q: "Combien de temps de Casablanca à Fès en voiture ?",
          a: "Les sources indiquent environ 290 à 300 km, soit 3 h à 3 h 30 d'autoroute sans arrêt, davantage avec la circulation à Casablanca. Nous vous donnons la durée prévue à la réservation.",
        },
        {
          q: "Pouvez-vous nous déposer à notre riad à Fès ?",
          a: "Les hôtels sont desservis à la porte. Pour un riad de la médina, le chauffeur s'arrête à une porte ou une place en bordure, comme Bab Boujloud, Bab Guissa ou R'cif, convenue à la réservation.",
        },
        {
          q: "Faites-vous aussi Fès – Casablanca ?",
          topic: "return",
          a: "Oui, nous faisons aussi le trajet de Fès à Casablanca : envoyez le trajet dans l'autre sens sur WhatsApp.",
        },
        {
          q: "Train, grand taxi ou taxi privé ?",
          a: "Le train direct coûte moins cher par personne et met environ quatre heures de gare à gare, mais il faut un taxi à chaque bout. Le grand taxi collectif se paie à la place, part quand il est plein et peut imposer des changements en route. Le taxi privé va de votre porte à votre hôtel ou à la porte de la médina, à l'heure choisie, pour votre seul groupe.",
        },
        {
          q: "Comment réserver ?",
          a: "Envoyez votre trajet sur WhatsApp ou appelez-nous : les deux villes, la date et l'heure, les adresses exactes de départ et d'arrivée, le nombre de passagers, les bagages et le type de véhicule (berline ou SUV, minivan ou van). Si vous prenez l'avion le jour même, indiquez l'heure de votre vol. Nous vous confirmons le type de véhicule et le prix avant le trajet.",
        },
      ],
    },
  },

  "fes-meknes": {
    en: {
      title: "Fes to Meknes Taxi: Private Driver | AtlasTaxiTransfers",
      description:
        "Private taxi from your Fes riad or hotel to Meknes: roughly 60 to 70 km, about an hour, from the medina gate to near your riad. Train and grand taxi compared.",
      h1: "Fes to Meknes taxi",
      answer:
        "This is a private taxi with your own driver from Fes to Meknes. The driver picks you up at your hotel or address in Fes, or for a riad in the medina at a gate or square on its edge such as Bab Boujloud, and drops you at your hotel in Meknes or the nearest point a car can reach to your riad. Sources put the drive at roughly 60 to 70 km and about 50 minutes to 1 hour 10. The price depends on the vehicle type; we confirm it before the ride.",
      sections: [
        {
          heading: "A short drive west",
          paragraphs: [
            "Meknes lies west of Fes, across the Saïss plain. Sources put the drive at roughly 60 to 70 km and about an hour, depending on where you start in Fes, the road you take and traffic. We give you the expected journey time when you book; if the route uses the toll motorway, we tell you whether tolls are included when we confirm the price.",
          ],
        },
        {
          heading: "Volubilis and Moulay Idriss on the way?",
          paragraphs: [
            "Many travelers combine Meknes with the Roman ruins of Volubilis and the hill town of Moulay Idriss, both north of Meknes. Ask us when you book: we confirm whether a stop or detour is possible and any extra cost before the ride.",
          ],
        },
        {
          heading: "Train, grand taxi or private taxi?",
          paragraphs: [
            "ONCF trains link Fes and Meknes on the main line, and sources put the ride at about 35 to 45 minutes. It costs much less per person, but the Fes station is in the new town and the Meknes stations are in the new town too, so you need a taxi at each end to reach a medina riad. ONCF changed its timetables in 2026 because of rail works, so check current times on the ONCF website.",
            "Shared grand taxis also run between the two cities, paid per seat and leaving when full; travel guides place the Fes stand near the main bus station outside Bab Mahrouk. Buses link the two towns as well.",
          ],
          list: [
            "The train or a shared grand taxi suits solo travelers with light luggage.",
            "A private taxi goes from the medina gate in Fes to your hotel or riad in Meknes with no change, which suits families, groups and heavy luggage.",
          ],
        },
        {
          heading: "Leaving the Fes medina, arriving in Meknes",
          paragraphs: [
            "Cars cannot enter the lanes of the Fes medina (Fes el-Bali). For a riad, the driver waits at a gate or square on its edge, such as Bab Boujloud, Bab Guissa or R'cif, agreed when you book. Ask your riad which gate is closest and whether someone can carry your luggage there. Hotels in the new town are collected at the door.",
            "In Meknes, if your riad is inside the old medina, the car stops at the nearest point it can reach, often near Place el-Hedim or one of the gates, and you walk the last stretch. Put the riad's name and phone number in your booking.",
          ],
        },
        {
          heading: "Day trip to Meknes with the driver waiting",
          paragraphs: [
            "Meknes is an easy day trip from Fes: about two to two and a half hours on the road in total, more if you add Volubilis or Moulay Idriss. If you want the driver to wait and bring you back to Fes the same day, ask when you book: we confirm whether that is possible and the price.",
          ],
        },
      ],
      faq: [
        {
          q: "How much is a taxi from Fes to Meknes?",
          topic: "cost",
          a: "The price depends on the vehicle type and your exact addresses. Send your trip on WhatsApp and we confirm a fixed price before the ride.",
        },
        {
          q: "How long is the drive from Fes to Meknes?",
          a: "Sources put it at roughly 60 to 70 km and about 50 minutes to 1 hour 10, depending on traffic and where you start. We give you the expected journey time when you book.",
        },
        {
          q: "Can you pick us up at our riad in Fes?",
          a: "Hotels are collected at the door. For a riad in the medina, the driver waits at a gate or square on its edge, such as Bab Boujloud, Bab Guissa or R'cif, agreed when you book.",
        },
        {
          q: "Do you also drive Meknes to Fes?",
          topic: "return",
          a: "Yes, we also drive Meknes to Fes: send the trip the other way on WhatsApp.",
        },
        {
          q: "Grand taxi or private taxi?",
          a: "A shared grand taxi is paid per seat, leaves when it is full and runs between taxi stands, so you still need a petit taxi to your riad. A private taxi is for your group only, leaves at your time and goes from the edge of the Fes medina, or your hotel, to your address in Meknes.",
        },
        {
          q: "How do I book?",
          a: "Send your trip on WhatsApp or call us: the two towns, date and time, exact pickup and drop-off addresses, number of passengers, luggage and the vehicle type (sedan or SUV, minivan or van). If you are flying out the same day, tell us your flight time. We confirm the vehicle type and the price before the ride.",
        },
      ],
    },
    fr: {
      title: "Taxi Fès Meknès : chauffeur privé | AtlasTaxiTransfers",
      description:
        "Taxi privé de votre riad ou hôtel à Fès jusqu'à Meknès : environ 60 à 70 km, une heure de route, de la porte de la médina au plus près de votre riad. Train comparé.",
      h1: "Taxi Fès – Meknès",
      answer:
        "C'est un taxi privé avec chauffeur de Fès à Meknès. Le chauffeur vous prend à votre hôtel ou adresse à Fès ou, pour un riad de la médina, à une porte ou une place en bordure comme Bab Boujloud, et vous dépose à votre hôtel à Meknès ou au point accessible en voiture le plus proche de votre riad. Les sources indiquent environ 60 à 70 km, soit 50 minutes à 1 h 10 de route. Le prix dépend du type de véhicule ; nous vous le confirmons avant le trajet.",
      sections: [
        {
          heading: "Un court trajet vers l'ouest",
          paragraphs: [
            "Meknès se trouve à l'ouest de Fès, de l'autre côté de la plaine du Saïss. Les sources indiquent environ 60 à 70 km et une heure de route, selon votre point de départ à Fès, la route choisie et la circulation. Nous vous donnons la durée prévue à la réservation ; si le trajet emprunte l'autoroute à péage, nous vous précisons si les péages sont inclus en confirmant le prix.",
          ],
        },
        {
          heading: "Volubilis et Moulay Idriss en chemin ?",
          paragraphs: [
            "Beaucoup de voyageurs associent Meknès aux ruines romaines de Volubilis et à la ville sainte de Moulay Idriss, toutes deux au nord de Meknès. Demandez-nous à la réservation : nous vous confirmons avant le trajet si l'arrêt ou le détour est possible, et à quel prix.",
          ],
        },
        {
          heading: "Train, grand taxi ou taxi privé ?",
          paragraphs: [
            "Les trains ONCF relient Fès et Meknès sur la grande ligne, en 35 à 45 minutes environ selon les sources. Ils coûtent bien moins cher par personne, mais la gare de Fès est dans la ville nouvelle, comme celles de Meknès : il faut un taxi à chaque bout pour rejoindre un riad de la médina. L'ONCF a modifié ses horaires en 2026 en raison des travaux ferroviaires : vérifiez les horaires du jour sur le site de l'ONCF.",
            "Des grands taxis collectifs font aussi le trajet, payés à la place et qui partent une fois pleins ; les guides situent la station de Fès près de la gare routière principale, à l'extérieur de Bab Mahrouk. Des cars relient également les deux villes.",
          ],
          list: [
            "Le train ou le grand taxi collectif convient à un voyageur seul avec peu de bagages.",
            "Le taxi privé va de la porte de la médina de Fès jusqu'à votre hôtel ou riad à Meknès sans changement : pratique pour une famille, un groupe ou beaucoup de bagages.",
          ],
        },
        {
          heading: "Départ de la médina de Fès, arrivée à Meknès",
          paragraphs: [
            "Les voitures n'entrent pas dans les ruelles de la médina de Fès (Fès el-Bali). Pour un riad, le chauffeur vous attend à une porte ou une place en bordure, comme Bab Boujloud, Bab Guissa ou R'cif, convenue à la réservation. Demandez à votre riad quelle porte est la plus proche et si quelqu'un peut y porter vos bagages. Les hôtels de la ville nouvelle sont desservis à la porte.",
            "À Meknès, si votre riad est dans l'ancienne médina, la voiture s'arrête au point accessible le plus proche, souvent près de la place el-Hedim ou d'une des portes, et vous finissez à pied. Indiquez le nom et le téléphone du riad dans la réservation.",
          ],
        },
        {
          heading: "Meknès dans la journée, avec le chauffeur qui attend",
          paragraphs: [
            "Meknès se visite facilement dans la journée depuis Fès : environ deux heures à deux heures et demie de route au total, davantage avec Volubilis ou Moulay Idriss. Si vous souhaitez que le chauffeur attende et vous ramène à Fès le jour même, demandez à la réservation : nous vous confirmons si c'est possible, et le prix.",
          ],
        },
      ],
      faq: [
        {
          q: "Quel est le prix d'un taxi de Fès à Meknès ?",
          topic: "cost",
          a: "Le prix dépend du type de véhicule et de vos adresses exactes. Envoyez votre trajet sur WhatsApp : nous vous confirmons un prix fixe avant le trajet.",
        },
        {
          q: "Combien de temps de Fès à Meknès en voiture ?",
          a: "Les sources indiquent environ 60 à 70 km, soit 50 minutes à 1 h 10 selon la circulation et votre point de départ. Nous vous donnons la durée prévue à la réservation.",
        },
        {
          q: "Pouvez-vous venir nous chercher à notre riad à Fès ?",
          a: "Les hôtels sont desservis à la porte. Pour un riad de la médina, le chauffeur vous attend à une porte ou une place en bordure, comme Bab Boujloud, Bab Guissa ou R'cif, convenue à la réservation.",
        },
        {
          q: "Faites-vous aussi Meknès – Fès ?",
          topic: "return",
          a: "Oui, nous faisons aussi le trajet de Meknès à Fès : envoyez le trajet dans l'autre sens sur WhatsApp.",
        },
        {
          q: "Grand taxi ou taxi privé ?",
          a: "Le grand taxi collectif se paie à la place, part quand il est plein et relie deux stations de taxis : il faut encore un petit taxi jusqu'à votre riad. Le taxi privé est réservé à votre groupe, part à votre heure et va de la médina de Fès, ou de votre hôtel, jusqu'à votre adresse à Meknès.",
        },
        {
          q: "Comment réserver ?",
          a: "Envoyez votre trajet sur WhatsApp ou appelez-nous : les deux villes, la date et l'heure, les adresses exactes de départ et d'arrivée, le nombre de passagers, les bagages et le type de véhicule (berline ou SUV, minivan ou van). Si vous prenez l'avion le jour même, indiquez l'heure de votre vol. Nous vous confirmons le type de véhicule et le prix avant le trajet.",
        },
      ],
    },
  },

  "marrakech-fes": {
    en: {
      title: "Marrakech to Fes Taxi: Private Driver | AtlasTaxiTransfers",
      description:
        "Private taxi from your Marrakech riad or hotel to Fes: roughly 520 to 560 km, most of a day by motorway or the Middle Atlas road. Train, bus and breaks explained.",
      h1: "Marrakech to Fes taxi",
      answer:
        "This is a long private taxi ride with your own driver from Marrakech to Fes, in a car for your group only. The driver picks you up at your hotel or address in Marrakech, or for a medina riad at the nearest point a car can reach, and drops you at your hotel in Fes or a gate on the edge of the Fes medina. By motorway via Casablanca and Rabat, sources put it at roughly 520 to 560 km and about five and a half to six and a half hours of driving, before breaks; count most of a day. The price depends on the vehicle type; we confirm it before the ride.",
      sections: [
        {
          heading: "Two roads to Fes",
          paragraphs: [
            "The usual route follows toll motorways north via Casablanca and Rabat, then east past Meknes to Fes. It is the faster option; we tell you whether tolls are included when we confirm the price.",
            "The scenic alternative crosses the Middle Atlas via Beni Mellal, Khenifra, Azrou and Ifrane, with cedar forests and mountain views. It is shorter on the map but on national roads it usually takes longer than the motorway, and in winter snow can close the higher sections for a while. Tell us which road you prefer; we confirm the route and the expected time when you book.",
          ],
        },
        {
          heading: "A full day on the road: breaks and a night on the way",
          paragraphs: [
            "This is a long trip, and regular breaks for coffee, a meal and stretching your legs are part of it. If you want a specific stop, for example Rabat or Meknes on the motorway, or Ifrane and Azrou on the mountain road, ask us: we confirm whether each stop is possible, and any extra cost, before the ride.",
            "Some travelers split the trip with a night on the way, for example in the Middle Atlas. Ask us and we plan it with you; we confirm whether that is possible and the price.",
          ],
        },
        {
          heading: "Train, bus, flight or private taxi?",
          paragraphs: [
            "ONCF trains link Marrakech and Fes in about six and a half to seven and a half hours; sources disagree on whether you get a direct train or change in Casablanca, so check current times on the ONCF website, as timetables changed in 2026 because of rail works. CTM coaches run direct, including overnight services, and sources put them at about eight to nine hours. Shared grand taxis only cover the trip in several legs. Depending on the season, a domestic flight may also be quicker; check airline schedules.",
          ],
          list: [
            "The train or the coach costs less per person and suits solo travelers with light luggage.",
            "A private taxi means no station transfer and no change, from your door to your hotel or medina gate: better for families, groups, heavy luggage and stops on the way.",
          ],
        },
        {
          heading: "Leaving a Marrakech riad, arriving at a Fes riad",
          paragraphs: [
            "Most lanes of the Marrakech medina are too narrow for cars or are pedestrian only. For a riad, the driver waits at the nearest point a car can reach, agreed when you book; ask your riad whether someone can help with luggage. Hotels outside the medina are collected at the door.",
            "Cars cannot enter the lanes of the Fes medina (Fes el-Bali). The driver stops at a gate or square on its edge, such as Bab Boujloud, Bab Guissa or R'cif, depending on where your riad is. Ask your riad which point is closest and whether someone can meet you there, and put its name and phone number in your booking.",
          ],
        },
        {
          heading: "Early start, late arrival",
          paragraphs: [
            "To arrive in Fes before dark, most travelers leave Marrakech in the morning. Tell us the time you want to leave and whether you want breaks or a night on the way; we give you the expected arrival time when you book. A same-day return is not practical on this route.",
          ],
        },
      ],
      faq: [
        {
          q: "How much is a taxi from Marrakech to Fes?",
          topic: "cost",
          a: "The price depends on the vehicle type, your exact addresses and the road you choose. Send your trip on WhatsApp and we confirm a fixed price before the ride.",
        },
        {
          q: "How long is the drive from Marrakech to Fes?",
          a: "By motorway, sources put it at roughly 520 to 560 km and about five and a half to six and a half hours of driving, plus breaks. The Middle Atlas road is shorter on the map but usually slower. We give you the expected time when you book.",
        },
        {
          q: "Can you pick us up at our riad in Marrakech?",
          a: "Yes. Hotels are collected at the door. For a riad in the medina, the driver waits at the nearest point a car can reach, agreed when you book.",
        },
        {
          q: "Do you also drive Fes to Marrakech?",
          topic: "return",
          a: "Yes, we also drive Fes to Marrakech: send the trip the other way on WhatsApp.",
        },
        {
          q: "Train, grand taxi or private taxi?",
          a: "The train and the CTM coach cost less per person but take longer station to station, and you need a taxi at each end. Grand taxis only do the trip in several legs. A private taxi is for your group only, leaves at your time and can include breaks or a night on the way if you ask when you book.",
        },
        {
          q: "How do I book?",
          a: "Send your trip on WhatsApp or call us: the two towns, date and time, exact pickup and drop-off addresses, number of passengers, luggage, the vehicle type (sedan or SUV, minivan or van) and the road you prefer. If you are flying out the same day, tell us your flight time. We confirm the vehicle type and the price before the ride.",
        },
      ],
    },
    fr: {
      title: "Taxi Marrakech Fès : chauffeur privé | AtlasTaxiTransfers",
      description:
        "Taxi privé de votre riad ou hôtel à Marrakech jusqu'à Fès : 520 à 560 km environ, une grosse journée par l'autoroute ou le Moyen Atlas. Train, car et pauses.",
      h1: "Taxi Marrakech – Fès",
      answer:
        "C'est un long trajet en taxi privé avec chauffeur de Marrakech à Fès, dans une voiture réservée à votre seul groupe. Le chauffeur vous prend à votre hôtel ou adresse à Marrakech, ou au point accessible en voiture le plus proche de votre riad, et vous dépose à votre hôtel à Fès ou à une porte en bordure de la médina. Par l'autoroute via Casablanca et Rabat, les sources indiquent environ 520 à 560 km, soit cinq heures et demie à six heures et demie de conduite sans les pauses : comptez la plus grande partie de la journée. Le prix dépend du type de véhicule ; nous vous le confirmons avant le trajet.",
      sections: [
        {
          heading: "Deux routes pour Fès",
          paragraphs: [
            "L'itinéraire habituel suit les autoroutes à péage vers le nord via Casablanca et Rabat, puis vers l'est en passant par Meknès jusqu'à Fès. C'est l'option la plus rapide ; nous vous précisons si les péages sont inclus en confirmant le prix.",
            "L'alternative panoramique traverse le Moyen Atlas par Béni Mellal, Khénifra, Azrou et Ifrane, avec ses forêts de cèdres et ses vues sur la montagne. Plus courte sur la carte, elle prend en général plus de temps que l'autoroute sur routes nationales, et en hiver la neige peut fermer un moment les passages en altitude. Dites-nous quelle route vous préférez ; nous vous confirmons l'itinéraire et la durée prévue à la réservation.",
          ],
        },
        {
          heading: "Une journée de route : pauses et nuit en chemin",
          paragraphs: [
            "C'est un long trajet, et des pauses régulières pour un café, un repas ou se dégourdir les jambes en font partie. Pour un arrêt précis, par exemple Rabat ou Meknès sur l'autoroute, ou Ifrane et Azrou par la montagne, demandez-nous : nous vous confirmons avant le trajet si chaque arrêt est possible, et à quel prix.",
            "Certains voyageurs coupent le trajet avec une nuit en chemin, par exemple dans le Moyen Atlas. Demandez-nous et nous l'organisons avec vous ; nous vous confirmons si c'est possible, et le prix.",
          ],
        },
        {
          heading: "Train, car, avion ou taxi privé ?",
          paragraphs: [
            "Les trains ONCF relient Marrakech et Fès en six heures et demie à sept heures et demie environ ; les sources ne s'accordent pas sur l'existence d'un train direct ou d'un changement à Casablanca : vérifiez les horaires du jour sur le site de l'ONCF, modifiés en 2026 en raison des travaux ferroviaires. Les cars CTM font le trajet en direct, y compris de nuit, en huit à neuf heures environ selon les sources. Les grands taxis collectifs ne font le trajet qu'en plusieurs étapes. Selon la saison, un vol intérieur peut aussi être plus rapide ; consultez les horaires des compagnies.",
          ],
          list: [
            "Le train ou le car coûte moins cher par personne et convient à un voyageur seul avec peu de bagages.",
            "Le taxi privé évite le trajet jusqu'à la gare et tout changement, de votre porte à votre hôtel ou à la porte de la médina : idéal pour une famille, un groupe, beaucoup de bagages et des arrêts en route.",
          ],
        },
        {
          heading: "Départ d'un riad à Marrakech, arrivée à un riad de Fès",
          paragraphs: [
            "La plupart des ruelles de la médina de Marrakech sont trop étroites pour les voitures ou piétonnes. Pour un riad, le chauffeur vous attend au point accessible en voiture le plus proche, convenu à la réservation ; demandez à votre riad si quelqu'un peut aider avec les bagages. Les hôtels hors médina sont desservis à la porte.",
            "Les voitures n'entrent pas dans les ruelles de la médina de Fès (Fès el-Bali). Le chauffeur s'arrête à une porte ou une place en bordure, comme Bab Boujloud, Bab Guissa ou R'cif, selon l'emplacement de votre riad. Demandez à votre riad quel point est le plus proche et si quelqu'un peut vous y attendre, et indiquez son nom et son téléphone dans la réservation.",
          ],
        },
        {
          heading: "Départ tôt, arrivée tard",
          paragraphs: [
            "Pour arriver à Fès avant la nuit, la plupart des voyageurs quittent Marrakech le matin. Indiquez-nous l'heure de départ souhaitée et si vous voulez des pauses ou une nuit en chemin ; nous vous donnons l'heure d'arrivée prévue à la réservation. Un aller-retour dans la journée n'est pas réaliste sur ce trajet.",
          ],
        },
      ],
      faq: [
        {
          q: "Quel est le prix d'un taxi de Marrakech à Fès ?",
          topic: "cost",
          a: "Le prix dépend du type de véhicule, de vos adresses exactes et de la route choisie. Envoyez votre trajet sur WhatsApp : nous vous confirmons un prix fixe avant le trajet.",
        },
        {
          q: "Combien de temps de Marrakech à Fès en voiture ?",
          a: "Par l'autoroute, les sources indiquent environ 520 à 560 km, soit cinq heures et demie à six heures et demie de conduite, plus les pauses. La route du Moyen Atlas est plus courte sur la carte mais en général plus lente. Nous vous donnons la durée prévue à la réservation.",
        },
        {
          q: "Pouvez-vous venir nous chercher à notre riad à Marrakech ?",
          a: "Oui. Les hôtels sont desservis à la porte. Pour un riad de la médina, le chauffeur vous attend au point accessible en voiture le plus proche, convenu à la réservation.",
        },
        {
          q: "Faites-vous aussi le taxi Fès – Marrakech ?",
          topic: "return",
          a: "Oui, nous faisons aussi le trajet de Fès à Marrakech : envoyez le trajet dans l'autre sens sur WhatsApp.",
        },
        {
          q: "Train, grand taxi ou taxi privé ?",
          a: "Le train et le car CTM coûtent moins cher par personne mais prennent plus de temps de gare à gare, et il faut un taxi à chaque bout. Les grands taxis ne font le trajet qu'en plusieurs étapes. Le taxi privé est réservé à votre groupe, part à votre heure et peut inclure des pauses ou une nuit en chemin si vous le demandez à la réservation.",
        },
        {
          q: "Comment réserver ?",
          a: "Envoyez votre trajet sur WhatsApp ou appelez-nous : les deux villes, la date et l'heure, les adresses exactes de départ et d'arrivée, le nombre de passagers, les bagages, le type de véhicule (berline ou SUV, minivan ou van) et la route souhaitée. Si vous prenez l'avion le jour même, indiquez l'heure de votre vol. Nous vous confirmons le type de véhicule et le prix avant le trajet.",
        },
      ],
    },
  },
  "marrakech-taghazout": {
    en: {
      title: "Marrakech to Taghazout Taxi & Private Transfer | AtlasTaxiTransfers",
      description:
        "Private taxi from your Marrakech riad or hotel to Taghazout or Tamraght: roughly 250 to 280 km, about three hours on the A7, door to door. Bus and grand taxi.",
      h1: "Marrakech to Taghazout taxi with a private driver",
      answer:
        "A private taxi from Marrakech to Taghazout is a car with a driver for your group only, from your riad, hotel or apartment in Marrakech to your hotel, surf camp or rental in Taghazout, Taghazout Bay or Tamraght. For a riad in the Marrakech medina, pickup is at the nearest point a car can reach, agreed when you book. Sources put the drive at roughly 250 to 280 km and about three to three and a half hours, depending on traffic around Agadir and stops. The price depends on the vehicle type; we confirm it before the ride.",
      sections: [
        {
          heading: "The road from Marrakech to the surf coast",
          paragraphs: [
            "Most of the trip follows the A7 toll motorway south-west from Marrakech, over the western High Atlas and down towards Agadir. Near Agadir the car leaves the motorway and heads north along the coast road past Aourir to Tamraght, then Taghazout a little further on. We tell you whether tolls are included when we confirm the price, and we give you the expected journey time when you book.",
            "If you want a coffee or meal break on the way, ask when you book: we confirm whether a stop is possible, and any extra cost, before the ride. If you are flying out the same day, tell us your flight time.",
          ],
        },
        {
          heading: "Surfboards and bulky luggage",
          paragraphs: [
            "Many travelers come to Taghazout to surf. Tell us about boards when you book, with their number and length: we confirm whether and how we can carry them, and which vehicle type fits your group and luggage (sedan or SUV, minivan or van).",
          ],
        },
        {
          heading: "Private taxi, grand taxi or bus?",
          paragraphs: [
            "No coach and no train goes straight from Marrakech to Taghazout. CTM and Supratours coaches run from Marrakech to Agadir and cost less per person; from Agadir you then take a taxi or a local bus up the coast, so sources put the whole trip at about four to five hours. Grand taxis are shared cars that leave when every seat is sold, and you would also change in Agadir. Check current times with the bus companies.",
          ],
          list: [
            "Coach or grand taxi: cheaper per person, fixed departure points, a change in Agadir with your luggage and boards.",
            "Private taxi: one price per vehicle, leaves when you are ready, goes from your door in Marrakech to your door on the coast with no change.",
          ],
        },
        {
          heading: "Pickup in Marrakech, drop-off in Taghazout",
          paragraphs: [
            "Cars cannot drive down most lanes of the Marrakech medina. If you stay in a riad, the driver waits at the nearest point a car can reach, which we agree when you book; ask your riad whether someone can walk you there with your bags. Hotels outside the medina are collected at the door.",
            "Taghazout village has narrow lanes and steps down to the sea, so the driver stops at the nearest point a car can reach to your surf camp or rental. Hotels in Taghazout Bay and most addresses in Tamraght are reached by car. Put the full address and a contact phone number in your booking.",
          ],
        },
      ],
      faq: [
        {
          q: "How much is a taxi from Marrakech to Taghazout?",
          topic: "cost",
          a: "The price depends on the vehicle type and your exact addresses. Send your trip on WhatsApp and we confirm a fixed price before the ride.",
        },
        {
          q: "How long is the drive from Marrakech to Taghazout?",
          a: "Sources put it at roughly 250 to 280 km and about three to three and a half hours, mostly on the A7 motorway, sometimes more with traffic near Agadir or stops. We give you the expected journey time when you book.",
        },
        {
          q: "Can you pick us up at our riad or hotel in Marrakech?",
          a: "Yes. Hotels are collected at the door. For a riad in the medina, the driver waits at the nearest point a car can reach, agreed when you book. In Taghazout village, the driver stops at the nearest point a car can reach to your accommodation.",
        },
        {
          q: "Do you also drive from Taghazout to Marrakech?",
          topic: "return",
          a: "Yes, we also drive Taghazout to Marrakech: send the trip the other way on WhatsApp.",
        },
        {
          q: "Grand taxi or private taxi: which should I take?",
          a: "A grand taxi is shared and cheaper per seat, but it leaves when full from a taxi station and you change in Agadir. A private taxi is booked for your group only, priced per vehicle, and goes from your address to your address. With surfboards, luggage, children or a group, the private car is usually simpler.",
        },
        {
          q: "How do I book?",
          a: "Send your trip on WhatsApp or call us: the two towns, date and time, exact pickup and drop-off addresses, number of passengers, luggage and boards, and the vehicle type you want (sedan or SUV, minivan or van). We confirm the vehicle type and the price before the ride.",
        },
      ],
    },
    fr: {
      title: "Taxi Marrakech Taghazout : transfert privé | AtlasTaxiTransfers",
      description:
        "Taxi privé de votre riad ou hôtel à Marrakech jusqu'à Taghazout ou Tamraght : 250 à 280 km environ, près de trois heures par l'A7, de porte à porte.",
      h1: "Taxi Marrakech – Taghazout avec chauffeur privé",
      answer:
        "Un taxi privé de Marrakech à Taghazout, c'est une voiture avec chauffeur pour votre seul groupe, de votre riad, hôtel ou appartement à Marrakech jusqu'à votre hôtel, surf camp ou location à Taghazout, Taghazout Bay ou Tamraght. Pour un riad dans la médina de Marrakech, la prise en charge se fait au point le plus proche accessible en voiture, convenu à la réservation. Les sources indiquent environ 250 à 280 km, soit trois heures à trois heures et demie de route selon la circulation autour d'Agadir et les pauses. Le prix dépend du type de véhicule ; nous vous le confirmons avant le trajet.",
      sections: [
        {
          heading: "La route de Marrakech vers la côte du surf",
          paragraphs: [
            "L'essentiel du trajet se fait sur l'autoroute à péage A7, vers le sud-ouest, par-dessus le Haut Atlas occidental puis jusqu'aux abords d'Agadir. Près d'Agadir, la voiture quitte l'autoroute et remonte la route côtière par Aourir jusqu'à Tamraght, puis Taghazout un peu plus loin. Nous vous disons si les péages sont inclus en vous confirmant le prix, et nous vous indiquons la durée prévue à la réservation.",
            "Pour une pause café ou un repas en route, demandez-le à la réservation : nous vous confirmons avant le trajet si l'arrêt est possible, et son éventuel coût. Si vous prenez l'avion le même jour, donnez-nous l'heure de votre vol.",
          ],
        },
        {
          heading: "Planches de surf et bagages encombrants",
          paragraphs: [
            "Beaucoup de voyageurs viennent à Taghazout pour surfer. Parlez-nous de vos planches à la réservation, avec leur nombre et leur longueur : nous vous confirmons si et comment nous pouvons les transporter, et quel type de véhicule convient à votre groupe et à vos bagages (berline ou SUV, minivan ou van).",
          ],
        },
        {
          heading: "Taxi privé, grand taxi ou car ?",
          paragraphs: [
            "Aucun car ni train ne va directement de Marrakech à Taghazout. Les cars CTM et Supratours relient Marrakech à Agadir pour moins cher par personne ; à Agadir, il faut ensuite un taxi ou un bus local pour remonter la côte, si bien que les sources comptent environ quatre à cinq heures au total. Le grand taxi est une voiture partagée qui part quand toutes les places sont vendues, avec aussi un changement à Agadir. Vérifiez les horaires en vigueur auprès des compagnies.",
          ],
          list: [
            "Car ou grand taxi : moins chers par personne, départ d'une station fixe, un changement à Agadir avec bagages et planches.",
            "Taxi privé : un prix par véhicule, départ quand vous êtes prêts, de votre porte à Marrakech jusqu'à votre porte sur la côte, sans changement.",
          ],
        },
        {
          heading: "Prise en charge à Marrakech, dépose à Taghazout",
          paragraphs: [
            "Les voitures ne circulent pas dans la plupart des ruelles de la médina de Marrakech. Si vous logez dans un riad, le chauffeur vous attend au point le plus proche accessible en voiture, convenu à la réservation ; demandez à votre riad si quelqu'un peut vous y accompagner avec vos bagages. Les hôtels hors médina sont desservis à la porte.",
            "Le village de Taghazout a des ruelles étroites et des escaliers qui descendent vers la mer : le chauffeur s'arrête au point accessible en voiture le plus proche de votre surf camp ou de votre location. Les hôtels de Taghazout Bay et la plupart des adresses à Tamraght sont accessibles en voiture. Indiquez l'adresse complète et un téléphone de contact dans la réservation.",
          ],
        },
      ],
      faq: [
        {
          q: "Combien coûte un taxi de Marrakech à Taghazout ?",
          topic: "cost",
          a: "Le prix dépend du type de véhicule et de vos adresses exactes. Envoyez votre trajet sur WhatsApp : nous vous confirmons un prix fixe avant le trajet.",
        },
        {
          q: "Combien de temps faut-il pour aller de Marrakech à Taghazout ?",
          a: "Les sources indiquent environ 250 à 280 km et trois heures à trois heures et demie de route, surtout par l'autoroute A7, parfois plus avec la circulation près d'Agadir ou les pauses. Nous vous indiquons la durée prévue à la réservation.",
        },
        {
          q: "Pouvez-vous nous prendre à notre riad ou à notre hôtel à Marrakech ?",
          a: "Oui. Les hôtels sont desservis à la porte. Pour un riad dans la médina, le chauffeur vous attend au point le plus proche accessible en voiture, convenu à la réservation. Dans le village de Taghazout, le chauffeur s'arrête au point accessible en voiture le plus proche de votre hébergement.",
        },
        {
          q: "Faites-vous aussi le trajet Taghazout – Marrakech ?",
          topic: "return",
          a: "Oui, nous faisons aussi le trajet de Taghazout à Marrakech : envoyez-nous le trajet dans l'autre sens sur WhatsApp.",
        },
        {
          q: "Grand taxi ou taxi privé : que choisir ?",
          a: "Le grand taxi est partagé et moins cher par place, mais il part d'une station quand il est plein et il faut changer à Agadir. Le taxi privé est réservé pour votre seul groupe, facturé par véhicule, et va de votre adresse à votre adresse. Avec des planches, des bagages, des enfants ou en groupe, la voiture privée est en général plus simple.",
        },
        {
          q: "Comment réserver ?",
          a: "Envoyez votre trajet sur WhatsApp ou appelez-nous : les deux villes, la date et l'heure, les adresses exactes de départ et d'arrivée, le nombre de passagers, les bagages et les planches, et le type de véhicule souhaité (berline ou SUV, minivan ou van). Nous vous confirmons le type de véhicule et le prix avant le trajet.",
        },
      ],
    },
  },

  "marrakech-imlil": {
    en: {
      title: "Marrakech to Imlil Taxi: Private Driver | AtlasTaxiTransfers",
      description:
        "Private taxi from your Marrakech riad or hotel to Imlil, at the foot of Toubkal: roughly 60 to 70 km, about 1.5 to 2 hours, drop-off where the road ends.",
      h1: "Marrakech to Imlil taxi with a private driver",
      answer:
        "A private taxi from Marrakech to Imlil is a car with a driver for your group only, from your riad, hotel or apartment in Marrakech to the mountain village of Imlil in the High Atlas, the usual starting point for Toubkal treks. For a riad in the Marrakech medina, pickup is at the nearest point a car can reach, agreed when you book. Sources put the drive at roughly 60 to 70 km and about one and a half to two hours, depending on traffic and stops. The price depends on the vehicle type; we confirm it before the ride.",
      sections: [
        {
          heading: "The road from Marrakech to Imlil",
          paragraphs: [
            "The route leaves Marrakech to the south, crosses the plain and climbs into the High Atlas towards Asni, then follows a narrower mountain road up the valley to Imlil. It is not a motorway: the last part has bends and slow sections. We give you the expected journey time when you book.",
            "In winter, snow or ice can affect the mountain stretch. If the weather affects your date, we confirm the trip with you before you set off.",
          ],
        },
        {
          heading: "Drop-off where the road ends",
          paragraphs: [
            "The road ends at Imlil village. Many riads, guesthouses and gîtes are further up the trail, in villages that are reached on foot or by mule, not by car. The driver drops you at the nearest point a car can reach, which we agree when you book.",
            "Ask your accommodation how guests and their luggage get up from the road, and put its name and a contact phone number in your booking so the driver can call on arrival.",
          ],
        },
        {
          heading: "Private taxi, grand taxi or bus?",
          paragraphs: [
            "There is no train to Imlil and no direct coach. Shared grand taxis leave from a taxi station in the south of Marrakech, which guides place near Bab Er Robb, for Asni; there you change for another shared taxi up to Imlil. Each car leaves when every seat is sold, so sources put the whole trip at around two to two and a half hours or more. A local bus to Asni is another option; check current times locally.",
          ],
          list: [
            "Grand taxi: cheaper per seat, a change in Asni, departures only when the car is full, and fewer cars late in the day.",
            "Private taxi: one price per vehicle, leaves when you are ready, goes from your door in Marrakech to the end of the road in Imlil with no change.",
          ],
        },
        {
          heading: "Pickup in the Marrakech medina",
          paragraphs: [
            "Cars cannot drive down most lanes of the Marrakech medina. If you stay in a riad, the driver waits at the nearest point a car can reach, which we agree when you book; ask your riad whether someone can walk you there with your bags. Hotels outside the medina are collected at the door.",
          ],
        },
        {
          heading: "Day trip with the driver waiting",
          paragraphs: [
            "Some travelers come to Imlil for a day walk and go back to Marrakech in the evening. If you want the driver to wait and drive you back, ask when you book: we confirm whether that is possible and the price. We provide the transport only; for a mountain guide or a trek, ask your accommodation in Imlil.",
            "If you want a stop on the way, for example a viewpoint or a break in Asni, ask: we confirm whether a stop is possible, and any extra cost, before the ride.",
          ],
        },
      ],
      faq: [
        {
          q: "How much is a taxi from Marrakech to Imlil?",
          topic: "cost",
          a: "The price depends on the vehicle type and your exact addresses. Send your trip on WhatsApp and we confirm a fixed price before the ride.",
        },
        {
          q: "How long is the drive from Marrakech to Imlil?",
          a: "Sources put it at roughly 60 to 70 km and about one and a half to two hours, sometimes more with traffic, weather or stops. We give you the expected journey time when you book.",
        },
        {
          q: "Can you pick us up at our riad or hotel and drive us to our gîte?",
          a: "We pick you up at your hotel door, or for a medina riad at the nearest point a car can reach, agreed when you book. In Imlil the road ends at the village: for a riad or gîte up the trail, the driver drops you at the nearest point a car can reach, and the rest is on foot or by mule.",
        },
        {
          q: "Do you also drive from Imlil to Marrakech?",
          topic: "return",
          a: "Yes, we also drive Imlil to Marrakech: send the trip the other way on WhatsApp.",
        },
        {
          q: "Grand taxi or private taxi: which should I take?",
          a: "A shared grand taxi is cheaper per seat, but you change in Asni and each car leaves only when it is full. A private taxi is booked for your group only, priced per vehicle, and goes from your address to the end of the road in Imlil. With trekking bags, children or a group, the private car is usually simpler.",
        },
        {
          q: "How do I book?",
          a: "Send your trip on WhatsApp or call us: the two towns, date and time, your exact pickup address and the name of your accommodation in Imlil, number of passengers, luggage and the vehicle type you want (sedan or SUV, minivan or van). We confirm the vehicle type and the price before the ride.",
        },
      ],
    },
    fr: {
      title: "Taxi Marrakech Imlil : chauffeur privé | AtlasTaxiTransfers",
      description:
        "Taxi privé de votre riad ou hôtel à Marrakech jusqu'à Imlil, au pied du Toubkal : 60 à 70 km environ, 1 h 30 à 2 h de route, dépose au bout de la route.",
      h1: "Taxi Marrakech – Imlil avec chauffeur privé",
      answer:
        "Un taxi privé de Marrakech à Imlil, c'est une voiture avec chauffeur pour votre seul groupe, de votre riad, hôtel ou appartement à Marrakech jusqu'au village d'Imlil, dans le Haut Atlas, point de départ habituel des randonnées vers le Toubkal. Pour un riad dans la médina de Marrakech, la prise en charge se fait au point le plus proche accessible en voiture, convenu à la réservation. Les sources indiquent environ 60 à 70 km, soit une heure et demie à deux heures de route selon la circulation et les pauses. Le prix dépend du type de véhicule ; nous vous le confirmons avant le trajet.",
      sections: [
        {
          heading: "La route de Marrakech à Imlil",
          paragraphs: [
            "Le trajet quitte Marrakech vers le sud, traverse la plaine puis monte dans le Haut Atlas jusqu'à Asni, avant de suivre une route de montagne plus étroite qui remonte la vallée jusqu'à Imlil. Ce n'est pas une autoroute : la dernière partie compte des virages et des passages lents. Nous vous indiquons la durée prévue à la réservation.",
            "En hiver, la neige ou le verglas peuvent gêner la partie en montagne. Si la météo concerne votre date, nous vous confirmons le trajet avant le départ.",
          ],
        },
        {
          heading: "Dépose au bout de la route",
          paragraphs: [
            "La route s'arrête au village d'Imlil. Beaucoup de riads, maisons d'hôtes et gîtes se trouvent plus haut sur le sentier, dans des villages accessibles à pied ou à dos de mulet, pas en voiture. Le chauffeur vous dépose au point le plus proche accessible en voiture, convenu à la réservation.",
            "Demandez à votre hébergement comment les clients et leurs bagages montent depuis la route, et indiquez son nom et un téléphone de contact dans la réservation pour que le chauffeur puisse appeler à l'arrivée.",
          ],
        },
        {
          heading: "Taxi privé, grand taxi ou bus ?",
          paragraphs: [
            "Il n'y a ni train ni car direct pour Imlil. Les grands taxis partagés partent d'une station au sud de Marrakech, que les guides situent près de Bab Er Robb, vers Asni ; là, on change pour un autre taxi partagé jusqu'à Imlil. Chaque voiture part quand toutes les places sont vendues : les sources comptent environ deux heures à deux heures et demie, voire plus. Un bus local vers Asni est une autre possibilité ; vérifiez les horaires sur place.",
          ],
          list: [
            "Grand taxi : moins cher par place, un changement à Asni, départ seulement quand la voiture est pleine, et moins de voitures en fin de journée.",
            "Taxi privé : un prix par véhicule, départ quand vous êtes prêts, de votre porte à Marrakech jusqu'au bout de la route à Imlil, sans changement.",
          ],
        },
        {
          heading: "Prise en charge dans la médina de Marrakech",
          paragraphs: [
            "Les voitures ne circulent pas dans la plupart des ruelles de la médina de Marrakech. Si vous logez dans un riad, le chauffeur vous attend au point le plus proche accessible en voiture, convenu à la réservation ; demandez à votre riad si quelqu'un peut vous y accompagner avec vos bagages. Les hôtels hors médina sont desservis à la porte.",
          ],
        },
        {
          heading: "Excursion à la journée avec le chauffeur",
          paragraphs: [
            "Certains voyageurs viennent à Imlil pour une marche d'une journée et rentrent à Marrakech le soir. Si vous souhaitez que le chauffeur vous attende et vous ramène, demandez-le à la réservation : nous vous confirmons si c'est possible et le prix. Nous assurons uniquement le transport ; pour un guide de montagne ou une randonnée, adressez-vous à votre hébergement à Imlil.",
            "Pour un arrêt en route, par exemple un point de vue ou une pause à Asni, demandez : nous vous confirmons avant le trajet si l'arrêt est possible, et son éventuel coût.",
          ],
        },
      ],
      faq: [
        {
          q: "Combien coûte un taxi de Marrakech à Imlil ?",
          topic: "cost",
          a: "Le prix dépend du type de véhicule et de vos adresses exactes. Envoyez votre trajet sur WhatsApp : nous vous confirmons un prix fixe avant le trajet.",
        },
        {
          q: "Combien de temps faut-il pour aller de Marrakech à Imlil ?",
          a: "Les sources indiquent environ 60 à 70 km et une heure et demie à deux heures de route, parfois plus selon la circulation, la météo et les pauses. Nous vous indiquons la durée prévue à la réservation.",
        },
        {
          q: "Pouvez-vous nous prendre à notre riad ou hôtel et nous conduire à notre gîte ?",
          a: "Nous vous prenons à la porte de votre hôtel ou, pour un riad de la médina, au point le plus proche accessible en voiture, convenu à la réservation. À Imlil, la route s'arrête au village : pour un riad ou un gîte plus haut sur le sentier, le chauffeur vous dépose au point accessible en voiture le plus proche, et la suite se fait à pied ou à dos de mulet.",
        },
        {
          q: "Faites-vous aussi le trajet Imlil – Marrakech ?",
          topic: "return",
          a: "Oui, nous faisons aussi le trajet d'Imlil à Marrakech : envoyez-nous le trajet dans l'autre sens sur WhatsApp.",
        },
        {
          q: "Grand taxi ou taxi privé : que choisir ?",
          a: "Le grand taxi partagé est moins cher par place, mais il faut changer à Asni et chaque voiture ne part que lorsqu'elle est pleine. Le taxi privé est réservé pour votre seul groupe, facturé par véhicule, et va de votre adresse jusqu'au bout de la route à Imlil. Avec des sacs de randonnée, des enfants ou en groupe, la voiture privée est en général plus simple.",
        },
        {
          q: "Comment réserver ?",
          a: "Envoyez votre trajet sur WhatsApp ou appelez-nous : les deux villes, la date et l'heure, votre adresse exacte de départ et le nom de votre hébergement à Imlil, le nombre de passagers, les bagages et le type de véhicule souhaité (berline ou SUV, minivan ou van). Nous vous confirmons le type de véhicule et le prix avant le trajet.",
        },
      ],
    },
  },

  "marrakech-ourika": {
    en: {
      title: "Marrakech to Ourika Valley Taxi: Private Driver | AtlasTaxiTransfers",
      description:
        "Private taxi from your Marrakech riad or hotel to the Ourika Valley and Setti Fatma: roughly 60 to 70 km to the end of the road, about 1 to 1.5 hours.",
      h1: "Marrakech to Ourika Valley taxi with a private driver",
      answer:
        "A private taxi from Marrakech to the Ourika Valley is a car with a driver for your group only, from your riad, hotel or apartment in Marrakech to your address in the valley, up to the village of Setti Fatma where the road ends. For a riad in the Marrakech medina, pickup is at the nearest point a car can reach, agreed when you book. Sources put the valley entrance at roughly 30 km from Marrakech and Setti Fatma at roughly 60 to 70 km, about one to one and a half hours by road. The price depends on the vehicle type; we confirm it before the ride.",
      sections: [
        {
          heading: "The road into the Ourika Valley",
          paragraphs: [
            "The route leaves Marrakech to the south across the plain, reaches the foot of the High Atlas and then follows the Ourika river up the valley, past villages, guesthouses and riverside restaurants, to Setti Fatma at the end of the road. The last part is a narrow mountain road with bends. We give you the expected journey time when you book.",
            "Tell us the exact name or location of your guesthouse, restaurant or village in the valley: the drop-off depends on where you are going, not only on Setti Fatma.",
          ],
        },
        {
          heading: "Day trip with the driver waiting",
          paragraphs: [
            "Most travelers visit the Ourika Valley for the day and come back to Marrakech in the evening. If you want the driver to wait and drive you back, ask when you book: we confirm whether that is possible and the price.",
            "We provide the transport only, not guided visits or walks. If you want a stop on the way, ask: we confirm whether a stop is possible, and any extra cost, before the ride.",
          ],
        },
        {
          heading: "Private taxi, grand taxi or bus?",
          paragraphs: [
            "There is no train to the Ourika Valley. Shared grand taxis leave from a taxi station in the south of Marrakech, which guides place near Bab Er Robb; some go up the valley and some stop part way, for example at Tnine Ourika, where you change. Each car leaves when every seat is sold. Local buses also run towards the valley; check current times locally.",
          ],
          list: [
            "Grand taxi or bus: cheaper per seat, fixed departure points, sometimes a change on the way, and you need a ride back at the end of the day.",
            "Private taxi: one price per vehicle, leaves when you are ready, goes from your door to your address in the valley with no change.",
          ],
        },
        {
          heading: "Pickup in the Marrakech medina",
          paragraphs: [
            "Cars cannot drive down most lanes of the Marrakech medina. If you stay in a riad, the driver waits at the nearest point a car can reach, which we agree when you book; ask your riad whether someone can walk you there with your bags. Hotels outside the medina are collected at the door.",
          ],
        },
      ],
      faq: [
        {
          q: "How much is a taxi from Marrakech to the Ourika Valley?",
          topic: "cost",
          a: "The price depends on the vehicle type and your exact addresses. Send your trip on WhatsApp and we confirm a fixed price before the ride.",
        },
        {
          q: "How long is the drive from Marrakech to the Ourika Valley?",
          a: "Sources put the valley entrance at roughly 30 km from Marrakech and Setti Fatma, at the end of the road, at roughly 60 to 70 km, about one to one and a half hours. Traffic and stops can add time. We give you the expected journey time when you book.",
        },
        {
          q: "Can you pick us up at our riad or hotel in Marrakech?",
          a: "Yes. Hotels are collected at the door. For a riad in the medina, the driver waits at the nearest point a car can reach, agreed when you book.",
        },
        {
          q: "Do you also drive from the Ourika Valley to Marrakech?",
          topic: "return",
          a: "Yes, we also drive the Ourika Valley to Marrakech: send the trip the other way on WhatsApp. For a day trip with the driver waiting, ask when you book: we confirm whether that is possible and the price.",
        },
        {
          q: "Grand taxi or private taxi: which should I take?",
          a: "A shared grand taxi is cheaper per seat, but it leaves when full and sometimes stops part way up the valley. A private taxi is booked for your group only, priced per vehicle, and goes from your address to your address. With children or a group, the private car is usually simpler.",
        },
        {
          q: "How do I book?",
          a: "Send your trip on WhatsApp or call us: the two places, date and time, your exact pickup address and where you are going in the valley, number of passengers, luggage and the vehicle type you want (sedan or SUV, minivan or van). Tell us if you want a return the same day. We confirm the vehicle type and the price before the ride.",
        },
      ],
    },
    fr: {
      title: "Taxi Marrakech vallée de l'Ourika : chauffeur privé | AtlasTaxiTransfers",
      description:
        "Taxi privé de votre riad ou hôtel à Marrakech jusqu'à la vallée de l'Ourika et Setti Fatma : 60 à 70 km environ jusqu'au bout de la route, 1 h à 1 h 30.",
      h1: "Taxi Marrakech – vallée de l'Ourika avec chauffeur privé",
      answer:
        "Un taxi privé de Marrakech à la vallée de l'Ourika, c'est une voiture avec chauffeur pour votre seul groupe, de votre riad, hôtel ou appartement à Marrakech jusqu'à votre adresse dans la vallée, jusqu'au village de Setti Fatma où s'arrête la route. Pour un riad dans la médina de Marrakech, la prise en charge se fait au point le plus proche accessible en voiture, convenu à la réservation. Les sources situent l'entrée de la vallée à environ 30 km de Marrakech et Setti Fatma à environ 60 à 70 km, soit une heure à une heure et demie de route. Le prix dépend du type de véhicule ; nous vous le confirmons avant le trajet.",
      sections: [
        {
          heading: "La route de la vallée de l'Ourika",
          paragraphs: [
            "Le trajet quitte Marrakech vers le sud à travers la plaine, rejoint le pied du Haut Atlas puis remonte la vallée le long de l'oued Ourika, entre villages, maisons d'hôtes et restaurants au bord de l'eau, jusqu'à Setti Fatma, au bout de la route. La dernière partie est une route de montagne étroite, avec des virages. Nous vous indiquons la durée prévue à la réservation.",
            "Indiquez-nous le nom exact ou l'emplacement de votre maison d'hôtes, de votre restaurant ou du village où vous allez : la dépose dépend de votre destination dans la vallée, pas seulement de Setti Fatma.",
          ],
        },
        {
          heading: "Excursion à la journée avec le chauffeur",
          paragraphs: [
            "La plupart des voyageurs visitent la vallée de l'Ourika dans la journée et rentrent à Marrakech le soir. Si vous souhaitez que le chauffeur vous attende et vous ramène, demandez-le à la réservation : nous vous confirmons si c'est possible et le prix.",
            "Nous assurons uniquement le transport, pas de visites guidées ni de randonnées. Pour un arrêt en route, demandez : nous vous confirmons avant le trajet si l'arrêt est possible, et son éventuel coût.",
          ],
        },
        {
          heading: "Taxi privé, grand taxi ou bus ?",
          paragraphs: [
            "Il n'y a pas de train pour la vallée de l'Ourika. Les grands taxis partagés partent d'une station au sud de Marrakech, que les guides situent près de Bab Er Robb ; certains remontent la vallée, d'autres s'arrêtent en chemin, par exemple à Tnine Ourika, où il faut changer. Chaque voiture part quand toutes les places sont vendues. Des bus locaux desservent aussi la vallée ; vérifiez les horaires sur place.",
          ],
          list: [
            "Grand taxi ou bus : moins chers par place, départ d'une station fixe, parfois un changement en route, et un retour à trouver en fin de journée.",
            "Taxi privé : un prix par véhicule, départ quand vous êtes prêts, de votre porte jusqu'à votre adresse dans la vallée, sans changement.",
          ],
        },
        {
          heading: "Prise en charge dans la médina de Marrakech",
          paragraphs: [
            "Les voitures ne circulent pas dans la plupart des ruelles de la médina de Marrakech. Si vous logez dans un riad, le chauffeur vous attend au point le plus proche accessible en voiture, convenu à la réservation ; demandez à votre riad si quelqu'un peut vous y accompagner avec vos bagages. Les hôtels hors médina sont desservis à la porte.",
          ],
        },
      ],
      faq: [
        {
          q: "Combien coûte un taxi de Marrakech à la vallée de l'Ourika ?",
          topic: "cost",
          a: "Le prix dépend du type de véhicule et de vos adresses exactes. Envoyez votre trajet sur WhatsApp : nous vous confirmons un prix fixe avant le trajet.",
        },
        {
          q: "Combien de temps faut-il pour aller de Marrakech à la vallée de l'Ourika ?",
          a: "Les sources situent l'entrée de la vallée à environ 30 km de Marrakech et Setti Fatma, au bout de la route, à environ 60 à 70 km, soit une heure à une heure et demie. La circulation et les pauses peuvent allonger le trajet. Nous vous indiquons la durée prévue à la réservation.",
        },
        {
          q: "Pouvez-vous nous prendre à notre riad ou à notre hôtel à Marrakech ?",
          a: "Oui. Les hôtels sont desservis à la porte. Pour un riad dans la médina, le chauffeur vous attend au point le plus proche accessible en voiture, convenu à la réservation.",
        },
        {
          q: "Faites-vous aussi le trajet vallée de l'Ourika – Marrakech ?",
          topic: "return",
          a: "Oui, nous faisons aussi le trajet de la vallée de l'Ourika à Marrakech : envoyez-nous le trajet dans l'autre sens sur WhatsApp. Pour une excursion à la journée avec le chauffeur qui attend, demandez-le à la réservation : nous vous confirmons si c'est possible et le prix.",
        },
        {
          q: "Grand taxi ou taxi privé : que choisir ?",
          a: "Le grand taxi partagé est moins cher par place, mais il part quand il est plein et s'arrête parfois à mi-vallée. Le taxi privé est réservé pour votre seul groupe, facturé par véhicule, et va de votre adresse à votre adresse. Avec des enfants ou en groupe, la voiture privée est en général plus simple.",
        },
        {
          q: "Comment réserver ?",
          a: "Envoyez votre trajet sur WhatsApp ou appelez-nous : le départ et la destination, la date et l'heure, votre adresse exacte de départ et l'endroit où vous allez dans la vallée, le nombre de passagers, les bagages et le type de véhicule souhaité (berline ou SUV, minivan ou van). Dites-nous si vous voulez un retour le jour même. Nous vous confirmons le type de véhicule et le prix avant le trajet.",
        },
      ],
    },
  },

  "marrakech-merzouga": {
    en: {
      title: "Marrakech to Merzouga Taxi & Private Transfer | AtlasTaxiTransfers",
      description:
        "Private taxi from your Marrakech riad or hotel to Merzouga over the High Atlas: roughly 550 to 570 km, a full day on the road, to the village or your camp meeting point.",
      h1: "Marrakech to Merzouga taxi with a private driver",
      answer:
        "A private taxi from Marrakech to Merzouga is a car with a driver for your group only, from your riad, hotel or apartment in Marrakech to Merzouga, the desert village at the foot of the Erg Chebbi dunes. For a riad in the Marrakech medina, pickup is at the nearest point a car can reach, agreed when you book. Sources put the trip at roughly 550 to 570 km and about 9 to 10 hours of driving without stops, so it is a full day on the road. The price depends on the vehicle type; we confirm it before the ride.",
      sections: [
        {
          heading: "A full day over the High Atlas",
          paragraphs: [
            "From Marrakech the road climbs into the High Atlas over the Tizi n'Tichka pass, comes down to Ouarzazate, then runs east through the Dades valley and Tinghir before reaching Erfoud, Rissani and Merzouga. Sources put it at roughly 550 to 570 km and about 9 to 10 hours of driving without stops. It is not a motorway: the Tichka climb has long series of bends, and lorries, villages and roadworks slow traffic. We give you the expected journey time when you book.",
            "In winter, roughly from December to February, snow can close the Tichka pass for a few hours or more. If the weather or the state of the pass affects your date, we confirm the trip with you before you set off. If anyone in your group gets car sick on bends, tell us when you book.",
          ],
        },
        {
          heading: "Breaks, stops and splitting the trip",
          paragraphs: [
            "On a drive this long you will need breaks for meals and rest. If you want to stop somewhere in particular, for example a viewpoint on the pass or a town on the way, ask when you book: we confirm whether each stop is possible, and any extra cost, before the ride.",
            "Some travelers prefer to split the trip over two days with a night on the way, for example around Ouarzazate, the Dades valley or Tinghir. Ask us: we confirm whether that is possible and the price. We provide the transport only, not tours or desert camps.",
          ],
        },
        {
          heading: "Private taxi, grand taxi or bus?",
          paragraphs: [
            "There is no train to Merzouga. Supratours and CTM coaches run from Marrakech towards the south-east; sources put the trip at about 11 to 12 hours and say some services end in Rissani or Erfoud rather than in Merzouga village, so check the route and current times with the bus companies. Shared grand taxis do not run the whole way: travelers who use them change several times, for example in Ouarzazate, Tinghir and Rissani.",
          ],
          list: [
            "Coach or grand taxis: cheaper per person, fixed departure times or departures only when full, and possible changes with luggage.",
            "Private taxi: one price per vehicle, leaves when you are ready, goes from your door in Marrakech to Merzouga with no change, and breaks when your group needs them.",
          ],
        },
        {
          heading: "Pickup in Marrakech, drop-off in Merzouga",
          paragraphs: [
            "Cars cannot drive down most lanes of the Marrakech medina. If you stay in a riad, the driver waits at the nearest point a car can reach, which we agree when you book. Hotels outside the medina are collected at the door.",
            "The road to Merzouga is paved, so the car reaches the village, its hotels and the auberges at the edge of the dunes. Desert camps are further out in the sand and are reached by 4x4 or by camel from the village: the driver drops you in Merzouga village or at the meeting point your camp gives you. Put that meeting point and the camp's phone number in your booking.",
          ],
        },
      ],
      faq: [
        {
          q: "How much is a taxi from Marrakech to Merzouga?",
          topic: "cost",
          a: "The price depends on the vehicle type and your exact addresses. Send your trip on WhatsApp and we confirm a fixed price before the ride.",
        },
        {
          q: "How long is the drive from Marrakech to Merzouga?",
          a: "Sources put it at roughly 550 to 570 km and about 9 to 10 hours of driving without stops, over the Tizi n'Tichka pass. Breaks, traffic and winter weather add time, so plan a full day. We give you the expected journey time when you book.",
        },
        {
          q: "Can you pick us up at our riad and drive us to our desert camp?",
          a: "We pick you up at your hotel door, or for a medina riad at the nearest point a car can reach, agreed when you book. In Merzouga we drive you to your hotel or auberge, or to the meeting point your camp gives you: camps in the dunes take guests the last stretch by 4x4 or by camel.",
        },
        {
          q: "Do you also drive from Merzouga to Marrakech?",
          topic: "return",
          a: "Yes, we also drive Merzouga to Marrakech: send the trip the other way on WhatsApp. We have no base in Merzouga, so ask us; we confirm the pickup and the price when you book.",
        },
        {
          q: "Grand taxi or private taxi?",
          a: "Shared grand taxis do not cover the whole route: you change several times and each car leaves when it is full. A private taxi is for your group only, leaves at your time, picks you up at your address and takes breaks on the way. Ask us if you want to split the trip over two days: we confirm whether that is possible and the price.",
        },
        {
          q: "How do I book?",
          a: "Send your trip on WhatsApp or call us: the two towns, date and time, your exact pickup address, your hotel in Merzouga or your camp's meeting point and phone number, number of passengers, luggage, the stops you want and the vehicle type (sedan or SUV, minivan or van). We confirm the vehicle type and the price before the ride.",
        },
      ],
    },
    fr: {
      title: "Taxi Marrakech Merzouga : chauffeur privé | AtlasTaxiTransfers",
      description:
        "Taxi privé de votre riad ou hôtel à Marrakech jusqu'à Merzouga par le Haut Atlas : 550 à 570 km environ, une journée de route, dépose au village ou au bivouac.",
      h1: "Taxi Marrakech – Merzouga avec chauffeur privé",
      answer:
        "Un taxi privé de Marrakech à Merzouga, c'est une voiture avec chauffeur pour votre seul groupe, de votre riad, hôtel ou appartement à Marrakech jusqu'à Merzouga, le village du désert au pied des dunes de l'Erg Chebbi. Pour un riad dans la médina de Marrakech, la prise en charge se fait au point le plus proche accessible en voiture, convenu à la réservation. Les sources indiquent environ 550 à 570 km, soit 9 à 10 heures de conduite sans arrêt : c'est une journée entière de route. Le prix dépend du type de véhicule ; nous vous le confirmons avant le trajet.",
      sections: [
        {
          heading: "Une journée de route par le Haut Atlas",
          paragraphs: [
            "Depuis Marrakech, la route monte dans le Haut Atlas par le col du Tizi n'Tichka, redescend vers Ouarzazate, puis file vers l'est par la vallée du Dadès et Tinghir avant de rejoindre Erfoud, Rissani et Merzouga. Les sources indiquent environ 550 à 570 km et 9 à 10 heures de conduite sans arrêt. Ce n'est pas une autoroute : la montée du Tichka enchaîne les lacets, et les camions, les villages ou les travaux ralentissent la circulation. Nous vous donnons la durée prévue à la réservation.",
            "En hiver, surtout de décembre à février, la neige peut fermer le col du Tichka quelques heures, parfois davantage. Si la météo ou l'état du col concerne votre date, nous vous confirmons le trajet avant le départ. Si quelqu'un est sujet au mal des transports, dites-le-nous à la réservation.",
          ],
        },
        {
          heading: "Pauses, arrêts et trajet en deux jours",
          paragraphs: [
            "Sur un trajet aussi long, il faut des pauses pour les repas et le repos. Pour un arrêt précis, par exemple un point de vue sur le col ou une ville en chemin, demandez-le à la réservation : nous vous confirmons avant le trajet si chaque arrêt est possible, et son éventuel coût.",
            "Certains voyageurs préfèrent couper le trajet en deux jours avec une nuit en route, par exemple vers Ouarzazate, la vallée du Dadès ou Tinghir. Demandez-nous : nous vous confirmons si c'est possible et le prix. Nous assurons uniquement le transport, pas de circuits ni de bivouacs.",
          ],
        },
        {
          heading: "Taxi privé, grand taxi ou car ?",
          paragraphs: [
            "Il n'y a pas de train pour Merzouga. Des cars Supratours et CTM partent de Marrakech vers le sud-est ; les sources comptent environ 11 à 12 heures de trajet et indiquent que certains services s'arrêtent à Rissani ou à Erfoud plutôt qu'au village de Merzouga : vérifiez le parcours et les horaires en vigueur auprès des compagnies. Les grands taxis partagés ne font pas tout le trajet : il faut changer plusieurs fois, par exemple à Ouarzazate, Tinghir et Rissani.",
          ],
          list: [
            "Car ou grands taxis : moins chers par personne, horaires fixes ou départ quand la voiture est pleine, et des changements possibles avec les bagages.",
            "Taxi privé : un prix par véhicule, départ quand vous êtes prêts, de votre porte à Marrakech jusqu'à Merzouga sans changement, avec des pauses quand votre groupe en a besoin.",
          ],
        },
        {
          heading: "Prise en charge à Marrakech, arrivée à Merzouga",
          paragraphs: [
            "Les voitures ne circulent pas dans la plupart des ruelles de la médina de Marrakech. Si vous logez dans un riad, le chauffeur vous attend au point le plus proche accessible en voiture, convenu à la réservation. Les hôtels hors médina sont desservis à la porte.",
            "La route de Merzouga est goudronnée : la voiture rejoint le village, ses hôtels et les auberges en bordure des dunes. Les bivouacs sont plus loin dans le sable et se rejoignent en 4x4 ou à dos de dromadaire depuis le village : le chauffeur vous dépose au village de Merzouga ou au point de rendez-vous donné par votre bivouac. Indiquez ce point et le téléphone du bivouac dans la réservation.",
          ],
        },
      ],
      faq: [
        {
          q: "Combien coûte un taxi de Marrakech à Merzouga ?",
          topic: "cost",
          a: "Le prix dépend du type de véhicule et de vos adresses exactes. Envoyez votre trajet sur WhatsApp : nous vous confirmons un prix fixe avant le trajet.",
        },
        {
          q: "Combien de temps de Marrakech à Merzouga en voiture ?",
          a: "Les sources indiquent environ 550 à 570 km et 9 à 10 heures de conduite sans arrêt, par le col du Tizi n'Tichka. Les pauses, la circulation et la météo d'hiver allongent le trajet : prévoyez une journée entière. Nous vous donnons la durée prévue à la réservation.",
        },
        {
          q: "Pouvez-vous nous prendre à notre riad et nous conduire à notre bivouac ?",
          a: "Nous vous prenons à la porte de votre hôtel ou, pour un riad de la médina, au point le plus proche accessible en voiture, convenu à la réservation. À Merzouga, nous vous déposons à votre hôtel ou auberge, ou au point de rendez-vous donné par votre bivouac : les bivouacs dans les dunes font le dernier tronçon en 4x4 ou à dos de dromadaire.",
        },
        {
          q: "Faites-vous aussi le trajet Merzouga – Marrakech ?",
          topic: "return",
          a: "Oui, nous faisons aussi le trajet de Merzouga à Marrakech : envoyez-nous le trajet dans l'autre sens sur WhatsApp. Nous n'avons pas de base à Merzouga : demandez-nous, nous vous confirmons la prise en charge et le prix à la réservation.",
        },
        {
          q: "Grand taxi ou taxi privé ?",
          a: "Les grands taxis partagés ne font pas tout le trajet : il faut changer plusieurs fois et chaque voiture part quand elle est pleine. Le taxi privé est réservé à votre groupe, part à votre heure, vient vous chercher à votre adresse et fait des pauses en route. Pour couper le trajet en deux jours, demandez-nous : nous vous confirmons si c'est possible et le prix.",
        },
        {
          q: "Comment réserver ?",
          a: "Envoyez votre trajet sur WhatsApp ou appelez-nous : les deux villes, la date et l'heure, votre adresse exacte de départ, votre hôtel à Merzouga ou le point de rendez-vous et le téléphone de votre bivouac, le nombre de passagers, les bagages, les arrêts souhaités et le type de véhicule (berline ou SUV, minivan ou van). Nous vous confirmons le type de véhicule et le prix avant le trajet.",
        },
      ],
    },
  },
  "fes-al-hoceima": {
    "en": {
      "title": "Fes to Al Hoceima Taxi: Private Driver | AtlasTaxiTransfers",
      "description": "Private taxi from your Fes riad or hotel to Al Hoceima on the Mediterranean, across the Rif mountains. A car for your group only, price confirmed before the ride.",
      "h1": "Fes to Al Hoceima taxi with a private driver",
      "answer": "A private taxi from Fes to Al Hoceima is a car with a driver for your group only, from your address in Fes to your hotel or address in Al Hoceima. For a riad in the Fes medina, pickup is at the nearest point a car can reach, agreed when you book. The price depends on the vehicle type and your exact addresses; we confirm it before the ride.",
      "sections": [
        {
          "heading": "The road",
          "paragraphs": [
            "From Fes the road heads north into the Rif mountains before coming down to the Mediterranean at Al Hoceima. Much of it is a mountain road with long series of bends, villages and lorries, not a motorway, so the trip takes most of a day's light. We give you the expected journey time when you book."
          ]
        },
        {
          "heading": "Breaks and stops on the way",
          "paragraphs": [
            "A long mountain drive needs breaks. Ask when you book if you want a meal stop or a viewpoint over the Rif: we confirm whether each stop is possible, and any extra cost, before the ride."
          ]
        },
        {
          "heading": "Private taxi, grand taxi, bus or train?",
          "paragraphs": [
            "There is no train to Al Hoceima. CTM coaches run between Fes and Al Hoceima and cost less per person; check current times with the bus company. Shared grand taxis also cover the region, but travelers sometimes have to change cars on the way, and each car leaves only when it is full. Al Hoceima also has a small airport with a few domestic and seasonal flights."
          ],
          "list": [
            "Coach, train or grand taxi: cheaper per person, fixed times or departures only when full, and another taxi at each end with your luggage.",
            "Private taxi: one price per vehicle, leaves when you are ready, door to door with no change, which suits families, groups and heavy luggage."
          ]
        },
        {
          "heading": "Pickup in Fes, drop-off in Al Hoceima",
          "paragraphs": [
            "Cars cannot drive down most lanes of the Fes medina. If you stay in a riad, the driver waits at the nearest point a car can reach, which we agree when you book. Hotels outside the medina are collected at the door.",
            "In Al Hoceima the driver takes you to your hotel, apartment or the beach area you choose, such as Quemado or the beaches east of town; put the exact address in your booking."
          ]
        }
      ],
      "faq": [
        {
          "q": "How much is a taxi from Fes to Al Hoceima?",
          "topic": "cost",
          "a": "The price depends on the vehicle type and your exact addresses. Send your trip on WhatsApp and we confirm a fixed price before the ride."
        },
        {
          "q": "How long is the drive from Fes to Al Hoceima?",
          "a": "It depends on your exact addresses, the road, traffic and the breaks you take. We give you the expected journey time when you book."
        },
        {
          "q": "Do you also drive from Al Hoceima to Fes?",
          "topic": "return",
          "a": "Yes, we also drive Al Hoceima to Fes: send the trip the other way on WhatsApp. We have no base in Al Hoceima, so ask us; we confirm the pickup and the price when you book."
        },
        {
          "q": "How do I book?",
          "a": "Send your trip on WhatsApp or call us: the two towns, date and time, your exact pickup and drop-off addresses, number of passengers, luggage, the stops you want and the vehicle type (sedan or SUV, minivan or van). We confirm the vehicle type and the price before the ride."
        }
      ]
    },
    "fr": {
      "title": "Taxi Fès Al Hoceima : chauffeur privé | AtlasTaxiTransfers",
      "description": "Taxi privé de votre riad ou hôtel à Fès jusqu'à Al Hoceima, sur la Méditerranée, par les montagnes du Rif. Une voiture pour votre groupe, prix confirmé avant le trajet.",
      "h1": "Taxi Fès – Al Hoceima avec chauffeur privé",
      "answer": "Un taxi privé de Fès à Al Hoceima, c'est une voiture avec chauffeur pour votre seul groupe, de votre adresse à Fès jusqu'à votre hôtel ou votre adresse à Al Hoceima. Pour un riad dans la médina de Fès, la prise en charge se fait au point le plus proche accessible en voiture, convenu à la réservation. Le prix dépend du type de véhicule et de vos adresses exactes ; nous vous le confirmons avant le trajet.",
      "sections": [
        {
          "heading": "La route",
          "paragraphs": [
            "Depuis Fès, la route part vers le nord dans les montagnes du Rif avant de redescendre vers la Méditerranée à Al Hoceima. C'est en grande partie une route de montagne avec de longues séries de virages, des villages et des camions, pas une autoroute : comptez une bonne partie de la journée. Nous vous donnons la durée prévue à la réservation."
          ]
        },
        {
          "heading": "Pauses et arrêts en route",
          "paragraphs": [
            "Un long trajet en montagne demande des pauses. Demandez à la réservation si vous voulez un arrêt repas ou un point de vue sur le Rif : nous vous confirmons avant le trajet si chaque arrêt est possible, et son éventuel coût."
          ]
        },
        {
          "heading": "Taxi privé, grand taxi, car ou train ?",
          "paragraphs": [
            "Il n'y a pas de train pour Al Hoceima. Des cars CTM relient Fès et Al Hoceima et coûtent moins cher par personne : vérifiez les horaires en vigueur auprès de la compagnie. Des grands taxis partagés desservent aussi la région, mais il faut parfois changer de voiture en route, et chaque voiture ne part que pleine. Al Hoceima a aussi un petit aéroport avec quelques vols intérieurs et saisonniers."
          ],
          "list": [
            "Car, train ou grand taxi : moins chers par personne, horaires fixes ou départ quand la voiture est pleine, et un autre taxi à chaque bout avec vos bagages.",
            "Taxi privé : un prix par véhicule, départ quand vous êtes prêts, de porte à porte sans changement, idéal pour les familles, les groupes et les gros bagages."
          ]
        },
        {
          "heading": "Prise en charge à Fès, arrivée à Al Hoceima",
          "paragraphs": [
            "Les voitures ne circulent pas dans la plupart des ruelles de la médina de Fès. Si vous logez dans un riad, le chauffeur vous attend au point le plus proche accessible en voiture, convenu à la réservation. Les hôtels hors médina sont desservis à la porte.",
            "À Al Hoceima, le chauffeur vous dépose à votre hôtel, à votre appartement ou au quartier de plage de votre choix, comme Quemado ou les plages à l'est de la ville : indiquez l'adresse exacte dans la réservation."
          ]
        }
      ],
      "faq": [
        {
          "q": "Combien coûte un taxi de Fès à Al Hoceima ?",
          "topic": "cost",
          "a": "Le prix dépend du type de véhicule et de vos adresses exactes. Envoyez votre trajet sur WhatsApp : nous vous confirmons un prix fixe avant le trajet."
        },
        {
          "q": "Combien de temps de Fès à Al Hoceima en voiture ?",
          "a": "Cela dépend de vos adresses exactes, de la route, de la circulation et des pauses. Nous vous donnons la durée prévue à la réservation."
        },
        {
          "q": "Faites-vous aussi le trajet Al Hoceima – Fès ?",
          "topic": "return",
          "a": "Oui, nous faisons aussi le trajet d'Al Hoceima à Fès : envoyez-nous le trajet dans l'autre sens sur WhatsApp. Nous n'avons pas de base à Al Hoceima : demandez-nous, nous vous confirmons la prise en charge et le prix à la réservation."
        },
        {
          "q": "Comment réserver ?",
          "a": "Envoyez votre trajet sur WhatsApp ou appelez-nous : les deux villes, la date et l'heure, vos adresses exactes de départ et d'arrivée, le nombre de passagers, les bagages, les arrêts souhaités et le type de véhicule (berline ou SUV, minivan ou van). Nous vous confirmons le type de véhicule et le prix avant le trajet."
        }
      ]
    }
  },
  "tangier-al-hoceima": {
    "en": {
      "title": "Tangier to Al Hoceima Taxi: Private Driver | AtlasTaxiTransfers",
      "description": "Private taxi from your Tangier hotel, port or station to Al Hoceima, through Tetouan and the Rif. A car for your group only, price confirmed before the ride.",
      "h1": "Tangier to Al Hoceima taxi with a private driver",
      "answer": "A private taxi from Tangier to Al Hoceima is a car with a driver for your group only, from your address in Tangier to your hotel or address in Al Hoceima. The price depends on the vehicle type and your exact addresses; we confirm it before the ride.",
      "sections": [
        {
          "heading": "The road",
          "paragraphs": [
            "From Tangier the trip runs east along the north of Morocco, passing Tetouan, then follows mountain and coast roads of the Rif to Al Hoceima. Expect many bends, villages and slow stretches rather than a motorway, so plan most of a day. We give you the expected journey time and the road we suggest when you book."
          ]
        },
        {
          "heading": "Breaks and stops on the way",
          "paragraphs": [
            "Travelers often ask for a break in Tetouan or Chefchaouen, or a viewpoint over the Mediterranean. Ask when you book: we confirm whether each stop is possible, and any extra cost, before the ride."
          ]
        },
        {
          "heading": "Private taxi, grand taxi, bus or train?",
          "paragraphs": [
            "There is no train to Al Hoceima. CTM coaches link Tangier and Al Hoceima and cost less per person; check current times with the bus company. With shared grand taxis you usually change cars on the way, for example in Tetouan, and each car leaves only when it is full."
          ],
          "list": [
            "Coach, train or grand taxi: cheaper per person, fixed times or departures only when full, and another taxi at each end with your luggage.",
            "Private taxi: one price per vehicle, leaves when you are ready, door to door with no change, which suits families, groups and heavy luggage."
          ]
        },
        {
          "heading": "Pickup in Tangier, drop-off in Al Hoceima",
          "paragraphs": [
            "The driver collects you at your hotel, apartment, the port or the train station in Tangier, at the time you choose.",
            "In Al Hoceima the driver takes you to your hotel, apartment or the beach area you choose; put the exact address in your booking. If you arrive in Tangier by ferry or train, tell us so we can plan the pickup point."
          ]
        }
      ],
      "faq": [
        {
          "q": "How much is a taxi from Tangier to Al Hoceima?",
          "topic": "cost",
          "a": "The price depends on the vehicle type and your exact addresses. Send your trip on WhatsApp and we confirm a fixed price before the ride."
        },
        {
          "q": "How long is the drive from Tangier to Al Hoceima?",
          "a": "It depends on your exact addresses, the road, traffic and the breaks you take. We give you the expected journey time when you book."
        },
        {
          "q": "Do you also drive from Al Hoceima to Tangier?",
          "topic": "return",
          "a": "Yes, we also drive Al Hoceima to Tangier: send the trip the other way on WhatsApp. We have no base in Al Hoceima, so ask us; we confirm the pickup and the price when you book."
        },
        {
          "q": "How do I book?",
          "a": "Send your trip on WhatsApp or call us: the two towns, date and time, your exact pickup and drop-off addresses, number of passengers, luggage, the stops you want and the vehicle type (sedan or SUV, minivan or van). We confirm the vehicle type and the price before the ride."
        }
      ]
    },
    "fr": {
      "title": "Taxi Tanger Al Hoceima : chauffeur privé | AtlasTaxiTransfers",
      "description": "Taxi privé de votre hôtel, du port ou de la gare de Tanger jusqu'à Al Hoceima, par Tétouan et le Rif. Une voiture pour votre groupe, prix confirmé avant le trajet.",
      "h1": "Taxi Tanger – Al Hoceima avec chauffeur privé",
      "answer": "Un taxi privé de Tanger à Al Hoceima, c'est une voiture avec chauffeur pour votre seul groupe, de votre adresse à Tanger jusqu'à votre hôtel ou votre adresse à Al Hoceima. Le prix dépend du type de véhicule et de vos adresses exactes ; nous vous le confirmons avant le trajet.",
      "sections": [
        {
          "heading": "La route",
          "paragraphs": [
            "Depuis Tanger, le trajet file vers l'est par le nord du Maroc, passe par Tétouan, puis suit les routes de montagne et de côte du Rif jusqu'à Al Hoceima. Attendez-vous à beaucoup de virages, de villages et de passages lents plutôt qu'à une autoroute : prévoyez une bonne partie de la journée. Nous vous donnons la durée prévue et la route conseillée à la réservation."
          ]
        },
        {
          "heading": "Pauses et arrêts en route",
          "paragraphs": [
            "Les voyageurs demandent souvent une pause à Tétouan ou à Chefchaouen, ou un point de vue sur la Méditerranée. Demandez-le à la réservation : nous vous confirmons avant le trajet si chaque arrêt est possible, et son éventuel coût."
          ]
        },
        {
          "heading": "Taxi privé, grand taxi, car ou train ?",
          "paragraphs": [
            "Il n'y a pas de train pour Al Hoceima. Des cars CTM relient Tanger et Al Hoceima et coûtent moins cher par personne : vérifiez les horaires en vigueur auprès de la compagnie. En grand taxi partagé, on change en général de voiture en route, par exemple à Tétouan, et chaque voiture ne part que pleine."
          ],
          "list": [
            "Car, train ou grand taxi : moins chers par personne, horaires fixes ou départ quand la voiture est pleine, et un autre taxi à chaque bout avec vos bagages.",
            "Taxi privé : un prix par véhicule, départ quand vous êtes prêts, de porte à porte sans changement, idéal pour les familles, les groupes et les gros bagages."
          ]
        },
        {
          "heading": "Prise en charge à Tanger, arrivée à Al Hoceima",
          "paragraphs": [
            "Le chauffeur vous prend à votre hôtel, à votre appartement, au port ou à la gare de Tanger, à l'heure que vous choisissez.",
            "À Al Hoceima, le chauffeur vous dépose à votre hôtel, à votre appartement ou au quartier de plage de votre choix : indiquez l'adresse exacte dans la réservation. Si vous arrivez à Tanger en ferry ou en train, dites-le-nous pour organiser le point de prise en charge."
          ]
        }
      ],
      "faq": [
        {
          "q": "Combien coûte un taxi de Tanger à Al Hoceima ?",
          "topic": "cost",
          "a": "Le prix dépend du type de véhicule et de vos adresses exactes. Envoyez votre trajet sur WhatsApp : nous vous confirmons un prix fixe avant le trajet."
        },
        {
          "q": "Combien de temps de Tanger à Al Hoceima en voiture ?",
          "a": "Cela dépend de vos adresses exactes, de la route, de la circulation et des pauses. Nous vous donnons la durée prévue à la réservation."
        },
        {
          "q": "Faites-vous aussi le trajet Al Hoceima – Tanger ?",
          "topic": "return",
          "a": "Oui, nous faisons aussi le trajet d'Al Hoceima à Tanger : envoyez-nous le trajet dans l'autre sens sur WhatsApp. Nous n'avons pas de base à Al Hoceima : demandez-nous, nous vous confirmons la prise en charge et le prix à la réservation."
        },
        {
          "q": "Comment réserver ?",
          "a": "Envoyez votre trajet sur WhatsApp ou appelez-nous : les deux villes, la date et l'heure, vos adresses exactes de départ et d'arrivée, le nombre de passagers, les bagages, les arrêts souhaités et le type de véhicule (berline ou SUV, minivan ou van). Nous vous confirmons le type de véhicule et le prix avant le trajet."
        }
      ]
    }
  },
  "fes-oujda": {
    "en": {
      "title": "Fes to Oujda & Saïdia Taxi: Private Driver | AtlasTaxiTransfers",
      "description": "Private taxi from your Fes riad or hotel to Oujda or the beaches of Saïdia, in eastern Morocco. A car for your group only, price confirmed before the ride.",
      "h1": "Fes to Oujda & Saïdia taxi with a private driver",
      "answer": "A private taxi from Fes to Oujda & Saïdia is a car with a driver for your group only, from your address in Fes to your hotel or address in Oujda & Saïdia. For a riad in the Fes medina, pickup is at the nearest point a car can reach, agreed when you book. The price depends on the vehicle type and your exact addresses; we confirm it before the ride.",
      "sections": [
        {
          "heading": "The road",
          "paragraphs": [
            "From Fes the road runs east through Taza towards Oujda, the main city of eastern Morocco, and most of the way is on the motorway. Saïdia, the beach resort on the Mediterranean, lies north of Oujda near Berkane, and we can drive you straight there. We give you the expected journey time when you book."
          ]
        },
        {
          "heading": "Breaks and stops on the way",
          "paragraphs": [
            "If you want a break on the way, for example in Taza, ask when you book: we confirm whether the stop is possible, and any extra cost, before the ride."
          ]
        },
        {
          "heading": "Private taxi, grand taxi, bus or train?",
          "paragraphs": [
            "ONCF trains run between Fes and Oujda, and CTM coaches also serve the route; both cost less per person, so check current times with them. For Saïdia you then need another taxi or bus from Oujda or Berkane. A private taxi goes from your door in Fes to your hotel in Oujda or Saïdia with no change."
          ],
          "list": [
            "Coach, train or grand taxi: cheaper per person, fixed times or departures only when full, and another taxi at each end with your luggage.",
            "Private taxi: one price per vehicle, leaves when you are ready, door to door with no change, which suits families, groups and heavy luggage."
          ]
        },
        {
          "heading": "Pickup in Fes, drop-off in Oujda & Saïdia",
          "paragraphs": [
            "Cars cannot drive down most lanes of the Fes medina. If you stay in a riad, the driver waits at the nearest point a car can reach, which we agree when you book. Hotels outside the medina are collected at the door.",
            "In Oujda the driver takes you to your hotel or address; in Saïdia, to your hotel, apartment or the marina. Put the exact address in your booking."
          ]
        }
      ],
      "faq": [
        {
          "q": "How much is a taxi from Fes to Oujda?",
          "topic": "cost",
          "a": "The price depends on the vehicle type and your exact addresses. Send your trip on WhatsApp and we confirm a fixed price before the ride."
        },
        {
          "q": "How long is the drive from Fes to Oujda?",
          "a": "It depends on your exact addresses, the road, traffic and the breaks you take. We give you the expected journey time when you book."
        },
        {
          "q": "Do you also drive from Oujda to Fes?",
          "topic": "return",
          "a": "Yes, we also drive Oujda to Fes: send the trip the other way on WhatsApp. We have no base in Oujda, so ask us; we confirm the pickup and the price when you book."
        },
        {
          "q": "How do I book?",
          "a": "Send your trip on WhatsApp or call us: the two towns, date and time, your exact pickup and drop-off addresses, number of passengers, luggage, the stops you want and the vehicle type (sedan or SUV, minivan or van). We confirm the vehicle type and the price before the ride."
        }
      ]
    },
    "fr": {
      "title": "Taxi Fès Oujda et Saïdia : chauffeur privé | AtlasTaxiTransfers",
      "description": "Taxi privé de votre riad ou hôtel à Fès jusqu'à Oujda ou aux plages de Saïdia, dans l'Oriental. Une voiture pour votre groupe, prix confirmé avant le trajet.",
      "h1": "Taxi Fès – Oujda et Saïdia avec chauffeur privé",
      "answer": "Un taxi privé de Fès à Oujda et Saïdia, c'est une voiture avec chauffeur pour votre seul groupe, de votre adresse à Fès jusqu'à votre hôtel ou votre adresse à Oujda et Saïdia. Pour un riad dans la médina de Fès, la prise en charge se fait au point le plus proche accessible en voiture, convenu à la réservation. Le prix dépend du type de véhicule et de vos adresses exactes ; nous vous le confirmons avant le trajet.",
      "sections": [
        {
          "heading": "La route",
          "paragraphs": [
            "Depuis Fès, la route part vers l'est par Taza jusqu'à Oujda, la grande ville de l'Oriental, en grande partie par l'autoroute. Saïdia, la station balnéaire sur la Méditerranée, se trouve au nord d'Oujda près de Berkane, et nous pouvons vous y conduire directement. Nous vous donnons la durée prévue à la réservation."
          ]
        },
        {
          "heading": "Pauses et arrêts en route",
          "paragraphs": [
            "Pour une pause en route, par exemple à Taza, demandez-le à la réservation : nous vous confirmons avant le trajet si l'arrêt est possible, et son éventuel coût."
          ]
        },
        {
          "heading": "Taxi privé, grand taxi, car ou train ?",
          "paragraphs": [
            "Des trains ONCF relient Fès et Oujda, et des cars CTM font aussi le trajet ; ils coûtent moins cher par personne, vérifiez les horaires en vigueur auprès d'eux. Pour Saïdia, il faut ensuite un autre taxi ou un car depuis Oujda ou Berkane. Un taxi privé va de votre porte à Fès jusqu'à votre hôtel à Oujda ou à Saïdia sans changement."
          ],
          "list": [
            "Car, train ou grand taxi : moins chers par personne, horaires fixes ou départ quand la voiture est pleine, et un autre taxi à chaque bout avec vos bagages.",
            "Taxi privé : un prix par véhicule, départ quand vous êtes prêts, de porte à porte sans changement, idéal pour les familles, les groupes et les gros bagages."
          ]
        },
        {
          "heading": "Prise en charge à Fès, arrivée à Oujda et Saïdia",
          "paragraphs": [
            "Les voitures ne circulent pas dans la plupart des ruelles de la médina de Fès. Si vous logez dans un riad, le chauffeur vous attend au point le plus proche accessible en voiture, convenu à la réservation. Les hôtels hors médina sont desservis à la porte.",
            "À Oujda, le chauffeur vous dépose à votre hôtel ou à votre adresse ; à Saïdia, à votre hôtel, à votre appartement ou à la marina. Indiquez l'adresse exacte dans la réservation."
          ]
        }
      ],
      "faq": [
        {
          "q": "Combien coûte un taxi de Fès à Oujda ?",
          "topic": "cost",
          "a": "Le prix dépend du type de véhicule et de vos adresses exactes. Envoyez votre trajet sur WhatsApp : nous vous confirmons un prix fixe avant le trajet."
        },
        {
          "q": "Combien de temps de Fès à Oujda en voiture ?",
          "a": "Cela dépend de vos adresses exactes, de la route, de la circulation et des pauses. Nous vous donnons la durée prévue à la réservation."
        },
        {
          "q": "Faites-vous aussi le trajet Oujda – Fès ?",
          "topic": "return",
          "a": "Oui, nous faisons aussi le trajet d'Oujda à Fès : envoyez-nous le trajet dans l'autre sens sur WhatsApp. Nous n'avons pas de base à Oujda : demandez-nous, nous vous confirmons la prise en charge et le prix à la réservation."
        },
        {
          "q": "Comment réserver ?",
          "a": "Envoyez votre trajet sur WhatsApp ou appelez-nous : les deux villes, la date et l'heure, vos adresses exactes de départ et d'arrivée, le nombre de passagers, les bagages, les arrêts souhaités et le type de véhicule (berline ou SUV, minivan ou van). Nous vous confirmons le type de véhicule et le prix avant le trajet."
        }
      ]
    }
  },
  "marrakech-safi": {
    "en": {
      "title": "Marrakech to Safi Taxi: Private Driver | AtlasTaxiTransfers",
      "description": "Private taxi from your Marrakech riad or hotel to Safi on the Atlantic, the town of potters and big waves. A car for your group only, price confirmed before the ride.",
      "h1": "Marrakech to Safi taxi with a private driver",
      "answer": "A private taxi from Marrakech to Safi is a car with a driver for your group only, from your address in Marrakech to your hotel or address in Safi. For a riad in the Marrakech medina, pickup is at the nearest point a car can reach, agreed when you book. The price depends on the vehicle type and your exact addresses; we confirm it before the ride.",
      "sections": [
        {
          "heading": "The road",
          "paragraphs": [
            "From Marrakech the road heads north-west across the farming plains towards the Atlantic and Safi, the pottery town on the coast. It is an ordinary road for much of the way, not a motorway, with villages and lorries that slow traffic. We give you the expected journey time when you book."
          ]
        },
        {
          "heading": "Breaks and stops on the way",
          "paragraphs": [
            "If you want a coffee break or a stop on the way, ask when you book: we confirm whether it is possible, and any extra cost, before the ride."
          ]
        },
        {
          "heading": "Private taxi, grand taxi, bus or train?",
          "paragraphs": [
            "CTM and Supratours coaches run from Marrakech to Safi and cost less per person; check current times with the bus companies. Rail links to Safi are limited and need a change, so check ONCF before you plan around the train. Shared grand taxis leave when every seat is sold."
          ],
          "list": [
            "Coach, train or grand taxi: cheaper per person, fixed times or departures only when full, and another taxi at each end with your luggage.",
            "Private taxi: one price per vehicle, leaves when you are ready, door to door with no change, which suits families, groups and heavy luggage."
          ]
        },
        {
          "heading": "Pickup in Marrakech, drop-off in Safi",
          "paragraphs": [
            "Cars cannot drive down most lanes of the Marrakech medina. If you stay in a riad, the driver waits at the nearest point a car can reach, which we agree when you book. Hotels outside the medina are collected at the door.",
            "In Safi the driver takes you to your hotel or address, near the medina, the potters' hill or the coast. Surfers heading to the waves north or south of town can give us the exact spot."
          ]
        }
      ],
      "faq": [
        {
          "q": "How much is a taxi from Marrakech to Safi?",
          "topic": "cost",
          "a": "The price depends on the vehicle type and your exact addresses. Send your trip on WhatsApp and we confirm a fixed price before the ride."
        },
        {
          "q": "How long is the drive from Marrakech to Safi?",
          "a": "It depends on your exact addresses, the road, traffic and the breaks you take. We give you the expected journey time when you book."
        },
        {
          "q": "Do you also drive from Safi to Marrakech?",
          "topic": "return",
          "a": "Yes, we also drive Safi to Marrakech: send the trip the other way on WhatsApp. We have no base in Safi, so ask us; we confirm the pickup and the price when you book."
        },
        {
          "q": "How do I book?",
          "a": "Send your trip on WhatsApp or call us: the two towns, date and time, your exact pickup and drop-off addresses, number of passengers, luggage, the stops you want and the vehicle type (sedan or SUV, minivan or van). We confirm the vehicle type and the price before the ride."
        }
      ]
    },
    "fr": {
      "title": "Taxi Marrakech Safi : chauffeur privé | AtlasTaxiTransfers",
      "description": "Taxi privé de votre riad ou hôtel à Marrakech jusqu'à Safi, sur l'Atlantique, la ville des potiers et des grandes vagues. Prix confirmé avant le trajet.",
      "h1": "Taxi Marrakech – Safi avec chauffeur privé",
      "answer": "Un taxi privé de Marrakech à Safi, c'est une voiture avec chauffeur pour votre seul groupe, de votre adresse à Marrakech jusqu'à votre hôtel ou votre adresse à Safi. Pour un riad dans la médina de Marrakech, la prise en charge se fait au point le plus proche accessible en voiture, convenu à la réservation. Le prix dépend du type de véhicule et de vos adresses exactes ; nous vous le confirmons avant le trajet.",
      "sections": [
        {
          "heading": "La route",
          "paragraphs": [
            "Depuis Marrakech, la route part vers le nord-ouest à travers les plaines agricoles jusqu'à l'Atlantique et Safi, la ville de la poterie. C'est en grande partie une route ordinaire, pas une autoroute, avec des villages et des camions qui ralentissent la circulation. Nous vous donnons la durée prévue à la réservation."
          ]
        },
        {
          "heading": "Pauses et arrêts en route",
          "paragraphs": [
            "Pour une pause café ou un arrêt en route, demandez-le à la réservation : nous vous confirmons avant le trajet si c'est possible, et son éventuel coût."
          ]
        },
        {
          "heading": "Taxi privé, grand taxi, car ou train ?",
          "paragraphs": [
            "Des cars CTM et Supratours relient Marrakech à Safi et coûtent moins cher par personne : vérifiez les horaires en vigueur auprès des compagnies. Les liaisons en train vers Safi sont limitées et demandent un changement : consultez l'ONCF avant de compter sur le train. Les grands taxis partagés partent quand toutes les places sont vendues."
          ],
          "list": [
            "Car, train ou grand taxi : moins chers par personne, horaires fixes ou départ quand la voiture est pleine, et un autre taxi à chaque bout avec vos bagages.",
            "Taxi privé : un prix par véhicule, départ quand vous êtes prêts, de porte à porte sans changement, idéal pour les familles, les groupes et les gros bagages."
          ]
        },
        {
          "heading": "Prise en charge à Marrakech, arrivée à Safi",
          "paragraphs": [
            "Les voitures ne circulent pas dans la plupart des ruelles de la médina de Marrakech. Si vous logez dans un riad, le chauffeur vous attend au point le plus proche accessible en voiture, convenu à la réservation. Les hôtels hors médina sont desservis à la porte.",
            "À Safi, le chauffeur vous dépose à votre hôtel ou à votre adresse, près de la médina, de la colline des potiers ou de la côte. Les surfeurs qui vont aux vagues au nord ou au sud de la ville peuvent nous indiquer le spot exact."
          ]
        }
      ],
      "faq": [
        {
          "q": "Combien coûte un taxi de Marrakech à Safi ?",
          "topic": "cost",
          "a": "Le prix dépend du type de véhicule et de vos adresses exactes. Envoyez votre trajet sur WhatsApp : nous vous confirmons un prix fixe avant le trajet."
        },
        {
          "q": "Combien de temps de Marrakech à Safi en voiture ?",
          "a": "Cela dépend de vos adresses exactes, de la route, de la circulation et des pauses. Nous vous donnons la durée prévue à la réservation."
        },
        {
          "q": "Faites-vous aussi le trajet Safi – Marrakech ?",
          "topic": "return",
          "a": "Oui, nous faisons aussi le trajet de Safi à Marrakech : envoyez-nous le trajet dans l'autre sens sur WhatsApp. Nous n'avons pas de base à Safi : demandez-nous, nous vous confirmons la prise en charge et le prix à la réservation."
        },
        {
          "q": "Comment réserver ?",
          "a": "Envoyez votre trajet sur WhatsApp ou appelez-nous : les deux villes, la date et l'heure, vos adresses exactes de départ et d'arrivée, le nombre de passagers, les bagages, les arrêts souhaités et le type de véhicule (berline ou SUV, minivan ou van). Nous vous confirmons le type de véhicule et le prix avant le trajet."
        }
      ]
    }
  },
  "casablanca-safi": {
    "en": {
      "title": "Casablanca to Safi Taxi: Private Driver | AtlasTaxiTransfers",
      "description": "Private taxi from your Casablanca hotel or station to Safi, down the Atlantic coast past El Jadida. A car for your group only, price confirmed before the ride.",
      "h1": "Casablanca to Safi taxi with a private driver",
      "answer": "A private taxi from Casablanca to Safi is a car with a driver for your group only, from your address in Casablanca to your hotel or address in Safi. The price depends on the vehicle type and your exact addresses; we confirm it before the ride.",
      "sections": [
        {
          "heading": "The road",
          "paragraphs": [
            "From Casablanca the trip runs south-west down the Atlantic side of Morocco, past El Jadida, to Safi. Part of the way is on the motorway and part on ordinary roads with villages and lorries. We give you the expected journey time when you book."
          ]
        },
        {
          "heading": "Breaks and stops on the way",
          "paragraphs": [
            "Travelers sometimes ask for a break in El Jadida, with its Portuguese cistern and old walls, or in Oualidia by the lagoon. Ask when you book: we confirm whether each stop is possible, and any extra cost, before the ride."
          ]
        },
        {
          "heading": "Private taxi, grand taxi, bus or train?",
          "paragraphs": [
            "CTM coaches run from Casablanca to Safi and cost less per person; check current times with the bus company. Rail links to Safi are limited and may need a change, so check ONCF before you plan around the train. Shared grand taxis leave when every seat is sold."
          ],
          "list": [
            "Coach, train or grand taxi: cheaper per person, fixed times or departures only when full, and another taxi at each end with your luggage.",
            "Private taxi: one price per vehicle, leaves when you are ready, door to door with no change, which suits families, groups and heavy luggage."
          ]
        },
        {
          "heading": "Pickup in Casablanca, drop-off in Safi",
          "paragraphs": [
            "The driver collects you at your hotel, apartment, the port or the train station in Casablanca, at the time you choose.",
            "In Safi the driver takes you to your hotel or address, near the medina, the potters' hill or the coast. If your trip starts at a Casablanca train station or hotel, put it in your booking."
          ]
        }
      ],
      "faq": [
        {
          "q": "How much is a taxi from Casablanca to Safi?",
          "topic": "cost",
          "a": "The price depends on the vehicle type and your exact addresses. Send your trip on WhatsApp and we confirm a fixed price before the ride."
        },
        {
          "q": "How long is the drive from Casablanca to Safi?",
          "a": "It depends on your exact addresses, the road, traffic and the breaks you take. We give you the expected journey time when you book."
        },
        {
          "q": "Do you also drive from Safi to Casablanca?",
          "topic": "return",
          "a": "Yes, we also drive Safi to Casablanca: send the trip the other way on WhatsApp. We have no base in Safi, so ask us; we confirm the pickup and the price when you book."
        },
        {
          "q": "How do I book?",
          "a": "Send your trip on WhatsApp or call us: the two towns, date and time, your exact pickup and drop-off addresses, number of passengers, luggage, the stops you want and the vehicle type (sedan or SUV, minivan or van). We confirm the vehicle type and the price before the ride."
        }
      ]
    },
    "fr": {
      "title": "Taxi Casablanca Safi : chauffeur privé | AtlasTaxiTransfers",
      "description": "Taxi privé de votre hôtel ou d'une gare de Casablanca jusqu'à Safi, par la côte atlantique et El Jadida. Une voiture pour votre groupe, prix confirmé avant le trajet.",
      "h1": "Taxi Casablanca – Safi avec chauffeur privé",
      "answer": "Un taxi privé de Casablanca à Safi, c'est une voiture avec chauffeur pour votre seul groupe, de votre adresse à Casablanca jusqu'à votre hôtel ou votre adresse à Safi. Le prix dépend du type de véhicule et de vos adresses exactes ; nous vous le confirmons avant le trajet.",
      "sections": [
        {
          "heading": "La route",
          "paragraphs": [
            "Depuis Casablanca, le trajet descend vers le sud-ouest par la côte atlantique, en passant par El Jadida, jusqu'à Safi. Une partie se fait sur l'autoroute, le reste sur des routes ordinaires avec villages et camions. Nous vous donnons la durée prévue à la réservation."
          ]
        },
        {
          "heading": "Pauses et arrêts en route",
          "paragraphs": [
            "Les voyageurs demandent parfois une pause à El Jadida, avec sa citerne portugaise et ses remparts, ou à Oualidia au bord de la lagune. Demandez-le à la réservation : nous vous confirmons avant le trajet si chaque arrêt est possible, et son éventuel coût."
          ]
        },
        {
          "heading": "Taxi privé, grand taxi, car ou train ?",
          "paragraphs": [
            "Des cars CTM relient Casablanca à Safi et coûtent moins cher par personne : vérifiez les horaires en vigueur auprès de la compagnie. Les liaisons en train vers Safi sont limitées et peuvent demander un changement : consultez l'ONCF avant de compter sur le train. Les grands taxis partagés partent quand toutes les places sont vendues."
          ],
          "list": [
            "Car, train ou grand taxi : moins chers par personne, horaires fixes ou départ quand la voiture est pleine, et un autre taxi à chaque bout avec vos bagages.",
            "Taxi privé : un prix par véhicule, départ quand vous êtes prêts, de porte à porte sans changement, idéal pour les familles, les groupes et les gros bagages."
          ]
        },
        {
          "heading": "Prise en charge à Casablanca, arrivée à Safi",
          "paragraphs": [
            "Le chauffeur vous prend à votre hôtel, à votre appartement, au port ou à la gare de Casablanca, à l'heure que vous choisissez.",
            "À Safi, le chauffeur vous dépose à votre hôtel ou à votre adresse, près de la médina, de la colline des potiers ou de la côte. Si votre trajet part d'une gare ou d'un hôtel de Casablanca, indiquez-le dans la réservation."
          ]
        }
      ],
      "faq": [
        {
          "q": "Combien coûte un taxi de Casablanca à Safi ?",
          "topic": "cost",
          "a": "Le prix dépend du type de véhicule et de vos adresses exactes. Envoyez votre trajet sur WhatsApp : nous vous confirmons un prix fixe avant le trajet."
        },
        {
          "q": "Combien de temps de Casablanca à Safi en voiture ?",
          "a": "Cela dépend de vos adresses exactes, de la route, de la circulation et des pauses. Nous vous donnons la durée prévue à la réservation."
        },
        {
          "q": "Faites-vous aussi le trajet Safi – Casablanca ?",
          "topic": "return",
          "a": "Oui, nous faisons aussi le trajet de Safi à Casablanca : envoyez-nous le trajet dans l'autre sens sur WhatsApp. Nous n'avons pas de base à Safi : demandez-nous, nous vous confirmons la prise en charge et le prix à la réservation."
        },
        {
          "q": "Comment réserver ?",
          "a": "Envoyez votre trajet sur WhatsApp ou appelez-nous : les deux villes, la date et l'heure, vos adresses exactes de départ et d'arrivée, le nombre de passagers, les bagages, les arrêts souhaités et le type de véhicule (berline ou SUV, minivan ou van). Nous vous confirmons le type de véhicule et le prix avant le trajet."
        }
      ]
    }
  },
  "casablanca-el-jadida": {
    "en": {
      "title": "Casablanca to El Jadida Taxi: Private Driver | AtlasTaxiTransfers",
      "description": "Private taxi from your Casablanca hotel, station or address to El Jadida and its Portuguese City on the Atlantic. A car for your group only, price confirmed before the ride.",
      "h1": "Casablanca to El Jadida taxi with a private driver",
      "answer": "A private taxi from Casablanca to El Jadida is a car with a driver for your group only, from your address in Casablanca to your hotel or address in El Jadida. The price depends on the vehicle type and your exact addresses; we confirm it before the ride.",
      "sections": [
        {
          "heading": "The road",
          "paragraphs": [
            "From Casablanca the trip runs south-west down the Atlantic side of Morocco to El Jadida, much of it on the motorway. We give you the expected journey time when you book."
          ]
        },
        {
          "heading": "Breaks and stops on the way",
          "paragraphs": [
            "Some travelers ask for a stop in Azemmour, the old town above the Oum Er-Rbia river, on the way. Ask when you book: we confirm whether a stop is possible, and any extra cost, before the ride."
          ]
        },
        {
          "heading": "Private taxi, grand taxi, bus or train?",
          "paragraphs": [
            "ONCF trains and coaches run between Casablanca and El Jadida and cost less per person; check current times with ONCF and the bus companies. Shared grand taxis leave when every seat is sold."
          ],
          "list": [
            "Coach, train or grand taxi: cheaper per person, fixed times or departures only when full, and another taxi at each end with your luggage.",
            "Private taxi: one price per vehicle, leaves when you are ready, door to door with no change, which suits families, groups and heavy luggage."
          ]
        },
        {
          "heading": "Pickup in Casablanca, drop-off in El Jadida",
          "paragraphs": [
            "The driver collects you at your hotel, apartment, the port or the train station in Casablanca, at the time you choose.",
            "In El Jadida the driver takes you to your hotel or address, near the Portuguese City, the beach or the resorts north of town; put the exact address in your booking."
          ]
        }
      ],
      "faq": [
        {
          "q": "How much is a taxi from Casablanca to El Jadida?",
          "topic": "cost",
          "a": "The price depends on the vehicle type and your exact addresses. Send your trip on WhatsApp and we confirm a fixed price before the ride."
        },
        {
          "q": "How long is the drive from Casablanca to El Jadida?",
          "a": "It depends on your exact addresses, the road, traffic and the breaks you take. We give you the expected journey time when you book."
        },
        {
          "q": "Do you also drive from El Jadida to Casablanca?",
          "topic": "return",
          "a": "Yes, we also drive El Jadida to Casablanca: send the trip the other way on WhatsApp. We have no base in El Jadida, so ask us; we confirm the pickup and the price when you book."
        },
        {
          "q": "How do I book?",
          "a": "Send your trip on WhatsApp or call us: the two towns, date and time, your exact pickup and drop-off addresses, number of passengers, luggage, the stops you want and the vehicle type (sedan or SUV, minivan or van). We confirm the vehicle type and the price before the ride."
        }
      ]
    },
    "fr": {
      "title": "Taxi Casablanca El Jadida : chauffeur privé | AtlasTaxiTransfers",
      "description": "Taxi privé de votre hôtel, gare ou adresse à Casablanca jusqu'à El Jadida et sa Cité portugaise. Une voiture pour votre groupe, prix confirmé avant le trajet.",
      "h1": "Taxi Casablanca – El Jadida avec chauffeur privé",
      "answer": "Un taxi privé de Casablanca à El Jadida, c'est une voiture avec chauffeur pour votre seul groupe, de votre adresse à Casablanca jusqu'à votre hôtel ou votre adresse à El Jadida. Le prix dépend du type de véhicule et de vos adresses exactes ; nous vous le confirmons avant le trajet.",
      "sections": [
        {
          "heading": "La route",
          "paragraphs": [
            "Depuis Casablanca, le trajet descend vers le sud-ouest le long de l'Atlantique jusqu'à El Jadida, en grande partie par l'autoroute. Nous vous donnons la durée prévue à la réservation."
          ]
        },
        {
          "heading": "Pauses et arrêts en route",
          "paragraphs": [
            "Certains voyageurs demandent un arrêt à Azemmour, la vieille ville au-dessus de l'Oum Er-Rbia, sur la route. Demandez-le à la réservation : nous vous confirmons avant le trajet si c'est possible, et son éventuel coût."
          ]
        },
        {
          "heading": "Taxi privé, grand taxi, car ou train ?",
          "paragraphs": [
            "Des trains ONCF et des cars relient Casablanca à El Jadida et coûtent moins cher par personne : vérifiez les horaires en vigueur auprès de l'ONCF et des compagnies. Les grands taxis partagés partent quand toutes les places sont vendues."
          ],
          "list": [
            "Car, train ou grand taxi : moins chers par personne, horaires fixes ou départ quand la voiture est pleine, et un autre taxi à chaque bout avec vos bagages.",
            "Taxi privé : un prix par véhicule, départ quand vous êtes prêts, de porte à porte sans changement, idéal pour les familles, les groupes et les gros bagages."
          ]
        },
        {
          "heading": "Prise en charge à Casablanca, arrivée à El Jadida",
          "paragraphs": [
            "Le chauffeur vous prend à votre hôtel, à votre appartement, au port ou à la gare de Casablanca, à l'heure que vous choisissez.",
            "À El Jadida, le chauffeur vous dépose à votre hôtel ou à votre adresse, près de la Cité portugaise, de la plage ou des complexes au nord de la ville : indiquez l'adresse exacte dans la réservation."
          ]
        }
      ],
      "faq": [
        {
          "q": "Combien coûte un taxi de Casablanca à El Jadida ?",
          "topic": "cost",
          "a": "Le prix dépend du type de véhicule et de vos adresses exactes. Envoyez votre trajet sur WhatsApp : nous vous confirmons un prix fixe avant le trajet."
        },
        {
          "q": "Combien de temps de Casablanca à El Jadida en voiture ?",
          "a": "Cela dépend de vos adresses exactes, de la route, de la circulation et des pauses. Nous vous donnons la durée prévue à la réservation."
        },
        {
          "q": "Faites-vous aussi le trajet El Jadida – Casablanca ?",
          "topic": "return",
          "a": "Oui, nous faisons aussi le trajet d'El Jadida à Casablanca : envoyez-nous le trajet dans l'autre sens sur WhatsApp. Nous n'avons pas de base à El Jadida : demandez-nous, nous vous confirmons la prise en charge et le prix à la réservation."
        },
        {
          "q": "Comment réserver ?",
          "a": "Envoyez votre trajet sur WhatsApp ou appelez-nous : les deux villes, la date et l'heure, vos adresses exactes de départ et d'arrivée, le nombre de passagers, les bagages, les arrêts souhaités et le type de véhicule (berline ou SUV, minivan ou van). Nous vous confirmons le type de véhicule et le prix avant le trajet."
        }
      ]
    }
  },
  "agadir-imsouane": {
    "en": {
      "title": "Agadir to Imsouane Taxi: Private Driver | AtlasTaxiTransfers",
      "description": "Private taxi from your Agadir or Taghazout hotel to Imsouane, the surf village on its quiet bay. A car for your group only, price confirmed before the ride.",
      "h1": "Agadir to Imsouane taxi with a private driver",
      "answer": "A private taxi from Agadir to Imsouane is a car with a driver for your group only, from your address in Agadir to your hotel or address in Imsouane. The price depends on the vehicle type and your exact addresses; we confirm it before the ride.",
      "sections": [
        {
          "heading": "The road",
          "paragraphs": [
            "From Agadir the road runs north along the Atlantic coast, past Taghazout and the surf villages, then a smaller road leads down to the bay of Imsouane. It is a coast road with bends and villages, not a motorway. We give you the expected journey time when you book."
          ]
        },
        {
          "heading": "Breaks and stops on the way",
          "paragraphs": [
            "If you want a stop at a viewpoint over the ocean or a coffee in Taghazout on the way, ask when you book: we confirm whether it is possible, and any extra cost, before the ride."
          ]
        },
        {
          "heading": "Private taxi, grand taxi, bus or train?",
          "paragraphs": [
            "Coaches and shared grand taxis use the coast road between Agadir and Essaouira, but few go down to the village itself, so travelers often need another car for the last stretch. There is no train south of Marrakech. Check current options locally."
          ],
          "list": [
            "Coach, train or grand taxi: cheaper per person, fixed times or departures only when full, and another taxi at each end with your luggage.",
            "Private taxi: one price per vehicle, leaves when you are ready, door to door with no change, which suits families, groups and heavy luggage."
          ]
        },
        {
          "heading": "Pickup in Agadir, drop-off in Imsouane",
          "paragraphs": [
            "The driver collects you at your hotel, apartment or address in Agadir, or along the bay up to Taghazout, at the time you choose.",
            "In Imsouane the driver takes you to your surf camp, guesthouse or apartment in the village or above the bay; put the exact address in your booking."
          ]
        }
      ],
      "faq": [
        {
          "q": "How much is a taxi from Agadir to Imsouane?",
          "topic": "cost",
          "a": "The price depends on the vehicle type and your exact addresses. Send your trip on WhatsApp and we confirm a fixed price before the ride."
        },
        {
          "q": "How long is the drive from Agadir to Imsouane?",
          "a": "It depends on your exact addresses, the road, traffic and the breaks you take. We give you the expected journey time when you book."
        },
        {
          "q": "Do you also drive from Imsouane to Agadir?",
          "topic": "return",
          "a": "Yes, we also drive Imsouane to Agadir: send the trip the other way on WhatsApp. We have no base in Imsouane, so ask us; we confirm the pickup and the price when you book."
        },
        {
          "q": "How do I book?",
          "a": "Send your trip on WhatsApp or call us: the two towns, date and time, your exact pickup and drop-off addresses, number of passengers, luggage, the stops you want and the vehicle type (sedan or SUV, minivan or van). We confirm the vehicle type and the price before the ride."
        }
      ]
    },
    "fr": {
      "title": "Taxi Agadir Imsouane : chauffeur privé | AtlasTaxiTransfers",
      "description": "Taxi privé de votre hôtel à Agadir ou Taghazout jusqu'à Imsouane, le village de surf et sa baie. Une voiture pour votre groupe, prix confirmé avant le trajet.",
      "h1": "Taxi Agadir – Imsouane avec chauffeur privé",
      "answer": "Un taxi privé d'Agadir à Imsouane, c'est une voiture avec chauffeur pour votre seul groupe, de votre adresse à Agadir jusqu'à votre hôtel ou votre adresse à Imsouane. Le prix dépend du type de véhicule et de vos adresses exactes ; nous vous le confirmons avant le trajet.",
      "sections": [
        {
          "heading": "La route",
          "paragraphs": [
            "Depuis Agadir, la route longe la côte atlantique vers le nord, passe Taghazout et les villages de surf, puis une route plus petite descend vers la baie d'Imsouane. C'est une route côtière avec des virages et des villages, pas une autoroute. Nous vous donnons la durée prévue à la réservation."
          ]
        },
        {
          "heading": "Pauses et arrêts en route",
          "paragraphs": [
            "Pour un arrêt à un point de vue sur l'océan ou un café à Taghazout en route, demandez-le à la réservation : nous vous confirmons avant le trajet si c'est possible, et son éventuel coût."
          ]
        },
        {
          "heading": "Taxi privé, grand taxi, car ou train ?",
          "paragraphs": [
            "Des cars et des grands taxis partagés empruntent la route côtière entre Agadir et Essaouira, mais peu descendent jusqu'au village : il faut souvent une autre voiture pour la fin du trajet. Il n'y a pas de train au sud de Marrakech. Renseignez-vous sur place."
          ],
          "list": [
            "Car, train ou grand taxi : moins chers par personne, horaires fixes ou départ quand la voiture est pleine, et un autre taxi à chaque bout avec vos bagages.",
            "Taxi privé : un prix par véhicule, départ quand vous êtes prêts, de porte à porte sans changement, idéal pour les familles, les groupes et les gros bagages."
          ]
        },
        {
          "heading": "Prise en charge à Agadir, arrivée à Imsouane",
          "paragraphs": [
            "Le chauffeur vous prend à votre hôtel, à votre appartement ou à votre adresse à Agadir, ou le long de la baie jusqu'à Taghazout, à l'heure que vous choisissez.",
            "À Imsouane, le chauffeur vous dépose à votre surf camp, votre maison d'hôtes ou votre appartement, dans le village ou au-dessus de la baie : indiquez l'adresse exacte dans la réservation."
          ]
        }
      ],
      "faq": [
        {
          "q": "Combien coûte un taxi d'Agadir à Imsouane ?",
          "topic": "cost",
          "a": "Le prix dépend du type de véhicule et de vos adresses exactes. Envoyez votre trajet sur WhatsApp : nous vous confirmons un prix fixe avant le trajet."
        },
        {
          "q": "Combien de temps d'Agadir à Imsouane en voiture ?",
          "a": "Cela dépend de vos adresses exactes, de la route, de la circulation et des pauses. Nous vous donnons la durée prévue à la réservation."
        },
        {
          "q": "Faites-vous aussi le trajet Imsouane – Agadir ?",
          "topic": "return",
          "a": "Oui, nous faisons aussi le trajet d'Imsouane à Agadir : envoyez-nous le trajet dans l'autre sens sur WhatsApp. Nous n'avons pas de base à Imsouane : demandez-nous, nous vous confirmons la prise en charge et le prix à la réservation."
        },
        {
          "q": "Comment réserver ?",
          "a": "Envoyez votre trajet sur WhatsApp ou appelez-nous : les deux villes, la date et l'heure, vos adresses exactes de départ et d'arrivée, le nombre de passagers, les bagages, les arrêts souhaités et le type de véhicule (berline ou SUV, minivan ou van). Nous vous confirmons le type de véhicule et le prix avant le trajet."
        }
      ]
    }
  },
  "agadir-taroudant": {
    "en": {
      "title": "Agadir to Taroudant Taxi: Private Driver | AtlasTaxiTransfers",
      "description": "Private taxi from your Agadir hotel to Taroudant, the walled market town of the Souss valley. A car for your group only, price confirmed before the ride.",
      "h1": "Agadir to Taroudant taxi with a private driver",
      "answer": "A private taxi from Agadir to Taroudant is a car with a driver for your group only, from your address in Agadir to your hotel or address in Taroudant. The price depends on the vehicle type and your exact addresses; we confirm it before the ride.",
      "sections": [
        {
          "heading": "The road",
          "paragraphs": [
            "From Agadir the road heads east across the Souss plain, among orange groves and argan trees, to the walled town of Taroudant. It is an ordinary road with villages and lorries, not a motorway. We give you the expected journey time when you book."
          ]
        },
        {
          "heading": "Breaks and stops on the way",
          "paragraphs": [
            "Travelers sometimes ask for a stop at an argan cooperative on the way. Ask when you book: we confirm whether it is possible, and any extra cost, before the ride. If you visit Taroudant for the day and want the driver to wait and drive you back, ask too."
          ]
        },
        {
          "heading": "Private taxi, grand taxi, bus or train?",
          "paragraphs": [
            "Coaches and shared grand taxis link Agadir, often from Inezgane, with Taroudant and cost less per person; check current times locally. There is no train south of Marrakech."
          ],
          "list": [
            "Coach, train or grand taxi: cheaper per person, fixed times or departures only when full, and another taxi at each end with your luggage.",
            "Private taxi: one price per vehicle, leaves when you are ready, door to door with no change, which suits families, groups and heavy luggage."
          ]
        },
        {
          "heading": "Pickup in Agadir, drop-off in Taroudant",
          "paragraphs": [
            "The driver collects you at your hotel, apartment or address in Agadir, or along the bay up to Taghazout, at the time you choose.",
            "Inside the ramparts some lanes of the souks are too narrow for a car. The driver takes you to your riad or hotel, or to the nearest point a car can reach, agreed when you book. Hotels outside the walls are reached at the door."
          ]
        }
      ],
      "faq": [
        {
          "q": "How much is a taxi from Agadir to Taroudant?",
          "topic": "cost",
          "a": "The price depends on the vehicle type and your exact addresses. Send your trip on WhatsApp and we confirm a fixed price before the ride."
        },
        {
          "q": "How long is the drive from Agadir to Taroudant?",
          "a": "It depends on your exact addresses, the road, traffic and the breaks you take. We give you the expected journey time when you book."
        },
        {
          "q": "Do you also drive from Taroudant to Agadir?",
          "topic": "return",
          "a": "Yes, we also drive Taroudant to Agadir: send the trip the other way on WhatsApp. We have no base in Taroudant, so ask us; we confirm the pickup and the price when you book."
        },
        {
          "q": "How do I book?",
          "a": "Send your trip on WhatsApp or call us: the two towns, date and time, your exact pickup and drop-off addresses, number of passengers, luggage, the stops you want and the vehicle type (sedan or SUV, minivan or van). We confirm the vehicle type and the price before the ride."
        }
      ]
    },
    "fr": {
      "title": "Taxi Agadir Taroudant : chauffeur privé | AtlasTaxiTransfers",
      "description": "Taxi privé de votre hôtel à Agadir jusqu'à Taroudant, la ville fortifiée de la vallée du Souss. Une voiture pour votre groupe, prix confirmé avant le trajet.",
      "h1": "Taxi Agadir – Taroudant avec chauffeur privé",
      "answer": "Un taxi privé d'Agadir à Taroudant, c'est une voiture avec chauffeur pour votre seul groupe, de votre adresse à Agadir jusqu'à votre hôtel ou votre adresse à Taroudant. Le prix dépend du type de véhicule et de vos adresses exactes ; nous vous le confirmons avant le trajet.",
      "sections": [
        {
          "heading": "La route",
          "paragraphs": [
            "Depuis Agadir, la route part vers l'est à travers la plaine du Souss, entre orangeraies et arganiers, jusqu'à la ville fortifiée de Taroudant. C'est une route ordinaire avec des villages et des camions, pas une autoroute. Nous vous donnons la durée prévue à la réservation."
          ]
        },
        {
          "heading": "Pauses et arrêts en route",
          "paragraphs": [
            "Certains voyageurs demandent un arrêt dans une coopérative d'argan en route. Demandez-le à la réservation : nous vous confirmons avant le trajet si c'est possible, et son éventuel coût. Si vous visitez Taroudant pour la journée et voulez que le chauffeur attende pour le retour, demandez-le aussi."
          ]
        },
        {
          "heading": "Taxi privé, grand taxi, car ou train ?",
          "paragraphs": [
            "Des cars et des grands taxis partagés relient Agadir, souvent depuis Inezgane, à Taroudant et coûtent moins cher par personne : renseignez-vous sur les horaires sur place. Il n'y a pas de train au sud de Marrakech."
          ],
          "list": [
            "Car, train ou grand taxi : moins chers par personne, horaires fixes ou départ quand la voiture est pleine, et un autre taxi à chaque bout avec vos bagages.",
            "Taxi privé : un prix par véhicule, départ quand vous êtes prêts, de porte à porte sans changement, idéal pour les familles, les groupes et les gros bagages."
          ]
        },
        {
          "heading": "Prise en charge à Agadir, arrivée à Taroudant",
          "paragraphs": [
            "Le chauffeur vous prend à votre hôtel, à votre appartement ou à votre adresse à Agadir, ou le long de la baie jusqu'à Taghazout, à l'heure que vous choisissez.",
            "Dans les remparts, certaines ruelles des souks sont trop étroites pour une voiture. Le chauffeur vous dépose à votre riad ou hôtel, ou au point le plus proche accessible en voiture, convenu à la réservation. Les hôtels hors des murs sont desservis à la porte."
          ]
        }
      ],
      "faq": [
        {
          "q": "Combien coûte un taxi d'Agadir à Taroudant ?",
          "topic": "cost",
          "a": "Le prix dépend du type de véhicule et de vos adresses exactes. Envoyez votre trajet sur WhatsApp : nous vous confirmons un prix fixe avant le trajet."
        },
        {
          "q": "Combien de temps d'Agadir à Taroudant en voiture ?",
          "a": "Cela dépend de vos adresses exactes, de la route, de la circulation et des pauses. Nous vous donnons la durée prévue à la réservation."
        },
        {
          "q": "Faites-vous aussi le trajet Taroudant – Agadir ?",
          "topic": "return",
          "a": "Oui, nous faisons aussi le trajet de Taroudant à Agadir : envoyez-nous le trajet dans l'autre sens sur WhatsApp. Nous n'avons pas de base à Taroudant : demandez-nous, nous vous confirmons la prise en charge et le prix à la réservation."
        },
        {
          "q": "Comment réserver ?",
          "a": "Envoyez votre trajet sur WhatsApp ou appelez-nous : les deux villes, la date et l'heure, vos adresses exactes de départ et d'arrivée, le nombre de passagers, les bagages, les arrêts souhaités et le type de véhicule (berline ou SUV, minivan ou van). Nous vous confirmons le type de véhicule et le prix avant le trajet."
        }
      ]
    }
  },
  "agadir-tafraout": {
    "en": {
      "title": "Agadir to Tafraout Taxi: Private Driver | AtlasTaxiTransfers",
      "description": "Private taxi from your Agadir hotel to Tafraout in the Anti-Atlas, among pink granite rocks and almond trees. A car for your group only, price confirmed before the ride.",
      "h1": "Agadir to Tafraout taxi with a private driver",
      "answer": "A private taxi from Agadir to Tafraout is a car with a driver for your group only, from your address in Agadir to your hotel or address in Tafraout. The price depends on the vehicle type and your exact addresses; we confirm it before the ride.",
      "sections": [
        {
          "heading": "The road",
          "paragraphs": [
            "From Agadir the trip heads south-east into the Anti-Atlas mountains, either through Tiznit or over the mountain road by Aït Baha, to Tafraout among pink granite rocks and almond trees. Expect long series of bends rather than a motorway. We give you the expected journey time when you book."
          ]
        },
        {
          "heading": "Breaks and stops on the way",
          "paragraphs": [
            "A mountain drive is better with breaks. Ask when you book if you want a viewpoint stop or a visit to the painted rocks near Tafraout: we confirm whether each stop is possible, and any extra cost, before the ride."
          ]
        },
        {
          "heading": "Private taxi, grand taxi, bus or train?",
          "paragraphs": [
            "A few coaches and shared grand taxis serve Tafraout, often with a change in Tiznit, and departures are limited; check current times locally. There is no train south of Marrakech."
          ],
          "list": [
            "Coach, train or grand taxi: cheaper per person, fixed times or departures only when full, and another taxi at each end with your luggage.",
            "Private taxi: one price per vehicle, leaves when you are ready, door to door with no change, which suits families, groups and heavy luggage."
          ]
        },
        {
          "heading": "Pickup in Agadir, drop-off in Tafraout",
          "paragraphs": [
            "The driver collects you at your hotel, apartment or address in Agadir, or along the bay up to Taghazout, at the time you choose.",
            "In Tafraout the driver takes you to your hotel or guesthouse in town or in the villages of the Ammeln valley; put the exact address in your booking."
          ]
        }
      ],
      "faq": [
        {
          "q": "How much is a taxi from Agadir to Tafraout?",
          "topic": "cost",
          "a": "The price depends on the vehicle type and your exact addresses. Send your trip on WhatsApp and we confirm a fixed price before the ride."
        },
        {
          "q": "How long is the drive from Agadir to Tafraout?",
          "a": "It depends on your exact addresses, the road, traffic and the breaks you take. We give you the expected journey time when you book."
        },
        {
          "q": "Do you also drive from Tafraout to Agadir?",
          "topic": "return",
          "a": "Yes, we also drive Tafraout to Agadir: send the trip the other way on WhatsApp. We have no base in Tafraout, so ask us; we confirm the pickup and the price when you book."
        },
        {
          "q": "How do I book?",
          "a": "Send your trip on WhatsApp or call us: the two towns, date and time, your exact pickup and drop-off addresses, number of passengers, luggage, the stops you want and the vehicle type (sedan or SUV, minivan or van). We confirm the vehicle type and the price before the ride."
        }
      ]
    },
    "fr": {
      "title": "Taxi Agadir Tafraout : chauffeur privé | AtlasTaxiTransfers",
      "description": "Taxi privé de votre hôtel à Agadir jusqu'à Tafraout, dans l'Anti-Atlas, entre granit rose et amandiers. Une voiture pour votre groupe, prix confirmé avant le trajet.",
      "h1": "Taxi Agadir – Tafraout avec chauffeur privé",
      "answer": "Un taxi privé d'Agadir à Tafraout, c'est une voiture avec chauffeur pour votre seul groupe, de votre adresse à Agadir jusqu'à votre hôtel ou votre adresse à Tafraout. Le prix dépend du type de véhicule et de vos adresses exactes ; nous vous le confirmons avant le trajet.",
      "sections": [
        {
          "heading": "La route",
          "paragraphs": [
            "Depuis Agadir, le trajet part vers le sud-est dans l'Anti-Atlas, par Tiznit ou par la route de montagne d'Aït Baha, jusqu'à Tafraout, entre rochers de granit rose et amandiers. Attendez-vous à de longues séries de virages plutôt qu'à une autoroute. Nous vous donnons la durée prévue à la réservation."
          ]
        },
        {
          "heading": "Pauses et arrêts en route",
          "paragraphs": [
            "Un trajet en montagne se fait mieux avec des pauses. Demandez à la réservation si vous voulez un arrêt à un point de vue ou une visite des rochers peints près de Tafraout : nous vous confirmons avant le trajet si chaque arrêt est possible, et son éventuel coût."
          ]
        },
        {
          "heading": "Taxi privé, grand taxi, car ou train ?",
          "paragraphs": [
            "Quelques cars et grands taxis partagés desservent Tafraout, souvent avec un changement à Tiznit, et les départs sont rares : renseignez-vous sur les horaires sur place. Il n'y a pas de train au sud de Marrakech."
          ],
          "list": [
            "Car, train ou grand taxi : moins chers par personne, horaires fixes ou départ quand la voiture est pleine, et un autre taxi à chaque bout avec vos bagages.",
            "Taxi privé : un prix par véhicule, départ quand vous êtes prêts, de porte à porte sans changement, idéal pour les familles, les groupes et les gros bagages."
          ]
        },
        {
          "heading": "Prise en charge à Agadir, arrivée à Tafraout",
          "paragraphs": [
            "Le chauffeur vous prend à votre hôtel, à votre appartement ou à votre adresse à Agadir, ou le long de la baie jusqu'à Taghazout, à l'heure que vous choisissez.",
            "À Tafraout, le chauffeur vous dépose à votre hôtel ou maison d'hôtes, en ville ou dans les villages de la vallée des Ammeln : indiquez l'adresse exacte dans la réservation."
          ]
        }
      ],
      "faq": [
        {
          "q": "Combien coûte un taxi d'Agadir à Tafraout ?",
          "topic": "cost",
          "a": "Le prix dépend du type de véhicule et de vos adresses exactes. Envoyez votre trajet sur WhatsApp : nous vous confirmons un prix fixe avant le trajet."
        },
        {
          "q": "Combien de temps d'Agadir à Tafraout en voiture ?",
          "a": "Cela dépend de vos adresses exactes, de la route, de la circulation et des pauses. Nous vous donnons la durée prévue à la réservation."
        },
        {
          "q": "Faites-vous aussi le trajet Tafraout – Agadir ?",
          "topic": "return",
          "a": "Oui, nous faisons aussi le trajet de Tafraout à Agadir : envoyez-nous le trajet dans l'autre sens sur WhatsApp. Nous n'avons pas de base à Tafraout : demandez-nous, nous vous confirmons la prise en charge et le prix à la réservation."
        },
        {
          "q": "Comment réserver ?",
          "a": "Envoyez votre trajet sur WhatsApp ou appelez-nous : les deux villes, la date et l'heure, vos adresses exactes de départ et d'arrivée, le nombre de passagers, les bagages, les arrêts souhaités et le type de véhicule (berline ou SUV, minivan ou van). Nous vous confirmons le type de véhicule et le prix avant le trajet."
        }
      ]
    }
  },
  "agadir-sidi-ifni": {
    "en": {
      "title": "Agadir to Mirleft & Sidi Ifni Taxi: Private Driver | AtlasTaxiTransfers",
      "description": "Private taxi from your Agadir hotel to Mirleft and Sidi Ifni, down the coast past Tiznit and Legzira beach. A car for your group only, price confirmed before the ride.",
      "h1": "Agadir to Mirleft & Sidi Ifni taxi with a private driver",
      "answer": "A private taxi from Agadir to Mirleft & Sidi Ifni is a car with a driver for your group only, from your address in Agadir to your hotel or address in Mirleft or Sidi Ifni. The price depends on the vehicle type and your exact addresses; we confirm it before the ride.",
      "sections": [
        {
          "heading": "The road",
          "paragraphs": [
            "From Agadir the road runs south past Tiznit, then follows the coast to Mirleft, Legzira beach and Sidi Ifni. It is an ordinary road with villages, not a motorway. We give you the expected journey time when you book."
          ]
        },
        {
          "heading": "Breaks and stops on the way",
          "paragraphs": [
            "Travelers sometimes ask for a break in Tiznit, known for its silver jewellery souk, or at Legzira beach. Ask when you book: we confirm whether each stop is possible, and any extra cost, before the ride."
          ]
        },
        {
          "heading": "Private taxi, grand taxi, bus or train?",
          "paragraphs": [
            "Coaches run from Agadir towards Tiznit and Sidi Ifni, and shared grand taxis link Tiznit with Mirleft and Sidi Ifni; they cost less per person, but you often change on the way. Check current times locally. There is no train south of Marrakech."
          ],
          "list": [
            "Coach, train or grand taxi: cheaper per person, fixed times or departures only when full, and another taxi at each end with your luggage.",
            "Private taxi: one price per vehicle, leaves when you are ready, door to door with no change, which suits families, groups and heavy luggage."
          ]
        },
        {
          "heading": "Pickup in Agadir, drop-off in Mirleft & Sidi Ifni",
          "paragraphs": [
            "The driver collects you at your hotel, apartment or address in Agadir, or along the bay up to Taghazout, at the time you choose.",
            "In Mirleft or Sidi Ifni the driver takes you to your hotel, guesthouse or surf camp; put the exact address in your booking."
          ]
        }
      ],
      "faq": [
        {
          "q": "How much is a taxi from Agadir to Mirleft or Sidi Ifni?",
          "topic": "cost",
          "a": "The price depends on the vehicle type and your exact addresses. Send your trip on WhatsApp and we confirm a fixed price before the ride."
        },
        {
          "q": "How long is the drive from Agadir to Mirleft or Sidi Ifni?",
          "a": "It depends on your exact addresses, the road, traffic and the breaks you take. We give you the expected journey time when you book."
        },
        {
          "q": "Do you also drive from Mirleft or Sidi Ifni to Agadir?",
          "topic": "return",
          "a": "Yes, we also drive Mirleft or Sidi Ifni to Agadir: send the trip the other way on WhatsApp. We have no base in Mirleft or Sidi Ifni, so ask us; we confirm the pickup and the price when you book."
        },
        {
          "q": "How do I book?",
          "a": "Send your trip on WhatsApp or call us: the two towns, date and time, your exact pickup and drop-off addresses, number of passengers, luggage, the stops you want and the vehicle type (sedan or SUV, minivan or van). We confirm the vehicle type and the price before the ride."
        }
      ]
    },
    "fr": {
      "title": "Taxi Agadir Mirleft et Sidi Ifni : chauffeur privé | AtlasTaxiTransfers",
      "description": "Taxi privé de votre hôtel à Agadir jusqu'à Mirleft et Sidi Ifni, par Tiznit et la plage de Legzira. Une voiture pour votre groupe, prix confirmé avant le trajet.",
      "h1": "Taxi Agadir – Mirleft et Sidi Ifni avec chauffeur privé",
      "answer": "Un taxi privé d'Agadir à Mirleft et Sidi Ifni, c'est une voiture avec chauffeur pour votre seul groupe, de votre adresse à Agadir jusqu'à votre hôtel ou votre adresse à Mirleft ou Sidi Ifni. Le prix dépend du type de véhicule et de vos adresses exactes ; nous vous le confirmons avant le trajet.",
      "sections": [
        {
          "heading": "La route",
          "paragraphs": [
            "Depuis Agadir, la route descend vers le sud par Tiznit, puis suit la côte jusqu'à Mirleft, la plage de Legzira et Sidi Ifni. C'est une route ordinaire avec des villages, pas une autoroute. Nous vous donnons la durée prévue à la réservation."
          ]
        },
        {
          "heading": "Pauses et arrêts en route",
          "paragraphs": [
            "Certains voyageurs demandent une pause à Tiznit, connue pour son souk des bijoux en argent, ou à la plage de Legzira. Demandez-le à la réservation : nous vous confirmons avant le trajet si chaque arrêt est possible, et son éventuel coût."
          ]
        },
        {
          "heading": "Taxi privé, grand taxi, car ou train ?",
          "paragraphs": [
            "Des cars relient Agadir à Tiznit et Sidi Ifni, et des grands taxis partagés vont de Tiznit à Mirleft et Sidi Ifni ; ils coûtent moins cher par personne, mais il faut souvent changer en route. Renseignez-vous sur les horaires sur place. Il n'y a pas de train au sud de Marrakech."
          ],
          "list": [
            "Car, train ou grand taxi : moins chers par personne, horaires fixes ou départ quand la voiture est pleine, et un autre taxi à chaque bout avec vos bagages.",
            "Taxi privé : un prix par véhicule, départ quand vous êtes prêts, de porte à porte sans changement, idéal pour les familles, les groupes et les gros bagages."
          ]
        },
        {
          "heading": "Prise en charge à Agadir, arrivée à Mirleft et Sidi Ifni",
          "paragraphs": [
            "Le chauffeur vous prend à votre hôtel, à votre appartement ou à votre adresse à Agadir, ou le long de la baie jusqu'à Taghazout, à l'heure que vous choisissez.",
            "À Mirleft ou Sidi Ifni, le chauffeur vous dépose à votre hôtel, maison d'hôtes ou surf camp : indiquez l'adresse exacte dans la réservation."
          ]
        }
      ],
      "faq": [
        {
          "q": "Combien coûte un taxi d'Agadir à Mirleft ou Sidi Ifni ?",
          "topic": "cost",
          "a": "Le prix dépend du type de véhicule et de vos adresses exactes. Envoyez votre trajet sur WhatsApp : nous vous confirmons un prix fixe avant le trajet."
        },
        {
          "q": "Combien de temps d'Agadir à Mirleft ou Sidi Ifni en voiture ?",
          "a": "Cela dépend de vos adresses exactes, de la route, de la circulation et des pauses. Nous vous donnons la durée prévue à la réservation."
        },
        {
          "q": "Faites-vous aussi le trajet Mirleft ou Sidi Ifni – Agadir ?",
          "topic": "return",
          "a": "Oui, nous faisons aussi le trajet de Mirleft ou Sidi Ifni à Agadir : envoyez-nous le trajet dans l'autre sens sur WhatsApp. Nous n'avons pas de base à Mirleft ou Sidi Ifni : demandez-nous, nous vous confirmons la prise en charge et le prix à la réservation."
        },
        {
          "q": "Comment réserver ?",
          "a": "Envoyez votre trajet sur WhatsApp ou appelez-nous : les deux villes, la date et l'heure, vos adresses exactes de départ et d'arrivée, le nombre de passagers, les bagages, les arrêts souhaités et le type de véhicule (berline ou SUV, minivan ou van). Nous vous confirmons le type de véhicule et le prix avant le trajet."
        }
      ]
    }
  },
  "marrakech-ouzoud": {
    "en": {
      "title": "Marrakech to Ouzoud Falls Taxi: Private Driver | AtlasTaxiTransfers",
      "description": "Private taxi from your Marrakech riad or hotel to the Ouzoud waterfalls, one way or as a day trip with the driver. Price confirmed before the ride.",
      "h1": "Marrakech to Ouzoud Falls taxi with a private driver",
      "answer": "A private taxi from Marrakech to Ouzoud Falls is a car with a driver for your group only, from your address in Marrakech to your hotel or address in Ouzoud Falls. For a riad in the Marrakech medina, pickup is at the nearest point a car can reach, agreed when you book. The price depends on the vehicle type and your exact addresses; we confirm it before the ride.",
      "sections": [
        {
          "heading": "The road",
          "paragraphs": [
            "From Marrakech the road heads north-east across the plains, then climbs into the foothills of the Middle Atlas in Azilal province to the falls. These are ordinary roads with villages, and bends on the last part. We give you the expected journey time when you book."
          ]
        },
        {
          "heading": "Breaks and stops on the way",
          "paragraphs": [
            "Many travelers visit the falls for the day and come back to Marrakech in the evening. If you want the driver to wait and drive you back, or a break on the way, ask when you book: we confirm whether it is possible, and the price, before the ride."
          ]
        },
        {
          "heading": "Private taxi, grand taxi, bus or train?",
          "paragraphs": [
            "Coaches and shared grand taxis go towards Azilal or Beni Mellal, but reaching the falls usually means another change; check current times locally. Group day tours also leave from Marrakech. There is no train to Ouzoud."
          ],
          "list": [
            "Coach, train or grand taxi: cheaper per person, fixed times or departures only when full, and another taxi at each end with your luggage.",
            "Private taxi: one price per vehicle, leaves when you are ready, door to door with no change, which suits families, groups and heavy luggage."
          ]
        },
        {
          "heading": "Pickup in Marrakech, drop-off in Ouzoud Falls",
          "paragraphs": [
            "Cars cannot drive down most lanes of the Marrakech medina. If you stay in a riad, the driver waits at the nearest point a car can reach, which we agree when you book. Hotels outside the medina are collected at the door.",
            "At Ouzoud the driver stops near the top of the falls or at your guesthouse. The paths down to the pools are on foot."
          ]
        }
      ],
      "faq": [
        {
          "q": "How much is a taxi from Marrakech to Ouzoud?",
          "topic": "cost",
          "a": "The price depends on the vehicle type and your exact addresses. Send your trip on WhatsApp and we confirm a fixed price before the ride."
        },
        {
          "q": "How long is the drive from Marrakech to Ouzoud?",
          "a": "It depends on your exact addresses, the road, traffic and the breaks you take. We give you the expected journey time when you book."
        },
        {
          "q": "Do you also drive from Ouzoud to Marrakech?",
          "topic": "return",
          "a": "Yes, we also drive Ouzoud to Marrakech: send the trip the other way on WhatsApp. We have no base in Ouzoud, so ask us; we confirm the pickup and the price when you book."
        },
        {
          "q": "How do I book?",
          "a": "Send your trip on WhatsApp or call us: the two towns, date and time, your exact pickup and drop-off addresses, number of passengers, luggage, the stops you want and the vehicle type (sedan or SUV, minivan or van). We confirm the vehicle type and the price before the ride."
        }
      ]
    },
    "fr": {
      "title": "Taxi Marrakech Ouzoud : chauffeur privé | AtlasTaxiTransfers",
      "description": "Taxi privé de votre riad ou hôtel à Marrakech jusqu'aux cascades d'Ouzoud, en aller simple ou à la journée avec le chauffeur. Prix confirmé avant le trajet.",
      "h1": "Taxi Marrakech – Ouzoud avec chauffeur privé",
      "answer": "Un taxi privé de Marrakech à Ouzoud, c'est une voiture avec chauffeur pour votre seul groupe, de votre adresse à Marrakech jusqu'à votre hôtel ou votre adresse à Ouzoud. Pour un riad dans la médina de Marrakech, la prise en charge se fait au point le plus proche accessible en voiture, convenu à la réservation. Le prix dépend du type de véhicule et de vos adresses exactes ; nous vous le confirmons avant le trajet.",
      "sections": [
        {
          "heading": "La route",
          "paragraphs": [
            "Depuis Marrakech, la route part vers le nord-est à travers les plaines, puis monte dans les contreforts du Moyen Atlas, dans la province d'Azilal, jusqu'aux cascades. Ce sont des routes ordinaires avec des villages, et des virages sur la fin. Nous vous donnons la durée prévue à la réservation."
          ]
        },
        {
          "heading": "Pauses et arrêts en route",
          "paragraphs": [
            "Beaucoup de voyageurs visitent les cascades dans la journée et rentrent à Marrakech le soir. Si vous voulez que le chauffeur attende pour le retour, ou une pause en route, demandez-le à la réservation : nous vous confirmons avant le trajet si c'est possible, et le prix."
          ]
        },
        {
          "heading": "Taxi privé, grand taxi, car ou train ?",
          "paragraphs": [
            "Des cars et des grands taxis partagés vont vers Azilal ou Beni Mellal, mais il faut en général changer encore pour rejoindre les cascades : renseignez-vous sur place. Des excursions en groupe partent aussi de Marrakech. Il n'y a pas de train pour Ouzoud."
          ],
          "list": [
            "Car, train ou grand taxi : moins chers par personne, horaires fixes ou départ quand la voiture est pleine, et un autre taxi à chaque bout avec vos bagages.",
            "Taxi privé : un prix par véhicule, départ quand vous êtes prêts, de porte à porte sans changement, idéal pour les familles, les groupes et les gros bagages."
          ]
        },
        {
          "heading": "Prise en charge à Marrakech, arrivée à Ouzoud",
          "paragraphs": [
            "Les voitures ne circulent pas dans la plupart des ruelles de la médina de Marrakech. Si vous logez dans un riad, le chauffeur vous attend au point le plus proche accessible en voiture, convenu à la réservation. Les hôtels hors médina sont desservis à la porte.",
            "À Ouzoud, le chauffeur s'arrête près du haut des cascades ou à votre maison d'hôtes. Les sentiers qui descendent vers les bassins se font à pied."
          ]
        }
      ],
      "faq": [
        {
          "q": "Combien coûte un taxi de Marrakech à Ouzoud ?",
          "topic": "cost",
          "a": "Le prix dépend du type de véhicule et de vos adresses exactes. Envoyez votre trajet sur WhatsApp : nous vous confirmons un prix fixe avant le trajet."
        },
        {
          "q": "Combien de temps de Marrakech à Ouzoud en voiture ?",
          "a": "Cela dépend de vos adresses exactes, de la route, de la circulation et des pauses. Nous vous donnons la durée prévue à la réservation."
        },
        {
          "q": "Faites-vous aussi le trajet Ouzoud – Marrakech ?",
          "topic": "return",
          "a": "Oui, nous faisons aussi le trajet d'Ouzoud à Marrakech : envoyez-nous le trajet dans l'autre sens sur WhatsApp. Nous n'avons pas de base à Ouzoud : demandez-nous, nous vous confirmons la prise en charge et le prix à la réservation."
        },
        {
          "q": "Comment réserver ?",
          "a": "Envoyez votre trajet sur WhatsApp ou appelez-nous : les deux villes, la date et l'heure, vos adresses exactes de départ et d'arrivée, le nombre de passagers, les bagages, les arrêts souhaités et le type de véhicule (berline ou SUV, minivan ou van). Nous vous confirmons le type de véhicule et le prix avant le trajet."
        }
      ]
    }
  },
  "fes-ifrane": {
    "en": {
      "title": "Fes to Ifrane Taxi: Private Driver | AtlasTaxiTransfers",
      "description": "Private taxi from your Fes riad or hotel to Ifrane in the Middle Atlas, one way or as a day trip with the cedar forest. Price confirmed before the ride.",
      "h1": "Fes to Ifrane taxi with a private driver",
      "answer": "A private taxi from Fes to Ifrane is a car with a driver for your group only, from your address in Fes to your hotel or address in Ifrane. For a riad in the Fes medina, pickup is at the nearest point a car can reach, agreed when you book. The price depends on the vehicle type and your exact addresses; we confirm it before the ride.",
      "sections": [
        {
          "heading": "The road",
          "paragraphs": [
            "From Fes the road heads south and climbs into the Middle Atlas to Ifrane, the mountain town of sloping roofs and parks, surrounded by cedar and oak forests. In winter snow can slow the road near the top. We give you the expected journey time when you book."
          ]
        },
        {
          "heading": "Breaks and stops on the way",
          "paragraphs": [
            "Some travelers combine Ifrane with the cedar forest near Azrou, where Barbary macaques live, as a day trip from Fes. If you want stops or the driver to wait and drive you back, ask when you book: we confirm whether it is possible, and the price, before the ride."
          ]
        },
        {
          "heading": "Private taxi, grand taxi, bus or train?",
          "paragraphs": [
            "Coaches and shared grand taxis run between Fes and Ifrane and cost less per person; check current times locally. There is no train to Ifrane."
          ],
          "list": [
            "Coach, train or grand taxi: cheaper per person, fixed times or departures only when full, and another taxi at each end with your luggage.",
            "Private taxi: one price per vehicle, leaves when you are ready, door to door with no change, which suits families, groups and heavy luggage."
          ]
        },
        {
          "heading": "Pickup in Fes, drop-off in Ifrane",
          "paragraphs": [
            "Cars cannot drive down most lanes of the Fes medina. If you stay in a riad, the driver waits at the nearest point a car can reach, which we agree when you book. Hotels outside the medina are collected at the door.",
            "In Ifrane the driver takes you to your hotel, chalet or address, or to the town centre near the stone lion; put the exact address in your booking."
          ]
        }
      ],
      "faq": [
        {
          "q": "How much is a taxi from Fes to Ifrane?",
          "topic": "cost",
          "a": "The price depends on the vehicle type and your exact addresses. Send your trip on WhatsApp and we confirm a fixed price before the ride."
        },
        {
          "q": "How long is the drive from Fes to Ifrane?",
          "a": "It depends on your exact addresses, the road, traffic and the breaks you take. We give you the expected journey time when you book."
        },
        {
          "q": "Do you also drive from Ifrane to Fes?",
          "topic": "return",
          "a": "Yes, we also drive Ifrane to Fes: send the trip the other way on WhatsApp. We have no base in Ifrane, so ask us; we confirm the pickup and the price when you book."
        },
        {
          "q": "How do I book?",
          "a": "Send your trip on WhatsApp or call us: the two towns, date and time, your exact pickup and drop-off addresses, number of passengers, luggage, the stops you want and the vehicle type (sedan or SUV, minivan or van). We confirm the vehicle type and the price before the ride."
        }
      ]
    },
    "fr": {
      "title": "Taxi Fès Ifrane : chauffeur privé | AtlasTaxiTransfers",
      "description": "Taxi privé de votre riad ou hôtel à Fès jusqu'à Ifrane, dans le Moyen Atlas, en aller simple ou à la journée avec la forêt de cèdres. Prix confirmé avant le trajet.",
      "h1": "Taxi Fès – Ifrane avec chauffeur privé",
      "answer": "Un taxi privé de Fès à Ifrane, c'est une voiture avec chauffeur pour votre seul groupe, de votre adresse à Fès jusqu'à votre hôtel ou votre adresse à Ifrane. Pour un riad dans la médina de Fès, la prise en charge se fait au point le plus proche accessible en voiture, convenu à la réservation. Le prix dépend du type de véhicule et de vos adresses exactes ; nous vous le confirmons avant le trajet.",
      "sections": [
        {
          "heading": "La route",
          "paragraphs": [
            "Depuis Fès, la route part vers le sud et monte dans le Moyen Atlas jusqu'à Ifrane, la ville de montagne aux toits pentus et aux parcs, entourée de forêts de cèdres et de chênes. En hiver, la neige peut ralentir la route en altitude. Nous vous donnons la durée prévue à la réservation."
          ]
        },
        {
          "heading": "Pauses et arrêts en route",
          "paragraphs": [
            "Certains voyageurs associent Ifrane à la forêt de cèdres près d'Azrou, où vivent des magots, pour une journée depuis Fès. Pour des arrêts ou si vous voulez que le chauffeur attende pour le retour, demandez-le à la réservation : nous vous confirmons avant le trajet si c'est possible, et le prix."
          ]
        },
        {
          "heading": "Taxi privé, grand taxi, car ou train ?",
          "paragraphs": [
            "Des cars et des grands taxis partagés relient Fès à Ifrane et coûtent moins cher par personne : renseignez-vous sur les horaires sur place. Il n'y a pas de train pour Ifrane."
          ],
          "list": [
            "Car, train ou grand taxi : moins chers par personne, horaires fixes ou départ quand la voiture est pleine, et un autre taxi à chaque bout avec vos bagages.",
            "Taxi privé : un prix par véhicule, départ quand vous êtes prêts, de porte à porte sans changement, idéal pour les familles, les groupes et les gros bagages."
          ]
        },
        {
          "heading": "Prise en charge à Fès, arrivée à Ifrane",
          "paragraphs": [
            "Les voitures ne circulent pas dans la plupart des ruelles de la médina de Fès. Si vous logez dans un riad, le chauffeur vous attend au point le plus proche accessible en voiture, convenu à la réservation. Les hôtels hors médina sont desservis à la porte.",
            "À Ifrane, le chauffeur vous dépose à votre hôtel, votre chalet ou votre adresse, ou au centre près du lion de pierre : indiquez l'adresse exacte dans la réservation."
          ]
        }
      ],
      "faq": [
        {
          "q": "Combien coûte un taxi de Fès à Ifrane ?",
          "topic": "cost",
          "a": "Le prix dépend du type de véhicule et de vos adresses exactes. Envoyez votre trajet sur WhatsApp : nous vous confirmons un prix fixe avant le trajet."
        },
        {
          "q": "Combien de temps de Fès à Ifrane en voiture ?",
          "a": "Cela dépend de vos adresses exactes, de la route, de la circulation et des pauses. Nous vous donnons la durée prévue à la réservation."
        },
        {
          "q": "Faites-vous aussi le trajet Ifrane – Fès ?",
          "topic": "return",
          "a": "Oui, nous faisons aussi le trajet d'Ifrane à Fès : envoyez-nous le trajet dans l'autre sens sur WhatsApp. Nous n'avons pas de base à Ifrane : demandez-nous, nous vous confirmons la prise en charge et le prix à la réservation."
        },
        {
          "q": "Comment réserver ?",
          "a": "Envoyez votre trajet sur WhatsApp ou appelez-nous : les deux villes, la date et l'heure, vos adresses exactes de départ et d'arrivée, le nombre de passagers, les bagages, les arrêts souhaités et le type de véhicule (berline ou SUV, minivan ou van). Nous vous confirmons le type de véhicule et le prix avant le trajet."
        }
      ]
    }
  },
  "fes-merzouga": {
    "en": {
      "title": "Fes to Merzouga Taxi: Private Driver | AtlasTaxiTransfers",
      "description": "Private taxi from your Fes riad or hotel to Merzouga and the Erg Chebbi dunes, across the Middle Atlas and the Ziz valley. Price confirmed before the ride.",
      "h1": "Fes to Merzouga taxi with a private driver",
      "answer": "A private taxi from Fes to Merzouga is a car with a driver for your group only, from your address in Fes to your hotel or address in Merzouga. For a riad in the Fes medina, pickup is at the nearest point a car can reach, agreed when you book. The price depends on the vehicle type and your exact addresses; we confirm it before the ride.",
      "sections": [
        {
          "heading": "The road",
          "paragraphs": [
            "From Fes the road crosses the Middle Atlas past Ifrane, Azrou and Midelt, then goes down the Ziz valley past Errachidia and Erfoud to the Erg Chebbi dunes at Merzouga. It is a long drive across mountains and desert plains, not a motorway. We give you the expected journey time when you book."
          ]
        },
        {
          "heading": "Breaks and stops on the way",
          "paragraphs": [
            "A long drive needs breaks. Travelers often ask for a meal stop in Midelt or a view over the palm groves of the Ziz valley. Ask when you book: we confirm whether each stop is possible, and any extra cost, before the ride."
          ]
        },
        {
          "heading": "Private taxi, grand taxi, bus or train?",
          "paragraphs": [
            "Coaches run from Fes towards Errachidia and Merzouga and cost less per person; check current times with the bus companies. There is no train to the desert. Group desert tours also leave from Fes."
          ],
          "list": [
            "Coach, train or grand taxi: cheaper per person, fixed times or departures only when full, and another taxi at each end with your luggage.",
            "Private taxi: one price per vehicle, leaves when you are ready, door to door with no change, which suits families, groups and heavy luggage."
          ]
        },
        {
          "heading": "Pickup in Fes, drop-off in Merzouga",
          "paragraphs": [
            "Cars cannot drive down most lanes of the Fes medina. If you stay in a riad, the driver waits at the nearest point a car can reach, which we agree when you book. Hotels outside the medina are collected at the door.",
            "In Merzouga the driver takes you to your hotel, guesthouse or the meeting point of your desert camp, where the camp team usually takes over for the last part into the dunes; give us the camp's details when you book."
          ]
        }
      ],
      "faq": [
        {
          "q": "How much is a taxi from Fes to Merzouga?",
          "topic": "cost",
          "a": "The price depends on the vehicle type and your exact addresses. Send your trip on WhatsApp and we confirm a fixed price before the ride."
        },
        {
          "q": "How long is the drive from Fes to Merzouga?",
          "a": "It depends on your exact addresses, the road, traffic and the breaks you take. We give you the expected journey time when you book."
        },
        {
          "q": "Do you also drive from Merzouga to Fes?",
          "topic": "return",
          "a": "Yes, we also drive Merzouga to Fes: send the trip the other way on WhatsApp. We have no base in Merzouga, so ask us; we confirm the pickup and the price when you book."
        },
        {
          "q": "How do I book?",
          "a": "Send your trip on WhatsApp or call us: the two towns, date and time, your exact pickup and drop-off addresses, number of passengers, luggage, the stops you want and the vehicle type (sedan or SUV, minivan or van). We confirm the vehicle type and the price before the ride."
        }
      ]
    },
    "fr": {
      "title": "Taxi Fès Merzouga : chauffeur privé | AtlasTaxiTransfers",
      "description": "Taxi privé de votre riad ou hôtel à Fès jusqu'à Merzouga et les dunes de l'Erg Chebbi, par le Moyen Atlas et la vallée du Ziz. Prix confirmé avant le trajet.",
      "h1": "Taxi Fès – Merzouga avec chauffeur privé",
      "answer": "Un taxi privé de Fès à Merzouga, c'est une voiture avec chauffeur pour votre seul groupe, de votre adresse à Fès jusqu'à votre hôtel ou votre adresse à Merzouga. Pour un riad dans la médina de Fès, la prise en charge se fait au point le plus proche accessible en voiture, convenu à la réservation. Le prix dépend du type de véhicule et de vos adresses exactes ; nous vous le confirmons avant le trajet.",
      "sections": [
        {
          "heading": "La route",
          "paragraphs": [
            "Depuis Fès, la route traverse le Moyen Atlas par Ifrane, Azrou et Midelt, puis descend la vallée du Ziz par Errachidia et Erfoud jusqu'aux dunes de l'Erg Chebbi à Merzouga. C'est un long trajet à travers montagnes et plaines désertiques, pas une autoroute. Nous vous donnons la durée prévue à la réservation."
          ]
        },
        {
          "heading": "Pauses et arrêts en route",
          "paragraphs": [
            "Un long trajet demande des pauses. Les voyageurs demandent souvent un arrêt repas à Midelt ou un point de vue sur les palmeraies de la vallée du Ziz. Demandez-le à la réservation : nous vous confirmons avant le trajet si chaque arrêt est possible, et son éventuel coût."
          ]
        },
        {
          "heading": "Taxi privé, grand taxi, car ou train ?",
          "paragraphs": [
            "Des cars relient Fès à Errachidia et Merzouga et coûtent moins cher par personne : vérifiez les horaires en vigueur auprès des compagnies. Il n'y a pas de train vers le désert. Des circuits en groupe vers le désert partent aussi de Fès."
          ],
          "list": [
            "Car, train ou grand taxi : moins chers par personne, horaires fixes ou départ quand la voiture est pleine, et un autre taxi à chaque bout avec vos bagages.",
            "Taxi privé : un prix par véhicule, départ quand vous êtes prêts, de porte à porte sans changement, idéal pour les familles, les groupes et les gros bagages."
          ]
        },
        {
          "heading": "Prise en charge à Fès, arrivée à Merzouga",
          "paragraphs": [
            "Les voitures ne circulent pas dans la plupart des ruelles de la médina de Fès. Si vous logez dans un riad, le chauffeur vous attend au point le plus proche accessible en voiture, convenu à la réservation. Les hôtels hors médina sont desservis à la porte.",
            "À Merzouga, le chauffeur vous dépose à votre hôtel, votre maison d'hôtes ou au point de rendez-vous de votre camp, où l'équipe du camp prend en général le relais pour la fin du trajet dans les dunes : donnez-nous les coordonnées du camp à la réservation."
          ]
        }
      ],
      "faq": [
        {
          "q": "Combien coûte un taxi de Fès à Merzouga ?",
          "topic": "cost",
          "a": "Le prix dépend du type de véhicule et de vos adresses exactes. Envoyez votre trajet sur WhatsApp : nous vous confirmons un prix fixe avant le trajet."
        },
        {
          "q": "Combien de temps de Fès à Merzouga en voiture ?",
          "a": "Cela dépend de vos adresses exactes, de la route, de la circulation et des pauses. Nous vous donnons la durée prévue à la réservation."
        },
        {
          "q": "Faites-vous aussi le trajet Merzouga – Fès ?",
          "topic": "return",
          "a": "Oui, nous faisons aussi le trajet de Merzouga à Fès : envoyez-nous le trajet dans l'autre sens sur WhatsApp. Nous n'avons pas de base à Merzouga : demandez-nous, nous vous confirmons la prise en charge et le prix à la réservation."
        },
        {
          "q": "Comment réserver ?",
          "a": "Envoyez votre trajet sur WhatsApp ou appelez-nous : les deux villes, la date et l'heure, vos adresses exactes de départ et d'arrivée, le nombre de passagers, les bagages, les arrêts souhaités et le type de véhicule (berline ou SUV, minivan ou van). Nous vous confirmons le type de véhicule et le prix avant le trajet."
        }
      ]
    }
  },
};
