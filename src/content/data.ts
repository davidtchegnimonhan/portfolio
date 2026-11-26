/**
 * Ce qui ne se traduit pas : identité, liens, stacks, ordre des sections,
 * fichiers. Tout le texte lisible vit dans `src/i18n/dictionaries`, indexé par
 * les mêmes identifiants.
 *
 * Règle de rédaction : aucun tiret cadratin.
 */

export const IDENTITY = {
  firstName: "David",
  fullName: "Tchegnimonhan David Prince Phinées",
  /** Nom affiché dans le coin du hero et dans les en-têtes. */
  displayName: "David TCHEGNIMONHAN",
  monogram: "DT",
};

export const LINKS = {
  email: "davidtchegnimonhan@gmail.com",
  github: "https://github.com/davidtchegnimonhan",
  linkedin: "https://www.linkedin.com/in/david-tchegnimonhan",
  hackthebox: "https://profile.hackthebox.com/profile/019c52b5-6f5f-729d-b441-b4a907ffffc4",
  tryhackme: "https://tryhackme.com/p/davidtchegnimonh",
  medium: "https://medium.com/@davidtchegnimonhan",
};

/** Ordre des sections de l'accueil. `nav` : visible dans la barre sur grand écran. */
/** Sections de l'accueil, dans l'ordre. Le numéro affiché en découle. */
export const SECTIONS = [
  { id: "about" },
  { id: "experience" },
  { id: "skills" },
  { id: "projects" },
  { id: "creations" },
  { id: "events" },
  { id: "certifications" },
  { id: "contact" },
] as const;

/**
 * Barre de navigation. Projets, Créations et Écriture ont leur propre page :
 * l'accueil reste centré sur le parcours et le technique.
 */
export const NAV_ITEMS = [
  { id: "about", page: false },
  { id: "experience", page: false },
  { id: "skills", page: false },
  { id: "projects", page: true },
  { id: "creations", page: true },
  { id: "writing", page: true },
  { id: "certifications", page: false },
  { id: "contact", page: false },
] as const;

export type NavId = (typeof NAV_ITEMS)[number]["id"];

export type SectionId = (typeof SECTIONS)[number]["id"];

export const sectionNumber = (id: SectionId) =>
  String(SECTIONS.findIndex((section) => section.id === id) + 1).padStart(2, "0");

export type SkillGroupId = "languages" | "tools" | "design" | "security";

/** `tag` : précision courte. `detail` : clé d'une phrase traduite. */
export const SKILLS: { id: SkillGroupId; file: string; items: { name: string; tag?: string; detail?: "siem" | "pentest" | "ctf" }[] }[] = [
  {
    id: "security",
    file: "security.log",
    items: [
      { name: "SIEM / SOC", detail: "siem" },
      { name: "Pentest", detail: "pentest" },
      { name: "CTF", detail: "ctf" },
    ],
  },
  {
    id: "languages",
    file: "stack.ts",
    items: [
      { name: "Python" },
      { name: "C" },
      { name: "C++", tag: "SFML" },
      { name: "Rust" },
      { name: "Haskell" },
      { name: "TypeScript" },
      { name: "JavaScript" },
      { name: "Node.js" },
      { name: "React" },
      { name: "Vite" },
      { name: "Tailwind CSS" },
      { name: "HTML" },
    ],
  },
  {
    id: "tools",
    file: "tools.sh",
    items: [
      { name: "Docker" },
      { name: "Flask" },
      { name: "Chart.js" },
      { name: "Git" },
      { name: "GitHub" },
    ],
  },
  {
    id: "design",
    file: "design.fig",
    items: [{ name: "Figma" }, { name: "Canva" }, { name: "CapCut" }, { name: "Adobe Express" }, { name: "SolidWorks", tag: "CAO" }],
  },
];

export const ROADMAP = ["Security+", "BTL1", "HTB CPTS", "OSCP"];

/** Langues comprises. Le nom natif ne se traduit pas, le libellé si. */
export const SPOKEN_LANGUAGES = [
  { code: "fr", native: "Français" },
  { code: "en", native: "English" },
  { code: "fon", native: "Fɔ̀ngbè" },
  { code: "zh", native: "中文" },
  { code: "es", native: "Español" },
] as const;

export type SpokenLanguageCode = (typeof SPOKEN_LANGUAGES)[number]["code"];

