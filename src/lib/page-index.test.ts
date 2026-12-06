import { test } from 'node:test';
import assert from 'node:assert/strict';
import { pageIndex, pageHasIndex, headingLabel, hasEditorAnchor, MIN_ITEMS } from './page-index.ts';

const band = (id: string, anchor: string | null, heading: unknown) => ({
  id,
  anchor: anchor === null ? undefined : { current: anchor },
  heading,
});

const visit = [
  band('page-1-band', null, 'What to Expect on Sunday'),
  band('page-2-band', null, 'How the morning runs'),
  band('accessibility', 'accessibility', 'Doors, parking and access'),
  band('children', 'children', 'Your children'),
  band('page-5-band', null, 'Frequently asked questions'),
  band('connect', 'connect', 'Let us know you’re coming'),
];

test('items are the bands with an editor anchor, labelled by their heading', () => {
  const idx = pageIndex(visit, '/visit/');
  assert.ok(idx);
  assert.deepEqual(
    idx.items.map((i) => [i.id, i.label]),
    [
      ['accessibility', 'Doors, parking and access'],
      ['children', 'Your children'],
      ['connect', 'Let us know you’re coming'],
    ],
  );
});

test('the index sits under the opener (row 1), or at 0 when the first band is an item', () => {
  assert.equal(pageIndex(visit, '/visit/')?.at, 1);
  const first = [band('a', 'a', 'A'), band('b', 'b', 'B'), band('c', 'c', 'C')];
  assert.equal(pageIndex(first, '/history/')?.at, 0);
});

test('fewer than three items means no index', () => {
  assert.equal(MIN_ITEMS, 3);
  assert.equal(pageIndex(visit.slice(0, 4), '/visit/'), null);
});

test('only the four pages get one, with or without slash and under /preview', () => {
  assert.equal(pageHasIndex('/visit/'), true);
  assert.equal(pageHasIndex('/who-we-are'), true);
  assert.equal(pageHasIndex('/preview/ministries/'), true);
  assert.equal(pageHasIndex('/history/'), true);
  assert.equal(pageHasIndex('/beliefs/'), false);
  assert.equal(pageIndex(visit, '/beliefs/'), null);
});

test('a band with an anchor but no heading, or a heading but no anchor, is not an item', () => {
  const blocks = [
    band('o', null, 'Opener'),
    band('a', 'a', ''),
    band('b', 'b', undefined),
    band('c', 'c', { not: 'a string' }),
    band('d', null, 'No anchor'),
    band('e', 'e', 'E'),
    band('f', 'f', 'F'),
    band('g', 'g', 'G'),
  ];
  assert.deepEqual(
    pageIndex(blocks, '/history/')?.items.map((i) => i.id),
    ['e', 'f', 'g'],
  );
});

test('labels are stega-cleaned and set on one line', () => {
  assert.equal(headingLabel('  Our\n   Pledge  '), 'Our Pledge');
  assert.equal(headingLabel(null), '');
  // A stray marker-only anchor is no anchor at all.
  assert.equal(hasEditorAnchor({ anchor: { current: '​﻿' } }), false);
  assert.equal(hasEditorAnchor({ anchor: { current: 'pledge' } }), true);
  assert.equal(hasEditorAnchor({}), false);
});

test('duplicate wrapper ids are listed once', () => {
  const blocks = [
    band('o', null, 'Opener'),
    band('a', 'a', 'A'),
    band('a', 'a', 'A again'),
    band('b', 'b', 'B'),
    band('c', 'c', 'C'),
  ];
  assert.deepEqual(
    pageIndex(blocks, '/ministries/')?.items.map((i) => i.id),
    ['a', 'b', 'c'],
  );
});
