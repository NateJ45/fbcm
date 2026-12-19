import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { addressProblem } from './address-rule.ts';

describe('what a web address may hold', () => {
  it('takes small letters, numbers and dashes, and leaves an empty one to the required rule', () => {
    assert.equal(addressProblem('christmas-eve-2026', null), null);
    assert.equal(addressProblem(undefined, null), null);
  });
  it('stops the address that broke the deploys, and other new ones like it', () => {
    for (const a of ['Christmas Eve 2026', 'Christmas_Eve_2026', 'a/b', 'café'])
      assert.equal(addressProblem(a, null)?.level, 'error', a);
  });
  it('only warns about an address that is already live, so the post can still be published', () => {
    assert.equal(addressProblem('Christmas_Eve_2026', 'Christmas_Eve_2026')?.level, 'warning');
    assert.equal(addressProblem('Christmas Eve', 'Christmas_Eve_2026')?.level, 'error');
  });
});
