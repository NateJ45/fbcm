import assert from 'node:assert/strict';
import test from 'node:test';
import { stripPodcastAudio } from './podcast-backup.mjs';

const file = (hash) => ({ _type: 'file', _sanityAsset: `file@file://./files/${hash}-mp3.bin` });
const ndjson = (...docs) => docs.map((d) => JSON.stringify(d)).join('\n') + '\n';

test('an episode keeps a weak link to its recording, and the MP3 goes', () => {
  const out = stripPodcastAudio(
    ndjson({ _id: 'drafts.podcast-1', _type: 'podcastEpisode', audio: file('aa11') }),
  );
  assert.deepEqual(out.files, ['aa11-mp3.bin']);
  assert.deepEqual(JSON.parse(out.text.trim()).audio, {
    _type: 'file',
    asset: { _type: 'reference', _ref: 'file-aa11-mp3', _weak: true },
  });
  assert.ok(out.text.endsWith('\n'));
});

test('other documents and shared recordings are left alone', () => {
  const page = { _id: 'p', _type: 'page', download: file('bb22') };
  const shared = { _id: 'q', _type: 'page', download: file('cc33') };
  const input = ndjson(page, shared, { _id: 'e', _type: 'podcastEpisode', audio: file('cc33') });
  const out = stripPodcastAudio(input);
  assert.deepEqual(out.files, []);
  assert.ok(out.text.startsWith(ndjson(page, shared)));
});

test('an audio file named some other way stops the step', () => {
  const doc = {
    _id: 'e',
    _type: 'podcastEpisode',
    audio: { _sanityAsset: 'file@file://./files/dd.mp3' },
  };
  assert.throws(() => stripPodcastAudio(ndjson(doc)), /unrecognised/);
});
