// scaffold-file: journal
// Safe to edit by hand
// A sermon preview's own recording on YouTube, when it can be matched
// reliably, derived at build time from the channel's public feed
// (2026-09-24, feat/church-links).
//
// WHY BUILD TIME (CLAUDE.md rule 15). Which video is a Sunday's recording is
// computable from two things the site already has: the preview's Sunday
// (sundayOf its publish date, src/lib/sermon-derive.ts) and the channel feed. A
// link typed into each post by a migration would be a second copy of that
// fact, frozen on the day the migration ran. So the posts hold {sermons} (the
// streams page) and the post page upgrades it to the one video when, and only
// when, the feed has a match.
//
// NO API KEY, NO SCRAPING. The feed is YouTube's public Atom feed,
// https://www.youtube.com/feeds/videos.xml?channel_id=..., which carries the
// channel's latest 15 or so videos. Older sermons are simply not in it, so
// they keep the streams page. src/lib/sermon-feed.ts fetches it once per build.
//
// NEVER GUESS. A match needs the video's service Sunday to equal the
// preview's Sunday, and when there is more than one candidate, or when both
// sides name a passage, the passage has to agree. Anything short of that is
// no match, and the link stays on the streams page.
//
// PURE: no fetch, no import.meta.env, so the node unit tests can import it.

import { CHURCH_TZ, localDay, isoDay, SCRIPTURE_REF } from './sermon-derive.ts';
import { splitStega } from './preview-stega.ts';

export interface FeedVideo {
  id: string;
  title: string;
  /** ISO instant from the feed's <published>. */
  published: string;
}

const decode = (s: string) =>
  s
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'");

/** The videos in a YouTube channel Atom feed. Entries missing an id or a date are dropped. */
export function parseChannelFeed(xml: string): FeedVideo[] {
  const out: FeedVideo[] = [];
  for (const m of String(xml ?? '').matchAll(/<entry>([\s\S]*?)<\/entry>/g)) {
    const entry = m[1];
    const id = /<yt:videoId>([^<]+)<\/yt:videoId>/.exec(entry)?.[1]?.trim();
    const published = /<published>([^<]+)<\/published>/.exec(entry)?.[1]?.trim();
    const title = decode(/<title>([^<]*)<\/title>/.exec(entry)?.[1] ?? '').trim();
    if (id && published && !Number.isNaN(Date.parse(published))) {
      out.push({ id, title, published });
    }
  }
  return out;
}

/**
 * The Sunday a video belongs to, as YYYY-MM-DD in Muncie. A recording
 * published on a Sunday is that Sunday's; one published on the Monday (the
 * feed often dates a finished livestream just after midnight) is the Sunday
 * before; one published Tuesday to Saturday is a scheduled stream or an
 * upload ahead of the service, so it belongs to the Sunday after.
 */
export function videoSunday(published: string): string | null {
  const d = localDay(published);
  if (!d) return null;
  const dow = d.getUTCDay();
  if (dow === 1) d.setUTCDate(d.getUTCDate() - 1);
  else if (dow !== 0) d.setUTCDate(d.getUTCDate() + (7 - dow));
  return isoDay(d);
}

/** "Matthew 20:1-16" -> "matthew 20"; '' when there is no reference. */
function bookChapter(text: string): string {
  const ref = String(text ?? '').match(SCRIPTURE_REF)?.[1] ?? '';
  const m = /^(.*?)\s+(\d+):/.exec(ref);
  return m ? `${m[1].toLowerCase().replace(/\s+/g, ' ')} ${m[2]}` : '';
}

/**
 * The video for a preview, or null. `sunday` is the preview's Sunday
 * (YYYY-MM-DD, from sundayOf); `reading` is its passage, '' when it has none.
 */
export function matchSermonVideo(
  sunday: string | null | undefined,
  reading: string,
  videos: readonly FeedVideo[],
): FeedVideo | null {
  if (!sunday) return null;
  const want = bookChapter(reading);
  const same = videos.filter((v) => videoSunday(v.published) === sunday);
  // A named passage on both sides that disagrees rules a video out.
  const agree = same.filter((v) => {
    const got = bookChapter(v.title);
    return !want || !got || got === want;
  });
  if (agree.length === 1) return agree[0];
  if (agree.length > 1 && want) {
    const exact = agree.filter((v) => bookChapter(v.title) === want);
    if (exact.length === 1) return exact[0];
  }
  return null;
}

/** The watch address of a feed video. */
export function videoUrl(v: FeedVideo): string {
  return `https://www.youtube.com/watch?v=${encodeURIComponent(v.id)}`;
}

/**
 * A body with every link that points at `from` pointed at `to` instead. Only
 * link annotations (markDefs) are touched; the input is not mutated.
 */
