import type { Locale } from "@/types";

/**
 * Tourist-place pages ("Jardin Majorelle", "Chouara tannery"...): one page per place of
 * src/data/destinations.ts, in English and French. Own words, facts only: no prices, opening hours,
 * tickets, distances or driving times. The booking box and the "getting there" block are added by
 * the page template, not here.
 */
export interface AttractionCopy {
  name: string;
  title: string;
  description: string;
  h1: string;
  intro: string;
  sections: { heading: string; paragraphs: string[] }[];
  faq: { q: string; a: string }[];
}

export const ATTRACTION_SLUGS: Record<string, Record<Locale, string>> = {
  "jemaa-el-fna": { en: "jemaa-el-fna-square-marrakech", fr: "place-jemaa-el-fna-marrakech-visite" },
  "jardin-majorelle": { en: "jardin-majorelle-marrakech", fr: "jardin-majorelle-marrakech-visite" },
  "chouara-tannery": { en: "chouara-tannery-fes", fr: "tannerie-chouara-fes-visite" },
  "bou-inania-madrasa": { en: "bou-inania-madrasa-fes", fr: "medersa-bou-inania-fes-visite" },
  "kasbah-udayas": { en: "kasbah-of-the-udayas-rabat", fr: "kasbah-des-oudayas-rabat-visite" },
  "hassan-tower": { en: "hassan-tower-rabat", fr: "tour-hassan-rabat-visite" },
  "volubilis": { en: "volubilis-roman-ruins-meknes", fr: "volubilis-ruines-romaines-visite" },
  "bab-mansour": { en: "bab-mansour-meknes", fr: "bab-mansour-meknes-visite" },
  "hassan-ii-mosque": { en: "hassan-ii-mosque-casablanca", fr: "mosquee-hassan-ii-casablanca-visite" },
  "corniche-ain-diab": { en: "ain-diab-corniche-casablanca", fr: "corniche-ain-diab-casablanca-visite" },
  "cap-spartel": { en: "cap-spartel-tangier", fr: "cap-spartel-tanger-visite" },
  "caves-of-hercules": { en: "caves-of-hercules-tangier", fr: "grottes-d-hercule-tanger-visite" },
  "tetouan-medina": { en: "tetouan-medina-guide", fr: "medina-de-tetouan-visite" },
  "martil-beach": { en: "martil-mdiq-beaches-tetouan", fr: "plages-martil-mdiq-tetouan" },
  "chefchaouen-medina": { en: "chefchaouen-blue-medina", fr: "medina-bleue-chefchaouen-visite" },
  "akchour-waterfalls": { en: "akchour-waterfalls-chefchaouen", fr: "cascades-d-akchour-chefchaouen" },
  "essaouira-skala": { en: "skala-ramparts-essaouira", fr: "remparts-skala-essaouira-visite" },
  "essaouira-port": { en: "essaouira-fishing-port", fr: "port-de-peche-essaouira-visite" },
  "portuguese-cistern": { en: "portuguese-cistern-el-jadida", fr: "citerne-portugaise-el-jadida-visite" },
  "mazagan-ramparts": { en: "mazagan-ramparts-el-jadida", fr: "remparts-mazagan-el-jadida-visite" },
  "agadir-oufella": { en: "agadir-oufella-kasbah", fr: "agadir-oufella-kasbah-visite" },
  "crocoparc": { en: "crocoparc-agadir", fr: "crocoparc-agadir-visite" },
  "anchor-point": { en: "anchor-point-taghazout-surf", fr: "anchor-point-taghazout-spot-surf" },
  "paradise-valley": { en: "paradise-valley-agadir", fr: "paradise-valley-agadir-visite" },
  "timlalin-dunes": { en: "timlalin-dunes-tamri", fr: "dunes-timlalin-tamri" },
  "imsouane-bay": { en: "imsouane-bay-surf", fr: "baie-d-imsouane-surf" },
  "imsouane-port": { en: "imsouane-fishing-port", fr: "port-de-peche-imsouane" },
  "taroudant-ramparts": { en: "taroudant-ramparts", fr: "remparts-de-taroudant-visite" },
  "tiout-oasis": { en: "tiout-oasis-taroudant", fr: "oasis-de-tiout-taroudant" },
  "safi-potters-hill": { en: "safi-potters-hill", fr: "colline-des-potiers-safi" },
  "ksar-el-bahr": { en: "ksar-el-bahr-safi", fr: "ksar-el-bahr-safi-fort-portugais" },
  "al-hoceima-national-park": { en: "al-hoceima-national-park", fr: "parc-national-al-hoceima" },
  "quemado-beach": { en: "quemado-beach-al-hoceima", fr: "plage-quemado-al-hoceima" },
  "saidia-beach": { en: "saidia-beach-marina", fr: "plage-marina-saidia" },
  "moulouya-mouth": { en: "moulouya-river-mouth-saidia", fr: "embouchure-moulouya-saidia" },
  "dakhla-lagoon": { en: "dakhla-lagoon-kitesurf", fr: "lagune-de-dakhla-kitesurf" },
  "white-dune-dakhla": { en: "white-dune-dakhla", fr: "dune-blanche-dakhla" },
  "erg-chebbi": { en: "erg-chebbi-dunes-merzouga", fr: "dunes-erg-chebbi-merzouga" },
  "rissani-erfoud": { en: "rissani-erfoud-tafilalet", fr: "rissani-erfoud-tafilalet-visite" },
  "ait-benhaddou": { en: "ait-benhaddou-ouarzazate", fr: "ait-benhaddou-ksar-visite" },
  "todgha-gorge": { en: "todgha-gorge-dades-valley", fr: "gorges-du-todgha-vallee-du-dades" },
  "ouzoud-falls": { en: "ouzoud-falls-morocco", fr: "cascades-d-ouzoud-visite" },
  "ait-bouguemez": { en: "ait-bouguemez-valley", fr: "vallee-des-ait-bouguemez" },
  "azrou-cedar-forest": { en: "azrou-cedar-forest-monkeys", fr: "foret-de-cedres-azrou-singes" },
  "dayet-aoua": { en: "dayet-aoua-lake-ifrane", fr: "lac-dayet-aoua-ifrane" },
};

export const ATTRACTION_COPY: Record<string, Record<Locale, AttractionCopy>> = {
  "jemaa-el-fna": {
    en: {
      name: "Jemaa el-Fna square",
      title: "Jemaa el Fna Square, Marrakech: Day, Night and Tips | AtlasTaxiTransfers",
      description: "Jemaa el Fna, the great square of Marrakech: storytellers, food stalls at night, history and safety tips. Book a private taxi to the medina on WhatsApp.",
      h1: "Jemaa el Fna: the living heart of Marrakech",
      intro: "Jemaa el Fna is the great open square of Marrakech, the place where almost every visitor ends up sooner or later. It changes face through the day, from a wide sunny space in the morning to a crowded open-air theatre and kitchen at night. Here is what to know before you go.",
      sections: [
        {
          heading: "Jemaa el Fna history: a square of stories and music",
          paragraphs: [
            "For centuries the square has been a meeting point between the medina, its souks and the countryside around the city. Farmers, traders and travellers met here, and around them gathered storytellers, healers, musicians and acrobats who have performed for generations. UNESCO recognised this living tradition as part of the intangible cultural heritage of humanity, and the whole medina of Marrakech is a World Heritage site.",
            "The minaret of the Koutoubia, the great landmark of the city, rises just beside the square and helps you find your way back from the maze of lanes.",
          ],
        },
        {
          heading: "Jemaa el Fna square by day: juice, henna and the market",
          paragraphs: [
            "In the morning and early afternoon the square is calmer. You will find rows of fresh orange juice stands, henna artists, sellers of dried fruit and nuts, water sellers in their red costumes and snake charmers with their flutes. It is a good moment to take in the size of the place and the view of the Koutoubia.",
            "From the north side, lanes lead straight into the souks, the covered market streets of spices, leather, lamps, carpets and babouche slippers. Many people treat Jemaa el Fna as the entrance hall of the medina market.",
          ],
        },
        {
          heading: "Jemaa el Fna at night: food stalls and performers",
          paragraphs: [
            "As the sun goes down, the real show begins. Rows of food stalls are set up in the middle of the square, each with its own number, benches and grill, and smoke rises over the crowd. Jemaa el Fna food is simple and generous: grilled meat and fish, harira soup, snails in a spiced broth, tajines, and sweet mint tea. Look for stalls that are busy with local families, and agree on what you order before you sit down.",
            "Around the stalls, circles form around Gnaoua musicians, storytellers and street performers. A café terrace above the square is the classic spot to watch the lights come on and the crowd grow.",
          ],
        },
        {
          heading: "Best time to visit Jemaa el Fna",
          paragraphs: [
            "The best plan is to come twice: once in the morning when it is quiet, and once around sunset for the full atmosphere. Late afternoon is the favourite moment for photos, when the light turns golden on the Koutoubia. In summer the middle of the day is very hot and the square feels empty, so evenings are best.",
            "Ask before photographing performers, as they usually expect a small tip. Say a polite \"no, thank you\" to anyone offering services you do not want, from henna to guided tours.",
          ],
        },
        {
          heading: "Places to visit near Jemaa el Fna",
          paragraphs: [
            "The square is a perfect starting point for exploring Marrakech. The souks are right next to it, the Koutoubia gardens are a short stroll away, and the Bahia Palace, the Saadian Tombs and the Mellah, the old Jewish quarter, are all within walking distance through the medina. The Jardin Majorelle is in the new town, a little further away. The easiest way to reach the medina is by private taxi from your hotel or from Marrakech airport.",
          ],
        },
      ],
      faq: [
        {
          q: "Is Jemaa el Fna safe at night?",
          a: "Yes, the square stays busy and lively late into the evening, with Moroccan families as well as travellers. As in any big crowd, watch out for pickpockets, keep your phone and wallet in a front pocket and stay polite but firm with insistent sellers.",
        },
        {
          q: "Is Jemaa el Fna in the medina?",
          a: "Yes. The square sits at the southern edge of the souks, inside the old walled city, and works as the main gateway into the medina of Marrakech.",
        },
        {
          q: "What are the opening hours of Jemaa el Fna?",
          a: "It is a public square, so it never really closes. The food stalls, shops and performers keep their own times, which change with the season, so check on site if you want to see something in particular.",
        },
        {
          q: "Is Jemaa el Fna worth visiting?",
          a: "Absolutely. There is nowhere else quite like it in Morocco. Even if you find it noisy, an evening watching the crowd from a terrace is one of the classic memories of a trip to Marrakech.",
        },
      ],
    },
    fr: {
      name: "Place Jemaa el-Fna",
      title: "Place Jemaa el Fna, Marrakech : que faire le jour et le soir | AtlasTaxiTransfers",
      description: "Place Jemaa el Fna à Marrakech : histoire, conteurs, stands de cuisine le soir et conseils de visite. Réservez votre taxi privé vers la médina sur WhatsApp.",
      h1: "La place Jemaa el Fna, le cœur battant de Marrakech",
      intro: "La place Jemaa el Fna est le grand espace ouvert de Marrakech, celui où tous les voyageurs finissent par passer. Vaste et ensoleillée le matin, elle se transforme le soir en théâtre et en cuisine à ciel ouvert. Voici ce qu'il faut savoir avant d'y aller.",
      sections: [
        {
          heading: "Place Jemaa el Fna : un peu d'histoire",
          paragraphs: [
            "Depuis des siècles, la place sert de lieu de rencontre entre la médina, ses souks et les campagnes alentour. Paysans, marchands et voyageurs s'y croisaient, et autour d'eux se sont installés conteurs, guérisseurs, musiciens et acrobates, qui s'y produisent de génération en génération. L'UNESCO a reconnu cette tradition vivante comme patrimoine culturel immatériel de l'humanité, et toute la médina de Marrakech est inscrite au patrimoine mondial.",
            "Le minaret de la Koutoubia, grand repère de la ville, se dresse juste à côté : pratique pour retrouver son chemin en sortant des ruelles.",
          ],
        },
        {
          heading: "Que faire place Jemaa el Fna en journée ?",
          paragraphs: [
            "Le matin et en début d'après-midi, l'ambiance est plus calme. On y trouve des rangées de stands de jus d'orange frais, des tatoueuses au henné, des vendeurs de fruits secs, des porteurs d'eau en costume rouge et les fameux charmeurs de serpents avec leurs flûtes. C'est le bon moment pour mesurer la taille de la place et profiter de la vue sur la Koutoubia.",
            "Côté nord, les ruelles mènent directement aux souks : épices, cuir, lanternes, tapis et babouches. Pour beaucoup, Jemaa el Fna est le grand vestibule du marché de la médina.",
          ],
        },
        {
          heading: "La place Jemaa el Fna le soir",
          paragraphs: [
            "Quand le soleil baisse, le vrai spectacle commence. Des rangées de stands numérotés s'installent au centre, avec bancs et grills, et la fumée des grillades monte au-dessus de la foule. Autour, des cercles se forment devant les musiciens gnaoua, les conteurs et les artistes de rue.",
            "Une terrasse de café au-dessus de la place reste le meilleur poste pour voir les lumières s'allumer et la foule grossir, un thé à la menthe à la main.",
          ],
        },
        {
          heading: "Que manger place Jemaa el Fna ?",
          paragraphs: [
            "La cuisine des stands est simple et généreuse : brochettes et viandes grillées, poissons frits, soupe harira, escargots au bouillon épicé, tajines et thé à la menthe bien sucré. Choisissez un stand fréquenté par des familles marocaines et mettez-vous d'accord sur la commande avant de vous asseoir. Pour un repas plus calme, de nombreux restaurants avec terrasse entourent la place.",
          ],
        },
        {
          heading: "Quand visiter la place Jemaa el Fna et que voir autour ?",
          paragraphs: [
            "L'idéal est de venir deux fois : le matin pour le calme, puis au coucher du soleil pour l'ambiance complète. La fin d'après-midi offre la plus belle lumière sur la Koutoubia. En été, le milieu de journée est brûlant et la place se vide : privilégiez la soirée. Demandez avant de photographier les artistes, qui attendent en général un petit pourboire.",
            "Autour de la place, vous pouvez visiter les souks, les jardins de la Koutoubia, le palais de la Bahia, les tombeaux saadiens et le Mellah, l'ancien quartier juif, tous accessibles à pied. Le plus simple pour rejoindre la médina reste un taxi privé depuis votre hôtel ou l'aéroport de Marrakech.",
          ],
        },
      ],
      faq: [
        {
          q: "La place Jemaa el Fna est-elle sûre le soir ?",
          a: "Oui, la place reste très animée tard le soir, avec des familles marocaines comme des voyageurs. Comme dans toute foule, méfiez-vous des pickpockets, gardez téléphone et portefeuille dans une poche avant et dites un « non merci » poli mais ferme aux vendeurs insistants.",
        },
        {
          q: "Combien de temps pour visiter la place Jemaa el Fna ?",
          a: "Un simple passage suffit pour la découvrir, mais pour en saisir l'esprit, comptez une soirée entière, souvent combinée avec une balade dans les souks voisins.",
        },
        {
          q: "Quels sont les horaires de la place Jemaa el Fna ?",
          a: "C'est une place publique, elle ne ferme donc jamais vraiment. Les stands, boutiques et artistes ont leurs propres horaires, qui varient selon la saison : renseignez-vous sur place si vous voulez voir quelque chose de précis.",
        },
        {
          q: "Pourquoi la place Jemaa el Fna est-elle célèbre ?",
          a: "Pour son ambiance unique au Maroc : un mélange de marché, de cuisine de rue et de spectacles populaires, reconnu par l'UNESCO comme patrimoine immatériel de l'humanité.",
        },
      ],
    },
  },
  "jardin-majorelle": {
    en: {
      name: "Jardin Majorelle",
      title: "Jardin Majorelle Marrakech: History, YSL and Visit Tips | AtlasTaxiTransfers",
      description: "Jardin Majorelle in Marrakech: the cobalt blue villa, cactus gardens, the YSL story and tips for a calm visit. Book a private taxi to the garden on WhatsApp.",
      h1: "Jardin Majorelle, the blue garden of Marrakech",
      intro: "The Jardin Majorelle is a walled garden in the new town of Marrakech, famous for the intense blue of its villa and its plants gathered from around the world. It is one of the most visited places in the city and a cool, green break from the bustle of the medina.",
      sections: [
        {
          heading: "What is Jardin Majorelle?",
          paragraphs: [
            "Behind its high walls, the Majorelle Garden is a small, carefully designed world of shade and colour. Paths of ochre and blue lead between exotic plants, pools and fountains, around a villa painted in a deep cobalt that has become one of the most photographed sights in Morocco. Today the site brings together the garden, a museum of Berber arts and, just next door, a museum dedicated to Yves Saint Laurent.",
          ],
        },
        {
          heading: "Jardin Majorelle history: from painter to YSL",
          paragraphs: [
            "The French painter Jacques Majorelle settled in Marrakech in the early 20th century and spent decades creating this garden around his studio. He painted the building in the shade of blue now known as Majorelle blue, and filled the grounds with plants he collected on his travels.",
            "After his death the garden was threatened. In 1980 the designer Yves Saint Laurent and his companion Pierre Bergé bought it, restored it and kept it open to the public. Saint Laurent loved Marrakech deeply and found inspiration here for many of his collections. When he died, his ashes were scattered in the garden, where a memorial stands today. This is why so many visitors search for the Jardin Majorelle and YSL together.",
          ],
        },
        {
          heading: "What to see in the Majorelle Garden",
          paragraphs: [
            "The plant collection is the heart of the visit: giant cactus and succulents, bamboo groves, palms, bougainvillea, and pools covered with water lilies. The blue and yellow villa, with its bright pots, is the star of every photo. The former studio houses a museum of Berber arts, with jewellery, textiles and everyday objects from many regions of Morocco, beautifully displayed.",
            "Next to the garden, the Yves Saint Laurent museum opened in 2017. It presents the designer's work and his bond with the city, and makes a natural second part of the visit. A small café inside the garden offers a quiet pause in the shade.",
          ],
        },
        {
          heading: "Best time to visit Jardin Majorelle",
          paragraphs: [
            "The garden is small and very popular, so the first part of the morning is the calmest moment and the best for photos. Late afternoon light is also soft on the blue walls. Midday, especially in summer, brings both heat and crowds. Bring a hat and water in the warm months, and take your time: this is a place to stroll slowly and enjoy the silence.",
          ],
        },
        {
          heading: "Jardin Majorelle tickets and practical tips",
          paragraphs: [
            "Because the garden is so popular, it is wise to plan ahead. Prices, opening hours and the way tickets are sold change from time to time, so check the official Jardin Majorelle website before you go rather than relying on old blog posts. Keep your ticket confirmation on your phone, and expect a queue at busy moments of the year.",
            "The garden lies just outside the medina walls, so it combines well with a day in the old town or a walk in the modern district. The easiest way there is by private taxi from your hotel, the medina or Marrakech airport.",
          ],
        },
      ],
      faq: [
        {
          q: "Is Jardin Majorelle worth visiting?",
          a: "Yes, for most travellers it is one of the highlights of Marrakech. The colours, the plants and the calm make it a real contrast with the medina, and the museums add a cultural side to the visit.",
        },
        {
          q: "How long does it take to visit Jardin Majorelle?",
          a: "The garden itself is compact and can be seen fairly quickly, but with the Berber museum, the café and the Yves Saint Laurent museum next door, most people spend a relaxed morning or afternoon here.",
        },
        {
          q: "Is Jardin Majorelle in Gueliz?",
          a: "It is in the new town, between the medina walls and the Gueliz district. It is not in the medina itself, so most visitors come by taxi rather than on foot through the old town.",
        },
        {
          q: "Who created the Jardin Majorelle?",
          a: "The painter Jacques Majorelle created it around his studio during the first half of the 20th century. Yves Saint Laurent and Pierre Bergé later saved and restored it.",
        },
      ],
    },
    fr: {
      name: "Jardin Majorelle",
      title: "Jardin Majorelle Marrakech : histoire, YSL et conseils | AtlasTaxiTransfers",
      description: "Jardin Majorelle à Marrakech : la villa bleu cobalt, les cactus, l'histoire d'Yves Saint Laurent et nos conseils de visite. Réservez un taxi privé sur WhatsApp.",
      h1: "Le Jardin Majorelle, le jardin bleu de Marrakech",
      intro: "Le Jardin Majorelle est un jardin clos de la ville nouvelle de Marrakech, célèbre pour le bleu intense de sa villa et ses plantes venues du monde entier. C'est l'un des lieux les plus visités de la ville, et une pause fraîche et verte loin de l'agitation de la médina.",
      sections: [
        {
          heading: "Jardin Majorelle : histoire d'un jardin de peintre",
          paragraphs: [
            "Le peintre français Jacques Majorelle s'installe à Marrakech au début du XXe siècle et consacre des décennies à composer ce jardin autour de son atelier. Il peint le bâtiment de ce bleu cobalt profond que l'on appelle depuis « bleu Majorelle », et plante les espèces rapportées de ses voyages.",
            "Après sa mort, le jardin est menacé. En 1980, le couturier Yves Saint Laurent et Pierre Bergé le rachètent, le restaurent et le gardent ouvert au public.",
          ],
        },
        {
          heading: "Le Jardin Majorelle et Yves Saint Laurent",
          paragraphs: [
            "Yves Saint Laurent aimait profondément Marrakech, où il a puisé l'inspiration de nombreuses collections. À sa mort, ses cendres ont été dispersées dans le jardin, où un mémorial lui rend hommage. Voilà pourquoi tant de visiteurs associent aujourd'hui le Jardin Majorelle et le couturier.",
            "Juste à côté, le musée Yves Saint Laurent de Marrakech a ouvert ses portes en 2017. Il présente l'œuvre du créateur et son lien avec la ville, et constitue le prolongement naturel de la visite.",
          ],
        },
        {
          heading: "Visiter le Jardin Majorelle : que voir ?",
          paragraphs: [
            "Les allées serpentent entre cactus géants et plantes grasses, bambouseraies, palmiers et bougainvilliers, autour de bassins couverts de nénuphars et de fontaines. La villa bleue et jaune, avec ses grandes jarres colorées, est la vedette de toutes les photos.",
            "L'ancien atelier abrite un musée des arts berbères : bijoux, textiles et objets du quotidien venus de nombreuses régions du Maroc, mis en valeur dans une belle scénographie. Un petit café, à l'ombre, permet de faire une pause au calme.",
          ],
        },
        {
          heading: "Quand visiter le Jardin Majorelle ?",
          paragraphs: [
            "Le jardin est petit et très fréquenté : le début de matinée est le moment le plus calme et le meilleur pour les photos. La lumière de fin d'après-midi est elle aussi très douce sur les murs bleus. Le milieu de journée, surtout en été, cumule chaleur et affluence. Prévoyez un chapeau et de l'eau aux beaux jours, et prenez votre temps : ici, on flâne lentement.",
          ],
        },
        {
          heading: "Billets, horaires et que voir autour du Jardin Majorelle",
          paragraphs: [
            "Vu l'affluence, mieux vaut s'organiser à l'avance. Les prix, les horaires et le mode de vente des billets évoluent régulièrement : consultez le site officiel du Jardin Majorelle avant de partir plutôt que de vieux articles de blog, et gardez votre confirmation sur votre téléphone.",
            "Le jardin se trouve juste en dehors des remparts, entre la médina et le quartier de Guéliz. Vous pouvez ensuite rejoindre la place Jemaa el Fna, les souks ou les jardins de la Koutoubia. Le plus simple pour s'y rendre reste un taxi privé depuis votre hôtel, la médina ou l'aéroport de Marrakech.",
          ],
        },
      ],
      faq: [
        {
          q: "Le Jardin Majorelle vaut-il le détour ?",
          a: "Oui, pour la plupart des voyageurs, c'est l'un des temps forts de Marrakech. Ses couleurs, ses plantes et son calme contrastent avec la médina, et les musées ajoutent une dimension culturelle à la visite.",
        },
        {
          q: "Quelle est la durée d'une visite du Jardin Majorelle ?",
          a: "Le jardin lui-même est compact et se parcourt assez vite. Avec le musée berbère, le café et le musée Yves Saint Laurent voisin, la plupart des visiteurs y passent une matinée ou un après-midi tranquille.",
        },
        {
          q: "Qui a créé le Jardin Majorelle ?",
          a: "Le peintre Jacques Majorelle l'a créé autour de son atelier pendant la première moitié du XXe siècle. Yves Saint Laurent et Pierre Bergé l'ont ensuite sauvé et restauré.",
        },
        {
          q: "Le Jardin Majorelle est-il dans la médina ?",
          a: "Non, il se trouve dans la ville nouvelle, juste en dehors des remparts. On y vient donc plutôt en taxi qu'à pied depuis la vieille ville.",
        },
      ],
    },
  },
  "chouara-tannery": {
    en: {
      name: "Chouara tannery",
      title: "Chouara Tannery Fes: History, Smell and How to Visit | AtlasTaxiTransfers",
      description: "Chouara tannery in Fes: stone dye vats, a centuries-old leather craft, the famous smell and tips for the terraces. Book a private taxi to the Fes medina on WhatsApp.",
      h1: "The Chouara tannery of Fes: a living leather workshop",
      intro: "The Chouara tannery is the most famous image of Fes: a honeycomb of stone vats filled with white, brown, red and yellow liquids, where men work hides by hand. It sits deep in the old medina, Fes el-Bali, near the small river that crosses it, and it is one of the most memorable sights in Morocco.",
      sections: [
        {
          heading: "What is the Chouara tannery?",
          paragraphs: [
            "Chouara is the largest of the traditional tanneries of Fes, the places where raw animal skins are turned into leather. In Moroccan Arabic a tannery is called a dar dbagh, and Fes has several of them hidden in its maze of lanes. Chouara is the one everybody wants to see, because of its size and its spectacular palette of colours seen from above.",
            "It is a working site, not a museum. The men in the vats are craftsmen doing a hard, physical job, and visitors watch them from the terraces of the leather shops built all around.",
          ],
        },
        {
          heading: "Chouara tannery history: a craft passed down for centuries",
          paragraphs: [
            "Tanning has been practised in Fes for many centuries, and the methods at Chouara have changed little over time. Hides are first cleaned and softened in white vats of lime and other natural products, then coloured in smaller pits with natural dyes, before being dried in the sun on the surrounding rooftops. The know-how is often handed down within families, from father to son.",
            "The leather feeds the many workshops and shops of the medina, which is itself a UNESCO World Heritage site. In a city famous for its crafts, the tannery is a reminder that Fes still lives from what its hands make.",
          ],
        },
        {
          heading: "How to visit Chouara tannery",
          paragraphs: [
            "Access is through the leather shops that surround the tannery. You climb the stairs to their terraces, look out over the vats, and then walk back down through the shop. The medina is a real labyrinth, so many travellers go with a licensed guide, which also saves you from unofficial guides offering to show you the way.",
            "Go in the morning on a sunny day, when the vats are busy and the colours are brightest. Wear shoes you do not mind getting a little dirty in the lanes. A visit to the terraces fits easily into a morning of exploring Fes el-Bali, along with the souks, the madrasas and the squares of the old city.",
          ],
        },
        {
          heading: "The Chouara tannery smell",
          paragraphs: [
            "Yes, the smell is strong. The natural products used to clean and soften the hides give off a sharp odour, especially in hot weather. That is why the shops usually hand visitors a sprig of fresh mint to hold under their nose. Most people find it perfectly bearable for the time of the visit, and quickly forget it once they see the view.",
          ],
        },
        {
          heading: "Leather shopping and prices",
          paragraphs: [
            "Inside the shops you will find bags, babouche slippers, jackets, belts and poufs made from the same leather. Prices are not fixed: take your time, compare, and bargain with a smile. If you only came for the view, that is fine too. Since conditions for access to the terraces can change, ask clearly at the shop before going up.",
          ],
        },
      ],
      faq: [
        {
          q: "Do I have to buy something to see the Chouara tannery?",
          a: "No. The terraces belong to leather shops, and the sellers will show you their goods and hope you buy, but you are under no obligation. A polite thank you when you leave is enough.",
        },
        {
          q: "What material is the Chouara tannery famous for?",
          a: "Leather. Hides of sheep, goats, cows and camels are treated and dyed here, then turned into bags, slippers, jackets and other goods sold all over the medina.",
        },
        {
          q: "How old is the Chouara tannery?",
          a: "It is a centuries-old institution of the Fes medina, and tanning in the city goes back a very long way. The exact founding date is not known for certain, so be wary of precise figures.",
        },
        {
          q: "Is the Chouara tannery in Marrakech?",
          a: "No, Chouara is in Fes, in the old medina of Fes el-Bali. Marrakech has its own traditional tanneries, but the famous honeycomb of dye vats is the one in Fes.",
        },
      ],
    },
    fr: {
      name: "Tannerie Chouara",
      title: "Tannerie Chouara, Fès : histoire, visite et conseils | AtlasTaxiTransfers",
      description: "Tannerie Chouara à Fès : cuves de teinture, un savoir-faire séculaire, l'odeur, les prix du cuir et nos conseils de visite. Réservez un taxi privé sur WhatsApp.",
      h1: "La tannerie Chouara de Fès, un atelier de cuir à ciel ouvert",
      intro: "La tannerie Chouara est l'image la plus célèbre de Fès : une mosaïque de cuves de pierre remplies de liquides blancs, bruns, rouges et jaunes, où des hommes travaillent les peaux à la main. Elle se cache au fond de la vieille médina, Fès el-Bali, près de l'oued qui la traverse.",
      sections: [
        {
          heading: "La tannerie Chouara, en arabe dar dbagh",
          paragraphs: [
            "Chouara est la plus grande des tanneries traditionnelles de Fès, ces lieux où les peaux brutes deviennent du cuir. En arabe marocain, une tannerie se dit dar dbagh, et la médina en compte plusieurs. Mais c'est Chouara que tout le monde veut voir, pour sa taille et sa palette de couleurs spectaculaire vue d'en haut.",
            "Ce n'est pas un musée mais un lieu de travail. Les hommes dans les cuves sont des artisans qui font un métier dur et physique ; les visiteurs les observent depuis les terrasses des maroquineries construites tout autour.",
          ],
        },
        {
          heading: "Un savoir-faire transmis depuis des siècles",
          paragraphs: [
            "Le tannage se pratique à Fès depuis des siècles, et les gestes ont peu changé. Les peaux sont d'abord nettoyées et assouplies dans des cuves blanches de chaux et d'autres produits naturels, puis teintes dans des bassins plus petits avec des colorants naturels, avant de sécher au soleil sur les toits voisins. Le métier se transmet souvent de père en fils.",
            "Ce cuir alimente les ateliers et boutiques de toute la médina, elle-même inscrite au patrimoine mondial de l'UNESCO. Dans une ville réputée pour son artisanat, la tannerie rappelle que Fès vit encore du travail de ses mains.",
          ],
        },
        {
          heading: "Tannerie Chouara : comment se passe la visite ?",
          paragraphs: [
            "On accède à la tannerie par les boutiques de cuir qui l'entourent : on monte sur leur terrasse, on profite de la vue sur les cuves, puis on redescend par le magasin. La médina est un vrai labyrinthe, et beaucoup de voyageurs s'y promènent avec un guide officiel, ce qui évite aussi les faux guides qui proposent de vous montrer le chemin.",
            "Allez-y le matin par beau temps : les cuves sont en pleine activité et les couleurs plus vives, idéal pour les photos. Mettez des chaussures qui ne craignent rien dans les ruelles. La visite s'intègre facilement dans une matinée à Fès el-Bali, avec les souks, les médersas et les placettes de la vieille ville.",
          ],
        },
        {
          heading: "L'odeur : faut-il s'inquiéter ?",
          paragraphs: [
            "L'odeur est forte, c'est vrai, surtout par temps chaud, à cause des produits utilisés pour nettoyer et assouplir les peaux. C'est pourquoi les boutiques offrent souvent un brin de menthe fraîche à tenir sous le nez. La plupart des visiteurs la supportent très bien le temps de la visite, et l'oublient vite devant le panorama.",
          ],
        },
        {
          heading: "Prix du cuir et avis pratiques",
          paragraphs: [
            "Dans les boutiques, on trouve sacs, babouches, vestes, ceintures et poufs fabriqués avec ce même cuir. Les prix ne sont pas affichés : prenez votre temps, comparez et marchandez avec le sourire. Si vous êtes venu seulement pour la vue, c'est tout à fait possible. Les conditions d'accès aux terrasses pouvant évoluer, renseignez-vous clairement à la boutique avant de monter.",
          ],
        },
      ],
      faq: [
        {
          q: "Faut-il acheter quelque chose pour voir la tannerie Chouara ?",
          a: "Non. Les terrasses appartiennent à des boutiques de cuir dont les vendeurs vous montreront leurs articles en espérant une vente, mais vous n'êtes obligé à rien. Un merci poli en partant suffit.",
        },
        {
          q: "La tannerie Chouara se trouve-t-elle à Marrakech ?",
          a: "Non, Chouara se trouve à Fès, dans la médina de Fès el-Bali. Marrakech possède aussi des tanneries traditionnelles, mais la célèbre mosaïque de cuves est bien celle de Fès.",
        },
        {
          q: "Quel cuir travaille-t-on à la tannerie Chouara ?",
          a: "On y traite surtout des peaux de mouton, de chèvre, de vache et de dromadaire, ensuite transformées en sacs, babouches, vestes et poufs vendus dans toute la médina.",
        },
        {
          q: "La tannerie Chouara vaut-elle la visite ?",
          a: "Oui, malgré l'odeur. La vue sur les cuves colorées est l'un des souvenirs les plus marquants d'un séjour à Fès, et elle donne une idée concrète du travail des artisans de la médina.",
        },
      ],
    },
  },
  "bou-inania-madrasa": {
    en: {
      name: "Bou Inania Madrasa",
      title: "Bou Inania Madrasa, Fes: History, Visit and Tips | AtlasTaxiTransfers",
      description: "Bou Inania Madrasa in Fes: a 14th-century Marinid school of carved cedar, stucco and zellige, open to non-Muslims. Book a private taxi in Fes on WhatsApp.",
      h1: "The Bou Inania Madrasa in Fes, a Marinid jewel",
      intro: "The Bou Inania Madrasa is one of the finest buildings of the Fes medina, a former religious school where almost every surface is decorated. It stands near Bab Bou Jeloud, the famous blue gate, so it is often the first great monument visitors discover in the old town. It is also one of the rare religious buildings in Fes that non-Muslims may enter.",
      sections: [
        {
          heading: "What is a madrasa?",
          paragraphs: [
            "A madrasa (medersa in Morocco) is a traditional school of religious and legal studies. Students came from the countryside and from other cities to study the Quran, law and the sciences of the time with renowned scholars. They lived on site, in small rooms around a central courtyard, and prayed in the building's own prayer hall. Fes, with the nearby Al Quaraouiyine mosque and university, was one of the great centres of learning of the Islamic world, and its madrasas housed the students who came to study there.",
          ],
        },
        {
          heading: "Bou Inania Madrasa history",
          paragraphs: [
            "The madrasa was built in the middle of the 14th century under the Marinid sultan Abu Inan Faris, whose name it carries. The Marinids ruled Morocco from Fes and covered the city with madrasas, and Bou Inania is one of the largest and most ambitious of them. Unusually, it also served as a mosque, with its own minaret that still rises above the lanes of the medina.",
            "Do not confuse it with the madrasa of the same name in Meknes, another Marinid school. The one in Fes is by far the better known of the two.",
          ],
        },
        {
          heading: "What to see inside",
          paragraphs: [
            "The central courtyard is paved with marble and lined with walls that rise in layers: colourful zellige tilework at the bottom, finely carved stucco above, then cedar wood carved with geometric patterns and calligraphy under the roof. Look up to admire the arches, the inscriptions and the wooden eaves. The craftsmanship is among the finest of the Marinid period anywhere in Morocco.",
            "Across the lane, look out for the remains of an old water clock on the facade of a house, linked to the madrasa. Its exact working is still debated, which adds a little mystery to the visit.",
          ],
        },
        {
          heading: "Visit tips: dress, light and tickets",
          paragraphs: [
            "Dress modestly, with shoulders and knees covered, as this remains a religious place. The courtyard is open to visitors, but the prayer hall is reserved for Muslims; you can look towards it from the courtyard. Visits may be paused around prayer times. Morning light makes the carvings stand out and is best for photos.",
            "Entry is paid, but the entrance fee and opening times change, so check on site before you go. The visit itself is fairly short, and most people include it in a morning or a full day spent in the medina.",
          ],
        },
        {
          heading: "Around the madrasa in Fes el-Bali",
          paragraphs: [
            "From Bou Inania, the two main lanes of the medina lead down towards the heart of Fes el-Bali, a UNESCO World Heritage site. Along the way you can visit other Marinid madrasas, the souks, the area around Al Quaraouiyine and the Chouara tannery. The easiest way to reach Bab Bou Jeloud is by private taxi from your hotel or from Fes airport.",
          ],
        },
      ],
      faq: [
        {
          q: "Can non-Muslims visit the Bou Inania Madrasa?",
          a: "Yes, non-Muslims can visit the courtyard and the decorated parts of the madrasa. The prayer hall is for Muslims only, so visitors stay in the courtyard and look in from there.",
        },
        {
          q: "Is Bou Inania still a school?",
          a: "No, it no longer works as a school, but it remains a religious place with a mosque. The students' rooms around the courtyard show how it was used.",
        },
        {
          q: "Is there an entrance fee for the Bou Inania Madrasa?",
          a: "Yes, there is a ticket for visitors. Because fees and hours change from time to time, check them on site rather than relying on figures found online.",
        },
        {
          q: "Is the Bou Inania Madrasa worth visiting?",
          a: "Yes. It is one of the most beautiful examples of Marinid art in Morocco, and one of the few places in Fes where non-Muslims can see a religious building from the inside.",
        },
      ],
    },
    fr: {
      name: "Médersa Bou Inania",
      title: "Medersa Bou Inania, Fès : histoire, visite et conseils | AtlasTaxiTransfers",
      description: "Medersa Bou Inania de Fès : une école mérinide du XIVe siècle en cèdre sculpté, stuc et zelliges, ouverte aux non-musulmans. Réservez un taxi privé sur WhatsApp.",
      h1: "La medersa Bou Inania de Fès, joyau mérinide",
      intro: "La medersa Bou Inania est l'un des plus beaux édifices de la médina de Fès, une ancienne école religieuse dont presque chaque surface est ornée. Elle se trouve près de Bab Bou Jeloud, la célèbre porte bleue : c'est souvent le premier grand monument que l'on découvre dans la vieille ville. C'est aussi l'un des rares édifices religieux de Fès ouverts aux non-musulmans.",
      sections: [
        {
          heading: "Qu'est-ce qu'une médersa ?",
          paragraphs: [
            "Une médersa (madrasa en arabe) est une école traditionnelle d'études religieuses et juridiques. Les étudiants venaient des campagnes et d'autres villes pour étudier le Coran, le droit et les sciences de leur temps auprès de maîtres réputés. Ils logeaient sur place, dans de petites chambres autour d'une cour, et priaient dans la salle de prière du bâtiment. Avec la mosquée et université Al Quaraouiyine toute proche, Fès était l'un des grands foyers du savoir du monde musulman.",
          ],
        },
        {
          heading: "Medersa Bou Inania : histoire",
          paragraphs: [
            "La médersa a été construite au milieu du XIVe siècle sous le sultan mérinide Abou Inan Faris, dont elle porte le nom. Les Mérinides, qui régnaient depuis Fès, ont doté la ville de nombreuses médersas, et Bou Inania compte parmi les plus vastes et les plus ambitieuses. Fait rare, elle servait aussi de mosquée, avec son propre minaret qui domine toujours les ruelles de la médina.",
            "Attention à ne pas la confondre avec la medersa Bou Inania de Meknès, une autre école mérinide du même nom. Celle de Fès est de loin la plus connue des deux.",
          ],
        },
        {
          heading: "Que voir pendant la visite ?",
          paragraphs: [
            "La cour centrale, pavée de marbre, est bordée de murs décorés par étages : zelliges colorés en bas, stuc finement ciselé au-dessus, puis cèdre sculpté de motifs géométriques et de calligraphies sous le toit. Levez les yeux pour détailler les arcs, les inscriptions et les auvents de bois. C'est l'un des sommets de l'art mérinide au Maroc, un régal pour les photos.",
            "En face, dans la ruelle, remarquez sur une façade les vestiges d'une ancienne horloge hydraulique liée à la médersa. Son fonctionnement exact fait encore débat, ce qui ajoute une touche de mystère à la visite.",
          ],
        },
        {
          heading: "Conseils de visite : tenue, lumière et prix",
          paragraphs: [
            "Portez une tenue correcte, épaules et genoux couverts : le lieu reste religieux. La cour est ouverte aux visiteurs, mais la salle de prière est réservée aux musulmans ; on la regarde depuis la cour. Les visites peuvent être interrompues aux heures de prière. La lumière du matin met en valeur les sculptures.",
            "L'entrée est payante, mais le prix du billet et les horaires évoluent : vérifiez-les sur place avant votre visite. La visite elle-même est assez courte, et la plupart des voyageurs l'intègrent à une matinée ou une journée dans la médina.",
          ],
        },
        {
          heading: "Autour de la médersa, à Fès el-Bali",
          paragraphs: [
            "Depuis Bou Inania, les deux grandes rues de la médina descendent vers le cœur de Fès el-Bali, inscrite au patrimoine mondial de l'UNESCO. En chemin, vous pourrez découvrir d'autres médersas mérinides, les souks, le quartier d'Al Quaraouiyine et la tannerie Chouara. Le plus simple pour rejoindre Bab Bou Jeloud reste un taxi privé depuis votre hôtel ou l'aéroport de Fès.",
          ],
        },
      ],
      faq: [
        {
          q: "Les non-musulmans peuvent-ils visiter la médersa Bou Inania ?",
          a: "Oui, les non-musulmans peuvent visiter la cour et les parties décorées de la médersa. La salle de prière est réservée aux musulmans ; les visiteurs la regardent depuis la cour.",
        },
        {
          q: "La médersa Bou Inania est-elle encore une école ?",
          a: "Non, elle ne fonctionne plus comme école, mais elle reste un lieu religieux avec sa mosquée. Les chambres d'étudiants autour de la cour montrent comment elle était utilisée.",
        },
        {
          q: "Quel est le prix d'entrée de la medersa Bou Inania ?",
          a: "La visite est payante. Comme les tarifs et horaires changent de temps en temps, renseignez-vous sur place plutôt que de vous fier aux chiffres trouvés en ligne.",
        },
        {
          q: "La médersa Bou Inania de Fès vaut-elle la visite ?",
          a: "Oui. Les avis des voyageurs sont unanimes sur la finesse de son décor : c'est l'un des plus beaux exemples d'art mérinide au Maroc, et l'un des rares lieux religieux de Fès que l'on peut voir de l'intérieur.",
        },
      ],
    },
  },
  "kasbah-udayas": {
    en: {
      name: "Kasbah of the Udayas",
      title: "Kasbah of the Udayas, Rabat: History, Café and Tips | AtlasTaxiTransfers",
      description: "Kasbah of the Udayas in Rabat: blue and white lanes, a 12th-century gate, the Andalusian garden and ocean views, with visit tips. Book a private taxi on WhatsApp.",
      h1: "The Kasbah of the Udayas, Rabat's blue and white fortress",
      intro: "The Kasbah of the Udayas is the old fortress of Rabat, perched on a rocky point where the Bou Regreg river meets the Atlantic. Behind its thick walls hides a small, quiet neighbourhood of blue and white lanes, one of the most charming corners of the Moroccan capital.",
      sections: [
        {
          heading: "What is the Kasbah of the Udayas?",
          paragraphs: [
            "In English, a kasbah is a fortified citadel, often the stronghold of a town or the residence of its ruler. In Rabat, the kasbah is both a monument and a living neighbourhood: inside the ramparts, families still live in whitewashed houses with blue lower walls, and children play in the lanes. It looks down on the river mouth on one side and the open ocean on the other, which explains why it was built here.",
          ],
        },
        {
          heading: "Kasbah of the Udayas history",
          paragraphs: [
            "The first fortress on this site goes back to the Almohad period in the 12th century, when the monumental carved gate still standing today was built. With its arch and its rich stone decoration, it is one of the finest gates of that dynasty in Morocco.",
            "Over the following centuries the kasbah was rebuilt and inhabited by different groups, including soldiers of the Udaya tribe who gave it their name. Today it is part of the UNESCO World Heritage listing of Rabat, which covers the historic city and the modern capital together.",
          ],
        },
        {
          heading: "What to see: lanes, terrace and garden",
          paragraphs: [
            "Enter by the great gate, then wander the narrow streets painted blue and white, with flowers on the doorsteps and cats asleep in the sun. It is a photographer's favourite, especially for its doors and staircases.",
            "At the end of the main lane, a terrace looks over the river mouth, the beach where surfers ride the waves, and the town of Salé on the other bank. Below the walls, an Andalusian-style garden of orange trees, flowers and shaded paths offers a calm break from the city.",
          ],
        },
        {
          heading: "The Kasbah of the Udayas café",
          paragraphs: [
            "Overlooking the river, a traditional café is famous for its mint tea and Moroccan pastries served on a terrace with a view. It is a simple, much-loved spot for locals and visitors alike, perfect for a pause after the walk. Its hours, menu and prices vary, so see on site what is available when you go.",
          ],
        },
        {
          heading: "Tips for visiting the kasbah",
          paragraphs: [
            "Late afternoon is the nicest moment, with soft light on the walls and the sunset over the ocean from the terrace. Remember that this is a residential area: keep your voice low and ask before photographing people. Some unofficial guides may offer to show you around at the gate; the kasbah is small and easy to explore on your own.",
            "Plan a relaxed morning or afternoon, perhaps combined with the nearby medina, the Hassan Tower and the Mausoleum of Mohammed V. The easiest way to reach the kasbah is by private taxi from anywhere in Rabat, from Rabat-Salé airport or from Casablanca.",
          ],
        },
      ],
      faq: [
        {
          q: "Is there an entrance fee for the Kasbah of the Udayas?",
          a: "The kasbah is a lived-in neighbourhood that you enter on foot through its gates. Any museum, café or special visit inside has its own conditions, which change over time, so check on site.",
        },
        {
          q: "Do I need a guide to visit the Kasbah of the Udayas?",
          a: "No. The kasbah is small and you cannot really get lost. If someone offers to guide you at the entrance, a polite refusal is enough.",
        },
        {
          q: "Can you see the ocean from the kasbah?",
          a: "Yes. The terrace at the end of the main lane looks over the Atlantic, the river mouth and Salé, and it is a favourite spot for the sunset.",
        },
        {
          q: "Is the Kasbah of the Udayas worth visiting?",
          a: "Yes, it is one of the highlights of Rabat. In a short walk you get history, a blue and white village atmosphere, a beautiful garden and a sweeping view of the ocean.",
        },
      ],
    },
    fr: {
      name: "Kasbah des Oudayas",
      title: "Kasbah des Oudayas, Rabat : histoire, café et conseils | AtlasTaxiTransfers",
      description: "Kasbah des Oudayas à Rabat : ruelles bleues et blanches, porte almohade, jardin andalou et vue sur l'océan, avec nos conseils. Réservez un taxi privé sur WhatsApp.",
      h1: "La kasbah des Oudayas, la forteresse bleue et blanche de Rabat",
      intro: "La kasbah des Oudayas est l'ancienne forteresse de Rabat, perchée sur un éperon rocheux là où le Bou Regreg rejoint l'Atlantique. Derrière ses épais remparts se cache un petit quartier paisible de ruelles bleues et blanches, l'un des coins les plus charmants de la capitale marocaine.",
      sections: [
        {
          heading: "Kasbah des Oudayas : histoire d'une citadelle",
          paragraphs: [
            "La première forteresse remonte à l'époque almohade, au XIIe siècle, dont date aussi la porte monumentale sculptée toujours debout. Avec son grand arc et son riche décor de pierre, c'est l'une des plus belles portes de cette dynastie au Maroc.",
            "Au fil des siècles, la kasbah a été reconstruite et habitée par différents groupes, dont des soldats de la tribu des Oudayas qui lui ont laissé leur nom. Elle fait aujourd'hui partie du site de Rabat inscrit au patrimoine mondial de l'UNESCO, qui réunit la ville historique et la capitale moderne.",
          ],
        },
        {
          heading: "Un quartier toujours habité",
          paragraphs: [
            "Une kasbah est une citadelle fortifiée, souvent le cœur défensif d'une ville ou la résidence de son gouverneur. À Rabat, c'est à la fois un monument et un vrai quartier : derrière les remparts, des familles vivent toujours dans des maisons chaulées au soubassement bleu, et les enfants jouent dans les ruelles. Sa position, entre l'embouchure du fleuve et l'océan, explique pourquoi on l'a bâtie ici.",
          ],
        },
        {
          heading: "Visiter la kasbah des Oudayas à Rabat : que voir ?",
          paragraphs: [
            "Entrez par la grande porte, puis perdez-vous dans les ruelles peintes en bleu et blanc, avec des fleurs sur les seuils et des chats endormis au soleil. Les portes et les escaliers font le bonheur des photographes.",
            "Au bout de la rue principale, une terrasse domine l'embouchure du fleuve, la plage où glissent les surfeurs et la ville de Salé sur l'autre rive. Au pied des remparts, un jardin de style andalou planté d'orangers et de fleurs offre de l'ombre et du calme.",
          ],
        },
        {
          heading: "Le café et les restaurants de la kasbah",
          paragraphs: [
            "Face au fleuve, un café traditionnel est réputé pour son thé à la menthe et ses pâtisseries marocaines servis en terrasse avec vue. C'est une adresse simple et très appréciée des Rabatis comme des voyageurs, idéale pour une pause après la balade. Quelques restaurants se trouvent aussi dans la kasbah et à ses abords. Horaires, cartes et prix varient : voyez sur place ce qui est proposé.",
          ],
        },
        {
          heading: "Conseils pour la visite",
          paragraphs: [
            "La fin d'après-midi est le plus beau moment, avec une lumière douce sur les murs et le coucher du soleil sur l'océan depuis la terrasse. C'est un quartier habité : parlez doucement et demandez avant de photographier les gens. À l'entrée, des guides non officiels peuvent vous proposer leurs services ; la kasbah est petite et se visite très bien seul.",
            "Comptez une matinée ou un après-midi tranquille, à combiner avec la médina voisine, la tour Hassan et le mausolée Mohammed V. Le plus simple pour s'y rendre reste un taxi privé depuis Rabat, l'aéroport de Rabat-Salé ou Casablanca.",
          ],
        },
      ],
      faq: [
        {
          q: "La visite de la kasbah des Oudayas est-elle payante ?",
          a: "La kasbah est un quartier habité où l'on entre à pied par ses portes. Musée, café ou visites particulières ont leurs propres conditions, qui évoluent : renseignez-vous sur place.",
        },
        {
          q: "Faut-il un guide pour visiter la kasbah des Oudayas ?",
          a: "Non. La kasbah est petite et on ne peut pas vraiment s'y perdre. Si quelqu'un vous propose de vous guider à l'entrée, un refus poli suffit.",
        },
        {
          q: "Voit-on l'océan depuis la kasbah ?",
          a: "Oui. La terrasse au bout de la rue principale donne sur l'Atlantique, l'embouchure du fleuve et Salé : c'est un lieu très apprécié au coucher du soleil.",
        },
        {
          q: "Quels sont les horaires de la kasbah des Oudayas ?",
          a: "Les ruelles sont celles d'un quartier ouvert, mais le jardin, le café et les éventuels musées ont leurs propres horaires, qui changent selon la saison. Vérifiez sur place avant de prévoir votre visite.",
        },
      ],
    },
  },
  "hassan-tower": {
    en: {
      name: "Hassan Tower",
      title: "Hassan Tower Rabat: History, Mausoleum and Visit Tips | AtlasTaxiTransfers",
      description: "Hassan Tower Rabat: the unfinished Almohad minaret, its field of columns and the Mausoleum of Mohammed V, with visit tips. Book a private taxi on WhatsApp.",
      h1: "Hassan Tower, Rabat: the unfinished minaret and the Mausoleum of Mohammed V",
      intro: "Hassan Tower in Rabat is the great unfinished minaret that has watched over the city from its esplanade above the Bou Regreg river for more than eight centuries. Around it stand the stumps of a vast mosque that was never completed, and facing it rises the white Mausoleum of Mohammed V. Together they form one of the most visited and most symbolic places in Morocco.",
      sections: [
        {
          heading: "Hassan Tower history: an Almohad dream left unfinished",
          paragraphs: [
            "At the end of the 12th century, the Almohad sultan Yaqub al-Mansur began building here what was meant to be one of the largest mosques of the Islamic world, crowned by a monumental minaret. When he died, the work stopped and was never resumed. The tower remained half-built, and the rest of the site was later badly damaged, notably by the great Lisbon earthquake of 1755.",
            "So how old is Hassan Tower? It dates from the very end of the 12th century, which makes it more than eight hundred years old. It belongs to the same Almohad family of minarets as the Koutoubia in Marrakech and the Giralda in Seville, and it is part of the UNESCO World Heritage site of Rabat, the modern capital and historic city.",
          ],
        },
        {
          heading: "What is Hassan Tower? The minaret and the field of columns",
          paragraphs: [
            "What is Hassan Tower today? A square stone minaret, broad and massive, each face decorated with different carved patterns of interlaced arches. In front of it, rows of cut columns mark the outline of the prayer hall that was planned for the Hassan Tower mosque. Walking among them gives a striking sense of the scale the sultan had in mind.",
            "In Arabic the monument is called Sawma'at Hassan, the Hassan minaret. The stone takes on warm ochre and pink tones at the beginning and the end of the day, which is why photographers love this esplanade.",
          ],
        },
        {
          heading: "Hassan Tower and the Mausoleum of Mohammed V",
          paragraphs: [
            "On the other side of the esplanade stands the Mausoleum of Mohammed V, built in the 20th century in a traditional Moroccan style, with white walls and a green tiled roof. King Mohammed V, the king of independence, rests here with his sons King Hassan II and Prince Moulay Abdallah.",
            "Inside, visitors look down on the tombs from a gallery, under a richly decorated dome. Royal guards in ceremonial uniform watch the entrances, some of them on horseback, and they are one of the most photographed sights of Rabat.",
          ],
        },
        {
          heading: "Visit Hassan Tower: practical tips",
          paragraphs: [
            "Dress respectfully, covering shoulders and knees, especially if you enter the mausoleum, and keep a calm attitude inside. The esplanade is wide open and sunny, so a hat and water help in summer. Morning and late afternoon offer softer light and fewer groups.",
            "The visit usually takes part of a morning or an afternoon. Rules, entry conditions and visiting hours can change, so check them on site before you plan a tight day.",
          ],
        },
        {
          heading: "What to combine with Hassan Tower in Rabat",
          paragraphs: [
            "The site pairs naturally with the Kasbah of the Udayas and its Andalusian garden, the medina of Rabat and the Chellah necropolis. Many travellers also cross the river to look at Salé from the riverbanks. The easiest way to link these places is by private taxi from Rabat or the airport, with your own driver for your group.",
          ],
        },
      ],
      faq: [
        {
          q: "Why is Hassan Tower unfinished?",
          a: "Construction stopped when Sultan Yaqub al-Mansur died at the end of the 12th century, and none of his successors resumed the project. The mosque was never completed and the minaret stayed at its current height.",
        },
        {
          q: "Is Hassan Tower free to visit?",
          a: "The esplanade, the tower seen from outside and the mausoleum are generally open to visitors, but entry conditions and opening hours can change. Check them on site before you go.",
        },
        {
          q: "Is Hassan Tower the same as the Hassan II Mosque?",
          a: "No. Hassan Tower is the 12th-century Almohad minaret in Rabat, while the Hassan II Mosque is a modern mosque on the ocean in Casablanca, completed in 1993. The names are often confused in searches.",
        },
        {
          q: "Can non-Muslims enter the Mausoleum of Mohammed V?",
          a: "Yes, visitors of all faiths may enter and view the royal tombs from the gallery, as long as they are modestly dressed and stay quiet and respectful.",
        },
      ],
    },
    fr: {
      name: "Tour Hassan",
      title: "Tour Hassan Rabat : histoire, mausolée et visite | AtlasTaxiTransfers",
      description: "Tour Hassan à Rabat : le minaret almohade inachevé, son champ de colonnes et le mausolée Mohammed V, avec nos conseils. Réservez un taxi privé sur WhatsApp.",
      h1: "La tour Hassan à Rabat, minaret inachevé face au mausolée Mohammed V",
      intro: "La tour Hassan, à Rabat, est le grand minaret inachevé qui domine la ville depuis son esplanade au-dessus du Bou Regreg depuis plus de huit siècles. Autour d'elle se dressent les colonnes d'une immense mosquée jamais terminée et, en face, le mausolée Mohammed V tout de blanc vêtu. L'ensemble compte parmi les lieux les plus visités et les plus symboliques du Maroc.",
      sections: [
        {
          heading: "Tour Hassan : l'histoire d'un rêve almohade",
          paragraphs: [
            "À la fin du XIIe siècle, le sultan almohade Yacoub el-Mansour lance ici la construction de ce qui devait être l'une des plus grandes mosquées du monde musulman, couronnée d'un minaret monumental. À sa mort, le chantier s'arrête et ne reprendra jamais. La tour reste à mi-hauteur, et le reste du site souffre ensuite, notamment du grand tremblement de terre de Lisbonne en 1755.",
            "La tour Hassan appartient à la même famille de minarets almohades que la Koutoubia de Marrakech et la Giralda de Séville. Elle fait partie du site de Rabat, capitale moderne et ville historique, inscrit au patrimoine mondial de l'UNESCO.",
          ],
        },
        {
          heading: "Visiter la tour Hassan : le minaret et le champ de colonnes",
          paragraphs: [
            "Le minaret, carré et massif, porte sur chaque façade un décor sculpté différent, fait d'arcs entrelacés. Devant lui, des rangées de colonnes tronquées dessinent le plan de la salle de prière prévue. Marcher entre elles donne une idée saisissante de l'ampleur du projet voulu par le sultan.",
            "La pierre prend des teintes ocre et rosées en début et en fin de journée : c'est le moment préféré des photographes. Le matin, l'esplanade est aussi plus calme, avant l'arrivée des groupes.",
          ],
        },
        {
          heading: "Tour Hassan et mausolée Mohammed V",
          paragraphs: [
            "De l'autre côté de l'esplanade s'élève le mausolée Mohammed V, construit au XXe siècle dans le style traditionnel marocain, avec ses murs blancs et son toit de tuiles vertes. Le roi Mohammed V, roi de l'indépendance, y repose avec ses fils, le roi Hassan II et le prince Moulay Abdallah.",
            "À l'intérieur, on observe les tombeaux depuis une galerie, sous une coupole richement décorée. Des gardes royaux en uniforme d'apparat, dont certains à cheval, veillent sur les entrées et font partie des images les plus connues de Rabat.",
          ],
        },
        {
          heading: "Tour Hassan Rabat : prix, horaires et conseils",
          paragraphs: [
            "Beaucoup cherchent les prix et les horaires de la tour Hassan : les conditions d'accès et les heures d'ouverture peuvent changer, mieux vaut donc les vérifier sur place avant de bâtir une journée serrée. Prévoyez une tenue correcte, épaules et genoux couverts, surtout pour le mausolée, où l'on reste discret.",
            "L'esplanade est très exposée : chapeau et bouteille d'eau sont les bienvenus en été. La visite occupe en général une partie de matinée ou d'après-midi.",
          ],
        },
        {
          heading: "Que voir autour de la tour Hassan à Rabat ?",
          paragraphs: [
            "La visite se combine naturellement avec la kasbah des Oudayas et son jardin andalou, la médina de Rabat et la nécropole du Chellah. On peut aussi admirer Salé depuis les rives du fleuve. Le plus simple pour enchaîner ces lieux reste le taxi privé depuis Rabat ou l'aéroport, avec un chauffeur pour votre groupe.",
          ],
        },
      ],
      faq: [
        {
          q: "Pourquoi la tour Hassan est-elle inachevée ?",
          a: "Les travaux se sont arrêtés à la mort du sultan Yacoub el-Mansour, à la fin du XIIe siècle, et ses successeurs ne les ont jamais repris. La mosquée n'a jamais été terminée et le minaret est resté à sa hauteur actuelle.",
        },
        {
          q: "Comment dit-on tour Hassan en arabe ?",
          a: "En arabe, le monument s'appelle Sawma'at Hassan, c'est-à-dire « le minaret Hassan ». Les habitants de Rabat parlent souvent simplement de « Hassan ».",
        },
        {
          q: "La tour Hassan et la mosquée Hassan 2, est-ce la même chose ?",
          a: "Non. La tour Hassan est le minaret almohade du XIIe siècle à Rabat, alors que la mosquée Hassan II est une mosquée moderne bâtie au bord de l'océan à Casablanca, achevée en 1993. Les deux noms sont souvent confondus.",
        },
        {
          q: "Peut-on entrer dans le mausolée Mohammed V ?",
          a: "Oui, les visiteurs de toutes confessions peuvent y entrer et regarder les tombeaux royaux depuis la galerie, avec une tenue correcte et une attitude calme et respectueuse.",
        },
      ],
    },
  },
  "volubilis": {
    en: {
      name: "Volubilis",
      title: "Volubilis Morocco: Roman Ruins near Meknes and Fes | AtlasTaxiTransfers",
      description: "Volubilis, Morocco: Roman ruins with a triumphal arch, columns and floor mosaics near Meknes and Fes, plus visit tips. Book a private taxi to Volubilis by WhatsApp.",
      h1: "Volubilis, Morocco: the Roman ruins near Meknes",
      intro: "Volubilis in Morocco is the best-preserved Roman site in the country, spread over a gentle slope among olive groves and wheat fields at the foot of the Zerhoun hills. Its triumphal arch, columns and floor mosaics make it one of the great archaeological sites of North Africa and a UNESCO World Heritage site. It is the classic excursion from Meknes or Fes.",
      sections: [
        {
          heading: "Where is Volubilis located?",
          paragraphs: [
            "Volubilis lies in the countryside north of Meknes, close to the holy town of Moulay Idriss Zerhoun, and within easy reach of Fes. The ruins sit on a plateau overlooking a fertile plain, which explains why people settled here so early: water, good soil and olive trees have always made this land rich.",
            "Many travellers search for Volubilis as part of a Meknes or Fes itinerary. It is easiest to reach by private taxi from Meknes, Fes or the airport, with a driver for your group only.",
          ],
        },
        {
          heading: "Volubilis history: from Mauretania to Rome and Idris I",
          paragraphs: [
            "Volubilis was first a town of the Berber kingdom of Mauretania, then became an important Roman city in the province of Mauretania Tingitana. It lived largely from olive oil and grain, and the remains of many olive presses show how central that trade was. When Roman rule withdrew from the region, people kept living in the town.",
            "In the 8th century, Idris I, founder of the first Moroccan dynasty, arrived in the area before the founding of Fes, and the old city was later abandoned. The earthquake of 1755 brought down many structures, and excavations began in the 20th century, revealing the town we see today.",
          ],
        },
        {
          heading: "What to see at the Volubilis Roman ruins",
          paragraphs: [
            "Start with the triumphal arch dedicated to the emperor Caracalla, then look at the columns of the basilica and the Capitol, and follow the main street, the Decumanus Maximus, lined with the foundations of large houses.",
            "The highlight is the floor mosaics still in place in those houses, such as the House of Orpheus, with scenes from mythology including Orpheus and the labours of Hercules. Look up too: storks often nest on top of the columns, a favourite photo of visitors.",
          ],
        },
        {
          heading: "Visit Volubilis: practical tips",
          paragraphs: [
            "There is very little shade on the site, so bring a hat, sunscreen and water, and avoid the middle of the day in summer. Spring is the loveliest season, with green fields and wild flowers. Wear comfortable shoes for the uneven stones, and do not walk on the mosaics.",
            "Entrance fees and opening hours can change, so check them on site or with the official sources before going. A local guide at the entrance can help you read the ruins.",
          ],
        },
        {
          heading: "Volubilis, Meknes and Moulay Idriss in one day",
          paragraphs: [
            "Most visitors combine Volubilis with Moulay Idriss Zerhoun, the white hillside town where the founder of the dynasty is buried, and with the imperial city of Meknes, famous for Bab Mansour. From Fes, the same loop makes a full and varied day out.",
          ],
        },
      ],
      faq: [
        {
          q: "Is Volubilis worth visiting?",
          a: "Yes, especially if you enjoy history: it is the most complete Roman site in Morocco, its mosaics are still in their original place and the countryside setting is beautiful. Even travellers who rarely visit ruins usually enjoy it.",
        },
        {
          q: "What is Volubilis?",
          a: "Volubilis is an ancient city, first Mauretanian then Roman, whose ruins stand near Meknes. It is listed by UNESCO as a World Heritage site.",
        },
        {
          q: "Is Volubilis in Meknes?",
          a: "Not in the city itself: the ruins are in the countryside north of Meknes, near Moulay Idriss Zerhoun, which is why Meknes is the usual starting point.",
        },
        {
          q: "How much time do you need at Volubilis?",
          a: "Most visitors spend a morning or an afternoon on the site. Add more time if you also want to see Moulay Idriss and Meknes on the same day.",
        },
      ],
    },
    fr: {
      name: "Volubilis",
      title: "Volubilis Maroc : site romain près de Meknès et Fès | AtlasTaxiTransfers",
      description: "Volubilis, au Maroc : site romain avec arc de triomphe, colonnes et mosaïques près de Meknès et Fès, et nos conseils de visite. Réservez un taxi privé sur WhatsApp.",
      h1: "Volubilis au Maroc, la cité romaine près de Meknès",
      intro: "Volubilis, au Maroc, est le site romain le mieux conservé du pays, étalé sur une douce pente entre oliveraies et champs de blé, au pied du massif du Zerhoun. Son arc de triomphe, ses colonnes et ses mosaïques en font l'un des grands sites archéologiques d'Afrique du Nord, inscrit au patrimoine mondial de l'UNESCO. C'est l'excursion classique depuis Meknès ou Fès.",
      sections: [
        {
          heading: "Volubilis : histoire d'une cité maurétanienne et romaine",
          paragraphs: [
            "Volubilis fut d'abord une ville du royaume berbère de Maurétanie, avant de devenir une cité romaine importante de la province de Maurétanie Tingitane. Elle vivait surtout de l'huile d'olive et du blé, et les nombreux vestiges de pressoirs montrent la place de ce commerce. Après le retrait de Rome, la ville reste habitée.",
            "Au VIIIe siècle, Idris Ier, fondateur de la première dynastie marocaine, s'installe dans la région avant la fondation de Fès ; la cité est ensuite peu à peu abandonnée. Le séisme de 1755 abat de nombreux édifices, et les fouilles du XXe siècle font réapparaître la ville que l'on visite aujourd'hui.",
          ],
        },
        {
          heading: "Que voir à Volubilis ?",
          paragraphs: [
            "Commencez par l'arc de triomphe dédié à l'empereur Caracalla, puis repérez les colonnes de la basilique et du Capitole, et suivez la grande rue principale, le Decumanus Maximus, bordée des fondations de vastes demeures.",
            "Le clou de la visite, ce sont les mosaïques restées en place dans ces maisons, comme la maison d'Orphée, avec des scènes mythologiques dont Orphée ou les travaux d'Hercule. Levez aussi les yeux : des cigognes nichent souvent au sommet des colonnes.",
          ],
        },
        {
          heading: "Visiter Volubilis depuis Meknès ou Fès",
          paragraphs: [
            "Le site se trouve en pleine campagne au nord de Meknès, tout près de la ville sainte de Moulay Idriss Zerhoun, et facilement accessible depuis Fès. Ruines, plateau et plaine fertile composent un paysage superbe, surtout au printemps.",
            "Le plus simple est le taxi privé depuis Meknès, Fès ou l'aéroport, avec un chauffeur pour votre seul groupe. Beaucoup combinent dans la même journée Volubilis, Moulay Idriss et la ville impériale de Meknès, célèbre pour Bab Mansour.",
          ],
        },
        {
          heading: "Comment visiter Volubilis : nos conseils",
          paragraphs: [
            "Il n'y a presque pas d'ombre : prévoyez chapeau, crème solaire et eau, et évitez le milieu de journée en été. Mettez de bonnes chaussures pour les pierres inégales et ne marchez pas sur les mosaïques. Un guide local, à l'entrée, aide à mieux lire les ruines.",
            "La plupart des visiteurs passent une matinée ou un après-midi sur le site, ce qui laisse le temps de profiter des panoramas sur la plaine.",
          ],
        },
        {
          heading: "Volubilis : prix d'entrée et horaires",
          paragraphs: [
            "Les recherches « volubilis prix entree » et « volubilis horaires » reviennent souvent : les tarifs et les heures d'ouverture peuvent changer, vérifiez-les sur place ou auprès des sources officielles avant de partir. Le reste, c'est-à-dire l'émotion de marcher dans une ville romaine au milieu des oliviers, ne change pas.",
          ],
        },
      ],
      faq: [
        {
          q: "Volubilis vaut-il le détour ?",
          a: "Oui, surtout si vous aimez l'histoire : c'est le site romain le plus complet du Maroc, ses mosaïques sont toujours à leur place d'origine et le cadre champêtre est superbe. Même ceux qui visitent rarement des ruines l'apprécient.",
        },
        {
          q: "Où se trouve Volubilis ?",
          a: "Dans la campagne au nord de Meknès, près de Moulay Idriss Zerhoun. Meknès et Fès sont les points de départ habituels.",
        },
        {
          q: "Comment dit-on Volubilis en arabe ?",
          a: "Les habitants de la région appellent le site Oualili. Le nom latin, Volubilis, est celui que l'on retrouve sur les panneaux et dans les guides.",
        },
        {
          q: "Combien de temps prévoir pour visiter Volubilis ?",
          a: "Comptez une matinée ou un après-midi pour le site. Prévoyez la journée entière si vous voulez aussi voir Moulay Idriss et Meknès.",
        },
      ],
    },
  },
  "bab-mansour": {
    en: {
      name: "Bab Mansour",
      title: "Bab Mansour Meknes: History of the Imperial Gate | AtlasTaxiTransfers",
      description: "Bab Mansour, Meknes: the monumental gate of green zellige facing El Hedim square, its history, details to spot and visit tips. Book a private taxi on WhatsApp.",
      h1: "Bab Mansour, Meknes: the great gate of the imperial city",
      intro: "Bab Mansour in Meknes is the most famous monument of the city: a huge ceremonial gate covered in tiles and carvings, facing the lively El Hedim square. It marks the entrance to the imperial city built by Sultan Moulay Ismail, and for many visitors it is the image of Meknes itself. Few gates in Morocco are as richly decorated.",
      sections: [
        {
          heading: "Bab Mansour history: the gate of an imperial capital",
          paragraphs: [
            "At the end of the 17th century, Sultan Moulay Ismail made Meknes his capital and surrounded it with walls, palaces, granaries, stables and monumental gates. Bab Mansour was begun under his reign and completed in the 18th century under his son, Moulay Abdallah.",
            "It was designed as a gate of prestige rather than a simple passage: its role was to impress ambassadors, merchants and visitors arriving at the imperial city. The historic city of Meknes, with its walls and gates, is a UNESCO World Heritage site.",
          ],
        },
        {
          heading: "Bab Mansour el-Aleuj: the name of the gate",
          paragraphs: [
            "The full name of the monument is Bab Mansour el-Aleuj. According to tradition, it refers to the architect of the gate, said to have been a Christian convert to Islam, since \"aleuj\" was the word used for such converts. Like many stories about Moulay Ismail's building works, the details vary from one storyteller to another, but the name has stayed.",
          ],
        },
        {
          heading: "The Bab Mansour gate: what to look at",
          paragraphs: [
            "Stand back on El Hedim square to take in the whole facade: a great horseshoe arch framed by bands of green, white and black zellige, carved geometric patterns and a long inscription in calligraphy running along the top. On either side, the arch is flanked by bastions with columns, and it is often said that some of these columns were brought from the Roman ruins of Volubilis.",
            "Take a moment to look at the details up close: the small tiles, the interlaced motifs and the way the decoration covers almost every surface. The gate is especially beautiful in the warm light of late afternoon.",
          ],
        },
        {
          heading: "El Hedim square and the medina of Meknes",
          paragraphs: [
            "In front of the gate, El Hedim square is the meeting point of Meknes: storytellers, stalls, snail sellers and families gather here, especially as evening approaches. On one side, the Dar Jamai palace houses a museum, and behind the square begins the medina with its souks.",
            "Meknes is calmer than Fes or Marrakech, which makes it pleasant to explore on foot. For a full photo of the facade, stand on the far side of the square.",
          ],
        },
        {
          heading: "Visiting Bab Mansour and the imperial city",
          paragraphs: [
            "The gate itself takes little time to admire, but most visitors spend a morning or an afternoon around it. Through the walls you reach the mausoleum of Moulay Ismail, the Bab Lakhmis gate and the vast granaries and stables of Heri es-Souani. Meknes also combines well with Volubilis and Moulay Idriss Zerhoun. The easiest way to arrive is by private taxi from Fes, Rabat or the airport.",
          ],
        },
      ],
      faq: [
        {
          q: "Who built Bab Mansour?",
          a: "The gate was started under Sultan Moulay Ismail, who made Meknes his capital, and completed in the 18th century under his son, Moulay Abdallah.",
        },
        {
          q: "Why is Bab Mansour famous?",
          a: "It is considered one of the most beautiful gates in Morocco, thanks to its size, its zellige tile work and its calligraphy. It has become the symbol of Meknes.",
        },
        {
          q: "Can you go inside Bab Mansour?",
          a: "Bab Mansour is above all a facade to admire from El Hedim square. Whether any part of it is open to visitors can change, so check on site.",
        },
        {
          q: "What else is there to see near Bab Mansour?",
          a: "El Hedim square and the Dar Jamai museum in front, the medina behind, and the monuments of the imperial city, such as the mausoleum of Moulay Ismail and Heri es-Souani.",
        },
      ],
    },
    fr: {
      name: "Bab Mansour",
      title: "Bab Mansour Meknès : histoire de la porte impériale | AtlasTaxiTransfers",
      description: "Bab Mansour à Meknès : la porte monumentale aux zelliges verts face à la place El Hedim, son histoire, sa description et nos conseils. Réservez un taxi privé.",
      h1: "Bab Mansour à Meknès, la grande porte de la ville impériale",
      intro: "Bab Mansour, à Meknès, est le monument le plus célèbre de la ville : une immense porte d'apparat couverte de céramiques et de sculptures, face à la très animée place El Hedim. Elle marque l'entrée de la cité impériale bâtie par le sultan Moulay Ismaïl et, pour beaucoup de voyageurs, elle résume à elle seule Meknès.",
      sections: [
        {
          heading: "Bab Mansour : l'histoire d'une porte impériale",
          paragraphs: [
            "À la fin du XVIIe siècle, le sultan Moulay Ismaïl fait de Meknès sa capitale et l'entoure de remparts, de palais, de greniers, d'écuries et de portes monumentales. Bab Mansour est commencée sous son règne et achevée au XVIIIe siècle sous son fils, Moulay Abdallah.",
            "C'est une porte de prestige plus qu'un simple passage : elle devait impressionner ambassadeurs, marchands et visiteurs arrivant dans la cité impériale. La ville historique de Meknès, avec ses remparts et ses portes, est inscrite au patrimoine mondial de l'UNESCO.",
          ],
        },
        {
          heading: "Bab Mansour el-Aleuj : d'où vient son nom ?",
          paragraphs: [
            "Le nom complet du monument est Bab Mansour el-Aleuj. Selon la tradition, il renvoie à l'architecte de la porte, qui aurait été un chrétien converti à l'islam, « aleuj » désignant ces convertis. Comme souvent avec les chantiers de Moulay Ismaïl, les récits varient d'un conteur à l'autre, mais le nom est resté. En arabe, on écrit باب منصور.",
          ],
        },
        {
          heading: "Bab Mansour Meknès : description de la porte",
          paragraphs: [
            "Prenez du recul sur la place El Hedim pour embrasser toute la façade : un grand arc outrepassé encadré de bandes de zelliges verts, blancs et noirs, de motifs géométriques sculptés et d'une longue inscription calligraphiée au sommet. De part et d'autre, des bastions ornés de colonnes encadrent l'arc ; on raconte souvent que certaines de ces colonnes proviennent des ruines romaines de Volubilis.",
            "Approchez-vous ensuite pour observer les détails : les petits carreaux, les entrelacs et le décor qui couvre presque chaque surface. La lumière chaude de la fin d'après-midi la met particulièrement en valeur.",
          ],
        },
        {
          heading: "La place El Hedim et la médina de Meknès",
          paragraphs: [
            "Face à la porte, la place El Hedim est le grand lieu de rendez-vous de Meknès : conteurs, étals, vendeurs d'escargots et familles s'y retrouvent, surtout à l'approche du soir. Sur un côté, le palais Dar Jamaï abrite un musée, et derrière la place commence la médina et ses souks.",
            "Meknès est plus calme que Fès ou Marrakech, ce qui la rend agréable à découvrir à pied. Pour photographier toute la façade, placez-vous de l'autre côté de la place.",
          ],
        },
        {
          heading: "Visiter Bab Mansour et la ville impériale",
          paragraphs: [
            "La porte s'admire assez vite, mais la plupart des visiteurs passent une matinée ou un après-midi autour d'elle. En franchissant les remparts, on rejoint le mausolée de Moulay Ismaïl, la porte Bab Lakhmis et les immenses greniers et écuries de Heri es-Souani. Meknès se combine aussi très bien avec Volubilis et Moulay Idriss Zerhoun. Le plus simple pour venir reste le taxi privé depuis Fès, Rabat ou l'aéroport.",
          ],
        },
      ],
      faq: [
        {
          q: "Qui a construit Bab Mansour ?",
          a: "La porte a été commencée sous le sultan Moulay Ismaïl, qui avait fait de Meknès sa capitale, et achevée au XVIIIe siècle sous son fils, Moulay Abdallah.",
        },
        {
          q: "Pourquoi Bab Mansour est-elle si célèbre ?",
          a: "Elle passe pour l'une des plus belles portes du Maroc, grâce à ses dimensions, ses zelliges et sa calligraphie. Elle est devenue le symbole de Meknès.",
        },
        {
          q: "Peut-on entrer dans Bab Mansour ?",
          a: "Bab Mansour est avant tout une façade à admirer depuis la place El Hedim. L'ouverture éventuelle de l'intérieur peut varier : renseignez-vous sur place.",
        },
        {
          q: "Que voir d'autre près de Bab Mansour ?",
          a: "La place El Hedim et le musée Dar Jamaï juste devant, la médina derrière, et les monuments de la ville impériale, comme le mausolée de Moulay Ismaïl et Heri es-Souani.",
        },
      ],
    },
  },
  "hassan-ii-mosque": {
    en: {
      name: "Hassan II Mosque",
      title: "Hassan II Mosque Casablanca: Tours, Dress Code, History | AtlasTaxiTransfers",
      description: "Hassan II Mosque, Casablanca: a landmark built partly over the Atlantic, guided tours open to non-Muslims, dress code and history. Book a private taxi on WhatsApp.",
      h1: "Hassan II Mosque, Casablanca: visiting the mosque on the ocean",
      intro: "The Hassan II Mosque in Casablanca rises on the edge of the Atlantic, partly built over the water, with one of the tallest minarets in the world. It is one of the very few mosques in Morocco that non-Muslims can visit inside, on guided tours. For most travellers, it is the first thing to see in Casablanca.",
      sections: [
        {
          heading: "Hassan II Mosque history: when was it built?",
          paragraphs: [
            "The mosque was built at the wish of King Hassan II and completed in 1993, to a design by the French architect Michel Pinseau. Its construction was financed in large part by a public subscription across Morocco, which explains the strong attachment Moroccans feel for it.",
            "For decades it was described as the largest mosque in Africa, and it remains one of the largest in the world, with a vast esplanade able to welcome a huge crowd of worshippers on great religious occasions.",
          ],
        },
        {
          heading: "Why is the Hassan II Mosque famous?",
          paragraphs: [
            "First for its setting: part of the building stands on a platform over the ocean, so the waves break right against the sea wall. Then for its minaret, visible from far across the city, topped at night by a beam of light pointing towards Mecca.",
            "What is special about the Hassan II Mosque is also that it gathered thousands of Moroccan craftsmen, who used traditional skills on a monumental scale: zellige, carved plaster, painted cedar wood and marble. The prayer hall has a roof that can slide open to the sky.",
          ],
        },
        {
          heading: "Hassan II Mosque tour: what you see inside",
          paragraphs: [
            "On a guided tour, you enter the immense prayer hall with its carved and painted wooden ceilings, its chandeliers and its rows of columns. The guide explains the architecture and the work of the craftsmen, then takes you down to the ablution rooms, with their lotus-shaped fountains.",
            "Some visitors also ask about a Hassan II Mosque hammam. What is open to the public around the mosque, and on what terms, can change, so ask on site rather than relying on old information.",
          ],
        },
        {
          heading: "Hassan II Mosque dress code and visit tips",
          paragraphs: [
            "Dress modestly: shoulders, arms and knees covered for everyone, and loose clothing is best. Shoes are removed in the prayer hall, so socks are welcome. Tours do not take place during prayers, and tickets, prices and tour times can change, so check them on site or with the official site before you go.",
            "The best time to visit the Hassan II Mosque for photos is late afternoon, when the light warms the minaret and the ocean behind it. The tour and a walk on the esplanade fill a morning or an afternoon.",
          ],
        },
        {
          heading: "Around the mosque in Casablanca",
          paragraphs: [
            "From the esplanade, the coast leads west towards the Corniche of Ain Diab, the city's seaside promenade, while the old medina and the port are close by in the other direction. The easiest way to reach the mosque is by private taxi from anywhere in Casablanca or from the airport.",
          ],
        },
      ],
      faq: [
        {
          q: "Can tourists visit the Hassan II Mosque?",
          a: "Yes. Non-Muslim tourists can see the inside on guided tours, which is rare in Morocco. Outside prayer times, everyone can also walk on the esplanade around the mosque.",
        },
        {
          q: "What is the dress code for the Hassan II Mosque?",
          a: "Wear clothing that covers your shoulders, arms and knees, and preferably loose. Shoes come off inside, so choose something easy to slip off.",
        },
        {
          q: "Is the Hassan II Mosque the biggest in Africa?",
          a: "For many years it was considered the largest mosque in Africa. A larger mosque has since been completed in Algiers, but the Hassan II Mosque remains one of the largest in the world.",
        },
        {
          q: "Is the Hassan II Mosque free to visit?",
          a: "Walking on the esplanade is open to all, while the inside is visited on guided tours. Prices and tour schedules change, so check them on site or with the official site.",
        },
      ],
    },
    fr: {
      name: "Mosquée Hassan II",
      title: "Mosquée Hassan 2 Casablanca : visite, histoire, tenue | AtlasTaxiTransfers",
      description: "Mosquée Hassan 2 à Casablanca : bâtie en partie sur l'Atlantique, visites guidées ouvertes aux non-musulmans, histoire et tenue. Réservez un taxi privé sur WhatsApp.",
      h1: "La mosquée Hassan 2 de Casablanca, posée sur l'océan",
      intro: "La mosquée Hassan 2 de Casablanca se dresse au bord de l'Atlantique, en partie construite sur l'eau, avec l'un des plus hauts minarets du monde. C'est l'une des rares mosquées du Maroc dont l'intérieur se visite pour les non-musulmans, lors de visites guidées. Pour la plupart des voyageurs, c'est la première étape à Casablanca.",
      sections: [
        {
          heading: "Mosquée Hassan 2 : histoire et date de construction",
          paragraphs: [
            "Voulue par le roi Hassan II, la mosquée a été achevée en 1993 sur les plans de l'architecte français Michel Pinseau. Sa construction a été financée en grande partie par une souscription publique dans tout le Maroc, d'où l'attachement très fort des Marocains à ce monument.",
            "Longtemps présentée comme la plus grande mosquée d'Afrique, elle reste l'une des plus vastes du monde, avec une immense esplanade capable d'accueillir une foule considérable lors des grandes fêtes religieuses.",
          ],
        },
        {
          heading: "Une construction hors norme entre ciel et mer",
          paragraphs: [
            "Une partie de l'édifice repose sur une plateforme gagnée sur l'océan : les vagues viennent se briser contre la digue, au pied des arcades. Le minaret, visible de très loin, projette la nuit un faisceau lumineux en direction de La Mecque.",
            "Des milliers d'artisans marocains ont travaillé sur ce chantier, mettant leur savoir-faire traditionnel au service de dimensions exceptionnelles : zelliges, plâtre ciselé, cèdre sculpté et peint, marbre. Le toit de la salle de prière peut même s'ouvrir sur le ciel.",
          ],
        },
        {
          heading: "Mosquée Hassan 2 : l'intérieur pendant la visite",
          paragraphs: [
            "La visite guidée fait entrer dans l'immense salle de prière, avec ses plafonds de bois ciselé et peint, ses lustres et ses alignements de colonnes. Le guide raconte l'architecture et le travail des artisans, puis descend avec vous jusqu'aux salles d'ablutions et à leurs fontaines en forme de lotus.",
            "Beaucoup cherchent aussi le hammam de la mosquée Hassan 2 : ce qui est ouvert au public autour de la mosquée, et à quelles conditions, peut changer ; renseignez-vous sur place plutôt que de vous fier à de vieilles informations.",
          ],
        },
        {
          heading: "Comment visiter la mosquée Hassan 2 : tenue, prix et horaires",
          paragraphs: [
            "Prévoyez une tenue correcte : épaules, bras et genoux couverts pour tous, de préférence avec des vêtements amples. On se déchausse à l'intérieur ; pensez aux chaussettes. Les visites n'ont pas lieu pendant les prières, et les prix comme les horaires de visite peuvent changer : vérifiez-les sur place ou sur le site officiel avant de venir.",
            "Pour les photos, la fin d'après-midi est idéale : la lumière réchauffe le minaret et l'océan derrière lui. Visite et promenade sur l'esplanade occupent une matinée ou un après-midi.",
          ],
        },
        {
          heading: "Autour de la mosquée à Casablanca",
          paragraphs: [
            "Depuis l'esplanade, la côte file vers l'ouest jusqu'à la corniche d'Aïn Diab, la grande promenade balnéaire de la ville, tandis que l'ancienne médina et le port sont tout proches de l'autre côté. Le plus simple pour venir reste le taxi privé depuis n'importe quel quartier de Casablanca ou depuis l'aéroport.",
          ],
        },
      ],
      faq: [
        {
          q: "Les non-musulmans peuvent-ils visiter la mosquée Hassan 2 ?",
          a: "Oui. Les non-musulmans découvrent l'intérieur lors de visites guidées, ce qui est rare au Maroc. En dehors des prières, chacun peut aussi se promener sur l'esplanade.",
        },
        {
          q: "Quelle tenue porter pour visiter la mosquée Hassan II ?",
          a: "Des vêtements qui couvrent les épaules, les bras et les genoux, de préférence amples. On se déchausse dans la salle de prière : choisissez des chaussures faciles à enlever.",
        },
        {
          q: "La visite de la mosquée Hassan 2 est-elle gratuite ?",
          a: "La promenade sur l'esplanade est libre, tandis que l'intérieur se découvre en visite guidée. Les tarifs et les horaires changent : consultez-les sur place ou sur le site officiel.",
        },
        {
          q: "La mosquée Hassan 2 est-elle à Rabat ?",
          a: "Non, elle se trouve à Casablanca, au bord de l'océan. À Rabat, on visite la tour Hassan et le mausolée Mohammed V, souvent confondus avec elle.",
        },
      ],
    },
  },
  "corniche-ain-diab": {
    en: {
      name: "The Corniche of Ain Diab",
      title: "Ain Diab Corniche Casablanca: Beaches, Surf, Sunsets | AtlasTaxiTransfers",
      description: "Ain Diab Corniche in Casablanca: the seafront promenade, beaches, surf, cafés and Atlantic sunsets, with our local tips. Book a private taxi with us on WhatsApp.",
      h1: "Ain Diab Corniche, the seafront of Casablanca",
      intro: "The Ain Diab Corniche is Casablanca's long seafront in the west of the city, where people come to walk, swim, surf and watch the sun go down over the Atlantic. Lined with beaches, cafés and restaurants, it is the relaxed, outdoor face of Morocco's biggest city. Locals and visitors meet here from early morning to late evening.",
      sections: [
        {
          heading: "Ain Diab Corniche Casablanca: the city's balcony on the ocean",
          paragraphs: [
            "As Casablanca grew in the 20th century, the coast of Ain Diab became its seaside. Beaches, swimming pools and beach clubs lined up along the Boulevard de la Corniche, followed by cafés, hotels and modern buildings, next to the residential district of Anfa.",
            "Today it is where Casablancans go jogging in the morning, meet friends on a terrace in the afternoon and stroll with their families in the evening. It is a good place to see everyday life in the city, far from the monuments.",
          ],
        },
        {
          heading: "The beach at Ain Diab: swimming and surf",
          paragraphs: [
            "The beach at the Ain Diab Corniche is wide and sandy, especially at low tide. In summer it fills with families and swimmers; the rest of the year it belongs to walkers and surfers. Ain Diab has beach breaks used by local surf schools, and beginners can take lessons on calmer days.",
            "The Atlantic here can have strong waves and currents: swim only where others swim, ideally at supervised beaches in summer, and always follow the flags.",
          ],
        },
        {
          heading: "Cafés and restaurants on the Ain Diab Corniche",
          paragraphs: [
            "The boulevard is lined with cafés, ice-cream parlours and restaurants of every style, from simple snack bars to seafood places with a view of the ocean. A coffee or a fresh juice on a terrace facing the waves is one of the simple pleasures of Casablanca.",
            "Towards the western end of the Corniche stands the Morocco Mall, a large shopping centre, and beyond it the rocky islet of Sidi Abderrahmane.",
          ],
        },
        {
          heading: "The Ain Diab Corniche at night",
          paragraphs: [
            "In the late afternoon, the seafront fills with families, joggers and young people, and the sky turns orange over the waves. After sunset, the Corniche stays lively, with lit terraces, restaurants and lounges, which makes it one of the city's favourite evening spots.",
          ],
        },
        {
          heading: "Sidi Abderrahmane and the Hassan II Mosque",
          paragraphs: [
            "At the end of the coast, a small shrine on a rocky islet, Sidi Abderrahmane, can be reached on foot only at low tide. It is a place of pilgrimage, so admire it respectfully from the shore. In the other direction, you can follow the coast towards the Hassan II Mosque, whose minaret is visible from the seafront. The Corniche is easiest to reach by private taxi from anywhere in Casablanca or from the airport.",
          ],
        },
      ],
      faq: [
        {
          q: "Can you swim at Ain Diab?",
          a: "Yes, many people swim there in summer. The ocean can be rough, so stay near other bathers, respect the flags and avoid the water when the waves are big.",
        },
        {
          q: "Is Ain Diab good for surfing?",
          a: "Yes, it is one of the main surf areas of Casablanca, with surf schools and board rental along the beach, suitable for beginners on calmer days.",
        },
        {
          q: "Is the Ain Diab Corniche worth visiting?",
          a: "Yes, especially at the end of the day: a walk along the ocean, a terrace facing the waves and the sunset show a relaxed side of Casablanca that contrasts with the busy city centre.",
        },
        {
          q: "What should I bring to the Corniche?",
          a: "A light jacket, as the sea breeze can be cool even on sunny days, sunscreen, and comfortable shoes if you plan to walk the whole seafront.",
        },
      ],
    },
    fr: {
      name: "La corniche d'Aïn Diab",
      title: "Corniche Aïn Diab Casablanca : plages, surf et balade | AtlasTaxiTransfers",
      description: "Corniche Aïn Diab à Casablanca : promenade en bord de mer, plages, surf, cafés et couchers de soleil sur l'Atlantique, avec nos conseils. Réservez un taxi privé.",
      h1: "La corniche Aïn Diab, le front de mer de Casablanca",
      intro: "La corniche Aïn Diab est le long front de mer de l'ouest de Casablanca, où l'on vient marcher, se baigner, surfer et regarder le soleil se coucher sur l'Atlantique. Bordée de plages, de cafés et de restaurants, elle montre le visage détendu et ouvert de la plus grande ville du Maroc. Habitants et visiteurs s'y croisent du matin jusque tard le soir.",
      sections: [
        {
          heading: "Corniche Aïn Diab, Casablanca : le balcon de la ville sur l'océan",
          paragraphs: [
            "Avec l'essor de Casablanca au XXe siècle, la côte d'Aïn Diab devient sa plage. Piscines, clubs de bord de mer et plages s'alignent le long du boulevard de la Corniche, suivis de cafés, d'hôtels et d'immeubles modernes, à côté du quartier résidentiel d'Anfa.",
            "Aujourd'hui, les Casablancais y font leur footing le matin, retrouvent leurs amis en terrasse l'après-midi et s'y promènent en famille le soir. C'est l'endroit idéal pour observer la vie quotidienne de la ville, loin des monuments.",
          ],
        },
        {
          heading: "Plages, baignade et surf à Aïn Diab",
          paragraphs: [
            "La plage de la corniche est large et sablonneuse, surtout à marée basse. L'été, elle se remplit de familles et de baigneurs ; le reste de l'année, elle appartient aux marcheurs et aux surfeurs. Aïn Diab offre des vagues de plage utilisées par les écoles de surf locales, et les débutants peuvent prendre des cours les jours calmes.",
            "Ici, l'Atlantique peut avoir de fortes vagues et des courants : baignez-vous là où les autres se baignent, de préférence sur les plages surveillées en été, et respectez toujours les drapeaux.",
          ],
        },
        {
          heading: "Cafés et restaurants de la corniche Aïn Diab",
          paragraphs: [
            "Le boulevard aligne cafés, glaciers et restaurants de tous styles, du simple snack aux tables de poisson avec vue sur l'océan. Un café ou un jus frais en terrasse face aux vagues fait partie des petits plaisirs de Casablanca.",
            "Vers l'extrémité ouest de la corniche se trouve le Morocco Mall, grand centre commercial, et plus loin l'îlot rocheux de Sidi Abderrahmane.",
          ],
        },
        {
          heading: "La corniche Aïn Diab la nuit",
          paragraphs: [
            "En fin d'après-midi, le front de mer se remplit de familles, de joggeurs et de jeunes, et le ciel devient orange au-dessus des vagues. Après le coucher du soleil, la corniche reste animée, avec ses terrasses éclairées, ses restaurants et ses lounges : c'est l'un des lieux de sortie préférés de la ville. La corniche fait aussi régulièrement l'objet de projets d'aménagement, si bien que certains tronçons peuvent changer d'un séjour à l'autre.",
          ],
        },
        {
          heading: "Sidi Abderrahmane et la mosquée Hassan II",
          paragraphs: [
            "Au bout de la côte, le petit sanctuaire de Sidi Abderrahmane, posé sur un îlot rocheux, n'est accessible à pied qu'à marée basse. C'est un lieu de pèlerinage : admirez-le avec respect depuis le rivage. Dans l'autre sens, on peut longer la côte vers la mosquée Hassan II, dont le minaret se voit depuis le front de mer. Le plus simple pour venir reste le taxi privé depuis tout Casablanca ou depuis l'aéroport.",
          ],
        },
      ],
      faq: [
        {
          q: "Peut-on se baigner à Aïn Diab ?",
          a: "Oui, beaucoup de gens s'y baignent l'été. L'océan peut être agité : restez près des autres baigneurs, respectez les drapeaux et évitez l'eau quand les vagues sont fortes.",
        },
        {
          q: "Aïn Diab est-il un bon spot de surf ?",
          a: "Oui, c'est l'un des principaux coins de surf de Casablanca, avec des écoles et de la location de planches le long de la plage, adapté aux débutants les jours calmes.",
        },
        {
          q: "Que faire le soir sur la corniche Aïn Diab ?",
          a: "Se promener face à l'océan au coucher du soleil, puis dîner ou prendre un verre dans l'un des cafés et restaurants du boulevard, qui restent animés tard.",
        },
        {
          q: "Que prévoir pour une balade sur la corniche ?",
          a: "Une petite veste, car la brise marine peut être fraîche même au soleil, de la crème solaire et de bonnes chaussures si vous voulez longer tout le front de mer.",
        },
      ],
    },
  },
  "cap-spartel": {
    en: {
      name: "Cap Spartel",
      title: "Cap Spartel Tangier: Lighthouse, History and Things to Do | AtlasTaxiTransfers",
      description: "Cap Spartel, Tangier: the lighthouse where the Atlantic meets the strait, its history, things to do and tips. Book a private taxi from Tangier on WhatsApp.",
      h1: "Cap Spartel, Tangier: the lighthouse where two seas meet",
      intro: "Cap Spartel, just west of Tangier, is the headland on the north-west tip of Africa where the Atlantic Ocean meets the entrance of the Strait of Gibraltar. A white lighthouse stands here among pine and eucalyptus woods, high above the water. It is one of the classic outings from the city, and most visitors pair it with the Caves of Hercules on the same coast.",
      sections: [
        {
          heading: "What is Cap Spartel?",
          paragraphs: [
            "Cap Spartel is the corner of the continent where the Atlantic coast of Morocco turns east into the strait. Every ship sailing between the ocean and the Mediterranean has to round it, so the cape has been a landmark for sailors for centuries. On land, it is a green, breezy promontory of cliffs, woods and viewpoints that the people of Tangier have long loved for a walk, a coffee and a view of the sea.",
            "The road from the city climbs through wooded hills and residential areas before reaching the cape, then continues south along the Atlantic towards the beaches and the caves. The whole area feels far from the busy streets of the medina, even though it sits right at the edge of the city.",
          ],
        },
        {
          heading: "Cap Spartel lighthouse history",
          paragraphs: [
            "The Cap Spartel lighthouse was built in 1864, during the reign of Sultan Mohammed IV, to guide ships through one of the busiest sea passages in the world. Its square tower, rising from a low building around a courtyard, follows a style inspired by Moroccan architecture and is often compared to a minaret.",
            "A year later, Morocco and several foreign powers signed an international convention to run and maintain the light together, a rare arrangement that shows how important this sea route was to every nation trading in the region. After independence, the lighthouse came back under Moroccan management, and it still guides vessels today.",
          ],
        },
        {
          heading: "Things to do at Cap Spartel, Tangier",
          paragraphs: [
            "Start at the viewpoint near the lighthouse, where the ocean stretches out on one side and the mouth of the strait on the other. On clear days, the coast of Spain appears across the water. Then follow the paths along the cliffs and through the woods, where the air smells of pine and eucalyptus.",
            "A few cafés with terraces sit near the lighthouse, a pleasant spot for mint tea while watching the ships pass. Further south, long Atlantic beaches open up below the cape, perfect for a walk on the sand. The end of the day is the favourite moment here, when the sun sets over the ocean.",
          ],
        },
        {
          heading: "Cap Spartel and the Caves of Hercules in one outing",
          paragraphs: [
            "The Caves of Hercules lie a little further south on the same coast road, with their famous opening on the sea shaped like a map of Africa. Seeing the lighthouse, the caves and a stretch of beach makes a relaxed half-day trip from Tangier. The easiest way to do the loop is by private taxi from Tangier or its airport, with a car and driver for your group only, booked on WhatsApp.",
          ],
        },
        {
          heading: "Tips for your visit",
          paragraphs: [
            "The cape is often windy, so bring a light layer even in summer. Summer weekends bring many families from Tangier, while weekday mornings are much calmer. Wear comfortable shoes if you want to explore the cliff paths. If you plan to visit the lighthouse grounds, keep in mind that access rules, any entrance fee and opening times can change, so check on site before you go.",
          ],
        },
      ],
      faq: [
        {
          q: "Is Cap Spartel worth visiting?",
          a: "Yes, especially if you are staying in Tangier. The view over the Atlantic and the strait, the historic lighthouse and the nearby Caves of Hercules make it one of the best short outings from the city.",
        },
        {
          q: "Is Cap Spartel free?",
          a: "The cape, its woods and the viewpoints are an open outdoor area. Conditions for visiting the lighthouse grounds, including any fee and opening times, can change, so it is best to check on site.",
        },
        {
          q: "Is Cap Spartel where the Atlantic meets the Mediterranean?",
          a: "Yes, the cape stands at the Atlantic entrance of the Strait of Gibraltar, the passage that links the ocean to the Mediterranean Sea.",
        },
        {
          q: "Can you see Spain from Cap Spartel?",
          a: "On clear days the Spanish coast is visible across the strait. Haze and clouds often hide it, so luck with the weather plays a part.",
        },
      ],
    },
    fr: {
      name: "Cap Spartel",
      title: "Cap Spartel Tanger : phare, histoire et que voir | AtlasTaxiTransfers",
      description: "Cap Spartel à Tanger : le phare où l'Atlantique rejoint le détroit de Gibraltar, son histoire et que voir sur place. Réservez votre taxi privé sur WhatsApp.",
      h1: "Le cap Spartel à Tanger, là où deux mers se rencontrent",
      intro: "Le cap Spartel, aux portes de Tanger, est le promontoire de la pointe nord-ouest de l'Afrique, là où l'océan Atlantique rejoint l'entrée du détroit de Gibraltar. Un phare blanc s'y dresse au milieu des pins et des eucalyptus, bien au-dessus de la mer. C'est l'une des sorties incontournables depuis la ville, souvent associée aux grottes d'Hercule toutes proches.",
      sections: [
        {
          heading: "Le cap Spartel, pointe de l'Afrique",
          paragraphs: [
            "Le cap Spartel marque l'endroit où la côte atlantique du Maroc s'infléchit vers l'est pour entrer dans le détroit. Tous les navires qui passent de l'océan à la Méditerranée doivent le contourner : depuis des siècles, c'est un repère essentiel pour les marins. À terre, c'est un promontoire verdoyant et venté, fait de falaises, de bois et de belvédères, où les Tangérois aiment venir se promener, boire un café et regarder la mer.",
            "La route quitte la ville à travers des collines boisées et des quartiers résidentiels, atteint le cap, puis longe l'Atlantique vers le sud, en direction des plages et des grottes. On se sent loin de l'agitation de la médina, alors qu'on est encore aux portes de la ville.",
          ],
        },
        {
          heading: "Cap Spartel, Tanger : histoire du phare",
          paragraphs: [
            "Le phare du cap Spartel a été construit en 1864, sous le règne du sultan Mohammed IV, pour guider les bateaux dans l'un des passages maritimes les plus fréquentés du monde. Sa tour carrée, qui s'élève au-dessus d'un bâtiment bas organisé autour d'une cour, reprend un style inspiré de l'architecture marocaine et fait souvent penser à un minaret.",
            "L'année suivante, le Maroc et plusieurs puissances étrangères ont signé une convention internationale pour entretenir et faire fonctionner le phare ensemble, un arrangement rare qui montre l'importance de cette route maritime. Après l'indépendance, le phare est revenu sous gestion marocaine, et il guide toujours les navires aujourd'hui.",
          ],
        },
        {
          heading: "Que voir au cap Spartel ?",
          paragraphs: [
            "Commencez par le belvédère près du phare : l'océan s'étend d'un côté, l'entrée du détroit de l'autre. Par temps clair, la côte espagnole se dessine de l'autre côté de l'eau. Suivez ensuite les sentiers le long des falaises et sous les arbres, où l'air sent le pin et l'eucalyptus.",
            "Quelques cafés avec terrasse se trouvent près du phare, parfaits pour un thé à la menthe en regardant passer les bateaux. Plus au sud, de longues plages atlantiques s'ouvrent au pied du cap, idéales pour une balade sur le sable. La fin de journée reste le moment préféré, quand le soleil se couche sur l'océan.",
          ],
        },
        {
          heading: "Visiter le cap Spartel et les grottes d'Hercule",
          paragraphs: [
            "Les grottes d'Hercule se trouvent un peu plus au sud sur la même route côtière, avec leur célèbre ouverture sur la mer en forme de carte de l'Afrique. Le phare, les grottes et un bout de plage forment une demi-journée tranquille au départ de Tanger. Le plus simple pour faire la boucle : un taxi privé depuis Tanger ou son aéroport, avec voiture et chauffeur pour votre groupe seul, réservé sur WhatsApp.",
          ],
        },
        {
          heading: "Conseils pour la visite",
          paragraphs: [
            "Le cap est souvent venté : prévoyez une petite laine, même en été. Le week-end en été, de nombreuses familles tangéroises viennent profiter du lieu ; les matinées en semaine sont bien plus calmes. Mettez de bonnes chaussures si vous comptez explorer les sentiers des falaises.",
          ],
        },
      ],
      faq: [
        {
          q: "Le cap Spartel vaut-il la visite ?",
          a: "Oui, surtout si vous séjournez à Tanger. La vue sur l'Atlantique et le détroit, le phare historique et les grottes d'Hercule voisines en font l'une des plus belles sorties autour de la ville.",
        },
        {
          q: "Quels sont les prix et les horaires au cap Spartel ?",
          a: "Le cap, ses bois et ses belvédères sont un espace ouvert en plein air. Les conditions de visite des abords du phare, les éventuels tarifs et les horaires peuvent changer : renseignez-vous sur place avant d'y aller.",
        },
        {
          q: "Est-ce au cap Spartel que l'Atlantique rencontre la Méditerranée ?",
          a: "Oui, le cap se trouve à l'entrée atlantique du détroit de Gibraltar, le passage qui relie l'océan à la mer Méditerranée.",
        },
        {
          q: "Voit-on l'Espagne depuis le cap Spartel ?",
          a: "Par temps clair, la côte espagnole est visible de l'autre côté du détroit. La brume et les nuages la cachent souvent : la météo joue un grand rôle.",
        },
      ],
    },
  },
  "caves-of-hercules": {
    en: {
      name: "Caves of Hercules",
      title: "Caves of Hercules Tangier: History, Legend and Visit Tips | AtlasTaxiTransfers",
      description: "Caves of Hercules, Tangier: the sea cave with an opening shaped like Africa, its history, legend and visit tips. Book a private taxi from Tangier on WhatsApp.",
      h1: "The Caves of Hercules, Tangier's legendary sea caves",
      intro: "The Caves of Hercules, near Tangier, open onto the Atlantic just south of Cap Spartel. Their most famous feature is an opening on the ocean whose outline looks like a map of Africa, the photo every visitor wants. Behind the picture lies a site shaped by the sea, by generations of stone cutters and by one of the best-known heroes of Greek mythology.",
      sections: [
        {
          heading: "What is the Cave of Hercules?",
          paragraphs: [
            "The Cave of Hercules is a series of natural limestone galleries in the cliffs of the Atlantic coast, west of Tangier. One branch reaches the sea through a wide opening, where waves roll in and light floods the dark rock. Seen from inside, the shape of this opening resembles the African continent turned the other way, which has made it one of the most photographed spots in northern Morocco.",
            "It is also the best known of the caves in Tangier and its surroundings, and a natural stop on any outing to the cape.",
          ],
        },
        {
          heading: "Caves of Hercules history: sea, stone and people",
          paragraphs: [
            "The caves were first carved by nature, then enlarged by people. For a long time, local workers cut millstones from the walls, and the round marks they left are still clearly visible in the rock. Archaeologists have also found traces of very ancient human presence in the area, a reminder that this coast has been lived on for a very long time.",
            "Over the past century the caves became a visitor attraction, with paths, lighting and small shops around the entrance, while keeping the raw feel of a sea cave.",
          ],
        },
        {
          heading: "The legend of Hercules and the strait",
          paragraphs: [
            "The name links the site to Hercules, the hero of Greek mythology, whose story is closely tied to the Strait of Gibraltar. In the legend, the two great rocks on each side of the strait, the Rock of Gibraltar in Europe and a mountain on the African shore, are known as the Pillars of Hercules. A popular local tale adds that the hero rested in this cave during his labours. It is a symbolic story rather than a historical fact, but it gives the visit its charm.",
          ],
        },
        {
          heading: "Visit the Caves of Hercules: what to see",
          paragraphs: [
            "Walk through the dim galleries to the opening on the ocean and wait for a wave to crash below the African silhouette. Look at the walls marked by the old millstone cutting, and at the play of light on the damp rock. Outside, the coast offers wide views over the Atlantic and the long beaches running south, with cafés and craft stalls near the entrance.",
            "Most travellers combine the caves with Cap Spartel and a stop on the beach in a relaxed half-day. The easiest way to get there is by private taxi from Tangier or the airport, with a car and driver for your group only, booked on WhatsApp.",
          ],
        },
        {
          heading: "Tips for your visit",
          paragraphs: [
            "The ground inside can be uneven and slippery, so wear shoes with good grip. The sea is most spectacular at high tide, when waves hit the opening. Summer weekends are busy, so a weekday morning is calmer for photos. Tickets, prices and opening times can change, so check them on site or with an official source before you go.",
          ],
        },
      ],
      faq: [
        {
          q: "Are the Caves of Hercules worth visiting?",
          a: "Yes, as part of an outing to Cap Spartel. The visit itself is short, but the Africa-shaped opening, the sound of the waves and the coastal views make it a memorable stop near Tangier.",
        },
        {
          q: "Why are they called the Caves of Hercules?",
          a: "The name refers to Hercules, the hero of Greek mythology, who is traditionally linked with the Strait of Gibraltar. It is a symbolic name rather than a historical fact.",
        },
        {
          q: "Is the opening really shaped like Africa?",
          a: "Yes. Seen from inside the cave, the outline of the opening on the sea looks like a map of Africa, which is why it is so photographed.",
        },
        {
          q: "What are the Pillars of Hercules?",
          a: "In Greek mythology, they are the two promontories that frame the Strait of Gibraltar, one in Europe and one in Africa. The caves near Tangier take their name from the same legend.",
        },
      ],
    },
    fr: {
      name: "Grottes d'Hercule",
      title: "Grotte d'Hercule Tanger : histoire, légende et visite | AtlasTaxiTransfers",
      description: "Grotte d'Hercule à Tanger : l'ouverture sur l'océan en forme d'Afrique, son histoire, sa légende et nos conseils de visite. Taxi privé à réserver sur WhatsApp.",
      h1: "La grotte d'Hercule à Tanger, entre mer et légende",
      intro: "La grotte d'Hercule, près de Tanger, s'ouvre sur l'Atlantique juste au sud du cap Spartel. Sa grande particularité est une ouverture sur l'océan dont le contour rappelle la carte de l'Afrique, la photo que tous les visiteurs veulent rapporter. Derrière l'image se cache un site façonné par la mer, par des générations de tailleurs de pierre et par l'un des héros les plus célèbres de la mythologie grecque.",
      sections: [
        {
          heading: "La grotte d'Hercule, site emblématique du Maroc",
          paragraphs: [
            "Les grottes d'Hercule forment un ensemble de galeries naturelles creusées dans le calcaire des falaises de la côte atlantique, à l'ouest de Tanger. L'une d'elles débouche sur la mer par une large ouverture, où les vagues s'engouffrent et où la lumière inonde la roche sombre. Vue de l'intérieur, cette ouverture dessine la silhouette du continent africain, inversée : c'est devenu l'un des lieux les plus photographiés du nord du Maroc.",
            "En arabe, on parle de Maghārat Hirqal, la grotte d'Hercule. Le site est un arrêt naturel lors de toute sortie vers le cap.",
          ],
        },
        {
          heading: "Grotte d'Hercule, Tanger : histoire du site",
          paragraphs: [
            "Les grottes ont d'abord été creusées par la nature, puis agrandies par l'homme. Pendant longtemps, des ouvriers y ont taillé des meules dans la roche, et les marques rondes qu'ils ont laissées sont encore bien visibles sur les parois. Les archéologues ont aussi trouvé dans la région des traces d'une présence humaine très ancienne, preuve que cette côte est habitée depuis fort longtemps.",
            "Au cours du siècle dernier, les grottes sont devenues un lieu de visite, avec des passages aménagés, un éclairage et de petites boutiques à l'entrée, tout en gardant l'ambiance brute d'une grotte marine.",
          ],
        },
        {
          heading: "La légende d'Hercule et du détroit",
          paragraphs: [
            "Le nom rattache le site à Hercule, héros de la mythologie grecque étroitement associé au détroit de Gibraltar. Selon la légende, les deux grands rochers qui encadrent le détroit, le rocher de Gibraltar côté Europe et une montagne côté Afrique, sont les colonnes d'Hercule. Un récit populaire ajoute que le héros se serait reposé dans cette grotte au cours de ses travaux. C'est une histoire symbolique plutôt qu'un fait historique, mais elle donne tout son charme à la visite.",
          ],
        },
        {
          heading: "Visiter la grotte d'Hercule : que voir ?",
          paragraphs: [
            "Avancez dans les galeries sombres jusqu'à l'ouverture sur l'océan et attendez qu'une vague vienne se briser sous la silhouette de l'Afrique. Observez les parois marquées par l'ancienne taille des meules et les reflets de lumière sur la roche humide. Dehors, la côte offre de larges vues sur l'Atlantique et les longues plages qui filent vers le sud, avec des cafés et des étals d'artisanat près de l'entrée.",
            "La plupart des voyageurs associent les grottes au cap Spartel et à une pause sur la plage, sur une demi-journée tranquille. Le plus simple pour s'y rendre : un taxi privé depuis Tanger ou l'aéroport, avec voiture et chauffeur pour votre groupe seul, réservé sur WhatsApp.",
          ],
        },
        {
          heading: "Conseils pour la visite",
          paragraphs: [
            "Le sol peut être inégal et glissant : mettez des chaussures qui accrochent bien. La mer est la plus spectaculaire à marée haute, quand les vagues viennent frapper l'ouverture. Le week-end en été, il y a du monde ; un matin en semaine est plus calme pour les photos.",
          ],
        },
      ],
      faq: [
        {
          q: "Combien de temps dure la visite de la grotte d'Hercule ?",
          a: "La visite de la grotte elle-même est courte. On la combine presque toujours avec le cap Spartel et les plages voisines pour en faire une belle demi-journée au départ de Tanger.",
        },
        {
          q: "Quels sont les prix et les horaires de la grotte d'Hercule ?",
          a: "Les tarifs et les horaires d'ouverture peuvent changer selon la saison. Vérifiez-les sur place ou auprès d'une source officielle avant votre visite.",
        },
        {
          q: "Pourquoi les appelle-t-on les grottes d'Hercule ?",
          a: "Le nom fait référence à Hercule, héros de la mythologie grecque traditionnellement lié au détroit de Gibraltar. C'est un nom symbolique, pas un fait historique.",
        },
        {
          q: "L'ouverture a-t-elle vraiment la forme de l'Afrique ?",
          a: "Oui, vue de l'intérieur de la grotte, l'ouverture sur la mer dessine la silhouette de l'Afrique, d'où toutes les photos que l'on voit du site.",
        },
      ],
    },
  },
  "tetouan-medina": {
    en: {
      name: "Tetouan medina",
      title: "Tetouan Medina: UNESCO Old Town, Souks and Visit Tips | AtlasTaxiTransfers",
      description: "Tetouan medina, a UNESCO old town with Andalusian roots: white houses, craft souks, seven gates and visit tips. Book a private taxi to Tetouan on WhatsApp.",
      h1: "Tetouan medina, the white dove of northern Morocco",
      intro: "The Tetouan medina spreads below the Rif mountains, a maze of white houses, workshops and markets that feels far more local than the famous medinas of the south. Listed as a UNESCO World Heritage site, this old town keeps a strong Andalusian character in its streets, crafts and cuisine.",
      sections: [
        {
          heading: "A UNESCO medina with Andalusian roots",
          paragraphs: [
            "At the end of the 15th century, Muslim and Jewish families leaving Andalusia after the fall of Granada rebuilt Tetouan, and their influence is still visible in its architecture, crafts, music and food. The town grew inside its walls with mosques, fountains, a Jewish quarter and lanes organised by trade.",
            "In the 20th century, Tetouan became the capital of the Spanish protectorate in northern Morocco, which added a white Spanish-era district right next to the medina. The nickname “white dove” comes from the white houses spread over the hillside. In 1997 the medina was inscribed on the UNESCO World Heritage list as one of the most complete old towns in Morocco.",
          ],
        },
        {
          heading: "Exploring the old medina, the “9dima”",
          paragraphs: [
            "Locals often call the historic centre the old medina, written “9dima” in Moroccan chat spelling. It is still enclosed by walls pierced with seven historic gates, and once you step inside, cars disappear and the lanes take over. Residential streets with carved wooden doors alternate with small squares, mosques and hidden fountains.",
            "A paper or phone map helps at first, but getting a little lost is part of the pleasure. Many visitors take a licensed guide for a first tour to understand the different quarters.",
          ],
        },
        {
          heading: "Tetouan medina markets and souks",
          paragraphs: [
            "The heart of the medina is its markets. Each souk has its own speciality: leather, metal, wood, textiles, jewellery and spices, with artisans working in tiny open shops. The food markets are lively in the morning, full of fruit, olives, fresh cheese from the Rif and bread still warm from the oven. Women from the surrounding mountains often sell their produce wearing their traditional striped cloth and wide straw hats.",
            "Look for the traditional tanneries and the copper and wood workshops, where you can watch techniques passed down for generations.",
          ],
        },
        {
          heading: "What to see around the medina",
          paragraphs: [
            "Hassan II square, beside the royal palace, links the medina to the Spanish-era town with its white façades and balconies. Near Bab Okla, the Dar Sanaa craft school trains young artisans in zellige, carved plaster and painted wood, and is a fine way to see these crafts in action. In the evening, a walk through the Spanish-era streets and a meal of local dishes in a medina restaurant round off the day.",
            "Tetouan is also the gateway to the Mediterranean beaches of Martil and M'diq and to Chefchaouen in the mountains. The easiest way to reach it is by private taxi from Tangier or the airport, with a car and driver for your group only, booked on WhatsApp.",
          ],
        },
        {
          heading: "Tips for your visit",
          paragraphs: [
            "Mornings are the busiest and most colourful in the markets, while the late afternoon suits a walk in the Spanish-era district. The lanes go up and down, so wear comfortable shoes. Dress modestly, as Tetouan is a conservative, very residential town, and ask before photographing people. A morning or a full day gives a good feel for the medina.",
          ],
        },
      ],
      faq: [
        {
          q: "Is the Tetouan medina worth visiting?",
          a: "Yes, especially if you want an authentic medina with few crowds. Its craft souks and Andalusian heritage make it very different from the big tourist cities of the south.",
        },
        {
          q: "Is the Tetouan medina a UNESCO site?",
          a: "Yes. The medina of Tetouan is on the UNESCO World Heritage list, recognised as one of the best preserved and most complete old towns in Morocco.",
        },
        {
          q: "Why is Tetouan called the white dove?",
          a: "The nickname comes from its white houses spread over the hillside below the mountains, which make the old town look white from a distance.",
        },
        {
          q: "Is the Tetouan medina safe for visitors?",
          a: "Tetouan is a lived-in town and visitors explore it every day. As in any busy market, keep an eye on your belongings, and consider a licensed guide for your first walk.",
        },
      ],
    },
    fr: {
      name: "Médina de Tétouan",
      title: "Médina de Tétouan : la vieille ville UNESCO, souks et visite | AtlasTaxiTransfers",
      description: "Médina de Tétouan, l'ancienne Titawin classée à l'UNESCO : maisons blanches, souks d'artisans, sept portes et conseils. Réservez un taxi privé sur WhatsApp.",
      h1: "La médina de Tétouan, la colombe blanche du Nord",
      intro: "La médina de Tétouan s'étend au pied des montagnes du Rif, un dédale de maisons blanches, d'ateliers et de marchés bien plus local que les médinas célèbres du Sud. Inscrite au patrimoine mondial de l'UNESCO, la vieille ville garde un fort caractère andalou dans ses ruelles, son artisanat et sa cuisine.",
      sections: [
        {
          heading: "La médina de Tétouan, ancienne Titawin",
          paragraphs: [
            "À la fin du XVe siècle, des familles musulmanes et juives chassées d'Andalousie après la chute de Grenade rebâtissent Tétouan ; leur influence se lit encore dans l'architecture, l'artisanat, la musique et la cuisine. La ville se développe à l'intérieur de ses remparts, avec ses mosquées, ses fontaines, son mellah et ses ruelles organisées par métier.",
            "Au XXe siècle, Tétouan devient la capitale du protectorat espagnol dans le nord du Maroc, qui ajoute juste à côté de la médina une ville blanche de style espagnol. Le surnom de « colombe blanche » vient de ses maisons blanches étalées sur la colline.",
          ],
        },
        {
          heading: "Une médina classée à l'UNESCO",
          paragraphs: [
            "En 1997, l'UNESCO a inscrit la médina de Tétouan, ancienne Titawin, sur la liste du patrimoine mondial. Elle est considérée comme l'une des médinas les plus complètes du Maroc : ses remparts, ses sept portes historiques et son tissu de maisons et d'ateliers sont restés remarquablement intacts.",
            "Une fois passée l'une des portes, les voitures disparaissent et les ruelles prennent le relais. Rues résidentielles aux portes de bois sculptées, petites places, mosquées et fontaines cachées se succèdent.",
          ],
        },
        {
          heading: "Visiter la médina de Tétouan : souks et artisans",
          paragraphs: [
            "Le cœur de la médina, ce sont ses marchés. Chaque souk a sa spécialité : cuir, métal, bois, textiles, bijoux ou épices, avec des artisans au travail dans de minuscules échoppes ouvertes. Les marchés alimentaires sont très animés le matin, remplis de fruits, d'olives, de fromage frais du Rif et de pain encore chaud. Les femmes des montagnes voisines y vendent souvent leurs produits, vêtues de leur tissu rayé traditionnel et coiffées de grands chapeaux de paille.",
            "Cherchez les tanneries traditionnelles et les ateliers de cuivre et de bois, où l'on voit des gestes transmis depuis des générations.",
          ],
        },
        {
          heading: "Que voir autour de la médina ?",
          paragraphs: [
            "La place Hassan II, près du palais royal, relie la médina à la ville de l'époque espagnole, avec ses façades blanches et ses balcons. Près de Bab Okla, l'école d'artisanat Dar Sanaa forme les jeunes au zellige, au plâtre sculpté et au bois peint : l'endroit idéal pour voir ces métiers en action. Le soir, une balade dans les rues espagnoles et un repas de plats locaux dans un restaurant de la médina terminent bien la journée.",
            "Tétouan est aussi la porte des plages méditerranéennes de Martil et M'diq, et de Chefchaouen dans la montagne. Le plus simple pour s'y rendre : un taxi privé depuis Tanger ou l'aéroport, avec voiture et chauffeur pour votre groupe seul, réservé sur WhatsApp.",
          ],
        },
        {
          heading: "Conseils pour la visite",
          paragraphs: [
            "Les marchés sont les plus animés le matin, tandis que la fin d'après-midi se prête à une balade dans le quartier espagnol. Les ruelles montent et descendent : chaussures confortables indispensables. Un plan sur papier ou sur téléphone aide au début, mais se perdre un peu fait partie du plaisir. Adoptez une tenue correcte, la ville est conservatrice et très habitée, et demandez avant de photographier quelqu'un.",
          ],
        },
      ],
      faq: [
        {
          q: "La médina de Tétouan vaut-elle la visite ?",
          a: "Oui, surtout si vous cherchez une médina authentique et peu fréquentée. Ses souks d'artisans et son héritage andalou la rendent très différente des grandes villes touristiques du Sud.",
        },
        {
          q: "Pourquoi la médina de Tétouan est-elle classée à l'UNESCO ?",
          a: "Parce qu'elle est l'une des médinas les plus complètes et les mieux préservées du Maroc, avec ses remparts, ses portes et un tissu urbain marqué par l'héritage andalou.",
        },
        {
          q: "Pourquoi Tétouan est-elle appelée la colombe blanche ?",
          a: "Le surnom vient de ses maisons blanches étalées sur la colline au pied des montagnes, qui donnent de loin une vieille ville toute blanche.",
        },
        {
          q: "Faut-il un guide pour visiter la médina de Tétouan ?",
          a: "Ce n'est pas obligatoire, mais un guide officiel aide beaucoup lors d'une première visite pour comprendre les quartiers et trouver les ateliers. Ensuite, on s'y promène facilement seul.",
        },
      ],
    },
  },
  "martil-beach": {
    en: {
      name: "Martil and M'diq beaches",
      title: "Martil Beach and M'diq Beach, Morocco: Tetouan Coast Guide | AtlasTaxiTransfers",
      description: "Martil beach and M'diq beach near Tetouan: Mediterranean sand, seafront promenades, fishing harbour and summer tips. Book a private taxi on WhatsApp.",
      h1: "Martil beach and M'diq beach, the seaside of Tetouan",
      intro: "Martil beach is the closest Mediterranean shore to Tetouan, a long sandy bay with a busy seafront promenade and a real holiday atmosphere in summer. A little further north, M'diq adds a fishing harbour, more beaches and a lively waterfront. Together they are where the people of northern Morocco come to swim.",
      sections: [
        {
          heading: "Martil beach, Tetouan's seaside",
          paragraphs: [
            "Martil was long the port of Tetouan, at the mouth of the river that flows down from the city towards the sea. Today it is a seaside town with a wide beach of fine sand and a long promenade lined with cafés and ice-cream stalls. In the evening, families stroll along the seafront, children play on the sand and the whole town seems to be outside.",
            "Martil beach in Morocco feels very local: in summer you will hear Darija, Spanish and French, as many Moroccans living abroad come home for the holidays on this coast.",
          ],
        },
        {
          heading: "M'diq beach and its fishing harbour",
          paragraphs: [
            "North of Martil, M'diq is a fishing port turned resort. Its harbour is busy with blue and white boats, and returning fishermen bring in the catch that ends up grilled in the nearby restaurants. Long known by its old Spanish name, Rincón, the town has a central beach right next to the harbour and a modern seafront.",
            "Beyond the town, the coast continues with more beaches between the sea and the Rif hills, including Kabila beach, a popular spot for summer days.",
          ],
        },
        {
          heading: "Tamuda Bay, a string of beaches",
          paragraphs: [
            "This whole stretch of shore, from Martil to the north of M'diq, is often called Tamuda Bay. Beaches follow one another, some lively with cafés and families, others calmer and wider. The water is generally calmer than on the Atlantic coast, which makes it pleasant for swimming, and the green hills behind the beaches frame the view.",
            "The coast is also a good base for exploring the north: the medina of Tetouan is close by, and Chefchaouen is reachable for a day in the mountains. The easiest way to get here is by private taxi from Tangier, Tetouan or the airport, with a car and driver for your group only, booked on WhatsApp.",
          ],
        },
        {
          heading: "What to do on the Tetouan coast",
          paragraphs: [
            "Swim and relax on the sand, walk the promenades at sunset, and watch the fishing boats come back to M'diq harbour. Grilled sardines, fish and seafood are the local favourites. Outside the summer season, the beaches become wide and quiet, perfect for a long walk along the water with the mountains in the background.",
          ],
        },
        {
          heading: "Tips for your visit",
          paragraphs: [
            "July and August are by far the busiest months, so arrive early in the day to find space on the sand. Spring and early autumn are calmer and still mild. Even on the Mediterranean, watch the flags and avoid swimming when the sea is rough. Bring sun protection, as shade is rare on the beach.",
          ],
        },
      ],
      faq: [
        {
          q: "Is Martil beach worth visiting?",
          a: "Yes, if you enjoy lively Moroccan seaside towns. The beach is wide and sandy, the promenade is fun in the evening, and it combines easily with a visit to Tetouan.",
        },
        {
          q: "When are Martil and M'diq beaches the busiest?",
          a: "In July and August, when families from all over Morocco and abroad spend their holidays on this coast. Outside summer, they are much quieter.",
        },
        {
          q: "What is the weather like at Martil beach?",
          a: "Summers are warm and sunny, ideal for swimming. Winters are mild but can be wet and windy, with fewer people and a quieter atmosphere.",
        },
        {
          q: "Are Martil and M'diq good for families?",
          a: "Yes. The beaches are wide and sandy and the sea is often calmer than on the Atlantic, but always keep an eye on children and on the flags.",
        },
      ],
    },
    fr: {
      name: "Plages de Martil et M'diq",
      title: "Plage Martil et plage M'diq : guide de la côte de Tétouan | AtlasTaxiTransfers",
      description: "Plage Martil et plage M'diq près de Tétouan : sable méditerranéen, promenades, port de pêche et conseils pour l'été. Taxi privé à réserver par WhatsApp.",
      h1: "Plage Martil et plage M'diq, le bord de mer de Tétouan",
      intro: "La plage de Martil est le rivage méditerranéen le plus proche de Tétouan, une longue baie de sable avec une promenade animée et une vraie ambiance de vacances en été. Un peu plus au nord, M'diq ajoute son port de pêche, d'autres plages et un front de mer vivant. C'est ici que les habitants du nord du Maroc viennent se baigner.",
      sections: [
        {
          heading: "La plage de Martil, le bord de mer de Tétouan",
          paragraphs: [
            "Martil fut longtemps le port de Tétouan, à l'embouchure de l'oued qui descend de la ville vers la mer. C'est aujourd'hui une station balnéaire avec une large plage de sable fin et une longue promenade bordée de cafés et de glaciers. Le soir, les familles flânent sur le front de mer, les enfants jouent sur le sable et toute la ville semble dehors.",
            "La plage de Martil, au Maroc, reste très populaire : en été, on y entend la darija, l'espagnol et le français, car de nombreux Marocains de l'étranger reviennent passer leurs vacances sur cette côte.",
          ],
        },
        {
          heading: "Plage de M'diq et port de pêche",
          paragraphs: [
            "Au nord de Martil, M'diq est un port de pêche devenu station balnéaire. Son port est rempli de barques bleues et blanches, et les pêcheurs y débarquent les prises qui finissent grillées dans les restaurants voisins. Longtemps connue sous son ancien nom espagnol, Rincón, la ville possède une plage centrale juste à côté du port et un front de mer moderne.",
            "Au-delà de la ville, la côte continue avec d'autres plages entre la mer et les collines du Rif, comme la plage de Kabila, très appréciée en été.",
          ],
        },
        {
          heading: "Tamuda Bay : quelle est la meilleure plage ?",
          paragraphs: [
            "Toute cette portion de côte, de Martil jusqu'au nord de M'diq, est souvent appelée Tamuda Bay. Les plages se succèdent : certaines animées avec cafés et familles, d'autres plus calmes et plus larges. Il n'y a pas une seule meilleure plage, tout dépend de l'ambiance que vous cherchez. L'eau est en général plus calme que sur l'Atlantique, et les collines vertes forment un beau décor.",
            "La côte est aussi une bonne base pour découvrir le Nord : la médina de Tétouan est toute proche et Chefchaouen se visite pour une journée en montagne. Le plus simple pour venir : un taxi privé depuis Tanger, Tétouan ou l'aéroport, avec voiture et chauffeur pour votre groupe seul, réservé sur WhatsApp.",
          ],
        },
        {
          heading: "Que faire sur la côte de Tétouan ?",
          paragraphs: [
            "Baignade et farniente sur le sable, balade sur les promenades au coucher du soleil, retour des barques au port de M'diq : voilà le programme. Sardines grillées, poisson et fruits de mer sont les spécialités locales. Hors saison, les plages deviennent vastes et paisibles, idéales pour une longue marche au bord de l'eau avec la montagne en toile de fond.",
          ],
        },
        {
          heading: "Conseils pour la visite",
          paragraphs: [
            "Juillet et août sont de loin les mois les plus fréquentés : arrivez tôt pour trouver de la place sur le sable. Le printemps et le début de l'automne sont plus calmes et encore doux. Même en Méditerranée, surveillez les drapeaux et évitez la baignade par mer agitée. Prévoyez une protection solaire, l'ombre est rare sur la plage.",
          ],
        },
      ],
      faq: [
        {
          q: "Que vaut la plage de Martil, d'après les avis ?",
          a: "Les visiteurs apprécient sa grande plage de sable, sa promenade animée le soir et sa proximité avec Tétouan. En plein été, beaucoup trouvent qu'il y a foule : venez tôt ou hors saison pour plus de calme.",
        },
        {
          q: "Quand les plages de Martil et M'diq sont-elles les plus fréquentées ?",
          a: "En juillet et en août, quand des familles de tout le Maroc et de l'étranger passent leurs vacances sur cette côte. Le reste de l'année, elles sont beaucoup plus calmes.",
        },
        {
          q: "Quelle est la météo à la plage de Martil ?",
          a: "Les étés sont chauds et ensoleillés, parfaits pour la baignade. Les hivers sont doux mais peuvent être pluvieux et venteux, avec une ambiance bien plus tranquille.",
        },
        {
          q: "Martil et M'diq conviennent-elles aux familles ?",
          a: "Oui. Les plages sont larges et sablonneuses et la mer souvent plus calme que sur l'Atlantique, mais gardez toujours un œil sur les enfants et sur les drapeaux.",
        },
      ],
    },
  },
  "chefchaouen-medina": {
    en: {
      name: "Chefchaouen blue medina",
      title: "Chefchaouen Blue City: History, Things to Do and Tips | AtlasTaxiTransfers",
      description: "Chefchaouen blue city in Morocco: why the medina is blue, its history, the kasbah, things to do and tips for calm photos. Book a private taxi on WhatsApp.",
      h1: "Chefchaouen, the blue city of Morocco",
      intro: "Chefchaouen, the blue city of northern Morocco, is a small medina of blue lanes, stairs and doorways set against the Rif mountains. It is one of the most photographed places in the country, yet it remains a calm mountain town where life moves slowly. Here is what to know about its history, its colour and how to enjoy it.",
      sections: [
        {
          heading: "Chefchaouen history: a fortress in the Rif",
          paragraphs: [
            "Chefchaouen was founded in 1471 by Moulay Ali ben Rachid as a fortress in the mountains. It later welcomed Muslim and Jewish families from Andalusia, whose influence shows in the whitewashed houses, tiled roofs and small squares. The town stayed isolated for a long time, which helped preserve its old character.",
            "Its name is usually explained as a reference to the two peaks that rise above it like horns. Chefchaouen sits in the Rif mountains of northern Morocco, not in the Atlas, and the green slopes around it are part of its charm.",
          ],
        },
        {
          heading: "Why is Chefchaouen blue?",
          paragraphs: [
            "This is the question every visitor asks, and there is no single proven answer. Several explanations circulate, linked to tradition, to the cool look of the colour in summer, or simply to the pleasure of keeping the town beautiful. What is certain is that residents keep repainting their walls, doors and steps in many shades of blue, and that this tradition is what made the medina famous around the world.",
          ],
        },
        {
          heading: "Things to do in Chefchaouen, Morocco",
          paragraphs: [
            "Wander without a plan through the lanes, where every corner reveals a new shade of blue, with flower pots and painted doors. Outa el Hammam square is the heart of the town, lined with cafés facing the red-walled kasbah and the Great Mosque with its eight-sided minaret.",
            "The kasbah, with its garden and towers, is one of the oldest parts of the town and today hosts a small museum. Walk down to Ras el-Maa, the spring where the river comes out of the mountain and where small cascades run beside the old washing place. Then climb to the Spanish Mosque on the hill, built during the Spanish period, for the view over the whole blue city at sunset. Local goat cheese and woven wool blankets are typical things to taste and bring home.",
          ],
        },
        {
          heading: "Waterfalls and nature around Chefchaouen",
          paragraphs: [
            "The mountains around Chefchaouen are a paradise for walkers. The Akchour waterfalls, in the Talassemtane national park, are the best-known natural outing from the town, with river pools and green gorges. A full day there pairs well with a night in the medina.",
            "Chefchaouen also combines easily with Tetouan and the Mediterranean coast. The easiest way to get there is by private taxi from Tangier, Fès or the airport, with a car and driver for your group only, booked on WhatsApp.",
          ],
        },
        {
          heading: "Tips for your visit",
          paragraphs: [
            "Come early in the morning for empty lanes and soft light, and wear comfortable shoes, as the medina is all slopes and steps. Spring and autumn are the most pleasant seasons, while winters in the mountains can be cold and rainy. People live in these lanes: ask before photographing anyone and do not sit on doorsteps for pictures. The Great Mosque is reserved for Muslims.",
          ],
        },
      ],
      faq: [
        {
          q: "Is Chefchaouen worth visiting?",
          a: "Yes. Its blue lanes are unique in Morocco, the mountain setting is beautiful, and the calm pace is a welcome change from the big cities.",
        },
        {
          q: "How many days in Chefchaouen?",
          a: "One day is enough to see the medina, the main square and the sunset viewpoint. Staying one or two nights lets you enjoy the empty lanes in the morning and add the Akchour waterfalls.",
        },
        {
          q: "What is Chefchaouen known for?",
          a: "It is known above all for its blue-painted medina, but also for its kasbah, its mountain setting in the Rif, its goat cheese and its woven blankets.",
        },
        {
          q: "Is Chefchaouen in the Atlas mountains?",
          a: "No, Chefchaouen is in the Rif mountains of northern Morocco, closer to Tangier and Tetouan than to the Atlas.",
        },
      ],
    },
    fr: {
      name: "Médina bleue de Chefchaouen",
      title: "Chefchaouen, ville bleue : histoire, que voir et conseils | AtlasTaxiTransfers",
      description: "Chefchaouen, la ville bleue du Maroc : pourquoi elle est bleue, son histoire, la kasbah, que voir et nos conseils photo. Réservez votre taxi privé sur WhatsApp.",
      h1: "Chefchaouen, la ville bleue du Maroc",
      intro: "Chefchaouen, la ville bleue du nord du Maroc, est une petite médina de ruelles, d'escaliers et de portes bleus adossée aux montagnes du Rif. C'est l'un des lieux les plus photographiés du pays, mais aussi une ville de montagne paisible où la vie prend son temps. Voici l'essentiel sur son histoire, sa couleur et la meilleure façon d'en profiter.",
      sections: [
        {
          heading: "Chefchaouen, histoire d'une forteresse du Rif",
          paragraphs: [
            "Chefchaouen a été fondée en 1471 par Moulay Ali ben Rachid, comme forteresse dans la montagne. Elle a ensuite accueilli des familles musulmanes et juives venues d'Andalousie, dont l'influence se voit dans les maisons chaulées, les toits de tuiles et les petites places. Longtemps isolée, la ville a gardé son caractère ancien.",
            "Son nom est généralement expliqué par les deux sommets qui la dominent, comme des cornes. Chefchaouen se trouve dans le Rif, au nord du Maroc, et non dans l'Atlas : ses pentes verdoyantes font partie de son charme.",
          ],
        },
        {
          heading: "Chefchaouen, ville bleue : pourquoi ?",
          paragraphs: [
            "C'est la question que tout le monde se pose, et il n'existe pas de réponse unique prouvée. Plusieurs explications circulent, liées à la tradition, à la fraîcheur que la couleur évoque en été, ou tout simplement au plaisir d'embellir la ville. Ce qui est certain, c'est que les habitants repeignent sans cesse murs, portes et marches dans toutes les nuances de bleu, et que cette tradition a rendu la médina célèbre dans le monde entier.",
          ],
        },
        {
          heading: "Que voir à Chefchaouen ?",
          paragraphs: [
            "Flânez au hasard des ruelles, où chaque recoin offre une nouvelle nuance de bleu, avec des pots de fleurs et des portes peintes. La place Outa el Hammam est le cœur de la ville, bordée de cafés face à la kasbah aux murs rouges et à la Grande Mosquée et son minaret octogonal.",
            "La kasbah, avec son jardin et ses tours, est l'une des parties les plus anciennes de la ville et abrite aujourd'hui un petit musée. Descendez jusqu'à Ras el-Maa, la source où la rivière sort de la montagne, avec ses petites cascades près de l'ancien lavoir. Montez ensuite à la mosquée espagnole sur la colline, bâtie à l'époque espagnole, pour admirer toute la ville bleue au coucher du soleil. Le fromage de chèvre local et les couvertures en laine tissée sont les souvenirs typiques.",
          ],
        },
        {
          heading: "Cascades et nature autour de Chefchaouen",
          paragraphs: [
            "Les montagnes autour de Chefchaouen sont un paradis pour les marcheurs. Les cascades d'Akchour, dans le parc national de Talassemtane, sont la sortie nature la plus connue, avec leurs vasques et leurs gorges verdoyantes. Une journée là-bas se marie bien avec une nuit dans la médina.",
            "Chefchaouen se combine aussi facilement avec Tétouan et la côte méditerranéenne. Le plus simple pour s'y rendre : un taxi privé depuis Tanger, Fès ou l'aéroport, avec voiture et chauffeur pour votre groupe seul, réservé sur WhatsApp.",
          ],
        },
        {
          heading: "Conseils pour la visite",
          paragraphs: [
            "Venez tôt le matin pour les ruelles vides et la lumière douce, et mettez de bonnes chaussures : la médina n'est que pentes et escaliers. Le printemps et l'automne sont les saisons les plus agréables, l'hiver en montagne peut être froid et pluvieux. Les ruelles sont habitées : demandez avant de photographier quelqu'un et ne vous asseyez pas sur les seuils pour les photos. La Grande Mosquée est réservée aux musulmans.",
          ],
        },
      ],
      faq: [
        {
          q: "Visiter Chefchaouen : combien de jours prévoir ?",
          a: "Une journée suffit pour la médina, la place principale et le belvédère du coucher du soleil. Une ou deux nuits permettent de profiter des ruelles vides au petit matin et d'ajouter les cascades d'Akchour.",
        },
        {
          q: "Peut-on visiter Chefchaouen en un jour ?",
          a: "Oui, une journée bien remplie permet de voir l'essentiel : ruelles bleues, kasbah, Ras el-Maa et mosquée espagnole. Rester une nuit rend toutefois la visite bien plus détendue.",
        },
        {
          q: "Chefchaouen vaut-elle le détour ?",
          a: "Oui. Ses ruelles bleues sont uniques au Maroc, le cadre de montagne est superbe, et son rythme paisible change des grandes villes.",
        },
        {
          q: "Pourquoi Chefchaouen est-elle bleue ?",
          a: "Il existe plusieurs explications, sans réponse unique prouvée. Ce qui est certain, c'est que les habitants repeignent régulièrement leurs maisons en bleu et font vivre la tradition.",
        },
      ],
    },
  },
  "akchour-waterfalls": {
    en: {
      name: "Akchour waterfalls",
      title: "Akchour Waterfalls Hike from Chefchaouen & God's Bridge | AtlasTaxiTransfers",
      description: "Akchour waterfalls near Chefchaouen: the river hike, turquoise pools, God's Bridge and tips on difficulty and season. Book a private taxi on WhatsApp.",
      h1: "Akchour waterfalls: the river hike and God's Bridge near Chefchaouen",
      intro: "The Akchour waterfalls are the best-loved nature escape in northern Morocco, hidden in a green valley of the Rif mountains near Chefchaouen. A trail follows a clear river through limestone gorges to cascades, turquoise pools and a huge natural rock arch known as God's Bridge. It is a simple, refreshing day out that suits hikers and families alike.",
      sections: [
        {
          heading: "Akchour waterfalls, Morocco: a river in Talassemtane National Park",
          paragraphs: [
            "Akchour sits inside Talassemtane National Park, which protects a mountain landscape of limestone peaks, cedar and fir forests and deep gorges. Over a very long time, the river has cut its way through the rock, leaving a chain of waterfalls, pools and narrow passages. The water stays remarkably clear and takes on green and turquoise tones in the sunlight.",
            "The site has become a favourite outing for Moroccan families and for travellers staying in Chefchaouen. Near the start of the trails it can feel busy, with small cafés and stalls by the water, but the valley quickly becomes wilder as you walk further in.",
          ],
        },
        {
          heading: "The Akchour waterfalls hike: two trails to choose from",
          paragraphs: [
            "From the trailhead, the river path heads upstream past a first series of small waterfalls and pools, then continues deeper into the valley to the grande cascade, the largest fall of the gorge. The path crosses rocks, small bridges and sometimes the river itself, which is part of the fun.",
            "The second route climbs above the gorge to the natural bridge, a great arch of rock spanning the canyon. Many visitors do one trail; fit walkers with a full day can do both. A local guide is easy to find at the start if you prefer company and explanations along the way.",
          ],
        },
        {
          heading: "Akchour waterfalls and God's Bridge",
          paragraphs: [
            "God's Bridge, called Pont de Dieu in French, is one of the most striking natural sights of the Rif. The river has hollowed out the rock beneath it, leaving a high stone arch over the water. From the path you can look down into the canyon and appreciate how the landscape was shaped. It is a superb photo spot, especially when the light enters the gorge.",
          ],
        },
        {
          heading: "Hike difficulty and practical tips",
          paragraphs: [
            "The walk to the first pools is accessible to most people in reasonable shape, including older children who are used to walking. The routes to the grande cascade and to God's Bridge are longer, steeper and rockier, so good fitness and sure feet help.",
            "Wear shoes with a good grip that you do not mind getting wet, and bring water, a snack, sun protection and a light layer. The falls are at their most powerful in spring after the winter rains and become gentler in late summer. Avoid the gorge in heavy rain, when the river can rise quickly. On summer weekends, set off early to enjoy the trail before the crowds.",
          ],
        },
        {
          heading: "A waterfall near Chefchaouen to combine with the blue city",
          paragraphs: [
            "Akchour is the classic waterfall near Chefchaouen, and most visitors pair it with a stay in the blue city, enjoying the medina in the evening after a day in nature. It also works as a day trip from Tangier or Tetouan for travellers exploring the north. The easiest way to reach the trailhead is by private taxi from Chefchaouen, Tangier or Fès, with a driver for your group only.",
          ],
        },
      ],
      faq: [
        {
          q: "Is the Akchour waterfalls hike difficult?",
          a: "The first section is easy to moderate and suits most walkers. The paths to the big waterfall and to God's Bridge are more demanding, with climbs, rocky ground and river crossings, so allow a full day and go at your own pace.",
        },
        {
          q: "Can you swim at the Akchour waterfalls?",
          a: "Yes, many people swim in the pools when it is warm. The water is cold and the rocks are slippery, so enter carefully and never jump without checking the depth first.",
        },
        {
          q: "Is Akchour suitable for children?",
          a: "Children who are used to walking usually love the first pools and the river path. The longer trails are better for older kids and teenagers. Keep a close eye on them near the water and on wet rocks.",
        },
        {
          q: "Is there an entrance fee or opening time?",
          a: "Access arrangements, parking and guide rates can change, so check on site or locally before you go. Plan to arrive in the morning to make the most of daylight on the trails.",
        },
      ],
    },
    fr: {
      name: "Cascades d'Akchour",
      title: "Cascade Akchour : randonnée et pont de Dieu, Chefchaouen | AtlasTaxiTransfers",
      description: "Cascade Akchour près de Chefchaouen : randonnée au fil de la rivière, vasques turquoise, pont de Dieu et conseils de saison. Réservez un taxi privé sur WhatsApp.",
      h1: "Cascade Akchour : randonnée, vasques et pont de Dieu près de Chefchaouen",
      intro: "La cascade Akchour est la sortie nature préférée du nord du Maroc, cachée dans une vallée verdoyante du Rif, près de Chefchaouen. Un sentier remonte une rivière limpide à travers des gorges calcaires jusqu'à des cascades, des vasques turquoise et une immense arche rocheuse appelée le pont de Dieu. Une journée simple et rafraîchissante, qui plaît autant aux randonneurs qu'aux familles.",
      sections: [
        {
          heading: "Cascade Akchour, Maroc : une rivière au cœur du parc de Talassemtane",
          paragraphs: [
            "Akchour se trouve dans le parc national de Talassemtane, qui protège un massif de sommets calcaires, de forêts de cèdres et de sapins et de gorges profondes. Au fil du temps, la rivière a creusé la roche et laissé derrière elle une succession de cascades, de bassins et de passages étroits. L'eau reste d'une grande clarté et prend des reflets verts et turquoise au soleil.",
            "Le site est devenu une sortie incontournable pour les familles marocaines et pour les voyageurs qui séjournent à Chefchaouen. Près du départ des sentiers, l'ambiance est animée, avec de petits cafés au bord de l'eau, mais la vallée redevient vite sauvage à mesure que l'on s'enfonce dans les gorges.",
          ],
        },
        {
          heading: "La randonnée de la cascade Akchour : deux sentiers au choix",
          paragraphs: [
            "Depuis le départ, le sentier de la rivière remonte vers une première série de petites cascades et de vasques, puis continue au fond de la vallée jusqu'à la grande cascade d'Akchour, la chute la plus imposante des gorges. Le chemin passe sur des rochers, de petites passerelles et parfois dans la rivière elle-même, ce qui fait partie du plaisir.",
            "Le second itinéraire grimpe au-dessus des gorges jusqu'au pont naturel. Beaucoup de visiteurs choisissent un seul sentier ; les bons marcheurs qui disposent d'une journée complète peuvent faire les deux. Il est facile de trouver un guide local au départ si vous souhaitez être accompagné.",
          ],
        },
        {
          heading: "Le pont de Dieu, l'autre merveille d'Akchour",
          paragraphs: [
            "Le pont de Dieu est l'un des paysages naturels les plus spectaculaires du Rif. La rivière a évidé la roche en dessous, laissant une haute arche de pierre suspendue au-dessus de l'eau. Depuis le sentier, on plonge le regard dans le canyon et l'on mesure la force de l'érosion. C'est un superbe point de vue pour la photo, surtout quand la lumière entre dans la gorge.",
          ],
        },
        {
          heading: "Difficulté, saison et conseils pratiques",
          paragraphs: [
            "La marche jusqu'aux premières vasques est accessible à la plupart des personnes en forme. Les chemins vers la grande cascade et le pont de Dieu sont plus longs, plus raides et plus rocailleux : mieux vaut avoir le pied sûr.",
            "Portez des chaussures qui accrochent et que vous acceptez de mouiller, et emportez de l'eau, un en-cas, une protection solaire et une petite laine. Les cascades sont les plus puissantes au printemps, après les pluies d'hiver, et plus calmes en fin d'été. Évitez les gorges par fortes pluies, quand la rivière peut monter vite. Le week-end en été, partez tôt pour profiter du sentier avant la foule.",
          ],
        },
        {
          heading: "Cascade Akchour depuis Chefchaouen ou Tanger",
          paragraphs: [
            "La plupart des voyageurs découvrent Akchour depuis Chefchaouen : une journée en pleine nature, puis une soirée dans les ruelles bleues de la médina. La cascade se visite aussi depuis Tanger ou Tétouan lors d'un circuit dans le nord. Le plus simple pour rejoindre le départ des sentiers est un taxi privé depuis Chefchaouen, Tanger ou Fès, avec un chauffeur pour votre groupe uniquement.",
          ],
        },
      ],
      faq: [
        {
          q: "La randonnée de la cascade Akchour est-elle difficile ?",
          a: "La première partie est facile à modérée et convient à la plupart des marcheurs. Les sentiers vers la grande cascade et le pont de Dieu sont plus exigeants, avec des montées, des rochers et des passages dans l'eau : prévoyez une journée entière et avancez à votre rythme.",
        },
        {
          q: "Peut-on faire la cascade Akchour avec des enfants ?",
          a: "Oui, les enfants habitués à marcher adorent les premières vasques et le chemin de la rivière. Les longs sentiers conviennent mieux aux plus grands. Surveillez-les de près au bord de l'eau et sur les rochers mouillés.",
        },
        {
          q: "Peut-on se baigner à Akchour ?",
          a: "Oui, beaucoup de visiteurs se baignent dans les vasques quand il fait chaud. L'eau est froide et les rochers glissants : entrez prudemment et ne sautez jamais sans vérifier la profondeur.",
        },
        {
          q: "Quels sont les prix et les horaires à Akchour ?",
          a: "Les conditions d'accès, le stationnement et les tarifs des guides peuvent changer : renseignez-vous sur place avant de partir. Arrivez plutôt le matin pour profiter de la lumière du jour sur les sentiers.",
        },
      ],
    },
  },
  "essaouira-skala": {
    en: {
      name: "Skala ramparts of Essaouira",
      title: "Skala Essaouira: Sea Ramparts, Cannons & Game of Thrones | AtlasTaxiTransfers",
      description: "Skala Essaouira: walk the sea bastion with its old cannons, see the Game of Thrones setting and catch the sunset over the Atlantic. Book a private taxi on WhatsApp.",
      h1: "Skala Essaouira: the sea ramparts of Mogador",
      intro: "The Skala of Essaouira is the town's great sea bastion, a long stone terrace lined with old cannons, with Atlantic waves breaking on the rocks below. It is the most famous view of Essaouira and the best place in town to watch the sun go down. Locals often spell it Sqala, from the Arabic word for a fortified platform.",
      sections: [
        {
          heading: "History of the Skala fortress of Essaouira",
          paragraphs: [
            "In the 18th century, Sultan Mohammed ben Abdallah decided to build a new fortified port on this stretch of coast, then known as Mogador, to open Morocco to trade with Europe and Africa. The plans for the walls and bastions were drawn by a French engineer, Théodore Cornut, who combined the military architecture of his time with Moroccan building traditions.",
            "The result is a rare blend: a European-style fortress protecting a Moroccan medina. The whole medina of Essaouira is listed as a UNESCO World Heritage site, and the Skala remains its most emblematic part, a reminder that this peaceful town was designed as a strategic Atlantic stronghold.",
          ],
        },
        {
          heading: "Essaouira Skala de la Ville: cannons and ocean views",
          paragraphs: [
            "The Skala de la Ville runs along the town side of the medina, facing the open ocean. Climb the ramp onto the platform and walk past the long row of bronze cannons pointing out to sea. Below, the waves hit the black rocks with spray and noise, and on clear days you can see the islands offshore.",
            "Underneath the ramparts, in the old vaulted storerooms, woodworkers carve and polish thuya wood, a fragrant local wood used for boxes, chess sets and small furniture. Watching them at work is one of the pleasures of this corner of the medina, and the scent of the wood fills the lanes.",
          ],
        },
        {
          heading: "The port Skala of Essaouira",
          paragraphs: [
            "On the harbour side stands a second bastion, the Skala du Port, guarding the entrance of the fishing port. Its square tower and walls overlook the blue boats, the busy quay and the bay. From the top, the view takes in the whole medina and the line of ramparts, making it the perfect complement to the town Skala.",
          ],
        },
        {
          heading: "Skala Essaouira and Game of Thrones",
          paragraphs: [
            "Fans of Game of Thrones will recognise the Skala: the ramparts and their row of cannons were used as a setting for scenes of the series. The sea walls of Essaouira also appear in many other films and music videos, as their light and wild ocean backdrop are hard to imitate anywhere else.",
          ],
        },
        {
          heading: "Tips for visiting the old Skala",
          paragraphs: [
            "Essaouira is windy for much of the year, so bring a jacket or a scarf, even when the sun is out. The end of the afternoon is the magic moment, when the low sun turns the stone golden and the sky glows over the ocean. Mornings are calmer if you prefer to take photos without people. Watch your step near the edge, as the stones are uneven and the walls have few railings.",
            "The ramparts can be seen fairly quickly, but most visitors spend a full day in Essaouira, between the Skala, the medina, the port and the beach. The easiest way to get there is by private taxi from Marrakech, Agadir or the airport.",
          ],
        },
      ],
      faq: [
        {
          q: "Was Game of Thrones filmed at the Skala in Essaouira?",
          a: "Yes, scenes of the series were filmed in Essaouira, and the Skala with its cannons above the sea is one of the easiest places for fans to recognise.",
        },
        {
          q: "What does Skala mean?",
          a: "Skala, often written Sqala, refers to a fortified platform or bastion facing the sea. Essaouira has two: the Skala de la Ville on the ocean side and the Skala du Port by the harbour.",
        },
        {
          q: "Is there an entrance fee or opening time for the Skala?",
          a: "The town Skala is part of the medina and is generally open to walkers, while access to the port bastion may be managed separately. Fees and times can change, so check on site before your visit.",
        },
        {
          q: "When is the best time to visit the Skala?",
          a: "Late afternoon and sunset give the warmest light and the best ocean views. Come in the morning if you prefer a quieter visit.",
        },
      ],
    },
    fr: {
      name: "Remparts de la Skala d'Essaouira",
      title: "Skala Essaouira : remparts, canons et décor de Game of Thrones | AtlasTaxiTransfers",
      description: "Skala Essaouira : les remparts face à l'océan, la rangée de canons, le décor de Game of Thrones et le coucher du soleil. Réservez votre taxi privé sur WhatsApp.",
      h1: "Skala Essaouira : les remparts de Mogador face à l'Atlantique",
      intro: "La Skala d'Essaouira est le grand bastion de la ville face à la mer, une longue terrasse de pierre bordée de vieux canons, avec les vagues de l'Atlantique qui se brisent sur les rochers en contrebas. C'est la vue la plus célèbre d'Essaouira et le meilleur endroit pour admirer le coucher du soleil. On l'écrit souvent Sqala, d'un mot arabe qui désigne une plateforme fortifiée.",
      sections: [
        {
          heading: "Skala Essaouira : histoire d'un port fortifié",
          paragraphs: [
            "Au XVIIIe siècle, le sultan Mohammed ben Abdallah décide de bâtir ici un nouveau port fortifié, sur une côte alors appelée Mogador, afin d'ouvrir le Maroc au commerce avec l'Europe et l'Afrique. Les plans des remparts et des bastions sont confiés à un ingénieur français, Théodore Cornut, qui associe l'architecture militaire de son époque aux traditions marocaines.",
            "Le résultat est un mélange rare : une forteresse à l'européenne qui protège une médina marocaine. La médina d'Essaouira est inscrite au patrimoine mondial de l'UNESCO, et la Skala en reste la partie la plus emblématique, rappel que cette ville paisible fut conçue comme une place forte de l'Atlantique.",
          ],
        },
        {
          heading: "Essaouira, Skala de la Ville : canons et vue sur l'océan",
          paragraphs: [
            "La Skala de la Ville longe la médina côté océan. Montez la rampe jusqu'à la plateforme et longez la rangée de canons de bronze pointés vers le large. En contrebas, les vagues frappent les rochers noirs dans un fracas d'écume, et par temps clair on aperçoit les îles au large.",
            "Sous les remparts, dans les anciennes voûtes, des artisans sculptent et polissent le thuya, un bois local très parfumé dont on fait des coffrets, des échiquiers et de petits meubles. Les regarder travailler est l'un des plaisirs de ce coin de la médina, et l'odeur du bois flotte dans les ruelles.",
          ],
        },
        {
          heading: "La Sqala du Port d'Essaouira",
          paragraphs: [
            "Côté port se dresse un second bastion, la Skala du Port, qui garde l'entrée du port de pêche. Sa tour carrée et ses murs dominent les barques bleues, le quai animé et la baie. Du sommet, la vue embrasse toute la médina et la ligne des remparts : le complément idéal de la Skala de la Ville.",
          ],
        },
        {
          heading: "La Skala d'Essaouira et Game of Thrones",
          paragraphs: [
            "Les fans de Game of Thrones reconnaîtront la Skala : les remparts et leurs canons ont servi de décor à des scènes de la série. Les murailles d'Essaouira apparaissent aussi dans bien d'autres films et clips, tant leur lumière et leur décor d'océan sauvage sont difficiles à reproduire ailleurs.",
          ],
        },
        {
          heading: "Conseils pour visiter la Skala",
          paragraphs: [
            "Essaouira est ventée une grande partie de l'année : prévoyez une veste ou une écharpe, même par beau temps. La fin d'après-midi est le moment magique, quand le soleil bas dore la pierre et que le ciel s'embrase au-dessus de l'océan. Le matin est plus calme pour les photos. Attention en bordure, les pierres sont inégales et les garde-corps rares.",
            "Les remparts se parcourent assez vite, mais la plupart des visiteurs passent une journée entière à Essaouira, entre la Skala, la médina, le port et la plage. Le plus simple pour s'y rendre est un taxi privé depuis Marrakech, Agadir ou l'aéroport.",
          ],
        },
      ],
      faq: [
        {
          q: "Game of Thrones a-t-il été tourné sur la Skala d'Essaouira ?",
          a: "Oui, des scènes de la série ont été tournées à Essaouira, et la Skala avec ses canons au-dessus de la mer est l'un des lieux que les fans reconnaissent le plus facilement.",
        },
        {
          q: "Que signifie Skala ?",
          a: "Skala, souvent écrit Sqala, désigne une plateforme fortifiée ou un bastion tourné vers la mer. Essaouira en compte deux : la Skala de la Ville côté océan et la Skala du Port côté port.",
        },
        {
          q: "Quels sont les horaires et le prix de la Skala d'Essaouira ?",
          a: "La Skala de la Ville fait partie de la médina et se parcourt en général librement, tandis que l'accès au bastion du port peut être géré à part. Tarifs et horaires peuvent changer : vérifiez sur place avant votre visite.",
        },
        {
          q: "Quel est le meilleur moment pour visiter la Skala ?",
          a: "La fin d'après-midi et le coucher du soleil offrent la lumière la plus chaude et les plus belles vues sur l'océan. Venez le matin si vous préférez le calme.",
        },
      ],
    },
  },
  "essaouira-port": {
    en: {
      name: "Essaouira fishing port",
      title: "Essaouira Port: Blue Boats, Fish Market & Grilled Fish | AtlasTaxiTransfers",
      description: "Essaouira port: blue fishing boats, the fish market on the quay, the boatyard and grilled fish by the harbour, plus tips for photos. Book a private taxi on WhatsApp.",
      h1: "Essaouira port: blue boats and the fish market",
      intro: "Essaouira port is a real working fishing harbour at the foot of the medina walls, packed with blue wooden boats and circled by noisy seagulls. It is one of the liveliest and most photogenic places on the Moroccan coast, and the place to taste fish that came out of the sea the same day.",
      sections: [
        {
          heading: "A fishing port that still works",
          paragraphs: [
            "Essaouira was built as a port in the 18th century, and fishing has stayed at the heart of town life ever since. Fishermen bring back sardines, sea bream, crabs, squid and many other species, which are sold straight on the quay to traders, restaurant owners and local families.",
            "The harbour is not a museum: nets are mended in the open, crates are carried back and forth and boats are pushed into the water. This everyday bustle, set against the old ramparts, is exactly what makes the port so captivating for visitors.",
          ],
        },
        {
          heading: "The Essaouira port fish market",
          paragraphs: [
            "When the boats come back, the catch is laid out on the quay and around the market stalls. Buyers inspect the fish, bargain loudly and load their crates, while seagulls wait for scraps. It is a fascinating scene to watch, even if you do not buy anything. Many locals pick their fish here and take it to be cooked nearby.",
          ],
        },
        {
          heading: "The boatyard and the blue boats",
          paragraphs: [
            "In the boatyard, carpenters still build and repair wooden boats by hand, shaping the hulls plank by plank. It is one of the rare places in Morocco where you can see this craft at work. The small blue boats lined up in the harbour, sometimes stacked on the quay, are the signature image of Essaouira and a favourite subject for photographers.",
          ],
        },
        {
          heading: "Essaouira port photos and the Skala du Port",
          paragraphs: [
            "For the best photos, walk to the end of the quay and look back at the medina, or climb the Skala du Port, the bastion that guards the harbour entrance. From the top you see the boats, the ramparts and the bay at once. The light is softest early in the morning and at the end of the afternoon, when the walls turn golden.",
          ],
        },
        {
          heading: "Eating fresh fish at the port",
          paragraphs: [
            "Near the port entrance, simple grill stalls display the day's fish and seafood. You choose what you want, they grill it on the spot and serve it with bread and salad at shared tables. Check what is included and agree on the price before they start cooking. Keep an eye on your plate: the seagulls are bold.",
            "The quay can be wet and slippery, so closed shoes are a good idea. A morning or an afternoon is plenty for the port, easily combined with the Skala, the medina and the beach. The easiest way to reach Essaouira is by private taxi from Marrakech, Agadir or the airport.",
          ],
        },
      ],
      faq: [
        {
          q: "Is Essaouira Portuguese?",
          a: "No. The town and its port were built in the 18th century for the Moroccan sultan Mohammed ben Abdallah, with walls designed by a French engineer. The Portuguese had an earlier presence on this coast, which is why some people call the fortifications Portuguese.",
        },
        {
          q: "Is Essaouira worth visiting?",
          a: "Yes. Its UNESCO-listed medina, sea ramparts and lively fishing port make it one of the most relaxed and charming towns in Morocco, ideal for a day trip or a few nights.",
        },
        {
          q: "When is Essaouira port most lively?",
          a: "In the morning and early afternoon, when the boats return and the catch is unloaded and sold on the quay.",
        },
        {
          q: "Can you swim in Essaouira?",
          a: "The long beach next to the medina is fine for a dip in calm conditions, but the ocean is cool and the wind is often strong, which is why the bay is popular for kitesurfing and windsurfing. Swimming is not allowed inside the port.",
        },
      ],
    },
    fr: {
      name: "Port de pêche d'Essaouira",
      title: "Port Essaouira : barques bleues, poisson frais et grillades | AtlasTaxiTransfers",
      description: "Port Essaouira : barques bleues, criée sur le quai, chantier naval et poisson grillé au pied des remparts, avec nos conseils photo. Réservez un taxi privé sur WhatsApp.",
      h1: "Port Essaouira : barques bleues et poisson du jour",
      intro: "Le port d'Essaouira est un vrai port de pêche en activité, au pied des remparts de la médina, rempli de barques en bois bleues et survolé par des mouettes bruyantes. C'est l'un des lieux les plus vivants et photogéniques de la côte marocaine, et l'endroit idéal pour goûter un poisson pêché le jour même.",
      sections: [
        {
          heading: "Essaouira, port de pêche toujours en activité",
          paragraphs: [
            "Essaouira a été construite comme un port au XVIIIe siècle, et la pêche est restée au cœur de la vie de la ville. Les pêcheurs rapportent sardines, dorades, crabes, calamars et bien d'autres espèces, vendus directement sur le quai aux commerçants, aux restaurateurs et aux familles.",
            "Ici, rien n'est figé : on raccommode les filets en plein air, on transporte les caisses, on met les barques à l'eau. Cette agitation quotidienne, sur fond de vieux remparts, fait tout le charme du port pour les visiteurs.",
          ],
        },
        {
          heading: "Le poisson du port d'Essaouira : la criée sur le quai",
          paragraphs: [
            "Au retour des bateaux, la pêche est étalée sur le quai et autour des étals. Les acheteurs examinent le poisson, négocient à voix haute et chargent leurs caisses, sous l'œil des mouettes qui guettent les restes. Un spectacle fascinant, même sans rien acheter. Beaucoup d'habitants choisissent ici leur poisson avant de le faire cuire tout près.",
          ],
        },
        {
          heading: "Le chantier naval et les barques bleues",
          paragraphs: [
            "Dans le chantier naval, des charpentiers construisent et réparent encore des bateaux en bois à la main, en assemblant les coques planche après planche. C'est l'un des rares endroits du Maroc où l'on peut observer ce savoir-faire. Les petites barques bleues alignées dans le port, parfois empilées sur le quai, sont l'image emblématique d'Essaouira et le sujet préféré des photographes.",
          ],
        },
        {
          heading: "Photos, Skala du Port et décor de Game of Thrones",
          paragraphs: [
            "Pour les plus belles photos, avancez jusqu'au bout du quai et retournez-vous vers la médina, ou montez sur la Skala du Port, le bastion qui garde l'entrée du port. De là-haut, on voit d'un seul coup d'œil les barques, les remparts et la baie. Les remparts de la ville ont d'ailleurs servi de décor à des scènes de Game of Thrones. La lumière est la plus douce tôt le matin et en fin d'après-midi.",
          ],
        },
        {
          heading: "Restaurant au port d'Essaouira : poisson grillé",
          paragraphs: [
            "Près de l'entrée du port, de simples stands de grillades exposent le poisson et les fruits de mer du jour. Vous choisissez, on vous les grille sur place et on vous les sert avec du pain et une salade, à des tables partagées. Vérifiez ce qui est compris et convenez du prix avant la cuisson. Surveillez votre assiette : les mouettes sont audacieuses.",
            "Le quai peut être mouillé et glissant : préférez des chaussures fermées. Une matinée ou un après-midi suffit pour le port, à combiner avec la Skala, la médina et la plage. Le plus simple pour rejoindre Essaouira est un taxi privé depuis Marrakech, Agadir ou l'aéroport.",
          ],
        },
      ],
      faq: [
        {
          q: "Quand le port d'Essaouira est-il le plus animé ?",
          a: "Le matin et en début d'après-midi, quand les barques rentrent et que la pêche est débarquée et vendue sur le quai.",
        },
        {
          q: "Où manger du poisson au port d'Essaouira ?",
          a: "Les stands de grillades à l'entrée du port cuisent le poisson et les fruits de mer que vous choisissez. Il existe aussi des restaurants autour du port et dans la médina. Convenez toujours du prix avant de commander.",
        },
        {
          q: "Essaouira est-elle une ville portugaise ?",
          a: "Non. La ville et son port ont été construits au XVIIIe siècle pour le sultan Mohammed ben Abdallah, sur des plans d'un ingénieur français. Les Portugais ont eu une présence plus ancienne sur cette côte, d'où la confusion fréquente.",
        },
        {
          q: "Peut-on se baigner à Essaouira ?",
          a: "La grande plage voisine de la médina permet de se baigner par temps calme, mais l'océan est frais et le vent souvent fort, ce qui fait de la baie un spot réputé de kitesurf et de planche à voile. La baignade est interdite dans le port.",
        },
      ],
    },
  },
  "portuguese-cistern": {
    en: {
      name: "Portuguese cistern of El Jadida",
      title: "Portuguese Cistern El Jadida: Columns, Light & Othello | AtlasTaxiTransfers",
      description: "Portuguese cistern El Jadida: a vaulted underground hall mirrored in water, where Orson Welles filmed Othello, with visit tips. Book a private taxi on WhatsApp.",
      h1: "The Portuguese cistern of El Jadida, Morocco",
      intro: "The Portuguese cistern of El Jadida is a vaulted underground hall hidden inside the walls of Mazagan, the old Portuguese city. Columns and arches rise from a thin sheet of water that reflects them like a mirror, while a single round opening in the ceiling lets in a beam of light. It is one of the most atmospheric monuments in Morocco.",
      sections: [
        {
          heading: "History of the Portuguese cistern",
          paragraphs: [
            "The Portuguese built the fortified city of Mazagan on the Atlantic coast in the 16th century, and this underground hall became its water reserve, a vital asset for a stronghold that could be besieged. After the Portuguese left in 1769, the town was abandoned for a time, then resettled in the 19th century under the name El Jadida.",
            "Over the years, the cistern was forgotten. It was rediscovered in the early 20th century and has since become the most famous sight of the old city. Together with the walls and lanes around it, it belongs to the Portuguese City of Mazagan, listed as a UNESCO World Heritage site.",
          ],
        },
        {
          heading: "What to see inside the cistern",
          paragraphs: [
            "Step down into the hall and give your eyes a moment to adjust to the half-light. Rows of sturdy stone columns support Gothic-style vaults, and the shallow water covering the floor reflects every arch, so the space seems twice as tall. The silence and the echo add to the impression of entering another world.",
            "Look for the round opening at the centre of the ceiling. When the sun is high, a column of light falls through it onto the water and lights up the stone around it. This play of light and reflection is the image everyone comes for, and it changes with the season and the weather.",
          ],
        },
        {
          heading: "Orson Welles and Othello",
          paragraphs: [
            "In the 1950s, the American director Orson Welles chose the cistern as a setting for scenes of his film adaptation of Othello. The columns, the reflections and the shafts of light gave his black-and-white images a dramatic, almost theatrical depth. Film lovers still visit the cistern partly for this reason.",
          ],
        },
        {
          heading: "El Jadida Portuguese city: around the cistern",
          paragraphs: [
            "The cistern sits in the heart of the Portuguese fortress town, so the visit naturally continues outside. Walk along the main lane of the old city, pass the former Portuguese church and climb onto the ramparts for views over the ocean, the port and the rooftops. The sea gate, which once let boats reach the city, is just a short stroll away.",
            "The name says a lot about the town's past: Mazagan was the Portuguese fortress, while El Jadida means 'the new one', the name given when the town came back to life.",
          ],
        },
        {
          heading: "Tips for your visit",
          paragraphs: [
            "Visit when the sun is high for the strongest beam of light, and try to come at a quiet moment to enjoy the reflections without a crowd. Speak softly, as the hall echoes. Photos work best without flash, using the natural light. The visit itself is short, so most people combine it with the ramparts and the lanes of the old city, and perhaps the beach. The easiest way to get there is by private taxi from Casablanca, Marrakech or the airport.",
          ],
        },
      ],
      faq: [
        {
          q: "Is the Portuguese cistern worth visiting?",
          a: "Yes. The visit is short, but the reflections and the beam of light make it one of the most striking monuments on the Atlantic coast, and it sits right in the old Portuguese city, next to the ramparts.",
        },
        {
          q: "Which film was shot in the Portuguese cistern?",
          a: "Orson Welles filmed scenes of his adaptation of Othello in the cistern, using its columns, arches and reflections as a natural set.",
        },
        {
          q: "What is the entry price and opening time of the cistern?",
          a: "Entry fees and opening times can change, so check them on site or with the local tourist office before you go.",
        },
      ],
    },
    fr: {
      name: "Citerne portugaise d'El Jadida",
      title: "Citerne portugaise El Jadida : colonnes, lumière et Othello | AtlasTaxiTransfers",
      description: "Citerne portugaise El Jadida : une salle voûtée qui se reflète dans l'eau, décor de l'Othello d'Orson Welles, et nos conseils de visite. Réservez un taxi privé.",
      h1: "La citerne portugaise d'El Jadida, joyau de la cité portugaise",
      intro: "La citerne portugaise d'El Jadida est une salle souterraine voûtée, cachée au cœur des remparts de Mazagan, l'ancienne cité portugaise. Ses colonnes et ses arcs se reflètent dans une fine couche d'eau comme dans un miroir, tandis qu'une unique ouverture ronde dans le plafond laisse tomber un rayon de lumière. C'est l'un des monuments les plus envoûtants du Maroc.",
      sections: [
        {
          heading: "Cité portugaise d'El Jadida : l'histoire de la citerne",
          paragraphs: [
            "Les Portugais bâtissent la cité fortifiée de Mazagan sur la côte atlantique au XVIe siècle, et cette salle souterraine devient sa réserve d'eau, un atout vital pour une place forte exposée aux sièges. Après le départ des Portugais en 1769, la ville reste un temps à l'abandon, puis elle est repeuplée au XIXe siècle sous le nom d'El Jadida.",
            "La citerne tombe alors dans l'oubli, avant d'être redécouverte au début du XXe siècle. Elle est depuis devenue le monument le plus célèbre de la vieille ville. Avec les remparts et les ruelles qui l'entourent, elle fait partie de la cité portugaise de Mazagan, inscrite au patrimoine mondial de l'UNESCO.",
          ],
        },
        {
          heading: "Que voir dans la citerne portugaise ?",
          paragraphs: [
            "Descendez dans la salle et laissez vos yeux s'habituer à la pénombre. Des rangées de colonnes de pierre massives portent des voûtes de style gothique, et l'eau peu profonde qui recouvre le sol reflète chaque arc, si bien que l'espace semble deux fois plus haut. Le silence et l'écho renforcent l'impression d'entrer dans un autre monde.",
            "Cherchez l'ouverture ronde au centre du plafond. Quand le soleil est haut, une colonne de lumière tombe sur l'eau et éclaire la pierre tout autour. Ce jeu de lumière et de reflets est l'image que tout le monde vient chercher ; il varie selon la saison et la météo.",
          ],
        },
        {
          heading: "Orson Welles et le tournage d'Othello",
          paragraphs: [
            "Dans les années 1950, le réalisateur américain Orson Welles choisit la citerne comme décor pour des scènes de son adaptation d'Othello. Les colonnes, les reflets et les rais de lumière donnent à ses images en noir et blanc une profondeur dramatique, presque théâtrale. Les cinéphiles viennent encore la voir en partie pour cette raison.",
          ],
        },
        {
          heading: "Visiter la cité portugaise d'El Jadida autour de la citerne",
          paragraphs: [
            "La citerne se trouve au cœur de la cité portugaise, et la visite se prolonge naturellement dehors. Suivez la rue principale de la vieille ville, passez devant l'ancienne église portugaise et montez sur les remparts pour la vue sur l'océan, le port et les toits. La porte de la mer, par laquelle les bateaux accédaient autrefois à la ville, est à quelques pas.",
            "Le nom de la ville résume son passé : Mazagan était la forteresse portugaise, tandis qu'El Jadida signifie « la nouvelle », le nom donné lorsque la ville a repris vie.",
          ],
        },
        {
          heading: "Conseils pour la visite",
          paragraphs: [
            "Venez quand le soleil est haut pour le plus beau rayon de lumière, et choisissez si possible un moment calme pour profiter des reflets sans la foule. Parlez doucement, la salle résonne. Les photos sont plus réussies sans flash, à la lumière naturelle. La visite est courte : la plupart des voyageurs la combinent avec les remparts, les ruelles et parfois la plage. Le plus simple pour s'y rendre est un taxi privé depuis Casablanca, Marrakech ou l'aéroport.",
          ],
        },
      ],
      faq: [
        {
          q: "La citerne portugaise d'El Jadida vaut-elle la visite ?",
          a: "Oui. La visite est courte, mais les reflets et le rayon de lumière en font l'un des monuments les plus saisissants de la côte atlantique, en plein cœur de la cité portugaise, à deux pas des remparts.",
        },
        {
          q: "Quel film a été tourné dans la citerne portugaise ?",
          a: "Orson Welles y a tourné des scènes de son adaptation d'Othello, en utilisant les colonnes, les arcs et les reflets comme décor naturel.",
        },
        {
          q: "Quels sont le prix et les horaires de la citerne portugaise ?",
          a: "Le prix d'entrée et les horaires peuvent changer : vérifiez-les sur place ou auprès de l'office de tourisme local avant de partir.",
        },
      ],
    },
  },
  "mazagan-ramparts": {
    en: {
      name: "Ramparts of Mazagan",
      title: "El Jadida Portuguese City: Walk the Ramparts of Mazagan | AtlasTaxiTransfers",
      description: "El Jadida Portuguese city: walk the ramparts and bastions of Mazagan above the Atlantic, with its history, sea gate and visit tips. Book a private taxi on WhatsApp.",
      h1: "El Jadida Portuguese city: the ramparts of Mazagan",
      intro: "The El Jadida Portuguese city, once called Mazagan, is a fortress town wrapped in thick ramparts on the Atlantic shore. Walking along its walls and bastions, with the ocean on one side and the quiet lanes of the old town on the other, is the best way to understand its unusual story.",
      sections: [
        {
          heading: "Mazagan, El Jadida: a Portuguese fortress town",
          paragraphs: [
            "The Portuguese settled on this part of the Moroccan coast in the early 16th century and built Mazagan, a star-shaped fortress designed to resist artillery. It became one of their strongholds in Morocco, supplied from the sea and protected by bastions at each corner.",
            "Its fortifications are a remarkable example of Renaissance military engineering, adapted to the new weapons of the time. For this reason, the Portuguese City of Mazagan is listed as a UNESCO World Heritage site, a rare witness of the meeting between European and Moroccan cultures.",
          ],
        },
        {
          heading: "Mazagan El Jadida history and the meaning of El Jadida",
          paragraphs: [
            "The Portuguese held Mazagan until 1769, when they left the fortress for good. The town stood almost empty for a long time, then was resettled in the 19th century and received a new name, El Jadida, which means 'the new one' in Arabic. Moroccan, Jewish and European families lived side by side within the walls, which explains the mix of buildings you see today.",
          ],
        },
        {
          heading: "Walking the ramparts of Mazagan",
          paragraphs: [
            "Climb up onto the walls and follow the wide walkway from bastion to bastion. On the sea side, the view stretches over the port, the breakwater and the ocean; on the town side, you look down on terraces, courtyards and narrow lanes. The bastions, with their thick parapets and openings for cannons, show how carefully the Portuguese planned the defence of the city.",
            "Do not miss the sea gate, an opening in the walls that once allowed boats to sail right up to the fortress to unload goods and soldiers. It is one of the most photographed spots of the old city, especially at sunset.",
          ],
        },
        {
          heading: "Inside the walls: cistern, church and lanes",
          paragraphs: [
            "Within the ramparts, the old city is calm and easy to explore on foot. The main lane leads past the former Portuguese church and to the famous Portuguese cistern, an underground hall of columns reflected in water and the highlight of any visit. Around it, small streets lined with old houses and doorways invite you to wander without a plan.",
          ],
        },
        {
          heading: "Tips to visit Mazagan in El Jadida",
          paragraphs: [
            "Late afternoon is the best moment on the walls, with soft light over the ocean and the sunset. The walkway is exposed to sun and wind, so bring a hat or an extra layer depending on the season. Watch your step near the edges, where railings are rare.",
            "A morning or an afternoon is enough for the ramparts, the cistern and the lanes, leaving time for the beach. El Jadida makes an easy day trip from Casablanca or a stop on the way along the coast; the simplest way to get there is by private taxi from Casablanca, Marrakech or the airport.",
          ],
        },
      ],
      faq: [
        {
          q: "Why is El Jadida also called Mazagan?",
          a: "Mazagan was the name of the Portuguese fortress. After the Portuguese left and the town was resettled, it became El Jadida, meaning 'the new one'.",
        },
        {
          q: "Is the Mazagan resort the same as the Portuguese city?",
          a: "No. Mazagan is also the name of a modern beach resort outside El Jadida, which borrowed the historic name. The ramparts and the cistern are in the old Portuguese city, in the centre of town.",
        },
        {
          q: "Can you walk on the ramparts of Mazagan?",
          a: "Yes, large parts of the walls can be walked on, with views over the sea and the old city. Be careful near the edges, as protection is limited.",
        },
        {
          q: "What are the opening times of the Portuguese city?",
          a: "The old city itself is a living neighbourhood, but access to the ramparts and the cistern can follow set times that change. Check on site or with the local tourist office before your visit.",
        },
      ],
    },
    fr: {
      name: "Remparts de Mazagan",
      title: "Cité portugaise El Jadida : les remparts de Mazagan | AtlasTaxiTransfers",
      description: "Cité portugaise El Jadida : parcourez les remparts et bastions de Mazagan face à l'Atlantique, histoire, porte de la mer et conseils. Réservez un taxi privé sur WhatsApp.",
      h1: "Cité portugaise d'El Jadida : sur les remparts de Mazagan",
      intro: "La cité portugaise d'El Jadida, l'ancienne Mazagan, est une ville-forteresse enserrée dans d'épais remparts au bord de l'Atlantique. Marcher le long de ses murailles et de ses bastions, avec l'océan d'un côté et les ruelles tranquilles de la vieille ville de l'autre, est la meilleure façon de comprendre son histoire singulière.",
      sections: [
        {
          heading: "Mazagan, une forteresse portugaise au Maroc",
          paragraphs: [
            "Les Portugais s'installent sur cette partie de la côte marocaine au début du XVIe siècle et bâtissent Mazagan, une forteresse en étoile conçue pour résister à l'artillerie. Elle devient l'une de leurs places fortes au Maroc, ravitaillée par la mer et protégée par des bastions à chaque angle.",
            "Ses fortifications sont un remarquable exemple de l'ingénierie militaire de la Renaissance, adaptée aux armes nouvelles de l'époque. C'est pourquoi la cité portugaise de Mazagan est inscrite au patrimoine mondial de l'UNESCO, témoin rare de la rencontre entre cultures européenne et marocaine.",
          ],
        },
        {
          heading: "Cité portugaise d'El Jadida : histoire et origine du nom",
          paragraphs: [
            "Les Portugais conservent Mazagan jusqu'en 1769, date à laquelle ils quittent définitivement la forteresse. La ville reste longtemps presque vide, puis elle est repeuplée au XIXe siècle et prend un nouveau nom, El Jadida, « la nouvelle » en arabe. Familles marocaines, juives et européennes y vivent côte à côte, ce qui explique le mélange d'architectures visible aujourd'hui.",
          ],
        },
        {
          heading: "Le tour des remparts d'El Jadida",
          paragraphs: [
            "Montez sur les murailles et suivez le large chemin de ronde de bastion en bastion. Côté mer, la vue s'étend sur le port, la jetée et l'océan ; côté ville, on plonge sur les terrasses, les cours et les ruelles. Les bastions, avec leurs parapets épais et leurs embrasures pour les canons, montrent le soin apporté par les Portugais à la défense de la ville.",
            "Ne manquez pas la porte de la mer, une ouverture dans les remparts qui permettait autrefois aux bateaux d'accoster au pied de la forteresse pour décharger marchandises et soldats. C'est l'un des endroits les plus photographiés de la vieille ville, surtout au coucher du soleil.",
          ],
        },
        {
          heading: "Visiter la cité portugaise : citerne, église et ruelles",
          paragraphs: [
            "À l'intérieur des remparts, la vieille ville est calme et facile à découvrir à pied. La rue principale mène à l'ancienne église portugaise et à la célèbre citerne portugaise, une salle souterraine de colonnes reflétées dans l'eau, point fort de toute visite. Autour, les petites rues bordées de vieilles maisons et de portes anciennes invitent à flâner sans plan.",
          ],
        },
        {
          heading: "Conseils pour votre visite à El Jadida",
          paragraphs: [
            "La fin d'après-midi est le meilleur moment sur les remparts, avec une lumière douce sur l'océan et le coucher du soleil. Le chemin de ronde est exposé au soleil et au vent : chapeau ou petite laine selon la saison. Attention en bordure, les garde-corps sont rares.",
            "Une matinée ou un après-midi suffit pour les remparts, la citerne et les ruelles, avec du temps pour la plage. El Jadida se visite facilement à la journée depuis Casablanca ou comme étape le long de la côte ; le plus simple est un taxi privé depuis Casablanca, Marrakech ou l'aéroport.",
          ],
        },
      ],
      faq: [
        {
          q: "Pourquoi El Jadida s'appelle-t-elle aussi Mazagan ?",
          a: "Mazagan était le nom de la forteresse portugaise. Après le départ des Portugais et le repeuplement de la ville, elle est devenue El Jadida, « la nouvelle ».",
        },
        {
          q: "Le Mazagan Resort se trouve-t-il dans la cité portugaise ?",
          a: "Non. Mazagan est aussi le nom d'un complexe balnéaire moderne situé en dehors d'El Jadida, qui a repris le nom historique. Les remparts et la citerne se trouvent dans la vieille cité portugaise, au centre-ville.",
        },
        {
          q: "Peut-on marcher sur les remparts de Mazagan ?",
          a: "Oui, une grande partie des remparts se parcourt à pied, avec la vue sur la mer et la vieille ville. Prudence en bordure, les protections sont limitées.",
        },
        {
          q: "Quels sont les horaires de la cité portugaise d'El Jadida ?",
          a: "La vieille ville est un quartier habité, mais l'accès aux remparts et à la citerne peut suivre des horaires qui changent. Renseignez-vous sur place ou auprès de l'office de tourisme avant votre visite.",
        },
      ],
    },
  },
  "agadir-oufella": {
    en: {
      name: "Agadir Oufella",
      title: "Agadir Oufella: Kasbah History, Cable Car and View | AtlasTaxiTransfers",
      description: "Agadir Oufella guide: the kasbah ruins above the bay, their history and the 1960 earthquake, the cable car and the sunset view. Book a private taxi on WhatsApp.",
      h1: "Agadir Oufella: the kasbah hill and the best view over Agadir",
      intro: "Agadir Oufella is the hill above the port of Agadir, crowned by the restored walls of the old kasbah and by the widest panorama in the city. It is the place to understand both the story of Agadir and the shape of its bay. Whether you walk the ramparts at sunset or ride the cable car up the slope, it deserves a spot on every Agadir itinerary.",
      sections: [
        {
          heading: "What is Agadir Oufella?",
          paragraphs: [
            "Agadir Oufella is the original heart of the city. In the Amazigh language an agadir is a fortified granary, and oufella means above: this is the upper Agadir, perched high over the coast and the fishing port. Most visitors simply call it the kasbah, and the two names point to the same hilltop.",
            "Today the summit is a heritage site of walls, an entrance gate and open terraces looking out over the Atlantic. On the slope facing the city, huge Arabic letters spell out God, Country, King, the national motto of Morocco, visible from much of Agadir.",
          ],
        },
        {
          heading: "Agadir Oufella history: from Saadian fortress to place of memory",
          paragraphs: [
            "The kasbah was built in the 16th century under the Saadian dynasty to watch over the bay and the coast. Over the centuries a small fortified town grew inside its walls, with its houses and narrow lanes, overlooking the harbour below.",
            "In 1960 a violent earthquake destroyed Agadir. The kasbah was largely ruined and many of its inhabitants lost their lives. The city was rebuilt further south, while the hill kept its broken walls and became a place of remembrance. The ramparts have since been restored, so the kasbah ruins you see now combine old stones with careful repair work.",
          ],
        },
        {
          heading: "The kasbah ruins and the panorama",
          paragraphs: [
            "Pass through the gate and walk along the restored walls, then follow the edge of the hill all the way round. On one side lie the port, its blue fishing boats and the shipyards; on the other, the marina, the long sandy beach and the white modern city. On clear days the view stretches along the coast and inland to the mountains.",
            "It is one of the most photographed places in Agadir, so bring a camera or a charged phone: the walls, the motto on the hillside and the bay make classic Agadir Oufella photos.",
          ],
        },
        {
          heading: "The Agadir Oufella cable car",
          paragraphs: [
            "A modern cable car now links the lower town to the hilltop. The ride is an attraction in itself, with the bay opening up beneath the cabins as you climb. Ticket prices and operating hours for the cable car change over time, so check them at the station or on its official channels before you go. The hill can also be reached by road.",
          ],
        },
        {
          heading: "Tips for your visit, by day and at night",
          paragraphs: [
            "The end of the day is the favourite moment: the sun sets over the ocean, the city lights come on and the bay turns gold, then blue. Agadir Oufella at night has its own charm, with the illuminated town spread below. The top is windy and there is little shade, so bring a layer for the evening and a hat during the day, and wear comfortable shoes for the uneven paving.",
            "Remember that the hill is linked to the memory of the earthquake and behave respectfully. The easiest way up is by private taxi from Agadir or the airport, as the road climbs right to the top.",
          ],
        },
      ],
      faq: [
        {
          q: "Is Agadir Oufella worth visiting?",
          a: "Yes. It combines the main historical site of Agadir with the best view over the bay, and a short visit at sunset is one of the highlights of a stay in the city.",
        },
        {
          q: "Is Agadir Oufella free?",
          a: "Access conditions, cable car tickets and any entrance fees change over time, so check them on site or with the official site before your visit rather than relying on old figures.",
        },
        {
          q: "What happened to the kasbah of Agadir Oufella?",
          a: "It was largely destroyed by the 1960 earthquake, which devastated Agadir. Its walls have since been restored, and the hill is now a viewpoint and a place of memory.",
        },
        {
          q: "Why is Agadir Oufella famous?",
          a: "For its Saadian kasbah, its role in the story of the 1960 earthquake, the national motto written on its slope and its sweeping panorama over the port, the beach and the Atlantic.",
        },
      ],
    },
    fr: {
      name: "Agadir Oufella",
      title: "Agadir Oufella : histoire de la kasbah, téléphérique et vue | AtlasTaxiTransfers",
      description: "Agadir Oufella : la kasbah au-dessus de la baie, son histoire et le séisme de 1960, le téléphérique et la vue au coucher du soleil. Taxi privé sur WhatsApp.",
      h1: "Agadir Oufella, la colline de la kasbah et la plus belle vue d'Agadir",
      intro: "Agadir Oufella est la colline qui domine le port d'Agadir, couronnée par les remparts restaurés de l'ancienne kasbah et par le plus vaste panorama de la ville. C'est l'endroit idéal pour comprendre à la fois l'histoire d'Agadir et la forme de sa baie. Que vous longiez les remparts au coucher du soleil ou que vous montiez en téléphérique, la visite s'impose lors d'un séjour à Agadir.",
      sections: [
        {
          heading: "Kasbah Agadir Oufella : de quoi parle-t-on ?",
          paragraphs: [
            "Agadir Oufella est le cœur historique de la ville. En amazigh, un agadir désigne un grenier fortifié, et oufella signifie « en haut » : c'est donc l'Agadir d'en haut, perché au-dessus de la côte et du port de pêche. Beaucoup de visiteurs disent simplement « la kasbah », et les deux noms désignent le même sommet.",
            "Aujourd'hui, le site réunit des remparts, une porte d'entrée et de grandes terrasses ouvertes sur l'Atlantique. Sur le flanc tourné vers la ville, d'immenses lettres arabes affichent « Dieu, la Patrie, le Roi », la devise nationale du Maroc, visible depuis une bonne partie d'Agadir.",
          ],
        },
        {
          heading: "Agadir Oufella, histoire d'une forteresse saadienne",
          paragraphs: [
            "La kasbah a été construite au XVIe siècle sous la dynastie saadienne pour surveiller la baie et la côte. Au fil des siècles, une petite ville fortifiée s'est développée à l'intérieur de ses murs, avec ses maisons et ses ruelles étroites, au-dessus du port.",
            "En 1960, un violent tremblement de terre détruit Agadir. La kasbah est en grande partie ruinée et nombre de ses habitants y perdent la vie. La ville est reconstruite plus au sud, tandis que la colline garde ses murs meurtris et devient un lieu de mémoire. Les remparts ont depuis été restaurés : ce que l'on voit aujourd'hui mêle pierres anciennes et travaux de restauration soignés.",
          ],
        },
        {
          heading: "Visiter Agadir Oufella : remparts et panorama",
          paragraphs: [
            "Franchissez la porte, longez les remparts restaurés, puis faites le tour du sommet. D'un côté, le port, ses barques bleues et ses chantiers navals ; de l'autre, la marina, la longue plage de sable et la ville moderne toute blanche. Par temps clair, la vue file le long de la côte et jusqu'aux montagnes de l'arrière-pays.",
            "C'est l'un des lieux les plus photographiés d'Agadir : prévoyez un appareil ou un téléphone chargé, car les remparts, la devise sur la colline et la baie composent des images inoubliables.",
          ],
        },
        {
          heading: "Le téléphérique d'Agadir Oufella",
          paragraphs: [
            "Un téléphérique moderne relie désormais la ville basse au sommet. La montée est une attraction à part entière, avec la baie qui se dévoile sous les cabines. Le prix des billets et les horaires du téléphérique évoluent : vérifiez-les à la station ou sur ses canaux officiels avant de partir. On peut aussi monter par la route.",
          ],
        },
        {
          heading: "Agadir Oufella de nuit et au coucher du soleil : nos conseils",
          paragraphs: [
            "La fin de journée reste le moment préféré : le soleil se couche sur l'océan, les lumières de la ville s'allument et la baie passe de l'or au bleu. Agadir Oufella de nuit a aussi son charme, avec la ville illuminée à vos pieds. Le sommet est venté et peu ombragé : une petite laine pour le soir, un chapeau en journée, et de bonnes chaussures pour les pavés irréguliers.",
            "N'oubliez pas que la colline est liée à la mémoire du séisme : restez respectueux. Le plus simple pour monter est un taxi privé depuis Agadir ou l'aéroport, la route menant jusqu'au sommet.",
          ],
        },
      ],
      faq: [
        {
          q: "Agadir Oufella vaut-il le détour ?",
          a: "Oui. Le site réunit le principal lieu historique d'Agadir et la plus belle vue sur la baie ; une visite au coucher du soleil compte parmi les temps forts d'un séjour.",
        },
        {
          q: "Quel est le prix et l'horaire d'Agadir Oufella ?",
          a: "Les conditions d'accès, le prix du téléphérique et les horaires changent régulièrement. Vérifiez-les sur place ou sur le site officiel avant votre visite plutôt que de vous fier à d'anciens chiffres.",
        },
        {
          q: "Qu'est-il arrivé à la kasbah d'Agadir Oufella ?",
          a: "Elle a été en grande partie détruite par le tremblement de terre de 1960, qui a ravagé Agadir. Ses remparts ont depuis été restaurés, et la colline est aujourd'hui un belvédère et un lieu de mémoire.",
        },
        {
          q: "Pourquoi Agadir Oufella est-il célèbre ?",
          a: "Pour sa kasbah saadienne, son rôle dans l'histoire du séisme de 1960, la devise nationale inscrite sur son flanc et son panorama sur le port, la plage et l'Atlantique.",
        },
      ],
    },
  },
  "crocoparc": {
    en: {
      name: "Crocoparc Agadir",
      title: "Crocoparc Agadir: Crocodile Park and Exotic Garden | AtlasTaxiTransfers",
      description: "Crocoparc Agadir: Nile crocodiles, cactus gardens and shady paths just outside the city, a top family day out, with visit tips. Book a private taxi on WhatsApp.",
      h1: "Crocoparc Agadir, the crocodile park and exotic garden",
      intro: "Crocoparc Agadir is a park just outside the city where Nile crocodiles live in pools and enclosures surrounded by lush gardens. It is one of the most popular family outings in the Agadir area and a green, shady change from the beach. Here is what to expect, what to see and how to plan a relaxed visit.",
      sections: [
        {
          heading: "What is Crocoparc Agadir?",
          paragraphs: [
            "Crocoparc was designed both as a home for a large group of Nile crocodiles and as a botanical garden. Paths wind between ponds, lawns, cactus gardens, palms and colourful exotic plants brought from several continents. It is not a zoo with a long list of species: the crocodiles are the stars, and the gardens are the setting that makes the visit pleasant.",
            "Information panels along the way explain the life of the crocodile, an ancient animal that was once present in parts of North Africa, as well as the plants you pass. Children read them as a treasure hunt, and adults usually learn something too.",
          ],
        },
        {
          heading: "Meet the Nile crocodiles",
          paragraphs: [
            "The highlight is watching the crocodiles basking on the banks with their jaws open, or gliding silently through the water with only their eyes above the surface. Viewing points, bridges and barriers are laid out so you can observe them closely and safely. Children love spotting the biggest ones and comparing the young with the adults.",
            "Patience pays off: a crocodile that seems asleep can suddenly slide into the pond, and the calm scene changes in a second. These are the moments that make the best Crocoparc Agadir photos.",
          ],
        },
        {
          heading: "A walk through the exotic garden",
          paragraphs: [
            "Once you have seen the crocodiles, take your time in the gardens. Giant cactus, succulents, palms and flowering plants line the paths, with shaded corners and benches where you can rest. Many visitors say in their reviews that the garden is as much a reason to come as the animals, especially for those who enjoy plants and photography.",
          ],
        },
        {
          heading: "Tips to visit Crocoparc Agadir",
          paragraphs: [
            "Crocodiles are often more active when it is warm, but the middle of a summer day can be hot for visitors, so a morning or late afternoon visit is a good compromise. Bring a hat, sunscreen and water, and wear comfortable shoes for the paths. Keep children close at the viewing points and follow the instructions of the staff.",
            "Ticket prices and opening hours change over time, so check them with the park or its official site before you go.",
          ],
        },
        {
          heading: "Combine it with other trips to do in Agadir",
          paragraphs: [
            "Most families spend a morning or an afternoon at Crocoparc, which leaves time for another outing the same day: the kasbah hill of Agadir Oufella for the sunset, the seafront promenade, or the surf village of Taghazout further up the coast. The easiest way to get there is by private taxi from Agadir, Taghazout or the airport.",
          ],
        },
      ],
      faq: [
        {
          q: "Is Crocoparc Agadir worth visiting?",
          a: "Yes, especially with children or if you enjoy gardens. The crocodiles are impressive, the gardens are well kept and shady, and the visit fits easily into half a day.",
        },
        {
          q: "Is Crocoparc good for children?",
          a: "Yes, it is one of the favourite family outings around Agadir. Children enjoy the crocodiles, and the gardens offer space to walk and rest.",
        },
        {
          q: "Is it safe to see the crocodiles up close?",
          a: "Yes, the crocodiles are watched from viewing points, bridges and barriers designed for safe observation. Just follow the park's instructions and keep children close.",
        },
        {
          q: "What are Crocoparc Agadir tickets and opening hours?",
          a: "They change over time, so check the current conditions directly with the park or on its official site before your visit.",
        },
      ],
    },
    fr: {
      name: "Crocoparc Agadir",
      title: "Crocoparc Agadir : parc aux crocodiles et jardin exotique | AtlasTaxiTransfers",
      description: "Crocoparc Agadir : crocodiles du Nil, jardins de cactus et allées ombragées aux portes de la ville, une sortie en famille et nos conseils. Taxi privé par WhatsApp.",
      h1: "Crocoparc Agadir, le parc aux crocodiles et son jardin exotique",
      intro: "Crocoparc Agadir est un parc aux portes de la ville où des crocodiles du Nil vivent dans des bassins et des enclos entourés de jardins luxuriants. C'est l'une des sorties en famille les plus appréciées de la région, et un changement de décor vert et ombragé après la plage. Voici ce qui vous attend et comment bien organiser la visite.",
      sections: [
        {
          heading: "Crocoparc Agadir, jardin exotique et parc animalier",
          paragraphs: [
            "Le parc a été conçu à la fois comme lieu de vie pour un grand groupe de crocodiles du Nil et comme jardin botanique. Les allées serpentent entre bassins, pelouses, jardins de cactus, palmiers et plantes exotiques colorées venues de plusieurs continents. Ce n'est pas un zoo aux dizaines d'espèces : les crocodiles sont les vedettes, et le jardin est l'écrin qui rend la promenade agréable.",
            "Des panneaux expliquent la vie du crocodile, un animal très ancien autrefois présent dans certaines régions d'Afrique du Nord, ainsi que les plantes rencontrées. Les enfants les lisent comme une chasse au trésor, et les adultes y apprennent souvent quelque chose.",
          ],
        },
        {
          heading: "La visite des crocodiles à Agadir",
          paragraphs: [
            "Le grand moment reste l'observation des crocodiles qui se chauffent au soleil sur les berges, la gueule ouverte, ou qui glissent en silence dans l'eau, seuls les yeux dépassant de la surface. Points de vue, passerelles et barrières permettent de les observer de près en toute sécurité. Les enfants adorent repérer les plus gros et comparer les jeunes aux adultes.",
            "La patience est récompensée : un crocodile qui semble dormir peut soudain plonger dans le bassin, et la scène change en une seconde. Ce sont ces instants qui font les plus belles photos.",
          ],
        },
        {
          heading: "Une balade dans le jardin exotique",
          paragraphs: [
            "Après les crocodiles, prenez le temps de flâner dans les jardins. Cactus géants, plantes grasses, palmiers et fleurs bordent les allées, avec des coins d'ombre et des bancs pour se reposer. Dans leurs avis, de nombreux visiteurs disent que le jardin justifie à lui seul la sortie, surtout pour les amateurs de plantes et de photo.",
          ],
        },
        {
          heading: "Durée de la visite et conseils pratiques",
          paragraphs: [
            "Les crocodiles sont souvent plus actifs quand il fait chaud, mais le milieu de journée en été peut être éprouvant : le matin ou la fin d'après-midi sont un bon compromis. Prévoyez chapeau, crème solaire et eau, ainsi que des chaussures confortables. La plupart des familles y passent une matinée ou un après-midi. Gardez les enfants près de vous aux points de vue et suivez les consignes du personnel.",
            "Le prix d'entrée et les horaires évoluent : vérifiez-les auprès du parc ou sur son site officiel avant de partir.",
          ],
        },
        {
          heading: "Que faire d'autre autour d'Agadir ?",
          paragraphs: [
            "Une demi-journée au Crocoparc laisse du temps pour une autre sortie : la colline de la kasbah d'Agadir Oufella pour le coucher du soleil, la promenade du front de mer, ou le village de surf de Taghazout plus au nord. Le plus simple pour s'y rendre est un taxi privé depuis Agadir, Taghazout ou l'aéroport.",
          ],
        },
      ],
      faq: [
        {
          q: "Le Crocoparc d'Agadir vaut-il le détour ?",
          a: "Oui, surtout avec des enfants ou si vous aimez les jardins. Les crocodiles impressionnent, les jardins sont bien entretenus et ombragés, et la visite tient facilement en une demi-journée.",
        },
        {
          q: "Crocoparc convient-il aux enfants ?",
          a: "Oui, c'est l'une des sorties préférées des familles autour d'Agadir. Les enfants adorent les crocodiles, et les jardins offrent de l'espace pour marcher et se reposer.",
        },
        {
          q: "Peut-on voir les crocodiles de près en toute sécurité ?",
          a: "Oui, on les observe depuis des points de vue, des passerelles et des barrières prévus pour cela. Suivez simplement les consignes du parc et gardez les enfants près de vous.",
        },
        {
          q: "Quel est le prix et l'horaire du Crocoparc Agadir ?",
          a: "Les tarifs et les horaires changent régulièrement : vérifiez les conditions actuelles directement auprès du parc ou sur son site officiel avant votre visite.",
        },
      ],
    },
  },
  "anchor-point": {
    en: {
      name: "Anchor Point",
      title: "Anchor Point Taghazout: Surf Spot, Season and Tips | AtlasTaxiTransfers",
      description: "Anchor Point Taghazout: Morocco's famous right-hand point break, who can surf it, the best season and where to watch from the cliff. Book a private taxi on WhatsApp.",
      h1: "Anchor Point Taghazout, Morocco's legendary surf wave",
      intro: "Anchor Point Taghazout is the most famous surf spot in Morocco, a right-hand point break that peels along a rocky point at the north end of the village. On a good swell, long walls of water roll down the point while surfers and spectators gather on the cliff above. Whether you come to ride it or simply to watch, here is what you need to know.",
      sections: [
        {
          heading: "Where is Anchor Point in Taghazout, Morocco?",
          paragraphs: [
            "The spot lies just beyond the northern edge of Taghazout, where the coast road bends around a rocky headland. It is often searched together with Tamraght, the neighbouring village to the south, but Anchor Point belongs to Taghazout. There is no wide sandy beach at the point itself: the wave breaks over a reef of rocks below a low cliff, and the sandy beaches of the village are a short walk away.",
          ],
        },
        {
          heading: "A wave that made Taghazout famous",
          paragraphs: [
            "Surfers from abroad began coming to Taghazout in the 1960s and 1970s, and Anchor Point quickly became the reference wave of the coast. Its long, powerful rides helped turn a small fishing village into a surf destination known around the world. Today it draws local surfers, travelling surfers and, on some occasions, surf competitions and events held in Taghazout.",
            "Even people who never surf recognise the scene: the rocky point, the line of the swell and the white houses of the village behind, one of the classic images of the Moroccan coast.",
          ],
        },
        {
          heading: "Surfing Anchor Point: for experienced surfers only",
          paragraphs: [
            "The wave breaks over rocks and is reserved for experienced surfers who are comfortable in powerful conditions and with paddling out and getting back in from a rocky shore. On big days the rides are long and fast, and the current along the point can be strong. Wear booties, as rocks and sea urchins can hurt, and respect the priority rules and the local surfers in the water.",
            "Before heading out, check a surf report or forecast, such as Surfline or similar services, to see the size and direction of the swell and the wind. Beginners will find gentler waves at the beaches of Taghazout and Tamraght, where many surf schools give lessons.",
          ],
        },
        {
          heading: "Watching the show and taking photos",
          paragraphs: [
            "If you do not surf, the show from the cliff is just as memorable. Sit on the rocks or at a café terrace and watch surfers take off one after the other and race down the line. Photographers love late afternoon, when the low sun lights the spray and the faces of the waves. Bring a zoom lens if you have one: the best Anchor Point photos are taken from the cliff.",
          ],
        },
        {
          heading: "Best season and practical tips",
          paragraphs: [
            "The best season is roughly from autumn to spring, when Atlantic swells reach the coast; in summer the point is often flat. The cliff can be windy, so take a layer for the evening. Surfers often spend a full morning here, while watching takes a relaxed moment that combines well with a stroll through the village. The easiest way to get there is by private taxi from Agadir or the airport.",
          ],
        },
      ],
      faq: [
        {
          q: "Is Anchor Point suitable for beginners?",
          a: "No. It is a powerful wave breaking over rocks, for experienced surfers only. Beginners should learn at the sandy beaches nearby, with a surf school.",
        },
        {
          q: "When is the best season to surf Anchor Point?",
          a: "Roughly from autumn to spring, when the big Atlantic swells arrive. Summer is usually too small at the point.",
        },
        {
          q: "Is Anchor Point in Taghazout or Tamraght?",
          a: "It is at the northern end of Taghazout. Tamraght is the next village to the south, with its own beaches and surf spots.",
        },
        {
          q: "Why is Anchor Point famous?",
          a: "Because it is one of the longest and most consistent right-hand point breaks in Morocco, and the wave that put Taghazout on the world surf map.",
        },
      ],
    },
    fr: {
      name: "Anchor Point",
      title: "Anchor Point Taghazout : spot de surf, saison et conseils | AtlasTaxiTransfers",
      description: "Anchor Point Taghazout : la célèbre vague de pointe du Maroc, à qui elle s'adresse, la meilleure saison et où la regarder depuis la falaise. Taxi privé par WhatsApp.",
      h1: "Anchor Point Taghazout, la vague mythique du Maroc",
      intro: "Anchor Point Taghazout est le spot de surf le plus célèbre du Maroc, une vague de pointe qui déroule vers la droite le long d'une avancée rocheuse, au nord du village. Par bonne houle, de longs murs d'eau défilent le long de la pointe sous les yeux des surfeurs et des spectateurs réunis sur la falaise. Que vous veniez la surfer ou simplement l'admirer, voici l'essentiel.",
      sections: [
        {
          heading: "Où se trouve Anchor Point, à Taghazout ou à Tamraght ?",
          paragraphs: [
            "Le spot se situe juste après la sortie nord de Taghazout, là où la route côtière contourne un promontoire rocheux. On le cherche souvent avec Tamraght, le village voisin plus au sud, mais Anchor Point appartient bien à Taghazout. Pas de grande plage de sable sur la pointe : la vague casse sur un plateau de rochers au pied d'une petite falaise, et les plages du village sont à deux pas.",
          ],
        },
        {
          heading: "La vague qui a fait connaître Taghazout",
          paragraphs: [
            "Les surfeurs étrangers commencent à venir à Taghazout dans les années 1960 et 1970, et Anchor Point devient vite la vague de référence de la côte. Ses longues vagues puissantes ont aidé à transformer un petit village de pêcheurs en destination de surf connue dans le monde entier. Elle attire aujourd'hui surfeurs locaux, voyageurs et, à certaines occasions, des compétitions et des événements organisés à Taghazout.",
            "Même ceux qui ne surfent pas reconnaissent la scène : la pointe rocheuse, les lignes de houle et les maisons blanches du village en arrière-plan, une des images classiques de la côte marocaine.",
          ],
        },
        {
          heading: "Surfer Anchor Point : un spot pour confirmés",
          paragraphs: [
            "La vague casse sur des rochers et se réserve aux surfeurs confirmés, à l'aise dans des conditions puissantes et pour entrer et sortir de l'eau depuis une côte rocheuse. Les jours de grosse houle, les vagues sont longues et rapides, et le courant le long de la pointe peut être fort. Portez des chaussons : rochers et oursins ne pardonnent pas. Respectez les priorités et les surfeurs locaux à l'eau.",
            "Avant de vous lancer, consultez un surf report ou des prévisions (surf forecast), sur Surfline ou un service équivalent, pour connaître la taille et la direction de la houle et du vent. Les débutants trouveront des vagues plus douces sur les plages de Taghazout et de Tamraght, où de nombreuses écoles de surf donnent des cours.",
          ],
        },
        {
          heading: "Regarder le spectacle et prendre des photos",
          paragraphs: [
            "Si vous ne surfez pas, le spectacle depuis la falaise est tout aussi mémorable. Installez-vous sur les rochers ou à une terrasse de café et regardez les surfeurs s'élancer les uns après les autres. Les photographes adorent la fin d'après-midi, quand le soleil rasant éclaire les embruns et la face des vagues. Un zoom est précieux : les plus belles photos d'Anchor Point se prennent depuis la falaise.",
          ],
        },
        {
          heading: "Meilleure saison et conseils pratiques",
          paragraphs: [
            "La meilleure saison va en gros de l'automne au printemps, quand les houles de l'Atlantique arrivent sur la côte ; en été, la pointe est souvent plate. La falaise peut être ventée : prévoyez une petite laine pour le soir. Les surfeurs y passent souvent toute la matinée ; pour regarder, un moment tranquille suffit, à combiner avec une balade dans le village. Le plus simple pour s'y rendre est un taxi privé depuis Agadir ou l'aéroport.",
          ],
        },
      ],
      faq: [
        {
          q: "Anchor Point convient-il aux débutants ?",
          a: "Non. C'est une vague puissante qui casse sur des rochers, réservée aux surfeurs confirmés. Les débutants apprendront mieux sur les plages de sable voisines, avec une école de surf.",
        },
        {
          q: "Quelle est la meilleure saison pour surfer Anchor Point ?",
          a: "En gros de l'automne au printemps, quand arrivent les grosses houles de l'Atlantique. En été, la vague est généralement trop petite.",
        },
        {
          q: "Anchor Point est-il à Taghazout ou à Tamraght ?",
          a: "Il se trouve à la sortie nord de Taghazout. Tamraght est le village suivant vers le sud, avec ses propres plages et spots de surf.",
        },
        {
          q: "Pourquoi Anchor Point est-il si célèbre ?",
          a: "Parce que c'est l'une des vagues de pointe droites les plus longues et les plus régulières du Maroc, celle qui a placé Taghazout sur la carte mondiale du surf.",
        },
      ],
    },
  },
  "paradise-valley": {
    en: {
      name: "Paradise Valley",
      title: "Paradise Valley Agadir: Natural Pools, Hike and Tips | AtlasTaxiTransfers",
      description: "Paradise Valley Agadir: a palm-lined gorge with natural pools in the hills, the hike, what to wear, the best season and safety tips. Book a private taxi on WhatsApp.",
      h1: "Paradise Valley Agadir, the palm gorge and its natural pools",
      intro: "Paradise Valley is a gorge in the foothills of the Atlas, inland from Agadir and Taghazout, where a river runs between palm trees and red rock walls into a string of natural pools. It is one of the favourite escapes from the coast for a day of walking, swimming and lazing on warm rocks. Here is how to plan a trip to Paradise Valley from Agadir.",
      sections: [
        {
          heading: "Where is Paradise Valley?",
          paragraphs: [
            "The valley lies in the mountains behind the coast, on the winding road that climbs from the Agadir and Taghazout area towards Imouzzer Ida Outanane. The drive itself is part of the experience: the road leaves the ocean behind, follows the river and twists between ochre slopes, small Berber villages and terraces of crops.",
          ],
        },
        {
          heading: "A green gorge in the mountains",
          paragraphs: [
            "The river has carved its way through the rock over a very long time. Palms, oleanders and small fields grow along the water, in sharp contrast with the dry slopes around. The name was given by travellers charmed by the pools and the greenery, and it has stuck, even with local people.",
            "Photos of Paradise Valley usually show the same magic mix: emerald water, smooth stone, palm fronds and a strip of blue sky between the cliffs.",
          ],
        },
        {
          heading: "The Paradise Valley hike to the pools",
          paragraphs: [
            "From the road, a path leads down into the gorge and along the river to the main pools, where green water lies between rounded rocks. The walk is easy for most people but rocky and uneven in places. People swim, sunbathe on the rocks and relax at the simple cafés set up along the path. You can walk further up or down the valley for quieter corners among the palms.",
            "Some visitors jump from the rocks into the pools. If you do, check the depth first and be careful: rocks are slippery and accidents happen.",
          ],
        },
        {
          heading: "What to wear and what to bring",
          paragraphs: [
            "Wear sturdy shoes or sandals with good grip for the path, and bring a swimsuit and a towel. A light cover-up is a respectful choice when walking past the villages. Pack water, a hat and sunscreen, as the gorge can be hot and the rock reflects the sun. A dry bag or a simple plastic bag protects your phone near the water.",
          ],
        },
        {
          heading: "Best time to visit and weather",
          paragraphs: [
            "The pools are fullest in spring and after rainy winters, when the weather is also mild. In late summer or after a dry year, the water level can be low and the pools smaller. Avoid the gorge during or just after heavy rain, when the river can rise quickly. Weekends and holidays are busier, and early in the day is calmer. Most people spend a day or a long afternoon here. The easiest way to get there is by private taxi from Agadir, Taghazout or the airport.",
          ],
        },
      ],
      faq: [
        {
          q: "Is Paradise Valley Agadir worth visiting?",
          a: "Yes, if you like nature. The gorge, the palms and the natural pools make a refreshing contrast with the beach, especially in spring when there is plenty of water.",
        },
        {
          q: "Can you swim in Paradise Valley?",
          a: "Yes, the natural pools are popular for swimming when there is enough water. The rocks can be slippery, and you should never jump without checking the depth.",
        },
        {
          q: "Is Paradise Valley free?",
          a: "Conditions on site, such as parking or any fees, can change, so check them locally before you go rather than relying on old information.",
        },
        {
          q: "Is Paradise Valley safe?",
          a: "It is a popular, well-frequented spot. Stay careful on wet rocks, never jump without checking the depth, and avoid the gorge in stormy weather.",
        },
      ],
    },
    fr: {
      name: "Paradise Valley",
      title: "Paradise Valley Agadir : vasques, randonnée et conseils | AtlasTaxiTransfers",
      description: "Paradise Valley Agadir : une gorge bordée de palmiers et ses vasques naturelles vers Imouzzer, la balade, la saison et nos conseils. Réservez un taxi privé par WhatsApp.",
      h1: "Paradise Valley Agadir, la gorge aux palmiers et ses vasques",
      intro: "Paradise Valley est une gorge des contreforts de l'Atlas, dans l'arrière-pays d'Agadir et de Taghazout, où une rivière coule entre palmiers et parois de roche rouge jusqu'à une série de vasques naturelles. C'est l'une des échappées favorites loin de la côte, pour une journée de marche, de baignade et de farniente sur les rochers chauds. Voici comment préparer votre sortie depuis Agadir.",
      sections: [
        {
          heading: "Paradise Valley, sur la route d'Imouzzer des Ida Outanane",
          paragraphs: [
            "La vallée se niche dans les montagnes qui dominent la côte, sur la route sinueuse qui monte de la région d'Agadir et de Taghazout vers Imouzzer des Ida Outanane. Le trajet fait partie de l'expérience : on quitte l'océan, on longe la rivière et on serpente entre pentes ocre, petits villages berbères et cultures en terrasses.",
          ],
        },
        {
          heading: "Une gorge verte dans la montagne",
          paragraphs: [
            "La rivière s'est creusé un passage dans la roche au fil d'un temps très long. Palmiers, lauriers-roses et petits champs poussent le long de l'eau, en contraste net avec les versants arides. Le nom a été donné par des voyageurs séduits par les vasques et la verdure, et il est resté, y compris chez les habitants.",
            "Les photos de Paradise Valley montrent toujours le même mélange magique : eau émeraude, pierre polie, palmes et un ruban de ciel bleu entre les falaises.",
          ],
        },
        {
          heading: "La balade jusqu'aux vasques",
          paragraphs: [
            "Depuis la route, un sentier descend dans la gorge et longe la rivière jusqu'aux principales vasques, où l'eau verte repose entre des rochers arrondis. La marche est facile pour la plupart des gens, mais rocailleuse par endroits. On s'y baigne, on lézarde sur les rochers et on se détend dans les petits cafés installés le long du chemin. En remontant ou en descendant la vallée, on trouve des coins plus tranquilles sous les palmiers.",
            "Certains sautent depuis les rochers : vérifiez toujours la profondeur avant et restez prudent, la pierre est glissante et les accidents arrivent.",
          ],
        },
        {
          heading: "Que porter et quoi emporter ?",
          paragraphs: [
            "Choisissez de bonnes chaussures ou des sandales qui accrochent pour le sentier, et prenez maillot et serviette. Une tenue couvrante légère est une marque de respect en traversant les villages. Emportez de l'eau, un chapeau et de la crème solaire : la gorge peut être chaude et la roche réverbère le soleil. Un sac étanche protège votre téléphone près de l'eau.",
          ],
        },
        {
          heading: "Météo et meilleure période",
          paragraphs: [
            "Les vasques sont les plus remplies au printemps et après les hivers pluvieux, quand le temps est aussi plus doux. En fin d'été ou les années sèches, le niveau de l'eau peut être bas. Évitez la gorge pendant ou juste après de fortes pluies, car la rivière peut monter vite. Le week-end et les vacances sont plus fréquentés, et le début de journée plus calme. La plupart des visiteurs y passent une journée ou un long après-midi. Le plus simple pour s'y rendre est un taxi privé depuis Agadir, Taghazout ou l'aéroport.",
          ],
        },
      ],
      faq: [
        {
          q: "Paradise Valley vaut-elle le détour ?",
          a: "Oui, si vous aimez la nature. Les avis des voyageurs saluent le contraste entre la gorge verte, les palmiers et les vasques et la plage d'Agadir, surtout au printemps quand l'eau est abondante.",
        },
        {
          q: "Peut-on se baigner à Paradise Valley ?",
          a: "Oui, les vasques naturelles sont très prisées pour la baignade quand il y a assez d'eau. Les rochers peuvent être glissants, et il ne faut jamais sauter sans vérifier la profondeur.",
        },
        {
          q: "Quel est le prix pour visiter Paradise Valley ?",
          a: "Les conditions sur place, comme le stationnement ou d'éventuels frais, peuvent changer : renseignez-vous localement avant de partir plutôt que de vous fier à d'anciennes informations.",
        },
        {
          q: "Paradise Valley est-elle sûre ?",
          a: "C'est un site populaire et fréquenté. Restez prudent sur les rochers mouillés, ne sautez jamais sans vérifier la profondeur et évitez la gorge par temps orageux.",
        },
      ],
    },
  },
  "timlalin-dunes": {
    en: {
      name: "Timlalin dunes",
      title: "Timlalin Dunes: Sandboarding, Quad and Ocean Views | AtlasTaxiTransfers",
      description: "Timlalin dunes (Timlaline) near Tamri, north of Agadir: golden dunes above the Atlantic, sandboarding, quad and buggy rides, sunset tips. Book a private taxi on WhatsApp.",
      h1: "Timlalin dunes, the golden sand dunes above the Atlantic",
      intro: "The Timlalin dunes, also written Timlaline, are a field of golden sand dunes on the coast near the village of Tamri, north of Taghazout and Agadir. Here the desert scenery meets the ocean: you climb a dune and see the Atlantic waves breaking just below. It is one of the most surprising landscapes of the Moroccan coast, and an easy half-day outing.",
      sections: [
        {
          heading: "Where are the Timlalin dunes?",
          paragraphs: [
            "The dunes stand along the coast road that runs north from Agadir and Taghazout towards Essaouira, close to the village of Tamri. On a map they look like a pale patch of sand squeezed between the road and the ocean. Around them, the Tamri area is known for its banana plantations and for the river mouth where fresh water meets the sea, a green contrast with the sand.",
          ],
        },
        {
          heading: "A little desert by the sea in Morocco",
          paragraphs: [
            "Most travellers think of the Sahara when they picture Moroccan dunes, but Timlalin brings that landscape to the Atlantic coast. The wind has piled fine sand into high ridges that change shape with the seasons. From the crest you see the ocean on one side and the dry hills rolling inland on the other, a view that feels much further from the city than it is.",
          ],
        },
        {
          heading: "Timlalin dunes activities: sandboarding, quad and buggy",
          paragraphs: [
            "Sandboarding is the classic activity on the steep faces: climb up, strap in or sit on the board, and slide back down. You will also see quad and buggy rides run by local operators on the sand around the dunes, and local people often offer camel rides at the foot of the dunes. If you book a motorised ride, choose an operator who provides helmets and clear safety instructions.",
            "For a quieter visit, simply walk up to the crest for the view, run down the soft slopes, then stroll on the wide, wild beach below.",
          ],
        },
        {
          heading: "Photos and sunset on the dunes",
          paragraphs: [
            "Photographers come for the late afternoon, when the low light draws sharp lines, ripples and shadows on the sand and the ocean turns silver. Sunset from the top of a dune is the most beautiful moment of the day. Protect your camera or phone from blowing sand, especially when the wind picks up.",
          ],
        },
        {
          heading: "Tips for your visit from Agadir",
          paragraphs: [
            "Bring water, a hat and sun protection: there is little shade and the sand gets hot in the middle of the day. Walking barefoot is easiest on soft sand, but the surface can burn in summer. The ocean here is open and powerful, so swim only when the sea is calm. A visit pairs well with a day in Taghazout or a stop on the coast road towards Essaouira. The easiest way to get there is by private taxi from Agadir, Taghazout or the airport.",
          ],
        },
      ],
      faq: [
        {
          q: "Where are the Timlalin dunes?",
          a: "On the Atlantic coast near the village of Tamri, north of Taghazout and Agadir, on the coast road towards Essaouira.",
        },
        {
          q: "What can you do at the Timlalin dunes?",
          a: "Climb the dunes for the ocean view, try sandboarding, join a quad or buggy ride with a local operator, take a camel ride offered on site, walk on the beach and watch the sunset.",
        },
        {
          q: "Do you need a tour to visit the Timlalin dunes?",
          a: "No. You can explore the dunes on foot on your own. Organised tours mainly make sense if you want sandboarding gear or a quad or buggy ride.",
        },
        {
          q: "Are the Timlalin dunes worth visiting?",
          a: "Yes, especially if you will not reach the Sahara on your trip. Few places let you stand on high golden dunes with Atlantic waves breaking right below.",
        },
      ],
    },
    fr: {
      name: "Dunes de Timlalin",
      title: "Dunes Timlaline (Timlalin) : sandboard, quad et océan | AtlasTaxiTransfers",
      description: "Dunes Timlaline (Timlalin) près de Tamri, au nord d'Agadir : du sable doré face à l'Atlantique, sandboard, quad, buggy et coucher de soleil. Taxi privé par WhatsApp.",
      h1: "Dunes Timlaline, le désert doré face à l'Atlantique",
      intro: "Les dunes Timlaline, aussi écrites Timlalin, forment un champ de dunes dorées sur la côte près du village de Tamri, au nord de Taghazout et d'Agadir. Ici, le paysage du désert rencontre l'océan : on grimpe une dune et l'on voit les vagues de l'Atlantique se briser juste en dessous. C'est l'un des paysages les plus étonnants de la côte marocaine, et une sortie facile à la demi-journée.",
      sections: [
        {
          heading: "Où se trouvent les dunes de Timlalin ?",
          paragraphs: [
            "Les dunes bordent la route côtière qui file d'Agadir et Taghazout vers Essaouira, tout près du village de Tamri. Sur une carte, elles forment une tache de sable clair coincée entre la route et l'océan. Tout autour, la région de Tamri est connue pour ses bananeraies et pour l'embouchure de sa rivière, où l'eau douce rejoint la mer, une touche de vert qui contraste avec le sable.",
          ],
        },
        {
          heading: "Une dune de Timlaline au Maroc, le désert au bord de la mer",
          paragraphs: [
            "On pense souvent au Sahara pour les dunes du Maroc, mais Timlaline offre ce paysage sur la côte atlantique. Le vent a accumulé un sable fin en hautes crêtes qui changent de forme au fil des saisons. Depuis le sommet, on voit l'océan d'un côté et les collines arides de l'arrière-pays de l'autre, une vue qui semble bien plus loin de la ville qu'elle ne l'est.",
          ],
        },
        {
          heading: "Sandboard, quad et buggy à Timlalin",
          paragraphs: [
            "Le sandboard est l'activité phare sur les pentes raides : on monte, on se cale sur la planche, debout ou assis, et on redescend en glissant. Vous croiserez aussi des balades en quad et en buggy proposées par des prestataires locaux sur le sable autour des dunes, et des habitants proposent souvent des balades à dos de dromadaire au pied des dunes. Pour une sortie motorisée, choisissez un prestataire qui fournit casque et consignes de sécurité claires.",
            "Pour une visite plus paisible, montez simplement jusqu'à la crête pour la vue, dévalez les pentes douces, puis flânez sur la grande plage sauvage en contrebas.",
          ],
        },
        {
          heading: "Photos et coucher de soleil sur les dunes",
          paragraphs: [
            "Les photographes viennent en fin d'après-midi, quand la lumière rasante dessine lignes, rides et ombres sur le sable et que l'océan devient argenté. Le coucher du soleil depuis le haut d'une dune est le plus beau moment de la journée. Protégez appareil et téléphone du sable soulevé par le vent.",
          ],
        },
        {
          heading: "Nos conseils pour les dunes Timlaline depuis Agadir",
          paragraphs: [
            "Emportez de l'eau, un chapeau et de la crème solaire : il y a peu d'ombre et le sable chauffe en milieu de journée. Marcher pieds nus est plus facile sur le sable mou, mais il peut brûler en été. L'océan est ici ouvert et puissant : ne vous baignez que par mer calme. La visite se combine bien avec une journée à Taghazout ou une étape sur la route côtière vers Essaouira. Le plus simple pour s'y rendre est un taxi privé depuis Agadir, Taghazout ou l'aéroport.",
          ],
        },
      ],
      faq: [
        {
          q: "Où se trouvent les dunes de Timlalin ?",
          a: "Sur la côte atlantique près du village de Tamri, au nord de Taghazout et d'Agadir, sur la route côtière vers Essaouira.",
        },
        {
          q: "Que faire aux dunes de Timlaline ?",
          a: "Grimper les dunes pour la vue sur l'océan, essayer le sandboard, faire un tour en quad ou en buggy avec un prestataire local, une balade à dos de dromadaire proposée sur place, marcher sur la plage et admirer le coucher du soleil.",
        },
        {
          q: "Faut-il une excursion organisée pour voir les dunes ?",
          a: "Non. On peut explorer les dunes à pied, librement. Une sortie organisée se justifie surtout pour louer une planche de sandboard ou faire un tour en quad ou en buggy.",
        },
        {
          q: "Les dunes de Timlalin valent-elles le détour ?",
          a: "Oui, surtout si votre voyage ne passe pas par le Sahara. Rares sont les endroits où l'on se tient sur de hautes dunes dorées avec les vagues de l'Atlantique juste en dessous.",
        },
      ],
    },
  },
  "imsouane-bay": {
    en: {
      name: "The Bay of Imsouane",
      title: "Imsouane Bay: Surf Guide to Morocco's Long Right Wave | AtlasTaxiTransfers",
      description: "Imsouane Bay surf guide: a long, soft right-hand point break for longboards and improving surfers, season and crowd tips. Book a private taxi to Imsouane on WhatsApp.",
      h1: "Imsouane Bay: surfing one of Morocco's longest waves",
      intro: "Imsouane Bay is the wave that put this small fishing village on the surf map: a gentle right-hander that peels along the curve of the bay for a remarkably long ride. Longboarders, improving surfers and travellers who simply love watching the ocean come here for its easy rhythm, clear water and friendly, laid-back atmosphere.",
      sections: [
        {
          heading: "Imsouane Bay, Morocco: a sheltered bay on a wild coast",
          paragraphs: [
            "Imsouane sits on the Atlantic coast between Agadir and Essaouira, where a rocky headland juts into the ocean and shelters a wide, curving bay. When the swell arrives from the open sea, it wraps around the point and unrolls slowly along the bay instead of breaking all at once. The result is a long, peeling wave that has become one of the most famous in the country.",
            "For a long time, only local fishermen and a few travelling surfers knew this corner of the coast. Today surf schools, board shops and small guesthouses line the village, yet the place keeps its simple pace, with fishing boats in the harbour and the cliffs turning golden at the end of the day.",
          ],
        },
        {
          heading: "Imsouane Bay surf: what makes the wave special",
          paragraphs: [
            "The Bay is a classic point break: the wave starts near the headland and runs along the sand and rocks towards the inside of the bay. Its shape is soft and slow, which gives plenty of time to stand up, trim and walk the board. On good days riders link section after section, then walk back along the beach to paddle out again rather than fighting the current.",
            "It is often described as one of the longest waves in Africa, and on a clean swell it is easy to see why. The other famous spot of the village, Cathedral, breaks on the open side of the headland. It is more powerful and better suited to experienced surfers, so most visitors begin on the Bay.",
          ],
        },
        {
          heading: "Is Imsouane good for beginners?",
          paragraphs: [
            "Yes, with a nuance. The Bay is ideal for surfers who can already stand up and want to progress: longboarders, improving beginners and intermediates working on their turns. Complete beginners usually start with a lesson at one of the local surf schools, which also rent boards and wetsuits, so there is no need to travel with your own equipment.",
          ],
        },
        {
          heading: "Imsouane surf tips: crowds, season and gear",
          paragraphs: [
            "The wave works best with a solid Atlantic swell, which is more frequent from autumn to spring; summer often brings smaller, gentler days that suit learners. Check a surf forecast before you go, as conditions change from one day to the next.",
            "Is Imsouane crowded? On good days the line-up can be busy, because everyone wants a long ride. Respect priority, do not drop in, and share the waves with the locals and the schools. Bring strong sun protection, and outside the summer season a full wetsuit, since the Atlantic stays cool here all year. Non-surfers can sit on the cliff or the beach and watch the riders glide past, which is a show in itself.",
          ],
        },
        {
          heading: "Combining Imsouane with Taghazout and Essaouira",
          paragraphs: [
            "Many travellers plan a coastal trip linking Imsouane to Taghazout, Tamraght and Agadir in the south, or to Essaouira in the north. Surfers often stay several days to catch the best swell, while a single day is enough to watch the wave, eat fresh fish at the port and enjoy the sunset from the cliffs. The village is easiest to reach by private taxi from Agadir, its airport or Essaouira.",
          ],
        },
      ],
      faq: [
        {
          q: "Is Imsouane worth visiting?",
          a: "Yes, especially if you surf or want to learn. Even without a board, the bay, the cliffs, the fishing port and the quiet village life make it a memorable stop on the coast.",
        },
        {
          q: "Is Imsouane a point break?",
          a: "Yes. The Bay is a right-hand point break that wraps around the headland and peels along the inside of the bay, which explains its exceptional length.",
        },
        {
          q: "Do I need my own surfboard in Imsouane?",
          a: "No. Surf schools and shops in the village rent boards and wetsuits and offer lessons. Rental and lesson prices change with the season, so ask the schools directly when you arrive.",
        },
        {
          q: "Is Imsouane in Agadir?",
          a: "No, it is a separate village on the coast north of Agadir, on the way to Essaouira. Many visitors stay in the Agadir or Taghazout area and come for the day.",
        },
      ],
    },
    fr: {
      name: "La Baie d'Imsouane",
      title: "Baie d'Imsouane : surf sur la longue vague du Maroc | AtlasTaxiTransfers",
      description: "Baie d'Imsouane : une longue vague douce vers la droite, idéale en longboard et pour progresser, avec conseils de saison et de foule. Taxi privé à réserver sur WhatsApp.",
      h1: "La baie d'Imsouane, la vague qui n'en finit pas",
      intro: "La baie d'Imsouane est la vague qui a fait connaître ce petit village de pêcheurs : une droite douce qui déroule le long de la courbe de la baie sur une distance étonnante. Longboarders, surfeurs en progression et simples amoureux de l'océan y viennent pour son rythme tranquille et son ambiance décontractée.",
      sections: [
        {
          heading: "La baie d'Imsouane, au Maroc : un abri sur une côte sauvage",
          paragraphs: [
            "Imsouane se trouve sur la côte atlantique, entre Agadir et Essaouira, là où un promontoire rocheux avance dans l'océan et protège une large baie en arc de cercle. La houle venue du large contourne la pointe et se déroule lentement le long de la baie, au lieu de casser d'un seul coup. C'est ce qui crée cette vague longue et régulière, devenue l'une des plus célèbres du pays.",
            "Longtemps, seuls les pêcheurs et quelques surfeurs voyageurs connaissaient ce coin de côte. Aujourd'hui, écoles de surf, boutiques et petites maisons d'hôtes bordent le village, mais Imsouane garde son rythme simple, avec ses barques au port et ses falaises qui se dorent en fin de journée.",
          ],
        },
        {
          heading: "Imsouane surf : pourquoi cette vague est unique",
          paragraphs: [
            "La Baie est un point break classique : la vague naît près de la pointe et file le long du sable et des rochers vers l'intérieur de la baie. Sa forme douce et lente laisse le temps de se lever, de se placer et même de marcher sur la planche. Les bons jours, on enchaîne les sections, puis on revient à pied par la plage pour repartir au large, sans lutter contre le courant.",
            "On la présente souvent comme l'une des plus longues vagues d'Afrique. L'autre spot du village, Cathedral, casse de l'autre côté du promontoire : plus puissant, il s'adresse aux surfeurs confirmés, et la plupart des visiteurs commencent donc par la Baie.",
          ],
        },
        {
          heading: "Débutant ou confirmé : la baie d'Imsouane pour qui ?",
          paragraphs: [
            "La vague convient surtout à ceux qui tiennent déjà debout et veulent progresser : longboarders, débutants avancés et intermédiaires qui travaillent leurs virages. Les vrais débutants commencent en général par un cours avec une école locale. Les écoles et boutiques louent planches et combinaisons : inutile de voyager avec son matériel.",
          ],
        },
        {
          heading: "Météo, houle et affluence : nos conseils",
          paragraphs: [
            "La vague fonctionne le mieux avec une bonne houle atlantique, plus fréquente de l'automne au printemps ; l'été apporte souvent des journées plus petites, parfaites pour apprendre. Consultez la météo d'Imsouane et un site de prévisions comme Windguru avant de partir, car les conditions changent d'un jour à l'autre.",
            "Les bons jours, le line-up peut être chargé : respectez les priorités, ne prenez pas la vague d'un autre et partagez avec les locaux et les écoles. Prévoyez une protection solaire sérieuse et, hors été, une combinaison intégrale, l'océan restant frais toute l'année. Les non-surfeurs s'installent sur la falaise ou la plage pour regarder défiler les surfeurs, un vrai spectacle.",
          ],
        },
        {
          heading: "Imsouane, Essaouira, Taghazout : composer son séjour",
          paragraphs: [
            "Beaucoup de voyageurs relient Imsouane à Taghazout, Tamraght et Agadir au sud, ou à Essaouira au nord. Les surfeurs restent souvent plusieurs jours pour attraper la meilleure houle ; une journée suffit pour regarder la vague, manger du poisson frais au port et admirer le coucher du soleil depuis les falaises. Le plus simple pour y aller est un taxi privé depuis Agadir, son aéroport ou Essaouira.",
          ],
        },
      ],
      faq: [
        {
          q: "La baie d'Imsouane vaut-elle le détour ?",
          a: "Oui, surtout si vous surfez ou voulez apprendre. Même sans planche, la baie, les falaises, le port de pêche et la vie tranquille du village en font une très belle étape.",
        },
        {
          q: "Quel est le prix du surf à Imsouane ?",
          a: "Les tarifs des cours et de la location de planches varient selon la saison et les écoles. Renseignez-vous directement auprès des écoles du village à votre arrivée.",
        },
        {
          q: "Imsouane convient-il aux débutants ?",
          a: "Oui, la Baie est l'une des meilleures vagues du Maroc pour progresser grâce à sa forme douce et lente. Pour une toute première session, mieux vaut prendre un cours.",
        },
        {
          q: "Imsouane fait-il partie d'Agadir ?",
          a: "Non, c'est un village distinct sur la côte au nord d'Agadir, sur la route d'Essaouira. Beaucoup de visiteurs logent vers Agadir ou Taghazout et viennent pour la journée.",
        },
      ],
    },
  },
  "imsouane-port": {
    en: {
      name: "Imsouane fishing port",
      title: "Imsouane Port: Fishing Boats, Fresh Fish and Village Life | AtlasTaxiTransfers",
      description: "Imsouane port: blue fishing boats, the daily catch, fish grilled in simple harbour eateries and a real village away from the surf. Book a private taxi on WhatsApp.",
      h1: "Imsouane port, the fishing heart of the village",
      intro: "Imsouane port is where the village began, long before surfers discovered the bay next door. Small blue boats come in with the catch, fishermen mend their nets on the quay and the smell of grilled sardines drifts over the harbour. It is the best place to see what everyday life in Imsouane is really like.",
      sections: [
        {
          heading: "Imsouane history: a fishing village first",
          paragraphs: [
            "Imsouane, on the Atlantic coast of Morocco between Agadir and Essaouira, grew up around fishing. The rocky headland that shelters the bay also protects a small anchorage, and generations of families have gone out to sea from here in wooden boats. Surf brought new visitors and new businesses, but the port remains the working centre of the village.",
            "The boats still go out regularly when the sea allows it. On their return, the catch is sold right on the quay to traders and to the cafés and eateries of the village, which explains why the fish here is so fresh. Watching this simple rhythm is one of the most authentic experiences on this part of the coast.",
          ],
        },
        {
          heading: "What to see at Imsouane port",
          paragraphs: [
            "Arrive when the boats come back and watch them being pulled up the slipway and unloaded. Crates of fish are carried ashore, buyers gather and prices are discussed loudly in a lively, informal auction. Around the harbour, fishermen repair nets and paint their boats in bright blue, a favourite scene for photographers.",
            "From the port, follow the track up to the cliffs. The viewpoint takes in the whole village: the long wave of the Bay on one side, the open ocean and the Cathedral surf spot on the other, with the boats lined up below.",
          ],
        },
        {
          heading: "Restaurant port Imsouane: eating fresh fish by the boats",
          paragraphs: [
            "The simplest meal is often the best one: choose your fish at a stall or straight from the catch, then have it grilled at one of the small eateries around the harbour. Sardines, sea bream and other seasonal fish are served with bread, salad and a view of the boats. Several cafés and restaurants in the village also serve fish tagines and seafood dishes.",
            "Prices are not always displayed, so agree on the cost of the fish and the grilling before cooking starts. It avoids any surprise and is perfectly normal here.",
          ],
        },
        {
          heading: "Tips for visiting the port",
          paragraphs: [
            "The port is most lively when the boats return, often from late morning, but it depends on the sea and the season, so be flexible. The ground can be wet and slippery near the slipway: wear shoes with good grip. Ask before photographing fishermen at work, and stay out of their way when boats are being hauled up. Dress simply and respectfully; this is a working place, not a beach club.",
            "A visit to the port fits easily into a day in Imsouane, between a surf session or a walk on the beach, lunch and the sunset from the cliffs. Imsouane is easiest to reach by private taxi from Agadir, its airport or Essaouira.",
          ],
        },
      ],
      faq: [
        {
          q: "What is Imsouane known for?",
          a: "For two things: its very long surf wave in the bay, and its small fishing port, where blue boats bring in fresh fish that is grilled right by the harbour.",
        },
        {
          q: "Is Imsouane worth visiting if I do not surf?",
          a: "Yes. The port, the cliffs, the fresh fish and the calm atmosphere make it a lovely stop, even without a board. Many visitors come just for lunch and the view.",
        },
        {
          q: "What is Imsouane like?",
          a: "A small, quiet village on a headland, with a fishing harbour, surf schools, simple cafés and guesthouses, and wide views of the Atlantic.",
        },
        {
          q: "Is Imsouane safe?",
          a: "Imsouane is a small, relaxed village used to visitors. Normal precautions apply: watch your belongings, respect the fishermen's work and be careful on wet rocks and cliffs.",
        },
      ],
    },
    fr: {
      name: "Port de pêche d'Imsouane",
      title: "Port de pêche d'Imsouane : barques bleues et poisson frais | AtlasTaxiTransfers",
      description: "Port de pêche d'Imsouane : barques bleues, retour de pêche, poisson grillé dans les gargotes du port et vraie vie de village. Taxi privé à réserver sur WhatsApp.",
      h1: "Le port de pêche d'Imsouane, cœur battant du village",
      intro: "Le port de pêche d'Imsouane est le lieu où tout a commencé, bien avant que les surfeurs ne découvrent la baie voisine. Les barques bleues rentrent avec la pêche, les pêcheurs raccommodent leurs filets sur le quai et l'odeur des sardines grillées flotte sur le port. C'est le meilleur endroit pour sentir la vraie vie d'Imsouane.",
      sections: [
        {
          heading: "Imsouane, histoire d'un village de pêcheurs",
          paragraphs: [
            "Imsouane, sur la côte atlantique du Maroc entre Agadir et Essaouira, s'est construit autour de la pêche. Le promontoire rocheux qui abrite la baie protège aussi un petit mouillage, d'où des générations de familles partent en mer à bord de barques en bois. Le surf a amené de nouveaux visiteurs et de nouveaux commerces, mais le port reste le centre actif du village.",
            "Les barques sortent toujours dès que la mer le permet. À leur retour, la pêche est vendue directement sur le quai aux commerçants, aux cafés et aux gargotes du village : voilà pourquoi le poisson est ici d'une telle fraîcheur. Observer ce rythme simple est l'une des expériences les plus authentiques de cette côte.",
          ],
        },
        {
          heading: "Que voir au port d'Imsouane ?",
          paragraphs: [
            "Venez au retour des barques et regardez-les remonter la cale avant d'être déchargées. Les caisses de poisson passent de main en main, les acheteurs se rassemblent et les prix se discutent à voix haute, dans une criée animée et informelle. Autour du port, les pêcheurs réparent leurs filets et repeignent leurs barques en bleu vif, une scène très appréciée des photographes.",
            "Depuis le port, suivez la piste qui monte vers les falaises. Le point de vue embrasse tout le village : la longue vague de la Baie d'un côté, l'océan ouvert et le spot de Cathedral de l'autre, avec les barques alignées en contrebas.",
          ],
        },
        {
          heading: "Restaurant au port d'Imsouane : le poisson au pied des barques",
          paragraphs: [
            "Le repas le plus simple est souvent le meilleur : choisissez votre poisson à un étal ou directement à la pêche, puis faites-le griller dans l'une des petites gargotes du port. Sardines, dorades et autres poissons de saison arrivent avec du pain, une salade et la vue sur les bateaux. Plusieurs cafés et restaurants du village servent aussi tajines de poisson et fruits de mer.",
            "Les prix ne sont pas toujours affichés : convenez du prix du poisson et de la cuisson avant qu'on allume le gril. C'est tout à fait normal ici et cela évite les surprises.",
          ],
        },
        {
          heading: "Conseils pour visiter le port de pêche",
          paragraphs: [
            "Le port est le plus animé au retour des barques, souvent à partir de la fin de matinée, mais tout dépend de la mer et de la saison : restez souple. Le sol peut être mouillé et glissant près de la cale, prévoyez des chaussures qui accrochent. Demandez avant de photographier les pêcheurs et écartez-vous quand on hisse une barque. Une tenue simple et correcte est de mise : c'est un lieu de travail, pas un club de plage.",
            "La visite s'intègre facilement dans une journée à Imsouane, entre surf ou balade sur la plage, déjeuner et coucher du soleil sur les falaises. Le plus simple pour venir est un taxi privé depuis Agadir, son aéroport ou Essaouira.",
          ],
        },
      ],
      faq: [
        {
          q: "Pourquoi Imsouane est-il si connu ?",
          a: "Pour deux choses : sa très longue vague de surf dans la baie, et son petit port de pêche, où les barques bleues ramènent le poisson frais grillé juste à côté.",
        },
        {
          q: "Imsouane vaut-il le détour si l'on ne surfe pas ?",
          a: "Oui. Le port, les falaises, le poisson frais et l'ambiance paisible en font une très belle étape, même sans planche. Beaucoup viennent simplement pour déjeuner et profiter de la vue.",
        },
        {
          q: "Peut-on acheter du poisson directement au port d'Imsouane ?",
          a: "Oui, la pêche est vendue sur le quai au retour des barques, et les gargotes voisines grillent le poisson que vous choisissez. Mettez-vous d'accord sur le prix avant la cuisson.",
        },
      ],
    },
  },
  "taroudant-ramparts": {
    en: {
      name: "Ramparts of Taroudant",
      title: "Taroudant Ramparts: Walled Town and Souks of Little Marrakech | AtlasTaxiTransfers",
      description: "Taroudant ramparts: ochre earth walls around the whole old town, a calèche ride at sunset and calm souks, a day trip from Agadir. Book a private taxi on WhatsApp.",
      h1: "The Taroudant ramparts and the walled town of the Souss",
      intro: "The Taroudant ramparts are among the best-preserved town walls in Morocco, a ring of ochre earth that still encloses the entire old town. Behind them lies a relaxed market town, often called little Marrakech, where bicycles outnumber cars and the souks still serve local families first.",
      sections: [
        {
          heading: "Where is Taroudant, Morocco?",
          paragraphs: [
            "Taroudant lies in the fertile Souss valley, in the south-west of the country, inland from Agadir. To the north rise the High Atlas mountains and to the south the Anti-Atlas, so the town is not in the mountains themselves but in the broad, green plain between them, surrounded by orange groves and olive trees. The region is a heartland of Amazigh culture, and you will hear Tashelhit spoken in the streets alongside Arabic.",
          ],
        },
        {
          heading: "Taroudant history: a former Saadian capital",
          paragraphs: [
            "Taroudant has been an important market town of the Souss for centuries. In the 16th century it served as a capital of the Saadian dynasty before they established themselves in Marrakech, and it grew rich on the trade and agriculture of the valley. Much of the town's monumental look dates from this period of prosperity.",
            "The walls are built of rammed earth, a traditional technique in which damp earth is packed between wooden boards. Because this material erodes, the ramparts have been repaired and rebuilt many times over the centuries, which is why they still stand complete today, with their square bastions, towers and great gates.",
          ],
        },
        {
          heading: "Tour of the Taroudant ramparts",
          paragraphs: [
            "The classic way to see the walls is a ride all around them in a calèche, a horse-drawn carriage, at the end of the day. As the sun lowers, the earth changes from pale ochre to deep orange and pink, and the towers cast long shadows across the road. Agree on the route and the price with the driver before setting off.",
            "You can also walk along sections of the walls and pass through the main gates, each a massive earthen arch that frames the street beyond. The rampart road is wide and pleasant in the late afternoon, when local families come out for a stroll.",
          ],
        },
        {
          heading: "What is Taroudant known for? Souks and kasbah",
          paragraphs: [
            "Inside the walls, Taroudant is known for its two souks, smaller and calmer than those of Marrakech. Look for Amazigh silver jewellery, leather goods, spices, pottery, argan products and everyday items, and enjoy browsing without pressure. The old kasbah quarter, once the seat of power, keeps a village feel with its narrow lanes and earthen houses.",
            "The town centre revolves around its main squares, lined with cafés where you can sit and watch daily life go by. It is this authentic, unhurried atmosphere that makes Taroudant so appealing.",
          ],
        },
        {
          heading: "Taroudant day trip from Agadir: practical tips",
          paragraphs: [
            "Late afternoon is the best moment for the walls, when the light is warm and the heat has faded. Summers in the Souss are very hot, so plan walks for the morning and evening and carry water. Dress modestly in the souks, and ask before photographing people.",
            "A day trip from Agadir covers the ramparts and the souks, and it pairs well with the nearby oasis of Tiout. Staying a night lets you enjoy the town at its calmest. Taroudant is easiest to reach by private taxi from Agadir, its airport or Marrakech.",
          ],
        },
      ],
      faq: [
        {
          q: "Is Taroudant worth visiting?",
          a: "Yes. Its complete earthen ramparts, relaxed souks and authentic atmosphere make it one of the most rewarding towns of southern Morocco, and a refreshing contrast to busier cities.",
        },
        {
          q: "Why is Taroudant called little Marrakech?",
          a: "Like Marrakech, it is an old walled town of ochre earthen ramparts, souks and gardens, but smaller, calmer and far less touristy.",
        },
        {
          q: "Is Taroudant in the Atlas Mountains?",
          a: "Not exactly. It sits in the Souss valley between the High Atlas and the Anti-Atlas, so you see mountains on the horizon but the town itself is on flat, fertile land.",
        },
        {
          q: "Is Taroudant safe?",
          a: "Taroudant is generally a calm and friendly town for visitors. Usual precautions apply, such as keeping an eye on your belongings in busy souks.",
        },
      ],
    },
    fr: {
      name: "Remparts de Taroudant",
      title: "Remparts de Taroudant : la petite Marrakech du Souss | AtlasTaxiTransfers",
      description: "Remparts de Taroudant : murailles ocre autour de la médina, tour en calèche au couchant et souks, en excursion depuis Agadir. Taxi privé sur WhatsApp.",
      h1: "Les remparts de Taroudant, la ville fortifiée du Souss",
      intro: "Les remparts de Taroudant comptent parmi les murailles urbaines les mieux conservées du Maroc : un anneau de terre ocre qui entoure encore toute la vieille ville. À l'intérieur, une ville de marchés paisible, souvent surnommée la petite Marrakech, où les vélos sont plus nombreux que les voitures.",
      sections: [
        {
          heading: "Taroudant, Maroc : au cœur de la vallée du Souss",
          paragraphs: [
            "Taroudant (on lit parfois « Taroudante ») s'étend dans la fertile vallée du Souss, dans le sud-ouest du pays, à l'intérieur des terres depuis Agadir. Au nord se dresse le Haut Atlas, au sud l'Anti-Atlas : la ville ne se trouve donc pas en montagne, mais dans la large plaine verte qui les sépare, entourée d'orangeraies et d'oliviers. La région est un foyer de la culture amazighe, et l'on entend le tachelhit dans les rues à côté de l'arabe.",
          ],
        },
        {
          heading: "Taroudant, histoire d'une capitale saadienne",
          paragraphs: [
            "Taroudant est depuis des siècles une ville de marché importante du Souss. Au XVIe siècle, elle sert de capitale à la dynastie saadienne avant son installation à Marrakech, et s'enrichit du commerce et de l'agriculture de la vallée. Une grande partie de son allure monumentale date de cette époque prospère.",
            "Les murailles sont en pisé, une technique traditionnelle où la terre humide est tassée entre des banches en bois. Ce matériau s'érode avec le temps : les remparts ont donc été réparés et reconstruits à maintes reprises au fil des siècles, ce qui explique qu'ils soient encore complets aujourd'hui, avec leurs bastions carrés, leurs tours et leurs grandes portes.",
          ],
        },
        {
          heading: "Le tour des remparts de Taroudant en calèche",
          paragraphs: [
            "La façon classique de découvrir les murailles, c'est d'en faire le tour complet en calèche en fin de journée. À mesure que le soleil baisse, la terre passe de l'ocre pâle à l'orange profond et au rose, et les tours étirent leurs ombres sur la route. Mettez-vous d'accord avec le cocher sur le parcours et le prix avant de partir.",
            "On peut aussi longer certaines portions à pied et franchir les grandes portes, d'imposantes arches de terre qui encadrent la rue. La route des remparts est large et agréable en fin d'après-midi, quand les familles sortent se promener.",
          ],
        },
        {
          heading: "Que visiter à Taroudant ? Souks et kasbah",
          paragraphs: [
            "À l'intérieur des murs, Taroudant est connue pour ses deux souks, plus petits et plus calmes que ceux de Marrakech. On y trouve bijoux berbères en argent, cuir, épices, poteries, produits d'argan et objets du quotidien, à chiner sans pression. L'ancien quartier de la kasbah, jadis siège du pouvoir, garde une ambiance de village avec ses ruelles étroites et ses maisons en terre.",
            "La vie du centre tourne autour de ses places principales, bordées de cafés où l'on s'assoit pour regarder passer la ville. C'est cette atmosphère authentique et sans hâte qui fait le charme de Taroudant.",
          ],
        },
        {
          heading: "Excursion à Taroudant depuis Agadir : nos conseils",
          paragraphs: [
            "La fin d'après-midi est le meilleur moment pour les remparts, quand la lumière est chaude et que la chaleur retombe. L'été est très chaud dans le Souss : prévoyez vos balades le matin et le soir et emportez de l'eau. Une tenue correcte est appréciée dans les souks, et demandez avant de photographier les gens.",
            "Une excursion à la journée depuis Agadir permet de voir remparts et souks, et se combine bien avec l'oasis voisine de Tiout. Une nuit sur place vous offre la ville à son plus calme. Le plus simple est un taxi privé depuis Agadir, son aéroport ou Marrakech.",
          ],
        },
      ],
      faq: [
        {
          q: "Taroudant vaut-elle le détour ?",
          a: "Oui. Ses remparts de terre complets, ses souks tranquilles et son ambiance authentique en font l'une des villes les plus attachantes du sud du Maroc, loin de l'agitation des grandes villes.",
        },
        {
          q: "Pourquoi Taroudant est-elle appelée la petite Marrakech ?",
          a: "Comme Marrakech, c'est une vieille ville fortifiée aux remparts de terre ocre, avec ses souks et ses jardins, mais plus petite, plus calme et bien moins touristique.",
        },
        {
          q: "Peut-on faire le tour des remparts de Taroudant à pied ?",
          a: "On peut longer une partie des murailles à pied, mais elles sont longues : beaucoup de visiteurs en font le tour complet en calèche en fin de journée.",
        },
        {
          q: "Comment visiter Taroudant en une journée ?",
          a: "Commencez par les souks et la kasbah le matin, déjeunez sur une place du centre, puis gardez la fin d'après-midi pour le tour des remparts, au moment où la lumière est la plus belle.",
        },
      ],
    },
  },
  "tiout-oasis": {
    en: {
      name: "Tiout oasis",
      title: "Tiout Oasis near Taroudant: Palm Grove and Old Kasbah | AtlasTaxiTransfers",
      description: "Tiout oasis near Taroudant: a palm grove below the Anti-Atlas, a ruined hilltop kasbah with wide views and quiet village life. Book a private taxi on WhatsApp.",
      h1: "Tiout oasis, a palm grove at the foot of the Anti-Atlas",
      intro: "Tiout oasis is a green pocket of date palms, olive trees and gardens at the foot of the Anti-Atlas, in the Taroudant region, watched over by the ruins of an old kasbah. It gives a real taste of oasis life, with water channels, earthen houses and farmers at work, without travelling deep into the Sahara.",
      sections: [
        {
          heading: "Tiout oasis, Morocco: where the mountains meet the Souss",
          paragraphs: [
            "Tiout lies on the southern edge of the Souss valley, where the plain rises towards the first slopes of the Anti-Atlas. Water coming down from the mountains has allowed the villagers to farm here for generations. The palm grove spreads below the village like a dark green carpet, in striking contrast with the bare, rocky hills behind.",
            "Unlike the great oases of the south-east, Tiout is small and intimate. There are no crowds, no big tourist infrastructure, just a working village where life follows the seasons, the irrigation turns and the harvest of dates and olives.",
          ],
        },
        {
          heading: "The palm grove and its irrigation channels",
          paragraphs: [
            "The heart of the visit is a walk through the palm grove. Shady paths wind between small walled gardens where families grow vegetables, cereals, fodder and fruit trees under the canopy of date palms. Narrow earthen channels carry water from plot to plot, and each family receives its share according to a traditional system of turns.",
            "Walking here is a lesson in how oases work: several layers of crops, from the tall palms to the fruit trees and the fields on the ground, all depending on careful sharing of water. In spring the gardens are especially green, while the date harvest brings activity to the grove in autumn.",
          ],
        },
        {
          heading: "The old kasbah of Tiout and the view",
          paragraphs: [
            "Above the village stands the old earthen kasbah, which once watched over the oasis and the routes of the area. Today it is partly ruined, but its walls and towers still have presence, and the climb is worth it for the view. From the top you look over the sea of palms, the village and the Souss plain, with the Anti-Atlas rising behind.",
            "This viewpoint is the spot most people choose for their Tiout oasis photos, especially in the soft light of the morning or late afternoon. The path is rough in places, so sturdy shoes are a good idea.",
          ],
        },
        {
          heading: "Tiout oasis and Taroudant: an easy combination",
          paragraphs: [
            "Tiout is close to Taroudant, and many visitors combine the walled town and the oasis in a single day: the souks and ramparts on one side, palm grove and kasbah on the other. Travellers staying in Agadir often plan it as a full day trip inland. The oasis is easiest to reach by private taxi from Agadir, its airport or Taroudant.",
          ],
        },
        {
          heading: "Tips for a respectful visit",
          paragraphs: [
            "Morning and late afternoon are the most pleasant moments, as the region gets very hot in summer. Bring water, a hat and sun protection. Remember that the gardens are private and worked by families: stay on the paths, do not pick fruit, and ask before taking portraits. Dress simply, greet the people you meet, and keep the oasis as clean as you found it.",
          ],
        },
      ],
      faq: [
        {
          q: "What is there to do in Tiout?",
          a: "Walk through the palm grove, climb to the old kasbah for the view, and discover the quiet life of an oasis village at the foot of the Anti-Atlas.",
        },
        {
          q: "Is Tiout oasis in Morocco or Algeria?",
          a: "The Tiout described here is in Morocco, near Taroudant in the Souss. Another oasis with the same name exists in Algeria, which explains some confusion in searches.",
        },
        {
          q: "Can you visit Tiout and Taroudant on the same day?",
          a: "Yes, many visitors combine the two. Share your plan on WhatsApp when you book, and we confirm the vehicle and the price before the ride.",
        },
        {
          q: "Is Tiout oasis worth visiting?",
          a: "Yes, if you enjoy quiet places and authentic village life. It is not a big attraction, but the palm grove and the kasbah view make a peaceful, memorable half-day.",
        },
      ],
    },
    fr: {
      name: "Oasis de Tiout",
      title: "Oasis de Tiout près de Taroudant : palmeraie et vieille kasbah | AtlasTaxiTransfers",
      description: "Oasis de Tiout près de Taroudant : une palmeraie au pied de l'Anti-Atlas, une kasbah en ruine avec vue et la vie de village. Taxi privé sur WhatsApp.",
      h1: "L'oasis de Tiout, une palmeraie au pied de l'Anti-Atlas",
      intro: "L'oasis de Tiout est un écrin vert de palmiers dattiers, d'oliviers et de jardins au pied de l'Anti-Atlas, dans la région de Taroudant, dominé par les ruines d'une ancienne kasbah. Elle offre un vrai avant-goût de la vie des oasis, avec ses canaux d'irrigation, ses maisons en terre et ses paysans au travail, sans partir au fin fond du Sahara.",
      sections: [
        {
          heading: "L'oasis de Tiout, au Maroc : entre montagne et Souss",
          paragraphs: [
            "Tiout se trouve sur la bordure sud de la vallée du Souss, là où la plaine monte vers les premiers reliefs de l'Anti-Atlas. L'eau descendue des montagnes permet aux villageois de cultiver ces terres depuis des générations. La palmeraie s'étale sous le village comme un tapis vert sombre, en contraste saisissant avec les collines nues et rocailleuses.",
            "Contrairement aux grandes oasis du Sud-Est, Tiout est petite et intime. Pas de foule ni de grandes infrastructures touristiques : un village actif, où la vie suit les saisons, les tours d'irrigation et la récolte des dattes et des olives.",
          ],
        },
        {
          heading: "Visiter l'oasis de Tiout : la palmeraie et ses canaux",
          paragraphs: [
            "Le cœur de la visite est une promenade dans la palmeraie. Des sentiers ombragés serpentent entre de petits jardins clos où les familles cultivent légumes, céréales, fourrage et arbres fruitiers sous les palmiers. D'étroits canaux de terre conduisent l'eau de parcelle en parcelle, chaque famille recevant sa part selon un système traditionnel de tours.",
            "Se promener ici, c'est comprendre le fonctionnement d'une oasis : plusieurs étages de cultures, des hauts palmiers aux arbres fruitiers et aux champs, qui dépendent tous d'un partage minutieux de l'eau. Au printemps, les jardins sont particulièrement verts ; à l'automne, la récolte des dattes anime la palmeraie.",
          ],
        },
        {
          heading: "La kasbah de Tiout et son point de vue",
          paragraphs: [
            "Au-dessus du village se dresse l'ancienne kasbah en terre, qui surveillait autrefois l'oasis et les chemins de la région. Elle est aujourd'hui en partie ruinée, mais ses murs et ses tours gardent fière allure, et la montée vaut la peine pour la vue. Du sommet, on domine la mer de palmiers, le village et la plaine du Souss, avec l'Anti-Atlas en toile de fond.",
            "C'est depuis ce belvédère que l'on prend les plus belles photos de l'oasis, surtout dans la lumière douce du matin ou de la fin d'après-midi. Le sentier est caillouteux par endroits : de bonnes chaussures sont conseillées.",
          ],
        },
        {
          heading: "Oasis de Tiout et Taroudant : le duo idéal",
          paragraphs: [
            "Tiout est proche de Taroudant, et beaucoup de visiteurs associent la ville fortifiée et l'oasis dans la même journée : souks et remparts d'un côté, palmeraie et kasbah de l'autre. Depuis Agadir, on en fait souvent une excursion d'une journée dans l'arrière-pays. Le plus simple pour s'y rendre est un taxi privé depuis Agadir, son aéroport ou Taroudant.",
          ],
        },
        {
          heading: "Nos conseils pour une visite respectueuse",
          paragraphs: [
            "Le matin et la fin d'après-midi sont les moments les plus agréables, la région étant très chaude en été. Emportez de l'eau, un chapeau et une protection solaire. Les jardins sont privés et cultivés par des familles : restez sur les sentiers, ne cueillez rien et demandez avant de photographier les gens. Une tenue simple, un bonjour aux habitants croisés et une oasis laissée aussi propre qu’à votre arrivée : c’est tout ce qu’on vous demande.",
          ],
        },
      ],
      faq: [
        {
          q: "Que faire à l'oasis de Tiout ?",
          a: "Marcher dans la palmeraie, monter à l'ancienne kasbah pour la vue, et découvrir la vie tranquille d'un village d'oasis au pied de l'Anti-Atlas.",
        },
        {
          q: "L'oasis de Tiout est-elle au Maroc ou en Algérie ?",
          a: "La Tiout dont il est question ici se trouve au Maroc, près de Taroudant, dans le Souss. Une autre oasis du même nom existe en Algérie, d'où une certaine confusion dans les recherches.",
        },
        {
          q: "Peut-on visiter Tiout et Taroudant dans la même journée ?",
          a: "Oui, beaucoup de visiteurs combinent les deux. Décrivez votre projet sur WhatsApp au moment de réserver : nous confirmons le véhicule et le prix avant la course.",
        },
        {
          q: "Quel avis sur l'oasis de Tiout ?",
          a: "Les visiteurs apprécient surtout son calme et son authenticité. Ce n'est pas un grand site touristique, mais la palmeraie et la vue depuis la kasbah valent une belle demi-journée.",
        },
      ],
    },
  },
  "safi-potters-hill": {
    en: {
      name: "Potters' hill of Safi",
      title: "Safi Pottery: Potters' Hill Workshops and Kilns | AtlasTaxiTransfers",
      description: "Safi pottery on the potters' hill: family workshops and kilns where Morocco's famous ceramics are made by hand. Book a private taxi on WhatsApp.",
      h1: "Safi pottery: a visit to the potters' hill",
      intro: "Safi pottery is famous all over Morocco, and the potters' hill is where much of it is made. On this slope just outside the medina walls, family workshops and kilns stand side by side, and visitors can watch craftsmen shape, paint and glaze each piece by hand.",
      sections: [
        {
          heading: "What is Safi pottery?",
          paragraphs: [
            "Safi, on the Atlantic coast, has been a town of potters for centuries, thanks to the good clay of the region and generations of skilled craftsmen. Its pottery is mostly glazed ceramic: bowls, plates, tagines, vases and decorative pieces covered in a shiny glaze and painted with geometric or floral patterns, often in blues, greens and earthy tones.",
            "Safi pottery from Morocco is sold in markets across the country, from everyday tableware used in homes to finer pieces made for collectors. Each workshop has its own style, and the craft is handed down within families from master to apprentice.",
          ],
        },
        {
          heading: "Potters' hill Safi: the pottery quarter",
          paragraphs: [
            "The potters' hill, the pottery quarter of Safi, rises just outside the old medina walls. Here dozens of small workshops cluster along steep lanes, and the domed kilns with their chimneys give the hill its unique silhouette. Smoke sometimes rises from the kilns during firing, and stacks of drying pots line the walls in the sun.",
            "It is a working district, not a museum, which makes it all the more interesting: you see the real rhythm of the craft, with apprentices carrying clay, potters at the wheel and painters bent over their brushes.",
          ],
        },
        {
          heading: "Inside a Safi pottery workshop",
          paragraphs: [
            "Walk between the workshops and follow the whole process. The clay is soaked, cleaned and kneaded, then the potter throws bowls, vases and tagines on the wheel with impressive speed. The pieces dry in the sun before a first firing.",
            "Then come the painters, who draw fine patterns freehand with thin brushes, before the pieces are glazed and fired again in the traditional kilns. Many craftsmen are happy to explain their technique if you show genuine interest.",
          ],
        },
        {
          heading: "Shopping at the Safi pottery market",
          paragraphs: [
            "Most workshops have a small shop or display area where you can buy directly from the makers, from a simple bowl to a large painted vase. Take your time to compare styles and quality. Some pieces carry a signature or mark of the workshop on the base, something collectors of Safi pottery often look for; ask the craftsman about it.",
            "Prices depend on size, finish and the workshop, and bargaining is part of the experience. Ask for fragile purchases to be wrapped carefully, and keep them in your hand luggage or well padded in your bag.",
          ],
        },
        {
          heading: "Tips and nearby sights",
          paragraphs: [
            "Come in the morning, when the workshops are busiest and the light is good for photos. Ask before photographing craftsmen at work, and wear clothes that can handle a little clay dust. The National Ceramics Museum, in the old Kechla fortress above the medina, tells the story of the craft and makes a perfect complement, along with a walk on the seafront. Safi is easiest to reach by private taxi from Marrakech, Casablanca or Agadir.",
          ],
        },
      ],
      faq: [
        {
          q: "Can you watch potters at work in Safi?",
          a: "Yes, the workshops on the potters' hill are working places, and visitors can watch potters and painters as they work, usually asking before taking photos.",
        },
        {
          q: "What is special about Safi pottery?",
          a: "It is glazed ceramic made by hand from local clay, with painted decoration in a style recognised all over Morocco, from everyday tableware to decorative pieces.",
        },
        {
          q: "How much does Safi pottery cost?",
          a: "There is no fixed price: it depends on the piece, its size and the workshop. Compare a few shops and agree on the price with the craftsman before buying.",
        },
      ],
    },
    fr: {
      name: "Colline des potiers de Safi",
      title: "Poterie de Safi : la colline des potiers et ses ateliers | AtlasTaxiTransfers",
      description: "Poterie de Safi sur la colline des potiers : ateliers et fours où naît la céramique la plus célèbre du Maroc. Réservez un taxi privé sur WhatsApp.",
      h1: "Poterie de Safi : visite de la colline des potiers",
      intro: "La poterie de Safi est réputée dans tout le Maroc, et c'est sur la colline des potiers qu'une grande partie prend forme. Sur cette pente juste à l'extérieur des remparts de la médina, ateliers familiaux et fours se côtoient, et l'on regarde les artisans façonner, peindre et émailler chaque pièce à la main.",
      sections: [
        {
          heading: "Poterie de Safi : origine d'une tradition",
          paragraphs: [
            "Safi, sur la côte atlantique, est une ville de potiers depuis des siècles, grâce à la bonne argile de la région et à des générations d'artisans habiles. Sa production est surtout de la céramique émaillée : bols, assiettes, tajines, vases et pièces décoratives couverts d'un émail brillant et peints de motifs géométriques ou floraux, souvent en bleus, en verts et en tons de terre.",
            "La poterie de Safi se vend sur les marchés de tout le Maroc, de la vaisselle du quotidien aux pièces plus fines destinées aux amateurs. Chaque atelier a son style, et le métier se transmet en famille, de maître à apprenti. Les pièces anciennes de Safi sont d'ailleurs recherchées par les collectionneurs.",
          ],
        },
        {
          heading: "La colline des potiers de Safi",
          paragraphs: [
            "La colline des potiers, le quartier de la céramique de Safi, s'élève juste à l'extérieur des remparts de la vieille ville. Des dizaines de petits ateliers s'y serrent le long de ruelles en pente, et les fours à coupole avec leurs cheminées donnent à la colline sa silhouette unique. La fumée s'échappe parfois des fours pendant la cuisson, et les poteries sèchent en piles au soleil.",
            "C'est un quartier de travail, pas un musée, et c'est ce qui le rend passionnant : on y voit le vrai rythme du métier, avec les apprentis qui portent l'argile, les potiers au tour et les peintres penchés sur leurs pinceaux.",
          ],
        },
        {
          heading: "Dans un atelier de céramique de Safi",
          paragraphs: [
            "Promenez-vous d'atelier en atelier et suivez toutes les étapes. L'argile est trempée, nettoyée et pétrie, puis le potier tourne bols, vases et tajines avec une rapidité impressionnante. Les pièces sèchent au soleil avant une première cuisson.",
            "Viennent ensuite les peintres, qui tracent à main levée des motifs fins au pinceau, avant l'émaillage et une nouvelle cuisson dans les fours traditionnels. Beaucoup d’artisans aiment expliquer leur technique à qui s’y intéresse vraiment.",
          ],
        },
        {
          heading: "Acheter de la poterie de Safi sur place",
          paragraphs: [
            "La plupart des ateliers ont une petite boutique où l'on achète directement aux artisans, du simple bol au grand vase peint. Prenez le temps de comparer les styles et la qualité. Certaines pièces portent la signature ou la marque de l'atelier sous la base : n'hésitez pas à demander.",
            "Les prix dépendent de la taille, de la finition et de l'atelier, et la négociation fait partie de l'expérience. Faites emballer soigneusement vos achats fragiles et gardez-les en bagage à main ou bien protégés dans votre valise.",
          ],
        },
        {
          heading: "Conseils et visites à proximité",
          paragraphs: [
            "Venez le matin, quand les ateliers sont les plus actifs et la lumière belle pour les photos. Demandez avant de photographier les artisans et prévoyez des vêtements qui ne craignent pas un peu de poussière d'argile. Le Musée national de la céramique, dans l'ancienne forteresse de la Kechla au-dessus de la médina, raconte l'histoire du métier : un complément idéal, avec une balade sur le front de mer. Le plus simple pour rejoindre Safi est un taxi privé depuis Marrakech, Casablanca ou Agadir.",
          ],
        },
      ],
      faq: [
        {
          q: "Peut-on voir les potiers travailler à Safi ?",
          a: "Oui, les ateliers de la colline des potiers sont des lieux de travail où l'on peut regarder potiers et peintres à l'œuvre, en demandant avant de prendre des photos.",
        },
        {
          q: "Qu'a de particulier la céramique de Safi ?",
          a: "C'est une céramique émaillée faite main avec l'argile locale, aux décors peints dans un style reconnu dans tout le Maroc, de la vaisselle du quotidien aux pièces décoratives.",
        },
        {
          q: "Quel est le prix de la poterie de Safi ?",
          a: "Il n'y a pas de prix fixe : tout dépend de la pièce, de sa taille et de l'atelier. Comparez quelques boutiques et convenez du prix avec l'artisan avant d'acheter.",
        },
      ],
    },
  },
  "ksar-el-bahr": {
    en: {
      name: "Ksar el-Bahr",
      title: "Ksar el Bahr Safi: History of the Portuguese Sea Castle | AtlasTaxiTransfers",
      description: "Ksar el Bahr Safi, the Portuguese sea castle on the rocks: its history, what to see from the seafront and visit tips. Book a private taxi to Safi on WhatsApp.",
      h1: "Ksar el Bahr, Safi: the Portuguese castle of the sea",
      intro: "Ksar el Bahr in Safi is a Portuguese fortress standing on the rocks at the edge of the town, with Atlantic waves breaking right at its feet. Also written Ksar al Bahr, its name means \"castle of the sea\", and its heavy walls and towers are the most striking sight on the Safi seafront.",
      sections: [
        {
          heading: "Ksar el Bahr Safi history: a Portuguese stronghold",
          paragraphs: [
            "In the early 16th century the Portuguese took control of Safi and held it for several decades, as one link in a chain of fortified ports they kept along the Moroccan Atlantic coast. They built this fort on the shore to guard the harbour and protect the town from attacks by sea.",
            "When the Portuguese left, the fortress stayed in place and became one of the landmarks of Safi. Its story since then is very much a story about the ocean: the waves have slowly eaten away at the rocky cliff that carries it, and keeping the monument standing has become a long and difficult conservation task.",
          ],
        },
        {
          heading: "What is Ksar el Bahr like today?",
          paragraphs: [
            "Seen from the seafront, Ksar el Bahr is a solid block of golden-grey stone with thick walls, round towers and openings where old cannons still point towards the Atlantic. It sits low by the water, so on rough days spray rises over the rocks below and the whole fort seems to stand in the surf.",
            "The setting is what makes it memorable: the fort, the waves, the fishing harbour nearby and the walls of the old medina climbing behind it together tell the story of a port town that has always lived facing the ocean.",
          ],
        },
        {
          heading: "What to see around the fort",
          paragraphs: [
            "Ksar el Bahr is right next to the old medina of Safi, so it is easy to continue on foot. Walk through the medina lanes, then head to the potters' hill, where Safi's famous ceramics are shaped and fired in traditional kilns. The National Ceramics Museum, housed in the Kechla fortress above the medina, is the other great monument of the old town and completes the visit well.",
          ],
        },
        {
          heading: "Visit Ksar el Bahr Safi: practical tips",
          paragraphs: [
            "Access to the inside of the fort has been restricted at times because of erosion and restoration work, so most visitors admire it from the outside; ask locally about the current situation before you go. The outside views are free to enjoy from the seafront at any moment of the day.",
            "Late afternoon light makes the stone glow, and the sea is most dramatic on stormy days, but stay well back from the edge when waves are big. The fort itself does not take long to see, so plan it together with the medina and the potters' hill in a morning or an afternoon. Safi is easiest to reach by private taxi from Marrakech, Casablanca or Agadir.",
          ],
        },
        {
          heading: "Best time to visit Ksar el Bahr",
          paragraphs: [
            "Safi can be visited all year round. Spring and autumn are pleasant for walking around the old town, while winter brings the most spectacular waves against the fortress. In summer the sea breeze keeps the seafront comfortable even when inland Morocco is very hot.",
          ],
        },
      ],
      faq: [
        {
          q: "Can you go inside Ksar el Bahr?",
          a: "Access has been restricted at times for safety and restoration, because the sea has damaged the rocks under the fort. It can always be seen from the seafront, which is where most of the views are.",
        },
        {
          q: "Who built Ksar el Bahr in Safi?",
          a: "The Portuguese built it in the 16th century, when they held Safi, to defend the port and the town from the sea.",
        },
        {
          q: "What are the opening hours and prices of Ksar el Bahr?",
          a: "Opening hours and any entry fee change, especially because of restoration work, so check locally or with the official tourism office before going. Viewing the fort from outside is always possible.",
        },
        {
          q: "Is Ksar el Bahr worth visiting?",
          a: "Yes, if you are in Safi. It is the town's most photogenic monument, and combined with the medina, the potters' hill and the ceramics museum it makes a rewarding half day.",
        },
      ],
    },
    fr: {
      name: "Ksar el-Bahr",
      title: "Ksar el Bahr Safi : histoire du château de la mer | AtlasTaxiTransfers",
      description: "Ksar el Bahr à Safi, le château de la mer bâti par les Portugais sur les rochers : histoire, que voir et conseils de visite. Réservez un taxi privé sur WhatsApp.",
      h1: "Ksar el Bahr à Safi, le château portugais face à l'océan",
      intro: "Ksar el Bahr, à Safi, est une forteresse portugaise posée sur les rochers au bord de la ville, avec les vagues de l'Atlantique qui viennent se briser à ses pieds. Qu'on l'écrive Ksar el Bahr ou Ksar al Bahr, son nom signifie « château de la mer », et ses murs massifs dominent tout le front de mer.",
      sections: [
        {
          heading: "Ksar el Bahr Safi : histoire d'une place forte portugaise",
          paragraphs: [
            "Au début du XVIe siècle, les Portugais s'emparent de Safi et la gardent pendant plusieurs décennies. La ville devient alors l'un des maillons de la chaîne de ports fortifiés qu'ils tiennent sur la côte atlantique du Maroc. Ils élèvent ce fort au ras de l'eau pour surveiller le port et défendre la ville du côté de la mer.",
            "Après leur départ, la forteresse reste debout et devient l'un des emblèmes de Safi. Depuis, son histoire est surtout celle d'un combat contre l'océan : les vagues ont peu à peu creusé la falaise rocheuse qui la porte, et sa conservation est devenue un chantier long et délicat.",
          ],
        },
        {
          heading: "À quoi ressemble le château de la mer aujourd'hui ?",
          paragraphs: [
            "Depuis le front de mer, Ksar el Bahr apparaît comme un bloc de pierre aux tons dorés et gris, avec ses murs épais, ses tours rondes et ses embrasures où de vieux canons visent encore l'Atlantique. Le fort est bas, tout près de l'eau : les jours de houle, les embruns jaillissent sur les rochers et la forteresse semble surgir des vagues.",
            "C'est ce décor qui marque : le fort, l'océan, le port de pêche voisin et les remparts de la médina qui grimpent derrière racontent ensemble l'histoire d'une ville tournée depuis toujours vers la mer.",
          ],
        },
        {
          heading: "Que voir à Ksar el Bahr et autour ?",
          paragraphs: [
            "Ksar el Bahr touche la vieille médina de Safi : la visite se prolonge facilement à pied. Parcourez les ruelles de la médina, puis montez à la colline des potiers, où la célèbre céramique de Safi est façonnée et cuite dans des fours traditionnels. Le Musée national de la céramique, installé dans la forteresse de la Kechla au-dessus de la médina, est l'autre grand monument de la vieille ville et complète très bien la découverte.",
          ],
        },
        {
          heading: "Visiter Ksar el Bahr Safi : nos conseils",
          paragraphs: [
            "L'accès à l'intérieur du fort a parfois été restreint à cause de l'érosion et des travaux de restauration : la plupart des visiteurs l'admirent de l'extérieur. Renseignez-vous sur place avant d'y aller. Les vues depuis le front de mer, elles, sont accessibles à tout moment de la journée.",
            "La lumière de fin d'après-midi fait briller la pierre, et la mer est la plus spectaculaire les jours de tempête ; restez bien en retrait du bord quand les vagues sont fortes. Le fort se voit vite : associez-le à la médina et à la colline des potiers sur une matinée ou un après-midi. Le plus simple pour rejoindre Safi est un taxi privé depuis Marrakech, Casablanca ou Agadir.",
          ],
        },
        {
          heading: "Quand visiter Ksar el Bahr ?",
          paragraphs: [
            "Safi se visite toute l'année. Le printemps et l'automne sont agréables pour arpenter la vieille ville, tandis que l'hiver offre les plus belles vagues contre la forteresse. En été, la brise marine rend le front de mer agréable même quand l'intérieur du pays est brûlant.",
          ],
        },
      ],
      faq: [
        {
          q: "Peut-on entrer dans Ksar el Bahr ?",
          a: "L'accès a parfois été fermé pour des raisons de sécurité et de restauration, la mer ayant abîmé les rochers sous le fort. On peut toujours l'admirer depuis le front de mer, d'où l'on a les plus belles vues.",
        },
        {
          q: "Qui a construit Ksar el Bahr à Safi ?",
          a: "Les Portugais l'ont bâti au XVIe siècle, à l'époque où ils tenaient Safi, pour défendre le port et la ville du côté de la mer.",
        },
        {
          q: "Quels sont les horaires et le prix d'entrée de Ksar el Bahr ?",
          a: "Les horaires et un éventuel droit d'entrée changent, notamment selon les travaux de restauration : vérifiez sur place ou auprès de l'office de tourisme avant de venir. La vue extérieure, elle, est toujours possible.",
        },
        {
          q: "Ksar el Bahr vaut-il la visite ?",
          a: "Oui, si vous passez à Safi. C'est le monument le plus photogénique de la ville et, avec la médina, la colline des potiers et le musée de la céramique, il compose une belle demi-journée.",
        },
      ],
    },
  },
  "al-hoceima-national-park": {
    en: {
      name: "Al Hoceima National Park",
      title: "Al Hoceima National Park, Morocco: Cliffs, Coves and Sea | AtlasTaxiTransfers",
      description: "Al Hoceima National Park in Morocco: Rif cliffs, hidden coves, a marine reserve, ospreys and coastal hikes, with visit tips. Book a private taxi by WhatsApp.",
      h1: "Al Hoceima National Park, where the Rif meets the Mediterranean",
      intro: "Al Hoceima National Park protects a wild stretch of Morocco's Mediterranean coast west of Al Hoceima, where the Rif mountains drop straight into the sea. Limestone cliffs, hidden coves, clear water and small fishing villages make it one of the most beautiful natural areas in the north of the country.",
      sections: [
        {
          heading: "A land and marine national park",
          paragraphs: [
            "The park was created in 2004 to protect both the land and the sea. On shore it covers rugged hills of scrubland and forest cut by deep ravines; offshore, it includes a marine area with rich seabeds, which is why it is often called the Al Hoceima marine national park.",
            "The steep coast is an important refuge for seabirds, and it is famous for the osprey, which nests on the cliffs. A few fishing villages and small beaches hide in the coves, reached by mountain tracks or by boat, and they keep a quiet, traditional way of life.",
          ],
        },
        {
          heading: "Reading the map of Al Hoceima National Park",
          paragraphs: [
            "On a map, the park stretches along the coast west of the town of Al Hoceima and climbs inland over the first ridges of the Rif. Think of it in three parts: the high cliffs and headlands along the shore, the coves and beaches tucked between them, and the hills inland with their villages and terraced fields. Roads are limited, so many places are reached by tracks or trails, and some coves only from the sea.",
          ],
        },
        {
          heading: "What to see and do in the park",
          paragraphs: [
            "Hike the cliff paths for wide views over the Mediterranean, the best way to understand why photos of Al Hoceima National Park are so striking. Join a boat trip from the port of Al Hoceima to see sea caves, rock arches and coves that cannot be reached on foot.",
            "In summer, swim and snorkel in the clear water of beaches such as Cala Iris, where small fishing boats rest on the sand. Inland, quiet walks lead between hamlets, fields and viewpoints, with the sea always on the horizon.",
          ],
        },
        {
          heading: "Al Hoceima National Park tips",
          paragraphs: [
            "Services inside the park are few, so bring water, food, sun protection and good shoes. Tracks to some coves are rough and steep; a local guide or a boat trip is the easiest option if you are not used to mountain walking.",
            "Respect the protected area: take all your rubbish back with you, stay on the paths and keep your distance from nesting birds. Plan a full day to enjoy it properly. The park is easiest to reach by private taxi from Al Hoceima or the airport.",
          ],
        },
        {
          heading: "Best time to visit Al Hoceima National Park",
          paragraphs: [
            "Late spring to early autumn is the season for swimming, snorkelling and boat trips, when the sea is calm and warm. Spring is ideal for hiking, with green hills and wild flowers. In winter the trails are very quiet, but the weather is less predictable and the sea can stop boat outings.",
          ],
        },
      ],
      faq: [
        {
          q: "Is Al Hoceima National Park worth visiting?",
          a: "Yes. Reviews of Al Hoceima National Park often praise its untouched coastline: it is one of the few places on the Moroccan Mediterranean where cliffs, coves and villages remain almost unspoilt.",
        },
        {
          q: "Can you swim in Al Hoceima National Park?",
          a: "Yes, several coves and beaches are lovely for swimming in summer. Some are remote and not supervised, so swim carefully and check the sea conditions first.",
        },
        {
          q: "Is there an entrance fee for Al Hoceima National Park?",
          a: "Rules and any fees for activities such as boat trips or guided walks can change, so check locally or with the park services before you go.",
        },
        {
          q: "What animals live in Al Hoceima National Park?",
          a: "The park is best known for the osprey and many other seabirds on its cliffs, and for a rich marine life in its protected waters.",
        },
      ],
    },
    fr: {
      name: "Parc national d'Al Hoceima",
      title: "Parc national Al Hoceima : falaises, criques et mer | AtlasTaxiTransfers",
      description: "Parc national d'Al Hoceima : falaises du Rif, criques cachées, réserve marine, balbuzards et randonnées, avec nos conseils. Réservez un taxi privé sur WhatsApp.",
      h1: "Le parc national d'Al Hoceima, quand le Rif plonge dans la mer",
      intro: "Le parc national d'Al Hoceima protège un tronçon sauvage de la côte méditerranéenne à l'ouest d'Al Hoceima, là où les montagnes du Rif tombent à pic dans la mer. Falaises calcaires, criques cachées, eau limpide et petits villages de pêcheurs en font l'un des plus beaux espaces naturels du nord du Maroc.",
      sections: [
        {
          heading: "Parc national Al Hoceima : histoire et protection",
          paragraphs: [
            "Le parc a été créé en 2004 pour protéger à la fois la terre et la mer. Côté terre, il couvre des collines escarpées de maquis et de forêts, entaillées de ravins profonds ; côté mer, il englobe une zone marine aux fonds très riches, d'où son statut de parc à la fois terrestre et marin.",
            "La côte abrupte est un refuge essentiel pour les oiseaux marins, et elle est célèbre pour le balbuzard pêcheur, qui niche sur les falaises. Quelques villages de pêcheurs et petites plages se cachent au fond des criques, accessibles par des pistes de montagne ou en bateau, et gardent un mode de vie paisible et traditionnel.",
          ],
        },
        {
          heading: "Comprendre le parc sur une carte",
          paragraphs: [
            "Sur une carte, le parc s'étire le long du littoral à l'ouest de la ville d'Al Hoceima et remonte vers l'intérieur sur les premières crêtes du Rif. On peut le voir en trois parties : les hautes falaises et les caps du bord de mer, les criques et les plages nichées entre eux, puis les collines de l'intérieur avec leurs villages et leurs champs en terrasses. Les routes sont rares : beaucoup de sites se rejoignent par des pistes ou des sentiers, et certaines criques seulement par la mer.",
          ],
        },
        {
          heading: "Que voir au parc national d'Al Hoceima ?",
          paragraphs: [
            "Empruntez les sentiers en bord de falaise pour de larges panoramas sur la Méditerranée : ce sont eux qui donnent les photos les plus spectaculaires du parc national d'Al Hoceima. Embarquez au port d'Al Hoceima pour une sortie en mer à la découverte des grottes marines, des arches rocheuses et des criques inaccessibles à pied.",
            "En été, baignez-vous et faites du snorkeling dans l'eau transparente de plages comme Cala Iris, où les barques de pêcheurs reposent sur le sable. À l'intérieur des terres, des balades tranquilles relient hameaux, champs et belvédères, avec toujours la mer à l'horizon.",
          ],
        },
        {
          heading: "Visiter le parc national d'Al Hoceima : conseils",
          paragraphs: [
            "Les services sont rares dans le parc : prévoyez eau, nourriture, protection solaire et bonnes chaussures. Les pistes vers certaines criques sont raides et caillouteuses ; un guide local ou une sortie en bateau est la solution la plus simple si vous n'avez pas l'habitude de la montagne.",
            "Respectez l'espace protégé : remportez tous vos déchets, restez sur les sentiers et tenez-vous à distance des oiseaux nicheurs. Comptez une journée entière pour en profiter. Le plus simple pour s'y rendre est un taxi privé depuis Al Hoceima ou l'aéroport.",
          ],
        },
        {
          heading: "Quand partir ?",
          paragraphs: [
            "De la fin du printemps au début de l'automne, c'est la saison de la baignade, du snorkeling et des sorties en mer, avec une eau calme et chaude. Le printemps est idéal pour la randonnée, avec des collines vertes et fleuries. En hiver, les sentiers sont déserts, mais la météo est plus capricieuse et la mer peut empêcher les sorties en bateau.",
          ],
        },
      ],
      faq: [
        {
          q: "Le parc national d'Al Hoceima vaut-il la visite ?",
          a: "Oui. Les avis sur le parc national d'Al Hoceima saluent souvent son littoral préservé : c'est l'un des rares endroits de la Méditerranée marocaine où falaises, criques et villages restent presque intacts.",
        },
        {
          q: "Peut-on se baigner dans le parc national d'Al Hoceima ?",
          a: "Oui, plusieurs criques et plages sont superbes pour la baignade en été. Certaines sont isolées et non surveillées : nagez prudemment et vérifiez l'état de la mer.",
        },
        {
          q: "L'entrée du parc national d'Al Hoceima est-elle payante ?",
          a: "Les règles et les tarifs d'activités comme les sorties en bateau ou les randonnées guidées peuvent changer : renseignez-vous sur place ou auprès des services du parc avant de partir.",
        },
        {
          q: "Quels animaux vivent dans le parc ?",
          a: "Le parc est surtout connu pour le balbuzard pêcheur et les nombreux oiseaux marins de ses falaises, ainsi que pour la richesse de la vie marine dans ses eaux protégées.",
        },
      ],
    },
  },
  "quemado-beach": {
    en: {
      name: "Quemado beach",
      title: "Quemado Beach, Al Hoceima: Morocco's Mediterranean Cove | AtlasTaxiTransfers",
      description: "Quemado beach in Al Hoceima, Morocco: a sheltered town cove with clear Mediterranean water, viewpoints and summer tips. Book a private taxi on WhatsApp.",
      h1: "Quemado beach, the town cove of Al Hoceima",
      intro: "Quemado beach is the town beach of Al Hoceima, a small cove tucked just below the centre and framed by rocky headlands. Its clear Mediterranean water and its position right in town make it the favourite place for a swim, whether you stay a week or only pass through.",
      sections: [
        {
          heading: "Quemado beach, Al Hoceima: a cove in the heart of town",
          paragraphs: [
            "Al Hoceima grew in the 20th century around its bay, during the Spanish period in northern Morocco, and Quemado has always been its beach. The name is Spanish and means \"burnt\", a reminder of that time; locals and visitors still use it, which is why people search for both El Quemado and plage Quemado.",
            "The cove is sheltered by cliffs and headlands, which often keeps the water calm and very clear. Above the sand, the town rises in terraces, so the beach feels both enclosed and close to everything.",
          ],
        },
        {
          heading: "What to do at Quemado beach",
          paragraphs: [
            "Swim and snorkel in the transparent water around the rocks, rent a sunbed in summer or simply watch the life of the beach from a terrace above. Families come for the gentle conditions, and the small size of the cove gives it a friendly, lively feel.",
            "Boats leave from the nearby port for trips along the coast towards the cliffs and coves of Al Hoceima National Park. In the evening, walk up to the viewpoints over the bay for the sunset, then stroll through the centre for dinner.",
          ],
        },
        {
          heading: "Quemado beach on the map: the views from above",
          paragraphs: [
            "On a map, Quemado sits just below the town centre, between the headlands and the port. The best photos of Quemado beach are taken from the viewpoints above it: the turquoise cove, the port and the wide bay of Al Hoceima with the Rif mountains behind form one of the classic panoramas of the Moroccan Mediterranean.",
          ],
        },
        {
          heading: "Quemado beach tips",
          paragraphs: [
            "In July and August the cove is very busy, especially with families on holiday, so come early in the morning to find a good spot. Shade on the sand is limited: bring sun protection, a hat and water. Watch the flags on windy days, and wear sandals if you plan to explore the rocks.",
            "A morning or an afternoon at the beach, followed by the viewpoints at sunset, is the classic plan. Al Hoceima is easiest to reach by private taxi from Tangier, Fès or the airport.",
          ],
        },
        {
          heading: "Best time to visit Quemado beach",
          paragraphs: [
            "Summer is the high season, with warm water and the most atmosphere. Late spring and September are calmer, and the sea is often still pleasant for swimming. Outside the warm months the beach is quiet and better suited to a walk and the views than to a swim.",
          ],
        },
      ],
      faq: [
        {
          q: "Is Quemado beach good for swimming?",
          a: "Yes. The cove is sheltered and the water is usually clear and calm, which makes it pleasant for swimming and snorkelling. Watch the flags on windy days.",
        },
        {
          q: "Is Quemado beach worth it?",
          a: "Reviews of Quemado beach often mention its clear water and its setting right in town. It is small and gets crowded in high season, but early mornings and the shoulder months are lovely.",
        },
        {
          q: "What is the weather like at Quemado beach?",
          a: "Summers are warm and sunny, with a sea that is good for swimming from late spring to early autumn. Check a local forecast before going, as wind can make the sea choppy.",
        },
        {
          q: "When is Quemado beach the busiest?",
          a: "In July and August, when many families spend their holidays in Al Hoceima. Early morning is the calmest moment in high season.",
        },
      ],
    },
    fr: {
      name: "Plage de Quemado",
      title: "Plage Quemado, Al Hoceima : la crique au cœur de la ville | AtlasTaxiTransfers",
      description: "Plage Quemado à Al Hoceima : une crique abritée en pleine ville, eau méditerranéenne limpide, belvédères et conseils d'été. Réservez un taxi privé sur WhatsApp.",
      h1: "La plage Quemado, la crique d'Al Hoceima",
      intro: "La plage Quemado est la plage de la ville d'Al Hoceima, une petite crique nichée juste sous le centre et encadrée de promontoires rocheux. Son eau méditerranéenne limpide et sa situation en pleine ville en font l'endroit préféré pour se baigner, que l'on reste une semaine ou que l'on soit seulement de passage.",
      sections: [
        {
          heading: "Plage Quemado, Al Hoceima : une crique en pleine ville",
          paragraphs: [
            "Al Hoceima s'est développée au XXe siècle autour de sa baie, pendant la période espagnole dans le nord du Maroc, et Quemado a toujours été sa plage. Le nom est espagnol et signifie « brûlé », souvenir de cette époque ; habitants et visiteurs l'emploient toujours.",
            "La crique est protégée par des falaises et des caps, ce qui garde souvent l'eau calme et très transparente. Au-dessus du sable, la ville s'étage en terrasses : la plage paraît à la fois intime et proche de tout.",
          ],
        },
        {
          heading: "Que faire à la plage Quemado ?",
          paragraphs: [
            "Baignez-vous et faites du snorkeling dans l'eau cristalline autour des rochers, louez un transat en été ou regardez simplement la vie de la plage depuis une terrasse. Les familles apprécient la mer souvent calme, et la petite taille de la crique lui donne une ambiance conviviale et animée.",
            "Des bateaux partent du port voisin pour longer la côte vers les falaises et les criques du parc national d'Al Hoceima. Le soir, montez aux belvédères sur la baie pour le coucher du soleil, puis flânez dans le centre pour dîner.",
          ],
        },
        {
          heading: "Plage Quemado sur la carte et en photos",
          paragraphs: [
            "Sur une carte, Quemado se trouve en contrebas du centre-ville, entre les promontoires et le port. Les plus belles photos de la plage Quemado se prennent depuis les belvédères qui la dominent : la crique turquoise, le port et la grande baie d'Al Hoceima, avec les montagnes du Rif en arrière-plan, forment l'un des panoramas emblématiques de la Méditerranée marocaine.",
          ],
        },
        {
          heading: "Nos conseils pour la plage Quemado",
          paragraphs: [
            "En juillet et en août, la crique est très fréquentée, notamment par les familles en vacances : arrivez tôt le matin pour trouver une bonne place. L'ombre est rare sur le sable : prévoyez protection solaire, chapeau et eau. Surveillez les drapeaux les jours de vent et portez des sandales pour explorer les rochers.",
            "Une matinée ou un après-midi à la plage, puis les belvédères au coucher du soleil : c'est le programme classique. Pour l'itinéraire, le plus simple est un taxi privé depuis Tanger, Fès ou l'aéroport d'Al Hoceima.",
          ],
        },
        {
          heading: "Météo et meilleure saison",
          paragraphs: [
            "L'été est la haute saison, avec une eau chaude et le plus d'ambiance. La fin du printemps et septembre sont plus calmes, et la mer reste souvent agréable pour la baignade. Hors saison chaude, la plage est paisible et se prête davantage à la promenade et aux points de vue qu'à la baignade.",
          ],
        },
      ],
      faq: [
        {
          q: "La plage Quemado est-elle agréable pour se baigner ?",
          a: "Oui. La crique est abritée et l'eau généralement claire et calme, parfaite pour la baignade et le snorkeling. Surveillez les drapeaux les jours de vent.",
        },
        {
          q: "Que disent les avis sur la plage Quemado ?",
          a: "Les avis soulignent surtout son eau limpide et sa situation en pleine ville. Elle est petite et bondée en haute saison, mais le petit matin et l'intersaison sont très agréables.",
        },
        {
          q: "Quelle météo à la plage Quemado ?",
          a: "Les étés sont chauds et ensoleillés, et la mer se prête à la baignade de la fin du printemps au début de l'automne. Consultez la météo locale avant de venir : le vent peut agiter la mer.",
        },
        {
          q: "Quand la plage Quemado est-elle la plus fréquentée ?",
          a: "En juillet et en août, quand de nombreuses familles passent leurs vacances à Al Hoceima. En haute saison, le petit matin est le moment le plus calme.",
        },
      ],
    },
  },
  "saidia-beach": {
    en: {
      name: "Saidia beach and marina",
      title: "Saidia Beach, Morocco: Marina, Sand and Mediterranean Tips | AtlasTaxiTransfers",
      description: "Saidia beach in Morocco: miles of fine Mediterranean sand, the marina, jet ski, the promenade, weather and sea tips. Book a private taxi to Saidia on WhatsApp.",
      h1: "Saidia beach and marina, the blue pearl of Morocco's east",
      intro: "Saidia beach, in the far north-east of Morocco, is famous for its long ribbon of fine sand along the Mediterranean. Nicknamed the \"blue pearl\", Saidia combines a traditional seaside town, a modern marina and a seafront promenade that comes alive on summer evenings.",
      sections: [
        {
          heading: "Where is Saidia beach?",
          paragraphs: [
            "Saidia lies at the eastern end of Morocco's Mediterranean coast, right next to the Algerian border and close to the mouth of the Moulouya river. Because several beaches in Algeria share the same name, searches sometimes mix them up: the Saidia described here is the Moroccan resort in the Oriental region.",
            "For decades it was a quiet holiday town for families from the Oriental, centred on its beach. More recently, a large resort area and a marina were built west of the old town, adding a modern seafront to the traditional one.",
          ],
        },
        {
          heading: "Saidia beach, Morocco: sand and sea",
          paragraphs: [
            "The beach stretches far along the coast, wide and sandy, so even in high season you can usually find space by walking a little. The sand slopes gently into the water, and on calm days the waves are soft, which suits families with children. When the wind rises, the sea can become rough, and the beach takes on a wilder look that photographers love.",
          ],
        },
        {
          heading: "Saidia marina: boats, restaurants and jet ski",
          paragraphs: [
            "Saidia marina is the heart of the new resort. Walk along the quays among sailing boats and yachts, have a drink or a meal at one of the marina restaurants, and watch the lights come on in the evening. Next to it, the marina beach is popular with those who want the sea and the cafés side by side.",
            "In summer, water sports such as jet ski are often offered around the marina and the beach; ask the operators on site about the activities and conditions of the day.",
          ],
        },
        {
          heading: "Weather and water temperature",
          paragraphs: [
            "Saidia has hot, sunny summers and mild winters. The water is at its warmest from mid-summer to early autumn, and late spring is usually pleasant for a first swim. Check the forecast before you go: wind can bring waves and currents, and the flags on the beach tell you whether swimming is safe.",
          ],
        },
        {
          heading: "Saidia beach tips",
          paragraphs: [
            "July and August are the busiest months, with many Moroccan families and visitors from abroad; the rest of the year the town is very calm. June and September offer warm water and more room. Bring sun protection and water, and keep an eye on children when the sea picks up.",
            "A day on the sand, a walk at the marina and an evening on the promenade is the classic way to enjoy Saidia. Nature lovers can add the nearby Moulouya river mouth, a reserve known for its birds. Saidia is easiest to reach by private taxi from Oujda or Nador airport.",
          ],
        },
      ],
      faq: [
        {
          q: "Is Saidia beach worth visiting?",
          a: "Yes, especially if you like long sandy beaches. Reviews often praise the space, the gentle slope into the sea and the lively marina, while noting that July and August are crowded.",
        },
        {
          q: "When is the best time to go to Saidia?",
          a: "From late spring to early autumn for swimming. July and August are lively but crowded, while June and September are calmer with warm water.",
        },
        {
          q: "Is Saidia beach good for children?",
          a: "Yes, the sand slopes gently and the sea is often calm, which suits families. Watch the flags and stay close to children on windy days.",
        },
        {
          q: "How much does it cost to visit Saidia marina?",
          a: "Walking around the marina is free. Prices for restaurants, boat outings or jet ski vary by season and operator, so check on site.",
        },
      ],
    },
    fr: {
      name: "Plage et marina de Saïdia",
      title: "Plage Saïdia, Maroc : marina, sable fin et conseils | AtlasTaxiTransfers",
      description: "Plage de Saïdia au Maroc : une immense plage de sable fin, la marina, le jet ski, la promenade et nos conseils sur la mer. Réservez un taxi privé sur WhatsApp.",
      h1: "La plage et la marina de Saïdia, la perle bleue de l'Est marocain",
      intro: "La plage de Saïdia, à l'extrême nord-est du Maroc, est célèbre pour son long ruban de sable fin au bord de la Méditerranée. Surnommée la « perle bleue », Saïdia réunit une station balnéaire traditionnelle, une marina moderne et une promenade en bord de mer très animée les soirs d'été.",
      sections: [
        {
          heading: "Plage Saïdia, Maroc : où se trouve-t-elle ?",
          paragraphs: [
            "Saïdia se situe à l'extrémité est de la côte méditerranéenne du Maroc, tout près de la frontière algérienne et de l'embouchure de la Moulouya. Comme plusieurs plages d'Algérie portent le même nom, les recherches les confondent parfois : la Saïdia dont il est question ici est bien la station marocaine de l'Oriental.",
            "Pendant des décennies, ce fut une ville de vacances tranquille pour les familles de l'Oriental, tournée vers sa plage. Plus récemment, un grand ensemble touristique et une marina ont été construits à l'ouest de la ville ancienne, ajoutant un front de mer moderne au premier.",
          ],
        },
        {
          heading: "Le sable, la mer et les vagues",
          paragraphs: [
            "La plage s'étire très loin le long de la côte, large et sablonneuse : même en haute saison, il suffit de marcher un peu pour trouver de la place. Le sable descend en pente douce et, les jours calmes, les vagues sont légères, ce qui convient aux familles. Quand le vent se lève, la mer se creuse et la plage prend un air sauvage que les photographes adorent.",
          ],
        },
        {
          heading: "Marina Saïdia : bateaux, restaurants et jet ski",
          paragraphs: [
            "La marina de Saïdia est le cœur de la nouvelle station. Flânez sur les quais entre voiliers et yachts, prenez un verre ou un repas dans l'un des restaurants de la marina et regardez les lumières s'allumer le soir. Juste à côté, la plage de la marina plaît à ceux qui veulent la mer et les cafés côte à côte.",
            "En été, des activités nautiques comme le jet ski sont souvent proposées autour de la marina et de la plage ; renseignez-vous sur place auprès des prestataires sur les activités et les conditions du jour.",
          ],
        },
        {
          heading: "Météo et température de l'eau",
          paragraphs: [
            "Saïdia connaît des étés chauds et ensoleillés et des hivers doux. L'eau est la plus chaude du cœur de l'été au début de l'automne, et la fin du printemps se prête souvent à une première baignade. Consultez la météo avant de venir : le vent peut lever des vagues et des courants, et les drapeaux de la plage indiquent si la baignade est sûre.",
          ],
        },
        {
          heading: "Nos conseils pour la plage de Saïdia",
          paragraphs: [
            "Juillet et août sont les mois les plus fréquentés, avec de nombreuses familles marocaines et des visiteurs de l'étranger ; le reste de l'année, la ville est très calme. Juin et septembre offrent une eau chaude et plus d'espace. Prévoyez protection solaire et eau, et gardez un œil sur les enfants quand la mer forcit.",
            "Une journée sur le sable, une balade à la marina et une soirée sur la promenade : c'est la façon classique de profiter de Saïdia. Les amoureux de nature y ajouteront l'embouchure de la Moulouya toute proche, une réserve connue pour ses oiseaux. Le plus simple pour s'y rendre est un taxi privé depuis l'aéroport d'Oujda ou de Nador.",
          ],
        },
      ],
      faq: [
        {
          q: "La plage de Saïdia vaut-elle le détour ?",
          a: "Oui, surtout si vous aimez les grandes plages de sable. Les avis saluent l'espace, la pente douce et l'animation de la marina, tout en notant la foule de juillet et d'août.",
        },
        {
          q: "Quelle est la meilleure période pour aller à Saïdia ?",
          a: "De la fin du printemps au début de l'automne pour la baignade. Juillet et août sont animés mais bondés, tandis que juin et septembre sont plus calmes avec une mer chaude.",
        },
        {
          q: "La plage de Saïdia convient-elle aux enfants ?",
          a: "Oui, le sable descend en pente douce et la mer est souvent calme, ce qui convient aux familles. Surveillez les drapeaux et restez près des enfants les jours de vent.",
        },
        {
          q: "Quels sont les prix à la marina de Saïdia ?",
          a: "La promenade sur la marina est libre. Les prix des restaurants, des sorties en bateau ou du jet ski varient selon la saison et le prestataire : renseignez-vous sur place.",
        },
      ],
    },
  },
  "moulouya-mouth": {
    en: {
      name: "Moulouya river mouth",
      title: "Moulouya River Mouth, Saidia: Wetlands and Birdwatching | AtlasTaxiTransfers",
      description: "The Moulouya river in Morocco meets the Mediterranean near Saidia: wetlands, dunes, flamingos and herons, with birdwatching tips. Book a private taxi on WhatsApp.",
      h1: "The Moulouya river mouth near Saidia, a haven for birds",
      intro: "The Moulouya river, one of Morocco's great rivers, ends its journey in the Mediterranean near Saidia, where a protected area of wetlands, dunes and lagoons shelters a rich birdlife. It is a peaceful place for nature walks, only a short way from the busy beach.",
      sections: [
        {
          heading: "The Moulouya river, Morocco: from the Atlas to the sea",
          paragraphs: [
            "The Moulouya rises in the Atlas mountains and flows north through the east of the country, crossing dry plains and the Oriental region before reaching the Mediterranean. It is one of the longest rivers in Morocco, and its basin covers a large part of the north-east.",
            "So when people ask where the Moulouya river is found, the answer is north-eastern Morocco; on a map, its mouth sits on the coast just west of Saidia, close to the Algerian border.",
          ],
        },
        {
          heading: "Where the river meets the sea",
          paragraphs: [
            "At its mouth, the meeting of fresh and salt water has created a mosaic of habitats: reed beds, marshes, sand dunes, riverbanks, small lagoons and beach. The river winds slowly towards the sea, and its course and the sandbar at the mouth shift with floods and storms.",
            "This variety makes the site an important stop for birds, especially during the seasonal migrations along the coast between Africa and Europe, and it is why the area is protected as a nature reserve.",
          ],
        },
        {
          heading: "What to see at the Moulouya river mouth",
          paragraphs: [
            "Walk along the river and the dunes with binoculars to spot herons, egrets, waders and ducks in the marshes, and gulls and terns on the shore. Depending on the season, flamingos and other migrating birds may also stop here to feed and rest.",
            "The landscape itself is worth the visit: the river curling into the sea, the dunes covered in plants, and the long beach of Saidia stretching to the east. Photographers enjoy the soft light and the reflections on the water.",
          ],
        },
        {
          heading: "Tips for visiting the Moulouya mouth",
          paragraphs: [
            "Early morning and late afternoon are the best moments to watch birds, with gentle light and more activity. Bring binoculars, water, sun protection and closed shoes, as some ground can be muddy or sandy. Keep quiet, stay on the paths and keep your distance to avoid disturbing the birds.",
            "Plan a morning or an afternoon, and combine it with a day at Saidia beach or a walk at the marina. The reserve is easiest to reach by private taxi from Saidia or from Oujda or Nador airport.",
          ],
        },
        {
          heading: "Best time to visit the Moulouya river",
          paragraphs: [
            "Spring and autumn, during the migrations, bring the greatest variety of birds. Winter is also interesting for waterbirds that spend the cold months on the wetlands. Summer is hot and busier with beachgoers, but an early-morning walk can still be very rewarding.",
          ],
        },
      ],
      faq: [
        {
          q: "What birds can you see at the Moulouya river mouth?",
          a: "Herons, egrets, waders, ducks, gulls and terns are common, and flamingos and other migrants can appear depending on the season.",
        },
        {
          q: "Where is the Moulouya river found?",
          a: "In north-eastern Morocco. It rises in the Atlas, flows north through the Oriental region and reaches the Mediterranean near Saidia.",
        },
        {
          q: "Is there an entrance fee for the Moulouya reserve?",
          a: "Access rules and any fees for guided visits can change, so check locally or with the reserve's managers before going.",
        },
        {
          q: "Is the Moulouya river mouth worth visiting?",
          a: "Yes, for nature and bird lovers. It offers a calm contrast to the busy beach of Saidia and some of the best birdwatching on Morocco's Mediterranean coast.",
        },
      ],
    },
    fr: {
      name: "Embouchure de la Moulouya",
      title: "Embouchure de la Moulouya, Saïdia : zones humides et oiseaux | AtlasTaxiTransfers",
      description: "Embouchure de la Moulouya près de Saïdia : zones humides, dunes, flamants roses et hérons, avec nos conseils pour observer les oiseaux. Réservez un taxi privé.",
      h1: "L'embouchure de la Moulouya près de Saïdia, un refuge pour les oiseaux",
      intro: "L'embouchure de la Moulouya, l'un des grands fleuves du Maroc, s'ouvre sur la Méditerranée près de Saïdia, au cœur d'un espace protégé de zones humides, de dunes et de lagunes qui abrite une avifaune très riche. C'est un lieu paisible pour se promener dans la nature, à deux pas de la plage animée.",
      sections: [
        {
          heading: "L'oued Moulouya, de l'Atlas à la Méditerranée",
          paragraphs: [
            "La Moulouya prend sa source dans l'Atlas et coule vers le nord à travers l'est du pays, traversant plaines arides et région de l'Oriental avant d'atteindre la mer. C'est l'un des plus longs fleuves du Maroc, et son bassin couvre une grande partie du nord-est.",
            "Sur une carte, son embouchure se trouve sur la côte, juste à l'ouest de Saïdia et non loin de la frontière algérienne.",
          ],
        },
        {
          heading: "Embouchure de l'oued Moulouya : histoire d'un milieu vivant",
          paragraphs: [
            "À l'embouchure, la rencontre de l'eau douce et de l'eau salée a créé une mosaïque de milieux : roselières, marais, dunes, berges, petites lagunes et plage. Le fleuve serpente lentement jusqu'à la mer, et son tracé comme le cordon de sable de l'embouchure se modifient au gré des crues et des tempêtes.",
            "Cette diversité en fait une étape importante pour les oiseaux, surtout lors des migrations saisonnières le long de la côte entre l'Afrique et l'Europe ; c'est pourquoi le site est protégé en tant que réserve naturelle.",
          ],
        },
        {
          heading: "Que voir à l'embouchure de la Moulouya ?",
          paragraphs: [
            "Longez le fleuve et les dunes, jumelles en main, pour repérer hérons, aigrettes, limicoles et canards dans les marais, ainsi que goélands et sternes sur le rivage. Selon la saison, des flamants roses et d'autres migrateurs peuvent aussi faire halte pour se nourrir et se reposer.",
            "Le paysage vaut à lui seul la visite : le fleuve qui s'enroule vers la mer, les dunes couvertes de végétation et la longue plage de Saïdia qui file vers l'est. Les photographes apprécient la lumière douce et les reflets sur l'eau.",
          ],
        },
        {
          heading: "Visiter l'embouchure de la Moulouya : conseils",
          paragraphs: [
            "Le petit matin et la fin d'après-midi sont les meilleurs moments pour observer les oiseaux, avec une lumière douce et plus d'activité. Emportez jumelles, eau, protection solaire et chaussures fermées, certains terrains étant boueux ou sableux. Restez discret, sur les sentiers et à distance pour ne pas déranger les oiseaux.",
            "Prévoyez une matinée ou un après-midi, et combinez la visite avec une journée à la plage de Saïdia ou une balade à la marina. Le plus simple pour s'y rendre est un taxi privé depuis Saïdia ou depuis l'aéroport d'Oujda ou de Nador.",
          ],
        },
        {
          heading: "Quand venir ?",
          paragraphs: [
            "Le printemps et l'automne, en pleine migration, offrent la plus grande diversité d'oiseaux. L'hiver est aussi intéressant pour les oiseaux d'eau qui passent la saison froide dans les zones humides. L'été est chaud et plus fréquenté par les estivants, mais une balade au petit matin reste très gratifiante.",
          ],
        },
      ],
      faq: [
        {
          q: "Quels oiseaux voit-on à l'embouchure de la Moulouya ?",
          a: "Hérons, aigrettes, limicoles, canards, goélands et sternes sont fréquents, et des flamants roses ou d'autres migrateurs peuvent apparaître selon la saison.",
        },
        {
          q: "Où se trouve l'embouchure de l'oued Moulouya ?",
          a: "Dans le nord-est du Maroc, sur la côte méditerranéenne, juste à l'ouest de Saïdia. Le fleuve y termine sa longue course depuis l'Atlas.",
        },
        {
          q: "Quels sont les horaires et le prix de la réserve ?",
          a: "Les conditions d'accès et les éventuels tarifs des visites guidées peuvent changer : renseignez-vous sur place ou auprès des gestionnaires de la réserve avant de venir.",
        },
        {
          q: "L'embouchure de la Moulouya vaut-elle la visite ?",
          a: "Oui, pour les amoureux de nature et d'oiseaux. Elle offre un contraste reposant avec la plage animée de Saïdia et l'un des meilleurs sites d'observation de la côte méditerranéenne marocaine.",
        },
      ],
    },
  },
  "dakhla-lagoon": {
    en: {
      name: "Dakhla lagoon",
      title: "Dakhla Lagoon, Morocco: Kitesurfing, Wind and Water Guide | AtlasTaxiTransfers",
      description: "Dakhla lagoon in Morocco: flat water, steady wind and kitesurfing schools for every level, plus wind and water tips. Book your private transfer by WhatsApp.",
      h1: "Dakhla lagoon: kitesurfing, wind and water on the edge of the Sahara",
      intro: "Dakhla lagoon is a vast bay of calm, turquoise water enclosed between the Dakhla peninsula and the desert of southern Morocco. Steady wind and flat, shallow water have made it one of the great kitesurfing spots on the planet, and its wide open landscapes draw travellers who simply want space, light and silence. This guide focuses on the lagoon itself: how the wind works, what the water is like and what to do there.",
      sections: [
        {
          heading: "Dakhla lagoon, Morocco: where the desert meets the sea",
          paragraphs: [
            "The Dakhla peninsula runs along the Atlantic coast, and on its inland side it closes off a long, shallow lagoon. Look at a map of Dakhla lagoon and you see the whole picture at once: ocean on one side, a sheltered inner bay on the other, and desert all around. Sand dunes, salt flats and low rocky shores frame the water, which changes from emerald to deep blue as the light moves.",
            "The lagoon is rich in marine life. Its calm, nutrient-rich water is the reason for the oyster farms found along its shores, and for the many birds that come to feed on the sandbanks at low tide. Flamingos and waders are a common sight for patient observers.",
          ],
        },
        {
          heading: "Dakhla lagoon kitesurfing: flat water for every level",
          paragraphs: [
            "Kitesurfing is what made the lagoon famous. On large areas the water is flat and only waist-deep, so beginners can stand up, recover their kite and learn without fighting waves. Schools set up along the shore offer lessons, equipment rental and supervision for all levels, from a first discovery session to advanced freestyle coaching.",
            "Experienced riders love the long, uninterrupted runs across the bay, and some go on downwind trips along the lagoon with a boat or car following them. Windsurfers and wing-foilers share the same conditions, and the spot is big enough that it rarely feels crowded.",
          ],
        },
        {
          heading: "Dakhla lagoon wind: reading the forecast and Windguru",
          paragraphs: [
            "The wind is the lagoon's signature. A steady breeze blows for much of the year, shaped by the trade winds along the Atlantic coast, which is why kiters come back season after season. Many riders check the Dakhla lagoon wind forecast on sites such as Windguru before each session, as strength and direction still vary from one day to the next.",
            "Tides matter as much as wind. They change the shape of the lagoon, uncover sandbanks and move the best riding zones, so local schools plan their sessions around both. If you are not kiting, the breeze is still worth knowing about: it keeps the air pleasant but can lift sand on the beaches.",
          ],
        },
        {
          heading: "Dakhla lagoon weather and water temperature",
          paragraphs: [
            "The weather at Dakhla lagoon is mild and sunny for most of the year, without the extreme heat of the inland Sahara. The ocean keeps temperatures moderate, and evenings can feel cool when the wind blows. The sun, however, is always strong, so high-protection sunscreen, sunglasses and a hat are essential, even when the breeze feels fresh.",
            "The water temperature in Dakhla lagoon stays fresher than many visitors expect, because of the Atlantic currents. Most kiters wear a wetsuit, thinner or thicker depending on the season, and a windproof layer is welcome on the shore between sessions.",
          ],
        },
        {
          heading: "Beyond the kite: boats, oysters and birds",
          paragraphs: [
            "You do not need a board to enjoy the lagoon. Boat trips cross the bay to the White Dune or Dragon Island, walks along the shore reveal birds and fishermen at work, and fresh oysters are tasted right next to the farms. For a first look, a full day lets you see the lagoon at different tides and in different light. Getting around Dakhla is easiest with a private driver booked in advance.",
          ],
        },
      ],
      faq: [
        {
          q: "Is Dakhla lagoon good for learning to kitesurf?",
          a: "Yes. Its shallow, flat water and steady wind make it one of the most comfortable places in the world to learn, with schools that provide lessons, equipment and supervision for beginners.",
        },
        {
          q: "What is the water temperature in Dakhla lagoon?",
          a: "It is fresher than in the Mediterranean because of the Atlantic currents. Conditions vary with the season, so most riders wear a wetsuit and check the local forecast before coming.",
        },
        {
          q: "Can I enjoy Dakhla lagoon without kitesurfing?",
          a: "Of course. Boat trips, shore walks, birdwatching, oyster tasting and simply watching the light on the water make the lagoon worth a visit even if you never touch a kite.",
        },
      ],
    },
    fr: {
      name: "Lagune de Dakhla",
      title: "Lagune Dakhla, Maroc : kitesurf, vent et conditions | AtlasTaxiTransfers",
      description: "Lagune Dakhla au Maroc : eau plate, vent régulier et écoles de kitesurf pour tous niveaux, avec nos repères vent et marées. Réservez votre transfert privé sur WhatsApp.",
      h1: "La lagune de Dakhla : kitesurf, vent et eau turquoise aux portes du Sahara",
      intro: "La lagune de Dakhla est une immense baie d'eau calme et turquoise, enfermée entre la presqu'île de Dakhla et le désert du sud du Maroc. Son vent régulier et son eau plate et peu profonde en ont fait l'un des grands spots de kitesurf de la planète, tandis que ses paysages ouverts attirent ceux qui cherchent l'espace, la lumière et le silence. Ce guide parle de la lagune elle-même : son vent, son eau et ce qu'on y fait.",
      sections: [
        {
          heading: "Lagune Dakhla, Maroc : quand le désert rencontre l'océan",
          paragraphs: [
            "La presqu'île de Dakhla longe la côte atlantique et referme, côté terre, une longue lagune peu profonde. Sur une carte de la lagune de Dakhla, tout se lit d'un coup d'œil : l'océan d'un côté, une baie intérieure abritée de l'autre, et le désert tout autour. Dunes, étendues salées et rivages rocheux encadrent une eau qui passe de l'émeraude au bleu profond au gré de la lumière.",
            "Le lagon de Dakhla est très riche en vie marine. Son eau calme et nourricière explique les parcs à huîtres installés sur ses rives et les nombreux oiseaux qui viennent se nourrir sur les bancs de sable à marée basse. Flamants et échassiers se laissent observer par les plus patients.",
          ],
        },
        {
          heading: "Le kitesurf sur la lagune : un spot pour tous les niveaux",
          paragraphs: [
            "C'est le kitesurf qui a rendu la lagune célèbre. Sur de larges zones, l'eau est plate et n'arrive qu'à la taille : les débutants peuvent se relever, récupérer leur aile et progresser sans se battre contre les vagues. Les écoles installées sur le rivage proposent cours, location de matériel et encadrement, de la première séance de découverte au coaching freestyle.",
            "Les riders confirmés apprécient les longs bords sans obstacle à travers la baie, et certains partent en downwind le long de la lagune, suivis par un bateau ou une voiture. Planchistes et pratiquants de wing foil profitent des mêmes conditions, et le plan d'eau est assez vaste pour paraître rarement encombré.",
          ],
        },
        {
          heading: "Vent et Windguru : lire les prévisions de la lagune",
          paragraphs: [
            "Le vent est la signature de la lagune. Une brise régulière souffle une grande partie de l'année, portée par les alizés de la côte atlantique, ce qui fait revenir les kitesurfeurs saison après saison. Beaucoup consultent Windguru pour la lagune de Dakhla avant chaque session, car la force et la direction varient tout de même d'un jour à l'autre.",
            "Les marées comptent autant que le vent. Elles modifient la forme de la lagune, découvrent des bancs de sable et déplacent les meilleures zones de navigation : les écoles organisent leurs sessions en tenant compte des deux. Même sans kite, mieux vaut connaître la brise : elle rend l'air agréable mais peut soulever le sable des plages.",
          ],
        },
        {
          heading: "Température et profondeur de la lagune de Dakhla",
          paragraphs: [
            "Le climat est doux et ensoleillé presque toute l'année, sans la chaleur extrême du Sahara intérieur : l'océan modère les températures, et les soirées peuvent sembler fraîches quand le vent souffle. Le soleil, lui, tape toujours fort : crème solaire haute protection, lunettes et chapeau sont indispensables.",
            "La température de l'eau de la lagune reste plus fraîche qu'on ne l'imagine, à cause des courants atlantiques : la plupart des kitesurfeurs portent une combinaison, plus ou moins épaisse selon la saison. Quant à la profondeur de la lagune de Dakhla, elle reste faible sur de grandes surfaces, avec des chenaux plus profonds par endroits, et elle change avec la marée.",
          ],
        },
        {
          heading: "Au-delà du kite : bateau, huîtres et oiseaux",
          paragraphs: [
            "Pas besoin de planche pour profiter de la lagune. Des sorties en bateau traversent la baie vers la Dune blanche ou l'île du Dragon, les balades sur le rivage font croiser oiseaux et pêcheurs, et l'on goûte les huîtres fraîches à deux pas des parcs. Pour une première découverte, une journée entière permet de voir la lagune à différentes marées et sous différentes lumières. Pour se déplacer à Dakhla, le plus simple reste un chauffeur privé réservé à l'avance.",
          ],
        },
      ],
      faq: [
        {
          q: "La lagune de Dakhla est-elle adaptée pour apprendre le kitesurf ?",
          a: "Oui. Son eau plate et peu profonde et son vent régulier en font l'un des endroits les plus confortables au monde pour débuter, avec des écoles qui fournissent cours, matériel et encadrement.",
        },
        {
          q: "Quelle est la température de l'eau dans la lagune de Dakhla ?",
          a: "Elle est plus fraîche qu'en Méditerranée, à cause des courants atlantiques. Elle varie selon la saison : la plupart des riders portent une combinaison et consultent les prévisions locales avant de venir.",
        },
        {
          q: "Peut-on profiter de la lagune sans faire de kitesurf ?",
          a: "Bien sûr. Sorties en bateau, balades sur le rivage, observation des oiseaux, dégustation d'huîtres ou simple contemplation de la lumière sur l'eau justifient largement la visite.",
        },
      ],
    },
  },
  "white-dune-dakhla": {
    en: {
      name: "The White Dune of Dakhla",
      title: "White Dune Dakhla: Low-Tide Walk and Boat Excursion Tips | AtlasTaxiTransfers",
      description: "White Dune Dakhla: a pale sand dune rising from the lagoon, reached on foot at low tide or by boat. Excursion and tide tips. Book a private car and driver by WhatsApp.",
      h1: "White Dune Dakhla: a sand island in the turquoise lagoon",
      intro: "The White Dune of Dakhla is a bright, almost white sand dune that rises straight out of the turquoise water of the lagoon. Depending on the tide it looks like an island or a sandbank joined to the shore, and it has become the most photographed spot in the Dakhla region. This page is all about planning the excursion: where it is, how the tides decide your visit and what to expect once you are on the sand.",
      sections: [
        {
          heading: "White sand dune in Dakhla, Morocco: what you will see",
          paragraphs: [
            "In the lagoon of Dakhla, wind and tides move the sand constantly. The White Dune is the most striking result: a pale dune surrounded by shallow, crystal-clear water, whose outline slowly shifts over the years. From its crest the view sweeps over the lagoon, the far shore and the desert, with nothing on the horizon but sky and water.",
            "The colour is what stops people. Next to the turquoise water, the sand looks almost white, especially in bright sunshine, and the contrast is even stronger when seen from a boat approaching the dune. It is a simple place, with no buildings and no facilities, which is exactly its charm.",
          ],
        },
        {
          heading: "White dune Dakhla map and location",
          paragraphs: [
            "The dune sits inside the lagoon, on its inland side, away from the town. On a map of the White Dune area you will see it surrounded by water at high tide and linked to the shore by sandbanks at low tide. Because its outline changes, no fixed path leads to it; local boat crews and guides know the current channels and approaches.",
          ],
        },
        {
          heading: "How to get to the White Dune: boat or low tide",
          paragraphs: [
            "There are two ways to reach the dune. At low tide, it can be reached on foot from certain points of the shore, wading through shallow water. At high tide a boat is needed, and many visitors choose a boat excursion that also stops at other places in the lagoon, such as Dragon Island. Either way, the tide decides the timing, so check the tide table and ask locally before setting out.",
            "Reaching the starting point is the easy part: it is easiest by private car with a driver from Dakhla town or the airport, and you can then continue by boat or on foot.",
          ],
        },
        {
          heading: "White dune Dakhla beach: things to do",
          paragraphs: [
            "Walk barefoot to the top for the view, then come down to the warm, shallow pools the tide leaves around the base. Swim or paddle in water that is clear enough to see every ripple of sand. Photographers come at the start or end of the day, when the light is softer and the white sand glows rather than dazzles.",
            "Kitesurfers sometimes ride around the dune, and some downwind trips across the lagoon end near it, which adds colourful wings to the view. Bring a picnic and plenty of water: there is nothing to buy on the dune itself.",
          ],
        },
        {
          heading: "Practical tips for your visit",
          paragraphs: [
            "There is no shade at all. Bring a hat, sunglasses, high-protection sunscreen and more water than you think you need, because the white sand reflects the light strongly. Wear sandals or water shoes for the wading section, and keep your phone and camera in a dry bag. A visit usually fills a morning or an afternoon, depending on how you get there and how long you stay on the sand. Please take all rubbish back with you: the dune is fragile and has no bins.",
          ],
        },
      ],
      faq: [
        {
          q: "Why is it called the White Dune?",
          a: "Because of its very pale sand, which looks almost white against the turquoise water of the lagoon, especially in bright sunlight.",
        },
        {
          q: "Can you walk to the White Dune of Dakhla?",
          a: "Yes, at low tide, from certain points of the shore and through shallow water. At high tide you need a boat, so always check the tides first and ask locally about the safest approach.",
        },
        {
          q: "Is the White Dune worth visiting?",
          a: "Yes. It is one of the most beautiful sights of southern Morocco, with white sand, clear water and a wide view over the lagoon, and it combines easily with a boat trip or a day by the water.",
        },
      ],
    },
    fr: {
      name: "La Dune blanche de Dakhla",
      title: "Dune blanche Dakhla : excursion, marées et visite | AtlasTaxiTransfers",
      description: "Dune blanche Dakhla : une dune de sable clair au milieu de la lagune, à rejoindre à pied à marée basse ou en bateau. Votre chauffeur privé sur WhatsApp.",
      h1: "La Dune blanche de Dakhla, une île de sable dans la lagune turquoise",
      intro: "La Dune blanche de Dakhla est une dune de sable clair, presque blanc, qui surgit de l'eau turquoise de la lagune. Selon la marée, elle prend l'allure d'une île ou d'un banc de sable rattaché à la rive, et c'est aujourd'hui le lieu le plus photographié de la région de Dakhla. Cette page vous aide à préparer l'excursion : localisation, rôle des marées et ce qui vous attend sur le sable.",
      sections: [
        {
          heading: "Dune blanche Dakhla, Maroc : ce que l'on y voit",
          paragraphs: [
            "Dans la lagune de Dakhla, le vent et les marées déplacent le sable sans relâche. La Dune blanche en est le résultat le plus spectaculaire : une dune pâle entourée d'une eau limpide et peu profonde, dont la silhouette se modifie lentement au fil des années. Depuis sa crête, le regard embrasse la lagune, la rive lointaine et le désert, sans rien d'autre à l'horizon que le ciel et l'eau.",
            "C'est la couleur qui frappe d'abord. À côté de l'eau turquoise, le sable semble presque blanc, surtout en plein soleil, et le contraste est encore plus fort quand on approche en bateau. L'endroit est simple, sans construction ni équipement, et c'est justement ce qui fait son charme.",
          ],
        },
        {
          heading: "Localisation de la Dune blanche de Dakhla",
          paragraphs: [
            "La dune se trouve à l'intérieur de la lagune, côté terre, à l'écart de la ville. Sur une carte, on la voit entourée d'eau à marée haute et reliée à la rive par des bancs de sable à marée basse. Comme ses contours changent, aucun chemin fixe n'y mène : les équipages et guides locaux connaissent les chenaux et les accès du moment. Quant à la hauteur de la dune, elle varie avec le vent et les saisons.",
          ],
        },
        {
          heading: "Comment aller à la Dune blanche : bateau ou marée basse",
          paragraphs: [
            "Deux options pour l'atteindre. À marée basse, on peut la rejoindre à pied depuis certains points de la rive, en marchant dans une eau peu profonde. À marée haute, il faut un bateau, et beaucoup de visiteurs choisissent une excursion qui fait aussi escale ailleurs dans la lagune, par exemple à l'île du Dragon. Dans tous les cas, c'est la marée qui fixe le moment : consultez l'annuaire des marées et renseignez-vous sur place avant de partir.",
            "Rejoindre le point de départ est la partie facile : le plus simple est une voiture privée avec chauffeur depuis la ville de Dakhla ou l'aéroport, puis la suite en bateau ou à pied.",
          ],
        },
        {
          heading: "Que faire lors de la visite de la Dune blanche ?",
          paragraphs: [
            "Montez pieds nus jusqu'au sommet pour la vue, puis redescendez vers les bassins tièdes et peu profonds que la marée laisse au pied de la dune. Baignez-vous dans une eau si claire qu'on distingue chaque ride du sable. Les photographes viennent en début ou en fin de journée, quand la lumière plus douce fait briller le sable blanc sans éblouir.",
            "Des kitesurfeurs naviguent parfois autour de la dune, et certains downwinds à travers la lagune se terminent tout près : les ailes colorées complètent le décor. Prévoyez un pique-nique et beaucoup d'eau, car on ne trouve rien à acheter sur la dune.",
          ],
        },
        {
          heading: "Conseils pratiques pour l'excursion",
          paragraphs: [
            "Il n'y a aucune ombre. Emportez chapeau, lunettes, crème solaire haute protection et plus d'eau que prévu, car le sable blanc réverbère fortement la lumière. Des sandales ou chaussons aquatiques sont utiles pour la partie dans l'eau, et une pochette étanche protège téléphone et appareil photo. La visite occupe en général une matinée ou un après-midi, selon le moyen d'accès et le temps passé sur le sable. Remportez tous vos déchets : la dune est fragile et n'a pas de poubelles.",
          ],
        },
      ],
      faq: [
        {
          q: "Pourquoi l'appelle-t-on la Dune blanche ?",
          a: "À cause de son sable très pâle, qui paraît presque blanc à côté de l'eau turquoise de la lagune, surtout en plein soleil.",
        },
        {
          q: "Peut-on aller à pied à la Dune blanche de Dakhla ?",
          a: "Oui, à marée basse, depuis certains points de la rive et en traversant une eau peu profonde. À marée haute, il faut un bateau : vérifiez toujours les marées et demandez conseil sur place.",
        },
        {
          q: "La Dune blanche vaut-elle le détour ?",
          a: "Oui. C'est l'un des plus beaux paysages du sud du Maroc, entre sable blanc, eau limpide et vue dégagée sur la lagune, et elle se combine facilement avec une sortie en bateau.",
        },
      ],
    },
  },
  "erg-chebbi": {
    en: {
      name: "Erg Chebbi dunes",
      title: "Erg Chebbi, Merzouga: Dunes, Desert Camps and Best Time | AtlasTaxiTransfers",
      description: "Erg Chebbi near Merzouga: the great orange dunes of the Moroccan Sahara, desert camps, camel rides, weather and best time to visit. Book a private taxi by WhatsApp.",
      h1: "Erg Chebbi: the great Sahara dunes of Merzouga",
      intro: "Erg Chebbi is a sea of orange sand dunes rising above the stony desert next to the village of Merzouga, in south-eastern Morocco. It is the most famous image of the Moroccan Sahara and the place where most travellers come to ride a camel, watch the sunset from a crest and spend a night under the stars. Here is what to know before you go.",
      sections: [
        {
          heading: "Why is Erg Chebbi famous?",
          paragraphs: [
            "An erg is a field of sand dunes shaped by the wind, and Erg Chebbi is one of the largest in Morocco, with some of the highest dunes in the country. It stands out because it rises so suddenly from the flat, dark hammada around it, like a range of sand mountains appearing out of nowhere. Its colours shift through the day, from pale gold at noon to deep orange and pink at sunrise and sunset.",
            "Erg Chebbi is part of the Sahara, on its north-western edge, and it is the easiest place in Morocco to see true high dunes. Around it live nomadic families and village communities, and villages such as Khamlia are known for their Gnaoua music.",
          ],
        },
        {
          heading: "Erg Chebbi dunes: what to see and do",
          paragraphs: [
            "Climb a dune at sunset or sunrise and watch the light change over the sand. Ride a camel into the dunes, try sandboarding, or simply walk barefoot along the crests, where the wind draws fine patterns in the sand. Some visitors explore the edges of the erg by 4x4 or quad, visiting nomad settlements and small oases.",
            "At night, away from any city lights, the sky is one of the clearest you will ever see. Even a short walk out of the village after dark is enough to see the Milky Way on a clear night.",
          ],
        },
        {
          heading: "Erg Chebbi desert camp: a night in the dunes",
          paragraphs: [
            "Many visitors spend a night in a desert camp among the dunes. Camps range from simple nomad-style tents to comfortable luxury camps with private bathrooms, and most include dinner, music around the fire and breakfast after sunrise. Guests usually set off from the village of Merzouga, by camel or by 4x4 depending on the camp. If you prefer, you can also stay in a guesthouse in Merzouga and walk to the nearest dunes for sunset.",
          ],
        },
        {
          heading: "Erg Chebbi weather and best time to visit",
          paragraphs: [
            "Spring and autumn are the best time to visit Erg Chebbi, with warm days and comfortable nights. Summer is extremely hot in the middle of the day, so activities happen at dawn and dusk. Winter brings mild, sunny days but cold desert nights, sometimes close to freezing, so bring warm layers. Wind can lift the sand at any season: a scarf or cheche, sunglasses and a cover for your camera are always useful.",
          ],
        },
        {
          heading: "Erg Chebbi vs Erg Chigaga",
          paragraphs: [
            "Morocco has two famous dune fields. Erg Chebbi, by Merzouga, has the highest and most compact dunes and is easy to reach on a paved road, with a wide choice of camps. Erg Chigaga, beyond M'Hamid in the Draa valley, is wilder and more remote, reached only by off-road track. For a first Sahara experience, Erg Chebbi is usually the simpler choice; the trip is easiest by private taxi from Marrakech or Fès.",
          ],
        },
      ],
      faq: [
        {
          q: "Is Erg Chebbi worth visiting?",
          a: "Yes. It offers the most spectacular dunes in Morocco, unforgettable sunsets and starry nights, and it is one of the highlights of any trip through the south.",
        },
        {
          q: "Is Erg Chebbi safe?",
          a: "It is a well-established tourist area that welcomes many visitors. Use known camps and guides, never walk far into the dunes alone, drink plenty of water and respect the heat in summer.",
        },
        {
          q: "What does Erg Chebbi mean?",
          a: "Erg is the word used across the Sahara for a sea of sand dunes, as opposed to the stony plain called hammada. Chebbi is the name given to this particular dune field.",
        },
        {
          q: "Do I have to sleep in a desert camp?",
          a: "No. Many visitors do, for the stars and the sunrise, but you can also stay in the village of Merzouga and walk to the dunes for sunset.",
        },
      ],
    },
    fr: {
      name: "Dunes de l'Erg Chebbi",
      title: "Erg Chebbi, Merzouga : dunes, bivouac et météo | AtlasTaxiTransfers",
      description: "Erg Chebbi à Merzouga : les grandes dunes orange du Sahara marocain, bivouacs, balades à dos de chameau, météo et saisons. Réservez votre taxi privé sur WhatsApp.",
      h1: "L'Erg Chebbi, les grandes dunes du Sahara à Merzouga",
      intro: "L'Erg Chebbi est une mer de dunes orange qui surgit du désert de pierres, à côté du village de Merzouga, dans le sud-est du Maroc. C'est l'image la plus célèbre du Sahara marocain, et l'endroit où la plupart des voyageurs viennent monter à dos de chameau, admirer le coucher du soleil depuis une crête et dormir sous les étoiles. Voici l'essentiel à savoir avant de partir.",
      sections: [
        {
          heading: "Erg Chebbi, Maroc : une mer de sable au bord du Sahara",
          paragraphs: [
            "Un erg est un massif de dunes façonné par le vent, et l'Erg Chebbi est l'un des plus grands du Maroc, avec certaines des plus hautes dunes du pays. Il impressionne parce qu'il s'élève d'un coup au-dessus de la hamada, ce plateau de pierres sombres qui l'entoure, comme une chaîne de montagnes de sable sortie de nulle part. Ses couleurs changent au fil de la journée, de l'or pâle à midi à l'orange profond et au rose au lever et au coucher du soleil.",
            "L'Erg Chebbi fait bien partie du Sahara, sur sa bordure nord-ouest, et c'est l'endroit le plus accessible du Maroc pour voir de vraies grandes dunes. Autour vivent des familles nomades et des communautés villageoises, et des villages comme Khamlia sont connus pour leur musique gnaoua.",
          ],
        },
        {
          heading: "Les dunes de l'Erg Chebbi : que voir et que faire ?",
          paragraphs: [
            "Grimpez sur une dune au coucher ou au lever du soleil et regardez la lumière glisser sur le sable. Partez à dos de chameau, essayez le sandboard ou marchez pieds nus sur les crêtes, où le vent dessine de fines ondulations. Certains explorent les abords de l'erg en 4x4 ou en quad, à la rencontre des campements nomades et des petites oasis.",
            "La nuit, loin de toute lumière, le ciel est l'un des plus purs que vous verrez jamais. Une courte marche hors du village suffit, par temps clair, pour voir la Voie lactée.",
          ],
        },
        {
          heading: "Camp et bivouac à l'Erg Chebbi depuis Merzouga",
          paragraphs: [
            "Beaucoup de voyageurs passent une nuit en bivouac au cœur des dunes. Les camps vont de la simple tente nomade au camp de luxe avec salle de bains privée, et la plupart incluent le dîner, la musique autour du feu et le petit-déjeuner après le lever du soleil. Le départ se fait généralement du village de Merzouga, à dos de chameau ou en 4x4 selon le camp. Vous pouvez aussi dormir dans une maison d'hôtes à Merzouga et marcher jusqu'aux premières dunes pour le coucher du soleil.",
          ],
        },
        {
          heading: "Erg Chebbi météo : quand partir ?",
          paragraphs: [
            "Le printemps et l'automne sont les saisons idéales, avec des journées chaudes et des nuits agréables. L'été, la chaleur est extrême en milieu de journée : les activités se font à l'aube et au crépuscule. L'hiver offre des journées douces et ensoleillées, mais des nuits froides, parfois proches du gel : prévoyez des vêtements chauds. Le vent peut soulever le sable en toute saison : chèche, lunettes et housse pour l'appareil photo sont toujours utiles.",
          ],
        },
        {
          heading: "Erg Chebbi sur la carte : et l'Erg Chigaga ?",
          paragraphs: [
            "Sur la carte du Maroc, deux grands ergs se distinguent. L'Erg Chebbi, près de Merzouga, possède les dunes les plus hautes et les plus compactes, accessibles par une route goudronnée, avec un large choix de camps. L'Erg Chigaga, au-delà de M'Hamid dans la vallée du Drâa, est plus sauvage et plus isolé, et ne se rejoint que par la piste. Pour une première expérience du Sahara, l'Erg Chebbi est souvent le choix le plus simple ; le trajet se fait le plus facilement en taxi privé depuis Marrakech ou Fès.",
          ],
        },
      ],
      faq: [
        {
          q: "L'Erg Chebbi vaut-il le voyage ?",
          a: "Oui. Il offre les dunes les plus spectaculaires du Maroc, des couchers de soleil inoubliables et des nuits étoilées, et reste l'un des temps forts d'un voyage dans le Sud.",
        },
        {
          q: "L'Erg Chebbi est-il sûr ?",
          a: "C'est une zone touristique bien établie qui accueille de nombreux visiteurs. Passez par des camps et guides reconnus, ne vous enfoncez jamais seul dans les dunes, buvez beaucoup d'eau et respectez la chaleur en été.",
        },
        {
          q: "Que signifie « erg » ?",
          a: "Erg est le mot employé dans tout le Sahara pour désigner une mer de dunes, par opposition à la hamada, le désert de pierres. Chebbi est le nom propre de ce massif.",
        },
        {
          q: "Faut-il dormir dans un bivouac ?",
          a: "Non. Beaucoup le font pour les étoiles et le lever du soleil, mais vous pouvez aussi dormir au village de Merzouga et marcher jusqu'aux dunes pour le coucher du soleil.",
        },
      ],
    },
  },
  "rissani-erfoud": {
    en: {
      name: "Rissani and Erfoud",
      title: "Rissani and Erfoud: Souk, Fossils and Tafilalet History | AtlasTaxiTransfers",
      description: "Rissani and Erfoud: Tafilalet oasis towns: Rissani's souk, Erfoud's fossils, dates and Sijilmassa, on the way to Merzouga. Book a private taxi by WhatsApp.",
      h1: "Rissani and Erfoud: market, fossils and history in the Tafilalet oasis",
      intro: "Rissani and Erfoud are the two main towns of the Tafilalet, a vast oasis of palm groves in south-eastern Morocco, on the road to the dunes of Merzouga. Most travellers pass through on their way to the desert, but both towns deserve a real stop for their lively market, their fossils, their dates and a history that shaped the whole country. Here is how to make the most of them.",
      sections: [
        {
          heading: "Rissani history: Sijilmassa and the Alaouite cradle",
          paragraphs: [
            "The Tafilalet has been a crossroads of desert trade for centuries. Near Rissani lie the ruins of Sijilmassa, a great medieval caravan city where routes across the Sahara met, bringing gold, salt and goods between Africa and the Mediterranean. Only ruined walls remain today, but the site helps you imagine the oasis at the height of its wealth.",
            "The region is also the cradle of the Alaouite dynasty, which still reigns in Morocco. Around Rissani you will find the mausoleum of Moulay Ali Cherif, honoured as the ancestor of the dynasty, and many ksour, fortified earthen villages that rise among the palm trees.",
          ],
        },
        {
          heading: "Rissani market and souk",
          paragraphs: [
            "The Rissani market is one of the liveliest traditional souks of the south. Under arcades and in open squares, stalls sell spices, dates, vegetables, cloth, baskets, silver jewellery and crafts. Livestock is traded nearby, and one corner is famous for its donkey parking, where animals wait while their owners do their shopping. It is a real working market used by the people of the oasis, not a show for visitors.",
            "Around town, walk through the palm groves and past the old ksour to see how life in the oasis is organised around water, shade and earthen walls.",
          ],
        },
        {
          heading: "Erfoud, Morocco: fossils and black marble",
          paragraphs: [
            "Erfoud is the gateway to the Tafilalet and a centre of the fossil trade. The local stone, often called black marble, is rich in ancient marine fossils such as ammonites and orthoceras. In workshops around town, craftsmen cut and polish it into tables, basins, plates and decorative pieces, revealing the fossils inside. Visiting a workshop is the best way to understand the process before buying anything.",
          ],
        },
        {
          heading: "Dates of the Tafilalet and the Erfoud date festival",
          paragraphs: [
            "The palm groves of the Tafilalet produce some of the most famous dates in Morocco, harvested in autumn. Erfoud celebrates the harvest with a well-known date festival, with music, markets and local events. Its date changes every year, so check before planning your trip around it. Whatever the season, you can taste and buy several varieties in the markets.",
          ],
        },
        {
          heading: "Tips for visiting Rissani and Erfoud",
          paragraphs: [
            "Mornings are the liveliest time in the markets and the coolest in summer, when afternoons get very hot. Dress modestly and ask before photographing people. When buying fossils, take your time, compare quality and keep any purchase papers for larger pieces. A morning or an afternoon is usually enough to see the highlights of both towns, often on the way to or from the dunes. The trip is easiest by private taxi from Marrakech or Fès as part of a desert itinerary.",
          ],
        },
      ],
      faq: [
        {
          q: "Is Rissani worth visiting?",
          a: "Yes, especially for its traditional market, the ruins of Sijilmassa and the ksour in the palm groves. It is an easy and rewarding stop on the way to Merzouga.",
        },
        {
          q: "What are the fossils of Erfoud?",
          a: "The stone around Erfoud is rich in ancient marine fossils, such as ammonites and orthoceras. Local workshops cut and polish this stone to reveal them.",
        },
        {
          q: "What was Sijilmassa?",
          a: "A great medieval city near today's Rissani, an important stop on the caravan routes across the Sahara. Only ruins remain today.",
        },
      ],
    },
    fr: {
      name: "Rissani et Erfoud",
      title: "Rissani et Erfoud : souk, fossiles et histoire du Tafilalet | AtlasTaxiTransfers",
      description: "Rissani et Erfoud : le souk de Rissani, les fossiles d'Erfoud, les dattes et l'histoire de Sijilmassa, sur la route de Merzouga. Réservez votre taxi privé sur WhatsApp.",
      h1: "Rissani et Erfoud, souk, fossiles et histoire au cœur du Tafilalet",
      intro: "Rissani et Erfoud sont les deux principales villes du Tafilalet, une vaste oasis de palmeraies du sud-est du Maroc, sur la route des dunes de Merzouga. La plupart des voyageurs ne font qu'y passer en allant vers le désert, mais les deux villes méritent un vrai arrêt pour leur marché, leurs fossiles, leurs dattes et une histoire qui a façonné tout le pays. Voici comment en profiter.",
      sections: [
        {
          heading: "Histoire de Rissani : Sijilmassa et le berceau alaouite",
          paragraphs: [
            "Le Tafilalet est depuis des siècles un carrefour du commerce saharien. Près de Rissani se trouvent les ruines de Sijilmassa, grande cité caravanière du Moyen Âge où se croisaient les routes transsahariennes, entre or, sel et marchandises venues d'Afrique et de Méditerranée. Il n'en reste que des pans de murs, mais le site aide à imaginer l'oasis au temps de sa splendeur.",
            "La région est aussi le berceau de la dynastie alaouite, qui règne toujours sur le Maroc. Autour de Rissani se trouvent le mausolée de Moulay Ali Cherif, honoré comme l'ancêtre de la dynastie, et de nombreux ksour, villages fortifiés en terre dressés au milieu des palmiers.",
          ],
        },
        {
          heading: "Le souk de Rissani, au cœur du Maroc des oasis",
          paragraphs: [
            "Le marché de Rissani est l'un des souks traditionnels les plus vivants du Sud. Sous les arcades et sur les places, les étals proposent épices, dattes, légumes, tissus, vannerie, bijoux en argent et artisanat. Le bétail s'échange tout près, et un coin est célèbre pour son « parking à ânes », où les bêtes attendent pendant que leurs propriétaires font leurs courses. C'est un vrai marché de l'oasis, pas un spectacle pour touristes.",
            "Autour de la ville, promenez-vous dans les palmeraies et le long des anciens ksour pour comprendre comment la vie s'organise ici autour de l'eau, de l'ombre et des murs de terre.",
          ],
        },
        {
          heading: "Erfoud, Maroc : fossiles et marbre noir",
          paragraphs: [
            "Erfoud est la porte du Tafilalet et un haut lieu du commerce des fossiles. La pierre locale, souvent appelée marbre noir, regorge de fossiles marins très anciens comme les ammonites et les orthocères. Dans les ateliers de la ville, les artisans la taillent et la polissent pour en faire tables, vasques, assiettes et objets décoratifs, révélant les fossiles qu'elle renferme. Visiter un atelier est la meilleure façon de comprendre le travail avant tout achat.",
          ],
        },
        {
          heading: "Les dattes du Tafilalet et le festival d'Erfoud",
          paragraphs: [
            "Les palmeraies du Tafilalet donnent certaines des dattes les plus réputées du Maroc, récoltées à l'automne. Erfoud fête la récolte avec un festival des dattes bien connu, entre musique, marchés et animations. Sa date change chaque année : vérifiez-la avant de bâtir votre voyage autour. En toute saison, on peut goûter et acheter plusieurs variétés sur les marchés.",
          ],
        },
        {
          heading: "Conseils de visite : d'Erfoud à Merzouga",
          paragraphs: [
            "Les marchés sont plus animés le matin, qui est aussi le moment le plus frais en été, quand les après-midi deviennent très chauds. Adoptez une tenue correcte et demandez avant de photographier les gens. Pour les fossiles, prenez votre temps, comparez la qualité et gardez les justificatifs d'achat des grosses pièces. Une matinée ou un après-midi suffit en général pour l'essentiel des deux villes, souvent entre Errachidia et Merzouga, à l'aller ou au retour des dunes. Le plus simple est de les inclure dans un circuit désert en taxi privé depuis Marrakech ou Fès.",
          ],
        },
      ],
      faq: [
        {
          q: "Rissani vaut-elle le détour ?",
          a: "Oui, surtout pour son marché traditionnel, les ruines de Sijilmassa et les ksour de la palmeraie. C'est une étape facile et enrichissante sur la route de Merzouga.",
        },
        {
          q: "Que sont les fossiles d'Erfoud ?",
          a: "La pierre des environs d'Erfoud est riche en fossiles marins très anciens, comme les ammonites et les orthocères. Les ateliers locaux la taillent et la polissent pour les révéler.",
        },
        {
          q: "Qu'était Sijilmassa ?",
          a: "Une grande cité médiévale près de l'actuelle Rissani, étape importante des routes caravanières à travers le Sahara. Il n'en reste aujourd'hui que des ruines.",
        },
      ],
    },
  },
  "ait-benhaddou": {
    en: {
      name: "Aït Benhaddou",
      title: "Ait Benhaddou: Ksar, History and Film Sets near Ouarzazate | AtlasTaxiTransfers",
      description: "Ait Benhaddou near Ouarzazate: a UNESCO-listed earthen ksar on a hill, its history, Gladiator and Game of Thrones film sets and tips. Book a private taxi by WhatsApp.",
      h1: "Ait Benhaddou, the earthen ksar of southern Morocco",
      intro: "Ait Benhaddou is a fortified village of earthen houses climbing a hill above a river, near Ouarzazate in southern Morocco. With its towers, walls and the old granary at the top, it is the most famous ksar in the country, a UNESCO World Heritage site and a favourite setting for filmmakers. Whether you spell it Ait Benhaddou or Ait Ben Haddou, here is what to know before your visit.",
      sections: [
        {
          heading: "Ait Benhaddou history: a ksar on the caravan route",
          paragraphs: [
            "A ksar is a fortified village where families lived together behind defensive walls, with houses, kasbahs, a mosque, a public square and a collective granary. Ait Benhaddou grew along an old caravan route linking the Sahara to Marrakech across the High Atlas, and its position above the river made it a natural stopping point and a place easy to defend.",
            "Its houses are built of earth, straw and wood, following the building techniques of the pre-Saharan south. These materials need constant care, and UNESCO listed the ksar as a World Heritage site in 1987 as an outstanding example of this architecture. Most families now live in the newer village across the river, but a few still live in the old ksar.",
          ],
        },
        {
          heading: "Where is Ait Benhaddou? Ouarzazate and the kasbah road",
          paragraphs: [
            "The ksar stands in the valley of the Ounila river, close to Ouarzazate, on the southern side of the High Atlas. It is a classic stop between Marrakech and the desert, and many travellers combine Ait Benhaddou and Ouarzazate in the same day, adding the city's film studios and the Taourirt Kasbah. The visit is easiest by private taxi from Marrakech, Ouarzazate or the airport.",
          ],
        },
        {
          heading: "What to see in the kasbah of Ait Benhaddou",
          paragraphs: [
            "Cross the river, then climb through the narrow lanes between earthen walls, towers and decorated gateways, passing small shops selling crafts and paintings. Some houses open their doors to visitors, offering a glimpse of traditional interiors and roof terraces.",
            "At the top, the ruins of the old collective granary offer a wide view over the ksar, the river, the palm trees and the bare desert hills. It is the best place to understand how the village was built to watch over the valley.",
          ],
        },
        {
          heading: "Ait Benhaddou movies: Gladiator, Game of Thrones and more",
          paragraphs: [
            "Film lovers will recognise the setting immediately. Ait Benhaddou and its surroundings have appeared in many productions, including Gladiator and the Game of Thrones series, along with numerous historical and biblical films. The light, the earthen architecture and the open landscape make it a ready-made set, and the nearby studios of Ouarzazate keep the region busy with shoots.",
          ],
        },
        {
          heading: "Best time of day to visit Ait Ben Haddou",
          paragraphs: [
            "Early morning and late afternoon are the best moments: the light turns the earthen walls golden and the heat is gentler. Spring and autumn are the most pleasant seasons. Wear shoes with good grip for the steep, uneven paths, and bring water and a hat. People still live here, so be discreet near homes. A morning or an afternoon is enough for a relaxed visit, and a local guide can bring the history to life.",
          ],
        },
      ],
      faq: [
        {
          q: "Is Ait Benhaddou worth visiting?",
          a: "Yes. It is one of the most beautiful and best-preserved ksour in Morocco, easy to combine with Ouarzazate, and the view from the top is unforgettable.",
        },
        {
          q: "Which films were shot at Ait Benhaddou?",
          a: "Many films and series have used it as a set, including Gladiator and Game of Thrones, along with numerous historical and biblical productions.",
        },
        {
          q: "Do people still live in Ait Benhaddou?",
          a: "A few families still live in the ksar, while most have moved to the newer village on the other bank of the river.",
        },
        {
          q: "Is there an entrance fee for Ait Benhaddou?",
          a: "Practices can change, and some houses ask a small contribution to visit their interiors. Check on site before your visit.",
        },
      ],
    },
    fr: {
      name: "Aït Benhaddou",
      title: "Ait Ben Haddou : histoire du ksar, films et visite | AtlasTaxiTransfers",
      description: "Ait Ben Haddou près de Ouarzazate : un ksar en terre classé UNESCO, son histoire, ses tournages comme Gladiator et Game of Thrones, et conseils. Taxi privé sur WhatsApp.",
      h1: "Aït Ben Haddou, le ksar en terre le plus célèbre du Maroc",
      intro: "Ait Ben Haddou est un village fortifié de maisons en terre qui grimpe sur une colline au-dessus d'un oued, près de Ouarzazate. Avec ses tours, ses remparts et son ancien grenier au sommet, c'est le ksar le plus célèbre du Maroc, inscrit au patrimoine mondial de l'UNESCO et décor favori des cinéastes. Voici tout ce qu'il faut savoir pour bien le visiter.",
      sections: [
        {
          heading: "Aït Ben Haddou, histoire d'un ksar caravanier",
          paragraphs: [
            "Un ksar est un village fortifié où les familles vivaient ensemble derrière des murs défensifs, avec maisons, kasbahs, mosquée, place publique et grenier collectif. Aït Ben Haddou s'est développé le long d'une ancienne route caravanière reliant le Sahara à Marrakech par le Haut Atlas, et sa position au-dessus de l'oued en faisait une étape naturelle, facile à défendre.",
            "Ses maisons sont bâties en terre, en paille et en bois, selon les techniques du Sud présaharien. Ces matériaux demandent un entretien constant, et l'UNESCO a inscrit le ksar au patrimoine mondial en 1987 comme exemple remarquable de cette architecture. La plupart des familles vivent aujourd'hui dans le village récent de l'autre côté de l'oued, mais quelques-unes habitent encore le vieux ksar.",
          ],
        },
        {
          heading: "Ait Ben Haddou et Ouarzazate",
          paragraphs: [
            "Le ksar se dresse dans la vallée de l'oued Ounila, tout près de Ouarzazate, sur le versant sud du Haut Atlas. C'est une étape classique entre Marrakech et le désert, et beaucoup de voyageurs associent Ait Ben Haddou et Ouarzazate dans la même journée, avec les studios de cinéma et la kasbah de Taourirt. Le plus simple pour y aller est un taxi privé depuis Marrakech, Ouarzazate ou l'aéroport.",
          ],
        },
        {
          heading: "Visiter Ait Ben Haddou : que faire dans le ksar ?",
          paragraphs: [
            "Traversez l'oued, puis grimpez dans les ruelles étroites entre murs de terre, tours et portes décorées, devant de petites boutiques d'artisanat et de peintures. Certaines maisons ouvrent leurs portes aux visiteurs et laissent découvrir intérieurs traditionnels et terrasses.",
            "Au sommet, les ruines de l'ancien grenier collectif offrent une large vue sur le ksar, l'oued, les palmiers et les collines désertiques. C'est le meilleur endroit pour comprendre comment le village surveillait la vallée.",
          ],
        },
        {
          heading: "Ait Ben Haddou, films et Game of Thrones",
          paragraphs: [
            "Les cinéphiles reconnaîtront tout de suite le décor. Aït Ben Haddou et ses environs apparaissent dans de nombreuses productions, dont Gladiator et la série Game of Thrones, ainsi que de multiples films historiques et bibliques. La lumière, l'architecture de terre et les paysages ouverts en font un décor naturel, et les studios voisins de Ouarzazate entretiennent l'activité des tournages dans la région.",
          ],
        },
        {
          heading: "Quand visiter Ait Ben Haddou ?",
          paragraphs: [
            "Le petit matin et la fin d'après-midi sont les meilleurs moments : la lumière dore les murs de terre et la chaleur est plus douce. Le printemps et l'automne sont les saisons les plus agréables. Mettez des chaussures qui accrochent pour les chemins raides et inégaux, et emportez eau et chapeau. Le lieu est encore habité : restez discret près des maisons. Une matinée ou un après-midi suffit pour une visite tranquille, et une visite guidée avec un guide local rend l'histoire bien plus vivante.",
          ],
        },
      ],
      faq: [
        {
          q: "Aït Ben Haddou vaut-il la visite ?",
          a: "Oui. C'est l'un des ksour les plus beaux et les mieux conservés du Maroc, facile à combiner avec Ouarzazate, et la vue depuis le sommet est inoubliable.",
        },
        {
          q: "Quels films ont été tournés à Aït Ben Haddou ?",
          a: "De nombreux films et séries l'ont choisi comme décor, dont Gladiator et Game of Thrones, ainsi que de multiples productions historiques et bibliques.",
        },
        {
          q: "Des gens vivent-ils encore à Aït Ben Haddou ?",
          a: "Quelques familles habitent toujours le ksar, tandis que la plupart se sont installées dans le village plus récent, sur l'autre rive de l'oued.",
        },
        {
          q: "Quel est le prix de la visite d'Aït Ben Haddou ?",
          a: "Les pratiques peuvent changer, et certaines maisons demandent une petite participation pour visiter leurs intérieurs. Renseignez-vous sur place avant la visite.",
        },
      ],
    },
  },
  "todgha-gorge": {
    en: {
      name: "Todgha gorge and Dades valley",
      title: "Todgha Gorge (Todra) and Dades Valley: Visit Guide | AtlasTaxiTransfers",
      description: "Todgha gorge near Tinghir, also spelled Todra: towering canyon walls, hikes, climbing and the nearby Dades valley and gorge. Book a private taxi on WhatsApp.",
      h1: "Todgha gorge and the Dades valley: a guide to southern Morocco's canyons",
      intro: "The Todgha gorge, often written Todra gorge, is a narrow canyon of towering rock walls just outside Tinghir, on the southern side of the High Atlas. Further west, the Dades valley and the Dades gorge add kasbahs, palm groves and strange rock shapes, so most travellers see both on the same trip. This guide covers what to see, where to walk and how the two places compare.",
      sections: [
        {
          heading: "Todgha gorge, Tinghir: canyons carved by rivers",
          paragraphs: [
            "Over a very long time, rivers flowing down from the High Atlas have cut deep passages through limestone and sandstone. Near Tinghir, the Todgha river leaves the mountains through a gorge so narrow that its walls seem to close above your head, then waters a long green palm grove dotted with old earthen villages. Further west, the Dades river runs through a wider valley lined with kasbahs and fields, often called the road of a thousand kasbahs, before squeezing into its own gorge upstream of Boumalne Dades. Around Kelaat M'Gouna, the Valley of Roses is famous for growing roses.",
          ],
        },
        {
          heading: "What to see in the Todra gorge",
          paragraphs: [
            "The highlight is the narrowest stretch of the Todra gorge, where a path follows the river between sheer walls that glow orange when the sun reaches them. Stand still for a moment and you will hear the echo of voices and water. On the way in, stop at viewpoints over the Tinghir palm grove and its villages, one of the most photographed oasis scenes in the south. Local guides can lead you through the gardens and explain how the irrigation channels share water between families.",
          ],
        },
        {
          heading: "Todgha gorge hike and climbing",
          paragraphs: [
            "Beyond the narrow section, walking trails climb out of the gorge and loop back over the plateau, with wide views of the canyon from above; a local guide is useful as paths are not always marked. The limestone walls are also one of Morocco's best-known climbing areas, with many bolted routes of all levels, and you will often see climbers above the river. Climbers should bring their own gear or arrange it locally, and beginners should only climb with a qualified instructor.",
          ],
        },
        {
          heading: "Dades valley and Dades gorge: monkey fingers and hairpin bends",
          paragraphs: [
            "The Dades valley is longer and gentler than Todgha. Its most famous sight is a field of rounded, ribbed rock formations nicknamed the monkey fingers, which you can explore on a short hike with a guide. Higher up, the Dades gorge narrows and the road climbs out of it in a series of tight hairpin bends, a classic photo from the viewpoint above. Kasbahs, fig trees and terraced fields along the river make this one of the most scenic drives in Morocco.",
          ],
        },
        {
          heading: "Dades gorge vs Todra gorge: tips for your visit",
          paragraphs: [
            "If you only have time for one, Todgha offers the most dramatic canyon walls, while Dades offers more variety along the way. Ideally, see both: they are close enough to combine, and many travellers spend a night in the area. Morning light is beautiful and walking is cooler. Canyon floors can be cold and shady, so bring a layer even in spring. After heavy rain, rivers rise quickly: follow local advice. Wear sturdy shoes and carry water. The trip is easiest by private taxi from Marrakech, Ouarzazate or the airport.",
          ],
        },
      ],
      faq: [
        {
          q: "Is the Todra gorge worth visiting?",
          a: "Yes. Walking between walls that rise straight up from the river is one of the most striking experiences in southern Morocco, and the Tinghir palm grove on the way is beautiful in its own right.",
        },
        {
          q: "Is the Dades gorge worth visiting?",
          a: "Yes, especially if you enjoy scenic roads and varied landscapes: kasbahs, the monkey fingers rock formations and the famous hairpin bends make it a perfect complement to the Todgha gorge.",
        },
        {
          q: "What is the difference between the Todgha gorge and the Dades valley?",
          a: "The Todgha gorge is a short, very narrow canyon with towering walls near Tinghir. The Dades valley is longer and wider, with kasbahs, rock formations and its own gorge upstream.",
        },
        {
          q: "Is the Todra gorge in the Atlas Mountains?",
          a: "Yes. It cuts through the southern edge of the High Atlas, where the mountains meet the pre-Saharan plains around Tinghir.",
        },
      ],
    },
    fr: {
      name: "Gorges du Todgha et vallée du Dadès",
      title: "Gorges du Todgha (Todra) et vallée du Dadès : guide | AtlasTaxiTransfers",
      description: "Gorges du Todgha près de Tinghir, aussi appelées gorges du Todra : parois vertigineuses, randonnée, escalade et vallée du Dadès. Réservez un taxi privé sur WhatsApp.",
      h1: "Gorges du Todgha et vallée du Dadès : les grands canyons du Sud marocain",
      intro: "Les gorges du Todgha, souvent écrites gorges du Todra, forment un canyon étroit aux parois vertigineuses aux portes de Tinghir, sur le versant sud du Haut Atlas. Un peu plus à l'ouest, la vallée et les gorges du Dadès ajoutent kasbahs, palmeraies et formations rocheuses étonnantes : la plupart des voyageurs visitent les deux. Voici ce qu'il faut voir, où marcher et comment choisir.",
      sections: [
        {
          heading: "Gorges du Todgha, Tinghir : des canyons creusés par l'eau",
          paragraphs: [
            "Au fil d'un temps très long, les rivières descendues du Haut Atlas ont creusé de profonds passages dans le calcaire et le grès. Près de Tinghir, l'oued Todgha quitte la montagne par une gorge si étroite que ses parois semblent se refermer au-dessus de vous, puis irrigue une longue palmeraie semée de vieux villages en terre. Plus à l'ouest, l'oued Dadès traverse une vallée plus large, bordée de kasbahs et de champs, que l'on surnomme la route des mille kasbahs, avant de s'engouffrer dans ses propres gorges en amont de Boumalne Dadès. Autour de Kelaat M'Gouna, la vallée des Roses est célèbre pour la culture de la rose.",
          ],
        },
        {
          heading: "Visiter les gorges du Todra : que voir ?",
          paragraphs: [
            "Le moment fort, c'est le passage le plus étroit des gorges du Todra : un chemin longe l'oued entre des falaises à pic qui rougeoient quand le soleil les atteint. Arrêtez-vous un instant pour écouter l'écho de l'eau et des voix. En chemin, profitez des points de vue sur la palmeraie de Tinghir et ses villages, l'une des scènes d'oasis les plus photographiées du Sud. Un guide local peut vous emmener dans les jardins et vous expliquer comment les canaux partagent l'eau entre les familles.",
          ],
        },
        {
          heading: "Randonnée et escalade dans les gorges du Todgha",
          paragraphs: [
            "Au-delà du passage étroit, des sentiers sortent des gorges et font une boucle par le plateau, avec de larges vues plongeantes sur le canyon ; un guide local est utile, car le balisage est rare. Les parois calcaires sont aussi l'un des sites d'escalade les plus connus du Maroc, avec de nombreuses voies équipées de tous niveaux, et l'on aperçoit souvent des grimpeurs au-dessus de l'oued. Apportez votre matériel ou louez-le sur place, et ne grimpez qu'avec un moniteur qualifié si vous débutez.",
          ],
        },
        {
          heading: "Vallée du Dadès et gorges du Dadès : doigts de singe et lacets",
          paragraphs: [
            "La vallée du Dadès est plus longue et plus douce que celle du Todgha. Sa curiosité la plus connue est un ensemble de roches arrondies et striées surnommées les doigts de singe, que l'on découvre lors d'une courte balade avec un guide. Plus haut, les gorges du Dadès se resserrent et la route en sort par une série de lacets serrés, photo classique depuis le belvédère. Kasbahs, figuiers et cultures en terrasses le long de l'oued en font l'une des routes les plus belles du pays.",
          ],
        },
        {
          heading: "Gorges du Todgha et du Dadès : nos conseils",
          paragraphs: [
            "Si vous ne pouvez en voir qu'une, le Todgha offre les parois les plus spectaculaires, le Dadès davantage de variété en chemin. Idéalement, combinez les deux : elles sont proches, et beaucoup de voyageurs dorment sur place. La lumière du matin est superbe et la marche plus fraîche. Le fond des canyons peut être froid et ombragé : prévoyez une petite laine, même au printemps. Après de fortes pluies, les oueds montent vite : suivez les conseils locaux. Chaussures solides et eau indispensables. Le plus simple est d'y aller en taxi privé depuis Marrakech, Ouarzazate ou l'aéroport.",
          ],
        },
      ],
      faq: [
        {
          q: "Les gorges du Todra valent-elles le détour ?",
          a: "Oui. Marcher entre des parois qui s'élèvent à pic au-dessus de l'oued est l'une des expériences les plus marquantes du Sud marocain, et la palmeraie de Tinghir mérite à elle seule l'arrêt.",
        },
        {
          q: "Combien de temps prévoir pour les gorges du Dadès ?",
          a: "Comptez au moins une demi-journée pour la route, les doigts de singe et le belvédère des lacets. Pour voir aussi les gorges du Todgha sans courir, une journée entière ou une nuit sur place est idéale.",
        },
        {
          q: "Quelle différence entre les gorges du Todgha et la vallée du Dadès ?",
          a: "Les gorges du Todgha forment un canyon court et très étroit aux parois immenses près de Tinghir. La vallée du Dadès est plus longue et plus large, avec ses kasbahs, ses formations rocheuses et ses propres gorges en amont.",
        },
        {
          q: "Peut-on marcher dans les gorges du Todgha ?",
          a: "Oui, un chemin longe l'oued à l'endroit le plus étroit, et des randonnées plus longues remontent la vallée, montent sur le plateau ou traversent la palmeraie de Tinghir.",
        },
      ],
    },
  },
  "ouzoud-falls": {
    en: {
      name: "Ouzoud falls",
      title: "Ouzoud Falls: Day Trip Guide from Marrakech | AtlasTaxiTransfers",
      description: "Ouzoud falls, Morocco's famous waterfalls in Azilal province: paths into a red gorge, boat rides, Barbary macaques and season tips. Book a private taxi on WhatsApp.",
      h1: "Ouzoud falls: guide to Morocco's most famous waterfalls",
      intro: "The Ouzoud falls tumble in several tiers into a red rock gorge in the province of Azilal, among olive groves and green terraces. Among the highest waterfalls in Morocco, they are one of the country's favourite nature outings and a classic day trip from Marrakech. Here is how to make the most of the paths, the boats and the macaques.",
      sections: [
        {
          heading: "Where are the Ouzoud falls located?",
          paragraphs: [
            "The Ouzoud waterfalls lie in the Azilal province, in the foothills where the Middle Atlas meets the High Atlas, northeast of Marrakech. A river reaches the edge of a plateau and plunges into the gorge below in a series of falls, creating mist, pools and lush vegetation in an otherwise dry landscape. The village at the top has grown around the falls with the arrival of visitors, with cafés and small shops along the path.",
          ],
        },
        {
          heading: "Ouzoud waterfalls history and olive mills",
          paragraphs: [
            "Long before tourism, the falls powered the life of the area. Around the top, olive groves and small old water mills recall a farming economy based on olives and grain, and a few mills can still be seen near the paths. The gorge is also home to groups of Barbary macaques, a protected species that lives only in Morocco and Algeria. Watching them in the trees is part of the visit, but they are wild animals and should be treated as such.",
          ],
        },
        {
          heading: "Ouzoud falls hike: from the top to the bottom of the gorge",
          paragraphs: [
            "From the top of the falls, paths and steps lead down through the trees to the bottom of the gorge, with several viewpoints along the way where the whole cascade comes into view. The descent is steep in places but manageable for most people in good shape. At the bottom, a rainbow often forms in the spray when the sun is in the right position. For a quieter walk, continue along the river below the falls, or take the opposite bank to see the cascade from another angle.",
          ],
        },
        {
          heading: "Ouzoud falls boat ride and what else to do",
          paragraphs: [
            "At the foot of the falls, small colourful boats take visitors close to the spray: expect to get a little wet. Local guides offer to show you around, which can help you find the best viewpoints and the quieter paths. Cafés on terraces face the falls and are a pleasant place for a break. If you have more time, the large Bin el Ouidane lake lies in the same province and makes a scenic extension.",
          ],
        },
        {
          heading: "Best time to visit Ouzoud falls and practical tips",
          paragraphs: [
            "The falls are most powerful in spring, after the winter rains and snowmelt, and noticeably weaker in late summer and in dry years. Wear shoes with good grip, as paths can be slippery near the water. Do not feed the macaques: it harms their health and makes them aggressive. Weekends and holidays are busy, so go early. The outing is easiest by private taxi from Marrakech, Casablanca or the airport, and a full day is ideal from Marrakech.",
          ],
        },
      ],
      faq: [
        {
          q: "Are the Ouzoud waterfalls worth visiting?",
          a: "Yes. The setting of red rock, greenery and tumbling water is unique in Morocco, and the walk to the bottom of the gorge, the boats and the macaques make it a full and varied day.",
        },
        {
          q: "Ouzoud falls or Ourika valley: which should I choose?",
          a: "The Ourika valley in the High Atlas is closer to Marrakech, with gentler cascades and mountain villages. The Ouzoud falls are bigger and more spectacular, but require a longer day out.",
        },
        {
          q: "Is there an entrance fee for the Ouzoud falls?",
          a: "Prices and rules for boats, guides or any access fees can change, so check them on site before paying. Agree on the price of a guide or a boat ride before you start.",
        },
        {
          q: "Can you swim at the Ouzoud falls?",
          a: "Some people swim in the pools below the falls in summer. The water is cold and currents can be strong near the falls, so stay in calm areas and be careful.",
        },
      ],
    },
    fr: {
      name: "Cascades d'Ouzoud",
      title: "Cascades d'Ouzoud : excursion depuis Marrakech et conseils | AtlasTaxiTransfers",
      description: "Cascades d'Ouzoud, les célèbres chutes de la province d'Azilal : sentiers dans une gorge rouge, barques, singes magots, saisons. Réservez un taxi privé sur WhatsApp.",
      h1: "Cascades d'Ouzoud : guide pour visiter les plus belles chutes du Maroc",
      intro: "Les cascades d'Ouzoud dévalent en plusieurs paliers dans une gorge de roche rouge de la province d'Azilal, entre oliviers et terrasses verdoyantes. Parmi les plus hautes du Maroc, elles sont l'une des sorties nature les plus prisées du pays et une excursion classique depuis Marrakech. Voici comment profiter des sentiers, des barques et des singes.",
      sections: [
        {
          heading: "Les chutes d'Ouzoud au Maroc : où se trouvent-elles ?",
          paragraphs: [
            "Les chutes d'Ouzoud se trouvent dans la province d'Azilal, sur les contreforts où le Moyen Atlas rejoint le Haut Atlas, au nord-est de Marrakech. Une rivière atteint le bord d'un plateau et plonge dans la gorge en une série de chutes, créant embruns, vasques et végétation luxuriante au milieu d'un paysage plutôt sec. Le village, en haut, s'est développé autour des cascades avec l'arrivée des visiteurs : cafés et petites boutiques bordent le chemin.",
          ],
        },
        {
          heading: "Cascade d'Ouzoud : histoire et moulins à olives",
          paragraphs: [
            "Bien avant le tourisme, la cascade rythmait la vie locale. Autour du sommet, oliveraies et petits moulins à eau anciens rappellent une économie agricole fondée sur l'olive et le grain, et l'on aperçoit encore quelques moulins près des sentiers. La gorge abrite aussi des groupes de singes magots, une espèce protégée qui ne vit qu'au Maroc et en Algérie. Les observer dans les arbres fait partie de la visite, mais ce sont des animaux sauvages : respectez-les.",
          ],
        },
        {
          heading: "Comment visiter les cascades d'Ouzoud : du haut jusqu'au fond de la gorge",
          paragraphs: [
            "Depuis le haut des chutes, sentiers et marches descendent entre les arbres jusqu'au fond de la gorge, avec plusieurs belvédères d'où l'on embrasse toute la cascade. La descente est raide par endroits mais accessible à la plupart des personnes en forme. En bas, un arc-en-ciel se forme souvent dans les embruns quand le soleil est bien placé. Pour une balade plus calme, suivez la rivière en aval ou passez sur l'autre rive pour voir les chutes sous un autre angle.",
          ],
        },
        {
          heading: "Barques, guides et autres activités",
          paragraphs: [
            "Au pied des chutes, de petites barques colorées emmènent les visiteurs tout près des embruns : attendez-vous à être un peu mouillé. Des guides locaux proposent de vous accompagner, ce qui aide à trouver les meilleurs points de vue et les sentiers tranquilles. Les cafés en terrasse face aux cascades sont parfaits pour une pause. Si vous avez plus de temps, le grand lac de Bin el Ouidane, dans la même province, offre un beau prolongement.",
          ],
        },
        {
          heading: "Quand visiter les cascades d'Ouzoud ? Nos conseils",
          paragraphs: [
            "Les cascades sont les plus puissantes au printemps, après les pluies d'hiver et la fonte des neiges, et nettement plus faibles en fin d'été et les années sèches. Mettez des chaussures qui accrochent : les sentiers peuvent glisser près de l'eau. Ne nourrissez pas les singes : cela nuit à leur santé et les rend agressifs. Le week-end et pendant les vacances, il y a foule : partez tôt. Le plus simple est d'y aller en taxi privé depuis Marrakech, Casablanca ou l'aéroport ; depuis Marrakech, prévoyez une journée entière.",
          ],
        },
      ],
      faq: [
        {
          q: "Les cascades d'Ouzoud valent-elles le détour ?",
          a: "Oui. Le mélange de roche rouge, de verdure et d'eau vive est unique au Maroc, et la descente au fond de la gorge, les barques et les singes font une journée riche et variée. Les avis des voyageurs sont d'ailleurs très positifs.",
        },
        {
          q: "Quel est le prix d'entrée des cascades d'Ouzoud ?",
          a: "Les tarifs des barques, des guides ou d'un éventuel accès peuvent changer : vérifiez-les sur place avant de payer, et mettez-vous d'accord sur le prix d'un guide ou d'une barque avant de commencer.",
        },
        {
          q: "Les cascades d'Ouzoud sont-elles dans l'Atlas ?",
          a: "Oui. Elles se trouvent dans la province d'Azilal, sur les contreforts de l'Atlas, là où le Moyen Atlas rejoint le Haut Atlas. Elles ne sont pas dans la vallée de l'Ourika, qui est une autre excursion, plus proche de Marrakech.",
        },
        {
          q: "Peut-on se baigner aux cascades d'Ouzoud ?",
          a: "Certains se baignent l'été dans les vasques en contrebas. L'eau est froide et le courant peut être fort près des chutes : restez dans les zones calmes et soyez prudent.",
        },
      ],
    },
  },
  "ait-bouguemez": {
    en: {
      name: "Aït Bouguemez valley",
      title: "Aït Bouguemez Valley: Guide to Morocco's Happy Valley | AtlasTaxiTransfers",
      description: "Ait Bouguemez valley, the happy valley of the High Atlas in Azilal province: earthen villages, trails, dinosaur tracks and season tips. Book a private taxi on WhatsApp.",
      h1: "Aït Bouguemez valley: a guide to the happy valley of the High Atlas",
      intro: "The Aït Bouguemez valley is a high mountain valley of the central High Atlas, in the province of Azilal, nicknamed the happy valley. Green fields, walnut trees and earthen villages lie at the foot of high peaks, in one of the most peaceful corners of Morocco. It is a place to slow down, walk from village to village and discover Amazigh mountain life.",
      sections: [
        {
          heading: "Ait Bouguemez, the happy valley",
          paragraphs: [
            "The nickname happy valley comes from the contrast between its soft green floor and the bare, rugged mountains around it. For a long time the valley was isolated, reached only by tracks, which helped preserve its traditional Amazigh way of life. Villages of earth and stone overlook terraced fields of wheat, barley and vegetables, irrigated by channels that carry mountain water. Today a road reaches the valley, yet daily life still follows the rhythm of the seasons and the harvests.",
          ],
        },
        {
          heading: "Ait Bouguemez, Azilal: what to see in the valley",
          paragraphs: [
            "On a rounded hill in the middle of the valley stands the old collective granary of Sidi Moussa, once used by families to store harvests and valuables safely; the climb gives a wonderful view over the fields and villages. The valley is also known for dinosaur footprints preserved in the rock near the village of Ibaqalliwn, a surprising sight in such a pastoral landscape. Wander through the villages, where traditional houses with flat roofs line narrow lanes, and look at the walnut and apple trees along the river.",
          ],
        },
        {
          heading: "Ait Bouguemez trail ideas and trekking",
          paragraphs: [
            "The easiest walks follow the irrigation channels from one village to the next, on gentle paths through the fields. More ambitious hikers use the valley as a starting point for treks in the High Atlas, including routes towards the M'Goun massif, one of the highest in the country. For anything beyond a village walk, hire a local mountain guide: trails are not always marked, and a guide also helps you meet families and understand the valley's traditions.",
          ],
        },
        {
          heading: "Weather, altitude and the best season",
          paragraphs: [
            "The valley lies at high altitude, so the weather is very different from Marrakech or the plains. Late spring, early summer and autumn are the most pleasant seasons for walking, with green or golden fields. Winters are cold and snow can block mountain passes and slow access. Nights are cool all year, so bring warm layers, and the sun is strong by day: a hat and sunscreen are essential. Check the weather forecast before setting out on a trek.",
          ],
        },
        {
          heading: "Tips for a respectful visit",
          paragraphs: [
            "Dress modestly and always ask before photographing people, especially women and children. Staying in a village guesthouse is the best way to share local life, enjoy home cooking and support families directly. Bring some cash, as shops are small and few. Plan at least a couple of nights, or more for trekking. The valley is easiest to reach by private taxi from Marrakech or the airport, which also lets you stop at the Ouzoud falls on the way.",
          ],
        },
      ],
      faq: [
        {
          q: "Why is Aït Bouguemez called the happy valley?",
          a: "The nickname comes from its green fields, its peaceful villages and the gentle life of the valley, in contrast with the harsh mountains around it.",
        },
        {
          q: "When is the best time to visit Aït Bouguemez?",
          a: "From late spring to autumn. In winter the valley is beautiful under snow, but it is very cold and access can be harder.",
        },
        {
          q: "Do I need a guide in the Aït Bouguemez valley?",
          a: "Not for gentle walks between villages. For treks towards the M'Goun or across mountain passes, a local guide is strongly recommended for safety and route finding.",
        },
        {
          q: "Where is the Aït Bouguemez valley?",
          a: "It is in the central High Atlas, in the province of Azilal, south of the town of Azilal and the Ouzoud falls area.",
        },
      ],
    },
    fr: {
      name: "Vallée des Aït Bouguemez",
      title: "Vallée des Aït Bouguemez : guide de la vallée heureuse | AtlasTaxiTransfers",
      description: "Vallée des Aït Bouguemez, la vallée heureuse du Haut Atlas près d'Azilal : villages en terre, randonnées, traces de dinosaures. Réservez un taxi privé sur WhatsApp.",
      h1: "La vallée des Aït Bouguemez, vallée heureuse du Haut Atlas",
      intro: "La vallée des Aït Bouguemez est une haute vallée de montagne du Haut Atlas central, dans la province d'Azilal, surnommée la « vallée heureuse ». Champs verts, noyers et villages en terre s'étendent au pied de hauts sommets, dans l'un des coins les plus paisibles du Maroc. On y vient pour ralentir, marcher de village en village et découvrir la vie amazighe en montagne.",
      sections: [
        {
          heading: "Aït Bouguemez, la vallée heureuse",
          paragraphs: [
            "Le surnom de vallée heureuse vient du contraste entre son fond vert et doux et les montagnes nues et rudes qui l'entourent. Longtemps isolée et accessible seulement par des pistes, la vallée a conservé son mode de vie amazigh traditionnel. Des villages de terre et de pierre dominent des champs en terrasses de blé, d'orge et de légumes, irrigués par des canaux qui amènent l'eau de la montagne. Aujourd'hui, une route y mène, mais la vie quotidienne suit toujours le rythme des saisons et des récoltes.",
          ],
        },
        {
          heading: "Que voir dans la vallée des Aït Bouguemez au Maroc ?",
          paragraphs: [
            "Sur une colline arrondie au milieu de la vallée se dresse l'ancien grenier collectif de Sidi Moussa, où les familles mettaient récoltes et biens précieux à l'abri ; la montée offre une vue superbe sur les champs et les villages. La vallée est aussi connue pour ses empreintes de dinosaures conservées dans la roche près du village d'Ibaqalliwn, une surprise dans ce décor pastoral. Flânez dans les villages aux maisons à toits plats et ruelles étroites, au milieu des noyers et des pommiers qui bordent l'oued.",
          ],
        },
        {
          heading: "Randonnées depuis la vallée",
          paragraphs: [
            "Les balades les plus faciles suivent les canaux d'irrigation d'un village à l'autre, sur des sentiers doux à travers les champs. Les randonneurs plus ambitieux partent de la vallée pour des treks dans le Haut Atlas, notamment vers le massif du M'Goun, l'un des plus hauts du pays. Au-delà d'une simple balade, faites appel à un guide de montagne local : les sentiers ne sont pas toujours balisés, et un guide vous aide aussi à rencontrer les familles et à comprendre les traditions de la vallée.",
          ],
        },
        {
          heading: "Météo de la vallée des Aït Bouguemez et meilleure saison",
          paragraphs: [
            "La vallée est perchée en altitude : le climat n'a rien à voir avec celui de Marrakech ou des plaines. La fin du printemps, le début de l'été et l'automne sont les saisons les plus agréables pour marcher, avec des champs verts ou dorés. Les hivers sont froids et la neige peut fermer les cols et compliquer l'accès. Les nuits sont fraîches toute l'année : prévoyez des vêtements chauds, ainsi qu'un chapeau et de la crème solaire, car le soleil tape fort. Consultez la météo avant tout trek.",
          ],
        },
        {
          heading: "Conseils pour une visite respectueuse",
          paragraphs: [
            "Adoptez une tenue correcte et demandez toujours avant de photographier les gens, en particulier les femmes et les enfants. Dormir dans un gîte de village est la meilleure façon de partager la vie locale, de goûter la cuisine familiale et de soutenir directement les habitants. Prévoyez un peu d'argent liquide, les commerces sont rares et petits. Comptez au moins deux nuits, davantage pour la randonnée. Le plus simple est d'y aller en taxi privé depuis Marrakech ou l'aéroport, avec la possibilité de passer par les cascades d'Ouzoud.",
          ],
        },
      ],
      faq: [
        {
          q: "Pourquoi appelle-t-on les Aït Bouguemez la vallée heureuse ?",
          a: "Le surnom vient de ses champs verts, de ses villages paisibles et de la douceur de vie de la vallée, en contraste avec les montagnes rudes qui l'entourent.",
        },
        {
          q: "Quelle est la meilleure période pour visiter les Aït Bouguemez ?",
          a: "De la fin du printemps à l'automne. En hiver, la vallée est superbe sous la neige, mais il fait très froid et l'accès peut être plus difficile.",
        },
        {
          q: "Faut-il un guide dans la vallée des Aït Bouguemez ?",
          a: "Pas pour les balades tranquilles entre villages. Pour les treks vers le M'Goun ou par les cols, un guide local est vivement conseillé, pour la sécurité comme pour l'itinéraire.",
        },
        {
          q: "Où se trouve la vallée des Aït Bouguemez ?",
          a: "Dans le Haut Atlas central, dans la province d'Azilal, au sud de la ville d'Azilal et de la région des cascades d'Ouzoud.",
        },
      ],
    },
  },
  "azrou-cedar-forest": {
    en: {
      name: "Cedar forest near Azrou",
      title: "Azrou Cedar Forest: Monkeys and Atlas Cedars in Morocco | AtlasTaxiTransfers",
      description: "Azrou cedar forest in Morocco's Middle Atlas: tall Atlas cedars, Barbary macaque monkeys, walks and tips for a respectful visit. Book a private taxi on WhatsApp.",
      h1: "Azrou cedar forest: Atlas cedars and Barbary macaques",
      intro: "The Azrou cedar forest covers the hills of the Middle Atlas around Azrou and Ifrane with tall Atlas cedars, the largest cedar forests in Morocco. They are home to families of Barbary macaques, which many visitors come to see in the wild, in a cool mountain setting very different from the rest of the country. Here is what to expect and how to visit responsibly.",
      sections: [
        {
          heading: "A forest of Atlas cedars in Morocco",
          paragraphs: [
            "The Atlas cedar grows naturally only in the mountains of Morocco and Algeria, and the Middle Atlas holds some of its finest stands. Many trees are very old and impressively tall, with wide flat crowns and fissured bark, and the air smells of resin. Much of the area is part of Ifrane National Park, which protects the forest, its springs and its wildlife. Shepherds still graze flocks in the clearings, and the forest has long been a source of valuable wood for the region.",
          ],
        },
        {
          heading: "Azrou cedar forest monkeys: the Barbary macaques",
          paragraphs: [
            "The Barbary macaque, the only macaque living in Africa, is an endangered species, and these cedar forests are one of its main refuges. You will often see troops moving between the trees, grooming in the clearings or sitting near the road. Families with babies are common in spring. Watch them quietly from a distance: they are wild animals, and the healthiest groups are those that keep finding their own food in the forest.",
          ],
        },
        {
          heading: "Walks and viewpoints in the forest",
          paragraphs: [
            "Forest paths lead you among the cedars, past clearings, picnic spots and viewpoints over the surrounding hills. Even a short walk gives a real sense of the forest's scale and calm. Sturdy shoes are useful, as the ground can be muddy after rain or snow. In winter the landscape often turns white, and the dark cedars under snow are a beautiful sight that surprises many visitors who imagine Morocco as only desert and sun.",
          ],
        },
        {
          heading: "Combine the forest with Azrou and Ifrane",
          paragraphs: [
            "The town of Azrou, at the foot of the forest, is known for the large rock that overlooks it, while nearby Ifrane, with its sloping roofs and gardens, looks more like an alpine resort. The Middle Atlas lakes, such as Dayet Aoua, are close by and make an easy addition to the day. The forest is easiest to reach by private taxi from Fès or the airport, and it also fits well on the road between Fès and the south.",
          ],
        },
        {
          heading: "Tips for your visit",
          paragraphs: [
            "Do not feed the macaques: human food makes them sick and dependent, and can make them aggressive. Keep a respectful distance and watch your bags. Spring and autumn are lovely for walking; summer is a cool escape from the heat of the plains, and winter brings snow, so bring warm clothing whatever the season. A morning or an afternoon is enough, often combined with Ifrane. Take your rubbish with you to keep the forest clean.",
          ],
        },
      ],
      faq: [
        {
          q: "Where can you see monkeys in the Azrou cedar forest?",
          a: "Barbary macaques live throughout the cedar forests between Azrou and Ifrane, and groups are often seen in the clearings near the forest roads. Sightings are never guaranteed, as they are wild animals.",
        },
        {
          q: "Can you feed the monkeys in the Azrou cedar forest?",
          a: "No, and you should not. Feeding harms the health of the Barbary macaques, an endangered species, and changes their behaviour. Watch them from a distance instead.",
        },
        {
          q: "When is the best time to visit the cedar forest?",
          a: "Spring and autumn are ideal for walking. Summer is pleasantly cool compared with the plains, and winter can bring snow and a magical landscape.",
        },
      ],
    },
    fr: {
      name: "Forêt de cèdres près d'Azrou",
      title: "Forêt de cèdres d'Azrou : singes magots et cèdres de l'Atlas | AtlasTaxiTransfers",
      description: "Forêt de cèdres d'Azrou, dans le Moyen Atlas : cèdres géants, singes magots, balades et conseils pour une visite respectueuse. Réservez un taxi privé sur WhatsApp.",
      h1: "La forêt de cèdres d'Azrou, royaume des singes magots",
      intro: "La forêt de cèdres d'Azrou couvre les collines du Moyen Atlas autour d'Azrou et d'Ifrane de grands cèdres de l'Atlas, les plus vastes cédraies du Maroc. Elle abrite des familles de singes magots que de nombreux visiteurs viennent observer en liberté, dans un cadre de montagne frais très différent du reste du pays. Voici ce qui vous attend et comment la visiter de façon responsable.",
      sections: [
        {
          heading: "Une forêt de cèdres de l'Atlas",
          paragraphs: [
            "Le cèdre de l'Atlas ne pousse naturellement que dans les montagnes du Maroc et de l'Algérie, et le Moyen Atlas en possède certaines des plus belles forêts. Beaucoup d'arbres sont très anciens et d'une hauteur impressionnante, avec leurs larges couronnes plates et leur écorce crevassée, et l'air sent la résine. Une grande partie de la zone fait partie du parc national d'Ifrane, qui protège la forêt, ses sources et sa faune. Les bergers y mènent encore leurs troupeaux dans les clairières.",
          ],
        },
        {
          heading: "Les singes magots de la forêt",
          paragraphs: [
            "Le singe magot, seul macaque vivant en Afrique, est une espèce menacée, et ces cédraies sont l'un de ses principaux refuges. On voit souvent des groupes passer d'un arbre à l'autre, s'épouiller dans les clairières ou s'asseoir près de la route. Au printemps, les familles avec leurs petits sont fréquentes. Observez-les calmement et à distance : ce sont des animaux sauvages, et les groupes les plus sains sont ceux qui continuent à trouver seuls leur nourriture dans la forêt.",
          ],
        },
        {
          heading: "Balades, itinéraire et points de vue",
          paragraphs: [
            "Des sentiers forestiers vous mènent entre les cèdres, le long de clairières, d'aires de pique-nique et de points de vue sur les collines alentour. Même une courte balade donne une vraie idée de l'ampleur et du calme de la forêt. Prévoyez de bonnes chaussures, car le sol peut être boueux après la pluie ou la neige. Pour votre itinéraire, sachez que la forêt s'étend de part et d'autre des routes qui relient Azrou et Ifrane. En hiver, les cèdres sombres sous la neige surprennent ceux qui imaginent le Maroc tout en désert et en soleil.",
          ],
        },
        {
          heading: "Combiner la forêt avec Azrou et Ifrane",
          paragraphs: [
            "La ville d'Azrou, au pied de la forêt, est connue pour le gros rocher qui la domine, tandis qu'Ifrane, toute proche, avec ses toits pentus et ses jardins, ressemble à une station alpine. Les lacs du Moyen Atlas, comme Dayet Aoua, sont à deux pas et complètent facilement la journée. Le plus simple est d'y aller en taxi privé depuis Fès ou l'aéroport, et la forêt s'intègre bien sur la route entre Fès et le Sud.",
          ],
        },
        {
          heading: "Conseils pour la visite",
          paragraphs: [
            "Ne nourrissez pas les singes : la nourriture humaine les rend malades et dépendants, et peut les rendre agressifs. Gardez une distance respectueuse et surveillez vos sacs. Le printemps et l'automne sont superbes pour marcher ; l'été offre un refuge frais loin de la chaleur des plaines, et l'hiver apporte la neige : prévoyez des vêtements chauds en toute saison. Une matinée ou un après-midi suffit, souvent combiné avec Ifrane. Remportez vos déchets pour garder la forêt propre.",
          ],
        },
      ],
      faq: [
        {
          q: "Où voir les singes dans la forêt de cèdres d'Azrou ?",
          a: "Les singes magots vivent dans toutes les cédraies entre Azrou et Ifrane, et l'on croise souvent des groupes dans les clairières près des routes forestières. Rien n'est garanti : ce sont des animaux sauvages.",
        },
        {
          q: "Peut-on nourrir les singes dans la forêt de cèdres d'Azrou ?",
          a: "Non, et il ne faut pas le faire. La nourriture nuit à la santé des singes magots, une espèce menacée, et modifie leur comportement. Observez-les plutôt à distance.",
        },
        {
          q: "Quelle est la meilleure période pour visiter la forêt de cèdres ?",
          a: "Le printemps et l'automne sont idéaux pour marcher. L'été est agréablement frais par rapport aux plaines, et l'hiver peut offrir la neige et un paysage magique.",
        },
      ],
    },
  },
  "dayet-aoua": {
    en: {
      name: "Dayet Aoua lake",
      title: "Dayet Aoua Lake, Ifrane: Walks, Birds and Water Levels | AtlasTaxiTransfers",
      description: "Dayet Aoua lake near Ifrane, Morocco: a Middle Atlas lake for walks, picnics and birdwatching, with honest tips on water levels. Book a private taxi on WhatsApp.",
      h1: "Dayet Aoua lake near Ifrane, in the Middle Atlas",
      intro: "Dayet Aoua lake is a small natural lake in the Middle Atlas near Ifrane, surrounded by woods and gentle hills. It is a favourite place for families from the region to walk, picnic and enjoy the fresh air, and a pleasant stop for nature lovers and birdwatchers. Its water level changes a lot from year to year, so it helps to know what to expect.",
      sections: [
        {
          heading: "Dayet Aoua, Ifrane: a lake of the Middle Atlas",
          paragraphs: [
            "The limestone plateaus around Ifrane are dotted with natural lakes called dayets, filled by rain and snowmelt. Dayet Aoua is one of the best known, set among oak and cedar woods within the landscape of Ifrane National Park, on the plateau north of Ifrane. With its reeds, meadows and wooded shores, it feels far from the busy cities of the plains, even though it is easy to reach from Fès and Meknès.",
          ],
        },
        {
          heading: "Is there water in Dayet Aoua lake in 2026?",
          paragraphs: [
            "The lake's water level depends heavily on rainfall. In wet years it is a wide sheet of water reflecting the trees; after several dry years it can shrink a lot or even dry up completely, as happened during recent droughts. That is why so many people search for the state of the lake before going. Recent photos or local news give the best idea of the current level, and spring after a wet winter is the most promising time.",
          ],
        },
        {
          heading: "What to see and do around the lake",
          paragraphs: [
            "Walk around the shore and along the woodland paths, have a picnic under the trees, or take a horse ride, often offered by local people. When there is water, the lake attracts ducks, coots, herons and other water birds, so binoculars are useful. Other dayets nearby, such as Dayet Ifrah and Dayet Hachlaf, make a lovely loop through the plateau. Photographers enjoy the soft light of early morning and late afternoon over the water.",
          ],
        },
        {
          heading: "Dayet Aoua weather and the best season",
          paragraphs: [
            "Spring is the best season, with fuller water, green meadows and wild flowers. Summer is pleasant and cool compared with the plains, and a popular time for family outings. Autumn brings golden colours to the woods, while winter can be cold, with frost and sometimes snow on the plateau. Whatever the season, the weather can change quickly in the Middle Atlas, so bring a warm layer and check the forecast before you go.",
          ],
        },
        {
          heading: "Combine Dayet Aoua with Ifrane and the cedar forest",
          paragraphs: [
            "A visit to the lake fits easily into a day in the Middle Atlas. Ifrane, with its sloping roofs and gardens, is close by, and the cedar forests around Azrou, home of the Barbary macaques, complete the day perfectly. The outing is easiest by private taxi from Fès or the airport. Bring a picnic, water and a layer: a morning or an afternoon is plenty for the lake itself. Please take your rubbish with you to protect this fragile site.",
          ],
        },
      ],
      faq: [
        {
          q: "Is there always water in Dayet Aoua?",
          a: "No. The level depends on rain and snow, and in drought years the lake can become very small or dry up completely. Spring after a wet winter is the best time.",
        },
        {
          q: "Where is Dayet Aoua lake?",
          a: "It lies in the Middle Atlas near Ifrane, in Morocco, on the wooded plateau between Ifrane and the plains of Fès and Meknès.",
        },
        {
          q: "What else can you see near Dayet Aoua?",
          a: "Other Middle Atlas lakes such as Dayet Ifrah, the town of Ifrane, and the cedar forests around Azrou, home of the Barbary macaques.",
        },
      ],
    },
    fr: {
      name: "Lac Dayet Aoua",
      title: "Lac Dayet Aoua près d'Ifrane : balades et niveau d'eau | AtlasTaxiTransfers",
      description: "Lac Dayet Aoua près d'Ifrane, au Maroc : un lac du Moyen Atlas pour la balade, le pique-nique et les oiseaux, et l'état de l'eau. Réservez un taxi privé sur WhatsApp.",
      h1: "Le lac Dayet Aoua, près d'Ifrane dans le Moyen Atlas",
      intro: "Le lac Dayet Aoua est un petit lac naturel du Moyen Atlas près d'Ifrane, entouré de bois et de collines douces. C'est un lieu très apprécié des familles de la région pour marcher, pique-niquer et prendre l'air, et une halte agréable pour les amoureux de nature et d'oiseaux. Son niveau d'eau varie beaucoup d'une année à l'autre : mieux vaut savoir à quoi s'attendre.",
      sections: [
        {
          heading: "Lac Dayet Aoua, Ifrane : un lac du Moyen Atlas",
          paragraphs: [
            "Les plateaux calcaires autour d'Ifrane sont parsemés de lacs naturels appelés dayets, alimentés par la pluie et la fonte des neiges. Dayet Aoua est l'un des plus connus, niché entre chênes et cèdres dans les paysages du parc national d'Ifrane, sur le plateau au nord d'Ifrane. Avec ses roseaux, ses prairies et ses rives boisées, il semble loin de l'agitation des villes de la plaine, tout en restant facile d'accès depuis Fès et Meknès.",
          ],
        },
        {
          heading: "Lac Dayet Aoua en 2025 et 2026 : y a-t-il de l'eau ?",
          paragraphs: [
            "Le niveau du lac dépend fortement des précipitations. Les années humides, c'est une large nappe d'eau où se reflètent les arbres ; après plusieurs années sèches, il peut beaucoup rétrécir, voire s'assécher complètement, comme lors des récentes sécheresses. C'est pourquoi tant de gens cherchent l'état du lac avant de partir. Des photos récentes ou l'actualité locale donnent la meilleure idée du niveau actuel, et le printemps après un hiver pluvieux reste le moment le plus prometteur.",
          ],
        },
        {
          heading: "Que voir et que faire autour du lac ?",
          paragraphs: [
            "Faites le tour du rivage et suivez les sentiers dans les bois, pique-niquez sous les arbres ou faites une balade à cheval, souvent proposée par les habitants. Quand il y a de l'eau, le lac attire canards, foulques, hérons et autres oiseaux d'eau : les jumelles sont utiles. D'autres dayets voisins, comme Dayet Ifrah et Dayet Hachlaf, forment une belle boucle sur le plateau. Les photographes apprécient la lumière douce du petit matin et de la fin d'après-midi sur l'eau.",
          ],
        },
        {
          heading: "Météo et meilleure saison",
          paragraphs: [
            "Le printemps est la meilleure saison, avec plus d'eau, des prairies vertes et des fleurs sauvages. L'été est agréable et frais comparé aux plaines, et très prisé pour les sorties en famille. L'automne dore les bois, tandis que l'hiver peut être froid, avec du gel et parfois de la neige sur le plateau. En toute saison, le temps change vite dans le Moyen Atlas : emportez une petite laine et consultez la météo avant de partir.",
          ],
        },
        {
          heading: "Combiner Dayet Aoua avec Ifrane et la forêt de cèdres",
          paragraphs: [
            "Une visite au lac s'intègre facilement dans une journée dans le Moyen Atlas. Ifrane, avec ses toits pentus et ses jardins, est tout proche, et les forêts de cèdres autour d'Azrou, où vivent les singes magots, complètent parfaitement la journée. Le plus simple est d'y aller en taxi privé depuis Fès ou l'aéroport. Prévoyez pique-nique, eau et petite laine : une matinée ou un après-midi suffit largement pour le lac. Remportez vos déchets pour protéger ce site fragile.",
          ],
        },
      ],
      faq: [
        {
          q: "Y a-t-il toujours de l'eau dans le lac Dayet Aoua ?",
          a: "Non. Le niveau dépend de la pluie et de la neige, et les années de sécheresse le lac peut devenir très petit ou s'assécher complètement. Le printemps après un hiver pluvieux est le meilleur moment.",
        },
        {
          q: "Où se trouve le lac Dayet Aoua au Maroc ?",
          a: "Dans le Moyen Atlas, près d'Ifrane, sur le plateau boisé entre Ifrane et les plaines de Fès et de Meknès.",
        },
        {
          q: "Que voir d'autre près de Dayet Aoua ?",
          a: "D'autres lacs du Moyen Atlas comme Dayet Ifrah, la ville d'Ifrane et les forêts de cèdres autour d'Azrou, où vivent les singes magots.",
        },
      ],
    },
  },
};
