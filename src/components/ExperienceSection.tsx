import { useEffect, useState, type CSSProperties } from 'react';
import { coreStack, education, experience } from '../data';
import { t } from '../i18n';
import type { CaseStudy, Experience } from '../types';
import { duration, formatMonths, formatRange, initials, jobId, monthsBetween, renderAllSections, slug } from '../utils';
import { Icon } from './Icon';
import { Reveal } from './Reveal';
import { Section } from './Section';

/** Color de marca de las tecnologías del stack principal, para marcar sus etiquetas. */
const coreColor = new Map<string, string>();
coreStack.forEach((t) => t.match.forEach((m) => coreColor.set(m, t.color)));

/** 'AAAA-MM' -> número de mes absoluto */
const toMonth = (ym: string) => {
  const [y, m] = ym.split('-').map(Number);
  return y * 12 + ((m || 1) - 1);
};

const currentMonth = () => {
  const d = new Date();
  return d.getFullYear() * 12 + d.getMonth();
};

/** Ancla del caso de estudio de un puesto, p. ej. #caso-grupo-dynasoft. */
export const caseId = (job: Experience) => `caso-${slug(job.company)}`;

const usesTech = (job: Experience, tech: string | null) => !tech || !!job.tech?.includes(tech);

/** Cifras de resumen de toda la trayectoria. */
function careerSummary(jobs: Experience[]) {
  // Meses trabajados sin contar dos veces los que se solapan entre empleos
  const months = new Set<number>();
  jobs.forEach((j) => {
    const end = j.end ? toMonth(j.end) : currentMonth();
    for (let m = toMonth(j.start); m <= end; m++) months.add(m);
  });
  const longest = [...jobs].sort((a, b) => monthsBetween(b.start, b.end) - monthsBetween(a.start, a.end))[0];
  const tech = new Set(jobs.flatMap((j) => j.tech ?? []));
  return [
    { value: formatMonths(months.size), label: t('de experiencia', 'of experience') },
    { value: String(new Set(jobs.map((j) => j.company)).size), label: t('empresas', 'companies') },
    { value: duration(longest.start, longest.end), label: t(`en ${longest.company}, mi etapa más larga`, `at ${longest.company}, my longest role`) },
    { value: String(tech.size), label: t('tecnologías en proyectos reales', 'technologies used on real projects') },
  ];
}

interface Highlight {
  /** Puesto señalado (al pasar el ratón por su barra o su tarjeta) */
  active: string | null;
  setActive: (id: string | null) => void;
  /** Tecnología por la que se está filtrando */
  tech: string | null;
}

