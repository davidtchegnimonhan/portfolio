import type { Dictionary } from "./fr";

export const en: Dictionary = {
  meta: {
    title: "David Tchegnimonhan | EPITECH Benin student · SOC and infrastructure security",
    description:
      "A computer science student at EPITECH Benin on the Tek3 Networking track, David Tchegnimonhan builds prototypes such as SOC-Lite and is learning defensive security, SOC work and log analysis. He is the founder and CEO of IT'S (Innovation Technologique Sanctuary).",
    keywords: [
      "David Tchegnimonhan",
      "EPITECH Benin student",
      "Tek3 Networking",
      "cybersecurity",
      "SOC",
      "infrastructure security",
      "log analysis",
      "SIEM",
      "SOC-Lite",
      "software development",
      "artificial intelligence",
      "technology entrepreneurship",
      "IT'S",
      "Innovation Technologique Sanctuary",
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
    label: ["Cybersecurity (in training)", "SOC", "Networking"],
    tagline: "Understand · Build · Secure",
    badge: "Cybersecurity (in training) · SOC · Networking",
    city: "Cotonou, Benin",
    scroll: "Scroll to the introduction",
    photoAlt: "Portrait of David Tchegnimonhan",
    heading: "A computer science student at EPITECH Benin on the Networking track, founder and CEO of IT'S and learning toward SOC and infrastructure security",
  },

  about: {
    statement:
      "I study computer science at EPITECH Benin on the Networking track. My first interest is understanding how a machine, a service and a network work before trying to protect them. Development gives me a practical way to learn: when I write a script or an application, I see more clearly the traces, the configuration mistakes and the points a SOC team needs to watch.",
    intro:
      "My path follows three steps: understand systems, build solutions, then secure infrastructures. At EPITECH Benin, I work on networking and system fundamentals. Through Python, C, JavaScript, PHP and the web, I learn to connect code with the services that are exposed. With SOC-Lite, I am starting to turn that understanding into detection: the prototype parses Apache logs, detects brute-force attempts and remains a work in progress. Nginx support is listed in the repository roadmap. Alongside this, I founded IT'S (Innovation Technologique Sanctuary), a technology company covering software and web development, artificial intelligence, cybersecurity, graphic design, video production, technology training, robotics and digital products.",
    quote:
      "My goal is to move toward SOC teams or infrastructure security, bringing a development foundation, curiosity about systems and the habit of checking before claiming.",
    offense: "Understand the system",
    defense: "Secure the infrastructure",
    offenseItems: ["Systems", "Networks", "Logging", "Configuration"],
    defenseItems: ["Detection", "SOC", "Hardening", "Incident response"],
    blocks: [
      {
        kicker: "01 · Understand",
        title: "Systems",
        meta: "Networking · Systems · Development",
        text: "I start with how things actually work: processes, services, network flows and the traces applications leave behind. That foundation makes security more concrete because it helps separate expected behaviour from a suspicious signal.",
      },
      {
        kicker: "02 · Build",
        title: "Solutions",
        meta: "Python · Web · Prototypes",
        text: "I also learn by writing code. Projects in Python, C, JavaScript, PHP and TypeScript help me understand code, data and services that later need protection. SOC-Lite is the clearest example of that link between development and security.",
      },
      {
        kicker: "03 · Secure",
        title: "Infrastructures",
        meta: "SOC · Detection · IT'S",
        text: "My goal is to train for monitoring, log analysis and infrastructure protection. At IT'S, I separate services offered, projects completed and long-term ambitions.",
      },
    ],
  },

  experience: {
    lede: "Development, technology and security: my experience and education, keeping completed work separate from work in progress.",
    educationTitle: "Education",
    items: {
      itsanctuary: {
        role: "Founder and CEO, IT'S (Innovation Technologique Sanctuary)",
        period: "Ongoing",
        place: "Cotonou",
        text: "Technology company founded by David Tchegnimonhan. Its fields of activity cover software and web development, artificial intelligence, cybersecurity, graphic design, video production, technology training, robotics and digital products. I separate services offered, projects completed and future ambitions.",
      },
      vartlab: {
        role: "Web and mobile developer, freelance",
        period: "Since August 2026",
        place: "VARTLAB, Abomey-Calavi",
        text: "I am building an internal tracking and steering platform. Modules declared as in progress: projects, goals, teams, activities, prospects and clients, commercial areas and indicators. Planned next: farming data and plots. The declared stack includes React, TypeScript, Vite, FastAPI, PostgreSQL, SQLAlchemy, Alembic and Tailwind CSS. No client delivery or public demo is claimed here.",
      },
      mlc: {
        role: "Community manager",
        period: "February to April 2026",
        place: "MLC, My English Hub, language school",
        text: "Ran the school's social media: publishing calendar, visuals and messages for key moments of the year.",
      },
      moc: {
        role: "Web development intern",
        period: "July to November 2025",
        place: "Market Options Center, Abomey-Calavi",
        text: "A five-month web development internship: implementing Figma mockups with PHP, MySQL and Tailwind CSS.",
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
    lede: "I prefer showing context rather than a numeric level: what I use in projects, what I have encountered in coursework and what I am still learning in security.",
    groups: {
      languages: "Languages & frameworks",
      tools: "Tools",
      design: "Design & creative",
      security: "Cybersecurity and systems",
    },
    details: {
      siem: "Apache log analysis and brute-force detection in SOC-Lite; Nginx is listed in the repository roadmap.",
      pentest: "In progress; certifications and practice paths are goals, not achievements.",
      ctf: "Hack The Box and TryHackMe as places to practise.",
    },
    roadmap: "Certification goals",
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
    lede: "Personal projects, EPITECH projects and professional initiatives, shown with their actual state.",
    featured: "Selection",
    seeAll: "See all projects",
    pageLede: "My projects and initiatives, with what can be verified, what is in progress and what still needs detail. Public repositories are added only when an exact URL has been verified.",
    repo: "View GitHub repository",
    deployed: "View live project",
    onRequest: "Details on request",
    article: "Read the article",
    highlight: "Flagship",
    groups: {
      professional: { label: "Professional projects", lede: "Work carried out in a professional or internship setting, without claiming client delivery that cannot be verified." },
      personal: { label: "Personal projects", lede: "Personal tools, prototypes and initiatives at different stages of progress." },
      epitech: { label: "EPITECH projects", lede: "Projects completed as part of the curriculum; the precise personal role is stated only when verified." },
    },
    items: {
      "soc-lite": {
        kind: "SIEM prototype",
        summary:
          "A lightweight Python SIEM prototype for parsing Apache logs, detecting brute-force attempts with a sliding window and displaying results in a local Flask and Chart.js dashboard. The repository describes v0.5; Nginx support, alerts and API access are on the roadmap. No public demo has been verified.",
      },
      altyd: {
        kind: "Streetwear brand",
        summary:
          "An African-inspired streetwear brand based in Cotonou, with a visual identity and original designs. The exact role, sales and any international expansion are not claimed here.",
      },
      itsanctuary: {
        kind: "Company founded by David",
        summary:
          "IT'S (Innovation Technologique Sanctuary) is a technology company founded by David Tchegnimonhan, who is its founder and CEO. Its fields cover software and web development, artificial intelligence, cybersecurity, graphic design, video production, technology training, robotics and digital products. This is a company and a set of services, not a delivered software product.",
      },
      "password-generator": {
        kind: "C tool, in progress",
        summary: "GANSINU is a password generator written in C with strength evaluation. The project is still evolving.",
      },
      "vartlab-platform": {
        kind: "Internal platform, in progress",
        summary:
          "An internal tracking and steering platform for VARTLAB. Modules declared as in progress: projects, goals, teams, activities, prospects and clients, commercial areas and indicators. Planned: farming data and plots. Declared stack: React, TypeScript, Vite, FastAPI, PostgreSQL, SQLAlchemy, Alembic and Tailwind CSS. Repository, demo and delivered scope need detail.",
      },
      zappy: {
        kind: "EPITECH graphical client",
        summary:
          "Graphical interface for the Zappy network game (G-YEP-400): map, resources and players rendered from the server protocol. Declared stack: C++ and SFML. The current visual is a diagram.",
      },
      geoemploi: {
        kind: "EPITECH location-based jobs",
        summary:
          "Connecting job seekers and employers on a map. Declared role: front end and integration of address services. The official name and stack need alignment between GéoEmploi and GéoEmploi / ChomageGo.",
      },
      dashboard: {
        kind: "EPITECH module",
        summary: "A dashboard made of widgets that each user picks and configures. Official title, code, personal role and repository need detail; the current visual is a diagram.",
      },
    },
  },

  creations: {
    lede: "Posters, flyers and visual identities kept in the portfolio.",
    seeAll: "See all creations",
    pageLede: "A selection of visuals: posters, flyers, social media assets and identities. The year is shown only when it exists in the data; no title or client is reconstructed. Click a visual to open it full size.",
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
    lede: "Hackathons, competitions and collective activities across security, technology, robotics and communication.",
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
    lede: "Two declared certifications, with their credential IDs and verification links when available.",
    issued: "Earned",
    expires: "Expiry date",
    expired: "Expired",
    credential: "Credential ID",
    verify: "Verify",
    certificate: "Certificate",
    roadmap: "In preparation",
    empty: "Certifications coming soon.",
  },

  writing: {
    lede: "Poems and texts written in French, plus articles published on Medium.",
    poem: "Poem",
    text: "Text",
    list: "Poems",
    poemsLabel: "Poems",
    textsLabel: "Texts",
    note: "Poems and texts are written in French.",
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
    lede: "Internship, technical collaboration or a question: write to me.",
    publicProfile: "View Hack The Box profile",
    formTitle: "Send a message",
    direct: "Or directly",
    name: "Name",
    email: "Email",
    subject: "Subject",
    subjectPlaceholder: "Internship, collaboration, technical question…",
    message: "Message",
    send: "Send",
    sending: "Sending…",
    sent: "Message sent. I will reply once I have read it.",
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
