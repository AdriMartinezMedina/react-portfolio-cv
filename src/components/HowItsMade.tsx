import type { CSSProperties } from 'react';
import pkg from '../../package.json';
import { profile } from '../data';
import quality from '../data/quality.json';
import { t } from '../i18n';
import { formatDate } from '../utils';
import { Icon } from './Icon';
import { Reveal } from './Reveal';

/** Versión mayor.menor de una dependencia, p. ej. '^19.3.1' -> '19.3'. */
const version = (name: string) => {
  const all: Record<string, string> = { ...pkg.dependencies, ...pkg.devDependencies };
  return (all[name] ?? '').replace(/[^\d.]/g, '').split('.').slice(0, 2).join('.');
};

/** Puntuación de Lighthouse como anillo de progreso. */
function Score({ value, label }: { value: number; label: string }) {
  const level = value >= 90 ? 'good' : value >= 50 ? 'ok' : 'bad';
  return (
    <div className={`score score--${level}`} style={{ '--value': value } as CSSProperties}>
      <span className="score__ring" aria-hidden="true">
        <strong>{value}</strong>
      </span>
      <span className="score__label">{label}</span>
      <span className="sr-only">
        {value} / 100
      </span>
    </div>
  );
}

function ScoreRow({ title, scores }: { title: string; scores: typeof quality.lighthouse.mobile }) {
  return (
    <div className="scores">
      <h4>{title}</h4>
      <div className="scores__list">
        <Score value={scores.performance} label={t('Rendimiento', 'Performance')} />
        <Score value={scores.accessibility} label={t('Accesibilidad', 'Accessibility')} />
        <Score value={scores.bestPractices} label={t('Buenas prácticas', 'Best practices')} />
        <Score value={scores.seo} label="SEO" />
      </div>
    </div>
  );
}

interface Decision {
  icon: Parameters<typeof Icon>[0]['name'];
  title: string;
  text: string;
  points: string[];
}

