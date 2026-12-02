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
];
