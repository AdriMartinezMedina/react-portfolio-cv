import { languages, skills } from '../data/profile';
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

export function SkillsSection() {
  return (
    <Section id="habilidades" index={4} title="Habilidades" subtitle="Tecnologías, herramientas y competencias con las que trabajo.">
      <div className="skills-grid">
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

        {languages.length > 0 && (
          <Reveal as="article" className="card skill-card" delay={(skills.length % 3) * 90}>
            <header className="skill-card__head">
              <span className="icon-tile icon-tile--soft">
                <Icon name="globe" size={20} />
              </span>
              <h3>Idiomas</h3>
              <span className="count">{languages.length}</span>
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