const decisions = (): Decision[] => [
  {
    icon: 'file',
    title: t('El contenido no está en el código', 'Content lives outside the code'),
    text: t(
      'Todo lo que se lee en la web sale de archivos de datos tipados con TypeScript. Los componentes no tienen textos del CV: añadir un trabajo o un proyecto es editar un archivo.',
      'Everything you read comes from typed TypeScript data files. Components contain no CV text: adding a job or a project means editing one file.',
    ),
    points: ['src/data/profile.ts', 'src/data/projects.ts', 'src/data/en.ts'],
  },
  {
    icon: 'globe',
    title: t('Bilingüe sin librerías', 'Bilingual without libraries'),
    text: t(
      'La interfaz usa t("español", "English") y el contenido se traduce por clave (empresa, id del proyecto…). Si falta una traducción se muestra el original, y un test avisa antes de publicar.',
      'The UI uses t("español", "English") and content is translated by key (company, project id…). A missing translation falls back to the original, and a test flags it before publishing.',
    ),
    points: [t('Idioma según el navegador o ?lang=en', 'Language from the browser or ?lang=en'), t('Se recuerda la elección', 'The choice is remembered')],
  },
  {
    icon: 'zap',
    title: t('Datos que se calculan solos', 'Self-updating figures'),
    text: t(
      'Las cifras no se escriben a mano: se calculan a partir de las fechas y etiquetas, así que nunca se quedan desactualizadas.',
      'Figures are not typed by hand: they are derived from dates and tags, so they never go stale.',
    ),
    points: [
      t('Años de experiencia y tiempo con cada tecnología', 'Years of experience and time with each technology'),
      t('Formación compaginada con trabajo', 'Studies alongside work'),
      t('Tecnologías aprendidas por mi cuenta', 'Self-taught technologies'),
    ],
  },
  {
    icon: 'users',
    title: t('Accesible', 'Accessible'),
    text: t(
      'Se puede usar entera con teclado y lector de pantalla, y respeta la preferencia de reducir el movimiento.',
      'It can be fully used with a keyboard and a screen reader, and it respects the reduced-motion preference.',
    ),
    points: [
      t('Foco visible y navegación por teclado', 'Visible focus and keyboard navigation'),
      t('Textos alternativos y avisos con aria-live', 'Alt text and aria-live announcements'),
      t('Sin animaciones si el sistema pide reducir el movimiento', 'No animations when reduced motion is requested'),
    ],
  },
  {
    icon: 'layers',
    title: t('Rápida sin depender de nada', 'Fast without dependencies'),
    text: t(
      'Solo React como dependencia: sin librerías de componentes, de estilos ni de animación. CSS propio con variables para el tema claro y oscuro.',
      'React is the only runtime dependency: no component, styling or animation libraries. Hand-written CSS with variables for the light and dark themes.',
    ),
    points: [
      t('Secciones fuera de pantalla sin dibujar (content-visibility)', 'Off-screen sections skipped (content-visibility)'),
      t('Fuentes que no bloquean el primer pintado', 'Fonts that do not block the first paint'),
      t('Imágenes WebP y carga diferida', 'WebP images and lazy loading'),
    ],
  },
  {
    icon: 'download',
    title: t('Un CV imprimible', 'A printable CV'),
    text: t(
      '"Descargar CV" no imprime la web: genera un CV de 2 páginas en formato documento, con los mismos datos y en el idioma elegido.',
      '"Download CV" does not print the website: it produces a 2-page CV in document format, from the same data and in the chosen language.',
    ),
    points: [
      t('Un solo sitio que mantener: la web es el CV', 'One thing to maintain: the site is the CV'),
      t('Tipografía sobria y sin adornos para leerlo en papel o PDF', 'Plain typography for reading on paper or as a PDF'),
    ],
  },
  {
    icon: 'check',
    title: t('Calidad comprobada en cada cambio', 'Quality checked on every change'),
    text: t(
      'GitHub Actions pasa los tests y Lighthouse en cada push. Si un test falla, la web no se publica.',
      'GitHub Actions runs the tests and Lighthouse on every push. If a test fails, the site is not published.',
    ),
    points: [
      t('Tests de datos: fechas, capturas y traducciones completas', 'Data tests: dates, screenshots and complete translations'),
      t('Tests de la interfaz con Testing Library', 'UI tests with Testing Library'),
    ],
  },
  {
    icon: 'monitor',
    title: t('Pensada para quien la visita', 'Built for its visitors'),
    text: t(
      'Detalles para que a un reclutador le cueste poco contactar y entender mi perfil.',
      'Small touches so recruiters can understand my profile and get in touch easily.',
    ),
    points: [
      t('Formulario que prepara el email y guarda el borrador', 'A form that drafts the email and saves it'),
      t('Tarjeta .vcf para guardar el contacto', '.vcf card to save the contact'),
      t('Resaltar en qué puestos usé cada tecnología', 'Highlight where I used each technology'),
      t('Vista previa con foto al compartir el enlace (LinkedIn, WhatsApp…)', 'Rich preview with photo when sharing the link (LinkedIn, WhatsApp…)'),
    ],
  },
];

const flow = (): { title: string; text: string }[] => [
  { title: t('Datos', 'Data'), text: 'profile.ts · projects.ts · en.ts' },
  { title: 'React + TypeScript', text: t('Componentes sin textos', 'Components without text') },
  { title: t('Tests', 'Tests'), text: 'Vitest · Testing Library' },
  { title: 'GitHub Actions', text: t('Build, tests y Lighthouse', 'Build, tests and Lighthouse') },
  { title: 'GitHub Pages', text: t('Publicación automática', 'Automatic deploy') },
];

const EXAMPLE = `// src/data/projects.ts
{
  id: 'travel-search-api',
  title: 'Travel Search API',
  tags: ['Java', 'Spring Boot', 'JPA', 'Docker'],
  repoUrl: 'https://github.com/…',
  date: '2026-12',
  featured: true,
}`;

