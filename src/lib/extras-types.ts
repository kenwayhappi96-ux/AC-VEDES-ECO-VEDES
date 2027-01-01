import { ORG } from "./data";

export type GreetingTheme = "navy" | "sky" | "green";
export type GreetingTitleSize = "md" | "lg" | "xl";
export type GreetingTextTone = "dark" | "navy" | "emerald";

export interface GreetingConfig {
  enabled: boolean;
  startDate?: string;
  endDate?: string;
  theme?: GreetingTheme;
  titleSize?: GreetingTitleSize;
  textTone?: GreetingTextTone;
  badgeFr: string;
  badgeEn: string;
  titleFr: string;
  titleEn: string;
  bodyFr: string;
  bodyEn: string;
  signatureName: string;
  signatureRoleFr: string;
  signatureRoleEn: string;
}

export interface CrecheFormula {
  id: string;
  badge: string;
  title: string;
  points: string[];
}

export interface CrechePhoto {
  src: string;
  caption: string;
}

export interface CrecheConfig {
  statusBadge: string;
  hours: string;
  capacity: string;
  registrationFee: string;
  monthlyFee: string;
  annualFee: string;
  paymentInfo: string;
  location: string;
  phones: string;
  formulas: CrecheFormula[];
  gallery: CrechePhoto[];
}

export type JobType = "Formation" | "Emploi" | "Stage" | "Bénévolat";

export interface JobOffer {
  id: string;
  title: string;
  type: JobType;
  location: string;
  durationOrContract: string;
  deadline: string;
  open: boolean;
  summary: string;
  highlights: string[];
  image: string;
  contactPhone: string;
  contactEmail: string;
}

export interface PartnerItem {
  id: string;
  name: string;
  role: string;
  logo?: string;
  website?: string;
}

export type ProjectStatus = "funding" | "ongoing";

export interface ProjectItem {
  id: string;
  title: string;
  status: ProjectStatus;
  category: string;
  location: string;
  summary: string;
  needs: string[];
  budget?: string;
  image?: string;
}

export interface SanteConfig {
  promoter: string;
  address: string;
  phone: string;
  gallery: CrechePhoto[];
}

export const DEFAULT_GREETING_CONFIG: GreetingConfig = {
  enabled: true,
  startDate: "2026-12-01",
  endDate: "2027-01-31",
  theme: "navy",
  titleSize: "lg",
  textTone: "dark",
  badgeFr: "Message officiel · Vœux 2027",
  badgeEn: "Official Message · 2027 Greetings",
  titleFr: "Merci, et bonne année 2027 !",
  titleEn: "Thank you, and Happy New Year 2027!",
  bodyFr:
    "Chers membres de l'équipe **AC-VEDES**, **ECO VEDES** et **Ludothèque itinérante Cameroun**, chers partenaires et amis,\n\nAu moment où 2026 se termine, je tiens à vous dire merci, du fond du cœur.\n\nMerci à nos agents d'ECO VEDES, qui font un travail difficile et discret dans les quartiers de Douala. Grâce à vous, des centaines de familles vivent dans un cadre plus propre et plus sain.\n\nMerci aux animateurs et aux volontaires de la Ludothèque itinérante, qui ont fait sourire des milliers d'enfants dans les écoles, les paroisses, les familles et les rues de nos quartiers.\n\nMerci à tous les volontaires et à tous ceux qui, dans l'ombre, portent nos projets : le centre de santé La Persévérance, le centre multisports, la crèche et le forage.\n\nVotre engagement, votre patience et votre bonne humeur sont la vraie force d'AC-VEDES. En 2027, nous continuerons à avancer ensemble, avec encore plus d'unité, de rigueur et de cœur.\n\nJe vous souhaite à chacun, ainsi qu'à vos familles, une année de santé, de paix, de joie et de réussite. **Bonne et heureuse année 2027 !**",
  bodyEn:
    "Dear members of the **AC-VEDES**, **ECO VEDES** and **Itinerant Playlibrary Cameroon** teams, dear partners and friends,\n\nAs 2026 comes to an end, I want to say thank you from the bottom of my heart.\n\nThank you to our ECO VEDES agents, who do difficult and quiet work in the neighborhoods of Douala. Thanks to you, hundreds of families live in a cleaner and healthier environment.\n\nThank you to the facilitators and volunteers of the Itinerant Playlibrary, who have brought smiles to thousands of children in schools, parishes, families and the streets of our neighborhoods.\n\nThank you to all the volunteers, and to everyone who, behind the scenes, carries our projects: the La Persévérance health center, the multisports center, the daycare center and the borehole.\n\nYour commitment, your patience and your good humor are the true strength of AC-VEDES. In 2027, we will keep moving forward together, with even more unity, rigor and heart.\n\nI wish each of you, and your families, a year of health, peace, joy and success. **Happy New Year 2027!**",
  signatureName: ORG.presidentName,
  signatureRoleFr: "Président exécutif et chef des projets, AC-VEDES",
  signatureRoleEn: "Executive President and Head of Projects, AC-VEDES",
};

