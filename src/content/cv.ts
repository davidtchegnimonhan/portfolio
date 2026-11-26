import type { Locale } from "@/i18n/config";

/**
 * Contenu du CV, repris du CV bilingue de David (CV_David_TCHEGNIMONHAN_English.pdf)
 * et complété avec le portfolio (SolidWorks, fon, lien et QR code).
 * Aucun tiret cadratin.
 */

export type Entry = { title: string; meta?: string; text: string };

export type Cv = {
  headline: string;
  location: string;
  labels: {
    profile: string;
    experience: string;
    projects: string;
    skills: string;
    certifications: string;
    education: string;
    more: string;
    portfolio: string;
    scan: string;
    phone: string;
  };
  profile: string;
  experience: Entry[];
  projects: Entry[];
  skills: { label: string; text: string }[];
  certifications: string[];
  education: Entry[];
  more: { label: string; text: string }[];
};

export const CV_CONTACT = {
  name: "David Prince Phinées TCHEGNIMONHAN",
  email: "david.tchegnimonhan@epitech.eu",
  phone: "+229 01 55 71 00 15",
  githubHandle: "github.com/davidtchegnimonhan",
  hacktheboxHandle: "@gargamell",
  tryhackmeHandle: "davidtchegnimonh",
};

export const CV: Record<Locale, Cv> = {
  fr: {
    headline: "Étudiant Tek3 Réseau, EPITECH Bénin · Cybersécurité défensive, SOC et sécurité des infrastructures",
    location: "Cotonou / Abomey-Calavi, Bénin",
    labels: {
      profile: "Profil",
      experience: "Expérience et initiatives",
      projects: "Projets",
      skills: "Compétences techniques",
      certifications: "Certifications",
      education: "Formation",
      more: "Hackathons et informations complémentaires",
      portfolio: "Portfolio",
      scan: "Scanner pour ouvrir le portfolio",
      phone: "Tél.",
    },
    profile:
      "Étudiant en troisième année du Programme Grande École (Tek3 Réseau) à EPITECH Bénin, orienté vers la sécurité défensive. Je travaille l’analyse de journaux et la détection avec SOC-Lite, un prototype Python qui analyse des journaux Apache et détecte des tentatives de force brute. Le support Nginx est prévu dans la roadmap du dépôt. Mon expérience en développement web et logiciel me sert de base pour comprendre les systèmes à protéger. Je m’entraîne aussi sur Hack The Box et TryHackMe.",
    experience: [
      {
        title: "Fondateur et CEO, IT'S",
        meta: "Cotonou · en cours",
        text: "Entreprise technologique fondée par David Tchegnimonhan. Domaines d’activité : développement logiciel et web, intelligence artificielle, cybersécurité, design graphique, production vidéo, formation technologique, robotique et produits numériques.",
      },
      {
        title: "Développeur web et mobile freelance, VARTLAB",
        meta: "Abomey-Calavi · depuis août 2026",
        text: "Développement d’une plateforme interne de suivi et de pilotage : projets, objectifs, équipes, activités, prospects et clients, zones commerciales et indicateurs. Données agricoles et parcelles prévues ensuite.",
      },
      {
        title: "Community manager, MLC / My English Hub",
        meta: "Février à avril 2026",
        text: "Animation des réseaux sociaux, création de visuels et préparation du calendrier de publication.",
      },
      {
        title: "Stage académique, Market Options Center (MOC)",
        meta: "Abomey-Calavi · juillet à novembre 2025",
        text: "Stage de cinq mois en développement web : intégration de maquettes Figma avec PHP, MySQL et Tailwind CSS.",
      },
    ],
    projects: [
      {
        title: "SOC-Lite",
        meta: "Personnel, depuis février 2026",
        text: "Prototype de SIEM en Python : analyse de journaux Apache, détection de force brute par fenêtre glissante et tableau de bord local Flask et Chart.js. Le dépôt est en v0.5 ; Nginx est prévu dans la roadmap.",
      },
      {
        title: "IT'S (Innovation Technologique Sanctuary)",
        meta: "Entreprise fondée par David",
        text: "Conception de services et de produits numériques dans le développement logiciel et web, l’intelligence artificielle, la cybersécurité, le design graphique, la production vidéo, la formation technologique, la robotique et les produits numériques.",
      },
      {
        title: "GANSINU",
        meta: "Projet personnel · C",
        text: "Générateur de mots de passe avec évaluation de la robustesse, en cours d’évolution.",
      },
      {
        title: "Chocolatine",
        meta: "EPITECH, novembre 2024",
        text: "Workflows GitHub Actions pour fiabiliser l’intégration continue.",
      },
    ],
    skills: [
      {
        label: "Cybersécurité",
        text: "Analyse de journaux, détection de force brute et notions de réseau et de durcissement. Entraînement CTF sur Hack The Box et TryHackMe. Le pentest et les certifications avancées restent des objectifs.",
      },
      { label: "Langages", text: "Python, C, C++, JavaScript/Node.js, TypeScript, HTML/CSS/Tailwind, PHP, Rust, Haskell." },
      { label: "Outils", text: "Git/GitHub, Docker, CSFML/SFML, SolidWorks." },
    ],
    certifications: [
      "Introduction to Critical Infrastructure Protection, OPSWAT Academy (octobre 2025, expirée en octobre 2026)",
      "Cybersecurity Fundamentals, IBM SkillsBuild (avril 2025)",
    ],
    education: [
      {
        title: "Baccalauréat série D, Complexe Scolaire Évangélique Béraka",
        meta: "Cocotomey · juillet 2024",
        text: "",
      },
      {
        title: "Programme Grande École, première année (Tek1), EPITECH Bénin",
        meta: "Cotonou · septembre 2024 – 2025",
        text: "",
      },
      {
        title: "Programme Grande École, deuxième année (Tek2), EPITECH Bénin",
        meta: "Cotonou · 2025–2026",
        text: "",
      },
      {
        title: "Programme Grande École, troisième année (Tek3 Réseau), EPITECH Bénin",
        meta: "Cotonou · depuis septembre 2026",
        text: "Année en cours.",
      },
    ],
    more: [
      {
        label: "Hackathons",
        text: "Hackathon du Novembre Numérique (2024) ; Flash Hackathon (2025), projet Keychain Africa de gestion et stockage local de données.",
      },
      { label: "Langues", text: "Français, anglais, fon, chinois, espagnol." },
      { label: "Autres intérêts", text: "Design graphique, musique, lecture, écriture et tennis." },
    ],
  },
  en: {
    headline: "EPITECH Benin Tek3 Networking student · Defensive security, SOC and infrastructure security",
    location: "Cotonou / Abomey-Calavi, Benin",
    labels: {
      profile: "Profile",
      experience: "Experience and initiatives",
      projects: "Projects",
      skills: "Technical skills",
      certifications: "Certifications",
      education: "Education",
      more: "Hackathons and additional information",
      portfolio: "Portfolio",
      scan: "Scan to open the portfolio",
      phone: "Phone",
    },
    profile:
      "A third-year student in EPITECH Benin's Grande École program (Tek3 Networking), focused on defensive security. I work on log analysis and detection with SOC-Lite, a Python prototype that parses Apache logs and detects brute-force attempts. Nginx support is listed in the repository roadmap. My web and software development experience gives me a foundation for understanding the systems to protect. I also practise on Hack The Box and TryHackMe.",
    experience: [
      {
        title: "Founder and CEO, IT'S",
        meta: "Cotonou · ongoing",
        text: "Technology company founded by David Tchegnimonhan. Fields of activity: software and web development, artificial intelligence, cybersecurity, graphic design, video production, technology training, robotics and digital products.",
      },
      {
        title: "Freelance web and mobile developer, VARTLAB",
        meta: "Abomey-Calavi · since August 2026",
        text: "Building an internal tracking and steering platform: projects, goals, teams, activities, prospects and clients, commercial areas and indicators. Farming data and plots planned next.",
      },
      {
        title: "Community manager, MLC / My English Hub",
        meta: "February to April 2026",
        text: "Managing social media, creating visuals and planning the publishing calendar.",
      },
      {
        title: "Academic internship, Market Options Center (MOC)",
        meta: "Abomey-Calavi · July to November 2025",
        text: "Five-month web development internship: implementing Figma mockups with PHP, MySQL and Tailwind CSS.",
      },
    ],
    projects: [
      {
        title: "SOC-Lite",
        meta: "Personal, since February 2026",
        text: "Python SIEM prototype: Apache log analysis, sliding-window brute-force detection and a local Flask and Chart.js dashboard. The repository is at v0.5; Nginx is on the roadmap.",
      },
      {
        title: "IT'S (Innovation Technologique Sanctuary)",
        meta: "Company founded by David",
        text: "Designing digital services and products across software and web development, artificial intelligence, cybersecurity, graphic design, video production, technology training, robotics and digital products.",
      },
      {
        title: "GANSINU",
        meta: "Personal project · C",
        text: "Password generator with strength evaluation, still in progress.",
      },
      {
        title: "Chocolatine",
        meta: "EPITECH, November 2024",
        text: "GitHub Actions workflows to make continuous integration more reliable.",
      },
    ],
    skills: [
      {
        label: "Cybersecurity",
        text: "Log analysis, brute-force detection and fundamentals of networking and hardening. CTF practice on Hack The Box and TryHackMe. Pentesting and advanced certifications remain goals.",
      },
      { label: "Languages", text: "Python, C, C++, JavaScript/Node.js, TypeScript, HTML/CSS/Tailwind, PHP, Rust, Haskell." },
      { label: "Tools", text: "Git/GitHub, Docker, CSFML/SFML, SolidWorks." },
    ],
    certifications: [
      "Introduction to Critical Infrastructure Protection, OPSWAT Academy (October 2025, expired October 2026)",
      "Cybersecurity Fundamentals, IBM SkillsBuild (April 2025)",
    ],
    education: [
      {
        title: "Baccalaureate, Science stream (D), Complexe Scolaire Évangélique Béraka",
        meta: "Cocotomey · July 2024",
        text: "",
      },
      {
        title: "Grande École program, first year (Tek1), EPITECH Benin",
        meta: "Cotonou · September 2024 – 2025",
        text: "",
      },
      {
        title: "Grande École program, second year (Tek2), EPITECH Benin",
        meta: "Cotonou · 2025–2026",
        text: "",
      },
      {
        title: "Grande École program, third year (Tek3 Networking), EPITECH Benin",
        meta: "Cotonou · since September 2026",
        text: "Current academic year.",
      },
    ],
    more: [
      {
        label: "Hackathons",
        text: "Novembre Numérique Hackathon (2024); Flash Hackathon (2025), Keychain Africa for data management and local storage.",
      },
      { label: "Languages", text: "French, English, Fon, Chinese, Spanish." },
      { label: "Other interests", text: "Graphic design, music, reading, writing and tennis." },
    ],
  },
};
