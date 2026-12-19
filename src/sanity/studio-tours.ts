// Safe to edit by hand
// =============================================================================
// The church's Studio tours, welcome and "What's new" (PORTS.md card 137)
// =============================================================================
// Plain data, kept out of kit.config.ts so src/lib/studio-tour.test.ts can read
// it in bare Node and catch a typo (a welcome naming a tour that is not there,
// an em-dash, a date that is not a date). kit.config.ts passes these on as
// `tours`, `welcome` and `whatsNew`. Who edits and what each person does:
// docs/agent/studio-plan.md.
//
// Each stop's `anchor` is what gets the spotlight:
//   - a kit hook: 'home-banner', 'home-quick-actions', 'home-this-week',
//     'home-is-it-live', 'home-fix-it', 'home-recent', 'home-help', 'quick-list',
//     'guide-index', 'table-tabs', 'table-search', 'table-rows', 'page-add-section',
//     'section-move', 'editor-history' (a data-tour attribute);
//   - a Quick update tile: 'quick:<form id>' ('quick:sermon-preview');
//   - a tool's row in the menu: 'tool-quick-update', 'tool-presentation',
//     'tool-site-guide'. 'shell-rail' is the whole menu. Content has no row of its own in this
//     Studio (studioInterface.config.ts), so nothing points at 'tool-structure';
//   - Sanity's own UI: 'publish', 'document-menu', 'document-form', 'pane:list'
//     (SANITY_ANCHORS in src/lib/studio-tour.ts).
// No anchor (or one not on screen): the popover sits in the middle.
// `goTo` opens a tool or a document first. The words follow the guides' rules:
// plain, warm, no em-dashes, and `Publish`-style names for things you press.
//
// WHO SEES WHAT. The office and the pastor are the staff view; Nathan has the
// full Studio. Every tour here is for everyone, because the staff view still
// has Home, Quick update, Content, Live preview and the Site Guide.
// =============================================================================

import type { TourDef, WelcomeConfig, WhatsNewEntry } from '../lib/studio-tour.ts';

