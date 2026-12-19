// Safe to edit by hand
// =============================================================================
// This site's pictures of the Studio for the Site Guide (PORTS.md card 130)
// =============================================================================
// A guide asks for a picture by KEY, so the guide text stays the same on every
// site while each site draws its own screenshots:
//
//     { kind: 'shot', key: 'publish-button' }          // in guides/pages/*.ts
//
// and this file says what that key shows on THIS site: the image in
// public/guide-shots/ and the marks laid over it. A key with no entry here
// falls back to the wireframe drawing (public/guide-shots/example-editor.svg),
// so a guide never shows a hole. Adding a capture is: save a WebP under
// public/guide-shots/ (crop to the useful part, cover any avatar or personal
// name, under about 150 KB), add its entry below, and the guide picks it up.
//
// Positions are PERCENT of the picture, so a recapture at another size keeps
// its marks. To place one from a capture, divide the pixel position inside the
// cropped image by its width or height and multiply by 100. See
// docs/agent/studio-kit.md ("Real captures in the guides") for the recipe, and
// src/lib/guide-shots.test.ts for what is checked (the file exists, the alt text
// is there, the marks sit inside the picture).
//
// Shape of an entry: GuideShotData in src/lib/studio-look.ts.
// =============================================================================

import type { GuideShotData } from '../../lib/studio-look.ts';

export const GUIDE_SHOTS: Record<string, GuideShotData> = {
  // Taken 2026-12-19 on the Studio test bench (tools/studio-bench/, `--hold`), which shows the real
  // Studio over made-up data, so nothing typed for a picture is saved. The Studio there is signed in
  // as a pretend "Ann Harness".
  // To retake one: hold the bench open, go to the screen from inside the Studio (its inner addresses
  // have no page of their own), shoot at 1280 wide and double density, and crop to the part that matters.
  'publish-button': {
    src: '/guide-shots/publish-button.webp',
    alt: 'A page open in the Studio with an unpublished change. The way back to the list is at the top left and the gold Publish button at the top right.',
    width: 995,
    height: 330,
    marks: [
      { kind: 'ring', x: 88.2, y: 4.8, w: 11.3, h: 13.3 },
      { kind: 'stone', x: 85.5, y: 25, label: 'Gold means there is something to publish.' },
    ],
  },
  'home-checklist': {
    src: '/guide-shots/home-checklist.webp',
    alt: "The hymn board on Home, headed with the coming Sunday's date. Rows for worship, sermon, blog, banner, stream and dates, with a small window at the end of each. One window is gold.",
    width: 594,
    height: 628,
    marks: [
      { kind: 'ring', x: 65.5, y: 28.3, w: 20.9, h: 5.1 },
      { kind: 'stone', x: 86.4, y: 28.3, label: 'Click this to do the job.' },
      { kind: 'ring', x: 88.4, y: 67.2, w: 5.7, h: 6.1 },
      { kind: 'stone', x: 94.1, y: 67.2, label: 'Tick this one yourself.' },
    ],
  },
  'quick-update-tiles': {
    src: '/guide-shots/quick-update-tiles.webp',
    alt: "Quick update on a phone: a column of large buttons for a photo, Sunday's sermon preview, a banner and a change this week.",
    width: 390,
    height: 1005,
    marks: [
      { kind: 'ring', x: 5.1, y: 50, w: 89.7, h: 16.9 },
      { kind: 'stone', x: 94.9, y: 50, label: 'The sermon preview, every week.' },
      { kind: 'ring', x: 5.1, y: 81.9, w: 89.7, h: 17.3 },
      { kind: 'stone', x: 94.9, y: 81.9, label: 'A snow day: red, and gone after Sunday.' },
    ],
  },
  'banner-form': {
    src: '/guide-shots/banner-form.webp',
    alt: 'A new banner open in the Studio, with boxes for the Internal name and the Message, and the switch and dates at the right.',
    width: 995,
    height: 725,
    marks: [
      { kind: 'ring', x: 3.2, y: 67.2, w: 52, h: 5.8 },
      { kind: 'stone', x: 55.2, y: 67.2, label: 'One short sentence.' },
      { kind: 'ring', x: 62.6, y: 33.5, w: 35.2, h: 16 },
      { kind: 'stone', x: 97, y: 33.5, label: 'This has to be on.' },
      { kind: 'ring', x: 88.2, y: 2.2, w: 11.3, h: 6.1 },
      { kind: 'stone', x: 85.5, y: 11.5, label: 'Then publish.' },
    ],
  },
  'new-post-form': {
    src: '/guide-shots/new-post-form.webp',
    alt: 'A new blog post open in the Studio, with a title typed in and the Web address box beside it, still empty.',
    width: 995,
    height: 470,
    marks: [
      { kind: 'ring', x: 3.2, y: 76.4, w: 52, h: 8.5 },
      { kind: 'stone', x: 55.2, y: 76.4, label: 'Type the title.' },
      { kind: 'ring', x: 89.8, y: 90.6, w: 8.2, h: 8.1 },
      { kind: 'stone', x: 86.2, y: 94, label: 'Then press Generate.' },
    ],
  },
  'add-section': {
    src: '/guide-shots/add-section.webp',
    alt: 'The Add a section window: kinds of section down the left, a search box at the top, and pictures of three sections suggested for this page.',
    width: 987,
    height: 500,
    marks: [
      { kind: 'ring', x: 23.5, y: 12.2, w: 74.6, h: 10 },
      { kind: 'stone', x: 97, y: 12.2, label: 'Type what you are after.' },
      { kind: 'ring', x: 23.3, y: 48, w: 23.9, h: 49.2 },
      { kind: 'stone', x: 47.2, y: 48, label: 'Or click a picture.' },
    ],
  },
  'section-row': {
    src: '/guide-shots/section-row.webp',
    alt: 'Three sections of a page in a list. Each has a handle to drag at the left, a small picture, its name, three dots and two arrows.',
    width: 545,
    height: 420,
    marks: [
      { kind: 'ring', x: 3.7, y: 13.8, w: 5.1, h: 12.9 },
      { kind: 'stone', x: 8.8, y: 13.8, label: 'Drag by this.' },
      { kind: 'ring', x: 74.7, y: 16.2, w: 5.5, h: 7.6 },
      { kind: 'stone', x: 80.2, y: 16.2, label: 'Duplicate and Remove are in here.' },
      { kind: 'ring', x: 82.9, y: 14.8, w: 14.7, h: 10 },
      { kind: 'stone', x: 97, y: 14.8, label: 'Or move it one place.' },
    ],
  },
  'visitor-issues': {
    src: '/guide-shots/visitor-issues.webp',
    alt: 'The Visitor page open on its list of issues, newest first, with Add item under the list.',
    width: 975,
    height: 640,
    marks: [
      { kind: 'ring', x: 43.7, y: 94.5, w: 9.2, h: 4.4 },
      { kind: 'stone', x: 57, y: 95.5, label: 'Add the new issue here.' },
      { kind: 'ring', x: 90.9, y: 49.8, w: 3.5, h: 4.7 },
      { kind: 'stone', x: 87.4, y: 52, label: 'Remove is in here.' },
    ],
  },
};
