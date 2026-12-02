/**
 * Comprueba que el contenido de la web es coherente: fechas válidas, ids únicos, capturas que existen
 * y que la versión en inglés está completa (cada texto en español tiene su traducción y ninguna
 * traducción apunta a algo que ya no existe).
 */
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import * as en from './en';
import { navLinks } from './navigation';
import { awards, education, experience, languages, profile, recommendations, skills } from './profile';
import { projects } from './projects';

const YM = /^\d{4}-(0[1-9]|1[0-2])$/;
const marks = (text: string) => (text.match(/\*\*/g)?.length ?? 0) / 2;
const plain = (text: string) => text.replace(/\*\*/g, '');

describe('fechas', () => {
  const dated = [...experience, ...education];

  it.each(dated.map((d) => [d.start, d.end] as const))('%s → %s tiene formato AAAA-MM y orden correcto', (start, end) => {
    expect(start).toMatch(YM);
    if (end) {
      expect(end).toMatch(YM);
      expect(end >= start).toBe(true);
    }
  });

  it('los proyectos y premios tienen fecha AAAA-MM', () => {
    [...projects, ...awards].forEach((x) => expect(x.date).toMatch(YM));
  });
});

describe('proyectos', () => {
  it('tienen ids únicos', () => {
    const ids = projects.map((p) => p.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('sus capturas existen en /public', () => {
    projects
      .filter((p) => p.image)
      .forEach((p) => expect(existsSync(resolve('public', p.image!.replace(/^\//, ''))), p.image).toBe(true));
  });

  it('hay como mucho un proyecto destacado en grande', () => {
    expect(projects.filter((p) => p.featured).length).toBeLessThanOrEqual(1);
  });
});

describe('versión en inglés', () => {
  it('cada puesto, proyecto, estudio, premio y recomendación tiene traducción', () => {
    experience.forEach((e) => expect(en.enExperience[e.company], e.company).toBeDefined());
    projects.forEach((p) => expect(en.enProjects[p.id], p.id).toBeDefined());
    education.forEach((e) => expect(en.enEducation[e.start], e.title).toBeDefined());
    awards.forEach((a) => expect(en.enAwards[a.date], a.title).toBeDefined());
    recommendations.forEach((r) => expect(en.enRecommendations[r.author], r.author).toBeDefined());
    skills.forEach((g) => expect(en.enSkillCategories[g.category], g.category).toBeDefined());
    languages.forEach((l) => expect(en.enLanguages[l.name], l.name).toBeDefined());
    navLinks.forEach((l) => expect(en.enNav[l.id], l.id).toBeDefined());
  });

  it('ninguna traducción apunta a algo que ya no existe', () => {
    const keys = (o: object) => Object.keys(o);
    expect(keys(en.enExperience).filter((k) => !experience.some((e) => e.company === k))).toEqual([]);
    expect(keys(en.enProjects).filter((k) => !projects.some((p) => p.id === k))).toEqual([]);
    expect(keys(en.enEducation).filter((k) => !education.some((e) => e.start === k))).toEqual([]);
    expect(keys(en.enRecommendations).filter((k) => !recommendations.some((r) => r.author === k))).toEqual([]);
  });

  it('los párrafos y listas traducidos tienen tantos elementos como el original', () => {
    expect(en.enProfile.about).toHaveLength(profile.about.length);
    expect(en.enProfile.highlights).toHaveLength(profile.highlights?.length ?? 0);
    experience.forEach((e) => {
      const tr = en.enExperience[e.company];
      if (e.achievements && tr.achievements) expect(tr.achievements).toHaveLength(e.achievements.length);
      if (e.caseStudy) {
        expect(tr.caseStudy, `caso de estudio de ${e.company}`).toBeDefined();
        expect(tr.caseStudy!.actions).toHaveLength(e.caseStudy.actions.length);
        expect(tr.caseStudy!.results).toHaveLength(e.caseStudy.results.length);
      }
    });
  });
});

describe('recomendaciones', () => {
  const all = [
    ...recommendations,
    ...recommendations.map((r) => ({ ...r, ...en.enRecommendations[r.author] })),
  ];

  it('cada punto destacado tiene su frase marcada en la cita (para iluminarla al pasar el ratón)', () => {
    all.forEach((r) => expect(marks(r.text)).toBe(r.highlights?.length ?? 0));
  });

  it('la cita aparece tal cual en la carta completa (para marcar el "Fragmento citado")', () => {
    all.forEach((r) => expect(r.fullText?.map(plain)).toContain(plain(r.text)));
  });
});