export const TOURS: TourDef[] = [
  {
    id: 'first-run',
    title: 'A quick tour',
    firstRun: true,
    steps: [
      {
        anchor: 'home-banner',
        title: 'This is Home',
        short: 'Home',
        meaning: 'home',
        body: 'Home opens first every time. It shows what is ready for Sunday, whether your last change is on the website yet, and anything that needs fixing.',
      },
      {
        anchor: 'home-this-week',
        title: 'The hymn board',
        short: 'Sunday',
        meaning: 'step',
        body: 'This coming Sunday, and the jobs that keep the website current. Most rows fill in by themselves, a gold window means done, and the board is wiped clean every Monday.',
      },
      {
        anchor: 'tool-quick-update',
        goTo: { tool: 'home' },
        title: 'Quick update, for your phone',
        short: 'Quick update',
        meaning: 'quickUpdate',
        body: 'The sermon preview, a banner, a snow day, a short news post, a photo or this month’s Visitor: a few boxes and one button each.',
      },
      {
        anchor: 'shell-rail',
        title: 'Everything else is in the menu',
        short: 'Menu',
        meaning: 'content',
        body: 'The blog, the banners, every page, the staff, the ministries and Church details, where the service time and the address are kept.',
      },
      {
        anchor: 'tool-presentation',
        title: 'Live preview',
        short: 'Preview',
        meaning: 'preview',
        body: 'The website as visitors will see it, with your unpublished changes in place. Click any words on it to change them.',
      },
      {
        title: 'Nothing is public until you press Publish',
        short: 'Publish',
        meaning: 'publishing',
        body: 'Your typing saves as a private draft. Press the gold Publish button and the website updates itself in a few minutes. Quick update publishes for you, so read it over before you press its button.',
      },
      {
        anchor: 'tool-site-guide',
        title: 'Help is one click away',
        short: 'Help',
        meaning: 'help',
        body: 'The Site Guide has a page for every job. Stuck? `Need a hand?` at the foot of Home writes to Nathan.',
      },
    ],
  },
  {
    id: 'home',
    title: 'How this screen works',
    tool: 'home',
    steps: [
      {
        anchor: 'home-quick-actions',
        title: 'The jobs you do most',
        meaning: 'post',
        body: 'A blog post, a banner, this month’s Visitor and the service time. Quick update has the rest.',
      },
      {
        anchor: 'home-this-week',
        title: 'The hymn board',
        meaning: 'step',
        body: 'Each row fills in when its job is done. The livestream and the Church Trac calendar live outside the website, so those two you press yourself.',
      },
      {
        anchor: 'home-is-it-live',
        title: 'Your website',
        meaning: 'publishing',
        body: 'After you publish, this says when the website has caught up, usually within a few minutes.',
      },
      {
        anchor: 'home-fix-it',
        title: 'Needs you',
        meaning: 'step',
        body: 'Changes nobody has published yet, and small things worth fixing. The button on a row opens the right spot. None of it is urgent.',
      },
      {
        anchor: 'home-recent',
        title: 'Recent edits',
        meaning: 'document',
        body: 'The last things anyone changed, newest first. Click one to open it again.',
      },
    ],
  },
  {
    id: 'quick-update',
    title: 'How this screen works',
    tool: 'quick-update',
    steps: [
      {
        anchor: 'quick-list',
        title: 'One job per button',
        meaning: 'quickUpdate',
        body: 'Pick a job, fill in a few boxes and press the button at the bottom. Each one says what it did when it is finished.',
      },
      {
        anchor: 'quick:sermon-preview',
        title: "Sunday's sermon preview",
        meaning: 'scripture',
        body: 'The title, the passage, who is preaching and a sentence or two. It goes on the blog and names the sermon on the home page.',
      },
      {
        anchor: 'quick:notice',
        title: 'A banner, or a snow day',
        meaning: 'notice',
        body: 'A line across the top of every page. `Cancel or change something this week` makes a red one that comes down by itself after Sunday.',
      },
      {
        anchor: 'quick:visitor',
        title: "This month's Visitor",
        meaning: 'download',
        body: 'Pick the month, check the year and add the PDF. The cover is drawn from its first page, and the new issue leads The Visitor page.',
      },
      {
        anchor: 'quick:take-down-banner',
        title: 'Taking things back',
        meaning: 'restore',
        body: 'A banner you no longer want, or a staff member who is away, can be switched off here. Nothing is deleted.',
      },
    ],
  },
  {
    id: 'guide',
    title: 'How this screen works',
    tool: 'guide',
    steps: [
      {
        anchor: 'guide-index',
        title: 'A page for every job',
        meaning: 'guide',
        body: 'Type what you want to do in the search box, or pick from the list. Something gone wrong? Those answers have a list of their own, further down.',
      },
    ],
  },
  {
    id: 'visitor',
    title: "Add this month's Visitor",
    steps: [
      {
        anchor: 'quick:visitor',
        goTo: { tool: 'quick-update' },
        title: 'On your phone or at the desk',
        short: 'Quick update',
        meaning: 'download',
        body: "Press `Add this month's Visitor`, pick the month, check the year and choose the PDF. One button adds it.",
      },
      {
        anchor: 'document-form',
        goTo: { doc: 'page-visitor', type: 'page' },
        title: 'Or on the page itself',
        short: 'The page',
        meaning: 'pages',
        body: 'Click the section called The Visitor. Its issues are in a list, newest first, where you can correct a month, change a file or take one off.',
      },
      {
        anchor: 'publish',
        title: 'Publish',
        short: 'Publish',
        meaning: 'publishing',
        body: 'On the page, press Publish. The new issue is on The Visitor page and the home page in a few minutes.',
      },
    ],
  },
  {
    id: 'a-page',
    title: 'Find your way round a page',
    steps: [
      {
        anchor: 'document-form',
        goTo: { doc: 'page-visit', type: 'page' },
        title: 'A page is a stack of sections',
        short: 'Sections',
        meaning: 'pages',
        body: 'Click one to change its words. The design looks after colors and spacing.',
      },
      {
        anchor: 'section-move',
        title: 'Move a section',
        short: 'Move',
        meaning: 'pages',
        body: 'Use the arrows, or drag the section by the dots at its left edge.',
      },
      {
        anchor: 'page-add-section',
        title: 'Add a section',
        short: 'Add',
        meaning: 'content',
        body: 'A window shows a picture of every kind, with the ones that suit this page first. Pick one and fill in its boxes.',
      },
      {
        anchor: 'tool-presentation',
        title: 'See it first',
        short: 'Preview',
        meaning: 'preview',
        body: 'Live preview shows the page with your draft in place, before anyone else can see it.',
      },
      {
        anchor: 'editor-history',
        title: 'Changed your mind?',
        short: 'Undo',
        meaning: 'restore',
        body: '`History` shows every change from the last few days. For a smaller step back, `Undo last change` and `Discard changes` are behind the three dots beside Publish, at the bottom right.',
      },
      {
        anchor: 'publish',
        title: 'Publish when it reads right',
        short: 'Publish',
        meaning: 'publishing',
        body: 'The website rebuilds itself in a few minutes. Home says when it is live.',
      },
    ],
  },
  {
    id: 'a-list',
    title: 'Find your way round a list',
    steps: [
      {
        anchor: 'table-tabs',
        goTo: { pane: 'journal;journalEntry' },
        title: 'See only some of them',
        short: 'Tabs',
        meaning: 'content',
        body: 'The tabs narrow the list. On the blog, one tab holds only the sermon previews.',
      },
      {
        anchor: 'table-search',
        title: 'Find one by name',
        short: 'Search',
        meaning: 'content',
        body: 'Type part of the title. The list shortens as you go.',
      },
      {
        anchor: 'table-rows',
        title: 'Open it, or tick several',
        short: 'Rows',
        meaning: 'document',
        body: 'Click a name to open it. Tick the boxes at the start of the rows to publish several at once, or put them in the Trash.',
      },
    ],
  },
];

