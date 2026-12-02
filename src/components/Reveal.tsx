import { createElement, type CSSProperties, type HTMLAttributes } from 'react';
import { useInView } from '../hooks';

type Tag = 'div' | 'li' | 'article' | 'figure' | 'header' | 'aside' | 'section' | 'h2' | 'h3';

interface Props extends HTMLAttributes<HTMLElement> {
  /** Etiqueta HTML que se renderiza (div por defecto). */
  as?: Tag;
  /** Retraso de la animación de entrada en milisegundos. */
  delay?: number;
}

/** Envuelve contenido que aparece con una animación suave al entrar en pantalla. */
export function Reveal({ as = 'div', delay = 0, className = '', style, ...rest }: Props) {
  const [ref, inView] = useInView<HTMLElement>();
  return createElement(as, {
    ref,
    className: ['reveal', inView && 'is-visible', className].filter(Boolean).join(' '),
    style: { ...style, '--d': `${delay}ms` } as CSSProperties,
    ...rest,
  });
}
