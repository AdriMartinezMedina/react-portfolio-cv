/**
 * ✏️  TRADUCCIÓN AL INGLÉS del contenido de profile.ts y projects.ts.
 *
 * Solo hace falta traducir los textos: fechas, enlaces, tecnologías, etc. se toman del archivo en español.
 * Cada bloque se asocia a su original por una clave (empresa, fecha de inicio, id…).
 * Si algo no está traducido aquí, la versión en inglés muestra el texto en español.
 */
import type { Award, Education, Experience, Language, Profile, Project, Recommendation } from '../types';

export const enProfile: Partial<Profile> = {
  role: 'Software Developer',
  location: 'Palma de Mallorca, Spain',
  tagline: 'All-round developer: I build websites and applications with Java, Kotlin, PHP, .NET and JavaScript.',
  about: [
    "I'm a software developer with **over 5 years of experience** at companies in Mallorca, building both **websites and applications** from start to finish.",
    "I see myself as an all-round developer: I've worked with **Java, Kotlin, PHP, .NET/C# and JavaScript**, and with frameworks and CMSs such as Laravel, WordPress, OctoberCMS and PrestaShop. Most recently I built full-stack software for the travel industry, including an AI-powered search and booking engine.",
    "I trained as a Higher Technician in Networked Computer Systems Administration and in Computer Systems Programming (dual vocational training), and completed two years of Computer Engineering at the UIB. I'm reliable, committed and **always learning**.",
  ],
  facts: [
    { icon: 'location', label: 'Location', value: 'Palma de Mallorca' },
    { icon: 'briefcase', label: 'Availability', value: 'Immediate', href: '#contacto' },
    { icon: 'web', label: 'Work setup', value: 'On-site, hybrid or remote', href: '#contacto' },
    { icon: 'globe', label: 'Languages', value: 'Spanish, Catalan, English B2', href: '#habilidades' },
    { icon: 'cap', label: 'Education', value: 'HND Systems Admin · Dual VET Programming', href: '#formacion' },
    { icon: 'car', label: 'Mobility', value: 'Driving licence and own car' },
  ],
  highlights: [
    {
      icon: 'code',
      title: 'All-rounder',
      text: 'I build websites and applications, front end and back end, adapting to the language and framework of each project.',
      proof: { label: 'See my stack', href: '#habilidades' },
    },
    {
      icon: 'book',
      title: 'Self-taught',
      text: 'I keep learning all the time and get up to speed quickly with new technologies and tools.',
      proof: { label: 'See my projects', href: '#proyectos' },
    },
    {
      icon: 'users',
      title: 'Team player',
      text: 'Used to collaborative development with Git and GitFlow, and to clear communication with the team and clients.',
      proof: { label: 'Read recommendation', href: '#recomendaciones' },
    },
    {
      icon: 'zap',
      title: 'Problem solver',
      text: 'I tackle problems methodically and thoroughly until I find the solution.',
      proof: { label: 'See case study', href: '#caso-soft-line-informatica' },
    },
  ],
  availability: 'Available immediately',
  lookingFor: {
    modes: ['On-site in Mallorca', 'Hybrid', 'Remote'],
    roles: ['Full stack', 'Java / Kotlin back end', 'PHP / .NET web development', 'Front end'],
  },
  roles: ['Software Developer', 'Java & Kotlin full stack', 'PHP & .NET web dev'],
};

