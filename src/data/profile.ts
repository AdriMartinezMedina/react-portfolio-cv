/**
 * ✏️  EDITA ESTE ARCHIVO CON TUS DATOS.
 * Todo el contenido de CV de la web sale de aquí.
 *
 * ⚠️  La web es pública: no añadas datos como domicilio o fecha de nacimiento.
 */
import type {
  Award,
  Certification,
  CoreTech,
  Education,
  Experience,
  Language,
  Profile,
  Recommendation,
  SkillGroup,
} from '../types';

export const profile: Profile = {
  name: 'Adrián Martínez Medina',
  role: 'Desarrollador de software',
  location: 'Palma de Mallorca, España',
  email: 'amartinezmedina21@gmail.com',
  phone: '673 56 82 38',
  avatar: '/avatar.webp',
  tagline:
    'Programador todoterreno: desarrollo webs y aplicaciones con Java, Kotlin, PHP, .NET y JavaScript.',
  about: [
    'Soy desarrollador de software con **más de 5 años de experiencia** en empresas de Mallorca, creando tanto **webs como aplicaciones** de principio a fin.',
    'Me considero un programador todoterreno: he trabajado con **Java, Kotlin, PHP, .NET/C# y JavaScript**, y con frameworks y CMS como Laravel, WordPress, OctoberCMS o PrestaShop. En mi última etapa he desarrollado software full stack para el sector turístico, incluido un motor de búsqueda y reservas con inteligencia artificial.',
    'Me formé como Técnico Superior en Administración de Sistemas Informáticos en Red y en Programación de Sistemas Informáticos (FP Dual), además de cursar dos años de Ingeniería Informática en la UIB. Soy una persona formal, comprometida y **en constante formación**.',
  ],
  facts: [
    { icon: 'location', label: 'Ubicación', value: 'Palma de Mallorca' },
    { icon: 'briefcase', label: 'Disponibilidad', value: 'Inmediata', href: '#contacto' },
    { icon: 'web', label: 'Modalidad', value: 'Presencial, híbrido o remoto', href: '#contacto' },
    { icon: 'globe', label: 'Idiomas', value: 'Español, catalán, inglés B2', href: '#habilidades' },
    { icon: 'cap', label: 'Formación', value: 'CFGS ASIR · FP Dual Programación', href: '#formacion' },
    { icon: 'car', label: 'Movilidad', value: 'Carné B y vehículo propio' },
  ],
  highlights: [
    {
      icon: 'code',
      title: 'Todoterreno',
      text: 'Desarrollo webs y aplicaciones, en frontend y backend, adaptándome al lenguaje y al framework de cada proyecto.',
      proof: { label: 'Ver mi stack', href: '#habilidades' },
    },
    {
      icon: 'book',
      title: 'Autodidacta',
      text: 'Aprendo de forma continua y me pongo al día rápido con nuevas tecnologías y herramientas.',
      proof: { label: 'Ver mis proyectos', href: '#proyectos' },
    },
    {
      icon: 'users',
      title: 'Trabajo en equipo',
      text: 'Acostumbrado al desarrollo colaborativo con Git y GitFlow y a una comunicación clara con equipo y clientes.',
      proof: { label: 'Leer recomendación', href: '#recomendaciones' },
    },
    {
      icon: 'zap',
      title: 'Resolutivo',
      text: 'Afronto los problemas con método y minuciosidad hasta dar con la solución.',
      proof: { label: 'Ver caso de estudio', href: '#caso-soft-line-informatica' },
    },
  ],
  cvPdf: '', // vacío: el botón "Descargar CV" genera un PDF desde la propia web
  availability: 'Disponibilidad inmediata',
  lookingFor: {
    modes: ['Presencial en Mallorca', 'Híbrido', 'Remoto'],
    roles: ['Full stack', 'Backend Java / Kotlin', 'Desarrollo web PHP / .NET', 'Frontend'],
  },
  roles: ['Desarrollador de software', 'Full stack Java y Kotlin', 'Desarrollo web PHP y .NET'],
  heroTech: ['Java', 'Kotlin', '.NET', 'PHP'],
  sourceUrl: 'https://github.com/AdriMartinezMedina/react-portfolio-cv',
  timeZone: 'Europe/Madrid',
  socials: [
    { label: 'GitHub', url: 'https://github.com/AdriMartinezMedina', icon: 'github' },
    {
      label: 'LinkedIn',
      url: 'https://www.linkedin.com/in/adri%C3%A1n-mart%C3%ADnez-medina-027312217',
      icon: 'linkedin',
    },
    { label: 'Email', url: 'mailto:amartinezmedina21@gmail.com', icon: 'mail' },
  ],
};

