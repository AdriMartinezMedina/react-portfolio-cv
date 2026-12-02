import { Fragment, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { EducationSection } from './components/EducationSection';
import { ExperienceSection } from './components/ExperienceSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { HowItsMade } from './components/HowItsMade';
import { PrintCV } from './components/PrintCV';
import { ProjectsSection } from './components/ProjectsSection';
import { Recommendations } from './components/Recommendations';
import { SkillsSection } from './components/SkillsSection';
import { applyLang, profile } from './data';
import { getLang, saveLang, t, type Lang } from './i18n';
import { renderAllSections } from './utils';
import { LangContext } from './langContext';

/** Título, descripción e idioma del documento. */
function updateDocument(lang: Lang) {
  document.documentElement.lang = lang;
  document.title = `${profile.name} | ${profile.role}`;
  document
    .querySelector('meta[name="description"]')
    ?.setAttribute(
      'content',
      t(
        `Portfolio y CV de ${profile.name}, desarrollador de software en Palma de Mallorca.`,
        `Portfolio and CV of ${profile.name}, software developer based in Palma de Mallorca, Spain.`,
      ),
    );
}

const HOW_HASH = '#como-esta-hecha';
const isHowPage = () => window.location.hash === HOW_HASH;

export default function App() {
  const [lang, setLangState] = useState<Lang>(getLang);
  const [howPage, setHowPage] = useState(isHowPage);

  // #como-esta-hecha abre la página "Cómo está hecha"; cualquier otro enlace vuelve al portfolio
  useEffect(() => {
    const onHash = () => setHowPage(isHowPage());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  // Al cambiar de vista: arriba del todo en la página nueva, o directo a la sección pedida al volver
  const firstRender = useRef(true);
  useLayoutEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    const target = !howPage && document.getElementById(decodeURIComponent(window.location.hash.slice(1)));
    if (target) {
      renderAllSections();
      target.scrollIntoView({ block: 'start', behavior: 'instant' });
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
    document.title = howPage
      ? `${t('Cómo está hecha', 'How it’s made')} · ${profile.name}`
      : `${profile.name} | ${profile.role}`;
  }, [howPage]);
  // Sección que se estaba leyendo y su posición en pantalla, para volver a ella tras el cambio
  const anchor = useRef<{ id: string; top: number } | null>(null);

  const setLang = (next: Lang) => {
    if (next === lang) return;
    const sections = [...document.querySelectorAll<HTMLElement>('section[id]')];
    // La última sección que empieza por encima de la línea de lectura (bajo la cabecera)
    const current = sections.filter((el) => el.getBoundingClientRect().top <= 120).at(-1) ?? sections[0];
    anchor.current = current ? { id: current.id, top: current.getBoundingClientRect().top } : null;
    renderAllSections();
    saveLang(next);
    applyLang(next);
    setLangState(next);
  };

  // Al cambiar de idioma toda la web se vuelve a pintar: se conserva la posición de lectura
  useLayoutEffect(() => {
    updateDocument(lang);
    const el = anchor.current && document.getElementById(anchor.current.id);
    if (anchor.current && el) {
      window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - anchor.current.top, behavior: 'instant' });
    }
    anchor.current = null;
  }, [lang]);

  return (
    <LangContext.Provider value={{ lang, setLang }}>
      {/* key: cambiar de idioma vuelve a montar todo con los textos nuevos */}
      {/* Cambiar de idioma o de vista vuelve a montar todo (cabecera incluida) */}
      <Fragment key={`${lang}-${howPage ? 'how' : 'main'}`}>
        <a href="#contenido" className="skip-link">
          {t('Saltar al contenido', 'Skip to content')}
        </a>
        <Header />
        <main id="contenido" tabIndex={-1}>
          {howPage ? (
            <HowItsMade />
          ) : (
            <>
              <Hero />
              <About />
              <ExperienceSection />
              <Recommendations />
              <EducationSection />
              <SkillsSection />
              <ProjectsSection />
              <Contact />
            </>
          )}
        </main>
        <Footer />
        {/* CV en formato documento: solo aparece al imprimir ("Descargar CV") */}
        <PrintCV />
      </Fragment>
    </LangContext.Provider>
  );
}
