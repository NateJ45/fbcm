# NCS Astro + Sanity Starter — Operations Playbook

Tactical reference for common tasks. `CLAUDE.md` is the architecture and design reference; this file is the "how do I actually do X" guide.

If you are a future Claude session and you can only read one doc, read `CLAUDE.md`. This file is the second one to open when you need to do something specific (deploy, patch, audit, regenerate).

---

## Reskin (apply a new brand identity)

The primary path for adapting this starter to a new client is the `/reskin` skill. It interviews you for brand inputs, writes `brand/brand.config.json`, runs `npm run apply-brand`, checks contrast, and screenshots the result.

**Quick start with the skill:**

1. Open a Claude session in this repo and type `/reskin`.
2. The skill interviews you for business name, domain, tagline, palette, and fonts.
3. It fills `brand/brand.config.json` and runs `npm run apply-brand`.

**Font packages first.** `apply-brand` cannot install font packages. If you are changing fonts, install the `@fontsource` packages before running `apply-brand` or the build will fail:

```bash
npm install @fontsource/your-display-font @fontsource-variable/your-body-font
```

**Manual path (no skill session):**

1. Edit `brand/brand.config.json` with your brand values.
2. Install any new font packages (see above).
3. Run `npm run apply-brand` — deterministically rewrites `globals.css` tokens, `src/data/site.ts`, Studio theme props, and OG generator inputs, then regenerates `public/og-default.png`.
4. Run `npm run build` to verify nothing broke.

The shipped `brand/brand.config.json` encodes the neutral starter defaults, so `npm run apply-brand` on a fresh clone is a no-op. The OG image is non-deterministic (node-canvas rendering) and re-running produces a visually identical but byte-different file.

Full reference for the brand config shape, what `apply-brand` rewrites, and the `/reskin` skill's 8-step flow: `docs/brand/brand-system.md`.

---

## Enabling a module

Modules live under `modules/<name>/` and are off by default. Enabling one is a copy-and-register operation:

1. **Copy the module folder into the core dirs:**
   - `modules/<name>/studio/*` into `src/sanity/schemaTypes/` (schema files)
   - `modules/<name>/src/pages/*` into `src/pages/` (route files)
   - `modules/<name>/src/components/*` into `src/components/` (components)
   - The co-located query file `modules/<name>/src/lib/<name>Queries.ts` into `src/lib/` (GROQ queries). Nine of the ten modules ship a query file here. The `newsletter` module is the exception: it has no dedicated route or query file and is enabled by reading its `README.md` and embedding the component directly.

2. **Register the schema** in `src/sanity/schemaTypes/index.ts` and add the type to `src/sanity/structure.ts`.

3. **Wire navigation** — add the route to `Header.astro`'s `NAV_ITEMS` and to the footer links.

4. **Flip the visibility toggle** in Sanity Studio → Site Settings → Section visibility to enable the module's sections on the live site.

The co-located query file pattern means no hand-pasting of query functions into core `queries.ts`. Per-module guides are in `docs/modules/`.

After enabling, run `npm run typegen`, then rebuild. The Studio is embedded at `/studio` and ships with the site build, so there is no separate Studio deploy.

---

## Editing page content (section-driven pages)

The four core pages (home, about, services, process) and any custom `page` document render from a `pageBuilder` array in Sanity Studio. Editors add, reorder, and remove blocks without touching code.

**On a fresh clone with no Sanity project configured:** the site renders from code-defined defaults in `src/data/defaultSections.ts`. These defaults look like a real site, not blank pages.

**Once a Sanity project is connected:** seed the pages with `npm run seed`, then edit sections in Studio → the relevant page singleton → the "Sections" tab.

**Available block types:** the eleven general blocks (heroSection, richTextSection, imageTextSection, gallerySection, quoteSection, statSection, ctaBandSection, videoSection, spacerSection, logoStripSection, embedSection) plus the page-specific rich blocks (founderSection, servicesGridSection, testimonialsSection, processSection, faqSection, teamSection on Home; storySection, valuesSection, faqSection, teamSection on About; servicesGridSection, serviceAreaSection, guaranteeSection, faqSection on Services; processSection, faqSection on Process).

Blocks carry no background color field. `SectionRenderer` owns the alternating surface cadence automatically.

---

## Schema-change procedure

Any change to `src/sanity/schemaTypes/` must follow this sequence before committing:

1. Edit the schema file in `src/sanity/schemaTypes/`.
2. Run the gate. `npm run check` is the fast half (`astro check` + eslint) and
   `npm run check:full` is typegen, the build (which includes the embedded Studio) and
   the 432 unit tests. Add `npm run format:check`, `npm run check:links` and `npm test`
   (the Playwright suites: smoke, axe light, axe on the WCAG 2.2 AA tag list at 390px, focus-not-obscured, reflow, on chromium and WebKit)
   for the whole thing, which is what CI runs (as parallel `static`, `site`, `links` and sharded
   `e2e` jobs, reporting through the `build` and `test` checks). Fix any failures before
   continuing. If the change could alter rendered markup, also run
   `npm run parity compare`.
   2b. If you added a dropdown/radio field whose exact value drives rendering, add its name to `NON_STEGA_FIELDS` in `src/lib/cms-preview.ts` in the same commit. Miss it and the block renders the wrong branch in the live preview only.
3. Commit the schema file AND the regenerated `src/lib/sanity.types.ts` together.
4. Deploy the site (`npm run deploy`). The Studio is embedded, so deploying the site publishes the schema with it; there is no separate Studio deploy step. Until the deploy lands, the live Studio shows "unknown fields" next to a "Remove field" prompt. **Never click "Remove field"** -- it deletes that field's data across every document, and it cannot be undone without a dataset restore.

