// scaffold-file: journal
// Safe to edit by hand
import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  findLiveLine,
  liveLineNeedsVideo,
  matchSermonVideo,
  parseChannelFeed,
  retargetLinks,
  serviceIsOver,
  updateLiveLine,
  videoSunday,
  videoUrl,
  type FeedVideo,
} from './sermon-video.ts';

// The shape of the real feed (fetched 2026-09-24), trimmed to three entries.
const FEED = `<?xml version="1.0" encoding="UTF-8"?>
<feed xmlns:yt="http://www.youtube.com/xml/schemas/2015" xmlns="http://www.w3.org/2005/Atom">
 <title>First Baptist Church</title>
 <published>2014-08-18T13:32:12+00:00</published>
 <entry>
  <id>yt:video:y435wOf6Tgc</id>
  <yt:videoId>y435wOf6Tgc</yt:videoId>
  <title>How to Let Your &#39;Yes&#39; Be Yes and Your &#39;No,&#39; No - Matthew 21:23-32 - Kingdom Come</title>
  <published>2026-09-23T18:03:21+00:00</published>
 </entry>
 <entry>
  <yt:videoId>IHCl1D02F5Q</yt:videoId>
  <title>Unequal Opportunity Grace - Matthew 20:1-16 - Kingdom Come</title>
  <published>2026-09-21T04:13:44+00:00</published>
 </entry>
 <entry>
  <yt:videoId>AwHIHRt0Gm0</yt:videoId>
  <title>Grace for the Helpless - Romans 7:15–25a - Good Grace</title>
  <published>2026-07-05T16:14:48+00:00</published>
 </entry>
 <entry><title>no id</title><published>2026-01-01T00:00:00+00:00</published></entry>
</feed>`;

test('parseChannelFeed reads id, title and date, decodes entities, drops broken entries', () => {
  const v = parseChannelFeed(FEED);
  assert.equal(v.length, 3, 'the feed title and the id-less entry are not videos');
  assert.equal(v[0].id, 'y435wOf6Tgc');
  assert.equal(
    v[0].title,
    "How to Let Your 'Yes' Be Yes and Your 'No,' No - Matthew 21:23-32 - Kingdom Come",
  );
  assert.equal(v[1].published, '2026-09-21T04:13:44+00:00');
  assert.deepEqual(parseChannelFeed(''), []);
});

test('videoSunday: Sunday is itself, Monday is the Sunday before, midweek the Sunday after', () => {
  // 04:13 UTC Monday Sep 21 is 00:13 Monday in Muncie: the Sep 20 recording.
  assert.equal(videoSunday('2026-09-21T04:13:44+00:00'), '2026-09-20');
  // 03:30 UTC Monday is still 23:30 Sunday in Muncie.
  assert.equal(videoSunday('2026-09-21T03:30:00+00:00'), '2026-09-20');
  // Sunday noon.
  assert.equal(videoSunday('2026-07-05T16:14:48+00:00'), '2026-07-05');
  // A Wednesday upload is the coming Sunday's stream.
  assert.equal(videoSunday('2026-09-23T18:03:21+00:00'), '2026-09-27');
  assert.equal(videoSunday('not a date'), null);
});

test('matchSermonVideo: the Sunday decides; a disagreeing passage rules a video out', () => {
  const v = parseChannelFeed(FEED);
  assert.equal(matchSermonVideo('2026-09-20', 'Matthew 20:1-16', v)?.id, 'IHCl1D02F5Q');
  assert.equal(matchSermonVideo('2026-09-20', '', v)?.id, 'IHCl1D02F5Q', 'no reading: date alone');
  assert.equal(matchSermonVideo('2026-09-27', 'Matthew 21:23-32', v)?.id, 'y435wOf6Tgc');
  assert.equal(matchSermonVideo('2026-09-20', 'Genesis 1:1', v), null, 'wrong passage');
  assert.equal(matchSermonVideo('2026-01-04', 'Luke 2:1-20', v), null, 'older than the feed');
  assert.equal(matchSermonVideo(null, '', v), null);
});

