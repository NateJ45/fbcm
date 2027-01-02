// scaffold-file: journal
// Safe to edit by hand
// The Podcast list's own rows: a title that wraps with its passage under it, the
// status, the Sunday, the preacher and the length. The shared table keeps the
// heading, tabs, search and sorting (studioInterface.config.ts, `view`).
import { useEffect, useRef, useState } from 'react';
import type { CollectionRow, CollectionViewProps } from '../../../lib/studio-collections';
import { minutesLabel } from '../../../lib/podcast-checks';
import { formatDay } from '../../../lib/sermon-derive';
import { StatusPill } from '../../interface/ui/status';
import { tabStorage } from '../../kit/shared';
import { useEpisodes, type StudioEpisode } from './episodes';
import { useSeconds } from './length';
import { ReadyCard } from './ReadyCard';
import { showToCheckIfAsked } from './toCheck';

/** True once the element has come near the screen. */
function useNear() {
  const ref = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') return setNear(true);
    const seen = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setNear(true);
          seen.disconnect();
        }
      },
      { rootMargin: '200px' },
    );
    seen.observe(el);
    return () => seen.disconnect();
  }, []);
  return [ref, near] as const;
}

function Row({
  row,
  episode,
  renderLink,
}: {
  row: CollectionRow;
  episode: StudioEpisode | undefined;
  renderLink: CollectionViewProps['renderLink'];
}) {
  const [ref, near] = useNear();
  const doc = episode?.doc;
  const facts = episode?.facts;
  const length = minutesLabel(useSeconds(doc?.assetId, doc?.audioUrl, doc?.audioSize, near));
  const sunday = facts?.day
    ? formatDay(facts.day, { month: 'short', day: 'numeric', year: 'numeric' })
    : '';
  const preacher = facts?.preacher ?? row.extra;
  return (
    <div ref={ref} className="fbcm-pod__row" role="row">
      <div className="fbcm-pod__name" role="cell">
        {renderLink(row, facts?.title || row.title, 'fbcm-pod__link')}
        {episode ? (
          <span className="fbcm-pod__sub">
            <span>{facts?.scripture || 'No passage'}</span>
            {doc?.sermonRef ? null : <span className="fbcm-pod__none">No sermon preview</span>}
          </span>
        ) : null}
      </div>
      <div className="fbcm-pod__state" role="cell">
        <StatusPill state={row.state} />
      </div>
      <div className="fbcm-pod__day" role="cell">
        {sunday}
      </div>
      <div className="fbcm-pod__by" role="cell">
        {preacher}
      </div>
      <div className="fbcm-pod__length" role="cell">
        {length}
      </div>
    </div>
  );
}

export function EpisodeList({ rows, renderLink }: CollectionViewProps) {
  const episodes = useEpisodes(rows.map((r) => `${r.id} ${r.state} ${r.updatedAt}`).join());
  const byId = new Map(episodes?.map((e) => [e.id, e]));
  useEffect(() => showToCheckIfAsked(tabStorage()), []);
  return (
    <>
      <ReadyCard where="list" />
      <div className="fbcm-pod">
        <div role="table" aria-label="Podcast episodes">
          <div className="fbcm-pod__row fbcm-pod__head" role="row">
            <div role="columnheader">Title</div>
            <div role="columnheader">Status</div>
            <div role="columnheader">Sunday</div>
            <div role="columnheader">Preacher</div>
            <div role="columnheader" className="fbcm-pod__length">
              Length
            </div>
          </div>
          <div role="rowgroup">
            {rows.map((row) => (
              <Row key={row.id} row={row} episode={byId.get(row.id)} renderLink={renderLink} />
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
