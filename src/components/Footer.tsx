import { navLinks } from '../data/navigation';
import { profile } from '../data/profile';
import { initials } from '../utils';
import { Icon } from './Icon';

const shortName = profile.name.split(/\s+/).slice(0, 2).join(' ');

export function Footer() {
  const year = new Date().getFullYear();
  const socials = profile.socials.filter((s) => s.icon !== 'mail');

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <a href="#inicio" className="logo" aria-label={`${profile.name}, ir al inicio`}>
              <span className="logo__mark" aria-hidden="true">
                {initials(profile.name)}
              </span>
              <span className="logo__text" aria-hidden="true">
                {shortName}
                <small>{profile.role}</small>
              </span>
            </a>
            <p>{profile.tagline}</p>
            {profile.availability && (
              <span className="badge badge--success">
                <span className="dot" /> {profile.availability}
              </span>
            )}
          </div>

          <nav className="footer__col" aria-label="Pie de página">
            <h3>Navegación</h3>
            <ul className="footer__links">
              {navLinks.map((l) => (
                <li key={l.id}>
                  <a href={`#${l.id}`}>{l.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="footer__col">
            <h3>Contacto</h3>
            <ul className="footer__contact">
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
              <li>
                <Icon name="location" size={16} />
                <span>{profile.location}</span>
              </li>
            </ul>
            <div className="footer__socials">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.url}
                  target="_blank"
                  rel="noreferrer"
                  className="icon-btn"
                  aria-label={s.label}
                  title={s.label}
                >
                  <Icon name={s.icon} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <p className="footer__wordmark" aria-hidden="true">
          {shortName}
        </p>

        <div className="footer__bottom">
          <span>
            © {year} {profile.name}
          </span>
          <span className="footer__made">
            Hecho con React · TypeScript · Vite
            {profile.sourceUrl && (
              <>
                {' · '}
                <a href={profile.sourceUrl} target="_blank" rel="noreferrer">
                  Ver código
                </a>
              </>
            )}
          </span>
          <a href="#inicio" className="to-top" aria-label="Volver arriba" title="Volver arriba">
            <Icon name="arrowUp" size={18} />
          </a>
        </div>
      </div>
    </footer>
  );
}
