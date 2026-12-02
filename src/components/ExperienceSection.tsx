import { experience } from '../data/profile';
import { duration, formatRange, initials } from '../utils';
import { Icon } from './Icon';
import { Reveal } from './Reveal';
import { Section } from './Section';

export function ExperienceSection() {
  const sorted = [...experience].sort((a, b) => b.start.localeCompare(a.start));

  return (
    <Section
      id="experiencia"
      index={2}
      title="Experiencia"
      subtitle="Mi trayectoria profesional como desarrollador."
    >
      <ol className="timeline">
        {sorted.map((job, i) => (
          <Reveal as="li" key={`${job.company}-${job.start}`} className="xp">
            <span className={`xp__dot ${i === 0 ? 'xp__dot--latest' : ''}`} aria-hidden="true" />
            <article className="card xp__card">
              <header className="xp__head">
                <span className="xp__logo" aria-hidden="true">
                  {initials(job.company)}
                </span>
                <div className="xp__title">
                  <h3>{job.role}</h3>
                  <p>
                    <strong>{job.company}</strong>
                    {job.location && (
                      <span className="xp__location">
                        <Icon name="location" size={14} /> {job.location}
                      </span>
                    )}
                  </p>
                </div>
                <div className="xp__when">
                  <span className="pill">{formatRange(job.start, job.end)}</span>
                  <small>{duration(job.start, job.end)}</small>
                </div>
              </header>

              {job.description && <p className="xp__desc">{job.description}</p>}

              {job.achievements && job.achievements.length > 0 && (
                <ul className="check-list">
                  {job.achievements.map((a) => (
                    <li key={a}>{a}</li>
                  ))}
                </ul>
              )}

              {job.tech && job.tech.length > 0 && (
                <div className="tags">
                  {job.tech.map((t) => (
                    <span key={t} className="tag">
                      {t}
                    </span>
                  ))}
                </div>
              )}
            </article>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
