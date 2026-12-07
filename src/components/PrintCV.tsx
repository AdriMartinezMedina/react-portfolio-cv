/**
 * CV en formato documento: solo se ve al imprimir ("Descargar CV").
 * Sale de los mismos datos que la web, en el idioma elegido, pensado para ocupar unas 2 páginas A4.
 */
import {
  awards,
  coreStack,
  education,
  experience,
  languages,
  profile,
  projects,
  recommendations,
  skills,
  softSkills,
} from '../data';
import { t } from '../i18n';
import { duration, formatDate, formatMonths, formatRange } from '../utils';
import { RichText } from './RichText';

const plain = (s: string) => s.replace(/\*\*/g, '');
const toMonth = (ym: string) => Number(ym.slice(0, 4)) * 12 + Number(ym.slice(5, 7)) - 1;

/** Meses trabajados con una tecnología (sin contar dos veces los solapes entre empleos). */
function monthsWith(match: string[]): number {
  const months = new Set<number>();
  const now = new Date();
  experience
    .filter((e) => e.tech?.some((x) => match.includes(x)))
    .forEach((e) => {
      const end = e.end ? toMonth(e.end) : now.getFullYear() * 12 + now.getMonth();
      for (let m = toMonth(e.start); m <= end; m++) months.add(m);
    });
  return months.size;
}

/** URL sin protocolo, legible: linkedin.com/in/adrián-martínez… */
const readable = (url: string) => decodeURIComponent(url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, ''));

export function PrintCV() {
  const site = typeof window !== 'undefined' ? window.location.origin + window.location.pathname : '';
  const jobs = [...experience].sort((a, b) => b.start.localeCompare(a.start));
  const studies = [...education].sort((a, b) => b.start.localeCompare(a.start));
  const links = profile.socials.filter((s) => s.icon !== 'mail');
  const core = coreStack
    .map((c) => ({ name: c.name, months: monthsWith(c.match) }))
    .filter((c) => c.months > 0)
    .sort((a, b) => b.months - a.months);

  return (
    <article className="print-cv" aria-hidden="true">
      <header className="pcv-head">
        <div>
          <h1>{profile.name}</h1>
          <p className="pcv-role">{profile.role}</p>
        </div>
        <ul className="pcv-contact">
          <li>{profile.location}</li>
          <li>{profile.email}</li>
          {profile.phone && <li>{profile.phone}</li>}
          {links.map((s) => (
            <li key={s.label}>{readable(s.url)}</li>
          ))}
        </ul>
      </header>
      {(profile.availability || profile.lookingFor) && (
        <p className="pcv-status">
          {[profile.availability, profile.lookingFor?.modes.join(', '), profile.lookingFor?.roles.join(' · ')]
            .filter(Boolean)
            .join(' — ')}
        </p>
      )}

      <section>
        <h2>{t('Perfil', 'Profile')}</h2>
        {profile.about.map((p, i) => (
          <p key={i}>
            <RichText text={p} />
          </p>
        ))}
      </section>

      <section>
        <h2>{t('Experiencia', 'Experience')}</h2>
        {jobs.map((job) => (
          <div key={job.company + job.start} className="pcv-item">
            <div className="pcv-item__head">
              <h3>
                {job.role} · <span>{job.company}</span>
                {job.type && <em> ({job.type})</em>}
              </h3>
              <span className="pcv-dates">
                {formatRange(job.start, job.end)} · {duration(job.start, job.end)}
              </span>
            </div>
            {job.description && <p>{job.description}</p>}
            {(job.achievements?.length || job.caseStudy) && (
              <ul>
                {job.achievements?.map((a) => <li key={a}>{a}</li>)}
                {job.caseStudy && (
                  <li>
                    <strong>{job.caseStudy.title}.</strong> {job.caseStudy.results.join(' ')}
                  </li>
                )}
              </ul>
            )}
            {job.tech && job.tech.length > 0 && (
              <p className="pcv-tech">
                {t('Tecnologías', 'Technologies')}: {job.tech.join(', ')}
              </p>
            )}
          </div>
        ))}
      </section>

      <section>
        <h2>{t('Formación', 'Education')}</h2>
        {studies.map((ed) => (
          <div key={ed.start} className="pcv-item">
            <div className="pcv-item__head">
              <h3>
                {ed.title} · <span>{ed.center}</span>
                {ed.note && <em> ({ed.note})</em>}
              </h3>
              <span className="pcv-dates">{formatRange(ed.start, ed.end)}</span>
            </div>
          </div>
        ))}
        {awards.map((a) => (
          <p key={a.title} className="pcv-award">
            <strong>{a.title}</strong> · {a.issuer}, {formatDate(a.date)}
          </p>
        ))}
      </section>

      <section>
        <h2>{t('Habilidades', 'Skills')}</h2>
        {core.length > 0 && (
          <p>
            <strong>{t('Stack principal', 'Core stack')}:</strong>{' '}
            {core.map((c) => `${c.name} (${formatMonths(c.months)})`).join(' · ')}
          </p>
        )}
        <dl className="pcv-skills">
          {skills.map((g) => (
            <div key={g.category}>
              <dt>{g.category}</dt>
              <dd>{g.items.join(', ')}</dd>
            </div>
          ))}
          <div>
            <dt>{t('Idiomas', 'Languages')}</dt>
            <dd>{languages.map((l) => `${l.name} (${l.level})`).join(', ')}</dd>
          </div>
          {softSkills.length > 0 && (
            <div>
              <dt>{t('Competencias', 'Soft skills')}</dt>
              <dd>{softSkills.join(', ')}</dd>
            </div>
          )}
        </dl>
      </section>

      {projects.length > 0 && (
        <section>
          <h2>{t('Proyectos', 'Projects')}</h2>
          {projects.map((p) => (
            <div key={p.id} className="pcv-item">
              <div className="pcv-item__head">
                <h3>{p.title}</h3>
                <span className="pcv-dates">{p.tags.join(', ')}</span>
              </div>
              <p>
                {p.description} {(p.repoUrl || p.demoUrl) && <span className="pcv-url">{readable((p.repoUrl ?? p.demoUrl)!)}</span>}
              </p>
            </div>
          ))}
        </section>
      )}

      {recommendations.length > 0 && (
        <section>
          <h2>
            {recommendations.length > 1 ? t('Recomendaciones', 'Recommendations') : t('Recomendación', 'Recommendation')}
          </h2>
          {recommendations.map((reco) => (
            <blockquote key={reco.author}>
              “{plain(reco.text)}”
              <footer>
                — {reco.author}, {reco.role}
                {reco.company && t(` en ${reco.company}`, ` at ${reco.company}`)}
              </footer>
            </blockquote>
          ))}
        </section>
      )}

      <footer className="pcv-foot">
        {t('Versión interactiva, proyectos y contacto:', 'Interactive version, projects and contact:')} {readable(site)}
      </footer>
    </article>
  );
}
