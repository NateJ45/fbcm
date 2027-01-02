// scaffold-file: journal
import { test, expect, type Page } from './fixtures';
import AxeBuilder from '@axe-core/playwright';
import { settle } from './helpers';

// =============================================================================
// Hearing a sermon: /sermons/ and the player on a sermon's page (2027-01-02)
// =============================================================================
// The build this suite runs against sets PODCAST_FIXTURE=1 (playwright.config.ts),
// so the episodes are the 70 in tests/fixtures/podcast-episodes.json. Every
// recording is answered here with forty minutes of silence, in the ranges the
// browser asks for, so nothing is downloaded and seeking works.
// NOT PORTABLE: the page is this site's.
// =============================================================================

const POST = '/post/our-advocate/';
const MINUTES = 40;
/** One byte a sample. Chrome refuses a recording under 3,000 samples a second. */
const RATE = 4000;
/** The most one answer carries; the browser asks again for the rest. */
const CHUNK = 100 * RATE;

const wav = (() => {
  const size = MINUTES * 60 * RATE;
  const b = Buffer.alloc(44 + size, 128);
  b.write('RIFF', 0);
  b.writeUInt32LE(36 + size, 4);
  b.write('WAVEfmt ', 8);
  b.writeUInt32LE(16, 16);
  b.writeUInt16LE(1, 20);
  b.writeUInt16LE(1, 22);
  b.writeUInt32LE(RATE, 24);
  b.writeUInt32LE(RATE, 28);
  b.writeUInt16LE(1, 32);
  b.writeUInt16LE(8, 34);
  b.write('data', 36);
  b.writeUInt32LE(size, 40);
  return b;
})();

/** Answer every recording; returns the addresses that were asked for. */
async function recordings(page: Page, mode: 'ok' | 'fail' | 'breaks' = 'ok'): Promise<string[]> {
  const seen: string[] = [];
  await page.route('**/files/*.mp3', (route) => {
    seen.push(route.request().url());
    if (mode === 'fail') return route.fulfill({ status: 404, body: '' });
    const range = /bytes=(\d+)-(\d*)/.exec(route.request().headers().range ?? '');
    const from = Number(range?.[1] ?? 0);
    // 'breaks': the last ten minutes are refused. Chrome reads about thirteen
    // ahead, so nothing fails until the test jumps to the end. (A dropped
    // connection is no use here: Chrome keeps trying that one by itself.)
    if (mode === 'breaks' && from > 30 * 60 * RATE) return route.fulfill({ status: 404, body: '' });
    const to = Math.min(Number(range?.[2] || wav.length - 1), wav.length - 1, from + CHUNK - 1);
    return route.fulfill({
      status: range ? 206 : 200,
      headers: {
        'content-type': 'audio/wav',
        'accept-ranges': 'bytes',
        ...(range ? { 'content-range': `bytes ${from}-${to}/${wav.length}` } : {}),
      },
      body: wav.subarray(from, to + 1),
    });
  });
  return seen;
}

const row = (page: Page, name: string) =>
  page.locator('[data-sermon-row]').filter({ has: page.getByRole('button', { name }) });
const strip = (page: Page) => page.getByRole('region', { name: 'Now playing' });

