import type { Dictionary } from "./fr";

export const en: Dictionary = {
  meta: {
    title: "David Tchegnimonhan | Entrepreneur, Founder of IT'S and ALTYD",
    description:
      "David Tchegnimonhan, Beninese entrepreneur, founder of IT'S and ALTYD, devoted Christian and poet. EPITECH student focused on software, AI and cybersecurity.",
    keywords: [
      "David Tchegnimonhan",
      "Beninese entrepreneur",
      "IT'S founder",
      "ALTYD founder",
      "David Tchegnimonhan poems",
      "Christian poetry Benin",
      "Christian entrepreneur",
      "computer science Benin",
      "software development",
      "artificial intelligence",
      "cybersecurity Benin",
      "defensive cybersecurity",
      "SOC",
      "SIEM",
      "log analysis",
      "Epitech Benin",
      "SOC-Lite",
    ],
  },

  sections: {
    about: "About",
    experience: "Experience",
    skills: "Skills",
    projects: "Projects",
    creations: "Creations",
    events: "Events",
    certifications: "Certifications",
    writing: "Writing",
    contact: "Contact",
  },

  ui: {
    openMenu: "Open menu",
    closeMenu: "Close menu",
    toLight: "Switch to light theme",
    toDark: "Switch to dark theme",
    language: "Language",
    switchLanguage: "Lire en français",
    home: "Home",
    backHome: "Back to home",
    backTop: "Back to top",
    all: "All",
    filter: "Filter",
    mainNav: "Main navigation",
    cv: "Resume",
    downloadCv: "Download my resume",
  },

  hero: {
    label: ["Cybersecurity", "SOC", "Networking"],
    tagline: "Cyber & SOC",
    badge: "Cybersecurity · Linux · Networking",
    city: "Cotonou, Benin",
    scroll: "Scroll to the introduction",
    photoAlt: "Portrait of David Tchegnimonhan",
    heading: "EPITECH Benin computer science student and founder of IT'S, interested in software development, artificial intelligence and cybersecurity",
  },

  about: {
    statement:
      "I am training in systems and network security, with a particular interest in SOC work, log analysis and detection. My software development experience helps me understand the applications and services I want to secure.",
    intro:
      "A third-year student in the Grande École program at Epitech Benin, specializing in networking. I am building SOC-Lite, a SIEM prototype that analyzes Apache and Nginx logs and detects brute-force attempts. Web and software development are my technical foundation; graphic design is a complementary interest.",
    quote:
      "My goal is to contribute to security teams by connecting systems knowledge, log analysis and detection automation.",
    offense: "Understand the attack",
    defense: "Hold the defense",
    offenseItems: ["Reconnaissance", "Web exploitation", "Protocols", "Escalation"],
    defenseItems: ["Logging", "Detection", "SIEM", "Incident response"],
    blocks: [
      {
        kicker: "Current focus",
        title: "Detect",
        meta: "Blue Team · SOC · SIEM",
        text: "I am working on log analysis, suspicious behavior detection and networking fundamentals. With SOC-Lite, I turn that learning into a practical monitoring tool.",
      },
      {
        kicker: "Technical foundation",
        title: "Build",
        meta: "Web and software development",
        text: "Projects in Python, C, C++, JavaScript and PHP taught me how to understand the applications, services and data that security teams need to protect.",
      },
      {
        kicker: "Long-term goal",
        title: "Protect",
        meta: "IT'S · technology innovation",
        text: "IT'S (Innovation Technologique Sanctuary) designs innovative digital solutions in software development, artificial intelligence and cybersecurity.",
      },
    ],
  },

  experience: {
    lede: "Technology innovation, software development and cybersecurity, followed by other experience.",
    educationTitle: "Education",
    items: {
      itsanctuary: {
        role: "Founder, technology company",
        period: "Ongoing",
        place: "IT'S (Innovation Technologique Sanctuary), Cotonou",
        text: "A technology company designing innovative digital solutions across software development, artificial intelligence and cybersecurity.",
      },
      vartlab: {
        role: "Web and mobile developer, freelance",
        period: "Since August 2026",
        place: "VARTLAB, Abomey-Calavi",
        text: "I build VARTLAB's internal tracking and steering platform: projects, goals, teams, activities, prospects and clients, commercial areas and performance indicators, from the company's real data. Front end, back end, database and data integration, with farming data and plots to come.",
      },
      mlc: {
        role: "Community manager",
        period: "February to April 2026",
        place: "MLC, My English Hub, language school",
        text: "Running the school's social media: publishing calendar, visuals and messages for holidays and key moments of the year.",
      },
      moc: {
        role: "Web development intern",
        period: "July to November 2025",
        place: "Market Options Center, Abomey-Calavi",
        text: "Five months of web development in a customer service company: from the Figma mockup to the served page, PHP templates, MySQL database and Tailwind CSS layout. Shipping for someone other than yourself, with feedback to integrate and deadlines that do not move.",
      },
    },
    education: {
      bac: {
        role: "Baccalaureate, Science stream (D)",
        period: "July 2024",
        place: "Complexe Scolaire Évangélique Béraka, Cocotomey",
        text: "",
      },
      "epitech-tek1": {
        role: "Grande École program, first year (Tek1)",
        period: "September 2024 – 2025",
        place: "Epitech Benin, Cotonou",
        text: "Start of the project-based computer science program.",
      },
      "epitech-tek2": {
        role: "Grande École program, second year (Tek2)",
        period: "2025 – 2026",
        place: "Epitech Benin, Cotonou",
        text: "Continued the program through software and systems projects.",
      },
      "epitech-tek3": {
        role: "Grande École program, third year (Tek3 Networking)",
        period: "Since September 2026",
        place: "Epitech Benin, Cotonou",
        text: "Current year, Networking track.",
      },
    },
  },

  skills: {
    lede: "What I use day to day, grouped by purpose.",
    groups: {
      languages: "Languages & frameworks",
      tools: "Tools",
      design: "Design & creative",
      security: "Cybersecurity",
    },
    details: {
      siem: "Apache and Nginx log parsing, brute force detection",
      pentest: "In progress, following the roadmap below",
      ctf: "Hack The Box, TryHackMe",
    },
    roadmap: "Roadmap",
  },

  languages: {
    lede: "The languages I understand.",
    names: {
      fr: "French",
      en: "English",
      fon: "Fon",
      zh: "Chinese",
      es: "Spanish",
    },
  },

  projects: {
    lede: "Personal projects and EPITECH projects, kept apart.",
    featured: "Selection",
    seeAll: "See all projects",
    pageLede: "My personal, professional and EPITECH projects, alongside public GitHub repositories tagged “portfolio”.",
    repo: "View repository",
    deployed: "View live project",
    onRequest: "Details on request",
    article: "Read the article",
    highlight: "Flagship",
    groups: {
      professional: { label: "Client projects", lede: "Shipped for clients, freelance or during an internship." },
      personal: { label: "Personal projects", lede: "Tools, products and companies I start on my own." },
      epitech: { label: "EPITECH projects", lede: "Shipped as a team, as part of the curriculum." },
    },
    items: {
      "soc-lite": {
        kind: "Lightweight SIEM",
        summary:
          "A SIEM prototype for organizations with no SOC budget: Apache and Nginx log parsing, brute force detection, a monitoring dashboard.",
      },
      altyd: {
        kind: "Streetwear brand",
        summary:
          "An African-inspired streetwear brand founded in Cotonou, with a distinct identity, original designs and its first sales. Its ambition is to build a loyal community and gradually expand distribution internationally.",
      },
      itsanctuary: {
        kind: "Technology innovation company",
        summary:
          "Founded by David Tchegnimonhan, IT'S designs digital solutions in software development, artificial intelligence and cybersecurity. Its long-term ambition is to develop proprietary products and an innovation ecosystem.",
      },
      "password-generator": {
        kind: "C tool",
        summary: "A password generator written in C, evolving into a broader product.",
      },
      "vartlab-platform": {
        kind: "Steering platform",
        summary:
          "VARTLAB's internal platform: projects, goals, teams, activities, prospects and clients, commercial areas and indicators, from the company's real data. React front end, REST API in FastAPI, PostgreSQL with SQLAlchemy and Alembic, user, role and permission management on the server side.",
      },
      zappy: {
        kind: "Graphical client",
        summary:
          "The graphical interface of the Zappy network game: map, resources and players rendered from the server protocol.",
      },
      geoemploi: {
        kind: "Location-based jobs",
        summary:
          "Connecting job seekers and employers on a map. I owned the front end: Leaflet map on IGN tiles, Tailwind design system and screens.",
      },
      dashboard: {
        kind: "Widget platform",
        summary: "A dashboard made of widgets that each user picks and configures.",
      },
    },
  },

  creations: {
    lede: "Flyers, posters and visual identities.",
    seeAll: "See all creations",
    pageLede: "My graphic work: event flyers, posters and visual identities. Click a visual to open it full size.",
    categories: {
      flyers: "Flyers",
      posters: "Posters",
      social: "Social media",
      branding: "Visual identity",
      other: "Other work",
    },
    open: "Open",
    close: "Close",
    previous: "Previous",
    next: "Next",
    empty: "Visuals coming soon.",
  },

  events: {
    lede: "EPIHACK, hackathons and competitions: collaborative work across security, technology and product projects.",
    kinds: {
      hackathon: "Hackathon",
      competition: "Competition",
      community: "Community",
      campaign: "Campaign",
      association: "Student association",
    },
    seePost: "See the post",
    empty: "Events coming soon.",
    showAll: "Show all events",
    showLess: "Show fewer events",
  },

  certifications: {
    lede: "Every certification can be verified at the source.",
    issued: "Earned",
    expires: "Valid until",
    credential: "Credential ID",
    verify: "Verify",
    certificate: "Certificate",
    roadmap: "In preparation",
    empty: "Certifications coming soon.",
  },

  writing: {
    lede: "Poems, texts, and articles published on Medium.",
    poem: "Poem",
    text: "Text",
    list: "Poems",
    poemsLabel: "Poems",
    textsLabel: "Texts",
    note: "Poems are written in French.",
    articles: "Articles on Medium",
    readOnMedium: "Read on Medium",
    allArticles: "All articles",
    articlesUnavailable: "The feed is unavailable right now. You can find my articles directly on Medium.",
    noPoems: "Poems coming soon.",
    seeAll: "Read my poems and texts",
  },

  interests: {
    lede: "Away from the screen",
    items: {
      reading: "Reading",
      writing: "Writing, poetry",
      tennis: "Tennis",
      music: "Music",
      design: "Design & streetwear",
    },
  },

  contact: {
    lede: "Internship, freelance work or a technical question: write to me.",
    publicProfile: "Public profile",
    formTitle: "Send a message",
    direct: "Or directly",
    name: "Name",
    email: "Email",
    subject: "Subject",
    subjectPlaceholder: "Internship, project, collaboration…",
    message: "Message",
    send: "Send",
    sending: "Sending…",
    sent: "Message sent. I will get back to you soon.",
    privacy: "Messages stay in the back office. See the privacy policy.",
    errors: {
      name: "Please enter your name.",
      email: "This email address does not look valid.",
      subject: "The subject is too long.",
      message: "Your message must be at least 10 characters long.",
      rate: "Too many messages sent. Please try again in a few minutes.",
      unavailable: "Sending is temporarily unavailable. Please email me directly.",
      generic: "Sending failed. Try again, or email me directly.",
    },
  },

  footer: {
    status: "available",
    rights: "All rights reserved",
  },
};
