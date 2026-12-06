// Safe to edit by hand
// =============================================================================
// numbered-heading - "Four things to look for" with four things under it
// =============================================================================
// A band whose heading opens with a count ("Four things to look for", "Three
// ways to give") is promising a short numbered run, and when the band holds
// exactly that many items the numbers are the point: the visitor is being told
// "look for these four". So the numbering is DERIVED from the words the editor
// already typed and the items they already added (CLAUDE.md rule 15); there is no
// field to switch it on, and a heading that names a different count than there
// are items (or none at all) simply isn't numbered. /architecture's "Four things
// to look for" is the one band that qualifies today; the wedding page's "Our
// spaces" names no count and stays as it was.
//
// The heading is read through splitStega first (the preview rules): in the
// Presentation preview every string carries an invisible payload.
// =============================================================================
import { splitStega } from './preview-stega.ts';

const WORDS = [
  'one',
  'two',
  'three',
  'four',
  'five',
  'six',
  'seven',
  'eight',
  'nine',
  'ten',
  'eleven',
  'twelve',
] as const;

/**
 * The count a heading opens with ("Four things to look for" -> 4, "7 habits" ->
 * 7), or null when it opens with no count. Case does not matter. A count word
 * must be a whole word: "Onesimus" is not "One".
 */
export function leadingCount(heading: unknown): number | null {
  if (typeof heading !== 'string') return null;
  const first =
    splitStega(heading)
      .cleaned.trim()
      .split(/[\s,:;.!?-]+/)[0]
      ?.toLowerCase() ?? '';
  if (/^\d{1,2}$/.test(first)) return Number(first) || null;
  const at = WORDS.indexOf(first as (typeof WORDS)[number]);
  return at === -1 ? null : at + 1;
}

/** Does this heading promise exactly `items` items? Needs at least two. */
export function isNumberedRun(heading: unknown, items: number): boolean {
  return items >= 2 && leadingCount(heading) === items;
}
