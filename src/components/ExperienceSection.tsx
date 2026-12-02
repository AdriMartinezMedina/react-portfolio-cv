import { experience } from '../data/profile';
import { duration, formatRange } from '../utils';
import { Section } from './Section';

export function ExperienceSection() {
  const sorted = [...experience].sort((a, b) => b.start.localeCompare(a.start));

  return (
    <Section id="experiencia" title="Experiencia">
      <ol className="timeline">
        {sorted.map((job) => (
          <li key={`${job.company}-${job.start}`} className="timeline__item">
            <div className="card">
              <div className="timeline__head">
                <div>
                  <h3>{job.role}</h3>
                  <p className="muted">
                    {job.company}
                    {job.location && ` · ${job.location}`}
                  </p>
                </div>
                <div className="timeline__date">
                  <span>{formatRange(job.start, job.end)}</span>
                  <small>{duration(job.start, job.end)}</small>
                </div>
              </div>
              {job.description && <p>{job.description}</p>}
              {job.achievements && job.achievements.length > 0 && (
                <ul className="list">
                  {job.achievements.map((a) => (
                    <li key={a}>{a}</li>
                  ))}
                </ul>
              )}
              {job.tech && (
                <div className="tags">
                  {job.tech.map((t) => (
                    <span key={t} className="tag">
                      {t}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
