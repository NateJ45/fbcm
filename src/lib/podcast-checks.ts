// scaffold-file: journal
// Safe to edit by hand
// The gentle reminders beside Publish on a podcast episode, and the facts the
// Studio shows about one. They NEVER stop anyone publishing.
//
// The facts themselves come from episodeOf (src/lib/podcast.ts), so the Studio
// and the website cannot disagree (CLAUDE.md rule 15).
//
// PURE: no Sanity, no fetch. Tests: podcast-checks.test.ts.
import { episodeOf, type EpisodeDoc } from './podcast.ts';
import { formatDay, isoDay, localDay } from './sermon-derive.ts';

export interface EpisodeFacts {
  /** The title the website shows (old podcast titles lose their date and series). */
  title: string;
  /** The calendar day in Muncie, as a Date at 00:00 UTC. */
  day: Date | null;
  preacher: string;
  scripture: string;
  description: string;
  slug: string;
}

const NO_TITLE = '(no title)';
const NO_DATE = '2000-01-02T17:00:00Z';

/** What episodeOf would say, even before the episode has its recording, title or date. */
export function factsOf(doc: EpisodeDoc, series?: ReadonlySet<string>): EpisodeFacts {
  const s = doc.sermon;
  const hasDay = Boolean(doc.date || s?.publishedAt);
  const e = episodeOf(
    {
      ...doc,
      audioUrl: doc.audioUrl || 'pending',
      audioSize: doc.audioSize || 1,
      title: doc.title?.trim() || s?.title?.trim() || NO_TITLE,
      date: hasDay ? doc.date : NO_DATE,
    },
    series,
  );
  return {
    title: e && e.title !== NO_TITLE ? e.name : '',
    day: e && hasDay ? localDay(e.date.toISOString()) : null,
    preacher: e?.preacher ?? '',
    scripture: e?.scripture ?? '',
    description: e?.description ?? '',
    slug: e?.slug ?? '',
  };
}

/** "38 min", or '' while the length is not known. */
export const minutesLabel = (seconds: number | null | undefined): string =>
  seconds ? `${Math.max(1, Math.round(seconds / 60))} min` : '';

/** The day a recording's file name starts with ("2026.12.20 - ..."), as YYYY-MM-DD, or ''. */
export function fileDay(name: string | null | undefined): string {
  const m = /^\s*(\d{4})[.\-_](\d{2})[.\-_](\d{2})(?!\d)/.exec(name ?? '');
  if (!m) return '';
  const iso = `${m[1]}-${m[2]}-${m[3]}`;
  const d = new Date(`${iso}T00:00:00Z`);
  return !Number.isNaN(d.getTime()) && isoDay(d) === iso ? iso : '';
}

/** Another episode, as far as the duplicate checks care. */
export interface OtherEpisode {
  /** Published or draft id; the two count as one episode. */
  id: string;
  title: string;
  day: Date | null;
  assetId?: string | null;
  sermonRef?: string | null;
}

export interface Check {
  key: 'date' | 'recording' | 'sermon' | 'length';
  tone: 'ok' | 'warn';
  /** The bold first words of a warning. */
  title: string;
  text: string;
}

const bare = (id: string) => id.replace(/^drafts\./, '');
const monthDay = (d: Date, year = false) =>
  formatDay(d, { month: 'long', day: 'numeric', ...(year ? { year: 'numeric' } : {}) });
const named = (o: OtherEpisode) =>
  [o.title || 'An episode with no title', o.day ? monthDay(o.day, true) : '']
    .filter(Boolean)
    .join(', ');

const LONG = 60 * 60;
const SHORT = 15 * 60;
const USUAL = 'Most sermons are 30 to 50 minutes';

export function checkEpisode(input: {
  id: string;
  fileName?: string | null;
  day: Date | null;
  assetId?: string | null;
  sermonRef?: string | null;
  seconds?: number | null;
  others: readonly OtherEpisode[];
}): Check[] {
  const out: Check[] = [];
  const fromName = fileDay(input.fileName);
  if (fromName && input.day) {
    const file = new Date(`${fromName}T00:00:00Z`);
    const years = file.getUTCFullYear() !== input.day.getUTCFullYear();
    out.push(
      fromName === isoDay(input.day)
        ? {
            key: 'date',
            tone: 'ok',
            title: '',
            text: `The file name and the sermon have the same date, ${monthDay(input.day)}.`,
          }
        : {
            key: 'date',
            tone: 'warn',
            title: 'This may be the wrong recording.',
            text: `The file name says ${monthDay(file, years)}, but this sermon is ${monthDay(input.day, years)}.`,
          },
    );
  }

  const others = input.others.filter((o) => bare(o.id) !== bare(input.id));
  if (input.assetId) {
    const same = others.find((o) => o.assetId === input.assetId);
    out.push(
      same
        ? {
            key: 'recording',
            tone: 'warn',
            title: 'The same recording is already on another episode.',
            text: `${named(same)}.`,
          }
        : {
            key: 'recording',
            tone: 'ok',
            title: '',
            text: 'No other episode uses this recording.',
          },
    );
  }
  const twin = input.sermonRef && others.find((o) => o.sermonRef === input.sermonRef);
  if (twin) {
    out.push({
      key: 'sermon',
      tone: 'warn',
      title: 'This sermon preview already has an episode.',
      text: `${named(twin)}.`,
    });
  }

  const s = input.seconds;
  if (s) {
    const minutes = `${Math.max(1, Math.round(s / 60))} ${Math.round(s / 60) <= 1 ? 'minute' : 'minutes'}`;
    out.push(
      s > LONG
        ? {
            key: 'length',
            tone: 'warn',
            title: 'Longer than usual.',
            text: `${minutes}. ${USUAL}, so it may be the whole service.`,
          }
        : s < SHORT
          ? {
              key: 'length',
              tone: 'warn',
              title: 'Shorter than usual.',
              text: `${minutes}. ${USUAL}.`,
            }
          : { key: 'length', tone: 'ok', title: '', text: `${minutes}, about the usual length.` },
    );
  }
  return out;
}
