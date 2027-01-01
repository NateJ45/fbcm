// scaffold-file: journal
// Safe to edit by hand
// Reads the sermon podcast for the build: the feed (src/pages/podcast.xml.ts)
// and the player on a sermon preview (src/pages/post/[slug].astro).
import { site } from '@/data/site';
import { remoteMp3Seconds } from './mp3-duration';
import { episodesOf, type Episode, type EpisodeDoc } from './podcast';
import { getPodcastEpisodes } from './queries';
import { upstreamFileUrl } from './file-url';

const PROJECT = import.meta.env.PUBLIC_SANITY_PROJECT_ID ?? '';
const DATASET = import.meta.env.PUBLIC_SANITY_DATASET || 'production';

/** The episode with its length, read from the recording where Sanity keeps it. */
export async function withLength(e: Episode): Promise<Episode> {
  const name =
    e.audioUrl
      .replace(/[?#].*$/, '')
      .split('/')
      .pop() ?? '';
  const source = upstreamFileUrl(name, PROJECT, DATASET);
  return { ...e, seconds: source ? await remoteMp3Seconds(source, e.audioSize) : null };
}

let all: Promise<Episode[]> | null = null;

async function load(): Promise<Episode[]> {
  const episodes = episodesOf((await getPodcastEpisodes()) as EpisodeDoc[]);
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
