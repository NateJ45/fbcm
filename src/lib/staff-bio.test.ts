import { test } from 'node:test';
import assert from 'node:assert/strict';
import { enrichBio, shortUrl, type BioBlock } from './staff-bio.ts';

const block = (text: string, extra: Partial<BioBlock> = {}): BioBlock => ({
  _type: 'block',
  _key: 'b',
  style: 'normal',
  markDefs: [],
  children: [{ _type: 'span', _key: 's', text, marks: [] }],
  ...extra,
});
const texts = (b: BioBlock) => (b.children ?? []).map((c) => c.text);
const hrefs = (b: BioBlock) => (b.markDefs ?? []).map((d) => d.href);

test('drops an Email line that repeats the header address', () => {
  const out = enrichBio(
    [block('Hello'), block('Email: kendall@fbcmuncie.org')],
    'kendall@fbcmuncie.org',
  ) as BioBlock[];
  assert.equal(out.length, 1);
  assert.deepEqual(texts(out[0]), ['Hello']);
});

test('keeps and links an Email line when the header has no address', () => {
  const out = enrichBio([block('Email: a@b.org')], '') as BioBlock[];
  assert.deepEqual(texts(out[0]), ['Email: ', 'a@b.org']);
  assert.deepEqual(hrefs(out[0]), ['mailto:a@b.org']);
});

test('keeps a different address and links it', () => {
  const out = enrichBio(
    [block('Email: other@fbcmuncie.org')],
    'kendall@fbcmuncie.org',
  ) as BioBlock[];
  assert.deepEqual(hrefs(out[0]), ['mailto:other@fbcmuncie.org']);
});

test('drops the duplicate line inside a soft-break block, keeps the rest', () => {
  const out = enrichBio(
    [block('Email: j@f.org\nFacebook: https://www.facebook.com/j.b')],
    'J@f.org',
  ) as BioBlock[];
  assert.deepEqual(texts(out[0]), ['Facebook: ', 'facebook.com/j.b']);
  assert.deepEqual(hrefs(out[0]), ['https://www.facebook.com/j.b']);
});

test('a named handle links to its network, an unnamed one stays text', () => {
  const out = enrichBio([block('Instagram: @jon_b, Threads: @jon_b')], null) as BioBlock[];
  assert.deepEqual(hrefs(out[0]), [
    'https://www.instagram.com/jon_b',
    'https://www.threads.net/@jon_b',
  ]);
  const plain = enrichBio([block('Find @someone here')], null) as BioBlock[];
  assert.deepEqual(hrefs(plain[0]), []);
  assert.deepEqual(texts(plain[0]), ['Find @someone here']);
});

test('trailing punctuation stays out of the link', () => {
  const out = enrichBio([block('See https://example.org/page.')], null) as BioBlock[];
  assert.deepEqual(texts(out[0]), ['See ', 'example.org/page', '.']);
});

test('already-marked spans and non-blocks pass through', () => {
  const marked = block('', {
    children: [{ _type: 'span', _key: 'x', text: 'a@b.org', marks: ['strong'] }],
  });
  const out = enrichBio([marked, { _type: 'image' }], null) as BioBlock[];
  assert.deepEqual(texts(out[0]), ['a@b.org']);
  assert.equal(out[1]._type, 'image');
  assert.equal(enrichBio(undefined, 'x@y.org'), undefined);
  assert.equal(shortUrl('https://www.x.com/a/'), 'x.com/a');
});
