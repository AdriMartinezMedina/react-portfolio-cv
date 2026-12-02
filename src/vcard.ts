import { profile } from './data';

/** Tarjeta de contacto (vCard) para guardarme en la agenda del móvil o del correo. */
export function vCard(): string {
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

export const vcardHref = () => `data:text/vcard;charset=utf-8,${encodeURIComponent(vCard())}`;

export const vcardFile = () =>
  `${profile.name
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/\s+/g, '-')}.vcf`;
