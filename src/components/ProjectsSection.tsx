import { useMemo, useState } from 'react';
import { projects } from '../data/projects';
import type { Project } from '../types';
import { asset, formatDate } from '../utils';
import { Icon } from './Icon';
import { Reveal } from './Reveal';
import { Section } from './Section';

const ALL = 'Todos';

function hostOf(url?: string): string {
  if (!url) return '';
  try {
    return new URL(url).host.replace(/^www\./, '');
  } catch {
    return '';
  }
}

function ProjectCard({ project, delay }: { project: Project; delay: number }) {
  const host = hostOf(project.demoUrl);
  return (
    <Reveal as="article" className="card project" delay={delay}>
      <div className="project__media">
        {project.image ? (
          <img src={asset(project.image)} alt={`Captura de ${project.title}`} loading="lazy" />
        ) : (
          <div className="project__placeholder" aria-hidden="true">
            <span className="project__browser">
              <i />
              <i />
              <i />
              {host && <em>{host}</em>}
            </span>
            <strong>{project.title.split('—')[0].trim()}</strong>
          </div>
        )}
        <div className="project__badges">
          {project.featured && <span className="badge">★ Destacado</span>}
          {project.status === 'en desarrollo' && <span className="badge badge--warn">En desarrollo</span>}
        </div>
      </div>
      <div className="project__body">
        <span className="project__date">{formatDate(project.date)}</span>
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
    </Reveal>
  );
}

export function ProjectsSection() {
  const [filter, setFilter] = useState(ALL);

  const tags = useMemo(() => {
    const count = new Map<string, number>();
    projects.forEach((p) => p.tags.forEach((t) => count.set(t, (count.get(t) ?? 0) + 1)));
    return [
      { tag: ALL, count: projects.length },
      ...[...count.entries()].sort((a, b) => b[1] - a[1]).map(([tag, n]) => ({ tag, count: n })),
    ];
  }, []);

  const visible = useMemo(
    () =>
      projects
        .filter((p) => filter === ALL || p.tags.includes(filter))
        .sort((a, b) => Number(!!b.featured) - Number(!!a.featured) || b.date.localeCompare(a.date)),
    [filter],
  );

  return (
    <Section id="proyectos" index={5} title="Proyectos" subtitle="Webs y aplicaciones reales en las que he trabajado.">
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
      <div className="grid grid--projects">
        {visible.map((p, i) => (
          <ProjectCard key={p.id} project={p} delay={(i % 3) * 100} />
        ))}
      </div>
      {visible.length === 0 && <p className="muted">No hay proyectos con esta tecnología.</p>}
    </Section>
  );
}
