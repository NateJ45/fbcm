import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  boardDate,
  boardProgress,
  boardRows,
  serviceNumeral,
  untilText,
} from './studio-hymn-board.ts';
import { checklist } from './studio-kit.ts';
import { NAV_PAGE_RANK, STAFF_RANK } from './desk-order.ts';

const TASKS = [
  { id: 'sermon', title: 'Post the preview', query: 'q', target: { tool: 'quick-update' } },
  { id: 'news', title: 'Post something', query: 'q', target: { create: 'journalEntry' } },
  { id: 'banners', title: 'Take down', query: 'q', target: { pane: 'settings;announcement' } },
  { id: 'livestream', title: 'Schedule the livestream', manual: true },
  { id: 'calendar', title: 'Check the events', manual: true },
];
const rowsFor = (answers: Record<string, unknown>, ticked: string[], facts = {}) =>
  boardRows(TASKS, checklist(TASKS, answers, ticked, null), facts, 'America/Indiana/Indianapolis');

describe('the hymn board', () => {
  it('reads the service time instead of being told it', () => {
    assert.equal(serviceNumeral('Sundays at 10:45 am'), '10:45');
    assert.equal(serviceNumeral('Sundays at 9 am'), '9');
    assert.equal(serviceNumeral(null), 'Sunday');
  });

  it('names the day without sliding to another one', () => {
    assert.equal(boardDate('2026-12-20'), 'December 20');
    assert.equal(
      untilText('2026-12-25T04:59:00.000Z', 'America/Indiana/Indianapolis'),
      'until December 24',
    );
    assert.equal(untilText(undefined), 'until you take it down');
  });

  it('a Sunday with nothing ready offers each job and alarms nobody', () => {
    const rows = rowsFor({ banners: true }, []);
    assert.deepEqual(
      rows.map((r) => r.mark),
      ['Sunday', 'Sermon', 'Blog', 'Banner', 'Stream', 'Dates'],
    );
    assert.equal(rows[1].title, 'No preview yet');
    assert.deepEqual(rows[1].action?.target, { tool: 'quick-update' });
    assert.equal(rows[3].action?.label, 'Put one up');
    assert.equal(boardProgress(rows), '1 of 5 ready');
  });

  it('a Sunday with everything ready says so, and links to what is there', () => {
    const rows = rowsFor({ sermon: 1, news: 1, banners: true }, ['livestream', 'calendar'], {
      service: 'Sundays at 10:45 am',
      sermon: { id: 'p1', title: 'Bread for the journey', author: 'A pastor' },
      banners: [{ id: 'a', message: 'Christmas Eve at 5', endDate: '2026-12-25T04:59:00Z' }],
    });
    assert.equal(rows[1].title, 'Bread for the journey');
    assert.deepEqual(rows[1].action?.target, { doc: 'p1', type: 'journalEntry' });
    assert.equal(rows[3].line, 'Showing until December 24');
    assert.equal(boardProgress(rows), 'All ready for Sunday');
    assert.ok(rows.filter((r) => r.tickable).every((r) => ['Stream', 'Dates'].includes(r.mark)));
  });

  it('an ended banner still switched on is the job, even with another one up', () => {
    const row = rowsFor({ banners: false }, [], { banners: [] })[3];
    assert.equal(row.done, false);
    assert.equal(row.action?.label, 'Open the banners');
  });

  it('a job added to kit.config.ts later still gets a row', () => {
    const extra = [
      { id: 'flowers', title: 'Order the flowers', detail: 'By Thursday', manual: true },
    ];
    const rows = boardRows(extra, checklist(extra, {}, [], null), {});
    assert.equal(rows[1].title, 'Order the flowers');
    assert.equal(rows[1].line, 'By Thursday');
  });
});

describe("the church's order", () => {
  it('puts Visit first and the pastors first', () => {
    assert.match(NAV_PAGE_RANK, /^select\(slug\.current == "visit" => 0, /);
    assert.match(STAFF_RANK, /group == "pastors" => 0/);
  });
});
