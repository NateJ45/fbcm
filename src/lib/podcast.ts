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
import { isoDay, readingOf, sundayOf } from './sermon-derive.ts';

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
  /** What apps know the episode by. Never changes: a new one is a new episode to a follower. */
  guid: string;
  title: string;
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
    label: 'Apple',
    href: 'https://podcasts.apple.com/us/podcast/first-baptist-church-muncie-indiana/id1730598534',
  },
  { label: 'Spotify', href: 'https://open.spotify.com/show/1ZU36uuAsu4GEPA35jOT2q' },
  {
    label: 'YouTube',
    href: 'https://www.youtube.com/playlist?list=PLhBlTVSSFAoJvk2yxIXZyJDOZAowEmIxa',
  },
];

const text = (v: string | null | undefined) => clean(v ?? '').trim();

/**
 * The facts of one episode, or null when it cannot be listed: no recording,
 * no title, or no date. One unfinished episode must not break the whole feed.
 */
export function episodeOf(doc: EpisodeDoc): Episode | null {
  const s = doc.sermon;
  const title = text(doc.title) || text(s?.title);
  const sunday = sundayOf(text(s?.publishedAt) || null);
  // Noon on the preview's Sunday in Muncie (1pm in summer): after the service, on the right day.
  const date = new Date(text(doc.date) || (sunday ? `${isoDay(sunday)}T17:00:00Z` : NaN));
  if (!doc.audioUrl || !doc.audioSize || !title || Number.isNaN(date.getTime())) return null;
  return {
    guid: text(doc.guid) || doc._id.replace(/^drafts\./, ''),
    title,
    date,
    preacher: text(doc.preacher) || text(s?.author),
    scripture: text(doc.scripture) || readingOf(s?.opening),
    description: text(doc.description) || text(s?.excerpt),
    audioUrl: doc.audioUrl,
    audioSize: doc.audioSize,
    slug: text(s?.slug),
  };
}

/** Every listable episode, newest first. */
export const episodesOf = (docs: readonly EpisodeDoc[] | null | undefined): Episode[] =>
  (docs ?? [])
    .map(episodeOf)
    .filter((e): e is Episode => e !== null)
    .sort((a, b) => b.date.getTime() - a.date.getTime());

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
    const link = e.slug ? `${show.siteUrl}/post/${e.slug}/` : `${show.siteUrl}/`;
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
