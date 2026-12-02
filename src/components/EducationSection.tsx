import { awards, certifications, education } from '../data/profile';
import { formatDate, formatRange } from '../utils';
import { Icon } from './Icon';
import { Reveal } from './Reveal';
import { Section } from './Section';

export function EducationSection() {
  const sorted = [...education].sort((a, b) => b.start.localeCompare(a.start));

  return (
    <Section id="formacion" index={3} title="Formación" subtitle="Estudios, cursos y reconocimientos.">
      <div className="edu-grid">
        {sorted.map((ed, i) => (
          <Reveal as="article" key={`${ed.title}-${ed.start}`} className="card edu" delay={i * 100}>
            <div className="edu__top">
              <span className="icon-tile">
                <Icon name="cap" size={22} />
              </span>
              <span className="pill">{formatRange(ed.start, ed.end)}</span>
            </div>
            <h3>{ed.title}</h3>
            <p className="edu__center">{ed.center}</p>
            {ed.description && <p className="edu__desc">{ed.description}</p>}
          </Reveal>
        ))}
      </div>

      {certifications.length > 0 && (
        <>
          <Reveal as="h3" className="subheading">
            Cursos y certificaciones
          </Reveal>
          <ul className="award-list">
            {certifications.map((c, i) => (
              <Reveal as="li" key={`${c.name}-${c.date}`} className="card award" delay={i * 80}>
                <span className="icon-tile icon-tile--soft">
                  <Icon name="file" size={20} />
                </span>
                <div className="award__text">
                  <strong>{c.name}</strong>
                  <small>
                    {c.issuer} · {formatDate(c.date)}
                  </small>
                </div>
                {c.url && (
                  <a href={c.url} target="_blank" rel="noreferrer" className="icon-btn" aria-label="Ver credencial">
                    <Icon name="external" size={16} />
                  </a>
                )}
              </Reveal>
            ))}
          </ul>
        </>
      )}

      {awards.length > 0 && (
        <>
          <Reveal as="h3" className="subheading">
            Premios y distinciones
          </Reveal>
          <ul className="award-list">
            {awards.map((a, i) => (
              <Reveal as="li" key={`${a.title}-${a.date}`} className="card award" delay={i * 80}>
                <span className="icon-tile icon-tile--gold">
                  <Icon name="award" size={20} />
                </span>
                <div className="award__text">
                  <strong>{a.title}</strong>
                  <small>
                    {a.issuer} · {formatDate(a.date)}
                  </small>
                  {a.description && <p>{a.description}</p>}
                </div>
              </Reveal>
            ))}
          </ul>
        </>
      )}
    </Section>
  );
}
