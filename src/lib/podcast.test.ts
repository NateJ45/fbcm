// scaffold-file: journal
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { episodeOf, episodesOf, podcastXml, type EpisodeDoc } from './podcast.ts';
import { clock, id3Size, mp3Seconds } from './mp3-duration.ts';
import { fileType, siteFileUrl } from './file-url.ts';

const SHA = '0123456789abcdef0123456789abcdef01234567';
const show = {
  title: 'Show',
  author: 'Church',
  description: 'Sermons',
  email: 'info@example.org',
  siteUrl: 'https://www.example.org',
  feedUrl: 'https://www.example.org/podcast.xml',
  imageUrl: 'https://www.example.org/cover.jpg',
};
const doc = (over: Partial<EpisodeDoc> = {}): EpisodeDoc => ({
  _id: 'ep1',
  audioUrl: `/files/${SHA}.mp3`,
  audioSize: 1000,
  sermon: {
    title: 'Our Advocate',
    slug: 'our-advocate',
    publishedAt: '2025-06-04T14:00:00Z',
    author: 'Jonathan Balmer',
    excerpt: 'A short summary.',
    opening: 'This week we read John 14:8-17 together.',
  },
  ...over,
});

test('an episode takes its facts from the sermon preview', () => {
  const e = episodeOf(doc())!;
  assert.equal(e.title, 'Our Advocate');
  assert.equal(e.date.toISOString(), '2025-06-08T17:00:00.000Z');
  assert.equal(e.preacher, 'Jonathan Balmer');
  assert.equal(e.scripture, 'John 14:8-17');
  assert.equal(e.guid, 'ep1');
});

test('the boxes override the preview, and an old episode stands alone', () => {
  assert.equal(episodeOf(doc({ title: 'Other', preacher: 'Guest' }))!.preacher, 'Guest');
  const old = episodeOf(
    doc({ sermon: null, title: 'Old', date: '2024-02-11T11:00:00Z', guid: 'https://old/1' }),
  )!;
  assert.equal(old.guid, 'https://old/1');
  assert.equal(old.slug, '');
});

test('an unfinished episode is left out, not thrown', () => {
  assert.equal(episodeOf(doc({ audioUrl: null })), null);
  assert.equal(episodeOf(doc({ sermon: null })), null);
  assert.deepEqual(episodesOf(null), []);
});

test('a draft and its published twin share an ID', () => {
  assert.equal(episodeOf(doc({ _id: 'drafts.ep1' }))!.guid, 'ep1');
});

test('the feed has whole addresses, escaped words and the newest first', () => {
  const xml = podcastXml(
    show,
    episodesOf([
      doc({ _id: 'old', date: '2024-02-11T11:00:00Z', title: 'Bread & <Wine>' }),
      doc({ _id: 'new' }),
    ]),
  );
  assert.match(
    xml,
    new RegExp(`url="https://www\\.example\\.org/files/${SHA}\\.mp3" length="1000"`),
  );
  assert.match(xml, /<title>Bread &amp; &lt;Wine&gt;<\/title>/);
  assert.ok(xml.indexOf('>new</guid>') < xml.indexOf('>old</guid>'));
  assert.match(xml, /<itunes:email>info@example\.org</);
  assert.doesNotMatch(xml, /itunes:duration/);
});

test('an MP3 is served from this site as audio', () => {
  const cdn = `https://cdn.sanity.io/files/p/d/${SHA}.mp3`;
  assert.equal(siteFileUrl(cdn, 'p', 'd'), `/files/${SHA}.mp3`);
  assert.equal(fileType(`${SHA}.mp3`), 'audio/mpeg');
});

// 128 kbps, 44.1 kHz, joint stereo, MPEG 1 layer III: 417-byte frames.
const frames = (n: number) => {
  const b = new Uint8Array(417 * n);
  for (let i = 0; i < n; i++) b.set([0xff, 0xfb, 0x90, 0x40], i * 417);
  return b;
};

test('a constant-bitrate length comes from the size', () => {
  assert.equal(mp3Seconds(frames(4), 16_000 * 60), 60);
});

test('a variable-bitrate length comes from the frame count', () => {
  const b = frames(4);
  b.set([0x49, 0x6e, 0x66, 0x6f, 0, 0, 0, 1, 0, 0, 0x26, 0xbb], 36); // "Info", 9915 frames
  assert.equal(mp3Seconds(b, 5), 259);
});

test('an ID3 tag is measured, and nonsense gives no length', () => {
  assert.equal(id3Size(new Uint8Array([0x49, 0x44, 0x33, 4, 0, 0, 0, 0, 2, 1])), 267);
  assert.equal(mp3Seconds(new Uint8Array(500), 500), null);
  assert.equal(clock(2712), '45:12');
  assert.equal(clock(3723), '1:02:03');
});
