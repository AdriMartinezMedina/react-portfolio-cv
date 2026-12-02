import { Fragment } from 'react';

/** Convierte **texto** en <strong>texto</strong> (para resaltar partes de un párrafo desde los datos). */
export function RichText({ text }: { text: string }) {
  return (
    <>
      {text.split('**').map((part, i) =>
        i % 2 === 1 ? <strong key={i}>{part}</strong> : <Fragment key={i}>{part}</Fragment>,
      )}
    </>
  );
}
