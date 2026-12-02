import { useEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import { coreStack, experience, languages, skills, softSkills } from '../data/profile';
import type { CoreTech } from '../types';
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

/** Convierte el nivel de idioma en un porcentaje para la barra. */
function levelPercent(level: string): number {
  const l = level.toLowerCase();
  if (l.includes('nativ') || l.includes('bilingüe')) return 100;
  const map: Record<string, number> = { c2: 95, c1: 85, b2: 70, b1: 55, a2: 35, a1: 20 };
  const code = Object.keys(map).find((k) => l.includes(k));
  return code ? map[code] : 50;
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
    ? 'actualidad'
    : jobs.map((j) => j.end as string).sort().at(-1)!.slice(0, 4);
  return {
    period: from === to ? from : `${from} — ${to}`,
    companies: [...new Set(jobs.map((j) => j.company))],
  };
}

export function SkillsSection() {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const q = norm(query);

  const total = skills.reduce((n, g) => n + g.items.length, 0);
  const pro = useMemo(() => new Map(skills.flatMap((g) => g.items).map((i) => [i, usedAt(i)])), []);
  const matches = q ? skills.reduce((n, g) => n + g.items.filter((i) => norm(i).includes(q)).length, 0) : 0;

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
      title="Habilidades"
      subtitle="Tecnologías, herramientas y competencias con las que trabajo."
    >
      {coreStack.length > 0 && (
        <>
          <Reveal as="h3" className="subheading subheading--first">
            Stack principal
          </Reveal>
          <div className="stack-grid">
            {coreStack.map((tech, i) => {
              const use = usage(tech);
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
                    <div className="stack-card__used">
                      <small>Usado en</small>
                      <ul>
                        {use.companies.map((c) => (
                          <li key={c}>{c}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </Reveal>
              );
            })}
          </div>
        </>
      )}

      <Reveal as="h3" className="subheading">
        Tecnologías y herramientas <span className="subheading__count">{total}</span>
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
            placeholder="Busca una tecnología… (p. ej. SQL)"
            aria-label="Buscar una tecnología o herramienta"
          />
          {query ? (
            <button type="button" className="search__clear" onClick={() => setQuery('')} aria-label="Borrar búsqueda">
              <Icon name="close" size={14} />
            </button>
          ) : (
            <kbd aria-hidden="true">/</kbd>
          )}
        </label>
        <p className="skills-toolbar__info" aria-live="polite">
          {q
            ? matches > 0
              ? `${matches} ${matches === 1 ? 'coincidencia' : 'coincidencias'}`
              : `Sin coincidencias para «${query.trim()}»`
            : 'Escribe para resaltar dónde aparece'}
        </p>
        <span className="skills-legend">
          <span className="pro-dot" aria-hidden="true" /> Usada en un trabajo
        </span>
      </Reveal>

      <div className="skills-masonry">
        {skills.map((group, i) => {
          const groupHits = q ? group.items.filter((item) => norm(item).includes(q)).length : 0;
          return (
            <Reveal
              as="article"
              key={group.category}
              className={`card skill-card ${q && groupHits === 0 ? 'is-dim' : ''}`}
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
                  const state = q ? (norm(item).includes(q) ? 'is-match' : 'is-dim') : '';
                  return (
                    <span
                      key={item}
                      className={`tag tag--lg ${companies.length ? 'tag--pro' : ''} ${state}`}
                      title={companies.length ? `Usada en: ${companies.join(', ')}` : undefined}
                    >
                      {item}
                      {companies.length > 0 && <span className="sr-only"> (usada en {companies.join(', ')})</span>}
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
              <h3>Competencias personales</h3>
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
              <h3>Idiomas</h3>
            </header>
            <ul className="lang-list">
              {languages.map((l) => (
                <li key={l.name}>
                  <div className="lang-list__row">
                    <span>{l.name}</span>
                    <span className="lang-list__level">{l.level}</span>
                  </div>
                  <span className="bar" aria-hidden="true">
                    <span style={{ width: `${levelPercent(l.level)}%` }} />
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>
        )}
      </div>
    </Section>
  );
}
