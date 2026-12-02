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
    { icon: 'briefcase', label: 'Availability', value: 'Immediate' },
    { icon: 'web', label: 'Work setup', value: 'On-site, hybrid or remote' },
    { icon: 'globe', label: 'Languages', value: 'Spanish, Catalan, English B2' },
    { icon: 'cap', label: 'Education', value: 'HND Systems Admin · Dual VET Programming' },
    { icon: 'car', label: 'Mobility', value: 'Driving licence and own car' },
  ],
  highlights: [
    {
      icon: 'code',
      title: 'All-rounder',
      text: 'I build websites and applications, front end and back end, adapting to the language and framework of each project.',
    },
    {
      icon: 'book',
      title: 'Self-taught',
      text: 'I keep learning all the time and get up to speed quickly with new technologies and tools.',
    },
    {
      icon: 'users',
      title: 'Team player',
      text: 'Used to collaborative development with Git and GitFlow, and to clear communication with the team and clients.',
    },
    {
      icon: 'zap',
      title: 'Problem solver',
      text: 'I tackle problems methodically and thoroughly until I find the solution.',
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
    description: 'Software development with .NET, C#, JavaScript, PHP, HTML and CSS, among other technologies.',
  },
  'Travel Compositor': {
    role: 'Full Stack Java & Kotlin Developer',
    description: 'Full-stack development of the web software the company provides to other businesses in the travel industry.',
    achievements: [
      'Worked on the main product: a search and booking engine for flights, trips, cars and hotels, with built-in artificial intelligence.',
    ],
    tech: ['Java', 'Kotlin', 'Full stack', 'AI'],
  },
  'Soft Line Informática': {
    role: 'Application Developer',
    description:
      'Development in Java and PHP of the applications the company supplies to its clients, plus fixes and maintenance of those applications.',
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
    description:
      'REST API to search and book flights and hotels, inspired by the travel industry I have worked in. My own code and data: airlines and hotels are fictional.',
    role: 'Back-end design & development',
    kind: 'REST API',
    highlights: [
      'Flight and hotel search with filters and sorting, plus bookings with a reference code and cancellation.',
      'Hotel availability worked out night by night, with no overbooking thanks to optimistic and pessimistic locking.',
      'Consistent errors (RFC 9457), Bean Validation and interactive Swagger documentation.',
      '19 integration and unit tests, Docker and GitHub Actions on every push.',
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
      'Continuous deployment to GitHub Pages with GitHub Actions on every push.',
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
