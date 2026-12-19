// Safe to edit by hand
// =============================================================================
// The hymn board on Studio Home: what each row says (pure, unit tested)
// =============================================================================
// Studio Home opens on the coming Sunday, drawn like the hymn board in the site's "What to
// Expect" band: a gold word or numeral, a title, one quiet line. It IS the Sunday checklist
// (kit.config.ts `thisWeek`), redrawn: the same jobs, the same rules for "done"
// (checklist() in studio-kit.ts) and the same saved ticks. This file only chooses the words.
//
// A job the board has no words for (a new one added to kit.config.ts) still gets a row, from its
// own title and detail, so nothing is lost. Nothing is ever an error: some weeks have no preview.
// The component: src/sanity/office/HymnBoard.tsx. Design: docs/agent/studio-design.md.
// =============================================================================
import type { ChecklistRow, StudioTarget } from './studio-kit.ts';

export interface BoardTask {
  id: string;
  title: string;
  detail?: string;
  target?: StudioTarget;
  targetLabel?: string;
}

/** What the board reads beside the checklist's own answers. Any part may be missing. */
export interface BoardFacts {
  /** siteSettings.serviceTime, in the church's words: "Sundays at 10:45 am". */
  service?: string | null;
  sermon?: { id: string; title?: string | null; author?: string | null } | null;
  news?: { id: string; title?: string | null } | null;
  /** Banners showing on the website right now, the one that ends last first. */
  banners?: { id: string; message?: string | null; endDate?: string | null }[] | null;
}

export interface BoardRow {
  id: string;
  /** The gold word or numeral on the left. */
  mark: string;
  title: string;
  line: string;
  /** null: a fact, not a job (the service itself). */
  done: boolean | null;
  tickable: boolean;
  action?: { label: string; target: StudioTarget };
}

/** "10:45" out of "Sundays at 10:45 am"; "Sunday" when no time is written there. */
export function serviceNumeral(service: string | null | undefined): string {
  return /\b(\d{1,2}(?::\d{2})?)\b/.exec(service ?? '')?.[1] ?? 'Sunday';
}

/** The coming Sunday's date in words, from its local day ("2026-12-20"). */
export function boardDate(day: string): string {
  return new Intl.DateTimeFormat('en-US', {
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(`${day}T12:00:00Z`));
}

/** "until December 24", in the church's own time. */
export function untilText(iso: string | null | undefined, timeZone?: string): string {
  if (!iso || Number.isNaN(Date.parse(iso))) return 'until you take it down';
  return `until ${new Intl.DateTimeFormat('en-US', { month: 'long', day: 'numeric', timeZone }).format(new Date(iso))}`;
}

const words = (s: string | null | undefined) => (s ?? '').trim();

export function boardRows(
  tasks: readonly BoardTask[],
  checks: readonly ChecklistRow[],
  facts: BoardFacts,
  timeZone?: string,
): BoardRow[] {
  const rows: BoardRow[] = [
    {
      id: 'worship',
      mark: serviceNumeral(facts.service),
      title: 'Worship',
      line: words(facts.service) || 'No service time yet',
      done: null,
      tickable: false,
      action: { label: 'Change the time', target: { doc: 'siteSettings', field: 'serviceTime' } },
    },
  ];
  for (const [i, task] of tasks.entries()) {
    const check = checks[i];
    const done = check?.done ?? false;
    const todo = task.target
      ? { label: task.targetLabel ?? 'Do it', target: task.target }
      : undefined;
    const base = { id: task.id, done, tickable: check?.tickable ?? false };
    const post = (d: { id: string }): StudioTarget => ({ doc: d.id, type: 'journalEntry' });

    if (task.id === 'sermon') {
      const s = facts.sermon;
      rows.push({
        ...base,
        mark: 'Sermon',
        title: s ? words(s.title) || 'Untitled preview' : 'No preview yet',
        line: s
          ? words(s.author) || 'On the blog and the home page'
          : 'The title, the passage and a few lines.',
        action: s ? { label: 'Open it', target: post(s) } : todo,
      });
    } else if (task.id === 'news') {
      const n = facts.news;
      rows.push({
        ...base,
        mark: 'Blog',
        title: n
          ? words(n.title) || 'Untitled post'
          : done
            ? 'The preview is this week’s post'
            : 'Nothing new this week',
        line: n ? 'Posted this week' : 'An event coming up, or a word from a ministry.',
        action: n ? { label: 'Open it', target: post(n) } : todo,
      });
    } else if (task.id === 'banners') {
      const up = facts.banners ?? [];
      const first = up[0];
      rows.push({
        ...base,
        mark: 'Banner',
        title: first
          ? words(first.message) || 'A banner with no words'
          : done
            ? 'None up'
            : 'One has ended',
        line: !done
          ? 'A banner past its last day is still switched on.'
          : first
            ? `Showing ${untilText(first.endDate, timeZone)}${up.length > 1 ? `, and ${up.length - 1} more` : ''}`
            : 'A line across the top of every page, when there is news.',
        action:
          !done || first
            ? {
                label: 'Open the banners',
                target: task.target ?? { pane: 'settings;announcement' },
              }
            : { label: 'Put one up', target: { create: 'announcement' } },
      });
    } else {
      rows.push({
        ...base,
        mark: task.id === 'livestream' ? 'Stream' : task.id === 'calendar' ? 'Dates' : 'Also',
        title: task.title,
        line:
          task.id === 'livestream'
            ? 'Done on YouTube. Tick it here.'
            : task.id === 'calendar'
              ? 'Done in Church Trac. Tick it here.'
              : (task.detail ?? ''),
        action: todo,
      });
    }
  }
  return rows;
}

/** "2 of 5 ready", or the good news. Facts (the service) are not counted. */
export function boardProgress(rows: readonly Pick<BoardRow, 'done'>[]): string {
  const jobs = rows.filter((r) => r.done !== null);
  const done = jobs.filter((r) => r.done).length;
  return jobs.length > 0 && done === jobs.length
    ? 'All ready for Sunday'
    : `${done} of ${jobs.length} ready`;
}
