// scaffold-file: journal
// The row of three under a post's prose (2026-12-06, UX batch A1): the
// previous post, "All posts", and the next post.
//
// It does NOT derive the neighbours a second time. src/lib/post-neighbours.ts
// already works them out once per build, by publish date (a sermon preview's
// neighbours are among previews, any other post's are among all posts), and
// hands them to the page as `doors`. This only gives them the row's labels:
// "Previous sermon" / "Next sermon" for a sermon preview, and the plain
// "Previous post" / "Next post" for anything else, so an event notice is never
// called a sermon.
import type { Doors } from './post-neighbours.ts';

export interface PagerLink {
  label: string;
  title: string;
  href: string;
}

export interface Pager {
  /** The older post, or null at the start of the archive. */
  prev: PagerLink | null;
  /** The newer post, or null at the newest. */
  next: PagerLink | null;
}

export function pagerFor(doors: Doors, sermon: boolean): Pager {
  const noun = sermon ? 'sermon' : 'post';
  const link = (d: Doors['before'], label: string): PagerLink | null =>
    d && d.slug && d.title ? { label, title: d.title, href: `/post/${d.slug}/` } : null;
  return {
    prev: link(doors.before, `Previous ${noun}`),
    next: link(doors.after, `Next ${noun}`),
  };
}
