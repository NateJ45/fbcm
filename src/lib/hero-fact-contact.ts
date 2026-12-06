// Safe to edit by hand
// A hero fact whose value is a way to reach the church becomes the action
// itself (2026-12-06, the UX pass, Tier 1): a phone number dials, an email
// address opens a message, and the church's street address opens the map.
// DERIVED, never stored (CLAUDE.md rule 15): `heroFact` has no link field and
// none was added. The decision is made on the VALUE, not the label, so it
// works whatever the editor calls the fact ("Phone", "Call us", "Where").
//
//   - an email address (one @, a dot after it, no spaces) -> mailto:
//   - a phone number (only digits, spaces and ( ) . - +, 10 or 11 digits,
//     a leading 1 on 11) -> tel:+1XXXXXXXXXX (North American numbering; the
//     church is in Indiana)
//   - the first line of Site settings' address, ignoring case and spacing ->
//     Site settings' directionsUrl, else a Google Maps search built from the
//     address, city and state
//
// Anything else (a clock time, "Live on YouTube", a preacher's name) links
// nowhere, so every other hero renders as before. Kept apart from
// hero-fact-links.ts on purpose: an in-page link turns the facts into the
// ruled index form, and a contact link must not.
//
// Stega-safe: every value is compared on its cleaned text.
import { splitStega } from './preview-stega.ts';

export interface ContactSettings {
  address?: string | null;
  city?: string | null;
  state?: string | null;
  directionsUrl?: string | null;
}

export interface FactValue {
  value?: string | null;
}

export type ContactKind = 'tel' | 'mailto' | 'map';

export interface ContactLink {
  href: string;
  kind: ContactKind;
}

const clean = (s: string | null | undefined): string =>
  splitStega(String(s ?? ''))
    .cleaned.replace(/[​-‍⁠-⁣﻿]/g, '')
    .trim();

const squash = (s: string): string =>
  s
    .toLowerCase()
    .replace(/[\s,.]+/g, ' ')
    .trim();

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_CHARS = /^\+?[\d\s().-]+$/;

/** tel: href for a North American number, or null. */
export function telHref(value: string): string | null {
  if (!PHONE_CHARS.test(value)) return null;
  const digits = value.replace(/\D/g, '');
  if (digits.length === 10) return `tel:+1${digits}`;
  if (digits.length === 11 && digits.startsWith('1')) return `tel:+${digits}`;
  return null;
}

/** The map link for the church's own address, or null when there is no address. */
export function mapHref(s: ContactSettings | null | undefined): string | null {
  const direct = clean(s?.directionsUrl);
  if (/^https?:\/\//.test(direct)) return direct;
  const lines = clean(s?.address)
    .split(/\n+/)
    .map((l) => l.trim())
    .filter(Boolean);
  if (lines.length === 0) return null;
  const query = [...lines, clean(s?.city), clean(s?.state)].filter(Boolean).join(', ');
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

/** One contact link (or null) per fact, in the facts' order. */
export function heroFactContacts(
  facts: readonly FactValue[],
  settings: ContactSettings | null | undefined,
): (ContactLink | null)[] {
  const street = squash(clean(settings?.address).split(/\n+/)[0] ?? '');
  const map = street ? mapHref(settings) : null;
  return facts.map((f) => {
    const v = clean(f.value);
    if (!v) return null;
    if (EMAIL.test(v)) return { href: `mailto:${v}`, kind: 'mailto' };
    const tel = telHref(v);
    if (tel) return { href: tel, kind: 'tel' };
    if (map && street && squash(v) === street) return { href: map, kind: 'map' };
    return null;
  });
}
