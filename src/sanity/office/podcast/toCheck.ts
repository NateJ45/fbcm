// scaffold-file: journal
// Safe to edit by hand
// Open the Podcast list on its "To check" tab. The shared table keeps its tab to
// itself and no address names one, so this presses the tab.
const KEY = 'fbcm:podcast-to-check';

export function showToCheck(): void {
  const tabs = document.querySelectorAll<HTMLButtonElement>('.ct [role="tab"]');
  [...tabs].find((t) => t.textContent?.startsWith('To check'))?.click();
}

/** Said on Home, before going to the list. */
export function askForToCheck(store: Storage | null): void {
  store?.setItem(KEY, '1');
}

/** Called by the list once it is drawn. */
export function showToCheckIfAsked(store: Storage | null): void {
  if (!store?.getItem(KEY)) return;
  store.removeItem(KEY);
  showToCheck();
}
