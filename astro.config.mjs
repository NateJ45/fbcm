// @ts-check
import { defineConfig } from 'astro/config';
import { loadEnv } from 'vite';
import { execSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';

import cloudflare from '@astrojs/cloudflare';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import react from '@astrojs/react';
import sanity from '@sanity/astro';

import { readFile, writeFile } from 'node:fs/promises';
import {
  buildRedirectMap,
  fileStyleRedirectLines,
  prependRedirectLines,
} from './src/lib/redirects.ts';
import { finalizeRedirects, withBareRedirectRules } from './src/lib/redirect-final.ts';
import { dropRedirectsOverLivePages } from './src/lib/redirect-guard.ts';
import { leaveOutSpacedRedirects } from './src/lib/redirect-spaces.ts';
import { fixSanityDedupeAlias } from './src/lib/sanity-dedupe-alias.ts';
import { studioConfigModule } from './src/lib/studio-route.ts';

// -----------------------------------------------------------------------------
// Build-time reads from Sanity (redirects + pages kept out of search)
// -----------------------------------------------------------------------------
// Both are FULLY fail-safe. Any problem - no project, no token, Sanity down, bad
// data - returns the empty answer and the build carries on exactly as it did
// before this feature existed. Neither read may ever fail a build.
//
// This runs in the Astro CONFIG, before any integration, so it cannot use
// src/lib/sanity.ts (that module reads import.meta.env, which is not populated
// yet). loadEnv is Vite's own .env reader and is already a dependency of Astro.
//
// It has to be computed BEFORE the Sanity project id below, and that id has to
// fall back to it. Astro/Vite only ever expose .env values through
// import.meta.env for application code; they are never copied onto
// process.env. A real `npm run build` from a shell that hasn't separately
// exported these as OS environment variables therefore saw process.env.
// PUBLIC_SANITY_PROJECT_ID as undefined even with a correct .env, which made
// SANITY_CONFIGURED false and silently zeroed out both queries below - found
// while proving Task 11's redirects actually produce a 301 (they didn't; the
// dataset had 42 redirect documents and the build still emitted none).
const configEnv = loadEnv(process.env.NODE_ENV || 'production', process.cwd(), '');

// The Sanity project id is PUBLIC by design: it ships in every client bundle.
// A fresh clone with no .env still builds; the Studio then shows a project-not-
// found screen until PUBLIC_SANITY_PROJECT_ID is set (see .env.example).
const SANITY_PROJECT_ID =
  process.env.PUBLIC_SANITY_PROJECT_ID ||
  configEnv.PUBLIC_SANITY_PROJECT_ID ||
  'placeholder-project-id';
const SANITY_DATASET =
  process.env.PUBLIC_SANITY_DATASET || configEnv.PUBLIC_SANITY_DATASET || 'production';
const SANITY_API_VERSION =
  process.env.PUBLIC_SANITY_API_VERSION || configEnv.PUBLIC_SANITY_API_VERSION || '2026-05-01';
const SANITY_READ_TOKEN = process.env.SANITY_API_READ_TOKEN || configEnv.SANITY_API_READ_TOKEN;
const SANITY_CONFIGURED =
  SANITY_PROJECT_ID !== 'placeholder-project-id' && SANITY_PROJECT_ID !== 'your-project-id';

/** One GROQ query against the Sanity HTTP API. Returns `fallback` on anything
 *  that is not a clean 200. */
/**
 * @template T
 * @param {string} query GROQ.
 * @param {T} fallback Returned on any non-200 or when Sanity is unconfigured.
 * @returns {Promise<T>}
 */
async function cmsQuery(query, fallback) {
  if (!SANITY_CONFIGURED) return fallback;
  try {
    // CI reads a pinned content snapshot from a local server (PORTS.md card 138,
    // scripts/snapshot.mjs); unset everywhere else, so deploys read the live API.
    const snapshot = (process.env.SANITY_SNAPSHOT_URL ?? '').trim().replace(/[/]+$/, '');
    const url =
      (snapshot || `https://${SANITY_PROJECT_ID}.api.sanity.io`) +
      `/v${SANITY_API_VERSION}/data/query/${SANITY_DATASET}?query=${encodeURIComponent(query)}`;
    const res = await fetch(url, {
      headers:
        SANITY_READ_TOKEN && !snapshot ? { Authorization: `Bearer ${SANITY_READ_TOKEN}` } : {},
    });
    if (!res.ok) return fallback;
    const { result } = await res.json();
    return result ?? fallback;
  } catch {
    return fallback;
  }
}

// Editor-managed redirects. Each published `redirect` document becomes one entry
// in Astro's `redirects` map, which the Cloudflare adapter emits as a real
// 301/302. Most of them are filed automatically when a page's web address
// changes (src/sanity/components/slugRedirect.tsx); the shaping rules live in
// src/lib/redirects.ts so the Studio and the build agree on what a path is.
//
// The live-page guard (src/lib/redirect-guard.ts, starter card 22 addendum): a
// redirect whose OLD address is where a published page lives NOW is dropped,
// because Cloudflare applies redirects before it serves files and it would
// shadow the page. Renaming /staff to /ministers while a launch redirect
// /ministers -> /staff existed looped both ways on 2026-10-19. The address of
// each slugged type is listed here (the same map pathForDoc() in
// src/sanity/urls.ts holds); a new slugged route adds a line.
/** @type {Record<string, (slug: string) => string>} */
const LIVE_PATH_BY_TYPE = {
  page: (slug) => `/${slug}`,
  journalEntry: (slug) => `/post/${slug}`,
};
const redirectRead = await cmsQuery(
  `{
    "redirects": *[_type == "redirect" && defined(from) && defined(to)]{from,to,permanent},
    "live": *[_type in $types && defined(slug.current) && archived != true &&
              !(_id in path("drafts.**"))]{_type, "slug": slug.current}
  }`.replace('$types', JSON.stringify(Object.keys(LIVE_PATH_BY_TYPE))),
  { redirects: [], live: [] },
);
// A space in an address breaks its _redirects line, and Cloudflare then refuses
// the whole deploy (2026-12-19). Such an entry is skipped and named here.
const { usable: usableRedirects, skipped: spacedRedirects } = leaveOutSpacedRedirects(
  Array.isArray(redirectRead?.redirects) ? redirectRead.redirects : [],
);
if (spacedRedirects.length) {
  console.warn(
    `[redirects] skipped ${spacedRedirects.length} redirect(s) with a space in the address: ${spacedRedirects.join(', ')}`,
  );
}
const guarded = dropRedirectsOverLivePages(
  buildRedirectMap(usableRedirects),
  (Array.isArray(redirectRead?.live) ? redirectRead.live : []).map(
    (/** @type {{ _type: string; slug: string }} */ doc) =>
      LIVE_PATH_BY_TYPE[doc._type]?.(doc.slug) ?? null,
  ),
);
if (guarded.dropped.length) {
  console.warn(
    `[redirects] skipped ${guarded.dropped.length} redirect(s) from an address a published page lives at now: ${guarded.dropped.join(', ')}`,
  );
}
// One hop to a 200: slashed destinations, redirect chains collapsed.
const cmsRedirects = finalizeRedirects(guarded.redirects);

// Non-font asset inline ceiling (128 KiB), unchanged since 2026-09-20: margin
// between the then-measured site sheet (124,750 B, since grown, see below)
// and the Studio's lib.<hash>.css (165,056 B).
const SITE_ASSET_INLINE_LIMIT = 131072;
// CSS-only inline ceiling (144 KiB), raised 2026-09-22 for the Ledger and
// photo-shape CSS: the site sheet measured 133,535 B that day, which is over
// SITE_ASSET_INLINE_LIMIT but comfortably under this with margin on both
// sides of it and the Studio's still-unchanged 165,056 B sheet. See the long
// comments on `build.inlineStylesheets` and on `assetsInlineLimit` below.
// Raised again 2026-09-23 to 152 KiB: the Who We Are identity primitives took
// the site sheet to ~140 KB, too close to 144 KiB for the tasks still to come.
// 155648 was ~9.4 KB under the Studio's 165,056 B sheet.
// Brought back down to 144 KiB the same day (2026-09-23), after the dead-CSS
// trim that followed the Who We Are branch's final review left the site sheet
// at 120,810 B: 152 KiB was headroom the branch no longer needed, and 144 KiB
// restores the original margin (17.6 KB below the Studio's 165,056 B sheet,
// 26.6 KB above the 120,810 B site sheet). Re-raise deliberately, the same
// way, if a later change pushes the sheet back up near this ceiling.
const CSS_INLINE_LIMIT = 147456;

// Pages the editor keeps out of search. "Keep this page out of Google"
// (page.hideFromSearch) has to do two things: put a robots tag on the page
// (src/pages/[slug].astro does that) and drop the page from the sitemap, which
// is built here. Archived pages are listed too, belt and braces - they are never
// built, so no URL of theirs can reach the sitemap anyway.
const hiddenPagePaths = new Set(
  (
    await cmsQuery(
      '*[_type == "page" && defined(slug.current) && (hideFromSearch == true || archived == true)].slug.current',
      [],
    )
  )
    .filter((/** @type {unknown} */ slug) => typeof slug === 'string' && slug)
    .map((/** @type {string} */ slug) => `/${slug}`),
);

// The commit this build came from, for /build-info.json (Studio kit, PORTS.md
// card 106). Read HERE, in Node, because the route prerenders inside workerd,
// where process.env.GITHUB_SHA is not visible (the deployed file said
// "commit": null). GitHub Actions sets GITHUB_SHA; a local build asks git; no
// git (a tarball) gives null. Handed to the route as a Vite define below.
const BUILD_COMMIT = (() => {
  const sha = process.env.GITHUB_SHA || process.env.WORKERS_CI_COMMIT_SHA;
  if (sha) return sha.slice(0, 7);
  try {
    return execSync('git rev-parse --short=7 HEAD', { stdio: ['ignore', 'pipe', 'ignore'] })
      .toString()
      .trim();
  } catch {
    return null;
  }
})();

// https://astro.build/config
// FILE-STYLE REDIRECT SOURCES (PORTS.md card 160). trailingSlash 'always' makes
// Astro write "/index.htm" into _redirects as "/index.htm/", and the host only
// adds a trailing slash to extensionless paths, so the old address 404s. After
// the build (the adapter appends its rules to _redirects in the same hook) this
// puts an exact, slashless line for every such source at the top of the file.
// Covers launch redirects and editor redirects alike, since it reads the final
// map. The arithmetic and its tests are in src/lib/redirects.ts.
/** @returns {import('astro').AstroIntegration} */
function fileStyleRedirects() {
  /** @type {import('astro').AstroConfig | undefined} */
  let resolved;
  return {
    name: 'file-style-redirects',
    hooks: {
      'astro:config:done': ({ config }) => {
        resolved = config;
      },
      'astro:build:done': async ({ logger }) => {
        if (!resolved) return;
        const lines = fileStyleRedirectLines(resolved.redirects ?? {});
        if (lines.length === 0) return;
        const file = new URL('./_redirects', resolved.build.client);
        const existing = await readFile(file, 'utf8').catch(() => '');
        await writeFile(file, prependRedirectLines(existing, lines));
        logger.info(`added ${lines.length} slashless rule(s) for file-style sources`);
      },
    },
  };
}

export default defineConfig({
  site: 'https://www.fbcmuncie.org',
  output: 'static',
  // Every page lives at /about/ (canonicals and the sitemap say so), and
  // Cloudflare 307s the slashless form. Internal links go through
  // withTrailingSlash() in src/lib/href.ts (PORTS.md card 89).
  trailingSlash: 'always',
  // 2026-08-28: no sessions anywhere in this template (there is no gated area
  // or login), so opt out. Left on, @astrojs/cloudflare v14 auto-declares a
  // "SESSION" KV binding in the generated dist/server/wrangler.json, and a KV
  // binding with no namespace id fails the deploy. A fork that adds a login
  // turns this back on and creates the namespace deliberately.
  session: false,
  build: {
    // Inline the page stylesheet into the document instead of linking it.
    //
    // Measured 2026-09-20 (plan 2c task 6). Astro's default is 'auto', which
    // inlines only stylesheets under about 4KB, so every page linked a single
    // 125KB (24KB over the wire) /_astro/BaseLayout.<hash>.css. On Lighthouse's
    // mobile throttle that link is a second network round trip before the first
    // paint: `render-blocking-resources` named that one file on all six audited
    // pages and costed it at 453 to 465ms, and because the whole gap between
    // FCP and LCP was only half a second, the same 455ms sat in front of the
    // largest paint too. TBT was already 0ms and CLS at most 0.034, so this was
    // the only real lever.
    //
    // The trade is real and deliberate: the stylesheet is no longer a separate
    // cacheable file, so every page carries its own copy (about 22KB gzipped)
    // and a reader moving between pages re-downloads it. First paint on a cold
    // mobile visit is the number this site is judged on, and almost every
    // visitor arrives cold from search.
    //
    // 2026-09-20 correction (plan 2c task 7 step 0, "C2"): 'always' inlines
    // EVERY page's stylesheet, and the embedded Sanity Studio at /studio has
    // its own, much larger, stylesheet -- @sanity/ui's styled-components
    // output plus the plugin CSS. 'always' inlined that one too, bloating
    // every /studio response with CSS no visitor-facing page needed. Switched
    // to 'auto', which inlines a stylesheet only when it is at or under
    // `vite.build.assetsInlineLimit` (see below). Measured in a same-day build
    // with this set to 'never': the site's BaseLayout sheet is 124,750 bytes
    // raw and the Studio's largest (lib.<hash>.css, the @sanity/ui bundle) is
    // 165,056 bytes. 131072 bytes (128 KiB) sits between them with margin on
    // both sides, so 'auto' now inlines the site sheet and leaves the Studio's
    // linked. Re-measure both files after any Tailwind or Sanity UI upgrade
    // that could move either size past 131072.
    //
    // 2026-09-22 (feat/richtext-ledger-photo-shapes, Ledger + photo-shape CSS):
    // the Ledger `.rt-*` and photo `.ph-*` styles pushed the site sheet to
    // 133,535 bytes, past the 131072 limit above, so every page started
    // linking a render-blocking stylesheet again instead of inlining it.
    // Raised the CSS-only ceiling to CSS_INLINE_LIMIT (see below) with margin
    // on both sides of the 133,535-byte site sheet and the still-unchanged
    // 165,056-byte Studio sheet (lib.<hash>.css). Every other non-font asset
    // stays under the original 131072 (SITE_ASSET_INLINE_LIMIT below);
    // widening the CSS ceiling must not also widen it for other assets, or
    // the font-bundling regression from the 2026-09-20 note above returns.
    // 2026-09-23: the Who We Are identity primitives took the site sheet to
    // ~140 KB, so CSS_INLINE_LIMIT moved to 152 KiB, still under the Studio.
    // Brought back to 144 KiB the same day once the dead-CSS trim left the
    // site sheet at 120,810 B (see CSS_INLINE_LIMIT above).
    inlineStylesheets: 'auto',
  },
  // `imageService: 'compile'` tells @astrojs/cloudflare to process images
  // with Sharp at build time and ship plain static files — no Cloudflare
  // Images runtime, no per-transform fees, no Workers binding required.
  // The adapter's default would otherwise wire up the IMAGES binding which
  // is meant for SSR sites that want on-demand transforms (we don't).
  adapter: cloudflare({ imageService: 'compile' }),
  // Old address -> new address forwards, managed by the editor in the Studio and
  // read at build time above. The Cloudflare adapter turns these into real
  // 301/302s. A repo that also needs hand-written launch redirects puts them
  // BEFORE the spread, so an editor entry can correct one without a code change.
  redirects: { ...cmsRedirects },
  integrations: [
    mdx(),
    // Embedded Sanity Studio at /studio (added 2026-08-28). This is the ONE
    // studio: it rebuilds with every deploy, so it can never drift stale the
    // way a hosted *.sanity.studio deploy does. The config it loads is the
    // repo-root sanity.config.ts.
    //
    // NO studioBasePath (PORTS.md card 120): the site owns the /studio page
    // (src/pages/studio/index.astro: its title, icons and a branded splash).
    // Setting studioBasePath would also inject Sanity's own page at /studio.
    // studioConfigModule() in vite.plugins below serves the Studio its config
    // instead, exactly as the integration did (hash history, basePath "/").
    sanity({
      projectId: SANITY_PROJECT_ID,
      dataset: SANITY_DATASET,
      useCdn: false,
    }),
    sitemap({
      // /studio and /preview are Studio plumbing (SSR, noindex). The sitemap
      // only walks prerendered routes so they are mostly excluded already, but
      // the filter makes it explicit and future-proof.
      //
      // A custom page whose editor ticked "Keep this page out of Google" (or
      // that is archived) drops out here too. `page` is a full URL, so compare
      // on the pathname with the trailing slash Astro's directory format adds.
      filter: (page) => {
        // /styleguide is a real built route so Playwright can load it out of
        // dist/client, but it is the design-system wall, not a page for
        // visitors, and it is noindex. Keep it out of the sitemap too.
        if (
          page.includes('/404') ||
          page.includes('/studio') ||
          page.includes('/preview') ||
          page.includes('/styleguide')
        )
          return false;
        try {
          const path = new URL(page).pathname.replace(/\/+$/, '');
          return !hiddenPagePaths.has(path);
        } catch {
          return true;
        }
      },
    }),
    react(),
    fileStyleRedirects(),
    // Runs last: adds the bare form of every _redirects rule the Cloudflare
    // adapter wrote, so an old address without the slash is one 301 (see
    // withBareRedirectRules in src/lib/redirect-final.ts).
    {
      name: 'bare-redirect-rules',
      hooks: {
        'astro:build:done': async ({ dir }) => {
          const file = new URL('./_redirects', dir);
          try {
            const before = readFileSync(file, 'utf8');
            const after = withBareRedirectRules(before);
            if (after !== before) writeFileSync(file, after);
          } catch {
            // no _redirects file: nothing to add
          }
        },
      },
    },
  ],
  vite: {
    // Read by src/pages/build-info.json.ts (see BUILD_COMMIT above).
    define: { __NCS_BUILD_COMMIT__: JSON.stringify(BUILD_COMMIT) },
    // fixSanityDedupeAlias() repairs @sanity/astro's dev-only alias, which is
    // broken on Windows (it points `sanity` at a package.json FILE, so `astro
    // dev` dies with MISSING_EXPORT). It does nothing in `astro build` and on
    // macOS/Linux. Do not delete it, and do not "fix" this with
    // SANITY_ASTRO_DISABLE_MODULE_DEDUPE=1 (the Studio then fails to hydrate).
    // Full story: src/lib/sanity-dedupe-alias.ts and PORTS.md card 60.
    // studioConfigModule(): the `sanity:studio` module for /studio (see above).
    plugins: [tailwindcss(), fixSanityDedupeAlias(), studioConfigModule()],
    build: {
      // Drives Astro's `build.inlineStylesheets: 'auto'` above: a compiled
      // stylesheet is inlined only when its raw size is at or under this
      // limit, and it is also Vite's general asset-inlining threshold (any
      // imported asset under the limit becomes a base64 data URI instead of
      // a linked file). A plain number bit both jobs at once here: raising
      // it enough to inline the 124,750-byte site sheet (BaseLayout.css)
      // also let Vite base64-inline the @font-face url() references that
      // sheet pulls in from @fontsource, since the largest font
      // (inter-latin-ext-wght-normal.woff2) is only 85,068 bytes. That
      // ballooned the "inlined" sheet to 671,042 bytes -- past the very
      // limit meant to admit it -- so Astro's auto check then correctly
      // decided NOT to inline it, and the page shipped a linked stylesheet
      // six times its original size. Caught by re-checking
      // `find dist/client/_astro -name "*.woff2"` after the first attempt,
      // which came back empty (the fonts had disappeared into the CSS).
      //
      // Fixed by making this a function instead of a number: Astro and Vite
      // both accept `(filePath, content) => boolean`. Font files are always
      // kept external regardless of size (so @font-face URLs stay real,
      // cacheable requests). Everything else non-CSS stays under
      // SITE_ASSET_INLINE_LIMIT (131072 bytes / 128 KiB), the original limit
      // chosen with margin between the then-measured site sheet (124,750
      // bytes) and the Studio's largest sheet, lib.<hash>.css (165,056
      // bytes, the @sanity/ui bundle).
      //
      // 2026-09-22: `.css` files get their own, higher ceiling,
      // CSS_INLINE_LIMIT (147456 bytes / 144 KiB then; 155648 / 152 KiB from
      // 2026-09-23, when the Who We Are identity primitives took the site
      // sheet to ~140 KB; back to 147456 / 144 KiB later the same day once
      // the dead-CSS trim left the site sheet at 120,810 B), because this
      // branch's Ledger and photo-shape CSS grew the site sheet to 133,535
      // bytes, past SITE_ASSET_INLINE_LIMIT. 147456 sits with margin above
      // the 120,810-byte site sheet and below the Studio's still-165,056-byte
      // sheet. Every OTHER non-font asset type deliberately stays on the
      // narrower SITE_ASSET_INLINE_LIMIT -- widening it for everything
      // would reopen the font-bundling regression described above, where a
      // wide-enough ceiling let Vite base64-inline @font-face url()
      // references into the "inlined" stylesheet. Re-verify both stylesheet
      // sizes after any Tailwind or Sanity UI upgrade, or any further
      // section CSS growth, that could move either one past its ceiling,
      // and re-run the woff2 check (`find dist/client/_astro -name
      // "*.woff2"`) after any change here.
      assetsInlineLimit: (filePath, content) => {
        if (/\.(woff2?|ttf|otf|eot)$/i.test(filePath)) return false;
        // The flow layer's loader (starter card 192) stays a file of its own: the PORTABLE
        // tests/flow-motion.spec.ts proves "the script fails to load, nothing stays hidden" by
        // blocking it by name, which a data: URL would slip past.
        if (/FlowMotion/.test(filePath)) return false;
        if (/\.css$/i.test(filePath)) return content.length < CSS_INLINE_LIMIT;
        return content.length < SITE_ASSET_INLINE_LIMIT;
      },
    },
    // @sanity/ui ships an ESM build that Vite's dependency pre-bundler
    // mis-scans on this stack (MISSING_EXPORT errors for styled-components).
    // Excluding it from pre-bundling matches presacademy's working config; it
    // is still bundled correctly by `astro build`.
    //
    // Deliberately NO custom chunking here. An `advancedChunks` group forcing
    // styled-components + @sanity/ui into one chunk was tried in presacademy on
    // 2026-08-26 (chasing a theming crash) and made things worse: merging those
    // modules changes evaluation order and broke @sanity/ui's theme init,
    // surfacing as "TypeError: Cannot read properties of undefined (reading
    // 'v2')" from inside styled-components' generateAndInjectStyles. Leave the
    // bundler's default chunking alone.
    //
    // `react/compiler-runtime` has to be INCLUDED because of that exclusion
    // (Sanity phase 2, PORTS.md card 103). @sanity/ui 4 is compiled with the
    // React Compiler and imports React's own CommonJS `react/compiler-runtime`.
    // An excluded package's imports are served raw, so without this the dev
    // Studio fails to hydrate with "react/compiler-runtime.js does not provide
    // an export named 'c'". @sanity/astro only includes the older
    // `react-compiler-runtime` package. Dev only; `astro build` is unaffected.
    optimizeDeps: {
      exclude: ['@sanity/ui', 'styled-components'],
      include: ['react/compiler-runtime'],
    },
    // -----------------------------------------------------------------------
    // ONE module instance per package
    // -----------------------------------------------------------------------
    // The studio now lives in this package (the nested studio/ package was
    // folded in 2026-08-28), so there is only one node_modules tree and this is
    // belt-and-braces rather than the load-bearing fix it was in presacademy.
    // Keep it anyway: it is cheap, and it also protects against a fork adding a
    // second resolution root. Two instances of styled-components means two
    // React contexts, and the ThemeProvider mounted by one is invisible to
    // useTheme in the other, which kills the signed-in Studio while leaving the
    // login screen (core code only) working.
    //
    // @sanity/icons is deliberately NOT here: sanity core wants v5 while
    // @sanity/ui v3 wants v3.8, and icons are stateless SVG components with no
    // React context, so two instances are harmless. Deduping them broke the
    // build (CogIcon is gone in v5).
    //
    // Verify after any Sanity dependency work:
    //   grep -l "errors.md#" dist/client/_astro/*.js   # must list ONE file
    resolve: {
      dedupe: [
        'react',
        'react-dom',
        'react-is',
        'styled-components',
        '@sanity/ui',
        '@sanity/client',
        'sanity',
        'rxjs',
      ],
    },
  },
  // NOTE: A previous attempt at `security.csp` shipped a hash-based CSP
  // meta tag. It got past Lighthouse's csp-xss check on paper, but Astro
  // missed at least one runtime-generated inline script (probably from
  // ClientRouter view-transitions) and one inline style, which the browser
  // then blocked — breaking theme bootstrap and various islands. The
  // current `public/_headers` carries a `frame-ancestors` CSP for the
  // Sanity iframe-pane preview, which is enough for the actual security
  // surface. Re-enabling a full CSP needs an audit of every inline script
  // (incl. ClientRouter's runtime scripts), or a switch to a nonce-based
  // SSR strategy. Not worth chasing for the cookie/csp-xss informational
  // warnings — our Lighthouse runs already score Best Practices 100.
});
