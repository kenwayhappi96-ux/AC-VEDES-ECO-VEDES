export const ORG = {
  name: "AC-VEDES",
  fullName:
    "Association Camerounaise des Volontaires pour l'éducation, la Santé, la Promotion des droits des enfants et pour l'équilibre Social",
  foundedYear: "2008",
  presidentName: "Mr NGASSAM TEGNA Ludovic Raymond",
  presidentRole: "Président exécutif et chef des projets",
  ecoName: "ECO VEDES",
  ecoTagline: "Hygiène • Salubrité • Assainissement",
  slogan: "Un environnement propre, une vie en bonne santé",
  ecoMotto: "Trier aujourd'hui, valoriser demain",
  city: "Douala — Logbessou Sodikombo (Douala 5e), Cameroun",
  email: "acvedes@gmail.com",
  website: "www.acvedes.org",
  facebookUrl: "https://www.facebook.com/ACVEDES",
  phoneEco: "+237 693 05 91 53",
  phoneEcoDisplay: "693 05 91 53",
  whatsappRaw: "237698899680",
  whatsappDisplay: "+237 6 98 89 96 80",
  phonePresident1: "+237 6 98 89 96 80",
  phonePresident2: "+237 677 75 00 49",
  phoneLic1: "698 89 96 80",
  phoneLic2: "677 75 00 49",
  merchantCode: "913344",
  merchantName: "AC-VEDES",
} as const;

export const IMPACT_STATS = [
  { value: "Depuis 2008", label: "Engagement volontaire au Cameroun" },
  { value: "500 ménages", label: "Accompagnés par ECO VEDES à Douala" },
  { value: "350 ménages", label: "Participant déjà financièrement" },
  { value: "6 agents", label: "Volontaires rémunérés sur le terrain chaque jour" },
] as const;

export const VALUES = [
  {
    num: "01",
    title: "Le volontariat et le service désintéressé",
    description:
      "Des femmes et des hommes engagés au quotidien pour améliorer concrètement les conditions de vie des communautés.",
  },
  {
    num: "02",
    title: "La proximité avec les familles",
    description:
      "Nous agissons directement dans les quartiers, les écoles, les paroisses et les villages, au plus près des réalités terrain.",
  },
  {
    num: "03",
    title: "La transparence envers nos partenaires",
    description:
      "Une gestion claire et responsable vis-à-vis de nos partenaires financiers, bienfaiteurs, familles et institutions.",
  },
  {
    num: "04",
    title: "L'attention portée aux enfants",
    description:
      "Chaque enfant mérite de grandir, jouer, apprendre et être soigné dans un environnement sain, sûr et bienveillant.",
  },
] as const;

export const PARTNERS = {
  financial: [
    {
      name: "CIELO",
      role: "Coopération internationale pour les équilibres locaux",
    },
    {
      name: "AFAM",
      role: "Association Franco-Africaine de la Moseil",
    },
    {
      name: "MEU",
      role: "Mission des Églises Unies",
    },
    {
      name: "EEC",
      role: "Église Évangélique du Cameroun",
    },
  ],
  community: [
    "Mairie de Bangangté (Mr Eric Aimée NIAT)",
    "Mairies",
    "Écoles",
    "Paroisses",
    "Entreprises",
    "Familles",
    "Bienfaiteurs",
  ],
} as const;

export interface PoleItem {
  slug: string;
  num: string;
  tag: string;
  title: string;
  subtitle: string;
  location: string;
  description: string;
  logo?: string;
  image?: string;
  accent: "eco" | "lic" | "sante" | "sport" | "creche";
  href: string;
  phone: string;
  highlights: string[];
}

