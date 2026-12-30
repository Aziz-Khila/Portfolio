import type { Localized } from "./types";

export type Project = {
  slug: string;
  title: Localized;
  category: Localized;
  context: Localized;
  year?: string;
  video: string;
  poster: string;
  description: Localized;
  tech: string[];
  features: Localized<string[]>;
};

export const projects: Project[] = [
  {
    slug: "ghost",
    title: { en: "Ghost", fr: "Ghost" },
    category: { en: "Private Voice Assistant", fr: "Assistant vocal privé" },
    context: { en: "Personal project · Runs on my own PC", fr: "Projet personnel · Fonctionne sur mon propre PC" },
    year: "2026",
    video: "/media/videos/ghost.mp4",
    poster: "/media/posters/ghost.jpg",
    description: {
      en: "A voice assistant that runs entirely on my own PC and can only do a fixed list of actions, never free commands. It wakes on a phrase, answers by voice, controls the computer, keeps notes, and asks me to confirm anything risky. A paired phone app adds remote control, and every action goes to a local log.",
      fr: "Un assistant vocal qui fonctionne entièrement sur mon propre PC et ne peut effectuer qu'une liste fixe d'actions, jamais de commandes libres. Il se réveille sur une phrase, répond à voix haute, pilote l'ordinateur, garde des notes et me demande confirmation pour toute action risquée. Une application mobile appairée ajoute le contrôle à distance, et chaque action est consignée dans un journal local.",
    },
    tech: ["Python", "FastAPI", "Faster-Whisper", "Ollama", "Piper"],
    features: {
      en: [
        "Wake phrase and fully local speech recognition, no cloud",
        "Local language model (Qwen3.5) for conversation and requests",
        "Several requests in one sentence, answered naturally",
        "Fixed allowlist of actions with spoken confirmation for risky ones",
        "Notes, memory and live PC health readings by voice",
        "Phone app for remote screen view and control, with a local activity log",
      ],
      fr: [
        "Phrase de réveil et reconnaissance vocale 100 % locale, sans cloud",
        "Modèle de langage local (Qwen3.5) pour la conversation et les demandes",
        "Plusieurs demandes dans une phrase, traitées naturellement",
        "Liste d'actions autorisées avec confirmation vocale pour les actions risquées",
        "Notes, mémoire et état du PC en temps réel par la voix",
        "Application mobile pour voir et contrôler l'écran à distance, avec journal d'activité local",
      ],
    },
  },
  {
    slug: "flashtak",
    title: { en: "FlashTak", fr: "FlashTak" },
    category: { en: "Football Media Platform", fr: "Plateforme média football" },
    context: { en: "Personal project · 7v7 community", fr: "Projet personnel · communauté 7v7" },
    year: "2026",
    video: "/media/videos/flashtak.mp4",
    poster: "/media/posters/flashtak.jpg",
    description: {
      en: "A football-media website for a 7v7 group: every match goes on the record with line-ups and goals, every player gets a profile, tier and rating history, and the community votes on fan polls. Player cards are rendered in real time as holographic cards that flip on click.",
      fr: "Un site média de football pour un groupe de 7v7 : chaque match est archivé avec ses compositions et ses buts, chaque joueur a un profil, un niveau et un historique de notes, et la communauté vote lors de sondages. Les cartes joueurs sont rendues en temps réel sous forme de cartes holographiques qui se retournent au clic.",
    },
    tech: ["Next.js", "React", "TypeScript", "Supabase", "Tailwind CSS", "WebGPU"],
    features: {
      en: [
        "Match archive with line-ups on a pitch view and a goal timeline",
        "Player profiles with career record, tier and rating trend",
        "All-time rankings for scorers, assists, ratings and Player of the Match",
        "Fan voting with weekly polls",
        "Holographic WebGPU player cards that flip on click",
        "Bilingual interface, English and Tunisian Arabic",
      ],
      fr: [
        "Archive des matchs avec compositions sur terrain et chronologie des buts",
        "Profils joueurs avec carrière, niveau et courbe de notes",
        "Classements all-time : buteurs, passeurs, notes et joueur du match",
        "Votes des fans avec sondages hebdomadaires",
        "Cartes joueurs holographiques WebGPU qui se retournent au clic",
        "Interface bilingue, anglais et arabe tunisien",
      ],
    },
  },
  {
    slug: "zaak-motors",
    title: { en: "ZAAK Motors", fr: "ZAAK Motors" },
    category: { en: "Garage Management Software", fr: "Logiciel de gestion de garage" },
    context: { en: "Freelance project", fr: "Projet freelance" },
    year: "2026",
    video: "/media/videos/zaak-motors.mp4",
    poster: "/media/posters/zaak-motors.jpg",
    description: {
      en: "A simple workshop-management app for a car garage, in French. It runs on the garage's own PC and tablet, keeps all data on site, and covers the whole job from client and vehicle to quote, invoice and payment, plus stock, agenda and profitability.",
      fr: "Une application de gestion d'atelier simple pour un garage automobile. Elle tourne sur le PC et la tablette du garage, garde toutes les données sur place et couvre tout le parcours : client et véhicule, devis, facture et paiement, mais aussi stock, agenda et rentabilité.",
    },
    tech: ["React", "TypeScript", "Fastify", "SQLite", "Tailwind CSS"],
    features: {
      en: [
        "Clients and vehicles with search by name, phone or plate",
        "Quotes from frequent services, turned into invoices in one click",
        "Payments, balances and printable documents",
        "Parts catalogue with stock levels and margins",
        "Agenda, accounting and profitability dashboards",
        "Local data, PIN lock and automatic backups",
      ],
      fr: [
        "Clients et véhicules, recherche par nom, téléphone ou plaque",
        "Devis à partir de prestations fréquentes, transformés en facture en un clic",
        "Paiements, soldes et documents imprimables",
        "Catalogue de pièces avec stock et marges",
        "Agenda, comptabilité et tableaux de rentabilité",
        "Données locales, code PIN et sauvegardes automatiques",
      ],
    },
  },
  {
    slug: "finance-dashboards",
    title: { en: "Finance Dashboards", fr: "Finance Dashboards" },
    category: { en: "Excel-Powered Dashboards", fr: "Tableaux de bord depuis Excel" },
    context: { en: "Freelance project", fr: "Projet freelance" },
    year: "2026",
    video: "/media/videos/finance-dashboards.mp4",
    poster: "/media/posters/finance-dashboards.jpg",
    description: {
      en: "Finance dashboards built from the Excel workbooks a team already uses. Upload a budget or invoicing file and get clear overviews of budget use, monthly invoices and suppliers. Everything runs in the browser, so no file ever leaves the computer.",
      fr: "Des tableaux de bord financiers construits à partir des classeurs Excel déjà utilisés par l'équipe. On charge un fichier de budget ou de facturation et on obtient une vue claire de l'utilisation du budget, des factures par mois et des fournisseurs. Tout s'exécute dans le navigateur : aucun fichier ne quitte l'ordinateur.",
    },
    tech: ["React", "Vite", "SheetJS", "IndexedDB", "Electron"],
    features: {
      en: [
        "Budget overview by source and year, with checks against the Excel totals",
        "Invoices per month and currency, with a pending-invoices card",
        "Suppliers and their commented invoices",
        "Instant vendor search across all invoices",
        "Pictures and notes, with a backup and restore option",
        "Offline use as a single HTML file or a portable Windows app",
      ],
      fr: [
        "Vue du budget par source et par année, avec contrôles par rapport aux totaux Excel",
        "Factures par mois et par devise, avec une carte des factures en attente",
        "Fournisseurs et leurs factures commentées",
        "Recherche instantanée d'un fournisseur dans toutes les factures",
        "Images et notes, avec sauvegarde et restauration",
        "Utilisable hors ligne en fichier HTML unique ou en application Windows portable",
      ],
    },
  },
  {
    slug: "erp-system",
    title: { en: "ERP System", fr: "Système ERP" },
    category: { en: "Human Resources", fr: "Ressources humaines" },
    context: {
      en: "Internship · Tunisia Smart Solutions",
      fr: "Stage · Tunisia Smart Solutions",
    },
    year: "2024 – 2025",
    video: "/media/videos/erp.mp4",
    poster: "/media/posters/erp.jpg",
    description: {
      en: "A fullstack human resource management web application built during my internship at Tunisia Smart Solutions, using Scrum and Laravel.",
      fr: "Une application web fullstack de gestion des ressources humaines développée lors de mon stage chez Tunisia Smart Solutions, en Scrum et Laravel.",
    },
    tech: ["Laravel", "JavaScript", "MySQL", "HTML", "CSS"],
    features: {
      en: [
        "Dynamic role-based access control",
        "Multi-level validation workflows",
        "Real-time internal chat",
        "User management and authentication",
        "Responsive operations dashboard",
      ],
      fr: [
        "Contrôle d'accès dynamique par rôles",
        "Workflows de validation multi-niveaux",
        "Chat interne en temps réel",
        "Gestion des utilisateurs et authentification",
        "Tableau de bord opérationnel responsive",
      ],
    },
  },
  {
    slug: "offcut",
    title: { en: "OFFCUT", fr: "OFFCUT" },
    category: { en: "E-commerce Template", fr: "Template e-commerce" },
    context: {
      en: "Studio template · Storefront + Brand Studio",
      fr: "Template studio · Boutique + Brand Studio",
    },
    year: "2026",
    video: "/media/videos/offcut.mp4",
    poster: "/media/posters/offcut.jpg",
    description: {
      en: "A clothing storefront built to be rebranded, showcased here as OFFCUT. One codebase serves any fashion brand: a built-in Studio lets me edit products, colors, typography and copy with a live preview, then export a clean, standalone project for each client.",
      fr: "Une boutique de vêtements conçue pour être rebrandée, présentée ici sous la marque OFFCUT. Une seule base de code pour n'importe quelle marque de mode : un Studio intégré me permet de modifier produits, couleurs, typographie et textes avec un aperçu en direct, puis d'exporter un projet autonome et propre pour chaque client.",
    },
    tech: ["Next.js", "React", "Tailwind CSS", "GSAP", "Motion"],
    features: {
      en: [
        "Interactive product carousel with drag, swipe and keyboard",
        "Slide-in product panel with sizes, colorways and cart",
        "Studio admin for products, colors and per-size stock",
        "Brand editor with palettes, typography and contrast checks",
        "Config-driven and export-ready for any clothing brand",
      ],
      fr: [
        "Carrousel produits interactif au glisser, au swipe et au clavier",
        "Panneau produit avec tailles, coloris et panier",
        "Studio d'administration pour produits, couleurs et stock par taille",
        "Éditeur de marque avec palettes, typographie et contrôle des contrastes",
        "Piloté par configuration et exportable pour toute marque de vêtements",
      ],
    },
  },
  {
    slug: "stryd",
    title: { en: "STRYD.", fr: "STRYD." },
    category: { en: "Sneaker Storefront", fr: "Boutique de sneakers" },
    context: {
      en: "Studio template · Storefront + Brand Studio",
      fr: "Template studio · Boutique + Brand Studio",
    },
    year: "2026",
    video: "/media/videos/stryd.mp4",
    poster: "/media/posters/stryd.jpg",
    description: {
      en: "A sneaker storefront that turns the catalogue into an online showroom: every pair sits on a lit shelf, and the camera zooms in when you pick one. A local Brand Studio launches the store for any brand — theme, lighting, products from plain photos — and exports it as a standalone Next.js project.",
      fr: "Une boutique de sneakers qui transforme le catalogue en showroom en ligne : chaque paire repose sur une étagère éclairée, et la caméra zoome quand on en choisit une. Un Brand Studio local lance la boutique pour n'importe quelle marque — thème, éclairage, produits à partir de simples photos — et l'exporte en projet Next.js autonome.",
    },
    tech: ["Next.js", "React", "Motion", "View Transitions", "On-device AI"],
    features: {
      en: [
        "Showroom wall with a camera zoom into each pair",
        "Scroll-driven featured drop and full-catalogue rack",
        "Brand Studio for theme, lighting, text and wall layout",
        "Products from plain photos, background removed on-device by AI",
        "One-click export to a clean, standalone Next.js project",
      ],
      fr: [
        "Mur showroom avec zoom caméra sur chaque paire",
        "Drop vedette et rayon complet animés au scroll",
        "Brand Studio pour le thème, l'éclairage, les textes et la disposition",
        "Produits à partir de simples photos, détourés sur l'appareil par IA",
        "Export en un clic vers un projet Next.js autonome et propre",
      ],
    },
  },
  {
    slug: "maison-doree",
    title: { en: "Maison Dorée", fr: "Maison Dorée" },
    category: { en: "Restaurant Website", fr: "Site de restaurant" },
    context: {
      en: "Studio template · Showcase",
      fr: "Template studio · Vitrine",
    },
    year: "2026",
    video: "/media/videos/maison-doree.mp4",
    poster: "/media/posters/maison-doree.jpg",
    description: {
      en: "A premium restaurant website template built with Next.js, showcased here as Maison Dorée. Through my studio, I adapt it end to end — branding, menu and content — for each restaurant brand.",
      fr: "Un template de site de restaurant haut de gamme développé avec Next.js, présenté ici sous la marque Maison Dorée. Via mon studio, je l'adapte entièrement — identité, menu et contenus — à chaque restaurant.",
    },
    tech: ["Next.js", "Vercel"],
    features: {
      en: [
        "Elegant dark, editorial design",
        "Signature dishes by category",
        "Interactive flip-book menu",
        "Visit section with address, hours and contact",
        "Fully rebrandable for any restaurant",
      ],
      fr: [
        "Design sombre et éditorial raffiné",
        "Plats signatures par catégorie",
        "Menu interactif à feuilleter",
        "Section visite avec adresse, horaires et contact",
        "Entièrement personnalisable pour chaque restaurant",
      ],
    },
  },
  {
    slug: "unijob",
    title: { en: "UniJob", fr: "UniJob" },
    category: { en: "Job Portal", fr: "Portail d'emploi" },
    context: {
      en: "Freelance · ISCAE student group",
      fr: "Freelance · Groupe d'étudiants ISCAE",
    },
    video: "/media/videos/unijob.mp4",
    poster: "/media/posters/unijob.jpg",
    description: {
      en: "A fullstack portal linking students and employers for internships and part-time work, built as a freelance project for an ISCAE students group.",
      fr: "Un portail fullstack reliant étudiants et employeurs pour les stages et jobs à temps partiel, réalisé en freelance pour un groupe d'étudiants de l'ISCAE.",
    },
    tech: ["Laravel", "Vue.js", "SQLite", "Vite"],
    features: {
      en: [
        "Students browse jobs and apply with CVs",
        "Employers post jobs and manage applications",
        "Admin approval for profiles, users, jobs and invoices",
        "Real-time chat and notifications",
        "PDF invoices and role-based access",
      ],
      fr: [
        "Les étudiants parcourent les offres et postulent avec leur CV",
        "Les employeurs publient des offres et gèrent les candidatures",
        "Validation admin des profils, utilisateurs, offres et factures",
        "Chat en temps réel et notifications",
        "Factures PDF et contrôle d'accès par rôles",
      ],
    },
  },
  {
    slug: "green-exchange",
    title: { en: "Green Exchange", fr: "Green Exchange" },
    category: { en: "Sustainability Platform", fr: "Plateforme durable" },
    context: {
      en: "Freelance · ISCAE student group",
      fr: "Freelance · Groupe d'étudiants ISCAE",
    },
    video: "/media/videos/green-exchange.mp4",
    poster: "/media/posters/green-exchange.jpg",
    description: {
      en: "A fullstack marketplace for trading recyclable waste between buyers and sellers, built as a freelance project for an ISCAE students group.",
      fr: "Une marketplace fullstack pour l'échange de déchets recyclables entre acheteurs et vendeurs, réalisée en freelance pour un groupe d'étudiants de l'ISCAE.",
    },
    tech: ["PHP", "SQLite", "HTML", "CSS", "JavaScript"],
    features: {
      en: [
        "Product listings, cart and wishlist",
        "Order management with admin approval",
        "Commission tracking and PDF invoices",
        "Notifications and role-based access",
        "Multi-language support (EN / FR / AR)",
      ],
      fr: [
        "Annonces, panier et liste de souhaits",
        "Gestion des commandes avec validation admin",
        "Suivi des commissions et factures PDF",
        "Notifications et contrôle d'accès par rôles",
        "Support multilingue (EN / FR / AR)",
      ],
    },
  },
  {
    slug: "sport-divers",
    title: { en: "Sport Divers", fr: "Sport Divers" },
    category: { en: "Sports Platform", fr: "Plateforme sportive" },
    context: { en: "Internship · E-build", fr: "Stage · E-build" },
    year: "2023 – 2024",
    video: "/media/videos/sport-divers.mp4",
    poster: "/media/posters/sport-divers.jpg",
    description: {
      en: "A Laravel web application for managing a sports complex, developed during my internship at E-build.",
      fr: "Une application web Laravel pour la gestion d'un complexe sportif, développée lors de mon stage chez E-build.",
    },
    tech: ["Laravel", "JavaScript", "MySQL", "HTML", "CSS"],
    features: {
      en: [
        "Facility and booking management",
        "Event scheduling",
        "User profiles",
        "Operations dashboard",
        "Responsive interface",
      ],
      fr: [
        "Gestion des installations et des réservations",
        "Planification des événements",
        "Profils utilisateurs",
        "Tableau de bord opérationnel",
        "Interface responsive",
      ],
    },
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export function getNextProject(slug: string) {
  const index = projects.findIndex((p) => p.slug === slug);
  return projects[(index + 1) % projects.length];
}