/** Clave: nombre de la empresa. */
export const enExperience: Record<string, Partial<Experience>> = {
  'Grupo Dynasoft': {
    role: 'Software Developer',
    description:
      'Custom development in DEV STUDIO, the .NET team: applications for invoice validation and for managing employees, clock-ins and holidays, plus other work with JavaScript, PHP, HTML and CSS.',
    tech: ['.NET', 'C#', 'JavaScript', 'PHP', 'HTML', 'CSS', 'AI'],
    caseStudy: {
      title: 'Version 2 of two .NET products',
      metric: { value: 'x2', label: 'clients using the applications' },
      context:
        'Grupo Dynasoft builds custom applications and websites for other companies. I was part of DEV STUDIO, the .NET team, which sells two in-house applications: one for invoice validation and one for managing employees, clock-ins and holidays.',
      challenge:
        'During my time there, both applications were moving to version 2. At the same time, version 1 clients still needed support, which was left without an owner when the senior developer in charge of it left the company.',
      actions: [
        'I took over support for the version 1 clients.',
        'I contributed ideas and my own developments to the new versions so they were implemented well.',
        'I built improvements and new features in C# with Visual Studio, using AI agents along the way.',
      ],
      results: [
        'The number of clients using the applications doubled.',
        'Employees can manage their clock-ins and holidays more easily.',
        'The invoice validation tool gained many visual and usability improvements.',
      ],
    },
  },
  'Travel Compositor': {
    role: 'Full Stack Java & Kotlin Developer',
    description: 'Full-stack development of the web software the company provides to other businesses in the travel industry.',
    achievements: [
      'Worked on the main product: a search and booking engine for flights, trips, cars and hotels, with built-in artificial intelligence.',
    ],
    tech: ['Java', 'Kotlin', 'Spring', 'SQL', 'XHTML', 'CSS', 'Full stack', 'AI'],
    caseStudy: {
      title: 'Stabilising a live multi-component booking engine',
      metric: { value: '3', label: 'engine verticals: flights, hotels and cars' },
      context:
        'Travel Compositor is a TravelTech company in Palma that builds a dynamic packaging booking engine: a single booking can combine flights, hotels, cars, transfers, activities and insurance. It sells its B2B SaaS platform to tour operators, travel agencies and online travel agencies in more than 50 countries, and since 2023 it has been part of the European Travelsoft group. I was on the full-stack team working on the core of the product: the search and booking engine.',
      challenge:
        'In a multi-component booking engine, several verticals with complex real-time business rules live side by side, on a live platform with high concurrency. I had to get up to speed with a large, business-critical codebase, diagnose complex production bugs and improve the search and booking flows without causing regressions in client environments.',
      actions: [
        'I debugged and fixed issues in the search, filtering and results display logic for flights, hotels and car rental.',
        'I adjusted confirmation and state handling in the booking flow so that bookings closed more reliably.',
        'I improved views in the user flow and BackOffice modules.',
        'I fixed inconsistencies in data handling and in the queries between the engine and the database.',
      ],
      results: [
        'Fewer recurring issues in the flight, hotel and car verticals, and fewer blockages at critical points of the purchase.',
        'More stable and predictable searches and confirmations for agencies and end users.',
        'Cleaner, more stable code in the areas I worked on, easier for the team to evolve.',
      ],
    },
  },
  'Soft Line Informática': {
    role: 'Application Developer',
    description:
      'Development in WinDev and PHP of the applications the company supplies to its clients, plus fixes and maintenance of those applications.',
    caseStudy: {
      title: 'Maintaining, improving and connecting a live ERP',
      metric: { value: '4+ years', label: 'maintaining and improving FACT LINE' },
      context:
        'Soft Line Informática, founded in Palma in 1989, is the technology provider for many small and medium businesses in the Balearic Islands. Its main product is FACT LINE, an in-house multi-company, multi-user ERP for invoicing, sales, warehouse and financial control, used mostly by wholesale distributors. It is the core that the rest of its software connects to: accounting, POS, advanced warehouse management, online stores and mobile apps.',
      challenge:
        'Clients invoice, collect payments and run their warehouses with FACT LINE every day, so the software cannot stop. Even so, it has to keep growing, adapt to regulatory changes and work with the third-party software each company uses.',
      actions: [
        'I was in charge of maintaining FACT LINE, built in WinDev with WLanguage: fixing issues in the live software.',
        'I built improvements and new features for the ERP in WLanguage and PHP.',
        'I built connectors between FACT LINE and PrestaShop, Gesmesa and other online stores and services.',
        "I managed the department's APIs, which fed the connectors and third-party software with the data created and managed in FACT LINE.",
      ],
      results: [
        'FACT LINE kept running and improving for its clients throughout my more than four years on the team.',
        "Through the connectors and APIs, the data created and managed in FACT LINE reached clients' online stores and third-party services.",
      ],
    },
  },
  'Refineria Web': {
    role: 'Web Developer',
    type: 'Internship',
    description: 'Internship in the development team, working on both front end and back end with different frameworks and CMSs.',
    achievements: [
      'Built corporate websites and online stores for different clients.',
      'Front-end layout with an in-house framework based on Bootstrap.',
      'OctoberCMS integrations and content management on WordPress sites.',
    ],
  },
};

/** Clave: fecha de inicio. */
export const enEducation: Record<string, Partial<Education>> = {
  '2021-08': {
    title: 'Dual Higher VET — Computer Systems Programming (IFCT0609)',
    level: 'Dual VET',
  },
  '2019-09': {
    title: 'Higher Technician in Networked Computer Systems Administration',
    level: 'Higher VET',
  },
  '2016-09': {
    title: 'Bachelor’s Degree in Computer Engineering',
    level: 'University',
    note: '2 years',
    description: 'I completed the first two years of the degree.',
  },
};

