// Safe to edit by hand
// =============================================================================
// Short ways to write a guide's blocks (src/sanity/guides/pages/*.ts)
// =============================================================================
// Each one returns a block of the shared format; docs/agent/studio-guides.md says what every
// block is for and how to write a guide. These only save typing: p('...') is
// { kind: 'p', text: '...' }. Plain data, no React, so the unit tests can read the guides.
// =============================================================================
import type { KitGuideBlock } from '../../lib/guide-wiki.ts';
import type { StudioTarget } from '../../lib/studio-kit.ts';

type Step = string | { text: string; see?: string };
type Tone = 'positive' | 'caution' | 'tip' | 'primary' | 'critical' | 'why';

export const h = (text: string): KitGuideBlock => ({ kind: 'h', text });
export const p = (text: string): KitGuideBlock => ({ kind: 'p', text });
export const steps = (...items: Step[]): KitGuideBlock => ({ kind: 'steps', items });
export const list = (...items: string[]): KitGuideBlock => ({ kind: 'bullets', items });
export const ticks = (...items: string[]): KitGuideBlock => ({ kind: 'checklist', items });
export const where = (items: string[], link: StudioTarget | { url: string }): KitGuideBlock => ({
  kind: 'path',
  items,
  link,
});
export const note = (tone: Tone, title: string, text: string): KitGuideBlock => ({
  kind: 'callout',
  tone,
  title,
  text,
});
export const table = (head: string[], ...rows: string[][]): KitGuideBlock => ({
  kind: 'table',
  head,
  rows,
});
export const shot = (key: string): KitGuideBlock => ({ kind: 'shot', key });
/** Detail most people can skip. */
export const more = (title: string, ...body: KitGuideBlock[]): KitGuideBlock => ({
  kind: 'fold',
  title,
  body,
});
/** The same, and also listed under "Something's wrong?": title it the way a person would say it. */
export const trouble = (title: string, ...body: KitGuideBlock[]): KitGuideBlock => ({
  kind: 'fold',
  fix: true,
  title,
  body,
});
export const see = (...items: string[]): KitGuideBlock => ({ kind: 'seealso', items });
