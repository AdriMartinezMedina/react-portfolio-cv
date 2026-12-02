import { useEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import { coreStack, experience, languages, projects, skills, softSkills } from '../data';
import { t } from '../i18n';
import type { CoreTech } from '../types';
import { formatMonths, renderAllSections } from '../utils';
import { Icon } from './Icon';
import { Reveal } from './Reveal';
import { Section } from './Section';

/** Minúsculas y sin tildes, para buscar sin preocuparse de acentos. */
const norm = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();

/**
 * Empresas en las que se ha usado una habilidad, según las etiquetas `tech` de la experiencia.
 * 'SCSS / SASS' cuenta si aparece 'SCSS' o 'SASS'; se ignora lo que va entre paréntesis.
 */
function usedAt(item: string): string[] {
  const parts = item.split('/').map((p) => norm(p.replace(/\(.*\)/, '')));
  return [
    ...new Set(experience.filter((e) => e.tech?.some((t) => parts.includes(norm(t)))).map((e) => e.company)),
  ];
}

/** Proyectos propios en los que aparece una tecnología (según sus etiquetas). */
function usedInProjects(item: string): string[] {
  const parts = item.split('/').map((p) => norm(p.replace(/\(.*\)/, '')));
  return projects.filter((p) => p.tags.some((tag) => parts.includes(norm(tag)))).map((p) => p.title);
}

type Filter = 'all' | 'job' | 'project';

const CEFR = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
const CEFR_NAME = (): Record<string, string> => ({
  A1: t('Básico', 'Beginner'),
  A2: t('Elemental', 'Elementary'),
  B1: t('Intermedio', 'Intermediate'),
  B2: t('Intermedio alto', 'Upper intermediate'),
  C1: t('Avanzado', 'Advanced'),
  C2: t('Maestría', 'Proficient'),
});

/** Nivel de idioma en la escala del MCER: cuántos tramos se rellenan y cómo se describe. */
function cefr(level: string): { filled: number; label: string } {
  const l = level.toLowerCase();
  if (l.includes('nativ') || l.includes('bilingüe')) return { filled: CEFR.length, label: t('Lengua materna', 'Mother tongue') };
  const i = CEFR.findIndex((c) => l.includes(c.toLowerCase()));
  return i >= 0 ? { filled: i + 1, label: CEFR_NAME()[CEFR[i]] } : { filled: 3, label: level };
}

/** Separa el texto entre paréntesis: 'Office (Word, Excel)' -> ['Office', 'Word, Excel']. */
function splitParen(item: string): [string, string | undefined] {
  const m = item.match(/^(.*?)\s*\((.*)\)$/);
  return m ? [m[1], m[2]] : [item, undefined];
}

/** Lleva a la sección de experiencia resaltando los puestos con esta tecnología. */
function showInExperience(tech: string) {
  window.dispatchEvent(new CustomEvent('xp:filter', { detail: tech }));
  renderAllSections();
  document.getElementById('experiencia')?.scrollIntoView({ behavior: 'smooth' });
}

/** Texto oscuro o claro según lo claro que sea el color de fondo. */
function textOn(hex: string): string {
  const n = parseInt(hex.replace('#', ''), 16);
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  return (0.299 * r + 0.587 * g + 0.114 * b) / 255 > 0.6 ? '#111827' : '#ffffff';
}

/** Empresas y periodo en los que se ha usado una tecnología, según la experiencia. */
function usage(tech: CoreTech) {
  const jobs = experience
    .filter((e) => e.tech?.some((t) => tech.match.includes(t)))
    .sort((a, b) => a.start.localeCompare(b.start));
  if (jobs.length === 0) return null;
  const from = jobs[0].start.slice(0, 4);
  const to = jobs.some((j) => !j.end)
    ? t('actualidad', 'present')
    : jobs.map((j) => j.end as string).sort().at(-1)!.slice(0, 4);
  // Meses con esta tecnología, sin contar dos veces los solapes entre empleos
  const months = new Set<number>();
  const toM = (ym: string) => Number(ym.slice(0, 4)) * 12 + Number(ym.slice(5, 7)) - 1;
  const now = new Date();
  jobs.forEach((j) => {
    const end = j.end ? toM(j.end) : now.getFullYear() * 12 + now.getMonth();
    for (let m = toM(j.start); m <= end; m++) months.add(m);
  });
  return {
    period: from === to ? from : `${from} — ${to}`,
    companies: [...new Set(jobs.map((j) => j.company))],
    months: months.size,
  };
}

export function SkillsSection() {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<Filter>('all');
  const inputRef = useRef<HTMLInputElement>(null);
  const q = norm(query);

  const total = skills.reduce((n, g) => n + g.items.length, 0);
  const pro = useMemo(() => new Map(skills.flatMap((g) => g.items).map((i) => [i, usedAt(i)])), []);
  const side = useMemo(() => new Map(skills.flatMap((g) => g.items).map((i) => [i, usedInProjects(i)])), []);
  const shown = (item: string) =>
    filter === 'all' ||
    (filter === 'job' ? (pro.get(item) ?? []).length > 0 : (side.get(item) ?? []).length > 0);
  const uses = useMemo(() => coreStack.map(usage), []);
  const maxMonths = Math.max(1, ...uses.map((u) => u?.months ?? 0));
  const matches = q ? skills.reduce((n, g) => n + g.items.filter((i) => norm(i).includes(q)).length, 0) : 0;

  // Otras secciones (p. ej. Formación) pueden pedir que se busque una tecnología
  useEffect(() => {
    const onSearch = (e: Event) => {
      setFilter('all');
      setQuery((e as CustomEvent<string>).detail);
    };
    window.addEventListener('skills:search', onSearch);
    return () => window.removeEventListener('skills:search', onSearch);
  }, []);

  // Atajo: "/" lleva al buscador (si no se está escribiendo en otro campo)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (e.key !== '/' || t.closest('input, textarea, select, [contenteditable="true"]')) return;
      e.preventDefault();
      inputRef.current?.focus();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <Section
      id="habilidades"
      index={4}
      title={t('Habilidades', 'Skills')}
      subtitle={t('Tecnologías, herramientas y competencias con las que trabajo.', 'Technologies, tools and skills I work with.')}
    >
      {coreStack.length > 0 && (
        <>
          <Reveal as="h3" className="subheading subheading--first">
            {t('Stack principal', 'Core stack')}
          </Reveal>
          <div className="stack-grid">
            {coreStack.map((tech, i) => {
              const use = uses[i];
              return (
                <Reveal
                  as="article"
                  key={tech.name}
                  className="card stack-card"
                  delay={i * 70}
                  style={{ '--brand': tech.color } as CSSProperties}
                >
                  <div className="stack-card__head">
                    <span className="stack-card__logo" style={{ color: textOn(tech.color) }} aria-hidden="true">
                      {tech.label}
                    </span>
                    <div>
                      <h4>{tech.name}</h4>
                      {use && <span className="stack-card__period">{use.period}</span>}
                    </div>
                  </div>
                  {use && (
                    <>
                      <div className="stack-card__time">
                        <strong>{formatMonths(use.months)}</strong>
                        <small>{t('de experiencia profesional', 'of professional experience')}</small>
                        <span className="stack-card__meter" aria-hidden="true">
                          <span style={{ width: `${(use.months / maxMonths) * 100}%` }} />
                        </span>
                      </div>
                      <div className="stack-card__used">
                        <small>{t('Usado en', 'Used at')}</small>
                        <ul>
                          {use.companies.map((c) => (
                            <li key={c}>{c}</li>
                          ))}
                        </ul>
                      </div>
                      {(() => {
                        const own = projects.filter((p) => p.tags.some((tag) => tech.match.includes(tag)));
                        return own.length > 0 ? (
                          <div className="stack-card__used stack-card__used--projects">
                            <small>{t('Y en mis proyectos', 'And in my projects')}</small>
                            <ul>
                              {own.map((p) => (
                                <li key={p.id}>
                                  <a href="#proyectos">{p.title}</a>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ) : null;
                      })()}
                      <button
                        type="button"
                        className="stack-card__go no-print"
                        onClick={() => showInExperience(tech.match[0])}
                      >
                        {t('Ver puestos', 'See roles')} <Icon name="arrow" size={14} />
                      </button>
                    </>
                  )}
                </Reveal>
              );
            })}
          </div>
        </>
      )}

      <Reveal as="h3" className="subheading">
        {t('Tecnologías y herramientas', 'Technologies and tools')} <span className="subheading__count">{total}</span>
      </Reveal>

      <Reveal className="skills-toolbar no-print">
        <label className="search">
          <Icon name="search" size={18} />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === 'Escape' && setQuery('')}
            placeholder={t('Busca una tecnología… (p. ej. SQL)', 'Search a technology… (e.g. SQL)')}
            aria-label={t('Buscar una tecnología o herramienta', 'Search a technology or tool')}
          />
          {query ? (
            <button type="button" className="search__clear" onClick={() => setQuery('')} aria-label={t('Borrar búsqueda', 'Clear search')}>
              <Icon name="close" size={14} />
            </button>
          ) : (
            <kbd aria-hidden="true">/</kbd>
          )}
        </label>
        <p className="skills-toolbar__info" aria-live="polite">
          {q
            ? matches > 0
              ? `${matches} ${matches === 1 ? t('coincidencia', 'match') : t('coincidencias', 'matches')}`
              : t(`Sin coincidencias para «${query.trim()}»`, `No matches for “${query.trim()}”`)
            : t('Escribe para resaltar dónde aparece', 'Type to highlight where it appears')}
        </p>
        <div className="skills-filter" role="group" aria-label={t('Resaltar tecnologías', 'Highlight technologies')}>
          {(
            [
              ['all', t('Todas', 'All'), null],
              ['job', t('En un trabajo', 'In a job'), 'pro-dot'],
              ['project', t('En mis proyectos', 'In my projects'), 'side-dot'],
            ] as const
          ).map(([value, label, dot]) => {
            const items = skills.flatMap((g) => g.items);
            const count =
              value === 'all'
                ? items.length
                : items.filter((i) => ((value === 'job' ? pro : side).get(i) ?? []).length > 0).length;
            return (
            <button
              key={value}
              type="button"
              className={filter === value ? 'is-active' : undefined}
              aria-pressed={filter === value}
              onClick={() => setFilter(value)}
            >
              {dot && <span className={dot} aria-hidden="true" />}
              {label}
              <span className="skills-filter__count">{count}</span>
            </button>
            );
          })}
        </div>
      </Reveal>

      <div className="skills-masonry">
        {skills.map((group, i) => {
          const groupHits = q ? group.items.filter((item) => norm(item).includes(q)).length : 0;
          const groupShown = group.items.filter(shown).length;
          const groupDim = (q && groupHits === 0) || groupShown === 0;
          return (
            <Reveal
              as="article"
              key={group.category}
              className={`card skill-card ${groupDim ? 'is-dim' : ''}`}
              delay={(i % 3) * 90}
            >
              <header className="skill-card__head">
                <span className="icon-tile icon-tile--soft">
                  <Icon name={group.icon ?? 'code'} size={20} />
                </span>
                <h3>{group.category}</h3>
                <span className="count">{group.items.length}</span>
              </header>
              <div className="tags">
                {group.items.map((item) => {
                  const companies = pro.get(item) ?? [];
                  const own = side.get(item) ?? [];
                  const where = [
                    companies.length ? t(`Usada en: ${companies.join(', ')}`, `Used at: ${companies.join(', ')}`) : '',
                    own.length ? t(`Proyectos: ${own.join(', ')}`, `Projects: ${own.join(', ')}`) : '',
                  ]
                    .filter(Boolean)
                    .join(' · ');
                  const [main, sub] = splitParen(item);
                  const state = q
                    ? norm(item).includes(q)
                      ? 'is-match'
                      : 'is-dim'
                    : shown(item)
                      ? ''
                      : 'is-dim';
                  return (
                    <span
                      key={item}
                      className={`tag tag--lg ${companies.length ? 'tag--pro' : own.length ? 'tag--side' : ''} ${state}`}
                      title={where || undefined}
                    >
                      {main}
                      {sub && <small className="tag__sub">{sub}</small>}
                      {where && <span className="sr-only"> ({where})</span>}
                    </span>
                  );
                })}
              </div>
            </Reveal>
          );
        })}
      </div>

      <div className="skills-bottom">
        {softSkills.length > 0 && (
          <Reveal as="article" className="card skill-card">
            <header className="skill-card__head">
              <span className="icon-tile icon-tile--soft">
                <Icon name="users" size={20} />
              </span>
              <h3>{t('Competencias personales', 'Soft skills')}</h3>
            </header>
            <ul className="check-list soft-list">
              {softSkills.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </Reveal>
        )}

        {languages.length > 0 && (
          <Reveal as="article" className="card skill-card" delay={100}>
            <header className="skill-card__head">
              <span className="icon-tile icon-tile--soft">
                <Icon name="globe" size={20} />
              </span>
              <h3>{t('Idiomas', 'Languages')}</h3>
              <span className="lang-scale">{t('Escala MCER', 'CEFR scale')}</span>
            </header>
            <ul className="lang-list">
              {languages.map((l) => {
                const lv = cefr(l.level);
                return (
                  <li key={l.name}>
                    <div className="lang-list__row">
                      <span>{l.name}</span>
                      <span className="lang-list__level">
                        {l.level}
                        {lv.label !== l.level && <small> · {lv.label}</small>}
                      </span>
                    </div>
                    <span className="cefr" aria-hidden="true">
                      {CEFR.map((c, k) => (
                        <span key={c} className={k < lv.filled ? 'is-on' : ''} style={{ '--k': k } as CSSProperties}>
                          {c}
                        </span>
                      ))}
                    </span>
                  </li>
                );
              })}
            </ul>
          </Reveal>
        )}
      </div>
    </Section>
  );
}