export const WELCOME: WelcomeConfig = {
  title: 'Welcome to the church website’s Studio',
  body: 'This is where the website is kept up to date: the sermon preview, banners, the blog, The Visitor and every page. Nothing you do here reaches the website until you press Publish, so you can look around freely.',
  points: [
    'Home shows what is ready for this Sunday.',
    'Quick update does the weekly jobs from a phone.',
    'The Site Guide has written steps for every job.',
  ],
  tour: 'first-run',
};

export const WHATS_NEW: WhatsNewEntry[] = [
  {
    date: '2026-12-19',
    title: 'The Site Guide, written again',
    items: [
      'One short page for each job, in the words the Studio uses now.',
      'Search it, or look under "Something\'s wrong?" when something has gone wrong.',
      'New pages for moving and copying sections, the deacons, and getting something back from the Trash.',
    ],
    tour: 'guide',
  },
  {
    date: '2026-12-19',
    title: 'A new look, made for this church',
    items: [
      'Home opens on a hymn board: this coming Sunday, and what is ready for it.',
      'Everything is in the menu on the left, in the order of a week in the office.',
      'Search finds any page, post or screen. New starts a post, a banner or a page.',
      'Posts, pages and staff are lists you can search and sort, and Publish is at the top right.',
    ],
    tour: 'first-run',
  },
  {
    date: '2026-10-19',
    title: 'The weekly jobs from your phone',
    items: [
      "Quick update now posts Sunday's sermon preview, a short news post, a photo and a banner.",
      "It also adds this month's Visitor, takes down a banner, shows or hides a staff member and changes the service time.",
      'Show me around, on Home and in the Site Guide, walks you through the editor.',
    ],
    tour: 'quick-update',
  },
  {
    date: '2026-10-19',
    title: "Adding this month's Visitor",
    items: [
      'Pick the month, check the year and choose the PDF. That is all.',
      'The cover is drawn from the first page of the file.',
    ],
    tour: 'visitor',
  },
  {
    date: '2026-10-19',
    title: 'Finding your way round a page',
    items: [
      'A page is a stack of sections you can open, move and change.',
      'Live preview and the Discard changes button let you try things first.',
    ],
    tour: 'a-page',
  },
];
