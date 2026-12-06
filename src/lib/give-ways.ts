// Safe to edit by hand
// The /give page's "Three ways to give" band (2026-12-06, UX batch A1).
//
// The church types that band as an ordinary text section with three h3 groups
// (Online, In person, By mail). The page used to show the giving link twice
// (the opener's gold button and a text link in the Online column). The opener
// keeps no button now, and this band draws ONLINE as the primary row: a full
// width row carrying the one gold button, marked as leaving the site. In person
// and By mail sit below as quieter rows ruled with hairlines.
//
// Nothing is stored in Sanity for this: the band is recognised by its own
// heading (the same way src/lib/belief-glyphs.ts finds the Basic Beliefs band),
// and the button is made from the link the editor already typed in the Online
// paragraph, so the church still moves the giving address in one place.
import { normaliseHeading } from './belief-glyphs.ts';
import type { PtBlock } from './span-split.ts';
import { blockText } from './span-split.ts';

const BAND = 'three ways to give';

/** Is this richTextSection the "Three ways to give" band? */
export const isGiveWaysBand = (bandHeading: string | null | undefined): boolean =>
  normaliseHeading(bandHeading) === BAND;

/** Is this group's heading "Online"? (the group that gets the button) */
export const isOnlineHead = (head: string | null | undefined): boolean =>
  normaliseHeading(head) === 'online';

export interface GiveLink {
  label: string;
  href: string;
}

/**
 * When a paragraph is only an external link (plus closing punctuation, like
 * "Give online."), the link; otherwise null. A paragraph with other words in
 * it stays a paragraph. Only http(s) links count: an internal link is not
 * "leaving the site".
 */
export function linkOnlyParagraph(block: PtBlock): GiveLink | null {
  const defs = (block.markDefs ?? []) as { _key?: string; _type?: string; href?: string }[];
  const kids = block.children ?? [];
  const linked = kids.filter((c) => (c.marks ?? []).length > 0);
  if (linked.length === 0) return null;
  const keys = new Set(linked.flatMap((c) => c.marks ?? []));
  const href = defs.find((d) => d._key && keys.has(d._key) && d._type === 'link')?.href;
  if (!href || !/^https?:\/\//i.test(href)) return null;
  const label = blockText({ ...block, children: linked }).trim();
  // Everything outside the link must be punctuation or space.
  const rest = blockText({ ...block, children: kids.filter((c) => !linked.includes(c)) });
  if (!label || /[\p{L}\p{N}]/u.test(rest)) return null;
  return { label, href };
}
