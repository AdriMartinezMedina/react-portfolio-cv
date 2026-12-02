import { useEffect, useState } from 'react';
import { locale } from './i18n';

/**
 * Fecha del último cambio de un repositorio público de GitHub (API pública, sin claves).
 * Se guarda en sessionStorage para no repetir la petición en cada visita a la página.
 * Si falla (sin conexión, límite de peticiones…) simplemente no se muestra nada.
 * Con enabled = false no se pide nada (p. ej. hasta que la tarjeta se acerca a la pantalla).
 */
export function useLastPush(repoUrl?: string, enabled = true): string | null {
  const repo = repoUrl?.match(/github\.com\/([^/]+\/[^/#?]+)/)?.[1];
  const [pushedAt, setPushedAt] = useState<string | null>(() =>
    repo ? sessionStorage.getItem(`gh:${repo}`) : null,
  );

  useEffect(() => {
    // En los tests no se hacen peticiones a internet
    if (!enabled || !repo || pushedAt || import.meta.env.MODE === 'test') return;
    const controller = new AbortController();
    fetch(`https://api.github.com/repos/${repo}`, { signal: controller.signal })
      .then((r) => (r.ok ? r.json() : null))
      .then((data: { pushed_at?: string } | null) => {
        if (!data?.pushed_at) return;
        sessionStorage.setItem(`gh:${repo}`, data.pushed_at);
        setPushedAt(data.pushed_at);
      })
      .catch(() => {});
    return () => controller.abort();
  }, [enabled, repo, pushedAt]);

  return pushedAt;
}

/** "hace 3 días", "today"… en el idioma actual. */
export function timeAgo(iso: string): string {
  const days = Math.round((Date.parse(iso) - Date.now()) / 86_400_000);
  const rtf = new Intl.RelativeTimeFormat(locale(), { numeric: 'auto' });
  if (Math.abs(days) < 31) return rtf.format(days, 'day');
  if (Math.abs(days) < 365) return rtf.format(Math.round(days / 30), 'month');
  return rtf.format(Math.round(days / 365), 'year');
}