/** Gráfico de la trayectoria: una barra por puesto, proporcional a su duración. */
function CareerChart({ jobs, active, setActive, tech }: { jobs: Experience[] } & Highlight) {
  const asc = [...jobs].sort((a, b) => a.start.localeCompare(b.start));
  const startOf = (j: Experience) => toMonth(j.start);
  const endOf = (j: Experience) => (j.end ? toMonth(j.end) : currentMonth()) + 1;

  const firstYear = Math.floor(Math.min(...asc.map(startOf)) / 12);
  const lastYear = Math.ceil(Math.max(...asc.map(endOf)) / 12);
  const r0 = firstYear * 12;
  const span = lastYear * 12 - r0;
  const pct = (m: number) => ((m - r0) / span) * 100;
  const years = Array.from({ length: lastYear - firstYear + 1 }, (_, i) => firstYear + i);
  const summary = careerSummary(jobs);
  // Estudios hechos a la vez que algún trabajo: se dibujan en una fila aparte
  const studies = education.filter((ed) =>
    jobs.some((j) => j.start < (ed.end ?? '9999-12') && (j.end ?? '9999-12') > ed.start),
  );

  return (
    <Reveal className="career card">
      <div className="career__head">
        <h3>{t('Trayectoria', 'Career')}</h3>
        <span>
          {firstYear} — {lastYear - 1}
        </span>
      </div>

      <dl className="career__summary">
        {summary.map((s) => (
          <div key={s.label}>
            <dt>{s.value}</dt>
            <dd>{s.label}</dd>
          </div>
        ))}
      </dl>

      <div className="career__body no-print">
        <div className="career__chart">
          <div className="career__grid" aria-hidden="true">
            {years.map((y) => (
              <i key={y} style={{ left: `${pct(y * 12)}%` }} />
            ))}
          </div>
          <ol className="career__rows">
            {asc.map((job, i) => {
              const id = jobId(job);
              const left = pct(startOf(job));
              const right = pct(endOf(job));
              const width = right - left;
              const dim = (active && active !== id) || !usesTech(job, tech);
              // La duración va dentro de las barras largas; en las cortas, detrás (o delante si no cabe)
              const lenPos = width > 25 ? 'inside' : right > 80 ? 'before' : 'after';
              return (
                <li
                  key={id}
                  className={`career__row ${active === id ? 'is-active' : ''} ${dim ? 'is-dim' : ''}`}
                  style={{ '--i': i } as CSSProperties}
                  onMouseEnter={() => setActive(id)}
                  onMouseLeave={() => setActive(null)}
                >
                  <span className="career__label">
                    {job.company}
                    <small>{job.role}</small>
                  </span>
                  <div className="career__track">
                    <a
                      href={`#${id}`}
                      className="career__bar"
                      style={{ left: `${left}%`, width: `${width}%` }}
                      aria-label={`${job.company}: ${job.role}, ${formatRange(job.start, job.end)}`}
                      onFocus={() => setActive(id)}
                      onBlur={() => setActive(null)}
                    />
                    <span
                      className={`career__len career__len--${lenPos}`}
                      style={lenPos === 'after' ? { left: `${right}%` } : { right: `${100 - (lenPos === 'inside' ? right : left)}%` }}
                      aria-hidden="true"
                    >
                      {duration(job.start, job.end)}
                    </span>
                  </div>
                </li>
              );
            })}
            {studies.map((ed) => {
              const left = Math.max(0, pct(toMonth(ed.start)));
              const right = pct((ed.end ? toMonth(ed.end) : currentMonth()) + 1);
              return (
                <li key={ed.start} className={`career__row career__row--study ${active || tech ? 'is-dim' : ''}`}>
                  <span className="career__label">
                    {ed.level ?? t('Formación', 'Education')}
                    <small>{t('Formación en paralelo', 'Studies alongside work')}</small>
                  </span>
                  <div className="career__track">
                    <a
                      href="#formacion"
                      className="career__bar career__bar--study"
                      style={{ left: `${left}%`, width: `${right - left}%` }}
                      aria-label={`${ed.title}, ${formatRange(ed.start, ed.end)}`}
                    />
                    <span className="career__len career__len--after" style={{ left: `${right}%` }} aria-hidden="true">
                      {duration(ed.start, ed.end)}
                    </span>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>

        <div className="career__axis" aria-hidden="true">
          {years.map((y) => (
            <span key={y} style={{ left: `${pct(y * 12)}%` }}>
              {y}
            </span>
          ))}
        </div>
      </div>
    </Reveal>
  );
}

/** Caso de estudio desplegable: contexto, reto, qué hice y resultado. */
function CaseStudyPanel({ study, id }: { study: CaseStudy; id: string }) {
  return (
    <details className="case" id={id}>
      <summary>
        <span className="case__label">{t('Caso de estudio', 'Case study')}</span>
        <span className="case__title">{study.title}</span>
        <span className="letter__chevron" aria-hidden="true" />
      </summary>
      <div className="case__body">
        {study.metric && (
          <p className="case__metric">
            <strong>{study.metric.value}</strong> {study.metric.label}
          </p>
        )}
        <div className="case__grid">
          <section>
            <h4>{t('Contexto', 'Context')}</h4>
            <p>{study.context}</p>
          </section>
          <section>
            <h4>{t('El reto', 'The challenge')}</h4>
            <p>{study.challenge}</p>
          </section>
          <section>
            <h4>{t('Qué hice', 'What I did')}</h4>
            <ul className="check-list">
              {study.actions.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
          </section>
          <section>
            <h4>{t('Resultado', 'Outcome')}</h4>
            <ul className="case__results">
              {study.results.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </details>
  );
}

export function ExperienceSection() {
  const sorted = [...experience].sort((a, b) => b.start.localeCompare(a.start));
  const [active, setActive] = useState<string | null>(null);
  const [tech, setTech] = useState<string | null>(null);
  // Vista compacta: solo puesto, empresa, fechas y tecnologías, para recorrer la trayectoria de un vistazo
  const [compact, setCompact] = useState(false);
  const matching = sorted.filter((j) => usesTech(j, tech)).length;

  // Un enlace a #caso-… abre ese caso de estudio y lo lleva a pantalla
  useEffect(() => {
    const openFromHash = () => {
      const hash = decodeURIComponent(window.location.hash.slice(1));
      if (!hash.startsWith('caso-')) return;
      const el = document.getElementById(hash);
      if (el instanceof HTMLDetailsElement) {
        renderAllSections();
        el.open = true;
        el.scrollIntoView({ block: 'start' });
      }
    };
    openFromHash();
    window.addEventListener('hashchange', openFromHash);
    return () => window.removeEventListener('hashchange', openFromHash);
  }, []);

  // Al imprimir (Descargar CV) los casos de estudio salen desplegados
  useEffect(() => {
    let opened: HTMLDetailsElement[] = [];
    const before = () => {
      opened = [...document.querySelectorAll<HTMLDetailsElement>('details.case:not([open])')];
      opened.forEach((d) => (d.open = true));
    };
    const after = () => opened.forEach((d) => (d.open = false));
    window.addEventListener('beforeprint', before);
    window.addEventListener('afterprint', after);
    return () => {
      window.removeEventListener('beforeprint', before);
      window.removeEventListener('afterprint', after);
    };
  }, []);

  // Otras secciones (p. ej. Habilidades) pueden pedir que se resalte una tecnología
  useEffect(() => {
    const onFilter = (e: Event) => setTech((e as CustomEvent<string>).detail);
    window.addEventListener('xp:filter', onFilter);
    return () => window.removeEventListener('xp:filter', onFilter);
  }, []);

  return (
    <Section
      id="experiencia"
      index={2}
      title={t('Experiencia', 'Experience')}
      subtitle={t('Mi trayectoria profesional como desarrollador.', 'My professional career as a developer.')}
    >
      {sorted.length > 1 && <CareerChart jobs={sorted} active={active} setActive={setActive} tech={tech} />}

      <div className={`xp-filter no-print ${tech ? 'is-on' : ''}`} aria-live="polite">
        {tech ? (
          <>
            <p>
              {t('Resaltando dónde he usado', 'Highlighting where I’ve used')} <strong>{tech}</strong>: {matching}{' '}
              {t('de', 'of')} {sorted.length}{' '}
              {sorted.length === 1 ? t('puesto', 'role') : t('puestos', 'roles')}
            </p>
            <button type="button" className="xp-filter__clear" onClick={() => setTech(null)}>
              <Icon name="close" size={14} /> {t('Quitar', 'Clear')}
            </button>
          </>
        ) : (
          <span>
            <Icon name="search" size={14} />{' '}
            {t('Pulsa una tecnología para ver en qué puestos la he usado.', 'Click a technology to see the roles where I’ve used it.')}
          </span>
        )}
      </div>

      <div className="xp-view no-print">
        <span>{t('Vista', 'View')}</span>
        <div className="skills-filter" role="group" aria-label={t('Vista de la experiencia', 'Experience view')}>
          <button type="button" className={!compact ? 'is-active' : undefined} aria-pressed={!compact} onClick={() => setCompact(false)}>
            {t('Detallada', 'Detailed')}
          </button>
          <button type="button" className={compact ? 'is-active' : undefined} aria-pressed={compact} onClick={() => setCompact(true)}>
            {t('Compacta', 'Compact')}
          </button>
        </div>
      </div>

      <ol className={`timeline ${compact ? 'timeline--compact' : ''}`}>
        {sorted.map((job, i) => {
          const id = jobId(job);
          const range = formatRange(job.start, job.end);
          const dur = duration(job.start, job.end);
          const dim = !usesTech(job, tech);
          return (
            <Reveal
              as="li"
              key={id}
              id={id}
              className={`xp ${active === id ? 'is-active' : ''} ${dim ? 'is-dim' : ''}`}
              onMouseEnter={() => setActive(id)}
              onMouseLeave={() => setActive(null)}
            >
              {/* Escritorio: fechas a la izquierda de la línea */}
              <aside className="xp__aside">
                <span className="xp__range">{range}</span>
                <span className="xp__dur">{dur}</span>
                {job.location && (
                  <span className="xp__loc">
                    <Icon name="location" size={13} /> {job.location}
                  </span>
                )}
              </aside>

              <span className={`xp__dot ${i === 0 ? 'xp__dot--latest' : ''}`} aria-hidden="true" />

              <article className="card xp__card">
                <header className="xp__head">
                  <span className="xp__logo" aria-hidden="true">
                    {initials(job.company)}
                  </span>
                  <div className="xp__title">
                    <h3>
                      {job.role}
                      {i === 0 && <span className="badge xp__badge">{t('Más reciente', 'Most recent')}</span>}
                      {job.type && <span className="badge xp__badge xp__badge--type">{job.type}</span>}
                      {job.caseStudy && (
                        <a href={`#${caseId(job)}`} className="badge xp__badge xp__badge--case no-print">
                          <Icon name="file" size={12} /> {t('Caso de estudio', 'Case study')}
                        </a>
                      )}
                    </h3>
                    <p>
                      <strong>{job.company}</strong>
                      {job.location && (
                        <span className="xp__location">
                          <Icon name="location" size={14} /> {job.location}
                        </span>
                      )}
                    </p>
                  </div>
                  {/* Móvil: fechas dentro de la tarjeta */}
                  <div className="xp__when">
                    <span className="pill">{range}</span>
                    <small>{dur}</small>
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
                  <div className="tags" role="group" aria-label={t(`Tecnologías en ${job.company}`, `Technologies at ${job.company}`)}>
                    {job.tech.map((tg) => {
                      const brand = coreColor.get(tg);
                      const on = tech === tg;
                      return (
                        <button
                          type="button"
                          key={tg}
                          className={`tag tag--btn ${brand ? 'tag--core' : ''} ${on ? 'is-on' : ''}`}
                          style={brand ? ({ '--brand': brand } as CSSProperties) : undefined}
                          aria-pressed={on}
                          title={on ? t('Quitar el resaltado', 'Clear highlight') : t(`Ver en qué puestos he usado ${tg}`, `See where I’ve used ${tg}`)}
                          onClick={() => setTech(on ? null : tg)}
                        >
                          {tg}
                        </button>
                      );
                    })}
                  </div>
                )}

                {job.caseStudy && <CaseStudyPanel study={job.caseStudy} id={caseId(job)} />}
              </article>
            </Reveal>
          );
        })}
      </ol>
    </Section>
  );
}
