import { profile } from '../data/profile';
import { Icon } from './Icon';
import { Section } from './Section';

export function Contact() {
  return (
    <Section id="contacto" title="Contacto" subtitle="¿Hablamos? Estaré encantado/a de conocer tu proyecto o tu equipo.">
      <div className="card contact">
        <a href={`mailto:${profile.email}`} className="btn btn--primary btn--lg">
          <Icon name="mail" /> {profile.email}
        </a>
        <div className="socials">
          {profile.socials
            .filter((s) => s.icon !== 'mail')
            .map((s) => (
              <a key={s.label} href={s.url} target="_blank" rel="noreferrer" className="btn btn--ghost">
                <Icon name={s.icon} /> {s.label}
              </a>
            ))}
        </div>
      </div>
    </Section>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        © {new Date().getFullYear()} {profile.name} · Hecho con React
      </div>
    </footer>
  );
}
