// scaffold-file: journal
// Safe to edit by hand
// The sermon player's drawings, as SVG text: the arch play button (the church's
// own door shape) and the two skip arrows. Shared by the website's player
// (src/components/podcast/SermonPlayer.astro) and the Studio's, so the two can
// never look like different players. Colours: src/styles/sermon-player.css.

/** The arch, with a play mark and a pause mark; CSS shows one of them. */
export const DOOR_ICON =
  '<svg class="sp-door" viewBox="0 0 66 78" aria-hidden="true"><path class="sp-mould" d="M1 77V21.5C1 12.5 19 6 33 1C47 6 65 12.5 65 21.5V77"/><path class="sp-field" d="M5 77V23.5C5 15.5 21 9.6 33 5.2C45 9.6 61 15.5 61 23.5V77Z"/><path class="sp-mark sp-tri" d="M26 30.5V58.5L48 44.5Z"/><path class="sp-mark sp-bars" d="M24 31h6.5v27H24zM36 31h6.5v27H36z"/></svg>';

export const BACK_ICON =
  '<svg viewBox="0 0 34 34" aria-hidden="true"><path class="sp-ring" d="M9.6 9.2A12 12 0 1 1 5 18.6M9.9 3.6V9.5H15.8"/><text class="sp-num" x="17" y="22.2">15</text></svg>';

export const FORWARD_ICON =
  '<svg viewBox="0 0 34 34" aria-hidden="true"><path class="sp-ring" d="M24.4 9.2A12 12 0 1 0 29 18.6M24.1 3.6V9.5H18.2"/><text class="sp-num" x="17" y="22.2">30</text></svg>';

/** Seconds each skip button moves: back a sentence, forward past a reading. */
export const SKIP_BACK = 15;
export const SKIP_FORWARD = 30;

/** The speeds offered. Slower helps someone taking notes; twice as fast is the most that is clear. */
export const SPEEDS = [0.8, 1, 1.2, 1.5, 2] as const;
