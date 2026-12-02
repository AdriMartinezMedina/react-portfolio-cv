import { coreStack, experience, languages, profile, projects } from '../data';
import { t } from '../i18n';
import { useCountUp, useInView } from '../hooks';
import { asset, formatDate, jobId } from '../utils';
import type { CSSProperties } from 'react';
import { Icon } from './Icon';
import { Reveal } from './Reveal';
import { RichText } from './RichText';
import { Section } from './Section';

const sortedJobs = () => [...experience].sort((a, b) => a.start.localeCompare(b.start));

function yearsOfExperience(): number {
  const firstJob = sortedJobs()[0];
  if (!firstJob) return 0;
  const [y, m] = firstJob.start.split('-').map(Number);
  const now = new Date();
  const months = (now.getFullYear() - y) * 12 + (now.getMonth() + 1 - (m || 1));
  return Math.max(0, Math.floor(months / 12));
}

/** Código corto de idioma para las cifras (ES · CA · EN). */
const LANG_CODES: Record<string, string> = {
  español: 'ES',
  spanish: 'ES',
  catalan: 'CA',
  english: 'EN',
  french: 'FR',
  german: 'DE',
  catalán: 'CA',
  inglés: 'EN',
  francés: 'FR',
  alemán: 'DE',
  italiano: 'IT',
  portugués: 'PT',
};
const langCode = (name: string) => LANG_CODES[name.toLowerCase()] ?? name.slice(0, 2).toUpperCase();

const plural = (n: number, one: string, many: string) => (n === 1 ? one : many);

interface StatProps {
  value: number;
  suffix?: string;
  label: string;
  sub: string;
  href: string;
  start: boolean;
  delay: number;
}

function Stat({ value, suffix = '', label, sub, href, start, delay }: StatProps) {
  const current = useCountUp(value, start);
  return (
    <Reveal as="div" className="about-stat-wrap" delay={delay}>
      <a href={href} className="about-stat">
        <strong>
          {/* En pantalla se anima; al imprimir se muestra directamente el valor final */}
          <span className="count-anim" aria-hidden="true">
            {current}
          </span>
          <span className="count-final">{value}</span>
          {suffix}
        </strong>
        <span>{label}</span>
        <small>
          {sub} <Icon name="arrow" size={12} />
        </small>
      </a>
    </Reveal>
  );
}

