// scaffold-file: journal
// Safe to edit by hand
// Playing a sermon: one audio element, and every place on the page that shows
// it. A place is a full player ([data-player], SermonPlayer.astro), a row of
// the list or the strip that stays while you scroll (both on /sermons/).
//
// - Nothing is downloaded until Play.
// - Where you stopped is kept on this device only (localStorage), per sermon.
// - The phone's lock screen shows the title, the preacher and the podcast's
//   cover, and its skip buttons work (Media Session).
// - Leaving the page stops it. The router keeps this module alive between
//   pages, so that has to be said: astro:before-swap.
import { clock } from '@/lib/mp3-duration';
import { SKIP_BACK, SKIP_FORWARD } from '@/lib/sermon-player-art';

const PLACES = 'fbcm:sermon-places';
const SPEED = 'fbcm:sermon-speed';
/** A place this near the start or the end is not worth coming back to. */
const EDGE = 20;

const audio = new Audio();
audio.preload = 'none';

const read = (key: string): string | null => {
  try {
    return localStorage.getItem(key);
  } catch {
    return null; // Private browsing: it still plays, it just forgets.
  }
};
const write = (key: string, value: string) => {
  try {
    localStorage.setItem(key, value);
  } catch {
    /* as above */
  }
};

let places: Record<string, number> = {};
try {
  places = JSON.parse(read(PLACES) ?? '{}') ?? {};
} catch {
  /* Not ours to read: start again. */
}
let speed = Number(read(SPEED)) || 1;

/** The sermon in the audio element, and what the page says about it. */
let current = '';
let facts: DOMStringMap = {};
let problem = false;
/** The scrubber being dragged: playback must not pull it back. */
let dragging: HTMLInputElement | null = null;
let stripOpen = false;
let topInView = true;
let watch: IntersectionObserver | null = null;

const all = <T extends HTMLElement>(selector: string, root: ParentNode = document): T[] => [
  ...root.querySelectorAll<T>(selector),
];
const strip = () => document.querySelector<HTMLElement>('[data-strip]');
const holder = (id: string) =>
  document.querySelector<HTMLElement>(`[data-episode="${CSS.escape(id)}"]`);

/** Before its metadata is in, the element says 0:00 whatever the saved place is. */
const ready = () => audio.readyState >= HTMLMediaElement.HAVE_METADATA;
const at = (id: string) => (id === current && ready() ? audio.currentTime : (places[id] ?? 0));
/** A recording that failed is not "paused" to the browser, so look at the error too. */
const playing = (id: string) =>
  id === current && !audio.paused && !audio.ended && !audio.error && !problem;
const lengthOf = (id: string, data: DOMStringMap): number =>
  Number(data.seconds) || (id === current && Number.isFinite(audio.duration) ? audio.duration : 0);

const spoken = (n: number) => {
  const m = Math.floor(n / 60);
  const s = Math.round(n % 60);
  return `${m} minute${m === 1 ? '' : 's'} ${s} second${s === 1 ? '' : 's'}`;
};
const minutes = (n: number) => `${Math.max(1, Math.round(n / 60))} min`;
const text = (el: Element | null, words: string) => {
  if (el && el.textContent !== words) el.textContent = words;
};

function keepPlace() {
  if (current && ready()) places[current] = audio.currentTime;
  write(PLACES, JSON.stringify(places));
}

// ---- Drawing -----------------------------------------------------------------

function drawRange(range: HTMLInputElement | null, id: string, length: number): number {
  if (!range) return 0;
  if (length) range.max = String(Math.floor(length));
  if (dragging !== range) range.value = String(at(id));
  const now = Number(range.value);
  range.style.setProperty('--sp-at', `${length ? (now / length) * 100 : 0}%`);
  range.setAttribute('aria-valuetext', `${spoken(now)}${length ? ` of ${spoken(length)}` : ''}`);
  return now;
}

function drawButton(button: HTMLElement | null, id: string, title: string) {
  if (!button) return;
  button.classList.toggle('is-playing', playing(id));
  button.setAttribute('aria-label', `${playing(id) ? 'Pause' : 'Play'} ${title}`);
}

