import type { CSSProperties } from 'react';
import { awards, certifications, education, experience, projects } from '../data';
import { t } from '../i18n';
import type { Education } from '../types';
import { duration, formatDate, formatMonths, formatRange, monthsBetween, renderAllSections } from '../utils';
import { Icon } from './Icon';
import { Reveal } from './Reveal';
import { Section } from './Section';

/** Mes siguiente a 'AAAA-MM' sumando `n` meses. */
function addMonths(ym: string, n: number): string {
  const [y, m] = ym.split('-').map(Number);
  const t = y * 12 + (m - 1) + n;
  return `${Math.floor(t / 12)}-${String((t % 12) + 1).padStart(2, '0')}`;
}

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

/** Primer trabajo que empieza justo al acabar los estudios (en los 3 meses siguientes). */
function nextJob(ed: Education) {
  if (!ed.end) return undefined;
  const limit = addMonths(ed.end, 3);
  return [...experience]
    .sort((a, b) => a.start.localeCompare(b.start))
    .find((j) => j.start >= ed.end! && j.start <= limit);
}

/** Premios conseguidos mientras se cursaban estos estudios. */
const awardsDuring = (ed: Education) => awards.filter((a) => a.date >= ed.start && a.date <= (ed.end ?? '9999-12'));

/** Separa un código oficial del final del título: '… (IFCT0609)' -> ['…', 'IFCT0609']. */
function splitCode(title: string): [string, string | undefined] {
  const m = title.match(/^(.*?)\s*\(([A-Z]{2,}\d{2,})\)$/);
  return m ? [m[1], m[2]] : [title, undefined];
}

/** Tecnologías de mis proyectos que no he usado en ningún trabajo: aprendidas por mi cuenta. */
function selfTaught() {
  const atWork = new Set(experience.flatMap((e) => e.tech ?? []).map((x) => x.toLowerCase()));
  return projects
    .map((p) => ({ project: p, tech: p.tags.filter((tag) => !atWork.has(tag.toLowerCase())) }))
    .filter((x) => x.tech.length > 0);
}

