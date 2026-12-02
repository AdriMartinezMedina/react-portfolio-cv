/**
 * Contenido de la web en el idioma actual.
 * Los componentes importan desde aquí; los datos se editan en profile.ts, projects.ts y en.ts.
 */
import type { Lang } from '../i18n';
import { getLang } from '../i18n';
import * as en from './en';
import { navLinks as esNav } from './navigation';
import * as es from './profile';
import { projects as esProjects } from './projects';

/** Aplica la traducción de cada elemento buscándola por su clave. */
function byKey<T extends object>(list: T[], key: (item: T) => string, tr: Record<string, Partial<T>>): T[] {
  return list.map((item) => ({ ...item, ...tr[key(item)] }));
}

function build(lang: Lang) {
  if (lang === 'es') {
    return { ...es, projects: esProjects, navLinks: esNav };
  }
  return {
    ...es,
    profile: { ...es.profile, ...en.enProfile },
    experience: byKey(es.experience, (e) => e.company, en.enExperience),
    education: byKey(es.education, (e) => e.start, en.enEducation),
    awards: byKey(es.awards, (a) => a.date, en.enAwards),
    recommendations: byKey(es.recommendations, (r) => r.author, en.enRecommendations),
    skills: es.skills.map((g) => ({ ...g, category: en.enSkillCategories[g.category] ?? g.category })),
    softSkills: en.enSoftSkills.length ? en.enSoftSkills : es.softSkills,
    languages: byKey(es.languages, (l) => l.name, en.enLanguages),
    projects: byKey(esProjects, (p) => p.id, en.enProjects),
    navLinks: esNav.map((l) => ({ ...l, label: en.enNav[l.id] ?? l.label })),
  };
}

// Exportaciones "vivas": cambian al llamar a applyLang()
let data = build(getLang());
export let profile = data.profile;
export let experience = data.experience;
export let education = data.education;
export let certifications = data.certifications;
export let awards = data.awards;
export let recommendations = data.recommendations;
export let skills = data.skills;
export let coreStack = data.coreStack;
export let softSkills = data.softSkills;
export let languages = data.languages;
export let projects = data.projects;
export let navLinks = data.navLinks;

export function applyLang(lang: Lang) {
  data = build(lang);
  ({
    profile,
    experience,
    education,
    certifications,
    awards,
    recommendations,
    skills,
    coreStack,
    softSkills,
    languages,
    projects,
    navLinks,
  } = data);
}
