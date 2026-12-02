import { useState } from 'react';
import { experience, recommendations } from '../data';
import { recommendations as originalRecommendations } from '../data/profile';
import { getLang, t } from '../i18n';
import type { Recommendation } from '../types';
import { formatRange, initials, jobId } from '../utils';
import { Icon } from './Icon';
import { Reveal } from './Reveal';
import { RichText } from './RichText';
import { Section } from './Section';

const plain = (s: string) => s.replace(/\*\*/g, '').trim();

/** Carta completa con aspecto de documento; el párrafo citado arriba queda marcado. */
function Letter({ reco }: { reco: Recommendation }) {
  // En inglés se puede alternar entre la traducción y la carta original en español
  const original = originalRecommendations.find((r) => r.author === reco.author);
  const canShowOriginal = getLang() === 'en' && !!original?.fullText?.length;
  const [showOriginal, setShowOriginal] = useState(false);
  if (!reco.fullText || reco.fullText.length === 0) return null;
  const shown = showOriginal && original ? original : reco;
  const quoted = plain(shown.text);

  return (
    <details className="letter">
      <summary>
        <Icon name="file" size={16} />
        <span className="letter__open">{t('Leer carta completa', 'Read full letter')}</span>
        <span className="letter__close">{t('Ocultar carta', 'Hide letter')}</span>
        <span className="letter__chevron" aria-hidden="true" />
      </summary>
      <div className="letter__paper">
        <header className="letter__head">
          <span className="letter__kind">{t('Carta de recomendación', 'Recommendation letter')}</span>
          {canShowOriginal ? (
            <button type="button" className="letter__lang" onClick={() => setShowOriginal((v) => !v)}>
              <Icon name="globe" size={13} />
              {showOriginal ? 'Show English translation' : 'Translated from Spanish · Show original'}
            </button>
          ) : (
            reco.company && <span>{reco.company}</span>
          )}
        </header>
        {(shown.fullText ?? []).map((p, j) =>
          plain(p) === quoted ? (
            <p key={j} className="letter__quoted">
              <span className="letter__tag">
                {showOriginal ? 'Fragmento citado (quoted excerpt)' : t('Fragmento citado', 'Quoted excerpt')}
              </span>
              {p}
            </p>
          ) : (
            <p key={j}>{p}</p>
          ),
        )}
        <footer className="letter__sign">
          <span className="quote__avatar quote__avatar--sm" aria-hidden="true">
            {initials(reco.author)}
          </span>
          <span>
            <strong>{reco.author}</strong>
            <small>
              {reco.role}
              {reco.company && t(` en ${reco.company}`, ` at ${reco.company}`)}
            </small>
          </span>
        </footer>
      </div>
    </details>
  );
}

function RecommendationItem({ reco, delay }: { reco: Recommendation; delay: number }) {
  // Frase de la cita que se ilumina al señalar un punto destacado (van en el mismo orden)
  const [hl, setHl] = useState<number | null>(null);
  // Puesto compartido: el trabajo de la experiencia en la misma empresa
  const job = reco.company ? experience.find((e) => e.company === reco.company) : undefined;
  const marks = (reco.text.match(/\*\*/g)?.length ?? 0) / 2;

  return (
    <Reveal as="article" className="reco" delay={delay}>
      <figure className="card quote">
        <div className="quote__top">
          <span className="quote__mark" aria-hidden="true">
            “
          </span>
          <span className="quote__kind">
            <Icon name="file" size={14} /> {t('Carta de recomendación', 'Recommendation letter')}
          </span>
        </div>
        <blockquote data-hl={hl ?? undefined}>
          <RichText text={reco.text} />
        </blockquote>
        <figcaption>
          <span className="quote__avatar" aria-hidden="true">
            {initials(reco.author)}
          </span>
          <span>
            <strong>{reco.author}</strong>
            <small>
              {reco.role}
              {reco.company && ` · ${reco.company}`}
            </small>
          </span>
        </figcaption>

        <Letter reco={reco} />
      </figure>

      <aside className="reco__aside">
        {job && (
          <div className="card reco__box">
            <small className="reco__label">{t('Trabajamos juntos en', 'We worked together at')}</small>
            <div className="reco__job">
              <span className="xp__logo" aria-hidden="true">
                {initials(job.company)}
              </span>
              <div>
                <strong>{job.company}</strong>
                <span>
                  {job.role}
                  {job.type && ` · ${job.type}`}
                </span>
                <span className="reco__dates">{formatRange(job.start, job.end)}</span>
              </div>
            </div>
            <a href={`#${jobId(job)}`} className="reco__more no-print">
              {t('Ver en mi experiencia', 'See in my experience')} <Icon name="arrow" size={14} />
            </a>
          </div>
        )}

        {reco.highlights && reco.highlights.length > 0 && (
          <div className="card reco__box reco__box--grow">
            <small className="reco__label">{t('Destaca de mí', 'What stands out about me')}</small>
            <ul className="reco__points">
              {reco.highlights.map((h, i) => {
                const linked = i < marks;
                return (
                  <li
                    key={h}
                    className={hl === i ? 'is-on' : ''}
                    onMouseEnter={() => linked && setHl(i)}
                    onMouseLeave={() => setHl(null)}
                    tabIndex={linked ? 0 : undefined}
                    onFocus={() => linked && setHl(i)}
                    onBlur={() => setHl(null)}
                  >
                    <span className="reco__num" aria-hidden="true">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    {h}
                  </li>
                );
              })}
            </ul>
            {marks > 0 && (
              <p className="reco__hint no-print">
                <Icon name="search" size={13} />{' '}
                {t('Pasa el ratón (o el foco) para ver dónde lo dice en la cita.', 'Hover (or focus) to see where the quote says it.')}
              </p>
            )}
          </div>
        )}
      </aside>
    </Reveal>
  );
}

export function Recommendations() {
  if (recommendations.length === 0) return null;

  return (
    <Section id="recomendaciones" title={t('Recomendaciones', 'Recommendations')}
      subtitle={t('Lo que dicen quienes han trabajado conmigo.', 'What people who have worked with me say.')}>
      <div className="recos">
        {recommendations.map((r, i) => (
          <RecommendationItem key={r.author} reco={r} delay={i * 100} />
        ))}
      </div>
    </Section>
  );
}
