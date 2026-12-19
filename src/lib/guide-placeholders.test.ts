// Safe to edit by hand
// The curly-bracket words the Site Guide tells the office to type are words the website really
// fills in, and the two tables that list them leave none out.

import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { guides } from '../sanity/guides/content.ts';
import { guideTexts } from './guide-wiki.ts';
import { CHURCH_LINKS } from './church-links.ts';
import { PLACEHOLDERS } from './settings-placeholders.ts';

const known = new Set<string>([...PLACEHOLDERS, ...CHURCH_LINKS].map((p) => p.token));
const inGuide = (slug: string) =>
  guideTexts(guides.find((g) => g.slug === slug)!)
    .join(' ')
    .match(/\{[^}]+\}/g) ?? [];

describe('placeholders in the guides', () => {
  it('are all ones the website fills in', () => {
    for (const g of guides) {
      for (const token of inGuide(g.slug)) {
        assert.ok(known.has(token), `${g.slug}: ${token} is not a placeholder`);
      }
    }
  });
  it('are all listed where the office looks for them', () => {
    const listed = new Set([...inGuide('placeholders'), ...inGuide('church-links')]);
    assert.deepEqual(
      [...known].filter((t) => !listed.has(t)),
      [],
    );
  });
});
