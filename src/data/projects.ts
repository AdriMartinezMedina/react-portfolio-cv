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
    id: 'proyecto-ejemplo-1',
    title: 'Tienda online (ejemplo)',
    description:
      'E-commerce con carrito, filtros de productos y pasarela de pago simulada. Sustituye este proyecto por uno tuyo.',
    image: '',
    tags: ['React', 'Node.js', 'API REST'],
    demoUrl: 'https://ejemplo.com',
    repoUrl: 'https://github.com/tu-usuario/tienda',
    date: '2025-06',
    status: 'completado',
  },
  {
    id: 'proyecto-ejemplo-2',
    title: 'App de tareas (ejemplo)',
    description:
      'Gestor de tareas con persistencia local, arrastrar y soltar y filtros por estado.',
    tags: ['JavaScript', 'HTML', 'CSS'],
    repoUrl: 'https://github.com/tu-usuario/tareas',
    date: '2024-11',
    status: 'en desarrollo',
  },
];
