import { test, expect, type Page } from './fixtures';
import AxeBuilder from '@axe-core/playwright';
import { settle } from './helpers';

// =============================================================================
// The mobile menu, open (art-direction pass, task 4)
// =============================================================================
// The axe sweep (a11y.spec.ts) audits the RESTING DOM of every route, and the
// mobile menu is a Radix dialog that mounts nothing until somebody presses the
// trigger. So the sheet's own contrast, its dialog name and its focus
// behaviour were not in the sweep. This file opens it at 390 wide and audits
// the open state. Light only since 2026-09-24: the site never renders dark.
//
// It is a separate file rather than an addition to a11y.spec.ts on purpose:
// that file carries the PORTABLE canonical marker, so a site-specific
// assertion written into it puts the whole family into drift on the next
// sync-check.
//
// HYDRATION (2026-09-24). The trigger is server-rendered, so it is VISIBLE
// before React has hydrated the island (client:idle), and a click in that gap
// does nothing: the test then waits for a dialog that never opens. That was
// the overnight flake under load. pressMenu() waits for data-menu-ready,
// which MobileNav sets in a mount effect (it is not in the server HTML), so
// the click only lands once the trigger is live. No sleep.
//
// Reduced motion is on for the whole file: the rows animate in from opacity 0
// with `forwards`, and settle()'s `animation:none` freeze would otherwise pin
// a row at its starting opacity and audit a menu no visitor ever sees. Under
// reduce, globals.css puts the rows at their resting state outright.
// =============================================================================

