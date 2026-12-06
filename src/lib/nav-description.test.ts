import { test } from 'node:test';
import assert from 'node:assert/strict';
import { navDescription } from './nav-description.ts';
import { NAV_DESCRIPTIONS } from '../data/nav-descriptions.ts';

test('finds a description whatever the slash, query or hash', () => {
  assert.equal(navDescription('/beliefs/'), 'What we believe and teach');
  assert.equal(navDescription('/beliefs'), 'What we believe and teach');
  assert.equal(navDescription('/beliefs/?a=1#x'), 'What we believe and teach');
  assert.equal(navDescription('https://www.fbcmuncie.org/beliefs/'), 'What we believe and teach');
});

test('a link with no entry, or no address, has no description', () => {
  assert.equal(navDescription('/somewhere-new/'), null);
  assert.equal(navDescription(''), null);
  assert.equal(navDescription(undefined), null);
  assert.equal(navDescription('mailto:a@b.org'), null);
});

test('every description is short, plain and dash-free', () => {
  for (const [href, text] of Object.entries(NAV_DESCRIPTIONS)) {
    assert.match(href, /^\/[a-z0-9-]+\/$/, `${href} is a lowercase path with a trailing slash`);
    assert.ok(text.split(/\s+/).length < 7, `${href}: under 7 words`);
    assert.ok(!/[–—]/.test(text), `${href}: no dashes`);
  }
});
