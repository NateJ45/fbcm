// scaffold-file: journal
// Safe to edit by hand
// The sermon podcast: one episode's facts, and the feed podcast apps read.
//
// An episode points at its sermon preview, and its title, date, preacher and
// passage are READ FROM the preview (src/lib/sermon-derive.ts). The boxes on
// the episode only override them, and an old episode with no preview fills
// them in itself (CLAUDE.md rule 15).
//
// PURE: no Astro, no env, no fetch. The reads are in podcast-data.ts.
import { clean } from './blog-derive.ts';
import { clock } from './mp3-duration.ts';
import { isoDay, isPassage, localDay, readingOf, sundayOf } from './sermon-derive.ts';

/** An episode as PODCAST_EPISODE_PROJECTION (queries.ts) returns it. */
export interface EpisodeDoc {
  _id: string;
  title?: string | null;
  date?: string | null;
  preacher?: string | null;
  scripture?: string | null;
  description?: string | null;
  guid?: string | null;
  audioUrl?: string | null;
  audioSize?: number | null;
  sermon?: {
    title?: string | null;
    slug?: string | null;
    publishedAt?: string | null;
    author?: string | null;
    excerpt?: string | null;
    opening?: string | null;
  } | null;
}

export interface Episode {
  /** The document's id: the episode's row on /sermons/, and where a listener's place is kept. */
  id: string;
  /** What apps know the episode by. Never changes: a new one is a new episode to a follower. */
  guid: string;
  /** The title podcast apps show. Stored words, never tidied: followers already have it. */
  title: string;
  /** The title the website shows: the old podcast's date and series taken off (shortTitle). */
  name: string;
  date: Date;
  preacher: string;
  scripture: string;
  description: string;
  audioUrl: string;
  audioSize: number;
  slug: string;
  seconds?: number | null;
}

/** Where else the sermons can be heard: the row under the player on a sermon preview. */
export const LISTEN_ON = [
  {
    label: 'Apple Podcasts',
    href: 'https://podcasts.apple.com/us/podcast/first-baptist-church-muncie-indiana/id1730598534',
  },
  { label: 'Spotify', href: 'https://open.spotify.com/show/1ZU36uuAsu4GEPA35jOT2q' },
  {
    label: 'YouTube',
    href: 'https://www.youtube.com/playlist?list=PLhBlTVSSFAoJvk2yxIXZyJDOZAowEmIxa',
  },
];

const text = (v: string | null | undefined) => clean(v ?? '').trim();

/** The parts of an old title: "02/25/2024 - Passion Despite Neglect - Anointing Of Jesus". */
const titleParts = (title: string): string[] =>
  title
    .replace(/^\d{1,2}\/\d{1,2}\/\d{2,4}\s*-\s*/, '')
    .split(/\s+-\s*|\s*-\s+/)
    .map((p) => p.trim())
    .filter(Boolean);

/** The parts more than one title shares. A series name repeats; a sermon's own name does not. */
export function seriesIn(titles: readonly string[]): Set<string> {
  const seen = new Map<string, number>();
  for (const t of titles)
    for (const p of new Set(titleParts(t).map((x) => x.toLowerCase())))
      seen.set(p, (seen.get(p) ?? 0) + 1);
  return new Set([...seen].filter(([, n]) => n > 1).map(([p]) => p));
}

/**
 * The sermon's own name out of an old podcast title, which also carried the
 * date, the series, the passage or the preacher. A title that was never built
 * that way comes back as it is.
 */
export function shortTitle(title: string, series: ReadonlySet<string>, preacher = ''): string {
  const parts = titleParts(title);
  const dated = /^\d{1,2}\/\d{1,2}\/\d{2,4}\s*-/.test(title);
  if (!dated && !parts.some(isPassage)) return title;
  const own = parts.find(
    (p) =>
      !series.has(p.toLowerCase()) && !isPassage(p) && p.toLowerCase() !== preacher.toLowerCase(),
  );
  return (own ?? title).replace(/\s+20\d\d$/, '');
}

/**
 * The facts of one episode, or null when it cannot be listed: no recording,
 * no title, or no date. One unfinished episode must not break the whole feed.
 */
export function episodeOf(
  doc: EpisodeDoc,
  series: ReadonlySet<string> = new Set(),
): Episode | null {
  const s = doc.sermon;
  const title = text(doc.title) || text(s?.title);
  const preacher = text(doc.preacher) || text(s?.author);
  const short = shortTitle(title, series, preacher);
  const sunday = sundayOf(text(s?.publishedAt) || null);
  // Noon on the preview's Sunday in Muncie (1pm in summer): after the service, on the right day.
  const date = new Date(text(doc.date) || (sunday ? `${isoDay(sunday)}T17:00:00Z` : NaN));
  if (!doc.audioUrl || !doc.audioSize || !title || Number.isNaN(date.getTime())) return null;
  const id = doc._id.replace(/^drafts\./, '');
  return {
    id,
    guid: text(doc.guid) || id,
    title,
    // An old title gives way to its preview's. A title someone typed since is theirs, and stays.
    name: short === title ? title : text(s?.title) || short,
    date,
    preacher,
    scripture: text(doc.scripture) || readingOf(s?.opening),
    description: text(doc.description) || text(s?.excerpt),
    audioUrl: doc.audioUrl,
    audioSize: doc.audioSize,
    slug: text(s?.slug),
  };
}

