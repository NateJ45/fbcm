// scaffold-file: journal
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { checkEpisode, factsOf, fileDay, minutesLabel } from './podcast-checks.ts';

const day = (iso: string) => new Date(`${iso}T00:00:00Z`);
const base = { id: 'drafts.a', day: day('2026-12-20'), others: [] };
const NAME = '2026.12.20 - Make Straight the Way - Nothing Will Be Impossible - Luke 1.26-38.mp3';
const of = (checks: ReturnType<typeof checkEpisode>, key: string) =>
  checks.find((c) => c.key === key);

test('fileDay reads both ways the office names files, and nothing else', () => {
  assert.equal(fileDay(NAME), '2026-12-20');
  assert.equal(fileDay('2024-02-25 - Title.mp3'), '2024-02-25');
  assert.equal(fileDay('sermon.mp3'), '');
  assert.equal(fileDay('2026.13.45 - x.mp3'), '');
  assert.equal(fileDay(undefined), '');
});

test('the date in the file name: a tick, a warning, or no line', () => {
  assert.equal(
    of(checkEpisode({ ...base, fileName: NAME }), 'date')?.text,
    'The file name and the sermon have the same date, December 20.',
  );
  const wrong = of(checkEpisode({ ...base, fileName: '2026.12.13 - x.mp3' }), 'date');
  assert.equal(wrong?.tone, 'warn');
  assert.equal(wrong?.title, 'This may be the wrong recording.');
  assert.equal(wrong?.text, 'The file name says December 13, but this sermon is December 20.');
  assert.equal(of(checkEpisode({ ...base, fileName: 'x.mp3' }), 'date'), undefined);
});

test('the same recording or sermon preview on another episode names it', () => {
  const other = {
    id: 'b',
    title: 'Good News to the Poor',
    day: day('2026-12-13'),
    assetId: 'file-1',
    sermonRef: 's1',
  };
  const checks = checkEpisode({ ...base, assetId: 'file-1', sermonRef: 's1', others: [other] });
  assert.equal(of(checks, 'recording')?.text, 'Good News to the Poor, December 13, 2026.');
  assert.equal(of(checks, 'sermon')?.tone, 'warn');
});

test('the draft and published copy of one episode are not duplicates', () => {
  const twin = { id: 'a', title: 'Same', day: null, assetId: 'file-1', sermonRef: 's1' };
  const checks = checkEpisode({ ...base, assetId: 'file-1', sermonRef: 's1', others: [twin] });
  assert.equal(of(checks, 'recording')?.tone, 'ok');
  assert.equal(of(checks, 'sermon'), undefined);
});

test('length', () => {
  const len = (seconds: number) => of(checkEpisode({ ...base, seconds }), 'length');
  assert.equal(len(38 * 60 + 15)?.text, '38 minutes, about the usual length.');
  assert.equal(len(3700)?.title, 'Longer than usual.');
  assert.match(len(3700)?.text ?? '', /may be the whole service/);
  assert.equal(len(600)?.title, 'Shorter than usual.');
  assert.equal(of(checkEpisode(base), 'length'), undefined);
  assert.equal(minutesLabel(2297), '38 min');
  assert.equal(minutesLabel(null), '');
});

test('facts come from the sermon preview, before there is a recording', () => {
  const f = factsOf({
    _id: 'drafts.a',
    sermon: {
      title: 'Nothing Will Be Impossible',
      publishedAt: '2026-12-16T15:00:00Z',
      author: 'Jonathan Balmer',
      opening: 'Read Luke 1:26-38 with us.',
    },
  });
  assert.equal(f.title, 'Nothing Will Be Impossible');
  assert.equal(f.day?.toISOString().slice(0, 10), '2026-12-20');
  assert.equal(f.scripture, 'Luke 1:26-38');
  assert.equal(f.preacher, 'Jonathan Balmer');
});

test('an empty episode has no title and no date', () => {
  const f = factsOf({ _id: 'drafts.a' });
  assert.equal(f.title, '');
  assert.equal(f.day, null);
});