export const DEFAULT_CRECHE_CONFIG: CrecheConfig = {
  statusBadge: "Inscriptions 2026–2027 ouvertes · Places disponibles",
  hours: "7h30 – 17h30 (Lundi – Vendredi)",
  capacity: "20 enfants",
  registrationFee: "15 000 FCFA",
  monthlyFee: "20 000 FCFA / mois",
  annualFee: "200 000 FCFA / an (payable en 3 tranches)",
  paymentInfo: `Orange Money accepté · Code Marchand AC-VEDES : ${ORG.merchantCode}`,
  location: "Logbessou après Carrefour Bangou / Gendarmerie Sodikombo — Centre Sportif AC-VEDES, Douala 5e",
  phones: `${ORG.phoneLic1} / ${ORG.phoneLic2}`,
  formulas: [
    {
      id: "creche",
      badge: "3 mois – 3 ans",
      title: "Crèche — École des tout-petits",
      points: [
        "Accueil quotidien de 7h30 à 17h30 (Lundi – Vendredi)",
        "Activités d'éveil : motricité, chansons, histoires douces, dessin",
        "Repas sains et équilibrés + temps de sieste encadré",
        "Suivi pédagogique personnalisé et bienveillant",
      ],
    },
    {
      id: "garderie",
      badge: "2 – 6 ans · Soir & Vacances",
      title: "Garderie périscolaire & vacances",
      points: [
        "Accueil après l'école jusqu'en fin de journée",
        "Ouvert pendant les vacances scolaires",
        "Jeux éducatifs, dessin, sport léger et goûter inclus",
        "Espace clos, propre et sécurisé pour rassurer les parents",
      ],
    },
    {
      id: "halte",
      badge: "Quelques heures · Dépannage",
      title: "Halte-garderie flexible",
      points: [
        "Garde ponctuelle pour quelques heures sans stress",
        "Idéal pour courses, rendez-vous professionnels ou imprévus",
        "Encadrement par la même équipe qualifiée AC-VEDES",
        "Accueil flexible du lundi au samedi selon vos besoins",
      ],
    },
  ],
  gallery: [
    {
      src: "/images/creche-batiment-equipe.jpeg",
      caption: "Nouveau visage de la Crèche-Garderie Le Ciel Bleu & salle d'éveil à Logbessou",
    },
    {
      src: "/images/creche-cadre-tarifs.jpeg",
      caption: "Cadre sécurisé, espace de jeux éducatifs et dortoir adapté aux tout-petits",
    },
    {
      src: "/images/creche-3-formules.jpeg",
      caption: "Nos 3 formules d'accueil : Crèche, Garderie et Halte-garderie",
    },
    {
      src: "/images/creche-affiche-officielle.jpeg",
      caption: "Inscriptions 2026–2027 ouvertes — 15 ans au service de l'enfance",
    },
  ],
};

