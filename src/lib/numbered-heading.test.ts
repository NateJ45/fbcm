import { test } from 'node:test';
import assert from 'node:assert/strict';
import { leadingCount, isNumberedRun } from './numbered-heading.ts';

test('a heading that opens with a count word or digits gives that count', () => {
  assert.equal(leadingCount('Four things to look for'), 4);
  assert.equal(leadingCount('  three ways to give'), 3);
  assert.equal(leadingCount('12 months'), 12);
  assert.equal(leadingCount('Seven: a short list'), 7);
});

test('no count, or a word that only starts like one, gives null', () => {
  assert.equal(leadingCount('Our spaces'), null);
  assert.equal(leadingCount('Onesimus and Philemon'), null);
  assert.equal(leadingCount('Fourteen reasons'), null);
  assert.equal(leadingCount(''), null);
  assert.equal(leadingCount(undefined), null);
  assert.equal(leadingCount('0 things'), null);
});

test('a run is numbered only when the heading names exactly the items there are', () => {
  assert.equal(isNumberedRun('Four things to look for', 4), true);
  assert.equal(isNumberedRun('Four things to look for', 5), false);
  assert.equal(isNumberedRun('Our spaces', 4), false);
  assert.equal(isNumberedRun('One thing', 1), false);
});
