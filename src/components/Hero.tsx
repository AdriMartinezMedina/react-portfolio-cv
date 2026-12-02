import { profile } from '../data/profile';
import { asset, initials } from '../utils';
import { Icon } from './Icon';

export function Hero() {
  const downloadCv = () => {
    if (!profile.cvPdf) window.print();
  };

  return (
    <section id="inicio" className="hero">
      <div className="container hero__inner">
        <div className="hero__text">
          {profile.availability && (
            <span className="badge badge--success">
              <span className="dot" /> {profile.availability}
            </span>
          )}
          <h1 className="hero__name">
            Hola, soy <span className="gradient-text">{profile.name}</span>
          </h1>
          <p className="hero__role">{profile.role}</p>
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

          <div className="hero__cta no-print">
            <a href="#proyectos" className="btn btn--primary">
              Ver proyectos <Icon name="arrow" size={16} />
            </a>
            {profile.cvPdf ? (
              <a href={asset(profile.cvPdf)} className="btn btn--ghost" download>
                <Icon name="download" size={16} /> Descargar CV
              </a>
            ) : (
              <button className="btn btn--ghost" onClick={downloadCv}>
                <Icon name="download" size={16} /> Descargar CV
              </button>
            )}
          </div>

          <div className="socials no-print">
            {profile.socials.map((s) => (
              <a
                key={s.label}
                href={s.url}
                target={s.url.startsWith('http') ? '_blank' : undefined}
                rel="noreferrer"
                aria-label={s.label}
                title={s.label}
                className="icon-btn"
              >
                <Icon name={s.icon} />
              </a>
            ))}
          </div>
        </div>

        <div className="hero__avatar">
          {profile.avatar ? (
            <img src={asset(profile.avatar)} alt={`Foto de ${profile.name}`} />
          ) : (
            <span>{initials(profile.name)}</span>
          )}
        </div>
      </div>
    </section>
  );
}