export const DEFAULT_JOBS_CONFIG: JobOffer[] = [
  {
    id: "projet-patisserie-vendeurs-producteurs",
    title: "Projet Pâtisserie & Auto-emploi — Recrutement de Producteurs & Vendeurs de Beignets",
    type: "Emploi",
    location: "Centre AC-VEDES — Logbessou Sodikombo, Douala 5e",
    durationOrContract: "Auto-emploi · Temps plein",
    deadline: "Recrutement en cours · Postulez maintenant",
    open: true,
    summary:
      "Dans le cadre de notre nouveau projet de pâtisserie visant l'auto-emploi des jeunes à Douala, AC-VEDES recherche activement des producteurs et des vendeurs de beignets motivés, sérieux et dynamiques.",
    highlights: [
      "Postes ouverts : Producteurs de beignets & Vendeurs de beignets",
      "Encadrement et accompagnement vers l'autonomie financière",
      "Ouvert aux jeunes motivés, avec ou sans diplôme",
      "Prise de poste rapide à Logbessou Sodikombo (Douala 5e)",
    ],
    image: "/images/emploi-formation-beignets.jpeg",
    contactPhone: "+237 6 98 89 96 80",
    contactEmail: "acvedes@gmail.com",
  },
  {
    id: "formation-beignets-3mois",
    title: "Formation pratique en 3 mois — Production des Beignets & Insertion des Jeunes",
    type: "Formation",
    location: "Centre AC-VEDES de Logbessou Sodikombo, Douala 5e",
    durationOrContract: "3 mois · 100 % pratique",
    deadline: "Inscriptions ouvertes · Places limitées",
    open: true,
    summary:
      "Jeunes avec ou sans diplôme, vous cherchez un emploi ou une activité rentable ? AC-VEDES vous forme en 3 mois à la production professionnelle de beignets pour devenir patron de vous-même.",
    highlights: [
      "Formation pratique à 100 % au Centre AC-VEDES",
      "Opérationnel et autonome au bout de 3 mois",
      "Ouvert à tous les jeunes, avec ou sans diplôme",
      "Accompagnement à l'insertion professionnelle",
    ],
    image: "/images/emploi-formation-beignets.jpeg",
    contactPhone: "+237 6 77 75 00 49",
    contactEmail: "contact@acvedes.org",
  },
  {
    id: "responsable-centre-sportif",
    title: "Responsable de Gestion, Vente et Animation — Centre Sportif AC-VEDES",
    type: "Emploi",
    location: "Logbessou (après Carrefour Bangou / Gendarmerie Sodikombo), Douala 5e",
    durationOrContract: "Temps plein · Logement sur place gratuit",
    deadline: "Candidatures ouvertes / Vivier",
    open: true,
    summary:
      "Le Centre Sportif et de Loisirs AC-VEDES recrute un(e) responsable polyvalent(e) pour gérer l'accueil, la production/vente et l'animation des activités sportives et ludiques pour enfants et jeunes.",
    highlights: [
      "Gestion des tickets d'entrée et comptabilité quotidienne",
      "Production et vente de beignets et yaourts",
      "Animation de jeux, loisirs et organisation des tournois sportifs",
      "Avantage inclus : logement sur place gratuit",
    ],
    image: "/images/emploi-centre-sportif.jpeg",
    contactPhone: "+237 6 98 89 96 80",
    contactEmail: "contact@acvedes.org",
  },
];

export const DEFAULT_PARTNERS_CONFIG: PartnerItem[] = [
  {
    id: "afd",
    name: "AFD",
    role: "Agence Française de Développement — Partenaire financier",
    logo: "/images/partner-afd.svg",
  },
  {
    id: "cielo",
    name: "C.I.E.LO",
    role: "Association humanitaire — Coopération internationale pour les équilibres locaux",
    logo: "/images/partner-cielo.png",
  },
  {
    id: "afam",
    name: "AFAM",
    role: "Association Franco-Africaine de la Moselle — Solidarité et Partage",
    logo: "/images/partner-afam.jpeg",
  },
  {
    id: "meu",
    name: "MEU / VEM",
    role: "Mission des Églises Unies (Vereinte Evangelische Mission)",
    logo: "/images/partner-meu.jpeg",
  },
  {
    id: "eec",
    name: "EEC",
    role: "Église Évangélique du Cameroun",
    logo: "/images/partner-eec.jpeg",
  },
];

