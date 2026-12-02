import { recommendations } from '../data/profile';
import { Section } from './Section';

export function Recommendations() {
  if (recommendations.length === 0) return null;

  return (
    <Section id="recomendaciones" title="Recomendaciones">
      <div className="grid grid--2">
        {recommendations.map((r) => (
          <figure key={r.author} className="card quote">
            <blockquote>{r.text}</blockquote>
            <figcaption>
              <strong>{r.author}</strong>
              <span className="muted small">
                {r.role}
                {r.company && ` · ${r.company}`}
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
    </Section>
  );
}
