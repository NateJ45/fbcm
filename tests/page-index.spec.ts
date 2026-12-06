import { test, expect, type Page } from './fixtures';
import AxeBuilder from '@axe-core/playwright';
import { settle } from './helpers';

// =============================================================================
// The "On this page" index (src/components/church/PageIndex.astro,
// src/lib/page-index.ts). It replaced /history's contents bar (2026-12-06).
// =============================================================================
// One index on four pages, derived from the bands that carry an editor anchor.
// These checks prove it on the real build: it exists where it should and only
// there, every link lands on a band clear of the sticky header, the rail never
// overlaps the content at 1280 and 1440, the current item follows the page,
// the phone row scrolls sideways inside itself, axe is clean, and nothing
// overflows at 320.
// =============================================================================

const PAGES = ['/visit/', '/who-we-are/', '/ministries/', '/history/'];

const links = (page: Page) =>
  page.$$eval('.pi a[data-pi-link]', (as) => as.map((a) => a.getAttribute('href') ?? ''));

for (const url of PAGES) {
  test.describe(url, () => {
    test('has an index of three or more anchored bands, each link has a target', async ({
      page,
    }) => {
      await page.goto(url, { waitUntil: 'load' });
      const hrefs = await links(page);
      expect(hrefs.length).toBeGreaterThanOrEqual(3);
      for (const h of hrefs) {
        expect(await page.locator(`${h}`).count(), `${h} should exist`).toBe(1);
      }
      // The label is the band's heading: no empty links, no stega.
      for (const t of await page.$$eval('.pi a[data-pi-link]', (as) =>
        as.map((a) => a.textContent ?? ''),
      )) {
        expect(t.trim().length).toBeGreaterThan(0);
      }
    });

    test('desktop rail: sticky, in the margin, clear of the content (1280 and 1440, real scrollbars)', async ({
      page,
    }) => {
      for (const width of [1280, 1440]) {
        await page.setViewportSize({ width, height: 900 });
        await page.goto(url, { waitUntil: 'load' });
        await settle(page);
        const r = await page.evaluate(() => {
          const nav = document.querySelector('.pi')!.getBoundingClientRect();
          const main = document.getElementById('main')!;
          // Every band after the index must start at or right of the rail's right edge.
          const after = [...main.querySelectorAll<HTMLElement>(':scope > div[id]')].filter(
            (el) =>
              !!(
                document.querySelector('.pi')!.compareDocumentPosition(el) &
                Node.DOCUMENT_POSITION_FOLLOWING
              ),
          );
          return {
            navLeft: nav.left,
            navRight: nav.right,
            navWidth: nav.width,
            minBandLeft: Math.min(...after.map((el) => el.getBoundingClientRect().left)),
            scrollW: document.documentElement.scrollWidth,
            innerW: window.innerWidth,
            position: getComputedStyle(document.querySelector('.pi')!).position,
          };
        });
        expect(r.position).toBe('sticky');
        // On screen, not parked off the left edge, and a real width.
        expect(r.navLeft).toBeGreaterThanOrEqual(0);
        expect(r.navWidth).toBeGreaterThanOrEqual(150);
        expect(r.minBandLeft).toBeGreaterThanOrEqual(r.navRight - 1);
        expect(r.scrollW).toBeLessThanOrEqual(r.innerW);
      }
    });

    test('a link lands its band below the sticky header', async ({ page }) => {
      await page.setViewportSize({ width: 1280, height: 900 });
      await page.goto(url, { waitUntil: 'load' });
      const href = (await links(page)).at(1)!;
      await page.locator(`.pi a[href="${href}"]`).click();
      await page.evaluate(() => new Promise((r) => requestAnimationFrame(() => r(undefined))));
      await expect
        .poll(async () =>
          page.evaluate((h) => {
            const t = document.querySelector(h)!.getBoundingClientRect().top;
            const header = document
              .querySelector('header.site-header')!
              .getBoundingClientRect().bottom;
            return t >= header - 1 && t <= header + 160;
          }, href),
        )
        .toBe(true);
      // And the index now marks it as the current one.
      await expect(page.locator(`.pi a[href="${href}"]`)).toHaveAttribute(
        'aria-current',
        'location',
      );
    });

    test('phone: one row under the hero, scrolls sideways inside itself, no page overflow at 320', async ({
      page,
    }) => {
      await page.setViewportSize({ width: 320, height: 700 });
      await page.goto(url, { waitUntil: 'load' });
      await settle(page);
      const r = await page.evaluate(() => {
        const list = document.querySelector<HTMLElement>('.pi-list')!;
        return {
          overflowX: getComputedStyle(list).overflowX,
          scrollW: document.documentElement.scrollWidth,
          innerW: window.innerWidth,
          float: getComputedStyle(document.querySelector('.pi')!).float,
          minHit: Math.min(
            ...[...document.querySelectorAll<HTMLElement>('.pi a')].map(
              (a) => a.getBoundingClientRect().height,
            ),
          ),
        };
      });
      // Not hidden behind a hero window that drops into the band below it: the
      // element at the row's centre is the row's own link or list.
      expect(
        await page.evaluate(() => {
          const n = document.querySelector('.pi')!;
          const b = n.getBoundingClientRect();
          window.scrollTo(0, b.top + scrollY - 200);
          const nb = n.getBoundingClientRect();
          const at = document.elementFromPoint(nb.left + 30, nb.top + nb.height / 2);
          return !!at && !!at.closest('.pi');
        }),
      ).toBe(true);
      expect(r.overflowX).toBe('auto');
      expect(r.float).toBe('none');
      expect(r.scrollW).toBeLessThanOrEqual(r.innerW);
      expect(r.minHit).toBeGreaterThanOrEqual(44);
    });

    test('axe is clean with the index', async ({ page }) => {
      await page.setViewportSize({ width: 1280, height: 900 });
      await page.goto(url, { waitUntil: 'load' });
      await settle(page);
      const results = await new AxeBuilder({ page }).include('.pi').analyze();
      expect(results.violations).toEqual([]);
    });
  });
}

test('/history no longer draws the old contents bar, and keeps its Highlights band', async ({
  page,
}) => {
  await page.goto('/history/', { waitUntil: 'load' });
  await expect(page.locator('.hc-bar')).toHaveCount(0);
  await expect(page.getByRole('heading', { name: 'Highlights of our history' })).toBeVisible();
});

test('pages that are not one of the four have no index', async ({ page }) => {
  for (const url of ['/beliefs/', '/contact/']) {
    await page.goto(url, { waitUntil: 'load' });
    await expect(page.locator('.pi')).toHaveCount(0);
  }
});
