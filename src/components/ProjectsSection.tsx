import { useMemo, useState } from 'react';
import { projects } from '../data/projects';
import type { Project } from '../types';
import { asset, formatDate } from '../utils';
import { Icon } from './Icon';
import { Section } from './Section';

const ALL = 'Todos';

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="card project">
      <div className="project__media">
        {project.image ? (
          <img src={asset(project.image)} alt={`Captura de ${project.title}`} loading="lazy" />
        ) : (
          <span className="project__placeholder">{project.title}</span>
        )}
        <div className="project__badges">
          {project.featured && <span className="badge">★ Destacado</span>}
          {project.status === 'en desarrollo' && <span className="badge badge--warn">En desarrollo</span>}
        </div>
      </div>
      <div className="project__body">
        <span className="muted small">{formatDate(project.date)}</span>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <div className="tags">
          {project.tags.map((t) => (
            <span key={t} className="tag">
              {t}
            </span>
          ))}
        </div>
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
      </div>
    </article>
  );
}

export function ProjectsSection() {
  const [filter, setFilter] = useState(ALL);

  const tags = useMemo(() => {
    const count = new Map<string, number>();
    projects.forEach((p) => p.tags.forEach((t) => count.set(t, (count.get(t) ?? 0) + 1)));
    return [ALL, ...[...count.entries()].sort((a, b) => b[1] - a[1]).map(([t]) => t)];
  }, []);

  const visible = useMemo(
    () =>
      projects
        .filter((p) => filter === ALL || p.tags.includes(filter))
        .sort((a, b) => Number(!!b.featured) - Number(!!a.featured) || b.date.localeCompare(a.date)),
    [filter],
  );

  return (
    <Section id="proyectos" title="Proyectos" subtitle="Webs y aplicaciones reales que he desarrollado.">
      <div className="filters no-print" role="group" aria-label="Filtrar por tecnología">
        {tags.map((t) => (
          <button
            key={t}
            className={`chip ${filter === t ? 'chip--active' : ''}`}
            onClick={() => setFilter(t)}
            aria-pressed={filter === t}
          >
            {t}
          </button>
        ))}
      </div>
      <div className="grid grid--projects">
        {visible.map((p) => (
          <ProjectCard key={p.id} project={p} />
        ))}
      </div>
      {visible.length === 0 && <p className="muted">No hay proyectos con esta tecnología.</p>}
    </Section>
  );
}
