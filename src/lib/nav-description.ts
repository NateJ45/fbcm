// Safe to edit by hand
// The one-line description under a desktop dropdown link, or null when the
// link has none (src/data/nav-descriptions.ts). The address is matched on its
// path only: query, hash and a missing or doubled trailing slash do not matter,
// and the site's own absolute address counts as the path.
import { NAV_DESCRIPTIONS } from '../data/nav-descriptions.ts';

export function navDescription(
  href: string | null | undefined,
  map: Record<string, string> = NAV_DESCRIPTIONS,
): string | null {
  let path = String(href ?? '').trim();
  if (!path) return null;
  path = path.replace(/^https?:\/\/[^/]+/i, '').replace(/[?#].*$/, '');
  if (!path.startsWith('/')) return null;
  path = `${path.replace(/\/+$/, '')}/`.toLowerCase();
  return map[path] ?? null;
}