export const POLES: PoleItem[] = [
  {
    slug: "eco-vedes",
    num: "01",
    tag: "Hygiène & Assainissement",
    title: "ECO VEDES",
    subtitle: "Hygiène • Salubrité • Assainissement",
    location: "Douala — Logbessou Sodikombo",
    description:
      "Notre département hygiène, salubrité et assainissement accompagne 500 ménages à Douala pour des quartiers plus propres et plus sains. 350 ménages participent déjà financièrement et une équipe de 6 agents volontaires rémunérés assure le service chaque jour.",
    logo: "/images/logo-ecovedes.png",
    accent: "eco",
    href: "/services",
    phone: ORG.phoneEcoDisplay,
    highlights: [
      "500 ménages accompagnés (350 contributeurs)",
      "6 agents volontaires rémunérés chaque jour",
      "Collecte triée 5 flux, nettoyage & ECO VEDES AFTER",
    ],
  },
  {
    slug: "lic-jeux",
    num: "02",
    tag: "Éducation & Jeunesse",
    title: "Ludothèque itinérante Cameroun (L.I.C)",
    subtitle: "Jouer, Apprendre, Grandir !",
    location: "Écoles, paroisses, mairies, familles & entreprises",
    description:
      "Nous allons vers les enfants là où ils vivent et apprennent : écoles, paroisses, familles, comités d'entreprise et mairies. Nous animons des anniversaires, des fêtes de Noël avec les moniteurs du culte d'enfants de l'Église Évangélique du Cameroun, et des festivals de rue touchant 5 000 à 6 000+ enfants et parents. Merci en particulier à la Mairie de Bangangté et son maire, Mr Eric Aimée NIAT, pour leur confiance.",
    logo: "/images/logo-lic-jeux.png",
    accent: "lic",
    href: "/a-propos#pole-lic",
    phone: `${ORG.phoneLic1} / ${ORG.phoneLic2}`,
    highlights: [
      "5 000 à 6 000+ enfants et parents touchés",
      "Fêtes de Noël avec les moniteurs EEC & festivals de rue",
      "Partenariat mairies (Mairie de Bangangté — Mr Eric Aimée NIAT)",
    ],
  },
  {
    slug: "ciel-bleu",
    num: "03",
    tag: "Petite Enfance & Eau",
    title: "Crèche-Garderie Le Ciel Bleu",
    subtitle: "Crèche (3 mois–3 ans) • Garderie (2–6 ans) • Halte-garderie",
    location: "Logbessou après Carrefour Bangou, Douala 5e",
    description:
      "15 ans au service de l'enfance ! Accueil chaleureux, sécurisé et éducatif pour 20 enfants : Crèche, Garderie soir & vacances, et Halte-garderie de dépannage. Inscriptions 2026–2027 ouvertes (paiement en 3 tranches & Orange Money accepté), avec projet de forage d'eau pour le quartier.",
    logo: "/images/logo-ciel-bleu.png",
    image: "/images/creche-batiment-equipe.jpeg",
    accent: "creche",
    href: "/creche",
    phone: `${ORG.phoneLic1} / ${ORG.phoneLic2}`,
    highlights: [
      "3 formules : Crèche, Garderie & Halte-garderie",
      "Inscription 15 000 FCFA · Pension 20 000 FCFA/mois",
      "Horaires 7h30–17h30 · Paiement en 3 tranches / OM",
    ],
  },
  {
    slug: "sante-perseverance",
    num: "04",
    tag: "Pôle Santé",
    title: "Santé : Centres La Persévérance",
    subtitle: "Olembé (Cité de Guérison) & Ma'a Jérusalem",
    location: "Olembé (Yaoundé) & Ma'a Jérusalem (Mbam-et-Kim)",
    description:
      "Le Centre de Santé La Persévérance d'Olembé (« CSP — Cité de la Guérison : Votre santé, notre priorité ! ») offre des soins de qualité, des examens fiables et des médicaments pour toute la famille. En parallèle, les 10 pièces du centre de santé La Persévérance de Ma'a Jérusalem (Mbam-et-Kim) sont construites : nous cherchons maintenant à l'équiper pour rapprocher les soins des villages.",
    logo: "/images/logo-csp-sante.png",
    image: "/images/centre-sante-perseverance.jpeg",
    accent: "sante",
    href: "/a-propos#pole-sante",
    phone: `${ORG.phoneLic1} / ${ORG.phoneLic2}`,
    highlights: [
      "Olembé : personnel qualifié, soins & examens fiables",
      "Ma'a Jérusalem (Mbam-et-Kim) : 10 pièces construites",
      "Objectif : équiper le centre pour les villages",
    ],
  },
  {
    slug: "centre-sportif",
    num: "05",
    tag: "Sport & Loisirs",
    title: "Centre sportif et de loisirs",
    subtitle: "Logbessou Sodikombo · Douala 5e",
    location: "Logbessou Sodikombo, Douala 5e",
    description:
      "Ce centre à Douala 5e offre aux jeunes un espace dédié au sport, à la rencontre et aux loisirs sains. Notre ambition actuelle : le rendre encore plus sûr, mieux éclairé et plus accueillant pour la jeunesse du quartier.",
    logo: "/images/logo-acvedes.png",
    accent: "sport",
    href: "/a-propos#pole-sport",
    phone: `${ORG.phoneLic1} / ${ORG.phoneLic2}`,
    highlights: [
      "Espace sport et loisirs à Douala 5e",
      "Encadrement et cohésion des jeunes du quartier",
      "Projet : sécurisation, éclairage et aménagement",
    ],
  },
];