export const DEFAULT_PROJECTS_CONFIG: ProjectItem[] = [
  {
    id: "creation-forage-eau",
    title: "Création d'un forage d'eau potable pour le quartier",
    status: "funding",
    category: "Eau & Santé",
    location: "Logbessou Sodikombo, Douala 5e",
    summary:
      "Installer un forage communautaire durable au Centre AC-VEDES pour alimenter la crèche-garderie, le centre sportif et les familles riveraines en eau potable.",
    needs: [
      "Forage et pompe immergée",
      "Château d'eau et réseau de distribution",
      "Point d'accès public sécurisé pour les ménages",
    ],
  },
  {
    id: "rehabilitation-centre-multisports",
    title: "Réhabilitation du Centre Multisports et de Loisirs",
    status: "funding",
    category: "Sport & Jeunesse",
    location: "Logbessou Sodikombo, Douala 5e",
    summary:
      "Remise à niveau complète de l'espace sportif qui accueille les jeunes et les tournois communautaires afin de le rendre plus sûr, fonctionnel et accueillant.",
    needs: [
      "Remplacement des grilles de clôture",
      "Réfection du sol et des murs d'enceinte",
      "Réfection des poteaux, buts (goals) et filets",
      "Traçage et marquage des disciplines sportives",
    ],
  },
  {
    id: "plaques-equipement-creche",
    title: "Plaques d'orientation et équipement de la Crèche Le Ciel Bleu",
    status: "funding",
    category: "Petite Enfance",
    location: "Logbessou Sodikombo, Douala 5e",
    summary:
      "Améliorer la visibilité de la crèche-garderie dans le quartier et renforcer le matériel pédagogique et de confort pour l'éveil des tout-petits.",
    needs: [
      "Fabrication et pose de plaques d'orientation",
      "Équipement pédagogique et mobilier adapté",
      "Jeux d'éveil et aménagement de l'aire de jeu",
    ],
    image: "/images/creche-batiment-equipe.jpeg",
  },
  {
    id: "centre-formation-petits-metiers",
    title: "Création d'un Centre de Formation aux Petits Métiers",
    status: "funding",
    category: "Formation & Auto-emploi",
    location: "Logbessou Sodikombo, Douala 5e",
    summary:
      "Offrir aux jeunes avec ou sans diplôme des formations pratiques courtes (pâtisserie, artisanat, services) pour favoriser leur insertion professionnelle et l'auto-emploi.",
    needs: [
      "Aménagement des ateliers pratiques",
      "Matériel de formation (pâtisserie & petits métiers)",
      "Bourses d'accompagnement pour les jeunes vulnérables",
    ],
    image: "/images/emploi-formation-beignets.jpeg",
  },
  {
    id: "equipement-sante-maa-jerusalem",
    title: "Équipement du Centre de Santé La Persévérance",
    status: "funding",
    category: "Santé",
    location: "Ma'a Jérusalem, Mbam-et-Kim",
    summary:
      "Les 10 pièces du centre de santé sont déjà construites. Nous recherchons des partenaires pour l'équiper afin de rapprocher les soins essentiels des villages.",
    needs: [
      "Lits d'hospitalisation et matériel de consultation",
      "Équipements de laboratoire et pharmacie",
      "Approvisionnement initial en médicaments essentiels",
    ],
    image: "/images/centre-sante-perseverance.jpeg",
  },
  {
    id: "ecovedes-precollecte-500-menages",
    title: "Pré-collecte triée & salubrité urbaine ECO VEDES",
    status: "ongoing",
    category: "Environnement",
    location: "Logbessou & Sodikombo PK13, Douala",
    summary:
      "Accompagnement quotidien de 500 ménages (dont 350 contributeurs) par 6 agents volontaires rémunérés équipés de tricycles de tri en 5 flux, en partenariat avec la Ville de Douala.",
    needs: [
      "500 ménages accompagnés au quotidien",
      "6 agents volontaires rémunérés sur le terrain",
      "Sensibilisation au tri dans les écoles et quartiers",
    ],
    image: "/images/collecte-triee-tricycle.jpeg",
  },
  {
    id: "projet-patisserie-auto-emploi",
    title: "Projet Pâtisserie & Formation 3 mois à l'auto-emploi",
    status: "ongoing",
    category: "Formation & Auto-emploi",
    location: "Centre AC-VEDES, Douala 5e",
    summary:
      "Programme actif de formation pratique en 3 mois à la production et vente de beignets et yaourts pour permettre aux jeunes de devenir autonomes.",
    needs: [
      "Formation pratique 100 % sur le terrain",
      "Recrutement actif de producteurs et vendeurs",
      "Insertion rapide sans condition de diplôme",
    ],
    image: "/images/emploi-formation-beignets.jpeg",
  },
  {
    id: "ludotheque-itinerante-lic",
    title: "Ludothèque Itinérante Cameroun (L.I.C JEUX)",
    status: "ongoing",
    category: "Éducation & Jeux",
    location: "Douala, Bangangté & communes partenaires",
    summary:
      "Animations ludiques, lecture, fêtes de Noël et festivals de rue pour des milliers d'enfants dans les écoles, paroisses, familles et mairies.",
    needs: [
      "Interventions dans les écoles, paroisses et entreprises",
      "Partenariat régulier avec la Mairie de Bangangté",
      "Éveil citoyen et social par le jeu",
    ],
    image: "/images/actu-ludotheque-voiture.jpeg",
  },
];

export const DEFAULT_SANTE_CONFIG: SanteConfig = {
  promoter: "Mme Nicole Solange TAHANE (Promotrice)",
  address: "Olembé, Cité de la Guérison — BP 25141 Messa, Yaoundé",
  phone: "+237 6 77 57 44 71",
  gallery: [
    {
      src: "/images/centre-sante-perseverance.jpeg",
      caption: "Centre de Santé La Persévérance d'Olembé — Cité de la Guérison",
    },
    {
      src: "/images/voeux-2027-sante-perseverance.jpeg",
      caption: "Mme Nicole Solange TAHANE et toute l'équipe du Centre de Santé La Persévérance",
    },
  ],
};
