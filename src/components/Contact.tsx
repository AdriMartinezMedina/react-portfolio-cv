import { useState, type FormEvent } from 'react';
import { profile } from '../data/profile';
import type { IconName } from '../types';
import { Icon } from './Icon';
import { Reveal } from './Reveal';
import { Section } from './Section';

const reasons = ['Oferta de empleo', 'Proyecto o colaboración', 'Otro motivo'];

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

function ContactMethod({ method }: { method: Method }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    if (!method.copy) return;
    try {
      await navigator.clipboard.writeText(method.copy);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = method.href;
    }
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
            onClick={copy}
            aria-label={copied ? `${method.label} copiado` : `Copiar ${method.label.toLowerCase()}`}
            title={copied ? '¡Copiado!' : 'Copiar'}
          >
            <Icon name={copied ? 'check' : 'copy'} size={16} />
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

function MessageForm() {
  const [name, setName] = useState('');
  const [reason, setReason] = useState(reasons[0]);
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const subject = `[Portfolio] ${reason}${name ? ` — ${name}` : ''}`;
    const body = `${message.trim()}\n\n${name ? `— ${name}` : ''}`.trim();
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  return (
    <form className="card contact-form" onSubmit={submit}>
      <h3>Envíame un mensaje</h3>

      <label className="field">
        <span>Nombre</span>
        <input
          type="text"
          name="name"
          autoComplete="name"
          placeholder="Tu nombre o el de tu empresa"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
      </label>

      <fieldset className="field">
        <legend>Motivo</legend>
        <div className="reasons">
          {reasons.map((r) => (
            <label key={r} className={`reason ${reason === r ? 'is-active' : ''}`}>
              <input type="radio" name="reason" value={r} checked={reason === r} onChange={() => setReason(r)} />
              {r}
            </label>
          ))}
        </div>
      </fieldset>

      <label className="field">
        <span>Mensaje</span>
        <textarea
          name="message"
          rows={5}
          placeholder="Cuéntame en qué puedo ayudarte…"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          required
        />
      </label>

      <button type="submit" className="btn btn--primary btn--glow contact-form__submit">
        <Icon name="mail" size={18} /> Preparar email
      </button>
      <p className="contact-form__note" aria-live="polite">
        {sent
          ? 'Se ha abierto tu aplicación de correo con el mensaje listo. Si no se abrió, escríbeme directamente a ' +
            profile.email +
            '.'
          : 'Se abrirá tu aplicación de correo con el mensaje ya redactado para que solo tengas que enviarlo.'}
      </p>
    </form>
  );
}

export function Contact() {
  const methods = buildMethods();

  return (
    <Section id="contacto" index={6} title="Contacto">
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

          <p className="contact__location">
            <Icon name="location" size={15} /> {profile.location}
          </p>
        </div>

        <MessageForm />
      </Reveal>
    </Section>
  );
}
