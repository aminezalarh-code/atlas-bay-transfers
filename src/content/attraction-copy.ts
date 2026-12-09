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
      title: "Jemaa el-Fna, Marrakech: Visit Guide and Tips | AtlasTaxiTransfers",
      description: "Jemaa el-Fna in Marrakech: storytellers, musicians, food stalls at dusk and tips for your visit. Book a private taxi to the square by WhatsApp.",
      h1: "Jemaa el-Fna square, the heart of Marrakech",
      intro: "Jemaa el-Fna is the great open square at the edge of the Marrakech medina, and the place almost every visitor ends up. It changes face through the day, from a wide sunny space in the morning to a crowded open-air theatre and kitchen at night.",
      sections: [
        {
          heading: "A square of stories and music",
          paragraphs: [
            "For centuries the square has been a meeting point between the medina, its souks and the countryside around the city. Storytellers, healers, musicians and acrobats have performed here for generations, and UNESCO recognised this living tradition as intangible cultural heritage of humanity. The minaret of the Koutoubia, the landmark of Marrakech, stands just beside it.",
          ],
        },
        {
          heading: "What to see and do",
          paragraphs: [
            "By day you will find orange juice stands, henna artists, snake charmers and sellers of dried fruit. As the sun goes down, rows of food stalls are set up in the middle of the square and the smoke of the grills rises over the crowd, while circles of Gnaoua musicians and storytellers form around them. From the square, lanes lead north into the souks of spices, leather and lamps. A café terrace above the square is the classic spot to watch the light fade over the Koutoubia.",
          ],
        },
        {
          heading: "Tips for your visit",
          paragraphs: [
            "Come twice if you can: once in the morning when it is calm, and once at sunset for the full show. Ask before photographing performers, as they usually expect a small tip. Keep your phone and wallet in a front pocket in the evening crowd, and say a polite 'no, thank you' to anyone you do not want to deal with. Most people spend an evening here, often combined with a walk in the souks.",
          ],
        },
      ],
      faq: [
        {
          q: "Is Jemaa el-Fna safe at night?",
          a: "Yes, the square is busy and lively late into the evening, with families as well as visitors. As in any big crowd, watch out for pickpockets and keep your belongings close.",
        },
        {
          q: "Can I visit the Koutoubia Mosque next to the square?",
          a: "Non-Muslims cannot enter the Koutoubia Mosque. Everyone can admire its minaret from outside and walk in the gardens around it, a short stroll from the square.",
        },
      ],
    },
    fr: {
      name: "Place Jemaa el-Fna",
      title: "Place Jemaa el-Fna, Marrakech : guide de visite | AtlasTaxiTransfers",
      description: "Place Jemaa el-Fna à Marrakech : conteurs, musiciens, stands de cuisine le soir et conseils de visite. Réservez un taxi privé jusqu'à la place par WhatsApp.",
      h1: "La place Jemaa el-Fna, le cœur de Marrakech",
      intro: "Jemaa el-Fna est la grande place ouverte à l'entrée de la médina de Marrakech, celle où tous les voyageurs finissent par passer. Elle change de visage au fil de la journée : vaste et ensoleillée le matin, elle devient le soir un théâtre et une cuisine à ciel ouvert.",
      sections: [
        {
          heading: "Une place de récits et de musique",
          paragraphs: [
            "Depuis des siècles, la place sert de lieu de rencontre entre la médina, ses souks et les campagnes alentour. Conteurs, guérisseurs, musiciens et acrobates s'y produisent de génération en génération, et l'UNESCO a reconnu cette tradition vivante comme patrimoine culturel immatériel de l'humanité. Le minaret de la Koutoubia, repère de la ville, se dresse juste à côté.",
          ],
        },
        {
          heading: "Que voir et que faire ?",
          paragraphs: [
            "En journée, on y croise des marchands de jus d'orange, des tatoueuses au henné, des charmeurs de serpents et des vendeurs de fruits secs. Quand le soleil baisse, des rangées de stands de cuisine s'installent au centre et la fumée des grillades monte au-dessus de la foule, tandis que des cercles se forment autour des musiciens gnaoua et des conteurs. Au nord, les ruelles mènent aux souks d'épices, de cuir et de lanternes. Une terrasse de café au-dessus de la place reste le meilleur poste pour voir la lumière tomber sur la Koutoubia.",
          ],
        },
        {
          heading: "Conseils pour la visite",
          paragraphs: [
            "Si vous le pouvez, venez deux fois : le matin pour le calme, et au coucher du soleil pour le grand spectacle. Demandez avant de photographier les artistes, qui attendent en général un petit pourboire. Dans la foule du soir, gardez téléphone et portefeuille dans une poche avant, et dites un « non merci » poli à ceux qui insistent. La plupart des visiteurs y passent une soirée, souvent avec une balade dans les souks.",
          ],
        },
      ],
      faq: [
        {
          q: "La place Jemaa el-Fna est-elle sûre le soir ?",
          a: "Oui, la place reste très animée tard le soir, avec des familles marocaines comme des voyageurs. Comme dans toute foule, méfiez-vous des pickpockets et gardez vos affaires près de vous.",
        },
        {
          q: "Peut-on visiter la mosquée Koutoubia à côté de la place ?",
          a: "Les non-musulmans ne peuvent pas entrer dans la mosquée Koutoubia. Tout le monde peut en revanche admirer son minaret de l'extérieur et se promener dans les jardins qui l'entourent, à deux pas de la place.",
        },
      ],
    },
  },
  "jardin-majorelle": {
    en: {
      name: "Jardin Majorelle",
      title: "Jardin Majorelle, Marrakech: Visit Guide and Tips | AtlasTaxiTransfers",
      description: "Jardin Majorelle in Marrakech: the cobalt blue villa, cactus and bamboo, its story and tips for a calm visit. Book a private taxi to the garden by WhatsApp.",
      h1: "Jardin Majorelle, the blue garden of Marrakech",
      intro: "The Jardin Majorelle is a walled garden in the new town of Marrakech, famous for the intense blue of its villa and its collection of plants from around the world. It is one of the most visited places in the city, and a cool, green break from the medina.",
      sections: [
        {
          heading: "A painter's garden",
          paragraphs: [
            "The French painter Jacques Majorelle settled in Marrakech in the early 20th century and spent decades creating this garden around his studio, which he painted in the deep cobalt shade now known as Majorelle blue. After his death the garden was threatened, and in 1980 the designer Yves Saint Laurent and Pierre Bergé bought it and restored it. Yves Saint Laurent's ashes were scattered here, and a memorial stands in the garden.",
          ],
        },
        {
          heading: "What to see",
          paragraphs: [
            "Paths wind between giant cactus, bamboo groves, palms and bougainvillea, around pools of water lilies and fountains. The blue and yellow villa is the star of every photo. The former studio houses a museum of Berber arts, with jewellery, textiles and objects from across Morocco. Just next door, a museum dedicated to Yves Saint Laurent opened in 2017, for those who want to continue the visit.",
          ],
        },
        {
          heading: "Tips for your visit",
          paragraphs: [
            "The garden is small and very popular, so the first part of the morning is the calmest and best for photos. Late afternoon light is also soft on the blue walls. Bring a hat and water in summer, and expect a quiet atmosphere: it is a place to stroll slowly. Most visitors spend a relaxed morning or afternoon here, adding the museums if they have time.",
          ],
        },
      ],
      faq: [
        {
          q: "Who created the Jardin Majorelle?",
          a: "The painter Jacques Majorelle created it around his studio during the first half of the 20th century. Yves Saint Laurent and Pierre Bergé later saved and restored it.",
        },
        {
          q: "Is the Jardin Majorelle in the medina?",
          a: "No, it is in the new town, just outside the medina walls. A private taxi takes you door to door, which is easier than finding your way through the traffic.",
        },
      ],
    },
    fr: {
      name: "Jardin Majorelle",
      title: "Jardin Majorelle, Marrakech : histoire et conseils | AtlasTaxiTransfers",
      description: "Jardin Majorelle à Marrakech : la villa bleu cobalt, les cactus, son histoire et nos conseils pour une visite au calme. Réservez un taxi privé par WhatsApp.",
      h1: "Le Jardin Majorelle, le jardin bleu de Marrakech",
      intro: "Le Jardin Majorelle est un jardin clos de la ville nouvelle de Marrakech, célèbre pour le bleu intense de sa villa et ses plantes venues du monde entier. C'est l'un des lieux les plus visités de la ville, et une pause fraîche et verte loin de l'agitation de la médina.",
      sections: [
        {
          heading: "Le jardin d'un peintre",
          paragraphs: [
            "Le peintre français Jacques Majorelle s'installe à Marrakech au début du XXe siècle et consacre des décennies à composer ce jardin autour de son atelier, qu'il peint de ce bleu cobalt profond appelé depuis « bleu Majorelle ». Après sa mort, le jardin est menacé ; en 1980, le couturier Yves Saint Laurent et Pierre Bergé le rachètent et le restaurent. Les cendres d'Yves Saint Laurent y ont été dispersées, et un mémorial lui rend hommage.",
          ],
        },
        {
          heading: "Que voir ?",
          paragraphs: [
            "Les allées serpentent entre cactus géants, bambouseraies, palmiers et bougainvilliers, autour de bassins de nénuphars et de fontaines. La villa bleue et jaune est la vedette de toutes les photos. L'ancien atelier abrite un musée des arts berbères : bijoux, textiles et objets de toutes les régions du Maroc. Juste à côté, un musée consacré à Yves Saint Laurent a ouvert en 2017 pour prolonger la visite.",
          ],
        },
        {
          heading: "Conseils pour la visite",
          paragraphs: [
            "Le jardin est petit et très fréquenté : le début de matinée est le moment le plus calme et le meilleur pour les photos. La lumière de fin d'après-midi est elle aussi très douce sur les murs bleus. En été, prévoyez un chapeau et de l'eau. Ici, on flâne lentement ; la plupart des visiteurs y passent une matinée ou un après-midi tranquille, musées compris s'ils ont le temps.",
          ],
        },
      ],
      faq: [
        {
          q: "Qui a créé le Jardin Majorelle ?",
          a: "Le peintre Jacques Majorelle l'a créé autour de son atelier pendant la première moitié du XXe siècle. Yves Saint Laurent et Pierre Bergé l'ont ensuite sauvé et restauré.",
        },
        {
          q: "Le Jardin Majorelle est-il dans la médina ?",
          a: "Non, il se trouve dans la ville nouvelle, juste en dehors des remparts. Un taxi privé vous dépose devant l'entrée, plus simple que de chercher votre chemin dans la circulation.",
        },
      ],
    },
  },
  "chouara-tannery": {
    en: {
      name: "Chouara tannery",
      title: "Chouara Tannery, Fes: How to Visit and What to See | AtlasTaxiTransfers",
      description: "Chouara tannery in Fes: stone dye vats, centuries-old leather craft and practical tips for the terraces. Book a private taxi to the Fes medina by WhatsApp.",
      h1: "The Chouara tannery of Fes",
      intro: "The Chouara tannery is the most famous image of Fes: a honeycomb of stone vats filled with white, brown, red and yellow liquids, where men work hides by hand. It sits deep in the old medina, Fes el-Bali, near the river that crosses it.",
      sections: [
        {
          heading: "A craft passed down for centuries",
          paragraphs: [
            "Tanning has been practised in Fes for many centuries, and Chouara is the largest of the city's traditional tanneries. The methods have changed little: hides are first softened in vats of lime and other natural products, then dyed in smaller pits, then dried on the surrounding rooftops. The work is hard and physical, and it is often handed down within families. The leather then feeds the many shops and workshops of the medina.",
          ],
        },
        {
          heading: "What you will see",
          paragraphs: [
            "The tannery itself is a working site, so visitors watch from the terraces of the leather shops built around it. From above you see the whole palette of vats, the workers moving between them and the skins laid out to dry. Inside the shops, you can look at bags, babouche slippers, jackets and poufs made from the same leather.",
          ],
        },
        {
          heading: "Tips for your visit",
          paragraphs: [
            "Go in the morning on a sunny day, when the vats are busy and the colours are brightest. The smell is strong, which is why shops often hand out a sprig of mint to hold under your nose. Wear shoes you do not mind getting a little dirty in the lanes. The medina is a maze, so many people go with a licensed guide. A visit to the terraces usually fits into a morning of exploring the medina.",
          ],
        },
      ],
      faq: [
        {
          q: "Do I have to buy something to see the tannery?",
          a: "No. The terraces belong to leather shops, and the sellers will show you their goods and hope you buy, but you are under no obligation. A polite thank you when you leave is enough.",
        },
        {
          q: "Does the Chouara tannery smell bad?",
          a: "The smell is strong, especially in hot weather, because of the natural products used to treat the hides. Most visitors find it bearable for the time of the visit, mint in hand.",
        },
      ],
    },
    fr: {
      name: "Tannerie Chouara",
      title: "Visiter les tanneries de Fès : la tannerie Chouara | AtlasTaxiTransfers",
      description: "Visiter les tanneries de Fès : la tannerie Chouara, ses cuves de teinture, son savoir-faire et nos conseils pratiques. Réservez un taxi privé par WhatsApp.",
      h1: "La tannerie Chouara de Fès",
      intro: "La tannerie Chouara est l'image la plus célèbre de Fès : une mosaïque de cuves de pierre remplies de liquides blancs, bruns, rouges et jaunes, où des hommes travaillent les peaux à la main. Elle se trouve au fond de la vieille médina, Fès el-Bali, près de l'oued qui la traverse.",
      sections: [
        {
          heading: "Un savoir-faire transmis depuis des siècles",
          paragraphs: [
            "Le tannage se pratique à Fès depuis des siècles, et Chouara est la plus grande des tanneries traditionnelles de la ville. Les gestes ont peu changé : les peaux sont d'abord assouplies dans des cuves de chaux et d'autres produits naturels, puis teintes dans des bassins plus petits, avant de sécher sur les toits voisins. C'est un travail dur, souvent transmis de père en fils, qui alimente les boutiques et ateliers de cuir de toute la médina.",
          ],
        },
        {
          heading: "Ce que vous verrez",
          paragraphs: [
            "La tannerie est un lieu de travail : on l'observe depuis les terrasses des maroquineries construites tout autour. D'en haut, on embrasse toute la palette des cuves, les ouvriers qui passent de l'une à l'autre et les peaux étendues au soleil. Dans les boutiques, on découvre sacs, babouches, vestes et poufs fabriqués avec ce même cuir.",
          ],
        },
        {
          heading: "Conseils pour la visite",
          paragraphs: [
            "Allez-y le matin par beau temps : les cuves sont en pleine activité et les couleurs plus vives. L'odeur est forte, c'est pourquoi les boutiques offrent souvent un brin de menthe à tenir sous le nez. Mettez des chaussures qui ne craignent rien dans les ruelles. La médina est un vrai labyrinthe, et beaucoup de voyageurs s'y promènent avec un guide officiel. La visite des terrasses s'intègre facilement dans une matinée de découverte de la médina.",
          ],
        },
      ],
      faq: [
        {
          q: "Faut-il acheter quelque chose pour voir la tannerie ?",
          a: "Non. Les terrasses appartiennent à des boutiques de cuir dont les vendeurs vous montreront leurs articles en espérant une vente, mais vous n'êtes obligé à rien. Un merci poli en partant suffit.",
        },
        {
          q: "La tannerie Chouara sent-elle mauvais ?",
          a: "L'odeur est forte, surtout par temps chaud, à cause des produits naturels utilisés pour traiter les peaux. La plupart des visiteurs la supportent très bien le temps de la visite, menthe à la main.",
        },
      ],
    },
  },
  "bou-inania-madrasa": {
    en: {
      name: "Bou Inania Madrasa",
      title: "Bou Inania Madrasa, Fes: History and Visit Tips | AtlasTaxiTransfers",
      description: "Bou Inania Madrasa in Fes: a 14th-century Marinid school of carved cedar, stucco and zellige, with tips for your visit. Book a private taxi in Fes by WhatsApp.",
      h1: "The Bou Inania Madrasa in Fes",
      intro: "The Bou Inania Madrasa is one of the finest buildings of the Fes medina, a former religious school where every surface is decorated. It stands on the main lane near Bab Bou Jeloud, so it is often the first great monument visitors discover in the old town.",
      sections: [
        {
          heading: "A Marinid masterpiece",
          paragraphs: [
            "The madrasa was built in the middle of the 14th century under the Marinid sultan Abu Inan Faris, whose name it carries. Students lived and studied here, in small rooms around the courtyard, while the building also served as a mosque with its own minaret. It is one of the few religious buildings in Fes that non-Muslims are allowed to enter, which makes it a rare chance to see Marinid art up close.",
          ],
        },
        {
          heading: "What to see",
          paragraphs: [
            "The central courtyard is paved in marble and lined with walls that rise in layers: zellige tilework at the bottom, carved stucco above, then cedar wood carved with geometric patterns and calligraphy under the roof. Look up at the details of the arches and the inscriptions. Across the lane, look out for the remains of an old water clock on the facade of a house, linked to the madrasa.",
          ],
        },
        {
          heading: "Tips for your visit",
          paragraphs: [
            "Dress modestly, with shoulders and knees covered, as this remains a religious place. The courtyard is open to visitors, but the prayer hall is reserved for Muslims; you can look towards it from the courtyard. Morning light makes the carvings stand out. The visit itself is short, and most people include it in a morning or a day spent in the medina.",
          ],
        },
      ],
      faq: [
        {
          q: "Can non-Muslims visit the Bou Inania Madrasa?",
          a: "Yes, non-Muslims can visit the courtyard and the decorated parts of the madrasa. The prayer hall is for Muslims only, so visitors stay in the courtyard.",
        },
        {
          q: "Is Bou Inania still a school?",
          a: "No, it no longer works as a school, but it remains a religious place with a mosque. The students' rooms around the courtyard show how it was used.",
        },
      ],
    },
    fr: {
      name: "Médersa Bou Inania",
      title: "Médersa Bou Inania, Fès : histoire et visite | AtlasTaxiTransfers",
      description: "Médersa Bou Inania à Fès : une école mérinide du XIVe siècle en cèdre sculpté, stuc et zelliges, et nos conseils de visite. Réservez un taxi privé par WhatsApp.",
      h1: "La médersa Bou Inania de Fès",
      intro: "La médersa Bou Inania est l'un des plus beaux édifices de la médina de Fès, une ancienne école religieuse dont chaque surface est ornée. Elle se trouve sur la rue principale, près de Bab Bou Jeloud : c'est souvent le premier grand monument que l'on découvre dans la vieille ville.",
      sections: [
        {
          heading: "Un chef-d'œuvre mérinide",
          paragraphs: [
            "La médersa a été construite au milieu du XIVe siècle sous le sultan mérinide Abou Inan Faris, dont elle porte le nom. Les étudiants y vivaient et y étudiaient, dans de petites chambres autour de la cour, tandis que le bâtiment servait aussi de mosquée, avec son propre minaret. C'est l'un des rares édifices religieux de Fès ouverts aux non-musulmans, une occasion unique de voir l'art mérinide de près.",
          ],
        },
        {
          heading: "Que voir ?",
          paragraphs: [
            "La cour centrale, pavée de marbre, est bordée de murs décorés par étages : zelliges en bas, stuc ciselé au-dessus, puis cèdre sculpté de motifs géométriques et de calligraphies sous le toit. Levez les yeux pour détailler les arcs et les inscriptions. En face, dans la ruelle, remarquez sur une façade les vestiges d'une ancienne horloge hydraulique liée à la médersa.",
          ],
        },
        {
          heading: "Conseils pour la visite",
          paragraphs: [
            "Portez une tenue correcte, épaules et genoux couverts : le lieu reste religieux. La cour est ouverte aux visiteurs, mais la salle de prière est réservée aux musulmans ; on la regarde depuis la cour. La lumière du matin met en valeur les sculptures. La visite en elle-même est courte, et la plupart des voyageurs l'intègrent à une matinée ou une journée dans la médina.",
          ],
        },
      ],
      faq: [
        {
          q: "Les non-musulmans peuvent-ils visiter la médersa Bou Inania ?",
          a: "Oui, les non-musulmans peuvent visiter la cour et les parties décorées de la médersa. La salle de prière est réservée aux musulmans ; les visiteurs restent donc dans la cour.",
        },
        {
          q: "La médersa Bou Inania est-elle encore une école ?",
          a: "Non, elle ne fonctionne plus comme école, mais elle reste un lieu religieux avec sa mosquée. Les chambres d'étudiants autour de la cour montrent comment elle était utilisée.",
        },
      ],
    },
  },
  "kasbah-udayas": {
    en: {
      name: "Kasbah of the Udayas",
      title: "Kasbah of the Udayas, Rabat: Visit Guide and Tips | AtlasTaxiTransfers",
      description: "Kasbah of the Udayas in Rabat: blue and white lanes, the Andalusian garden and a terrace over the river mouth, with visit tips. Book a private taxi by WhatsApp.",
      h1: "The Kasbah of the Udayas in Rabat",
      intro: "The Kasbah of the Udayas is the old fortress of Rabat, perched on a rocky point where the Bou Regreg river meets the Atlantic. Behind its thick walls hides a small, quiet neighbourhood of blue and white lanes, one of the most charming corners of the capital.",
      sections: [
        {
          heading: "A fortress above the river",
          paragraphs: [
            "The first fortress on this site goes back to the Almohad period in the 12th century, when the monumental gate still standing today was built. Over the following centuries the kasbah was rebuilt and inhabited by different groups, including soldiers of the Udaya tribe who gave it their name. It is part of Rabat's UNESCO World Heritage listing, and people still live in its lanes.",
          ],
        },
        {
          heading: "What to see",
          paragraphs: [
            "Enter by the great carved gate, then wander the narrow streets painted blue and white, with flowers on the doorsteps and cats in the sun. At the end of the main lane, a terrace looks over the river mouth, the beach where surfers ride the waves, and the town of Salé on the other bank. Below the walls, an Andalusian-style garden of orange trees and flowers offers shade and calm.",
          ],
        },
        {
          heading: "Tips for your visit",
          paragraphs: [
            "Late afternoon is the nicest moment, with soft light on the walls and the sunset over the ocean from the terrace. Remember that this is a residential area: keep your voice low and ask before photographing people. Some unofficial guides may offer to show you around at the gate; the kasbah is small and easy to explore alone. Plan a relaxed morning or afternoon, perhaps with the nearby medina.",
          ],
        },
      ],
      faq: [
        {
          q: "Do I need a guide to visit the Kasbah of the Udayas?",
          a: "No. The kasbah is small and you cannot really get lost. If someone offers to guide you at the entrance, a polite refusal is enough.",
        },
        {
          q: "Can you see the ocean from the kasbah?",
          a: "Yes. The terrace at the end of the main lane looks over the Atlantic, the river mouth and Salé, and it is a favourite spot for the sunset.",
        },
      ],
    },
    fr: {
      name: "Kasbah des Oudayas",
      title: "Kasbah des Oudayas, Rabat : visite et conseils | AtlasTaxiTransfers",
      description: "Kasbah des Oudayas à Rabat : ruelles bleues et blanches, jardin andalou et terrasse sur l'embouchure, avec nos conseils. Réservez un taxi privé par WhatsApp.",
      h1: "La kasbah des Oudayas à Rabat",
      intro: "La kasbah des Oudayas est l'ancienne forteresse de Rabat, perchée sur un éperon rocheux là où le Bou Regreg rejoint l'Atlantique. Derrière ses épais remparts se cache un petit quartier paisible de ruelles bleues et blanches, l'un des coins les plus charmants de la capitale.",
      sections: [
        {
          heading: "Une forteresse au-dessus du fleuve",
          paragraphs: [
            "La première forteresse remonte à l'époque almohade, au XIIe siècle, dont date aussi la porte monumentale toujours debout. Au fil des siècles, la kasbah a été reconstruite et habitée par différents groupes, dont des soldats de la tribu des Oudayas qui lui ont laissé leur nom. Elle fait partie du site de Rabat inscrit au patrimoine mondial de l'UNESCO, et ses ruelles sont toujours habitées.",
          ],
        },
        {
          heading: "Que voir ?",
          paragraphs: [
            "Entrez par la grande porte sculptée, puis perdez-vous dans les ruelles peintes en bleu et blanc, avec des fleurs sur les seuils et des chats au soleil. Au bout de la rue principale, une terrasse domine l'embouchure du fleuve, la plage où glissent les surfeurs et la ville de Salé sur l'autre rive. Au pied des remparts, un jardin de style andalou planté d'orangers offre de l'ombre et du calme.",
          ],
        },
        {
          heading: "Conseils pour la visite",
          paragraphs: [
            "La fin d'après-midi est le plus beau moment, avec une lumière douce sur les murs et le coucher du soleil sur l'océan depuis la terrasse. C'est un quartier habité : parlez doucement et demandez avant de photographier les gens. À l'entrée, des guides non officiels peuvent vous proposer leurs services ; la kasbah est petite et se visite très bien seul. Comptez une matinée ou un après-midi tranquille, éventuellement avec la médina voisine.",
          ],
        },
      ],
      faq: [
        {
          q: "Faut-il un guide pour visiter la kasbah des Oudayas ?",
          a: "Non. La kasbah est petite et on ne peut pas vraiment s'y perdre. Si quelqu'un vous propose de vous guider à l'entrée, un refus poli suffit.",
        },
        {
          q: "Voit-on l'océan depuis la kasbah ?",
          a: "Oui. La terrasse au bout de la rue principale donne sur l'Atlantique, l'embouchure du fleuve et Salé : c'est un lieu très apprécié au coucher du soleil.",
        },
      ],
    },
  },
  "hassan-tower": {
    en: {
      name: "Hassan Tower",
      title: "Hassan Tower, Rabat: History and Visit Guide | AtlasTaxiTransfers",
      description: "Hassan Tower in Rabat: the unfinished 12th-century minaret, its field of columns and the Mausoleum of Mohammed V. Book a private taxi to the site by WhatsApp.",
      h1: "The Hassan Tower and the Mausoleum of Mohammed V",
      intro: "The Hassan Tower is the great unfinished minaret that dominates Rabat from its esplanade above the Bou Regreg river. Next to it stands the Mausoleum of Mohammed V, one of the most important national monuments of Morocco.",
      sections: [
        {
          heading: "An unfinished dream",
          paragraphs: [
            "At the end of the 12th century, the Almohad sultan Yaqub al-Mansur began building a huge mosque here, crowned by this minaret. Work stopped when he died, and the mosque was never completed. The tower remained half-built, and the rest of the site was later damaged, notably by the great earthquake of 1755. Today the stone tower and the rows of columns that once supported the prayer hall are part of Rabat's UNESCO World Heritage site.",
          ],
        },
        {
          heading: "What to see",
          paragraphs: [
            "Walk across the esplanade among the cut columns to the foot of the tower and look at the carved patterns on each face. On the other side stands the white Mausoleum of Mohammed V, under a green tiled roof, where King Mohammed V and his sons King Hassan II and Prince Moulay Abdallah are buried. Royal guards in ceremonial uniform, some on horseback, watch the entrances.",
          ],
        },
        {
          heading: "Tips for your visit",
          paragraphs: [
            "Dress respectfully, covering shoulders and knees, especially for the mausoleum, and keep a quiet attitude inside. The esplanade is open and sunny, so a hat helps in summer. Morning and late afternoon give the best light on the stone. The visit takes part of a morning or an afternoon and pairs well with the Kasbah of the Udayas.",
          ],
        },
      ],
      faq: [
        {
          q: "Why is the Hassan Tower unfinished?",
          a: "Construction stopped after the death of Sultan Yaqub al-Mansur, who had started the project at the end of the 12th century, and it was never resumed.",
        },
        {
          q: "Can visitors enter the Mausoleum of Mohammed V?",
          a: "Yes, visitors of all faiths may enter and look down on the royal tombs from a gallery. Modest clothing and a calm, respectful attitude are expected.",
        },
      ],
    },
    fr: {
      name: "Tour Hassan",
      title: "Tour Hassan, Rabat : histoire et guide de visite | AtlasTaxiTransfers",
      description: "Tour Hassan à Rabat : le minaret inachevé du XIIe siècle, son champ de colonnes et le mausolée Mohammed V. Réservez un taxi privé jusqu'au site par WhatsApp.",
      h1: "La tour Hassan et le mausolée Mohammed V",
      intro: "La tour Hassan est le grand minaret inachevé qui domine Rabat depuis son esplanade au-dessus du Bou Regreg. À ses côtés se dresse le mausolée Mohammed V, l'un des monuments nationaux les plus importants du Maroc.",
      sections: [
        {
          heading: "Un rêve inachevé",
          paragraphs: [
            "À la fin du XIIe siècle, le sultan almohade Yacoub el-Mansour lance ici la construction d'une immense mosquée, couronnée par ce minaret. Le chantier s'arrête à sa mort et la mosquée ne sera jamais terminée. La tour reste à mi-hauteur, et le reste du site souffre ensuite, notamment du grand tremblement de terre de 1755. Aujourd'hui, la tour de pierre et les rangées de colonnes qui devaient porter la salle de prière font partie du site de Rabat classé par l'UNESCO.",
          ],
        },
        {
          heading: "Que voir ?",
          paragraphs: [
            "Traversez l'esplanade entre les colonnes tronquées jusqu'au pied de la tour et observez les motifs sculptés de chaque façade. En face se dresse le mausolée Mohammed V, tout blanc sous son toit de tuiles vertes, où reposent le roi Mohammed V et ses fils, le roi Hassan II et le prince Moulay Abdallah. Des gardes royaux en uniforme d'apparat, certains à cheval, veillent sur les entrées.",
          ],
        },
        {
          heading: "Conseils pour la visite",
          paragraphs: [
            "Prévoyez une tenue correcte, épaules et genoux couverts, surtout pour le mausolée, où l'on reste discret. L'esplanade est très exposée au soleil : un chapeau est utile en été. Le matin et la fin d'après-midi offrent la plus belle lumière sur la pierre. La visite occupe une partie de matinée ou d'après-midi et se combine bien avec la kasbah des Oudayas.",
          ],
        },
      ],
      faq: [
        {
          q: "Pourquoi la tour Hassan est-elle inachevée ?",
          a: "Les travaux se sont arrêtés à la mort du sultan Yacoub el-Mansour, qui avait lancé le projet à la fin du XIIe siècle, et ils n'ont jamais repris.",
        },
        {
          q: "Peut-on entrer dans le mausolée Mohammed V ?",
          a: "Oui, les visiteurs de toutes confessions peuvent y entrer et regarder les tombeaux royaux depuis une galerie. Une tenue correcte et une attitude calme et respectueuse sont de rigueur.",
        },
      ],
    },
  },
  "volubilis": {
    en: {
      name: "Volubilis",
      title: "Volubilis Roman Ruins, Meknes: Visit Guide | AtlasTaxiTransfers",
      description: "Volubilis near Meknes: Roman columns, a triumphal arch and floor mosaics in open countryside, with tips for your visit. Book a private taxi to Volubilis by WhatsApp.",
      h1: "Volubilis, the Roman city near Meknes",
      intro: "Volubilis is the best-preserved Roman site in Morocco, spread over a gentle slope among olive groves and wheat fields. Its columns, arch and mosaics make it one of the great archaeological sites of North Africa, and a UNESCO World Heritage site.",
      sections: [
        {
          heading: "From a Mauretanian town to a Roman city",
          paragraphs: [
            "Volubilis was first a town of the kingdom of Mauretania, then became an important Roman city in the province of Mauretania Tingitana, living largely from olive oil and grain. After the Romans left, people continued to live here, and in the 8th century Idris I, founder of the first Moroccan dynasty, came to the area. The town was later abandoned, and the earthquake of 1755 brought down many structures before excavations began in the 20th century.",
          ],
        },
        {
          heading: "What to see",
          paragraphs: [
            "Look for the triumphal arch dedicated to the emperor Caracalla, the columns of the basilica and the Capitol, and the long main street, the Decumanus Maximus. The highlight is the floor mosaics left in place in the old houses, with scenes from mythology such as Orpheus and the labours of Hercules. You will also see the remains of olive presses, a reminder of the city's wealth. Storks often nest on top of the columns.",
          ],
        },
        {
          heading: "Tips for your visit",
          paragraphs: [
            "There is almost no shade, so bring a hat, sunscreen and water, and avoid the middle of the day in summer. Spring is lovely, with green fields and wild flowers. Wear comfortable shoes for the uneven stones. Most visitors spend a morning or an afternoon on the site, often combined with the holy town of Moulay Idriss Zerhoun and Meknes.",
          ],
        },
      ],
      faq: [
        {
          q: "Is Volubilis worth visiting?",
          a: "Yes, for anyone curious about history: it is the most complete Roman site in Morocco, and its mosaics are still in their original place. The countryside setting adds to the charm.",
        },
        {
          q: "Can I visit Volubilis on a day out from Fes or Meknes?",
          a: "Yes, many travellers visit it on a day out from Fes or Meknes. Tell us your plan on WhatsApp and we confirm the vehicle and the price before the ride.",
        },
      ],
    },
    fr: {
      name: "Volubilis",
      title: "Volubilis, ruines romaines près de Meknès : visite | AtlasTaxiTransfers",
      description: "Volubilis près de Meknès : colonnes romaines, arc de triomphe et mosaïques en pleine campagne, et nos conseils de visite. Réservez un taxi privé par WhatsApp.",
      h1: "Volubilis, la cité romaine près de Meknès",
      intro: "Volubilis est le site romain le mieux conservé du Maroc, étalé sur une douce pente entre oliveraies et champs de blé. Ses colonnes, son arc et ses mosaïques en font l'un des grands sites archéologiques d'Afrique du Nord, inscrit au patrimoine mondial de l'UNESCO.",
      sections: [
        {
          heading: "D'une ville maurétanienne à une cité romaine",
          paragraphs: [
            "Volubilis fut d'abord une ville du royaume de Maurétanie, avant de devenir une cité romaine importante de la province de Maurétanie Tingitane, enrichie par l'huile d'olive et le blé. Après le départ des Romains, la ville reste habitée, et au VIIIe siècle Idris Ier, fondateur de la première dynastie marocaine, s'installe dans la région. La cité est ensuite abandonnée, et le séisme de 1755 abat de nombreux édifices, bien avant les fouilles du XXe siècle.",
          ],
        },
        {
          heading: "Que voir ?",
          paragraphs: [
            "Repérez l'arc de triomphe dédié à l'empereur Caracalla, les colonnes de la basilique et du Capitole, et la grande rue principale, le Decumanus Maximus. Le clou de la visite, ce sont les mosaïques restées en place dans les anciennes maisons, avec des scènes mythologiques comme Orphée ou les travaux d'Hercule. On voit aussi des vestiges de pressoirs à huile, témoins de la richesse de la ville. Des cigognes nichent souvent au sommet des colonnes.",
          ],
        },
        {
          heading: "Conseils pour la visite",
          paragraphs: [
            "Il n'y a presque pas d'ombre : prévoyez chapeau, crème solaire et eau, et évitez le milieu de journée en été. Le printemps est superbe, avec les champs verts et les fleurs sauvages. Mettez de bonnes chaussures pour les pierres inégales. La plupart des visiteurs y passent une matinée ou un après-midi, souvent avec la ville sainte de Moulay Idriss Zerhoun et Meknès.",
          ],
        },
      ],
      faq: [
        {
          q: "Volubilis vaut-il le détour ?",
          a: "Oui, pour tous ceux qui aiment l'histoire : c'est le site romain le plus complet du Maroc, et ses mosaïques sont toujours à leur place d'origine. Le cadre champêtre ajoute au charme.",
        },
        {
          q: "Peut-on visiter Volubilis dans la journée depuis Fès ou Meknès ?",
          a: "Oui, beaucoup de voyageurs le visitent dans la journée depuis Fès ou Meknès. Décrivez-nous votre projet sur WhatsApp : nous confirmons le véhicule et le prix avant la course.",
        },
      ],
    },
  },
  "bab-mansour": {
    en: {
      name: "Bab Mansour",
      title: "Bab Mansour, Meknes: History and Visit Tips | AtlasTaxiTransfers",
      description: "Bab Mansour in Meknes: the monumental gate of green and white tiles facing El Hedim square, its history and tips. Book a private taxi to Meknes by WhatsApp.",
      h1: "Bab Mansour, the great gate of Meknes",
      intro: "Bab Mansour is the most famous monument of Meknes: a huge ceremonial gate covered in tiles and carvings, facing the lively El Hedim square. It marks the entrance to the imperial city built by Sultan Moulay Ismail.",
      sections: [
        {
          heading: "The gate of an imperial capital",
          paragraphs: [
            "At the end of the 17th century, Sultan Moulay Ismail made Meknes his capital and surrounded it with walls, palaces, granaries and gates. Bab Mansour was begun under his reign and completed in the 18th century under his son Moulay Abdallah. It was designed as a gate of prestige rather than a simple passage, to impress visitors arriving at the imperial city. The historic city of Meknes is a UNESCO World Heritage site.",
          ],
        },
        {
          heading: "What to see",
          paragraphs: [
            "Stand back on El Hedim square to take in the whole facade: a great horseshoe arch framed by bands of green, white and black zellige, carved patterns and a long inscription in calligraphy along the top. Look at the columns on either side of the arch and the bastions that frame it. Then cross the square, where storytellers, stalls and families gather, and step into the medina or towards the other imperial monuments.",
          ],
        },
        {
          heading: "Tips for your visit",
          paragraphs: [
            "Late afternoon gives warm light on the gate and the square comes to life towards the evening. For a full photo of the facade, stand on the far side of the square. Meknes is calmer than Fes or Marrakech, which makes it pleasant to explore on foot. The gate itself takes little time, but most visitors spend a morning or an afternoon around it in the imperial city.",
          ],
        },
      ],
      faq: [
        {
          q: "Who built Bab Mansour?",
          a: "It was started under Sultan Moulay Ismail and finished in the 18th century under his son, Moulay Abdallah.",
        },
        {
          q: "What else is there to see near Bab Mansour?",
          a: "El Hedim square in front of it, the medina behind, and the monuments of the imperial city, such as the granaries and stables of Heri es-Souani.",
        },
      ],
    },
    fr: {
      name: "Bab Mansour",
      title: "Bab Mansour, Meknès : histoire et conseils de visite | AtlasTaxiTransfers",
      description: "Bab Mansour à Meknès : la porte monumentale aux céramiques vertes et blanches face à la place El Hedim, son histoire et nos conseils. Réservez un taxi privé.",
      h1: "Bab Mansour, la grande porte de Meknès",
      intro: "Bab Mansour est le monument le plus célèbre de Meknès : une immense porte d'apparat couverte de céramiques et de sculptures, face à la très animée place El Hedim. Elle marque l'entrée de la ville impériale bâtie par le sultan Moulay Ismaïl.",
      sections: [
        {
          heading: "La porte d'une capitale impériale",
          paragraphs: [
            "À la fin du XVIIe siècle, le sultan Moulay Ismaïl fait de Meknès sa capitale et l'entoure de remparts, de palais, de greniers et de portes. Bab Mansour est commencée sous son règne et achevée au XVIIIe siècle sous son fils Moulay Abdallah. C'est une porte de prestige plus qu'un simple passage, pensée pour impressionner ceux qui arrivaient dans la cité impériale. La ville historique de Meknès est inscrite au patrimoine mondial de l'UNESCO.",
          ],
        },
        {
          heading: "Que voir ?",
          paragraphs: [
            "Prenez du recul sur la place El Hedim pour embrasser toute la façade : un grand arc outrepassé encadré de bandes de zelliges verts, blancs et noirs, de motifs sculptés et d'une longue inscription calligraphiée au sommet. Observez les colonnes de part et d'autre de l'arc et les bastions qui l'encadrent. Traversez ensuite la place, où se retrouvent conteurs, étals et familles, avant d'entrer dans la médina ou de rejoindre les autres monuments impériaux.",
          ],
        },
        {
          heading: "Conseils pour la visite",
          paragraphs: [
            "La fin d'après-midi offre une lumière chaude sur la porte, et la place s'anime à l'approche du soir. Pour photographier toute la façade, placez-vous de l'autre côté de la place. Meknès est plus calme que Fès ou Marrakech, ce qui la rend agréable à découvrir à pied. La porte se voit vite, mais la plupart des visiteurs passent une matinée ou un après-midi dans la ville impériale autour d'elle.",
          ],
        },
      ],
      faq: [
        {
          q: "Qui a construit Bab Mansour ?",
          a: "Elle a été commencée sous le sultan Moulay Ismaïl et achevée au XVIIIe siècle sous son fils, Moulay Abdallah.",
        },
        {
          q: "Que voir d'autre près de Bab Mansour ?",
          a: "La place El Hedim juste devant, la médina derrière, et les monuments de la ville impériale, comme les greniers et écuries de Heri es-Souani.",
        },
      ],
    },
  },
  "hassan-ii-mosque": {
    en: {
      name: "Hassan II Mosque",
      title: "Hassan II Mosque, Casablanca: Visit Guide and Tips | AtlasTaxiTransfers",
      description: "Hassan II Mosque in Casablanca: built partly over the ocean, guided visits for non-Muslims and tips on dress. Book a private taxi to the mosque by WhatsApp.",
      h1: "The Hassan II Mosque in Casablanca",
      intro: "The Hassan II Mosque rises on the edge of the Atlantic in Casablanca, partly built over the water, with one of the tallest minarets in the world. It is one of the few mosques in Morocco that non-Muslims can visit inside, on guided tours.",
      sections: [
        {
          heading: "A modern landmark",
          paragraphs: [
            "Built at the wish of King Hassan II, the mosque was completed in 1993, to a design by the French architect Michel Pinseau. Thousands of Moroccan craftsmen worked on it, using traditional skills on a monumental scale: zellige, carved plaster, painted cedar wood and marble. Its prayer hall has a roof that can open to the sky, and its esplanade can welcome a huge crowd of worshippers on great occasions.",
          ],
        },
        {
          heading: "What to see",
          paragraphs: [
            "From outside, walk around the vast esplanade to see the minaret, the arcades and the waves breaking against the sea wall. On the guided tour, you enter the prayer hall with its carved wooden ceilings, chandeliers and columns, then go down to the ablution rooms, with their lotus-shaped fountains. The craftsmanship in every detail is the real highlight. The Corniche and the old medina are close by for the rest of the day.",
          ],
        },
        {
          heading: "Tips for your visit",
          paragraphs: [
            "Dress modestly: shoulders, arms and knees covered for everyone, and loose clothing is best. You take your shoes off inside, so socks are welcome. Tours do not run during prayer times, so check the schedule locally before you go. Late afternoon is beautiful for photos of the minaret against the ocean. Most people spend a morning or an afternoon here, tour and esplanade included.",
          ],
        },
      ],
      faq: [
        {
          q: "Can non-Muslims visit the Hassan II Mosque?",
          a: "Yes. Non-Muslims can see the inside on guided visits, which is rare in Morocco. Outside prayer times, everyone can also walk on the esplanade around the mosque.",
        },
        {
          q: "What should I wear to visit the Hassan II Mosque?",
          a: "Choose clothing that covers your shoulders, arms and knees. Shoes are removed in the prayer hall, so wear something easy to slip off.",
        },
      ],
    },
    fr: {
      name: "Mosquée Hassan II",
      title: "Mosquée Hassan II, Casablanca : visite et conseils | AtlasTaxiTransfers",
      description: "Mosquée Hassan II à Casablanca : bâtie en partie sur l'océan, visites guidées ouvertes aux non-musulmans et tenue à prévoir. Réservez un taxi privé par WhatsApp.",
      h1: "La mosquée Hassan II de Casablanca",
      intro: "La mosquée Hassan II se dresse au bord de l'Atlantique à Casablanca, en partie construite sur l'eau, avec l'un des plus hauts minarets du monde. C'est l'une des rares mosquées du Maroc dont l'intérieur se visite pour les non-musulmans, lors de visites guidées.",
      sections: [
        {
          heading: "Un monument moderne",
          paragraphs: [
            "Voulue par le roi Hassan II, la mosquée a été achevée en 1993 sur les plans de l'architecte français Michel Pinseau. Des milliers d'artisans marocains y ont travaillé, mettant leur savoir-faire traditionnel au service d'un chantier hors norme : zelliges, plâtre ciselé, cèdre peint et marbre. La salle de prière possède un toit qui peut s'ouvrir sur le ciel, et l'esplanade peut accueillir une foule immense lors des grandes occasions.",
          ],
        },
        {
          heading: "Que voir ?",
          paragraphs: [
            "À l'extérieur, faites le tour de la vaste esplanade pour admirer le minaret, les arcades et les vagues qui se brisent contre la digue. Pendant la visite guidée, on entre dans la salle de prière, avec ses plafonds de bois sculpté, ses lustres et ses colonnes, puis on descend dans les salles d'ablutions aux fontaines en forme de lotus. Le vrai spectacle, c'est le travail des artisans dans chaque détail. La corniche et l'ancienne médina sont proches pour la suite de la journée.",
          ],
        },
        {
          heading: "Conseils pour la visite",
          paragraphs: [
            "Prévoyez une tenue correcte : épaules, bras et genoux couverts pour tous, de préférence avec des vêtements amples. On se déchausse à l'intérieur ; pensez aux chaussettes. Les visites n'ont pas lieu pendant les prières : vérifiez le programme sur place avant de venir. La fin d'après-midi est idéale pour photographier le minaret face à l'océan. Comptez une matinée ou un après-midi, visite et esplanade comprises.",
          ],
        },
      ],
      faq: [
        {
          q: "Les non-musulmans peuvent-ils visiter la mosquée Hassan II ?",
          a: "Oui. Les non-musulmans peuvent découvrir l'intérieur lors de visites guidées, ce qui est rare au Maroc. En dehors des prières, chacun peut aussi se promener sur l'esplanade.",
        },
        {
          q: "Quelle tenue porter pour visiter la mosquée Hassan II ?",
          a: "Choisissez des vêtements qui couvrent les épaules, les bras et les genoux. On se déchausse dans la salle de prière : préférez des chaussures faciles à enlever.",
        },
      ],
    },
  },
  "corniche-ain-diab": {
    en: {
      name: "The Corniche of Ain Diab",
      title: "Ain Diab Corniche, Casablanca: Beach and Seafront | AtlasTaxiTransfers",
      description: "Ain Diab Corniche in Casablanca: the seafront promenade, beaches, surf and sunsets on the Atlantic, with tips for your visit. Book a private taxi by WhatsApp.",
      h1: "The Corniche of Ain Diab, Casablanca's seafront",
      intro: "The Corniche of Ain Diab is Casablanca's long seafront in the west of the city, where people come to walk, swim, surf and watch the sun go down over the Atlantic. It is the relaxed face of Morocco's busiest city.",
      sections: [
        {
          heading: "The city's balcony on the ocean",
          paragraphs: [
            "As Casablanca grew in the 20th century, the coast of Ain Diab became its seaside: beaches, swimming pools and beach clubs lined up along the boulevard, followed by cafés and modern buildings. Today it is where Casablancans go jogging in the morning and stroll with family in the evening. At the end of the coast, a small shrine on a rocky islet, Sidi Abderrahmane, can be reached on foot only at low tide.",
          ],
        },
        {
          heading: "What to do",
          paragraphs: [
            "Walk the wide promenade along the ocean, stop on the sand when the tide is out, or take a surf lesson: Ain Diab has beach breaks used by local surf schools. In the late afternoon the seafront fills with families, joggers and young people, and the sky turns orange over the waves. You can also follow the coast towards the Hassan II Mosque, whose minaret is visible from the seafront.",
          ],
        },
        {
          heading: "Tips for your visit",
          paragraphs: [
            "The Atlantic here can have strong waves and currents: swim only where others swim, ideally at supervised beaches in summer, and follow the flags. Bring a light jacket, as the sea breeze can be cool even on sunny days. The shrine of Sidi Abderrahmane is a place of pilgrimage, so admire it respectfully from the shore. An afternoon ending with the sunset is the classic way to enjoy the Corniche.",
          ],
        },
      ],
      faq: [
        {
          q: "Can you swim at Ain Diab?",
          a: "Yes, many people swim there in summer. The ocean can be rough, so stay near other bathers, respect the flags and avoid swimming when the waves are big.",
        },
        {
          q: "Is Ain Diab good for surfing?",
          a: "Yes, it is one of the main surf areas of Casablanca, with surf schools and board rental along the beach, suitable for beginners on calmer days.",
        },
      ],
    },
    fr: {
      name: "La corniche d'Aïn Diab",
      title: "Corniche d'Aïn Diab, Casablanca : plages et balade | AtlasTaxiTransfers",
      description: "Corniche d'Aïn Diab à Casablanca : promenade en bord de mer, plages, surf et couchers de soleil sur l'Atlantique, avec nos conseils. Réservez un taxi privé.",
      h1: "La corniche d'Aïn Diab, le front de mer de Casablanca",
      intro: "La corniche d'Aïn Diab est le long front de mer de l'ouest de Casablanca, où l'on vient marcher, se baigner, surfer et regarder le soleil se coucher sur l'Atlantique. C'est le visage détendu de la plus grande ville du Maroc.",
      sections: [
        {
          heading: "Le balcon de la ville sur l'océan",
          paragraphs: [
            "Avec l'essor de Casablanca au XXe siècle, la côte d'Aïn Diab devient sa plage : plages, piscines et clubs de bord de mer s'alignent le long du boulevard, suivis de cafés et d'immeubles modernes. Aujourd'hui, les Casablancais y font leur footing le matin et s'y promènent en famille le soir. Au bout de la côte, un petit sanctuaire posé sur un îlot rocheux, Sidi Abderrahmane, n'est accessible à pied qu'à marée basse.",
          ],
        },
        {
          heading: "Que faire ?",
          paragraphs: [
            "Parcourez la large promenade face à l'océan, descendez sur le sable à marée basse ou prenez un cours de surf : Aïn Diab a des vagues de plage utilisées par les écoles locales. En fin d'après-midi, la corniche se remplit de familles, de joggeurs et de jeunes, et le ciel devient orange au-dessus des vagues. On peut aussi longer la côte vers la mosquée Hassan II, dont le minaret se voit depuis le front de mer.",
          ],
        },
        {
          heading: "Conseils pour la visite",
          paragraphs: [
            "Ici, l'Atlantique peut avoir de fortes vagues et des courants : baignez-vous là où les autres se baignent, de préférence sur les plages surveillées en été, et respectez les drapeaux. Prenez une petite veste, la brise marine peut être fraîche même au soleil. Le sanctuaire de Sidi Abderrahmane est un lieu de pèlerinage : admirez-le avec respect depuis la côte. Un après-midi qui se termine au coucher du soleil, c'est la façon classique de profiter de la corniche.",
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
      ],
    },
  },
  "cap-spartel": {
    en: {
      name: "Cap Spartel",
      title: "Cap Spartel, Tangier: Lighthouse and Viewpoint | AtlasTaxiTransfers",
      description: "Cap Spartel near Tangier: the lighthouse on the north-west tip of Africa, where the Atlantic meets the Mediterranean. Book a private taxi to the cape by WhatsApp.",
      h1: "Cap Spartel, where two seas meet",
      intro: "Cap Spartel is the headland on the north-west tip of Africa, just outside Tangier, where the Atlantic Ocean meets the entrance of the Strait of Gibraltar. A white lighthouse stands among pine and eucalyptus woods above the sea.",
      sections: [
        {
          heading: "A lighthouse at the edge of a continent",
          paragraphs: [
            "Ships passing between the Atlantic and the Mediterranean have always had to round this cape, which is why a lighthouse was built here in the 19th century. Its square tower, in a style inspired by Moroccan architecture, still guides vessels today. The cape has long been a favourite outing for the people of Tangier, who come for the air, the woods and the view.",
          ],
        },
        {
          heading: "What to see and do",
          paragraphs: [
            "From the viewpoint near the lighthouse, look out over the ocean on one side and the mouth of the strait on the other. On clear days, the coast of Spain can be seen across the water. Walk along the cliffs, through the woods, or down towards the long Atlantic beaches that stretch south of the cape. The Caves of Hercules are nearby on the same coast, and many visitors see both on the same outing.",
          ],
        },
        {
          heading: "Tips for your visit",
          paragraphs: [
            "The cape is often windy, so bring a layer even in summer. The end of the day is the favourite moment, with the sun setting over the Atlantic. On summer weekends many families from Tangier come too, so weekday mornings are calmer. Plan a few relaxed moments at the viewpoint, or half a day if you add the beaches and the caves.",
          ],
        },
      ],
      faq: [
        {
          q: "Is Cap Spartel where the Atlantic meets the Mediterranean?",
          a: "Yes, the cape stands at the Atlantic entrance of the Strait of Gibraltar, the passage that links the ocean to the Mediterranean.",
        },
        {
          q: "Can you see Spain from Cap Spartel?",
          a: "On clear days the Spanish coast is visible across the strait. Haze and clouds often hide it, so luck with the weather plays a part.",
        },
      ],
    },
    fr: {
      name: "Cap Spartel",
      title: "Cap Spartel, Tanger : phare et point de vue | AtlasTaxiTransfers",
      description: "Cap Spartel près de Tanger : le phare de la pointe nord-ouest de l'Afrique, là où l'Atlantique rencontre la Méditerranée. Réservez un taxi privé par WhatsApp.",
      h1: "Le cap Spartel, là où deux mers se rencontrent",
      intro: "Le cap Spartel est le promontoire de la pointe nord-ouest de l'Afrique, aux portes de Tanger, là où l'océan Atlantique rejoint l'entrée du détroit de Gibraltar. Un phare blanc s'y dresse au milieu des pins et des eucalyptus, au-dessus de la mer.",
      sections: [
        {
          heading: "Un phare au bout d'un continent",
          paragraphs: [
            "Les navires qui passent de l'Atlantique à la Méditerranée ont toujours dû contourner ce cap, d'où la construction d'un phare au XIXe siècle. Sa tour carrée, au style inspiré de l'architecture marocaine, guide toujours les bateaux. Le cap est depuis longtemps une sortie favorite des Tangérois, qui viennent y chercher l'air frais, les bois et la vue.",
          ],
        },
        {
          heading: "Que voir et que faire ?",
          paragraphs: [
            "Depuis le belvédère près du phare, on voit l'océan d'un côté et l'entrée du détroit de l'autre. Par temps clair, la côte espagnole se dessine de l'autre côté de l'eau. Promenez-vous le long des falaises, dans les bois, ou descendez vers les longues plages atlantiques qui s'étirent au sud du cap. Les grottes d'Hercule sont toutes proches sur la même côte, et beaucoup de visiteurs voient les deux lors de la même sortie.",
          ],
        },
        {
          heading: "Conseils pour la visite",
          paragraphs: [
            "Le cap est souvent venté : prévoyez une petite laine, même en été. La fin de journée est le moment préféré, avec le soleil qui se couche sur l'Atlantique. Le week-end en été, de nombreuses familles tangéroises viennent aussi ; les matinées en semaine sont plus calmes. Prévoyez un moment tranquille au belvédère, ou une demi-journée si vous ajoutez les plages et les grottes.",
          ],
        },
      ],
      faq: [
        {
          q: "Est-ce au cap Spartel que l'Atlantique rencontre la Méditerranée ?",
          a: "Oui, le cap se trouve à l'entrée atlantique du détroit de Gibraltar, le passage qui relie l'océan à la Méditerranée.",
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
      title: "Caves of Hercules, Tangier: Visit Guide and Tips | AtlasTaxiTransfers",
      description: "Caves of Hercules near Tangier: sea caves with an opening on the ocean shaped like a map of Africa, plus tips for your visit. Book a private taxi by WhatsApp.",
      h1: "The Caves of Hercules near Tangier",
      intro: "The Caves of Hercules open onto the Atlantic just south of Cap Spartel, near Tangier. Their most famous feature is an opening towards the sea whose outline looks like a map of Africa, a favourite photo of every visitor.",
      sections: [
        {
          heading: "Caves shaped by sea and people",
          paragraphs: [
            "The caves were formed by nature in the limestone of the coast, then enlarged by people: for a long time, local workers cut millstones from the rock walls, and the round marks they left are still visible. Archaeologists have also found traces of very ancient human presence in the area. The name links the site to Hercules, the hero of Greek mythology, whose figure is closely tied to the Strait of Gibraltar.",
          ],
        },
        {
          heading: "What to see",
          paragraphs: [
            "Inside, walk through the dim galleries to the opening on the ocean. Seen from within, its shape resembles the African continent, with the waves rolling in below. Look at the walls marked by the old millstone cutting. Outside, the coast offers sweeping views over the Atlantic and the beaches that run south, with cafés and stalls near the entrance.",
          ],
        },
        {
          heading: "Tips for your visit",
          paragraphs: [
            "The ground inside can be uneven and damp, so wear shoes with good grip. The sea is most spectacular at high tide, when waves crash at the opening. Weekends in summer are busy, so a weekday morning is calmer. The visit itself is short, and most people combine it with Cap Spartel and the nearby beaches in a half-day outing.",
          ],
        },
      ],
      faq: [
        {
          q: "Why are they called the Caves of Hercules?",
          a: "The name refers to Hercules, the hero of Greek mythology, who is traditionally linked with the Strait of Gibraltar. It is a symbolic name rather than a historical fact.",
        },
        {
          q: "Is the opening really shaped like Africa?",
          a: "Yes, seen from inside the cave, the outline of the opening on the sea looks like a map of Africa, which is why it is so photographed.",
        },
      ],
    },
    fr: {
      name: "Grottes d'Hercule",
      title: "Grottes d'Hercule, Tanger : visite et conseils | AtlasTaxiTransfers",
      description: "Grottes d'Hercule près de Tanger : des grottes marines dont l'ouverture sur l'océan dessine la carte de l'Afrique, et nos conseils. Réservez un taxi privé.",
      h1: "Les grottes d'Hercule près de Tanger",
      intro: "Les grottes d'Hercule s'ouvrent sur l'Atlantique juste au sud du cap Spartel, près de Tanger. Leur grande particularité est une ouverture sur la mer dont le contour rappelle la carte de l'Afrique, la photo préférée de tous les visiteurs.",
      sections: [
        {
          heading: "Des grottes façonnées par la mer et les hommes",
          paragraphs: [
            "Les grottes se sont formées naturellement dans le calcaire de la côte, avant d'être agrandies par l'homme : pendant longtemps, des ouvriers y ont taillé des meules dans la roche, et les marques rondes qu'ils ont laissées sont encore visibles. Les archéologues ont aussi trouvé dans la région des traces d'une présence humaine très ancienne. Le nom relie le site à Hercule, héros de la mythologie grecque, étroitement associé au détroit de Gibraltar.",
          ],
        },
        {
          heading: "Que voir ?",
          paragraphs: [
            "À l'intérieur, avancez dans les galeries sombres jusqu'à l'ouverture sur l'océan. Vue de l'intérieur, sa silhouette évoque le continent africain, avec les vagues qui roulent en contrebas. Observez les parois marquées par l'ancienne taille des meules. Dehors, la côte offre de larges vues sur l'Atlantique et les plages qui filent vers le sud, avec des cafés et des étals près de l'entrée.",
          ],
        },
        {
          heading: "Conseils pour la visite",
          paragraphs: [
            "Le sol peut être inégal et humide : mettez des chaussures qui accrochent bien. La mer est la plus spectaculaire à marée haute, quand les vagues viennent frapper l'ouverture. Le week-end en été, il y a du monde ; un matin en semaine est plus calme. La visite est courte, et la plupart des voyageurs la combinent avec le cap Spartel et les plages voisines sur une demi-journée.",
          ],
        },
      ],
      faq: [
        {
          q: "Pourquoi les appelle-t-on les grottes d'Hercule ?",
          a: "Le nom fait référence à Hercule, héros de la mythologie grecque traditionnellement lié au détroit de Gibraltar. C'est un nom symbolique, pas un fait historique.",
        },
        {
          q: "L'ouverture a-t-elle vraiment la forme de l'Afrique ?",
          a: "Oui, vue de l'intérieur de la grotte, l'ouverture sur la mer dessine la silhouette de l'Afrique, d'où toutes les photos.",
        },
      ],
    },
  },
  "tetouan-medina": {
    en: {
      name: "Tetouan medina",
      title: "Tetouan Medina: Visit Guide to the White Dove | AtlasTaxiTransfers",
      description: "Tetouan medina: white houses, craft quarters and seven old gates in a UNESCO-listed old town with Andalusian roots. Book a private taxi to Tetouan by WhatsApp.",
      h1: "The medina of Tetouan, the white dove",
      intro: "Tetouan's medina spreads below the Rif mountains, a maze of white houses, workshops and markets that feels much more local than the medinas of the south. It is listed as a UNESCO World Heritage site and keeps a strong Andalusian character.",
      sections: [
        {
          heading: "An Andalusian story",
          paragraphs: [
            "At the end of the 15th century, Muslim and Jewish families leaving Andalusia after the fall of Granada rebuilt Tetouan, and their influence is still visible in its architecture, crafts, music and cuisine. In the 20th century the city became the capital of the Spanish protectorate in northern Morocco, which added the white Spanish-era town next to the medina. The nickname 'white dove' comes from its white houses spread on the hillside.",
          ],
        },
        {
          heading: "What to see",
          paragraphs: [
            "Enter by one of the seven historic gates and follow the lanes through quarters organised by trade: leather, metal, wood, textiles and jewellery. Look for the traditional tanneries, the food markets and the quiet residential streets with their carved doors. Hassan II square, by the royal palace, links the medina to the Spanish-era town. The Dar Sanaa craft school, where young artisans learn zellige and wood carving, is a fine way to see the crafts in action.",
          ],
        },
        {
          heading: "Tips for your visit",
          paragraphs: [
            "Mornings are the most lively in the markets, while the late afternoon is pleasant for a walk in the Spanish-era streets. The lanes go up and down, so wear comfortable shoes. Dress modestly, as it is a conservative and residential town. Many visitors take a licensed guide for a first tour. A morning or a full day is enough to get a good feel for the medina.",
          ],
        },
      ],
      faq: [
        {
          q: "Is the Tetouan medina worth visiting?",
          a: "Yes, especially if you want an authentic medina with few crowds. Its craft quarters and Andalusian heritage make it very different from the big tourist cities.",
        },
        {
          q: "Why is Tetouan called the white dove?",
          a: "The nickname comes from its white houses spread over the hillside below the mountains, which make the old town look white from a distance.",
        },
      ],
    },
    fr: {
      name: "Médina de Tétouan",
      title: "Médina de Tétouan : visite de la colombe blanche | AtlasTaxiTransfers",
      description: "Médina de Tétouan : maisons blanches, quartiers d'artisans et sept portes anciennes dans une vieille ville d'origine andalouse. Réservez un taxi privé par WhatsApp.",
      h1: "La médina de Tétouan, la colombe blanche",
      intro: "La médina de Tétouan s'étend au pied du Rif, un dédale de maisons blanches, d'ateliers et de marchés bien plus local que les médinas du Sud. Elle est inscrite au patrimoine mondial de l'UNESCO et garde un fort caractère andalou.",
      sections: [
        {
          heading: "Une histoire andalouse",
          paragraphs: [
            "À la fin du XVe siècle, des familles musulmanes et juives quittant l'Andalousie après la chute de Grenade rebâtissent Tétouan ; leur influence se lit encore dans l'architecture, l'artisanat, la musique et la cuisine. Au XXe siècle, la ville devient la capitale du protectorat espagnol dans le nord du Maroc, qui ajoute à côté de la médina une ville blanche de style espagnol. Le surnom de « colombe blanche » vient de ses maisons blanches étalées sur la colline.",
          ],
        },
        {
          heading: "Que voir ?",
          paragraphs: [
            "Entrez par l'une des sept portes historiques et suivez les ruelles à travers des quartiers organisés par métier : cuir, métal, bois, textiles et bijoux. Cherchez les tanneries traditionnelles, les marchés alimentaires et les rues résidentielles paisibles aux portes sculptées. La place Hassan II, près du palais royal, relie la médina à la ville de l'époque espagnole. L'école d'artisanat Dar Sanaa, où les jeunes apprennent le zellige et la sculpture sur bois, permet de voir les métiers en action.",
          ],
        },
        {
          heading: "Conseils pour la visite",
          paragraphs: [
            "Les marchés sont les plus animés le matin, tandis que la fin d'après-midi se prête à une balade dans les rues de l'époque espagnole. Les ruelles montent et descendent : chaussures confortables indispensables. Adoptez une tenue correcte, la ville est conservatrice et très habitée. Beaucoup de voyageurs prennent un guide officiel pour une première découverte. Une matinée ou une journée suffit pour bien sentir l'âme de la médina.",
          ],
        },
      ],
      faq: [
        {
          q: "La médina de Tétouan vaut-elle la visite ?",
          a: "Oui, surtout si vous cherchez une médina authentique et peu fréquentée. Ses quartiers d'artisans et son héritage andalou la rendent très différente des grandes villes touristiques.",
        },
        {
          q: "Pourquoi Tétouan est-elle appelée la colombe blanche ?",
          a: "Le surnom vient de ses maisons blanches étalées sur la colline au pied des montagnes, qui donnent de loin une vieille ville toute blanche.",
        },
      ],
    },
  },
  "martil-beach": {
    en: {
      name: "Martil and M'diq beaches",
      title: "Martil and M'diq Beaches near Tetouan: Guide | AtlasTaxiTransfers",
      description: "Martil and M'diq beaches near Tetouan: Mediterranean sand, seaside promenades and fishing ports, with tips for summer. Book a private taxi to the coast by WhatsApp.",
      h1: "The beaches of Martil and M'diq",
      intro: "Martil and M'diq are the Mediterranean seaside towns closest to Tetouan, with long sandy beaches, seafront promenades and a holiday atmosphere in summer. They are where the people of the north come to swim.",
      sections: [
        {
          heading: "The seaside of Tetouan",
          paragraphs: [
            "Martil was long the port of Tetouan, at the mouth of the river that flows down from the city. Today it is a seaside town with a wide beach and a busy promenade. Further north, M'diq is a fishing port turned resort, with its harbour, its beach and its cafés. Along this stretch of coast, often called Tamuda Bay, the beaches follow one another between the sea and the Rif hills.",
          ],
        },
        {
          heading: "What to do",
          paragraphs: [
            "Swim in the generally calmer waters of the Mediterranean, walk the promenades in the evening when the whole town comes out, and watch the fishing boats return to M'diq harbour. Grilled fish and seafood are the local specialities. Outside the summer season, the beaches are wide and quiet, perfect for a long walk along the water.",
          ],
        },
        {
          heading: "Tips for your visit",
          paragraphs: [
            "July and August are very busy, with many Moroccan families and visitors from abroad, so come early in the day to find space on the sand. Spring and early autumn are calmer and still mild. Even on the Mediterranean, watch the flags and avoid swimming when the sea is rough. Bring sun protection, as there is little shade on the beach. A day at the beach, or an afternoon ending with the evening promenade, is the usual way to enjoy them.",
          ],
        },
      ],
      faq: [
        {
          q: "When are Martil and M'diq beaches the busiest?",
          a: "In July and August, when families from all over Morocco and abroad spend their holidays on this coast. Outside summer, they are much quieter.",
        },
        {
          q: "Are Martil and M'diq good for families?",
          a: "Yes. The beaches are wide and sandy, and the sea is often calmer than on the Atlantic, but always keep an eye on children and on the flags.",
        },
      ],
    },
    fr: {
      name: "Plages de Martil et M'diq",
      title: "Plages de Martil et M'diq près de Tétouan : guide | AtlasTaxiTransfers",
      description: "Plages de Martil et M'diq près de Tétouan : sable méditerranéen, promenades en bord de mer et ports de pêche, avec nos conseils pour l'été. Réservez un taxi privé.",
      h1: "Les plages de Martil et M'diq",
      intro: "Martil et M'diq sont les stations méditerranéennes les plus proches de Tétouan, avec de longues plages de sable, des promenades en bord de mer et une ambiance de vacances en été. C'est là que les habitants du Nord viennent se baigner.",
      sections: [
        {
          heading: "Le bord de mer de Tétouan",
          paragraphs: [
            "Martil fut longtemps le port de Tétouan, à l'embouchure de l'oued qui descend de la ville. C'est aujourd'hui une ville balnéaire avec une large plage et une promenade animée. Plus au nord, M'diq est un port de pêche devenu station, avec son port, sa plage et ses cafés. Le long de cette côte, souvent appelée Tamuda Bay, les plages se succèdent entre la mer et les collines du Rif.",
          ],
        },
        {
          heading: "Que faire ?",
          paragraphs: [
            "Baignez-vous dans les eaux en général plus calmes de la Méditerranée, flânez le soir sur les promenades quand toute la ville sort, et regardez les barques de pêche rentrer au port de M'diq. Poisson grillé et fruits de mer sont les spécialités locales. Hors saison, les plages sont vastes et tranquilles, parfaites pour une longue marche au bord de l'eau.",
          ],
        },
        {
          heading: "Conseils pour la visite",
          paragraphs: [
            "Juillet et août sont très fréquentés, avec de nombreuses familles marocaines et des visiteurs de l'étranger : arrivez tôt pour trouver de la place sur le sable. Le printemps et le début de l'automne sont plus calmes et encore doux. Même en Méditerranée, surveillez les drapeaux et évitez la baignade par mer agitée. Prévoyez une protection solaire, l'ombre est rare sur la plage. Une journée à la plage, ou un après-midi prolongé par la promenade du soir, c'est la formule habituelle.",
          ],
        },
      ],
      faq: [
        {
          q: "Quand les plages de Martil et M'diq sont-elles les plus fréquentées ?",
          a: "En juillet et en août, quand des familles de tout le Maroc et de l'étranger passent leurs vacances sur cette côte. Le reste de l'année, elles sont beaucoup plus calmes.",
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
      title: "Chefchaouen Blue Medina: Visit Guide and Tips | AtlasTaxiTransfers",
      description: "Chefchaouen blue medina: blue lanes, stairs and doors below the Rif, its history and tips for calm photos. Book a private taxi to Chefchaouen by WhatsApp.",
      h1: "The blue medina of Chefchaouen",
      intro: "Chefchaouen's medina is a small town of blue lanes, stairs and doorways set against the Rif mountains. It is one of the most photographed places in Morocco, and also a calm town where life moves slowly.",
      sections: [
        {
          heading: "A mountain town painted blue",
          paragraphs: [
            "Chefchaouen was founded in 1471 by Moulay Ali ben Rachid as a fortress in the mountains. It later welcomed Muslim and Jewish families from Andalusia, whose influence is seen in its whitewashed houses and tiled roofs. Why the town is painted blue has several explanations, and none is certain; what is sure is that residents keep repainting their walls, which gives the medina its famous colour.",
          ],
        },
        {
          heading: "What to see and do",
          paragraphs: [
            "Wander without a plan through the lanes, where every corner is a new shade of blue, with flower pots and painted doors. Outa el Hammam square is the heart of the town, with the red-walled kasbah and its garden, and the Great Mosque with its eight-sided minaret. Walk down to Ras el-Maa, the spring where the river comes down from the mountain, then climb to the Spanish Mosque on the hill for the view at sunset. Local goat cheese and woven blankets are typical souvenirs.",
          ],
        },
        {
          heading: "Tips for your visit",
          paragraphs: [
            "Come early in the morning for empty streets and soft light. The medina is all slopes and steps, so wear comfortable shoes. People live in these lanes: ask before photographing anyone, and do not sit on doorsteps for photos. The Great Mosque is for Muslims only. A full day lets you see the medina and the viewpoint, and many travellers stay a night to enjoy the evening calm.",
          ],
        },
      ],
      faq: [
        {
          q: "Why is Chefchaouen blue?",
          a: "There are several explanations and no single proven answer. What is certain is that residents regularly repaint their houses in blue, keeping the tradition alive.",
        },
        {
          q: "Is one day enough for Chefchaouen?",
          a: "A day is enough to see the medina, the main square and the sunset viewpoint. Staying a night lets you enjoy the empty lanes early in the morning.",
        },
      ],
    },
    fr: {
      name: "Médina bleue de Chefchaouen",
      title: "Chefchaouen, la médina bleue : visite et conseils | AtlasTaxiTransfers",
      description: "Chefchaouen, la médina bleue : ruelles, escaliers et portes bleus au pied du Rif, son histoire et nos conseils photo. Réservez un taxi privé par WhatsApp.",
      h1: "La médina bleue de Chefchaouen",
      intro: "La médina de Chefchaouen est une petite ville de ruelles, d'escaliers et de portes bleus adossée aux montagnes du Rif. C'est l'un des lieux les plus photographiés du Maroc, mais aussi une ville paisible où la vie prend son temps.",
      sections: [
        {
          heading: "Une ville de montagne peinte en bleu",
          paragraphs: [
            "Chefchaouen a été fondée en 1471 par Moulay Ali ben Rachid, comme forteresse dans la montagne. Elle a ensuite accueilli des familles musulmanes et juives venues d'Andalousie, dont l'influence se voit dans les maisons chaulées et les toits de tuiles. Plusieurs explications circulent sur l'origine du bleu, sans qu'aucune soit certaine ; ce qui est sûr, c'est que les habitants repeignent sans cesse leurs murs, ce qui donne à la médina sa couleur célèbre.",
          ],
        },
        {
          heading: "Que voir et que faire ?",
          paragraphs: [
            "Flânez au hasard des ruelles, où chaque recoin offre une nouvelle nuance de bleu, avec des pots de fleurs et des portes peintes. La place Outa el Hammam est le cœur de la ville, avec la kasbah aux murs rouges et son jardin, et la Grande Mosquée à son minaret octogonal. Descendez jusqu'à Ras el-Maa, la source où la rivière sort de la montagne, puis montez à la mosquée espagnole sur la colline pour le coucher du soleil. Le fromage de chèvre local et les couvertures tissées sont des souvenirs typiques.",
          ],
        },
        {
          heading: "Conseils pour la visite",
          paragraphs: [
            "Venez tôt le matin pour les rues vides et la lumière douce. La médina n'est que pentes et escaliers : chaussures confortables de rigueur. Les ruelles sont habitées : demandez avant de photographier quelqu'un et ne vous asseyez pas sur les seuils pour les photos. La Grande Mosquée est réservée aux musulmans. Une journée permet de voir la médina et le belvédère, et beaucoup de voyageurs restent une nuit pour profiter du calme du soir.",
          ],
        },
      ],
      faq: [
        {
          q: "Pourquoi Chefchaouen est-elle bleue ?",
          a: "Il existe plusieurs explications, sans réponse unique prouvée. Ce qui est certain, c'est que les habitants repeignent régulièrement leurs maisons en bleu et font vivre la tradition.",
        },
        {
          q: "Une journée suffit-elle pour Chefchaouen ?",
          a: "Une journée suffit pour la médina, la place principale et le belvédère du coucher du soleil. Rester une nuit permet de profiter des ruelles vides au petit matin.",
        },
      ],
    },
  },
  "akchour-waterfalls": {
    en: {
      name: "Akchour waterfalls",
      title: "Akchour Waterfalls, Chefchaouen: Hiking Guide | AtlasTaxiTransfers",
      description: "Akchour waterfalls near Chefchaouen: river trails, natural pools and the natural bridge in Talassemtane National Park. Book a private taxi to Akchour by WhatsApp.",
      h1: "The Akchour waterfalls in the Rif",
      intro: "The Akchour waterfalls lie in a green valley of the Rif mountains, inside Talassemtane National Park, near Chefchaouen. Trails follow a clear river through gorges to waterfalls, turquoise pools and a spectacular natural rock bridge.",
      sections: [
        {
          heading: "A river in a national park",
          paragraphs: [
            "Talassemtane National Park protects a mountain area of limestone peaks, forests and gorges. At Akchour, the river has carved its way through the rock, creating a series of cascades and pools. The site has become a favourite outing for Moroccan families and hikers, and it keeps a wild feel once you leave the start of the trails.",
          ],
        },
        {
          heading: "What to see and do",
          paragraphs: [
            "From the village, one trail follows the river upstream to a first set of waterfalls and pools, and then to a larger waterfall further up the valley. Another path climbs to the natural bridge, a great arch of rock over the gorge, often called God's Bridge. Along the way, simple cafés set up near the water. In warm weather, many people dip their feet or swim in the pools.",
          ],
        },
        {
          heading: "Tips for your visit",
          paragraphs: [
            "Wear walking shoes with good grip: the trails cross rocks and sometimes the river itself. Bring water, a snack and a hat. The waterfalls are at their strongest in spring after the winter rains and much weaker in late summer. Avoid the gorge during heavy rain, when the river can rise quickly. Summer weekends are crowded, so go early. Plan a full day, or at least a long morning.",
          ],
        },
      ],
      faq: [
        {
          q: "Is the Akchour hike difficult?",
          a: "The trail to the first waterfalls is accessible to most walkers in decent shape. The paths to the upper waterfall and the natural bridge are longer and steeper, with rocky sections.",
        },
        {
          q: "Can you swim at Akchour?",
          a: "Yes, many people swim in the pools in summer. The water is cold and the rocks slippery, so enter carefully and never jump without checking the depth.",
        },
      ],
    },
    fr: {
      name: "Cascades d'Akchour",
      title: "Cascades d'Akchour, Chefchaouen : guide randonnée | AtlasTaxiTransfers",
      description: "Cascades d'Akchour près de Chefchaouen : sentiers le long de la rivière, vasques et pont naturel dans le parc de Talassemtane. Réservez un taxi privé par WhatsApp.",
      h1: "Les cascades d'Akchour dans le Rif",
      intro: "Les cascades d'Akchour se cachent dans une vallée verdoyante du Rif, dans le parc national de Talassemtane, près de Chefchaouen. Des sentiers suivent une rivière limpide à travers les gorges jusqu'à des cascades, des vasques turquoise et un spectaculaire pont de roche naturel.",
      sections: [
        {
          heading: "Une rivière dans un parc national",
          paragraphs: [
            "Le parc national de Talassemtane protège un massif de sommets calcaires, de forêts et de gorges. À Akchour, la rivière s'est frayé un chemin dans la roche, créant une succession de cascades et de bassins. Le site est devenu une sortie très prisée des familles marocaines et des randonneurs, et retrouve un caractère sauvage dès qu'on s'éloigne du départ des sentiers.",
          ],
        },
        {
          heading: "Que voir et que faire ?",
          paragraphs: [
            "Depuis le village, un sentier remonte la rivière jusqu'à de premières cascades et vasques, puis jusqu'à une cascade plus grande en amont. Un autre chemin grimpe vers le pont naturel, une grande arche de roche au-dessus de la gorge, souvent appelée le pont de Dieu. En chemin, de petits cafés s'installent au bord de l'eau. Quand il fait chaud, beaucoup de promeneurs se trempent les pieds ou se baignent dans les vasques.",
          ],
        },
        {
          heading: "Conseils pour la visite",
          paragraphs: [
            "Mettez des chaussures de marche qui accrochent : les sentiers passent sur des rochers et parfois dans la rivière. Emportez de l'eau, un en-cas et un chapeau. Les cascades sont à leur plus fort au printemps, après les pluies d'hiver, et bien plus faibles en fin d'été. Évitez les gorges par fortes pluies, quand la rivière peut monter vite. Le week-end en été, il y a foule : partez tôt. Prévoyez une journée entière, ou au moins une longue matinée.",
          ],
        },
      ],
      faq: [
        {
          q: "La randonnée d'Akchour est-elle difficile ?",
          a: "Le sentier jusqu'aux premières cascades est accessible à la plupart des marcheurs en forme. Les chemins vers la grande cascade et le pont naturel sont plus longs et plus raides, avec des passages rocheux.",
        },
        {
          q: "Peut-on se baigner à Akchour ?",
          a: "Oui, beaucoup de gens se baignent dans les vasques en été. L'eau est froide et les rochers glissants : entrez prudemment et ne sautez jamais sans vérifier la profondeur.",
        },
      ],
    },
  },
  "essaouira-skala": {
    en: {
      name: "Skala ramparts of Essaouira",
      title: "Skala of Essaouira: Ramparts, Cannons and Views | AtlasTaxiTransfers",
      description: "Skala of Essaouira: the sea walls and old cannons above the waves, Game of Thrones scenery and sunset tips. Book a private taxi to Essaouira by WhatsApp.",
      h1: "The Skala ramparts of Essaouira",
      intro: "The Skala is the great sea bastion of Essaouira, a long terrace of stone lined with old cannons, with Atlantic waves crashing against the rocks below. It is the most iconic view of the town, and the best place to watch the sun go down.",
      sections: [
        {
          heading: "A fortified port on the Atlantic",
          paragraphs: [
            "In the 18th century, Sultan Mohammed ben Abdallah ordered the construction of a new fortified port here, then called Mogador, to develop trade with the world. Its walls and bastions were designed by a French engineer, Théodore Cornut, mixing military architecture of the time with Moroccan tradition. The medina of Essaouira is listed as a UNESCO World Heritage site, and its ramparts appeared in the Game of Thrones series.",
          ],
        },
        {
          heading: "What to see",
          paragraphs: [
            "Walk along the Skala de la Ville, the bastion on the town side, past the row of bronze cannons pointing to the sea, and look over the rocky coast and the islands offshore. Under the ramparts, in the old vaults, woodworkers carve and polish thuya wood, a local speciality with a strong scent. On the harbour side, the Skala du Port, another bastion, overlooks the fishing boats and the bay.",
          ],
        },
        {
          heading: "Tips for your visit",
          paragraphs: [
            "Essaouira is windy for much of the year, so bring a jacket or a scarf, even on sunny days. The end of the day is the magic moment, when the low sun turns the walls golden. Watch your step near the edge, as the stones can be uneven. The ramparts take little time to see, but most visitors spend a day in Essaouira, between the Skala, the medina and the port.",
          ],
        },
      ],
      faq: [
        {
          q: "Was Game of Thrones filmed in Essaouira?",
          a: "Yes, scenes of the series were filmed in Essaouira, and its ramparts by the sea are easy to recognise for fans.",
        },
        {
          q: "When is the best time to visit the Skala?",
          a: "Late afternoon and sunset, when the light is warm and the views over the ocean are at their best. Mornings are calmer if you prefer fewer people.",
        },
      ],
    },
    fr: {
      name: "Remparts de la Skala d'Essaouira",
      title: "Skala d'Essaouira : remparts, canons et points de vue | AtlasTaxiTransfers",
      description: "Skala d'Essaouira : les remparts et leurs vieux canons au-dessus des vagues, décor de Game of Thrones et nos conseils pour le coucher du soleil. Réservez un taxi privé.",
      h1: "Les remparts de la Skala d'Essaouira",
      intro: "La Skala est le grand bastion d'Essaouira face à la mer, une longue terrasse de pierre bordée de vieux canons, avec les vagues de l'Atlantique qui se brisent sur les rochers en contrebas. C'est la vue la plus emblématique de la ville, et le meilleur endroit pour admirer le coucher du soleil.",
      sections: [
        {
          heading: "Un port fortifié sur l'Atlantique",
          paragraphs: [
            "Au XVIIIe siècle, le sultan Mohammed ben Abdallah fait construire ici un nouveau port fortifié, alors appelé Mogador, pour développer le commerce avec le monde. Ses remparts et bastions sont dessinés par un ingénieur français, Théodore Cornut, qui mêle l'architecture militaire de l'époque à la tradition marocaine. La médina d'Essaouira est inscrite au patrimoine mondial de l'UNESCO, et ses remparts ont servi de décor à la série Game of Thrones.",
          ],
        },
        {
          heading: "Que voir ?",
          paragraphs: [
            "Parcourez la Skala de la Ville, le bastion côté ville, le long de la rangée de canons de bronze pointés vers la mer, avec la vue sur la côte rocheuse et les îles au large. Sous les remparts, dans les anciennes voûtes, des artisans sculptent et polissent le thuya, un bois local au parfum puissant. Côté port, la Skala du Port, un autre bastion, domine les barques de pêche et la baie.",
          ],
        },
        {
          heading: "Conseils pour la visite",
          paragraphs: [
            "Essaouira est ventée une bonne partie de l'année : prenez une veste ou une écharpe, même par grand soleil. La fin de journée est le moment magique, quand le soleil bas dore les murs. Attention en bordure, les pierres peuvent être inégales. Les remparts se voient vite, mais la plupart des visiteurs passent une journée à Essaouira, entre la Skala, la médina et le port.",
          ],
        },
      ],
      faq: [
        {
          q: "Game of Thrones a-t-il été tourné à Essaouira ?",
          a: "Oui, des scènes de la série ont été tournées à Essaouira, et les fans reconnaissent facilement ses remparts face à la mer.",
        },
        {
          q: "Quel est le meilleur moment pour visiter la Skala ?",
          a: "La fin d'après-midi et le coucher du soleil, quand la lumière est chaude et la vue sur l'océan magnifique. Le matin est plus calme si vous préférez éviter la foule.",
        },
      ],
    },
  },
  "essaouira-port": {
    en: {
      name: "Essaouira fishing port",
      title: "Essaouira Fishing Port: Blue Boats and Fresh Fish | AtlasTaxiTransfers",
      description: "Essaouira fishing port: blue boats, seagulls, boat builders and fish grilled by the quay, with tips for the best moment. Book a private taxi to Essaouira by WhatsApp.",
      h1: "The fishing port of Essaouira",
      intro: "Essaouira's fishing port is a working harbour at the edge of the medina, crowded with blue wooden boats and circled by seagulls. It is one of the liveliest and most photogenic places in town, and the place to taste fish just out of the sea.",
      sections: [
        {
          heading: "A port that still works",
          paragraphs: [
            "Essaouira was built as a port, and fishing has remained at the heart of its life. Every day, fishermen bring back sardines, sea bream, crabs and many other species, sold right on the quay to traders, restaurant owners and families. In the boatyard, carpenters still build and repair wooden boats by hand, a rare sight today.",
          ],
        },
        {
          heading: "What to see and do",
          paragraphs: [
            "Walk along the quay among the nets and the stacked boats, watch the catch being unloaded and sold, and stop at the boatyard to see the hulls taking shape. Near the port entrance, simple grill stalls let you choose your fish and have it cooked on the spot. Climb the Skala du Port, the bastion overlooking the harbour, for a view over the boats, the medina walls and the bay.",
          ],
        },
        {
          heading: "Tips for your visit",
          paragraphs: [
            "The port is most lively in the morning and early afternoon, when boats come back and the fish is sold. Agree on the price of a grilled fish meal before ordering. The quay can be wet and slippery, so wear closed shoes. Keep an eye on your food: the seagulls are bold. A walk of a morning or an afternoon is plenty, easily combined with the Skala and the medina.",
          ],
        },
      ],
      faq: [
        {
          q: "When is the Essaouira port most lively?",
          a: "In the morning and early afternoon, when the fishing boats return and the catch is unloaded and sold on the quay.",
        },
        {
          q: "Can you eat fresh fish at the port?",
          a: "Yes, grill stalls near the port cook fish and seafood you choose yourself. Check what is included and agree on the price before they start cooking.",
        },
      ],
    },
    fr: {
      name: "Port de pêche d'Essaouira",
      title: "Port de pêche d'Essaouira : barques bleues et poisson | AtlasTaxiTransfers",
      description: "Port de pêche d'Essaouira : barques bleues, mouettes, chantier naval et poisson grillé sur le quai, avec nos conseils pour le meilleur moment. Réservez un taxi privé.",
      h1: "Le port de pêche d'Essaouira",
      intro: "Le port de pêche d'Essaouira est un port bien vivant au pied de la médina, rempli de barques en bois bleues et survolé par les mouettes. C'est l'un des lieux les plus animés et photogéniques de la ville, et l'endroit idéal pour goûter un poisson tout juste sorti de l'eau.",
      sections: [
        {
          heading: "Un port toujours en activité",
          paragraphs: [
            "Essaouira a été construite comme un port, et la pêche est restée au cœur de sa vie. Chaque jour, les pêcheurs rapportent sardines, dorades, crabes et bien d'autres espèces, vendus directement sur le quai aux commerçants, aux restaurateurs et aux familles. Dans le chantier naval, des charpentiers construisent et réparent encore des bateaux en bois à la main, un spectacle devenu rare.",
          ],
        },
        {
          heading: "Que voir et que faire ?",
          paragraphs: [
            "Promenez-vous sur le quai entre les filets et les barques empilées, regardez la pêche être débarquée et vendue, et arrêtez-vous au chantier naval pour voir les coques prendre forme. Près de l'entrée du port, de simples stands de grillades vous laissent choisir votre poisson et le font cuire sur place. Montez sur la Skala du Port, le bastion qui domine le port, pour la vue sur les bateaux, les remparts et la baie.",
          ],
        },
        {
          heading: "Conseils pour la visite",
          paragraphs: [
            "Le port est le plus animé le matin et en début d'après-midi, au retour des bateaux et pendant la vente du poisson. Mettez-vous d'accord sur le prix du repas de poisson grillé avant de commander. Le quai peut être mouillé et glissant : préférez des chaussures fermées. Surveillez votre assiette, les mouettes sont audacieuses. Une matinée ou un après-midi suffit largement, à combiner avec la Skala et la médina.",
          ],
        },
      ],
      faq: [
        {
          q: "Quand le port d'Essaouira est-il le plus animé ?",
          a: "Le matin et en début d'après-midi, quand les barques rentrent et que la pêche est débarquée et vendue sur le quai.",
        },
        {
          q: "Peut-on manger du poisson frais au port ?",
          a: "Oui, des stands de grillades près du port cuisent le poisson et les fruits de mer que vous choisissez. Vérifiez ce qui est compris et convenez du prix avant la cuisson.",
        },
      ],
    },
  },
  "portuguese-cistern": {
    en: {
      name: "Portuguese cistern of El Jadida",
      title: "Portuguese Cistern, El Jadida: Visit Guide | AtlasTaxiTransfers",
      description: "Portuguese cistern of El Jadida: an underground hall of columns mirrored in water, where Orson Welles filmed Othello. Book a private taxi to El Jadida by WhatsApp.",
      h1: "The Portuguese cistern of El Jadida",
      intro: "Hidden inside the walls of the old Portuguese city of Mazagan, in El Jadida, the cistern is a vaulted underground hall where columns and arches are reflected in a thin layer of water. A single opening in the ceiling lets in a beam of light, creating an almost magical atmosphere.",
      sections: [
        {
          heading: "A Portuguese hall under the city",
          paragraphs: [
            "The Portuguese built the fortified city of Mazagan in the 16th century, and this underground hall became its water reserve. After the city was abandoned and later resettled, the cistern was forgotten, then rediscovered in the early 20th century. It is part of the Portuguese City of Mazagan, listed as a UNESCO World Heritage site. In the 1950s, Orson Welles filmed scenes of his Othello here, drawn by the play of light and reflections.",
          ],
        },
        {
          heading: "What to see",
          paragraphs: [
            "Step into the hall and let your eyes adjust to the half-light. Rows of stone columns support Gothic-style vaults, and the shallow water on the floor mirrors them perfectly. Stand near the edge to see the beam of light falling from the round opening in the ceiling. After the cistern, walk through the lanes of the old city and up onto the ramparts.",
          ],
        },
        {
          heading: "Tips for your visit",
          paragraphs: [
            "Come when the sun is high for the strongest beam of light through the ceiling, ideally at a calm moment to enjoy the reflections without a crowd. Speak softly: the hall echoes, and silence is part of the experience. The visit is short, so most people combine it with the ramparts and the Portuguese city in a morning or an afternoon.",
          ],
        },
      ],
      faq: [
        {
          q: "Which film was shot in the Portuguese cistern?",
          a: "Orson Welles filmed scenes of his adaptation of Othello in the cistern, using its columns and reflections as a setting.",
        },
        {
          q: "Is the Portuguese cistern worth visiting?",
          a: "Yes. The visit is short, but the reflections and the light make it one of the most striking monuments of the Atlantic coast, and it sits in the heart of the old Portuguese city.",
        },
      ],
    },
    fr: {
      name: "Citerne portugaise d'El Jadida",
      title: "Citerne portugaise d'El Jadida : guide de visite | AtlasTaxiTransfers",
      description: "Citerne portugaise d'El Jadida : une salle souterraine de colonnes reflétées dans l'eau, où Orson Welles a tourné Othello. Réservez un taxi privé par WhatsApp.",
      h1: "La citerne portugaise d'El Jadida",
      intro: "Cachée dans les remparts de l'ancienne cité portugaise de Mazagan, à El Jadida, la citerne est une salle souterraine voûtée dont les colonnes et les arcs se reflètent dans une fine couche d'eau. Une unique ouverture dans le plafond laisse entrer un rayon de lumière, pour une atmosphère presque magique.",
      sections: [
        {
          heading: "Une salle portugaise sous la ville",
          paragraphs: [
            "Les Portugais bâtissent la cité fortifiée de Mazagan au XVIe siècle, et cette salle souterraine devient sa réserve d'eau. Après l'abandon de la ville puis son repeuplement, la citerne tombe dans l'oubli, avant d'être redécouverte au début du XXe siècle. Elle fait partie de la cité portugaise de Mazagan, inscrite au patrimoine mondial de l'UNESCO. Dans les années 1950, Orson Welles y tourne des scènes de son Othello, séduit par les jeux de lumière et de reflets.",
          ],
        },
        {
          heading: "Que voir ?",
          paragraphs: [
            "Entrez dans la salle et laissez vos yeux s'habituer à la pénombre. Des rangées de colonnes de pierre portent des voûtes de style gothique, que l'eau peu profonde du sol reflète à la perfection. Placez-vous au bord pour voir le rayon de lumière tomber de l'ouverture ronde du plafond. Après la citerne, flânez dans les ruelles de la vieille ville et montez sur les remparts.",
          ],
        },
        {
          heading: "Conseils pour la visite",
          paragraphs: [
            "Venez quand le soleil est haut pour le plus beau rayon de lumière, idéalement à un moment calme pour profiter des reflets sans la foule. Parlez doucement : la salle résonne, et le silence fait partie de l'expérience. La visite est courte ; la plupart des voyageurs la combinent avec les remparts et la cité portugaise sur une matinée ou un après-midi.",
          ],
        },
      ],
      faq: [
        {
          q: "Quel film a été tourné dans la citerne portugaise ?",
          a: "Orson Welles y a tourné des scènes de son adaptation d'Othello, en se servant des colonnes et des reflets comme décor.",
        },
        {
          q: "La citerne portugaise vaut-elle la visite ?",
          a: "Oui. La visite est courte, mais les reflets et la lumière en font l'un des monuments les plus saisissants de la côte atlantique, au cœur de la vieille cité portugaise.",
        },
      ],
    },
  },
  "mazagan-ramparts": {
    en: {
      name: "Ramparts of Mazagan",
      title: "Mazagan Ramparts, El Jadida: Portuguese City Guide | AtlasTaxiTransfers",
      description: "Ramparts of Mazagan in El Jadida: walk the walls and bastions of the Portuguese city above the sea, with its history and tips. Book a private taxi by WhatsApp.",
      h1: "The ramparts of Mazagan, the Portuguese city of El Jadida",
      intro: "The ramparts of Mazagan enclose the old Portuguese city of El Jadida, a fortress set on the Atlantic shore. Walking along its walls and bastions, with the sea on one side and the lanes of the old town on the other, is the best way to discover it.",
      sections: [
        {
          heading: "A Portuguese fortress on the Atlantic",
          paragraphs: [
            "The Portuguese settled here in the early 16th century and built a star-shaped fortress, Mazagan, one of their strongholds on the Moroccan coast. They held it until 1769, then left. The town was resettled in the 19th century and took the name El Jadida, 'the new one'. Its fortifications are a remarkable example of military architecture of the Renaissance, and the Portuguese City of Mazagan is a UNESCO World Heritage site.",
          ],
        },
        {
          heading: "What to see",
          paragraphs: [
            "Climb up onto the walls and follow the walkway between the bastions, with views over the port, the beaches and the rooftops of the old town. Look for the sea gate that once let boats come right up to the city. Inside the walls, wander the quiet lanes, see the old Portuguese church and visit the famous underground cistern, a few steps away.",
          ],
        },
        {
          heading: "Tips for your visit",
          paragraphs: [
            "Late afternoon is the best moment on the walls, with a soft light over the ocean and the sunset. The walkway is exposed to sun and wind, so bring a hat or a layer depending on the season. Watch your step near the edges, where there are few railings. A morning or an afternoon is enough for the ramparts, the cistern and the lanes, with time left for the beach.",
          ],
        },
      ],
      faq: [
        {
          q: "Why is El Jadida also called Mazagan?",
          a: "Mazagan was the name of the Portuguese fortress. After the Portuguese left and the town was resettled, it became El Jadida, meaning 'the new one'.",
        },
        {
          q: "Can you walk on the ramparts of Mazagan?",
          a: "Yes, parts of the walls can be walked on, with views over the sea and the old city. Be careful near the edges, as protection is limited.",
        },
      ],
    },
    fr: {
      name: "Remparts de Mazagan",
      title: "Remparts de Mazagan, El Jadida : la cité portugaise | AtlasTaxiTransfers",
      description: "Remparts de Mazagan à El Jadida : faites le tour des murailles et bastions de la cité portugaise au-dessus de la mer, histoire et conseils. Réservez un taxi privé.",
      h1: "Les remparts de Mazagan, la cité portugaise d'El Jadida",
      intro: "Les remparts de Mazagan entourent l'ancienne cité portugaise d'El Jadida, une forteresse posée au bord de l'Atlantique. Marcher le long de ses murailles et de ses bastions, avec la mer d'un côté et les ruelles de la vieille ville de l'autre, est la meilleure façon de la découvrir.",
      sections: [
        {
          heading: "Une forteresse portugaise sur l'Atlantique",
          paragraphs: [
            "Les Portugais s'installent ici au début du XVIe siècle et bâtissent une forteresse en étoile, Mazagan, l'une de leurs places fortes sur la côte marocaine. Ils la conservent jusqu'en 1769, puis la quittent. La ville est repeuplée au XIXe siècle et prend le nom d'El Jadida, « la nouvelle ». Ses fortifications sont un remarquable exemple d'architecture militaire de la Renaissance, et la cité portugaise de Mazagan est inscrite au patrimoine mondial de l'UNESCO.",
          ],
        },
        {
          heading: "Que voir ?",
          paragraphs: [
            "Montez sur les remparts et suivez le chemin de ronde entre les bastions, avec la vue sur le port, les plages et les toits de la vieille ville. Repérez la porte de la mer, par laquelle les bateaux pouvaient autrefois accoster au pied de la cité. À l'intérieur des murs, flânez dans les ruelles tranquilles, voyez l'ancienne église portugaise et visitez la célèbre citerne souterraine, à deux pas.",
          ],
        },
        {
          heading: "Conseils pour la visite",
          paragraphs: [
            "La fin d'après-midi est le meilleur moment sur les remparts, avec une lumière douce sur l'océan et le coucher du soleil. Le chemin de ronde est exposé au soleil et au vent : chapeau ou petite laine selon la saison. Attention en bordure, les garde-corps sont rares. Une matinée ou un après-midi suffit pour les remparts, la citerne et les ruelles, avec du temps pour la plage.",
          ],
        },
      ],
      faq: [
        {
          q: "Pourquoi El Jadida s'appelle-t-elle aussi Mazagan ?",
          a: "Mazagan était le nom de la forteresse portugaise. Après le départ des Portugais et le repeuplement de la ville, elle est devenue El Jadida, « la nouvelle ».",
        },
        {
          q: "Peut-on marcher sur les remparts de Mazagan ?",
          a: "Oui, une partie des remparts se parcourt à pied, avec la vue sur la mer et la vieille ville. Prudence en bordure, les protections sont limitées.",
        },
      ],
    },
  },
  "agadir-oufella": {
    en: {
      name: "Agadir Oufella",
      title: "Agadir Oufella: Kasbah Hill and Viewpoint Guide | AtlasTaxiTransfers",
      description: "Agadir Oufella: the hill of the old kasbah above the bay, its history, the 1960 earthquake and the best view over Agadir. Book a private taxi to the top by WhatsApp.",
      h1: "Agadir Oufella, the kasbah hill above the bay",
      intro: "Agadir Oufella is the hill that rises above the port and the bay of Agadir, crowned by the walls of the old kasbah. From the top, the whole city, the long beach and the ocean spread out below you: it is the best viewpoint in Agadir.",
      sections: [
        {
          heading: "The old kasbah and the earthquake",
          paragraphs: [
            "The kasbah was built in the 16th century under the Saadian dynasty to watch over the bay and the coast. A small fortified town grew inside its walls over the centuries. In 1960 a violent earthquake destroyed Agadir, and the kasbah was largely ruined, with many victims. The city was rebuilt further south, while the hill kept its walls and became a place of memory. On its slope, large Arabic letters read 'God, Country, King', the national motto.",
          ],
        },
        {
          heading: "What to see",
          paragraphs: [
            "Walk along the restored walls and through the entrance gate, then follow the edge of the hill for the panorama: the port and its fishing boats on one side, the marina, the beach and the modern city on the other, and the Atlantic all around. The hill can be reached by road or by cable car, which offers its own views on the way up.",
          ],
        },
        {
          heading: "Tips for your visit",
          paragraphs: [
            "The end of the day is the favourite moment, when the sun sets over the ocean and the city lights come on. The top is windy and there is little shade, so bring a layer in the evening and a hat by day. Remember that the hill is linked to the memory of the earthquake, and behave respectfully. Plan a relaxed stop in the late afternoon, ideally ending with the sunset.",
          ],
        },
      ],
      faq: [
        {
          q: "What happened to the kasbah of Agadir Oufella?",
          a: "It was largely destroyed by the earthquake of 1960, which devastated Agadir. Its walls have since been restored, and the hill is now a viewpoint and a place of memory.",
        },
        {
          q: "How do you get to the top of Agadir Oufella?",
          a: "By road, which a private taxi can take right up to the top, or by the cable car that climbs the hill from below.",
        },
      ],
    },
    fr: {
      name: "Agadir Oufella",
      title: "Agadir Oufella : la colline de la kasbah et sa vue | AtlasTaxiTransfers",
      description: "Agadir Oufella : la colline de l'ancienne kasbah au-dessus de la baie, son histoire, le séisme de 1960 et la plus belle vue sur Agadir. Réservez un taxi privé.",
      h1: "Agadir Oufella, la colline de la kasbah au-dessus de la baie",
      intro: "Agadir Oufella est la colline qui domine le port et la baie d'Agadir, couronnée par les remparts de l'ancienne kasbah. Du sommet, toute la ville, la longue plage et l'océan s'étendent à vos pieds : c'est le plus beau point de vue d'Agadir.",
      sections: [
        {
          heading: "L'ancienne kasbah et le séisme",
          paragraphs: [
            "La kasbah a été construite au XVIe siècle sous la dynastie saadienne pour surveiller la baie et la côte. Une petite ville fortifiée s'est développée à l'intérieur de ses murs au fil des siècles. En 1960, un violent tremblement de terre détruit Agadir, et la kasbah est en grande partie ruinée, avec de nombreuses victimes. La ville est reconstruite plus au sud, tandis que la colline garde ses remparts et devient un lieu de mémoire. Sur son flanc, de grandes lettres arabes affichent « Dieu, la Patrie, le Roi », la devise nationale.",
          ],
        },
        {
          heading: "Que voir ?",
          paragraphs: [
            "Longez les remparts restaurés et franchissez la porte d'entrée, puis suivez le bord de la colline pour le panorama : le port et ses bateaux de pêche d'un côté, la marina, la plage et la ville moderne de l'autre, et l'Atlantique tout autour. On accède au sommet par la route ou en téléphérique, qui offre lui aussi de belles vues pendant la montée.",
          ],
        },
        {
          heading: "Conseils pour la visite",
          paragraphs: [
            "La fin de journée est le moment préféré, quand le soleil se couche sur l'océan et que les lumières de la ville s'allument. Le sommet est venté et peu ombragé : une petite laine le soir, un chapeau en journée. N'oubliez pas que la colline est liée à la mémoire du séisme, et restez respectueux. Prévoyez une halte tranquille en fin d'après-midi, idéalement jusqu'au coucher du soleil.",
          ],
        },
      ],
      faq: [
        {
          q: "Qu'est-il arrivé à la kasbah d'Agadir Oufella ?",
          a: "Elle a été en grande partie détruite par le tremblement de terre de 1960, qui a ravagé Agadir. Ses remparts ont depuis été restaurés, et la colline est aujourd'hui un belvédère et un lieu de mémoire.",
        },
        {
          q: "Comment monter à Agadir Oufella ?",
          a: "Par la route, qu'un taxi privé peut emprunter jusqu'au sommet, ou en téléphérique depuis le bas de la colline.",
        },
      ],
    },
  },
  "crocoparc": {
    en: {
      name: "Crocoparc Agadir",
      title: "Crocoparc Agadir: Crocodile Park Visit Guide | AtlasTaxiTransfers",
      description: "Crocoparc Agadir: Nile crocodiles among gardens of cactus and exotic plants, a favourite with families, plus visit tips. Book a private taxi to Crocoparc by WhatsApp.",
      h1: "Crocoparc, the crocodile park near Agadir",
      intro: "Crocoparc is a park just outside Agadir where Nile crocodiles live in pools and enclosures surrounded by lush gardens. It is one of the most popular family outings in the Agadir area, and a green, shady change from the beach.",
      sections: [
        {
          heading: "Crocodiles and gardens",
          paragraphs: [
            "The park was designed both as a home for a large group of Nile crocodiles and as a botanical garden. Paths lead between ponds, cactus gardens, palms and colourful exotic plants from different continents. Information panels explain the life of the crocodiles, an ancient animal once present in parts of North Africa, and the plants of the gardens.",
          ],
        },
        {
          heading: "What to see",
          paragraphs: [
            "Watch the crocodiles basking in the sun on the banks or gliding silently through the water, from viewing points and bridges designed for safe observation. Children love spotting the biggest ones. Then take your time in the gardens, among giant cactus, succulents and flowering plants, with shaded corners to rest.",
          ],
        },
        {
          heading: "Tips for your visit",
          paragraphs: [
            "Crocodiles are often more active when it is warm, but the middle of a summer day can be hot for visitors, so a morning or late afternoon visit is a good compromise. Bring a hat, sunscreen and water. Comfortable shoes are useful for the paths. Most families spend a morning or an afternoon here, which makes it an easy half-day outing from Agadir or Taghazout.",
          ],
        },
      ],
      faq: [
        {
          q: "Is Crocoparc good for children?",
          a: "Yes, it is one of the favourite family outings around Agadir. Children enjoy the crocodiles, and the gardens offer space to walk and rest.",
        },
        {
          q: "Is it safe to see the crocodiles up close?",
          a: "Yes, the crocodiles are watched from viewing points, bridges and barriers designed for safe observation. Just follow the park's instructions and keep children close.",
        },
      ],
    },
    fr: {
      name: "Crocoparc Agadir",
      title: "Crocoparc Agadir : le parc aux crocodiles en famille | AtlasTaxiTransfers",
      description: "Crocoparc Agadir : des crocodiles du Nil au milieu de jardins de cactus et de plantes exotiques, une sortie en famille, et nos conseils. Réservez un taxi privé.",
      h1: "Crocoparc, le parc aux crocodiles près d'Agadir",
      intro: "Crocoparc est un parc aux portes d'Agadir où des crocodiles du Nil vivent dans des bassins et des enclos entourés de jardins luxuriants. C'est l'une des sorties en famille les plus appréciées de la région, et un changement de décor vert et ombragé après la plage.",
      sections: [
        {
          heading: "Des crocodiles et des jardins",
          paragraphs: [
            "Le parc a été conçu à la fois comme un lieu de vie pour un grand groupe de crocodiles du Nil et comme un jardin botanique. Les allées passent entre des bassins, des jardins de cactus, des palmiers et des plantes exotiques colorées venues de plusieurs continents. Des panneaux expliquent la vie des crocodiles, un animal très ancien autrefois présent dans certaines régions d'Afrique du Nord, ainsi que les plantes des jardins.",
          ],
        },
        {
          heading: "Que voir ?",
          paragraphs: [
            "Observez les crocodiles qui se chauffent au soleil sur les berges ou glissent en silence dans l'eau, depuis des points de vue et des passerelles prévus pour une observation en toute sécurité. Les enfants adorent repérer les plus gros. Prenez ensuite le temps de flâner dans les jardins, entre cactus géants, plantes grasses et fleurs, avec des coins d'ombre pour se reposer.",
          ],
        },
        {
          heading: "Conseils pour la visite",
          paragraphs: [
            "Les crocodiles sont souvent plus actifs quand il fait chaud, mais le milieu de journée en été peut être éprouvant pour les visiteurs : le matin ou la fin d'après-midi sont un bon compromis. Prévoyez chapeau, crème solaire et eau, ainsi que des chaussures confortables pour les allées. La plupart des familles y passent une matinée ou un après-midi, une demi-journée facile depuis Agadir ou Taghazout.",
          ],
        },
      ],
      faq: [
        {
          q: "Crocoparc convient-il aux enfants ?",
          a: "Oui, c'est l'une des sorties préférées des familles autour d'Agadir. Les enfants adorent les crocodiles, et les jardins offrent de l'espace pour marcher et se reposer.",
        },
        {
          q: "Peut-on voir les crocodiles de près en toute sécurité ?",
          a: "Oui, on observe les crocodiles depuis des points de vue, des passerelles et des barrières prévus pour cela. Suivez simplement les consignes du parc et gardez les enfants près de vous.",
        },
      ],
    },
  },
  "anchor-point": {
    en: {
      name: "Anchor Point",
      title: "Anchor Point, Taghazout: Surf Spot Guide | AtlasTaxiTransfers",
      description: "Anchor Point in Taghazout: the famous right-hand point break for experienced surfers, its season, its rules and where to watch. Book a private taxi by WhatsApp.",
      h1: "Anchor Point, Taghazout's legendary wave",
      intro: "Anchor Point is the most famous surf spot in Morocco, a right-hand point break that peels along a rocky point at the north end of Taghazout. On a good swell, long walls of water roll down the point while surfers and spectators gather on the cliff above.",
      sections: [
        {
          heading: "A wave that made Taghazout famous",
          paragraphs: [
            "Surfers from abroad began coming to Taghazout in the 1960s and 1970s, and Anchor Point quickly became the reference wave of the coast. Its long, powerful rides helped turn a small fishing village into a surf destination known around the world. Today it hosts local surfers, visiting travellers and, on some occasions, surf competitions.",
          ],
        },
        {
          heading: "Surfing or watching",
          paragraphs: [
            "The wave breaks over rocks and is reserved for experienced surfers who are comfortable in powerful conditions and with paddling out from a rocky shore. If that is not you, the show from the cliff is just as memorable: sit on the rocks or a terrace and watch the surfers take off one after the other. Beginners will find gentler waves at the beaches of Taghazout and Tamraght, with many surf schools.",
          ],
        },
        {
          heading: "Tips for your visit",
          paragraphs: [
            "The best season is roughly from autumn to spring, when Atlantic swells reach the coast; in summer the point is often flat. Wear booties if you surf, as the rocks and sea urchins can hurt. Respect priority rules and the local surfers in the water. For spectators, late afternoon light is beautiful, and the cliff can be windy. Surfers often spend a full morning here; watching takes a relaxed moment.",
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
      ],
    },
    fr: {
      name: "Anchor Point",
      title: "Anchor Point, Taghazout : guide du spot de surf | AtlasTaxiTransfers",
      description: "Anchor Point à Taghazout : la célèbre vague de pointe pour surfeurs confirmés, sa saison, ses règles et où la regarder. Réservez un taxi privé par WhatsApp.",
      h1: "Anchor Point, la vague mythique de Taghazout",
      intro: "Anchor Point est le spot de surf le plus célèbre du Maroc, une vague de pointe qui déroule vers la droite le long d'une avancée rocheuse, au nord de Taghazout. Par bonne houle, de longs murs d'eau défilent le long de la pointe sous les yeux des surfeurs et des spectateurs réunis sur la falaise.",
      sections: [
        {
          heading: "La vague qui a fait connaître Taghazout",
          paragraphs: [
            "Les surfeurs étrangers commencent à venir à Taghazout dans les années 1960 et 1970, et Anchor Point devient vite la vague de référence de la côte. Ses longues vagues puissantes ont aidé à transformer un petit village de pêcheurs en destination de surf connue dans le monde entier. Elle accueille aujourd'hui surfeurs locaux, voyageurs et, à certaines occasions, des compétitions.",
          ],
        },
        {
          heading: "Surfer ou regarder",
          paragraphs: [
            "La vague casse sur des rochers et se réserve aux surfeurs confirmés, à l'aise dans des conditions puissantes et pour ramer depuis une côte rocheuse. Si ce n'est pas votre cas, le spectacle depuis la falaise est tout aussi mémorable : installez-vous sur les rochers ou en terrasse et regardez les surfeurs s'élancer les uns après les autres. Les débutants trouveront des vagues plus douces sur les plages de Taghazout et Tamraght, avec de nombreuses écoles.",
          ],
        },
        {
          heading: "Conseils pour la visite",
          paragraphs: [
            "La meilleure saison va en gros de l'automne au printemps, quand les houles de l'Atlantique arrivent sur la côte ; en été, la pointe est souvent plate. Portez des chaussons si vous surfez : rochers et oursins ne pardonnent pas. Respectez les priorités et les surfeurs locaux à l'eau. Pour les spectateurs, la lumière de fin d'après-midi est superbe, et la falaise peut être ventée. Les surfeurs y passent souvent toute la matinée ; pour regarder, un moment tranquille suffit.",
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
      ],
    },
  },
  "paradise-valley": {
    en: {
      name: "Paradise Valley",
      title: "Paradise Valley near Agadir: Pools and Palm Gorge | AtlasTaxiTransfers",
      description: "Paradise Valley near Agadir and Taghazout: a palm-lined gorge with natural pools in the hills, with tips on season and safety. Book a private taxi by WhatsApp.",
      h1: "Paradise Valley, the palm gorge above the coast",
      intro: "Paradise Valley is a gorge in the foothills of the Atlas, inland from Agadir and Taghazout, where a river runs between palm trees and red rock walls into a string of natural pools. It is a popular escape from the coast for a day of walking and swimming.",
      sections: [
        {
          heading: "A green gorge in the mountains",
          paragraphs: [
            "The valley follows a river that has carved its way through the rock of the mountains above the coast. Palms, oleanders and small fields grow along the water, in contrast with the dry slopes around. Berber villages dot the area, and the road that climbs through it is a beautiful drive in itself. The name was given by travellers charmed by the pools and the greenery.",
          ],
        },
        {
          heading: "What to see and do",
          paragraphs: [
            "From the road, a path leads down into the gorge and along the river to the main pools, where green water lies between smooth rocks. People swim, sunbathe on the rocks and relax at the simple cafés set up along the path. You can walk further up or down the valley for quieter spots among the palms.",
          ],
        },
        {
          heading: "Tips for your visit",
          paragraphs: [
            "The pools are fullest in spring and after rainy winters; in late summer or after dry years, the water level can be low. Wear sturdy shoes for the rocky path and bring water and sun protection. Some visitors jump from the rocks: check the depth first and be careful, as accidents happen. Weekends are busier, so weekdays are calmer. Most people spend a day or a long afternoon here.",
          ],
        },
      ],
      faq: [
        {
          q: "Can you swim in Paradise Valley?",
          a: "Yes, the natural pools are popular for swimming when there is enough water. The rocks can be slippery, and you should never jump without checking the depth.",
        },
        {
          q: "When is the best time to visit Paradise Valley?",
          a: "Spring is ideal, with full pools and mild weather. In late summer or after a dry winter, the water level can be much lower.",
        },
      ],
    },
    fr: {
      name: "Paradise Valley",
      title: "Paradise Valley près d'Agadir : gorge et vasques | AtlasTaxiTransfers",
      description: "Paradise Valley près d'Agadir et Taghazout : une gorge bordée de palmiers et ses vasques naturelles, avec nos conseils saison et sécurité. Réservez un taxi privé.",
      h1: "Paradise Valley, la gorge aux palmiers au-dessus de la côte",
      intro: "Paradise Valley est une gorge des contreforts de l'Atlas, à l'intérieur des terres depuis Agadir et Taghazout, où une rivière coule entre palmiers et parois de roche rouge jusqu'à une série de vasques naturelles. C'est une échappée très appréciée loin de la côte, pour une journée de marche et de baignade.",
      sections: [
        {
          heading: "Une gorge verte dans la montagne",
          paragraphs: [
            "La vallée suit une rivière qui s'est creusé un passage dans la roche des montagnes dominant la côte. Palmiers, lauriers-roses et petits champs poussent le long de l'eau, en contraste avec les pentes arides alentour. Des villages berbères parsèment la région, et la route qui la traverse est déjà une belle balade. Le nom lui a été donné par des voyageurs séduits par ses vasques et sa verdure.",
          ],
        },
        {
          heading: "Que voir et que faire ?",
          paragraphs: [
            "Depuis la route, un sentier descend dans la gorge et longe la rivière jusqu'aux principales vasques, où l'eau verte repose entre des rochers polis. On s'y baigne, on lézarde sur les rochers et on se détend dans les petits cafés installés le long du chemin. En remontant ou en descendant la vallée, on trouve des coins plus tranquilles sous les palmiers.",
          ],
        },
        {
          heading: "Conseils pour la visite",
          paragraphs: [
            "Les vasques sont les plus remplies au printemps et après les hivers pluvieux ; en fin d'été ou les années sèches, le niveau de l'eau peut être bas. Mettez de bonnes chaussures pour le sentier rocheux et emportez eau et protection solaire. Certains sautent depuis les rochers : vérifiez d'abord la profondeur et restez prudent, les accidents arrivent. Le week-end est plus fréquenté que la semaine. La plupart des visiteurs y passent une journée ou un long après-midi.",
          ],
        },
      ],
      faq: [
        {
          q: "Peut-on se baigner à Paradise Valley ?",
          a: "Oui, les vasques naturelles sont très prisées pour la baignade quand il y a assez d'eau. Les rochers peuvent être glissants, et il ne faut jamais sauter sans vérifier la profondeur.",
        },
        {
          q: "Quelle est la meilleure période pour Paradise Valley ?",
          a: "Le printemps est idéal, avec des vasques bien remplies et un temps doux. En fin d'été ou après un hiver sec, le niveau de l'eau peut être nettement plus bas.",
        },
      ],
    },
  },
  "imsouane-bay": {
    en: {
      name: "The Bay of Imsouane",
      title: "Imsouane Bay: Surf Guide to Morocco's Long Wave | AtlasTaxiTransfers",
      description: "Imsouane Bay: a long, gentle right-hand wave for longboards and improving surfers, with season tips and village life. Book a private taxi to Imsouane by WhatsApp.",
      h1: "The Bay of Imsouane, a wave for long rides",
      intro: "The Bay is the wave that made Imsouane famous: a gentle right-hander that rolls along the curve of the bay for a very long ride. It draws longboarders and surfers who want to progress, in a small fishing village with a quiet, friendly atmosphere.",
      sections: [
        {
          heading: "A fishing village on the surf map",
          paragraphs: [
            "Imsouane sits on a stretch of coast between Agadir and Essaouira, where a headland shelters a wide bay. The Atlantic swell bends around the point and unrolls slowly along the bay, creating one of the longest waves in Morocco. For a long time only fishermen and a few travelling surfers knew it; today surf schools and small guesthouses welcome visitors while the village keeps its simple rhythm.",
          ],
        },
        {
          heading: "Surfing the Bay",
          paragraphs: [
            "The wave is soft and forgiving, ideal for longboards, beginners who already stand up and intermediates working on their turns. On good days you can ride it for an exceptionally long time, then walk back along the sand to paddle out again. Surf schools offer lessons and board rental. Non-surfers can sit on the beach or the cliff and watch the lines of riders gliding past.",
          ],
        },
        {
          heading: "Tips for your visit",
          paragraphs: [
            "The wave works best with a solid Atlantic swell, more frequent from autumn to spring. The bay can be crowded on good days, so share the waves and respect priority. Bring sun protection and, outside summer, a wetsuit, as the ocean stays cool. Surfers often stay several days; for a first look, a full day lets you surf or watch and enjoy the sunset from the cliffs.",
          ],
        },
      ],
      faq: [
        {
          q: "Is Imsouane good for beginners?",
          a: "Yes, the Bay is one of the best waves in Morocco to progress, thanks to its soft, slow shape. Complete beginners usually start with a lesson from a local surf school.",
        },
        {
          q: "Do I need my own surfboard in Imsouane?",
          a: "No. Surf schools and shops in the village rent boards and wetsuits, so you can travel light and choose your gear on the spot.",
        },
      ],
    },
    fr: {
      name: "La Baie d'Imsouane",
      title: "La Baie d'Imsouane : surfer la longue vague du Maroc | AtlasTaxiTransfers",
      description: "La Baie d'Imsouane : une longue vague douce vers la droite, idéale en longboard et pour progresser, avec nos conseils de saison. Réservez un taxi privé par WhatsApp.",
      h1: "La Baie d'Imsouane, une vague pour de longs rides",
      intro: "La Baie est la vague qui a rendu Imsouane célèbre : une vague douce vers la droite qui déroule le long de la courbe de la baie sur une très longue distance. Elle attire les longboarders et les surfeurs qui veulent progresser, dans un petit village de pêcheurs calme et accueillant.",
      sections: [
        {
          heading: "Un village de pêcheurs sur la carte du surf",
          paragraphs: [
            "Imsouane se trouve sur la côte entre Agadir et Essaouira, là où un promontoire abrite une large baie. La houle de l'Atlantique contourne la pointe et se déroule lentement le long de la baie, créant l'une des plus longues vagues du Maroc. Longtemps, seuls les pêcheurs et quelques surfeurs voyageurs la connaissaient ; aujourd'hui, écoles de surf et petites maisons d'hôtes accueillent les visiteurs, et le village garde son rythme simple.",
          ],
        },
        {
          heading: "Surfer la Baie",
          paragraphs: [
            "La vague est douce et indulgente, idéale en longboard, pour les débutants qui tiennent déjà debout et pour les surfeurs intermédiaires qui travaillent leurs virages. Les bons jours, on la surfe exceptionnellement longtemps, avant de remonter la plage à pied pour repartir. Les écoles proposent cours et location de planches. Les non-surfeurs peuvent s'installer sur la plage ou la falaise pour regarder défiler les surfeurs.",
          ],
        },
        {
          heading: "Conseils pour la visite",
          paragraphs: [
            "La vague fonctionne le mieux avec une bonne houle de l'Atlantique, plus fréquente de l'automne au printemps. Les bons jours, la baie peut être chargée : partagez les vagues et respectez les priorités. Prévoyez une protection solaire et, hors été, une combinaison, l'océan reste frais. Les surfeurs restent souvent plusieurs jours ; pour une première découverte, une journée permet de surfer ou de regarder, puis de profiter du coucher du soleil depuis les falaises.",
          ],
        },
      ],
      faq: [
        {
          q: "Imsouane convient-il aux débutants ?",
          a: "Oui, la Baie est l'une des meilleures vagues du Maroc pour progresser, grâce à sa forme douce et lente. Les vrais débutants commencent en général par un cours avec une école locale.",
        },
        {
          q: "Faut-il apporter sa planche à Imsouane ?",
          a: "Non. Les écoles et boutiques de surf du village louent planches et combinaisons : vous pouvez voyager léger et choisir votre matériel sur place.",
        },
      ],
    },
  },
  "imsouane-port": {
    en: {
      name: "Imsouane fishing port",
      title: "Imsouane Fishing Port: Boats, Fish and Village Life | AtlasTaxiTransfers",
      description: "Imsouane fishing port: blue boats coming in with the catch, fish grilled nearby and the everyday life of a surf village. Book a private taxi to Imsouane by WhatsApp.",
      h1: "The fishing port of Imsouane",
      intro: "Before it was a surf spot, Imsouane was a fishing village, and its small port is still the heart of daily life. Blue boats come in with the catch, fishermen mend their nets and the smell of grilled fish drifts over the harbour.",
      sections: [
        {
          heading: "The village's working heart",
          paragraphs: [
            "The port sits at the foot of the headland that shelters the bay. Fishing has fed the families of Imsouane for generations, and the small wooden boats still go out regularly, depending on the sea. The fish is sold on the spot to traders and to the cafés of the village, which is why seafood here is so fresh.",
          ],
        },
        {
          heading: "What to see and do",
          paragraphs: [
            "Watch the boats being pulled up and unloaded, the auction of the catch and the fishermen at work with their nets. Choose fish at the stalls and have it grilled at one of the simple eateries nearby, then eat with a view of the boats and the ocean. From the port, walk up to the cliffs for a view over the village, the Bay on one side and the Cathedral wave on the other.",
          ],
        },
        {
          heading: "Tips for your visit",
          paragraphs: [
            "The port is most lively when the boats return, often from the late morning, depending on the sea and the season. Ask before photographing the fishermen. The ground can be wet and slippery, so wear shoes with grip. Agree on the price of your grilled fish before cooking. A visit fits easily into a day in Imsouane, between surf, lunch and sunset.",
          ],
        },
      ],
      faq: [
        {
          q: "Can you buy and eat fresh fish at Imsouane port?",
          a: "Yes. Fish is sold right at the port, and eateries nearby will grill what you choose. Agree on the price before they start cooking.",
        },
        {
          q: "Is Imsouane worth visiting if I do not surf?",
          a: "Yes. The port, the cliffs, the fresh fish and the quiet atmosphere make it a lovely stop even without a board.",
        },
      ],
    },
    fr: {
      name: "Port de pêche d'Imsouane",
      title: "Port de pêche d'Imsouane : barques, poisson et village | AtlasTaxiTransfers",
      description: "Port de pêche d'Imsouane : barques bleues qui rentrent avec la pêche, poisson grillé à côté et vie quotidienne d'un village de surf. Réservez un taxi privé par WhatsApp.",
      h1: "Le port de pêche d'Imsouane",
      intro: "Avant d'être un spot de surf, Imsouane était un village de pêcheurs, et son petit port reste le cœur de la vie quotidienne. Les barques bleues rentrent avec la pêche, les pêcheurs raccommodent leurs filets et l'odeur du poisson grillé flotte sur le port.",
      sections: [
        {
          heading: "Le cœur actif du village",
          paragraphs: [
            "Le port se niche au pied du promontoire qui abrite la baie. La pêche fait vivre les familles d'Imsouane depuis des générations, et les petites barques en bois sortent toujours régulièrement, selon l'état de la mer. Le poisson est vendu sur place aux commerçants et aux cafés du village, d'où sa grande fraîcheur.",
          ],
        },
        {
          heading: "Que voir et que faire ?",
          paragraphs: [
            "Regardez les barques être hissées et déchargées, la criée et les pêcheurs au travail sur leurs filets. Choisissez votre poisson aux étals et faites-le griller dans l'une des gargotes voisines, à déguster face aux bateaux et à l'océan. Depuis le port, montez sur les falaises pour la vue sur le village, la Baie d'un côté et la vague de Cathedral de l'autre.",
          ],
        },
        {
          heading: "Conseils pour la visite",
          paragraphs: [
            "Le port est le plus animé au retour des barques, souvent à partir de la fin de matinée, selon la mer et la saison. Demandez avant de photographier les pêcheurs. Le sol peut être mouillé et glissant : chaussures qui accrochent conseillées. Convenez du prix du poisson grillé avant la cuisson. La visite s'intègre facilement dans une journée à Imsouane, entre surf, déjeuner et coucher du soleil.",
          ],
        },
      ],
      faq: [
        {
          q: "Peut-on acheter et manger du poisson frais au port d'Imsouane ?",
          a: "Oui. Le poisson est vendu directement au port, et les gargotes voisines grillent celui que vous choisissez. Convenez du prix avant la cuisson.",
        },
        {
          q: "Imsouane vaut-il le détour si l'on ne surfe pas ?",
          a: "Oui. Le port, les falaises, le poisson frais et l'ambiance paisible en font une très belle étape, même sans planche.",
        },
      ],
    },
  },
  "taroudant-ramparts": {
    en: {
      name: "Ramparts of Taroudant",
      title: "Taroudant Ramparts: Walls and Souks of Little Marrakech | AtlasTaxiTransfers",
      description: "Taroudant ramparts: ochre earthen walls that still circle the whole town, best seen by calèche at the end of the day, plus tips. Book a private taxi by WhatsApp.",
      h1: "The ramparts of Taroudant",
      intro: "Taroudant is one of the few Moroccan towns still entirely enclosed by its earthen walls. The ochre ramparts, punctuated by towers and gates, frame a market town that feels like a calmer, smaller Marrakech.",
      sections: [
        {
          heading: "A former Saadian capital",
          paragraphs: [
            "Taroudant lies in the fertile Souss valley, between the High Atlas and the Anti-Atlas. In the 16th century it served as a capital of the Saadian dynasty before they took Marrakech, and it grew rich on the trade of the region. Its walls of rammed earth have been rebuilt and maintained over the centuries, and they still circle the whole old town, with their bastions and monumental gates.",
          ],
        },
        {
          heading: "What to see and do",
          paragraphs: [
            "The classic way to see the walls is a ride around them in a calèche, a horse-drawn carriage, watching the ochre colour change as the sun goes down. You can also walk along parts of the walls and through the main gates. Inside, explore the two souks for silver jewellery, leather, spices and everyday goods, and the old kasbah quarter. Life here follows its own rhythm, with bicycles and few cars in the lanes.",
          ],
        },
        {
          heading: "Tips for your visit",
          paragraphs: [
            "Late afternoon is the best moment for the walls, when the light is warm and the heat has faded. Agree on the calèche ride with the driver before setting off. Summer days are very hot in the Souss, so plan your walks for the morning and evening. A day trip lets you see the ramparts and the souks; staying a night gives you the town at its calmest.",
          ],
        },
      ],
      faq: [
        {
          q: "Why is Taroudant called little Marrakech?",
          a: "Like Marrakech, it is an old walled town of ochre earthen ramparts, souks and gardens, but smaller, calmer and with far fewer tourists.",
        },
        {
          q: "Can you walk around the ramparts of Taroudant?",
          a: "Yes, you can walk along parts of the walls, but they are long, so many visitors take a calèche to go around them at the end of the day.",
        },
      ],
    },
    fr: {
      name: "Remparts de Taroudant",
      title: "Remparts de Taroudant : la petite Marrakech | AtlasTaxiTransfers",
      description: "Remparts de Taroudant : des murailles en terre ocre qui entourent toute la ville, à découvrir en calèche en fin de journée, et nos conseils. Réservez un taxi privé.",
      h1: "Les remparts de Taroudant",
      intro: "Taroudant est l'une des rares villes du Maroc encore entièrement entourées de leurs murailles en terre. Les remparts ocre, rythmés de tours et de portes, encadrent une ville de marchés qui ressemble à une Marrakech plus petite et plus paisible.",
      sections: [
        {
          heading: "Une ancienne capitale saadienne",
          paragraphs: [
            "Taroudant s'étend dans la fertile vallée du Souss, entre le Haut Atlas et l'Anti-Atlas. Au XVIe siècle, elle sert de capitale à la dynastie saadienne avant la prise de Marrakech, et s'enrichit du commerce de la région. Ses murailles en pisé ont été reconstruites et entretenues au fil des siècles, et elles entourent toujours toute la vieille ville, avec leurs bastions et leurs portes monumentales.",
          ],
        },
        {
          heading: "Que voir et que faire ?",
          paragraphs: [
            "La façon classique de découvrir les remparts, c'est d'en faire le tour en calèche, en regardant la couleur ocre changer à mesure que le soleil baisse. On peut aussi longer une partie des murs à pied et passer par les grandes portes. À l'intérieur, explorez les deux souks, pour les bijoux en argent, le cuir, les épices et la vie quotidienne, ainsi que l'ancien quartier de la kasbah. La ville vit à son rythme, avec des vélos et peu de voitures dans les ruelles.",
          ],
        },
        {
          heading: "Conseils pour la visite",
          paragraphs: [
            "La fin d'après-midi est le meilleur moment pour les remparts, quand la lumière est chaude et que la chaleur retombe. Mettez-vous d'accord avec le cocher avant de partir en calèche. L'été est très chaud dans le Souss : prévoyez vos balades le matin et le soir. Une journée permet de voir remparts et souks ; une nuit sur place vous offre la ville à son plus calme.",
          ],
        },
      ],
      faq: [
        {
          q: "Pourquoi Taroudant est-elle appelée la petite Marrakech ?",
          a: "Comme Marrakech, c'est une vieille ville fortifiée aux remparts de terre ocre, avec ses souks et ses jardins, mais plus petite, plus calme et bien moins touristique.",
        },
        {
          q: "Peut-on faire le tour des remparts de Taroudant à pied ?",
          a: "On peut longer une partie des murailles à pied, mais elles sont longues : beaucoup de visiteurs en font le tour en calèche en fin de journée.",
        },
      ],
    },
  },
  "tiout-oasis": {
    en: {
      name: "Tiout oasis",
      title: "Tiout Oasis near Taroudant: Palm Grove and Kasbah | AtlasTaxiTransfers",
      description: "Tiout oasis near Taroudant: a palm grove with an old kasbah below the Anti-Atlas, village life and tips for a calm visit. Book a private taxi to Tiout by WhatsApp.",
      h1: "The oasis of Tiout, below the Anti-Atlas",
      intro: "Tiout is a palm grove at the foot of the Anti-Atlas mountains, in the Taroudant region, overlooked by the ruins of an old kasbah. It offers a taste of oasis life, with its palms, gardens and irrigation channels, without travelling deep into the south.",
      sections: [
        {
          heading: "An oasis at the edge of the mountains",
          paragraphs: [
            "Water flowing from the mountains has allowed the people of Tiout to grow date palms, olive trees and small fields for generations, shared out through traditional irrigation channels. Above the village, the old earthen kasbah once watched over the oasis and the routes of the area. Today it is partly ruined, but it remains the best viewpoint over the palm grove.",
          ],
        },
        {
          heading: "What to see and do",
          paragraphs: [
            "Walk along the shady paths of the palm grove, between gardens and channels of running water, and watch the farmers at work. Climb up to the kasbah for the view over the sea of palms with the Anti-Atlas behind. The village itself is a quiet place of earthen houses, where daily life follows the rhythm of the seasons and the harvest.",
          ],
        },
        {
          heading: "Tips for your visit",
          paragraphs: [
            "Morning and late afternoon are the most pleasant moments, as the region is very hot in summer. Wear sturdy shoes for the climb to the kasbah and bring water. Remember that the gardens are private and worked by families: stay on the paths and ask before taking portraits. A morning or an afternoon is enough, and it pairs well with a day in Taroudant.",
          ],
        },
      ],
      faq: [
        {
          q: "What is there to do in Tiout?",
          a: "Walk in the palm grove, climb to the old kasbah for the view, and discover the quiet life of an oasis village at the foot of the Anti-Atlas.",
        },
        {
          q: "Can you visit Tiout and Taroudant on the same day?",
          a: "Yes, many visitors combine the two. Share your plan on WhatsApp when you book, and we confirm the vehicle and the price before the ride.",
        },
      ],
    },
    fr: {
      name: "Oasis de Tiout",
      title: "Oasis de Tiout près de Taroudant : palmeraie et kasbah | AtlasTaxiTransfers",
      description: "Oasis de Tiout près de Taroudant : une palmeraie et une ancienne kasbah au pied de l'Anti-Atlas, vie de village et conseils. Réservez un taxi privé par WhatsApp.",
      h1: "L'oasis de Tiout, au pied de l'Anti-Atlas",
      intro: "Tiout est une palmeraie au pied de l'Anti-Atlas, dans la région de Taroudant, dominée par les ruines d'une ancienne kasbah. Elle offre un avant-goût de la vie des oasis, avec ses palmiers, ses jardins et ses canaux d'irrigation, sans partir au fin fond du Sud.",
      sections: [
        {
          heading: "Une oasis au bord de la montagne",
          paragraphs: [
            "L'eau descendue des montagnes permet depuis des générations aux habitants de Tiout de cultiver palmiers dattiers, oliviers et petits champs, grâce à des canaux d'irrigation traditionnels. Au-dessus du village, l'ancienne kasbah en terre surveillait autrefois l'oasis et les chemins de la région. Elle est aujourd'hui en partie ruinée, mais reste le meilleur point de vue sur la palmeraie.",
          ],
        },
        {
          heading: "Que voir et que faire ?",
          paragraphs: [
            "Promenez-vous sur les sentiers ombragés de la palmeraie, entre jardins et canaux d'eau vive, et regardez les paysans au travail. Montez jusqu'à la kasbah pour la vue sur la mer de palmiers avec l'Anti-Atlas en toile de fond. Le village lui-même est un lieu paisible de maisons en terre, où la vie suit le rythme des saisons et des récoltes.",
          ],
        },
        {
          heading: "Conseils pour la visite",
          paragraphs: [
            "Le matin et la fin d'après-midi sont les moments les plus agréables, la région étant très chaude en été. Mettez de bonnes chaussures pour monter à la kasbah et emportez de l'eau. Les jardins sont privés et cultivés par des familles : restez sur les sentiers et demandez avant de photographier les gens. Une matinée ou un après-midi suffit, à combiner avec une journée à Taroudant.",
          ],
        },
      ],
      faq: [
        {
          q: "Que faire à Tiout ?",
          a: "Marcher dans la palmeraie, monter à l'ancienne kasbah pour la vue, et découvrir la vie tranquille d'un village d'oasis au pied de l'Anti-Atlas.",
        },
        {
          q: "Peut-on visiter Tiout et Taroudant dans la même journée ?",
          a: "Oui, beaucoup de visiteurs combinent les deux. Décrivez votre projet sur WhatsApp au moment de réserver : nous confirmons le véhicule et le prix avant la course.",
        },
      ],
    },
  },
  "safi-potters-hill": {
    en: {
      name: "Potters' hill of Safi",
      title: "Safi Potters' Hill: Ceramics Workshops Guide | AtlasTaxiTransfers",
      description: "Safi potters' hill: kilns and workshops where potters throw and paint by hand, the home of Safi ceramics, with tips for your visit. Book a private taxi by WhatsApp.",
      h1: "The potters' hill of Safi",
      intro: "Safi is known all over Morocco for its pottery, and the potters' hill is where it is made. On this slope just outside the medina walls, workshops and kilns stand side by side, and you can watch craftsmen shape and paint pieces by hand.",
      sections: [
        {
          heading: "A town of potters",
          paragraphs: [
            "Pottery has been made in Safi for centuries, thanks to the clay of the region and generations of skilled craftsmen. The town's glazed ceramics, often decorated in blues, greens and earthy tones, are sold across the country. The potters' hill gathers many family workshops, where the craft is handed down from master to apprentice. The National Ceramics Museum, in the old Kechla fortress above the medina, tells the story of this tradition.",
          ],
        },
        {
          heading: "What to see",
          paragraphs: [
            "Walk between the workshops and watch the whole process: clay being prepared, potters throwing bowls and tagines on the wheel, pieces drying in the sun, then painters adding patterns with fine brushes before glazing. Look out for the traditional kilns, with their domes and chimneys. Many workshops have a shop where you can buy directly from the makers.",
          ],
        },
        {
          heading: "Tips for your visit",
          paragraphs: [
            "Come in the morning, when workshops are busiest and the light is good for photos. Ask before photographing craftsmen at work, and take your time: most are happy to show their skill. Wear clothes that can handle a little clay dust. Pack fragile purchases carefully. A morning is usually enough, and you can add the ceramics museum and the seafront.",
          ],
        },
      ],
      faq: [
        {
          q: "Can you watch potters at work in Safi?",
          a: "Yes, the workshops on the potters' hill are working places, and visitors can watch the potters and painters as they work, usually asking before taking photos.",
        },
        {
          q: "What is special about Safi pottery?",
          a: "It is glazed ceramic made by hand from local clay, with painted decoration in a style recognised all over Morocco, from everyday tableware to decorative pieces.",
        },
      ],
    },
    fr: {
      name: "Colline des potiers de Safi",
      title: "Colline des potiers de Safi : ateliers de céramique | AtlasTaxiTransfers",
      description: "Colline des potiers de Safi : fours et ateliers où les potiers tournent et peignent à la main, berceau de la céramique de Safi, et nos conseils. Réservez un taxi privé.",
      h1: "La colline des potiers de Safi",
      intro: "Safi est connue dans tout le Maroc pour sa poterie, et c'est sur la colline des potiers qu'elle prend forme. Sur cette pente juste à l'extérieur des remparts de la médina, ateliers et fours se côtoient, et l'on regarde les artisans façonner et peindre les pièces à la main.",
      sections: [
        {
          heading: "Une ville de potiers",
          paragraphs: [
            "On fabrique de la poterie à Safi depuis des siècles, grâce à l'argile de la région et à des générations d'artisans habiles. Les céramiques émaillées de la ville, souvent décorées de bleus, de verts et de tons de terre, se vendent dans tout le pays. La colline des potiers réunit de nombreux ateliers familiaux, où le métier se transmet de maître à apprenti. Le Musée national de la céramique, dans l'ancienne forteresse de la Kechla au-dessus de la médina, raconte cette tradition.",
          ],
        },
        {
          heading: "Que voir ?",
          paragraphs: [
            "Promenez-vous entre les ateliers et suivez toutes les étapes : la préparation de l'argile, les potiers qui tournent bols et tajines, les pièces qui sèchent au soleil, puis les peintres qui tracent les motifs au pinceau fin avant l'émaillage. Repérez les fours traditionnels, avec leurs coupoles et leurs cheminées. Beaucoup d'ateliers ont une boutique où l'on achète directement aux artisans.",
          ],
        },
        {
          heading: "Conseils pour la visite",
          paragraphs: [
            "Venez le matin, quand les ateliers sont les plus actifs et la lumière belle pour les photos. Demandez avant de photographier les artisans et prenez votre temps : la plupart aiment montrer leur savoir-faire. Prévoyez des vêtements qui ne craignent pas un peu de poussière d'argile, et emballez soigneusement vos achats fragiles. Une matinée suffit en général, avec le musée de la céramique et le front de mer en complément.",
          ],
        },
      ],
      faq: [
        {
          q: "Peut-on voir les potiers travailler à Safi ?",
          a: "Oui, les ateliers de la colline des potiers sont des lieux de travail où l'on peut regarder potiers et peintres à l'œuvre, en demandant avant de prendre des photos.",
        },
        {
          q: "Qu'a de particulier la poterie de Safi ?",
          a: "C'est une céramique émaillée faite main avec l'argile locale, aux décors peints dans un style reconnu dans tout le Maroc, de la vaisselle du quotidien aux pièces décoratives.",
        },
      ],
    },
  },
  "ksar-el-bahr": {
    en: {
      name: "Ksar el-Bahr",
      title: "Ksar el-Bahr, Safi: The Portuguese Sea Fort | AtlasTaxiTransfers",
      description: "Ksar el-Bahr in Safi: the 16th-century Portuguese sea fort above the waves, its history and the best views from the seafront. Book a private taxi to Safi by WhatsApp.",
      h1: "Ksar el-Bahr, the sea fort of Safi",
      intro: "Ksar el-Bahr, the 'castle of the sea', is a Portuguese fortress built on the rocks at the edge of Safi, with the Atlantic waves breaking at its feet. Its massive walls and towers are the most striking monument of the town's seafront.",
      sections: [
        {
          heading: "A Portuguese stronghold",
          paragraphs: [
            "In the early 16th century the Portuguese controlled Safi for several decades, as part of their chain of strongholds along the Moroccan coast. They built this fort to protect the port and the town from the sea. After their departure the fortress remained a landmark of Safi. Over time, the ocean has eaten away at the cliff beneath it, which has made its preservation a real challenge.",
          ],
        },
        {
          heading: "What to see",
          paragraphs: [
            "From the seafront and the edge of the medina, take in the thick stone walls, the round towers and the old cannons pointing at the ocean. The view is especially striking when waves crash against the rocks below. Nearby, the medina, the potters' hill and the National Ceramics Museum, in the Kechla fortress, complete a visit to the old town.",
          ],
        },
        {
          heading: "Tips for your visit",
          paragraphs: [
            "Access to the inside has been restricted at times because of erosion and restoration work, so most visitors admire it from the seafront; ask locally whether it is open. Late afternoon light on the stone is beautiful, and the sea is most dramatic on stormy days. Stay back from the edge when waves are big. The fort itself takes little time, so combine it with the potters' hill in a morning or an afternoon.",
          ],
        },
      ],
      faq: [
        {
          q: "Can you go inside Ksar el-Bahr?",
          a: "Access has been restricted at times for safety and restoration, because the sea has damaged the rocks below. The fort can always be seen from the seafront.",
        },
        {
          q: "Who built Ksar el-Bahr?",
          a: "The Portuguese built it in the 16th century, when they held Safi, to defend the port and the town.",
        },
      ],
    },
    fr: {
      name: "Ksar el-Bahr",
      title: "Ksar el-Bahr, Safi : le fort portugais sur la mer | AtlasTaxiTransfers",
      description: "Ksar el-Bahr à Safi : le fort portugais du XVIe siècle au-dessus des vagues, son histoire et les plus belles vues depuis le front de mer. Réservez un taxi privé.",
      h1: "Ksar el-Bahr, le fort marin de Safi",
      intro: "Ksar el-Bahr, le « château de la mer », est une forteresse portugaise bâtie sur les rochers au bord de Safi, avec les vagues de l'Atlantique qui se brisent à ses pieds. Ses murs massifs et ses tours sont le monument le plus saisissant du front de mer.",
      sections: [
        {
          heading: "Une place forte portugaise",
          paragraphs: [
            "Au début du XVIe siècle, les Portugais contrôlent Safi pendant plusieurs décennies, dans le cadre de leur chaîne de places fortes sur la côte marocaine. Ils construisent ce fort pour protéger le port et la ville du côté de la mer. Après leur départ, la forteresse reste un repère de Safi. Avec le temps, l'océan a rongé la falaise qui la porte, ce qui fait de sa préservation un vrai défi.",
          ],
        },
        {
          heading: "Que voir ?",
          paragraphs: [
            "Depuis le front de mer et le bord de la médina, admirez les épais murs de pierre, les tours rondes et les vieux canons pointés vers l'océan. Le spectacle est particulièrement fort quand les vagues frappent les rochers. Tout près, la médina, la colline des potiers et le Musée national de la céramique, dans la forteresse de la Kechla, complètent la découverte de la vieille ville.",
          ],
        },
        {
          heading: "Conseils pour la visite",
          paragraphs: [
            "L'accès à l'intérieur a parfois été restreint à cause de l'érosion et des travaux de restauration : la plupart des visiteurs l'admirent depuis le front de mer ; renseignez-vous sur place. La lumière de fin d'après-midi sur la pierre est superbe, et la mer est la plus spectaculaire les jours de tempête. Restez à distance du bord quand les vagues sont fortes. Le fort se voit vite : combinez-le avec la colline des potiers sur une matinée ou un après-midi.",
          ],
        },
      ],
      faq: [
        {
          q: "Peut-on entrer dans Ksar el-Bahr ?",
          a: "L'accès a parfois été restreint pour des raisons de sécurité et de restauration, la mer ayant abîmé les rochers qui le portent. Le fort se voit toujours depuis le front de mer.",
        },
        {
          q: "Qui a construit Ksar el-Bahr ?",
          a: "Les Portugais l'ont construit au XVIe siècle, quand ils tenaient Safi, pour défendre le port et la ville.",
        },
      ],
    },
  },
  "al-hoceima-national-park": {
    en: {
      name: "Al Hoceima National Park",
      title: "Al Hoceima National Park: Cliffs, Coves and Sea | AtlasTaxiTransfers",
      description: "Al Hoceima National Park: wild cliffs, hidden coves and a protected Mediterranean sea for walks and boat trips, with tips. Book a private taxi to Al Hoceima by WhatsApp.",
      h1: "Al Hoceima National Park, the wild Mediterranean coast",
      intro: "Al Hoceima National Park protects a stretch of the Mediterranean coast west of Al Hoceima, where the Rif mountains plunge into the sea. Cliffs, hidden coves, clear water and small fishing villages make it one of the most beautiful natural areas of northern Morocco.",
      sections: [
        {
          heading: "Mountains meeting the sea",
          paragraphs: [
            "The park was created in 2004 to protect both the land and the sea: limestone cliffs, scrubland and forest on the hills, and a rich marine environment below. The steep coast is home to many seabirds, including the osprey, which nests on the cliffs. A few fishing villages and small beaches are tucked into the coves, reached by mountain tracks or by sea.",
          ],
        },
        {
          heading: "What to see and do",
          paragraphs: [
            "Hike the trails along the cliffs for wide views over the Mediterranean, or join a boat trip from the port of Al Hoceima to discover coves and rock formations only reachable by sea. In summer, swim and snorkel in the clear water of beaches such as Cala Iris. Inland, the hills of the park offer quiet walks among villages and terraced fields.",
          ],
        },
        {
          heading: "Tips for your visit",
          paragraphs: [
            "Late spring to early autumn is the best season for swimming and boat trips; spring is also ideal for hiking, with green hills and flowers. Tracks to some coves are rough, and services are few, so bring water, food and sun protection. Respect the protected area: take your rubbish with you and do not disturb the birds. Plan a full day to enjoy the park.",
          ],
        },
      ],
      faq: [
        {
          q: "Can you swim in Al Hoceima National Park?",
          a: "Yes, several coves and beaches in the park are lovely for swimming in summer. Some are remote with no supervision, so swim carefully and check the sea conditions.",
        },
        {
          q: "When is the best time to visit Al Hoceima National Park?",
          a: "Late spring to early autumn for the sea, and spring for hiking. In winter the trails are quieter but the weather is less predictable.",
        },
      ],
    },
    fr: {
      name: "Parc national d'Al Hoceima",
      title: "Parc national d'Al Hoceima : falaises et criques | AtlasTaxiTransfers",
      description: "Parc national d'Al Hoceima : falaises sauvages, criques cachées et mer protégée pour la randonnée et les sorties en bateau, avec nos conseils. Réservez un taxi privé.",
      h1: "Le parc national d'Al Hoceima, la Méditerranée sauvage",
      intro: "Le parc national d'Al Hoceima protège une portion de la côte méditerranéenne à l'ouest d'Al Hoceima, là où les montagnes du Rif plongent dans la mer. Falaises, criques cachées, eau limpide et petits villages de pêcheurs en font l'un des plus beaux espaces naturels du nord du Maroc.",
      sections: [
        {
          heading: "Quand la montagne rencontre la mer",
          paragraphs: [
            "Le parc a été créé en 2004 pour protéger à la fois la terre et la mer : falaises calcaires, maquis et forêts sur les collines, et un milieu marin très riche en contrebas. La côte escarpée accueille de nombreux oiseaux marins, dont le balbuzard pêcheur, qui niche sur les falaises. Quelques villages de pêcheurs et petites plages se nichent dans les criques, accessibles par des pistes de montagne ou par la mer.",
          ],
        },
        {
          heading: "Que voir et que faire ?",
          paragraphs: [
            "Parcourez les sentiers en bord de falaise pour de larges vues sur la Méditerranée, ou embarquez depuis le port d'Al Hoceima pour découvrir des criques et des formations rocheuses accessibles seulement par la mer. En été, baignez-vous et faites du snorkeling dans l'eau claire de plages comme Cala Iris. À l'intérieur des terres, les collines du parc offrent des balades paisibles entre villages et champs en terrasses.",
          ],
        },
        {
          heading: "Conseils pour la visite",
          paragraphs: [
            "De la fin du printemps au début de l'automne, c'est la meilleure saison pour la baignade et les sorties en bateau ; le printemps est aussi idéal pour la randonnée, avec les collines vertes et fleuries. Les pistes vers certaines criques sont difficiles et les services rares : emportez eau, nourriture et protection solaire. Respectez l'espace protégé : remportez vos déchets et ne dérangez pas les oiseaux. Prévoyez une journée entière.",
          ],
        },
      ],
      faq: [
        {
          q: "Peut-on se baigner dans le parc national d'Al Hoceima ?",
          a: "Oui, plusieurs criques et plages du parc sont superbes pour la baignade en été. Certaines sont isolées et non surveillées : baignez-vous prudemment et vérifiez l'état de la mer.",
        },
        {
          q: "Quelle est la meilleure période pour le parc national d'Al Hoceima ?",
          a: "De la fin du printemps au début de l'automne pour la mer, et le printemps pour la randonnée. En hiver, les sentiers sont plus calmes mais la météo plus incertaine.",
        },
      ],
    },
  },
  "quemado-beach": {
    en: {
      name: "Quemado beach",
      title: "Quemado Beach, Al Hoceima: Town Beach Guide | AtlasTaxiTransfers",
      description: "Quemado beach in Al Hoceima: the town beach in a small cove below the centre, with clear Mediterranean water and summer tips. Book a private taxi by WhatsApp.",
      h1: "Quemado beach, the cove of Al Hoceima",
      intro: "Quemado is the town beach of Al Hoceima, a small cove tucked below the centre and framed by rocky headlands. Its clear Mediterranean water and its position right in town make it the favourite place for a swim in Al Hoceima.",
      sections: [
        {
          heading: "A beach in the heart of town",
          paragraphs: [
            "Al Hoceima grew in the 20th century around its bay, during the Spanish period in northern Morocco, and Quemado has always been its beach. The cove is sheltered by cliffs and headlands, which often keeps the water calm and clear. From the viewpoints above, you look down over the beach, the port and the bay with the Rif mountains behind.",
          ],
        },
        {
          heading: "What to do",
          paragraphs: [
            "Swim and snorkel in the clear water, rent a sunbed in summer or simply watch the life of the beach from a terrace above. Boats leave from the nearby port for trips along the coast and the national park. In the evening, walk up to the viewpoints over the bay for the sunset, then stroll through the centre.",
          ],
        },
        {
          heading: "Tips for your visit",
          paragraphs: [
            "In July and August the cove is very busy, especially with families on holiday, so come early in the morning to find a spot. Late spring and September are calmer and the sea is often still warm enough to swim. Bring sun protection, as shade on the sand is limited, and watch the flags. A morning or an afternoon at the beach is the classic plan.",
          ],
        },
      ],
      faq: [
        {
          q: "Is Quemado beach good for swimming?",
          a: "Yes. The cove is sheltered and the water is usually clear and calm, which makes it pleasant for swimming and snorkelling. Watch the flags on windy days.",
        },
        {
          q: "When is Quemado beach the busiest?",
          a: "In July and August, when many families spend their holidays in Al Hoceima. Early morning is the calmest moment in high season.",
        },
      ],
    },
    fr: {
      name: "Plage de Quemado",
      title: "Plage de Quemado, Al Hoceima : la crique de la ville | AtlasTaxiTransfers",
      description: "Plage de Quemado à Al Hoceima : la plage de la ville dans une petite crique sous le centre, eau méditerranéenne limpide et conseils pour l'été. Réservez un taxi privé.",
      h1: "La plage de Quemado, la crique d'Al Hoceima",
      intro: "Quemado est la plage de la ville d'Al Hoceima, une petite crique nichée sous le centre et encadrée de promontoires rocheux. Son eau méditerranéenne limpide et sa situation en pleine ville en font l'endroit préféré pour se baigner à Al Hoceima.",
      sections: [
        {
          heading: "Une plage au cœur de la ville",
          paragraphs: [
            "Al Hoceima s'est développée au XXe siècle autour de sa baie, pendant la période espagnole dans le nord du Maroc, et Quemado a toujours été sa plage. La crique est abritée par des falaises et des caps, ce qui garde souvent l'eau calme et transparente. Depuis les belvédères au-dessus, on domine la plage, le port et la baie avec les montagnes du Rif en arrière-plan.",
          ],
        },
        {
          heading: "Que faire ?",
          paragraphs: [
            "Baignez-vous et faites du snorkeling dans l'eau claire, louez un transat en été ou regardez simplement la vie de la plage depuis une terrasse. Des bateaux partent du port voisin pour longer la côte et le parc national. Le soir, montez aux belvédères sur la baie pour le coucher du soleil, puis flânez dans le centre.",
          ],
        },
        {
          heading: "Conseils pour la visite",
          paragraphs: [
            "En juillet et en août, la crique est très fréquentée, notamment par les familles en vacances : arrivez tôt le matin pour trouver une place. La fin du printemps et septembre sont plus calmes, et la mer est souvent encore assez chaude pour se baigner. Prévoyez une protection solaire, l'ombre est rare sur le sable, et surveillez les drapeaux. Une matinée ou un après-midi à la plage, c'est le programme classique.",
          ],
        },
      ],
      faq: [
        {
          q: "La plage de Quemado est-elle agréable pour se baigner ?",
          a: "Oui. La crique est abritée et l'eau généralement claire et calme, parfaite pour la baignade et le snorkeling. Surveillez les drapeaux les jours de vent.",
        },
        {
          q: "Quand la plage de Quemado est-elle la plus fréquentée ?",
          a: "En juillet et en août, quand de nombreuses familles passent leurs vacances à Al Hoceima. En haute saison, le petit matin est le moment le plus calme.",
        },
      ],
    },
  },
  "saidia-beach": {
    en: {
      name: "Saidia beach and marina",
      title: "Saidia Beach and Marina: Mediterranean Guide | AtlasTaxiTransfers",
      description: "Saidia beach and marina: a long stretch of fine Mediterranean sand, the marina and the seafront promenade, with summer tips. Book a private taxi to Saidia by WhatsApp.",
      h1: "Saidia beach and marina, the blue pearl of the east",
      intro: "Saidia, in the far north-east of Morocco, is known for its long beach of fine sand along the Mediterranean. Nicknamed the 'blue pearl', it combines a classic seaside town, a modern marina and a seafront promenade that comes alive on summer evenings.",
      sections: [
        {
          heading: "A seaside town in the far east",
          paragraphs: [
            "Saidia lies close to the mouth of the Moulouya river, at the eastern end of Morocco's Mediterranean coast. For decades it was a quiet holiday town for families from the Oriental region, centred on its beach. More recently, a large resort area and a marina were built west of the old town, adding a new seafront to the traditional one.",
          ],
        },
        {
          heading: "What to do",
          paragraphs: [
            "Spend the day on the beach, which stretches far along the coast, with gentle waves on calm days. Walk along the marina among the boats and terraces, or along the promenade in the evening when families come out to enjoy the cool air. Nature lovers can head to the nearby Moulouya river mouth, a reserve known for its birds.",
          ],
        },
        {
          heading: "Tips for your visit",
          paragraphs: [
            "July and August are the busiest months, with many Moroccan families and visitors from abroad; the rest of the year the town is very quiet. Late spring and September offer warm water and more space. Bring sun protection and watch the flags, as currents can appear when the wind picks up. A full day at the beach and an evening on the promenade is the classic way to enjoy Saidia.",
          ],
        },
      ],
      faq: [
        {
          q: "When is the best time to go to Saidia?",
          a: "From late spring to early autumn for swimming. July and August are lively but crowded, while June and September are calmer with warm sea water.",
        },
        {
          q: "Is Saidia beach good for children?",
          a: "Yes, the sandy beach slopes gently and the sea is often calm, which suits families. Keep an eye on children and on the flags, especially on windy days.",
        },
      ],
    },
    fr: {
      name: "Plage et marina de Saïdia",
      title: "Plage et marina de Saïdia : guide de la Méditerranée | AtlasTaxiTransfers",
      description: "Plage et marina de Saïdia : une longue étendue de sable fin méditerranéen, la marina et la promenade en bord de mer, avec nos conseils. Réservez un taxi privé.",
      h1: "La plage et la marina de Saïdia, la perle bleue de l'Est",
      intro: "Saïdia, à l'extrême nord-est du Maroc, est connue pour sa longue plage de sable fin sur la Méditerranée. Surnommée la « perle bleue », elle réunit une station balnéaire traditionnelle, une marina moderne et une promenade en bord de mer très animée les soirs d'été.",
      sections: [
        {
          heading: "Une station balnéaire à l'extrême est",
          paragraphs: [
            "Saïdia se trouve près de l'embouchure de la Moulouya, à l'extrémité est de la côte méditerranéenne du Maroc. Pendant des décennies, ce fut une ville de vacances tranquille pour les familles de l'Oriental, tournée vers sa plage. Plus récemment, un grand ensemble touristique et une marina ont été construits à l'ouest de la ville ancienne, ajoutant un nouveau front de mer au premier.",
          ],
        },
        {
          heading: "Que faire ?",
          paragraphs: [
            "Passez la journée sur la plage, qui s'étire loin le long de la côte, avec des vagues douces les jours calmes. Flânez à la marina entre les bateaux et les terrasses, ou sur la promenade le soir, quand les familles sortent profiter de la fraîcheur. Les amoureux de nature peuvent rejoindre l'embouchure de la Moulouya toute proche, une réserve connue pour ses oiseaux.",
          ],
        },
        {
          heading: "Conseils pour la visite",
          paragraphs: [
            "Juillet et août sont les mois les plus fréquentés, avec de nombreuses familles marocaines et des visiteurs de l'étranger ; le reste de l'année, la ville est très calme. La fin du printemps et septembre offrent une eau chaude et plus d'espace. Prévoyez une protection solaire et surveillez les drapeaux, des courants pouvant apparaître quand le vent se lève. Une journée à la plage et une soirée sur la promenade, c'est la façon classique de profiter de Saïdia.",
          ],
        },
      ],
      faq: [
        {
          q: "Quelle est la meilleure période pour aller à Saïdia ?",
          a: "De la fin du printemps au début de l'automne pour la baignade. Juillet et août sont animés mais bondés, tandis que juin et septembre sont plus calmes avec une mer chaude.",
        },
        {
          q: "La plage de Saïdia convient-elle aux enfants ?",
          a: "Oui, la plage de sable descend en pente douce et la mer est souvent calme, ce qui convient aux familles. Gardez un œil sur les enfants et sur les drapeaux, surtout les jours de vent.",
        },
      ],
    },
  },
  "moulouya-mouth": {
    en: {
      name: "Moulouya river mouth",
      title: "Moulouya River Mouth, Saidia: Birdwatching Guide | AtlasTaxiTransfers",
      description: "Moulouya river mouth near Saidia: a nature reserve of wetlands and dunes known for its birds, with tips for birdwatching. Book a private taxi to the reserve by WhatsApp.",
      h1: "The Moulouya river mouth, a haven for birds",
      intro: "Where the Moulouya, one of Morocco's great rivers, flows into the Mediterranean near Saidia, a protected area of wetlands, dunes and lagoons shelters a rich birdlife. It is a peaceful place for nature walks, only a short way from the busy beach.",
      sections: [
        {
          heading: "Where a great river meets the sea",
          paragraphs: [
            "The Moulouya rises in the Atlas mountains and crosses the east of the country before reaching the sea here. At its mouth, the meeting of fresh and salt water has created a mosaic of habitats: reed beds, marshes, sand dunes, riverbanks and beach. This variety makes it an important stop for birds, especially during the seasonal migrations along the coast.",
          ],
        },
        {
          heading: "What to see",
          paragraphs: [
            "Walk along the river and the dunes with binoculars to spot herons, egrets, waders and ducks in the marshes, and gulls and terns on the shore. Depending on the season, flamingos and other migrating birds may also stop here. The landscape itself, with the river winding into the sea and the dunes covered in plants, is worth the visit.",
          ],
        },
        {
          heading: "Tips for your visit",
          paragraphs: [
            "Early morning and late afternoon are the best moments to watch birds, with soft light and more activity. Spring and autumn, during migration, are the richest seasons. Bring binoculars, water, sun protection and closed shoes, as some ground can be muddy. Keep quiet and at a distance to avoid disturbing the birds. Plan a morning or an afternoon.",
          ],
        },
      ],
      faq: [
        {
          q: "What birds can you see at the Moulouya river mouth?",
          a: "Herons, egrets, waders, ducks, gulls and terns are common, and flamingos and other migrants can appear depending on the season.",
        },
        {
          q: "When is the best season for birdwatching at the Moulouya?",
          a: "Spring and autumn, during the migrations, bring the greatest variety. Early mornings are best at any time of year.",
        },
      ],
    },
    fr: {
      name: "Embouchure de la Moulouya",
      title: "Embouchure de la Moulouya, Saïdia : les oiseaux | AtlasTaxiTransfers",
      description: "Embouchure de la Moulouya près de Saïdia : une réserve naturelle de zones humides et de dunes connue pour ses oiseaux, avec nos conseils. Réservez un taxi privé.",
      h1: "L'embouchure de la Moulouya, un refuge pour les oiseaux",
      intro: "Là où la Moulouya, l'un des grands fleuves du Maroc, se jette dans la Méditerranée près de Saïdia, un espace protégé de zones humides, de dunes et de lagunes abrite une avifaune très riche. C'est un lieu paisible pour se promener dans la nature, à deux pas de la plage animée.",
      sections: [
        {
          heading: "Là où un grand fleuve rejoint la mer",
          paragraphs: [
            "La Moulouya prend sa source dans l'Atlas et traverse l'est du pays avant d'atteindre la mer ici. À son embouchure, la rencontre de l'eau douce et de l'eau salée a créé une mosaïque de milieux : roselières, marais, dunes, berges et plage. Cette diversité en fait une étape importante pour les oiseaux, surtout lors des migrations saisonnières le long de la côte.",
          ],
        },
        {
          heading: "Que voir ?",
          paragraphs: [
            "Longez le fleuve et les dunes, jumelles en main, pour repérer hérons, aigrettes, limicoles et canards dans les marais, ainsi que goélands et sternes sur le rivage. Selon la saison, des flamants roses et d'autres migrateurs peuvent aussi faire halte. Le paysage lui-même, avec le fleuve qui serpente jusqu'à la mer et les dunes couvertes de végétation, vaut la visite.",
          ],
        },
        {
          heading: "Conseils pour la visite",
          paragraphs: [
            "Le petit matin et la fin d'après-midi sont les meilleurs moments pour observer les oiseaux, avec une lumière douce et plus d'activité. Le printemps et l'automne, en pleine migration, sont les saisons les plus riches. Emportez jumelles, eau, protection solaire et chaussures fermées, certains terrains pouvant être boueux. Restez discret et à distance pour ne pas déranger les oiseaux. Prévoyez une matinée ou un après-midi.",
          ],
        },
      ],
      faq: [
        {
          q: "Quels oiseaux voit-on à l'embouchure de la Moulouya ?",
          a: "Hérons, aigrettes, limicoles, canards, goélands et sternes sont fréquents, et des flamants roses ou d'autres migrateurs peuvent apparaître selon la saison.",
        },
        {
          q: "Quelle est la meilleure saison pour observer les oiseaux à la Moulouya ?",
          a: "Le printemps et l'automne, pendant les migrations, offrent la plus grande diversité. Quelle que soit la saison, le petit matin est le meilleur moment.",
        },
      ],
    },
  },
  "dakhla-lagoon": {
    en: {
      name: "Dakhla lagoon",
      title: "Dakhla Lagoon: Kitesurfing and Nature Guide | AtlasTaxiTransfers",
      description: "Dakhla lagoon: flat water and steady wind for kitesurfing and windsurfing, calm spots for beginners, oysters and desert views. Book a private taxi in Dakhla by WhatsApp.",
      h1: "The lagoon of Dakhla, between desert and ocean",
      intro: "The lagoon of Dakhla is a huge bay of calm, turquoise water between the Dakhla peninsula and the desert. Steady wind and flat water have made it one of the world's great kitesurfing destinations, while its landscapes and birdlife attract those who simply want space and light.",
      sections: [
        {
          heading: "A lagoon at the edge of the Sahara",
          paragraphs: [
            "The Dakhla peninsula stretches into the Atlantic, enclosing a long, shallow lagoon on its inland side. Here the desert meets the water: sand dunes, salt flats and rocky shores frame the bay. The lagoon is also rich in marine life, which explains its oyster farms and the many birds that feed along its shores.",
          ],
        },
        {
          heading: "What to do",
          paragraphs: [
            "Kitesurfing and windsurfing are the stars, with schools offering lessons for all levels and wide areas of shallow, flat water where beginners can learn in good conditions. Experienced riders enjoy long sessions in the steady wind. Others come for boat trips to the White Dune or Dragon Island, walks along the shore, and fresh oysters tasted near the farms.",
          ],
        },
        {
          heading: "Tips for your visit",
          paragraphs: [
            "The wind blows for much of the year, which is what makes Dakhla so reliable for kiting. The sun is strong even when the breeze feels cool, so use high-protection sunscreen, sunglasses and a hat. The water stays fresh, so a wetsuit is useful. Watch the tides, which change the shape of the lagoon. Kiters often stay a week or more; for a first look, a full day is ideal.",
          ],
        },
      ],
      faq: [
        {
          q: "Is Dakhla lagoon good for learning to kitesurf?",
          a: "Yes. Its shallow, flat water and steady wind make it one of the best places to learn, with schools that offer lessons and equipment for beginners.",
        },
        {
          q: "Is it possible to visit the lagoon without kitesurfing?",
          a: "Of course. Boat trips, walks along the shore, birdwatching and oyster tasting make the lagoon worth a visit even if you never touch a kite.",
        },
      ],
    },
    fr: {
      name: "Lagune de Dakhla",
      title: "Lagune de Dakhla : kitesurf et nature | AtlasTaxiTransfers",
      description: "Lagune de Dakhla : eau plate et vent régulier pour le kitesurf et la planche à voile, zones calmes pour débutants, huîtres et désert. Réservez un taxi privé à Dakhla.",
      h1: "La lagune de Dakhla, entre désert et océan",
      intro: "La lagune de Dakhla est une immense baie d'eau calme et turquoise entre la presqu'île de Dakhla et le désert. Un vent régulier et une eau plate en ont fait l'une des grandes destinations mondiales du kitesurf, tandis que ses paysages et ses oiseaux attirent ceux qui cherchent simplement l'espace et la lumière.",
      sections: [
        {
          heading: "Une lagune aux portes du Sahara",
          paragraphs: [
            "La presqu'île de Dakhla s'avance dans l'Atlantique et referme, côté terre, une longue lagune peu profonde. Ici, le désert rencontre l'eau : dunes, étendues de sel et rivages rocheux encadrent la baie. La lagune est aussi riche en vie marine, d'où ses parcs à huîtres et les nombreux oiseaux qui se nourrissent sur ses rives.",
          ],
        },
        {
          heading: "Que faire ?",
          paragraphs: [
            "Le kitesurf et la planche à voile sont les vedettes, avec des écoles pour tous les niveaux et de vastes zones d'eau plate et peu profonde où les débutants apprennent dans de bonnes conditions. Les riders confirmés profitent de longues sessions dans un vent régulier. D'autres viennent pour les sorties en bateau vers la Dune blanche ou l'île du Dragon, les balades sur le rivage et les huîtres fraîches dégustées près des parcs.",
          ],
        },
        {
          heading: "Conseils pour la visite",
          paragraphs: [
            "Le vent souffle une grande partie de l'année, ce qui fait de Dakhla un spot de kite très fiable. Le soleil tape fort même quand la brise semble fraîche : crème solaire haute protection, lunettes et chapeau. L'eau reste fraîche, une combinaison est utile. Surveillez les marées, qui changent la forme de la lagune. Les kitesurfeurs restent souvent une semaine ou plus ; pour une première découverte, une journée entière est idéale.",
          ],
        },
      ],
      faq: [
        {
          q: "La lagune de Dakhla est-elle adaptée pour apprendre le kitesurf ?",
          a: "Oui. Son eau plate et peu profonde et son vent régulier en font l'un des meilleurs endroits pour apprendre, avec des écoles qui proposent cours et matériel pour débutants.",
        },
        {
          q: "Peut-on profiter de la lagune sans faire de kitesurf ?",
          a: "Bien sûr. Sorties en bateau, balades sur le rivage, observation des oiseaux et dégustation d'huîtres justifient la visite, même sans jamais toucher une aile.",
        },
      ],
    },
  },
  "white-dune-dakhla": {
    en: {
      name: "The White Dune of Dakhla",
      title: "White Dune, Dakhla: Visit Guide and Tide Tips | AtlasTaxiTransfers",
      description: "The White Dune of Dakhla: a bright sand dune in the lagoon, reached at low tide or by boat, with tips on tides and sun. Book a private taxi in Dakhla by WhatsApp.",
      h1: "The White Dune, a sand island in the lagoon of Dakhla",
      intro: "The White Dune is a bright, almost white sand dune rising from the turquoise water of the Dakhla lagoon. Depending on the tide it looks like an island or a sandbank joined to the shore, and it is one of the most photographed spots of the region.",
      sections: [
        {
          heading: "A dune shaped by tides and wind",
          paragraphs: [
            "In the lagoon of Dakhla, the wind and the tides constantly move the sand. The White Dune is one of the most striking results: a pale dune surrounded by shallow, clear water, whose shape changes slowly over the years. Around it, the landscape is pure desert and sea, with only the sky and the far shore on the horizon.",
          ],
        },
        {
          heading: "What to do",
          paragraphs: [
            "Walk on the soft sand to the top of the dune for the view over the lagoon, paddle in the warm shallow pools left by the tide, and take photos of the contrast between white sand and turquoise water. Kitesurfers sometimes ride nearby. Many visitors reach the dune on a boat trip, often combined with other places in the lagoon such as Dragon Island.",
          ],
        },
        {
          heading: "Tips for your visit",
          paragraphs: [
            "Check the tides before going: at low tide the dune can be reached on foot from certain points, while at high tide a boat is needed. There is no shade, so bring a hat, sunglasses, high-protection sunscreen and water. The white sand reflects the light strongly. A visit usually takes a morning or an afternoon, depending on how you get there.",
          ],
        },
      ],
      faq: [
        {
          q: "How do you get to the White Dune of Dakhla?",
          a: "On foot at low tide from certain points of the shore, or by boat. Boat trips are arranged locally in Dakhla, and the timing depends on the tides.",
        },
        {
          q: "Why is it called the White Dune?",
          a: "Because of its very pale sand, which looks almost white against the turquoise water of the lagoon, especially in bright sunlight.",
        },
      ],
    },
    fr: {
      name: "La Dune blanche de Dakhla",
      title: "Dune blanche, Dakhla : visite et conseils de marée | AtlasTaxiTransfers",
      description: "La Dune blanche de Dakhla : une dune de sable clair dans la lagune, accessible à marée basse ou en bateau, avec nos conseils marées et soleil. Réservez un taxi privé.",
      h1: "La Dune blanche, une île de sable dans la lagune de Dakhla",
      intro: "La Dune blanche est une dune de sable clair, presque blanc, qui émerge de l'eau turquoise de la lagune de Dakhla. Selon la marée, elle ressemble à une île ou à un banc de sable relié à la rive, et c'est l'un des lieux les plus photographiés de la région.",
      sections: [
        {
          heading: "Une dune sculptée par les marées et le vent",
          paragraphs: [
            "Dans la lagune de Dakhla, le vent et les marées déplacent sans cesse le sable. La Dune blanche en est l'un des résultats les plus saisissants : une dune pâle entourée d'une eau claire et peu profonde, dont la forme évolue lentement au fil des années. Autour, le paysage n'est que désert et mer, avec le ciel et la rive lointaine pour seul horizon.",
          ],
        },
        {
          heading: "Que faire ?",
          paragraphs: [
            "Marchez dans le sable doux jusqu'au sommet de la dune pour la vue sur la lagune, pataugez dans les bassins tièdes laissés par la marée et photographiez le contraste entre sable blanc et eau turquoise. Des kitesurfeurs naviguent parfois tout près. Beaucoup de visiteurs rejoignent la dune lors d'une sortie en bateau, souvent combinée avec d'autres lieux de la lagune comme l'île du Dragon.",
          ],
        },
        {
          heading: "Conseils pour la visite",
          paragraphs: [
            "Vérifiez les marées avant de partir : à marée basse, la dune est accessible à pied depuis certains points, tandis qu'à marée haute il faut un bateau. Il n'y a aucune ombre : chapeau, lunettes, crème solaire haute protection et eau indispensables. Le sable blanc réverbère fortement la lumière. La visite prend en général une matinée ou un après-midi, selon le moyen d'accès.",
          ],
        },
      ],
      faq: [
        {
          q: "Comment se rendre à la Dune blanche de Dakhla ?",
          a: "À pied à marée basse depuis certains points de la rive, ou en bateau. Les sorties en bateau s'organisent sur place à Dakhla, et l'horaire dépend des marées.",
        },
        {
          q: "Pourquoi l'appelle-t-on la Dune blanche ?",
          a: "À cause de son sable très pâle, qui paraît presque blanc à côté de l'eau turquoise de la lagune, surtout en plein soleil.",
        },
      ],
    },
  },
  "erg-chebbi": {
    en: {
      name: "Erg Chebbi dunes",
      title: "Erg Chebbi, Merzouga: Sahara Dunes Guide | AtlasTaxiTransfers",
      description: "Erg Chebbi in Merzouga: the great orange dunes of the Moroccan Sahara, sunsets, camel rides and desert camps, with season tips. Book a private taxi by WhatsApp.",
      h1: "Erg Chebbi, the great dunes of Merzouga",
      intro: "Erg Chebbi is a sea of orange sand dunes rising above the stony desert next to the village of Merzouga. It is the most famous image of the Moroccan Sahara, and the place where most travellers come to spend a night under the stars.",
      sections: [
        {
          heading: "A sea of sand in the Sahara",
          paragraphs: [
            "An erg is a field of sand dunes shaped by the wind, and Erg Chebbi is one of the largest in Morocco, with some of the highest dunes in the country. Its colours shift through the day, from pale gold at noon to deep orange and pink at sunrise and sunset. Around it live nomadic and village communities, and villages such as Khamlia are known for their Gnaoua music.",
          ],
        },
        {
          heading: "What to see and do",
          paragraphs: [
            "Climb a dune at sunset or sunrise and watch the light change minute by minute over the sand. Ride a camel into the dunes, try sandboarding, or simply walk barefoot along the crests. Many visitors spend a night in a desert camp, with dinner, music around the fire and a sky full of stars. The camps take their guests in from the village of Merzouga.",
          ],
        },
        {
          heading: "Tips for your visit",
          paragraphs: [
            "Spring and autumn are the most pleasant seasons. Summer days are extremely hot, while winter nights in the desert can be cold, so bring warm layers. Wear a scarf or a cheche against sun and sand, sunglasses and sunscreen, and protect your camera from the sand. Respect the desert: take your rubbish back. Most travellers spend at least one night to see both sunset and sunrise.",
          ],
        },
      ],
      faq: [
        {
          q: "When is the best time to visit Erg Chebbi?",
          a: "Spring and autumn offer warm days and comfortable nights. Summer is very hot, and winter nights can be close to freezing.",
        },
        {
          q: "Do I have to sleep in a desert camp?",
          a: "No. Many visitors do, for the stars and the sunrise, but you can also stay in the village of Merzouga and walk to the dunes for sunset.",
        },
      ],
    },
    fr: {
      name: "Dunes de l'Erg Chebbi",
      title: "Erg Chebbi, Merzouga : guide des dunes du Sahara | AtlasTaxiTransfers",
      description: "Erg Chebbi à Merzouga : les grandes dunes orange du Sahara marocain, couchers de soleil, balades à dos de chameau et bivouacs, avec nos conseils. Réservez un taxi privé.",
      h1: "L'Erg Chebbi, les grandes dunes de Merzouga",
      intro: "L'Erg Chebbi est une mer de dunes de sable orange qui s'élève au-dessus du désert de pierres, à côté du village de Merzouga. C'est l'image la plus célèbre du Sahara marocain, et l'endroit où la plupart des voyageurs viennent passer une nuit sous les étoiles.",
      sections: [
        {
          heading: "Une mer de sable dans le Sahara",
          paragraphs: [
            "Un erg est un massif de dunes façonné par le vent, et l'Erg Chebbi est l'un des plus grands du Maroc, avec certaines des plus hautes dunes du pays. Ses couleurs changent au fil de la journée, de l'or pâle à midi à l'orange profond et au rose au lever et au coucher du soleil. Autour vivent des communautés nomades et villageoises, et des villages comme Khamlia sont connus pour leur musique gnaoua.",
          ],
        },
        {
          heading: "Que voir et que faire ?",
          paragraphs: [
            "Grimpez sur une dune au coucher ou au lever du soleil et regardez la lumière changer de minute en minute sur le sable. Partez à dos de chameau dans les dunes, essayez le sandboard ou marchez simplement pieds nus sur les crêtes. Beaucoup de voyageurs passent une nuit en bivouac, avec dîner, musique autour du feu et ciel étoilé. Les camps emmènent leurs clients depuis le village de Merzouga.",
          ],
        },
        {
          heading: "Conseils pour la visite",
          paragraphs: [
            "Le printemps et l'automne sont les saisons les plus agréables. En été, les journées sont extrêmement chaudes, tandis que les nuits d'hiver dans le désert peuvent être froides : prévoyez des vêtements chauds. Portez un chèche contre le soleil et le sable, des lunettes et de la crème solaire, et protégez votre appareil photo du sable. Respectez le désert : remportez vos déchets. La plupart des voyageurs restent au moins une nuit pour voir le coucher et le lever du soleil.",
          ],
        },
      ],
      faq: [
        {
          q: "Quelle est la meilleure période pour visiter l'Erg Chebbi ?",
          a: "Le printemps et l'automne offrent des journées chaudes et des nuits agréables. L'été est très chaud, et les nuits d'hiver peuvent approcher le gel.",
        },
        {
          q: "Faut-il dormir dans un bivouac ?",
          a: "Non. Beaucoup de voyageurs le font pour les étoiles et le lever du soleil, mais vous pouvez aussi dormir au village de Merzouga et marcher jusqu'aux dunes pour le coucher du soleil.",
        },
      ],
    },
  },
  "rissani-erfoud": {
    en: {
      name: "Rissani and Erfoud",
      title: "Rissani and Erfoud: Tafilalet Oasis Towns Guide | AtlasTaxiTransfers",
      description: "Rissani and Erfoud: Tafilalet oasis towns of dates, fossils and markets on the way to the Merzouga dunes, with visit tips. Book a private taxi by WhatsApp.",
      h1: "Rissani and Erfoud, the oasis towns of the Tafilalet",
      intro: "Rissani and Erfoud are the two main towns of the Tafilalet, a vast oasis of palm groves in the south-east of Morocco, on the road to the dunes of Merzouga. They are worth a stop for their markets, their dates, their fossils and their long history.",
      sections: [
        {
          heading: "The cradle of a dynasty",
          paragraphs: [
            "The Tafilalet has been a crossroads of desert trade for centuries. Near Rissani lie the ruins of Sijilmassa, a great medieval caravan city on the trans-Saharan routes. The region is also the cradle of the Alaouite dynasty, which still reigns in Morocco today. Around the towns, earthen ksour, fortified villages, rise among the palm groves.",
          ],
        },
        {
          heading: "What to see and do",
          paragraphs: [
            "In Rissani, the traditional market is one of the liveliest in the south, with spices, dates, livestock, crafts and a famous area where donkeys are parked while their owners shop. Walk past old ksour and through the palm groves. In Erfoud, visit the workshops where fossil-rich black stone is cut and polished into tables, bowls and decorative pieces. The Tafilalet's dates, harvested in autumn, are famous across Morocco.",
          ],
        },
        {
          heading: "Tips for your visit",
          paragraphs: [
            "Mornings are the most lively in the markets and the coolest in summer, when afternoons get very hot. Dress modestly and ask before photographing people. When buying fossils, take your time and compare, and keep any purchase papers for larger pieces. A morning or an afternoon is usually enough for both towns, often on the way to or from the dunes.",
          ],
        },
      ],
      faq: [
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
      title: "Rissani et Erfoud : les villes-oasis du Tafilalet | AtlasTaxiTransfers",
      description: "Rissani et Erfoud : les villes-oasis du Tafilalet, leurs dattes, leurs fossiles et leurs marchés sur la route des dunes de Merzouga. Réservez un taxi privé.",
      h1: "Rissani et Erfoud, les villes-oasis du Tafilalet",
      intro: "Rissani et Erfoud sont les deux principales villes du Tafilalet, une vaste oasis de palmeraies du sud-est du Maroc, sur la route des dunes de Merzouga. Elles valent l'arrêt pour leurs marchés, leurs dattes, leurs fossiles et leur longue histoire.",
      sections: [
        {
          heading: "Le berceau d'une dynastie",
          paragraphs: [
            "Le Tafilalet est depuis des siècles un carrefour du commerce saharien. Près de Rissani se trouvent les ruines de Sijilmassa, grande cité caravanière du Moyen Âge sur les routes transsahariennes. La région est aussi le berceau de la dynastie alaouite, qui règne toujours sur le Maroc. Autour des villes, des ksour, villages fortifiés en terre, se dressent au milieu des palmeraies.",
          ],
        },
        {
          heading: "Que voir et que faire ?",
          paragraphs: [
            "À Rissani, le marché traditionnel est l'un des plus vivants du Sud, avec épices, dattes, bétail, artisanat et un célèbre espace où l'on gare les ânes pendant que leurs propriétaires font leurs achats. Promenez-vous entre les anciens ksour et dans les palmeraies. À Erfoud, visitez les ateliers où l'on taille et polit la pierre noire riche en fossiles pour en faire tables, vasques et objets décoratifs. Les dattes du Tafilalet, récoltées à l'automne, sont réputées dans tout le Maroc.",
          ],
        },
        {
          heading: "Conseils pour la visite",
          paragraphs: [
            "Les marchés sont les plus animés le matin, qui est aussi le moment le plus frais en été, quand les après-midi deviennent très chauds. Adoptez une tenue correcte et demandez avant de photographier les gens. Pour les fossiles, prenez votre temps, comparez et conservez les justificatifs d'achat pour les grosses pièces. Une matinée ou un après-midi suffit en général pour les deux villes, souvent à l'aller ou au retour des dunes.",
          ],
        },
      ],
      faq: [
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
      title: "Aït Benhaddou, Ouarzazate: Ksar Visit Guide | AtlasTaxiTransfers",
      description: "Aït Benhaddou near Ouarzazate: a fortified earthen village on a hill, UNESCO-listed and famous film set, with tips for your visit. Book a private taxi by WhatsApp.",
      h1: "Aït Benhaddou, the earthen ksar of the south",
      intro: "Aït Benhaddou is a fortified village of earthen houses climbing a hill above a river, near Ouarzazate. With its towers, walls and the old granary at the top, it is the most famous ksar in Morocco, a UNESCO World Heritage site and a favourite setting for filmmakers.",
      sections: [
        {
          heading: "A ksar on the caravan route",
          paragraphs: [
            "A ksar is a fortified village where families lived together behind defensive walls. Aït Benhaddou grew along an old caravan route linking the Sahara to Marrakech across the High Atlas, and its houses and kasbahs are built of earth, straw and wood, following techniques of the pre-Saharan south. Most families now live in the newer village across the river, but a few still live in the ksar, which is carefully maintained.",
          ],
        },
        {
          heading: "What to see",
          paragraphs: [
            "Cross the river, then climb through the narrow lanes between earthen walls, towers and decorated gateways, past small shops of crafts and paintings. At the top, the ruins of the old collective granary offer a wide view over the ksar, the river, the palm trees and the desert hills. Film lovers will recognise scenes from productions such as Gladiator and the Game of Thrones series, shot here and in the region.",
          ],
        },
        {
          heading: "Tips for your visit",
          paragraphs: [
            "Early morning and late afternoon bring the best light on the earthen walls and avoid the strongest heat. Wear shoes with grip for the steep, uneven paths, and bring water and a hat. People still live here, so be discreet near homes. A morning or an afternoon is enough, and many travellers combine the visit with Ouarzazate and its film studios.",
          ],
        },
      ],
      faq: [
        {
          q: "Which films were shot at Aït Benhaddou?",
          a: "Many films and series have used it as a set, including Gladiator and Game of Thrones, along with numerous historical and biblical productions.",
        },
        {
          q: "Do people still live in Aït Benhaddou?",
          a: "A few families still live in the ksar, while most have moved to the newer village on the other bank of the river.",
        },
      ],
    },
    fr: {
      name: "Aït Benhaddou",
      title: "Aït Benhaddou, Ouarzazate : visite du ksar | AtlasTaxiTransfers",
      description: "Aït Benhaddou près de Ouarzazate : un village fortifié en terre sur une colline, classé par l'UNESCO et célèbre décor de cinéma, et nos conseils. Réservez un taxi privé.",
      h1: "Aït Benhaddou, le ksar en terre du Sud",
      intro: "Aït Benhaddou est un village fortifié de maisons en terre qui grimpe sur une colline au-dessus d'un oued, près de Ouarzazate. Avec ses tours, ses remparts et son ancien grenier au sommet, c'est le ksar le plus célèbre du Maroc, inscrit au patrimoine mondial de l'UNESCO et décor favori des cinéastes.",
      sections: [
        {
          heading: "Un ksar sur la route des caravanes",
          paragraphs: [
            "Un ksar est un village fortifié où les familles vivaient ensemble derrière des murs défensifs. Aït Benhaddou s'est développé le long d'une ancienne route caravanière reliant le Sahara à Marrakech par le Haut Atlas, et ses maisons et kasbahs sont bâties en terre, en paille et en bois, selon les techniques du Sud présaharien. La plupart des familles vivent aujourd'hui dans le village plus récent de l'autre côté de l'oued, mais quelques-unes habitent encore le ksar, soigneusement entretenu.",
          ],
        },
        {
          heading: "Que voir ?",
          paragraphs: [
            "Traversez l'oued, puis grimpez dans les ruelles étroites entre murs de terre, tours et portes décorées, devant de petites boutiques d'artisanat et de peintures. Au sommet, les ruines de l'ancien grenier collectif offrent une large vue sur le ksar, l'oued, les palmiers et les collines désertiques. Les cinéphiles reconnaîtront des scènes de productions comme Gladiator et la série Game of Thrones, tournées ici et dans la région.",
          ],
        },
        {
          heading: "Conseils pour la visite",
          paragraphs: [
            "Le petit matin et la fin d'après-midi offrent la plus belle lumière sur les murs de terre et évitent la grosse chaleur. Mettez des chaussures qui accrochent pour les chemins raides et inégaux, et emportez eau et chapeau. Le lieu est encore habité : restez discret près des maisons. Une matinée ou un après-midi suffit, et beaucoup de voyageurs combinent la visite avec Ouarzazate et ses studios de cinéma.",
          ],
        },
      ],
      faq: [
        {
          q: "Quels films ont été tournés à Aït Benhaddou ?",
          a: "De nombreux films et séries l'ont choisi comme décor, dont Gladiator et Game of Thrones, ainsi que de multiples productions historiques et bibliques.",
        },
        {
          q: "Des gens vivent-ils encore à Aït Benhaddou ?",
          a: "Quelques familles habitent toujours le ksar, tandis que la plupart se sont installées dans le village plus récent, sur l'autre rive de l'oued.",
        },
      ],
    },
  },
  "todgha-gorge": {
    en: {
      name: "Todgha gorge and Dades valley",
      title: "Todgha Gorge and Dades Valley: Visit Guide | AtlasTaxiTransfers",
      description: "Todgha gorge and Dades valley: tall canyon walls near Tinghir, winding valley roads, kasbahs and the Valley of Roses, with tips. Book a private taxi by WhatsApp.",
      h1: "The Todgha gorge and the Dades valley",
      intro: "Between the High Atlas and the desert, the Todgha gorge and the Dades valley are two of the most spectacular landscapes of southern Morocco. One is a narrow canyon of towering rock walls near Tinghir; the other a long valley of kasbahs, palm groves and strange rock formations.",
      sections: [
        {
          heading: "Canyons carved by rivers",
          paragraphs: [
            "Over a very long time, rivers flowing down from the High Atlas have cut deep passages through the limestone and sandstone. Near Tinghir, the Todgha river emerges from a gorge so narrow that its walls almost close above you. Further west, the Dades river runs through a wider valley lined with earthen kasbahs and fields, before squeezing into its own gorge upstream. Around Kelaat M'Gouna, the Valley of Roses is famous for its rose growing.",
          ],
        },
        {
          heading: "What to see and do",
          paragraphs: [
            "In the Todgha gorge, walk along the river at the narrowest point, between walls that glow orange in the sun, and watch climbers on the routes above. Wander through the palm grove of Tinghir and its old villages. In the Dades valley, admire the rounded rock formations, the kasbahs and the famous winding road climbing out of the gorge, a classic photo. Short walks in both places take you away from the crowds.",
          ],
        },
        {
          heading: "Tips for your visit",
          paragraphs: [
            "Morning light is beautiful in the gorges, and it is cooler for walking. The bottom of a canyon can be cold and in shade, so bring a layer even in spring. After heavy rain, rivers can rise quickly: follow local advice. Wear sturdy shoes and bring water. Seeing both places takes a full day, and many travellers spend a night in the area.",
          ],
        },
      ],
      faq: [
        {
          q: "What is the difference between the Todgha gorge and the Dades valley?",
          a: "The Todgha gorge is a short, very narrow canyon with towering walls near Tinghir. The Dades valley is longer and wider, with kasbahs, rock formations and its own gorge upstream.",
        },
        {
          q: "Can you walk through the Todgha gorge?",
          a: "Yes, a path follows the river at the narrowest part of the gorge, and longer walks lead further up the valley and into the palm grove of Tinghir.",
        },
      ],
    },
    fr: {
      name: "Gorges du Todgha et vallée du Dadès",
      title: "Gorges du Todgha et vallée du Dadès : guide de visite | AtlasTaxiTransfers",
      description: "Gorges du Todgha et vallée du Dadès : hautes parois près de Tinghir, routes sinueuses, kasbahs et vallée des Roses, avec nos conseils. Réservez un taxi privé.",
      h1: "Les gorges du Todgha et la vallée du Dadès",
      intro: "Entre le Haut Atlas et le désert, les gorges du Todgha et la vallée du Dadès comptent parmi les paysages les plus spectaculaires du Sud marocain. D'un côté, un canyon étroit aux parois vertigineuses près de Tinghir ; de l'autre, une longue vallée de kasbahs, de palmeraies et de formations rocheuses étonnantes.",
      sections: [
        {
          heading: "Des canyons creusés par les rivières",
          paragraphs: [
            "Au fil d'un temps très long, les rivières descendues du Haut Atlas ont creusé de profonds passages dans le calcaire et le grès. Près de Tinghir, l'oued Todgha sort d'une gorge si étroite que ses parois semblent se refermer au-dessus de vous. Plus à l'ouest, l'oued Dadès traverse une vallée plus large, bordée de kasbahs en terre et de champs, avant de s'engouffrer à son tour dans des gorges en amont. Autour de Kelaat M'Gouna, la vallée des Roses est célèbre pour la culture de la rose.",
          ],
        },
        {
          heading: "Que voir et que faire ?",
          paragraphs: [
            "Dans les gorges du Todgha, marchez le long de l'oued à l'endroit le plus étroit, entre des parois qui rougeoient au soleil, et regardez les grimpeurs sur les voies au-dessus. Flânez dans la palmeraie de Tinghir et ses vieux villages. Dans la vallée du Dadès, admirez les roches arrondies, les kasbahs et la célèbre route en lacets qui sort des gorges, une photo classique. De courtes balades dans les deux sites vous éloignent vite de la foule.",
          ],
        },
        {
          heading: "Conseils pour la visite",
          paragraphs: [
            "La lumière du matin est superbe dans les gorges, et il fait plus frais pour marcher. Le fond d'un canyon peut être froid et à l'ombre : prévoyez une petite laine, même au printemps. Après de fortes pluies, les oueds peuvent monter vite : suivez les conseils locaux. Chaussures solides et eau indispensables. Voir les deux sites prend une journée entière, et beaucoup de voyageurs passent une nuit dans la région.",
          ],
        },
      ],
      faq: [
        {
          q: "Quelle différence entre les gorges du Todgha et la vallée du Dadès ?",
          a: "Les gorges du Todgha forment un canyon court et très étroit aux parois immenses près de Tinghir. La vallée du Dadès est plus longue et plus large, avec ses kasbahs, ses formations rocheuses et ses propres gorges en amont.",
        },
        {
          q: "Peut-on marcher dans les gorges du Todgha ?",
          a: "Oui, un chemin longe l'oued à l'endroit le plus étroit des gorges, et des balades plus longues remontent la vallée ou traversent la palmeraie de Tinghir.",
        },
      ],
    },
  },
  "ouzoud-falls": {
    en: {
      name: "Ouzoud falls",
      title: "Ouzoud Falls: Visit Guide to Morocco's Waterfalls | AtlasTaxiTransfers",
      description: "Ouzoud falls in Azilal province: tiered waterfalls into a red gorge, paths, boats and Barbary macaques, with season tips. Book a private taxi to Ouzoud by WhatsApp.",
      h1: "The Ouzoud falls, in the Middle Atlas",
      intro: "The Ouzoud falls tumble in several drops into a red rock gorge in the province of Azilal, among olive trees and green terraces. Among the highest waterfalls in Morocco, they are one of the most popular nature outings in the country, especially from Marrakech.",
      sections: [
        {
          heading: "Waterfalls among the olive groves",
          paragraphs: [
            "Here a river reaches the edge of a plateau and plunges into the gorge below in a series of falls, creating mist, pools and lush vegetation. Around the top, olive groves and small old mills recall the farming life of the area, and the village has grown with the arrival of visitors. Groups of Barbary macaques, a protected species, live in the trees along the gorge.",
          ],
        },
        {
          heading: "What to see and do",
          paragraphs: [
            "From the top of the falls, follow the paths and steps that lead down through the trees to the bottom of the gorge, with several viewpoints on the way. At the foot of the falls, small boats take visitors close to the spray, and when the sun is in the right place a rainbow often forms in the mist. Continue along the river for quieter spots, and look out for the macaques in the trees.",
          ],
        },
        {
          heading: "Tips for your visit",
          paragraphs: [
            "The falls are most powerful in spring, after the winter rains and snowmelt, and noticeably weaker in late summer and dry years. Wear shoes with grip, as the paths are steep and can be slippery. Do not feed the macaques: it harms their health and makes them aggressive. Weekends and holidays are busy. Plan a full day if you come from Marrakech, or a relaxed half-day if you stay nearby.",
          ],
        },
      ],
      faq: [
        {
          q: "When is the best time to see the Ouzoud falls?",
          a: "Spring is best, when the falls are full after the winter rains and the countryside is green. In late summer and dry years, the flow can be much weaker.",
        },
        {
          q: "Can you swim at the Ouzoud falls?",
          a: "Some people swim in the pools below the falls in summer. The water is cold and currents can be strong near the falls, so stay in calm areas and be careful.",
        },
      ],
    },
    fr: {
      name: "Cascades d'Ouzoud",
      title: "Cascades d'Ouzoud : guide de visite et conseils | AtlasTaxiTransfers",
      description: "Cascades d'Ouzoud dans la province d'Azilal : chutes en gradins dans une gorge rouge, sentiers, barques et singes magots, avec nos conseils. Réservez un taxi privé.",
      h1: "Les cascades d'Ouzoud, dans le Moyen Atlas",
      intro: "Les cascades d'Ouzoud dévalent en plusieurs chutes dans une gorge de roche rouge de la province d'Azilal, entre oliviers et terrasses verdoyantes. Parmi les plus hautes du Maroc, elles sont l'une des sorties nature les plus prisées du pays, notamment depuis Marrakech.",
      sections: [
        {
          heading: "Des cascades au milieu des oliviers",
          paragraphs: [
            "Ici, une rivière atteint le bord d'un plateau et plonge dans la gorge en une série de chutes, créant embruns, vasques et végétation luxuriante. Autour du sommet, oliveraies et petits moulins anciens rappellent la vie agricole de la région, et le village s'est développé avec l'arrivée des visiteurs. Des groupes de singes magots, une espèce protégée, vivent dans les arbres le long de la gorge.",
          ],
        },
        {
          heading: "Que voir et que faire ?",
          paragraphs: [
            "Depuis le haut des cascades, suivez les sentiers et les marches qui descendent entre les arbres jusqu'au fond de la gorge, avec plusieurs belvédères en chemin. Au pied des chutes, de petites barques emmènent les visiteurs près des embruns, et quand le soleil est bien placé, un arc-en-ciel se forme souvent dans la brume. Continuez le long de la rivière pour des coins plus calmes, et guettez les singes dans les arbres.",
          ],
        },
        {
          heading: "Conseils pour la visite",
          paragraphs: [
            "Les cascades sont les plus puissantes au printemps, après les pluies d'hiver et la fonte des neiges, et nettement plus faibles en fin d'été et les années sèches. Mettez des chaussures qui accrochent : les sentiers sont raides et peuvent être glissants. Ne nourrissez pas les singes : cela nuit à leur santé et les rend agressifs. Le week-end et les vacances, il y a foule. Prévoyez une journée entière depuis Marrakech, ou une demi-journée tranquille si vous logez à proximité.",
          ],
        },
      ],
      faq: [
        {
          q: "Quelle est la meilleure période pour voir les cascades d'Ouzoud ?",
          a: "Le printemps est idéal : les chutes sont pleines après les pluies d'hiver et la campagne est verte. En fin d'été et les années sèches, le débit peut être bien plus faible.",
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
      title: "Aït Bouguemez Valley: the Happy Valley of the Atlas | AtlasTaxiTransfers",
      description: "Aït Bouguemez, the happy valley: green fields, earthen villages and treks below the High Atlas peaks, with tips on seasons. Book a private taxi to the valley by WhatsApp.",
      h1: "The Aït Bouguemez valley, the happy valley",
      intro: "The Aït Bouguemez is a high mountain valley of the central High Atlas, in the province of Azilal, nicknamed the 'happy valley'. Green fields, walnut trees and earthen villages lie at the foot of high peaks, in one of the most peaceful corners of Morocco.",
      sections: [
        {
          heading: "A Berber valley in the mountains",
          paragraphs: [
            "For a long time the valley was isolated, reached only by tracks, which helped preserve its traditional Amazigh way of life. Villages of earth and stone overlook terraced fields irrigated by mountain water. On a rounded hill in the middle of the valley stands the old collective granary of Sidi Moussa, once used to store harvests safely. The area is also known for dinosaur footprints preserved in the rock near the village of Ibaqalliwn.",
          ],
        },
        {
          heading: "What to see and do",
          paragraphs: [
            "Walk between the villages along irrigation channels and fields, climb to the Sidi Moussa granary for the view over the valley, and look for the dinosaur tracks. The valley is a starting point for treks in the High Atlas, including routes towards the M'Goun massif, one of the highest in the country. Staying in a village guesthouse is the best way to share local life.",
          ],
        },
        {
          heading: "Tips for your visit",
          paragraphs: [
            "Late spring, early summer and autumn are the most pleasant seasons for walking. Winters are cold and snow can block mountain passes. At this altitude, nights are cool all year, so bring warm layers, and the sun is strong by day. Dress modestly and ask before photographing people. The valley deserves at least a couple of nights, or more for trekking.",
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
      ],
    },
    fr: {
      name: "Vallée des Aït Bouguemez",
      title: "Vallée des Aït Bouguemez : la vallée heureuse | AtlasTaxiTransfers",
      description: "Aït Bouguemez, la vallée heureuse : champs verts, villages en terre et randonnées au pied des sommets du Haut Atlas, avec nos conseils. Réservez un taxi privé.",
      h1: "La vallée des Aït Bouguemez, la vallée heureuse",
      intro: "Les Aït Bouguemez forment une haute vallée de montagne du Haut Atlas central, dans la province d'Azilal, surnommée la « vallée heureuse ». Champs verts, noyers et villages en terre s'étendent au pied de hauts sommets, dans l'un des coins les plus paisibles du Maroc.",
      sections: [
        {
          heading: "Une vallée berbère dans la montagne",
          paragraphs: [
            "Longtemps isolée et accessible seulement par des pistes, la vallée a conservé son mode de vie amazigh traditionnel. Des villages de terre et de pierre dominent des champs en terrasses irrigués par l'eau de la montagne. Sur une colline arrondie au milieu de la vallée se dresse l'ancien grenier collectif de Sidi Moussa, qui servait à mettre les récoltes à l'abri. La région est aussi connue pour ses empreintes de dinosaures conservées dans la roche près du village d'Ibaqalliwn.",
          ],
        },
        {
          heading: "Que voir et que faire ?",
          paragraphs: [
            "Marchez d'un village à l'autre le long des canaux d'irrigation et des champs, montez au grenier de Sidi Moussa pour la vue sur la vallée et cherchez les traces de dinosaures. La vallée est un point de départ de randonnées dans le Haut Atlas, notamment vers le massif du M'Goun, l'un des plus hauts du pays. Dormir dans un gîte de village est la meilleure façon de partager la vie locale.",
          ],
        },
        {
          heading: "Conseils pour la visite",
          paragraphs: [
            "La fin du printemps, le début de l'été et l'automne sont les saisons les plus agréables pour marcher. Les hivers sont froids et la neige peut fermer les cols. À cette altitude, les nuits sont fraîches toute l'année : prévoyez des vêtements chauds, et le soleil tape fort en journée. Adoptez une tenue correcte et demandez avant de photographier les gens. La vallée mérite au moins deux nuits, davantage pour la randonnée.",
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
      ],
    },
  },
  "azrou-cedar-forest": {
    en: {
      name: "Cedar forest near Azrou",
      title: "Azrou Cedar Forest: Barbary Macaques and Atlas Cedars | AtlasTaxiTransfers",
      description: "Cedar forest near Azrou and Ifrane: tall Atlas cedars and families of Barbary macaques, with tips to see them respectfully. Book a private taxi to the forest by WhatsApp.",
      h1: "The cedar forest near Azrou, home of the Barbary macaques",
      intro: "Around Azrou and Ifrane, the Middle Atlas is covered by forests of tall Atlas cedars, the largest in Morocco. They are home to families of Barbary macaques, which many visitors come to see in the wild, in a cool mountain setting very different from the rest of the country.",
      sections: [
        {
          heading: "A forest of Atlas cedars",
          paragraphs: [
            "The Atlas cedar grows naturally only in the mountains of Morocco and Algeria, and the Middle Atlas holds some of its finest forests. Many trees are very old and impressively tall. Much of the area is part of Ifrane National Park, which protects the forest and its wildlife. The Barbary macaque, the only macaque living in Africa, is an endangered species, and these forests are one of its main refuges.",
          ],
        },
        {
          heading: "What to see and do",
          paragraphs: [
            "Walk among the cedars on forest paths, in the scent of resin, and watch the macaques moving between the trees and the clearings. Families with babies are often seen in spring. Picnic spots and viewpoints dot the forest, and in winter the landscape can turn white with snow. The town of Ifrane and its lakes are close by for the rest of the day.",
          ],
        },
        {
          heading: "Tips for your visit",
          paragraphs: [
            "Do not feed the macaques: human food makes them sick and dependent, and can make them aggressive. Keep a respectful distance and watch your bags. Spring and autumn are lovely; summer is a cool escape from the heat of the plains, and winter brings snow, so bring warm clothing. A morning or an afternoon is enough, often combined with Ifrane.",
          ],
        },
      ],
      faq: [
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
      title: "Forêt de cèdres d'Azrou : singes magots et cèdres | AtlasTaxiTransfers",
      description: "Forêt de cèdres près d'Azrou et d'Ifrane : grands cèdres de l'Atlas et familles de singes magots, avec nos conseils pour les observer. Réservez un taxi privé.",
      h1: "La forêt de cèdres près d'Azrou, royaume des singes magots",
      intro: "Autour d'Azrou et d'Ifrane, le Moyen Atlas est couvert de forêts de grands cèdres de l'Atlas, les plus vastes du Maroc. Elles abritent des familles de singes magots que de nombreux visiteurs viennent observer en liberté, dans un cadre de montagne frais très différent du reste du pays.",
      sections: [
        {
          heading: "Une forêt de cèdres de l'Atlas",
          paragraphs: [
            "Le cèdre de l'Atlas ne pousse naturellement que dans les montagnes du Maroc et de l'Algérie, et le Moyen Atlas en possède certaines des plus belles forêts. Beaucoup d'arbres sont très anciens et d'une hauteur impressionnante. Une grande partie de la zone fait partie du parc national d'Ifrane, qui protège la forêt et sa faune. Le singe magot, seul macaque vivant en Afrique, est une espèce menacée, et ces forêts sont l'un de ses principaux refuges.",
          ],
        },
        {
          heading: "Que voir et que faire ?",
          paragraphs: [
            "Promenez-vous entre les cèdres sur les sentiers forestiers, dans l'odeur de résine, et observez les singes qui passent des arbres aux clairières. Au printemps, on voit souvent des familles avec leurs petits. Aires de pique-nique et points de vue jalonnent la forêt, et en hiver le paysage peut se couvrir de neige. La ville d'Ifrane et ses lacs sont tout proches pour la suite de la journée.",
          ],
        },
        {
          heading: "Conseils pour la visite",
          paragraphs: [
            "Ne nourrissez pas les singes : la nourriture humaine les rend malades et dépendants, et peut les rendre agressifs. Gardez une distance respectueuse et surveillez vos sacs. Le printemps et l'automne sont superbes ; l'été offre un refuge frais loin de la chaleur des plaines, et l'hiver apporte la neige : prévoyez des vêtements chauds. Une matinée ou un après-midi suffit, souvent combiné avec Ifrane.",
          ],
        },
      ],
      faq: [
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
      title: "Dayet Aoua Lake near Ifrane: Walks and Nature | AtlasTaxiTransfers",
      description: "Dayet Aoua lake near Ifrane: a Middle Atlas lake for walks, picnics and birdwatching, with honest tips on water levels. Book a private taxi to Dayet Aoua by WhatsApp.",
      h1: "Dayet Aoua, a lake in the Middle Atlas",
      intro: "Dayet Aoua is a small lake in the Middle Atlas near Ifrane, surrounded by woods and gentle hills. It is a favourite place for families from the region to walk, picnic and enjoy the fresh air, and a pleasant stop for nature lovers.",
      sections: [
        {
          heading: "A lake of the Middle Atlas",
          paragraphs: [
            "The plateaus around Ifrane are dotted with natural lakes called dayets, filled by rain and snowmelt. Dayet Aoua is one of the best known, set among oak and cedar woods within the landscape of Ifrane National Park. Its water level depends heavily on rainfall: in wet years it is a wide lake, while in drought years it can shrink a lot or even dry up completely.",
          ],
        },
        {
          heading: "What to see and do",
          paragraphs: [
            "Walk around the shore and along the woodland paths, have a picnic under the trees, or take a horse ride, often offered by local people. When there is water, the lake attracts ducks, coots, herons and other water birds, so binoculars are useful. Other dayets nearby, such as Dayet Ifrah and Dayet Hachlaf, make a lovely loop through the plateau for those who want more.",
          ],
        },
        {
          heading: "Tips for your visit",
          paragraphs: [
            "Spring is the best season, with fuller water, green meadows and flowers. After several dry years, ask locally about the state of the lake before making it the main goal of your day. Summer is pleasant and cool compared with the plains; winter can be cold and snowy. Bring a picnic, water and a layer. A morning or an afternoon is plenty, combined with Ifrane or the cedar forest.",
          ],
        },
      ],
      faq: [
        {
          q: "Is there always water in Dayet Aoua?",
          a: "No. The level depends on rain and snow, and in drought years the lake can become very small or dry up completely. Spring after a wet winter is the best time.",
        },
        {
          q: "What else can you see near Dayet Aoua?",
          a: "Other Middle Atlas lakes, the town of Ifrane, and the cedar forests around Azrou, home of the Barbary macaques.",
        },
      ],
    },
    fr: {
      name: "Lac Dayet Aoua",
      title: "Lac Dayet Aoua près d'Ifrane : balades et nature | AtlasTaxiTransfers",
      description: "Lac Dayet Aoua près d'Ifrane : un lac du Moyen Atlas pour la balade, le pique-nique et les oiseaux, avec nos conseils sur le niveau d'eau. Réservez un taxi privé.",
      h1: "Dayet Aoua, un lac du Moyen Atlas",
      intro: "Dayet Aoua est un petit lac du Moyen Atlas près d'Ifrane, entouré de bois et de collines douces. C'est un lieu très apprécié des familles de la région pour marcher, pique-niquer et prendre l'air, et une halte agréable pour les amoureux de nature.",
      sections: [
        {
          heading: "Un lac du Moyen Atlas",
          paragraphs: [
            "Les plateaux autour d'Ifrane sont parsemés de lacs naturels appelés dayets, alimentés par la pluie et la fonte des neiges. Dayet Aoua est l'un des plus connus, niché entre chênes et cèdres dans les paysages du parc national d'Ifrane. Son niveau dépend fortement des précipitations : les années humides, c'est un vrai lac, tandis que les années de sécheresse, il peut beaucoup rétrécir, voire s'assécher complètement.",
          ],
        },
        {
          heading: "Que voir et que faire ?",
          paragraphs: [
            "Faites le tour du rivage et suivez les sentiers dans les bois, pique-niquez sous les arbres ou faites une balade à cheval, souvent proposée par les habitants. Quand il y a de l'eau, le lac attire canards, foulques, hérons et autres oiseaux d'eau : les jumelles sont utiles. D'autres dayets voisins, comme Dayet Ifrah et Dayet Hachlaf, forment une belle boucle sur le plateau pour ceux qui veulent prolonger.",
          ],
        },
        {
          heading: "Conseils pour la visite",
          paragraphs: [
            "Le printemps est la meilleure saison, avec plus d'eau, des prairies vertes et des fleurs. Après plusieurs années sèches, renseignez-vous sur l'état du lac avant d'en faire le but principal de votre journée. L'été est agréable et frais comparé aux plaines ; l'hiver peut être froid et enneigé. Prévoyez pique-nique, eau et petite laine. Une matinée ou un après-midi suffit largement, à combiner avec Ifrane ou la forêt de cèdres.",
          ],
        },
      ],
      faq: [
        {
          q: "Y a-t-il toujours de l'eau dans le lac Dayet Aoua ?",
          a: "Non. Le niveau dépend de la pluie et de la neige, et les années de sécheresse le lac peut devenir très petit ou s'assécher complètement. Le printemps après un hiver pluvieux est le meilleur moment.",
        },
        {
          q: "Que voir d'autre près de Dayet Aoua ?",
          a: "D'autres lacs du Moyen Atlas, la ville d'Ifrane et les forêts de cèdres autour d'Azrou, où vivent les singes magots.",
        },
      ],
    },
  },
};
