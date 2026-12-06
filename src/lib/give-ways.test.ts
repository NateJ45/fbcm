import { test } from 'node:test';
import assert from 'node:assert/strict';
import { isGiveWaysBand, isOnlineHead, linkOnlyParagraph } from './give-ways.ts';

const link = (rest: string) => ({
  _type: 'block' as const,
  markDefs: [{ _key: 'k1', _type: 'link', href: 'https://example.org/giving' }],
  children: [
    { _type: 'span' as const, text: 'Give online', marks: ['k1'] },
    { _type: 'span' as const, text: rest, marks: [] },
  ],
});

test('recognises the band and the Online head by text', () => {
  assert.equal(isGiveWaysBand('Three ways to give'), true);
  assert.equal(isGiveWaysBand('  three   ways to GIVE '), true);
  assert.equal(isGiveWaysBand('What your gift supports'), false);
  assert.equal(isOnlineHead('Online'), true);
  assert.equal(isOnlineHead('In person'), false);
});

test('a link-only paragraph gives its label and href', () => {
  assert.deepEqual(linkOnlyParagraph(link('.')), {
    label: 'Give online',
    href: 'https://example.org/giving',
  });
});

test('a paragraph with other words stays a paragraph', () => {
  assert.equal(linkOnlyParagraph(link(' any time, anywhere')), null);
});

test('an internal link is not a leave-the-site button', () => {
  const b = link('.');
  b.markDefs[0].href = '/give/';
  assert.equal(linkOnlyParagraph(b), null);
});