export function HowItsMade() {
  const stack = [
    `React ${version('react')}`,
    `TypeScript ${version('typescript')}`,
    `Vite ${version('vite')}`,
    t('CSS propio', 'Hand-written CSS'),
    `Vitest ${version('vitest')}`,
    'Testing Library',
    'Lighthouse CI',
    'GitHub Actions',
    'GitHub Pages',
  ];

  return (
    <section id="como-esta-hecha" className="section how">
      <div className="container">
        <a href="#inicio" className="how__back">
          <Icon name="arrow" size={16} /> {t('Volver al portfolio', 'Back to the portfolio')}
        </a>

        <Reveal as="header" className="section__header">
          <p className="section__eyebrow" aria-hidden="true">
            {'// '}
            {t('cómo está hecha', 'how it’s made')}
          </p>
          <h1 className="section__title">{t('Cómo está hecha esta web', 'How this site is made')}</h1>
          <p className="section__subtitle">
            {t(
              'Las decisiones técnicas detrás de este portfolio, por si además del qué te interesa el cómo.',
              'The technical decisions behind this portfolio, in case you care about the how as well as the what.',
            )}
          </p>
        </Reveal>

        <Reveal className="card how__quality">
          <div className="how__quality-head">
            <h2>{t('Calidad medida', 'Measured quality')}</h2>
            <span>
              {t('Medido el', 'Measured on')} {formatDate(quality.measuredAt.slice(0, 7))}
            </span>
          </div>
          <div className="how__quality-grid">
            <ScoreRow title={t('Lighthouse · móvil', 'Lighthouse · mobile')} scores={quality.lighthouse.mobile} />
            <ScoreRow title={t('Lighthouse · escritorio', 'Lighthouse · desktop')} scores={quality.lighthouse.desktop} />
            <dl className="how__numbers">
              <div>
                <dt>
                  {quality.testsPassed}/{quality.tests}
                </dt>
                <dd>{t('tests pasando', 'tests passing')}</dd>
              </div>
              <div>
                <dt>{quality.bundleKb.js} KB</dt>
                <dd>{t('de JavaScript (gzip)', 'of JavaScript (gzip)')}</dd>
              </div>
              <div>
                <dt>{quality.bundleKb.css} KB</dt>
                <dd>{t('de CSS (gzip)', 'of CSS (gzip)')}</dd>
              </div>
              <div>
                <dt>1</dt>
                <dd>{t('dependencia en producción (React)', 'runtime dependency (React)')}</dd>
              </div>
            </dl>
          </div>
          <p className="how__note">
            {t(
              'Lighthouse: mediana de 3 mediciones con npm run quality. En cada cambio, GitHub Actions lo vuelve a comprobar y falla si la accesibilidad, las buenas prácticas o el SEO bajan de 95.',
              'Lighthouse: median of 3 runs with npm run quality. On every change, GitHub Actions checks it again and fails if accessibility, best practices or SEO drop below 95.',
            )}
          </p>
        </Reveal>

        <Reveal as="h2" className="subheading">
          {t('Del código a la web', 'From code to site')}
        </Reveal>
        <Reveal as="div" className="how__flow">
          <ol>
            {flow().map((step, i) => (
              <li key={step.title}>
                <span className="how__flow-num">{String(i + 1).padStart(2, '0')}</span>
                <strong>{step.title}</strong>
                <small>{step.text}</small>
              </li>
            ))}
          </ol>
        </Reveal>

        <Reveal as="h2" className="subheading">
          {t('Decisiones técnicas', 'Technical decisions')}
        </Reveal>
        <div className="how__decisions">
          {decisions().map((d, i) => (
            <Reveal as="article" key={d.title} className="card how__decision" delay={(i % 2) * 80}>
              <span className="icon-tile icon-tile--soft" aria-hidden="true">
                <Icon name={d.icon} size={20} />
              </span>
              <h3>{d.title}</h3>
              <p>{d.text}</p>
              <ul className="check-list">
                {d.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>

        <div className="how__bottom">
          <Reveal as="div" className="how__stack">
            <h2 className="subheading subheading--first">Stack</h2>
            <div className="tags">
              {stack.map((s) => (
                <span key={s} className="tag tag--lg">
                  {s}
                </span>
              ))}
            </div>
          </Reveal>
          <Reveal as="figure" className="terminal how__code">
            <figcaption>
              <i />
              <i />
              <i />
              <span>{t('Añadir un proyecto', 'Adding a project')}</span>
            </figcaption>
            <pre>
              <code>{EXAMPLE}</code>
            </pre>
          </Reveal>
        </div>

        <Reveal className="how__cta">
          {profile.sourceUrl && (
            <a href={profile.sourceUrl} target="_blank" rel="noreferrer" className="btn btn--primary">
              <Icon name="github" size={18} /> {t('Ver el código en GitHub', 'View the code on GitHub')}
            </a>
          )}
          <a href="#inicio" className="btn btn--ghost">
            {t('Volver al portfolio', 'Back to the portfolio')}
          </a>
        </Reveal>
      </div>
    </section>
  );
}
