import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from 'react';
import { languages, profile } from '../data/profile';
import { useNow, zonedTime } from '../hooks';
import type { IconName } from '../types';
import { Icon } from './Icon';
import { Reveal } from './Reveal';
import { Section } from './Section';

interface Reason {
  id: string;
  /** Texto corto del botón */
  label: string;
  icon: IconName;
  /** Texto del asunto del email */
  subject: string;
  placeholder: string;
  /** Borrador para empezar a escribir */
  template: string;
}

const firstName = profile.name.split(/\s+/)[0];

const reasons: Reason[] = [
  {
    id: 'empleo',
    label: 'Empleo',
    icon: 'briefcase',
    subject: 'Oferta de empleo',
    placeholder: 'Cuéntame el puesto, el equipo y la modalidad (presencial, híbrido o remoto)…',
    template:
      `Hola, ${firstName}:\n\nTe escribo por un puesto de [puesto] en [empresa].\n\n- Modalidad: [presencial / híbrido / remoto]\n- Tecnologías: [stack]\n\n¿Te encaja que hablemos esta semana?`,
  },
  {
    id: 'proyecto',
    label: 'Proyecto',
    icon: 'layers',
    subject: 'Proyecto o colaboración',
    placeholder: 'Cuéntame qué necesitas, para cuándo y cualquier detalle útil…',
    template:
      `Hola, ${firstName}:\n\nTengo un proyecto de [tipo de web o aplicación] y me gustaría contar contigo.\n\n- Qué necesito: [descripción]\n- Plazo aproximado: [fecha]\n\n¿Lo hablamos?`,
  },
  {
    id: 'otro',
    label: 'Otro',
    icon: 'mail',
    subject: 'Contacto',
    placeholder: 'Cuéntame en qué puedo ayudarte…',
    template: `Hola, ${firstName}:\n\n`,
  },
];

const MAX_MESSAGE = 1500;
const MIN_MESSAGE = 10;
const DRAFT_KEY = 'portfolio:contact-draft';

interface Draft {
  name?: string;
  company?: string;
  reasonId?: string;
  message?: string;
}

function loadDraft(): Draft {
  try {
    return JSON.parse(localStorage.getItem(DRAFT_KEY) ?? '{}') as Draft;
  } catch {
    return {};
  }
}

/** Tarjeta de contacto (vCard) para guardarme en la agenda del móvil o del correo. */
function vCard(): string {
  const [first, ...rest] = profile.name.split(/\s+/);
  const city = profile.location.split(',')[0];
  const country = profile.location.split(',').slice(1).join(',').trim();
  const site = typeof window !== 'undefined' ? window.location.href.split('#')[0] : '';
  return [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `N:${rest.join(' ')};${first};;;`,
    `FN:${profile.name}`,
    `TITLE:${profile.role}`,
    `EMAIL;TYPE=INTERNET:${profile.email}`,
    profile.phone && `TEL;TYPE=CELL:${profile.phone.replace(/\s/g, '')}`,
    `ADR;TYPE=WORK:;;;${city};;;${country}`,
    site && `URL:${site}`,
    ...profile.socials.filter((s) => s.icon !== 'mail').map((s) => `URL;TYPE=${s.label}:${s.url}`),
    'END:VCARD',
  ]
    .filter(Boolean)
    .join('\r\n');
}

const vcardFile = `${profile.name
  .toLowerCase()
  .normalize('NFD')
  .replace(/[̀-ͯ]/g, '')
  .replace(/\s+/g, '-')}.vcf`;

const isMac =typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.platform);

interface Method {
  icon: IconName;
  label: string;
  value: string;
  /** Enlace principal (abrir correo, llamar, abrir perfil…) */
  href: string;
  action: string;
  external?: boolean;
  /** Texto que se copia al portapapeles (si se puede copiar) */
  copy?: string;
}

/** Texto legible para cada red: @usuario en GitHub, tu nombre en LinkedIn. */
function socialValue(icon: IconName, url: string): string {
  const clean = url.replace(/\/$/, '');
  const last = decodeURIComponent(clean.split('/').pop() ?? '');
  if (icon === 'github') return `@${last}`;
  if (icon === 'linkedin') return profile.name;
  return decodeURIComponent(clean.replace(/^https?:\/\/(www\.)?/, ''));
}