function drawPlayer(el: HTMLElement) {
  const { episode: id = '', title = '' } = el.dataset;
  const length = lengthOf(id, el.dataset);
  const now = drawRange(el.querySelector('.sp-range'), id, length);
  drawButton(el.querySelector('[data-toggle]'), id, title);
  text(el.querySelector('[data-now]'), clock(now));
  if (length) text(el.querySelector('[data-length]'), clock(length));

  const box = el.parentElement;
  const t = at(id);
  const saved = !playing(id) && t > EDGE && t < length - EDGE;
  const note = box?.querySelector<HTMLElement>('[data-note]');
  if (note && saved !== note.hasChildNodes()) {
    note.textContent = saved ? 'Your place is saved.' : '';
    if (saved) {
      const again = document.createElement('button');
      again.type = 'button';
      again.dataset.restart = id;
      again.textContent = 'Start over';
      note.append(again);
    }
  }
  text(
    box?.querySelector('[data-problem]') ?? null,
    problem && id === current
      ? 'The recording did not load. Check your connection, then press Play again.'
      : '',
  );
}

function drawRow(el: HTMLElement) {
  const { episode: id = '' } = el.dataset;
  const length = lengthOf(id, el.dataset);
  const t = at(id);
  const begun = t > EDGE && t < length - EDGE;
  el.classList.toggle('is-playing', playing(id));
  el.classList.toggle('is-current', id === current && stripOpen);
  el.style.setProperty('--row-at', String(begun ? t / length : 0));
  if (length)
    text(el.querySelector('[data-left]'), begun ? `${minutes(length - t)} left` : minutes(length));
  text(el.querySelector('[data-verb]'), playing(id) ? 'Pause ' : 'Play ');
}

function drawStrip() {
  const el = strip();
  if (!el) return;
  const top = document.querySelector<HTMLElement>('[data-player]')?.dataset.episode;
  const up = !!current && stripOpen && !(top === current && topInView);
  el.classList.toggle('is-up', up);
  document.body.classList.toggle('has-sermon-strip', up);
  if (!current) return;
  const length = lengthOf(current, facts);
  const now = drawRange(el.querySelector('.sp-range'), current, length);
  drawButton(el.querySelector('[data-toggle]'), current, facts.title ?? '');
  text(el.querySelector('[data-strip-title]'), facts.title ?? '');
  text(
    el.querySelector('[data-strip-time]'),
    problem
      ? 'Did not load. Press Play to try again.'
      : [`${clock(now)}${length ? ` of ${clock(length)}` : ''}`, facts.passage]
          .filter(Boolean)
          .join(' · '),
  );
}

function draw() {
  all('[data-player]').forEach(drawPlayer);
  all('[data-sermon-row]').forEach(drawRow);
  drawStrip();
}

/** While it plays, four times a second: only the places showing this sermon. */
function drawCurrent() {
  for (const el of all(`[data-episode="${CSS.escape(current)}"]`))
    if (el.hasAttribute('data-player')) drawPlayer(el);
    else drawRow(el);
  drawStrip();
}

// ---- Playing -----------------------------------------------------------------

function announce() {
  if (!('mediaSession' in navigator)) return;
  navigator.mediaSession.metadata = new MediaMetadata({
    title: facts.title ?? '',
    artist: facts.by ?? '',
    album: 'First Baptist Church, Muncie',
    artwork: [{ src: new URL('/podcast-cover.jpg', location.href).href, type: 'image/jpeg' }],
  });
  navigator.mediaSession.setActionHandler('seekbackward', () => skip(current, -SKIP_BACK));
  navigator.mediaSession.setActionHandler('seekforward', () => skip(current, SKIP_FORWARD));
  navigator.mediaSession.setActionHandler('seekto', (d) => seek(current, d.seekTime ?? 0));
}

