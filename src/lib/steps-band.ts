// Safe to edit by hand
// scaffold-file: church
// "How to reserve the church" on /wedding, drawn as numbered steps (2026-12-06).
// The steps are a three-item bullet list in a rich-text band, and the documents
// they refer to sit in a separate "Wedding documents" band lower on the page.
// Restructuring that in Sanity is a content write the owner approves, so it is
// done at render, in code, and derived (CLAUDE.md rule 15):
//   - isStepsBand(): the band is read as steps from its own heading, the same way
//     /beliefs' band is scoped for its glyphs (belief-glyphs.ts). Only a heading
//     that starts "How to reserve" qualifies, so no other bullet list changes.
//   - matchStepDocs(): each step takes the page's document that CLEARLY matches it:
//     every distinctive word of the document's title appears in the step. "Wedding
//     information form" matches "Fill out the wedding information form online";
//     "Wedding Contract" matches "Mail the signed contract ...". A document fits one
//     step at most, and a step with no clear match gets none: nothing is guessed.
// Unit tested in steps-band.test.ts.
import { splitStega } from './preview-stega.ts';

/** A heading that opens a "How to reserve ..." steps band, stega-cleaned. */
export const isStepsBand = (heading: string | null | undefined): boolean =>
  /^how to reserve\b/i.test(splitStega(heading ?? '').cleaned.trim());

/** The fewest and most items still read as a row of steps (columns on a desktop). */
export const STEPS_MIN = 2;
export const STEPS_MAX = 4;

export interface StepDoc {
  title?: string | null;
  fileUrl?: string | null;
  url?: string | null;
}

// Words that say "this is a wedding document" on every title and so say nothing
// about WHICH one; and little words that match anywhere.
const GENERIC = new Set(['wedding', 'the', 'a', 'an', 'of', 'and', 'for', 'to', 'church']);

const words = (s: string): string[] =>
  splitStega(s)
    .cleaned.toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter(Boolean);

/** The words of a title that tell it apart from the other documents. */
export function distinctiveWords(title: string): string[] {
  const all = words(title);
  const keep = all.filter((w) => !GENERIC.has(w));
  return keep.length > 0 ? keep : all;
}

/**
 * For each step text, the document that clearly matches it, or null. A document
 * is used once, by the first step it matches.
 */
export function matchStepDocs<T extends StepDoc>(steps: string[], docs: T[]): (T | null)[] {
  const used = new Set<T>();
  return steps.map((step) => {
    const have = new Set(words(step));
    const hit = docs.find((d) => {
      if (used.has(d) || !d.title) return false;
      if (!d.fileUrl && !d.url) return false; // nothing to link to
      const need = distinctiveWords(d.title);
      return need.length > 0 && need.every((w) => have.has(w));
    });
    if (hit) used.add(hit);
    return hit ?? null;
  });
}