/** Parcours professionnel et formation. Les textes sont dans les dictionnaires. */
export const EXPERIENCE = [
  {
    id: "itsanctuary",
    org: "IT'S",
    current: true,
    stack: ["Développement logiciel et web", "IA", "Cybersécurité", "Design", "Vidéo", "Formation", "Robotique", "Produits numériques"],
  },
  {
    id: "vartlab",
    org: "VARTLAB",
    current: true,
    stack: ["React", "TypeScript", "Vite", "FastAPI", "PostgreSQL", "SQLAlchemy", "Alembic", "Tailwind CSS"],
  },
  { id: "mlc", org: "MLC, My English Hub", stack: ["Canva", "Réseaux sociaux"] },
  { id: "moc", org: "Market Options Center", stack: ["PHP", "MySQL", "Tailwind CSS", "Figma"] },
] as const;

export type ExperienceId = (typeof EXPERIENCE)[number]["id"];

export const EDUCATION = ["bac", "epitech-tek1", "epitech-tek2", "epitech-tek3"] as const;
export type EducationId = (typeof EDUCATION)[number];

export type ProjectVisual = "soc" | "shop" | "company" | "password" | "zappy" | "map" | "dashboard" | "platform";
export type ProjectCategory = "personal" | "professional" | "epitech";
export type ProjectCardData = {
  id: string;
  title: string;
  code?: string;
  category: ProjectCategory;
  featured?: boolean;
  stack: readonly string[];
  visual: ProjectVisual;
  href?: string;
  article?: string;
  githubUrl?: string;
  deploymentUrl?: string;
  description?: string;
};

export const PROJECTS = [
  {
    id: "soc-lite",
    title: "SOC-Lite",
    category: "personal",
    featured: true,
    stack: ["Python", "Flask", "Docker", "Chart.js"],
    visual: "soc",
    href: "https://github.com/davidtchegnimonhan/soc-lite",
  },
  { id: "altyd", title: "ALTYD", category: "personal", stack: ["E-commerce", "WhatsApp", "Mobile Money"], visual: "shop" },
  {
    id: "itsanctuary",
    title: "IT'S",
    category: "personal",
    featured: true,
    stack: ["Développement logiciel", "IA", "Cybersécurité", "Design", "Vidéo", "Formation", "Robotique"],
    visual: "company",
  },
  {
    id: "password-generator",
    title: "GANSINU",
    category: "personal",
    featured: true,
    stack: ["C"],
    visual: "password",
    article:
      "https://medium.com/@davidtchegnimonhan/cr%C3%A9ation-dun-g%C3%A9n%C3%A9rateur-de-mot-de-passe-en-c-avec-%C3%A9valuation-de-sa-robustesse-ebf88cbcca22",
  },
  {
    id: "vartlab-platform",
    title: "Plateforme VARTLAB",
    category: "professional",
    stack: ["React", "TypeScript", "Vite", "FastAPI", "PostgreSQL", "SQLAlchemy", "Alembic", "Tailwind CSS"],
    visual: "platform",
  },
  { id: "zappy", title: "Zappy", code: "G-YEP-400", category: "epitech", stack: ["C++", "SFML"], visual: "zappy" },
  {
    id: "geoemploi",
    title: "GéoEmploi",
    category: "epitech",
    stack: ["JavaScript", "Tailwind CSS", "Leaflet", "IGN"],
    visual: "map",
  },
  { id: "dashboard", title: "Dashboard", category: "epitech", stack: ["React", "TypeScript"], visual: "dashboard" },
] as const satisfies readonly {
  id: string;
  title: string;
  code?: string;
  category: ProjectCategory;
  featured?: boolean;
  stack: readonly string[];
  visual: ProjectVisual;
  /** Un lien n'est posé que si l'URL exacte a été confirmée. */
  href?: string;
  /** Article Medium consacré au projet. */
  article?: string;
}[];

export type Project = (typeof PROJECTS)[number];
export type ProjectId = Project["id"];

export type CreationCategory = "flyers" | "posters" | "social" | "branding" | "other";
export const CREATION_CATEGORIES: CreationCategory[] = ["flyers", "posters", "social", "branding", "other"];

export const INTEREST_IDS = ["reading", "writing", "tennis", "music", "design"] as const;
export type InterestId = (typeof INTEREST_IDS)[number];
