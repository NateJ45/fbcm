// scaffold-file: journal
// Safe to edit by hand
// The sermon podcast's feed: the address given to Apple Podcasts and Spotify.
// NEVER MOVE IT: every follower's app asks this address for the next sermon.
// Built with the site, so an episode joins it a few minutes after Publish.
import type { APIRoute } from 'astro';
import { podcastXml } from '@/lib/podcast';
import { allEpisodes, show } from '@/lib/podcast-data';

export const GET: APIRoute = async () =>
  new Response(podcastXml(show, await allEpisodes()), {
    headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' },
  });
