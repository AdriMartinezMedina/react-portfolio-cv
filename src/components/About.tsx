import { experience, languages, profile } from '../data/profile';
import { projects } from '../data/projects';
import { Section } from './Section';

function yearsOfExperience(): number {
  if (!experience.length) return 0;
  const first = experience.map((e) => e.start).sort()[0];
  const [y, m] = first.split('-').map(Number);
  const now = new Date();
  const months = (now.getFullYear() - y) * 12 + (now.getMonth() + 1 - (m || 1));
  return Math.max(0, Math.floor(months / 12));
}

export function About() {
  const years = yearsOfExperience();
  const stats = [
    { value: years > 0 ? `${years}+` : '<1', label: years === 1 ? 'año de experiencia' : 'años de experiencia' },
    { value: projects.length, label: projects.length === 1 ? 'proyecto' : 'proyectos' },
    { value: languages.length, label: 'idiomas' },
  ];

  return (
    <Section id="sobre-mi" title="Sobre mí">
      <div className="about">
        <div className="about__text">
          {profile.about.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
        <div className="about__stats">
          {stats.map((s) => (
            <div key={s.label} className="card stat">
              <strong>{s.value}</strong>
              <span>{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
