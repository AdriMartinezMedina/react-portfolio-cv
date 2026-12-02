import { useState } from 'react';
import { profile } from '../data/profile';
import { Icon } from './Icon';
import { Reveal } from './Reveal';
import { Section } from './Section';

export function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const others = profile.socials.filter((s) => s.icon !== 'mail');

  return (
    <Section id="contacto" index={6} title="Contacto">
      <Reveal className="contact">
        <div className="contact__glow" aria-hidden="true" />
        <h3 className="contact__title">
          ¿Trabajamos <span className="gradient-text">juntos</span>?
        </h3>
        <p className="contact__text">
          Si buscas un desarrollador para tu equipo o tu proyecto, escríbeme y hablamos.
          {profile.availability && <> {profile.availability}.</>}
        </p>

        <div className="contact__actions">
          <a href={`mailto:${profile.email}`} className="btn btn--primary btn--lg btn--glow">
            <Icon name="mail" /> Escríbeme
          </a>
          <button type="button" className="btn btn--ghost btn--lg btn--glass" onClick={copyEmail}>
            <Icon name={copied ? 'check' : 'copy'} />
            <span aria-live="polite">
              {copied ? (
                '¡Email copiado!'
              ) : (
                <>
                  <span className="copy-full">{profile.email}</span>
                  <span className="copy-short">Copiar email</span>
                </>
              )}
            </span>
          </button>
        </div>

        <div className="contact__links">
          {profile.phone && (
            <a href={`tel:${profile.phone.replace(/\s/g, '')}`}>
              <Icon name="phone" size={16} /> {profile.phone}
            </a>
          )}
          {others.map((s) => (
            <a key={s.label} href={s.url} target="_blank" rel="noreferrer">
              <Icon name={s.icon} size={16} /> {s.label}
            </a>
          ))}
        </div>
      </Reveal>
    </Section>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <span>
          © {new Date().getFullYear()} {profile.name}
        </span>
        <span className="footer__made">Hecho con React · TypeScript · Vite</span>
        <a href="#inicio" className="footer__top">
          Volver arriba <Icon name="arrowUp" size={14} />
        </a>
      </div>
    </footer>
  );
}