test('matchSermonVideo: two videos on one Sunday need the passage to pick one', () => {
  const two: FeedVideo[] = [
    { id: 'a', title: 'Sermon - John 3:16-21', published: '2026-09-20T15:00:00Z' },
    { id: 'b', title: 'Hymn sing - Psalm 23:1-6', published: '2026-09-20T18:00:00Z' },
  ];
  assert.equal(matchSermonVideo('2026-09-20', 'John 3:16', two)?.id, 'a');
  assert.equal(matchSermonVideo('2026-09-20', '', two), null, 'no passage, no way to choose');
  const untitled: FeedVideo[] = [
    { id: 'a', title: 'Sunday worship', published: '2026-09-20T15:00:00Z' },
    { id: 'b', title: 'Sunday worship (audio)', published: '2026-09-20T18:00:00Z' },
  ];
  assert.equal(matchSermonVideo('2026-09-20', 'John 3:16', untitled), null);
});

// Real uploads, 2026: each shared a Sunday with a sermon and names no passage.
test('matchSermonVideo: the only video that week is no match without the passage', () => {
  const eve: FeedVideo = {
    id: 'da_KHprztv8',
    title: 'Christmas Eve Service',
    published: '2026-12-19T14:43:50Z',
  };
  const sermon: FeedVideo = {
    id: 'SdWxaWHjFiE',
    title: 'Nothing Will Be Impossible - Luke 1:26-38 - Make Straight the Way',
    published: '2026-12-21T04:59:34Z',
  };
  // Saturday, before that Sunday's stream is listed.
  assert.equal(matchSermonVideo('2026-12-20', 'Luke 1:26-38', [eve]), null);
  assert.equal(matchSermonVideo('2026-12-20', 'Luke 1:26-38', [sermon, eve])?.id, 'SdWxaWHjFiE');
  // The sermon has left the newest 15 and the concert posted after it has not.
  const concert: FeedVideo = {
    id: 'UM_Z0jgcYPY',
    title: 'Messiah Sing In & Carols',
    published: '2026-11-16T20:37:56Z',
  };
  assert.equal(matchSermonVideo('2026-11-15', 'Judges 4:1-7', [concert]), null);
});

test('matchSermonVideo: a double space in the title does not hide its passage', () => {
  const v: FeedVideo = {
    id: '3uH1a4YokPM',
    title: 'Dealing with the Lapse -  1 Timothy  3:14-16 - Guest Preacher',
    published: '2026-11-02T05:43:24Z',
  };
  assert.equal(matchSermonVideo('2026-11-01', '1 Timothy 3:14-16', [v])?.id, '3uH1a4YokPM');
});

test('videoUrl', () => {
  assert.equal(
    videoUrl({ id: 'IHCl1D02F5Q', title: '', published: '' }),
    'https://www.youtube.com/watch?v=IHCl1D02F5Q',
  );
});

test('retargetLinks moves only the matching link annotations, without mutating', () => {
  const streams = 'https://www.youtube.com/@FbcmuncieOrg/streams';
  const body = [
    {
      _type: 'block',
      markDefs: [
        { _type: 'link', href: streams },
        { _type: 'link', href: '/x' },
      ],
    },
    { _type: 'block', markDefs: [] },
    { _type: 'image' },
  ];
  const out = retargetLinks(body, streams, 'https://www.youtube.com/watch?v=a');
  assert.equal(out[0].markDefs?.[0].href, 'https://www.youtube.com/watch?v=a');
  assert.equal(out[0].markDefs?.[1].href, '/x');
  assert.equal(out[1], body[1], 'untouched blocks keep their identity');
  assert.equal(body[0].markDefs?.[0].href, streams, 'input not mutated');
  assert.equal(retargetLinks(body, streams, streams), body);
  assert.equal(retargetLinks(null, streams, 'x'), null);
});