export const experience: Experience[] = [
  {
    company: 'Grupo Dynasoft',
    role: 'Desarrollador de software',
    start: '2026-06',
    end: '2026-11',
    location: 'Sant Joan, Mallorca',
    description:
      'Desarrollo a medida en DEV STUDIO, el equipo de .NET: aplicaciones de validación de facturas y de gestión de empleados, fichajes y vacaciones, además de otros desarrollos con JavaScript, PHP, HTML y CSS.',
    tech: ['.NET', 'C#', 'JavaScript', 'PHP', 'HTML', 'CSS', 'IA'],
    caseStudy: {
      title: 'La versión 2 de dos productos .NET',
      metric: { value: 'x2', label: 'clientes usando las aplicaciones' },
      context:
        'Grupo Dynasoft desarrolla aplicaciones y webs a medida para otras empresas. Formé parte de DEV STUDIO, el equipo de .NET, que comercializa dos aplicaciones propias: una de validación de facturas y otra de gestión de empleados, fichajes y vacaciones.',
      challenge:
        'Durante mi etapa, las dos aplicaciones daban el salto a su versión 2. Al mismo tiempo había que seguir atendiendo a los clientes de la versión 1, cuyo soporte se quedó sin responsable cuando el desarrollador senior que lo llevaba dejó la empresa.',
      actions: [
        'Tomé el relevo del soporte a los clientes de la versión 1.',
        'Participé en las nuevas versiones con ideas y desarrollos propios para que se implementaran bien.',
        'Implementé mejoras y nuevas funcionalidades en C# con Visual Studio, apoyándome en agentes de IA.',
      ],
      results: [
        'Se duplicó el número de clientes que usan las aplicaciones.',
        'Los trabajadores gestionan sus fichajes y vacaciones de forma más cómoda.',
        'La herramienta de validación de facturas ganó muchas mejoras visuales y de funcionamiento para el usuario.',
      ],
    },
  },
  {
    company: 'Travel Compositor',
    role: 'Desarrollador full stack Java y Kotlin',
    start: '2025-11',
    end: '2026-05',
    location: 'Palma de Mallorca',
    description:
      'Desarrollo full stack del software web que la empresa proporciona a otras compañías del sector turístico.',
    achievements: [
      'Trabajo en el producto principal: un motor de búsqueda y reserva de vuelos, viajes, coches y hoteles, con inteligencia artificial integrada.',
    ],
    tech: ['Java', 'Kotlin', 'Spring', 'SQL', 'XHTML', 'CSS', 'Full stack', 'IA'],
    caseStudy: {
      title: 'Estabilizar un motor de reservas multicomponente en producción',
      metric: { value: '3', label: 'verticales del motor: vuelos, hoteles y coches' },
      context:
        'Travel Compositor es una empresa TravelTech de Palma que desarrolla un motor de reservas de paquetes dinámicos: en una sola reserva se combinan vuelos, hoteles, coches, traslados, actividades y seguros. Vende su plataforma SaaS B2B a touroperadores, agencias de viajes y agencias online de más de 50 países, y desde 2023 forma parte del grupo europeo Travelsoft. Formé parte del equipo full stack que trabaja sobre el núcleo del producto: el motor de búsqueda y reservas.',
      challenge:
        'En un motor de reservas multicomponente conviven varias verticales con reglas de negocio complejas en tiempo real, sobre una plataforma en producción con mucha concurrencia. Tenía que aterrizar en una base de código extensa y crítica para el negocio, diagnosticar errores complejos en producción y mejorar los flujos de búsqueda y reserva sin provocar regresiones en los entornos de los clientes.',
      actions: [
        'Depuré y corregí errores en la lógica de búsqueda, filtrado y visualización de resultados de vuelos, hoteles y alquiler de coches.',
        'Ajusté la confirmación y la gestión de estados del flujo de reserva para que el cierre de las reservas fuera más fiable.',
        'Mejoré las vistas del flujo de usuario y módulos del BackOffice.',
        'Corregí inconsistencias en el tratamiento de los datos y en las consultas entre el motor y la base de datos.',
      ],
      results: [
        'Menos incidencias recurrentes en las verticales de vuelos, hoteles y coches, y menos bloqueos en los momentos críticos de la compra.',
        'Búsquedas y confirmaciones más estables y predecibles para las agencias y los usuarios finales.',
        'Código más limpio y estable en las partes que toqué, más fácil de evolucionar para el equipo.',
      ],
    },
  },
  {
    company: 'Soft Line Informática',
    role: 'Programador de aplicaciones',
    start: '2021-08',
    end: '2025-11',
    location: 'Palma de Mallorca',
    description:
      'Desarrollo en WinDev y PHP de las aplicaciones que la empresa suministra a sus clientes, así como correcciones y mantenimiento de dichas aplicaciones.',
    tech: ['WinDev', 'WLanguage', 'PHP'],
    caseStudy: {
      title: 'Mantener, mejorar y conectar un ERP en producción',
      metric: { value: '+4 años', label: 'manteniendo y mejorando FACT LINE' },
      context:
        'Soft Line Informática, fundada en Palma en 1989, es el proveedor tecnológico de muchas pymes de Baleares. Su producto principal es FACT LINE, un ERP propio de facturación, gestión comercial, almacén y control financiero, multiempresa y multiusuario, que usan sobre todo distribuidoras mayoristas. Es el núcleo al que se conectan el resto de sus programas: contabilidad, TPV, almacén avanzado, tiendas online y apps móviles.',
      challenge:
        'Los clientes facturan, cobran y gestionan su almacén con FACT LINE cada día, así que el programa no puede pararse. Aun así tiene que seguir creciendo, adaptarse a los cambios normativos y entenderse con los programas de terceros que usa cada empresa.',
      actions: [
        'Me encargué del mantenimiento de FACT LINE, desarrollado en WinDev con WLanguage: corrección de incidencias sobre el programa en producción.',
        'Desarrollé mejoras y nuevas funcionalidades para el ERP en WLanguage y PHP.',
        'Creé conectores de FACT LINE con PrestaShop, Gesmesa y otras tiendas online y servicios.',
        'Gestioné las API del departamento, que alimentaban los conectores y los programas de terceros con los datos creados y gestionados en FACT LINE.',
      ],
      results: [
        'FACT LINE siguió funcionando y mejorando para sus clientes durante los más de cuatro años que estuve en el equipo.',
        'Los datos creados y gestionados en FACT LINE llegaban, a través de los conectores y las API, a las tiendas online y servicios de terceros de los clientes.',
      ],
    },
  },
  {
    company: 'Refineria Web',
    role: 'Desarrollador web',
    type: 'Prácticas',
    start: '2021-03',
    end: '2021-05',
    location: 'Palma de Mallorca',
    description:
      'Prácticas en el equipo de desarrollo, trabajando tanto en frontend como en backend con distintos frameworks y CMS.',
    achievements: [
      'Desarrollo de webs corporativas y tiendas online para distintos clientes.',
      'Maquetación con un framework propio basado en Bootstrap.',
      'Integraciones con OctoberCMS y gestión de contenidos en webs WordPress.',
    ],
    tech: ['Laravel', 'OctoberCMS', 'PrestaShop', 'WordPress', 'PHP', 'JavaScript', 'jQuery', 'Bootstrap', 'SCSS'],
  },
];

