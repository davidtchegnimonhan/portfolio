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
    title: "David Tchegnimonhan | Étudiant EPITECH Bénin · SOC et sécurité des infrastructures",
    description:
      "Étudiant en informatique à EPITECH Bénin, parcours Tek3 Réseau, David Tchegnimonhan construit des prototypes comme SOC-Lite et apprend la sécurité défensive, le SOC et l’analyse de journaux. Il est fondateur et CEO d’IT'S (Innovation Technologique Sanctuary).",
    keywords: [
      "David Tchegnimonhan",
      "étudiant EPITECH Bénin",
      "Tek3 Réseau",
      "cybersécurité",
      "SOC",
      "sécurité des infrastructures",
      "analyse de journaux",
      "SIEM",
      "SOC-Lite",
      "développement logiciel",
      "intelligence artificielle",
      "entrepreneuriat technologique",
      "IT'S",
      "Innovation Technologique Sanctuary",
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
    label: ["Cybersécurité en formation", "SOC", "Réseaux"],
    /** Deuxième ligne du titre géant : ce que je fais, pas un titre que je m'attribue. */
    tagline: "Comprendre · Construire · Sécuriser",
    badge: "Cybersécurité en formation · SOC · Réseaux",
    city: "Cotonou, Bénin",
    scroll: "Descendre vers la présentation",
    photoAlt: "Portrait de David Tchegnimonhan",
    heading: "Étudiant en informatique à EPITECH Bénin, parcours Réseau, fondateur et CEO d’IT'S et en apprentissage vers le SOC et la sécurité des infrastructures",
  },

  about: {
    statement:
      "J’étudie l’informatique à EPITECH Bénin, en parcours Réseau. Ce qui m’intéresse d’abord, c’est de comprendre comment une machine, un service et un réseau fonctionnent avant de chercher à les protéger. Le développement me sert de terrain d’apprentissage : quand j’écris un script ou une application, je vois plus clairement les traces, les erreurs de configuration et les points qu’une équipe SOC doit surveiller.",
    intro:
      "Mon parcours suit trois étapes : comprendre les systèmes, construire des solutions, puis sécuriser les infrastructures. À EPITECH Bénin, je travaille les bases réseau et système. À travers Python, C, JavaScript, PHP et le web, j’apprends à relier le code aux services exposés. Avec SOC-Lite, je commence à transformer cette compréhension en détection : le prototype analyse des journaux Apache, détecte des tentatives de force brute et reste en cours de développement. Le support Nginx figure dans la roadmap du dépôt. En parallèle, j’ai fondé IT'S (Innovation Technologique Sanctuary), une entreprise technologique qui couvre le développement logiciel et web, l’intelligence artificielle, la cybersécurité, le design graphique, la production vidéo, la formation technologique, la robotique et les produits numériques.",
    quote:
      "Mon objectif est de progresser vers des équipes SOC ou vers la sécurité des infrastructures, en apportant une base de développement, une curiosité pour les systèmes et l’habitude de vérifier avant d’affirmer.",
    offense: "Comprendre le système",
    defense: "Sécuriser l’infrastructure",
    offenseItems: ["Systèmes", "Réseaux", "Journalisation", "Configuration"],
    defenseItems: ["Détection", "SOC", "Durcissement", "Réponse à incident"],
    blocks: [
      {
        kicker: "01 · Comprendre",
        title: "Les systèmes",
        meta: "Réseau · Système · Développement",
        text: "Je commence par le fonctionnement réel : processus, services, flux réseau et traces laissées par une application. Cette base rend la sécurité plus concrète, parce qu’elle permet de distinguer un comportement attendu d’un signal suspect.",
      },
      {
        kicker: "02 · Construire",
        title: "Des solutions",
        meta: "Python · Web · Prototypes",
        text: "J’apprends aussi en écrivant. Les projets en Python, C, JavaScript, PHP et TypeScript me servent à comprendre le code, les données et les services que l’on doit ensuite protéger. SOC-Lite est l’exemple le plus direct de ce lien entre développement et sécurité.",
      },
      {
        kicker: "03 · Sécuriser",
        title: "Les infrastructures",
        meta: "SOC · Détection · IT'S",
        text: "Mon objectif est de me former à la supervision, à l’analyse de journaux et à la protection des infrastructures. Chez IT'S, je sépare les services proposés, les projets réalisés et les ambitions de long terme.",
      },
    ],
  },

  experience: {
    lede: "Développement, technologies et sécurité : mes expériences et ma formation, sans confondre les projets livrés et les travaux en cours.",
    educationTitle: "Formation",
    items: {
      itsanctuary: {
        role: "Fondateur et CEO, IT'S (Innovation Technologique Sanctuary)",
        period: "En cours",
        place: "Cotonou",
        text: "Entreprise technologique fondée par David Tchegnimonhan. Ses domaines d’activité couvrent le développement logiciel et web, l’intelligence artificielle, la cybersécurité, le design graphique, la production vidéo, la formation technologique, la robotique et les produits numériques. Je distingue les services proposés, les projets réalisés et les ambitions futures.",
      },
      vartlab: {
        role: "Développeur web et mobile, freelance",
        period: "Depuis août 2026",
        place: "VARTLAB, Abomey-Calavi",
        text: "Je développe une plateforme interne de suivi et de pilotage. Modules déclarés en cours : projets, objectifs, équipes, activités, prospects et clients, zones commerciales et indicateurs. Données agricoles et parcelles prévues ensuite. La stack annoncée comprend React, TypeScript, Vite, FastAPI, PostgreSQL, SQLAlchemy, Alembic et Tailwind CSS. Aucune livraison client ni démo publique n’est affirmée ici.",
      },
      mlc: {
        role: "Community manager",
        period: "Février à avril 2026",
        place: "MLC, My English Hub, cabinet de langues",
        text: "Animation des réseaux sociaux du cabinet : calendrier de publication, visuels et messages pour les temps forts de l’année.",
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
    lede: "Je préfère montrer le contexte plutôt qu’un niveau chiffré : ce qui sert dans mes projets, ce que j’ai rencontré en cours et ce que je continue d’apprendre en sécurité.",
    groups: {
      languages: "Langages & frameworks",
      tools: "Outils",
      design: "Design & création",
      security: "Cybersécurité et systèmes",
    } satisfies Record<SkillGroupId, string>,
    details: {
      siem: "Analyse de journaux Apache et détection de force brute dans SOC-Lite ; Nginx prévu dans la roadmap du dépôt.",
      pentest: "En progression ; les certifications et parcours de pratique sont des objectifs, pas des acquis.",
      ctf: "Hack The Box et TryHackMe, comme lieux d’entraînement.",
    },
    roadmap: "Objectifs de certification",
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
    lede: "Projets personnels, projets EPITECH et initiatives professionnelles, présentés avec leur état réel.",
    featured: "Sélection",
    seeAll: "Voir tous les projets",
    pageLede: "Mes projets et initiatives, avec ce qui est vérifiable, ce qui est en cours et ce qui reste à préciser. Les dépôts publics ne sont ajoutés que lorsqu’une URL exacte est vérifiée.",
    repo: "Voir le dépôt GitHub",
    deployed: "Voir le projet en ligne",
    onRequest: "Détails sur demande",
    article: "Lire l’article",
    highlight: "Projet phare",
    groups: {
      professional: { label: "Projets professionnels", lede: "Travaux réalisés dans un cadre professionnel ou de stage, sans affirmation de livraison client non vérifiée." },
      personal: { label: "Projets personnels", lede: "Outils, prototypes et initiatives personnelles, à des degrés différents d’avancement." },
      epitech: { label: "Projets EPITECH", lede: "Projets réalisés dans le cadre du cursus ; le rôle personnel précis est indiqué quand il est vérifié." },
    } satisfies Record<ProjectCategory, { label: string; lede: string }>,
    items: {
      "soc-lite": {
        kind: "Prototype de SIEM",
        summary:
          "Prototype de SIEM léger en Python pour l’analyse de journaux Apache, la détection de force brute par fenêtre glissante et un tableau de bord local Flask et Chart.js. Le dépôt est annoncé en v0.5 ; le support Nginx, les alertes et l’accès API figurent dans la roadmap. Aucune démo publique n’est vérifiée.",
      },
      altyd: {
        kind: "Marque streetwear",
        summary:
          "Marque de streetwear afro-inspirée basée à Cotonou, avec une identité visuelle et des créations. Le rôle exact, les ventes et toute expansion internationale ne sont pas affirmés ici.",
      },
      itsanctuary: {
        kind: "Entreprise fondée par David",
        summary:
          "IT'S (Innovation Technologique Sanctuary) est une entreprise technologique fondée par David Tchegnimonhan, qui en est le fondateur et CEO. Ses domaines couvrent le développement logiciel et web, l’intelligence artificielle, la cybersécurité, le design graphique, la production vidéo, la formation technologique, la robotique et les produits numériques. Il s’agit d’une structure et de services, pas d’un logiciel livré.",
      },
      "password-generator": {
        kind: "Outil en C, en cours",
        summary: "GANSINU est un générateur de mots de passe écrit en C, avec évaluation de la robustesse. Le projet est en cours d’évolution.",
      },
      "vartlab-platform": {
        kind: "Plateforme interne en cours",
        summary:
          "Plateforme interne de suivi et de pilotage pour VARTLAB. Modules déclarés en cours : projets, objectifs, équipes, activités, prospects et clients, zones commerciales et indicateurs. Prévu : données agricoles et parcelles. Stack déclarée : React, TypeScript, Vite, FastAPI, PostgreSQL, SQLAlchemy, Alembic et Tailwind CSS. Dépôt, démo et périmètre livré à préciser.",
      },
      zappy: {
        kind: "Client graphique EPITECH",
        summary:
          "Interface graphique du jeu réseau Zappy (G-YEP-400) : carte, ressources et joueurs affichés à partir du protocole serveur. Stack déclarée C++ et SFML. Le visuel affiché est un schéma.",
      },
      geoemploi: {
        kind: "Emploi géolocalisé EPITECH",
        summary:
          "Mise en relation entre demandeurs d’emploi et employeurs sur une carte. Rôle déclaré : front-end et intégration des services d’adressage. Le nom officiel et la stack sont à harmoniser entre GéoEmploi et GéoEmploi / ChomageGo.",
      },
      dashboard: {
        kind: "Module EPITECH",
        summary: "Tableau de bord composé de widgets choisis et configurés par l’utilisateur. Intitulé officiel, code, rôle personnel et dépôt à préciser ; le visuel affiché est un schéma.",
      },
    } satisfies Record<ProjectId, { kind: string; summary: string }>,
  },

  creations: {
    lede: "Affiches, flyers et identités visuelles conservés dans le portfolio.",
    seeAll: "Voir toutes les créations",
    pageLede: "Une sélection de visuels : affiches, flyers, supports pour les réseaux sociaux et identités. L’année n’est affichée que lorsqu’elle figure dans les données ; aucun titre ni commanditaire n’est reconstitué. Cliquez sur un visuel pour l’ouvrir en grand.",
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
    lede: "Hackathons, compétitions et activités collectives en sécurité, technologie, robotique et communication.",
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
    lede: "Deux certifications déclarées, avec leurs identifiants et leurs liens de vérification lorsque disponibles.",
    issued: "Obtenue",
    expires: "Échéance",
    expired: "Expirée",
    credential: "Identifiant",
    verify: "Vérifier",
    certificate: "Certificat",
    roadmap: "En préparation",
    empty: "Les certifications arrivent bientôt.",
  },

  writing: {
    lede: "Poèmes et textes écrits en français, suivis d’articles publiés sur Medium.",
    poem: "Poème",
    text: "Texte",
    list: "Poèmes",
    poemsLabel: "Poèmes",
    textsLabel: "Textes",
    note: "Poèmes et textes écrits en français.",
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
    lede: "Stage, collaboration technique ou question : écrivez-moi.",
    publicProfile: "Voir le profil Hack The Box",
    formTitle: "Écrire un message",
    direct: "Ou directement",
    name: "Nom",
    email: "E-mail",
    subject: "Sujet",
    subjectPlaceholder: "Stage, collaboration, question technique…",
    message: "Message",
    send: "Envoyer",
    sending: "Envoi…",
    sent: "Message envoyé. Je vous répondrai après en avoir pris connaissance.",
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