/** Every listable episode, newest first. */
export function episodesOf(docs: readonly EpisodeDoc[] | null | undefined): Episode[] {
  const series = seriesIn((docs ?? []).map((d) => text(d.title)));
  return (docs ?? [])
    .map((d) => episodeOf(d, series))
    .filter((e): e is Episode => e !== null)
    .sort((a, b) => b.date.getTime() - a.date.getTime());
}

/** The episode's day in Muncie, as YYYY-MM-DD. */
export const episodeDay = (e: Pick<Episode, 'date'>): string =>
  isoDay(localDay(e.date.toISOString()) ?? e.date);

/** Where an episode plays on the site: its sermon's page, or its row on /sermons/. */
export const listenPath = (e: Pick<Episode, 'slug' | 'id'>): string =>
  e.slug ? `/post/${e.slug}/#hear` : `/sermons/#${e.id}`;

/** The people who preach most weeks, most sermons first; everyone else is a guest. */
export const REGULAR_FROM = 8;
const preachersIn = (names: string): string[] =>
  names
    .split(/\s+and\s+|\s*[,&]\s*/)
    .map((n) => n.trim())
    .filter(Boolean);
export function regularPreachers(episodes: readonly Pick<Episode, 'preacher'>[]): string[] {
  const seen = new Map<string, number>();
  for (const e of episodes)
    for (const n of preachersIn(e.preacher)) seen.set(n, (seen.get(n) ?? 0) + 1);
  return [...seen]
    .filter(([, n]) => n >= REGULAR_FROM)
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .map(([n]) => n);
}

/** The regulars who preached this one; empty for a guest. */
export const regularsOn = (e: Pick<Episode, 'preacher'>, regulars: readonly string[]): string[] =>
  preachersIn(e.preacher).filter((n) => regulars.includes(n));

const esc = (s: string) =>
  s
    // Control characters are not allowed in XML at all, even escaped.
    .replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

export interface PodcastShow {
  title: string;
  author: string;
  description: string;
  email: string;
  siteUrl: string;
  feedUrl: string;
  imageUrl: string;
}

/** What an app prints under the episode: the passage and preacher, the words, the link. */
function notes(e: Episode, link: string): string {
  const by = [e.scripture, e.preacher].filter(Boolean).join(' · ');
  const paragraphs = [by, ...e.description.split(/\n\s*\n/)].map((p) => p.trim()).filter(Boolean);
  return [
    ...paragraphs.map((p) => `<p>${esc(p).replace(/\n/g, '<br/>')}</p>`),
    ...(e.slug ? [`<p><a href="${esc(link)}">Read the sermon preview</a></p>`] : []),
  ].join('');
}

/** The RSS feed, as Apple Podcasts and Spotify read it. */
export function podcastXml(show: PodcastShow, episodes: readonly Episode[]): string {
  const items = episodes.map((e) => {
    const link = e.slug ? `${show.siteUrl}/post/${e.slug}/` : `${show.siteUrl}/sermons/#${e.id}`;
    // Apps need a whole web address, and the site's own file route gives "/files/...".
    const audio = new URL(e.audioUrl, show.siteUrl).toString();
    const body = notes(e, link);
    return `    <item>
      <title>${esc(e.title)}</title>
      <link>${esc(link)}</link>
      <guid isPermaLink="false">${esc(e.guid)}</guid>
      <pubDate>${e.date.toUTCString()}</pubDate>
${body ? `      <description>${esc(body)}</description>\n` : ''}      <enclosure url="${esc(audio)}" length="${e.audioSize}" type="audio/mpeg"/>
${e.seconds ? `      <itunes:duration>${e.seconds}</itunes:duration>\n` : ''}${
      e.preacher ? `      <itunes:author>${esc(e.preacher)}</itunes:author>\n` : ''
    }      <itunes:explicit>false</itunes:explicit>
    </item>`;
  });
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:itunes="http://www.itunes.com/dtds/podcast-1.0.dtd" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${esc(show.title)}</title>
    <link>${esc(show.siteUrl)}/</link>
    <atom:link href="${esc(show.feedUrl)}" rel="self" type="application/rss+xml"/>
    <description>${esc(show.description)}</description>
    <language>en-us</language>
    <itunes:author>${esc(show.author)}</itunes:author>
    <itunes:owner>
      <itunes:name>${esc(show.author)}</itunes:name>
      <itunes:email>${esc(show.email)}</itunes:email>
    </itunes:owner>
    <itunes:image href="${esc(show.imageUrl)}"/>
    <itunes:category text="Religion &amp; Spirituality">
      <itunes:category text="Christianity"/>
    </itunes:category>
    <itunes:explicit>false</itunes:explicit>
    <itunes:type>episodic</itunes:type>
${items.join('\n')}
  </channel>
</rss>
`;
}

/** "42:10", or '' when the length could not be read. */
export const lengthLabel = (e: Pick<Episode, 'seconds'>): string =>
  e.seconds ? clock(e.seconds) : '';

/** "42 min", or '' when the length could not be read. */
export const minutesLabel = (e: Pick<Episode, 'seconds'>): string =>
  e.seconds ? `${Math.max(1, Math.round(e.seconds / 60))} min` : '';

/** What the player's script reads off the page for one episode (src/scripts/sermon-player.ts). */
export const playerFacts = (e: Episode) => ({
  'data-episode': e.id,
  'data-src': e.audioUrl,
  'data-title': e.name,
  'data-by': e.preacher || undefined,
  'data-passage': e.scripture || undefined,
  'data-seconds': e.seconds || undefined,
});
