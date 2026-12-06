import { test } from 'node:test';
import assert from 'node:assert/strict';
import { heroFactContacts, mapHref, telHref } from './hero-fact-contact.ts';

const SETTINGS = {
  address: '309 East Adams Street',
  city: 'Muncie',
  state: 'IN 47305',
  directionsUrl: null,
};

test('the Contact hero: phone dials, email writes, address opens the map', () => {
  const facts = [
    { value: '(765) 284-7749' },
    { value: 'office@fbcmuncie.org' },
    { value: '309 East Adams Street' },
  ];
  assert.deepEqual(heroFactContacts(facts, SETTINGS), [
    { href: 'tel:+17652847749', kind: 'tel' },
    { href: 'mailto:office@fbcmuncie.org', kind: 'mailto' },
    {
      href: 'https://www.google.com/maps/search/?api=1&query=309%20East%20Adams%20Street%2C%20Muncie%2C%20IN%2047305',
      kind: 'map',
    },
  ]);
});

test('Site settings directionsUrl wins over the built search', () => {
  const s = { ...SETTINGS, directionsUrl: 'https://maps.app.goo.gl/abc' };
  assert.equal(mapHref(s), 'https://maps.app.goo.gl/abc');
  assert.deepEqual(heroFactContacts([{ value: '309 east adams street' }], s), [
    { href: 'https://maps.app.goo.gl/abc', kind: 'map' },
  ]);
});

test('times, names and other text link nowhere (the Home and Visit heroes)', () => {
  const facts = [
    { value: '10:45 am' },
    { value: 'Live on YouTube' },
    { value: 'Jonathan Balmer' },
    { value: '75 minutes' },
    { value: null },
  ];
  assert.deepEqual(heroFactContacts(facts, SETTINGS), [null, null, null, null, null]);
});

test('an address that is not the church address links nowhere', () => {
  assert.deepEqual(heroFactContacts([{ value: '1 Main Street' }], SETTINGS), [null]);
});

test('no address in settings: no map link', () => {
  assert.deepEqual(heroFactContacts([{ value: '309 East Adams Street' }], {}), [null]);
});

test('telHref: North American numbers only', () => {
  assert.equal(telHref('765.284.7749'), 'tel:+17652847749');
  assert.equal(telHref('+1 765 284 7749'), 'tel:+17652847749');
  assert.equal(telHref('2026'), null);
  assert.equal(telHref('10:45'), null);
  assert.equal(telHref('Room 12'), null);
});
