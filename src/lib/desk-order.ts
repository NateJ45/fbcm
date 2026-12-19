// Safe to edit by hand
// =============================================================================
// The church's own order for its lists in the Studio (pure GROQ strings)
// =============================================================================
// Two lists are not alphabetical, and nothing in the dataset stores the order: pages read in the
// order of the header menu, staff in the order of the Staff page. Both the desk
// (src/sanity/structure.ts, the plain lists) and the tables
// (src/sanity/studioInterface.config.ts) rank with the expressions below, so the order is written
// once (CLAUDE.md rule 15). A page not named here sorts after the ones that are.
// =============================================================================
import { STAFF_GROUPS } from './church-derive.ts';

export const NAV_PAGE_ORDER = [
  'visit',
  'who-we-are',
  'beliefs',
  'history',
  'staff',
  'ministries',
  'wedding',
  'give',
  'visitor',
  'contact',
] as const;

/** 0 for Visit, 1 for Who We Are... and one past the end for any other page. */
export const NAV_PAGE_RANK = `select(${NAV_PAGE_ORDER.map(
  (slug, i) => `slug.current == "${slug}" => ${i}`,
).join(', ')}, ${NAV_PAGE_ORDER.length})`;

/** Pastors, then the coordination team, then everyone else. */
export const STAFF_GROUP_RANK = `select(${STAFF_GROUPS.map(
  (group, i) => `group == "${group}" => ${i}`,
).join(', ')}, ${STAFF_GROUPS.length})`;

/** Group and the person's place in it as one number, for a table that sorts by one column. */
export const STAFF_RANK = `(${STAFF_GROUP_RANK}) * 1000 + coalesce(order, 999)`;
