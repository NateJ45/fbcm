// Safe to edit by hand
// One quiet line under a desktop dropdown link (2026-12-06, UX batch A1), keyed
// by the link's address. The menu itself stays the editor's (Site settings >
// Navigation, rule 4); this only decorates the links the church has put in it.
// A link with no entry here shows no description, so a new menu item never
// breaks and never shows a stale line. Keep each under 7 words, plain, no
// dashes. Read by src/lib/nav-description.ts; drawn by Header.astro.
export const NAV_DESCRIPTIONS: Record<string, string> = {
  // Our Church
  '/who-we-are/': 'Our church and our goals',
  '/beliefs/': 'What we believe and teach',
  '/ministers/': 'Our pastors, staff and volunteers',
  '/history/': 'The story of our church',
  '/contact/': 'Reach the church office',
  // News
  '/blog/': 'Sermon previews and church news',
  '/sermons/': 'Listen to Sunday’s sermon',
  '/visitor/': 'The church newsletter since 1946',
  '/kids-corner/': 'Children’s ministry news',
  '/youth-news/': 'Youth ministry news',
};