export interface VisionItem {
  num: string;
  title: string;
  description: string;
  icon: "trash" | "recycle" | "shield";
}

export const VISIONS: VisionItem[] = [
  {
    num: "01",
    title: "Gestion & tri des déchets",
    description:
      "Accompagnement de 500 ménages à Douala pour ne plus jeter les ordures dans les rues ou caniveaux et adopter le tri sélectif dès la maison.",
    icon: "trash",
  },
  {
    num: "02",
    title: "Recyclage & valorisation",
    description:
      "Promotion de la récupération et de la transformation des déchets recyclables sous notre devise : « Trier aujourd'hui, valoriser demain ».",
    icon: "recycle",
  },
  {
    num: "03",
    title: "Santé, éducation & solidarité",
    description:
      "Au-delà de la salubrité, AC-VEDES agit depuis 2008 pour les soins de proximité, la ludothèque L.I.C, le sport des jeunes et la petite enfance.",
    icon: "shield",
  },
];

export interface EcoService {
  id: string;
  num: string;
  title: string;
  category: string;
  shortDesc: string;
  details: string[];
  target: string;
}

export const ECO_SERVICES: EcoService[] = [
  {
    id: "pre-collecte",
    num: "01",
    title: "Pré-collecte des ordures",
    category: "Ménages & Quartiers",
    shortDesc:
      "Nos 6 agents volontaires rémunérés accompagnent déjà 500 ménages (dont 350 contributeurs) à Douala avec nos tricycles de collecte triée.",
    details: [
      "Passage régulier assuré chaque jour par notre équipe",
      "Tri en 5 flux : Plastique, Organique, Papier, Métal, Déchets",
      "Participation mensuelle simple via Mobile Money (Code 913344)",
    ],
    target: "Ménages, immeubles, boutiques",
  },
  {
    id: "nettoyage",
    num: "02",
    title: "Nettoyage professionnel",
    category: "Bureaux & Domiciles",
    shortDesc:
      "Entretien complet des locaux professionnels, résidences, commerces, crèches et espaces communs par une équipe formée et équipée.",
    details: [
      "Nettoyage quotidien, hebdomadaire ou ponctuel",
      "Remise en état après travaux ou déménagement",
      "Produits efficaces respectueux de la santé",
    ],
    target: "Entreprises, particuliers, écoles",
  },
  {
    id: "desinfection",
    num: "03",
    title: "Désinfection sanitaire",
    category: "Hygiène & Santé",
    shortDesc:
      "Traitement antibactérien et virucide des surfaces, bureaux, salles d'accueil, écoles et espaces recevant du public.",
    details: [
      "Élimination des agents pathogènes et mauvaises odeurs",
      "Protocoles adaptés aux crèches et lieux sensibles",
      "Intervention rapide à Douala et périphérie",
    ],
    target: "Écoles, bureaux, cliniques, foyers",
  },
  {
    id: "deratisation",
    num: "04",
    title: "Dératisation",
    category: "Salubrité",
    shortDesc:
      "Lutte préventive et curative contre les rongeurs dans les habitations, magasins alimentaires, entrepôts et restaurants.",
    details: [
      "Diagnostic des points d'entrée et zones à risque",
      "Pose sécurisée de dispositifs certifiés",
      "Suivi post-intervention et conseils de prévention",
    ],
    target: "Commerces, entrepôts, résidences",
  },
  {
    id: "desinsectisation",
    num: "05",
    title: "Désinsectisation",
    category: "Salubrité",
    shortDesc:
      "Éradication ciblée des cafards, moustiques, fourmis, punaises de lit et insectes rampants ou volants.",
    details: [
      "Traitement par pulvérisation ou gel professionnel",
      "Protection durable de vos pièces de vie et cuisines",
      "Respect strict des consignes de sécurité",
    ],
    target: "Maisons, hôtels, restaurants",
  },
  {
    id: "apres-evenement",
    num: "06",
    title: "Nettoyage après événement",
    category: "ECO VEDES AFTER",
    shortDesc:
      "Vous vivez, vous travaillez, vous fêtez — nous nettoyons, trions et remettons vos salles et espaces en état impeccable.",
    details: [
      "Mariages, anniversaires, concerts, séminaires, kermesses",
      "Collecte, tri des bouteilles/emballages et évacuation",
      "Équipe mobilisable de nuit comme au petit matin",
    ],
    target: "Organisateurs, salles de fête, familles",
  },
];

