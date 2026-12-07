import { t } from './i18n';
import type { Experience } from './types';

const MONTHS_ES = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
const MONTHS_EN = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** '2024-03' -> 'mar 2024' */
export function formatDate(value?: string): string {
  if (!value) return t('Actualidad', 'Present');
  const [year, month] = value.split('-');
  if (!month) return year;
  const months = t('es', 'en') === 'en' ? MONTHS_EN : MONTHS_ES;
  return `${months[Number(month) - 1] ?? ''} ${year}`.trim();
}

export function formatRange(start: string, end?: string): string {
  return `${formatDate(start)} — ${formatDate(end)}`;
}

/** Meses entre dos fechas 'AAAA-MM', ambos incluidos (sin fin = hasta hoy). */
export function monthsBetween(start: string, end?: string): number {
  const [sy, sm] = start.split('-').map(Number);
  const now = new Date();
  const [ey, em] = end ? end.split('-').map(Number) : [now.getFullYear(), now.getMonth() + 1];
  return (ey - sy) * 12 + ((em || 1) - (sm || 1)) + 1;
}

/** 52 -> '4 años 4 meses' */
export function formatMonths(total: number): string {
  const years = Math.floor(total / 12);
  const months = total % 12;
  const parts: string[] = [];
  if (years) parts.push(`${years} ${years === 1 ? t('año', 'year') : t('años', 'years')}`);
  if (months) parts.push(`${months} ${months === 1 ? t('mes', 'month') : t('meses', 'months')}`);
  return parts.join(' ');
}

/** Duración aproximada, p. ej. '1 año 4 meses' */
export function duration(start: string, end?: string): string {
  return formatMonths(monthsBetween(start, end));
}

export function initials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join('');
}

/**
 * Convierte rutas de /public ('/avatar.jpg') en rutas válidas con la base de Vite
 * (hoy '/', con dominio propio; sin él, en GitHub Pages la web viviría en /react-portfolio-cv/).
 * Las URLs externas (https://...) se devuelven sin cambios.
 */
export function asset(path: string): string {
  if (!path.startsWith('/') || path.startsWith('//')) return path;
  return import.meta.env.BASE_URL + path.slice(1);
}

/** Texto apto para un id de HTML: minúsculas, sin tildes y con guiones. */
export const slug = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

/** Ancla de cada puesto en la sección de experiencia. */
export const jobId = (job: Experience) => `xp-${slug(job.company)}-${job.start}`;

/**
 * Dibuja todas las secciones (desactiva content-visibility) antes de saltar a una de ellas,
 * para que la posición de destino se calcule con las alturas reales.
 */
export function renderAllSections() {
  document.documentElement.classList.add('cv-off');
}
