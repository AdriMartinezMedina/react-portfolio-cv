import type { CSSProperties } from 'react';
import { awards, certifications, education, experience } from '../data/profile';
import type { Education } from '../types';
import { duration, formatDate, formatRange } from '../utils';
import { Icon } from './Icon';
import { Reveal } from './Reveal';
import { Section } from './Section';

/**
 * Trabajos que se solapan con un periodo de estudios.
 * Las fechas van por meses, así que compartir solo el mes de fin/inicio no cuenta
 * (p. ej. terminar un ciclo el 11/03 y empezar unas prácticas el 14/03).
 */
function parallelJobs(ed: Education): string[] {
  const edEnd = ed.end ?? '9999-12';
  return [
    ...new Set(
      experience.filter((j) => j.start < edEnd && (j.end ?? '9999-12') > ed.start).map((j) => j.company),
    ),
  ];
}

export function EducationSection() {
  // Orden cronológico: se lee como un recorrido de izquierda a derecha
  const steps = [...education].sort((a, b) => a.start.localeCompare(b.start));

  return (
    <Section id="formacion" index={3} title="Formación" subtitle="Mi recorrido formativo, cursos y reconocimientos.">
      <ol className="edu-path" style={{ '--steps': steps.length } as CSSProperties}>
        {steps.map((ed, i) => {
          const jobs = parallelJobs(ed);
          return (
            <Reveal as="li" key={`${ed.title}-${ed.start}`} className="edu-step" delay={i * 120}>
              <div className="edu-step__node" aria-hidden="true">
                <span className="edu-step__year">{ed.start.slice(0, 4)}</span>
                <span className="edu-step__dot" />
              </div>

              <article className="card edu">
                <div className="edu__top">
                  <span className="icon-tile">
                    <Icon name={ed.icon ?? 'cap'} size={22} />
                  </span>
                  {ed.level && <span className="badge edu__level">{ed.level}</span>}
                </div>

                <h3>{ed.title}</h3>
                <p className="edu__center">
                  {ed.url ? (
                    <a href={ed.url} target="_blank" rel="noreferrer">
                      {ed.center} <Icon name="external" size={13} />
                    </a>
                  ) : (
                    ed.center
                  )}
                </p>

                <div className="edu__meta">
                  <span className="pill">{formatRange(ed.start, ed.end)}</span>
                  <small>{duration(ed.start, ed.end)}</small>
                </div>

                {ed.description && <p className="edu__desc">{ed.description}</p>}

                {jobs.length > 0 && (
                  <p className="edu__parallel">
                    <Icon name="briefcase" size={14} />
                    <span>
                      En paralelo a: <strong>{jobs.join(', ')}</strong>
                    </span>
                  </p>
                )}
              </article>
            </Reveal>
          );
        })}
      </ol>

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
              <Reveal as="li" key={`${a.title}-${a.date}`} className="card award award--prize" delay={i * 80}>
                <span className="award__medal" aria-hidden="true">
                  {a.rank ? <strong>{a.rank}</strong> : <Icon name="award" size={26} />}
                </span>
                <div className="award__text">
                  <strong>{a.title}</strong>
                  <small>
                    <Icon name="award" size={13} /> {a.issuer} · {formatDate(a.date)}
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
