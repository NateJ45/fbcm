// Safe to edit by hand
// scaffold-file: journal
// =============================================================================
// search-suggestions - the short list the search overlay shows before a query
// =============================================================================
// An empty search box used to be an empty sheet. These are the five places a
// visitor most often opens the search to find, as one flat list that goes away
// the moment something is typed. Pure, so the list (and the Give fallback) is
// unit-tested without a browser; src/components/search/search-dialog.ts draws it.
//
// GIVE comes from Site settings. The dialog is built in the browser, so it reads
// the address the header's Give button already carries (the church's Online
// giving box, or this site's own /give/ until that box is filled) instead of
// fetching settings a second time. When the header has no such link, /give/.
// =============================================================================

export interface SearchSuggestion {
  /** The words on the row. */
  label: string;
  /** Where it goes: an internal path ending in a slash, or the giving address. */
  href: string;
  /** True when the address is another site, so the row opens in a new tab. */
  external: boolean;
}

/** Where Give goes when the header's own Give link cannot be read. */
export const GIVE_FALLBACK = '/give/';

/** Is this address on another site? (An absolute http(s) URL off this origin.) */
export function isExternalHref(href: string, origin: string): boolean {
  if (!/^https?:\/\//i.test(href)) return false;
  try {
    return new URL(href).origin !== origin;
  } catch {
    return false;
  }
}

/**
 * The suggestion rows, in the order shown. `giveHref` is the address the Give
 * button carries (any string; empty or missing falls back to /give/).
 */
export function searchSuggestions(
  giveHref: string | null | undefined,
  origin = '',
): SearchSuggestion[] {
  const give = (giveHref ?? '').trim() || GIVE_FALLBACK;
  return [
    { label: 'Service times', href: '/visit/', external: false },
    { label: 'Plan a visit', href: '/visit/', external: false },
    { label: 'Give', href: give, external: isExternalHref(give, origin) },
    { label: 'Sermons', href: '/sermons/', external: false },
    { label: 'Contact', href: '/contact/', external: false },
  ];
}
