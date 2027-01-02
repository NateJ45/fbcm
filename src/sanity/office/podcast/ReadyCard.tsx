// scaffold-file: journal
// Safe to edit by hand
// "A recording is ready for you to check": on Studio Home and above the Podcast
// list. Draws nothing at all when no new draft is waiting.
import { DOOR_ICON } from '../../../lib/sermon-player-art';
import { formatDay } from '../../../lib/sermon-derive';
import { tabStorage, useStudioLink } from '../../kit/shared';
import { useEpisodes } from './episodes';
import { askForToCheck, showToCheck } from './toCheck';

export function ReadyCard({ where }: { where: 'home' | 'list' }) {
  const linkTo = useStudioLink();
  const waiting = (useEpisodes() ?? []).filter((e) => e.waiting);
  if (!waiting.length) return null;

  const [first] = waiting;
  const many = waiting.length > 1;
  const link = linkTo(
    many ? { pane: 'blog;podcastEpisode' } : { doc: first.id, type: 'podcastEpisode' },
  );
  const day = first.facts.day
    ? `, for ${formatDay(first.facts.day, { weekday: 'long', month: 'long', day: 'numeric' })}`
    : '';

  return (
    <section className={`fbcm-ready fbcm-ready--${where}`} aria-labelledby={`fbcm-ready-${where}`}>
      <span
        className="fbcm-ready__door"
        aria-hidden
        dangerouslySetInnerHTML={{ __html: DOOR_ICON }}
      />
      <div>
        <h2 id={`fbcm-ready-${where}`}>
          {many
            ? `${waiting.length} recordings are ready for you to check`
            : 'A recording is ready for you to check'}
        </h2>
        <p>
          {many
            ? 'Each one goes on the website when you press Publish.'
            : `${first.facts.title || 'A new episode'}${day}. It goes on the website when you press Publish.`}
        </p>
      </div>
      {many && where === 'list' ? (
        <button type="button" className="fbcm-ready__go" onClick={showToCheck}>
          Show them
        </button>
      ) : (
        <a
          className="fbcm-ready__go"
          href={link.href}
          onClick={(event) => {
            if (many) askForToCheck(tabStorage());
            link.onClick(event);
          }}
        >
          {many ? 'Show them' : 'Listen and check'}
        </a>
      )}
    </section>
  );
}

export function HomeReadyCard() {
  return <ReadyCard where="home" />;
}
