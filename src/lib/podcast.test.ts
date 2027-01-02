// scaffold-file: journal
import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  episodeDay,
  episodeOf,
  episodesOf,
  listenPath,
  minutesLabel,
  podcastXml,
  regularPreachers,
  regularsOn,
  seriesIn,
  shortTitle,
  type EpisodeDoc,
} from './podcast.ts';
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

// The old podcast's real titles, in each of the shapes it used.
const OLD = [
  '02/25/2024 - Passion Despite Neglect - Anointing Of Jesus',
  '03/24/2024 - Passion Despite Ignorance',
  '09/22/2024 - Fruit Of The Spirit - Patience 2024',
  '10/13/2024 - Fruit Of The Spirit - Faithfulness 2024',
  '11/03/2024 - One -Unity Comes From God - One Authority 2024',
  '11/10/2024 - One - Unity Comes From God - One Truth 2024',
  '01/05/2025 - Sermon On The Mount - Mountaintop Manifesto',
  '02/16/2025 - Punctuation - Dr. Bill Eidson',
  'Mountaintop Seeking - Matthew 7:1-12 - Sermon On The Mount',
  'Proclaimers - 1 Thessalonians 2:1-16 - The Book Of 1st Thessalonians',
  'Laborers - 1 Thessalonians 4:1 - 12 - The Book Of 1st Thessalonians',
  'Imitators - 1 Thessalonians 1 - The Book Of 1st Thessalonians',
  'Remembering The Resurrection - Luke 24;1-12; 36-49 - Easter',
  "God's Power To Rebuild - Ezra 1; 2:1; 2:64-70 - Standing on the Promises: God's Power to Rebuild",
];

test('an old title is cut down to the sermon, whichever way round it was written', () => {
  const series = seriesIn(OLD);
  assert.deepEqual(
    OLD.map((t) => shortTitle(t, series, 'Dr. Bill Eidson')),
    [
      'Passion Despite Neglect',
      'Passion Despite Ignorance',
      'Patience',
      'Faithfulness',
      'One Authority',
      'One Truth',
      'Mountaintop Manifesto',
      'Punctuation',
      'Mountaintop Seeking',
      'Proclaimers',
      'Laborers',
      'Imitators',
      'Remembering The Resurrection',
      "God's Power To Rebuild",
    ],
  );
});

test('a title that was never built that way is left alone', () => {
  for (const t of [
    'Come To Jesus: On Gossip',
    'The Shepherd-King',
    'Advent - A Season',
    'Hope 2024',
  ])
    assert.equal(shortTitle(t, new Set(['advent'])), t);
});

test('the page name comes from the preview for an old title, and from the box for a new one', () => {
  const old = '06/08/2025 - Advocacy In Action - Our Advocates';
  assert.equal(episodeOf(doc({ title: old }))!.name, 'Our Advocate');
  assert.equal(episodeOf(doc({ title: old }))!.title, old);
  assert.equal(episodeOf(doc({ title: 'A Better Name' }))!.name, 'A Better Name');
  assert.equal(episodeOf(doc())!.name, 'Our Advocate');
});

test('an episode plays on its sermon page, or on its own row', () => {
  assert.equal(listenPath(episodeOf(doc())!), '/post/our-advocate/#hear');
  const alone = episodeOf(doc({ sermon: null, title: 'Old', date: '2024-02-11T04:00:00Z' }))!;
  assert.equal(listenPath(alone), '/sermons/#ep1');
  assert.match(
    podcastXml(show, [alone]),
    /<link>https:\/\/www\.example\.org\/sermons\/#ep1<\/link>/,
  );
  // 4am UTC is still the evening before in Muncie.
  assert.equal(episodeDay(alone), '2024-02-10');
});

test('regular preachers are counted one by one, and a shared sermon is both of theirs', () => {
  const by = (preacher: string, n: number) => Array.from({ length: n }, () => ({ preacher }));
  const all = [...by('A B', 9), ...by('C D', 7), ...by('A B and C D', 1), ...by('Guest', 2)];
  assert.deepEqual(regularPreachers(all), ['A B', 'C D']);
  assert.deepEqual(regularsOn({ preacher: 'A B and C D' }, ['A B', 'C D']), ['A B', 'C D']);
  assert.deepEqual(regularsOn({ preacher: 'Guest' }, ['A B']), []);
});

test('minutes are whole, and missing when the length is unknown', () => {
  assert.equal(minutesLabel({ seconds: 2007 }), '33 min');
  assert.equal(minutesLabel({ seconds: null }), '');
});
