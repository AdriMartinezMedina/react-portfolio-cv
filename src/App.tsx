import { Fragment, useLayoutEffect, useRef, useState } from 'react';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { EducationSection } from './components/EducationSection';
import { ExperienceSection } from './components/ExperienceSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProjectsSection } from './components/ProjectsSection';
import { Recommendations } from './components/Recommendations';
import { SkillsSection } from './components/SkillsSection';
import { applyLang, profile } from './data';
import { getLang, saveLang, t, type Lang } from './i18n';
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

export default function App() {
  const [lang, setLangState] = useState<Lang>(getLang);
  // Sección que se estaba leyendo y su posición en pantalla, para volver a ella tras el cambio
  const anchor = useRef<{ id: string; top: number } | null>(null);

  const setLang = (next: Lang) => {
    if (next === lang) return;
    const sections = [...document.querySelectorAll<HTMLElement>('section[id]')];
    // La última sección que empieza por encima de la línea de lectura (bajo la cabecera)
    const current = sections.filter((el) => el.getBoundingClientRect().top <= 120).at(-1) ?? sections[0];
    anchor.current = current ? { id: current.id, top: current.getBoundingClientRect().top } : null;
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
      <Fragment key={lang}>
        <Header />
        <main>
          <Hero />
          <About />
          <ExperienceSection />
          <Recommendations />
          <EducationSection />
          <SkillsSection />
          <ProjectsSection />
          <Contact />
        </main>
        <Footer />
      </Fragment>
    </LangContext.Provider>
  );
}