export function retargetLinks<T>(body: T, from: string, to: string): T {
  if (!from || !to || from === to || !Array.isArray(body)) return body;
  return body.map((block) => {
    if (!block || typeof block !== 'object' || !Array.isArray(block.markDefs)) return block;
    let changed = false;
    const markDefs = block.markDefs.map((def: { _type?: string; href?: string }) => {
      if (def?._type === 'link' && def.href === from) {
        changed = true;
        return { ...def, href: to };
      }
      return def;
    });
    return changed ? { ...block, markDefs } : block;
  }) as T;
}

// ---- The livestream line (2027-01-01) ----------------------------------------
// A weekly preview ends with one of two sentences, whose second half is a link:
//   before the service: "Can't make it in person? Watch the service live on YouTube."
//   after it:           "Missed this service? View the livestream recording on YouTube."
// Which one is true follows from the preview's Sunday and the clock, and which
// video it means follows from the channel (CLAUDE.md rule 15), so the post
// stores the first sentence once and the build does the rest.

const LIVE_LINE =
  /^(?:can[\u2019']t make it in person\?|missed this service\?)\s+(?:watch the service live|view the livestream recording) on youtube\.?$/i;
const AFTER_LEAD = 'Missed this service? ';
const AFTER_LINK = 'View the livestream recording on YouTube';

/** A link to one video, as opposed to the channel's live or streams page. */
const isOneVideo = (href: string): boolean =>
  /[?&]v=[\w-]{11}|youtu\.be\/[\w-]{11}|youtube\.com\/(?:live|embed|shorts)\/[\w-]{11}/.test(href);

interface LineSpan {
  _type?: string;
  text?: string;
  marks?: string[];
}
interface LineBlock {
  _type?: string;
  children?: LineSpan[];
  markDefs?: { _key?: string; _type?: string; href?: string }[];
}
interface LiveLine {
  /** Where the block sits in the body. */
  index: number;
  /** The key of its YouTube link. */
  key: string;
  href: string;
}

const plain = (s: unknown): string => splitStega(String(s ?? '')).cleaned;

/** The livestream line of a preview, or null when its body has none. */
export function findLiveLine(body: readonly unknown[] | null | undefined): LiveLine | null {
  if (!Array.isArray(body)) return null;
  for (const [index, node] of body.entries()) {
    const block = node as LineBlock | null;
    if (block?._type !== 'block' || !block.children) continue;
    const text = block.children.map((c) => plain(c?.text)).join('');
    if (!LIVE_LINE.test(text.replace(/\s+/g, ' ').trim())) continue;
    const links = (block.markDefs ?? []).filter(
      (d) => d?._type === 'link' && /youtube\.com|youtu\.be/.test(plain(d.href)),
    );
    // One link, or the sentence is not the one this file knows.
    if (links.length === 1 && links[0]._key)
      return { index, key: links[0]._key, href: plain(links[0].href) };
  }
  return null;
}

/** True when the line's link still needs its video: it points at a channel page. */
export const liveLineNeedsVideo = (line: LiveLine | null): boolean =>
  !!line && !isOneVideo(line.href);

/** True from 1 pm in Muncie on `sunday` (YYYY-MM-DD): the 10:45 service is over. */
export function serviceIsOver(sunday: string, now: Date): boolean {
  const today = localDay(now.toISOString());
  if (!today) return false;
  const day = isoDay(today);
  if (day !== sunday) return day > sunday;
  const hour = new Intl.DateTimeFormat('en-US', {
    timeZone: CHURCH_TZ,
    hour: 'numeric',
    hourCycle: 'h23',
  }).format(now);
  return Number(hour) >= 13;
}

/**
 * The body with its livestream line brought up to date. A link an editor (or an
 * earlier automation) pointed at one video is always kept. Otherwise it goes to
 * `video` when there is a sure match, and after the service with no match, to
 * `recordings` (the streams page), because the live page shows nothing then.
 * The input is not mutated.
 */
export function updateLiveLine<T>(
  body: T,
  opts: { over: boolean; video: string; recordings: string },
): T {
  const line = Array.isArray(body) ? findLiveLine(body) : null;
  if (!line || !Array.isArray(body)) return body;
  const href = isOneVideo(line.href)
    ? line.href
    : opts.video || (opts.over && opts.recordings) || line.href;
  const block = body[line.index] as LineBlock;
  const linked = (c: LineSpan) => (c.marks ?? []).includes(line.key);
  let children = block.children ?? [];
  if (opts.over) {
    const link = children.find(linked);
    const lead = children.find((c) => !linked(c));
    if (link) {
      children = [
        { ...(lead ?? { ...link, marks: [] }), text: AFTER_LEAD },
        { ...link, text: AFTER_LINK },
        { ...(lead ?? { ...link, marks: [] }), _key: `${line.key}-end`, text: '.' } as LineSpan,
      ];
    }
  }
  const markDefs = (block.markDefs ?? []).map((d) => (d._key === line.key ? { ...d, href } : d));
  return body.map((b, i) => (i === line.index ? { ...block, children, markDefs } : b)) as T;
}
