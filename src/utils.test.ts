import { afterEach, describe, expect, it } from 'vitest';
import { saveLang } from './i18n';
import { duration, formatDate, formatMonths, formatRange, initials, jobId, monthsBetween, slug } from './utils';

afterEach(() => saveLang('es'));

describe('fechas y duraciones', () => {
  it('cuenta los meses incluyendo el de inicio y el de fin', () => {
    expect(monthsBetween('2021-08', '2025-11')).toBe(52);
    expect(monthsBetween('2026-06', '2026-06')).toBe(1);
  });

  it('expresa los meses en años y meses, en español e inglés', () => {
    expect(formatMonths(52)).toBe('4 años 4 meses');
    expect(formatMonths(13)).toBe('1 año 1 mes');
    expect(duration('2021-03', '2021-05')).toBe('3 meses');

    saveLang('en');
    expect(formatMonths(52)).toBe('4 years 4 months');
    expect(formatMonths(1)).toBe('1 month');
  });

  it('formatea fechas AAAA-MM y rangos, con "Actualidad" si no hay fin', () => {
    expect(formatDate('2024-03')).toBe('mar 2024');
    expect(formatRange('2025-11')).toBe('nov 2025 — Actualidad');

    saveLang('en');
    expect(formatDate('2024-03')).toBe('Mar 2024');
    expect(formatRange('2025-11')).toBe('Nov 2025 — Present');
  });
});

describe('textos', () => {
  it('saca las iniciales de las dos primeras palabras', () => {
    expect(initials('Adrián Martínez Medina')).toBe('AM');
    expect(initials('Grupo Dynasoft')).toBe('GD');
  });

  it('genera ids sin tildes ni espacios', () => {
    expect(slug('Soft Line Informática')).toBe('soft-line-informatica');
    expect(jobId({ company: 'Grupo Dynasoft', role: '', start: '2026-06' })).toBe('xp-grupo-dynasoft-2026-06');
  });
});
