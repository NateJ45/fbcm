// scaffold-file: journal
// Safe to edit by hand
// Every podcast episode as the Studio needs it (drafts included), read in one go
// and read again on focus. Used by the list, the "ready to check" card and the form's
// duplicate checks.
//
// EPISODE_PROJECTION is a copy of PODCAST_EPISODE_PROJECTION (src/lib/queries.ts)
// with the asset and reference ids added. queries.ts is not imported here: it
// brings the website's own Sanity client and build settings with it.
import { useEffect, useMemo, useState } from 'react';
import { useClient } from 'sanity';
import { factsOf, type EpisodeFacts } from '../../../lib/podcast-checks';
import { seriesIn, type EpisodeDoc } from '../../../lib/podcast';
import { API_VERSION } from '../../kit/shared';

export const SERMON_PROJECTION = `{
  title, "slug": slug.current, publishedAt, author, excerpt,
  "opening": pt::text(body[0...6])
}`;

const EPISODE_PROJECTION = `{
  _id, title, date, preacher, scripture, description, guid,
  "audioUrl": audio.asset->url,
  "audioSize": audio.asset->size,
  "assetId": audio.asset._ref,
  "fileName": audio.asset->originalFilename,
  "sermonRef": sermon._ref,
  "sermon": sermon->${SERMON_PROJECTION}
}`;

const QUERY = `*[_type == "podcastEpisode" && !(_id in path("versions.**"))] ${EPISODE_PROJECTION}`;

export interface RawEpisode extends EpisodeDoc {
  assetId?: string | null;
  fileName?: string | null;
  sermonRef?: string | null;
}

export interface StudioEpisode {
  /** The published id. */
  id: string;
  /** The draft when there is one, as the editor sees it. */
  doc: RawEpisode;
  facts: EpisodeFacts;
  /** A draft that has never been published: waiting to be checked. */
  waiting: boolean;
}

function fold(docs: RawEpisode[]): StudioEpisode[] {
  const byId = new Map<string, { draft?: RawEpisode; pub?: RawEpisode }>();
  for (const d of docs) {
    const id = d._id.replace(/^drafts\./, '');
    const slot = byId.get(id) ?? {};
    if (d._id.startsWith('drafts.')) slot.draft = d;
    else slot.pub = d;
    byId.set(id, slot);
  }
  // Which parts of the old titles are series names (they repeat), as the website works it out.
  const series = seriesIn(docs.map((d) => d.title?.trim() ?? ''));
  return [...byId].map(([id, { draft, pub }]) => {
    const doc = (draft ?? pub) as RawEpisode;
    return { id, doc, facts: factsOf(doc, series), waiting: !pub };
  });
}

/**
 * null while loading. A failed read stays null: the callers then show nothing extra.
 * Read again when the window gets focus and when `watch` changes. No listener of
 * its own: one more live connection kept the real form fields on this page from
 * loading on the local bench (a browser allows only a few per address).
 */
export function useEpisodes(watch = ''): StudioEpisode[] | null {
  const client = useClient({ apiVersion: API_VERSION });
  const [docs, setDocs] = useState<RawEpisode[] | null>(null);

  useEffect(() => {
    let live = true;
    const load = () =>
      client
        .fetch<RawEpisode[]>(QUERY, {}, { perspective: 'raw' })
        .then((read) => live && setDocs(read))
        .catch(() => undefined);
    void load();
    window.addEventListener('focus', load);
    return () => {
      live = false;
      window.removeEventListener('focus', load);
    };
  }, [client, watch]);

  return useMemo(() => (docs ? fold(docs) : null), [docs]);
}
