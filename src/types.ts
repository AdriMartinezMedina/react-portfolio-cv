export type IconName =
  | 'github'
  | 'linkedin'
  | 'mail'
  | 'web'
  | 'x'
  | 'phone'
  | 'location'
  | 'code'
  | 'briefcase'
  | 'users'
  | 'book'
  | 'zap'
  | 'car'
  | 'cap'
  | 'globe'
  | 'layers'
  | 'database'
  | 'tool'
  | 'monitor'
  | 'file'
  | 'award';

export interface Social {
  label: string;
  url: string;
  icon: IconName;
}

export interface Fact {
  icon: IconName;
  label: string;
  value: string;
  /** Sección a la que lleva al pulsarlo, p. ej. '#habilidades'. */
  href?: string;
}

export interface Highlight {
  icon: IconName;
  title: string;
  text: string;
  /** Enlace a la parte de la web que lo demuestra, p. ej. { label: 'Leer recomendación', href: '#recomendaciones' }. */
  proof?: { label: string; href: string };
}

export interface Profile {
  name: string;
  role: string;
  location: string;
  email: string;
  phone?: string;
  /** Ruta a tu foto dentro de /public, p. ej. '/avatar.jpg'. Si no hay, se muestran tus iniciales. */
  avatar?: string;
  /** Frase corta que aparece bajo tu nombre. */
  tagline: string;
  /**
   * Párrafos de la sección "Sobre mí". El primero se muestra como entradilla.
   * Rodea texto con **dobles asteriscos** para resaltarlo.
   */
  about: string[];
  /** Datos rápidos de la tarjeta "En resumen". */
  facts?: Fact[];
  /** Tarjetas de "Lo que me define". */
  highlights?: Highlight[];
  /** Ruta a tu CV en PDF dentro de /public, p. ej. '/cv.pdf'. Si no hay, el botón imprime la web. */
  cvPdf?: string;
  /** Texto de disponibilidad (p. ej. "Disponible para nuevas oportunidades"). Déjalo vacío para ocultarlo. */
  availability?: string;
  /**
   * Perfiles que se van escribiendo en el inicio (efecto máquina de escribir).
   * Mejor textos cortos (máx. ~25 caracteres) para que quepan en móvil.
   */
  roles?: string[];
  /** Tecnologías que flotan junto a tu foto en el inicio (máx. 4). */
  heroTech?: string[];
  socials: Social[];
  /** Zona horaria para mostrar tu hora local en el pie, p. ej. 'Europe/Madrid'. */
  timeZone?: string;
  /** Repositorio con el código de esta web (enlace en el pie). */
  sourceUrl?: string;
  /** Qué buscas: modalidades de trabajo y tipos de puesto (se muestra en Contacto). */
  lookingFor?: {
    modes: string[];
    roles: string[];
  };
}

/** Caso de estudio de un puesto: contexto, reto, qué hiciste y resultado. */
export interface CaseStudy {
  title: string;
  /** Cifra destacada, p. ej. { value: 'x2', label: 'clientes' }. */
  metric?: { value: string; label: string };
  context: string;
  challenge: string;
  actions: string[];
  results: string[];
}

export interface Experience {
  company: string;
  role: string;
  /** Formato 'AAAA-MM' */
  start: string;
  /** Formato 'AAAA-MM'. Omítelo si es tu trabajo actual. */
  end?: string;
  location?: string;
  /** Tipo de puesto, p. ej. 'Prácticas'. Se muestra como etiqueta. */
  type?: string;
  description?: string;
  achievements?: string[];
  tech?: string[];
  /** Caso de estudio desplegable en la tarjeta del puesto. */
  caseStudy?: CaseStudy;
}

export interface Education {
  title: string;
  center: string;
  /** Web del centro (el nombre del centro enlaza a ella). */
  url?: string;
  /** Tipo de estudio, p. ej. 'Universidad' o 'FP Grado Superior'. */
  level?: string;
  icon?: IconName;
  start: string;
  end?: string;
  /** Aclaración corta junto al nivel, p. ej. '2 cursos' si no se terminó. */
  note?: string;
  description?: string;
}

export interface SkillGroup {
  category: string;
  /** Icono de la tarjeta. */
  icon?: IconName;
  items: string[];
}

/** Tecnología principal: se destaca arriba en Habilidades. */
export interface CoreTech {
  name: string;
  /** Texto corto del logo, p. ej. 'JS'. */
  label: string;
  /** Color de marca (hex). */
  color: string;
  /** Etiquetas de `experience[].tech` que cuentan como esta tecnología. */
  match: string[];
}

export interface Language {
  name: string;
  level: string;
}

export interface Certification {
  name: string;
  issuer: string;
  date: string;
  url?: string;
}

export interface Award {
  title: string;
  /** Posición o distintivo corto que se muestra en grande, p. ej. '3º'. */
  rank?: string;
  issuer: string;
  /** Formato 'AAAA-MM' */
  date: string;
  description?: string;
}

export interface Recommendation {
  author: string;
  role: string;
  /** Empresa. Si coincide con una de tu experiencia, se muestra dónde trabajasteis juntos. */
  company?: string;
  /** Cita destacada. Rodea texto con **dobles asteriscos** para resaltarlo. */
  text: string;
  /** Lo que destaca de ti, en pocas palabras (se muestra como etiquetas). */
  highlights?: string[];
  /** Texto completo de la carta (desplegable "Leer carta completa"). Un párrafo por elemento. */
  fullText?: string[];
}

export type ProjectStatus = 'completado' | 'en desarrollo';

export interface Project {
  /** Identificador único, sin espacios. */
  id: string;
  title: string;
  description: string;
  /**
   * Captura dentro de /public/projects, p. ej. '/projects/mi-web.jpg'. Opcional.
   * En el proyecto destacado, si la captura es una página larga, se recorre al pasar el ratón.
   */
  image?: string;
  /** Tipo de proyecto, p. ej. 'Web personal' o 'Tienda online'. */
  kind?: string;
  /** Tu papel en el proyecto, p. ej. 'Diseño y desarrollo'. */
  role?: string;
  /** Puntos clave de lo que hiciste (se muestran en el proyecto destacado). */
  highlights?: string[];
  tags: string[];
  demoUrl?: string;
  repoUrl?: string;
  /** Enlace a una explicación de cómo está hecho (p. ej. '#como-esta-hecha'). */
  detailsUrl?: string;
  /** Formato 'AAAA-MM'. Se usa para ordenar (más reciente primero). */
  date: string;
  /** Ejemplo de uso que se muestra como terminal en el proyecto destacado (p. ej. una petición a una API). */
  snippet?: { title: string; code: string };
  /** El primer proyecto destacado se muestra en grande; el resto, primero en la rejilla. */
  featured?: boolean;
  status?: ProjectStatus;
}