/** Clave: fecha. */
export const enAwards: Record<string, Partial<Award>> = {
  '2021-11': {
    title: '3rd place in the EUREKA competition',
    rank: '3rd',
    description: 'Third prize in the EUREKA competition, which consisted of creating a business project.',
  },
};

/** Clave: autor. La carta original está en español; esto es una traducción. */
export const enRecommendations: Record<string, Partial<Recommendation>> = {
  'Antonio Maymó Dickman': {
    role: 'Deputy Director',
    text: 'During this period, Mr. Martínez has shown, among other things, a **positive attitude**, **excellent rapport with his colleagues**, a **high level of punctuality and respect for internal rules**, and **full willingness towards the tasks** assigned to him, as well as helping to maintain the good atmosphere that prevails in our company.',
    highlights: ['Positive attitude', 'Excellent rapport with the team', 'Punctuality and respect for rules', 'Full willingness'],
    fullText: [
      'I hereby certify that Mr. Adrián Martínez Medina was employed at Dynasoft Dev Studio, of which I am Deputy Director, from 1 June 2026 to 27 November 2026, working as a Programmer/Developer.',
      'During this period, Mr. Martínez has shown, among other things, a positive attitude, excellent rapport with his colleagues, a high level of punctuality and respect for internal rules, and full willingness towards the tasks assigned to him, as well as helping to maintain the good atmosphere that prevails in our company.',
      'For this reason, I give him my recommendation for any selection process he may wish to apply for, and I am available to discuss our experience with Mr. Martínez first-hand.',
    ],
  },
  'Rebeca Pérez': {
    role: 'IT Consultant',
    text: 'During that time he not only showed a **proactive attitude** focused on improving his skills, but also **great resilience in resolving conflicts**. Adrián Martínez has always shown a **commitment to improving, training and keeping his knowledge up to date**.',
    highlights: ['Proactive attitude', 'Resilience in conflicts', 'Eager to improve and learn'],
    fullText: [
      'Kind regards. Through these lines I would like to let you know that Adrián Martínez completed part of his training internship at Refineria web as part of our development team.',
      'During that time he not only showed a proactive attitude focused on improving his skills, but also great resilience in resolving conflicts. Adrián Martínez has always shown a commitment to improving, training and keeping his knowledge up to date.',
      'During his internship he focused on front-end layout tasks, using both an in-house framework based on Bootstrap and other company tools. He also handled several integration tasks with October CMS and content management on a WordPress-based website.',
    ],
  },
};

/** Clave: categoría en español. */
export const enSkillCategories: Record<string, string> = {
  Lenguajes: 'Languages',
  'Frameworks y CMS': 'Frameworks & CMS',
  'Bases de datos': 'Databases',
  Herramientas: 'Tools',
  'Entornos de desarrollo': 'IDEs',
  Ofimática: 'Office software',
};

export const enSoftSkills: string[] = [
  'Problem solving',
  'Teamwork',
  'Self-learning',
  'Time management',
  'Responsibility',
  'Organisation and punctuality',
  'Attention to detail',
];

/** Clave: nombre del idioma en español. */
export const enLanguages: Record<string, Partial<Language>> = {
  Español: { name: 'Spanish', level: 'Native' },
  Catalán: { name: 'Catalan', level: 'Native' },
  Inglés: { name: 'English' },
};

