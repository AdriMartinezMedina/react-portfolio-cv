import { languages, skills } from '../data/profile';
import { Section } from './Section';

export function SkillsSection() {
  return (
    <Section id="habilidades" title="Habilidades">
      <div className="grid grid--skills">
        {skills.map((group) => (
          <article key={group.category} className="card">
            <h3>{group.category}</h3>
            <div className="tags">
              {group.items.map((item) => (
                <span key={item} className="tag tag--lg">
                  {item}
                </span>
              ))}
            </div>
          </article>
        ))}
        {languages.length > 0 && (
          <article className="card">
            <h3>Idiomas</h3>
            <ul className="lang-list">
              {languages.map((l) => (
                <li key={l.name}>
                  <span>{l.name}</span>
                  <span className="muted">{l.level}</span>
                </li>
              ))}
            </ul>
          </article>
        )}
      </div>
    </Section>
  );
}
