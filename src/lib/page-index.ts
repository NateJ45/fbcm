// Safe to edit by hand
// scaffold-file: church
// =============================================================================
// page-index - the "On this page" index of a long page, derived from its bands
// =============================================================================
// Four pages are long enough that a visitor loses the thread: /visit, /who-we-are,
// /ministries and /history. Each is built from bands, and the editor has already
// named the ones worth linking to: a band with an `anchor` slug is a band with a
// stable address (/beliefs#baptists), which is exactly "a place a link should reach".
// So the index is read off the page and nothing about it is typed (CLAUDE.md rule 15):
//
//   - an ITEM is a band with an editor anchor AND a heading to call it by. The
//     band's own heading is the label, cleaned through splitStega first, because in
//     the Presentation preview every string carries an invisible payload that would
//     otherwise travel into the label and the accessible name;
//   - a page gets the index only when it has MIN_ITEMS or more items. Two links is
//     not an index;
//   - and only on the pages in PAGE_INDEX_PATHS. Other pages (/beliefs, /wedding)
//     also carry anchors, but they are short enough not to need one, and an anchor
//     is also how a printed bulletin points at a band, so "has an anchor" alone
//     must not decide. Adding a path here is the whole opt-in.
//
// WHERE IT SITS. `at` is the row index the index renders BEFORE: right under the
// page's opener (a hero, or the opening band of a page that has none), so on a
// phone it is the row of links under the hero, and on a wide screen it is where the
// side rail starts.
//
// Pure and unit-tested in page-index.test.ts; SectionRenderer.astro is the glue and
// src/components/church/PageIndex.astro draws it.
// =============================================================================
import { splitStega } from './preview-stega.ts';
import { sectionAnchor } from './anchor.ts';
import { normalisePath } from './timeline-contents.ts';

/** Fewer anchored, headed bands than this and the page has no index. */
export const MIN_ITEMS = 3;

/** The pages that get an index (path without a trailing slash). */
export const PAGE_INDEX_PATHS: readonly string[] = [
  '/visit',
  '/who-we-are',
  '/ministries',
  '/history',
];

/** One band on the page, as SectionRenderer sees it, in page order. */
export interface IndexBlock {
  /** The id on the band's wrapper (SectionRenderer's uniqueAnchor). */
  id: string;
  /** The band's `anchor` field, raw (`{ current }`), when the editor set one. */
  anchor?: { current?: string | null } | null;
  /** The band's own heading (heading or headline), raw; empty when none. */
  heading?: unknown;
}

export interface PageIndexItem {
  /** The wrapper id the link jumps to. */
  id: string;
  /** The band's heading, stega-cleaned and on one line. */
  label: string;
}

export interface PageIndex {
  /** Row index the index renders just before. */
  at: number;
  items: PageIndexItem[];
}

/** A heading as one clean line: stega off, whitespace collapsed. Non-strings are empty. */
export function headingLabel(heading: unknown): string {
  if (typeof heading !== 'string') return '';
  return splitStega(heading).cleaned.replace(/\s+/g, ' ').trim();
}

/** Does the editor's anchor survive cleaning? (A blank or marker-only anchor is none.) */
export function hasEditorAnchor(block: Pick<IndexBlock, 'anchor'>): boolean {
  return sectionAnchor(block, '') !== '';
}

/** Is this path one of the pages that gets an index? */
export function pageHasIndex(pagePath: string): boolean {
  return PAGE_INDEX_PATHS.includes(normalisePath(pagePath));
}

/**
 * The index for a page, or null when the page is not one of the four, or has
 * fewer than MIN_ITEMS anchored bands with a heading.
 */
export function pageIndex(blocks: IndexBlock[], pagePath: string): PageIndex | null {
  if (!pageHasIndex(pagePath)) return null;
  const items: PageIndexItem[] = [];
  const seen = new Set<string>();
  for (const b of blocks) {
    if (!b.id || seen.has(b.id) || !hasEditorAnchor(b)) continue;
    const label = headingLabel(b.heading);
    if (!label) continue;
    seen.add(b.id);
    items.push({ id: b.id, label });
  }
  if (items.length < MIN_ITEMS) return null;
  // Under the opener: row 1, unless the very first band is itself an item.
  const at = blocks.length > 0 && hasEditorAnchor(blocks[0]) ? 0 : 1;
  return { at, items };
}
