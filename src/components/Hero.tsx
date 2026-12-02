import { useEffect, useMemo, useRef, type PointerEvent } from 'react';
import { experience, profile } from '../data';
import { t } from '../i18n';
import { useTypewriter } from '../hooks';
import { asset, initials, monthsBetween } from '../utils';
import { Icon } from './Icon';

export function Hero() {
  const roles = useMemo(() => (profile.roles?.length ? profile.roles : [profile.role]), []);
  /** Empresas en las que has trabajado, de la más reciente a la más antigua. */
  // Años completos desde el primer trabajo (igual que en "Sobre mí")
  const firstStart = [...experience].sort((a, b) => a.start.localeCompare(b.start))[0]?.start;
  const years = firstStart ? Math.floor((monthsBetween(firstStart) - 1) / 12) : 0;
  const companies = [
    ...new Set([...experience].sort((a, b) => b.start.localeCompare(a.start)).map((e) => e.company)),
  ];
  const heroRef = useRef<HTMLElement>(null);
  const frame = useRef(0);
  const typed = useTypewriter(roles);

  const downloadCv = () => {
    if (!profile.cvPdf) window.print();
  };

  // Foco de luz y profundidad: variables CSS con la posición del cursor (sin re-renderizar)
  const onPointerMove = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse') return;
    const el = heroRef.current;
    if (!el) return;
    const { clientX, clientY } = e;
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      const r = el.getBoundingClientRect();
      const x = clientX - r.left;
      const y = clientY - r.top;
      el.style.setProperty('--mx', `${x}px`);
      el.style.setProperty('--my', `${y}px`);
      el.style.setProperty('--px', ((x / r.width) * 2 - 1).toFixed(3));
      el.style.setProperty('--py', ((y / r.height) * 2 - 1).toFixed(3));
      el.classList.add('hero--pointer');
    });
  };

  const onPointerLeave = () => {
    const el = heroRef.current;
    if (!el) return;
    cancelAnimationFrame(frame.current);
    el.classList.remove('hero--pointer');
    el.style.setProperty('--px', '0');
    el.style.setProperty('--py', '0');
  };

  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  return (
    <section
      id="inicio"
      ref={heroRef}
      className="hero"
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
    >
      <div className="hero__bg" aria-hidden="true">
        <div className="hero__grid" />
        <span className="blob blob--1" />
        <span className="blob blob--2" />
        <span className="blob blob--3" />
        <div className="hero__spotlight" />
      </div>

      <div className="container">
        <div className="hero__inner">
          <div className="hero__text">
            <div className="hero__badges">
              {profile.availability && (
                <span className="badge badge--success hero__badge">
                  <span className="dot" /> {profile.availability}
                </span>
              )}
              {years > 0 && (
                <a href="#experiencia" className="badge hero__badge hero__badge--mode">
                  <Icon name="briefcase" size={13} /> {years}+ {t('años de experiencia', 'years of experience')}
                </a>
              )}
              {profile.lookingFor && (
                <a href="#contacto" className="badge hero__badge hero__badge--mode">
                  <Icon name="web" size={13} /> {profile.lookingFor.modes.join(' · ')}
                </a>
              )}
            </div>

            <p className="hero__hello">
              {t('Hola, soy', 'Hi, I’m')} <span className="wave" aria-hidden="true">👋</span>
            </p>
            <h1 className="hero__name">
              <span className="gradient-text">{profile.name}</span>
            </h1>

            <p className="hero__role">
              <span className="hero__prompt" aria-hidden="true">
                &gt;
              </span>
              {/* Los lectores de pantalla leen el puesto real; la animación es solo visual */}
              <span className="sr-only">{profile.role}</span>
              <span className="hero__typed" aria-hidden="true">
                {typed}
              </span>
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
                  {t('Ver proyectos', 'See projects')} <Icon name="arrow" size={16} />
                </a>
                {profile.cvPdf ? (
                  <a href={asset(profile.cvPdf)} className="btn btn--ghost btn--glass" download>
                    <Icon name="download" size={16} /> {t('Descargar CV', 'Download CV')}
                  </a>
                ) : (
                  <button className="btn btn--ghost btn--glass" onClick={downloadCv}>
                    <Icon name="download" size={16} /> {t('Descargar CV', 'Download CV')}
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
                <img
                  src={asset(profile.avatar)}
                  alt={t(`Foto de ${profile.name}`, `Photo of ${profile.name}`)}
                  width={600}
                  height={600}
                  fetchPriority="high"
                />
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

        {companies.length > 0 && (
          <div className="hero__trust no-print">
            <span className="hero__trust-label">{t('Experiencia en', 'Experience at')}</span>
            <ul>
              {companies.map((c) => (
                <li key={c}>
                  <a href="#experiencia">{c}</a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <a href="#sobre-mi" className="scroll-hint no-print" aria-label={t('Ir a Sobre mí', 'Go to About')}>
        <span />
      </a>
    </section>
  );
}
