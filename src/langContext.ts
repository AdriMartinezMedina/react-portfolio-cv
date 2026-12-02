import { createContext, useContext } from 'react';
import type { Lang } from './i18n';

export const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({
  lang: 'es',
  setLang: () => {},
});

/** Idioma actual y función para cambiarlo (selector ES/EN). */
export const useLang = () => useContext(LangContext);
