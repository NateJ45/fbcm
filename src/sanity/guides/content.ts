// Safe to edit by hand
// =============================================================================
// The Site Guide: every page of it, and which page helps with what
// =============================================================================
// The pages themselves are in ./pages/, one file for each part of the guide. How to write one
// (the blocks, the words, what is checked): docs/agent/studio-guides.md.
//
//   pages/start.ts    Start here
//   pages/weekly.ts   Every week
//   pages/blog.ts     The blog and photos
//   pages/pages.ts    Pages
//   pages/church.ts   People and ministries; Church details
//   pages/upkeep.ts   Looking after the website; Something's wrong?
//
// This file puts them in one list and says which guides "Help for this page" shows
// (GUIDES_FOR_TYPE) and which boxes have a "How to" button (GUIDE_FOR_FIELD).
// Plain data, so the unit tests read it in bare Node.
// =============================================================================
import type { FieldGuideMap } from '../../lib/studio-kit.ts';
import { blogGuides } from './pages/blog.ts';
import { churchGuides } from './pages/church.ts';
import { pageGuides } from './pages/pages.ts';
import { startGuides } from './pages/start.ts';
import { upkeepGuides } from './pages/upkeep.ts';
import { weeklyGuides } from './pages/weekly.ts';
import { ASK, type Guide } from './types.ts';

export { GUIDE_CATEGORIES } from './types.ts';
export type { DiyLevel, Guide, GuideBlock, GuideCategory, GuideIconName } from './types.ts';

/** Names the Studio refers to outside the guides. */
export const SITE = {
  /** Who the office should ask when a guide does not cover it. */
  contactName: ASK,
};

export const guides: Guide[] = [
  ...startGuides,
  ...weeklyGuides,
  ...blogGuides,
  ...pageGuides,
  ...churchGuides,
  ...upkeepGuides,
];

/** The short list at the top of the guide's first page (kit.config.ts guide.start). */
export const GUIDES_TO_START_WITH = [
  'start-here',
  'sunday-checklist',
  'quick-update',
  'edit-a-page',
];

/** "Help for this page" (PORTS.md card 110): which guides each kind of document shows. */
export const GUIDES_FOR_TYPE: Record<string, string[]> = {
  '*': ['edit-a-page', 'help-panel', 'undo-earlier'],
  homePage: ['home-page', 'edit-a-page', 'add-a-section', 'sunday-times-section', 'photos'],
  page: [
    'edit-a-page',
    'add-a-section',
    'visitor-newsletter',
    'photos',
    'copy-a-section',
    'share-a-preview',
    'publish-later',
    'take-it-down',
  ],
  journalPage: ['blog-post'],
  journalEntry: ['blog-post', 'sermon-preview', 'photos', 'take-it-down'],
  journalCategory: ['blog-post'],
  staffMember: ['staff', 'deacons', 'photos'],
  ministry: ['ministries', 'photos'],
  churchTracForm: ['church-trac-forms', 'church-trac-content'],
  announcement: ['announcement', 'this-week-change', 'quick-update'],
  siteSettings: ['service-times', 'church-links', 'menus', 'placeholders', 'livestream'],
  redirect: ['old-web-addresses'],
  sectionPreset: ['reuse-sections', 'synced-sections'],
};

/**
 * The "How to" chip on a field (kit.config.ts guide.forField, PORTS.md card 134):
 * the fields the office is most likely to get wrong (docs/agent/studio-plan.md,
 * 2026-10-19). A field NAME wins over its type, so only names that mean one
 * thing everywhere are listed. At most 16 (studio-guides.test.ts).
 */
export const GUIDE_FOR_FIELD: FieldGuideMap = {
  fields: {
    categories: { guide: 'sermon-preview', section: 'Filing it as a sermon preview' },
    author: { guide: 'sermon-preview', section: 'Who is preaching' },
    publishedAt: { guide: 'sermon-preview', section: 'Which Sunday it is for' },
    excerpt: { guide: 'blog-post' },
    slug: { guide: 'blog-post', section: 'The web address' },
    endDate: { guide: 'announcement', section: 'Taking it down' },
    serviceTime: { guide: 'service-times' },
    givingUrl: { guide: 'church-links', section: 'Changing where a link goes' },
    churchTracUrl: { guide: 'church-trac-content' },
    youtubeUrl: { guide: 'livestream' },
    navItems: { guide: 'menus' },
    showOnSite: { guide: 'staff', section: 'When someone leaves, or is away for a while' },
    contacts: { guide: 'ministries', section: 'When a coordinator changes' },
    alt: { guide: 'photos', section: 'Why every photo needs a description' },
    // The "Documents to download" section's list: The Visitor's issues live in one.
    docs: { guide: 'visitor-newsletter' },
    publishAt: { guide: 'publish-later' },
  },
  types: {},
};
