import type { CSSProperties } from 'react';
import { coreStack, experience } from '../data/profile';
import type { Experience } from '../types';
import { duration, formatRange, initials } from '../utils';
import { Icon } from './Icon';
import { Reveal } from './Reveal';
import { Section } from './Section';

/** Color de marca de las tecnologías del stack principal, para marcar sus etiquetas. */
const coreColor = new Map<string, string>();
coreStack.forEach((t) => t.match.forEach((m) => coreColor.set(m, t.color)));

const slug = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

const jobId = (job: Experience) => `xp-${slug(job.company)}-${job.start}`;

/** 'AAAA-MM' -> número de mes absoluto */
const toMonth = (ym: string) => {
  const [y, m] = ym.split('-').map(Number);
  return y * 12 + ((m || 1) - 1);
};

const currentMonth = () => {
  const d = new Date();
  return d.getFullYear() * 12 + d.getMonth();
};

/** Gráfico de la trayectoria: una barra por puesto, proporcional a su duración. */
function CareerChart({ jobs }: { jobs: Experience[] }) {
  const asc = [...jobs].sort((a, b) => a.start.localeCompare(b.start));
  const startOf = (j: Experience) => toMonth(j.start);
  const endOf = (j: Experience) => (j.end ? toMonth(j.end) : currentMonth()) + 1;

  const firstYear = Math.floor(Math.min(...asc.map(startOf)) / 12);
  const lastYear = Math.ceil(Math.max(...asc.map(endOf)) / 12);
  const r0 = firstYear * 12;
  const span = lastYear * 12 - r0;
  const pct = (m: number) => ((m - r0) / span) * 100;
  const years = Array.from({ length: lastYear - firstYear + 1 }, (_, i) => firstYear + i);

  return (
    <Reveal className="career card no-print">
      <div className="career__head">
        <h3>Trayectoria</h3>
        <span>
          {firstYear} — {lastYear - 1}
        </span>
      </div>

      <div className="career__chart">
        <div className="career__grid" aria-hidden="true">
          {years.map((y) => (
            <i key={y} style={{ left: `${pct(y * 12)}%` }} />
          ))}
        </div>
        <ol className="career__rows">
          {asc.map((job, i) => {
            const left = pct(startOf(job));
            const width = pct(endOf(job)) - left;
            const label = `${job.role} · ${formatRange(job.start, job.end)}`;
            return (
              <li key={jobId(job)} className="career__row">
                <span className="career__label">{job.company}</span>
                <div className="career__track">
                  <a
                    href={`#${jobId(job)}`}
                    className={`career__bar ${left > 55 ? 'career__bar--end' : ''}`}
                    style={{ left: `${left}%`, width: `${width}%`, '--i': i } as CSSProperties}
                    aria-label={`${job.company}: ${label}`}
                  >
                    <span className="career__tip">{label}</span>
                  </a>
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
    </Reveal>
  );
}

export function ExperienceSection() {
  const sorted = [...experience].sort((a, b) => b.start.localeCompare(a.start));

  return (
    <Section
      id="experiencia"
      index={2}
      title="Experiencia"
      subtitle="Mi trayectoria profesional como desarrollador."
    >
      {sorted.length > 1 && <CareerChart jobs={sorted} />}

      <ol className="timeline">
        {sorted.map((job, i) => {
          const range = formatRange(job.start, job.end);
          const dur = duration(job.start, job.end);
          return (
            <Reveal as="li" key={jobId(job)} id={jobId(job)} className="xp">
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
                      {i === 0 && <span className="badge xp__badge">Más reciente</span>}
                      {job.type && <span className="badge xp__badge xp__badge--type">{job.type}</span>}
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
                  <div className="tags">
                    {job.tech.map((t) => {
                      const brand = coreColor.get(t);
                      return (
                        <span
                          key={t}
                          className={`tag ${brand ? 'tag--core' : ''}`}
                          style={brand ? ({ '--brand': brand } as CSSProperties) : undefined}
                        >
                          {t}
                        </span>
                      );
                    })}
                  </div>
                )}
              </article>
            </Reveal>
          );
        })}
      </ol>
    </Section>
  );
}
