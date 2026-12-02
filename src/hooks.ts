import { useEffect, useRef, useState } from 'react';

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Devuelve true (una sola vez) cuando el elemento entra en pantalla.
 * Usa un margen en vez de un porcentaje del elemento, para que funcione también con bloques muy altos.
 */
export function useInView<T extends Element>(rootMargin = '0px 0px -12% 0px') {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || inView) return;
    if (!('IntersectionObserver' in window)) {
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { rootMargin },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [inView, rootMargin]);

  return [ref, inView] as const;
}

/** Cuenta de 0 a `target` cuando `start` pasa a true. */
export function useCountUp(target: number, start: boolean, duration = 1400) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!start) return;
    if (prefersReducedMotion()) {
      setValue(target);
      return;
    }
    let frame = 0;
    const t0 = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - t0) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setValue(Math.round(target * eased));
      if (p < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [target, start, duration]);

  return value;
}

/**
 * Efecto máquina de escribir: escribe, espera, borra y pasa al siguiente texto.
 * Con "reducir movimiento" (o un solo texto) devuelve el primero sin animar.
 */
export function useTypewriter(words: string[], { type = 70, erase = 35, hold = 1800, gap = 350 } = {}) {
  const [text, setText] = useState(words[0] ?? '');

  useEffect(() => {
    if (words.length < 2 || prefersReducedMotion()) {
      setText(words[0] ?? '');
      return;
    }
    let word = 0;
    let len = words[0].length;
    let deleting = false;
    let timer: ReturnType<typeof setTimeout>;

    const tick = () => {
      const current = words[word];
      if (!deleting && len === current.length) {
        deleting = true;
        timer = setTimeout(tick, hold);
        return;
      }
      if (deleting && len === 0) {
        deleting = false;
        word = (word + 1) % words.length;
        timer = setTimeout(tick, gap);
        return;
      }
      len += deleting ? -1 : 1;
      setText(words[word].slice(0, len));
      timer = setTimeout(tick, deleting ? erase : type);
    };

    // Empieza mostrando el primer texto completo y luego lo borra
    timer = setTimeout(tick, hold);
    return () => clearTimeout(timer);
  }, [words, type, erase, hold, gap]);

  return text;
}

/** Fecha y hora actuales, refrescadas cada `every` ms (para relojes en pantalla). */
export function useNow(every = 20000) {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), every);
    return () => clearInterval(id);
  }, [every]);
  return now;
}

/** Hora (HH:MM), día de la semana (0 = domingo) y hora entera en una zona horaria concreta. */
export function zonedTime(now: Date, timeZone: string) {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone,
    hour: '2-digit',
    minute: '2-digit',
    weekday: 'short',
    hourCycle: 'h23',
  }).formatToParts(now);
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? '';
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  return {
    label: `${get('hour')}:${get('minute')}`,
    hour: Number(get('hour')),
    weekday: days.indexOf(get('weekday')),
  };
}
