import type { CSSProperties } from 'react';
import { coreStack, experience, languages, skills, softSkills } from '../data/profile';
import type { CoreTech } from '../types';
import { Icon } from './Icon';
import { Reveal } from './Reveal';
import { Section } from './Section';

/** Convierte el nivel de idioma en un porcentaje para la barra. */
function levelPercent(level: string): number {
  const l = level.toLowerCase();
  if (l.includes('nativ') || l.includes('bilingüe')) return 100;
  const map: Record<string, number> = { c2: 95, c1: 85, b2: 70, b1: 55, a2: 35, a1: 20 };
  const code = Object.keys(map).find((k) => l.includes(k));
  return code ? map[code] : 50;
}

/** Texto oscuro o claro según lo claro que sea el color de fondo. */
function textOn(hex: string): string {
  const n = parseInt(hex.replace('#', ''), 16);
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  return (0.299 * r + 0.587 * g + 0.114 * b) / 255 > 0.6 ? '#111827' : '#ffffff';
}

/** Empresas y periodo en los que se ha usado una tecnología, según la experiencia. */
function usage(tech: CoreTech) {
  const jobs = experience
    .filter((e) => e.tech?.some((t) => tech.match.includes(t)))
    .sort((a, b) => a.start.localeCompare(b.start));
  if (jobs.length === 0) return null;
  const from = jobs[0].start.slice(0, 4);
  const to = jobs.some((j) => !j.end)
    ? 'actualidad'
    : jobs.map((j) => j.end as string).sort().at(-1)!.slice(0, 4);
  return {
    period: from === to ? from : `${from} — ${to}`,
    companies: [...new Set(jobs.map((j) => j.company))],
  };
}

export function SkillsSection() {
  return (
    <Section
      id="habilidades"
      index={4}
      title="Habilidades"
      subtitle="Tecnologías, herramientas y competencias con las que trabajo."
    >
      {coreStack.length > 0 && (
        <>
          <Reveal as="h3" className="subheading subheading--first">
            Stack principal
          </Reveal>
          <div className="stack-grid">
            {coreStack.map((tech, i) => {
              const use = usage(tech);
              return (
                <Reveal
                  as="article"
                  key={tech.name}
                  className="card stack-card"
                  delay={i * 70}
                  style={{ '--brand': tech.color } as CSSProperties}
                >
                  <div className="stack-card__head">
                    <span className="stack-card__logo" style={{ color: textOn(tech.color) }} aria-hidden="true">
                      {tech.label}
                    </span>
                    <div>
                      <h4>{tech.name}</h4>
                      {use && <span className="stack-card__period">{use.period}</span>}
                    </div>
                  </div>
                  {use && (
                    <div className="stack-card__used">
                      <small>Usado en</small>
                      <ul>
                        {use.companies.map((c) => (
                          <li key={c}>{c}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </Reveal>
              );
            })}
          </div>
        </>
      )}

      <Reveal as="h3" className="subheading">
        Tecnologías y herramientas
      </Reveal>
      <div className="skills-masonry">
        {skills.map((group, i) => (
          <Reveal as="article" key={group.category} className="card skill-card" delay={(i % 3) * 90}>
            <header className="skill-card__head">
              <span className="icon-tile icon-tile--soft">
                <Icon name={group.icon ?? 'code'} size={20} />
              </span>
              <h3>{group.category}</h3>
              <span className="count">{group.items.length}</span>
            </header>
            <div className="tags">
              {group.items.map((item) => (
                <span key={item} className="tag tag--lg">
                  {item}
                </span>
              ))}
            </div>
          </Reveal>
        ))}
      </div>

      <div className="skills-bottom">
        {softSkills.length > 0 && (
          <Reveal as="article" className="card skill-card">
            <header className="skill-card__head">
              <span className="icon-tile icon-tile--soft">
                <Icon name="users" size={20} />
              </span>
              <h3>Competencias personales</h3>
            </header>
            <ul className="check-list soft-list">
              {softSkills.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </Reveal>
        )}

        {languages.length > 0 && (
          <Reveal as="article" className="card skill-card" delay={100}>
            <header className="skill-card__head">
              <span className="icon-tile icon-tile--soft">
                <Icon name="globe" size={20} />
              </span>
              <h3>Idiomas</h3>
            </header>
            <ul className="lang-list">
              {languages.map((l) => (
                <li key={l.name}>
                  <div className="lang-list__row">
                    <span>{l.name}</span>
                    <span className="lang-list__level">{l.level}</span>
                  </div>
                  <span className="bar" aria-hidden="true">
                    <span style={{ width: `${levelPercent(l.level)}%` }} />
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>
        )}
      </div>
    </Section>
  );
}