function buildMethods(): Method[] {
  const methods: Method[] = [
    {
      icon: 'mail',
      label: 'Email',
      value: profile.email,
      href: `mailto:${profile.email}`,
      action: 'Escribir',
      copy: profile.email,
    },
  ];
  if (profile.phone) {
    methods.push({
      icon: 'phone',
      label: 'Teléfono',
      value: profile.phone,
      href: `tel:${profile.phone.replace(/\s/g, '')}`,
      action: 'Llamar',
      copy: profile.phone,
    });
  }
  profile.socials
    .filter((s) => s.icon !== 'mail')
    .forEach((s) => {
      methods.push({
        icon: s.icon,
        label: s.label,
        value: socialValue(s.icon, s.url),
        href: s.url,
        action: s.icon === 'linkedin' ? 'Conectar' : 'Ver perfil',
        external: true,
      });
    });
  return methods;
}

/** Copia al portapapeles y marca "copiado" durante 2 s. */
function useCopy() {
  const [copied, setCopied] = useState(false);
  const copy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
      return true;
    } catch {
      return false;
    }
  };
  return [copied, copy] as const;
}

function ContactMethod({ method }: { method: Method }) {
  const [copied, copy] = useCopy();

  const onCopy = async () => {
    if (method.copy && !(await copy(method.copy))) window.location.href = method.href;
  };

  return (
    <li className="method">
      <span className="icon-tile icon-tile--soft" aria-hidden="true">
        <Icon name={method.icon} size={20} />
      </span>
      <div className="method__text">
        <small>{method.label}</small>
        <a
          href={method.href}
          target={method.external ? '_blank' : undefined}
          rel={method.external ? 'noreferrer' : undefined}
        >
          {/* Permite partir el email justo después de la @ en pantallas estrechas */}
          {method.value.includes('@') && !method.value.startsWith('@') ? (
            <>
              {method.value.split('@')[0]}@<wbr />
              {method.value.split('@')[1]}
            </>
          ) : (
            method.value
          )}
        </a>
      </div>
      <div className="method__actions">
        {method.copy && (
          <button
            type="button"
            className={`icon-btn method__copy ${copied ? 'is-copied' : ''}`}
            onClick={onCopy}
            aria-label={copied ? `${method.label} copiado` : `Copiar ${method.label.toLowerCase()}`}
            title={copied ? '¡Copiado!' : 'Copiar'}
          >
            <Icon name={copied ? 'check' : 'copy'} size={16} />
            <span className="method__toast" aria-hidden="true">
              ¡Copiado!
            </span>
          </button>
        )}
        <a
          href={method.href}
          className="btn btn--ghost btn--sm method__go"
          target={method.external ? '_blank' : undefined}
          rel={method.external ? 'noreferrer' : undefined}
        >
          {method.action}
          <Icon name={method.external ? 'external' : 'arrow'} size={14} />
        </a>
      </div>
      <span className="sr-only" aria-live="polite">
        {copied ? `${method.label} copiado al portapapeles` : ''}
      </span>
    </li>
  );
}

/** Ciudad, hora local en directo e idiomas en los que se puede contactar. */
function ContactInfo() {
  const now = useNow();
  const city = profile.location.split(',')[0];
  const t = profile.timeZone ? zonedTime(now, profile.timeZone) : null;
  const working = t ? t.weekday >= 1 && t.weekday <= 5 && t.hour >= 9 && t.hour < 19 : false;
  const langs = languages.map((l) => l.name.toLowerCase());
  const langText = langs.length > 1 ? `${langs.slice(0, -1).join(', ')} o ${langs.at(-1)}` : langs[0];

  return (
    <dl className="contact-info">
      <div>
        <dt>
          <Icon name="location" size={15} /> Ubicación
        </dt>
        <dd>{profile.location}</dd>
      </div>
      {t && (
        <div>
          <dt>
            <Icon name="clock" size={15} /> Hora en {city}
          </dt>
          <dd>
            <time className="contact-info__time">{t.label}</time>
            <span className={`contact-info__state ${working ? 'is-on' : ''}`}>
              <span className="status-dot" /> {working ? 'Horario laboral' : 'Fuera de horario'}
            </span>
          </dd>
        </div>
      )}
      {langText && (
        <div>
          <dt>
            <Icon name="globe" size={15} /> Idiomas
          </dt>
          <dd>Escríbeme en {langText}</dd>
        </div>
      )}
    </dl>
  );
}

type Errors = Partial<Record<'name' | 'message', string>>;

