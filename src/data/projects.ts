/**
 * ✏️  AÑADE AQUÍ TUS PROYECTOS.
 * Copia uno de los bloques, cambia los datos y guarda: aparecerá automáticamente en la web.
 * Las capturas van en /public/projects/ y se referencian como '/projects/nombre.png'.
 */
import type { Project } from '../types';

export const projects: Project[] = [
  {
    id: 'travel-search-api',
    title: 'Travel Search API',
    description:
      'API REST para buscar y reservar vuelos y hoteles, inspirada en el sector turístico en el que he trabajado. Código y datos propios: aerolíneas y hoteles ficticios.',
    image: '/projects/travel-search-api.png',
    role: 'Diseño y desarrollo backend',
    kind: 'API REST',
    highlights: [
      'Búsqueda de vuelos y hoteles con filtros y ordenación, y reservas con localizador y cancelación.',
      'Disponibilidad hotelera calculada noche a noche y sin overbooking gracias a bloqueos optimistas y pesimistas.',
      'Errores uniformes (RFC 9457), validación con Bean Validation y documentación interactiva con Swagger.',
      '19 tests de integración y unitarios, Docker y GitHub Actions en cada push.',
    ],
    tags: ['Java', 'Spring Boot', 'JPA', 'Docker'],
    repoUrl: 'https://github.com/AdriMartinezMedina/travel-search-api',
    snippet: {
      title: 'Ejemplo de búsqueda',
      code: `GET /api/flights/search?origin=PMI&destination=MAD
                       &date=2026-12-12&passengers=2

200 OK
[{ "flightNumber": "XI3850", "airline": "Isla Air",
   "durationMinutes": 80, "totalPrice": 119.98,
   "seatsLeft": 47 }, …]`,
    },
    date: '2026-12',
    featured: true,
    status: 'completado',
  },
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
    detailsUrl: '#como-esta-hecha',
    date: '2026-12',
    featured: false,
    status: 'completado',
  },
];
