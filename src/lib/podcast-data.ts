// scaffold-file: journal
// Safe to edit by hand
// Reads the sermon podcast for the build: the feed (src/pages/podcast.xml.ts),
// the Sermons page (src/pages/sermons.astro), the player on a sermon preview
// (src/pages/post/[slug].astro) and the places that link to them.
import { site } from '@/data/site';
import { remoteMp3Seconds } from './mp3-duration';
import { episodesOf, type Episode, type EpisodeDoc } from './podcast';
import { getPodcastEpisodes } from './queries';
import { upstreamFileUrl } from './file-url';

const PROJECT = import.meta.env.PUBLIC_SANITY_PROJECT_ID ?? '';
const DATASET = import.meta.env.PUBLIC_SANITY_DATASET || 'production';

/**
 * THE TEST SEAM. Playwright's build sets PODCAST_FIXTURE=1, and the podcast is
 * then tests/fixtures/podcast-episodes.json: real episodes with their lengths
 * written in, so no recording is read. The pinned content snapshot holds none.
 */
type FixtureDoc = EpisodeDoc & { seconds: number };
const fixture = async (): Promise<FixtureDoc[] | null> =>
  import.meta.env.PODCAST_FIXTURE === '1'
    ? ((await import('../../tests/fixtures/podcast-episodes.json')).default as FixtureDoc[])
    : null;

/** The episode with its length, read from the recording where Sanity keeps it. */
export async function withLength(e: Episode): Promise<Episode> {
  const fixed = (await fixture())?.find((d) => d._id === e.id);
  if (fixed) return { ...e, seconds: fixed.seconds };
  const name =
    e.audioUrl
      .replace(/[?#].*$/, '')
      .split('/')
      .pop() ?? '';
  const source = upstreamFileUrl(name, PROJECT, DATASET);
  return { ...e, seconds: source ? await remoteMp3Seconds(source, e.audioSize) : null };
}

/** Every published episode, newest first, without the lengths: for a page that only links to one. */
export const listedEpisodes = async (): Promise<Episode[]> =>
  episodesOf((await fixture()) ?? ((await getPodcastEpisodes()) as EpisodeDoc[]));

/** The slugs of the sermon previews with a recording: the Listen marks (ListenMark.astro). */
export const recordedSlugs = async (): Promise<Set<string>> =>
  new Set((await listedEpisodes()).map((e) => e.slug).filter(Boolean));

let all: Promise<Episode[]> | null = null;

async function load(): Promise<Episode[]> {
  const episodes = await listedEpisodes();
  const out: Episode[] = [];
  // Eight at a time: two tiny reads each, kind to Sanity and quick for a few hundred.
  for (let i = 0; i < episodes.length; i += 8)
    out.push(...(await Promise.all(episodes.slice(i, i + 8).map(withLength))));
  return out;
}

/** Every published episode, newest first. Read once per build. */
export const allEpisodes = (): Promise<Episode[]> =>
  import.meta.env.DEV ? load() : (all ??= load());

/** The show, as the directories list it. */
export const show = {
  // The name listeners already follow on Apple Podcasts and Spotify.
  title: 'First Baptist Church Muncie Indiana',
  author: site.name,
  description:
    'Sermons from Sunday worship at First Baptist Church in Muncie, Indiana, a Spirit-led community gathered to join Christ’s presence in our community. Find out more at fbcmuncie.org.',
  // Apple and Spotify send their ownership codes to this address.
  email: 'info@fbcmuncie.org',
  siteUrl: site.url,
  feedUrl: `${site.url}/podcast.xml`,
  imageUrl: `${site.url}/podcast-cover.jpg`,
};
