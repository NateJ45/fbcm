import { test } from 'node:test';
import assert from 'node:assert/strict';
import { distinctiveWords, isStepsBand, matchStepDocs } from './steps-band.ts';

const steps = [
  'Talk with Ella Mae Lemen, the wedding coordinator, about your date and the building.',
  'Fill out the wedding information form online.',
  'Mail the signed contract, the information sheet and a deposit to First Baptist Church, 309 East Adams Street.',
];
const docs = [
  { title: 'Wedding Contract', fileUrl: '/files/c.pdf' },
  { title: 'Bridal Packet', fileUrl: '/files/b.pdf' },
  { title: 'Wedding information form', url: 'https://x.churchtrac.com/form' },
];

test('only a "How to reserve" heading is a steps band', () => {
  assert.ok(isStepsBand('How to reserve the church'));
  assert.ok(isStepsBand('how to reserve the church'));
  assert.ok(!isStepsBand('How to give'));
  assert.ok(!isStepsBand(undefined));
});

test('distinctive words drop the generic ones', () => {
  assert.deepEqual(distinctiveWords('Wedding Contract'), ['contract']);
  assert.deepEqual(distinctiveWords('Wedding information form'), ['information', 'form']);
  assert.deepEqual(distinctiveWords('Wedding'), ['wedding']);
});

test('each step takes the document that clearly matches it', () => {
  const m = matchStepDocs(steps, docs);
  assert.equal(m[0], null);
  assert.equal(m[1]?.title, 'Wedding information form');
  assert.equal(m[2]?.title, 'Wedding Contract');
});

test('a document with nothing to link, or no match, is never used', () => {
  assert.deepEqual(matchStepDocs(steps, [{ title: 'Wedding Contract' }]), [null, null, null]);
  assert.deepEqual(matchStepDocs(steps, [{ title: 'Bridal Packet', fileUrl: '/b.pdf' }]), [
    null,
    null,
    null,
  ]);
});

test('a document is used by one step only', () => {
  const twice = ['Sign the contract.', 'Return the contract.'];
  const m = matchStepDocs(twice, [{ title: 'Wedding Contract', fileUrl: '/c.pdf' }]);
  assert.equal(m[0]?.title, 'Wedding Contract');
  assert.equal(m[1], null);
});
