import { test } from 'node:test';
import assert from 'node:assert/strict';
import { searchSuggestions, isExternalHref, GIVE_FALLBACK } from './search-suggestions.ts';

test('five rows, in order, internal ones ending in a slash', () => {
  const rows = searchSuggestions('/give/');
  assert.deepEqual(
    rows.map((r) => r.label),
    ['Service times', 'Plan a visit', 'Give', 'Sermons', 'Contact'],
  );
  for (const r of rows.filter((r) => !r.external)) assert.ok(r.href.endsWith('/'), r.href);
});

test('Give uses the address the header carries, and falls back to /give/', () => {
  assert.equal(
    searchSuggestions('https://pay.example.org/fbcm').at(2)?.href,
    'https://pay.example.org/fbcm',
  );
  assert.equal(searchSuggestions('').at(2)?.href, GIVE_FALLBACK);
  assert.equal(searchSuggestions(null).at(2)?.href, GIVE_FALLBACK);
  assert.equal(searchSuggestions('   ').at(2)?.href, GIVE_FALLBACK);
});

test('only an address on another site is external', () => {
  const origin = 'https://www.fbcmuncie.org';
  assert.equal(isExternalHref('https://pay.example.org/x', origin), true);
  assert.equal(isExternalHref('https://www.fbcmuncie.org/give/', origin), false);
  assert.equal(isExternalHref('/give/', origin), false);
  assert.equal(searchSuggestions('https://pay.example.org/x', origin).at(2)?.external, true);
  assert.equal(searchSuggestions('/give/', origin).at(2)?.external, false);
});