function toggle(id: string) {
  if (playing(id)) return audio.pause();
  const source = holder(id)?.dataset;
  if (id !== current) {
    if (!source?.src) return;
    audio.pause();
    keepPlace();
    current = id;
    facts = { ...source };
    audio.src = source.src as string;
    announce();
  } else if (audio.error) audio.load();
  problem = false;
  stripOpen = true;
  // A new recording goes back to the default speed, so set both.
  audio.defaultPlaybackRate = audio.playbackRate = speed;
  // The post's own "Read aloud" voice would talk over the sermon.
  window.speechSynthesis?.cancel();
  audio.play().catch((err: Error) => {
    // AbortError: another button was pressed before it began. Not a fault.
    if (err.name !== 'AbortError') fail();
  });
  draw();
}

function fail() {
  problem = true;
  draw();
}

function seek(id: string, seconds: number) {
  const data = id === current ? facts : (holder(id)?.dataset ?? {});
  const end = Math.max(0, (lengthOf(id, data) || Infinity) - 1);
  const t = Math.min(Math.max(0, seconds), end);
  places[id] = t;
  if (id === current && ready()) audio.currentTime = t;
  write(PLACES, JSON.stringify(places));
  draw();
}
const skip = (id: string, by: number) => seek(id, at(id) + by);

audio.addEventListener('loadedmetadata', () => {
  const t = places[current] ?? 0;
  if (t > 0 && t < audio.duration - EDGE) audio.currentTime = t;
  draw();
});
let saved = 0;
audio.addEventListener('timeupdate', () => {
  if (!ready()) return; // Switching recordings also ticks, at 0:00.
  places[current] = audio.currentTime;
  if (Date.now() - saved > 5000) {
    saved = Date.now();
    keepPlace();
  }
  drawCurrent();
});
audio.addEventListener('ended', () => {
  audio.currentTime = 0;
  places[current] = 0;
  keepPlace();
  draw();
});
audio.addEventListener('pause', () => {
  keepPlace();
  draw();
});
for (const event of ['play', 'seeked', 'durationchange']) audio.addEventListener(event, draw);
audio.addEventListener('error', () => audio.src && fail());

// ---- The page ----------------------------------------------------------------

/** The sermon a control is about: its player's, its row's, or the one playing. */
const about = (el: Element) =>
  el.closest<HTMLElement>('[data-episode]')?.dataset.episode ?? current;

document.addEventListener('click', (event) => {
  const button = (event.target as Element).closest?.('button');
  if (!button) return;
  const { skip: by, restart } = button.dataset;
  if ('toggle' in button.dataset) toggle(about(button));
  else if (by) skip(about(button), Number(by));
  else if (restart) {
    seek(restart, 0);
    // The button goes with the note, so hand the keyboard back to Play.
    holder(restart)?.querySelector<HTMLElement>('[data-toggle]')?.focus();
  } else if ('closeStrip' in button.dataset) {
    audio.pause();
    stripOpen = false;
    draw();
    document
      .querySelector<HTMLElement>(`[data-sermon-row][data-episode="${CSS.escape(current)}"] button`)
      ?.focus({ preventScroll: true });
  }
});
document.addEventListener('input', (event) => {
  const el = event.target as HTMLElement;
  if (!el.matches('.sp-range')) return;
  dragging = el as HTMLInputElement;
  draw();
});
document.addEventListener('change', (event) => {
  const el = event.target as HTMLInputElement;
  if (el.matches('.sp-range')) {
    dragging = null;
    seek(about(el), Number(el.value));
  } else if (el.matches('[data-speed]')) {
    speed = Number(el.value) || 1;
    audio.defaultPlaybackRate = audio.playbackRate = speed;
    write(SPEED, String(speed));
    all<HTMLSelectElement>('[data-speed]').forEach((s) => (s.value = String(speed)));
  }
});

document.addEventListener('astro:page-load', () => {
  all<HTMLSelectElement>('[data-speed]').forEach((s) => (s.value = String(speed)));
  watch?.disconnect();
  topInView = true;
  const top = document.querySelector('[data-player]');
  if (top && strip()) {
    watch = new IntersectionObserver(([seen]) => {
      topInView = seen.isIntersecting;
      drawStrip();
    });
    watch.observe(top);
  }
  draw();
});
document.addEventListener('astro:before-swap', () => {
  audio.pause();
  keepPlace();
  stripOpen = false;
});
window.addEventListener('pagehide', keepPlace);