export function EducationSection() {
  const learned = selfTaught();
  // Orden cronológico: se lee como un recorrido de izquierda a derecha
  const steps = [...education].sort((a, b) => a.start.localeCompare(b.start));
  const months = steps.reduce((n, ed) => n + monthsBetween(ed.start, ed.end), 0);
  const first = steps[0]?.start.slice(0, 4);
  const last = steps.at(-1)?.end?.slice(0, 4) ?? t('actualidad', 'present');
  const studiedWhileWorking = steps.some((ed) => parallelJobs(ed).length > 0);

  return (
    <Section id="formacion" index={3} title={t('Formación', 'Education')}
      subtitle={t('Mi recorrido formativo, cursos y reconocimientos.', 'My education, courses and awards.')}>
      {steps.length > 1 && (
        <Reveal as="div" className="edu-summary">
          <span>
            <Icon name="cap" size={16} /> <strong>{steps.length}</strong> {t('etapas formativas', 'stages of study')}
          </span>
          <span>
            <Icon name="book" size={16} /> <strong>{formatMonths(months)}</strong>{' '}
            {t('de estudios', 'of study')}
          </span>
          <span>
            <Icon name="layers" size={16} /> {t('De', 'From')} <strong>{first}</strong> {t('a', 'to')} <strong>{last}</strong>
          </span>
          {studiedWhileWorking && (
            <span>
              <Icon name="briefcase" size={16} /> {t('Compaginando estudios y trabajo', 'Combining study and work')}
            </span>
          )}
        </Reveal>
      )}

      <ol className="edu-path" style={{ '--steps': steps.length } as CSSProperties}>
        {steps.map((ed, i) => {
          const jobs = parallelJobs(ed);
          const next = nextJob(ed);
          const prizes = awardsDuring(ed);
          const [title, code] = splitCode(ed.title);
          const isLast = i === steps.length - 1;
          return (
            <Reveal as="li" key={`${ed.title}-${ed.start}`} className="edu-step" delay={i * 120}>
              <div className="edu-step__node" aria-hidden="true">
                <span className="edu-step__year">
                  {ed.start.slice(0, 4)}
                  <span> → {ed.end ? ed.end.slice(0, 4) : t('hoy', 'now')}</span>
                </span>
                <span className="edu-step__dot" />
              </div>

              <article className="card edu">
                <div className="edu__top">
                  <span className="icon-tile">
                    <Icon name={ed.icon ?? 'cap'} size={22} />
                  </span>
                  <div className="edu__badges">
                    {ed.level && <span className="badge edu__level">{ed.level}</span>}
                    {ed.note && <span className="badge edu__note">{ed.note}</span>}
                  </div>
                </div>

                <h3>
                  {title}
                  {code && <span className="edu__code">{code}</span>}
                </h3>
                <p className="edu__center">
                  {ed.url ? (
                    <a href={ed.url} target="_blank" rel="noreferrer">
                      {ed.center} <Icon name="external" size={13} />
                    </a>
                  ) : (
                    ed.center
                  )}
                </p>

                {ed.description && <p className="edu__desc">{ed.description}</p>}

                {prizes.map((a) => (
                  <p key={a.title} className="edu__prize">
                    <span aria-hidden="true">{a.rank ?? <Icon name="award" size={13} />}</span>
                    {a.title}
                  </p>
                ))}

                <footer className="edu__foot">
                  <div className="edu__meta">
                    <span className="pill">{formatRange(ed.start, ed.end)}</span>
                    <small>{duration(ed.start, ed.end)}</small>
                  </div>
                  {jobs.length > 0 && (
                    <p className="edu__link">
                      <Icon name="briefcase" size={14} />
                      <span>
                        {t('En paralelo a:', 'Alongside:')} <strong>{jobs.join(', ')}</strong>
                      </span>
                    </p>
                  )}
                  {next && !jobs.includes(next.company) && (
                    <p className="edu__link edu__link--next">
                      <Icon name="arrow" size={14} />
                      <span>
                        {t('Después:', 'Next:')} <strong>{next.company}</strong>
                        {next.type ? ` (${next.type.toLowerCase()})` : ''}, {formatDate(next.start)}
                      </span>
                    </p>
                  )}
                  {isLast && !next && jobs.length === 0 && <span className="edu__latest">{t('Formación más reciente', 'Most recent studies')}</span>}
                </footer>
              </article>
            </Reveal>
          );
        })}
      </ol>

      {learned.length > 0 && (
        <>
          <Reveal as="h3" className="subheading">
            {t('Aprendizaje por mi cuenta', 'Self-taught')}
          </Reveal>
          <Reveal className="card self-taught">
            <p className="self-taught__intro">
              <Icon name="book" size={18} />
              {t(
                'Tecnologías que no he usado en ningún trabajo y que he aprendido para mis propios proyectos:',
                'Technologies I haven’t used in any job and learned for my own projects:',
              )}
            </p>
            <ul className="self-taught__list">
              {learned.map(({ project, tech }) => (
                <li key={project.id}>
                  <a href="#proyectos" className="self-taught__project">
                    {project.title} <Icon name="arrow" size={13} />
                  </a>
                  <span className="tags">
                    {tech.map((x) => (
                      <button
                        key={x}
                        type="button"
                        className="tag tag--side tag--btn"
                        title={t(`Buscar ${x} en Habilidades`, `Find ${x} in Skills`)}
                        onClick={() => {
                          window.dispatchEvent(new CustomEvent('skills:search', { detail: x }));
                          renderAllSections();
                          document.getElementById('habilidades')?.scrollIntoView({ behavior: 'smooth' });
                        }}
                      >
                        {x}
                      </button>
                    ))}
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>
        </>
      )}

      {certifications.length > 0 && (
        <>
          <Reveal as="h3" className="subheading">
            {t('Cursos y certificaciones', 'Courses and certifications')}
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
                  <a href={c.url} target="_blank" rel="noreferrer" className="icon-btn" aria-label={t('Ver credencial', 'View credential')}>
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
            {t('Premios y distinciones', 'Awards')}
          </Reveal>
          <ul className="award-list">
            {awards.map((a, i) => {
              const during = steps.find((ed) => awardsDuring(ed).includes(a));
              return (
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
                  {during && (
                    <span className="award__during">
                      <small>{t('Conseguido durante', 'Won during')}</small>
                      {splitCode(during.title)[0]}
                    </span>
                  )}
                </Reveal>
              );
            })}
          </ul>
        </>
      )}
    </Section>
  );
}