export const education: Education[] = [
  {
    title: 'FP Superior Dual — Programación de Sistemas Informáticos (IFCT0609)',
    center: 'Escola Mallorquina (SOIB)',
    url: 'https://soib.es/es/soib-formaciodual/',
    level: 'FP Dual',
    icon: 'code',
    start: '2021-08',
    end: '2022-03',
  },
  {
    title: 'Técnico Superior en Administración de Sistemas Informáticos en Red',
    center: 'Sant Josep Obrer',
    url: 'https://www.santjosepobrer.es/es',
    level: 'FP Grado Superior',
    icon: 'monitor',
    start: '2019-09',
    end: '2021-03',
  },
  {
    title: 'Grado en Ingeniería Informática',
    center: 'Universitat de les Illes Balears (UIB)',
    url: 'https://www.uib.es',
    level: 'Universidad',
    icon: 'cap',
    start: '2016-09',
    end: '2018-06',
    note: '2 cursos',
    description: 'Cursé los dos primeros años de la carrera.',
  },
];

export const certifications: Certification[] = [];

export const awards: Award[] = [
  {
    title: '3er puesto en el concurso EUREKA',
    rank: '3º',
    issuer: 'PalmaActiva',
    date: '2021-11',
    description: 'Tercer premio en el concurso EUREKA, que consistía en la creación de un proyecto empresarial.',
  },
];

