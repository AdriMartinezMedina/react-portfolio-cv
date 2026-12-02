import { recommendations } from '../data/profile';
import { initials } from '../utils';
import { Reveal } from './Reveal';
import { Section } from './Section';

export function Recommendations() {
  if (recommendations.length === 0) return null;

  return (
    <Section id="recomendaciones" title="Recomendaciones" subtitle="Lo que dicen quienes han trabajado conmigo.">
      <div className="quotes">
        {recommendations.map((r, i) => (
          <Reveal as="figure" key={r.author} className="card quote" delay={i * 100}>
            <span className="quote__mark" aria-hidden="true">
              “
            </span>
            <blockquote>{r.text}</blockquote>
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
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
