import type { ReactNode } from 'react';
import { Reveal } from './Reveal';

interface Props {
  id: string;
  title: string;
  subtitle?: string;
  /** Número que aparece en la cabecera (01, 02…). */
  index?: number;
  children: ReactNode;
}

export function Section({ id, title, subtitle, index, children }: Props) {
  return (
    <section id={id} className="section">
      <div className="container">
        <Reveal as="header" className="section__header">
          <p className="section__eyebrow" aria-hidden="true">
            {index !== undefined && <span>{String(index).padStart(2, '0')}</span>}
            {'// '}
            {title.toLowerCase()}
          </p>
          <h2 className="section__title">{title}</h2>
          {subtitle && <p className="section__subtitle">{subtitle}</p>}
        </Reveal>
        {children}
      </div>
    </section>
  );
}
