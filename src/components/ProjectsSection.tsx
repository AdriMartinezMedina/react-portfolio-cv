import { useEffect, useMemo, useRef, useState } from 'react';
import { profile, projects } from '../data';
import { t } from '../i18n';
import type { Project } from '../types';
import { asset, formatDate } from '../utils';
import { timeAgo, useLastPush } from '../github';
import { useInView } from '../hooks';
import { Icon } from './Icon';
import { Reveal } from './Reveal';
import { Section } from './Section';

const ALL = '__all__';
/** Los filtros por tecnología solo aparecen cuando hay suficientes proyectos. */
const MIN_PROJECTS_FOR_FILTERS = 3;

function hostOf(url?: string): string {
  if (!url) return '';
  try {
    const u = new URL(url);
    return (u.host + u.pathname).replace(/^www\./, '').replace(/\/$/, '');
  } catch {
    return '';
  }
}

function ProjectLinks({ project }: { project: Project }) {
  if (!project.demoUrl && !project.repoUrl && !project.detailsUrl) return null;
  return (
    <div className="project__links">
      {project.demoUrl && (
        <a href={project.demoUrl} target="_blank" rel="noreferrer" className="btn btn--primary btn--sm">
          <Icon name="external" size={15} /> {t('Ver web', 'Live site')}
        </a>
      )}
      {project.repoUrl && (
        <a href={project.repoUrl} target="_blank" rel="noreferrer" className="btn btn--ghost btn--sm">
          <Icon name="github" size={15} /> {t('Código', 'Code')}
        </a>
      )}
      {project.detailsUrl && (
        <a href={project.detailsUrl} className="btn btn--ghost btn--sm">
          <Icon name="layers" size={15} /> {t('Cómo está hecha', 'How it’s made')}
        </a>
      )}
    </div>
  );
}

function Tags({ tags }: { tags: string[] }) {
  return (
    <div className="tags">
      {tags.map((tag) => (
        <span key={tag} className="tag">
          {tag}
        </span>
      ))}
    </div>
  );
}

/** Marco de navegador con la captura (o un fondo con el nombre si no hay captura). */
function BrowserPreview({ project, scroll = false }: { project: Project; scroll?: boolean }) {
  const host = hostOf(project.demoUrl ?? project.repoUrl);
  return (
    <div className={`browser ${scroll ? 'browser--scroll' : ''}`}>
      <div className="browser__bar" aria-hidden="true">
        <i />
        <i />
        <i />
        {host && <em>{host}</em>}
      </div>
      <div className="browser__screen">
        {project.image ? (
          <>
            <img
              src={asset(project.image)}
              alt={t(`Captura de ${project.title}`, `Screenshot of ${project.title}`)}
              loading="lazy"
              // Recorrido a velocidad constante: ~2 s por cada 1000 px de captura, sea cual sea su altura
              onLoad={(e) => {
                const img = e.currentTarget;
                const px = (img.naturalHeight / img.naturalWidth) * 1280;
                // En el contenedor, para que la barra de recorrido use el mismo ritmo
                img.parentElement?.style.setProperty('--scroll-time', `${Math.max(4, Math.round(px / 500))}s`);
              }}
            />
            {/* Barra de desplazamiento que avanza a la vez que el recorrido de la captura */}
            {scroll && (
              <span className="browser__scrollbar no-print" aria-hidden="true">
                <span />
              </span>
            )}
          </>
        ) : (
          <div className="browser__placeholder" aria-hidden="true">
            <strong>{project.title.split('—')[0].trim()}</strong>
          </div>
        )}
      </div>
    </div>
  );
}

type OnPreview = (project: Project) => void;