export function About() {
  const byStart = sortedJobs();
  const firstJob = byStart[0];
  const latestJob = byStart.at(-1);
  const [statsRef, statsInView] = useInView<HTMLDivElement>();

  const years = yearsOfExperience();
  const companies = new Set(experience.map((e) => e.company)).size;
  const stats = [
    {
      value: years,
      suffix: '+',
      label: plural(years, t('año de experiencia', 'year of experience'), t('años de experiencia', 'years of experience')),
      sub: firstJob ? t(`desde ${formatDate(firstJob.start)}`, `since ${formatDate(firstJob.start)}`) : t('Ver experiencia', 'See experience'),
      href: '#experiencia',
    },
    { value: companies, label: plural(companies, t('empresa', 'company'), t('empresas', 'companies')), sub: t('Ver trayectoria', 'See career'), href: '#experiencia' },
    {
      value: projects.length,
      label: plural(projects.length, t('proyecto', 'project'), t('proyectos', 'projects')),
      sub: t('Ver proyectos', 'See projects'),
      href: '#proyectos',
    },
    {
      value: languages.length,
      label: plural(languages.length, t('idioma', 'language'), t('idiomas', 'languages')),
      sub: languages.map((l) => langCode(l.name)).join(' · '),
      href: '#habilidades',
    },
  ];

  const [lead, ...rest] = profile.about;
  // Proyecto que se enseña junto al texto: el destacado o, si no hay, el más reciente
  const latestProject = [...projects].sort(
    (a, b) => Number(!!b.featured) - Number(!!a.featured) || b.date.localeCompare(a.date),
  )[0];

  return (
    <Section id="sobre-mi" index={1} title={t('Sobre mí', 'About me')} subtitle={t('Un poco de mí, más allá del código.', 'A bit about me, beyond the code.')}>
      <div className="about">
        <div className="about__main">
          <Reveal className="about__text">
            {lead && (
              <p className="about__lead">
                <RichText text={lead} />
              </p>
            )}
            {rest.map((p, i) => (
              <p key={i}>
                <RichText text={p} />
              </p>
            ))}

            {coreStack.length > 0 && (
              <div className="about__stack">
                <small>{t('Mi stack principal', 'My core stack')}</small>
                <ul>
                  {coreStack.map((tech) => (
                    <li key={tech.name} style={{ '--brand': tech.color } as CSSProperties}>
                      <a href="#habilidades">{tech.name}</a>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {latestProject && (
              <a href="#proyectos" className="about__project no-print">
                <span className="icon-tile icon-tile--soft" aria-hidden="true">
                  <Icon name="layers" size={20} />
                </span>
                <span className="about__project-text">
                  <small>
                    {latestProject.featured ? t('Proyecto destacado', 'Featured project') : t('Último proyecto', 'Latest project')}
                  </small>
                  <strong>{latestProject.title}</strong>
                  <span>{latestProject.tags.slice(0, 4).join(' · ')}</span>
                </span>
                <Icon name="arrow" size={18} />
              </a>
            )}
          </Reveal>

          <Reveal as="aside" className="card facts" delay={120}>
            <h3 className="facts__title">{t('En resumen', 'At a glance')}</h3>
            <ul>
              {latestJob && (
                <li>
                  <span className="facts__icon">
                    <Icon name="code" size={18} />
                  </span>
                  <span className="facts__text">
                    <small>{latestJob.end ? t('Último puesto', 'Latest role') : t('Puesto actual', 'Current role')}</small>
                    <a href={`#${jobId(latestJob)}`}>
                      {latestJob.role} · {latestJob.company}
                    </a>
                  </span>
                </li>
              )}
              {profile.facts?.map((f) => (
                <li key={f.label}>
                  <span className="facts__icon">
                    <Icon name={f.icon} size={18} />
                  </span>
                  <span className="facts__text">
                    <small>{f.label}</small>
                    {f.href ? <a href={f.href}>{f.value}</a> : f.value}
                  </span>
                </li>
              ))}
            </ul>
            <div className="facts__cta no-print">
              {profile.cvPdf ? (
                <a href={asset(profile.cvPdf)} className="btn btn--ghost btn--sm" download>
                  <Icon name="download" size={15} /> {t('Descargar CV', 'Download CV')}
                </a>
              ) : (
                <button type="button" className="btn btn--ghost btn--sm" onClick={() => window.print()}>
                  <Icon name="download" size={15} /> {t('Descargar CV', 'Download CV')}
                </button>
              )}
              <a href="#contacto" className="btn btn--primary btn--sm">
                <Icon name="mail" size={15} /> {t('Contactar', 'Contact me')}
              </a>
            </div>
          </Reveal>
        </div>

        <div ref={statsRef} className="about__stats">
          {stats.map((s, i) => (
            <Stat key={s.label} {...s} start={statsInView} delay={i * 80} />
          ))}
        </div>

        {profile.highlights && profile.highlights.length > 0 && (
          <>
            <Reveal as="h3" className="about__subheading">
              {t('Lo que me define', 'What defines me')}
            </Reveal>
            <div className="highlights">
              {profile.highlights.map((h, i) => (
                <Reveal as="article" key={h.title} className="card highlight" delay={i * 80}>
                  <span className="highlight__num" aria-hidden="true">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="highlight__icon">
                    <Icon name={h.icon} size={22} />
                  </span>
                  <h4>{h.title}</h4>
                  <p>{h.text}</p>
                  {h.proof && (
                    <a href={h.proof.href} className="highlight__proof no-print">
                      {h.proof.label} <Icon name="arrow" size={13} />
                    </a>
                  )}
                </Reveal>
              ))}
            </div>
          </>
        )}
      </div>
    </Section>
  );
}