/** Clave: id del proyecto. */
export const enProjects: Record<string, Partial<Project>> = {
  'travel-search-api': {
    snippet: {
      title: 'Example search',
      code: `GET /api/flights/search?origin=PMI&destination=MAD
                       &date=2026-12-12&passengers=2

200 OK
[{ "flightNumber": "XI3850", "airline": "Isla Air",
   "durationMinutes": 80, "totalPrice": 119.98,
   "seatsLeft": 47 }, …]`,
    },
    description:
      'REST API to search and book flights and hotels, with an Angular web console to use and test it, inspired by the travel industry I have worked in. My own code and data: airlines and hotels are fictional.',
    role: 'Full-stack design & development',
    kind: 'REST API and web app',
    highlights: [
      'Flight and hotel search with filters and sorting, plus bookings with a reference code and cancellation.',
      'Hotel availability worked out night by night, with no overbooking thanks to optimistic and pessimistic locking.',
      'Web console built with Angular and Angular Material: bookings from the browser and an API explorer with error scenarios, cURL and a request log.',
      'RFC 9457 errors and Swagger, 26 integration and 15 unit tests, Git Flow with CI and a live demo on Vercel on PostgreSQL (Neon), reset every day.',
    ],
  },
  legato: {
    description:
      'Management software for bands, choirs and orchestras: rehearsals and concerts, attendance, repertoire and sheet music, payments and inventory, plus a music society module with membership fees and SEPA direct debits.',
    role: 'Full-stack design & development',
    kind: 'Web & mobile SaaS',
    highlights: [
      'Attendance with RSVP, QR codes and geolocation, sheet music per instrument and stage plans.',
      'Public REST API documented with OpenAPI and an MCP server with OAuth 2.1 for AI assistants.',
      'Native SQLite in Node 24 or Turso (libSQL) to scale out, secure sessions, installable PWA and Android and iOS apps with Capacitor.',
      'Interface redesigned with its own design system: mobile-first, with dark mode and WCAG 2.1 AA accessibility checked with axe-core.',
      '94 tests (node:test and Playwright), Git Flow with CI on GitHub Actions and a live demo on Vercel with Docker and Turso, reset every day.',
    ],
  },
  'nuxt-calendar': {
    description:
      'Shared calendar (PWA) for couples, families and friends who work shifts: see at a glance when you are all free, who is working and what plans are coming up.',
    role: 'Full-stack design & development',
    kind: 'Web app (PWA)',
    highlights: [
      'Calendars with roles and invitations, 4 views and recurring events with exceptions.',
      'Shifts with templates and cycles, private events, a common free-time finder and plans with voting.',
      'Email or Google sign-in (Apple ready), Drizzle ORM on Postgres or PGlite, CSRF protection, rate limiting and Zod validation.',
      'Custom design system with user-selectable themes (light/dark, 8 accents, colors by person or category), audited with axe (WCAG 2.1 AA); 299 unit and 146 e2e tests, Git Flow with CI and a stable 1.0 release on Vercel.',
    ],
  },
  coachhub: {
    description:
      'A pocket assistant for grassroots football coaches: methodologies and tactics, drills with diagrams, a tactics board, session planning and squad and match management. Works offline.',
    role: 'Design & development',
    kind: 'PWA & mobile app',
    highlights: [
      'Content built with Nuxt Content: methodologies, age-based teaching, a glossary and 22 drills with diagrams.',
      'Tactics board, session builder, timer, squad call-ups, match mode and match report.',
      'Offline-first with optional Supabase sync, installable PWA and Android and iOS apps with Capacitor.',
      'Mobile-first interface with dark mode and WCAG 2.1 AA accessibility checked with axe on every page; unit and e2e tests, CI on GitHub Actions and deployment on Vercel.',
    ],
  },
  lumbre: {
    description:
      'A 3D survivors-style web game: you are a little lantern who must survive 10 minutes of endless night, and light is both your weapon and your life. The code is private; the linked repository is a showcase with documentation.',
    role: 'Game design & development',
    kind: 'Web game',
    highlights: [
      'Three.js with real tactical shadows, hundreds of instanced enemies and shader-driven animation in a single draw call.',
      '5 characters, 6 weapons with evolutions, 21 relics, a boss, 2 biomes and generative music with WebAudio.',
      'Accounts and leaderboards on Supabase with server-validated scores (RLS and SQL functions).',
      'Vitest, Playwright on Chromium and WebKit, Git Flow with CI and deployment on Vercel.',
    ],
  },
  'portfolio-cv': {
    title: 'Personal portfolio & CV',
    description:
      'This very website: an interactive CV and portfolio built with React, TypeScript and Vite, with dark mode, English and Spanish versions and a printable version.',
    role: 'Design & development',
    kind: 'Personal website',
    highlights: [
      'Custom responsive design with light and dark modes and accessibility-friendly animations.',
      'Content managed from typed TypeScript data files, without touching components, in Spanish and English.',
      'Printable version to download the CV as a PDF straight from the website.',
      'Git Flow with tests and Lighthouse on every pull request, and publishing to GitHub Pages with GitHub Actions on every release.',
    ],
  },
};

/** Clave: id de la sección. */
export const enNav: Record<string, string> = {
  'sobre-mi': 'About',
  experiencia: 'Experience',
  formacion: 'Education',
  habilidades: 'Skills',
  proyectos: 'Projects',
  contacto: 'Contact',
};
