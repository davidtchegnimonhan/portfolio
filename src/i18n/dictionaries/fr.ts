import type {
  CreationCategory,
  InterestId,
  ProjectCategory,
  ProjectId,
  NavId,
  SectionId,
  SkillGroupId,
  SpokenLanguageCode,
} from "@/content/data";

/** Version française, qui fixe la forme du dictionnaire. Aucun tiret cadratin. */
export const fr = {
  meta: {
    title: "David Tchegnimonhan | Entrepreneur, fondateur d’IT'S et d’ALTYD",
    description:
      "David Tchegnimonhan, entrepreneur béninois, fondateur d’IT'S et d’ALTYD, chrétien fervent et auteur de poèmes. EPITECH, logiciel, IA et cybersécurité.",
    keywords: [
      "David Tchegnimonhan",
      "entrepreneur béninois",
      "fondateur IT'S",
      "fondateur ALTYD",
      "poèmes de David Tchegnimonhan",
      "poésie chrétienne béninoise",
      "entrepreneur chrétien",
      "informatique Bénin",
      "développement logiciel",
      "intelligence artificielle",
      "cybersécurité Bénin",
      "cybersécurité défensive",
      "SOC",
      "SIEM",
      "analyse de journaux",
      "Epitech Bénin",
      "SOC-Lite",
    ],
  },

  sections: {
    about: "À propos",
    experience: "Parcours",
    skills: "Compétences",
    projects: "Projets",
    creations: "Créations",
    events: "Événements",
    certifications: "Certifications",
    writing: "Écriture",
    contact: "Contact",
  } satisfies Record<SectionId | NavId, string>,

  ui: {
    openMenu: "Ouvrir le menu",
    closeMenu: "Fermer le menu",
    toLight: "Passer en thème clair",
    toDark: "Passer en thème sombre",
    language: "Langue",
    switchLanguage: "Read in English",
    home: "Accueil",
    backHome: "Retour à l’accueil",
    backTop: "Retour en haut",
    all: "Tous",
    filter: "Filtrer",
    mainNav: "Navigation principale",
    cv: "CV",
    downloadCv: "Télécharger le CV",
  },

  hero: {
    label: ["Cybersécurité", "SOC", "Réseaux"],
    /** Deuxième ligne du titre géant : ce que je fais, pas un titre que je m'attribue. */
    tagline: "Cyber & SOC",
    badge: "Cybersécurité · Linux · Réseaux",
    city: "Cotonou, Bénin",
    scroll: "Descendre vers la présentation",
    photoAlt: "Portrait de David Tchegnimonhan",
    heading: "Étudiant en informatique à EPITECH Bénin, fondateur d’IT'S, intéressé par le développement logiciel, l’intelligence artificielle et la cybersécurité",
  },

  about: {
    statement:
      "Je me forme à la cybersécurité des systèmes et des réseaux, avec un intérêt particulier pour le SOC, l’analyse de journaux et la détection. Mon expérience en développement m’aide à comprendre les applications et services que je veux sécuriser.",
    intro:
      "Étudiant en troisième année du Programme Grande École à Epitech Bénin, parcours Réseau. Je développe SOC-Lite, un prototype SIEM qui analyse des journaux Apache et Nginx et repère des tentatives de force brute. Le développement web et logiciel constitue mon socle technique ; la création graphique reste un intérêt complémentaire.",
    quote:
      "Mon objectif est de contribuer à des équipes de sécurité en reliant compréhension des systèmes, analyse des traces et automatisation de la détection.",
    offense: "Comprendre l’attaque",
    defense: "Tenir la défense",
    offenseItems: ["Reconnaissance", "Exploitation web", "Protocoles", "Élévation"],
    defenseItems: ["Journalisation", "Détection", "SIEM", "Réponse à incident"],
    blocks: [
      {
        kicker: "Axe actuel",
        title: "Détecter",
        meta: "Blue Team · SOC · SIEM",
        text: "Je travaille l’analyse de journaux, la détection de comportements suspects et la compréhension des réseaux. Avec SOC-Lite, je transforme ces apprentissages en un outil concret de supervision.",
      },
      {
        kicker: "Socle technique",
        title: "Construire",
        meta: "Développement web et logiciel",
        text: "Mes projets en Python, C, C++, JavaScript et PHP m’ont appris à comprendre le fonctionnement des applications, des services et des données que l’on doit ensuite protéger.",
      },
      {
        kicker: "À terme",
        title: "Protéger",
        meta: "IT'S · innovation technologique",
        text: "IT'S (Innovation Technologique Sanctuary) conçoit des solutions numériques innovantes en développement logiciel, intelligence artificielle et cybersécurité.",
      },
    ],
  },

  experience: {
    lede: "Innovation technologique, développement logiciel et cybersécurité, puis mes autres expériences.",
    educationTitle: "Formation",
    items: {
      itsanctuary: {
        role: "Fondateur, entreprise d’innovation technologique",
        period: "En cours",
        place: "IT'S (Innovation Technologique Sanctuary), Cotonou",
        text: "Entreprise technologique qui conçoit des solutions numériques innovantes dans le développement logiciel, l’intelligence artificielle et la cybersécurité.",
      },
      vartlab: {
        role: "Développeur web et mobile, freelance",
        period: "Depuis août 2026",
        place: "VARTLAB, Abomey-Calavi",
        text: "Je développe la plateforme interne de suivi et de pilotage de VARTLAB : projets, objectifs, équipes, activités, prospects et clients, zones commerciales et indicateurs de performance, à partir des données réelles de l’entreprise. Front-end, back-end, base de données et intégration des données, avec à terme les données agricoles et les parcelles.",
      },
      mlc: {
        role: "Community manager",
        period: "Février à avril 2026",
        place: "MLC, My English Hub, cabinet de langues",
        text: "Animation des réseaux sociaux du cabinet : calendrier de publication, visuels et messages pour les fêtes et les temps forts de l’année.",
      },
      moc: {
        role: "Stagiaire développeur web",
        period: "Juillet à novembre 2025",
        place: "Market Options Center, Abomey-Calavi",
        text: "Stage de cinq mois en développement web : intégration de maquettes Figma avec PHP, MySQL et Tailwind CSS.",
      },
    },
    education: {
      bac: {
        role: "Baccalauréat série D",
        period: "Juillet 2024",
        place: "Complexe Scolaire Évangélique Béraka, Cocotomey",
        text: "",
      },
      "epitech-tek1": {
        role: "Programme Grande École, première année (Tek1)",
        period: "Septembre 2024 – 2025",
        place: "Epitech Bénin, Cotonou",
        text: "Début du cursus informatique orienté projets.",
      },
      "epitech-tek2": {
        role: "Programme Grande École, deuxième année (Tek2)",
        period: "2025 – 2026",
        place: "Epitech Bénin, Cotonou",
        text: "Poursuite du cursus par des projets de développement et de systèmes.",
      },
      "epitech-tek3": {
        role: "Programme Grande École, troisième année (Tek3 Réseau)",
        period: "Depuis septembre 2026",
        place: "Epitech Bénin, Cotonou",
        text: "Année en cours, parcours Réseau.",
      },
    },
  },

  skills: {
    lede: "Ce que j’utilise au quotidien, classé par usage.",
    groups: {
      languages: "Langages & frameworks",
      tools: "Outils",
      design: "Design & création",
      security: "Cybersécurité",
    } satisfies Record<SkillGroupId, string>,
    details: {
      siem: "Parsing de logs Apache et Nginx, détection de force brute",
      pentest: "En progression, sur la feuille de route ci-dessous",
      ctf: "Hack The Box, TryHackMe",
    },
    roadmap: "Feuille de route",
  },

  languages: {
    lede: "Les langues que je comprends.",
    names: {
      fr: "Français",
      en: "Anglais",
      fon: "Fon",
      zh: "Chinois",
      es: "Espagnol",
    } satisfies Record<SpokenLanguageCode, string>,
  },

  projects: {
    lede: "Projets personnels et projets EPITECH, séparés.",
    featured: "Sélection",
    seeAll: "Voir tous les projets",
    pageLede: "Mes projets personnels, professionnels et EPITECH, complétés par les dépôts GitHub publics marqués « portfolio ».",
    repo: "Voir le dépôt",
    deployed: "Voir le projet en ligne",
    onRequest: "Détails sur demande",
    article: "Lire l’article",
    highlight: "Projet phare",
    groups: {
      professional: { label: "Projets professionnels", lede: "Livrés pour des clients, en freelance ou en stage." },
      personal: { label: "Projets personnels", lede: "Outils, produits et entreprises que je lance moi-même." },
      epitech: { label: "Projets EPITECH", lede: "Livrés en équipe, dans le cadre du cursus." },
    } satisfies Record<ProjectCategory, { label: string; lede: string }>,
    items: {
      "soc-lite": {
        kind: "SIEM léger",
        summary:
          "Prototype de SIEM pour les structures sans budget SOC : parsing des journaux Apache et Nginx, détection des tentatives de force brute, tableau de bord de supervision.",
      },
      altyd: {
        kind: "Marque streetwear",
        summary:
          "Marque de streetwear afro-inspirée fondée à Cotonou, avec une identité de marque, des créations et ses premières ventes. L’ambition est de bâtir une communauté fidèle et d’étendre progressivement la distribution à l’international.",
      },
      itsanctuary: {
        kind: "Entreprise d’innovation technologique",
        summary:
          "Fondée par David Tchegnimonhan, IT'S conçoit des solutions numériques en développement logiciel, intelligence artificielle et cybersécurité. À long terme, l’ambition est de développer des produits propriétaires et un écosystème d’innovation.",
      },
      "password-generator": {
        kind: "Outil en C",
        summary: "Générateur de mots de passe écrit en C, en train d’évoluer vers un produit plus large.",
      },
      "vartlab-platform": {
        kind: "Plateforme de pilotage",
        summary:
          "La plateforme interne de VARTLAB : projets, objectifs, équipes, activités, prospects et clients, zones commerciales et indicateurs, à partir des données réelles de l’entreprise. Front-end React, API REST en FastAPI, PostgreSQL avec SQLAlchemy et Alembic, gestion des utilisateurs, des rôles et des permissions côté serveur.",
      },
      zappy: {
        kind: "Interface graphique",
        summary:
          "Interface graphique du jeu réseau Zappy : la carte, les ressources et les joueurs affichés à partir du protocole du serveur.",
      },
      geoemploi: {
        kind: "Emploi géolocalisé",
        summary:
          "Mise en relation entre demandeurs d’emploi et employeurs sur une carte. J’ai tenu le front-end : carte Leaflet sur tuiles IGN, design system Tailwind et écrans.",
      },
      dashboard: {
        kind: "Plateforme de widgets",
        summary: "Un tableau de bord composé de widgets que chaque utilisateur choisit et configure.",
      },
    } satisfies Record<ProjectId, { kind: string; summary: string }>,
  },

  creations: {
    lede: "Flyers, affiches et identités visuelles.",
    seeAll: "Voir toutes les créations",
    pageLede: "Mes créations graphiques : flyers d’événements, affiches et identités visuelles. Cliquez sur un visuel pour l’ouvrir en grand.",
    categories: {
      flyers: "Flyers",
      posters: "Affiches",
      social: "Réseaux sociaux",
      branding: "Identité visuelle",
      other: "Autres supports",
    } satisfies Record<CreationCategory, string>,
    open: "Ouvrir",
    close: "Fermer",
    previous: "Précédent",
    next: "Suivant",
    empty: "Les visuels arrivent bientôt.",
  },

  events: {
    lede: "EPIHACK, hackathons et compétitions : mes expériences collectives en sécurité, technologie et projets.",
    kinds: {
      hackathon: "Hackathon",
      competition: "Compétition",
      community: "Communauté",
      campaign: "Campagne",
      association: "Association",
    },
    seePost: "Voir la publication",
    empty: "Les événements arrivent bientôt.",
    showAll: "Voir tous les événements",
    showLess: "Réduire la liste",
  },

  certifications: {
    lede: "Chaque certification se vérifie à la source.",
    issued: "Obtenue",
    expires: "Valide jusqu’au",
    credential: "Identifiant",
    verify: "Vérifier",
    certificate: "Certificat",
    roadmap: "En préparation",
    empty: "Les certifications arrivent bientôt.",
  },

  writing: {
    lede: "Des poèmes, des textes, et des articles publiés sur Medium.",
    poem: "Poème",
    text: "Texte",
    list: "Poèmes",
    poemsLabel: "Poèmes",
    textsLabel: "Textes",
    note: "",
    articles: "Articles sur Medium",
    readOnMedium: "Lire sur Medium",
    allArticles: "Tous les articles",
    articlesUnavailable: "Le flux est indisponible pour le moment. Retrouvez mes articles directement sur Medium.",
    noPoems: "Les poèmes arrivent bientôt.",
    seeAll: "Lire mes poèmes et mes textes",
  },

  interests: {
    lede: "Hors écran",
    items: {
      reading: "Lecture",
      writing: "Écriture, poésie",
      tennis: "Tennis",
      music: "Musique",
      design: "Design & streetwear",
    } satisfies Record<InterestId, string>,
  },

  contact: {
    lede: "Stage, mission ou question technique : écrivez-moi.",
    publicProfile: "Profil public",
    formTitle: "Écrire un message",
    direct: "Ou directement",
    name: "Nom",
    email: "E-mail",
    subject: "Sujet",
    subjectPlaceholder: "Stage, mission, collaboration…",
    message: "Message",
    send: "Envoyer",
    sending: "Envoi…",
    sent: "Message envoyé. Je vous réponds rapidement.",
    privacy: "Message conservé dans le backoffice. Voir la politique de confidentialité.",
    errors: {
      name: "Indiquez votre nom.",
      email: "Cette adresse e-mail ne semble pas valide.",
      subject: "Le sujet est trop long.",
      message: "Votre message doit faire au moins 10 caractères.",
      rate: "Trop de messages envoyés. Réessayez dans quelques minutes.",
      unavailable: "L’envoi est momentanément indisponible. Écrivez-moi directement par e-mail.",
      generic: "L’envoi a échoué. Réessayez, ou écrivez-moi directement par e-mail.",
    },
  },

  footer: {
    status: "disponible",
    rights: "Tous droits réservés",
  },
};

export type Dictionary = typeof fr;
