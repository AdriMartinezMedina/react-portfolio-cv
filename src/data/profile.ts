/**
 * ✏️  EDITA ESTE ARCHIVO CON TUS DATOS.
 * Todo el contenido de CV de la web sale de aquí.
 */
import type {
  Certification,
  Education,
  Experience,
  Language,
  Profile,
  SkillGroup,
} from '../types';

export const profile: Profile = {
  name: 'Tu Nombre Apellido',
  role: 'Desarrollador/a Frontend',
  location: 'Madrid, España',
  email: 'tu.email@ejemplo.com',
  phone: '+34 600 000 000',
  avatar: '', // p. ej. '/avatar.jpg' (pon la imagen en la carpeta /public)
  tagline:
    'Construyo interfaces web rápidas, accesibles y cuidadas al detalle con React y TypeScript.',
  about: [
    'Soy desarrollador/a web con pasión por crear productos digitales útiles y bien hechos. Me muevo con soltura en todo el ciclo de desarrollo frontend: desde la maquetación y el diseño de componentes hasta la integración con APIs y el despliegue.',
    'Me gusta aprender continuamente, trabajar en equipo y escribir código limpio y mantenible. En esta web puedes ver mi trayectoria y proyectos reales que he desarrollado.',
  ],
  cvPdf: '', // p. ej. '/cv.pdf' (pon el PDF en la carpeta /public)
  availability: 'Disponible para nuevas oportunidades',
  socials: [
    { label: 'GitHub', url: 'https://github.com/AdriMartinezMedina', icon: 'github' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/tu-usuario', icon: 'linkedin' },
    { label: 'Email', url: 'mailto:tu.email@ejemplo.com', icon: 'mail' },
  ],
};

export const experience: Experience[] = [
  {
    company: 'Empresa Actual S.L.',
    role: 'Desarrollador/a Frontend',
    start: '2024-03',
    location: 'Madrid (híbrido)',
    description:
      'Desarrollo y mantenimiento de aplicaciones web para clientes del sector retail.',
    achievements: [
      'Migración de una aplicación legacy a React + TypeScript, reduciendo errores en producción un 40%.',
      'Creación de una librería de componentes reutilizables usada en 5 proyectos.',
    ],
    tech: ['React', 'TypeScript', 'Vite', 'REST APIs'],
  },
  {
    company: 'Agencia Digital',
    role: 'Desarrollador/a Web Junior',
    start: '2022-09',
    end: '2024-02',
    location: 'Remoto',
    description: 'Maquetación y desarrollo de webs corporativas y landing pages.',
    achievements: ['Más de 15 webs entregadas en plazo con puntuaciones Lighthouse > 90.'],
    tech: ['HTML', 'CSS', 'JavaScript', 'WordPress'],
  },
];

export const education: Education[] = [
  {
    title: 'CFGS Desarrollo de Aplicaciones Web',
    center: 'IES Ejemplo',
    start: '2020-09',
    end: '2022-06',
    description: 'Proyecto final: plataforma de reservas con React y Node.js.',
  },
];

export const certifications: Certification[] = [
  {
    name: 'Curso de React avanzado',
    issuer: 'Plataforma de formación',
    date: '2023-05',
    url: '',
  },
];

export const skills: SkillGroup[] = [
  { category: 'Frontend', items: ['React', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'Vite'] },
  { category: 'Backend', items: ['Node.js', 'Express', 'REST APIs'] },
  { category: 'Herramientas', items: ['Git', 'GitHub', 'VS Code', 'Figma', 'npm'] },
  { category: 'Otras', items: ['Diseño responsive', 'Accesibilidad', 'Metodologías ágiles'] },
];

export const languages: Language[] = [
  { name: 'Español', level: 'Nativo' },
  { name: 'Inglés', level: 'B2' },
];