test.use({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' });

/** Wait until the menu island has hydrated, then press its trigger. */
async function pressMenu(page: Page) {
  await page.locator('[data-menu-ready]').waitFor({ state: 'attached' });
  await page.getByRole('button', { name: /^menu$/i }).click();
  await expect(page.getByRole('dialog')).toBeVisible();
}

async function openMenu(page: Page, path = '/') {
  await page.goto(path, { waitUntil: 'domcontentloaded' });
  await pressMenu(page);
  await settle(page);
}

test('the open mobile menu has no axe violations', async ({ page }) => {
  await openMenu(page);

  const results = await new AxeBuilder({ page }).analyze();
  expect(
    results.violations,
    results.violations
      .map((v) => {
        const targets = v.nodes.map((n) => n.target.join(' ')).join(', ');
        return `[${v.impact ?? 'unknown'}] ${v.id}: ${v.help}\n    selectors: ${targets}`;
      })
      .join('\n'),
  ).toEqual([]);
});

test('a dropdown group is one list, named by its label and indented under it', async ({ page }) => {
  await openMenu(page);
  const dialog = page.getByRole('dialog');
  // Every group renders as a nested list named by its label (aria-labelledby)
  // with its links inside, so the children read as belonging to the group.
  const groups = dialog.locator('nav[aria-label="Primary mobile"] ul[aria-labelledby]');
  const count = await groups.count();
  test.skip(count === 0, 'the menu has no dropdown group today');
  for (let i = 0; i < count; i++) {
    const group = groups.nth(i);
    const label = dialog.locator(`[id="${await group.getAttribute('aria-labelledby')}"]`);
    await expect(label).toHaveCount(1);
    // Groups fold (2026-09-27): unfold this one before measuring it.
    if ((await label.getAttribute('aria-expanded')) === 'false') await label.click();
    await expect(label).toHaveAttribute('aria-expanded', 'true');
    // The caret is aria-hidden, so the list's name is the label's words alone.
    const name = (await label.evaluate((el) => el.firstChild?.textContent ?? '')).trim();
    await expect(group).toHaveAccessibleName(name);
    const links = group.locator('a');
    expect(await links.count()).toBeGreaterThan(0);
    // Indented: the child links start well to the right of the label.
    const lx = (await label.boundingBox())?.x ?? 0;
    const cx = (await links.first().boundingBox())?.x ?? 0;
    expect(cx - lx).toBeGreaterThanOrEqual(16);
  }
});

// Folding (2026-09-27, Nathan: the menu had grown to about two screens). A
// group starts folded unless the visitor is on one of its pages, its label is
// the button that unfolds it, and Give waits pinned on the bottom edge of the
// screen until its own place in the foot scrolls into view.
test('groups start folded, unfold from their label, and open on the current page', async ({
  page,
}) => {
  await openMenu(page);
  const dialog = page.getByRole('dialog');
  const labels = dialog.locator('nav[aria-label="Primary mobile"] button[aria-expanded]');
  const count = await labels.count();
  test.skip(count === 0, 'the menu has no dropdown group today');
  // The stained glass holds still: unfolding a group makes the sheet taller,
  // and the window used to grow with it (a share of the sheet's height), then
  // scroll with it. Its box on screen, top and height, never changes.
  const windowBox = () =>
    dialog.locator('.menu-window').evaluate((el) => {
      const r = el.getBoundingClientRect();
      return `${Math.round(r.top)}/${Math.round(r.height)}`;
    });
  const restingWindow = await windowBox();
  // On Home no group holds the current page. The phone menu groups (starter card 191) open the
  // first one there (New here, so Visit is one tap away); every other group is folded and its
  // pages are out of the way (and out of the tab order).
  for (let i = 0; i < count; i++) {
    const label = labels.nth(i);
    await expect(label).toHaveAttribute('aria-expanded', i === 0 ? 'true' : 'false');
    const list = dialog.locator(`[id="${await label.getAttribute('aria-controls')}"]`);
    if (i === 0) {
      await expect(list).toBeVisible();
      await label.click();
    }
    await expect(list).toBeHidden();
    await label.click();
    await expect(label).toHaveAttribute('aria-expanded', 'true');
    await expect(list).toBeVisible();
    expect(await windowBox()).toBe(restingWindow);
    await label.click();
    await expect(list).toBeHidden();
  }
  // Nor does it move when the menu scrolls: it is not in the scrolling box.
  for (let i = 0; i < count; i++) await labels.nth(i).click();
  await dialog.locator('.menu-scroll').evaluate((el) => el.scrollTo(0, el.scrollHeight));
  expect(await windowBox()).toBe(restingWindow);
  for (let i = 0; i < count; i++) await labels.nth(i).click();

  // On one of a group's pages, that group opens with the page marked current.
  await labels.first().click();
  const firstPage = dialog
    .locator(`[id="${await labels.first().getAttribute('aria-controls')}"] a`)
    .first();
  const href = (await firstPage.getAttribute('href')) ?? '/';
  await page.keyboard.press('Escape');
  await openMenu(page, href);
  const reopened = page.getByRole('dialog').locator(`a[href="${href}"][aria-current="page"]`);
  await expect(reopened).toBeVisible();
});

test('Give waits on the bottom edge of the screen until it is reached', async ({ page }) => {
  await openMenu(page);
  const dialog = page.getByRole('dialog');
  // Unfold every group so the sheet is at its longest and certainly scrolls.
  const labels = dialog.locator('nav[aria-label="Primary mobile"] button[aria-expanded="false"]');
  while ((await labels.count()) > 0) await labels.first().click();
  const give = dialog.locator('.menu-give a[data-menu-give]');
  await expect(give).toHaveCount(1);
  // Plan a visit shares the pinned foot with Give (2026-12-06, UX Tier 1).
  await expect(dialog.locator('.menu-give a[data-menu-visit]')).toHaveAttribute('href', '/visit/');
  const viewport = page.viewportSize()!;
  const box = (await give.boundingBox())!;
  // On screen at the top of the sheet, sitting on its bottom edge.
  expect(box.y + box.height).toBeLessThanOrEqual(viewport.height);
  expect(box.y + box.height).toBeGreaterThan(viewport.height - 80);
  // Scrolled to the end, it has scrolled on with the foot: above the goals.
  await dialog.locator('.menu-scroll').evaluate((el) => el.scrollTo(0, el.scrollHeight));
  const after = (await give.boundingBox())!;
  const goals = (await dialog.locator('.goals-row').boundingBox())!;
  expect(after.y + after.height).toBeLessThanOrEqual(goals.y);
});

test('Escape closes the menu; the rows carry no numbers; the goals link to Who We Are', async ({
  page,
}) => {
  await openMenu(page);

  // The rows are words only: a menu is not a sequence, so no 01, 02, 03
  // (rollout plan rule 11, 2026-09-24).
  const rows = await page.locator('nav[aria-label="Primary mobile"] li a').allInnerTexts();
  expect(rows.length).toBeGreaterThan(0);
  for (const row of rows) expect(row.trim()).not.toMatch(/^\d/);

  // The four goals at the foot, each to its band on Who We Are.
  const dialog = page.getByRole('dialog');
  const goals = dialog.locator('.goals-row a');
  await expect(goals).toHaveCount(4);
  expect(await goals.evaluateAll((as) => as.map((a) => a.getAttribute('href')))).toEqual([
    '/who-we-are/#worship',
    '/who-we-are/#the-way',
    '/who-we-are/#witness',
    '/who-we-are/#work',
  ]);

  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).toHaveCount(0);
});

test('following a goal from the menu closes the sheet', async ({ page, browserName }) => {
  // Playwright's WebKit on Windows crashes the page when ANY link in the open
  // sheet is followed (the existing Visit row does it too, measured
  // 2026-09-24), so the delegation is proved on Chromium.
  test.skip(
    browserName === 'webkit',
    'WebKit on Windows crashes on any link followed from the sheet',
  );
  await page.goto('/who-we-are/', { waitUntil: 'domcontentloaded' });
  await pressMenu(page);
  await page.getByRole('dialog').locator('.goals-row a[href="/who-we-are/#witness"]').click();
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await expect(page).toHaveURL(/#witness$/);
});

// With motion ON the goal glyphs draw themselves (data-reveal="draw"), but the
// sheet's body mounts after the page's reveal observer has run, so they used
// to stay undrawn: four blank spaces above the goal names (2026-09-24). The
// sheet now draws them as it opens. The file's default is reduced motion,
// where the draw rules do not exist, so this block opts back in.
test.describe('with motion', () => {
  test.use({ reducedMotion: 'no-preference' });

  test('the goal glyphs in the menu finish drawn', async ({ page }) => {
    await page.goto('/', { waitUntil: 'load' });
    await page.locator('[data-menu-ready]').waitFor({ state: 'attached' });
    await page.getByRole('button', { name: /^menu$/i }).click();
    const glyphs = page.locator('[role="dialog"] svg.building-glyph');
    await expect(glyphs).toHaveCount(4);
    for (const g of await glyphs.all()) {
      await expect(g).toHaveClass(/is-drawn/, { timeout: 5000 });
    }
    // Drawn means the strokes show: no dash left on any path.
    const dashed = await glyphs.evaluateAll((svgs) =>
      svgs.flatMap((s) =>
        // A stroke dotted by design (a stroke-dasharray attribute) would be part
        // of the drawing, not a draw left half-done. None of the four carries
        // one since the 2026-09-24 redraw (the basin's dotted pour went with
        // the jug), but the filter stays for the next dotted line.
        Array.from(s.querySelectorAll('path, circle, line, rect'))
          .filter((p) => !p.hasAttribute('stroke-dasharray'))
          .map((p) => getComputedStyle(p).strokeDasharray)
          .filter((d) => d && d !== 'none'),
      ),
    );
    expect(dashed).toEqual([]);
  });
});

// The Hannaford line along the sheet's foot is drawn wider than the sheet on purpose (it bleeds off
// both edges), so the scrolling box has to clip it sideways: without that, a finger can drag the
// whole menu left and right. Checked on the scroll box itself because the PAGE never overflows
// (the dialog is fixed), which is why the reflow sweep missed it.
for (const width of [320, 375, 390]) {
  test(`the open mobile menu does not scroll sideways at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await openMenu(page);
    // scrollWidth counts clipped overflow too, so check the box clips sideways rather than scrolls.
    const overflowX = await page
      .locator('.menu-scroll')
      .evaluate((el) => getComputedStyle(el).overflowX);
    expect(['hidden', 'clip']).toContain(overflowX);
  });
}
