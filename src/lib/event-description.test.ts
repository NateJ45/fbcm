import { test } from 'node:test';
import assert from 'node:assert/strict';
import { describeEvent, stripSeparators, urlLabel } from './event-description.ts';

test('drops separator lines and edge dashes', () => {
  assert.equal(stripSeparators('---\nJoin us\n---'), 'Join us');
  assert.equal(stripSeparators('Join us ---'), 'Join us');
  assert.equal(stripSeparators('--- Join us'), 'Join us');
  assert.equal(stripSeparators('One\n\n---\n\nTwo'), 'One\n\nTwo');
  assert.equal(stripSeparators('A well-known hymn'), 'A well-known hymn');
  assert.equal(stripSeparators('---'), '');
});

test('linkifies a bare URL and keeps trailing punctuation out of it', () => {
  const p = describeEvent('Sign up at https://www.example.org/sign-up/. Bring a friend.');
  assert.deepEqual(p, [
    { kind: 'text', text: 'Sign up at ' },
    { kind: 'link', text: 'example.org/sign-up', href: 'https://www.example.org/sign-up/' },
    { kind: 'text', text: '. Bring a friend.' },
  ]);
});

test('www addresses get https, and long labels are cut', () => {
  const p = describeEvent('See www.example.com/a/very/long/path/that/keeps/going/and/going');
  const link = p.find((x) => x.kind === 'link');
  assert.ok(link && link.kind === 'link');
  assert.equal(link.href.startsWith('https://www.example.com/'), true);
  assert.equal(link.text.length <= 34, true);
});

test('a cut-off address stays plain text', () => {
  assert.deepEqual(describeEvent('Details at https://exa'), [
    { kind: 'text', text: 'Details at https://exa' },
  ]);
});

test('plain text and empty input', () => {
  assert.deepEqual(describeEvent(''), []);
  assert.deepEqual(describeEvent('---'), []);
  assert.deepEqual(describeEvent('Soup supper'), [{ kind: 'text', text: 'Soup supper' }]);
  assert.equal(urlLabel('https://example.org/'), 'example.org');
});
