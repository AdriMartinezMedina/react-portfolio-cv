import { useCallback, useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from 'react';
import { navLinks as links, profile } from '../data';
import { t } from '../i18n';
import { useLang } from '../langContext';
import { initials } from '../utils';
import { Icon } from './Icon';

type Theme = 'light' | 'dark';

function getInitialTheme(): Theme {
  const saved = localStorage.getItem('theme');
  if (saved === 'light' || saved === 'dark') return saved;
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

/** Nombre corto para el logo: nombre + primer apellido. */
const shortName = () => profile.name.split(/\s+/).slice(0, 2).join(' ');

/** Selector de idioma ES / EN. */
export function LangSwitch({ onPick }: { onPick?: () => void }) {
  const { lang, setLang } = useLang();
  return (
    <div className="lang-switch" role="group" aria-label={t('Idioma', 'Language')}>
      {(['es', 'en'] as const).map((l) => (
        <button
          key={l}
          type="button"
          lang={l}
          className={lang === l ? 'is-active' : undefined}
          aria-pressed={lang === l}
          title={l === 'es' ? 'Ver en español' : 'View in English'}
          onClick={() => {
            setLang(l);
            onPick?.();
          }}
        >
          {l.toUpperCase()}
        </button>
      ))}
    </div>
  );
}

export function Header() {
  const [theme, setTheme] = useState<Theme>(getInitialTheme);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('');
  const [indicator, setIndicator] = useState({ left: 0, width: 0, visible: false });
  const navRef = useRef<HTMLElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);

  // Tema claro / oscuro
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('theme', theme);
  }, [theme]);

  // Estado "con scroll" + barra de progreso de lectura
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      setScrolled(y > 10);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(1, y / max) : 0;
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${ratio})`;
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
  }, []);

  // Sección activa: la que cruza la franja central de la pantalla
  useEffect(() => {
    const ids = ['inicio', ...links.map((l) => l.id)];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id === 'inicio' ? '' : e.target.id);
        });
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  // Posición de la píldora que marca el enlace activo
  const measure = useCallback(() => {
    const link = navRef.current?.querySelector<HTMLAnchorElement>(`a[href="#${active}"]`);
    setIndicator((prev) =>
      link ? { left: link.offsetLeft, width: link.offsetWidth, visible: true } : { ...prev, visible: false },
    );
  }, [active]);

  useLayoutEffect(() => {
    measure();
    window.addEventListener('resize', measure);
    document.fonts?.ready.then(measure);
    return () => window.removeEventListener('resize', measure);
  }, [measure]);

  // Menú móvil: bloquear scroll de fondo, cerrar con Escape o al pasar a escritorio
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    const mq = window.matchMedia('(min-width: 861px)');
    const onMq = () => mq.matches && setOpen(false);
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    mq.addEventListener('change', onMq);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
      mq.removeEventListener('change', onMq);
    };
  }, [open]);

  const close = () => setOpen(false);
  const others = profile.socials.filter((s) => s.icon !== 'mail');

  return (
    <>
      <header className={`header ${scrolled ? 'header--scrolled' : ''} ${open ? 'header--open' : ''}`}>
        <div className="header__bar">
          <a href="#inicio" className="logo" onClick={close} aria-label={t(`${shortName()} ${profile.role}, ir al inicio`, `${shortName()} ${profile.role}, go to top`)}>
            <span className="logo__mark" aria-hidden="true">
              {initials(profile.name)}
            </span>
            <span className="logo__text" aria-hidden="true">
              {shortName()}
              <small>{profile.role}</small>
            </span>
          </a>

          <nav ref={navRef} className="nav" aria-label={t('Principal', 'Main')}>
            <span
              className={`nav__indicator ${indicator.visible ? 'is-visible' : ''}`}
              style={{ transform: `translateX(${indicator.left}px)`, width: indicator.width }}
              aria-hidden="true"
            />
            {links.map((l) => (
              <a
                key={l.id}
                href={`#${l.id}`}
                className={active === l.id ? 'is-active' : undefined}
                aria-current={active === l.id ? 'location' : undefined}
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="header__actions">
            <LangSwitch />
            <button
              className="icon-btn theme-toggle"
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              aria-label={theme === 'dark' ? t('Activar modo claro', 'Switch to light mode') : t('Activar modo oscuro', 'Switch to dark mode')}
              title={theme === 'dark' ? t('Modo claro', 'Light mode') : t('Modo oscuro', 'Dark mode')}
            >
              <Icon key={theme} name={theme === 'dark' ? 'sun' : 'moon'} />
            </button>
            <a href="#contacto" className="btn btn--primary btn--sm header__cta">
              {t('Contactar', 'Contact me')}
            </a>
            <button
              className="burger"
              onClick={() => setOpen(!open)}
              aria-label={open ? t('Cerrar menú', 'Close menu') : t('Abrir menú', 'Open menu')}
              aria-expanded={open}
              aria-controls="mobile-menu"
            >
              <span />
              <span />
              <span />
            </button>
          </div>

          <span ref={progressRef} className="header__progress" aria-hidden="true" />
        </div>
      </header>

      <div id="mobile-menu" className={`mobile-menu ${open ? 'is-open' : ''}`} inert={!open}>
        <nav aria-label={t('Menú móvil', 'Mobile menu')}>
          {links.map((l, i) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              onClick={close}
              className={active === l.id ? 'is-active' : undefined}
              style={{ '--i': i } as CSSProperties}
            >
              <span className="mobile-menu__num">{String(i + 1).padStart(2, '0')}</span>
              {l.label}
            </a>
          ))}
        </nav>

        <div className="mobile-menu__footer">
          <LangSwitch onPick={close} />
          <a href={`mailto:${profile.email}`} className="btn btn--primary btn--lg" onClick={close}>
            <Icon name="mail" /> {t('Escríbeme', 'Email me')}
          </a>
          <div className="mobile-menu__socials">
            {others.map((s) => (
              <a key={s.label} href={s.url} target="_blank" rel="noreferrer" className="icon-btn" aria-label={s.label}>
                <Icon name={s.icon} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