---

## Deploy

The site is `output: 'static'` + `@astrojs/cloudflare` adapter. Two paths:

### Auto-deploy via GitHub → Cloudflare

This is the normal path. GitHub Actions deploys `main` (`.github/workflows/deploy.yml`); Cloudflare's own git build is not connected. `main` is the only branch and is production (2026-10-03: staging abandoned; main is the only branch). Work on a short-lived branch, open a PR into `main`, wait for green CI, and merge; the merge is the deploy. Since 2026-10-03 a "main: PR + green CI" ruleset enforces this: no direct pushes, no force pushes or deletion of `main`, and the `build` and `test` jobs in `ci.yml` must pass (keep those job names). Auto-merge is enabled, so `gh pr merge --auto` merges once they are green.

```bash
git switch -c feat/my-change
git commit -am "..."
git push -u origin feat/my-change
gh pr create
```

`deploy.yml` runs on the push to `main` (a push that only touches docs is ignored), builds the site and runs `wrangler deploy -c dist/server/wrangler.json`. Takes a few minutes. Watch it with `gh run list --workflow deploy.yml` or the Actions tab on GitHub.

**Verify a deploy landed:**

```bash
# Wait until a specific marker is in the live HTML, then continue
until curl -s "https://your-worker.workers.dev/?cb=$(date +%s)" | grep -q 'SOMETHING_FROM_THIS_BUILD'; do sleep 5; done
echo "deploy live"
```

Use `until ! grep -q '...'` (with the bang) when waiting for something to be **removed** from the HTML — `until grep -qv` doesn't do what it looks like.

### Manual deploy

```bash
npm run deploy
# = npm run build && wrangler deploy
```

Only needed if you're testing a config change locally before committing, or if the Deploy workflow is broken.

### Sanity publish → GitHub → live (the publish webhook)

The site is fully prerendered, so a Sanity content edit changes nothing live until a rebuild. Cloudflare has no deploy hook in this setup; the rebuild is GitHub Actions' `deploy.yml`, which listens for a `repository_dispatch` of type `sanity-publish`. The Sanity webhook POSTs to `https://api.github.com/repos/<owner>/<repo>/dispatches` with a GitHub token and the projection `{"event_type": "sanity-publish"}`. The flow:

1. Editor publishes a document in Sanity Studio
2. Sanity POSTs to GitHub's dispatch endpoint
3. `deploy.yml` builds and deploys in a few minutes
4. New content is live

If a content change isn't appearing on the live site after a few minutes:

- Check the webhook fired (Sanity Studio → Manage → API → Webhooks, attempt log). A 401 usually means a missing `Bearer` in the Authorization header or an expired token
- Check GitHub → Actions for a Deploy run with the `repository_dispatch` event
- Run `gh workflow run deploy.yml` to force a rebuild

**Stale site after a publish (GitHub route, 2026-10-05):** the publish watchdog (`publish-watchdog.yml`, every 15 minutes) retriggers a lost rebuild by itself and opens the issue "Publish is not reaching the live site" if the site is still behind after 30 minutes. To push content out right now: `gh workflow run deploy.yml`; to see what the watchdog thinks: `gh workflow run publish-watchdog.yml -f dry_run=true`, then read its log. Detail: `docs/agent/deployment.md`, "Publish watchdog".

### Rebuild webhook filter (recommended)

The webhook lives at manage.sanity.io → API → Webhooks. The recommended GROQ filter is a deny-list:

```
!(_id in path("drafts.**")) && !(_type in ["media.tag", "sanity.imageAsset", "sanity.fileAsset", "sanity.assetSourceData", "studioWeek", "previewShare"])
```

This filter skips rebuilds triggered by draft saves and internal Sanity asset-management events (tagging an uploaded photo, rotating an image, etc.), which don't affect live HTML. New content types are covered automatically because the filter excludes only the named system types and lets everything else through. The old hand-maintained allow-list approach (explicitly listing every `_type` that should trigger a rebuild) silently dropped new types until a developer remembered to add them. The deny-list is safer: add a new schema type and it triggers rebuilds out of the box.

If the webhook currently has no filter or uses an allow-list, replace the filter with the deny-list above and save. No other webhook config changes are needed.

The Studio kit (2026-10-18) added the last two names: `studioWeek` is the Sunday checklist's hand ticks on Studio Home and `previewShare` is a private preview link record. Neither changes a page, so without them in the list every tick and every new link would rebuild the site. Nathan updates the live webhook's filter by hand (manage.sanity.io, project `7jw947g5`, API, Webhooks).

### Phased launch: turning sections on and off

The site has a section visibility system that lets you launch now and finish sections later, without leaving half-built pages on the live site.

**How to turn a section off:**

1. Open the Studio and click "Site Settings" in the left sidebar.
2. Click the "Section visibility" tab at the top of the document.
3. Find the toggle for the section you want to hide.
4. Flip it off.
5. Click the blue Publish button.
6. The site rebuilds in about 1 to 3 minutes. Once live, the section disappears from the menu, footer, homepage, and its own page redirects visitors to the home page instead.

**Important notes:**

- An unset toggle is the same as ON. You only see a change when you explicitly flip something to off and publish.
- Turning a section off does not delete or unpublish any content. All drafts and published documents are untouched. Turn the toggle back on and everything reappears after the next rebuild.
- Core pages (Home, About, Services, FAQ, Contact, Journal, Privacy, 404) are not toggleable and are always live.
- Detail pages for a toggled-off section (like `/portfolio/[slug]`) also disappear. The build skips generating those pages entirely, so they 404 cleanly.

**Why this is useful:** lets you launch the site while a section is still being built, without pressure to finish everything at once.

