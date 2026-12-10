import type { Locale } from "@/types";
import type { AttractionCopy } from "@/content/attraction-copy";

/**
 * Keyword-based articles for the activities added on 2026-12-10 (16 pages: parks, tours, hammams, cooking classes, water sports).
 * Keywords: Google autocomplete EN/FR (docs/place-keywords.md). Same rules as attraction-copy.ts:
 * own words, no prices, opening hours, tickets, distances or driving times.
 */
export const ACTIVITY_ATTRACTION_SLUGS: Record<string, Record<Locale, string>> = {
  "vallee-des-oiseaux": { en: "birds-valley-agadir", fr: "vallee-des-oiseaux-agadir" },
  "agadir-quad-camel": { en: "quad-camel-ride-agadir", fr: "quad-dromadaire-agadir" },
  "agadir-boat-trip": { en: "agadir-marina-boat-trip", fr: "sortie-en-mer-agadir" },
  "agadir-hammam": { en: "hammam-spa-agadir", fr: "hammam-agadir" },
  "essaouira-kitesurf": { en: "kitesurfing-essaouira", fr: "kitesurf-essaouira" },
  "essaouira-horse-riding": { en: "horse-riding-essaouira-beach", fr: "balade-cheval-dromadaire-essaouira" },
  "marrakech-hot-air-balloon": { en: "hot-air-balloon-marrakech", fr: "montgolfiere-marrakech" },
  "oasiria": { en: "oasiria-water-park-marrakech", fr: "oasiria-marrakech-parc-aquatique" },
  "terres-amanar": { en: "terres-d-amanar-adventure-park", fr: "terres-d-amanar-tyrolienne-marrakech" },
  "marrakech-cooking-class": { en: "cooking-class-marrakech", fr: "cours-de-cuisine-marrakech" },
  "marrakech-hammam": { en: "traditional-hammam-marrakech", fr: "hammam-traditionnel-marrakech" },
  "chez-ali": { en: "chez-ali-fantasia-marrakech", fr: "chez-ali-marrakech-spectacle-fantasia" },
  "dakhla-kitesurf": { en: "dakhla-kitesurfing-camp-lessons", fr: "kitesurf-dakhla-stage-cours" },
  "sindibad-park": { en: "sindibad-park-casablanca", fr: "parc-sindibad-casablanca" },
  "morocco-mall": { en: "morocco-mall-aquarium-casablanca", fr: "morocco-mall-casablanca-aquarium" },
  "fes-cooking-class": { en: "fes-cooking-class-riad", fr: "cours-de-cuisine-fes-riad" },
};

