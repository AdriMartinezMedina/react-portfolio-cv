import { useMemo, useState } from 'react';
import { profile } from '../data/profile';
import { projects } from '../data/projects';
import type { Project } from '../types';
import { asset, formatDate } from '../utils';
import { Icon } from './Icon';
import { Reveal } from './Reveal';
import { Section } from './Section';

const ALL = 'Todos';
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
  if (!project.demoUrl && !project.repoUrl) return null;
  return (
    <div className="project__links">
      {project.demoUrl && (
        <a href={project.demoUrl} target="_blank" rel="noreferrer" className="btn btn--primary btn--sm">
          <Icon name="external" size={15} /> Ver web
        </a>
      )}
      {project.repoUrl && (
        <a href={project.repoUrl} target="_blank" rel="noreferrer" className="btn btn--ghost btn--sm">
          <Icon name="github" size={15} /> Código
        </a>
      )}
    </div>
  );
}

function Tags({ tags }: { tags: string[] }) {
  return (
    <div className="tags">
      {tags.map((t) => (
        <span key={t} className="tag">
          {t}
        </span>
      ))}
    </div>
  );
}

/** Marco de navegador con la captura (o un fondo con el nombre si no hay captura). */
function BrowserPreview({ project, scroll = false }: { project: Project; scroll?: boolean }) {
  const host = hostOf(project.demoUrl);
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
          <img src={asset(project.image)} alt={`Captura de ${project.title}`} loading="lazy" />
        ) : (
          <div className="browser__placeholder" aria-hidden="true">
            <strong>{project.title.split('—')[0].trim()}</strong>
          </div>
        )}
      </div>
    </div>
  );
}

function FeaturedProject({ project }: { project: Project }) {
  return (
    <Reveal as="article" className="feature">
      <div className="feature__media">
        <BrowserPreview project={project} scroll />
        {project.image && (
          <p className="feature__hint no-print" aria-hidden="true">
            Pasa el ratón para recorrer la web
          </p>
        )}
      </div>

      <div className="feature__body">
        <div className="feature__meta">
          <span className="badge">★ Destacado</span>
          {project.status === 'en desarrollo' && <span className="badge badge--warn">En desarrollo</span>}
          <span className="project__date">{formatDate(project.date)}</span>
        </div>
        <h3 className="feature__title">{project.title}</h3>
        {project.role && <p className="feature__role">{project.role}</p>}
        <p className="feature__desc">{project.description}</p>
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

function ProjectCard({ project, delay }: { project: Project; delay: number }) {
  return (
    <Reveal as="article" className="card project" delay={delay}>
      <div className="project__media">
        <BrowserPreview project={project} />
        <div className="project__badges">
          {project.featured && <span className="badge">★ Destacado</span>}
          {project.status === 'en desarrollo' && <span className="badge badge--warn">En desarrollo</span>}
        </div>
      </div>
      <div className="project__body">
        <span className="project__date">{formatDate(project.date)}</span>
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
        <h3>Más proyectos en camino</h3>
        <p>Estoy preparando nuevos proyectos para mostrar aquí. Mientras tanto, puedes ver mi código en GitHub.</p>
      </div>
      {github && (
        <a href={github.url} target="_blank" rel="noreferrer" className="btn btn--ghost btn--sm">
          <Icon name="github" size={15} /> Ver mi GitHub
        </a>
      )}
    </Reveal>
  );
}

export function ProjectsSection() {
  const [filter, setFilter] = useState(ALL);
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
    <Section id="proyectos" index={5} title="Proyectos" subtitle="Webs y aplicaciones reales en las que he trabajado.">
      {showFilters && (
        <Reveal className="filters no-print" role="group" aria-label="Filtrar por tecnología">
          {tags.map(({ tag, count }) => (
            <button
              key={tag}
              className={`chip ${filter === tag ? 'chip--active' : ''}`}
              onClick={() => setFilter(tag)}
              aria-pressed={filter === tag}
            >
              {tag}
              <span className="chip__count">{count}</span>
            </button>
          ))}
        </Reveal>
      )}

      {featured && <FeaturedProject project={featured} />}

      <div className="grid grid--projects">
        {grid.map((p, i) => (
          <ProjectCard key={p.id} project={p} delay={(i % 3) * 100} />
        ))}
        {filter === ALL && <ComingSoon wide={grid.length === 0} delay={(grid.length % 3) * 100} />}
      </div>
      {filter !== ALL && grid.length === 0 && <p className="muted">No hay proyectos con esta tecnología.</p>}
    </Section>
  );
}
