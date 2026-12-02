import { awards, certifications, education } from '../data/profile';
import { formatDate, formatRange } from '../utils';
import { Icon } from './Icon';
import { Section } from './Section';

export function EducationSection() {
  return (
    <Section id="formacion" title="Formación">
      <div className="grid grid--2">
        {education.map((ed) => (
          <article key={`${ed.title}-${ed.start}`} className="card">
            <span className="muted small">{formatRange(ed.start, ed.end)}</span>
            <h3>{ed.title}</h3>
            <p className="muted">{ed.center}</p>
            {ed.description && <p>{ed.description}</p>}
          </article>
        ))}
      </div>

      {certifications.length > 0 && (
        <>
          <h3 className="subheading">Cursos y certificaciones</h3>
          <ul className="cert-list">
            {certifications.map((c) => (
              <li key={`${c.name}-${c.date}`} className="card cert">
                <div>
                  <strong>{c.name}</strong>
                  <span className="muted small">
                    {c.issuer} · {formatDate(c.date)}
                  </span>
                </div>
                {c.url && (
                  <a href={c.url} target="_blank" rel="noreferrer" className="icon-btn" aria-label="Ver credencial">
                    <Icon name="external" size={16} />
                  </a>
                )}
              </li>
            ))}
          </ul>
        </>
      )}

      {awards.length > 0 && (
        <>
          <h3 className="subheading">Premios y distinciones</h3>
          <ul className="cert-list">
            {awards.map((a) => (
              <li key={`${a.title}-${a.date}`} className="card cert">
                <div>
                  <strong>🏆 {a.title}</strong>
                  <span className="muted small">
                    {a.issuer} · {formatDate(a.date)}
                  </span>
                  {a.description && <span className="small">{a.description}</span>}
                </div>
              </li>
            ))}
          </ul>
        </>
      )}
    </Section>
  );
}
