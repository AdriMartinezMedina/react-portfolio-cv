/**
 * ✏️  AÑADE AQUÍ TUS PROYECTOS.
 * Copia uno de los bloques, cambia los datos y guarda: aparecerá automáticamente en la web.
 * Las capturas van en /public/projects/ y se referencian como '/projects/nombre.png'.
 */
import type { Project } from '../types';

export const projects: Project[] = [
  {
    id: 'portfolio-cv',
    title: 'Portfolio y CV personal',
    description:
      'Esta misma web: un CV interactivo y portfolio construido con React, TypeScript y Vite, con modo oscuro y versión imprimible.',
    tags: ['React', 'TypeScript', 'Vite', 'CSS'],
    repoUrl: 'https://github.com/AdriMartinezMedina/react-portfolio-cv',
    demoUrl: 'https://adrimartinezmedina.github.io/react-portfolio-cv/',
    date: '2026-12',
    featured: true,
    status: 'completado',
  },
  {
    id: 'redivins',
    title: 'Redivins — tienda online de vinos',
    description:
      'Tienda online de vinos, espumosos, destilados y aceites con catálogo por categorías, carrito y sección de eventos y catas. Desarrollada con OctoberCMS durante mis prácticas en Refineria Web, como parte del equipo de desarrollo.',
    tags: ['OctoberCMS', 'PHP', 'JavaScript', 'Bootstrap'],
    demoUrl: 'https://redivins.com',
    date: '2021-05',
    status: 'completado',
  },
];
