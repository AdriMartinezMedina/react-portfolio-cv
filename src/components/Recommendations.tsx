import { experience, recommendations } from '../data/profile';
import { formatRange, initials } from '../utils';
import { Icon } from './Icon';
import { Reveal } from './Reveal';
import { RichText } from './RichText';
import { Section } from './Section';

export function Recommendations() {
  if (recommendations.length === 0) return null;

  return (
    <Section id="recomendaciones" title="Recomendaciones" subtitle="Lo que dicen quienes han trabajado conmigo.">
      <div className="recos">
        {recommendations.map((r, i) => {
          // Puesto compartido: el trabajo de tu experiencia en la misma empresa
          const job = r.company ? experience.find((e) => e.company === r.company) : undefined;
          return (
            <Reveal as="article" key={r.author} className="reco" delay={i * 100}>
              <figure className="card quote">
                <span className="quote__mark" aria-hidden="true">
                  “
                </span>
                <blockquote>
                  <RichText text={r.text} />
                </blockquote>
                <figcaption>
                  <span className="quote__avatar" aria-hidden="true">
                    {initials(r.author)}
                  </span>
                  <span>
                    <strong>{r.author}</strong>
                    <small>
                      {r.role}
                      {r.company && ` · ${r.company}`}
                    </small>
                  </span>
                </figcaption>

                {r.fullText && r.fullText.length > 0 && (
                  <details className="letter">
                    <summary>
                      <Icon name="file" size={16} />
                      <span>Leer carta completa</span>
                      <span className="letter__chevron" aria-hidden="true" />
                    </summary>
                    <div className="letter__body">
                      {r.fullText.map((p, j) => (
                        <p key={j}>{p}</p>
                      ))}
                      <p className="letter__sign">
                        — {r.author}, {r.role}
                        {r.company && ` en ${r.company}`}
                      </p>
                    </div>
                  </details>
                )}
              </figure>

              <aside className="reco__aside">
                {job && (
                  <div className="card reco__box">
                    <small className="reco__label">Trabajamos juntos en</small>
                    <div className="reco__job">
                      <span className="xp__logo" aria-hidden="true">
                        {initials(job.company)}
                      </span>
                      <div>
                        <strong>{job.company}</strong>
                        <span>
                          {job.role}
                          {job.type && ` · ${job.type}`}
                        </span>
                        <span className="reco__dates">{formatRange(job.start, job.end)}</span>
                      </div>
                    </div>
                  </div>
                )}

                {r.highlights && r.highlights.length > 0 && (
                  <div className="card reco__box">
                    <small className="reco__label">Destaca de mí</small>
                    <ul className="check-list">
                      {r.highlights.map((h) => (
                        <li key={h}>{h}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </aside>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
