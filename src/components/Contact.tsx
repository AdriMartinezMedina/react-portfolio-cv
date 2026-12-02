import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from 'react';
import { languages, profile } from '../data';
import { getLang, t } from '../i18n';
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

const getReasons = (): Reason[] => [
  {
    id: 'empleo',
    label: t('Empleo', 'Job'),
    icon: 'briefcase',
    subject: t('Oferta de empleo', 'Job opportunity'),
    placeholder: t(
      'Cuéntame el puesto, el equipo y la modalidad (presencial, híbrido o remoto)…',
      'Tell me about the role, the team and the setup (on-site, hybrid or remote)…',
    ),
    template: t(
      `Hola, ${firstName}:\n\nTe escribo por un puesto de [puesto] en [empresa].\n\n- Modalidad: [presencial / híbrido / remoto]\n- Tecnologías: [stack]\n\n¿Te encaja que hablemos esta semana?`,
      `Hi ${firstName},\n\nI'm reaching out about a [role] position at [company].\n\n- Setup: [on-site / hybrid / remote]\n- Tech stack: [stack]\n\nWould you be up for a chat this week?`,
    ),
  },
  {
    id: 'proyecto',
    label: t('Proyecto', 'Project'),
    icon: 'layers',
    subject: t('Proyecto o colaboración', 'Project or collaboration'),
    placeholder: t(
      'Cuéntame qué necesitas, para cuándo y cualquier detalle útil…',
      'Tell me what you need, by when, and any useful details…',
    ),
    template: t(
      `Hola, ${firstName}:\n\nTengo un proyecto de [tipo de web o aplicación] y me gustaría contar contigo.\n\n- Qué necesito: [descripción]\n- Plazo aproximado: [fecha]\n\n¿Lo hablamos?`,
      `Hi ${firstName},\n\nI have a [type of website or app] project and I'd like to work with you.\n\n- What I need: [description]\n- Rough deadline: [date]\n\nShall we talk?`,
    ),
  },
  {
    id: 'otro',
    label: t('Otro', 'Other'),
    icon: 'mail',
    subject: t('Contacto', 'Contact'),
    placeholder: t('Cuéntame en qué puedo ayudarte…', 'Tell me how I can help…'),
    template: t(`Hola, ${firstName}:\n\n`, `Hi ${firstName},\n\n`),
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
      action: t('Escribir', 'Write'),
      copy: profile.email,
    },
  ];
  if (profile.phone) {
    methods.push({
      icon: 'phone',
      label: t('Teléfono', 'Phone'),
      value: profile.phone,
      href: `tel:${profile.phone.replace(/\s/g, '')}`,
      action: t('Llamar', 'Call'),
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
        action: s.icon === 'linkedin' ? t('Conectar', 'Connect') : t('Ver perfil', 'View profile'),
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
            aria-label={copied ? t(`${method.label} copiado`, `${method.label} copied`) : t(`Copiar ${method.label.toLowerCase()}`, `Copy ${method.label.toLowerCase()}`)}
            title={copied ? t('¡Copiado!', 'Copied!') : t('Copiar', 'Copy')}
          >
            <Icon name={copied ? 'check' : 'copy'} size={16} />
            <span className="method__toast" aria-hidden="true">
              {t('¡Copiado!', 'Copied!')}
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
        {copied ? t(`${method.label} copiado al portapapeles`, `${method.label} copied to clipboard`) : ''}
      </span>
    </li>
  );
}

/** Ciudad, hora local en directo e idiomas en los que se puede contactar. */
function ContactInfo() {
  const now = useNow();
  const city = profile.location.split(',')[0];
  const tz = profile.timeZone ? zonedTime(now, profile.timeZone) : null;
  const working = tz ? tz.weekday >= 1 && tz.weekday <= 5 && tz.hour >= 9 && tz.hour < 19 : false;
  // En español los idiomas van en minúscula; en inglés, con mayúscula
  const langs = languages.map((l) => (getLang() === 'en' ? l.name : l.name.toLowerCase()));
  const langText =
    langs.length > 1 ? `${langs.slice(0, -1).join(', ')} ${t('o', 'or')} ${langs.at(-1)}` : langs[0];

  return (
    <dl className="contact-info">
      <div>
        <dt>
          <Icon name="location" size={15} /> {t('Ubicación', 'Location')}
        </dt>
        <dd>{profile.location}</dd>
      </div>
      {tz && (
        <div>
          <dt>
            <Icon name="clock" size={15} /> {t('Hora en', 'Time in')} {city}
          </dt>
          <dd>
            <time className="contact-info__time">{tz.label}</time>
            <span className={`contact-info__state ${working ? 'is-on' : ''}`}>
              <span className="status-dot" /> {working ? t('Horario laboral', 'Working hours') : t('Fuera de horario', 'Outside working hours')}
            </span>
          </dd>
        </div>
      )}
      {langText && (
        <div>
          <dt>
            <Icon name="globe" size={15} /> {t('Idiomas', 'Languages')}
          </dt>
          <dd>{t('Escríbeme en', 'Write to me in')} {langText}</dd>
        </div>
      )}
    </dl>
  );
}

type Errors = Partial<Record<'name' | 'message', string>>;

function MessageForm() {
  const [draft] = useState(loadDraft);
  const reasons = getReasons();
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
    if (!n.trim()) e.name = t('Dime cómo te llamas para poder responderte.', 'Tell me your name so I can reply.');
    if (m.trim().length < MIN_MESSAGE) e.message = t(
        `Escribe un mensaje de al menos ${MIN_MESSAGE} caracteres.`,
        `Write a message of at least ${MIN_MESSAGE} characters.`,
      );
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
        <h3>{t('Envíame un mensaje', 'Send me a message')}</h3>
        {hasDraft ? (
          <span className="contact-form__draft" aria-live="polite">
            <Icon name="check" size={13} /> {t('Borrador guardado', 'Draft saved')}
            <button type="button" onClick={discardDraft}>
              {t('Descartar', 'Discard')}
            </button>
          </span>
        ) : (
          <span className="contact-form__step">{t('Tarda menos de un minuto', 'Takes less than a minute')}</span>
        )}
      </div>

      <div className="field-row">
        <label className="field">
          <span>
            {t('Nombre', 'Name')} <em aria-hidden="true">*</em>
          </span>
          <input
            ref={nameRef}
            type="text"
            name="name"
            autoComplete="name"
            placeholder={t('Tu nombre', 'Your name')}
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
            {t('Empresa', 'Company')} <small className="field__opt">({t('opcional', 'optional')})</small>
          </span>
          <input
            type="text"
            name="company"
            autoComplete="organization"
            placeholder={t('Dónde trabajas', 'Where you work')}
            value={company}
            onChange={(e) => setCompany(e.target.value)}
          />
        </label>
      </div>

      <fieldset className="field">
        <legend>{t('Motivo', 'Reason')}</legend>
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
            {t('Mensaje', 'Message')} <em aria-hidden="true">*</em>
          </span>
          {!message.trim() && (
            <button type="button" className="field__link" onClick={applyTemplate}>
              <Icon name="file" size={14} /> {t('Usar plantilla', 'Use template')}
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
              <kbd>{isMac ? '⌘' : 'Ctrl'}</kbd> + <kbd>Enter</kbd> {t('para enviar', 'to send')}
            </small>
          )}
          <small id="count-msg" className={`field__count ${length > MAX_MESSAGE * 0.9 ? 'is-near' : ''}`}>
            {length} / {MAX_MESSAGE}
          </small>
        </span>
      </label>

      <button type="submit" className="btn btn--primary btn--glow contact-form__submit">
        <Icon name="send" size={18} /> {sent ? t('Abrir de nuevo el email', 'Open the email again') : t('Preparar email', 'Prepare email')}
      </button>

      <div className="contact-form__note" aria-live="polite">
        {sent ? (
          <div className="contact-form__sent">
            <p>
              <Icon name="check" size={16} />{' '}
              {t('Se ha abierto tu aplicación de correo con el mensaje listo.', 'Your email app has opened with the message ready.')}
              <br />
              {t('¿No se ha abierto? Usa una de estas opciones:', 'Didn’t it open? Use one of these options:')}
            </p>
            <div className="contact-form__alt">
              <a href={gmail} target="_blank" rel="noreferrer" className="btn btn--ghost btn--sm">
                <Icon name="external" size={14} /> {t('Abrir en Gmail', 'Open in Gmail')}
              </a>
              <button
                type="button"
                className="btn btn--ghost btn--sm"
                onClick={() => copy(t(`Para: ${profile.email}\nAsunto: ${subject}\n\n${body}`, `To: ${profile.email}\nSubject: ${subject}\n\n${body}`))}
              >
                <Icon name={copied ? 'check' : 'copy'} size={14} /> {copied ? t('¡Copiado!', 'Copied!') : t('Copiar mensaje', 'Copy message')}
              </button>
            </div>
          </div>
        ) : (
          <p>
            {t(
              'Se abrirá tu aplicación de correo con el mensaje ya redactado para que solo tengas que enviarlo.',
              'Your email app will open with the message already written, so you only have to send it.',
            )}
          </p>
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
      title={t('Contacto', 'Contact')}
      subtitle={t(
        '¿Tienes una oferta o un proyecto en mente? Me encantará escucharte.',
        'Got a job offer or a project in mind? I’d love to hear from you.',
      )}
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
            {t('¿Trabajamos', 'Shall we work')} <span className="gradient-text">{t('juntos', 'together')}</span>?
          </h3>
          <p className="contact__text">
            {t(
              'Si buscas un desarrollador para tu equipo o tu proyecto, escríbeme y hablamos. Puedes usar el formulario o cualquiera de estas vías:',
              'If you’re looking for a developer for your team or project, get in touch and let’s talk. Use the form or any of these channels:',
            )}
          </p>

          {profile.lookingFor && (
            <dl className="looking">
              <div>
                <dt>
                  <Icon name="briefcase" size={15} /> {t('Busco puestos de', 'Roles I’m looking for')}
                </dt>
                <dd>
                  {profile.lookingFor.roles.map((r) => (
                    <span key={r} className="looking__chip">
                      {r}
                    </span>
                  ))}
                </dd>
              </div>
              <div>
                <dt>
                  <Icon name="web" size={15} /> {t('Modalidad', 'Work setup')}
                </dt>
                <dd>
                  {profile.lookingFor.modes.map((m) => (
                    <span key={m} className="looking__chip looking__chip--mode">
                      <Icon name="check" size={13} /> {m}
                    </span>
                  ))}
                </dd>
              </div>
            </dl>
          )}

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
              <strong>{t('Guardar mi contacto', 'Save my contact')}</strong>
              <small>
                {t(
                  'Descarga una tarjeta .vcf con mi email, teléfono y perfiles para tu agenda',
                  'Download a .vcf card with my email, phone and profiles for your contacts',
                )}
              </small>
            </span>
            <Icon name="download" size={18} />
          </a>
        </div>

        <MessageForm />
      </Reveal>
    </Section>
  );
}
