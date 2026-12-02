import { profile } from '../data/profile';
import { asset, initials } from '../utils';
import { Icon } from './Icon';

export function Hero() {
  const downloadCv = () => {
    if (!profile.cvPdf) window.print();
  };

  return (
    <section id="inicio" className="hero">
      <div className="hero__bg" aria-hidden="true">
        <div className="hero__grid" />
        <span className="blob blob--1" />
        <span className="blob blob--2" />
        <span className="blob blob--3" />
      </div>

      <div className="container hero__inner">
        <div className="hero__text">
          {profile.availability && (
            <span className="badge badge--success hero__badge">
              <span className="dot" /> {profile.availability}
            </span>
          )}

          <p className="hero__hello">
            Hola, soy <span className="wave" aria-hidden="true">👋</span>
          </p>
          <h1 className="hero__name">
            <span className="gradient-text">{profile.name}</span>
          </h1>

          <p className="hero__role">
            <span className="hero__prompt" aria-hidden="true">&gt;</span>
            {profile.role}
            <span className="caret" aria-hidden="true" />
          </p>
          <p className="hero__tagline">{profile.tagline}</p>

          <ul className="hero__meta">
            <li>
              <Icon name="location" size={16} /> {profile.location}
            </li>
            <li>
              <Icon name="mail" size={16} />
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
            </li>
            {profile.phone && (
              <li>
                <Icon name="phone" size={16} />
                <a href={`tel:${profile.phone.replace(/\s/g, '')}`}>{profile.phone}</a>
              </li>
            )}
          </ul>

          <div className="hero__actions no-print">
            <div className="hero__cta">
              <a href="#proyectos" className="btn btn--primary btn--glow">
                Ver proyectos <Icon name="arrow" size={16} />
              </a>
              {profile.cvPdf ? (
                <a href={asset(profile.cvPdf)} className="btn btn--ghost btn--glass" download>
                  <Icon name="download" size={16} /> Descargar CV
                </a>
              ) : (
                <button className="btn btn--ghost btn--glass" onClick={downloadCv}>
                  <Icon name="download" size={16} /> Descargar CV
                </button>
              )}
            </div>

            <span className="hero__divider" aria-hidden="true" />

            <div className="socials">
              {profile.socials.map((s) => (
                <a
                  key={s.label}
                  href={s.url}
                  target={s.url.startsWith('http') ? '_blank' : undefined}
                  rel="noreferrer"
                  aria-label={s.label}
                  title={s.label}
                  className="icon-btn icon-btn--glass"
                >
                  <Icon name={s.icon} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="hero__visual">
          <div className="hero__avatar">
            {profile.avatar ? (
              <img src={asset(profile.avatar)} alt={`Foto de ${profile.name}`} />
            ) : (
              <span>{initials(profile.name)}</span>
            )}
          </div>
          {profile.heroTech?.slice(0, 4).map((tech, i) => (
            <span key={tech} className={`float-tag float-tag--${i + 1}`} aria-hidden="true">
              <span className="float-tag__dot" />
              {tech}
            </span>
          ))}
        </div>
      </div>

      <a href="#sobre-mi" className="scroll-hint no-print" aria-label="Ir a Sobre mí">
        <span />
      </a>
    </section>
  );
}