### No scheduled publishing

The Studio has no "publish at a set time" (removed 2026-12-19, starter card 247): the job that did it ran about every
8 hours, not every half hour, so the time an editor picked meant little. To have something go live on a day, leave
it as a draft and press Publish that day. `sanity.config.ts` keeps `scheduledDrafts: { enabled: false }` so Sanity's
own paid Schedule Publish button never shows, and `src/lib/no-scheduled-publishing.test.ts` fails if the field, its
guide or the job comes back. What stays: `Show from` and the end date on notices, banners and popups (the website
reads those; nothing publishes) and every event date.

The `SANITY_API_WRITE_TOKEN` secret stays too: the weekly link check and "put it back the way it was" use it. It is
a secret of the GitHub **environment** `production`, not a repository secret (PORTS.md card 233): that environment
only accepts runs on `main`, so a workflow on another branch cannot read it. Its copy is the `SANITY_API_WRITE_TOKEN`
field of the fbcm item in 1Password (Business); set or rotate it with
`op read "op://Business/<fbcm item>/SANITY_API_WRITE_TOKEN" | gh secret set SANITY_API_WRITE_TOKEN --env production -R NateJ45/fbcm`.

### When an update does not go through

`/api/studio/deploy-status/` reads `deploy.yml`'s newest runs from GitHub, and on a failure the Studio's status line
and Home say "The last update didn't go through. Nathan has been told." with **Try again** (which re-runs `deploy.yml`,
at most once every five minutes, only for a signed-in Studio member). The telling is real: `deploy.yml` opens one
GitHub issue labelled `deploy-failed` when a run fails (or comments on the open one) and closes it on the next green
run, so GitHub emails Nathan. Detail: `docs/agent/studio-kit.md` (PORTS.md card 111).

**The one step only Nathan can do (until then the Studio keeps its build-time check and offers no Try again):**

1. GitHub, Settings (your account), Developer settings, Fine-grained tokens, Generate. Repository access: only
   `NateJ45/fbcm`. Permissions: **Actions: Read and write**, nothing else. Expiry: a year, with a reminder.
2. From the repo folder: `npx wrangler secret put GITHUB_DEPLOY_TOKEN` and paste it at the prompt. Keep a copy in
   1Password. (`GITHUB_REPO` is already a plain var in `wrangler.jsonc`.)
3. Check: `https://fbcm-site.nathanjnixon86.workers.dev/api/studio/deploy-status/` should answer
   `{"configured":true,"state":"ok",...}` (until then it says `"configured":false`).

### Undo a change from earlier in the week (restore one document)

The free plan keeps three days of history, so for anything older the office's guide ("Undo a change") says to ask
Nathan with the page's name and the day it was right. The nightly backup
(`sanity-backup.yml`) is the source, and `scripts/restore-doc.mjs` (card 111) puts ONE document back as a draft:

1. Find the id: open the document in the Studio; the id is the last part of the address bar (`...;<id>`).
2. Dry run, newest backup: `npm run restore:doc -- <id>`. With a day: `npm run restore:doc -- <id> --from 2026-10-15`.
   It downloads that night's `sanity-backup` artifact with `gh` (signed in), decrypts it in memory with
   `BACKUP_PASSPHRASE` (1Password), and prints every field that would change.
3. Apply, after Nathan's OK for this site (rule 16's gate): in PowerShell
   `$env:NCS_PRODUCTION_WRITE = 'yes'; npm run restore:doc -- <id> --apply`. It writes the backup copy as a DRAFT and
   reads it back. Nothing on the website changes until someone presses Publish.

**Backups run** (since 2026-11-30). They need the `SANITY_AUTH_TOKEN` repository secret (a read token) and
`BACKUP_PASSPHRASE`, which lives in the `production` environment with the other write secrets (card 233), so only
runs on `main` can decrypt. Its copy is in the fbcm 1Password item. Artifacts last 14 days.

### Visitor numbers (Home's Visitors card, PORTS.md card 115)

Home's Visitors card reads Cloudflare Web Analytics through `/api/studio/visitors/` (signed-in Studio members only).
Until the Worker has three settings, the card says "Not set up yet". `CF_ACCOUNT_ID` is already in
`wrangler.jsonc`. What is left, once:

1. **Turn on Web Analytics** for the site if it is not already (Cloudflare dashboard, Analytics & Logs, Web Analytics,
   Add a site, the workers.dev host until the cutover). Its beacon token goes in the repo variable
   `PUBLIC_CF_ANALYTICS_TOKEN` (`deploy.yml` reads it), so visits are counted at all.
2. **Find the site tag.** Open the site in Web Analytics: the address bar ends in `siteTag~in=<32 characters>`. Add it
   to `wrangler.jsonc` `vars` as `"CF_WEB_ANALYTICS_SITE_TAG"` (not secret).
3. **Create a read-only token**: My Profile, API Tokens, Create Custom Token, one row **Account / Account Analytics /
   Read**, the account the site is on. Then `npx wrangler secret put CF_ANALYTICS_TOKEN` and paste it. Keep a copy in
   1Password.
4. Deploy (merge to `main`), open `/studio` and check the card shows numbers. "Could not load just now" means
   Cloudflare refused: check the token's permission first (`npx wrangler tail` shows the status).

### Studio workflow tools (PORTS.md card 117)

- **Share a preview.** Needs one Worker secret, 32+ random characters, set on `fbcm-site` on 2026-10-18 (`npx wrangler secret put SHARE_PREVIEW_SECRET` to rotate it).
  Rotating it stops every link at once. Works on Home, the Blog page, the privacy policy and every page built from
  sections (not on single blog posts, which preview at `/preview/post/<slug>`, a route without the share check).