function MessageForm() {
  const [draft] = useState(loadDraft);
  const [name, setName] = useState(draft.name ?? '');
  const [company, setCompany] = useState(draft.company ?? '');
  const [reasonId, setReasonId] = useState(
    reasons.some((r) => r.id === draft.reasonId) ? draft.reasonId! : reasons[0].id,
  );
  const [message, setMessage] = useState(draft.message ?? '');
  const hasDraft = !!(name.trim() || company.trim() || message.trim());

  // Borrador en este navegador: si se sale de la página, lo escrito no se pierde
  useEffect(() => {
    try {
      if (hasDraft) localStorage.setItem(DRAFT_KEY, JSON.stringify({ name, company, reasonId, message }));
      else localStorage.removeItem(DRAFT_KEY);
    } catch {
      /* almacenamiento no disponible (modo privado, etc.) */
    }
  }, [name, company, reasonId, message, hasDraft]);

  const discardDraft = () => {
    setName('');
    setCompany('');
    setMessage('');
    setReasonId(reasons[0].id);
    setErrors({});
    setTried(false);
    setSent(false);
  };
  const [errors, setErrors] = useState<Errors>({});
  const [tried, setTried] = useState(false);
  const [sent, setSent] = useState(false);
  const [copied, copy] = useCopy();
  const nameRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);

  // Otras secciones pueden dejar elegido un motivo (p. ej. "Hablemos de tu proyecto")
  useEffect(() => {
    const onReason = (e: Event) => {
      const id = (e as CustomEvent<string>).detail;
      if (reasons.some((r) => r.id === id)) setReasonId(id);
    };
    window.addEventListener('contact:reason', onReason);
    return () => window.removeEventListener('contact:reason', onReason);
  }, []);

  const reason = reasons.find((r) => r.id === reasonId) ?? reasons[0];
  const sender = [name.trim(), company.trim()].filter(Boolean).join(' · ');
  const subject = `[Portfolio] ${reason.subject}${sender ? ` — ${sender}` : ''}`;
  const body = `${message.trim()}\n\n${sender ? `— ${sender}` : ''}`.trim();

  const validate = (n = name, m = message): Errors => {
    const e: Errors = {};
    if (!n.trim()) e.name = 'Dime cómo te llamas para poder responderte.';
    if (m.trim().length < MIN_MESSAGE) e.message = `Escribe un mensaje de al menos ${MIN_MESSAGE} caracteres.`;
    return e;
  };

  const submit = (e?: FormEvent) => {
    e?.preventDefault();
    setTried(true);
    const found = validate();
    setErrors(found);
    if (found.name) return nameRef.current?.focus();
    if (found.message) return messageRef.current?.focus();
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  // Ctrl/⌘ + Enter envía desde el mensaje
  const onMessageKey = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) submit();
  };

  const applyTemplate = () => {
    setMessage(reason.template);
    requestAnimationFrame(() => {
      const el = messageRef.current;
      if (!el) return;
      el.focus();
      // Selecciona el primer [hueco] para escribir encima directamente
      const start = reason.template.indexOf('[');
      const end = reason.template.indexOf(']') + 1;
      if (start >= 0 && end > start) el.setSelectionRange(start, end);
      else el.setSelectionRange(el.value.length, el.value.length);
    });
  };

  const gmail = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profile.email)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  const length = message.length;

  return (
    <form className="card contact-form" onSubmit={submit} noValidate>
      <div className="contact-form__head">
        <h3>Envíame un mensaje</h3>
        {hasDraft ? (
          <span className="contact-form__draft" aria-live="polite">
            <Icon name="check" size={13} /> Borrador guardado
            <button type="button" onClick={discardDraft}>
              Descartar
            </button>
          </span>
        ) : (
          <span className="contact-form__step">Tarda menos de un minuto</span>
        )}
      </div>

      <div className="field-row">
        <label className="field">
          <span>
            Nombre <em aria-hidden="true">*</em>
          </span>
          <input
            ref={nameRef}
            type="text"
            name="name"
            autoComplete="name"
            placeholder="Tu nombre"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (tried) setErrors(validate(e.target.value, message));
            }}
            required
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? 'err-name' : undefined}
          />
          {errors.name && (
            <small id="err-name" className="field__error">
              {errors.name}
            </small>
          )}
        </label>

        <label className="field">
          <span>
            Empresa <small className="field__opt">(opcional)</small>
          </span>
          <input
            type="text"
            name="company"
            autoComplete="organization"
            placeholder="Dónde trabajas"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
          />
        </label>
      </div>

      <fieldset className="field">
        <legend>Motivo</legend>
        <div className="reasons">
          {reasons.map((r) => (
            <label key={r.id} className={`reason ${reasonId === r.id ? 'is-active' : ''}`}>
              <input
                type="radio"
                name="reason"
                value={r.id}
                checked={reasonId === r.id}
                onChange={() => setReasonId(r.id)}
              />
              <Icon name={r.icon} size={16} />
              {r.label}
            </label>
          ))}
        </div>
      </fieldset>

      <label className="field">
        <span className="field__label-row">
          <span>
            Mensaje <em aria-hidden="true">*</em>
          </span>
          {!message.trim() && (
            <button type="button" className="field__link" onClick={applyTemplate}>
              <Icon name="file" size={14} /> Usar plantilla
            </button>
          )}
        </span>
        <textarea
          ref={messageRef}
          name="message"
          rows={7}
          maxLength={MAX_MESSAGE}
          placeholder={reason.placeholder}
          value={message}
          onChange={(e) => {
            setMessage(e.target.value);
            if (tried) setErrors(validate(name, e.target.value));
          }}
          onKeyDown={onMessageKey}
          required
          aria-invalid={!!errors.message}
          aria-describedby={`count-msg${errors.message ? ' err-msg' : ''}`}
        />
        <span className="field__foot">
          {errors.message ? (
            <small id="err-msg" className="field__error">
              {errors.message}
            </small>
          ) : (
            <small className="field__hint">
              <kbd>{isMac ? '⌘' : 'Ctrl'}</kbd> + <kbd>Enter</kbd> para enviar
            </small>
          )}
          <small id="count-msg" className={`field__count ${length > MAX_MESSAGE * 0.9 ? 'is-near' : ''}`}>
            {length} / {MAX_MESSAGE}
          </small>
        </span>
      </label>

      <button type="submit" className="btn btn--primary btn--glow contact-form__submit">
        <Icon name="send" size={18} /> {sent ? 'Abrir de nuevo el email' : 'Preparar email'}
      </button>

      <div className="contact-form__note" aria-live="polite">
        {sent ? (
          <div className="contact-form__sent">
            <p>
              <Icon name="check" size={16} /> Se ha abierto tu aplicación de correo con el mensaje listo.
              <br />
              ¿No se ha abierto? Usa una de estas opciones:
            </p>
            <div className="contact-form__alt">
              <a href={gmail} target="_blank" rel="noreferrer" className="btn btn--ghost btn--sm">
                <Icon name="external" size={14} /> Abrir en Gmail
              </a>
              <button
                type="button"
                className="btn btn--ghost btn--sm"
                onClick={() => copy(`Para: ${profile.email}\nAsunto: ${subject}\n\n${body}`)}
              >
                <Icon name={copied ? 'check' : 'copy'} size={14} /> {copied ? '¡Copiado!' : 'Copiar mensaje'}
              </button>
            </div>
          </div>
        ) : (
          <p>Se abrirá tu aplicación de correo con el mensaje ya redactado para que solo tengas que enviarlo.</p>
        )}
      </div>
    </form>
  );
}

