import { Fragment, type CSSProperties } from 'react';
import { experience, languages, profile } from '../data/profile';
import { projects } from '../data/projects';
import { useCountUp, useInView } from '../hooks';
import { Icon } from './Icon';
import { Section } from './Section';

function yearsOfExperience(): number {
  if (!experience.length) return 0;
  const first = experience.map((e) => e.start).sort()[0];
  const [y, m] = first.split('-').map(Number);
  const now = new Date();
  const months = (now.getFullYear() - y) * 12 + (now.getMonth() + 1 - (m || 1));
  return Math.max(0, Math.floor(months / 12));
}

/** Convierte **texto** en <strong>texto</strong>. */
function RichText({ text }: { text: string }) {
  return (
    <>
      {text.split('**').map((part, i) =>
        i % 2 === 1 ? <strong key={i}>{part}</strong> : <Fragment key={i}>{part}</Fragment>,
      )}
    </>
  );
}

interface StatProps {
  value: number;
  suffix?: string;
  label: string;
  start: boolean;
  delay: CSSProperties;
}

function Stat({ value, suffix = '', label, start, delay }: StatProps) {
  const current = useCountUp(value, start);
  return (
    <div className="about-stat reveal" style={delay}>
      <strong>
        {/* En pantalla se anima; al imprimir se muestra directamente el valor final */}
        <span className="count-anim" aria-hidden="true">
          {current}
        </span>
        <span className="count-final">{value}</span>
        {suffix}
      </strong>
      <span>{label}</span>
    </div>
  );
}

/** Retraso de la animación de entrada (variable CSS --d). */
const delay = (ms: number) => ({ '--d': `${ms}ms` }) as CSSProperties;

const plural = (n: number, one: string, many: string) => (n === 1 ? one : many);

export function About() {
  const [ref, inView] = useInView<HTMLDivElement>();

  const years = yearsOfExperience();
  const companies = new Set(experience.map((e) => e.company)).size;
  const stats = [
    { value: years, suffix: '+', label: plural(years, 'año de experiencia', 'años de experiencia') },
    { value: companies, label: plural(companies, 'empresa', 'empresas') },
    { value: projects.length, label: plural(projects.length, 'proyecto', 'proyectos') },
    { value: languages.length, label: plural(languages.length, 'idioma', 'idiomas') },
  ];

  const [lead, ...rest] = profile.about;

  return (
    <Section id="sobre-mi" index={1} title="Sobre mí" subtitle="Un poco de mí, más allá del código.">
      <div ref={ref} className={`about ${inView ? 'is-visible' : ''}`}>
        <div className="about__main">
          <div className="about__text reveal">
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
          </div>

          {profile.facts && profile.facts.length > 0 && (
            <aside className="card facts reveal" style={delay(120)}>
              <h3 className="facts__title">En resumen</h3>
              <ul>
                {profile.facts.map((f) => (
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
            </aside>
          )}
        </div>

        <div className="about__stats">
          {stats.map((s, i) => (
            <Stat key={s.label} {...s} start={inView} delay={delay(200 + i * 80)} />
          ))}
        </div>

        {profile.highlights && profile.highlights.length > 0 && (
          <>
            <h3 className="about__subheading reveal" style={delay(300)}>
              Lo que me define
            </h3>
            <div className="highlights">
              {profile.highlights.map((h, i) => (
                <article
                  key={h.title}
                  className="card highlight reveal"
                  style={delay(360 + i * 80)}
                >
                  <span className="highlight__icon">
                    <Icon name={h.icon} size={22} />
                  </span>
                  <h4>{h.title}</h4>
                  <p>{h.text}</p>
                </article>
              ))}
            </div>
          </>
        )}
      </div>
    </Section>
  );
}
