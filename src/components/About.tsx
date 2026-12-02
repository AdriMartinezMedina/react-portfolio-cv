import { experience, languages, profile } from '../data/profile';
import { projects } from '../data/projects';
import { useCountUp, useInView } from '../hooks';
import { asset, formatDate } from '../utils';
import { Icon } from './Icon';
import { Reveal } from './Reveal';
import { RichText } from './RichText';
import { Section } from './Section';

const byStart = [...experience].sort((a, b) => a.start.localeCompare(b.start));
const firstJob = byStart[0];
const latestJob = byStart.at(-1);

function yearsOfExperience(): number {
  if (!firstJob) return 0;
  const [y, m] = firstJob.start.split('-').map(Number);
  const now = new Date();
  const months = (now.getFullYear() - y) * 12 + (now.getMonth() + 1 - (m || 1));
  return Math.max(0, Math.floor(months / 12));
}

/** Código corto de idioma para las cifras (ES · CA · EN). */
const LANG_CODES: Record<string, string> = {
  español: 'ES',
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
  const [statsRef, statsInView] = useInView<HTMLDivElement>();

  const years = yearsOfExperience();
  const companies = new Set(experience.map((e) => e.company)).size;
  const stats = [
    {
      value: years,
      suffix: '+',
      label: plural(years, 'año de experiencia', 'años de experiencia'),
      sub: firstJob ? `desde ${formatDate(firstJob.start)}` : 'Ver experiencia',
      href: '#experiencia',
    },
    { value: companies, label: plural(companies, 'empresa', 'empresas'), sub: 'Ver trayectoria', href: '#experiencia' },
    {
      value: projects.length,
      label: plural(projects.length, 'proyecto', 'proyectos'),
      sub: 'Ver proyectos',
      href: '#proyectos',
    },
    {
      value: languages.length,
      label: plural(languages.length, 'idioma', 'idiomas'),
      sub: languages.map((l) => langCode(l.name)).join(' · '),
      href: '#habilidades',
    },
  ];

  const [lead, ...rest] = profile.about;

  return (
    <Section id="sobre-mi" index={1} title="Sobre mí" subtitle="Un poco de mí, más allá del código.">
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
          </Reveal>

          <Reveal as="aside" className="card facts" delay={120}>
            <h3 className="facts__title">En resumen</h3>
            <ul>
              {latestJob && (
                <li>
                  <span className="facts__icon">
                    <Icon name="code" size={18} />
                  </span>
                  <span className="facts__text">
                    <small>{latestJob.end ? 'Último puesto' : 'Puesto actual'}</small>
                    {latestJob.role} · {latestJob.company}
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
                    {f.value}
                  </span>
                </li>
              ))}
            </ul>
            <div className="facts__cta no-print">
              {profile.cvPdf ? (
                <a href={asset(profile.cvPdf)} className="btn btn--ghost btn--sm" download>
                  <Icon name="download" size={15} /> Descargar CV
                </a>
              ) : (
                <button type="button" className="btn btn--ghost btn--sm" onClick={() => window.print()}>
                  <Icon name="download" size={15} /> Descargar CV
                </button>
              )}
              <a href="#contacto" className="btn btn--primary btn--sm">
                <Icon name="mail" size={15} /> Contactar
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
              Lo que me define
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
                </Reveal>
              ))}
            </div>
          </>
        )}
      </div>
    </Section>
  );
}
