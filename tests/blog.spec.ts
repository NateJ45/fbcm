// scaffold-file: journal
import { test, expect, type Page } from './fixtures';

// /blog as a plain register (2026-09-24, feat/blog-flat). Nathan took
// "Worth coming back for" off /blog page 1, so page 1 is the register alone:
// the newest posts first, each once, the same count as every later page. The
// register's rows are title, label and date (Register.astro, 2026-12-06); the
// home band and a post's More from this series still draw PostRow's pictures.

async function rowPosts(page: Page) {
  return page.locator('ol.rows > li').evaluateAll((lis) =>
    lis.map((li) => ({
      href: li.querySelector('[data-vt-title] a')?.getAttribute('href') ?? '',
      datetime: li.querySelector('time')?.getAttribute('datetime') ?? '',
    })),
  );
}

test('/blog page 1 lists the posts newest first, each once, with no Worth band', async ({
  page,
}) => {
  await page.goto('/blog', { waitUntil: 'domcontentloaded' });
  await expect(page.getByRole('heading', { name: /worth coming back for/i })).toHaveCount(0);

  const posts = await rowPosts(page);
  // PER_PAGE in src/lib/blog-derive.ts: page 1 holds as many as every page.
  expect(posts.length).toBe(12);
  expect(posts.every((p) => p.href.startsWith('/post/') && p.datetime)).toBe(true);

  // Newest first (dates never rise down the page).
  const days = posts.map((p) => p.datetime);
  expect(days).toEqual([...days].sort().reverse());

  // No post twice, anywhere in the page's rows.
  const hrefs = await page
    .locator('[data-vt-title] a')
    .evaluateAll((as) => as.map((a) => a.getAttribute('href')));
  expect(new Set(hrefs).size).toBe(hrefs.length);

  // Page 2 carries on where page 1 stops.
  await page.goto('/blog/page/2', { waitUntil: 'domcontentloaded' });
  const next = await rowPosts(page);
  expect(next.length).toBe(12);
  expect(next[0].datetime <= days[days.length - 1]).toBe(true);
  expect(next.some((p) => hrefs.includes(p.href))).toBe(false);
});

// The register's rows (2026-12-06, ux/batch-b): a hairline-divided grid of title,
// a small uppercase label (the passage, or the category) and the date. No picture
// and no excerpt: the register is a list to scan.
for (const route of ['/blog', '/blog/category/sermon-preview', '/blog/tag/advent']) {
  test(`${route} draws title, label and date on hairline rows`, async ({ page }) => {
    await page.goto(route, { waitUntil: 'domcontentloaded' });
    const rows = page.locator('ol.rows > li.rr');
    expect(await rows.count()).toBeGreaterThan(0);
    await expect(page.locator('ol.rows figure, ol.rows [data-arch]')).toHaveCount(0);
    const first = rows.first();
    await expect(first.locator('[data-vt-title] a')).toHaveAttribute('href', /^\/post\//);
    await expect(first.locator('time')).toHaveAttribute('datetime', /^\d{4}-\d{2}-\d{2}$/);
    // Desktop: the date sits to the right of the title; phone: under it.
    await page.setViewportSize({ width: 1280, height: 900 });
    const wide = await first.evaluate((li) => ({
      t: li.querySelector('.rr-t')!.getBoundingClientRect(),
      d: li.querySelector('.rr-d')!.getBoundingClientRect(),
    }));
    expect(wide.d.left).toBeGreaterThanOrEqual(wide.t.right - 1);
    await page.setViewportSize({ width: 375, height: 800 });
    const narrow = await first.evaluate((li) => ({
      t: li.querySelector('.rr-t')!.getBoundingClientRect(),
      d: li.querySelector('.rr-d')!.getBoundingClientRect(),
    }));
    expect(narrow.d.top).toBeGreaterThanOrEqual(narrow.t.bottom - 1);
  });
}

// Plain everywhere since 2026-09-24 (Nathan chose one look across the site):
// home's Church Blog band and a post's More from this series draw the same
// plain pictures as the register.
for (const route of ['/', '/post/a-light-wardrobe']) {
  test(`${route} draws its blog rows as plain pictures, not arches`, async ({ page }) => {
    await page.goto(route, { waitUntil: 'domcontentloaded' });
    const rows = page.locator('li:has([data-vt-title])');
    expect(await rows.count()).toBeGreaterThan(0);
    expect(await rows.locator('[data-arch]').count()).toBe(0);
    expect(await rows.locator('figure').count()).toBe(await rows.count());
  });
}