export function Contact() {
  const methods = buildMethods();

  return (
    <Section
      id="contacto"
      index={6}
      title="Contacto"
      subtitle="¿Tienes una oferta o un proyecto en mente? Me encantará escucharte."
    >
      <Reveal className="contact">
        <div className="contact__glow" aria-hidden="true" />

        <div className="contact__intro">
          {profile.availability && (
            <span className="badge badge--success">
              <span className="dot" /> {profile.availability}
            </span>
          )}
          <h3 className="contact__title">
            ¿Trabajamos <span className="gradient-text">juntos</span>?
          </h3>
          <p className="contact__text">
            Si buscas un desarrollador para tu equipo o tu proyecto, escríbeme y hablamos. Puedes usar el formulario o
            cualquiera de estas vías:
          </p>

          <ul className="methods">
            {methods.map((m) => (
              <ContactMethod key={m.label} method={m} />
            ))}
          </ul>

          <ContactInfo />

          <a
            href={`data:text/vcard;charset=utf-8,${encodeURIComponent(vCard())}`}
            download={vcardFile}
            className="vcard no-print"
          >
            <span className="icon-tile icon-tile--soft" aria-hidden="true">
              <Icon name="users" size={18} />
            </span>
            <span className="vcard__text">
              <strong>Guardar mi contacto</strong>
              <small>Descarga una tarjeta .vcf con mi email, teléfono y perfiles para tu agenda</small>
            </span>
            <Icon name="download" size={18} />
          </a>
        </div>

        <MessageForm />
      </Reveal>
    </Section>
  );
}
