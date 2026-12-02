import { useEffect, useRef, useState, type PointerEvent } from 'react';
import { navLinks } from '../data/navigation';
import { profile } from '../data/profile';
import { asset, formatDate, initials } from '../utils';
import { Icon } from './Icon';

const shortName = profile.name.split(/\s+/).slice(0, 2).join(' ');
const city = profile.location.split(',')[0];

/** Hora local (se actualiza cada 20 s). */
function useClock(timeZone?: string) {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    if (!timeZone) return;
    const id = setInterval(() => setNow(new Date()), 20000);
    return () => clearInterval(id);
  }, [timeZone]);
  if (!timeZone) return null;
  return new Intl.DateTimeFormat('es-ES', { hour: '2-digit', minute: '2-digit', timeZone }).format(now);
}

/** Botón "volver arriba" con un anillo que muestra cuánto se ha leído de la página. */
function ToTop() {
  const ring = useRef<SVGCircleElement>(null);
  const R = 19;
  const C = 2 * Math.PI * R;

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(1, window.scrollY / max) : 0;
      ring.current?.style.setProperty('stroke-dashoffset', String(C * (1 - ratio)));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(frame);
    };
  }, [C]);

  return (
    <a href="#inicio" className="to-top" aria-label="Volver arriba" title="Volver arriba">
      <svg className="to-top__progress" viewBox="0 0 44 44" aria-hidden="true">
        <circle className="to-top__track" cx="22" cy="22" r={R} />
        <circle ref={ring} className="to-top__ring" cx="22" cy="22" r={R} strokeDasharray={C} strokeDashoffset={C} />
      </svg>
      <Icon name="arrowUp" size={18} />
    </a>
  );
}

export function Footer() {
  const year = new Date().getFullYear();
  const socials = profile.socials.filter((s) => s.icon !== 'mail');
  const time = useClock(profile.timeZone);
  const [copied, setCopied] = useState(false);
  const wordmark = useRef<HTMLParagraphElement>(null);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  // Foco de color sobre el nombre grande, siguiendo al ratón
  const onWordmarkMove = (e: PointerEvent<HTMLParagraphElement>) => {
    const el = wordmark.current;
    if (!el || e.pointerType !== 'mouse') return;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--wx', `${e.clientX - r.left}px`);
    el.style.setProperty('--wy', `${e.clientY - r.top}px`);
  };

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
            <div className="footer__status">
              {profile.availability && (
                <span className="badge badge--success">
                  <span className="dot" /> {profile.availability}
                </span>
              )}
              {time && (
                <span className="footer__clock">
                  <Icon name="location" size={14} /> {city} · <time>{time}</time> hora local
                </span>
              )}
            </div>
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
            <h3>Recursos</h3>
            <ul className="footer__list">
              <li>
                {profile.cvPdf ? (
                  <a href={asset(profile.cvPdf)} download>
                    <Icon name="download" size={16} /> Descargar CV
                  </a>
                ) : (
                  <button type="button" onClick={() => window.print()}>
                    <Icon name="download" size={16} /> Descargar CV
                  </button>
                )}
              </li>
              <li>
                <button type="button" onClick={copyEmail} aria-live="polite">
                  <Icon name={copied ? 'check' : 'copy'} size={16} />
                  {copied ? '¡Email copiado!' : 'Copiar email'}
                </button>
              </li>
              {profile.sourceUrl && (
                <li>
                  <a href={profile.sourceUrl} target="_blank" rel="noreferrer">
                    <Icon name="github" size={16} /> Código de esta web
                  </a>
                </li>
              )}
            </ul>
          </div>

          <div className="footer__col">
            <h3>Contacto</h3>
            <ul className="footer__list">
              <li>
                <a href={`mailto:${profile.email}`}>
                  <Icon name="mail" size={16} /> {profile.email}
                </a>
              </li>
              {profile.phone && (
                <li>
                  <a href={`tel:${profile.phone.replace(/\s/g, '')}`}>
                    <Icon name="phone" size={16} /> {profile.phone}
                  </a>
                </li>
              )}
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

        <p ref={wordmark} className="footer__wordmark" aria-hidden="true" onPointerMove={onWordmarkMove}>
          {shortName}
        </p>

        <div className="footer__bottom">
          <span>
            © {year} {profile.name}
          </span>
          <span className="footer__made">
            Hecho con React · TypeScript · Vite · Actualizado: {formatDate(__BUILD_DATE__)}
          </span>
          <ToTop />
        </div>
      </div>
    </footer>
  );
}
