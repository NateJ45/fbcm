// Safe to edit by hand
// =============================================================================
// The hymn board: this coming Sunday, on Studio Home
// =============================================================================
// The centrepiece of the church's Home (docs/agent/studio-design.md): the Sunday checklist drawn
// like the hymn board in the site's "What to Expect" band. Jobs, rules and ticks are the kit's
// (kit.config.ts `thisWeek`, checklist() and the weekly studioWeek document), so a tick made
// here, or in the kit's own card, is the same tick. The words are src/lib/studio-hymn-board.ts.
// Styles: src/sanity/office/office.css (.fbcm-board). Registered in studioInterface.config.ts.
// =============================================================================
import { useEffect, useState } from 'react';
import { useClient } from 'sanity';
import { useToast } from '@sanity/ui/toast';
import { kitConfig } from '../kit.config';
import { API_VERSION, useStudioLink } from '../kit/shared';
import { CHURCH_TIME_ZONE } from '../../lib/church-calendar';
import {
  checklist,
  comingSunday,
  weekDocId,
  weekKey,
  weekStart,
  WEEK_TYPE,
  type StudioTarget,
} from '../../lib/studio-kit';
import {
  boardDate,
  boardProgress,
  boardRows,
  type BoardFacts,
  type BoardRow,
} from '../../lib/studio-hymn-board';

const LIVE = '!(_id in path("drafts.**")) && !(_id in path("versions.**"))';
const PREVIEW = '"category-sermon-preview" in categories[]._ref';
const POST = `_type == "journalEntry" && ${LIVE} && publishedAt >= $weekStart`;
const FACTS = `{
  "service": *[_id == "siteSettings"][0].serviceTime,
  "sermon": *[${POST} && ${PREVIEW}] | order(publishedAt desc)[0]{"id": _id, title, author},
  "news": *[${POST} && !(${PREVIEW})] | order(publishedAt desc)[0]{"id": _id, title},
  "banners": *[_type == "announcement" && ${LIVE} && enabled == true
    && (!defined(startDate) || startDate <= $now) && (!defined(endDate) || endDate >= $now)]
    | order(endDate desc)[0...5]{"id": _id, message, endDate}
}`;

/** The lancet from the site's photo frames: an outline, and a gold light when the row is ready. */
function Window({ lit }: { lit: boolean }) {
  return (
    <svg viewBox="0 0 22 32" width="18" height="26" aria-hidden="true">
      <path
        className="fbcm-window__frame"
        d="M1.5 31V12C1.5 6 6 2.5 11 1.5C16 2.5 20.5 6 20.5 12V31Z"
      />
      <path
        className={lit ? 'fbcm-window__light is-lit' : 'fbcm-window__light'}
        d="M5.5 27.5V13C5.5 9.5 8 7.2 11 6.3C14 7.2 16.5 9.5 16.5 13V27.5Z"
      />
    </svg>
  );
}

