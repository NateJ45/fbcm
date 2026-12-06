// Safe to edit by hand
// A person's "Read more" bio on /ministers, made ready to show (2026-12-06).
// The bios were typed into Sanity as plain text, and end in contact lines such as
//   Email: kendall@fbcmuncie.org
//   Facebook: https://www.facebook.com/kendall.ellis.758
//   Instagram: @jonathancbalmer
// which read as dead text. This pure helper works on the portable text at render
// time (CLAUDE.md rule 15: derived, never retyped, and nothing is written back):
//   - a bare email address becomes a mailto: link;
//   - a bare http(s):// (or www.) address becomes a link, shown without its scheme;
//   - "Instagram: @name" (also Threads, TikTok, X, Twitter) links the handle to that
//     network's own page, but only when the network is NAMED on the same line, so a
//     stray "@" is never guessed at;
//   - an "Email:" line that only repeats the address the card header already shows
//     is dropped, so the same address is not printed twice.
// Text that already carries a mark (a link or bold the editor made) is left alone.
// The church's words are never reworded. Unit tested in staff-bio.test.ts.

type Span = {
  _type?: string;
  _key?: string;
  text?: string;
  marks?: string[];
  [k: string]: unknown;
};
type MarkDef = { _type: string; _key: string; href?: string; [k: string]: unknown };
export type BioBlock = {
  _type?: string;
  _key?: string;
  children?: Span[];
  markDefs?: MarkDef[];
  [k: string]: unknown;
};

/** The network pages a named handle links to. */
const NETWORKS: Record<string, (handle: string) => string> = {
  instagram: (h) => `https://www.instagram.com/${h}`,
  threads: (h) => `https://www.threads.net/@${h}`,
  tiktok: (h) => `https://www.tiktok.com/@${h}`,
  twitter: (h) => `https://x.com/${h}`,
  x: (h) => `https://x.com/${h}`,
};

// One pass over the text: a named handle, a web address, or an email address.
const TOKEN =
  /(?<net>\b(?:Instagram|Threads|TikTok|Twitter|X)\s*:\s*)@(?<handle>[A-Za-z0-9_.]*[A-Za-z0-9_])|(?<url>\b(?:https?:\/\/|www\.)[^\s<>"]+)|(?<mail>[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)+)/g;
const TRAILING = /[.,;:!?)\]}'"’”]+$/;

/** "https://www.facebook.com/a.b/" to "facebook.com/a.b". */
export function shortUrl(href: string): string {
  return href
    .replace(/^https?:\/\//i, '')
    .replace(/^www\./i, '')
    .replace(/\/$/, '');
}

const isPlain = (c: Span) => c._type === 'span' && (!c.marks || c.marks.length === 0);
const blockText = (b: BioBlock) => (b.children ?? []).map((c) => c.text ?? '').join('');

/** True when the whole block is just "Email: <the header's address>". */
function isDuplicateEmailBlock(b: BioBlock, email: string): boolean {
  if (!email) return false;
  const m = /^\s*e-?mail\s*:?\s*(\S+@\S+?)\s*$/i.exec(blockText(b));
  return !!m && m[1].replace(/[.,;]$/, '').toLowerCase() === email.toLowerCase();
}

/** Drop "Email: <header address>" lines inside a text with soft line breaks. */
function dropEmailLines(text: string, email: string): string {
  if (!email) return text;
  const e = email.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return text
    .replace(new RegExp(`(^|\\n)[ \\t]*e-?mail[ \\t]*:?[ \\t]*${e}[ \\t]*(?=\\n|$)`, 'gi'), '$1')
    .replace(/^\n+|\n+$/g, '')
    .replace(/\n{2,}/g, '\n');
}

let seq = 0;
const key = (p: string) => `${p}${(seq++).toString(36)}`;

/** One plain span split into text spans and link spans, adding their markDefs. */
function linkSpan(span: Span, defs: MarkDef[]): Span[] {
  const text = span.text ?? '';
  const out: Span[] = [];
  let last = 0;
  const push = (t: string, marks: string[] = []) => {
    if (t) out.push({ _type: 'span', _key: key('s'), text: t, marks });
  };
  for (const m of text.matchAll(TOKEN)) {
    const at = m.index ?? 0;
    const g = m.groups ?? {};
    let href = '';
    let shown = '';
    let skip = 0; // characters of the match that stay plain text before the link
    let end = at + m[0].length;
    if (g.net && g.handle) {
      const build = NETWORKS[g.net.replace(/\s*:\s*$/, '').toLowerCase()];
      if (!build) continue;
      href = build(g.handle);
      shown = `@${g.handle}`;
      skip = g.net.length;
    } else if (g.url) {
      const trail = g.url.match(TRAILING)?.[0] ?? '';
      const url = trail ? g.url.slice(0, g.url.length - trail.length) : g.url;
      if (!/^(?:https?:\/\/|www\.)[^\s/.]+\.\S{2,}/i.test(url)) continue;
      href = /^www\./i.test(url) ? `https://${url}` : url;
      shown = shortUrl(href);
      end = at + url.length;
    } else if (g.mail) {
      href = `mailto:${g.mail}`;
      shown = g.mail;
    } else continue;
    push(text.slice(last, at + skip));
    const k = key('l');
    defs.push({ _type: 'link', _key: k, href });
    push(shown, [k]);
    last = end;
  }
  if (last === 0 && out.length === 0) return [span];
  push(text.slice(last));
  return out;
}

/**
 * The bio with contact lines made real: links added, and the "Email:" line the
 * card header already shows removed. `headerEmail` is the person's email field.
 * Anything that is not an array of blocks passes through untouched.
 */
export function enrichBio<T>(bio: T, headerEmail: string | null | undefined): T {
  if (!Array.isArray(bio)) return bio;
  const email = (headerEmail ?? '').trim();
  const out: BioBlock[] = [];
  for (const raw of bio as BioBlock[]) {
    if (!raw || raw._type !== 'block' || !Array.isArray(raw.children)) {
      out.push(raw);
      continue;
    }
    if (isDuplicateEmailBlock(raw, email)) continue;
    const defs: MarkDef[] = [...(raw.markDefs ?? [])];
    const children: Span[] = [];
    for (const c of raw.children) {
      if (!isPlain(c)) {
        children.push(c);
        continue;
      }
      const cleaned = { ...c, text: dropEmailLines(c.text ?? '', email) };
      if (!cleaned.text) continue;
      children.push(...linkSpan(cleaned, defs));
    }
    // A block whose only text was the repeated Email line is gone altogether.
    if (children.length === 0 || children.every((c) => !(c.text ?? '').trim())) continue;
    out.push({ ...raw, children, markDefs: defs });
  }
  return out as unknown as T;
}
