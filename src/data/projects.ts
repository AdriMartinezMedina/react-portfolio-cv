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
      'API REST para buscar y reservar vuelos y hoteles, con una consola web en Angular para usarla y probarla, inspirada en el sector turístico en el que he trabajado. Código y datos propios: aerolíneas y hoteles ficticios.',
    image: '/projects/travel-search-api.jpg',
    role: 'Diseño y desarrollo full stack',
    kind: 'API REST y aplicación web',
    highlights: [
      'Búsqueda de vuelos y hoteles con filtros y ordenación, y reservas con localizador y cancelación.',
      'Disponibilidad hotelera calculada noche a noche y sin overbooking gracias a bloqueos optimistas y pesimistas.',
      'Consola web en Angular y Angular Material: reservas desde el navegador y un explorador del API con escenarios de error, cURL y registro de llamadas.',
      'Errores RFC 9457 y Swagger, 26 tests de integración y 15 unitarios, Git Flow con CI y demo en Vercel sobre PostgreSQL (Neon), reiniciada cada día.',
    ],
    tags: ['Java', 'Spring Boot', 'Angular', 'TypeScript', 'PostgreSQL'],
    demoUrl: 'https://travel.adrianmartinezmedina.dev',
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
    id: 'legato',
    title: 'Legato',
    description:
      'Software de gestión para bandas, coros y orquestas: ensayos y actuaciones, asistencia, repertorio y partituras, pagos e inventario, y un módulo de sociedad musical con cuotas y remesas SEPA.',
    image: '/projects/legato.jpg',
    role: 'Diseño y desarrollo full stack',
    kind: 'SaaS web y móvil',
    highlights: [
      'Asistencia con RSVP, QR y geolocalización, partituras por instrumento y plano de escenario.',
      'API REST pública documentada con OpenAPI y servidor MCP con OAuth 2.1 para asistentes de IA.',
      'SQLite nativo de Node 24 o Turso (libSQL) para escalar, sesiones seguras, PWA instalable y apps Android e iOS con Capacitor.',
      'Interfaz rediseñada con un sistema de diseño propio, mobile-first, con modo oscuro y accesibilidad WCAG 2.1 AA comprobada con axe-core.',
      '94 tests (node:test y Playwright), Git Flow con CI en GitHub Actions y demo en Vercel con Docker y Turso, reiniciada cada día.',
    ],
    tags: ['Nuxt', 'Vue', 'TypeScript', 'SQLite', 'Capacitor'],
    repoUrl: 'https://github.com/AdriMartinezMedina/legato',
    demoUrl: 'https://legato.adrianmartinezmedina.dev',
    date: '2026-12',
    status: 'en desarrollo',
  },
  {
    id: 'nuxt-calendar',
    title: 'Nuxt Calendar',
    description:
      'Calendario compartido (PWA) para parejas, familias y amigos con turnos laborales: muestra de un vistazo cuándo coincidís libres, quién trabaja y qué planes hay.',
    image: '/projects/nuxt-calendar.jpg',
    role: 'Diseño y desarrollo full stack',
    kind: 'Aplicación web (PWA)',
    highlights: [
      'Calendarios con roles e invitaciones, 4 vistas y eventos recurrentes con excepciones.',
      'Turnos con plantillas y ciclos, eventos privados, buscador de huecos comunes y planes con votación.',
      'Cuentas con email o Google (Apple preparado), Drizzle ORM sobre Postgres o PGlite, CSRF, límites de peticiones y validación con Zod.',
      'Design system propio con temas a elegir (claro/oscuro, 8 acentos, colores por persona o categoría), auditado con axe (WCAG 2.1 AA); 299 tests unitarios y 146 e2e, Git Flow con CI y versión estable 1.0 en Vercel.',
    ],
    tags: ['Nuxt', 'TypeScript', 'PostgreSQL', 'Drizzle', 'PWA'],
    repoUrl: 'https://github.com/AdriMartinezMedina/nuxt-calendar',
    demoUrl: 'https://calendar.adrianmartinezmedina.dev',
    date: '2026-12',
    status: 'completado',
  },
  {
    id: 'coachhub',
    title: 'CoachHub',
    description:
      'El entrenador de bolsillo del fútbol base: metodologías y tácticas, ejercicios con diagramas, pizarra táctica, sesiones y gestión de plantilla y partidos. Funciona sin conexión.',
    image: '/projects/coachhub.jpg',
    role: 'Diseño y desarrollo',
    kind: 'PWA y app móvil',
    highlights: [
      'Contenido con Nuxt Content: metodologías, pedagogía por edad, glosario y 22 ejercicios con diagramas.',
      'Pizarra táctica, constructor de sesiones, cronómetro, convocatorias, modo partido e informe.',
      'Offline-first con sincronización opcional en Supabase, PWA instalable y apps Android e iOS con Capacitor.',
      'Interfaz mobile-first con modo oscuro y accesibilidad WCAG 2.1 AA comprobada con axe en todas las páginas; tests unitarios y e2e, CI en GitHub Actions y despliegue en Vercel.',
    ],
    tags: ['Nuxt', 'Vue', 'TypeScript', 'Supabase', 'Capacitor'],
    repoUrl: 'https://github.com/AdriMartinezMedina/coachhub',
    demoUrl: 'https://coachhub.adrianmartinezmedina.dev',
    date: '2026-12',
    status: 'en desarrollo',
  },
  {
    id: 'lumbre',
    title: 'LUMBRE',
    description:
      'Juego web 3D del género survivors: eres un farolillo que debe sobrevivir 10 minutos de noche eterna. La luz es tu arma y tu vida. El código es privado; el repositorio enlazado es un escaparate con documentación.',
    image: '/projects/lumbre.jpg',
    role: 'Diseño y desarrollo del juego',
    kind: 'Videojuego web',
    highlights: [
      'Three.js con sombras tácticas reales, cientos de enemigos instanciados y animación por shader en una llamada de dibujo.',
      '5 personajes, 6 armas con evoluciones, 21 reliquias, jefe, 2 biomas y música generativa con WebAudio.',
      'Cuentas y ranking en Supabase con puntuaciones validadas en servidor (RLS y funciones SQL).',
      'Vitest, Playwright en Chromium y WebKit, Git Flow con CI y despliegue en Vercel.',
    ],
    tags: ['TypeScript', 'Three.js', 'Vite', 'Supabase', 'WebAudio'],
    repoUrl: 'https://github.com/AdriMartinezMedina/lumbre-showcase',
    demoUrl: 'https://lumbre.adrianmartinezmedina.dev',
    date: '2026-12',
    status: 'en desarrollo',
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
      'Git Flow con tests y Lighthouse en cada pull request, y publicación en GitHub Pages con GitHub Actions en cada versión.',
    ],
    tags: ['React', 'TypeScript', 'Vite', 'CSS'],
    repoUrl: 'https://github.com/AdriMartinezMedina/react-portfolio-cv',
    demoUrl: 'https://adrianmartinezmedina.dev/',
    detailsUrl: '#como-esta-hecha',
    date: '2026-12',
    featured: false,
    status: 'completado',
  },
];