export const recommendations: Recommendation[] = [
  {
    author: 'Antonio Maymó Dickman',
    role: 'Director Adjunto',
    company: 'Grupo Dynasoft',
    text: 'Durante este periodo de tiempo, el Sr. Martínez ha mostrado, entre otros, una **actitud positiva**, un **trato excelente con los compañeros**, un **alto nivel de puntualidad y respeto por las normas internas**, y **predisposición plena hacia las tareas** que se le han encomendado, además de contribuir a mantener el buen ambiente que impera en nuestra empresa.',
    highlights: ['Actitud positiva', 'Trato excelente con el equipo', 'Puntualidad y respeto por las normas', 'Plena predisposición'],
    // Sin el NIF que aparece en la carta original: la web es pública
    fullText: [
      'Pongo en su conocimiento que D. Adrián Martínez Medina ha estado contratado en Dynasoft Dev Studio, de la que soy Director Adjunto, entre el 01 de junio de 2026 y el 27 de noviembre de 2026, desarrollando labores de Programador/Desarrollador.',
      'Durante este periodo de tiempo, el Sr. Martínez ha mostrado, entre otros, una actitud positiva, un trato excelente con los compañeros, un alto nivel de puntualidad y respeto por las normas internas, y predisposición plena hacia las tareas que se le han encomendado, además de contribuir a mantener el buen ambiente que impera en nuestra empresa.',
      'Por ello, otorgo mi recomendación ante cualquier proceso de selección al que esté interesado en presentarse y me pongo a disposición para comentar de primera mano nuestra experiencia con el Sr. Martínez.',
    ],
  },
  {
    author: 'Rebeca Pérez',
    role: 'Consultora IT',
    company: 'Refineria Web',
    text: 'Durante ese tiempo no solo mostró una **actitud proactiva** centrada en mejorar sus habilidades, sino también una **gran resiliencia en la solución de conflictos**. Adrián Martínez siempre ha manifestado su **preocupación por mejorar, capacitarse y actualizar sus conocimientos**.',
    highlights: ['Actitud proactiva', 'Resiliencia ante conflictos', 'Ganas de mejorar y aprender'],
    fullText: [
      'Reciba un cordial saludo. A través de estas líneas me gustaría hacer de su conocimiento que Adrián Martínez cursó parcialmente su período de prácticas formativas en Refineria web como parte de nuestro equipo de desarrollos.',
      'Durante ese tiempo no solo mostró una actitud proactiva centrada en mejorar sus habilidades, sino también una gran resiliencia en la solución de conflictos. Adrián Martínez siempre ha manifestado su preocupación por mejorar, capacitarse y actualizar sus conocimientos.',
      'Durante su periodo de prácticas se ha centrado en tareas de maquetación empleando tanto un framework propio basado en Bootstrap como otras herramientas de la empresa. Asimismo ha abarcado varias tareas de integración con October CMS y gestión de contenidos en una web basada en Wordpress.',
    ],
  },
];

export const skills: SkillGroup[] = [
  {
    category: 'Lenguajes',
    icon: 'code',
    items: ['Java', 'PHP', 'C#', 'JavaScript', 'TypeScript', 'HTML', 'CSS', 'SCSS / SASS', 'Kotlin', 'WLanguage'],
  },
  {
    category: 'Frameworks y CMS',
    icon: 'layers',
    items: ['.NET', 'Spring Boot', 'JPA / Hibernate', 'Angular', 'React', 'Vue', 'Nuxt', 'Laravel', 'WordPress', 'OctoberCMS', 'PrestaShop', 'jQuery', 'Bootstrap', 'WinDev'],
  },
  { category: 'Bases de datos', icon: 'database', items: ['MySQL', 'SQL', 'Oracle', 'PostgreSQL', 'SQLite'] },
  {
    category: 'Herramientas',
    icon: 'tool',
    items: ['Git', 'GitFlow', 'GitHub', 'GitHub Actions', 'Docker', 'Sourcetree', 'Subversion', 'Maven', 'Gradle', 'Vite', 'TomEE', 'XAMPP / WAMP / MAMP', 'Linux', 'Codex'],
  },
  {
    category: 'Entornos de desarrollo',
    icon: 'monitor',
    items: ['IntelliJ', 'Eclipse', 'NetBeans', 'Visual Studio', 'VS Code', 'PyCharm'],
  },
  {
    category: 'Ofimática',
    icon: 'file',
    items: ['Microsoft Office (Word, Excel, PowerPoint)', 'Google Workspace (Gmail, Drive, Forms)'],
  },
];

/**
 * Stack principal (arriba en Habilidades). El periodo y las empresas se calculan
 * a partir de las etiquetas `tech` de tu experiencia que coincidan con `match`.
 */
export const coreStack: CoreTech[] = [
  { name: 'Java', label: 'Jv', color: '#f89820', match: ['Java'] },
  { name: 'Kotlin', label: 'Kt', color: '#7f52ff', match: ['Kotlin'] },
  { name: 'PHP', label: 'php', color: '#777bb4', match: ['PHP'] },
  { name: '.NET / C#', label: 'C#', color: '#512bd4', match: ['.NET', 'C#'] },
  { name: 'JavaScript', label: 'JS', color: '#f7df1e', match: ['JavaScript'] },
];

export const softSkills: string[] = [
  'Resolución de problemas',
  'Trabajo en equipo',
  'Autoaprendizaje',
  'Gestión del tiempo',
  'Responsabilidad',
  'Organización y puntualidad',
  'Minuciosidad',
];

export const languages: Language[] = [
  { name: 'Español', level: 'Nativo' },
  { name: 'Catalán', level: 'Nativo' },
  { name: 'Inglés', level: 'B2' },
];
