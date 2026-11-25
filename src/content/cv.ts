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
    headline: "Étudiant Tek3 Réseau, EPITECH Bénin · Cybersécurité défensive, SOC et SIEM",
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
      "Étudiant en troisième année du Programme Grande École (Tek3 Réseau) à EPITECH Bénin, orienté cybersécurité défensive. Je travaille l’analyse de journaux et la détection dans le cadre de SOC-Lite, un prototype SIEM en Python. Mon expérience en développement web et logiciel constitue un socle pour comprendre les systèmes à protéger. Entraînement sur Hack The Box et TryHackMe.",
    experience: [
      {
        title: "Fondateur, IT'S",
        meta: "Cotonou · en cours",
        text: "Entreprise d’innovation technologique concevant des solutions numériques en développement logiciel, intelligence artificielle et cybersécurité.",
      },
      {
        title: "Développeur web et mobile freelance, VARTLAB",
        meta: "Abomey-Calavi · depuis août 2026",
        text: "Développement de la plateforme interne de suivi : projets, équipes, activités, clients et indicateurs. Front-end, back-end, base de données et intégration des données.",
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
        meta: "Personnel, depuis janvier 2026",
        text: "Outil SIEM en Python : parsing de logs Apache/Nginx, détection de patterns de brute force, dashboard de monitoring (Flask/Chart.js), conteneurisation Docker, plus de 20 tests unitaires. Projet porté jusqu’à un pitch investisseur.",
      },
      {
        title: "IT'S (Innovation Technologique Sanctuary)",
        meta: "Initiative personnelle",
        text: "Conception de solutions numériques innovantes en développement logiciel, intelligence artificielle et cybersécurité.",
      },
      {
        title: "Password Generator",
        meta: "Projet personnel · C",
        text: "Générateur de mots de passe avec évaluation de leur robustesse.",
      },
      {
        title: "Chocolatine",
        meta: "EPITECH, novembre 2024",
        text: "Workflows GitHub Actions pour sécuriser et fiabiliser l’intégration continue.",
      },
    ],
    skills: [
      {
        label: "Cybersécurité",
        text: "Analyse de logs et SIEM, détection d’intrusion (brute force, patterns d’attaque), notions réseau et durcissement, exploitation de vulnérabilités (SUID, format string, énumération de vhost).",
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
        meta: "Cotonou · depuis septembre 2024",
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
    headline: "EPITECH Benin Tek3 Networking student · Defensive Security, SOC and SIEM",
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
      "Third-year student in EPITECH Benin's Grande École program (Tek3 Networking), focused on defensive cybersecurity. I work on log analysis and detection through SOC-Lite, a Python SIEM prototype. My web and software development experience gives me a foundation for understanding the systems to protect. I train on Hack The Box and TryHackMe.",
    experience: [
      {
        title: "Founder, IT'S",
        meta: "Cotonou · ongoing",
        text: "Technology innovation company designing digital solutions in software development, artificial intelligence and cybersecurity.",
      },
      {
        title: "Freelance web and mobile developer, VARTLAB",
        meta: "Abomey-Calavi · since August 2026",
        text: "Building an internal tracking platform for projects, teams, activities, clients and performance indicators. Front end, back end, database and data integration.",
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
        meta: "Personal, since January 2026",
        text: "Python SIEM tool: Apache/Nginx log parsing, brute-force pattern detection, monitoring dashboard (Flask/Chart.js), Docker containerization, 20+ unit tests. Developed through to an investor pitch.",
      },
      {
        title: "IT'S (Innovation Technologique Sanctuary)",
        meta: "Personal initiative",
        text: "Designing innovative digital solutions in software development, artificial intelligence and cybersecurity.",
      },
      {
        title: "Password Generator",
        meta: "Personal project · C",
        text: "Password generator with strength evaluation.",
      },
      {
        title: "Chocolatine",
        meta: "EPITECH, November 2024",
        text: "GitHub Actions workflows to secure continuous integration and make it more reliable.",
      },
    ],
    skills: [
      {
        label: "Cybersecurity",
        text: "Log and SIEM analysis, intrusion detection (brute force, attack patterns), networking and hardening, vulnerability exploitation (SUID, format string, vhost enumeration).",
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
        meta: "Cotonou · since September 2024",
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