export const ACTIVITY_ATTRACTION_COPY: Record<string, Record<Locale, AttractionCopy>> = {
  "vallee-des-oiseaux": {
    "en": {
      "name": "Birds Valley (Vallée des Oiseaux)",
      "title": "Birds Valley Agadir (Vallée des Oiseaux): Visit Guide | AtlasTaxiTransfers",
      "description": "Birds Valley Agadir, the Vallée des Oiseaux: a small garden zoo in the city centre with birds and a waterfall, plus tips. Book a private taxi on WhatsApp.",
      "h1": "Birds Valley Agadir, the little garden zoo in the city centre",
      "intro": "Birds Valley Agadir, known locally as the Vallée des Oiseaux, is a small garden zoo tucked into a green valley right in the centre of the city. Between the beach and the busy boulevards, it offers aviaries full of birds, a few animals, shady paths and a waterfall. It is an easy, short outing, especially with young children.",
      "sections": [
        {
          "heading": "What is the Vallée des Oiseaux in Agadir?",
          "paragraphs": [
            "The park follows a narrow, planted valley that runs down towards the seafront, so you walk along a single green strip with the city all around you. It feels like a quiet garden more than a big zoo: paths, bridges, flower beds and palm trees, with aviaries and small enclosures along the way.",
            "Do not expect a large wildlife park. The Vallée des Oiseaux is a place for a calm walk and a first contact with animals for children, a pleasant break between the beach and the shops of the city centre."
          ]
        },
        {
          "heading": "Birds, animals and the waterfall",
          "paragraphs": [
            "As the name says, birds are the main attraction. Aviaries hold colourful exotic species as well as more familiar ones, and children love spotting bright feathers and listening to the calls echoing in the valley. A few enclosures also house other animals, which you can watch from the path.",
            "The artificial waterfall and the small ponds bring freshness to the walk and make a nice background for family photos. Benches in the shade let you rest while the children look around."
          ]
        },
        {
          "heading": "Is Agadir Birds Valley open? Tickets and visiting hours",
          "paragraphs": [
            "Many travellers search whether Agadir Birds Valley is closed, because the park has been shut for works in the past. Its status, opening hours and any entry fee can change, so check that it is open before you go, for example with your hotel, on recent reviews or on site.",
            "If you find it closed, the seafront promenade and the beach are right next to it, so your trip into town is never wasted."
          ]
        },
        {
          "heading": "Tips for a visit with children",
          "paragraphs": [
            "The visit is short, so it fits well into a morning or a late afternoon, when the light is softer and the paths are cooler. Bring water, a hat and comfortable shoes, as there are slopes and steps in places.",
            "Ask children not to feed the animals or tap on the aviaries, and keep an eye on them near the ponds. Stay quiet near the birds: you will see more of them that way."
          ]
        },
        {
          "heading": "Combine Birds Valley with other things to do in Agadir",
          "paragraphs": [
            "Because it sits in the city centre, the Vallée des Oiseaux pairs easily with a walk on the seafront promenade, a swim at Agadir beach, a stop at the marina or a visit to the big Souk El Had market. In the late afternoon, many visitors go up to the kasbah hill of Agadir Oufella for the sunset view over the bay.",
            "The easiest way to get there is by private taxi from your hotel in Agadir, from Taghazout or from the airport."
          ]
        }
      ],
      "faq": [
        {
          "q": "Is Agadir Birds Valley closed?",
          "a": "The park has closed for works in the past, and its situation can change. Check that it is open before your visit, with your hotel, on recent reviews or on site."
        },
        {
          "q": "Do you need tickets for Agadir Birds Valley?",
          "a": "Entry conditions and any fee can change over time, so check them on site or with a reliable local source before you go."
        },
        {
          "q": "Is the Vallée des Oiseaux good for children?",
          "a": "Yes. It is small, green and easy to walk, with birds, a few animals and a waterfall, which makes it a gentle outing for young children."
        },
        {
          "q": "Where is Birds Valley in Agadir?",
          "a": "It lies in the city centre, in a green valley between the main boulevards and the seafront, close to the beach promenade."
        }
      ]
    },
    "fr": {
      "name": "Vallée des Oiseaux",
      "title": "Vallée des Oiseaux Agadir : visite, ouverture et conseils | AtlasTaxiTransfers",
      "description": "Vallée des Oiseaux Agadir : un petit jardin zoologique en centre-ville, oiseaux, animaux et cascade, avec nos conseils. Réservez votre taxi privé sur WhatsApp.",
      "h1": "La Vallée des Oiseaux d'Agadir, petit jardin zoologique en plein centre",
      "intro": "La Vallée des Oiseaux d'Agadir est un petit jardin zoologique niché dans un vallon verdoyant, en plein centre-ville. Entre la plage et les grands boulevards, on y trouve des volières, quelques animaux, des allées ombragées et une cascade. Une sortie courte et facile, idéale avec de jeunes enfants.",
      "sections": [
        {
          "heading": "La Vallée des Oiseaux d'Agadir, qu'est-ce que c'est ?",
          "paragraphs": [
            "Le parc occupe un vallon étroit et planté qui descend vers le front de mer : on se promène le long d'une bande de verdure, avec la ville tout autour. L'ambiance est celle d'un jardin plus que d'un grand zoo, avec des allées, des petits ponts, des massifs fleuris et des palmiers, ponctués de volières et de petits enclos.",
            "Il ne faut donc pas s'attendre à un parc animalier immense. C'est un lieu de balade tranquille, parfait pour une première rencontre des enfants avec les animaux, et une pause agréable entre la plage et les boutiques du centre."
          ]
        },
        {
          "heading": "Oiseaux, animaux et cascade : que voir ?",
          "paragraphs": [
            "Comme son nom l'indique, les oiseaux sont les vedettes. Les volières abritent des espèces exotiques aux couleurs vives et d'autres plus familières, et les enfants s'amusent à repérer les plumages et à écouter les cris qui résonnent dans le vallon. Quelques enclos accueillent aussi d'autres animaux, visibles depuis l'allée.",
            "La cascade artificielle et les petits bassins apportent de la fraîcheur et offrent un joli décor pour les photos de famille. Des bancs à l'ombre permettent de souffler pendant que les enfants explorent."
          ]
        },
        {
          "heading": "Vallée des Oiseaux Agadir : ouverture, horaires et tarif",
          "paragraphs": [
            "Beaucoup de voyageurs se demandent si la Vallée des Oiseaux est ouverte, car le parc a déjà fermé pour travaux par le passé. Son ouverture, ses horaires et un éventuel tarif d'entrée peuvent changer : vérifiez avant de partir, auprès de votre hôtel, dans les avis récents ou sur place.",
            "Et si vous trouvez porte close, la promenade du front de mer et la plage sont juste à côté : le déplacement n'est jamais perdu."
          ]
        },
        {
          "heading": "Nos conseils pour une visite en famille",
          "paragraphs": [
            "La visite est courte et se glisse facilement dans une matinée ou une fin d'après-midi, quand la lumière est douce et les allées plus fraîches. Prévoyez de l'eau, un chapeau et de bonnes chaussures, car il y a des pentes et des marches par endroits.",
            "Demandez aux enfants de ne pas nourrir les animaux ni taper sur les volières, et gardez un œil sur eux près des bassins. Restez discrets près des oiseaux : vous en verrez davantage."
          ]
        },
        {
          "heading": "Que faire autour de la Vallée des Oiseaux ?",
          "paragraphs": [
            "En plein centre-ville, la Vallée des Oiseaux se combine sans effort avec une balade sur la promenade du front de mer, une baignade sur la plage d'Agadir, un passage à la marina ou une visite du grand marché Souk El Had. En fin de journée, montez à la kasbah d'Agadir Oufella pour admirer le coucher de soleil sur la baie.",
            "À ne pas confondre avec la vallée du même nom près de Boumalne Dadès, connue des amateurs d'ornithologie. Pour venir, le plus simple reste le taxi privé depuis votre hôtel à Agadir, depuis Taghazout ou depuis l'aéroport."
          ]
        }
      ],
      "faq": [
        {
          "q": "La Vallée des Oiseaux d'Agadir est-elle ouverte ?",
          "a": "Le parc a déjà fermé pour travaux par le passé et sa situation peut évoluer. Vérifiez qu'il est ouvert avant votre visite, auprès de votre hôtel, dans les avis récents ou sur place."
        },
        {
          "q": "Quels sont les horaires et le tarif de la Vallée des Oiseaux ?",
          "a": "Les horaires et les conditions d'entrée changent avec le temps. Renseignez-vous sur place ou auprès d'une source locale fiable avant de vous déplacer."
        },
        {
          "q": "La Vallée des Oiseaux convient-elle aux enfants ?",
          "a": "Oui. Le parc est petit, vert et facile à parcourir, avec des oiseaux, quelques animaux et une cascade : une sortie douce pour les petits."
        },
        {
          "q": "Où se trouve la Vallée des Oiseaux à Agadir ?",
          "a": "En plein centre-ville, dans un vallon vert entre les grands boulevards et le front de mer, tout près de la promenade de la plage."
        }
      ]
    }
  },
  "agadir-quad-camel": {
    "en": {
      "name": "Quad and camel rides in the dunes",
      "title": "Quad Agadir and Camel Rides: Dunes, Buggy and Tips | AtlasTaxiTransfers",
      "description": "Quad Agadir, buggy and camel ride: dunes, beaches and sunset rides around the city, with tips on what to wear and ask. Book a private taxi there on WhatsApp.",
      "h1": "Quad, buggy and camel rides in the dunes around Agadir",
      "intro": "A quad Agadir ride or a slow camel walk at sunset is one of the most popular outdoor activities on the Souss coast. Around the city, sand dunes, wide beaches and dry hills make a great playground for quads, buggies and camels. Here is what to expect, how to choose and how to get to the starting point.",
      "sections": [
        {
          "heading": "Agadir quad biking and buggy tours",
          "paragraphs": [
            "Quad and buggy outings around Agadir usually mix sandy tracks, small dunes and stretches along the beach. A quad is ridden alone or with a passenger, while a buggy is a small open car with a steering wheel, often preferred by couples and by people who feel safer seated side by side.",
            "Local operators run these rides in several areas around the city, from the coast north of Agadir towards Taghazout to the sandy zones south of the city. The landscape is the real reward: golden sand, the ocean on the horizon and the light of the Atlantic coast."
          ]
        },
        {
          "heading": "Quad Agadir in the desert dunes of Timlalin",
          "paragraphs": [
            "Many visitors look for a desert feeling without travelling to the Sahara. The dunes of Timlalin, near the village of Tamri north of Agadir, are a famous spot for that: high, pale dunes that run close to the ocean. Some outings there also include sandboarding, sliding down the slopes on a board.",
            "Remember that these dunes are a fragile natural site. Stay on the routes set by your guide and take all your rubbish back with you."
          ]
        },
        {
          "heading": "Camel ride Agadir: beach and sunset",
          "paragraphs": [
            "A camel ride, in fact on a dromedary, is the calm alternative. You sit high above the sand and move at a slow, rocking pace along the beach or through the dunes, led by a camel handler. The sunset ride is the favourite, when the sand turns orange and the sea shines.",
            "It is a good choice for families and for those who prefer something gentle. Choose an operator whose animals look healthy, rested and well cared for."
          ]
        },
        {
          "heading": "What to wear and what to ask the operator",
          "paragraphs": [
            "Wear closed shoes, long light trousers, sunglasses and a scarf or buff to protect your face from sand and dust. Add sunscreen, a hat for the camel ride and a light jacket for the end of the day, when the coast cools down quickly. Leave valuables at the hotel.",
            "Before booking, ask the operator what is included, whether helmets and goggles are provided, how long the briefing is, what the rules are for children and passengers, and what happens if the weather turns. Prices and timings vary between operators, so compare them and agree on everything before you start. Ride at a speed you feel comfortable with and follow the guide's line."
          ]
        },
        {
          "heading": "Getting to your quad or camel ride by private taxi",
          "paragraphs": [
            "You book the ride itself with the operator of your choice; we take care of the transport. Tell us the meeting point and we drive your group there and back in a private car with a driver, from your hotel in Agadir, from Taghazout or from the airport. The vehicle and price are confirmed on WhatsApp before the ride."
          ]
        }
      ],
      "faq": [
        {
          "q": "Where can you do quad biking in Agadir?",
          "a": "Rides take place in several sandy areas around the city: along the coast towards Taghazout, in the dunes of Timlalin near Tamri, and in sandy zones south of Agadir. Your operator will tell you the exact meeting point."
        },
        {
          "q": "Can children do quad biking in Agadir?",
          "a": "It depends on the operator: rules on age, driving and riding as a passenger differ. Ask before booking. Buggies and camel rides are often easier options for families."
        },
        {
          "q": "What is the price of a quad or camel ride in Agadir?",
          "a": "Prices change with the operator, the type of ride and the season, so ask for a clear quote before booking and check what it includes."
        },
        {
          "q": "When is the best time for a camel ride in Agadir?",
          "a": "Late afternoon is the favourite moment, with softer heat and the sunset over the ocean. Morning rides are also pleasant on hot summer days."
        }
      ]
    },
    "fr": {
      "name": "Quad et dromadaire dans les dunes",
      "title": "Quad Agadir et balade en dromadaire : dunes et conseils | AtlasTaxiTransfers",
      "description": "Quad Agadir, buggy et balade en dromadaire : dunes, plages et couchers de soleil, avec nos conseils tenue et sécurité. Réservez votre taxi privé sur WhatsApp.",
      "h1": "Quad, buggy et dromadaire dans les dunes autour d'Agadir",
      "intro": "Une sortie en quad à Agadir ou une balade lente à dos de dromadaire au coucher du soleil fait partie des activités les plus demandées sur la côte du Souss. Autour de la ville, dunes, grandes plages et collines arides forment un terrain de jeu idéal. Voici ce qui vous attend, comment bien choisir et comment rejoindre le point de départ.",
      "sections": [
        {
          "heading": "Quad et buggy à Agadir : à quoi s'attendre ?",
          "paragraphs": [
            "Les sorties en quad et en buggy autour d'Agadir alternent pistes sableuses, petites dunes et passages le long de la plage. Le quad se conduit seul ou avec un passager ; le buggy, lui, est une petite voiture ouverte à volant, souvent choisie par les couples et par ceux qui se sentent plus à l'aise assis côte à côte.",
            "Des opérateurs locaux proposent ces balades dans plusieurs secteurs, de la côte au nord d'Agadir vers Taghazout jusqu'aux zones sableuses au sud de la ville. Le paysage est la vraie récompense : sable doré, océan à l'horizon et lumière de la côte atlantique."
          ]
        },
        {
          "heading": "Quad Agadir dans le désert : les dunes de Timlalin",
          "paragraphs": [
            "Beaucoup de visiteurs cherchent une ambiance de désert sans aller jusqu'au Sahara. Les dunes de Timlalin, près du village de Tamri au nord d'Agadir, sont réputées pour cela : de hautes dunes claires qui descendent presque jusqu'à l'océan. Certaines sorties y ajoutent du sandboard, la descente des pentes sur une planche.",
            "Ces dunes restent un site naturel fragile : suivez les tracés de votre guide et remportez tous vos déchets."
          ]
        },
        {
          "heading": "Balade en dromadaire à Agadir : plage et coucher de soleil",
          "paragraphs": [
            "La balade à dos de dromadaire, que beaucoup appellent chameau, est l'option douce. Perché au-dessus du sable, on avance au rythme lent et berçant de l'animal, mené par un chamelier, le long de la plage ou entre les dunes. La sortie au coucher du soleil est la plus prisée, quand le sable devient orangé et que la mer scintille.",
            "C'est un bon choix pour les familles et pour ceux qui préfèrent le calme. Privilégiez un opérateur dont les animaux paraissent en bonne santé, reposés et bien soignés."
          ]
        },
        {
          "heading": "Tenue et questions à poser à l'opérateur",
          "paragraphs": [
            "Portez des chaussures fermées, un pantalon long et léger, des lunettes de soleil et un foulard ou un tour de cou pour protéger le visage du sable et de la poussière. Ajoutez crème solaire, chapeau pour le dromadaire et petite veste pour la fin de journée, car la côte se rafraîchit vite. Laissez vos objets de valeur à l'hôtel.",
            "Avant de réserver, demandez ce qui est compris, si casque et lunettes sont fournis, comment se passe le briefing, quelles sont les règles pour les enfants et les passagers, et ce qui est prévu en cas de mauvais temps. Les tarifs et formules varient d'un opérateur à l'autre : comparez et mettez-vous d'accord sur tout avant de partir. Roulez à une vitesse qui vous convient et suivez la trace du guide."
          ]
        },
        {
          "heading": "Rejoindre votre sortie quad ou dromadaire en taxi privé",
          "paragraphs": [
            "Vous réservez l'activité auprès de l'opérateur de votre choix ; nous nous occupons du trajet. Indiquez-nous le point de rendez-vous et nous conduisons votre groupe à l'aller comme au retour, en voiture privée avec chauffeur, depuis votre hôtel à Agadir, depuis Taghazout ou depuis l'aéroport. Le véhicule et le prix sont confirmés sur WhatsApp avant la course."
          ]
        }
      ],
      "faq": [
        {
          "q": "Où faire du quad à Agadir ?",
          "a": "Les sorties se déroulent dans plusieurs zones sableuses autour de la ville : sur la côte vers Taghazout, dans les dunes de Timlalin près de Tamri et au sud d'Agadir. Votre opérateur vous indiquera le point de rendez-vous exact."
        },
        {
          "q": "Peut-on faire du quad à Agadir avec des enfants ?",
          "a": "Cela dépend de l'opérateur : les règles sur l'âge, la conduite et la place de passager varient. Renseignez-vous avant de réserver. Le buggy et le dromadaire sont souvent plus simples en famille."
        },
        {
          "q": "Quel est le prix d'une sortie quad ou dromadaire à Agadir ?",
          "a": "Les tarifs varient selon l'opérateur, la formule et la saison. Demandez un devis clair avant de réserver et vérifiez ce qu'il comprend."
        },
        {
          "q": "Quand faire une balade en dromadaire à Agadir ?",
          "a": "La fin d'après-midi est le moment préféré, avec une chaleur plus douce et le coucher du soleil sur l'océan. Le matin est aussi agréable en plein été."
        }
      ]
    }
  },
  "agadir-boat-trip": {
    "en": {
      "name": "Boat trips from Agadir marina",
      "title": "Agadir Boat Trip from the Marina: Cruises and Fishing | AtlasTaxiTransfers",
      "description": "Agadir boat trip from the marina: bay cruises, sunset outings and sea fishing, with tips on what to bring and ask. Book a private taxi to the marina on WhatsApp.",
      "h1": "Agadir boat trips from the marina: bay cruises and sea fishing",
      "intro": "An Agadir boat trip is a relaxing way to see the city from the water, with the long beach, the mountains behind and the kasbah hill above the port. Most outings leave from Agadir marina, at the northern end of the bay. Here is how to choose between a cruise, a sunset trip and a fishing outing, and how to plan it.",
      "sections": [
        {
          "heading": "Agadir marina boat trips: what to expect",
          "paragraphs": [
            "The marina is a modern harbour lined with cafés, restaurants and shops, where pleasure boats, sailing yachts and fishing boats are moored side by side. Local operators offer outings of different kinds there, from shared boat rides to private yacht trips for a family or a group of friends.",
            "Out on the bay, you see the city from a new angle: the curve of the beach, the hotels along the seafront and the hill of Agadir Oufella with its old kasbah walls and the large inscription on its slope."
          ]
        },
        {
          "heading": "Bay cruise or sunset trip",
          "paragraphs": [
            "A cruise along the bay is the easy option: you relax on deck, take photos and sometimes stop for a swim when the sea is calm. The sunset outing is especially popular, as the light turns golden over the ocean and the city lights come on along the coast.",
            "Sea life sightings are never guaranteed. If you are lucky you may see seabirds diving or dolphins, but treat it as a bonus rather than a promise."
          ]
        },
        {
          "heading": "Fishing trip Agadir: sea fishing from the marina",
          "paragraphs": [
            "The Atlantic off Agadir is rich in fish, and the city has one of the major fishing ports of Morocco right next to the marina. Sea fishing outings take beginners and experienced anglers out to try their luck with a line or a rod.",
            "Ask the operator what equipment is provided, whether bait is included, what you can keep from your catch and whether the trip suits children. Some boats offer to cook or prepare the fish; check this before you book rather than assuming it."
          ]
        },
        {
          "heading": "Tips before you board",
          "paragraphs": [
            "The ocean can be choppy, even on a sunny day. If you are prone to seasickness, take your usual remedy before leaving, eat lightly and stay on deck looking at the horizon. Bring sunscreen, sunglasses, a hat and a windproof jacket, because it gets cool at sea, especially in the late afternoon and in winter.",
            "Check that life jackets are on board and ask the crew where they are. Trips can be cancelled or shortened when the sea is rough; that is a good sign of a careful crew. Prices, routes and departure times change between operators and seasons, so confirm everything with them directly."
          ]
        },
        {
          "heading": "Getting to Agadir marina by private taxi",
          "paragraphs": [
            "You book your boat trip with the operator; we get you to the marina and back. A private car and driver for your group can pick you up at your hotel in Agadir, in Taghazout or at the airport, and the vehicle and price are confirmed on WhatsApp before the ride. Before or after your trip, the marina promenade and the Agadir Oufella hill are close by."
          ]
        }
      ],
      "faq": [
        {
          "q": "Where do boat trips leave from in Agadir?",
          "a": "Most boat trips and fishing outings leave from Agadir marina, at the northern end of the bay near the port. Your operator will tell you the exact pontoon and meeting time."
        },
        {
          "q": "Can you go sea fishing in Agadir?",
          "a": "Yes, sea fishing trips are offered from the marina for beginners and experienced anglers. Ask what equipment is included and what you can do with your catch."
        },
        {
          "q": "What is the price of an Agadir boat trip?",
          "a": "It varies with the type of outing, the boat, the length of the trip and the season. Ask the operator for a clear quote and what it includes before booking."
        },
        {
          "q": "Will I see dolphins on a boat trip in Agadir?",
          "a": "It can happen, but it is never guaranteed. Enjoy the views of the bay and treat any sea life as a lucky extra."
        }
      ]
    },
    "fr": {
      "name": "Sorties en bateau depuis la marina d'Agadir",
      "title": "Sortie en mer Agadir : bateau, pêche et balade en baie | AtlasTaxiTransfers",
      "description": "Sortie en mer à Agadir depuis la marina : balade en bateau dans la baie, coucher de soleil, pêche en mer et conseils. Réservez votre taxi privé sur WhatsApp.",
      "h1": "Sortie en mer à Agadir : balades en bateau et pêche depuis la marina",
      "intro": "Une sortie en mer à Agadir permet de découvrir la ville depuis l'eau : la longue plage, les montagnes en arrière-plan et la colline de la kasbah au-dessus du port. La plupart des bateaux partent de la marina d'Agadir, au nord de la baie. Voici comment choisir entre balade, coucher de soleil et pêche, et comment bien vous préparer.",
      "sections": [
        {
          "heading": "Bateau à la marina d'Agadir : ce qui vous attend",
          "paragraphs": [
            "La marina est un port de plaisance moderne bordé de cafés, de restaurants et de boutiques, où voiliers, bateaux de promenade et bateaux de pêche sont amarrés côte à côte. Des opérateurs locaux y proposent plusieurs formules, de la balade partagée à la location d'un yacht privé pour une famille ou un groupe d'amis.",
            "Depuis la baie, la ville se dévoile sous un autre angle : la courbe de la plage, les hôtels du front de mer et la colline d'Agadir Oufella avec les murs de sa vieille kasbah et la grande inscription sur son flanc."
          ]
        },
        {
          "heading": "Balade en mer ou coucher de soleil sur la baie",
          "paragraphs": [
            "La balade dans la baie est la formule la plus simple : on se détend sur le pont, on prend des photos et, quand la mer est calme, une baignade est parfois possible. La sortie au coucher du soleil a beaucoup de succès, avec la lumière dorée sur l'océan et les lumières de la ville qui s'allument le long de la côte.",
            "Les rencontres avec la faune marine ne sont jamais garanties. Avec un peu de chance, vous verrez des oiseaux marins plonger, voire des dauphins, mais considérez-le comme un bonus."
          ]
        },
        {
          "heading": "Sortie pêche en mer à Agadir",
          "paragraphs": [
            "L'Atlantique au large d'Agadir est poissonneux, et la ville possède l'un des grands ports de pêche du Maroc, juste à côté de la marina. Les sorties de pêche en mer emmènent débutants et pêcheurs confirmés tenter leur chance à la ligne ou à la canne.",
            "Demandez à l'opérateur quel matériel est fourni, si les appâts sont compris, ce que vous pouvez garder de votre pêche et si la sortie convient aux enfants. Certains bateaux proposent de préparer le poisson : vérifiez-le avant de réserver plutôt que de le supposer."
          ]
        },
        {
          "heading": "Nos conseils avant d'embarquer",
          "paragraphs": [
            "L'océan peut être agité, même par beau temps. Si vous êtes sujet au mal de mer, prenez votre remède habituel avant le départ, mangez léger et restez sur le pont en regardant l'horizon. Emportez crème solaire, lunettes de soleil, chapeau et coupe-vent, car il fait vite frais en mer, surtout en fin d'après-midi et en hiver.",
            "Vérifiez que des gilets de sauvetage sont à bord et demandez à l'équipage où ils se trouvent. Une sortie peut être annulée ou écourtée quand la mer est forte : c'est plutôt le signe d'un équipage prudent. Tarifs, parcours et heures de départ varient selon les opérateurs et les saisons, confirmez-les directement avec eux."
          ]
        },
        {
          "heading": "Rejoindre la marina d'Agadir en taxi privé",
          "paragraphs": [
            "Vous réservez votre sortie en bateau auprès de l'opérateur ; nous vous conduisons à la marina et vous ramenons. Une voiture privée avec chauffeur pour votre groupe vient vous chercher à votre hôtel à Agadir, à Taghazout ou à l'aéroport, avec véhicule et prix confirmés sur WhatsApp avant la course. Avant ou après la sortie, la promenade de la marina et la colline d'Agadir Oufella sont toutes proches."
          ]
        }
      ],
      "faq": [
        {
          "q": "D'où partent les bateaux à Agadir ?",
          "a": "La plupart des balades et sorties de pêche partent de la marina d'Agadir, au nord de la baie, près du port. L'opérateur vous indiquera le ponton et l'heure de rendez-vous."
        },
        {
          "q": "Peut-on faire de la pêche en mer à Agadir ?",
          "a": "Oui, des sorties de pêche en mer partent de la marina, pour débutants comme pour pêcheurs confirmés. Demandez quel matériel est compris et ce que vous pouvez faire de vos prises."
        },
        {
          "q": "Quel est le prix d'une sortie en mer à Agadir ?",
          "a": "Il dépend de la formule, du bateau, de la durée et de la saison. Demandez un devis clair à l'opérateur et vérifiez ce qu'il comprend avant de réserver."
        },
        {
          "q": "Voit-on des dauphins lors d'une sortie en bateau à Agadir ?",
          "a": "Cela peut arriver, mais rien n'est garanti. Profitez de la vue sur la baie et voyez toute rencontre comme un joli bonus."
        }
      ]
    }
  },
  "agadir-hammam": {
    "en": {
      "name": "Hammam and spa in Agadir",
      "title": "Hammam Agadir: Traditional Steam Bath, Scrub and Spa | AtlasTaxiTransfers",
      "description": "Hammam Agadir guide: traditional steam bath, black soap scrub and argan massage, local hammam or hotel spa, etiquette and tips. Book a private taxi on WhatsApp.",
      "h1": "Hammam in Agadir: the traditional steam bath and spa experience",
      "intro": "A hammam in Agadir is one of the most relaxing ways to end a day of sun and sea. This traditional steam bath, followed by a black soap scrub, has been part of Moroccan daily life for centuries. You can try it in a neighbourhood hammam or in the calmer setting of a hotel spa; here is how it works and how to choose.",
      "sections": [
        {
          "heading": "What is a Moroccan hammam?",
          "paragraphs": [
            "The hammam is a public steam bath, a heritage of the bathhouses of the ancient Mediterranean world adapted to Islamic traditions of cleanliness. In Moroccan towns it is a social place as much as a bathroom: families go regularly, friends chat in the warm rooms, and people leave feeling light and clean.",
            "The bath usually moves through rooms of increasing heat. The steam opens the pores and softens the skin, preparing it for the scrub that follows."
          ]
        },
        {
          "heading": "The ritual: black soap, scrub and argan oil",
          "paragraphs": [
            "First, the body is covered with black soap, a soft paste made from olives, and left to act in the heat. Then comes the scrub with the kessa, a rough glove that removes dead skin, often to the surprise of first-timers. Ghassoul, a natural clay from Morocco, may be applied to the skin or hair.",
            "Agadir lies in the Souss, the home region of the argan tree, so many spas end the ritual with a massage using argan oil. In a spa, the hammam is often sold together with a massage or a facial; ask what each option includes."
          ]
        },
        {
          "heading": "Local hammam or hotel spa in Agadir?",
          "paragraphs": [
            "A neighbourhood hammam is the authentic experience: simple, lively and used by local residents. Men and women bathe separately, either in different sections or at different times of day. You can bring your own things or ask an attendant to do the scrub for you.",
            "A hotel spa or day spa offers a more private, quiet setting, with treatment rooms, relaxation areas and often a couple's hammam. It is a good choice for a first time, for a gift or for a calm afternoon. Prices, hours and booking rules differ widely, so check them with the hammam or spa you choose."
          ]
        },
        {
          "heading": "Hammam etiquette and tips",
          "paragraphs": [
            "For a local hammam, bring a towel, flip-flops, a change of underwear and a small bag for wet things; soap and glove are often sold on site. People usually keep their underwear on. In a spa, disposable underwear and towels are generally provided, but ask when booking.",
            "Drink water before and after, avoid a heavy meal just before, and skip the scrub on sunburned skin. If you are pregnant or have a heart or blood pressure condition, ask your doctor first. Plan nothing too active afterwards: the hammam is made for slowing down."
          ]
        },
        {
          "heading": "Getting to your hammam by private taxi",
          "paragraphs": [
            "You book the hammam or spa directly; we take you there and back. After a long steam bath it is nice not to look for a taxi on the street: a private car and driver for your group can pick you up at your hotel in Agadir or Taghazout, with the vehicle and price confirmed on WhatsApp before the ride."
          ]
        }
      ],
      "faq": [
        {
          "q": "What should I bring to a hammam in Agadir?",
          "a": "For a local hammam: a towel, flip-flops, a change of underwear and a bag for wet things. Black soap and a scrub glove are often sold there. A spa usually provides what you need, but ask when you book."
        },
        {
          "q": "Are hammams in Agadir separate for men and women?",
          "a": "Yes, in traditional hammams men and women bathe separately, in different sections or at different times. Many spas also offer couple's treatments in a private room."
        },
        {
          "q": "What is the price of a hammam in Agadir?",
          "a": "It varies a lot between a neighbourhood hammam and a hotel spa, and with the treatments you add. Check the current prices directly with the place before going."
        },
        {
          "q": "What do you wear in a hammam?",
          "a": "In a public hammam people usually keep their underwear or a swimsuit bottom on. In a spa you are often given disposable underwear for the treatment."
        }
      ]
    },
    "fr": {
      "name": "Hammam et spa à Agadir",
      "title": "Hammam Agadir : bain traditionnel, gommage et spa | AtlasTaxiTransfers",
      "description": "Hammam à Agadir : bain de vapeur, gommage au savon noir et massage à l'argan, hammam de quartier ou spa, usages et conseils. Réservez un taxi privé sur WhatsApp.",
      "h1": "Hammam à Agadir : le bain traditionnel et l'expérience spa",
      "intro": "Un hammam à Agadir est l'une des meilleures façons de terminer une journée de soleil et de plage. Ce bain de vapeur traditionnel, suivi d'un gommage au savon noir, fait partie de la vie marocaine depuis des siècles. On peut le vivre dans un hammam de quartier ou dans le calme d'un spa d'hôtel : voici comment ça se passe et comment choisir.",
      "sections": [
        {
          "heading": "Le hammam marocain, toute une tradition",
          "paragraphs": [
            "Le hammam est un bain de vapeur public, héritier des thermes du monde méditerranéen antique et adapté aux traditions de propreté de l'islam. Dans les villes marocaines, c'est un lieu de vie autant qu'un lieu de toilette : on y va en famille, on y discute entre amis dans les salles chaudes, et l'on en ressort léger.",
            "Le bain se déroule généralement dans des salles de plus en plus chaudes. La vapeur ouvre les pores et assouplit la peau, qui est alors prête pour le gommage."
          ]
        },
        {
          "heading": "Le rituel : savon noir, gommage et huile d'argan",
          "paragraphs": [
            "On commence par s'enduire de savon noir, une pâte onctueuse à base d'olive, que l'on laisse agir dans la chaleur. Vient ensuite le gommage au gant kessa, qui retire les peaux mortes, souvent à la grande surprise des novices. Le ghassoul, une argile naturelle du Maroc, peut être appliqué sur la peau ou les cheveux.",
            "Agadir se trouve dans le Souss, terre de l'arganier : beaucoup de spas terminent donc le rituel par un massage à l'huile d'argan. En spa, le hammam est souvent proposé avec un massage ou un soin du visage ; demandez ce que comprend chaque formule."
          ]
        },
        {
          "heading": "Hammam de quartier ou spa à Agadir ?",
          "paragraphs": [
            "Le hammam de quartier, c'est l'expérience authentique : simple, animée, fréquentée par les habitants. Hommes et femmes s'y baignent séparément, dans des espaces distincts ou à des moments différents de la journée. On peut venir avec ses affaires ou demander à une préposée, ou à un préposé, de faire le gommage.",
            "Le spa d'hôtel ou le day spa offre un cadre plus intime et plus calme, avec cabines de soin, espace détente et souvent un hammam en duo. Idéal pour une première fois, un cadeau ou un après-midi tranquille. Tarifs, horaires et conditions de réservation varient beaucoup : renseignez-vous auprès de l'établissement choisi."
          ]
        },
        {
          "heading": "Usages et conseils pour un premier hammam",
          "paragraphs": [
            "Pour un hammam de quartier, prévoyez une serviette, des tongs, des sous-vêtements de rechange et un sac pour les affaires mouillées ; savon et gant se vendent souvent sur place. On garde généralement sa culotte ou son slip. En spa, sous-vêtements jetables et serviettes sont en principe fournis, mais demandez à la réservation.",
            "Buvez de l'eau avant et après, évitez un repas copieux juste avant et renoncez au gommage sur une peau brûlée par le soleil. Si vous êtes enceinte ou avez un problème cardiaque ou de tension, demandez l'avis de votre médecin. Ne prévoyez rien de sportif ensuite : le hammam invite à ralentir."
          ]
        },
        {
          "heading": "Aller au hammam en taxi privé",
          "paragraphs": [
            "Vous réservez directement le hammam ou le spa ; nous assurons l'aller et le retour. Après un long bain de vapeur, il est agréable de ne pas chercher un taxi dans la rue : une voiture privée avec chauffeur pour votre groupe vient vous chercher à votre hôtel à Agadir ou à Taghazout, avec véhicule et prix confirmés sur WhatsApp avant la course."
          ]
        }
      ],
      "faq": [
        {
          "q": "Que faut-il apporter au hammam à Agadir ?",
          "a": "Pour un hammam de quartier : serviette, tongs, sous-vêtements de rechange et sac pour les affaires mouillées. Savon noir et gant kessa sont souvent vendus sur place. En spa, l'essentiel est fourni, mais demandez lors de la réservation."
        },
        {
          "q": "Y a-t-il des hammams pour femmes et pour hommes à Agadir ?",
          "a": "Oui, dans les hammams traditionnels, femmes et hommes se baignent séparément, dans des espaces distincts ou à des moments différents. Beaucoup de spas proposent aussi des soins en duo en cabine privée."
        },
        {
          "q": "Quel est le prix d'un hammam à Agadir ?",
          "a": "Il varie beaucoup entre un hammam de quartier et un spa d'hôtel, et selon les soins ajoutés. Vérifiez les tarifs actuels directement auprès de l'établissement."
        },
        {
          "q": "Comment s'habiller au hammam ?",
          "a": "Au hammam public, on garde le plus souvent sa culotte, son slip ou un bas de maillot. En spa, on vous remet souvent un sous-vêtement jetable pour le soin."
        }
      ]
    }
  },
  "essaouira-kitesurf": {
    "en": {
      "name": "Kitesurfing and windsurfing in Essaouira",
      "title": "Kitesurfing Essaouira: Windsurf Spots, Season and Tips | AtlasTaxiTransfers",
      "description": "Kitesurfing Essaouira guide: the windy bay, windsurf spots like Sidi Kaouki, best season, lessons and what to ask a school. Book a private taxi on WhatsApp.",
      "h1": "Kitesurfing and windsurfing in Essaouira, the windy city",
      "intro": "Kitesurfing in Essaouira draws riders from all over the world, thanks to a steady wind that blows over the wide bay for much of the year. Essaouira is often called the windy city of Africa, and its beach has become one of the best-known spots in Morocco for kitesurfing and windsurfing. Here is what to know about the spots, the season and lessons.",
      "sections": [
        {
          "heading": "Why Essaouira is a kitesurfing and windsurf spot",
          "paragraphs": [
            "The trade wind blowing along the Atlantic coast gives Essaouira its reputation. The bay is large and sandy, the town's ramparts and port stand at one end, and the long beach leaves plenty of room to launch and land. The same wind that cools the town on summer days is what kiters and windsurfers come for.",
            "Several schools and rental centres are set up on the beach, so you can rent gear, take a lesson or simply watch the colourful kites from a café terrace."
          ]
        },
        {
          "heading": "Essaouira kitesurf spots: the bay, Sidi Kaouki and Moulay Bouzerktoun",
          "paragraphs": [
            "The main bay in front of the town is the classic spot and suits learners well, with room to practise. South of Essaouira, the village of Sidi Kaouki has a wild, open beach with waves, popular with kiters and surfers who like a quieter atmosphere.",
            "North of the town, Moulay Bouzerktoun is famous among experienced windsurfers for wave sailing. Conditions there are for confident riders; ask locals or a school before going out."
          ]
        },
        {
          "heading": "Essaouira kitesurfing season",
          "paragraphs": [
            "In general, the wind is strongest and most regular from spring to the end of summer, which is the main season for kitesurfing in Essaouira. In autumn and winter the wind tends to be lighter and less steady, while the ocean swell is often bigger, which suits surfers and wave riders.",
            "Conditions change from one day to the next, so check the forecast and ask the school about the best moment of the day. The water stays cool all year: a wetsuit is a must."
          ]
        },
        {
          "heading": "Lessons and what to ask a kitesurf school",
          "paragraphs": [
            "Kitesurfing must be learned with a qualified instructor; do not try it alone. Before booking, ask about the instructors' qualifications, the state of the equipment, whether radio helmets or a rescue boat are used, what is included and whether insurance is required. Check your own travel insurance covers water sports.",
            "Prices, lesson formats and rental conditions differ between schools, so compare and confirm everything with them. Bring sunscreen, sunglasses with a strap and a windproof layer for after your session."
          ]
        },
        {
          "heading": "Getting to Essaouira and the kite spots by private taxi",
          "paragraphs": [
            "You book your lesson or rental with the school; we handle the road. A private car and driver for your group can bring you to Essaouira from Marrakech or Agadir, or take you from your riad in Essaouira to Sidi Kaouki and back. The vehicle and price are confirmed on WhatsApp before the ride."
          ]
        }
      ],
      "faq": [
        {
          "q": "When is the best season for kitesurfing in Essaouira?",
          "a": "The wind is usually strongest and most regular from spring to the end of summer. Autumn and winter tend to bring lighter wind and bigger swell. Always check the forecast."
        },
        {
          "q": "Is Essaouira good for beginner kitesurfers?",
          "a": "Yes, the wide bay is a popular place to learn, with schools on the beach. Always learn with a qualified instructor and ask about safety equipment before booking."
        },
        {
          "q": "Do you need a wetsuit to kitesurf in Essaouira?",
          "a": "Yes, the Atlantic stays cool all year round. Schools usually rent wetsuits; ask what is included in your lesson or rental."
        },
        {
          "q": "Where else can you kitesurf near Essaouira?",
          "a": "Sidi Kaouki, south of the town, is a wilder beach with waves. Moulay Bouzerktoun, to the north, is known among experienced windsurfers."
        }
      ]
    },
    "fr": {
      "name": "Kitesurf et planche à voile à Essaouira",
      "title": "Kitesurf Essaouira : spots, saison et planche à voile | AtlasTaxiTransfers",
      "description": "Kitesurf à Essaouira : la baie ventée, Sidi Kaouki, la planche à voile, la meilleure saison et les questions à poser à une école. Réservez un taxi sur WhatsApp.",
      "h1": "Kitesurf et planche à voile à Essaouira, la cité des vents",
      "intro": "Le kitesurf à Essaouira attire des riders du monde entier grâce à un vent régulier qui souffle sur la grande baie une bonne partie de l'année. Surnommée la cité des alizés, Essaouira est devenue l'un des spots de kitesurf et de planche à voile les plus connus du Maroc. Spots, saison, cours : voici l'essentiel.",
      "sections": [
        {
          "heading": "Essaouira, un spot de kitesurf et de windsurf réputé",
          "paragraphs": [
            "C'est l'alizé, ce vent qui longe la côte atlantique, qui a fait la réputation d'Essaouira. La baie est vaste et sablonneuse, les remparts et le port ferment l'une de ses extrémités, et la longue plage laisse beaucoup d'espace pour décoller et atterrir. Le même vent qui rafraîchit la ville l'été fait le bonheur des kitesurfeurs et des véliplanchistes.",
            "Plusieurs écoles et centres de location sont installés sur la plage : on peut louer du matériel, prendre un cours ou simplement admirer les voiles colorées depuis une terrasse."
          ]
        },
        {
          "heading": "Les spots : la baie, Sidi Kaouki et Moulay Bouzerktoun",
          "paragraphs": [
            "La baie face à la ville est le spot classique et convient bien à l'apprentissage, avec de l'espace pour progresser. Au sud d'Essaouira, le village de Sidi Kaouki offre une plage sauvage et ouverte, avec des vagues, appréciée des kiteurs et des surfeurs en quête de calme.",
            "Au nord, Moulay Bouzerktoun est un spot de planche à voile réputé chez les véliplanchistes confirmés pour la navigation dans les vagues. Les conditions y sont réservées aux pratiquants aguerris : renseignez-vous sur place avant de sortir."
          ]
        },
        {
          "heading": "Kitesurf Essaouira : quelle saison choisir ?",
          "paragraphs": [
            "En règle générale, le vent est plus fort et plus régulier du printemps à la fin de l'été : c'est la grande saison du kitesurf à Essaouira. En automne et en hiver, il est souvent plus faible et moins constant, tandis que la houle grossit, ce qui fait le bonheur des surfeurs.",
            "Les conditions changent d'un jour à l'autre : consultez les prévisions et demandez à l'école le meilleur moment de la journée. L'eau reste fraîche toute l'année, la combinaison est indispensable."
          ]
        },
        {
          "heading": "Cours de kitesurf : les bonnes questions à poser",
          "paragraphs": [
            "Le kitesurf s'apprend avec un moniteur qualifié, jamais seul. Avant de réserver, interrogez l'école sur les diplômes des moniteurs, l'état du matériel, l'usage de casques radio ou d'un bateau de sécurité, ce qui est compris et l'assurance demandée. Vérifiez aussi que votre assurance voyage couvre les sports nautiques.",
            "Tarifs, formules de cours et conditions de location varient d'une école à l'autre : comparez et confirmez tout avec elles. Emportez crème solaire, lunettes de soleil avec cordon et une couche coupe-vent pour l'après-session."
          ]
        },
        {
          "heading": "Rejoindre Essaouira et les spots en taxi privé",
          "paragraphs": [
            "Vous réservez cours ou location auprès de l'école ; nous nous chargeons de la route. Une voiture privée avec chauffeur pour votre groupe vous conduit à Essaouira depuis Marrakech ou Agadir, ou de votre riad à Essaouira jusqu'à Sidi Kaouki, aller et retour. Véhicule et prix sont confirmés sur WhatsApp avant la course."
          ]
        }
      ],
      "faq": [
        {
          "q": "Quelle est la meilleure saison pour le kitesurf à Essaouira ?",
          "a": "Le vent est en général plus fort et plus régulier du printemps à la fin de l'été. L'automne et l'hiver apportent souvent moins de vent et plus de houle. Consultez toujours les prévisions."
        },
        {
          "q": "Peut-on faire du kitesurf à Essaouira en décembre ?",
          "a": "C'est possible certains jours, mais le vent est souvent plus faible et moins régulier en hiver, et l'eau est fraîche. Renseignez-vous auprès d'une école et suivez les prévisions."
        },
        {
          "q": "Essaouira convient-elle aux débutants en kitesurf ?",
          "a": "Oui, la grande baie est un lieu d'apprentissage apprécié, avec des écoles sur la plage. Apprenez toujours avec un moniteur qualifié et demandez quel matériel de sécurité est utilisé."
        },
        {
          "q": "Où faire de la planche à voile près d'Essaouira ?",
          "a": "Dans la baie d'Essaouira, à Sidi Kaouki au sud, et à Moulay Bouzerktoun au nord, un spot réputé pour les véliplanchistes confirmés."
        }
      ]
    }
  },
  "essaouira-horse-riding": {
    "en": {
      "name": "Horse and camel rides on Essaouira beach",
      "title": "Horse Riding Essaouira: Beach, Diabat Dunes and Camels | AtlasTaxiTransfers",
      "description": "Horse riding Essaouira: rides along the long beach to the Diabat dunes, sunset outings and camel rides, with welfare and safety tips. Book a taxi on WhatsApp.",
      "h1": "Horse riding and camel rides on the beach in Essaouira",
      "intro": "Horse riding in Essaouira is one of the most memorable ways to discover the coast: a long sandy beach, the ocean on one side, dunes and green hills on the other. Camel rides follow the same shore at a slower pace. Here is where the rides go, when to ride and how to choose an outing you will feel good about.",
      "sections": [
        {
          "heading": "Essaouira horse riding on the beach",
          "paragraphs": [
            "The great beach of Essaouira stretches south from the medina for a long way, wide and open, perfect for riding. Outings usually start near the southern part of the beach and follow the waterline, with walks for beginners and canters for confident riders when the sand allows.",
            "Beyond the beach, some rides head into the dunes and the green hinterland, where tracks wind between bushes and small hamlets. Riders of all levels can usually find a suitable outing, but be honest about your experience when you book."
          ]
        },
        {
          "heading": "Towards Diabat and the dunes",
          "paragraphs": [
            "Heading south, the beach leads past the mouth of a small river towards Diabat, a quiet village on the hill above the shore. In local memory it is linked to the hippie years and to Jimi Hendrix's visit to the region at the end of the sixties. Along the way, the ruins of an old building half covered by sand make a favourite photo stop.",
            "The dunes behind Diabat add a desert touch to the ride, with views back over the bay and the white walls of Essaouira."
          ]
        },
        {
          "heading": "Camel ride Essaouira: a slow walk on the shore",
          "paragraphs": [
            "If you prefer something gentle, a camel ride on the beach is the classic choice. Dromedaries walk calmly along the sand with a handler, which suits children and people who have never ridden. You can also simply meet them on the beach and agree on a short ride there.",
            "Agree clearly on the route and the price before you climb on, so that there is no misunderstanding at the end."
          ]
        },
        {
          "heading": "Sunset rides, welfare and practical tips",
          "paragraphs": [
            "Late afternoon is the favourite time, when the light softens and the sunset colours the ocean. Essaouira is windy, so bring a windproof jacket, long trousers, closed shoes and sunglasses, and tie your hair back. Sunscreen is essential even when the wind makes the air feel cool.",
            "Choose an operator whose horses and camels look healthy, well fed and rested, with saddles in good condition. Ask whether helmets are provided, how groups are formed by level and what the rules are for children. Prices and outing formats vary, so check them with the stable or operator directly."
          ]
        },
        {
          "heading": "Getting to your ride by private taxi",
          "paragraphs": [
            "You book the ride with the stable or the camel operator; we take care of the transport. A private car and driver for your group can bring you to Essaouira from Marrakech or Agadir, or drive you from your riad to the meeting point near Diabat and back. The vehicle and price are confirmed on WhatsApp before the ride."
          ]
        }
      ],
      "faq": [
        {
          "q": "Where can you go horse riding in Essaouira?",
          "a": "Mostly along the great beach south of the medina, towards Diabat and its dunes, and sometimes into the hills behind. The stable will give you the meeting point."
        },
        {
          "q": "Can beginners go horse riding on Essaouira beach?",
          "a": "Yes, many outings are designed for beginners at a walking pace. Tell the operator your level honestly so they can choose the right horse and group."
        },
        {
          "q": "Is there a camel ride on the beach in Essaouira?",
          "a": "Yes, camel rides along the beach are common, with a handler leading the animal. Agree on the route and price before starting."
        },
        {
          "q": "When is the best time for a sunset ride in Essaouira?",
          "a": "Late afternoon, so you are on the beach as the sun goes down. Bring a warm, windproof layer, as the wind picks up and it cools quickly."
        }
      ]
    },
    "fr": {
      "name": "Balades à cheval et à dromadaire sur la plage d'Essaouira",
      "title": "Balade à cheval Essaouira : plage, Diabat et dromadaire | AtlasTaxiTransfers",
      "description": "Balade à cheval à Essaouira : la grande plage jusqu'aux dunes de Diabat, coucher de soleil et dromadaire, avec nos conseils. Réservez un taxi privé sur WhatsApp.",
      "h1": "Balades à cheval et à dromadaire sur la plage d'Essaouira",
      "intro": "Une balade à cheval à Essaouira est l'une des façons les plus marquantes de découvrir la côte : une longue plage de sable, l'océan d'un côté, les dunes et les collines verdoyantes de l'autre. Les balades à dos de dromadaire suivent le même rivage, au pas. Où aller, quand partir et comment bien choisir : voici nos conseils.",
      "sections": [
        {
          "heading": "Cheval à Essaouira : galops et balades sur la plage",
          "paragraphs": [
            "La grande plage d'Essaouira s'étire loin vers le sud depuis la médina, large et dégagée, idéale pour monter à cheval. Les sorties partent en général du sud de la plage et longent la ligne d'eau, au pas pour les débutants, avec des galops pour les cavaliers à l'aise quand le sable le permet.",
            "Au-delà de la plage, certaines balades s'enfoncent dans les dunes et l'arrière-pays verdoyant, sur des pistes entre buissons et petits hameaux. Il existe en général une sortie adaptée à chaque niveau : soyez simplement honnête sur votre expérience lors de la réservation."
          ]
        },
        {
          "heading": "Cheval à Essaouira vers Diabat et les dunes",
          "paragraphs": [
            "Vers le sud, la plage passe l'embouchure d'une petite rivière et mène à Diabat, village paisible perché au-dessus du rivage. La mémoire locale l'associe aux années hippies et au passage de Jimi Hendrix dans la région à la fin des années soixante. En chemin, les ruines d'un ancien bâtiment à demi ensablé offrent une halte photo très prisée.",
            "Les dunes derrière Diabat donnent à la balade un air de désert, avec la vue sur la baie et les murs blancs d'Essaouira."
          ]
        },
        {
          "heading": "Balade en dromadaire sur la plage d'Essaouira",
          "paragraphs": [
            "Pour une sortie plus douce, la balade à dos de dromadaire sur la plage est un classique. Les animaux avancent tranquillement sur le sable, menés par un chamelier, ce qui convient aux enfants comme à ceux qui ne sont jamais montés. On peut aussi les croiser directement sur la plage et convenir d'un petit tour.",
            "Mettez-vous bien d'accord sur le parcours et le prix avant de monter, pour éviter tout malentendu à l'arrivée."
          ]
        },
        {
          "heading": "Coucher de soleil, bien-être animal et conseils",
          "paragraphs": [
            "La fin d'après-midi est le moment préféré, quand la lumière s'adoucit et que le coucher de soleil colore l'océan. Essaouira est venteuse : prévoyez coupe-vent, pantalon long, chaussures fermées et lunettes de soleil, et attachez vos cheveux. La crème solaire reste indispensable même si le vent donne une impression de fraîcheur.",
            "Choisissez un opérateur dont les chevaux et les dromadaires paraissent en bonne santé, bien nourris et reposés, avec des selles en bon état. Demandez si des casques sont fournis, comment les groupes sont formés selon le niveau et quelles sont les règles pour les enfants. Tarifs et formules varient : vérifiez-les directement auprès de l'écurie ou de l'opérateur."
          ]
        },
        {
          "heading": "Rejoindre votre balade en taxi privé",
          "paragraphs": [
            "Vous réservez la balade auprès de l'écurie ou du chamelier ; nous nous occupons du transport. Une voiture privée avec chauffeur pour votre groupe vous conduit à Essaouira depuis Marrakech ou Agadir, ou de votre riad jusqu'au point de rendez-vous près de Diabat, aller et retour. Véhicule et prix sont confirmés sur WhatsApp avant la course."
          ]
        }
      ],
      "faq": [
        {
          "q": "Où faire du cheval à Essaouira ?",
          "a": "Surtout sur la grande plage au sud de la médina, vers Diabat et ses dunes, et parfois dans les collines de l'arrière-pays. L'écurie vous indiquera le point de rendez-vous."
        },
        {
          "q": "Peut-on faire une balade à cheval à Essaouira en étant débutant ?",
          "a": "Oui, de nombreuses sorties se font au pas et sont pensées pour les débutants. Indiquez honnêtement votre niveau pour qu'on vous attribue le bon cheval et le bon groupe."
        },
        {
          "q": "Peut-on faire une balade en dromadaire sur la plage d'Essaouira ?",
          "a": "Oui, les balades à dos de dromadaire sur la plage sont courantes, l'animal étant mené par un chamelier. Convenez du parcours et du prix avant de partir."
        },
        {
          "q": "Quand faire une balade à cheval au coucher du soleil à Essaouira ?",
          "a": "En fin d'après-midi, pour être sur la plage quand le soleil descend. Prenez une couche chaude et coupe-vent : le vent forcit et il fait vite frais."
        }
      ]
    }
  },
  "marrakech-hot-air-balloon": {
    "en": {
      "name": "Hot-air balloon flight in Marrakech",
      "title": "Hot Air Balloon Marrakech: Sunrise Flight Guide | AtlasTaxiTransfers",
      "description": "Hot air balloon Marrakech: what a sunrise flight is like, what to wear, safety and booking tips. Need a ride to the take-off site? Book a private taxi on WhatsApp.",
      "h1": "Hot air balloon Marrakech: a sunrise flight over the plains",
      "intro": "A hot air balloon flight in Marrakech is one of the most memorable ways to start a day in Morocco: you drift silently over plains, palm groves and earth-coloured villages while the sun rises behind the Atlas mountains. Flights are run by specialised operators from take-off sites in the countryside outside the city. Here is what to expect, how to prepare and how to get there.",
      "sections": [
        {
          "heading": "What a Marrakech hot air balloon ride is like",
          "paragraphs": [
            "The day starts in the dark. You meet the crew at the launch field, watch them inflate the huge envelope with fans and burners, then climb into the basket with the other passengers and the pilot. Take-off is surprisingly gentle: one moment you are on the ground, the next the fields are falling away beneath you.",
            "Up in the air, the only sound is the occasional roar of the burner. Below you see dry riverbeds, olive groves, small farms and mud-brick hamlets, and on clear mornings the snowy or rocky line of the High Atlas fills the horizon. Many operators add a Moroccan breakfast or mint tea before or after the flight, but what is included varies, so read the offer carefully."
          ]
        },
        {
          "heading": "Hot air balloon Marrakech at sunrise: why so early?",
          "paragraphs": [
            "Balloons fly in the early morning because the air is calm and stable before the ground warms up. That is also when the light is softest, so a sunrise balloon ride gives the best colours and the best photos. Some operators also advertise sunset flights; ask them which option they run and when.",
            "Expect a very early wake-up call and plan a quiet afternoon. Many travellers book the balloon on the morning after they arrive, or keep it for a day with no long excursion planned."
          ]
        },
        {
          "heading": "What to wear for a balloon flight, and is it cold?",
          "paragraphs": [
            "Mornings in the countryside around Marrakech can be chilly, even when the afternoons are hot, and it is often cooler before sunrise than you expect. Dress in layers: a T-shirt, a warm sweater or fleece and a light jacket you can take off once the sun is up. A hat helps, because the burner above your head radiates heat while your hands and legs may feel cold.",
            "Wear closed, comfortable shoes, as you walk across fields and climb in and out of the basket."
          ]
        },
        {
          "heading": "Safety, weather and cancellations",
          "paragraphs": [
            "The decision to fly always belongs to the pilot and the operator, who watch the wind and the weather forecast. If conditions are not right, the flight can be delayed or cancelled at short notice, sometimes once you have already arrived at the launch site. Keep a flexible morning in your plans and ask the operator how they handle cancellations before you book.",
            "On board, listen to the safety briefing, especially the landing position, and follow the crew's instructions. If you have health concerns, mobility issues or are travelling with children, ask the operator about their own rules first."
          ]
        },
        {
          "heading": "Booking your balloon ride and getting to the take-off site",
          "paragraphs": [
            "We do not sell balloon flights: you book directly with the balloon operator of your choice, after comparing recent reviews and what each offer includes. Many operators include a pick-up from hotels in Marrakech, so check that point with them first.",
            "If pick-up is not included, if your riad is hard to reach, or if you prefer to travel as a private group, we can drive you to the meeting point and back by private taxi, from your hotel, your riad or straight from the airport. Send us the meeting point and time from your booking on WhatsApp, and we confirm the vehicle and the price before the ride."
          ]
        }
      ],
      "faq": [
        {
          "q": "Is a hot air balloon ride in Marrakech worth it?",
          "a": "For most visitors, yes. Seeing the plains, villages and Atlas mountains glow at sunrise from the silence of a basket is a unique experience. It means a very early start, so it suits travellers who do not mind setting the alarm."
        },
        {
          "q": "Is a hot air balloon in Marrakech safe?",
          "a": "Flights are run by specialised operators with trained pilots who decide whether it is safe to fly. Choose an operator with good recent reviews, ask about their licences and insurance, and follow the crew's briefing on board."
        },
        {
          "q": "Where do hot air balloons take off near Marrakech?",
          "a": "Launch sites are in the countryside outside the city, and the exact field depends on the operator and on the wind that morning. Your operator gives you the meeting point when you book."
        },
        {
          "q": "How much does a hot air balloon ride in Marrakech cost?",
          "a": "Prices vary between operators, seasons and what is included, such as breakfast or hotel pick-up. Compare offers and check the current price directly with the operator before booking."
        }
      ]
    },
    "fr": {
      "name": "Vol en montgolfière à Marrakech",
      "title": "Montgolfière Marrakech : vol au lever du soleil | AtlasTaxiTransfers",
      "description": "Montgolfière Marrakech : déroulé d'un vol au lever du soleil, tenue conseillée, météo et réservation. Pour rejoindre le site de décollage, taxi privé sur WhatsApp.",
      "h1": "Montgolfière à Marrakech : survoler les plaines au lever du jour",
      "intro": "Un vol en montgolfière à Marrakech est une façon inoubliable de commencer une journée au Maroc : on glisse en silence au-dessus des plaines, des palmeraies et des villages couleur de terre pendant que le soleil se lève derrière l'Atlas. Les vols sont organisés par des opérateurs spécialisés, depuis des sites de décollage situés dans la campagne autour de la ville. Voici comment se passe l'expérience et comment bien la préparer.",
      "sections": [
        {
          "heading": "Comment se passe un vol en montgolfière à Marrakech",
          "paragraphs": [
            "Tout commence avant l'aube. Vous retrouvez l'équipe sur le terrain de décollage et assistez au gonflage de l'immense ballon, d'abord avec des ventilateurs puis avec les brûleurs. Vous montez ensuite dans la nacelle avec les autres passagers et le pilote. Le décollage est d'une douceur étonnante : le sol s'éloigne presque sans qu'on s'en rende compte.",
            "Là-haut, seul le souffle du brûleur rompt le silence. On aperçoit des oueds à sec, des oliveraies, de petites fermes et des hameaux en pisé, et par temps clair la ligne de crêtes du Haut Atlas barre l'horizon. Beaucoup d'opérateurs proposent un petit-déjeuner marocain ou un thé à la menthe avant ou après le vol, mais le contenu des formules varie : lisez bien le descriptif."
          ]
        },
        {
          "heading": "Montgolfière Marrakech au lever du soleil : pourquoi si tôt ?",
          "paragraphs": [
            "Les montgolfières volent tôt le matin parce que l'air est calme et stable avant que le sol ne chauffe. C'est aussi le moment où la lumière est la plus douce : le vol au lever du soleil offre les plus belles couleurs et les meilleures photos. Certains opérateurs annoncent aussi des vols au coucher du soleil ; demandez-leur ce qu'ils proposent réellement.",
            "Prévoyez donc un réveil très matinal et un après-midi tranquille. Beaucoup de voyageurs réservent le vol le lendemain de leur arrivée, ou un jour sans longue excursion au programme."
          ]
        },
        {
          "heading": "Comment s'habiller pour un vol en montgolfière ?",
          "paragraphs": [
            "Les matinées dans la campagne autour de Marrakech peuvent être fraîches, même quand les après-midi sont chauds, et il fait souvent plus froid avant l'aube qu'on ne l'imagine. Habillez-vous en couches : un t-shirt, un pull chaud ou une polaire et une veste légère que vous enlèverez quand le soleil sera levé. Un chapeau ou une casquette est utile, car le brûleur chauffe le dessus de la tête.",
            "Portez des chaussures fermées et confortables : on marche dans les champs et on enjambe le bord de la nacelle."
          ]
        },
        {
          "heading": "Sécurité, météo et annulations",
          "paragraphs": [
            "La décision de voler appartient toujours au pilote et à l'opérateur, qui surveillent le vent et la météo. Si les conditions ne sont pas bonnes, le vol peut être retardé ou annulé au dernier moment, parfois une fois arrivé sur le site. Gardez de la souplesse dans votre programme et demandez à l'opérateur comment il gère les annulations avant de réserver.",
            "À bord, écoutez bien les consignes, notamment la position à prendre à l'atterrissage. En cas de souci de santé, de mobilité réduite ou si vous voyagez avec des enfants, renseignez-vous d'abord sur les règles de l'opérateur."
          ]
        },
        {
          "heading": "Réserver son vol et rejoindre le lieu de décollage",
          "paragraphs": [
            "Nous ne vendons pas de vols en montgolfière : vous réservez directement auprès de l'opérateur de votre choix, après avoir comparé les avis récents et le contenu des formules. De nombreux opérateurs incluent le transfert depuis les hôtels de Marrakech ; vérifiez d'abord ce point avec eux.",
            "Si le transfert n'est pas compris, si votre riad est difficile d'accès ou si vous préférez voyager en groupe privé, nous vous conduisons au point de rendez-vous et vous ramenons en taxi privé, depuis votre hôtel, votre riad ou directement depuis l'aéroport. Envoyez-nous sur WhatsApp le lieu et l'heure indiqués par l'opérateur : le véhicule et le prix sont confirmés avant la course."
          ]
        }
      ],
      "faq": [
        {
          "q": "Un vol en montgolfière à Marrakech, ça vaut le coup ?",
          "a": "Pour la plupart des voyageurs, oui. Voir les plaines, les villages et l'Atlas s'illuminer au lever du soleil, dans le silence de la nacelle, est une expérience à part."
        },
        {
          "q": "Quel est le prix d'un vol en montgolfière à Marrakech ?",
          "a": "Il varie selon l'opérateur, la saison et ce qui est inclus, comme le petit-déjeuner ou le transfert. Comparez les offres et vérifiez le tarif actuel directement auprès de l'opérateur."
        },
        {
          "q": "Où se trouve le lieu de décollage des montgolfières ?",
          "a": "Les sites de décollage sont dans la campagne, hors de la ville, et le terrain exact dépend de l'opérateur et du vent du jour. L'opérateur vous indique le point de rendez-vous lors de la réservation."
        },
        {
          "q": "Quels avis sur les vols en montgolfière à Marrakech ?",
          "a": "Les avis sont en général très positifs sur le paysage et l'ambiance au lever du jour. Lisez surtout les commentaires récents sur l'organisation, la ponctualité et la gestion des annulations avant de choisir un opérateur."
        }
      ]
    }
  },
  "oasiria": {
    "en": {
      "name": "Oasiria water park",
      "title": "Oasiria Water Park Marrakech: Family Day Out Tips | AtlasTaxiTransfers",
      "description": "Oasiria water park in Marrakech: pools, slides and gardens for a family day out, what to bring and how to plan it. Book a private taxi there and back on WhatsApp.",
      "h1": "Oasiria water park, Marrakech's big family splash",
      "intro": "Oasiria water park is the best-known aqua park in Marrakech, a large green site on the edge of the city with pools, slides and lawns shaded by palm trees. When the summer heat settles over the medina, it is where many local families and visitors go to cool off. Here is what to expect and how to plan a smooth day there.",
      "sections": [
        {
          "heading": "What is Oasiria water park?",
          "paragraphs": [
            "Oasiria is designed as a garden as much as a water park. Pools of different sizes, water slides and play areas are spread between lawns, palms and flowerbeds, so the setting feels more like a park than a concrete fun zone. There are thrill slides for teenagers and adults, calmer pools for swimming, and shallow areas where younger children can splash safely under their parents' eyes.",
            "Between two swims, families spread out on the grass or on loungers, and there are places to eat and drink on site. Many visitors say in their reviews that the gardens and the space are what make Oasiria pleasant."
          ]
        },
        {
          "heading": "Oasiria Marrakech with children",
          "paragraphs": [
            "Oasiria is above all a family day out. Little ones enjoy the shallow pools and play structures, while older children can spend hours going from one slide to the next. Keep a close eye on young swimmers, agree on a meeting point in case someone gets lost, and follow the lifeguards' instructions.",
            "If you are travelling with a baby or toddler, check with the park what facilities are available before you go, so you can pack accordingly."
          ]
        },
        {
          "heading": "Tips for your day at Oasiria",
          "paragraphs": [
            "Bring swimwear, towels, flip-flops, a hat, high-factor sunscreen and a bag for wet clothes. The Marrakech sun is strong, so take regular breaks in the shade and drink plenty of water. Arriving early in the day lets you pick a good spot on the lawn before the busiest hours.",
            "The park has its own rules on swimwear and on what you can bring inside. If you have a question, for example about a burkini or about food, check with Oasiria directly before your visit."
          ]
        },
        {
          "heading": "Oasiria tickets, prices and opening hours",
          "paragraphs": [
            "Ticket prices, opening hours and the season during which the park is open change from year to year, and some offers exist for children or for part of the day. The safest option is to check current conditions on Oasiria's official channels before you set off, especially outside the summer months."
          ]
        },
        {
          "heading": "Getting to Oasiria from your hotel or riad",
          "paragraphs": [
            "Oasiria lies outside the medina, so most visitors arrive by car. The easiest option is a private taxi from your hotel or riad in Marrakech, or even straight from the airport if you land on a hot day. Book on WhatsApp, tell us when you want to be picked up at the end of the day, and we confirm the vehicle and the price before the ride."
          ]
        }
      ],
      "faq": [
        {
          "q": "Is Oasiria water park worth it?",
          "a": "Yes, especially for families in the hot season. The mix of pools, slides and shady gardens makes it a relaxing break from sightseeing in the medina."
        },
        {
          "q": "Is Oasiria good for young children?",
          "a": "Yes, there are shallow pools and play areas for small children as well as bigger slides for older ones. Always keep young children in sight and follow the lifeguards' advice."
        },
        {
          "q": "What are Oasiria's opening hours and ticket prices?",
          "a": "They change with the season and from year to year, so check the current conditions with the park or on its official channels before you go."
        },
        {
          "q": "Can you wear a burkini at Oasiria?",
          "a": "Swimwear rules are set by the park and can change, so ask Oasiria directly before your visit."
        }
      ]
    },
    "fr": {
      "name": "Parc aquatique Oasiria",
      "title": "Oasiria Marrakech : le parc aquatique en famille | AtlasTaxiTransfers",
      "description": "Oasiria Marrakech, le parc aquatique aux portes de la ville : piscines, toboggans, jardins et conseils pour une journée en famille. Taxi privé aller-retour sur WhatsApp.",
      "h1": "Oasiria, le parc aquatique de Marrakech pour toute la famille",
      "intro": "Oasiria est le parc aquatique le plus connu de Marrakech, un grand domaine verdoyant aux portes de la ville avec piscines, toboggans et pelouses ombragées de palmiers. Quand la chaleur de l'été écrase la médina, c'est là que de nombreuses familles marocaines et de nombreux voyageurs viennent se rafraîchir. Voici ce qui vous attend et comment bien organiser votre journée.",
      "sections": [
        {
          "heading": "Oasiria, un parc aquatique dans un jardin",
          "paragraphs": [
            "Oasiria a été pensé autant comme un jardin que comme un parc aquatique. Les bassins de différentes tailles, les toboggans et les jeux d'eau sont répartis entre pelouses, palmiers et massifs fleuris : l'ambiance tient plus du parc que de la zone de loisirs en béton. On y trouve des toboggans à sensations pour les ados et les adultes, des bassins plus calmes pour nager et des zones peu profondes où les petits barbotent sous l'œil des parents.",
            "Entre deux baignades, on s'installe sur l'herbe ou sur un transat, et il y a de quoi manger et boire sur place. Dans leurs avis, beaucoup de visiteurs citent les jardins et l'espace comme le vrai point fort d'Oasiria."
          ]
        },
        {
          "heading": "Oasiria Marrakech avec des enfants",
          "paragraphs": [
            "Oasiria est avant tout une sortie en famille. Les plus petits profitent des bassins peu profonds et des jeux d'eau, tandis que les plus grands enchaînent les toboggans. Gardez un œil constant sur les jeunes nageurs, fixez un point de rendez-vous en cas de séparation et suivez les consignes des maîtres-nageurs.",
            "Si vous voyagez avec un bébé, renseignez-vous auprès du parc sur les équipements disponibles avant de partir, pour préparer votre sac en conséquence."
          ]
        },
        {
          "heading": "Nos conseils pour une journée à Oasiria",
          "paragraphs": [
            "Prévoyez maillots, serviettes, tongs, chapeau, crème solaire à indice élevé et un sac pour les affaires mouillées. Le soleil de Marrakech tape fort : faites des pauses à l'ombre et buvez régulièrement. Arriver tôt permet de choisir une bonne place sur la pelouse avant l'affluence.",
            "Le parc fixe ses propres règles sur les tenues de bain et sur ce que l'on peut apporter. Pour toute question, par exemple sur le burkini ou la nourriture, renseignez-vous directement auprès d'Oasiria avant votre venue."
          ]
        },
        {
          "heading": "Oasiria Marrakech : prix, horaires et ouverture",
          "paragraphs": [
            "Les tarifs, les horaires et la période d'ouverture du parc changent d'une année à l'autre, et il existe parfois des formules enfants ou demi-journée. Le plus sûr est de vérifier les conditions du moment sur les canaux officiels d'Oasiria avant de partir, surtout en dehors de l'été."
          ]
        },
        {
          "heading": "Aller à Oasiria depuis votre hôtel ou votre riad",
          "paragraphs": [
            "Oasiria se trouve hors de la médina, et la plupart des visiteurs y viennent en voiture. Le plus simple est un taxi privé depuis votre hôtel ou votre riad à Marrakech, ou même directement depuis l'aéroport si vous arrivez par une journée chaude. Réservez sur WhatsApp, indiquez-nous à quel moment vous voulez être récupérés en fin de journée : le véhicule et le prix sont confirmés avant la course."
          ]
        }
      ],
      "faq": [
        {
          "q": "Oasiria Marrakech, ça vaut le coup ?",
          "a": "Oui, surtout en famille pendant les fortes chaleurs. Le mélange de piscines, de toboggans et de jardins ombragés offre une vraie pause entre deux visites de la médina."
        },
        {
          "q": "Quels sont les prix et les horaires d'Oasiria ?",
          "a": "Ils changent selon la saison et d'une année à l'autre : vérifiez les conditions actuelles auprès du parc ou sur ses canaux officiels avant d'y aller."
        },
        {
          "q": "Oasiria est-il adapté aux jeunes enfants ?",
          "a": "Oui, il y a des bassins peu profonds et des jeux d'eau pour les petits, et de plus grands toboggans pour les aînés. Gardez toujours les enfants à portée de vue."
        },
        {
          "q": "Le burkini est-il accepté au parc aquatique Oasiria ?",
          "a": "Les règles sur les tenues de bain sont fixées par le parc et peuvent évoluer : posez la question directement à Oasiria avant votre visite."
        }
      ]
    }
  },
  "terres-amanar": {
    "en": {
      "name": "Terres d'Amanar adventure park",
      "title": "Terres d'Amanar Marrakech: Zip Lines & Adventure Park | AtlasTaxiTransfers",
      "description": "Terres d'Amanar, the adventure park in the Atlas foothills near Marrakech: zip lines, tree-top trails, horse rides and walks. Book a private taxi there on WhatsApp.",
      "h1": "Terres d'Amanar, an adventure park at the foot of the Atlas",
      "intro": "Terres d'Amanar is an outdoor adventure park in the foothills of the High Atlas, near the village of Tahannaout, on the way from Marrakech to the mountains. It mixes zip lines, tree-top courses, horse rides and walks in a wide natural setting of hills, trees and red earth. It is a popular day out for families and groups who want fresh air after the bustle of the medina.",
      "sections": [
        {
          "heading": "What is Terres d'Amanar?",
          "paragraphs": [
            "Terres d'Amanar is a large outdoor estate built around nature activities rather than rides or machines. The landscape is the main attraction: rolling hills, wooded slopes, Berber villages in the distance and, on clear days, the peaks of the Atlas behind them. The activities are spread across the site, so a visit usually combines a bit of adrenaline with time to walk and look around.",
            "Many visitors come for the day from Marrakech, often as a family or with friends, and pick the activities that suit their group."
          ]
        },
        {
          "heading": "Terres d'Amanar zip line and tree-top courses",
          "paragraphs": [
            "The zip lines are the best-known activity: you clip into a harness and fly above the trees and the valley, with wide views of the countryside. Tree-top adventure courses, with rope bridges, nets and platforms, offer a more gradual challenge, and some routes are designed for younger children.",
            "All these activities are supervised by the park's own staff, who explain the equipment and the rules before you start. Ask them which course suits your level and listen carefully to the briefing. Conditions of access, such as age or height, are set by the park, so check them before you plan the day with children."
          ]
        },
        {
          "heading": "Horse rides, walks and calmer activities",
          "paragraphs": [
            "Not everyone in a group wants to fly down a cable. Terres d'Amanar also offers horse rides and walks through the surrounding countryside, a gentler way to enjoy the hills, the trees and the views of the Atlas. Ask the park which activities are available on the day you plan to come, as the offer can change."
          ]
        },
        {
          "heading": "Tips for your visit to Terres d'Amanar",
          "paragraphs": [
            "Wear sports clothes and closed shoes with a good grip, tie back long hair and leave jewellery at the hotel. Bring a hat, sunscreen and water, plus a warm layer, as the air in the foothills can be cooler than in Marrakech, especially outside summer.",
            "Prices, opening hours and the need to book in advance change over time. Check them directly with Terres d'Amanar or on its official channels before you go, and ask whether you need to reserve a meal on site."
          ]
        },
        {
          "heading": "Getting to Terres d'Amanar from Marrakech",
          "paragraphs": [
            "The park is in the countryside south of Marrakech, so most visitors travel by car. The easiest way is a private taxi from your hotel or riad in Marrakech, or from the airport, with a return at the end of the day. Book on WhatsApp: we confirm the vehicle and the price before the ride, and you can combine the trip with a drive towards the Ourika valley or the Atlas villages."
          ]
        }
      ],
      "faq": [
        {
          "q": "Is Terres d'Amanar worth visiting?",
          "a": "Yes, if you enjoy outdoor activities and wide landscapes. It is a good change of scenery from the medina, and the mix of zip lines, walks and horse rides suits groups with different tastes."
        },
        {
          "q": "Is Terres d'Amanar suitable for children?",
          "a": "Yes, it is a popular family outing and some courses are designed for younger children. Access conditions for each activity are set by the park, so check them before you go."
        },
        {
          "q": "What are Terres d'Amanar prices?",
          "a": "Prices depend on the activities you choose and change over time. Check the current rates directly with the park or on its official channels."
        },
        {
          "q": "Where is Terres d'Amanar?",
          "a": "It is in the foothills of the High Atlas south of Marrakech, near the village of Tahannaout. The simplest way to get there is by car or private taxi from Marrakech."
        }
      ]
    },
    "fr": {
      "name": "Parc d'aventure Terres d'Amanar",
      "title": "Terres d'Amanar : tyrolienne et parc d'aventure | AtlasTaxiTransfers",
      "description": "Terres d'Amanar, le parc d'aventure au pied de l'Atlas près de Marrakech : tyroliennes, parcours dans les arbres, balades à cheval. Réservez un taxi privé sur WhatsApp.",
      "h1": "Terres d'Amanar, le parc d'aventure au pied de l'Atlas",
      "intro": "Terres d'Amanar est un parc d'aventure en pleine nature, sur les contreforts du Haut Atlas, près du village de Tahannaout, sur la route qui mène de Marrakech vers les montagnes. On y vient pour les tyroliennes, les parcours dans les arbres, les balades à cheval et les randonnées, dans un paysage de collines, d'arbres et de terre rouge. Une sortie très appréciée des familles et des groupes d'amis qui veulent respirer après l'agitation de la médina.",
      "sections": [
        {
          "heading": "Terres d'Amanar, c'est quoi ?",
          "paragraphs": [
            "Terres d'Amanar est un grand domaine en plein air, tourné vers les activités de nature plutôt que vers les manèges. Le paysage est la vraie vedette : collines, pentes boisées, villages berbères au loin et, par temps clair, les sommets de l'Atlas en arrière-plan. Les activités sont réparties sur tout le site, si bien qu'une visite mêle souvent un peu d'adrénaline et du temps pour marcher et contempler.",
            "La plupart des visiteurs viennent pour la journée depuis Marrakech, en famille ou entre amis, et choisissent les activités qui conviennent à leur groupe."
          ]
        },
        {
          "heading": "La tyrolienne de Terres d'Amanar et les parcours dans les arbres",
          "paragraphs": [
            "Les tyroliennes sont l'activité phare : harnaché, on file au-dessus des arbres et de la vallée avec une vue dégagée sur la campagne. Les parcours accrobranche, avec ponts de singe, filets et plateformes, offrent un défi plus progressif, et certains sont pensés pour les plus jeunes.",
            "Ces activités sont encadrées par l'équipe du parc, qui explique le matériel et les règles avant le départ. Demandez-lui quel parcours correspond à votre niveau et écoutez bien les consignes. Les conditions d'accès, comme l'âge ou la taille, sont fixées par le parc : vérifiez-les avant de prévoir la journée avec des enfants."
          ]
        },
        {
          "heading": "Balades à cheval, randonnées et activités plus calmes",
          "paragraphs": [
            "Tout le monde n'a pas envie de s'élancer sur un câble. Terres d'Amanar propose aussi des balades à cheval et des randonnées dans la campagne alentour, une façon plus douce de profiter des collines et des vues sur l'Atlas. Renseignez-vous sur les activités disponibles le jour de votre venue, car l'offre peut évoluer."
          ]
        },
        {
          "heading": "Nos conseils pour la visite",
          "paragraphs": [
            "Portez une tenue de sport et des chaussures fermées qui accrochent bien, attachez les cheveux longs et laissez les bijoux à l'hôtel. Emportez chapeau, crème solaire et eau, ainsi qu'une petite laine : l'air est souvent plus frais sur les contreforts qu'à Marrakech, surtout hors de l'été.",
            "Les prix, les horaires et la nécessité de réserver changent avec le temps. Vérifiez-les directement auprès de Terres d'Amanar ou sur ses canaux officiels avant de partir, et demandez s'il faut réserver le repas sur place."
          ]
        },
        {
          "heading": "Comment aller à Terres d'Amanar depuis Marrakech",
          "paragraphs": [
            "Le parc se trouve dans la campagne au sud de Marrakech, et l'on y va presque toujours en voiture. Le plus simple est un taxi privé depuis votre hôtel ou votre riad, ou depuis l'aéroport, avec retour en fin de journée. Réservez sur WhatsApp : le véhicule et le prix sont confirmés avant la course, et la sortie se combine bien avec la vallée de l'Ourika ou les villages de l'Atlas."
          ]
        }
      ],
      "faq": [
        {
          "q": "Terres d'Amanar, ça vaut le coup ?",
          "a": "Oui, si vous aimez le plein air et les grands paysages. C'est un vrai changement de décor après la médina, et le mélange de tyroliennes, de randonnées et de balades à cheval convient aux groupes aux envies variées."
        },
        {
          "q": "Quels sont les prix à Terres d'Amanar ?",
          "a": "Ils dépendent des activités choisies et évoluent avec le temps. Vérifiez les tarifs actuels directement auprès du parc ou sur ses canaux officiels."
        },
        {
          "q": "Terres d'Amanar convient-il aux enfants ?",
          "a": "Oui, c'est une sortie familiale appréciée et certains parcours sont pensés pour les plus jeunes. Les conditions d'accès à chaque activité sont fixées par le parc : renseignez-vous avant d'y aller."
        },
        {
          "q": "Où se trouve Terres d'Amanar ?",
          "a": "Sur les contreforts du Haut Atlas, au sud de Marrakech, près du village de Tahannaout. Le plus simple est d'y aller en voiture ou en taxi privé depuis Marrakech."
        }
      ]
    }
  },
  "marrakech-cooking-class": {
    "en": {
      "name": "Moroccan cooking class in Marrakech",
      "title": "Cooking Class Marrakech: Learn Moroccan Cuisine | AtlasTaxiTransfers",
      "description": "Cooking class Marrakech: learn tagine, salads, bread and mint tea with a local cook, in a riad or the countryside, plus tips to choose. Book a private taxi on WhatsApp.",
      "h1": "A Moroccan cooking class in Marrakech: tagine, spices and mint tea",
      "intro": "A cooking class in Marrakech is one of the most hands-on ways to understand Moroccan culture: you shop for spices, chop, stir and season, then sit down to eat what you made. Classes take place in riads of the medina, in family homes or on farms in the countryside around the city. Here is what to expect and how to choose the class that suits you.",
      "sections": [
        {
          "heading": "What you cook in a Moroccan cooking class",
          "paragraphs": [
            "Most classes are built around a tagine, the slow-cooked stew named after its conical clay pot, with chicken, lamb or vegetables, preserved lemon, olives or dried fruit. Around it you usually prepare a few Moroccan salads, cooked or raw, and sometimes bread or a simple dessert. Many classes end with a lesson on how to pour mint tea the Moroccan way.",
            "The real lesson is in the spices: cumin, paprika, ginger, turmeric, cinnamon and the famous ras el hanout blend. Your cook shows you how much to use and when to add them, which is the secret most people bring home."
          ]
        },
        {
          "heading": "From the market to the kitchen",
          "paragraphs": [
            "Many Marrakech cooking classes start with a walk through a local market or the spice stalls of the medina, where you learn to recognise herbs, spices and seasonal vegetables. It is a good way to see the souks with someone who knows them, before heading back to the kitchen to cook.",
            "The atmosphere varies: some classes are small and personal in a family home, others are held in a riad or a dedicated kitchen with several work stations."
          ]
        },
        {
          "heading": "Cooking class in a riad, a home or on a farm",
          "paragraphs": [
            "In the medina, classes are often held on a riad terrace or in a courtyard kitchen, easy to combine with a day of sightseeing. Other classes take place in a family home, which many travellers enjoy for the warm, informal welcome. Some are on farms or in country houses outside the city, where you may pick herbs and vegetables in the garden and cook in a quieter setting."
          ]
        },
        {
          "heading": "Tips to choose your cooking class",
          "paragraphs": [
            "Read recent reviews and check what the class includes: the market visit, the dishes, the group size and the meal at the end. Tell the host in advance about vegetarian or other dietary needs and allergies, and ask whether the class welcomes children if you are travelling as a family.",
            "Prices, times and availability change, so confirm everything directly with the host or cooking school when you book. Wear comfortable clothes you do not mind getting a little stained, and bring a notebook or your phone to take down the recipes."
          ]
        },
        {
          "heading": "Getting to your cooking class",
          "paragraphs": [
            "Classes in the medina are often within walking distance of central riads, but those on farms or outside the city need a car, and some hosts organise their own transport. If they do not, the easiest option is a private taxi from your hotel or riad in Marrakech, or from the airport. Book on WhatsApp with the address of the class: we confirm the vehicle and the price before the ride."
          ]
        }
      ],
      "faq": [
        {
          "q": "Is a cooking class in Marrakech worth it?",
          "a": "Yes, for most travellers it is a highlight. You learn real family recipes, understand the spices, and share a meal you cooked yourself."
        },
        {
          "q": "Are there vegetarian cooking classes in Marrakech?",
          "a": "Moroccan cuisine has many vegetable dishes, and many hosts can adapt the menu. Tell them about your diet when you book and confirm they can cater for it."
        },
        {
          "q": "Can children join a cooking class in Marrakech?",
          "a": "Many classes welcome families and children enjoy the market and the hands-on part. Ask the host before booking, as each class sets its own rules."
        },
        {
          "q": "How much does a cooking class in Marrakech cost?",
          "a": "It depends on the host, the setting, the group size and what is included. Compare offers and check the current price directly with the cooking school or host."
        }
      ]
    },
    "fr": {
      "name": "Cours de cuisine marocaine à Marrakech",
      "title": "Cours de cuisine Marrakech : tajine, épices et thé | AtlasTaxiTransfers",
      "description": "Cours de cuisine à Marrakech : tajine, salades, pain et thé à la menthe avec une cuisinière locale, en riad ou à la campagne, et nos conseils. Taxi privé sur WhatsApp.",
      "h1": "Un cours de cuisine marocaine à Marrakech : tajine, épices et thé à la menthe",
      "intro": "Un cours de cuisine à Marrakech est l'une des façons les plus concrètes de découvrir la culture marocaine : on choisit les épices, on épluche, on mijote, puis on s'attable pour déguster ce qu'on a préparé. Les cours se déroulent dans des riads de la médina, chez l'habitant ou dans des fermes à la campagne autour de la ville. Voici à quoi vous attendre et comment choisir le bon cours.",
      "sections": [
        {
          "heading": "Ce que l'on cuisine pendant un cours de cuisine marocaine",
          "paragraphs": [
            "La plupart des cours tournent autour du tajine, ce plat mijoté qui doit son nom à son plat en terre cuite au couvercle conique : poulet, agneau ou légumes, citron confit, olives ou fruits secs. On prépare en général quelques salades marocaines, cuites ou crues, et parfois le pain ou un dessert simple. Beaucoup de cours se terminent par l'art de servir le thé à la menthe.",
            "La vraie leçon, ce sont les épices : cumin, paprika, gingembre, curcuma, cannelle et le fameux mélange ras el hanout. La cuisinière montre les dosages et le bon moment pour les ajouter, le secret que la plupart des participants rapportent chez eux."
          ]
        },
        {
          "heading": "Du marché à la cuisine",
          "paragraphs": [
            "De nombreux cours de cuisine à Marrakech commencent par un passage au marché ou chez les marchands d'épices de la médina, pour apprendre à reconnaître herbes, épices et légumes de saison. C'est une belle façon de découvrir les souks avec quelqu'un qui les connaît, avant de passer aux fourneaux.",
            "L'ambiance varie : certains cours sont intimes, dans une maison de famille, d'autres ont lieu dans un riad ou une cuisine équipée de plusieurs postes de travail."
          ]
        },
        {
          "heading": "En riad, chez l'habitant ou à la ferme",
          "paragraphs": [
            "Dans la médina, les cours se tiennent souvent sur la terrasse d'un riad ou dans une cuisine donnant sur le patio, faciles à combiner avec une journée de visites. Le cours chez l'habitant séduit par son accueil chaleureux et simple. D'autres ont lieu dans des fermes ou des maisons de campagne hors de la ville : on y cueille parfois herbes et légumes au potager avant de cuisiner au calme."
          ]
        },
        {
          "heading": "Bien choisir son cours de cuisine",
          "paragraphs": [
            "Lisez les avis récents et vérifiez ce qui est compris : passage au marché, plats cuisinés, taille du groupe et repas final. Signalez à l'avance un régime végétarien, d'autres besoins alimentaires ou des allergies, et demandez si les enfants sont acceptés si vous voyagez en famille.",
            "Les prix, les horaires et les disponibilités évoluent : confirmez tout directement avec l'hôte ou l'école de cuisine lors de la réservation. Portez une tenue confortable qui ne craint pas les taches, et prenez de quoi noter les recettes."
          ]
        },
        {
          "heading": "Se rendre à son cours de cuisine",
          "paragraphs": [
            "Les cours de la médina sont souvent accessibles à pied depuis les riads du centre, mais ceux qui ont lieu à la ferme ou hors de la ville demandent une voiture, et certains hôtes organisent eux-mêmes le transport. Sinon, le plus simple est un taxi privé depuis votre hôtel ou votre riad à Marrakech, ou depuis l'aéroport. Réservez sur WhatsApp avec l'adresse du cours : le véhicule et le prix sont confirmés avant la course."
          ]
        }
      ],
      "faq": [
        {
          "q": "Un cours de cuisine à Marrakech, ça vaut le coup ?",
          "a": "Oui, c'est souvent l'un des meilleurs souvenirs du séjour. On apprend de vraies recettes familiales, on comprend les épices et on partage un repas préparé de ses mains."
        },
        {
          "q": "Peut-on faire un cours de cuisine à Marrakech avec des enfants ?",
          "a": "Beaucoup de cours accueillent les familles, et les enfants adorent le marché et la partie pratique. Posez la question à l'hôte avant de réserver, chaque cours fixant ses propres règles."
        },
        {
          "q": "Quel est le prix d'un cours de cuisine à Marrakech ?",
          "a": "Il dépend de l'hôte, du lieu, de la taille du groupe et de ce qui est inclus. Comparez les offres et vérifiez le tarif actuel directement auprès de l'école ou de l'hôte."
        },
        {
          "q": "Existe-t-il des cours de cuisine végétariens à Marrakech ?",
          "a": "La cuisine marocaine compte de nombreux plats de légumes, et beaucoup d'hôtes adaptent le menu. Précisez votre régime à la réservation et faites-le confirmer."
        }
      ]
    }
  },
  "marrakech-hammam": {
    "en": {
      "name": "Traditional hammam in Marrakech",
      "title": "Hammam Marrakech: Traditional Steam Bath Guide | AtlasTaxiTransfers",
      "description": "Hammam Marrakech: how a traditional steam bath and black-soap scrub work, local hammam or spa, what to wear and bring. Book a private taxi to your spa on WhatsApp.",
      "h1": "Traditional hammam in Marrakech: steam, black soap and scrub",
      "intro": "Going to a hammam in Marrakech is a ritual as much as a wash: a warm steam bath, black soap, a vigorous scrub with a rough glove and a long rinse that leaves your skin softer than it has ever been. You can try it in a neighbourhood hammam used by local families, or in the more comfortable hammam of a spa or riad. Here is how it works and how to prepare.",
      "sections": [
        {
          "heading": "What is a traditional Moroccan hammam?",
          "paragraphs": [
            "The hammam is a public steam bath, a place of hygiene and of social life that has existed in Moroccan towns for centuries, often next to the neighbourhood mosque, the bakery and the fountain. People come to wash thoroughly, relax in the heat and catch up with neighbours. Inside, a series of tiled or plastered rooms go from warm to hot, with water taps and buckets for rinsing.",
            "Men and women never bathe together in a traditional hammam: they use separate sections or come at different times of the day, depending on the place."
          ]
        },
        {
          "heading": "The hammam experience step by step",
          "paragraphs": [
            "First you sit in the warm and hot rooms to let the steam open your pores. Then comes savon beldi, the soft black soap made from olives, spread over the skin and left to work for a moment. After that, the scrub: with a kessa, a rough exfoliating glove, the attendant or you yourself rub away dead skin, often in surprising quantity.",
            "Many hammams follow with a clay wrap of ghassoul, a Moroccan mineral clay, sometimes with rose water or argan oil, before a final rinse with buckets of warm water. In a spa, the ritual often continues with a massage and a rest with mint tea."
          ]
        },
        {
          "heading": "Neighbourhood hammam or spa hammam?",
          "paragraphs": [
            "A neighbourhood hammam in the medina is the most authentic option: simple, lively and used by local residents. You bring your own things, follow what others do and can ask for an attendant to scrub you. It is a real slice of daily life, but it is basic and you may need a little confidence the first time.",
            "A spa or riad hammam offers the same ritual in a calmer, more private setting, with towels, products and often a massage included. Some offer treatments for couples in a private room. It is the easiest choice for a first experience."
          ]
        },
        {
          "heading": "What to wear and bring to a hammam in Marrakech",
          "paragraphs": [
            "In a local hammam, people usually keep their underwear bottoms on; women may also keep a top or a swimsuit, and men usually wear shorts or swim trunks. Bring flip-flops, a towel, a change of clothes, black soap and a kessa glove if you have them; you can often buy them nearby. Spas usually provide everything, including disposable underwear, but ask when you book.",
            "Drink water before and after, as the heat is intense. If you are pregnant or have heart or blood pressure concerns, ask a doctor before trying a hot steam bath. Prices and times vary between places, so check them directly with the hammam or spa."
          ]
        },
        {
          "heading": "Getting to your hammam or spa",
          "paragraphs": [
            "Neighbourhood hammams are found all over the medina, often within walking distance of your riad. Many spas, however, are in Guéliz, the Hivernage or the Palmeraie, where a car is handy. The easiest option is a private taxi from your hotel or riad, or straight from the airport after a long flight. Book on WhatsApp with the address: we confirm the vehicle and the price before the ride."
          ]
        }
      ],
      "faq": [
        {
          "q": "What should I wear in a hammam in Marrakech?",
          "a": "In a local hammam, keep your underwear bottoms or swimwear on, and bring flip-flops and a towel. In a spa, ask what is provided; disposable underwear is often given."
        },
        {
          "q": "Is a traditional hammam in Marrakech mixed?",
          "a": "Traditional hammams separate men and women, with separate sections or different times. Some spas offer private rooms where couples can share the ritual."
        },
        {
          "q": "How much does a hammam cost in Marrakech?",
          "a": "It depends a lot on the place: a neighbourhood hammam is very simple, while a spa ritual with massage costs more. Check the current price directly with the hammam or spa."
        },
        {
          "q": "Is the hammam scrub painful?",
          "a": "The kessa scrub is vigorous but should not hurt. If it feels too strong, tell the attendant to go more gently."
        }
      ]
    },
    "fr": {
      "name": "Hammam traditionnel à Marrakech",
      "title": "Hammam traditionnel Marrakech : rituel et conseils | AtlasTaxiTransfers",
      "description": "Hammam traditionnel à Marrakech : déroulé du rituel au savon noir et au gommage, hammam de quartier ou spa, tenue et affaires à prévoir. Taxi privé sur WhatsApp.",
      "h1": "Le hammam traditionnel à Marrakech : vapeur, savon noir et gommage",
      "intro": "Aller au hammam à Marrakech, c'est un rituel autant qu'une toilette : la chaleur de la vapeur, le savon noir, un gommage énergique au gant et un long rinçage qui laisse la peau plus douce que jamais. On peut le vivre dans un hammam de quartier fréquenté par les familles, ou dans le hammam plus confortable d'un spa ou d'un riad. Voici comment cela se passe et comment s'y préparer.",
      "sections": [
        {
          "heading": "Le hammam traditionnel marocain, un lieu de vie",
          "paragraphs": [
            "Le hammam est un bain de vapeur public, lieu d'hygiène et de sociabilité présent depuis des siècles dans les villes marocaines, souvent près de la mosquée, du four à pain et de la fontaine du quartier. On y vient pour se laver à fond, se détendre dans la chaleur et prendre des nouvelles des voisins. À l'intérieur, plusieurs salles carrelées ou enduites vont de la tiède à la chaude, avec robinets et seaux pour se rincer.",
            "Dans un hammam traditionnel, hommes et femmes ne se baignent jamais ensemble : selon l'établissement, ils disposent de salles séparées ou viennent à des moments différents de la journée."
          ]
        },
        {
          "heading": "Le rituel du hammam, étape par étape",
          "paragraphs": [
            "On commence par s'installer dans les salles tiède et chaude pour laisser la vapeur ouvrir les pores. Vient ensuite le savon beldi, ce savon noir à base d'olive, étalé sur la peau et laissé poser un moment. Puis le gommage : avec le kessa, un gant rugueux, la préposée ou le préposé, ou vous-même, fait partir les peaux mortes, souvent en quantité étonnante.",
            "Beaucoup de hammams enchaînent avec un enveloppement de ghassoul, une argile minérale marocaine, parfois avec de l'eau de rose ou de l'huile d'argan, avant le rinçage final à grands seaux d'eau tiède. Au spa, le rituel se prolonge souvent par un massage et un moment de repos avec un thé à la menthe."
          ]
        },
        {
          "heading": "Hammam de quartier ou hammam de spa ?",
          "paragraphs": [
            "Le hammam de quartier de la médina est l'option la plus authentique : simple, animé, fréquenté par les habitants. On apporte ses affaires, on fait comme les autres et on peut demander à être gommé par un employé. C'est une vraie tranche de vie, mais l'endroit est rudimentaire et il faut un peu d'aplomb la première fois.",
            "Le hammam d'un spa ou d'un riad offre le même rituel dans un cadre plus calme et plus intime, avec serviettes, produits et souvent massage compris. Certains proposent des soins en duo dans une salle privée. C'est le choix le plus facile pour une première fois."
          ]
        },
        {
          "heading": "Comment s'habiller au hammam au Maroc ?",
          "paragraphs": [
            "Au hammam de quartier, on garde en général le bas de ses sous-vêtements ; les femmes peuvent aussi garder un haut ou un maillot, les hommes portent souvent un short ou un maillot de bain. Prenez des tongs, une serviette, des vêtements de rechange, et si vous en avez, du savon noir et un gant kessa ; on en trouve souvent à côté. Les spas fournissent en général tout le nécessaire, y compris des sous-vêtements jetables, mais demandez-le à la réservation.",
            "Buvez de l'eau avant et après, car la chaleur est intense. En cas de grossesse, de problème cardiaque ou de tension, demandez l'avis d'un médecin avant un bain de vapeur. Les prix et les horaires varient d'un endroit à l'autre : vérifiez-les directement auprès du hammam ou du spa."
          ]
        },
        {
          "heading": "Se rendre à son hammam ou à son spa",
          "paragraphs": [
            "On trouve des hammams de quartier partout dans la médina, souvent à quelques pas de votre riad. Beaucoup de spas se trouvent en revanche à Guéliz, dans l'Hivernage ou dans la Palmeraie, où une voiture est bien pratique. Le plus simple est un taxi privé depuis votre hôtel ou votre riad, ou directement depuis l'aéroport après un long vol. Réservez sur WhatsApp avec l'adresse : le véhicule et le prix sont confirmés avant la course."
          ]
        }
      ],
      "faq": [
        {
          "q": "Comment s'habiller dans un hammam au Maroc ?",
          "a": "Au hammam de quartier, gardez le bas de vos sous-vêtements ou un maillot, et prenez tongs et serviette. Au spa, demandez ce qui est fourni : des sous-vêtements jetables sont souvent prévus."
        },
        {
          "q": "Le hammam traditionnel à Marrakech est-il mixte ?",
          "a": "Non, les hammams traditionnels séparent hommes et femmes, par des salles distinctes ou des horaires différents. Certains spas proposent des salles privées où un couple peut partager le rituel."
        },
        {
          "q": "Quel est le prix d'un hammam à Marrakech ?",
          "a": "Il varie beaucoup : un hammam de quartier reste très simple, alors qu'un rituel en spa avec massage coûte plus cher. Vérifiez le tarif actuel directement auprès du hammam ou du spa."
        },
        {
          "q": "Le gommage au hammam fait-il mal ?",
          "a": "Le gommage au kessa est énergique mais ne doit pas faire mal. S'il est trop fort, demandez simplement d'y aller plus doucement."
        }
      ]
    }
  },
  "chez-ali": {
    "en": {
      "name": "Chez Ali fantasia show",
      "title": "Chez Ali Marrakech: Fantasia Dinner Show Guide | AtlasTaxiTransfers",
      "description": "Chez Ali Marrakech: the fantasia dinner show near the Palmeraie, with horse riders, folk music and a Moroccan dinner. Book a private taxi there and back on WhatsApp.",
      "h1": "Chez Ali, the fantasia dinner show of Marrakech",
      "intro": "Chez Ali is the best-known fantasia dinner show in Marrakech, a large venue near the Palmeraie where an evening mixes folk music, a Moroccan dinner under tents and a charge of horse riders firing their rifles in the arena. It is a big, festive and frankly touristy night out, much loved by families and groups. Here is what to expect and how to plan your evening.",
      "sections": [
        {
          "heading": "What is the fantasia?",
          "paragraphs": [
            "The fantasia, known in Morocco as tbourida, is a traditional equestrian performance. A line of riders in traditional dress gallops side by side across an open ground and, at the signal of their leader, fires their old powder rifles at the same instant. The aim is perfect unity: a single shot and a single cloud of smoke. Tbourida is recognised by UNESCO as part of the intangible cultural heritage of humanity.",
            "Fantasias are performed at country festivals and celebrations across Morocco, and Chez Ali brings a version of this show to visitors in Marrakech."
          ]
        },
        {
          "heading": "A night at Chez Ali: dinner, music and horses",
          "paragraphs": [
            "The evening at Chez Ali usually begins as you walk through the gates, past musicians and folk groups in regional costumes who welcome guests with drums, songs and dances. Dinner is served in large Moroccan tents, with traditional dishes shared at the table while performers move from tent to tent.",
            "The highlight comes later in the arena, lit up at night, where riders perform the fantasia charge, along with other equestrian displays and shows. The programme can change, so ask what is included when you book."
          ]
        },
        {
          "heading": "Chez Ali reviews: who is it for?",
          "paragraphs": [
            "Reviews of Chez Ali are mixed and depend on what you expect. Families with children, first-time visitors and groups usually enjoy the spectacle, the horses and the festive mood. Travellers looking for a quiet, authentic dinner or refined cuisine may find it crowded and commercial. Read recent reviews to see what the evening is like today."
          ]
        },
        {
          "heading": "Tips for your Chez Ali evening",
          "paragraphs": [
            "Bring a warm layer, as evenings in the Palmeraie area can be cool, especially outside summer. Sit close to the arena if you want the best view of the riders, and keep children back from the barriers. Ask before photographing performers.",
            "Prices, booking conditions, menus and show days are set by the venue and change over time. Check that the show is currently running and book directly with Chez Ali or through an agency before you go. Some offers include transport from hotels, so check that point first."
          ]
        },
        {
          "heading": "Getting to Chez Ali from Marrakech",
          "paragraphs": [
            "Chez Ali lies near the Palmeraie, outside the medina, and the show ends at night, so most guests come by car. If transport is not included in your booking, a private taxi is the simplest option, from your hotel or riad, or even straight from the airport. Book on WhatsApp, tell us when the evening ends, and we confirm the vehicle and the price before the ride."
          ]
        }
      ],
      "faq": [
        {
          "q": "Is Chez Ali Marrakech worth it?",
          "a": "It depends on your taste. Families and groups usually love the horses, music and festive atmosphere, while travellers seeking a quiet, authentic dinner may find it too touristy."
        },
        {
          "q": "What is the Chez Ali fantasia show?",
          "a": "It is an evening show with folk music and dance, a Moroccan dinner in tents and a fantasia, the traditional charge of horse riders who fire their rifles together in the arena."
        },
        {
          "q": "How much is Chez Ali Marrakech?",
          "a": "Prices depend on the offer and change over time. Check the current price directly with Chez Ali or with the agency you book through."
        },
        {
          "q": "Where is Chez Ali in Marrakech?",
          "a": "Chez Ali is near the Palmeraie, outside the medina. The easiest way to get there and back at night is by car or private taxi."
        }
      ]
    },
    "fr": {
      "name": "Spectacle fantasia Chez Ali",
      "title": "Chez Ali Marrakech : dîner-spectacle fantasia | AtlasTaxiTransfers",
      "description": "Chez Ali Marrakech, le dîner-spectacle fantasia près de la Palmeraie : cavaliers, musiques populaires et repas marocain. Réservez un taxi privé aller-retour sur WhatsApp.",
      "h1": "Chez Ali, le dîner-spectacle fantasia de Marrakech",
      "intro": "Chez Ali est le dîner-spectacle fantasia le plus connu de Marrakech : un vaste lieu près de la Palmeraie où la soirée mêle musiques populaires, dîner marocain sous les tentes et charge de cavaliers faisant parler la poudre dans l'arène. Une soirée festive et franchement touristique, très appréciée des familles et des groupes. Voici à quoi vous attendre et comment l'organiser.",
      "sections": [
        {
          "heading": "La fantasia, une tradition équestre marocaine",
          "paragraphs": [
            "La fantasia, appelée tbourida au Maroc, est un art équestre traditionnel. Une ligne de cavaliers en tenue traditionnelle s'élance au galop côte à côte et, au signal du chef de troupe, tire au même instant avec de vieux fusils à poudre. Tout l'art consiste à n'entendre qu'une seule détonation et à ne voir qu'un seul nuage de fumée. La tbourida est inscrite par l'UNESCO au patrimoine culturel immatériel de l'humanité.",
            "On assiste à des fantasias lors des moussems et des fêtes à travers tout le Maroc ; Chez Ali en propose une version aux visiteurs de Marrakech."
          ]
        },
        {
          "heading": "Une soirée Chez Ali : dîner, musique et chevaux",
          "paragraphs": [
            "La soirée commence en général dès l'entrée, où musiciens et troupes folkloriques en costumes régionaux accueillent les invités avec tambours, chants et danses. Le dîner est servi sous de grandes tentes marocaines, avec des plats traditionnels partagés à table pendant que les artistes passent d'une tente à l'autre.",
            "Le moment fort arrive ensuite dans l'arène illuminée, avec la charge de la fantasia et d'autres numéros équestres et spectacles. Le programme peut évoluer : demandez ce qui est prévu au moment de réserver."
          ]
        },
        {
          "heading": "Chez Ali Marrakech : les avis",
          "paragraphs": [
            "Les avis sur Chez Ali sont partagés et dépendent de vos attentes. Les familles avec enfants, ceux qui découvrent le Maroc et les groupes apprécient en général le spectacle, les chevaux et l'ambiance de fête. Ceux qui cherchent un dîner calme et authentique ou une cuisine raffinée peuvent trouver l'endroit bondé et commercial. Lisez les avis récents pour savoir à quoi ressemble la soirée aujourd'hui."
          ]
        },
        {
          "heading": "Nos conseils pour la soirée",
          "paragraphs": [
            "Prévoyez une petite laine : les soirées peuvent être fraîches du côté de la Palmeraie, surtout hors de l'été. Placez-vous près de l'arène pour bien voir les cavaliers et gardez les enfants à distance des barrières. Demandez avant de photographier les artistes.",
            "Les prix, les conditions de réservation, le menu et les jours de spectacle sont fixés par l'établissement et évoluent. Vérifiez que le spectacle a bien lieu en ce moment et réservez directement auprès de Chez Ali ou d'une agence avant d'y aller. Certaines formules incluent le transfert depuis les hôtels : vérifiez d'abord ce point."
          ]
        },
        {
          "heading": "Comment aller Chez Ali depuis Marrakech",
          "paragraphs": [
            "Chez Ali se trouve près de la Palmeraie, hors de la médina, et le spectacle se termine de nuit : la plupart des invités viennent en voiture. Si le transport n'est pas compris dans votre réservation, le taxi privé est la solution la plus simple, depuis votre hôtel ou votre riad, voire directement depuis l'aéroport. Réservez sur WhatsApp en nous indiquant l'heure de fin de soirée : le véhicule et le prix sont confirmés avant la course."
          ]
        }
      ],
      "faq": [
        {
          "q": "Chez Ali Marrakech, ça vaut le coup ?",
          "a": "Tout dépend de vos goûts. Les familles et les groupes adorent les chevaux, la musique et l'ambiance de fête, tandis que les amateurs de dîners calmes et authentiques le trouveront peut-être trop touristique."
        },
        {
          "q": "Quel est le prix de la soirée Chez Ali ?",
          "a": "Il dépend de la formule et évolue avec le temps. Vérifiez le tarif actuel directement auprès de Chez Ali ou de l'agence par laquelle vous réservez."
        },
        {
          "q": "Que voit-on pendant le spectacle fantasia Chez Ali ?",
          "a": "Des musiques et danses populaires, un dîner marocain sous les tentes, puis la fantasia : la charge de cavaliers qui tirent ensemble au fusil à poudre dans l'arène."
        },
        {
          "q": "Où se trouve Chez Ali à Marrakech ?",
          "a": "Près de la Palmeraie, hors de la médina. Le plus simple pour l'aller-retour de nuit est la voiture ou le taxi privé."
        }
      ]
    }
  },
  "dakhla-kitesurf": {
    "en": {
      "name": "Kitesurfing in Dakhla",
      "title": "Dakhla Kitesurfing: Camps, Lessons and Season Tips | AtlasTaxiTransfers",
      "description": "Dakhla kitesurfing: how kite camps and lessons work on the lagoon, when to go and what to pack for your kite trip. Ask us on WhatsApp for taxis from our bases.",
      "h1": "Dakhla kitesurfing: planning your kite trip to the lagoon",
      "intro": "Dakhla kitesurfing has a reputation that reaches far beyond Morocco: flat water, steady wind and a huge lagoon framed by desert. Whether you dream of your first lessons or of a week of riding, this guide explains how a kite trip to Dakhla usually works, from choosing a camp or a school to packing the right gear. We do not sell lessons or stays ourselves: you book them directly with the camp or school you choose.",
      "sections": [
        {
          "heading": "Kitesurf Dakhla, Morocco: why the lagoon is so famous",
          "paragraphs": [
            "Dakhla sits on a long, narrow peninsula in the far south of Morocco. On its inland side the peninsula closes off a vast, shallow lagoon, sheltered from the big Atlantic swell. The result is a huge playground of flat or lightly choppy water, with plenty of space for everyone, even when many kites are out.",
            "The wind is the other half of the story. A steady breeze blows along this coast for much of the year, and the open desert around the lagoon leaves few obstacles to break it. Add turquoise water, sandbanks and dunes on the horizon, and you understand why riders from all over the world put Dakhla on their list."
          ]
        },
        {
          "heading": "Dakhla kitesurf camps and kitesurfing schools",
          "paragraphs": [
            "Many kite travellers stay on the shore of the lagoon. A typical Dakhla kitesurf camp combines rooms or bungalows, meals, a place to store and dry your gear, equipment rental and lessons, so you can walk from your bed to the water. Others prefer to stay in the town of Dakhla and join a kitesurfing school for the day.",
            "When you compare options, look at the levels they teach, the languages spoken by the instructors, the quality of the rental equipment and how sessions on the water are supervised. Prices, packages and availability vary from one camp to another and with the season, so ask the camp or school directly before you book."
          ]
        },
        {
          "heading": "Dakhla kitesurf lessons for beginners",
          "paragraphs": [
            "The lagoon is often described as one of the friendliest places to learn. In many areas the water is shallow enough to stand, which makes it much easier to relaunch the kite, recover the board and try again without getting tired too quickly.",
            "Lessons usually follow the same progression: kite control on the beach, then body dragging in the water, then the first attempts on the board. Most beginners need several sessions spread over a few days before they ride on their own, so plan a stay long enough to enjoy the progress. Always follow your instructor's advice about the conditions of the day."
          ]
        },
        {
          "heading": "Dakhla kitesurfing season: when to go",
          "paragraphs": [
            "There is wind in Dakhla for a large part of the year, which is why kiters come in every season. Its strength still changes from one period to another and from one day to the next, so check long-term wind statistics and the forecast before choosing your dates, and ask the camp what conditions they usually see at that time of year.",
            "The climate is mild, without the extreme heat of the inland Sahara, but the water is fresher than many visitors expect because of the Atlantic currents. Most riders wear a wetsuit, and a windproof layer is welcome on the shore between sessions."
          ]
        },
        {
          "heading": "What to pack for a kite trip to Dakhla",
          "paragraphs": [
            "Bring a wetsuit suited to the season, a lycra top, high-protection sunscreen, a hat and sunglasses with a strap. If you travel with your own kite, board and harness, check the airline's rules for sports equipment before you fly; if not, renting on site saves a lot of luggage."
          ]
        },
        {
          "heading": "Getting to Dakhla for your kitesurf trip",
          "paragraphs": [
            "Dakhla is very far from the rest of Morocco's main cities, so most travellers fly into Dakhla airport, often with a connection in Casablanca. We do not have a base in Dakhla. If your trip starts or ends elsewhere in Morocco, we can drive you by private taxi from our bases in Casablanca, Agadir, Marrakech, Rabat, Tangier or Fès, for example between your hotel and the airport; for transport on the Dakhla side, ask your camp or hotel."
          ]
        }
      ],
      "faq": [
        {
          "q": "Is Dakhla good for beginner kitesurfers?",
          "a": "Yes, it is one of the most popular places to learn. The lagoon offers flat, often shallow water and a lot of space. Take lessons with a qualified school and follow the instructor's advice on the conditions of the day."
        },
        {
          "q": "What is the best time to kitesurf in Dakhla?",
          "a": "Kiters come all year round, but wind strength varies with the season. Check wind statistics for your dates and ask the camp or school what conditions they usually have at that time."
        },
        {
          "q": "Can I rent kitesurf equipment in Dakhla?",
          "a": "Most camps and schools rent kites, boards and harnesses. Check the equipment, sizes and conditions directly with them before your trip."
        },
        {
          "q": "How much does kitesurfing in Dakhla cost?",
          "a": "It depends on the camp, the package, the number of lessons and the season. Prices change often, so ask the camp or school for a current quote."
        }
      ]
    },
    "fr": {
      "name": "Kitesurf à Dakhla",
      "title": "Kitesurf Dakhla : stage, cours et meilleure période | AtlasTaxiTransfers",
      "description": "Kitesurf Dakhla : comment se passent stages et cours sur la lagune, la meilleure période et quoi emporter. Taxis depuis nos bases au Maroc : écrivez-nous sur WhatsApp.",
      "h1": "Kitesurf à Dakhla : préparer son séjour kite sur la lagune",
      "intro": "Le kitesurf à Dakhla fait rêver bien au-delà du Maroc : une eau plate, un vent régulier et une immense lagune bordée de désert. Que vous visiez une première initiation ou une semaine de navigation, ce guide explique comment s'organise un séjour kite à Dakhla, du choix du camp ou de l'école jusqu'au sac à préparer. Nous ne vendons ni cours ni séjours : vous les réservez directement auprès du camp ou de l'école de votre choix.",
      "sections": [
        {
          "heading": "Spot de kitesurf à Dakhla : pourquoi la lagune est si réputée",
          "paragraphs": [
            "Dakhla occupe une longue presqu'île étroite, tout au sud du Maroc. Côté terre, cette presqu'île referme une vaste lagune peu profonde, à l'abri de la grande houle atlantique. On y trouve un terrain de jeu immense, à l'eau plate ou légèrement clapoteuse, où chacun a de la place même quand les voiles sont nombreuses.",
            "L'autre secret, c'est le vent. Une brise régulière souffle sur cette côte une grande partie de l'année, et le désert alentour ne lui oppose presque aucun obstacle. Ajoutez l'eau turquoise, les bancs de sable et les dunes à l'horizon : on comprend pourquoi les riders du monde entier inscrivent Dakhla sur leur liste."
          ]
        },
        {
          "heading": "Stage de kitesurf à Dakhla : camps et écoles",
          "paragraphs": [
            "Beaucoup de kitesurfeurs logent dans un camp installé au bord de la lagune. Un camp de kitesurf à Dakhla réunit en général hébergement, repas, local pour ranger et sécher le matériel, location et cours : on passe de sa chambre à l'eau à pied. D'autres préfèrent dormir en ville et rejoindre une école de kitesurf pour la journée.",
            "Pour comparer, regardez les niveaux enseignés, les langues parlées par les moniteurs, l'état du matériel de location et la façon dont les sessions sont encadrées sur l'eau. Les tarifs, les formules tout compris et les disponibilités varient selon les camps et la saison : renseignez-vous directement auprès d'eux avant de réserver."
          ]
        },
        {
          "heading": "Cours de kitesurf à Dakhla pour débutants",
          "paragraphs": [
            "La lagune passe pour l'un des endroits les plus accueillants pour apprendre. Sur de grandes zones, on a pied, ce qui facilite énormément la relance de l'aile et la récupération de la planche, sans s'épuiser à chaque chute.",
            "L'initiation suit presque toujours la même progression : pilotage de l'aile sur la plage, puis nage tractée dans l'eau, puis premiers essais sur la planche. La plupart des débutants ont besoin de plusieurs séances réparties sur quelques jours avant de naviguer seuls : prévoyez un séjour assez long pour profiter de vos progrès, et suivez toujours les consignes du moniteur sur les conditions du jour."
          ]
        },
        {
          "heading": "Meilleure période pour le kitesurf à Dakhla",
          "paragraphs": [
            "Le vent souffle à Dakhla une bonne partie de l'année, et l'on y vient en toute saison. Sa force change pourtant d'une période à l'autre et d'un jour à l'autre : consultez les statistiques de vent et les prévisions avant de fixer vos dates, et demandez au camp quelles conditions il observe habituellement à cette époque.",
            "Le climat reste doux, loin de la chaleur écrasante du Sahara intérieur, mais l'eau est plus fraîche qu'on ne l'imagine à cause des courants atlantiques. La plupart des riders portent une combinaison, et une couche coupe-vent est bienvenue sur la plage entre deux sessions."
          ]
        },
        {
          "heading": "Que mettre dans son sac pour un séjour kite ?",
          "paragraphs": [
            "Emportez une combinaison adaptée à la saison, un lycra, une crème solaire haute protection, un chapeau et des lunettes de soleil avec cordon. Si vous voyagez avec votre aile, votre planche et votre harnais, vérifiez les règles de la compagnie aérienne pour le matériel de sport ; sinon, la location sur place vous évite bien des bagages."
          ]
        },
        {
          "heading": "Comment rejoindre Dakhla pour un stage de kite ?",
          "paragraphs": [
            "Dakhla est très éloignée des grandes villes du pays : la plupart des voyageurs arrivent en avion à l'aéroport de Dakhla, souvent avec une correspondance à Casablanca. Nous n'avons pas de base à Dakhla. Si votre voyage commence ou se termine ailleurs au Maroc, nous pouvons vous conduire en taxi privé depuis nos bases de Casablanca, Agadir, Marrakech, Rabat, Tanger ou Fès, par exemple entre votre hôtel et l'aéroport ; pour les trajets sur place à Dakhla, renseignez-vous auprès de votre camp ou de votre hôtel."
          ]
        }
      ],
      "faq": [
        {
          "q": "Dakhla est-elle adaptée aux débutants en kitesurf ?",
          "a": "Oui, c'est l'un des spots les plus prisés pour apprendre. La lagune offre une eau plate, souvent peu profonde, et beaucoup d'espace. Prenez des cours dans une école qualifiée et suivez les conseils du moniteur selon les conditions du jour."
        },
        {
          "q": "Quelle est la meilleure période pour faire du kitesurf à Dakhla ?",
          "a": "On y navigue toute l'année, mais la force du vent varie selon la saison. Consultez les statistiques de vent pour vos dates et demandez au camp ou à l'école quelles conditions ils ont habituellement à cette période."
        },
        {
          "q": "Peut-on louer du matériel de kitesurf à Dakhla ?",
          "a": "La plupart des camps et des écoles louent ailes, planches et harnais. Vérifiez le matériel, les tailles et les conditions directement avec eux avant le départ."
        },
        {
          "q": "Quel est le prix d'un stage de kitesurf à Dakhla ?",
          "a": "Il dépend du camp, de la formule, du nombre de cours et de la saison. Les tarifs changent souvent : demandez un devis à jour au camp ou à l'école."
        }
      ]
    }
  },
  "sindibad-park": {
    "en": {
      "name": "Sindibad Park",
      "title": "Sindibad Park Casablanca: Rides, Zoo and Family Tips | AtlasTaxiTransfers",
      "description": "Sindibad Park Casablanca: a theme park in a seaside forest with rides for all ages and an animal park, plus tips for a family day out. Book a private taxi on WhatsApp.",
      "h1": "Sindibad Park Casablanca, a family day out by the ocean",
      "intro": "Sindibad Park in Casablanca is a theme park set in a green, wooded area on the western side of the city, close to the Ain Diab coast. It combines rides for every age with an animal park, which makes it one of the classic family outings in Casablanca. Here is what to expect and how to plan a relaxed day there.",
      "sections": [
        {
          "heading": "What is Sindibad Park in Casablanca?",
          "paragraphs": [
            "The park takes its name from Sindibad, the Arabic name of Sinbad the Sailor, the hero of voyages told in the Thousand and One Nights. The name is familiar to generations of Casablanca families, and for many children it simply means a day of rides and fun.",
            "What makes Sindibad different from a fairground is its setting. Paths run under the trees of a forest near the ocean, so the day mixes rides, animals and walks in the shade."
          ]
        },
        {
          "heading": "Sindibad theme park: rides for all ages",
          "paragraphs": [
            "The rides are spread through the park and cover every age group: gentle attractions for toddlers and young children, family rides that parents and kids enjoy together, and faster rides for teenagers and adults looking for thrills.",
            "As in any theme park, some rides have height or age rules for safety. Check them on the signs at each ride or with the park staff, and plan the day around what your children can actually ride so nobody is disappointed."
          ]
        },
        {
          "heading": "The Sindibad zoo and animal park",
          "paragraphs": [
            "Next to the rides, Sindibad has an animal park where families walk from one enclosure to the next. For younger children it is often the highlight of the day, and it gives everyone a calmer moment between two rides. Information panels help you learn a little about the animals you see.",
            "Take your time on this part of the visit. Animals are often more active in the cooler hours, so a morning visit to the zoo and an afternoon on the rides is a good way to organise the day."
          ]
        },
        {
          "heading": "Tips for visiting Sindibad Casablanca",
          "paragraphs": [
            "School holidays and public holidays are the busiest times, so arrive early if you want to enjoy the rides with fewer queues. Bring hats, sunscreen and water, and wear comfortable shoes: you will walk a lot between the rides and the animal park.",
            "Ticket prices, ticket formulas and opening hours change over time and by season. Check them on the park's official site or directly with Sindibad before you go."
          ]
        },
        {
          "heading": "Combine Sindibad with Ain Diab and the corniche",
          "paragraphs": [
            "Sindibad is in the same part of town as the Ain Diab corniche, so it is easy to end the day by the ocean: a walk along the seafront, a look at the small islet of Sidi Abderrahmane or a meal near the beach. Morocco Mall and its aquarium are also on this side of the city. The easiest way to get there is by private taxi from your Casablanca hotel or Mohammed V airport."
          ]
        }
      ],
      "faq": [
        {
          "q": "Is Sindibad Park worth visiting?",
          "a": "Yes, especially with children. The mix of rides for different ages, an animal park and shady paths makes it one of the easiest family days out in Casablanca."
        },
        {
          "q": "Is there a zoo at Sindibad?",
          "a": "Yes, the park includes an animal park that you visit on foot, alongside the rides. Many families combine both on the same day."
        },
        {
          "q": "Where is Sindibad Park in Casablanca?",
          "a": "It is on the western side of the city, in a wooded area near the Ain Diab coast and the corniche. A private taxi from your hotel or the airport drops you at the entrance."
        },
        {
          "q": "What are Sindibad Casablanca prices and opening hours?",
          "a": "They change with the season and over time, so check them on the park's official site or with Sindibad directly before your visit."
        }
      ]
    },
    "fr": {
      "name": "Parc Sindibad",
      "title": "Parc Sindibad Casablanca : manèges, zoo et conseils | AtlasTaxiTransfers",
      "description": "Parc Sindibad Casablanca : un parc d'attractions dans une forêt au bord de l'océan, des manèges pour tous et un zoo, avec nos conseils. Taxi privé par WhatsApp.",
      "h1": "Parc Sindibad à Casablanca, une journée en famille près de l'océan",
      "intro": "Le parc Sindibad, à Casablanca, est un parc d'attractions installé dans un espace boisé de l'ouest de la ville, tout près de la côte d'Aïn Diab. Il associe des manèges pour tous les âges à un parc animalier, ce qui en fait l'une des sorties en famille les plus classiques de Casablanca. Voici ce qui vous attend et comment organiser une journée sans stress.",
      "sections": [
        {
          "heading": "Sindibad, le parc d'attraction de Casablanca",
          "paragraphs": [
            "Le parc doit son nom à Sindibad, le nom arabe de Sinbad le marin, héros de voyages racontés dans les Mille et Une Nuits. Plusieurs générations de familles casablancaises connaissent ce nom, et pour beaucoup d'enfants il rime tout simplement avec manèges et journée de fête.",
            "Ce qui distingue Sindibad d'une simple fête foraine, c'est son cadre. Les allées passent sous les arbres d'une forêt proche de l'océan, et la journée alterne attractions, animaux et promenades à l'ombre. Une vraie respiration verte dans une grande ville animée."
          ]
        },
        {
          "heading": "Des manèges pour tous les âges",
          "paragraphs": [
            "Les attractions sont réparties dans tout le parc et s'adressent à chaque tranche d'âge : manèges doux pour les tout-petits, attractions familiales à partager entre parents et enfants, et sensations plus fortes pour les ados et les adultes.",
            "Comme dans tout parc d'attractions, certains manèges imposent une taille ou un âge minimum pour des raisons de sécurité. Vérifiez-les sur les panneaux de chaque attraction ou auprès du personnel, et organisez la journée selon ce que vos enfants peuvent réellement faire, pour éviter les déceptions."
          ]
        },
        {
          "heading": "Le zoo Sindibad à Casablanca",
          "paragraphs": [
            "À côté des manèges, Sindibad abrite un parc animalier que l'on parcourt à pied, d'un enclos à l'autre. Pour les plus jeunes, c'est souvent le grand moment de la journée, et pour tout le monde une pause plus calme entre deux attractions. Des panneaux permettent d'en apprendre un peu sur les animaux rencontrés.",
            "Prenez votre temps dans cette partie du parc. Les animaux sont souvent plus actifs aux heures fraîches : le zoo le matin et les manèges l'après-midi, c'est une bonne façon d'organiser la visite."
          ]
        },
        {
          "heading": "Avis et conseils pour visiter le parc Sindibad",
          "paragraphs": [
            "Les vacances scolaires et les jours fériés sont les périodes les plus fréquentées : arrivez tôt pour profiter des manèges avec moins d'attente. Prévoyez chapeaux, crème solaire et eau, et de bonnes chaussures, car on marche beaucoup entre les attractions et le parc animalier.",
            "Les prix, les formules d'entrée et les horaires évoluent dans le temps et selon la saison. Vérifiez-les sur le site officiel du parc ou directement auprès de Sindibad avant de partir."
          ]
        },
        {
          "heading": "Que faire autour de Sindibad ?",
          "paragraphs": [
            "Sindibad se trouve du même côté de la ville que la corniche d'Aïn Diab : il est facile de finir la journée face à l'océan, avec une balade sur le front de mer, un coup d'œil à l'îlot de Sidi Abderrahmane ou un repas près de la plage. Le Morocco Mall et son aquarium sont aussi dans ce secteur. Le plus simple pour s'y rendre est un taxi privé depuis votre hôtel à Casablanca ou l'aéroport Mohammed V."
          ]
        }
      ],
      "faq": [
        {
          "q": "Le parc Sindibad vaut-il le détour ?",
          "a": "Oui, surtout avec des enfants. Le mélange de manèges pour différents âges, d'un parc animalier et d'allées ombragées en fait l'une des sorties en famille les plus faciles de Casablanca."
        },
        {
          "q": "Y a-t-il un zoo au parc Sindibad ?",
          "a": "Oui, le parc comprend un parc animalier qui se visite à pied, à côté des manèges. Beaucoup de familles font les deux dans la même journée."
        },
        {
          "q": "Où se trouve le parc Sindibad à Casablanca ?",
          "a": "Dans l'ouest de la ville, dans un espace boisé proche de la côte d'Aïn Diab et de la corniche. Un taxi privé depuis votre hôtel ou l'aéroport vous dépose à l'entrée."
        },
        {
          "q": "Quels sont les prix et les horaires de Sindibad Casablanca ?",
          "a": "Ils changent selon la saison et au fil du temps : vérifiez-les sur le site officiel du parc ou directement auprès de Sindibad avant votre visite."
        }
      ]
    }
  },
  "morocco-mall": {
    "en": {
      "name": "Morocco Mall and its aquarium",
      "title": "Morocco Mall Casablanca: Aquarium, Shops and Tips | AtlasTaxiTransfers",
      "description": "Morocco Mall Casablanca: a huge shopping centre on the Ain Diab corniche, famous for its aquarium, with shops, restaurants and tips. Book a private taxi on WhatsApp.",
      "h1": "Morocco Mall Casablanca and its famous aquarium",
      "intro": "Morocco Mall Casablanca is a very large shopping centre on the Ain Diab corniche, and its giant aquarium is one of the most photographed sights in the city. Even if you are not in a shopping mood, the aquarium, the ocean nearby and the many places to eat make it an easy half-day out, especially with children or on a grey day. Here is what to expect and how to plan your visit.",
      "sections": [
        {
          "heading": "The Morocco Mall aquarium",
          "paragraphs": [
            "The aquarium is the signature of the mall. It rises in the heart of the building, and many visitors discover it simply by walking past and stopping to watch the fish glide by. Children press their noses to the glass, adults take photos, and it quickly becomes the meeting point of the visit.",
            "For a closer look, the aquarium also offers a ticketed visit. Tickets, prices and the shows or activities on offer change over time, so check them at the aquarium desk or on the mall's official site before you go."
          ]
        },
        {
          "heading": "Morocco Mall Casablanca stores and brands",
          "paragraphs": [
            "Shopping is of course the main reason most people come. The mall gathers a long list of shops on several levels: international fashion and sports brands, beauty, home and electronics, alongside Moroccan brands. It is a convenient place to find something you forgot to pack, or simply to wander in air-conditioned comfort.",
            "The list of shops changes regularly. If you are looking for a specific brand, check the current store directory on the mall's official site before your visit."
          ]
        },
        {
          "heading": "Morocco Mall restaurants and food court",
          "paragraphs": [
            "You will not go hungry. The food court offers quick meals for every taste, while cafés and sit-down restaurants suit a longer break. Some visitors time their trip to finish with dinner, then step outside to feel the ocean breeze on the corniche."
          ]
        },
        {
          "heading": "Tips for visiting Morocco Mall",
          "paragraphs": [
            "The mall is busiest in the evenings, during school holidays and around celebrations, when local families come to shop and eat. Come earlier in the day if you prefer calm aisles and an easy view of the aquarium. Opening hours can change, especially during Ramadan and holidays, so check them on the official site.",
            "Keep an eye on your bags in the crowd, as in any busy place, and keep children close near the aquarium, where everyone gathers."
          ]
        },
        {
          "heading": "Morocco Mall, Ain Diab and the corniche",
          "paragraphs": [
            "The mall sits at the western end of the Ain Diab corniche, so it pairs naturally with a walk along the seafront, a look at the rocky islet of Sidi Abderrahmane or a sunset over the Atlantic. With children, Sindibad Park is in the same part of the city, and the Hassan II Mosque makes a great visit earlier in the day. The easiest way to get there is by private taxi from your Casablanca hotel or Mohammed V airport."
          ]
        }
      ],
      "faq": [
        {
          "q": "Is there an aquarium in Morocco Mall?",
          "a": "Yes, a large aquarium stands in the middle of the mall and is its best-known feature. You can see it from inside the mall, and a ticketed visit lets you get closer; check the current conditions on site."
        },
        {
          "q": "Is Morocco Mall worth visiting?",
          "a": "Yes, if you enjoy shopping or need a relaxed half-day, especially with children. The aquarium, the restaurants and the nearby corniche make it more than just a mall."
        },
        {
          "q": "What are Morocco Mall opening hours?",
          "a": "They can change with the season, Ramadan and holidays, so check them on the mall's official site before you go."
        },
        {
          "q": "How do I get to Morocco Mall in Casablanca?",
          "a": "The mall is on the Ain Diab corniche, on the western side of the city. The simplest way is a private taxi from your hotel or Mohammed V airport, dropping you at the entrance."
        }
      ]
    },
    "fr": {
      "name": "Morocco Mall et son aquarium",
      "title": "Morocco Mall Casablanca : aquarium, boutiques et conseils | AtlasTaxiTransfers",
      "description": "Morocco Mall Casablanca : un immense centre commercial sur la corniche d'Aïn Diab, célèbre pour son aquarium, avec boutiques et restaurants. Taxi privé par WhatsApp.",
      "h1": "Morocco Mall à Casablanca et son célèbre aquarium",
      "intro": "Le Morocco Mall de Casablanca est un très grand centre commercial posé sur la corniche d'Aïn Diab, et son aquarium géant compte parmi les images les plus photographiées de la ville. Même sans envie de shopping, l'aquarium, l'océan tout proche et les nombreuses adresses où manger en font une sortie facile d'une demi-journée, surtout avec des enfants ou par temps gris. Voici ce qui vous attend et comment organiser la visite.",
      "sections": [
        {
          "heading": "L'aquarium du Morocco Mall",
          "paragraphs": [
            "L'aquarium est la signature du centre commercial. Il s'élève au cœur du bâtiment, et beaucoup de visiteurs le découvrent simplement en passant devant, le temps de regarder les poissons glisser derrière la vitre. Les enfants y collent le nez, les adultes sortent leur téléphone, et il devient vite le point de rendez-vous de la visite.",
            "Pour le voir de plus près, l'aquarium propose aussi une visite payante. Les billets, les tarifs et les animations proposées évoluent : renseignez-vous au guichet de l'aquarium ou sur le site officiel du mall avant de venir."
          ]
        },
        {
          "heading": "Morocco Mall : magasins et boutiques",
          "paragraphs": [
            "Le shopping reste bien sûr la raison principale de la visite. Le centre réunit une longue liste de boutiques sur plusieurs niveaux : grandes marques internationales de mode et de sport, beauté, maison et électronique, aux côtés d'enseignes marocaines. Pratique pour retrouver ce que l'on a oublié dans sa valise, ou simplement pour flâner au frais.",
            "La liste des magasins change régulièrement. Si vous cherchez une marque précise, consultez l'annuaire des boutiques à jour sur le site officiel du mall avant de vous déplacer."
          ]
        },
        {
          "heading": "Restaurants et food court du Morocco Mall",
          "paragraphs": [
            "Impossible de rester le ventre vide. Le food court propose des repas rapides pour tous les goûts, tandis que cafés et restaurants à table se prêtent à une pause plus longue. Certains visiteurs terminent par un dîner, puis sortent profiter de l'air marin sur la corniche."
          ]
        },
        {
          "heading": "Horaires, affluence et conseils de visite",
          "paragraphs": [
            "Le mall est le plus fréquenté le soir, pendant les vacances scolaires et autour des fêtes, quand les familles casablancaises viennent faire leurs courses et dîner. Venez plutôt en journée si vous préférez des allées calmes et une vue dégagée sur l'aquarium. Les horaires peuvent changer, notamment pendant le ramadan et les jours fériés : vérifiez-les sur le site officiel.",
            "Comme dans tout lieu très fréquenté, gardez un œil sur vos sacs, et tenez les enfants près de vous devant l'aquarium, où tout le monde se rassemble."
          ]
        },
        {
          "heading": "Que faire autour du Morocco Mall ?",
          "paragraphs": [
            "Le centre commercial se trouve à l'extrémité ouest de la corniche d'Aïn Diab : il se combine naturellement avec une balade sur le front de mer, l'îlot rocheux de Sidi Abderrahmane ou un coucher de soleil sur l'Atlantique. Avec des enfants, le parc Sindibad est dans le même secteur, et la mosquée Hassan II se visite volontiers plus tôt dans la journée. Le plus simple pour s'y rendre est un taxi privé depuis votre hôtel à Casablanca ou l'aéroport Mohammed V."
          ]
        }
      ],
      "faq": [
        {
          "q": "Y a-t-il un aquarium au Morocco Mall ?",
          "a": "Oui, un grand aquarium trône au milieu du centre commercial et en est l'attraction la plus connue. On le voit depuis les allées, et une visite payante permet de s'en approcher ; vérifiez les conditions actuelles sur place."
        },
        {
          "q": "Le Morocco Mall vaut-il la visite ?",
          "a": "Oui, si vous aimez le shopping ou cherchez une demi-journée tranquille, surtout avec des enfants. L'aquarium, les restaurants et la corniche toute proche en font bien plus qu'un simple centre commercial."
        },
        {
          "q": "Quels sont les horaires du Morocco Mall ?",
          "a": "Ils peuvent varier selon la saison, le ramadan et les jours fériés : consultez le site officiel du mall avant de partir."
        },
        {
          "q": "Comment aller au Morocco Mall à Casablanca ?",
          "a": "Le mall se trouve sur la corniche d'Aïn Diab, dans l'ouest de la ville. Le plus simple est un taxi privé depuis votre hôtel ou l'aéroport Mohammed V, qui vous dépose à l'entrée."
        }
      ]
    }
  },
  "fes-cooking-class": {
    "en": {
      "name": "Cooking class in a riad",
      "title": "Fes Cooking Class in a Riad: Souk, Tagine and Pastilla | AtlasTaxiTransfers",
      "description": "Fes cooking class in a medina riad: shop for spices in the souk, then cook a tagine or pastilla with a local cook, plus tips to choose. Book a private taxi on WhatsApp.",
      "h1": "A Fes cooking class in a riad, from the souk to the tagine",
      "intro": "A Fes cooking class is one of the most memorable ways to discover the city: you shop in the souk, cook in the courtyard of a medina riad and sit down to eat what you made. Fes is known across Morocco for its refined cooking, and a class lets you take some of it home in your notebook. Here is how a class usually works and how to choose one; you book it directly with the riad or cooking school.",
      "sections": [
        {
          "heading": "Why take a cooking class in Fes, Morocco?",
          "paragraphs": [
            "Fes is one of Morocco's old imperial cities, and its medina, Fes el-Bali, is listed as a UNESCO World Heritage site. Over the centuries the city's kitchens built a reputation for delicate, generous dishes where sweet and savoury meet, with spices used with a light hand. Many recipes are still passed down within families rather than written in books.",
            "A class gives you the gestures behind the flavours: how to layer a tagine, how to balance spices, how to fold pastry. It is also a rare chance to spend time inside a riad, the traditional house built around a central courtyard, and to talk with a local cook about daily life."
          ]
        },
        {
          "heading": "From the souk to the riad kitchen",
          "paragraphs": [
            "Many classes start with a walk to a food market in the medina with your cook. You see the stalls of spices, olives and preserved lemons, the piles of fresh herbs and vegetables, and you learn how locals choose what they buy. It is a guided way into the souk, and you will look at it differently afterwards.",
            "Back at the riad, everyone gets an apron and a place at the table. The cook explains each step, and you do the chopping, mixing and shaping yourself."
          ]
        },
        {
          "heading": "What you cook: tagine, pastilla and more",
          "paragraphs": [
            "The tagine is the classic choice: meat, chicken or vegetables slowly cooked in the cone-shaped clay pot that gives the dish its name, with combinations such as chicken with preserved lemon and olives. Pastilla, a Fes speciality, is a pie of very thin pastry with a sweet and savoury filling, often chicken with almonds, cinnamon and a dusting of sugar.",
            "Depending on the class, you may also prepare a selection of Moroccan cooked salads, harira soup, bread or a sweet. Mint tea usually closes the session, often with a lesson on how to pour it. Then comes the best part: sitting down in the courtyard to share the meal you cooked."
          ]
        },
        {
          "heading": "Choosing the best cooking class in Fes",
          "paragraphs": [
            "Compare group classes and private ones, the dishes on the menu, the language of the cook and whether the market visit is included. Read recent reviews. If you are vegetarian, have allergies or travel with children, tell the riad or school when you book and ask whether the class suits your needs.",
            "Prices, schedules and the number of places change from one class to another, so check them directly with the organiser. Booking a little in advance is wise in busy periods."
          ]
        },
        {
          "heading": "Finding your riad in the Fes medina",
          "paragraphs": [
            "The lanes of Fes el-Bali are too narrow for cars, so a driver drops you at one of the medina gates or at a nearby car park. Ask the riad or school for the exact meeting point, or whether someone can meet you there, because the alleys are a real maze. After the class, you can continue with the tanneries, the medersas and the souks of the old town. The easiest way to get there is by private taxi from your hotel in Fès, the train station or Fès airport."
          ]
        }
      ],
      "faq": [
        {
          "q": "Is a cooking class in Fes worth it?",
          "a": "Yes, for most travellers it is a highlight of their stay. You learn real family recipes, see the souk with a local and enjoy a meal you cooked yourself in a riad."
        },
        {
          "q": "Are Fes cooking classes suitable for children?",
          "a": "Many classes welcome families, but it depends on the organiser and the menu. Mention your children's ages when you book and ask whether the class suits them."
        },
        {
          "q": "Can I take a vegetarian cooking class in Fes?",
          "a": "Often yes: vegetable tagines, salads and soups are part of Moroccan cooking. Tell the riad or school about your diet or allergies when you book."
        },
        {
          "q": "How much does a cooking class in Fes cost?",
          "a": "It depends on the organiser, the menu, the market visit and group or private format. Prices change, so ask the riad or school for a current quote."
        }
      ]
    },
    "fr": {
      "name": "Cours de cuisine dans un riad",
      "title": "Cours de cuisine à Fès dans un riad : souk et tajine | AtlasTaxiTransfers",
      "description": "Cours de cuisine à Fès dans un riad de la médina : courses au souk, puis tajine ou pastilla avec une cuisinière locale, et nos conseils. Taxi privé par WhatsApp.",
      "h1": "Cours de cuisine à Fès : du souk au tajine, dans un riad",
      "intro": "Un cours de cuisine à Fès est l'une des façons les plus marquantes de découvrir la ville : on fait les courses au souk, on cuisine dans le patio d'un riad de la médina, puis on déguste ce que l'on a préparé. Fès est réputée dans tout le Maroc pour sa cuisine raffinée, et un atelier permet d'en rapporter un peu dans son carnet. Voici comment se déroule un cours et comment le choisir ; vous le réservez directement auprès du riad ou de l'école de cuisine.",
      "sections": [
        {
          "heading": "Pourquoi suivre un cours de cuisine à Fès ?",
          "paragraphs": [
            "Fès compte parmi les anciennes villes impériales du Maroc, et sa médina, Fès el-Bali, est inscrite au patrimoine mondial de l'UNESCO. Au fil des siècles, ses cuisines se sont fait une réputation de plats délicats et généreux, où le sucré rencontre le salé et où les épices se dosent avec finesse. Beaucoup de recettes se transmettent encore de mère en fille plutôt que dans les livres.",
            "Le cours vous donne les gestes derrière les saveurs : monter un tajine, équilibrer les épices, plier une feuille de pâte. C'est aussi une occasion rare de passer du temps dans un riad, la maison traditionnelle organisée autour d'un patio, et d'échanger avec une cuisinière fassie sur la vie de tous les jours."
          ]
        },
        {
          "heading": "Des courses au souk à la cuisine du riad",
          "paragraphs": [
            "Beaucoup d'ateliers commencent par une balade au marché de la médina avec votre cuisinière. Étals d'épices, d'olives et de citrons confits, bottes d'herbes fraîches, légumes de saison : vous apprenez comment les habitants choisissent leurs produits. Une entrée guidée dans le souk, que vous ne regarderez plus de la même façon.",
            "De retour au riad, chacun enfile son tablier et prend place autour de la table. La cuisinière explique chaque étape, et c'est vous qui coupez, mélangez et façonnez."
          ]
        },
        {
          "heading": "Au menu : tajine, pastilla et plus encore",
          "paragraphs": [
            "Le tajine reste le grand classique : viande, poulet ou légumes mijotés lentement dans le plat en terre à couvercle conique qui lui donne son nom, avec des associations comme le poulet aux citrons confits et aux olives. La pastilla, spécialité de Fès, est une tourte de feuilles de pâte très fines à la farce sucrée-salée, souvent au poulet, aux amandes et à la cannelle, saupoudrée de sucre.",
            "Selon l'atelier, vous préparerez aussi des salades cuites marocaines, une harira, du pain ou une douceur. Le thé à la menthe clôt souvent la séance, avec une leçon pour bien le servir. Vient alors le meilleur moment : s'installer dans le patio pour partager le repas que vous avez cuisiné."
          ]
        },
        {
          "heading": "Bien choisir son atelier de cuisine à Fès",
          "paragraphs": [
            "Comparez cours collectifs et cours privés, plats au programme, langue de la cuisinière et inclusion ou non de la visite du marché. Lisez les avis récents. Si vous êtes végétarien, avez des allergies ou venez avec des enfants, signalez-le à la réservation et demandez si l'atelier vous convient.",
            "Les tarifs, les créneaux et le nombre de places varient d'un atelier à l'autre : vérifiez-les directement auprès de l'organisateur. En période chargée, mieux vaut réserver un peu à l'avance."
          ]
        },
        {
          "heading": "Comment rejoindre son riad dans la médina de Fès ?",
          "paragraphs": [
            "Les ruelles de Fès el-Bali sont trop étroites pour les voitures : le chauffeur vous dépose à l'une des portes de la médina ou sur un parking proche. Demandez au riad ou à l'école le point de rendez-vous exact, ou si quelqu'un peut venir vous chercher, car les ruelles forment un vrai labyrinthe. Après le cours, poursuivez avec les tanneries, les médersas et les souks de la vieille ville. Le plus simple pour s'y rendre est un taxi privé depuis votre hôtel à Fès, la gare ou l'aéroport de Fès."
          ]
        }
      ],
      "faq": [
        {
          "q": "Un cours de cuisine à Fès vaut-il le coup ?",
          "a": "Oui, pour beaucoup de voyageurs c'est un temps fort du séjour. On apprend de vraies recettes de famille, on découvre le souk avec une habitante et l'on savoure dans un riad le repas que l'on a cuisiné."
        },
        {
          "q": "Les cours de cuisine à Fès conviennent-ils aux enfants ?",
          "a": "Beaucoup d'ateliers accueillent les familles, mais cela dépend de l'organisateur et du menu. Indiquez l'âge des enfants à la réservation et demandez si le cours leur est adapté."
        },
        {
          "q": "Existe-t-il des cours de cuisine végétarienne à Fès ?",
          "a": "Souvent oui : tajines de légumes, salades et soupes font partie de la cuisine marocaine. Prévenez le riad ou l'école de votre régime ou de vos allergies à la réservation."
        },
        {
          "q": "Quel est le prix d'un cours de cuisine à Fès ?",
          "a": "Il dépend de l'organisateur, du menu, de la visite du marché et de la formule collective ou privée. Les tarifs changent : demandez un devis à jour au riad ou à l'école."
        }
      ]
    }
  },
};
