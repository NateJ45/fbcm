// Safe to edit by hand
// An event description from the Church Trac feed, made ready to show (2026-12-06).
// The feed hands over plain text that may hold bare URLs and stray "---" separators
// (the leftovers of how the church typed it into Church Trac). This pure helper
// cleans both at render time, so nothing is retyped in Church Trac (CLAUDE.md rule 15):
//   - lines made only of dashes (or similar rules) are dropped, and a run of dashes
//     left at the start or end of a line is trimmed;
//   - a bare http(s):// URL (or www. address) becomes a link, labelled with its host
//     and a short path rather than the whole long address.
// The church's own words are never reworded. Unit tested in event-description.test.ts.

export type DescriptionPart =
  { kind: 'text'; text: string } | { kind: 'link'; text: string; href: string };

/** A line that is only a separator: three or more dashes, equals or underscores. */
const RULE_LINE = /^[\s\-–—=_*~]{3,}$/;
/** Dashes left hanging at either end of a line of real text, e.g. "Join us ---". */
const EDGE_DASHES = /(?:^\s*[-–—]{2,}\s*)|(?:\s*[-–—]{2,}\s*$)/g;
/** A bare URL: http(s)://... or www.... up to whitespace. */
const URL_AT = /\b(?:https?:\/\/|www\.)[^\s<>"]+/gi;
/** Punctuation that ends a sentence, not the address. */
const TRAILING = /[.,;:!?)\]}'"’”]+$/;

/** Drop separator lines and trim dash runs at the ends of lines. */
export function stripSeparators(raw: string): string {
  const lines = String(raw ?? '')
    .split(/\r?\n/)
    .filter((l) => !RULE_LINE.test(l))
    .map((l) => l.replace(EDGE_DASHES, '').trim());
  // Collapse the blank lines the removals leave, and trim the ends.
  return lines
    .join('\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

/** "https://www.example.org/a/b?x=1" to "example.org/a/b", kept short. */
export function urlLabel(href: string): string {
  let label = href.replace(/^https?:\/\//i, '').replace(/^www\./i, '');
  label = label.replace(/[?#].*$/, '').replace(/\/$/, '');
  return label.length > 34 ? `${label.slice(0, 33)}…` : label;
}

/** The description as text and link parts, separators removed. Empty in, empty out. */
export function describeEvent(raw: string): DescriptionPart[] {
  const text = stripSeparators(raw);
  if (!text) return [];
  const parts: DescriptionPart[] = [];
  let last = 0;
  for (const m of text.matchAll(URL_AT)) {
    const start = m.index ?? 0;
    const trail = m[0].match(TRAILING)?.[0] ?? '';
    const url = trail ? m[0].slice(0, m[0].length - trail.length) : m[0];
    // A cut-off or empty address (no dot after the scheme) is plain text, not a link.
    if (!/^(?:https?:\/\/|www\.)[^\s/.]+\.[^\s]{2,}/i.test(url)) continue;
    if (start > last) parts.push({ kind: 'text', text: text.slice(last, start) });
    const href = /^www\./i.test(url) ? `https://${url}` : url;
    parts.push({ kind: 'link', text: urlLabel(href), href });
    last = start + url.length;
  }
  if (last < text.length) parts.push({ kind: 'text', text: text.slice(last) });
  return parts;
}
