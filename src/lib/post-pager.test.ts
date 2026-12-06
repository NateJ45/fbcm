import { test } from 'node:test';
import assert from 'node:assert/strict';
import { pagerFor } from './post-pager.ts';

const door = (slug: string, title: string) => ({ label: 'x', slug, title, sub: '' });

test('a sermon preview gets sermon labels and trailing-slash hrefs', () => {
  const p = pagerFor({ before: door('old', 'Older one'), after: door('new', 'Newer one') }, true);
  assert.deepEqual(p.prev, { label: 'Previous sermon', title: 'Older one', href: '/post/old/' });
  assert.deepEqual(p.next, { label: 'Next sermon', title: 'Newer one', href: '/post/new/' });
});

test('any other post is called a post, never a sermon', () => {
  const p = pagerFor({ before: door('old', 'Older one'), after: null }, false);
  assert.equal(p.prev?.label, 'Previous post');
  assert.equal(p.next, null);
});

test('a door with no slug or title is dropped', () => {
  const p = pagerFor({ before: door('', 'No slug'), after: door('n', '') }, true);
  assert.equal(p.prev, null);
  assert.equal(p.next, null);
});