export function HymnBoard() {
  const tasks = kitConfig.thisWeek;
  const firstDay = kitConfig.weekStartsOn;
  const client = useClient({ apiVersion: API_VERSION });
  const linkTo = useStudioLink();
  const toast = useToast();
  const [facts, setFacts] = useState<BoardFacts | null>(null);
  const [answers, setAnswers] = useState<Record<string, unknown>>({});
  const [ticked, setTicked] = useState<string[]>([]);
  const [saving, setSaving] = useState<string | null>(null);
  const [today] = useState(() => new Date());
  const key = weekKey(today, firstDay);
  const docId = weekDocId(key);

  useEffect(() => {
    let live = true;
    const params = { weekStart: weekStart(today, firstDay), now: today.toISOString() };
    // A read that fails leaves its row open, never the whole board empty.
    const answer = (q: string) => client.fetch<unknown>(q, params).catch(() => null);
    void Promise.all([
      answer(FACTS),
      Promise.all(tasks.map(async (t) => [t.id, t.query ? await answer(t.query) : false] as const)),
      client.fetch<string[] | null>('*[_id == $id][0].ticked', { id: docId }).catch(() => null),
    ]).then(([read, pairs, byHand]) => {
      if (!live) return;
      setAnswers(Object.fromEntries(pairs));
      setTicked(byHand ?? []);
      setFacts((read as BoardFacts | null) ?? {});
    });
    return () => {
      live = false;
    };
  }, [client, tasks, firstDay, docId, today]);

  // The kit's weekly document, written the way its own card writes it (interface/home/KitCards.tsx).
  const toggle = async (id: string, on: boolean) => {
    const before = ticked;
    const rest = ticked.filter((t) => t !== id);
    setSaving(id);
    setTicked(on ? [...rest, id] : rest);
    try {
      await client.createIfNotExists({ _id: docId, _type: WEEK_TYPE, weekOf: key, ticked: [] });
      const patch = client
        .patch(docId)
        .setIfMissing({ ticked: [] })
        .unset([`ticked[@ == "${id}"]`]);
      await (on ? patch.append('ticked', [id]) : patch).commit({ autoGenerateArrayKeys: false });
    } catch {
      setTicked(before);
      toast.push({ status: 'error', title: 'That tick did not save. Try again in a moment.' });
    } finally {
      setSaving(null);
    }
  };

  const rows = facts
    ? boardRows(tasks, checklist(tasks, answers, ticked, null), facts, CHURCH_TIME_ZONE)
    : null;

  const go = (action: { label: string; target: StudioTarget }, row: BoardRow) => {
    const link = linkTo(action.target);
    return (
      <a
        className="fbcm-board__go"
        href={link.href}
        onClick={link.onClick}
        aria-label={`${action.label}: ${row.mark}`}
      >
        {action.label}
      </a>
    );
  };

  return (
    <section className="fbcm-board" aria-labelledby="fbcm-board-title" data-tour="home-this-week">
      <header className="fbcm-board__head">
        <p className="fbcm-board__kicker">This coming Sunday</p>
        <h2 id="fbcm-board-title" className="fbcm-board__date">
          {boardDate(comingSunday(today))}
        </h2>
        <p className="fbcm-board__count" role="status">
          {rows ? boardProgress(rows) : 'Looking...'}
        </p>
      </header>
      <ul className="fbcm-board__rows" aria-busy={rows === null}>
        {rows === null
          ? Array.from({ length: tasks.length + 1 }, (_, i) => (
              <li key={i} className="fbcm-board__row fbcm-board__row--wait" aria-hidden="true" />
            ))
          : rows.map((row) => (
              <li key={row.id} className="fbcm-board__row">
                <span className="fbcm-board__mark">{row.mark}</span>
                <span className="fbcm-board__words">
                  <span className="fbcm-board__title">{row.title}</span>
                  <span className="fbcm-board__line">{row.line}</span>
                </span>
                {row.action ? go(row.action, row) : null}
                {row.done === null ? (
                  <span className="fbcm-board__state" />
                ) : row.tickable ? (
                  <button
                    type="button"
                    role="checkbox"
                    aria-checked={row.done}
                    aria-label={row.title}
                    title={row.done ? 'Done. Press to undo.' : 'Press when it is done'}
                    className="fbcm-board__state fbcm-board__tick"
                    disabled={saving === row.id}
                    onClick={() => void toggle(row.id, !row.done)}
                  >
                    <Window lit={row.done} />
                  </button>
                ) : (
                  <span
                    className="fbcm-board__state"
                    role="img"
                    aria-label={row.done ? 'Ready' : 'Not yet'}
                    title={row.done ? 'Ready. Checked for you.' : 'Not yet'}
                  >
                    <Window lit={row.done} />
                  </span>
                )}
              </li>
            ))}
      </ul>
      <p className="fbcm-board__foot">
        The board is wiped clean every Monday. Rows fill in by themselves; the stream and the dates
        are ticked by hand.
      </p>
    </section>
  );
}