export const SORTING_STREAMS = [
  { name: "Plastique", color: "#0077CC", bg: "#EFF6FF", examples: "Bouteilles, bidons, flacons, sacs propres" },
  { name: "Organique", color: "#16A34A", bg: "#F0FDF4", examples: "Épluchures, restes alimentaires, feuilles" },
  { name: "Papier", color: "#CA8A04", bg: "#FEFCE8", examples: "Cartons, journaux, cahiers, emballages papier" },
  { name: "Métal", color: "#475569", bg: "#F1F5F9", examples: "Canettes, boîtes de conserve, ferraille" },
  { name: "Déchets ultimes", color: "#DC2626", bg: "#FEF2F2", examples: "Déchets non recyclables orientés vers l'évacuation" },
] as const;

export type NewsCategory =
  | "ECO VEDES"
  | "L.I.C JEUX"
  | "Santé La Persévérance"
  | "Sport & Loisirs"
  | "Crèche Le Ciel Bleu"
  | "Communauté";

export interface NewsPost {
  id: string;
  title: string;
  category: NewsCategory;
  date: string;
  excerpt: string;
  content: string;
  image: string;
  featured?: boolean;
}

export const INITIAL_NEWS: NewsPost[] = [
  {
    id: "message-fin-annee-2026-voeux-2027",
    title: "Message de fin d'année 2026 : Merci à tous, et Bonne Année 2027 !",
    category: "Communauté",
    date: "2026-12-31",
    excerpt:
      "Toute la famille AC-VEDES, ECO VEDES et L.I.C remercie ses partenaires (CIELO, AFAM, MEU, EEC), la Mairie de Bangangté, les 500 ménages et toutes les familles pour cette belle année 2026.",
    content:
      "Chers partenaires, chers clients, chers bienfaiteurs, chers amis,\n\nAlors que cette année 2026 s'achève, toute la famille AC-VEDES, avec ses départements ECO VEDES et Ludothèque itinérante Cameroun (L.I.C), vous dit merci du fond du cœur.\n\n• L.I.C : dans les écoles, paroisses (avec les moniteurs du culte d'enfants de l'EEC), familles, entreprises, festivals de rue et mairies — merci en particulier à la Mairie de Bangangté et son maire, Mr Eric Aimée NIAT — plus de 5 000 à 6 000 enfants et parents ont profité de nos jeux et livres.\n• ECO VEDES : 500 ménages accompagnés à Douala (350 contributeurs) grâce à nos 6 agents volontaires rémunérés chaque jour.\n• Nos grands chantiers 2027 : équiper les 10 pièces du centre de santé La Persévérance de Ma'a Jérusalem (Mbam-et-Kim), sécuriser et éclairer le centre sportif de Logbessou Sodikombo, embellir la crèche-garderie et réaliser un forage d'eau pour le quartier.\n\nUn merci tout particulier à nos partenaires financiers : CIELO (Coopération internationale pour les équilibres locaux), AFAM (Association Franco-Africaine de la Moseil), MEU (Mission des Églises Unies) et EEC (Église Évangélique du Cameroun).\n\nBonne et heureuse année 2027 !\n\nMr NGASSAM TEGNA Ludovic Raymond — Président exécutif et chef des projets, AC-VEDES.",
    image: "/images/actu-noel-tous-poles.jpeg",
    featured: true,
  },
  {
    id: "collecte-triee-douala",
    title: "ECO VEDES : 500 ménages accompagnés pour la collecte triée à Douala",
    category: "ECO VEDES",
    date: "2026-12-28",
    excerpt:
      "Nos 6 agents volontaires rémunérés sillonnent Logbessou et Sodikombo avec nos tricycles équipés de 5 bacs de tri pour bâtir un environnement durable et sain.",
    content:
      "Avec ECO VEDES — Vers un Environnement Durable Et Sain, notre département hygiène, salubrité et assainissement accompagne déjà 500 ménages à Douala, dont 350 participent financièrement. Une équipe de 6 agents volontaires rémunérés assure le service chaque jour avec un tri en 5 flux : Plastique, Organique, Papier, Métal et Déchets ultimes.",
    image: "/images/collecte-triee-tricycle.jpeg",
  },
  {
    id: "centre-sante-perseverance-olembe",
    title: "Centre de Santé La Persévérance d'Olembé : Cité de Guérison",
    category: "Santé La Persévérance",
    date: "2026-12-27",
    excerpt:
      "Votre santé, notre priorité ! Personnel qualifié et à l'écoute, soins de qualité pour toute la famille, médicaments de qualité et examens médicaux fiables.",
    content:
      "Le Centre de Santé La Persévérance d'Olembé (« Cité de Guérison ») accueille patients, familles et voisins avec une équipe professionnelle engagée pour des soins de qualité, un accueil chaleureux, des examens médicaux fiables et un excellent rapport qualité-prix. En parallèle, AC-VEDES mobilise ses partenaires pour équiper les 10 pièces construites du centre de santé La Persévérance de Ma'a Jérusalem dans le Mbam-et-Kim.",
    image: "/images/centre-sante-perseverance.jpeg",
  },
  {
    id: "bon-debut-semaine-douala",
    title: "Bon début de semaine : une nouvelle chance de rendre Douala plus propre",
    category: "ECO VEDES",
    date: "2026-12-14",
    excerpt:
      "Vous vivez, vous travaillez, vous fêtez. Nous, on nettoie, on trie, on protège. Ensemble, gardons notre ville propre avec ECO VEDES AFTER.",
    content:
      "Chaque lundi, AC-VEDES et ECO VEDES rappellent que la propreté urbaine est l'affaire de tous. Que ce soit pour le nettoyage de vos bureaux, l'assainissement de votre quartier ou une remise en état après un événement festif (ECO VEDES AFTER), notre équipe reste joignable sur WhatsApp au 693 05 91 53. Code Marchand : 913344.",
    image: "/images/actu-bon-debut-semaine.jpeg",
  },
  {
    id: "hommage-victimes-yaounde",
    title: "Recueillement et solidarité : en mémoire des victimes de Yaoundé",
    category: "Communauté",
    date: "2026-12-26",
    excerpt:
      "AC-VEDES et ECO VEDES s'associent à la douleur des familles et rendent hommage aux Camerounaises disparues au Stade Militaire de Ngoa-Ekellé.",
    content:
      "Dans un élan de souvenir, de recueillement et de solidarité nationale, toute la famille AC-VEDES et ECO VEDES adresse ses sincères condoléances aux familles endeuillées suite au drame du 26 décembre au Stade Militaire de Ngoa-Ekellé à Yaoundé. Que leurs âmes reposent en paix.",
    image: "/images/actu-hommage-yaounde.jpeg",
  },
  {
    id: "voeux-noel-tous-poles",
    title: "Joyeux Noël et Bonne Année de la part d'AC-VEDES, L.I.C JEUX et ECO VEDES",
    category: "Communauté",
    date: "2026-12-24",
    excerpt:
      "Paix, joie et solidarité à toutes les familles, bénévoles, partenaires et enfants qui nous font confiance tout au long de l'année.",
    content:
      "Toute l'équipe d'AC-VEDES, de la Ludothèque Itinérante Cameroun (L.I.C JEUX) et d'ECO VEDES vous souhaite de merveilleuses fêtes de fin d'année. Continuons ensemble à faire grandir l'éducation, le jeu, la santé, la solidarité et la propreté dans nos quartiers. Contact : 698 89 96 80 / 677 75 00 49.",
    image: "/images/actu-noel-tous-poles.jpeg",
  },
  {
    id: "ludotheque-voiture-rouge",
    title: "Ludothèque Itinérante Cameroun : venez jouer, rire et gagner !",
    category: "L.I.C JEUX",
    date: "2026-12-10",
    excerpt:
      "Des animations ludiques, lectures, anniversaires, fêtes de Noël et festivals de rue pour offrir aux enfants des moments inoubliables.",
    content:
      "La Ludothèque Itinérante Cameroun (L.I.C JEUX), portée par l'association AC-VEDES, va vers les enfants dans les écoles, paroisses, familles, comités d'entreprise et quartiers. Des milliers d'enfants et de parents en ont déjà profité. Réservez nos animations au 698 89 96 80 ou 677 75 00 49.",
    image: "/images/actu-ludotheque-voiture.jpeg",
  },
  {
    id: "equipe-nettoyage-pro",
    title: "Service professionnel de nettoyage, désinfection et pré-collecte à Douala",
    category: "ECO VEDES",
    date: "2026-12-05",
    excerpt:
      "Une équipe équipée et réactive pour l'entretien de vos maisons, bureaux, événements et la pré-collecte des ordures ménagères.",
    content:
      "Un environnement propre, une vie en bonne santé. Nos agents interviennent pour le nettoyage, la désinfection, la dératisation, la désinsectisation, le nettoyage après événement et la pré-collecte des ordures à Douala. Contactez-nous au 693 05 91 53 ou par e-mail à acvedes@gmail.com.",
    image: "/images/hero-equipe-nettoyage.jpeg",
  },
];

export function formatDateFr(iso: string): string {
  const parts = iso.split("-");
  if (parts.length !== 3) return iso;
  const months = [
    "janvier",
    "février",
    "mars",
    "avril",
    "mai",
    "juin",
    "juillet",
    "août",
    "septembre",
    "octobre",
    "novembre",
    "décembre",
  ];
  const m = Number(parts[1]) - 1;
  const d = Number(parts[2]);
  if (m < 0 || m > 11 || Number.isNaN(d)) return iso;
  return `${d} ${months[m]} ${parts[0]}`;
}

export function buildWhatsAppUrl(message: string, phoneRaw: string = ORG.whatsappRaw): string {
  return `https://wa.me/${phoneRaw}?text=${encodeURIComponent(message)}`;
}
