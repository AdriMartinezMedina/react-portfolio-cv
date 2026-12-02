/**
 * Idioma de la web (español / inglés).
 *
 * - Los textos de la interfaz se escriben en los componentes como t('Español', 'English').
 * - El contenido del CV está en src/data/profile.ts (español) y su traducción en src/data/en.ts.
 * - Al cambiar de idioma la web se vuelve a pintar entera, así que basta con leer el idioma actual.
 */
export type Lang = 'es' | 'en';

const STORAGE_KEY = 'portfolio:lang';

/** Idioma inicial: ?lang=en en la URL > elección guardada > idioma del navegador. */
export function detectLang(): Lang {
  try {
    const param = new URLSearchParams(window.location.search).get('lang');
    if (param === 'es' || param === 'en') return param;
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'es' || saved === 'en') return saved;
  } catch {
    /* sin acceso a la URL o al almacenamiento */
  }
  // Español, catalán, gallego o euskera -> español; cualquier otro idioma -> inglés
  const nav = typeof navigator !== 'undefined' ? navigator.language.toLowerCase() : 'es';
  return /^(es|ca|gl|eu)\b/.test(nav) ? 'es' : 'en';
}

let current: Lang = typeof window !== 'undefined' ? detectLang() : 'es';

export const getLang = () => current;

export function saveLang(lang: Lang) {
  current = lang;
  try {
    localStorage.setItem(STORAGE_KEY, lang);
    // Mantiene ?lang= en la URL si ya estaba, para que el enlace compartido sea coherente
    const url = new URL(window.location.href);
    if (url.searchParams.has('lang')) {
      url.searchParams.set('lang', lang);
      window.history.replaceState(null, '', url);
    }
  } catch {
    /* almacenamiento no disponible */
  }
}

/** Texto según el idioma actual. */
export const t = (es: string, en: string) => (current === 'en' ? en : es);

/** Locale para Intl (fechas, horas…). */
export const locale = () => (current === 'en' ? 'en-GB' : 'es-ES');
