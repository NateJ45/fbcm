// Safe to edit by hand
// The shape of a guide, the sections they sit in, and the names they share.
// How to write one: docs/agent/studio-guides.md.
import type { KitGuideBlock } from '../../lib/guide-wiki.ts';
import type { BrandIconKey } from '../../lib/studio-icons';
import type { GUIDE_ICON_MEANINGS } from '../../lib/studio-look';

export type DiyLevel = 'self' | 'ask' | 'mixed';
export type GuideBlock = KitGuideBlock;
/** A name from GUIDE_ICON_MEANINGS (src/lib/studio-look.ts) or a meaning in the icon registry. */
export type GuideIconName = keyof typeof GUIDE_ICON_MEANINGS | BrandIconKey;

/** Who the office asks when a guide does not cover it. */
export const ASK = 'Nathan';

/** The sections of the guide, in the order the contents list them. */
export const GUIDE_CATEGORIES = [
  'Start here',
  'Every week',
  'The blog and photos',
  'Pages',
  'People and ministries',
  'Church details',
  'Looking after the website',
  "Something's wrong?",
] as const;
export type GuideCategory = (typeof GUIDE_CATEGORIES)[number];

export interface Guide {
  slug: string;
  category: GuideCategory;
  title: string;
  icon: GuideIconName;
  lead: string;
  diy: DiyLevel;
  /**
   * The day somebody last followed this page in the Studio. Left out on a page with a part that
   * could not be tried (the test bench has no Live preview and no signed-in services): add the
   * date once it has been followed signed in.
   */
  checked?: string;
  group?: string;
  was?: string[];
  takes?: string;
  ready?: string[];
  body: GuideBlock[];
}

/** The day the set was followed on the test bench. */
export const CHECKED = '2026-12-19';