- **Morning change note** (`.github/workflows/change-note.yml`, OFF). Lists yesterday's Studio changes as a GitHub
  issue, which GitHub emails to whoever watches the repo. Needs the `SANITY_AUTH_TOKEN` READ secret (the backup's),
  then uncomment its `schedule:` block. Try it locally first:
  `node --experimental-strip-types scripts/change-note.mjs --dry --hours 72`.
- **Messages** is registered but left off the tool list (`kit.config.ts` `toolOrder`): the church's forms are Church
  Trac's and the site keeps no inbox. `migrations/0001_message_status.sql` is there for a future form of the site's
  own and has not been applied anywhere.
- **Table views.** Every list opens as a table (`src/sanity/studioInterface.config.ts`). Blog posts and Staff members also keep a wider
  "... as a table" view with more columns, in the row of links above the table. Columns live in
  `src/sanity/tables.config.ts`.

### Field comments

Sanity Studio includes a built-in Comments feature (the speech-bubble icon that appears next to field labels when you hover). Available by default, no plugin or config needed. (Sanity's separate Tasks panel is switched off in `sanity.config.ts`.)

**How to use it:**

1. Hover over any field label in a document.
2. Click the speech-bubble icon.
3. Type a question or note and click Submit.

Comments stay attached to the specific field until resolved. Comments do not affect published content in any way.

### Studio deploy

There isn't one. The Studio is **embedded at `/studio`** and built by `astro build`, so
deploying the site deploys the Studio. That is deliberate: a separately-deployed Studio
only updates when someone remembers to push it, and silently falls behind while pointing
at the same production data.

**Do not run `npx sanity deploy`.** It would publish a standalone Studio at
`<studioHost>.sanity.studio` and recreate exactly that split. `sanity.cli.ts` omits
`studioHost`/`deployment` to make it hard to do by accident.

Always run `npm run typegen` after schema changes so `src/lib/sanity.types.ts` is fresh,
then commit both files together. CI fails the build if the committed types are stale.

For the complete schema-change sequence, see the "Schema-change procedure" section above.

---

## Collaborators

Since 2026-12-05 the church's Jonathan can work on this repo with his own Claude Code (Write access).

- **What merges on its own:** a PR with green `build` and `test` merges and deploys without review. That covers `src/`,
  styles, Studio schema and docs.
- **What waits for Nathan:** a PR touching any path in `.github/CODEOWNERS` needs Nathan's review (the `main` ruleset
  has "require review from code owners"). Those paths run with the write secrets or choose the tools that do:
  workflows, `scripts/`, `package.json` and the lockfile, `wrangler.jsonc`, `astro.config.mjs`, `sanity.cli.ts`.
- **Why that split:** the write secrets (`CLOUDFLARE_API_TOKEN`, `SANITY_API_WRITE_TOKEN`, `BACKUP_PASSPHRASE`) live
  in the `production` environment, usable only by runs on `main` (PORTS.md card 233). Unreviewed site code can reach
  only the Worker's own runtime secrets, which are all limited to this site.
- **Nathan merges his own PRs** through the repository-admin bypass on the ruleset.
- **Sanity writes:** none from a collaborator's Claude, apart from two for the sermon podcast (2027-01-01): a one-time
  import of the old episodes, and a weekly draft-only upload. Conditions are in CLAUDE.md, "Working as a collaborator".
- **Undo a bad deploy:** revert the PR on GitHub; the revert merges on green and redeploys in a few minutes.

---

## Sermon podcast audio is not in the backups (2027-01-01)

The full backup (Monday and manual runs) leaves out the MP3 files of `podcastEpisode` documents to stay small (`scripts/strip-podcast-audio.mjs`, run by `sanity-backup.yml`). Everything else about an episode is backed up, and each one keeps a weak link to its audio.

- **Restore into production:** the audio is still in Sanity, so the episodes come back complete.
- **Restore anywhere else:** episodes arrive without audio.
- **An MP3 deleted from Sanity is gone from the backups.** Upload it again from the church's own copy (Nathan also holds an archive of the 62 episodes from the old Planning Center feed, none of the newer ones).

## Seed placeholder content

Seed scripts bootstrap document types with placeholder content for a fresh dataset. The reusable scripts in `scripts/` cover the core content types. Modules may include their own seed scripts documented in `docs/modules/`.

All seed scripts should be idempotent. Prefer `setIfMissing` (only fills empty fields) so existing editor customizations are not overwritten. Use `createOrReplace` only for canonical guide/reference content that should always match the seed file.

See the "Patch Sanity content programmatically" section below for the client setup pattern to copy.

**Important: seeded content is placeholder.** Before launch, replace all fabricated content (example press items, placeholder pricing, dummy affiliate URLs, sample guide PDFs) with real content.

---

## Routes inventory

Core routes that ship with the starter:

| Path                 | Notes                                                                           |
| -------------------- | ------------------------------------------------------------------------------- |
| `/`                  | Home — section-driven via `pageBuilder` + `SectionRenderer`                     |
| `/about`             | About — section-driven                                                          |
| `/services`          | Services — section-driven                                                       |
| `/process`           | Process — section-driven                                                        |
| `/[slug]`            | Custom pages created in the Studio; reserved slugs filtered in `getStaticPaths` |
| `/faq`               | FAQ grouped by category                                                         |
| `/contact`           | Contact, a `page` document served by `[slug].astro` since plan 2b               |
| `/blog`              | Journal/blog index. Matches the live Wix site's URL (Task 6, 2026-09-18)        |
| `/post/[slug]`       | Post detail. Matches the live Wix site's `/post/<slug>` (Task 6, 2026-09-18)    |
| `/blog/rss.xml`      | Journal RSS feed                                                                |
| `/robots.txt`        | Generated by `src/pages/robots.txt.ts`; reads production URL from `site.ts`     |
| `/privacy`           | Privacy policy                                                                  |
| `/404`               | Custom 404                                                                      |
| `/sitemap-index.xml` | Auto-generated by @astrojs/sitemap                                              |

Additional routes are added by opt-in modules under `modules/`. There are 13 opt-in modules:

| Path                                 | Module              | Notes                                                   |
| ------------------------------------ | ------------------- | ------------------------------------------------------- |
| `/portfolio` and `/portfolio/[slug]` | `portfolio`         | Work/case study index + detail                          |
| `/shop`                              | `shop`              | Product listings                                        |
| `/virtual-services`                  | `virtual-services`  | Remote/e-design service page (renamed from `/e-design`) |
| `/gift-certificates`                 | `gift-certificates` | Gift certificate page                                   |
| `/press`                             | `press`             | Press/media page                                        |
| `/resources`                         | `resources`         | Downloadable resources                                  |
| `/guides` and `/guides/[slug]`       | `lead-magnets`      | Lead magnet index + detail                              |
| `/quiz`                              | `style-quiz`        | Style quiz                                              |
| `/calculator`                        | `budget-calculator` | Budget calculator                                       |
| `/events`                            | `events`            | Events/workshops page                                   |
| `/donate`                            | `donations`         | Donations page                                          |
| `/team`                              | `team`              | Team roster page                                        |
| (embed component)                    | `newsletter`        | No dedicated route; README-only embed component         |

See `docs/modules/` for per-module enable guides.

---

## Before launch checklist

The items below apply to any project built on this starter. Replace the angle-bracketed placeholders with project-specific values.

**Wire identity (preferred: run /reskin or apply-brand):**

- [ ] Fill in `brand/brand.config.json` with the client's name, domain, tagline, palette, and font choices
- [ ] Install font packages first (`npm install @fontsource/...`) if changing from the defaults
- [ ] Run `npm run apply-brand` to cascade the brand config to `globals.css`, `site.ts`, Studio theme, and the OG image
- [ ] Place real logo files at the paths set in `brand/brand.config.json` → `logoPaths` (the script does not copy files)
- [ ] Replace `public/favicon.svg` with the project's favicon
- [ ] See `docs/brand/brand-system.md` for full detail on the reskin system

**Wire Sanity:**

- [ ] Create Sanity project; set `PUBLIC_SANITY_PROJECT_ID`, `PUBLIC_SANITY_DATASET` in `.env` and Cloudflare → Workers → Variables
- [ ] Set `SANITY_API_READ_TOKEN` (scoped read token from Sanity Manage → API → Tokens)
- [ ] Set `SANITY_API_WRITE_TOKEN` in `.env` locally for running seed/patch scripts
- [ ] Deploy the site (`npm run deploy`) -- this publishes the embedded Studio at `/studio` too
- [ ] Allow the origins on the Sanity project's CORS list: `npx sanity cors add https://<your-worker>.workers.dev --credentials` (and `http://localhost:4321` for local work). Without this the embedded Studio cannot sign in.
- [ ] Set the `SANITY_TOKEN` Worker secret for the live preview: `npx wrangler secret put SANITY_TOKEN` (a Viewer token with draft read access). Locally it goes in `.dev.vars`; see `.dev.vars.example`.
- [ ] Configure the Sanity → Cloudflare rebuild webhook with the deny-list filter (see above)

**Wire external services:**

- [ ] Cloudflare Web Analytics: create a site, add the token to `wrangler.jsonc`

**Seed + populate content:**

- [ ] Run applicable seed scripts for a fresh dataset
- [ ] Replace all placeholder/sample content with real content before launch
- [ ] Toggle off any modules that are not yet ready (via Site Settings → Section visibility in Studio)

**Pre-flight validation:**

- [ ] Lighthouse: Performance 95+, Accessibility 100, Best Practices 100, SEO 100 on the deployed Cloudflare URL
- [ ] Contact form test submission reaches the correct inbox
- [ ] All external links open in a new tab with correct `rel` attributes
- [ ] Sitemap submitted to Google Search Console
- [ ] `npm run parity:compare` is green against the committed baselines in `scripts/.parity/` (162/162 on FBCM as of 2026-09-20). Build first; the harness never builds. Run it on any change meant to be render-neutral, and recapture only deliberately, once, when the pages have stopped moving. **Read `docs/PENDING.md` known gap 2 before you trust a green compare here:** the baselines are committed `.html`, so Tailwind scans them, so a capture feeds the next build's stylesheet, and cutting that loop has to come before the next recapture.
- [ ] `npx playwright test tests/anchors.spec.ts` passes on both projects (11 passed, 1 skipped by design on webkit). It asserts real geometry: that a fragment landing sits below the sticky header, on desktop and on the iPhone profile, including under reduced motion. A failure here is a real finding, never a tolerance to loosen.
- [ ] The domain move itself follows `docs/superpowers/notes/2026-09-20-cutover-plan.md`: the dry output of `node scripts/cutover.mjs`, the human prerequisites with an owner on each line, and the after-the-move verification. Read the dry plan before passing `--write`; without `--zone-file` the script adds no DNS records at all, which takes the client's mail with it.
- [ ] `npm run verify:redirects -- --origin <deployed-url>` reports every rule OK (`scripts/verify-redirects.mjs`, plan 2c task 5). Reads the published `redirect` documents straight from Sanity and curls each one against the live site: real 301/302 to the right target, and the target itself resolves to 200. `--from-dist` reads `dist/client/_redirects` instead when no Sanity token is configured. Run again after the domain cutover against the final domain, not just the `*.workers.dev` URL.

---

## Patch Sanity content programmatically

For one-off content updates (backfilling new fields, fixing typos across many docs), write a script in `scripts/`. Pattern:

```js
import { createClient } from '@sanity/client';
import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = resolve(__dirname, '..');

const env = Object.fromEntries(
  readFileSync(resolve(root, '.env'), 'utf-8')
    .split('\n')
    .filter((l) => l && !l.startsWith('#') && l.includes('='))
    .map((l) => {
      const [k, ...v] = l.split('=');
      return [k.trim(), v.join('=').trim()];
    }),
);

const client = createClient({
  projectId: env.PUBLIC_SANITY_PROJECT_ID,
  dataset: env.PUBLIC_SANITY_DATASET ?? 'production',
  apiVersion: env.PUBLIC_SANITY_API_VERSION ?? '2026-05-01',
  useCdn: false,
  token: env.SANITY_API_WRITE_TOKEN,
});

// ... your patch logic ...
```

Then `node scripts/your-script.mjs`.

**Idempotency.** Always make patch scripts re-runnable. Use `setIfMissing` (only fills empty fields) or check the current value before writing.

**Portable Text blocks** need `_key` (use `randomUUID()`), `_type: 'block'`, `style` (e.g. `'normal'`, `'h2'`), `markDefs: []`, and `children` with their own `_key`.

**Key gotcha when editing page copy:** most page singleton fields already have Sanity content, so changing a code fallback in an Astro page does NOT change the live site — the Sanity value wins. To change displayed copy on a populated field you must patch Sanity. Only genuinely-empty fields render their code fallback.

**Annotation cleanup:** Sanity Canvas (AI-assisted drafting) sometimes lets prefix annotations like `[NEW per audit, softer framing] …` or `[TODO: fill in …]` slip into published content. `scripts/strip-editor-annotations.mjs` scans every doc for these patterns:

```bash
node scripts/strip-editor-annotations.mjs           # dry-run (default)
node scripts/strip-editor-annotations.mjs --apply   # actually patch
```

Re-run after large Canvas batches.

---

## Switching to Church Trac (the church's outside links)

Added 2026-09-24 (`feat/church-links`). The church is leaving Planning Center (Church Center) for Church Trac. Every link the site sends people to on an outside system reads its address from **Site settings > Church systems**, through a link token in the content (`{giving}`, `{connect}`...; `src/lib/church-links.ts`, `docs/agent/sanity.md`). Switching a system is one edit in that tab, then a rebuild.

### Before the first switch: the one-time migration

1. Merge `feat/church-links` to `main` and let it deploy (it adds the Church systems fields: CLAUDE.md rule 1).
2. Open `/studio` on the live site, Site settings, and check the **Church systems** tab is there and no "Remove field" prompt appears anywhere.
3. `node scripts/church-links.mjs` and read the plan: 113 link targets in 102 documents become tokens (2026-09-24), 6 new boxes get today's Church Center addresses, and section 3 lists what a visitor sees change (sermon series and episode links become the sermon channel; the broken `%0A` Wednesday link starts working). It refuses on anything else.
4. `node scripts/church-links.mjs --apply --deployed`. It backs up every touched document to `scripts/data/backups/church-links-<date>.json`, then writes one transaction; the publish webhook rebuilds.
5. Check: `node scripts/church-links.mjs --check` exits 0; the header GIVE, `/give`, `/visit` and `/contact` buttons, and a sermon preview's Listen row still go where they went before.

### The switch, one system at a time

Change each box in **Site settings > Church systems**, publish, wait for the rebuild (about two minutes; the GitHub Actions deploy log also prints `[placeholders] {token} has no address` for any box left empty), then run the check for that row on the live site. Do them in this order: the ones that already work on YouTube or Church Trac first, giving last.

| Order | Box (token)                                | New address                                                                                                                | Check after                                                                                                                                                             |
| ----- | ------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1     | Sermon recordings (`{sermons}`)            | Clear it (it then uses the Live stream address, `https://www.youtube.com/@FbcmuncieOrg/streams`) or paste that address     | A sermon preview's Listen row and body link go to YouTube; `/visit` FAQ "check out our live streams". A preview whose Sunday is in the channel feed links its own video |
| 2     | Connection card (`{connect}`)              | `https://fbcmuncie.churchtrac.com/connectcard`                                                                             | `/visit` hero and closing buttons, `/visit` FAQ "contact form", `/contact` hero button, Who We Are "Contact" card                                                       |
| 3     | Church app (`{app}`)                       | `https://open.churchtrac.com?code=8PG6ZJ`                                                                                  | `/ministries`, "Our Church App."                                                                                                                                        |
| 4     | Events calendar (`{calendar}`)             | `https://www.churchtrac.com/public_calendar?ui=0C7B1090` (or `https://fbcmuncie.churchtrac.com/upcoming_events`)           | /events ("What's On") reads its calendar code from this box, and its "Open the calendar" door; add `{calendar}` to a link where wanted                                  |
| 5     | Prayer list (`{prayer}`)                   | `https://fbcmuncie.churchtrac.com/pray`                                                                                    | Nothing links to it yet (the box is blank today)                                                                                                                        |
| 6     | Wednesday page (`{wednesday}`)             | The church's choice: a Church Trac page if one is made, or `/ministries` on this site                                      | `/ministries` "Wednesday Weekly"; the Advent 2024 post                                                                                                                  |
| 7     | Contact form, Notify us (`{contact-form}`) | A Church Trac form when one exists (the connection card can stand in)                                                      | `/contact` "Notify Us" link                                                                                                                                             |
| 8     | Wedding enquiry / Building booking forms   | Church Trac forms when they exist; until then leave them on Church Center, or clear them (the links then go to `/contact`) | `/wedding`, "Wedding documents" and "Building documents"                                                                                                                |
| 9     | Online giving (`{giving}`)                 | Church Trac giving, **only once it is set up** (it is not, on 2026-09-24)                                                  | Header GIVE and the phone menu's Give, `/give` band, "Ways to give" link and closing button, the home page's give band                                                  |

A box cannot hold `mailto:` (it is a web address box). To send a link to the office instead, clear the box: the link falls back to `/contact`.

### The words, after the links

A box moves the link, not the sentence around it. These still name Church Center and change by hand (the full list with paths is section 5 of the migration's dry run):

- `/give`: "You can give online through Church Center any time.", the link text "Give through Church Center", and the page's SEO description.
- The footer's **Elsewhere** column (Site settings > Navigation > Footer link columns): "Church Center: calendar and giving" and its link. Deliberately not tokenised: the label and the link change together.
- The privacy policy: its "Church Center handles online giving and event registration" line (from `scripts/pages/privacy.mjs`, which reads `churchCenterUrl`). Rewrite it for Church Trac, then re-seed or edit it in the Studio.
- **Site settings > Church details > Church Center address** (`churchCenterUrl`): feeds the JSON-LD `sameAs` and `/llms.txt` ("Church Center (calendar and giving)"). Clear it when the Church Center account closes; update the `/llms.txt` label in `src/lib/llms-text.ts` at the same time.
- 42 posts (almost all sermon previews) say "on our Church Center Channel" beside the recordings link. After step 1 the link goes to YouTube and the words do not. A wording pass (a small backup-first script) is listed in `docs/PENDING.md`.
- Past-event posts ("Register on Church Center"): left as written, like their registration links.

`npm run check:links` does not see a tokenised link (it only checks absolute addresses), so after the switch open the pages in the Check column rather than relying on it.

---

## Run Lighthouse / performance audits

A home page CLS of 0.5 to 0.67 that comes and goes is the hero's text backing painted before the text block finished parsing. The home page holds its first paint with `rel="expect"` until `#hero-text-end` (BaseLayout's `renderBlockUntil`, set in Hero.astro). If it returns, check that anchor still renders. A one-off run will not show it: at 8x CPU it hit 11 runs in 30 without the fix.

If a regression is suspected:

```bash
# Build locally to check bundle sizes
npm run build
# Astro logs every chunk + image emit in the build output.

# Quick diff between branches
git diff main HEAD -- src/components src/pages
```

For end-to-end Lighthouse runs against the deployed site, use Chrome DevTools' bundled Lighthouse or the chrome-devtools MCP. The MCP path:

```
mcp__plugin_chrome-devtools-mcp_chrome-devtools__navigate_page → URL
mcp__plugin_chrome-devtools-mcp_chrome-devtools__emulate → viewport "360x640x1.875,mobile,touch" + colorScheme light
mcp__plugin_chrome-devtools-mcp_chrome-devtools__lighthouse_audit → device "mobile"
```

Note: the MCP lighthouse_audit only returns Accessibility / BP / SEO / Agentic. For Performance metrics use `performance_start_trace` which gives LCP / CLS / breakdown.

**Always test on the workers.dev URL,** not the live production domain until DNS is cut over.

### Common diagnostic findings (most are unscored)

| Lighthouse flag                              | What it's actually saying                                     | Fix                                                                                                            |
| -------------------------------------------- | ------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| "Reduce unused JavaScript"                   | React + Astro runtime has unreachable error-handling branches | Unavoidable without Preact swap. Accept.                                                                       |
| "Improve image delivery — Est savings X KiB" | Loaded files are slightly bigger than display needs           | Tighten srcset breakpoints if X > 100 KiB. Otherwise theoretical.                                              |
| "Avoid long main-thread tasks (78 ms found)" | Radix Sheet hydration on `MobileNav`                          | Fires after LCP/FCP. Real-user INP is fine. Accept.                                                            |
| "Render-blocking SanityImage.css (18 KiB)"   | The whole Tailwind output is chunked under that name          | Extracting critical CSS is high effort for marginal LCP benefit at current scores. Skip.                       |
| "Uses third-party cookies (sanitySession)"   | Sanity CDN sets a session cookie                              | `crossorigin="anonymous"` BREAKS Sanity images. Skip.                                                          |
| "No CSP"                                     | Astro 6's `security.csp` would satisfy this                   | DON'T enable — ClientRouter's runtime inline scripts get blocked. See CLAUDE.md → Stack → Astro config don'ts. |

---

## Regenerate logos

Source files live in `src/assets/`. To regenerate from a source image:

```bash
# 1. Build new variants from a source JPG
node scripts/generate-logo-variants.mjs
# OR with a specific source file:
node scripts/generate-logo-variants.mjs your-logo.jpg

# 2. Optimize before Astro picks them up
node scripts/optimize-logo-files.mjs
```

The PNGs land in `src/assets/` (NOT `public/`) so Astro's `<Image>` / `getImage()` pipeline can emit content-hashed WebPs. `Header.astro` and `Footer.astro` read these via `getImage()`.

**Don't move them back to `public/`** — Astro can't touch `public/` files and you'd lose the WebP conversion + content-hashing.

---

## Common Sanity tasks

### Add a new field to a page singleton

1. Edit `src/sanity/schemaTypes/<page>.ts` — add `defineField(...)`.
2. `npm run typegen` (regenerates `src/lib/sanity.types.ts`).
3. Add the field to the GROQ projection in `src/lib/queries.ts` (for non-section fields) or to `sectionsProjection()` if it is inside a section block.
4. Use the field in the corresponding Astro page or section component with a sensible fallback.
5. Write a backfill script in `scripts/` to set the value on the existing production doc (use `setIfMissing` so future editor changes aren't clobbered).
6. `npm run build` to confirm the site and the embedded Studio build clean.
7. Commit the schema file and the regenerated `src/lib/sanity.types.ts` together, then push. The deploy publishes the Studio along with the site.

See the full schema-change procedure above (in the "Schema-change procedure" section) for the complete order of operations.

---

## Cloudflare zone rules

Set in the dashboard (fbcmuncie.org, Rules, Redirect Rules), not in this repo. The API token cannot read them.

1. **apex to www**: `fbcmuncie.org` 301s to `www.fbcmuncie.org` (cutover, 2026-10-19).
2. **Slashless page paths 301 to trailing slash** (2026-10-26): on `www.fbcmuncie.org`, a GET or HEAD for a path with no trailing slash and no dot 301s to the same path plus `/`, keeping the query string. Without it, Workers static assets answer `/post/x` with a **307**, and Search Console kept the old slashless Wix URLs as canonical ("Duplicate, Google chose different canonical than user", 47 pages). It skips `/api/`, `/files/`, `/cdn-cgi/`, `/preview` and `/studio`, because those are Worker routes and a 301 would turn a POST into a GET. **If you add a new SSR route prefix, add it to the rule's exclusions.**

Side effect: an old Wix path like `/youth` now takes two permanent hops (`/youth/`, then `/ministries/#youth`) instead of one. `verify:redirects` follows the slash hop.

## Common gotchas (the ones that have bitten at least once)

| Symptom                                                 | Cause                                                                                        | Fix                                                                                                                                |
| ------------------------------------------------------- | -------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| Theme reverts to light after clicking a nav link        | View Transitions reset html className on swap                                                | The anti-FOUC script in BaseLayout listens for `astro:after-swap` and re-applies. Don't remove that listener.                      |
| Footer logo renders broken / empty                      | Footer is below first paint, head script ran before footer img existed in DOM                | Same anti-FOUC script has a `DOMContentLoaded` listener for exactly this. Don't remove.                                            |
| Sanity image broken with CORS error                     | `crossorigin="anonymous"` was added to a `<img>` pointing at `cdn.sanity.io`                 | Remove the `crossorigin` attribute. Sanity CDN doesn't send Access-Control-Allow-Origin headers.                                   |
| Inline scripts blocked, theme/layout/polish all break   | Someone enabled `security.csp` in `astro.config.mjs`                                         | Remove the config block. See CLAUDE.md → Stack → Astro config don'ts.                                                              |
| Logo renders squished                                   | width/height attributes on the `<img>` don't match the actual file dimensions                | Make sure `<Image width={X} height={Y}>` uses dimensions matching the source's intrinsic aspect ratio.                             |
| `text-link` className override on white BG doesn't work | Tailwind v4 sorts utilities alphabetically; `text-link` beats `text-bg` later in the cascade | Add a component prop (like `CtaLink`'s `onDark`) instead of trying to override via className.                                      |
| Eyebrow text fails Lighthouse contrast on light mode    | `text-foreground/65` on light backgrounds = ~3.6:1 (fails AA)                                | Bump to `text-foreground/80` (~5.4:1, passes). Don't add new `/65` instances on muted/background surfaces.                         |
| TOC sidebar empty on a long-form post                   | No h2/h3/h4 in the body                                                                      | Add headings in Sanity. `extractHeadings()` only sees those three levels.                                                          |
| Playwright `fullPage` screenshot is mostly blank        | `[data-reveal]` elements start at `opacity: 0` until the IntersectionObserver fires          | `page.evaluate(() => document.querySelectorAll('[data-reveal]').forEach(el => el.classList.add('is-visible')))` before screenshot. |
| Build fails on fresh clone with Sanity query errors     | `PUBLIC_SANITY_PROJECT_ID` is not set                                                        | Expected — `sanityFetch` returns fallbacks when unconfigured. Set the env var to connect a real project.                           |
| Image optimizer path mismatch after adapter upgrade     | `@astrojs/cloudflare` upgraded past `13.5.5`                                                 | Revert to exactly `13.5.5`. See CLAUDE.md gotcha #8.                                                                               |
| Featured section shows wrong item as the hero           | Falling back to date-based default                                                           | Toggle `featured: true` on the item to pin. Sections sort `featured desc, publishedAt desc`.                                       |

---

## Useful one-liners

```bash
# Find every <img> in the codebase
# (Sanity-sourced imgs are handled by SanityImage.astro; local ones use Astro <Image>)
grep -rn '<img' src/

# Find every client: directive (Astro hydration audit)
grep -rn 'client:' src/

# Check what's actually deployed on the workers URL
curl -s "https://your-worker.workers.dev/?cb=$(date +%s)" | grep -oE 'SOMETHING_TO_LOOK_FOR'
```

---

## When something feels wrong

1. **Check the deployed workers URL first**, not localhost — the bug might already be fixed and just hasn't been redeployed.
2. **Open Chrome DevTools and check Console + Network** — most of the "weird" bugs in this codebase have been either CSP violations, CORS issues, or theme/View Transitions interaction. All show up loudly in DevTools.
3. **Read CLAUDE.md → relevant section** before changing anything. The non-obvious fixes are documented; reverting them tends to re-break the same bugs.
4. **Run `npm run build` locally** — Astro's build output catches a lot (missing imports, schema mismatches, image-pipeline errors).
5. **Diff against the last known-good commit** — `git log --oneline -20` then `git diff <hash>..HEAD -- src/path`.

---

_See `CLAUDE.md` for the full architecture reference._