// The line as the Wednesday preview writes it.
const LIVE = 'https://www.youtube.com/@FbcmuncieOrg/live';
const STREAMS = 'https://www.youtube.com/@FbcmuncieOrg/streams';
const VIDEO = 'https://www.youtube.com/watch?v=SdWxaWHjFiE';
const liveBody = (href: string, lead = 'Can’t make it in person? ') => [
  { _type: 'block', children: [{ _type: 'span', text: 'Join us this Sunday.' }], markDefs: [] },
  {
    _type: 'block',
    _key: 'b6',
    children: [
      { _type: 'span', _key: 'a', text: lead, marks: [] },
      { _type: 'span', _key: 'b', text: 'Watch the service live on YouTube', marks: ['l2'] },
      { _type: 'span', _key: 'c', text: '.', marks: [] },
    ],
    markDefs: [{ _type: 'link', _key: 'l2', href }],
  },
];
const lineOf = (body: ReturnType<typeof liveBody>) => ({
  text: body[1].children.map((c) => c.text).join(''),
  href: body[1].markDefs[0].href,
});

test('findLiveLine finds the sentence, and only that sentence', () => {
  assert.equal(findLiveLine(liveBody(LIVE))?.href, LIVE);
  assert.equal(
    findLiveLine(liveBody(LIVE, "Can't make it in person? "))?.index,
    1,
    'straight quote',
  );
  assert.equal(findLiveLine(liveBody(LIVE, 'Something else. ')), null);
  assert.equal(findLiveLine(liveBody('/visit')), null, 'not a YouTube link');
  assert.equal(findLiveLine(null), null);
  assert.equal(liveLineNeedsVideo(findLiveLine(liveBody(LIVE))), true);
  assert.equal(liveLineNeedsVideo(findLiveLine(liveBody(VIDEO))), false);
  assert.equal(liveLineNeedsVideo(null), false);
});

test('updateLiveLine before the service: the words stay, the link takes a sure match', () => {
  const body = liveBody(LIVE);
  const words = 'Can’t make it in person? Watch the service live on YouTube.';
  const before = { over: false, recordings: STREAMS };
  assert.deepEqual(lineOf(updateLiveLine(body, { ...before, video: VIDEO })), {
    text: words,
    href: VIDEO,
  });
  assert.deepEqual(lineOf(updateLiveLine(body, { ...before, video: '' })), {
    text: words,
    href: LIVE,
  });
  assert.equal(body[1].markDefs[0].href, LIVE, 'input not mutated');
});

test('updateLiveLine after the service: the recording, and never the live page', () => {
  const words = 'Missed this service? View the livestream recording on YouTube.';
  const after = { over: true, recordings: STREAMS };
  assert.deepEqual(lineOf(updateLiveLine(liveBody(LIVE), { ...after, video: VIDEO })), {
    text: words,
    href: VIDEO,
  });
  assert.deepEqual(lineOf(updateLiveLine(liveBody(LIVE), { ...after, video: '' })), {
    text: words,
    href: STREAMS,
  });
  // A video someone chose is kept, whatever the match says.
  const other = 'https://www.youtube.com/watch?v=xxxxxxxxxxx';
  assert.deepEqual(lineOf(updateLiveLine(liveBody(VIDEO), { ...after, video: other })), {
    text: words,
    href: VIDEO,
  });
});

test('serviceIsOver turns at 1 pm in Muncie on the Sunday, winter and summer', () => {
  assert.equal(serviceIsOver('2027-01-03', new Date('2027-01-03T17:59:00Z')), false);
  assert.equal(serviceIsOver('2027-01-03', new Date('2027-01-03T18:00:00Z')), true);
  assert.equal(serviceIsOver('2027-07-04', new Date('2027-07-04T16:59:00Z')), false);
  assert.equal(serviceIsOver('2027-07-04', new Date('2027-07-04T17:00:00Z')), true);
  // Saturday night in Muncie is already Sunday in UTC.
  assert.equal(serviceIsOver('2027-01-03', new Date('2027-01-03T03:00:00Z')), false);
  assert.equal(serviceIsOver('2027-01-03', new Date('2027-01-04T15:00:00Z')), true);
});