/** Ventana a pantalla completa para recorrer la captura entera (útil sobre todo en móvil). */
function PreviewDialog({ project, onClose }: { project: Project; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const host = hostOf(project.demoUrl ?? project.repoUrl);

  useEffect(() => {
    const dialog = ref.current;
    if (dialog && !dialog.open) dialog.showModal();
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, []);

  return (
    <dialog
      ref={ref}
      className="preview"
      aria-label={t(`Captura completa de ${project.title}`, `Full screenshot of ${project.title}`)}
      onClose={onClose}
      // Pulsar fuera del contenido (en el fondo) cierra la ventana
      onClick={(e) => e.target === ref.current && ref.current.close()}
    >
      <div className="browser__bar preview__bar">
        <i />
        <i />
        <i />
        {host && <em>{host}</em>}
        <button type="button" className="preview__close" onClick={() => ref.current?.close()} aria-label={t('Cerrar', 'Close')} autoFocus>
          <Icon name="close" size={16} />
        </button>
      </div>
      <div className="preview__body">
        {project.image && <img src={asset(project.image)} alt={t(`Captura completa de ${project.title}`, `Full screenshot of ${project.title}`)} />}
      </div>
    </dialog>
  );
}

/** Captura pulsable: abre la vista previa a pantalla completa. */
function PreviewTrigger({ project, onPreview, scroll = false }: { project: Project; onPreview: OnPreview; scroll?: boolean }) {
  if (!project.image) return <BrowserPreview project={project} scroll={scroll} />;
  return (
    <button
      type="button"
      className="preview-trigger"
      onClick={() => onPreview(project)}
      aria-label={t(`Ver la captura completa de ${project.title}`, `View the full screenshot of ${project.title}`)}
    >
      <BrowserPreview project={project} scroll={scroll} />
      <span className="preview-trigger__badge no-print" aria-hidden="true">
        <Icon name="expand" size={14} /> {t('Ver completa', 'View full')}
      </span>
    </button>
  );
}

/** "Último cambio: hace 3 días", leído en directo del repositorio de GitHub. */
function LastPush({ project }: { project: Project }) {
  // Solo se pregunta a GitHub cuando el proyecto se acerca a la pantalla, no al cargar la página
  const [ref, inView] = useInView<HTMLSpanElement>('300px 0px');
  const pushedAt = useLastPush(project.repoUrl, inView);
  if (!pushedAt) return <span ref={ref} />;
  return (
    <span ref={ref} className="last-push" title={new Date(pushedAt).toLocaleString()}>
      <span className="last-push__dot" aria-hidden="true" />
      {t('Último cambio en GitHub', 'Last change on GitHub')}: {timeAgo(pushedAt)}
    </span>
  );
}

function FeaturedProject({ project, onPreview }: { project: Project; onPreview: OnPreview }) {
  return (
    <Reveal as="article" className="feature">
      <div className="feature__media">
        <PreviewTrigger project={project} onPreview={onPreview} scroll />
        {project.image && (
          <p className="feature__hint no-print" aria-hidden="true">
            <span className="hint--hover">
              {t('Pasa el ratón para recorrerla o pulsa para verla completa', 'Hover to scroll through it or click to see it in full')}
            </span>
            <span className="hint--touch">{t('Toca para ver la web completa', 'Tap to see the whole site')}</span>
          </p>
        )}
      </div>

      <div className="feature__body">
        <div className="feature__meta">
          <span className="badge">★ {t('Destacado', 'Featured')}</span>
          <LastPush project={project} />
        </div>
        <h3 className="feature__title">{project.title}</h3>
        <dl className="feature__facts">
          {project.role && (
            <div>
              <dt>{t('Rol', 'Role')}</dt>
              <dd>{project.role}</dd>
            </div>
          )}
          <div>
            <dt>{t('Fecha', 'Date')}</dt>
            <dd>{formatDate(project.date)}</dd>
          </div>
          <div>
            <dt>{t('Estado', 'Status')}</dt>
            <dd>
              <span className={`status-dot ${project.status === 'en desarrollo' ? 'status-dot--wip' : ''}`} />
              {project.status === 'en desarrollo' ? t('En desarrollo', 'In progress') : t('Completado', 'Completed')}
            </dd>
          </div>
          {project.kind && (
            <div>
              <dt>{t('Tipo', 'Type')}</dt>
              <dd>{project.kind}</dd>
            </div>
          )}
        </dl>
        <p className="feature__desc">{project.description}</p>
        {project.snippet && (
          <figure className="terminal">
            <figcaption>
              <i />
              <i />
              <i />
              <span>{project.snippet.title}</span>
            </figcaption>
            <pre>
              <code>{project.snippet.code}</code>
            </pre>
          </figure>
        )}
        {project.highlights && project.highlights.length > 0 && (
          <ul className="check-list feature__list">
            {project.highlights.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
        )}
        <Tags tags={project.tags} />
        <ProjectLinks project={project} />
      </div>
    </Reveal>
  );
}

function ProjectCard({ project, delay, onPreview }: { project: Project; delay: number; onPreview: OnPreview }) {
  return (
    <Reveal as="article" className="card project" delay={delay}>
      <div className="project__media">
        <PreviewTrigger project={project} onPreview={onPreview} />
        <div className="project__badges">
          {project.featured && <span className="badge">★ {t('Destacado', 'Featured')}</span>}
          {project.status === 'en desarrollo' && <span className="badge badge--warn">{t('En desarrollo', 'In progress')}</span>}
        </div>
      </div>
      <div className="project__body">
        <span className="project__date">
          {formatDate(project.date)}
          <LastPush project={project} />
        </span>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <Tags tags={project.tags} />
        <ProjectLinks project={project} />
      </div>
    </Reveal>
  );
}

function ComingSoon({ wide, delay }: { wide: boolean; delay: number }) {
  const github = profile.socials.find((s) => s.icon === 'github');
  return (
    <Reveal as="article" className={`soon no-print ${wide ? 'soon--wide' : ''}`} delay={delay}>
      <span className="icon-tile">
        <Icon name="code" size={22} />
      </span>
      <div className="soon__text">
        <h3>{t('Más proyectos en camino', 'More projects on the way')}</h3>
        <p>
          {t(
            'Estoy preparando nuevos proyectos para mostrar aquí. Mientras tanto, puedes ver mi código en GitHub o contarme tu idea.',
            'I’m preparing new projects to show here. Meanwhile, you can browse my code on GitHub or tell me about your idea.',
          )}
        </p>
      </div>
      <div className="soon__actions">
        {github && (
          <a href={github.url} target="_blank" rel="noreferrer" className="btn btn--ghost btn--sm">
            <Icon name="github" size={15} /> {t('Ver mi GitHub', 'My GitHub')}
          </a>
        )}
        <a
          href="#contacto"
          className="btn btn--primary btn--sm"
          // Deja elegido "Proyecto" como motivo en el formulario de contacto
          onClick={() => window.dispatchEvent(new CustomEvent('contact:reason', { detail: 'proyecto' }))}
        >
          <Icon name="mail" size={15} /> {t('Hablemos de tu proyecto', 'Let’s talk about your project')}
        </a>
      </div>
    </Reveal>
  );
}

export function ProjectsSection() {
  const [filter, setFilter] = useState(ALL);
  const [preview, setPreview] = useState<Project | null>(null);
  const showFilters = projects.length >= MIN_PROJECTS_FOR_FILTERS;

  const tags = useMemo(() => {
    const count = new Map<string, number>();
    projects.forEach((p) => p.tags.forEach((t) => count.set(t, (count.get(t) ?? 0) + 1)));
    return [
      { tag: ALL, count: projects.length },
      ...[...count.entries()].sort((a, b) => b[1] - a[1]).map(([tag, n]) => ({ tag, count: n })),
    ];
  }, []);

  const sorted = useMemo(
    () =>
      [...projects].sort((a, b) => Number(!!b.featured) - Number(!!a.featured) || b.date.localeCompare(a.date)),
    [],
  );

  // Con "Todos", el primer destacado va en grande; con un filtro, todo va en la rejilla.
  const featured = filter === ALL ? sorted.find((p) => p.featured) : undefined;
  const grid = sorted.filter((p) => p !== featured && (filter === ALL || p.tags.includes(filter)));

  return (
    <Section id="proyectos" index={5} title={t('Proyectos', 'Projects')}
      subtitle={t('Webs y aplicaciones reales en las que he trabajado.', 'Real websites and applications I’ve worked on.')}>
      {showFilters && (
        <Reveal className="filters no-print" role="group" aria-label={t('Filtrar por tecnología', 'Filter by technology')}>
          {tags.map(({ tag, count }) => (
            <button
              key={tag}
              className={`chip ${filter === tag ? 'chip--active' : ''}`}
              onClick={() => setFilter(tag)}
              aria-pressed={filter === tag}
            >
              {tag === ALL ? t('Todos', 'All') : tag}
              <span className="chip__count">{count}</span>
            </button>
          ))}
        </Reveal>
      )}

      {featured && <FeaturedProject project={featured} onPreview={setPreview} />}

      <div className="grid grid--projects">
        {grid.map((p, i) => (
          <ProjectCard key={p.id} project={p} delay={(i % 3) * 100} onPreview={setPreview} />
        ))}
        {filter === ALL && <ComingSoon wide={grid.length === 0} delay={(grid.length % 3) * 100} />}
      </div>
      {filter !== ALL && grid.length === 0 && <p className="muted">{t('No hay proyectos con esta tecnología.', 'No projects with this technology.')}</p>}
      {preview && <PreviewDialog project={preview} onClose={() => setPreview(null)} />}
    </Section>
  );
}
