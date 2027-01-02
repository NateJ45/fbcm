// scaffold-file: journal
// Safe to edit by hand
// The Sermons page's list (src/pages/sermons.astro): who preached, and the
// search. Every row is already in the page; this only hides the ones that do
// not match. What is chosen goes in the address (?by= and ?q=), so Back and a
// shared link land on the same list.

/** Curly quotes and case out of the way, so "gods" typed any way finds "God's". */
const plain = (s: string) =>
  s
    .toLowerCase()
    .replace(/[‘’“”'"]/g, '')
    .replace(/\s+/g, ' ');

function init() {
  const list = document.querySelector<HTMLElement>('[data-sermon-list]');
  if (!list || list.dataset.bound) return;
  list.dataset.bound = '1';

  // Copy the feed's address, for an app that has no button here.
  const copy = document.querySelector<HTMLButtonElement>('[data-copy-feed]');
  if (copy && typeof navigator.clipboard?.writeText === 'function') {
    copy.hidden = false;
    copy.addEventListener('click', async () => {
      const said = document.querySelector('[data-copied]');
      const feed = copy.dataset.copyFeed ?? '';
      const ok = await navigator.clipboard.writeText(feed).then(
        () => true,
        () => false,
      );
      if (said) said.textContent = ok ? 'Copied. Paste it where your app asks for a feed.' : feed;
    });
  }

  const box = list.querySelector<HTMLInputElement>('input[type="search"]');
  const buttons = [...list.querySelectorAll<HTMLButtonElement>('button[data-who]')];
  const count = list.querySelector<HTMLElement>('[data-count]');
  const none = list.querySelector<HTMLElement>('[data-none]');
  const years = [...list.querySelectorAll<HTMLElement>('[data-year]')];
  const rows = [...list.querySelectorAll<HTMLElement>('[data-sermon-row]')].map((el) => ({
    el,
    who: (el.dataset.who ?? '').split('|'),
    words: plain([el.dataset.title, el.dataset.passage, el.dataset.by, el.dataset.find].join(' ')),
  }));
  if (!box || !count || !none) return;
  let by = '';

  const show = () => {
    const asked = plain(box.value).split(' ').filter(Boolean);
    let n = 0;
    for (const r of rows) {
      const hit = (!by || r.who.includes(by)) && asked.every((w) => r.words.includes(w));
      r.el.hidden = !hit;
      if (hit) n += 1;
    }
    for (const y of years) y.hidden = !y.querySelector('[data-sermon-row]:not([hidden])');
    for (const b of buttons) b.setAttribute('aria-pressed', String(b.dataset.who === by));
    count.textContent = n === rows.length ? `${n} sermons` : `${n} of ${rows.length} sermons`;
    none.hidden = n > 0;
    const words = none.querySelector('[data-none-words]');
    if (words && n === 0)
      words.textContent = `No sermon matches “${box.value.trim()}”${by ? ' for this preacher' : ''}.`;
  };

  let wait = 0;
  const remember = () => {
    clearTimeout(wait);
    wait = window.setTimeout(() => {
      if (!list.isConnected) return; // The page changed while we waited.
      const url = new URL(location.href);
      const set = (key: string, value: string) =>
        value ? url.searchParams.set(key, value) : url.searchParams.delete(key);
      set('by', by);
      set('q', box.value.trim());
      history.replaceState(history.state, '', url);
    }, 400);
  };
  const change = () => {
    show();
    remember();
  };

  for (const b of buttons)
    b.addEventListener('click', () => {
      by = b.dataset.who ?? '';
      change();
    });
  box.addEventListener('input', change);
  none.querySelector('[data-show-all]')?.addEventListener('click', () => {
    by = '';
    box.value = '';
    change();
    box.focus();
  });

  const asked = new URLSearchParams(location.search);
  box.value = asked.get('q') ?? '';
  const wanted = asked.get('by') ?? '';
  if (buttons.some((b) => b.dataset.who === wanted)) by = wanted;
  if (by || box.value) show();
}

document.addEventListener('astro:page-load', init);

// A module, so its names are its own (post-tools.ts has an init() too).
export {};