test.describe('/sermons/', () => {
  test('lists every sermon by year and downloads none of them', async ({ page }) => {
    const seen = await recordings(page);
    await page.goto('/sermons/');
    await expect(page.locator('[data-sermon-row]')).toHaveCount(70);
    await expect(page.locator('[data-year] h2')).toHaveText(['2026', '2025', '2024']);
    // The newest is ready at the top.
    await expect(page.getByRole('button', { name: 'Play Come To Jesus: On Gossip' })).toHaveCount(
      2,
    );
    // The old podcast's date and series come off; the sermon's own name stays.
    await expect(row(page, 'Play Punctuation')).toHaveCount(1);
    await expect(
      page.locator('[data-sermon-row] h3').filter({ hasText: /\d\d\/\d\d/ }),
    ).toHaveCount(0);
    await expect(strip(page)).toBeHidden();
    expect(seen).toEqual([]);
  });

  test('a row plays, the strip follows it, and the two never disagree', async ({ page }) => {
    await recordings(page);
    await page.goto('/sermons/');
    const r = row(page, 'Punctuation');
    await r.getByRole('button').click();
    await expect(strip(page)).toBeVisible();
    await expect(strip(page)).toContainText('Punctuation');
    await expect(r.getByRole('button')).toHaveAccessibleName(/^Pause Punctuation/);

    await strip(page).getByRole('button', { name: 'Forward 30 seconds' }).click();
    await expect(strip(page)).toContainText(/0:3\d of/);
    await strip(page).getByRole('button', { name: 'Pause Punctuation' }).click();
    await expect(r.getByRole('button')).toHaveAccessibleName(/^Play Punctuation/);
    await expect(r.locator('[data-left]')).toHaveText(/min left/);

    // Another row takes over: one sermon at a time.
    await row(page, 'Faithfulness').getByRole('button').click();
    await expect(strip(page)).toContainText('Faithfulness');
    await strip(page).getByRole('button', { name: 'Close the player' }).click();
    await expect(strip(page)).toBeHidden();
    await expect(row(page, 'Faithfulness').getByRole('button')).toBeFocused();
  });

  test('preachers and search narrow the list, and the address keeps the choice', async ({
    page,
  }) => {
    await page.goto('/sermons/');
    const shown = page.locator('[data-sermon-row]:not([hidden])');
    const count = page.locator('[data-count]');
    await page.getByRole('button', { name: /^Guest preachers/ }).click();
    const guests = await shown.count();
    expect(guests).toBeGreaterThan(0);
    expect(guests).toBeLessThan(20);
    await expect(count).toHaveText(`${guests} of 70 sermons`);

    await page.getByRole('button', { name: /^Everyone/ }).click();
    // The series is only in the podcast's own title, and is still found.
    await page.getByLabel('Search sermons').fill('sermon on the mount');
    await expect(row(page, 'Mountaintop Manifesto')).toBeVisible();
    await expect(row(page, 'Punctuation')).toBeHidden();
    await expect(page).toHaveURL(/q=sermon\+on\+the\+mount/);
    await page.reload();
    await expect(row(page, 'Punctuation')).toBeHidden();

    await page.getByLabel('Search sermons').fill('zzz');
    await expect(page.getByText('No sermon matches “zzz”.')).toBeVisible();
    await page.getByRole('button', { name: 'Show every sermon' }).click();
    await expect(shown).toHaveCount(70);
  });

  test('a link from a podcast app lands on its row', async ({ page }) => {
    await page.goto('/sermons/#podcast-2026-09-20');
    await expect(page.locator('#podcast-2026-09-20')).toBeInViewport();
  });

  test('a recording that does not load says so, and can be tried again', async ({ page }) => {
    await recordings(page, 'fail');
    await page.goto('/sermons/');
    await page.locator('[data-player] [data-toggle]').click();
    await expect(page.getByRole('alert')).toContainText('The recording did not load.');
    await page.unroute('**/files/*.mp3');
    await recordings(page);
    await page.locator('[data-player] [data-toggle]').click();
    await expect(page.getByRole('alert')).toBeEmpty();
    await expect(page.locator('[data-player] [data-toggle]')).toHaveAccessibleName(/^Pause/);
  });

  // The browser does not call a recording that broke "paused", so the button once
  // stayed on Pause under a line that said to press Play.
  test('a recording that breaks partway goes back to Play', async ({ page }) => {
    await recordings(page, 'breaks');
    await page.goto('/sermons/');
    const button = page.locator('[data-player] [data-toggle]');
    await button.click();
    await expect(button).toHaveAccessibleName(/^Pause/);
    const range = page.locator('[data-player] .sp-range');
    await range.focus();
    await range.press('End');
    await expect(page.getByRole('alert')).toContainText('The recording did not load.');
    await expect(button).toHaveAccessibleName(/^Play/);
    await page.unroute('**/files/*.mp3');
    await recordings(page);
    await button.click();
    await expect(page.getByRole('alert')).toBeEmpty();
    await expect(button).toHaveAccessibleName(/^Pause/);
  });

  test('no axe violations with the strip up', async ({ page }) => {
    await recordings(page);
    await page.goto('/sermons/');
    await row(page, 'Punctuation').getByRole('button').click();
    await expect(strip(page)).toBeVisible();
    await settle(page);
    const results = await new AxeBuilder({ page }).analyze();
    expect(results.violations.map((v) => `${v.id}: ${v.nodes[0]?.target}`)).toEqual([]);
  });
});

test.describe('The player on a sermon’s page', () => {
  test('sits under the title, and your place is kept until you start over', async ({ page }) => {
    const seen = await recordings(page);
    await page.goto(POST);
    const hear = page.getByRole('region', { name: /Hear the sermon/ });
    await expect(hear).toBeVisible();
    expect(seen).toEqual([]);

    await hear.getByRole('button', { name: 'Play Our Advocate' }).click();
    await expect(hear.getByRole('button', { name: 'Pause Our Advocate' })).toBeVisible();
    await hear.getByRole('button', { name: 'Forward 30 seconds' }).click();
    await hear.getByRole('button', { name: 'Forward 30 seconds' }).click();
    await expect(hear.locator('[data-now]')).toHaveText(/1:0\d/);

    // Leaving the page stops it; coming back finds the place.
    await hear.getByRole('link', { name: 'All sermons' }).click();
    await expect(page).toHaveURL(/\/sermons\/$/);
    await expect(row(page, 'Our Advocate').locator('[data-left]')).toHaveText(/min left/);
    await expect(row(page, 'Our Advocate').getByRole('button')).toHaveAccessibleName(/^Play/);
    await page.goto(POST);
    await expect(hear.locator('[data-now]')).toHaveText(/1:0\d/);
    await hear.getByRole('button', { name: 'Start over' }).click();
    await expect(hear.locator('[data-now]')).toHaveText('0:00');
    await expect(hear.getByRole('button', { name: 'Play Our Advocate' })).toBeFocused();
  });

  test('without JavaScript the browser’s own player is there', async ({ browser }) => {
    const context = await browser.newContext({ javaScriptEnabled: false });
    const page = await context.newPage();
    await page.goto(POST);
    await expect(page.locator('#hear audio[controls]')).toBeVisible();
    await expect(page.locator('#hear [data-player]')).toBeHidden();
    await context.close();
  });
});
