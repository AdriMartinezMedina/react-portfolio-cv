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
      'Esta misma web: un CV interactivo y portfolio construido con React, TypeScript y Vite, con modo oscuro, versión en español e inglés y versión imprimible.',
    image: '/projects/portfolio-cv.jpg',
    role: 'Diseño y desarrollo',
    kind: 'Web personal',
    highlights: [
      'Diseño propio responsive, con modo claro y oscuro y animaciones que respetan la accesibilidad.',
      'Contenido gestionado desde archivos de datos tipados con TypeScript, sin tocar componentes, en español e inglés.',
      'Versión imprimible para descargar el CV en PDF directamente desde la web.',
      'Despliegue continuo en GitHub Pages con GitHub Actions en cada push.',
    ],
    tags: ['React', 'TypeScript', 'Vite', 'CSS'],
    repoUrl: 'https://github.com/AdriMartinezMedina/react-portfolio-cv',
    demoUrl: 'https://adrimartinezmedina.github.io/react-portfolio-cv/',
    date: '2026-12',
    featured: true,
    status: 'completado',
  },
];
