# Change history

_2027-01-02: Sermons in the menu._ The News menu now opens with Sermons (`/sermons/`), added in Site settings with Nathan's OK. The phone menu has its own list (`src/data/wayfinding-defaults.ts`), so it is added there too.

_2027-01-02: checking a sermon recording in the Studio (`podcast`)._ The Podcast list opens newest Sunday first (the nine newest had sorted below October, because a weekly episode has no date of its own), with whole titles, the passage, the preacher and the length, and tabs for To check and No sermon preview. An episode opens on a page of its own: play the recording, see what listeners will see and where each fact came from, and read a few reminders beside Publish (a date in the file name that does not match, a recording or preview already used, an unusual length). None of them stops Publish. Home says when a recording is waiting. No field was added, renamed or removed. Code in `src/sanity/office/podcast/`, the reminders in `src/lib/podcast-checks.ts`; notes in `studio-design.md`, "The sermon podcast".

_2027-01-02: hearing the sermons on the site (`sermons`)._ A new page, `/sermons/`, plays every podcast episode: the newest at the top, then the rest by year, with preacher buttons, a search and a strip that keeps the player in reach while you scroll. The browser's plain player on a sermon page is replaced by the church's own, moved up under the title: play, back 15, forward 30, speed, and it remembers your place on that device. Ways in: a Listen button on Home's Last Sunday, "Listen" beside previews with a recording (blog lists and the passage index), and the "Sermons" shortcut in search. Old titles lose their date and series on the site only (`shortTitle()`, `src/lib/podcast.ts`); the feed's titles and IDs are unchanged, so nobody gets an episode twice. A feed item with no preview now links to its row on `/sermons/` instead of the home page. Nothing was written to Sanity. The Sermons link in the News menu is a Site settings edit: `docs/PENDING.md`. Tests read a fixed copy of the podcast (`PODCAST_FIXTURE=1`).

_2027-01-01: the livestream line keeps itself true, and "Listen on"._ A sermon preview's "Watch the service live on YouTube" link goes to that Sunday's video as soon as YouTube lists it, and reads "View the livestream recording on YouTube" from the first build after 1 pm on the Sunday (`updateLiveLine()`, `src/lib/sermon-video.ts`). Nothing is written to Sanity: this replaces two weekly edits. The YouTube step also fetches every upload when the key is set (`archiveFromApi()`), so the link outlives the newest 15. A preview that names a passage now matches only a video whose title names it too (`matchSermonVideo()`): a concert or a Christmas Eve service posted the same week was taken for the sermon. Previews with a podcast episode show Apple, Spotify and YouTube links under the player.

_2027-01-01: podcast audio left out of the full backup._ The Monday and manual backups now drop the podcast MP3s (`scripts/strip-podcast-audio.mjs`), keeping a weak link from each episode. What that means for a restore is in OPERATIONS.md, "Sermon podcast audio is not in the backups".

_2026-12-31: the sermon podcast (`podcast`)._ A new Studio type, Podcast episode: pick the sermon preview, add the MP3. Title, date, preacher and passage are read from the preview unless a box overrides them; the length is read from the MP3 at build time (`src/lib/mp3-duration.ts`). Published episodes are listed in `/podcast.xml` (`src/lib/podcast.ts`) and play on their sermon preview. `/files/` now serves MP3s, inline. `guid` holds an old episode's ID, so followers do not get it twice. The feed's cover is `public/podcast-cover.jpg`, the one the old podcast used.

_2026-12-20: large drawings in the Studio (starter PORTS.md card 249)._ Home, a list with nothing in it, the Checkup with nothing to fix, the welcome window and the finished screens each show one large pencil drawing of the church (a tower, a window, a door, a lamp, a basin), light and dark, from `public/studio-art/large/`, set by `largeArt` in `src/sanity/studioInterface.config.ts`. The old Home picture (the gold rendering, `home.art` pointing at `/studio-art/rendering-gold.webp`) is no longer on Home, because it would have won over the drawing; the file stays, since the `/studio` splash still uses it, so putting `art: { src: '/studio-art/rendering-gold.webp', width: 952, height: 452 }` back in the `home` block brings it back. No `edit` drawing (the hymn board): the hymn board is a Home card, not a document type, so `lists` has nothing to name. The drawings come from craft-studio and are never edited here.

_2027-01-01: two collaborator write exceptions for the sermon podcast._ A collaborator's Claude may run a one-time import of the old episodes and a draft-only upload of new ones, with the conditions in CLAUDE.md, "Working as a collaborator". Nothing for the podcast is built yet.

_2026-12-19: fewer false warnings in the Checkup (starter PORTS.md card 248)._ The Checkup and "Before you publish" treated a type the Checkup skips (`checkup.ignoreTypes`) as not there, so a link to one read as broken, and "redirect not in use" could never show. Both now look links up among everything published. The Checkup may now show "redirect not in use": `/post/Christmas Eve 2026` has spaces in it, and an address with a space cannot be forwarded.

_2026-12-19: Studio brought up to starter cards 244 to 247._ The Studio keeps your place when you move between tools and fades between screens. After Publish a card shows Saved, Building, Live and a picture of the page. Tables show small pictures of pages. One bad entry can no longer stop the site updating: every web address has the shared address rule (an address already live still publishes, with a warning), a redirect the form would refuse is left out and named, the last build step takes out any line Cloudflare would refuse, and a post with no title says "News and notes" instead of stopping the build (`firstText()` and `pageTitle()` in `src/lib/page-title.ts`). CI builds the site once from awkward content (`npm run test:awkward`); that build also found a very long category name or reading that broke the share-picture step, now cut to fit. Guides and tours say "the three dots at the bottom right". Scheduled publishing is gone ("Publish automatically at", its guide, its job, the Coming up card): leave a draft and press Publish on the day. `src/lib/redirect-spaces.ts` is deleted, since the shared rules replace it. The Studio's links to the website use the browser's own address, never `localhost`.

_2026-12-19: post titles, web addresses._ A post's title is sized to its longest word (`headingFit`), so none breaks in the middle ("CANDLELIGH / T"). The web address of a post, category, ministry or staff member takes only small letters, numbers and dashes (the shared `addressRule()` in `src/sanity/addressRule.ts`); one that is already live and breaks the rule gets a warning and can still be published.

_2026-12-19: the guides are a wiki, written again (starter cards 242 and 243)._ The Site Guide took the shared wiki layout: contents at the side, search, "On this page", fold-outs, and a glossary with meanings on hover. Every guide was rewritten for the new Studio, one job to a page, in 8 sections (`src/sanity/guides/pages/`); old addresses still work. The tours were corrected and one for lists added, and the pictures taken again. Also: "How the website works" left the menu (its document is untouched), the staff photo no longer asks for a description it has no box for, and "Publish automatically at" says it can be hours late. `docs/agent/guide-audit.md` is done and gone.

_2026-12-19: the guide clips are gone._ The six short videos in the Studio showed it as it looked before the new interface, so the files, their entries, the "Watch how it is done" row on Home and the words and tour stops that pointed at them came out. The guides themselves are checked one by one in `docs/agent/guide-audit.md`, ready for the rewrite as wiki pages. The shared clip code and `tools/tutorial-videos/` stay until the starter removes them.

_2026-12-19: copy and paste a section again (starter card 241, starter #354)._ The shared Studio interface had hidden Sanity's Copy and Paste on section lists. Copy is back in a row's "..." menu and "Paste field" in the list's own "..." menu, so a section can go from one page to another. A full list stops offering more, and labels and help text take the Studio's own font and inks. Shared files copied unedited.

_2026-12-19: section rows read at any width (starter card 241, starter #351)._ Beside the live preview on a laptop the section list is narrow, and the names were squeezed. Rows now stack when the list itself is narrow, and that editor keeps at least 320px. Shared files copied unedited. The Studio bench can open the live preview (`preview` in `tools/studio-bench/screens.json`).

_2026-12-19: the Studio has its own look (starter card 241)._ The editing side only; no public page changed. The family's shared Studio interface came in as PORTABLE files (`src/sanity/interface/`), filled in for this church: a paper menu under an indigo masthead, ordered by the office's week; Home built round a hymn board for the coming Sunday (the Sunday checklist redrawn, same rules, same saved ticks); ledger-style tables; a two-column editor with Publish at the top right; and "Start a page", every template on one screen. Guides, tours and the welcome were reworded to match, and `studio-guide-names.test.ts` now reads the tables' button names too. What differs from the plan: `docs/agent/studio-design.md`, "As built".

_2026-12-06: the site stylesheet inlines again (`perf/inline-css-ceiling`, rule 20)._

The BaseLayout CSS chunk had grown to 149,122 B, over the 147,456 B per-chunk ceiling, so every public page (384 in a snapshot build) fell back to a render-blocking `<link rel="stylesheet">`. Nothing warned: the build passes and no test reads it. The goals band, pledge, pastor's letter, link-card, gallery and document-list rules (about 17 KB of source, each used by exactly one section component) moved out of `src/styles/globals.css` into `<style is:global>` blocks in their own components, so Astro ships them only on the pages that render them. BaseLayout is now about 136.8 KB (the /404 page inlines 139,245 B in all) and the ceiling is unchanged (the Studio's sheet is 175,547 B). `theme-tokens.test.ts` reads the nave scrim percentage from `GoalsBand.astro` now. Parity against a fresh `main` capture differs only by the removed `<link>` and the inlined `<style>` byte count.

_2026-12-06: the overlay header scrim holds through the bar (`fix/live-now-contrast`)._

The e2e contrast spec failed on `main` on Sundays: the header's "Live now" label measured 4.36:1 (needs 4.5) over the Beliefs photo, because the gold dot shown during the service window pushes the label onto the bright cloud where the scrim had faded to about 0.62. The scrim gradient gets a 0.74 stop at 40%, so it stays dark through the whole bar and still fades out at 1.9x the header height.

_2026-12-06: UX pass copy approved; Contact draft published._ Nathan approved the new words (approval note sections "Questions, the menu and Contact" and "Labels, menus and the page index"). The Contact draft went live with its "How can we help?" row and the `pastors` anchor on the Pastors band, published from the revision it was drafted on (backups of both documents in `clients/_backups/`). PENDING 0e closed.

_2026-12-06: UX pass, batches A1, A2 and B (#180, #181, #183)._ Give has one gold "Give online" button with Online as the first row. The 404 page has a search button that opens the site search. The privacy summary is a list. The desktop dropdowns carry one quiet line per link (`src/data/nav-descriptions.ts`; an unknown link shows none, and the Header stays server-rendered). Events are date-left rows with a count per month. Wedding's "How to reserve" is three numbered steps, each with its document. Ministers' bios link their emails, sites and handles. The home Sunday times drop a button that repeated the heading, and Last Sunday lost its drop shadow. Visit, Who We Are, Ministries and History have an "On this page" index, which replaces History's Contents bar. Every belief on /beliefs is two columns on desktop. The Visitor's past issues are a year-grouped grid of PDF-tagged cells. Blog rows show the passage or category under the title. Architecture numbers its rows only when the heading's count agrees. Search opens with a "Go straight to" row. A post pager was built and dropped in review, because the foot band already has Older and Newer doors. All new words are in the approval note under "Labels, menus and the page index".

_2026-12-06: UX pass, Tier 1 (Mobbin-benchmarked)._ Hero facts that are a way to reach the church act on a tap: a phone number dials, an email address writes, the church's street address opens the map (`src/lib/hero-fact-contact.ts`, derived from the value, rule 15, no schema change; kept apart from the in-page `heroFactLinks` so it never turns the facts into the index form). The phone menu loses its one-link "Reach us" group (Contact is already in the foot beside the phone number) and gains "Plan a visit" beside Give in the pinned foot, an `onDark` outline so Give stays the one gold fill. Every FAQ band carries "A question we have not answered? Ask the office" under its heading, a non-wrapping 44px link. Contact's "How can we help?" link-card row is a Studio draft, not published (PENDING 0e). Found on the way, not caused here: production already links `BaseLayout.*.css` instead of inlining it (the chunk is about 149.7 KB against the 147,456 B ceiling, rule 20).

_2026-12-05: code-owner review proven on a non-owner PR._ Dependabot's #177 (touches `package.json` and the lockfile) got an automatic review request for Nathan and stayed `BLOCKED` with every check green, so the `main` ruleset's code-owner rule holds with 0 required approvals. PENDING 0d closed; no `pull_request_target` fallback needed.

> Running change log, moved out of CLAUDE.md so it does not load on every task.

> **Scope note (2026-08-27).** This file stays **narrative**: what changed here, in
> sequence, in prose. The **machine-checkable** record of what is shared across the site
> family now lives in `PORTS.md` at the repo root: an applied-to matrix (improvement by
> repo), one dated port card per improvement, and `scripts/sync-check.mjs` to prove a
> site's canonical copies have not drifted. Something that needs to be _checked_ belongs
> in PORTS.md; something that needs to be _understood in sequence_ belongs here. Entries
> below may reference a card number.

_2026-12-05: collaborator PRs merge on green, except the secret-adjacent paths (`ci/codeowners`)._

The `main` ruleset drops to zero required approvals and turns on code-owner review, with `.github/CODEOWNERS` naming Nathan for the paths that run with the write secrets or pick the tools that do: `.github/`, `scripts/`, `package.json` and the lockfile, `wrangler.jsonc`, `astro.config.mjs`, `sanity.cli.ts`. A collaborator's change to `src/`, styles, schema or docs ships on green CI; one touching those paths waits for review. OPERATIONS.md gains a "Collaborators" section and the CLAUDE.md collaborator bullet says the same.

_2026-12-05: write secrets locked to `main` (`ci/env-locked-secrets`, starter card 233)._

A ruleset on `main` does not stop a branch workflow reading repo secrets, and the Cloudflare token is account-wide. The seven jobs that read write secrets (`gate` and `deploy` in `deploy.yml`, `gate` and `publish` in `publish-due.yml`, `gate` and `export` in `sanity-backup.yml`, and `restore-doc`) now run in the `production` environment, whose branch policy is `main` only. `SANITY_API_WRITE_TOKEN` and `BACKUP_PASSPHRASE` were copied into it from 1Password (the passphrase first proved against the latest backup artifact); the Cloudflare token was replaced the same day by a new one (`fbcm GitHub Actions (deploy + R2 backup)`: Workers Scripts Edit, Workers R2 Storage Edit, Account Settings Read, Nathan's account only; copy in the fbcm 1Password item) set straight into the environment. All three repo-level copies were deleted after `main` deploy, publish and full backup runs passed on the environment copies, and a `publish-due` dispatched from a branch was refused by the environment. `restore-doc.yml` is PORTABLE, so the starter took it first (card 233).

_2026-12-05: collaborator guardrails (`docs/collaborator-handover`)._

Getting the repo ready for a church-side collaborator working with their own Claude Code. CLAUDE.md gains "Working as a collaborator (not Nathan)": with no vault on the machine, a session skips vault steps, makes no live writes (no dataset writes, deploys, wrangler or Cloudflare), works through PRs and uses its own tokens. The live-writes pre-approval in CLAUDE.md and `.claude/rules/live-writes-and-handoff.md` now says it is Nathan's alone. The `main` ruleset now needs one approving review, with a repository-admin bypass on PR merges so Nathan's own PRs still merge. The same pass found scheduled publishing silently skipped for want of `SANITY_API_WRITE_TOKEN`, fixed the same day: an editor token ("GitHub Actions publish (write)") was created, stored in 1Password and set as the repo secret, and a manual `publish-due` run reached the publish step. PENDING 0c keeps the two other unset secrets.

_2026-11-08: WCAG 2.2 AA fixes from the live sweep (`a11y/wcag22-focus-contrast`)._

Three failures measured on the live site at 390 x 844. **2.4.11 Focus Not Obscured, top:** `html:has(:focus-visible)` now carries `scroll-padding-top: var(--header-offset)` (header height plus air), so Shift+Tab's scroll stops under the pinned header, not behind it. It is scoped to keyboard focus on purpose: scroll-padding adds to every `scroll-margin-top` that `--header-offset` feeds, and unscoped it would push each #fragment landing a second header-height down (`tests/anchors.spec.ts` guards that). **2.4.11, bottom:** the action bar's `scroll-padding-bottom` waited for `data-action-bar-on`, and the bar shows a beat after the focus scroll that crosses its anchor; `ActionBar.astro` now sets `data-action-bar-ready` on the root whenever the bar can show, and the padding follows either attribute. On /history the stuck contents bar (`TimelineContents.astro`) is a second obstructor, so it adds its own height (`--hc-h`) to the same padding. The Back to top button, hidden at `opacity-0` and `pointer-events-none` but shown on focus, now also takes `pointer-events: auto` on `:focus-visible`, so a focused control is a real hit target. **1.4.3:** the gold button on /beliefs/ measured 4.21:1 (#3d384f on #cc952a) because the sweep caught it mid-way through the flow layer's fade-up; at rest the field ink is 4.90:1. The gold `CtaLink` plate now sets its label and inner rule in `--color-indigo-deep` (6.81:1 at rest), the footer button's ink, so the same mid-fade frame clears 4.5:1.

New specs: `tests/focus-not-obscured.spec.ts` (Tab down and Shift+Tab up four long pages at 390px, asserting nine `elementFromPoint` probes hit the focused element at least once, plus a check that the scroll-padding is at least the header's height) and `tests/a11y-wcag22.spec.ts` (axe on every route at 390px with `wcag2a, wcag2aa, wcag21a, wcag21aa, wcag22aa, best-practice`, so `target-size` runs). The tag run is a separate file because `tests/a11y.spec.ts` is PORTABLE and a site-only edit would fail `sync-check`; fold it into the starter's spec with a port card when the family adopts the tag list. Starter port card 223 (the header scroll-padding) is written by another session.

_2026-10-30: the app buttons' labels contain their visible text (`fix/axe-deps-118`)._

The Dependabot group that brought axe-core 4.14 turned on `label-content-name-mismatch`, and the church app buttons (`AppButtons.astro`, Home band and footer, so every page) failed it. The label now starts with the words on the button ("For iPhone, App Store: get the church app (opens in a new tab)"), and a `{' '}` sits between the two spans because the build drops the newline and axe read "For iPhoneApp Store". The button is `inline-flex`, so the space does not render.

_2026-10-30: CI reads Node from `.nvmrc` (starter card 209)._ Every `actions/setup-node` step asked for `node-version: 22` and took whatever 22.x the runner image had cached, and Astro 7.4.4 refuses anything below 22.23.4. A repo-root `.nvmrc` now pins 22.23.4, every workflow reads it with `node-version-file: .nvmrc`, and `engines.node` rises to match. `docs/agent/studio-kit.md` is resynced with the starter in the same change (card 210's Inbox section), so `sync-check` reads SAME.

_2026-10-28: the photo hero keeps the accent word (starter card 203)._ The Page opener's "Accent word in the heading" now shows when its Style is the photo one: set in Castoro italic and kept white over the shade (`--ph-accent-font` and `--ph-accent-style` on `:root .ph-hero` in `globals.css`), where the standard opener would colour it. `Hero.astro` passes it to `PhotoHero`; the photo hero wall sets one. No live page uses the photo style, so nothing visible moved.

_2026-10-27: six more builder blocks and the church facts reader (starter cards 193, 196, 198; Auburn rollout, package C)._ **196/198:** the PORTABLE `business-hours`, `business-facts` and `place-line` libs with their tests, and `src/lib/church-facts.ts` (+ `church-facts-data.ts`), which maps Site settings' address, phone and email into the facts shape with `strict` on and the live facts ticked; no second facts store and no structured hours (the service time and office hours cannot become open spells honestly). **193:** Contact details (fills itself from Church details; office hours as typed; Call on the gold plate), progress toward a goal, Add our calendar (defaults to the Church Trac feed), cards with icons and steps on a path (the starter's neutral icon set), and the hub, each with a fixture, a thumbnail and a Playwright test; no live page changed. The thumbnail script takes the first fixture of a type (the contact card has two). Skipped: the newsletter block (no mail backbone), the hours and map blocks (Hours band and visit map), Latest video (would replace this site's own `youtube-feed.ts`; Home's Last Sunday shows the same upload), Documents (DocumentList and R2), and card 190 (Contact is already a builder page; Privacy did not render byte-identically with an empty zone, so it was reverted; the Blog index already has its own zone). `docs/agent/builder-blocks-more.md`.

_2026-10-27: shapes, the photo hero, wayfinding and the flow layer (starter cards 188 visual half, 189, 191, 192; Auburn rollout, package B)._ **188:** the shape tokens in this church's grammar (the standalone picture cut to the sanctuary's lancet, soft paper slab, indigo tile); `hero: board` not adopted, because this site has its own openers. **189:** `PhotoHero.astro`, `HeroVideo.astro`, `photo-hero.css`, `hero-video.ts` and `photo-hero.ts` (PORTABLE, with tests and `tests/photo-hero.spec.ts`); the Page opener gains a Style (Standard, the default, or "Photo with a short-facts card", named apart from the Layout's own "Photo behind the words"), the card, and two clip fields, `heroStyle` in `NON_STEGA_FIELDS`, the header overlays it; an empty card on a tall opener shows This Sunday from Site settings' service time. No page uses it; Home is Nathan's call (PENDING 0a). Wall: `/styleguide/photo-hero/home/` and `/page/`. **191:** the church's wayfinding, as built-in defaults (`src/data/wayfinding-defaults.ts`) until Site settings' new boxes are filled: four phone menu groups in the React menu (New here open on Home), where-next rows at the top of the footer (hidden on pages ending on the closing band, now `data-final-cta`), and a Sunday bar on Home and Visit whose line is the service time. No footer style switch: the poster footer stays. `docs/agent/wayfinding.md`. **192:** the flow layer installed with its tokens, BaseLayout wiring and motion wall; `layout.motion` stays `reveal` (PRODUCT.md principle 5), `docs/agent/animation.md`.

_2026-10-27: generic port cards 186 to 188, 197 and 198 (Auburn rollout, package A)._ `sync-check` finds the starter from `clients/` and refuses a silent self-check (card 186); the drifted Studio files (`studio-icons`, `studio-messages` and its test, `MessagesTool`, the kit guide) are resynced. The small generic libs of card 187 are installed with their tests (`cta-budget`, `page-switches`, `published-links`, `page-path`); only `publicPath()` in `Header.astro` is wired (the preview keeps Home's active state), plus search word breaks between the hero's and the closing band's two buttons. Not wired, on purpose: a one-accent-button budget (this site draws the gold plate by design), the page menu switches (hidden on `page`, the nav is curated), the second header button (Give is already the one header button), `CopyEmailButton` (unused here) and the own-newsletter switch (no such screens). Card 197: the page-weight spec with this site's own measured budgets, and the SVG path compactor. Card 198: the regex-backslash scan; `categorySingular` in `blog-derive.ts` is rewritten as two plain tests because the scan cannot tell `[^s]s$` from a class that lost its backslash. Card 188 (non-visual half): the one scale named from this site's own values, metric-matched fallback faces for Castoro Titling in the display stack, `shapes.css` imported, and the layout slots at their defaults. Nothing renders differently except the display font's stand-in while it loads.

_2026-10-26: the builder kit and empty optional buttons (starter cards 173 and 178)._ Eight smaller page-builder blocks so the church office can build an event or notice page on its own: text in columns, a row of buttons, one wide photo (no caption, per DESIGN.md), tabs, a countdown, a dated notice (good to know on soft paper, urgent on the indigo band), event details and a schedule. They are drawn in the church's grammar (Titling h2, gold rule over a hairline, UI-face labels, no boxes or rounded photos) in `src/components/builder-blocks/` and `src/styles/builder-blocks.css`. Event details reads the church's address from Site settings when no place is typed, writes the calendar file through the site's own `ics.ts` (which gained all-day events) and one schema.org Event per date. Skipped from the starter as duplicates: fold-out questions (`faqSection`), the timeline, the letter and cards with photos (`linkCardsSection`). The Event template now uses event details and a schedule, a new "Weekend or retreat" template uses both plus tabs and a row of buttons, the VBS template opens with a countdown, and two saved sections were added (Closed notice, Event details and schedule; not seeded yet). Card 178: `ctaBlock` requires its words and link only once the button is in use and has no `openInNewTab` default, and `CtaLink` draws nothing for an empty button (an unset new-tab switch keeps a same-site path in this tab). The CI content snapshot has no empty buttons, so no page changed. `studio-icons.ts`, `_seoFields.ts`, `src/pages/studio/index.astro`, `docs/agent/studio-kit.md` and the new `studio-stale-chunk.ts` (+ test) pulled forward from the starter (cards 169, 171 and 179: an open Studio reloads itself after a deploy).

_2026-10-26: Playwright installs time out instead of hanging (starter card 70)._ Three docs-only PRs across the family sat 40 to 60 minutes in "Install Playwright system libraries" on 2026-10-26: the runner's Azure Ubuntu mirror fed a normal 30-second `install-deps` at 29 kB/s, and the workflows had no timeout, so a stuck apt could hold a required check for GitHub's 6-hour default. Each install attempt now runs under `timeout` (180s for `install-deps`, 360s for a full browser download), so a crawling first try is killed and the retry resumes the partial download; the step has `timeout-minutes` (8 and 15) and the Playwright job 30.

_2026-10-26: Lighthouse on main tests /ministers/, not /staff/._ The full Lighthouse run (push to main and the weekly schedule; PRs run a six-page sample) still listed `/staff/` in `lighthouserc.json`. Since Staff became Ministers (2026-10-19) `/staff` is only a Sanity redirect, and the static server Lighthouse uses does not follow redirects, so every main run failed with ERRORED_DOCUMENT_REQUEST. The list now names `/ministers/`.

_2026-10-26: American spelling everywhere (starter cards 163 and 164)._ Nathan's call: every family site is American English. Starter cards 163 and 164 copied byte-identical (164 moves the shared Studio and site text to American spelling, including "check" for a checkbox and "Website inquiry" as the contact email subject, and makes `build-csp.mjs` fail when the CSP line passes 2,000 characters). This site's own strings had the same pass: text only, no field name, option value, key, slug or CSS class renamed. The live Sanity content was checked the same day and fixed where needed.

_2026-10-26: the drift check compares with the starter again._ `ci.yml` carried the starter's own "self-check" step, which runs `sync-check` with the repo as its own library of record, so every marked file always reported SAME and drift could never fail CI here. The step is now the one every other site runs: check out `NateJ45/ncs-astro-sanity-starter` at `main`, run `sync-check` with `NCS_STARTER_DIR` pointing at it, then delete the checkout before eslint and prettier. All 238 marked files match today.

_2026-10-23: bold looks bold and highlight is gold in posts (`fix/post-bold-highlight`)._

Testing #110 on Jonathan's draft showed bold still read as a faint gold band (close to an underline) and Highlight (`bg-accent/60`) was within a shade of the page. `.post-prose strong` is now `font-weight: 700`, synthesised from Castoro's one weight; Highlight renders as `<mark class="pp-hl">`, a 38% gold background cloned across line wraps. On paper the highlight becomes a gold underline (backgrounds do not print) and bold prints as bold. This also makes the imported posts' short bold runs heavier.

_2026-10-23: bold, italic and underline typed in the Studio now show (`fix/post-marks-authored`)._

Jonathan reported formatting not working in new posts. `prepareBody` (`src/lib/post-body.ts`) repaired Wix residue on every block: it dropped `underline`, dropped bold over 12 words and turned a short all-bold line into a heading-style point. Those repairs now run only on imported blocks (span keys `<key>s<n>`, written by `convert-body.ts`; Studio keys are random hex). `JournalPortableText` draws `underline` as `<u>`. Imported posts render unchanged.

_2026-10-20: starter card 150 synced (`feat/studio-sync-g`)._

Quick update tiles keep their colour edge flush at the top: the button was centring its inside (`ui/css.ts`). No site-owned edits; `sync-check` against starter main: 236 same.

_2026-10-21: Event JSON-LD gains `performer` and `offers` (`fix/event-offers-performer`)._

Search Console listed six non-critical Events suggestions (performer, endDate, eventStatus, offers, description). endDate, eventStatus and description were already emitted after the cutover (the warnings look like the Wix-era crawl); performer and offers were not. Both generators now add `performer` (the church, by `@id`); Sunday worship also gets a free `offers` (price 0, matching `isAccessibleForFree`). Calendar rows get no `offers`: a row can have a cost we are not told about. `schema-vocab.ts` learns the `Offer` type.

_2026-10-21: blog covers are 16:9 and larger (`fix/blog-cover-16x9`)._

The co-pastor asked for 16:9 covers because the sermon slide graphics were letterboxed in the old 9:7 box. The `PostRow` plain frame is now `aspect-video` and its picture column is wider (128 / 176 / 224 px at phone / md / lg, was 96 / 136 / 160), because the covers felt small next to the text. `cover-fit.ts` crops the legacy 940x726 series slides (band 1.15 to 1.40) and fills with near-16:9 covers, and still shows squares, portraits and panoramas whole. No schema change, no new field.

_2026-10-20: starter card 149 synced (`feat/studio-sync-f`)._

The bench (`harness/Surfaces.tsx`) and `studio-kit.md` changed. The bench imports `SuggestionCard` from `src/sanity/ai/WritingHelp.tsx`, but the writing-help feature is not installed in this site (no `lib/studio-ai.ts`, no `/api/studio/ai`), so that path holds a small unmarked copy of just the card (it first failed CI with a missing module). The private-page password input is not in this site either. `sync-check` against starter main: 236 same.

_2026-10-20: starter card 148 synced (`feat/studio-sync-e`)._

Quick update uses a wide pane: a tile grid, and a "How this goes" rail beside an open form from 860px; phones are unchanged (`QuickUpdateTool.tsx`, `ui/css.ts`). No site-owned edits; `sync-check` against starter main: 236 same.

_2026-10-20: starter card 147 synced (`feat/studio-sync-d`)._

The Checkup uses the whole pane: a count strip and the levels as columns (`CheckupTool.tsx`, `ui/surfaces.tsx`, `ui/css.ts`). No site-owned edits; `sync-check` against starter main: 236 same.

_2026-10-20: starter cards 145 and 146 synced (`feat/studio-sync-c`)._

Home is a full-width dashboard with a status rail (card 145: `HomeTool`, `HomeCards`, `ui/css`), and an empty Trash has a page of its own (card 146: `trashListItem()`; `structure.ts` now builds the Trash item with it and keeps the id `trash`). Also picked up the later `PostPhoto`, `types` and `trash` changes. `sync-check` against starter main: 236 same.

_2026-10-20: the Studio's own character (`feat/studio-character`)._

The Studio was neutral in form (a hairline marker, a plain line between steps). `brand.config.json` `studio.look` now names devices drawn from the building: a lancet-arch marker (the photo-frame arch, navy with a gold inner arch), a dashed gold connector, a faint coursed-stone tile behind featured panels, banner titles in Castoro Titling, and `motion: lay`, so numbered stones are set down one after another. The marker, texture and the font copy are written by `scripts/gen-studio-art.mjs`. `npm run check:look` (card 139) now reports the look as settled. Checked at 1280, 375 and 320.

_2026-10-20: the open mobile menu no longer scrolls sideways (`fix/mobile-menu-hscroll`)._

The Hannaford line along the sheet's foot is 130% wide and bleeds off both edges on purpose, but `.menu-scroll` (overflow-y auto, which makes overflow-x auto too) measured 431px inside a 375px sheet, so a finger could drag the whole menu sideways. `MobileNav.tsx` now clips it (`overflow-x-hidden`); `tests/menu.spec.ts` checks the scroll box clips sideways at 320, 375 and 390 (the page itself never overflows, which is why the reflow sweep missed it).

_2026-10-19: starter cards 139 and 140 synced (`feat/studio-sync-b`)._

Copied the starter's canonical files: toasts in the site's voice (card 140: `KitToastBody`, mini stones after Publish, `trash.tsx`, `css.ts`, `surfaces.tsx`, the `part=toast` bench) and `npm run check:look` (card 139: `neutralLookWarnings()`, `scripts/check-studio-look.mjs`). Card 138 (snapshot, live-watch) was already in. `check:look` still lists one neutral device here, the plain connector, which the next piece of work (the Studio's own character) answers.

_2026-10-19: CI builds from a pinned content snapshot (starter card 138; `ci/snapshot-build`)._

The Staff rename turned build, test, the e2e shards and the link check red on a docs-only PR, because CI built from the live dataset. Now `ci.yml`'s site build, `lighthouse.yml` and `visual.yml` run as `node scripts/snapshot.mjs run -- <cmd>` over `ci/sanity-snapshot.ndjson.gz`; `deploy.yml` still builds live; `live-watch.yml` checks the real site daily. Rules: `.claude/rules/tests-and-gates.md`.

_2026-11-05: the Report tool in the Studio (PORTS card 218)._ The church's numbers by Month, Quarter or Year against the same period a year before, in its own parts and words (`src/config/board.ts`: Overview, New here?, Sundays, Giving, Found locally, News and stories). First month 2026-10, counted from 2026-10-19 when the site went live, so earlier months read "Not tracked yet". Switch: repository variable `PUBLIC_BOARD_REPORT`, passed by `deploy.yml`. Numbers through the existing `SITE_DATA` binding.

_2026-11-05: GA4 events moved onto the shared layer (PORTS card 217, `port/card-217-events`)._ The site's own `SiteEvents.astro` and `track.ts` are replaced by the PORTABLE copies (`src/components/analytics/SiteEvents.astro`, `src/lib/track.ts`, `src/lib/event-kinds.ts`), and what only this site special-cased moved to `src/config/events.ts`. The events and parameters sent are unchanged (`outbound_click` and `download_click`, new in the shared layer, are switched off because Enhanced Measurement already counts them); `src/lib/events-map.test.ts` pins 52 links against what the old script sent. The privacy page's analytics sentence is now derived from the map and names every kind of event the site counts (it had left out app, social, calendar, form, 404 and script-error events).

_2026-10-19: GA4 event tracking level with Theology Matters and FRT (`feat/analytics-parity`)._

New `SiteEvents.astro` (delegated link classification: giving, contact, directions, video, app, calendar, social; form views, frame use, newsletter lead, search, reading depth, 404, JS errors), `src/lib/track.ts`, `tests/site-events.spec.ts`, privacy wording. No PORTABLE file touched. Detail: `docs/agent/analytics.md`.

_2026-10-19: Staff page renamed to /ministers; redirect loop fixed (`fix/ministers-redirect-loop`)._

The church renamed the Staff page's web address to `/ministers`. The Studio's safe-rename step filed `/staff` to `/ministers` and repointed the `/team/*` forwards, but the launch map still carried `/ministers` to `/staff`, so the two sent visitors back and forth ("too many redirects"). The live `redirect-ministers` document was removed (backup kept outside the repo), the rule came out of `fbcm-redirects.ts` (47 now), and a unit test fails on any two rules that point at each other. fbcm had never adopted the starter's live-page guard (`src/lib/redirect-guard.ts`, card 22 addendum), which drops any redirect whose old address is where a published page lives now; it is wired into `astro.config.mjs` with `page` and `journalEntry` addresses, so the same trap cannot loop the site again.

_2026-10-19: arch photos fetched at the width they are drawn (`fix/arch-photo-sharpness`)._

The /ministries window hero's side lights looked pixelated: each is 2.6 times taller than wide, so `object-fit: cover` draws a landscape photo about 4.6 times the light's width, while `sizes` described the light, and the browser fetched a 160 to 320px image for a photo drawn about 720px wide. `ArchFrame` now multiplies its `sizes` and srcset ceiling by that factor (`src/lib/cover-sizes.ts`, unit-tested), capped at the uploaded width, so every arch on the site gets enough pixels; at 1280 the side lights fetch 800px at 1x and 1600px at 2x.

_2026-10-19: new church photos (`feat/church-photos-2026-10`)._

Pastor Jonathan sent 26 photos; 16 went into the media library with title, alt, description and tags through the new `scripts/add-church-photos.mjs` (batch list `scripts/data/church-photos-2026-10.json`, source marker `fbcm-church-photos`, which `page-images.mjs` and `place-ministry-photos.mjs` now resolve beside the Wix one). Placed, backup-first: Youth (ping pong in the youth room, was two teens singing on a stage), Adult (a Life Group around a fire pit, was a fellowship breakfast) and Outreach (lunches carried into Muncie Central High School, was the Serve Your City team) on their ministry documents, and the Ministries hero's youth light (foosball, was teens at a card table), patched alone because the live page has drifted from its seed. The rest wait in the library (`docs/PENDING.md`).

_2026-10-19: Visitors card now reads GA4 and Search Console through studio-status (card 136)._

_2026-10-19: Studio complete, phase B (`feat/studio-complete-b`, starter card 137 wired in)._

PORTABLE files resynced to starter `dcb8d78`. `src/sanity/studio-tours.ts` holds the tours, the welcome and What's new (passed through `kit.config.ts`); `src/sanity/quick-jobs.ts` adds the Visitor, take down a banner, service time or phone, show or hide a staff member and two seasonal banners as data jobs (`src/lib/church-quick-jobs.test.ts`); six new guide pictures in `shots.ts`; four clips in `videos.ts` (sermon preview, banners and snow days, the Visitor, the service time) recorded with `tools/tutorial-videos/record.mjs`, and `tools/guide-shots/shots.json` for the capture script. The Phase A `guides/tours.ts` is gone.

_2026-10-19: the Studio covers the church's real weekly jobs (`feat/studio-complete`, phase A of the "Studio complete" pass; starter card 137 follows)._

`docs/agent/studio-plan.md` maps who edits (the office, the pastor), their weekly, monthly and seasonal jobs, and the Studio surface for each. Quick update gains "Post Sunday's sermon preview" (publishes under Sermon Preview, so the home page names the sermon), "Write a short news post" (FBCM Events) and "Post a photo" (card 125, now on, drafts only); the builders are in `src/lib/quick-updates.ts`, tested. The Sunday checklist gains the sermon preview, which ticks itself. Home's big buttons swap "Update the staff list" for "Add this month's Visitor". Seven new guides, a "Once in a while" category, shot blocks in eight guides (`src/sanity/guides/shots.ts`, card 130), 15 "How to" field chips (card 134), the guides' block type is now the kit's (`KitGuideBlock`) and `GuideView` passes `section` through. Tours and the welcome and What's new modals are written as data in `src/sanity/guides/tours.ts`; video scripts in `docs/agent/studio-videos.md`. Both wait on card 137.

_2026-10-18: the office builds its own pages (`feat/authoring-kit`, starter PORTS card 109)._

The starter's authoring kit came across: `authoring.ts`, `page-guardrails.ts` (and tests), `pageBuilderAuthoring.ts`, `PageBuilderInput.tsx` ("Insert a saved section": add a copy, or synced), `shoot-section-thumbnails.mjs`. Hand-merged: the `syncedSection` block and `LIBRARY_SECTION_TYPES` (a saved section can never hold a synced one), the insert menu's grid view and "Saved and synced" group, saved sections of up to 12 sections, `SECTION_ARMS` in `queries.ts`, the expansion in `SectionRenderer` (before the Ministry bands resolve, so a Ministry band inside a saved section works), the navigator adding every section of a set, and the spread on Home, custom pages and the page singleton helper. The church's own: 20 page templates in six groups (Visitors, Ministries, Life events, Church year, News and records, Blank), eight church-year saved sections (Advent and Christmas, Holy Week and Easter, VBS, Fall kickoff, Thanksgiving, Weather closing, Mission offering, Memorial), each written with Example: lines and Site settings placeholders, never invented facts; page rules that match the live pages (openers: hero, heritage, give or words; one hero; a nudge past 24 sections); three new guides; `/styleguide/sections/` with every block in fixed data and 29 thumbnails. No new collection: the church's sermons are YouTube's and its people, ministries, posts and forms already have types. The saved sections are not in the dataset yet: the seed script has only been run dry (`docs/PENDING.md` 1f).

_2026-10-18: the Studio becomes the church's own admin (`feat/studio-kit`, starter PORTS cards 106, 110, 111, 115 to 120)._

The starter's Studio kit came across byte-identical (`src/sanity/kit/`, `src/sanity/workflow/`, `src/lib/studio-*.ts` and their tests, the four `/api/studio/*` routes, `/build-info.json`, the owned `/studio/` page, `restore-doc` and `change-note`), with the church's settings in the site's own files: `src/sanity/kit.config.ts` (a Sunday checklist with two self-ticking jobs and two hand ticks for the YouTube livestream and the Church Trac calendar, Quick update's two banner forms built by `src/lib/quick-updates.ts`, two church Checkup rules, Your pages for every page by its menu name, four quick actions, the tour), `studioEdges.config.ts` (the cream-on-indigo wordmark, the church's words on the sign-in card), `brandIconArt.tsx` (four Studio icons redrawn from the goal glyphs: window for pages, door for the address, lamp for banners and posts, basin for staff and ministries), `tables.config.ts` (posts and staff as tables) and the Home banner (the tower mark, a row of lancets in gold, the name in gold). The interface keeps Nathan's 2026-09-22 choice of system sans; the rich-text editor now sets body text in Castoro. Changes beside the kit: `StudioLogo.tsx` deleted (never drawn in Sanity 6); `/studio` reserved; the Help desk list keeps its two church panels and the guides moved to the Site Guide tool, with seven new kit guides and a `GUIDES_FOR_TYPE` map; `deploy.yml` opens a `deploy-failed` issue on a failed run; `publish-due.yml` reads `SANITY_API_WRITE_TOKEN` and starts a deploy after a publish; the publish watchdog and the webhook filter skip the kit's bookkeeping types; `?share=` private preview links on `/preview`; Sanity's paid Releases and Scheduled Drafts screens switched off. Not done here: the authoring kit (card 109). What waits on Nathan: `docs/PENDING.md` 1f.

_2026-10-15: GA4 skips automated browsers (starter PORTS card 96)._ `GoogleAnalytics.astro` is re-synced from the starter (rule 4): the tag does nothing when `navigator.webdriver` is true or the user agent matches `HeadlessChrome|Lighthouse|PTST|GTmetrix|Speed Insights`. Our own Playwright and Lighthouse runs against production were being counted as visitors (194 in one day on another site). Real browsers are unaffected. Starter PORTS card 96.

_2026-10-13: one text/picture column split (`feat/column-split-card-91`, starter PORTS card 91)._

`globals.css` now carries the starter's `--split-text` / `--split-media` / `--split-gutter` tokens and the `.split` / `.split--media-first` classes, at FBCM's own ratio (words 7fr, picture 5fr, gutter `clamp(40px, 6vw, 104px)`, the Sunday band's numbers). `.split` sets only `column-gap`, so each band keeps its own Tailwind row gap. Adopted by the Sunday "Doors, parking and access" band (`SundayTimes`), "Our building" (`HeritageBand`, was 6fr/5fr) and the pastors' letter (`PastorsLetter`, picture first, now from `lg` instead of 901px). Tried and backed out: the pledge, whose liturgy lines wrapped at 7fr. Left alone on purpose: `ImageText` (the picture's shape picks its column count), the page hero's window, the home bands (words beside lists, not pictures) and the goals nave. `scripts/measure-columns.mjs` and `scripts/lib/column-alignment.mjs` came from the starter (PORTABLE). At 1280 on `/`, `/visit/`, `/who-we-are/`: 7 misaligned before, 6 after; `/visit/` picture-right spread 40.7px to 0. Screenshots: `_vault/attachments/column-split-2026-10-13/fbcm/`.

_2026-10-13, the production second factor everywhere, `audit:data`, and nested dry-run paths (`chore/gotcha-ports-production-writes`, starter PORTS cards 86 and 95)._

The synced `sanity-lib.mjs` (#62) already refused `--apply` on `production` without `NCS_PRODUCTION_WRITE=yes`, but only for scripts built on it that write under `--apply`. The rest now get the same rule through `scripts/lib/production-write.mjs` (new, not PORTABLE): `seed-core` (now dry by default; `--apply` writes), `seed-pages`, `apply-asset-patches` and `import-content` (both now dry by default), and the seven scripts that import sanity-lib but write under their own `--write` flag (connect-ministries, place-ministry-photos, set-ministry-goals, settings-placeholders, retire-contact-page, retire-featured-flag, retire-sitesettings-fields), which the lib's `--apply` check never saw. The two module seeds and the ten archived ones are dry by default and carry the check inline, reading the variable before `dotenv` copies `.env` into `process.env`. `scripts/lib/production-write.test.mjs` proves the refusals in child processes against `https://example.invalid`, never production. The starter's card 95 audit came across unchanged (`npm run audit:data`, `backfill-array-types`, `array-types`, `load-schema` and their tests); its first run read 236 documents and found nothing, so no backfill or unset was needed. `seed-pages` now prints every changed nested path in PENDING.md's notation and warns when an open "apply only after" item holds one back (`scripts/lib/field-diff.mjs`, vault gotcha `dry-run-summaries-hide-nested-fields`), and both seeders now treat Sanity's `_system` key as a system field, which had made every live document look changed. Rules: `.claude/rules/schema-and-data.md` "Data-script safety", with a pointer in `live-writes-and-handoff.md`; the open question of who sets the variable is in `docs/PENDING.md`.

_2026-10-13: SanityImage srcset ladder starts at 160w (starter PORTS card 93)._

The srcset ladder in `SanityImage.astro` now comes from `src/lib/imageLadder.ts` (new, with `imageLadder.test.ts`) and runs `[160, 240, 320, 400, 600, 700, 800, 900, 1200, 1600, 2400]`. It started at 400w, so small slots downloaded 1.4 to 2x the bytes they painted. A slot that needs 400px or more picks the same candidate as before (asserted in the test). When `sizes` is passed and readable, steps below 75% of its smallest slot are dropped. `SanityImage.astro` is not `PORTABLE` (this site's copy has its own props), so this is a hand-applied three-line change from starter PORTS.md card 93. Live image bytes before and after are in the PR.

_2026-10-05, the publish watchdog (`ci/publish-watchdog`, PORTS.md card 89)._ A bulk publish at 20:31 UTC fired about 29 `sanity-publish` dispatches in 8 seconds; the concurrency group cancelled all but two (by design), those two each waited 5 to 15 minutes for a hosted runner during a GitHub Actions incident for a two-second `gate` job, and the surviving deploy was cancelled by a newer queued run, so the content went live 52 minutes after the publish and nothing alerted anyone. New `.github/workflows/publish-watchdog.yml` (every 15 minutes, 5 minute timeout, `actions: write` + `contents: read` + `issues: write`) runs `scripts/publish-watchdog.mjs`: it compares the newest published change in Sanity (non-cached API, no token) with the start of the last successful Deploy run, retriggers `deploy.yml` (a `workflow_dispatch` on the default branch, via `GITHUB_TOKEN`) when a publish has been unserved for over 10 minutes with no Deploy run queued or running (at most twice per publish), and opens one issue, "Publish is not reaching the live site", after 30 minutes, closing it when the site catches up. Judgement call: the 10 minutes counts from the publish, not from the last deploy's start, so a lost run whose predecessor began minutes before the publish still heals. `deploy.yml`, `ci.yml` and the required checks `build` and `test` are untouched. Tests: `scripts/lib/publish-watchdog.test.mjs` (15). Runbook: `docs/agent/deployment.md`, "Publish watchdog".

_2026-10-05, the God glyph redrawn as a triquetra (`fix/trinity-shield-glyph`)._ The first drawing, a triangle in a circle, read as incomplete to the church; it is now a triquetra (Trinity knot) of three overlapping loops, built from one lens path rotated 0, 120 and 240 degrees so every stroke is still a direct child with `pathLength`. A Shield-of-the-Trinity drawing (three nodes and a centre) was tried first and was too busy at 40px. `belief-glyphs.ts` is unchanged (the glyph is still named `trinity`).

_2026-10-05, line glyphs beside the Basic Beliefs subheadings (`feat/beliefs-icons`)._

The church asked for small icons beside the six subheadings of /beliefs' "Our Basic Beliefs" band, to break the section up. `src/components/church/BeliefGlyph.astro` draws six 2px line glyphs in `BuildingGlyph`'s language (48x48 box, `.building-glyph` stroke, currentColor, aria-hidden, the same first-view draw): a triquetra, the Trinity knot (God), a shoot with two leaves (Creation and Humanity), an outlined cross (Jesus Christ), a flame with an inner flame (The Holy Spirit), a sun over a horizon (Salvation), a cup holding a drop (Baptism and the Lord's Supper). **No schema field and no dataset write:** `src/lib/belief-glyphs.ts` derives the glyph from the heading text (stega-cleaned, curly and straight apostrophes and case normalised; an unknown heading gets none, never an error), and `RichTextSection` turns it on only when the band's own heading is "Our Basic Beliefs" (that band has no anchor), passing `glyphs` to `RichBody`, so every other rich-text band renders as before. The h3 becomes a flex row (`.rt-hg` in `ledger.css`): glyph 32px at 375px and 40px from 768px, to the left of the text at every width, text span `min-width: 0` so nothing scrolls sideways. Unit suite `belief-glyphs` (5 tests). Parity: only `scripts/.parity/beliefs.html` was recaptured; 19 other pages that inline `ledger.css` differ from their baselines by the stylesheet byte-count comment alone (+219 B), checked line by line. Rule 20 grep prints nothing.

_2026-10-05, long quotes on the gold quote band (`fix/long-quote-section`)._ The church secretary put the 2005 ABCUSA identity statement into /beliefs' quote band as one string: paragraphs separated by blank lines and four bullet lines. White-space collapsed, so it rendered as one run-on paragraph in display italic, about 1,070px tall at 375px. The fix is in rendering only (no schema change, no dataset write): `src/lib/quote-text.ts` parses the string into paragraphs and lists (stega-cleaned for structure and counts, the run put back on the last text), and `QuoteBlock.astro` draws a multi-block quote as `<p>` and a real `<ul>` at reading size (`text-item`, 1.6 leading, 62ch, band-ink dot bullets). A quote that is one paragraph renders as before, so every other quote band is byte-identical (parity: the only diff on any other page is the inlined stylesheet's byte-count comment, +766 B of new utility classes, 137,931 B against the 147,456 B ceiling). The band is now about 993px at 375px and 768px at 1280px. Tests: `src/lib/quote-text.test.ts`.

_2026-10-05, the church removed the Visit page's "Good to know" band._ Jonathan's content review (one bulk publish at 20:31 UTC) took the band off `/visit`; its four questions remain in the full FAQ, and Nathan confirmed the removal stands. `tests/visit.spec.ts` lost the "Good to know answers four questions in the open" test and the band's name in the 320px overflow loop; "Your children" keeps its coverage, updated to the church's new subheadings ("Ages and rooms" became Nursery Care (104), Family Room (105) and Children's Church (102), and the nursery line was reworded). Note the pattern: `tests/visit.spec.ts` pins the live Sanity copy, so every church edit to `/visit` can redden CI. CI had gone red on `e2e (shard 2/3)` because the build reads live Sanity content. Loose ends: `scripts/pages/visit.mjs` still seeds the band, so a re-seed would bring it back (drop it from the seed before running `seed-pages` for Visit), and the `/visit` parity baselines predate the removal (recapture on the next render-neutral check).

_2026-10-03, the Playwright image cache now reports what it saves (`ci.yml`, CI only)._ Two small steps in the `e2e` job count the fixture's `misses.log` before and after the tests and print, per shard, how many images the shard fetched from Sanity this run (log and run summary): a warm run should show 0. The cache key is deliberately unchanged. The three shards share one key (`test-images-<os>-<run id>`), so each run only the first to finish can save (`Unable to reserve cache` in the others), and on stonesteps-50k that did cost something: one shard re-fetched 19 images every run until each shard got its own key. Here it has not: the PR's own run restored a shared cache of all 206 images (7.7 MB) and every shard fetched 0, so per-shard keys would have tripled the cache writes (about 23 MB a run, against GitHub's 10 GB cap) for no measured gain. If a shard ever shows a non-zero count on a warm run, key that cache per shard (the comment in `ci.yml` says how). The report step ends its counts with `|| true`, because Actions runs steps under `bash -e` and `grep -c` exits 1 when it counts zero; without that a shard with no cached images would fail the step (found and fixed on stonesteps-50k first). `build`, `test` and every job name are untouched.

_2026-10-03, the Impeccable design audit fixes (`fix/design-audit-2026-10-03`). This file is the decision record; the repo has no separate DECISIONS file._

Six findings from the audit of the live site, fixed in one PR. **Judgement calls, each easy to revert:** (1) the Staff hero's two portraits now use the lancet's own 100 / 150 frame instead of the triple window's tall side-light 100 / 260, because at 100 / 260 each 2:3 photograph was drawn 1.7 arches wide and the pointed head took the hair and the sides of the faces; revert by deleting the `.hw-window[data-count='2'] .hw-side` rule and the three `windowOrder.length === 2` branches in `Hero.astro`. (2) The gold pastors band keeps its colour but its introduction (the church's words, unchanged) is set on a paper panel with an indigo top rule, in two columns from 900px, because DESIGN.md keeps gold to a fill; revert by deleting the `.sg-gold` rules in `globals.css`. All three staff bands' headings are now top-aligned with the introduction rather than at its foot. (3) Tap targets are lifted with an invisible `.hit-44` hit area rather than padding, so no underline or spacing moved; the Footer's small-print rail has 9px and 16px more room below `sm` so three 44px areas meet instead of overlapping. Links inside a sentence of body text stay as they are (WCAG 2.5.8 exempts them): the YouTube channel link on Visit and the deacon chair address on Staff. (4) The 165 off-ramp font-size findings were cleared by documenting the 34 sizes the CSS really uses in DESIGN.md's front matter and folding seven accidental ones into their neighbours (0.65rem to 0.6875rem, 0.96875rem to 0.9375rem, 0.9875rem to 1rem, 18.5px to 1.125rem, 1.3rem to 1.3125rem, 2.1rem to 2.125rem, 4.6rem to 4.5rem); the fluid display sizes were NOT consolidated onto the named tokens, which is a design pass of its own. Studio and preview tooling, the print-only greys and the `convert-body` regex strings are ignored in `.impeccable/config.json`. The two coloured side stripes became a top rule (church-app phone rows) and a full outline (journal tip callout). (5) The back-to-top button shows only while scrolling up and fades after 2.5s, so it no longer sits on the end of every line of text on a phone; it stays in the tab order and shows on focus. Page length was left alone; heights are in the PR.

Numbers (390px, scripts/measure-tap-targets.mjs, Home + Visit + Staff): links and buttons under 44px **79 to 0**, plus 2 inline-in-sentence links exempt; 0 stolen-tap warnings from hit-testing. `impeccable detect --json src`: **225 findings to 1** (the `em-dash-overuse` advisory in `PreviewLayout.astro`, internal preview, left as agreed). `PRODUCT.md` now says where the 44px promise holds; about 36 links on Ministries, History, Blog, Give, Contact, Architecture and Privacy are not yet there (`docs/PENDING.md` 1e). New: `scripts/measure-tap-targets.mjs`, `.impeccable/config.json`, the `.hit-44` rule. `scripts/.parity/` was recaptured because every page's inline stylesheet and footer markup changed on purpose.

_2026-10-03, resync with starter card 80 (`resync-card-80`)._

Took the starter PR #75 copy of `scripts/sync-check.mjs` byte for byte (12,321 bytes, same sha256): `SKIP_DIRS` gains `'_worktrees'`, so the walker no longer descends into `_worktrees/<name>/` copies of the repo. Against the PR #75 starter worktree the run went from `85 same, 1 drifted, 0 missing (86 marked)` in a clean worktree (the one drift was `sync-check.mjs` itself) to `86 same, 0 drifted, 0 missing (86 marked)`. In the main checkout, which has live worktrees under `_worktrees/`, the old script reported `85 same, 1 drifted, 169 missing in starter (255 marked file(s) checked)`, every extra row a `_worktrees/...` path. No workflow touched: `ci.yml` only self-checks (`node scripts/sync-check.mjs` in the `static` job, the repo as its own starter), so this is safe to merge before or after starter PR #75. `docs/claude/ports-and-portable.md` Known drift section updated to the new counts.

_2026-10-03, resync with starter cards 75 and 76 (`resync-cards-75-76`)._

Took the starter's `tests/fixtures.ts` (comment header only; now carries the `PORTABLE:` marker), `tests/smoke.spec.ts` (adds the card 58 localhost GA test) and `playwright.visual.config.ts` (timeout read from `PLAYWRIGHT_WEBSERVER_TIMEOUT_MS`, default 180000). fbcm's two Wix-migration URL tests moved unchanged from `smoke.spec.ts` to the unmarked `tests/site-urls.spec.ts` (chromium project only; `smoke.spec.ts` also runs on `webkit-iphone`, the new file does not). `.github/workflows/visual.yml` gained one `env:` line on the `Run the visual suite` step, `PLAYWRIGHT_WEBSERVER_TIMEOUT_MS: '600000'`, which keeps the 600 s budget the config used to hard-code. `sync-check` 76 same / 9 drifted / 85 marked became 81 same / 5 drifted / 86 marked against starter 916f53a; the remaining five are the preview-morph, preview-stega and redirects files, where fbcm is ahead. Only CI can prove the `visual` job still builds inside its timeout.

_2026-10-03 — Un-mark three site-specific files (`unmark-site-specific`)._

Removed the `PORTABLE: canonical copy` marker from `scripts/audit-studio.mjs`, `scripts/generate-llms-full.mjs` and `scripts/lib/render-og.mjs`: each carries content that is legitimately per-site (church fields, the brand-config identity fallback, the FBCM palette and Castoro Titling), so a byte-exact check could never pass (starter PORTS.md card 35). Files otherwise unchanged. `src/lib/page-checks.ts` differed only in two comment examples (/blog and /post for /journal), so it was synced to the starter's copy and stays marked. `sync-check` against starter `origin/main` 001b7ae: 76 same, 9 drifted, 0 missing (85 marked); the 9 are the AHEAD and mixed files listed in `docs/claude/ports-and-portable.md`.

_2026-10-03 — Sync of drifted PORTABLE files (`sync-portable-files`)._

`sync-check` read 70 same, 16 drifted, 2 missing in starter. Two drifts were STALE and are now byte-identical to the starter: `src/components/analytics/GoogleAnalytics.astro` (card 58, GA4 fires only on the production hostname) and `scripts/check-live-links.mjs` (card 42 addendum, walks every published document). Result: 72 same, 14 drifted, 2 missing. The other 14 drifts and the two missing files are fbcm AHEAD or site-specific and were left alone on purpose; the per-file reasons are in `docs/claude/ports-and-portable.md` ("Known drift").

_2026-10-03 — Claude setup rollout (starter PORTS.md card 71, full adoption)._

Added the two PORTABLE files from the starter, byte-identical: `.claude/settings.json` (tracked deny rules for force-push and `git reset --hard`) and `docs/claude/family-conventions.md` (shared code conventions plus Working-with-Claude habits). `CLAUDE.md`: the "Code conventions" section became "Family conventions", which imports the shared file and keeps three repo-specific deltas (the foundation vs safe-to-edit file list, the dependency rule 8 reference, light-only). This brings the Working-with-Claude habits (desktop app, Plan Mode, confirm before installing, plain-language design, real-browser verification) to this repo for the first time. `sync-check`: both new files SAME, the 16 drifted and 2 missing files are unchanged from before.

_2026-10-03 — Combined CI speed-up (`exp/ci-combo`: link check job, weighted shards, node_modules cache in the shards)._

Three of the five measured experiments paid and are combined here; see the entries below for the first two. The third: the `e2e` shards restore `node_modules` from `actions/cache` keyed on the lockfile hash and run `npm ci` only on a miss (restore 9-11s against 28-38s). Did NOT pay and are not in this change: the Astro/Vite build cache (the cache is 1.4 MB and the build step did not move), the Playwright container image (about 10s of setup saved per shard, the tests no faster) and Lighthouse reusing the CI build (about 220s less runner time but no wall-clock change, and it would audit the fixture build instead of the live-feed one).

_2026-10-03 — The link check leaves the critical path (`exp/ci-f`)._

`site` used to end with the 35-50s link check, and the `e2e` shards `needs: [site]`, so no shard could start until the links had been checked even though they only need the uploaded `dist/client`. `site` now ends at the upload; a new `links` job (checkout, `npm ci`, download the artifact, `npm run check:links`) runs in parallel with the shards, and `build` needs `static` + `site` + `links`, so it is still a gate under the same required-check name. Measured on the experiment PR against unchanged `main` the same day: see the PR description.

_2026-10-03 — The Playwright shards are balanced (`exp/ci-b`)._

`--shard=N/3` gives each shard a contiguous block of an EQUAL NUMBER of tests, in project order (chromium, then chromium-scrollbars, then webkit-iphone), and the tests are not equal: the 160 reflow tests are 45% of the summed test time. Per-test timings from a CI run (`--reporter=json`) showed the three shards' test steps at 109s / 185s / 251s. `PWTEST_SHARD_WEIGHTS: '268:181:125'` (colon separated, an internal Playwright variable read in `cli/testActions.js`) resizes the blocks to 352s / 353s / 351s of summed test time with no test touched or removed; the blocks always partition the whole list, so a stale weight unbalances the shards but cannot drop a test. Measured test steps after: 179s / 166s / 184s and 180s / 180s / 167s. When many tests are added, re-run with `--reporter=json` and re-cut the blocks.

_2026-10-03 — CI goes parallel and sharded (`ci/speedup`, PORTS.md card 70)._

`ci.yml` was `build` (checks, then a build) and `test` (a 286s Playwright browser install, then Playwright whose webServer built the site a second time): 647s average, the `test` job 1056s. It is now `static` and `site` in parallel, `e2e` in three Playwright shards that download the `dist/client` artifact `site` uploads (`PLAYWRIGHT_SKIP_BUILD=1`, so `playwright.config.ts`'s webServer only serves) with the browsers cached by Playwright version, and two aggregator jobs named `build` and `test` so the check names are unchanged. Nothing in `deploy.yml` or the other workflows references a CI job name, so the production deploy is untouched. Two things to know: the `site` build now carries the fixture env the webServer used to set (so the shards see fixed YouTube, calendar and Church Trac data), which means the link check scans that fixture build rather than a live-feed one; and `lighthouse.yml` now runs only on a path filter (one URL per template on a PR: `/`, `/visit/`, `/blog/`, one post, `/privacy/`, `/404.html`; the full nine on push to `main`, a weekly Monday cron and dispatch), with `lighthouserc.json` assertions and `env` untouched. `visual.yml` gained the same `paths:` filter on `pull_request` as on `push`.

_2026-10-03 — The architecture page comes back (`feat/architecture-page`)._

**`/architecture` is a page again, quietly.** Jonathan asked for the old Wix architecture page on the new site; the church is holding an event that takes donations for the building's upkeep, and the page is part of that appeal. Nathan's view is that a church should not lead with its architecture, so it is out of the way by design:

- **Built from the page builder, no schema change, and compact.** `scripts/pages/architecture.mjs`: the brown heritage opener (the church's "Our building" and its own paragraph, and the 1927 Hannaford rendering as gold line art that paints itself in from the left over about eight seconds, starting at once: a new "drawing form" of `HeritageOpener.astro`, drawn whenever the opener carries no photograph, using the footer's baked rendering as a mask, a registered `--ho-paint` custom property and no JavaScript; still under reduced motion, tested in `tests/motion.spec.ts`), one "Late Gothic Revival" band beside the facade holding all four of the old page's paragraphs, a gallery of four named photographs ("Four things to look for"), one "How it was built" band (an old congregation photograph in an arch beside two paragraphs lifted verbatim from the history capture, with the $338,000 cost and $166,000 mortgage, then a small "Caring for the building" heading and paragraph), and a closing band whose line is Site settings placeholders. A first cut had eight bands including an "At a glance" ledger and separate style and care bands; Nathan found them oversized for the little content, so they were merged (6,544 px tall down to 5,347). The Wix page was about 150 words; everything on it is kept, and the only new sentences are the gallery captions, the care paragraph and the closing line, all listed for the church's approval. Six new `architecture-*` entries in `scripts/data/page-images.json` (all media-library photographs).
- **The redirect came off.** `/architecture` had been a permanent redirect to `/visit#building`; it is removed from `src/lib/fbcm-redirects.ts` (49 to 48, test updated) so the page can answer. Visit's own "Our building" band is unchanged.
- **Footer, not the header menu.** The page's own "Show in the footer" switch is on (`addToFooter`); it is in no header or mobile menu. Also linked from History's 1921 to 1929 band (a button) and from Give's "What your gift supports" (one sentence and a link). `scripts/link-architecture.mjs` made those two edits as a targeted, backup-first patch rather than re-running `history.mjs` and `give.mjs`, because a re-seed would overwrite those pages' live `{service time}` / `{address}` placeholders with literal text. (The modules carry the same edits, so a future full seed agrees.)
- **No event is named yet.** The closing band points at `/events` and `/give`; name the event once the church gives its date.

_2026-10-01 — A rebuild the moment YouTube schedules Sunday's broadcast (`.github/workflows/this-sunday.yml`)._

The hero's "This Sunday" line names the sermon of the broadcast scheduled on YouTube, but the page is built, so the line only appeared on the first build after the broadcast was posted. On 2026-09-30 the broadcast went up at 1:50 pm, after that day's last build, and Thursday's 8 am scheduled rebuild had not fired by 9 am (GitHub's scheduler is best-effort). The new workflow runs at :12 and :42 every hour Wednesday to Saturday: it fetches the feed (`scripts/fetch-youtube-feed.mjs`), finds the coming Sunday's broadcast with the same `upcomingBroadcast` the home page builds with, fetches the live home page, and starts `deploy.yml` only when the page's hero has no `data-sunday-sermon` for that Sunday (`scripts/check-this-sunday.mjs`, rule in `scripts/lib/this-sunday-check.mjs`, 5 tests). Guards: a fetch failure reads as not stale, and no deploy is started if one began in the last 90 minutes. It uses the workflow's own token (`actions: write`), so no secret was added. Set the `SITE_URL` repo variable at the cutover; until then it checks the workers.dev address.

_2026-09-30 — CI green again: WebKit reduced motion, home CLS, visual baseline (PR #6)._

All three red checks had been failing on `main` since the 2026-09-28 motion pass. None reproduced on a Windows machine, so each was diagnosed on a throwaway CI branch (since deleted) that printed what the runner actually saw.

- **`test` (webkit-iphone only): stuck transitions under reduced motion.** `motion.spec.ts`'s "nothing on the home page is animating" found every animated element "running". WebKit did apply `reduce` (`matchMedia` and a CSS probe rule agreed), but 289 CSSTransitions on `tab-size` sat at progress 0 two seconds after load, and the count kept growing. The global reset's `transition-duration: 0.01ms` gave every element a transition (`transition-property` defaults to `all`), and WebKit never advances a 10-microsecond one; each stuck transition holds its property at the OLD value, so a real iPhone with Reduce Motion was exposed too. The reset now sets transition duration AND delay to 0s, so no transition is created. Animations keep 0.01ms (Radix waits on `animationend`). See accessibility.md.
- **`lighthouse`: home CLS 0.02 to 0.60, about one run in four.** A saved Lighthouse trace named the shift: the phone-width wash behind the hero text (`.hero-entry-stagger::before`) moved from y=483 (340px tall) to y=11, score 0.566. The two inline `__liveSunday()` calls sat INSIDE the text block; an inline script pauses the HTML parser, a slow machine paints at the pause, and the block was painted holding only its dated line, then grew. One call now runs right after the block closes (still before the hero paints, and outside the stagger's children). Ruled out first, by measurement: a late font swap and CPU/network throttling. After: 10 of 10 CI Lighthouse runs at CLS 0 to 0.025. Rule: no inline script inside a block whose painted size something else depends on (performance.md).
- **`visual`: stale styleguide baseline.** The page had intentionally grown 518px (slideshow and word rise on 09-27, the one-photo hero fixture on 09-28) after the 09-27 baseline; regenerated on CI with `visual.yml`'s `update: true`.

_2026-09-29 — `npm run dev` works on Windows again (starter PORTS.md card 60)._

`@sanity/astro`'s dev-only `sanity:module-dedupe` plugin built its aliases with a forward-slash regex, so on Windows `sanity` resolved to `node_modules/sanity/package.json` and `astro dev` died with `Build failed with 346 errors` (`[MISSING_EXPORT]`). Added the PORTABLE `src/lib/sanity-dedupe-alias.ts` (+ test) from the starter and wired `fixSanityDedupeAlias()` into `vite.plugins`. Verified: dev ready, `/` and `/studio/` return 200, the Studio hydrates, and a production build is byte-identical with and without the plugin. Do not use `SANITY_ASTRO_DISABLE_MODULE_DEDUPE=1` instead (the Studio then fails to hydrate). Notes in docs/agent/stack-and-config.md.

_2026-09-28 — Every opener's headline rises; one photo pushes in once (`feat/motion-openers`)._

**The home hero's word rise, carried to every page-opening h1.** Nathan approved two extensions of the hero motion pass, site-wide:

- **The word rise on every page opener but the post page.** One renderer, `src/components/RiseWords.astro`, draws a headline's words from `src/lib/hero-words.ts` (which gained `plainWords` and `splitAtAccent`, unit-tested) with the hero's timing: the photo and split heroes (now through the component, their markup byte-identical), the window hero (whose closing accent line, Visit's "ON SUNDAY", rises inside its own `<b class="hw-close">` with the count continuing), SectionHeading's h1 (the text-only hero, /history, /give, the 404, privacy), the journal `Opener` (/blog, the archives, the scripture index), What's On, the ministry newsletters, and The Visitor as an h1. Only the words move: the hero keeps its stagger, and nothing else in any opener gains an entrance. The post page is left whole, because its h1 is the shared view transition's landing and two motions on one title would fight. LCP, measured before and after at mobile with a throttled CPU and network (medians of three): /blog 1316 to 1312 ms, /events 1168 to 1184, /kids-corner 3872 to 3892, /history 1280 to 1296, /who-we-are 3284 to 3328; all noise, no LCP element changed (the lede or a photograph is always larger than any one rising word).
- **One slow push-in on a single-photo hero.** `.hero-still`: scale 1 to 1.05 about the hotspot over 5 s, eased out, `forwards`, reduced motion still. Five seconds rather than the twelve first proposed, so WCAG 2.2.2 needs no Pause control. The contrast gate freezes it at scale 1; the end state was checked once at 1.05 too. No page in the dataset draws this branch today, so `/styleguide` gained a one-photo hero fixture where it is seen and tested.
- Tests: `tests/motion.spec.ts` covers the rise on /who-we-are, /visit, /blog, /events and /history (and still under reduced motion), the post page's h1 left whole, and the push-in (moves, ends at 1.05 and stays, about its hotspot, no animation under reduce).

_2026-09-27 — The hero moves (`feat/hero-motion`)._

**More scenes, faster, and the pictures really move.** The home hero was a CSS-only cross-fade of up to six frames at 8 s each, and every frame named a Ken Burns keyframe (`hero-kb`) that had been deleted on 2026-09-19, so the zoom had silently not run since. Nathan asked for more motion. Now:

- **Beats and moves** (`frameBeats()` in `src/lib/hero-frames.ts`, unit-tested): frames hold LONG (5 s) or SHORT (3 s), frame 1 always long, then long, short, short, and the last long from four frames up (twelve frames: long on 1, 4, 7, 10, 12). Every frame moves for its hold plus the 0.7 s dissolve, cycling push-in, drift-left, pull-out, drift-right, with zooms (1 to 1.13) heading for the editor's hotspot. `frameAnimationDelays` and its tests went with the cross-fade.
- **A sequencer script** in `HeroBackground.astro` replaces the four cross-fade keyframes, the `few-frames` modifier and their long arithmetic comment: it moves `is-current` along the frames (the dissolve is a CSS transition, the incoming frame on top), inserts frames from the `<template>` one ahead after `load`, waits for each image to decode before showing it (a late one lengthens the hold, the current move slowed rather than stopped), pauses while the tab is hidden, and rebinds across View Transitions. Frame 1 is still the eager, high-priority LCP image and is server-rendered current, so it needs no JavaScript to show or to move.
- **Pause** still meets WCAG 2.2.2 and now stops the moves as well as the sequencer; hover and focus no longer pause it (a resting cursor over a full-screen hero froze it).
- **Scroll parallax** in CSS only: the frames' wrapper drifts down a third of the hero's height as it scrolls out, on its own view timeline. The photo hero's section became `overflow-clip`, because `overflow: hidden` made it a scroll container and the view timeline then never moved.
- **The headline rises word by word** on the photo and split heroes, after Highland Park Presbyterian's hero, in CSS: each word clips and rises 101% to 0 over 800 ms on quint-out, 60 ms apart from 150 ms; the h1 itself no longer fades, and the lede, facts and buttons follow once the last word has mostly landed (from `--hero-words`). The words come from the new `src/lib/hero-words.ts`, which splits the stega-cleaned headline and puts the run back on the last word. The window hero is unchanged.
- **Data, not applied:** the hero's photo cap went from six to twelve; seven new frames were added to `scripts/data/page-images.json` (all from the media library, with alt text and hotspots on the faces) and `scripts/pages/home.mjs` lists the twelve in Nathan's order. Deploy first, then `--apply` (docs/PENDING.md).
- **The words got their own backing.** Measured word by word, the headline fell to 2.67:1 over the styleguide's stained glass, and a sweep of every hero text over the twelve frames at three widths failed 81 of 432 checks. Nathan chose option 1, deepening the scrim where the words sit: a slideshow hero's content wrapper carries a dark `::before` that follows the words (0 of 432; tightest 1.12x). The same night it was taken to the screen's left edge (on screens wider than 87.5rem it had stopped at the centred wrapper and drawn a hard vertical line, which Nathan spotted) and deepened a little for the taller stack the service line makes (0 of 468, tightest 1.06x). The twelve-frame apply also published the unapproved service line under the Sunday time (the dry run named only the hero section); it was taken off with a backup within the hour, and `home.mjs` now writes it only behind `SERVICE_NOTE_APPROVED`.
- Tests: `tests/motion.spec.ts` reads the word rise off its own clocks and gains the slideshow (advances, moves, Pause holds frame and transform, Play resumes; reduced motion one still frame, nothing inserted). The styleguide's photo hero fixture has six frames.

_2026-09-27 — CI green again: link check, visual timeout, Back restoring off by the font reflow (`claude/mobile-menu-scrolling-de2uwr`)._

**Three failures that had kept `main` red since 2026-09-25/26, none from the day's menu work.** (1) `npm run check:links` reported the 170 PDF links under `/files/` as 404: since 2026-09-26 they are a Worker route (R2), which a static link check of `dist/client` cannot see, so `/files/` joins `/api/` and `/preview` on its skip list (the route itself is covered by `file-url` unit tests). (2) The visual job timed out at 180 s building the site before its one screenshot; `playwright.visual.config.ts` now allows 600 s like the main suite (PORTS.md card 37 note). Its baseline is stale since 2026-09-24 (the header search button, the Connection Card band), so it is regenerated on a runner through the workflow's own `update` input, never on a laptop. (3) `tests/transitions.spec.ts`: Back to `/blog` came back 60px off because the router restored the position into a page still set in the fallback font, and scroll anchoring moved it when the webfonts landed (each page's inlined sheet, `@font-face` included, is replaced on every swap). `BaseLayout.astro` turns `overflow-anchor` off from the swap until `document.fonts.ready` on a traverse only: 12/12 runs green, 2 of 3 red before; upstream note in PENDING. Parity baselines recaptured for the menu pass's CSS (+473 B, the CSS line only, 175/175 at the fixpoint).

_2026-09-27 — The mobile menu folds (`claude/mobile-menu-scrolling-de2uwr`)._

**The open menu fits a phone's first screen again.** It had grown to about two screens of scrolling (15 rows once News gained The Visitor and the two newsletters), with the Sunday time, the phone and Give at the far end. Three changes in `src/components/MobileNav.tsx`, all Nathan's call: (1) the rows went one type step smaller with less padding, every row still a 44px target; (2) a dropdown group's label is now a button (`aria-expanded`, `aria-controls`) that folds its pages away, starting open only when the visitor is on one of its pages, which reverses the 2026-09-24 "always open" choice below; (3) Give keeps its place in the foot but is `position: sticky` to the bottom of the scrolling sheet (`.menu-give` in globals.css fades it up from the indigo and clears the home bar), so it waits on the screen's bottom edge until its own place is reached, and there is still only one Give. The same day the stained glass behind the top of the sheet stopped growing when a group unfolds: it was 40% of the sheet's height, and is now a fixed 24.5rem, what 40% measured on Home. It still scrolled with the rows, so it moved out of the scrolling box altogether: the sheet no longer scrolls, the rows scroll in `.menu-scroll` over a window that keeps the same place and size, and its slow drift came off (Nathan wanted it constant). The folding test checks its box before and after unfolding and after scrolling to the end. `tests/menu.spec.ts` unfolds each group before measuring it and gained two tests: groups start folded, unfold and open on the current page; Give sits on the bottom edge and scrolls on with the foot.

_2026-09-26 — Draft preview for blog posts (`worktree-agent-ad954056cb0fc17ed`)._

**A post can be seen in the design before it is published.** `/preview/post/<slug>` renders the post in the Studio's Presentation tool from the draft perspective, with click-to-edit on its own fields and on the body and cover. The post page's markup, derivations, print script and page-scoped styles moved into `src/components/blog/PostView.astro`, which the static route and the preview route both render, and each post's foot became one shared derivation (`src/lib/post-foot.ts`, 5 tests). `resolve.ts` points a post at its own preview (the Blog page second), the click interceptor treats `/post/<slug>` as previewable, and `previewFetch` gained `{ stega: false }` for the data a page derives from. `npm run parity compare` 175/175 across the move. Found on the way, not fixed: the preview routes check the draft cookie's presence rather than its fingerprint (`docs/PENDING.md` 1c).

_2026-09-26 — Studio audit for the church staff (`worktree-agent-ad94dc735a18e1030`)._

**Every editor-facing string rewritten for a church secretary, and the Studio faults a build passes.** Titles, descriptions, option labels, validation messages and previews across every schema, the desk and the Help guides now use one vocabulary: "section" (not band, block or hero), "Web address" for every slug, "Describe the photo" for every alt text, "Title in Google" / "Description in Google" under "Search and sharing", "Site settings", "Church systems", and no starter residue (Studio Name, Journal, Houzz, "Notes from the studio", "service pages", "Your ideal client"). Required fields carry a message that says what to do. Document type titles now match their desk items (a post is a "Post", not a "Journal Entry"). No field or type `name` changed, no field was added, and no data was written.

- Robustness: the global and in-reference "Create new" menus no longer offer a singleton (a button link could create a second Home page) or a blank Saved section; "Location details" (businessInfo) left the desk, since opening it created a document with the starter's "Your City, XX", which Sunday times prints after the address; every filtered desk list carries an `apiVersion`; the embed section's "not both" check read the page instead of the section, so it never fired; a button set to "A page on this site" with no page picked, and a phone button with no number, are now errors.
- Dead controls hidden, not removed (rule 1): a page's "Show in the top menu" and "Where in the top menu" (nothing reads them; the menu is Site settings), the Blog page's photo, accent and whole closing band, Privacy's photo and accent, the 404 photo, a ministry's summary, a post's related posts and cover caption, and the newsletter signup (it needs a developer, and the site draws no form of its own). The Blog page's floating-button description was wrong: blank shows "Got a question?", it cannot hide the button.
- The Help panel "Your church at a glance" read the empty legacy social fields; it now shows the service time, the address and the real social accounts.
- Guides: every backticked name matches the Studio, "band" became "section", and a new guide, "What the home page fills in by itself", says where Last Sunday, The Visitor, What's On, the church app and the dated Sunday line come from. `src/lib/studio-guide-names.test.ts` is the gate: a guide that names a box, a desk item or a button the Studio does not show fails the unit tests.

_2026-09-25 — People in arches: Wedding's coordinator, the Staff hero, Contact's co-pastors (`worktree-agent-a432365ea207c703b`)._

**Four fixes Nathan asked for, three of them general.** (1) A portrait beside a few words was hung tall and far from them, the heading alone on the row above: `besideForm()` in `src/lib/photo-shape.ts` makes such a band **compact** (at most 70 words, no small headings: the heading moves into the text column, the words centre on the portrait, the arch is capped at 22rem, words 1/7 and portrait 8/13), which recomposes Wedding's coordinator and History's Saunders band alike; `photoSubject()` now reads a role ("wedding coordinator") and "portrait" as people, so Ella Mae Lemen's portrait is arched instead of standing in the tower lancet. (2) /staff drops "A Note From Our Pastors" (`scripts/pages/staff.mjs`; the letter stays on /who-we-are). (3) The Staff hero's square headshots in 100/260 lights lost hair and forehead to the point: `archPlacement()` in `src/lib/hero-frames.ts` gives a close people portrait in a lancet that draws it at least twice the arch's width, with its hotspot above the springing, headroom so the hotspot lands on the face line; ArchFrame also maps the hotspot through a crop now. (4) Contact's pastor band shows both co-pastors: `contact.mjs` sets Jonathan's staff portrait as the band's `detail`, and two people portraits draw as a **pair** of equal lancets (the w6 row split). No schema field; the `detail` field's Studio description says so. staff.mjs and contact.mjs wait on a deploy and `--apply`.

_2026-09-25 — The ministry newsletters from Church Trac (`claude/kind-heisenberg-jf34rt`)._

**The Kid's Corner and The Moose's Message, drawn by the site.** The old site's menu linked out to two Church Trac pages the Children's and Youth ministries write (`fbcmuncie.churchtrac.com/children` and `/youth`), which Church Trac also shows in the church app. They now have pages here, `/kids-corner` and `/youth-news`, read from Church Trac at every build and drawn in the identity; Church Trac stays where they are written (rule 15).

- `src/lib/church-trac-page.ts` (tested against both real pages): a small HTML tokenizer and tree (no dependency), then the newsletter: the page's name (`input#title`), the banner's published sections, and the body's sections as headings (first per section h2, the rest h3), paragraphs with bold, italic and safe links, images (https only), buttons (http(s) and mailto only), two-column rows and rules. Church Trac's template text, hidden boxes, unpublished banner sections, empty lines, scripts and styles never reach the page; em-dashes become commas or go (rule 2).
- `src/lib/church-trac-newsletters.ts`: the list (slug, Church Trac page, ministry, words), the Church Trac address from Site settings' Church Trac box, one logged fetch per page per build (a browser User-Agent, since Church Trac refuses a bare one), and the `CHURCH_TRAC_PAGES_FIXTURE` seam.
- `src/components/newsletter/Newsletter.astro`: the indigo opener with the masthead, sections with the title card in five twelfths and the words in seven, and "About this newsletter" on the brown band; the fallback when Church Trac cannot be read.
- Links: the Children and Youth Ministry bands gain a derived "Read <newsletter>" line (`newsletterBlock()` in `ministry-band.ts`, from the ministry's web address, now in the projection); the footer's first column lists both. Reserved slugs, share cards, `tests/newsletters.spec.ts`, and the fixtures excluded from prettier.

_2026-09-25 — Church Trac forms on the site (`claude/kind-heisenberg-jf34rt`)._

**A reusable band for any form built in Church Trac.** Church Trac has no API, but it offers an iframe embed for every Form Card and for online giving. Staff add a form once under **Church Trac forms** in the Studio (a name, the embed code pasted from Church Trac, and a size), then place it on any page with the **Church Trac form** band from the Church group, which only points at it.

- `src/lib/church-trac-form.ts` (tested): the pasted code is never rendered. Only the iframe's `src` survives, and only when it is https on churchtrac.com (no credentials, no other host, no script); a bare address works too; stega and zero-width marks are stripped. The same `checkPaste()` is the Studio's validation, with messages for staff. `formHeight()` maps short, medium and long to 560, 820 and 1180 px.
- `src/sanity/schemaTypes/churchTracForm.ts` (document), `churchTracFormSection` in `churchSections.ts` (eyebrow, heading, a few words, the form reference, anchor), the Church insert group, a desk entry after Ministries, `embed` on `NON_STEGA_FIELDS`, the query dereference, `ProjectedChurchTracFormSection`, a CONTENT type in the cadence, and a Help guide ("Put a Church Trac form on a page").
- `src/components/sections/ChurchTracForm.astro`: Last Sunday's split, the words sticky beside a long form, the frame under a gold rule on white with the form's name as its title, `loading="lazy"`, `allow="payment"`, a quarter taller on a phone, and "Open the form in a new tab" to the same address. No valid form, no band.
- `/styleguide` shows the band with the public Church Trac calendar standing in; `tests/church-trac-form.spec.ts` checks the frame, its size on desktop and phone, the way out, axe and 320 px. The cutover plan gains step 5, the embed domains.

_2026-09-25 — What's On: the Church Trac calendar at /events (`claude/kind-heisenberg-jf34rt`)._

**The church calendar, drawn by the site.** Church Trac offered an iframe embed; an iframe cannot take the site's type or colours, is a fixed 500 px box on a phone and is invisible to search, so the site reads the same calendar's iCal feed (`https://www.churchtrac.com/ical?ui=0C7B1090`) at build time instead and draws it in the identity. Church Trac stays the one place an event is typed (rule 15): nothing is stored in Sanity.

- `src/lib/church-calendar.ts` (pure, `church-calendar.test.ts`): unfolding, escaping, DTSTART as Muncie's wall clock whatever TZID it names (the feed says America/Halifax; a trailing Z is converted), RRULE for DAILY, WEEKLY (BYDAY, INTERVAL), MONTHLY (BYMONTHDAY, 2TH, -1FR) and YEARLY with UNTIL, COUNT and EXDATE (a rule it cannot read shows the event once, never invented dates), descriptions Church Trac cut mid-word trimmed to their last sentence, and `whatsOn()`: standing weekly rules as "Every week", everything else from today to 183 days out by month, the same dated event on three or more consecutive weeks as one row ("Sundays, July 26 to August 16", how Worship was entered).
- `src/lib/church-calendar-feed.ts`: the calendar code from Site settings' Events calendar box, else the church's own; one fetch per build, two tries, every failure logged and null; `CHURCH_CALENDAR_FIXTURE` / `CHURCH_CALENDAR_NOW` read through `import.meta.env` (the prerender runs in workerd) with `tests/fixtures/churchtrac.ics`, the real feed of 2026-09-25 with names taken out.
- `src/pages/events.astro`, "What's On": the indigo opener with the full Church Trac calendar as its door; Coming up on paper in the register's grammar (month, gold rule, ruled rows with a date tile); Every week on the brown band. Each row has Add to calendar, a static `/events/<key>.ics` (`src/pages/events/[file].ics.ts`, through `src/lib/ics.ts`), and each dated row is a schema.org Event (`src/lib/church-calendar-schema.ts`, validated by `schema-vocab`).
- **Home's What's On band** (`src/components/home/WhatsOnBand.astro`, `nextEvents()`): the next three dated events after The Visitor in the insert slot, Last Sunday's split, each row a small date tile, the title linking to its row on /events, and the day, time and room; its ground is the opposite of the band above by The Visitor's rule, decided in `index.astro`. No band when nothing dated is ahead. `last-sunday.spec.ts` and `visitor.spec.ts` step over it.
- `events` is a reserved slug (both copies, and the test's served list); the share card is drawn by `generate-og-pages.mjs`; `deploy.yml` also rebuilds Tuesday, Wednesday and Friday mornings, so with the existing four runs the page is at most a day behind the calendar; `tests/events.spec.ts` covers the page, the .ics, the door, axe and 320 px.

_2026-09-25 — The visitor audit on /visit and Home (`feat/visit-fixes`)._

**Four fixes from a visitor audit** (a family with children of 6 and 10, new to Muncie, on a phone). Three are content in `scripts/pages/visit.mjs`, composed from existing block types with no schema change, and waiting on Nathan's apply; one is code.

- **"Let us know you’re coming"** replaces "Fill in a visitor card" on the Visit hero's gold button and the closing gold band. Both still point at `{connect}` (Site settings > Church systems > connection card) and open in a new tab. The promise ("If you let us know you’re coming, a greeter will look out for you.") is new copy on the approval note, with the question the church has to answer before it goes live: who reads the card, and do they tell the greeters?
- **Good to know**, a Text block under the hero, answers four of the church's own FAQ questions in the open as Ledger columns: what to wear, "I’m not sure what I believe", communion, a child's Bible. The full FAQ stays. "Will I be singled out?" and "Do I have to give?" are not answered anywhere in the church's content, so they are questions in PENDING, not sentences on the page.
- **Your children**, a Text block straight after the morning path (`#children`), carries the safety facts that were only in the Ministries FAQ: /children's own lede (background checks, pick-up only with a matching security tag), then Check-in, Who cares for them, Pick-up, and Ages and rooms. Every sentence is read off `faq-entries.json` and the captures and throws if it moves. The first render mixed columns over and under the Ledger's 40-word "big" line and left a short last line as a stray foot; each column is now one paragraph of 40 words or fewer.
- **No past events on Home's Church Blog rows** (`src/lib/past-events.ts`, rule 15: derived from the post, no field). An FBCM Events post drops from Home once the latest date it writes down has passed (a year-less date resolved against the publication day; else a year in the title; else 180 days). Tested against the church's real 13 event posts: on 25 September 2026 it keeps the Messiah Sing-In (11 December 2026) and hides the other 12, including "Lent & Easter 2026" (ends 18 April, the Easter open house) and Blue Christmas (9 December 2025). The journal projection carries the body as plain text for it. /blog stays the complete register. Home now shows the Messiah Sing-In, the September 2025 job listing and the January 2026 Ecclesiastes preview.

Gates: check 0 errors (the known `scaffold.mjs` lint warning), format clean, 1222 unit tests (94 files; `past-events` new), 52 script tests, `audit:studio` clean, build with the rule 20 grep empty. Parity against main's baselines was 167/170: Home (two rows replaced), `/styleguide` (the Blue Christmas row gone from its fixed band) and `/styleguide/visit` (a stale baseline from the old Visit fixture, replaced by the new composition); no inline sheet changed size (Home 166,936 B both sides). Recaptured, rebuilt, 170/170. Playwright 485 passed, 2 skipped, with the new `tests/visit.spec.ts` (Good to know and Your children visible with nothing to expand, the button's href, target and rel, axe, no overflow at 320, and the styleguide band never showing the past event). The dry run and a keyed field diff of the live document are in PENDING.

_2026-09-25 — This Sunday's preacher, and what the service is like (`feat/preacher-and-feel`)._

**The home hero names who is preaching.** A fourth fact after Sundays, Where and Online: "Preaching / Rev. Jonathan Balmer". Nothing is typed (rule 15). `src/lib/preacher.ts` picks it in the dated line's order: the author of the sermon preview for the coming Sunday (the post page already prints the author as "Preaching"; "FBC Muncie", the church's own account on 11 previews, names nobody), else the "Preaching:" line of the broadcast YouTube has scheduled for that Sunday, else nothing, and the row is the old three. The parser accepts "Preacher:", "Preaching:" and "Speaker:" at a line or a `|`/`•`/`·` segment, keeps titles as written, and names nobody for "TBA", a link, a sentence or a bare title; the Last Sunday band reads its preacher line through the same parser. The fact is not on the dated line, whose sermon half is held to one 320 px line. Four facts are a 2 x 2 grid below 1280 px and one row above it. Measured: the stacked row put the name below a 320 x 640 first screen, and at 1440 the flex row left it alone on a second line. Three facts keep the old class string.

**Stale-safe, with or without a script.** The fact is server-rendered `hidden` with its Sunday in `data-sunday-fact`; BaseLayout's upgrade script shows it only while `sundayFactKept` holds (the Sunday the line names is its Sunday) and is called from inside the fact, before first paint. A page that outlives its Sunday, and a visitor without JavaScript, never see a name that cannot be dated. `live-sunday-inline.test.ts` runs the inline copy against the module over three weeks of hours.

**What the service is like, in the church's words, waiting on the church.** One schema field, `heroFact.note` (optional, 48 characters), drawn under the value in the photo hero. `home.mjs` proposes "Intergenerational, casual dress welcome" for the Sundays fact: the Worship goal's "the full, intergenerational body of Christ" and the FAQ's "Casual dress is welcome.", both guarded to throw if they move. "About an hour" was left out: `serviceLength` is the schema default, never the church's word, and the replays run 10:40 to about noon. "Hymns" was left out too: only our own Visit lede says it. The dry run changes exactly one live field (`facts[fact-1].note`). The line is on the approval note, and the apply waits on the deploy (rule 1) and the church.

Gates: check 0 errors (the known `scaffold.mjs` lint warning), format clean, 1216 unit tests (94 files, 18 new), 52 script tests, build with the rule 20 grep empty. Parity: 1/169 against main's baselines. Every page carries the inline script's new lines. Home and the three existing `/styleguide/this-sunday` states carry the hidden preacher fact. Visit carries live content another branch applied at 12:07Z. After the grid, every page carries the stylesheet's +326 B (129,713 B to 130,039 B). Recaptured, rebuilt, 172/172 PASS at 130,039 B on both sides. Playwright 473 passed, 2 skipped (12 new).

_2026-09-25 — The Visitor's home band, enlarged (`feat/visitor-band`)._

**The newsletter gets a proper band on Home.** Nathan asked for the slim "The Visitor · September 2026 issue · Read it" row to grow, with an intro about how old The Visitor is and what it does. `VisitorBand.astro` is now a full band in Last Sunday's split (words in 5/12, picture in 7/12 from 1024 px; on a phone the h2, the picture, then the words): the eyebrow "Since 1946 · Quarterly", the h2 "The Visitor" in the shared heading grammar, the church's own sentence from its publications page ("Our church newsletter, filled with features, information about church life, and articles from both church members and pastoral staff."), "The September 2026 issue" under a short gold rule, the gold "Read the latest issue" plate and a "Past issues" link, both to `/visitor` (never the 15 to 75 MB PDF). The picture is the newest cover with the two issues before it fanned behind at 3 and 6 degrees, all lazy `<img>`s, only the front one announced, and "80 years in print" under the pile.

Rule 15, in the new `src/lib/visitor-band.ts`: the year 1946 lives only in the /visitor page's own line, "Our church newsletter since 1946"; `scripts/visitor-covers.mjs` now reads the issue list's eyebrow and writes `since` (and `previous`, the two issues after the newest) into the manifest, and the age is the build's year on the church's clock minus it, so it goes up with January's first build. The intro is a code constant because the page carries no intro in the church's words; the edit and the three new labels are listed in `scripts/pages/visitor.mjs` and the regenerated approval note.

**The ground is derived, and it is not the indigo the brief suggested on production.** Home's order is Our Building (paper), Last Sunday (indigo), The Visitor, Church Blog (taupe), so an indigo Visitor would sit directly on Last Sunday's indigo. `visitorGround` takes the band above: paper under a dark band (Last Sunday, whenever the feed gave a recording, which is the normal case), indigo under a light one (Our Building, when there is no recording). It keeps the dark/light alternation at that point and never matches the taupe or gold below. The dark row types come from rich-ground's table, now exported as `bandFamilyOfType`. Both grounds were built and looked at; axe on the band is clean on both.

Gates: check 0 errors (the known `scaffold.mjs` lint warning), format clean, 1198 unit tests (93 files, 8 new in `visitor-band`), 52 script tests, build with the rule 20 grep empty. Playwright 461 passed, 2 skipped (the Visitor home tests rewritten: hrefs, intro, eyebrow and derived age, the three lazy covers with one announced, the ground against both neighbours, axe on Home, and a 320 test that the pile stays inside the viewport and reads name, pile, words). Parity was 1/169 against main's baselines: every page's shared sheet 233 B smaller (the slim band's utilities left the Tailwind set) and Home's own sheet +515 B with the band's markup, nothing outside the band; recaptured, rebuilt, 169/169 with identical byte counts. Mobile Lighthouse on `/`, 3 runs, interleaved against main's dist: median LCP 1726 ms on both (the LCP element is the header logo on both; no cover requested at load).

_2026-09-24 — The blog as a plain register (`feat/blog-flat`)._

**"Worth coming back for" is off /blog, and the archives show covers as plain pictures.** Two of Nathan's decisions. Page 1 of /blog is now the register alone, newest first, 12 posts like every page after it (it listed 16 rows before: the 4 Worth rows and the 12 register rows). `Worth.astro` and `worthComingBackFor` (with its test) are deleted: nothing else used them. `shared-title.ts` needed only its comment changed: the naming stays per navigation because every row carries `[data-vt-title]`, not because of the duplicate. In the register on /blog, `/blog/page/N`, the categories and the tags, `PostRow` now takes `frame="plain"`: a 9:7 rectangle with a hairline border and the site's tiny radius, 96 / 136 / 160 px wide at phone / md / lg, so it is as tall as the lancet was (75 / 106 / 124 px) and about twice as wide. It keeps lazy loading, a srcset with sizes, and the alt rule. 9:7 is the covers' own shape: measured from the dataset, 115 of the 141 covers are 940x726 series slides, and the rest are 11 squares, 6 at 16:9, 5 at 1.19, and single ones at 1.36, 1.06, 0.80 and 2.28. Most are slides with lettering near the edges. So `coverFit()` (`src/lib/cover-fit.ts`, 5 tests) fills the box only when a cover's shape, after the editor's crop, is within 12% of it. Anything else is shown whole on a quiet brown-ink ground, and no slide loses its words. Home's Church Blog band and a post's More from this series keep the lancet (the default `frame="arch"`). The plain frame swaps only the three grid column templates, so those rows stay byte-identical. Whether Home should follow is logged for Nathan in `docs/PENDING.md`.

Gates: check 0 errors (lint: the one known warning in `scripts/scaffold.mjs`), format clean, 1176 unit tests (90 files), build with the rule 20 grep empty. Parity was 1/167 against main's baselines. Every page's inline sheet grew 969 B (the plain frame's utilities; Home 158,822 to 159,791 B). /blog and the five category pages changed markup: Worth came off, and the rows moved to the plain frame. Home's and the post pages' rows are identical to main. In the first build Home also differed in its YouTube-fed Sunday line and Last Sunday band, because the channel feed fetch failed. The next build had the feed again, so that diff was external. After a recapture and a fresh rebuild the fixpoint is 167/167 (Home 159,791 B, /blog 163,551 B on both sides). Playwright: 427 passed, 2 skipped. That includes the new `tests/blog.spec.ts`: page 1 newest first, no duplicates, no Worth heading, page 2 continuing it, plain covers on /blog, a category and a tag, and Home's rows still in lancets. At 320 px the figure is 96x75 and the row's right edge sits at 285 px, with no horizontal overflow at 320, 390 or 1440 (real scrollbars).

_2026-09-24 — The Visitor gets its own page (`feat/the-visitor`)._

**The church newsletter, prominent.** The issues of The Visitor sat in a list at the foot of /blog. They now have a page of their own at `/visitor`, composed by `scripts/pages/visitor.mjs` from two document lists (no schema change): the latest issue large on indigo with its cover, "The Visitor, September 2026", a gold "Read this issue" plate that opens the PDF inline and its size beside it, then "Past issues", a wall of 38 covers by year, then the two books. What makes a list The Visitor's is its shape (every document a month, a year and a PDF; `src/lib/visitor-issues.ts`), and the latest issue is the newest one, never a flag. Covers are page 1 of each PDF, drawn at build time with pdfjs-dist 6.3.289 and @napi-rs/canvas 1.0.9 (devDependencies, pinned exact) by `scripts/visitor-covers.mjs` into `public/visitor/covers/` at 240, 480, 720 and 960 px, cached by asset id; nothing is uploaded. Home gains a slim band after Last Sunday naming the newest issue and linking to /visitor (the files are 15 to 75 MB). The footer lists the page through its own "Show in the footer" switch, which nothing had read until now (`src/lib/footer-pages.ts`); per Nathan, not the main menu. Every issue's words are in the site search as Pagefind custom records that open the PDF. /blog keeps one line, anchored `#publications`. Dating the issues from their covers (`scripts/lib/visitor-dates.mjs`) settled the undated June (June 2022), showed the Wix "Download Latest Issue" to be September 2026, and found one disagreement (a file labelled August 2024 that prints September 2024), which is on the confirm list. Everything is composed and dry-run; the apply order is in PENDING. Until then `/styleguide/visitor` renders the page from `scripts/data/fixtures/visitor.json`.

Gates: check 0 errors (the known `scaffold.mjs` lint warning), format clean, 1186 unit tests (91 files), 52 script tests, `audit:studio` clean. Build: 1 m 48 s warm, 3 m 07 s with a cold cover cache (the cover step: 628 MB downloaded, 79 s; warm 0.4 s). The rule 20 grep prints nothing. Parity against main's baselines: every page's inline sheet grew (Home 158,822 to 164,406 B, SectionRenderer pages +4,390 B), and the only markup diff was Home's dated sermon line, which is the live YouTube feed moving on, not this branch; with the new `/styleguide/visitor` baseline, capture, rebuild and compare is 168/168 at 164,406 B on Home both sides. Playwright 450 passed, 2 skipped (`tests/visitor.spec.ts` new). Pagefind index 1,456,488 to 2,378,897 B with 39 issues. Mobile Lighthouse, medians of 3: `/styleguide/visitor` 92, LCP 3.23 s, CLS 0 (85 and 4.13 s before the wall's `sizes` were tightened and a 720 px cover added); Home 100, LCP 1.73 s, CLS 0, with and without the band.

_2026-09-24 — The sermon title's length by width (`fix/sunday-title-length`)._

At 1440 px the line read "THIS SUNDAY, SEPTEMBER 27 · 'HOW TO LET YOUR 'YES'…' · MATTHEW 21:23-32": the 24-character cap measured for a 320 px phone was applied at every width. The hero now server-renders the title per width band and CSS shows one, with no script: the phone rule below 640 px, a 40-character cap from 640 px and a 56-character cap from 1024 px. The caps were measured in Chromium with the real face (13 px, 1.82 px tracking, 8.1 px a capital): 518 px for the words at 640 px, where the sermon half sits under the date with its reading, and 864 px at 1024 px, where the whole line fits one row. This week's title is now whole from 1024 px ("‘How to Let Your “Yes” Be Yes and Your “No,” No’", one 22 px line, 325 to 847 px), and cut at a word at 640 px ("…and Your…’"). A quoted word inside a title now takes double quotes. In the line's capitals an inner single quote has the same shape as an apostrophe and as the outer quotes, and "YOUR ’NO,’ NO’" reads as elisions. The upgrade script hides the one wrapper that holds every copy, so it is unchanged.

Gates: check 0 errors (the known `scaffold.mjs` lint warning), format clean, 1172 unit tests, build with the rule 20 grep empty. Parity was 1/167 against main's baselines. Every page's inline sheet grew 89 B (the responsive `hidden` utilities the spans use; Home 157,850 to 157,939 B), and Home and `/styleguide/this-sunday/youtube` also changed markup in the sermon link only. After a recapture and a fresh rebuild the fixpoint is 167/167. Playwright: 422 passed, 2 skipped. That includes the title at 390, 640 and 1024, the right title with JavaScript off, and no overflow at 320, 640 and 1024.

_2026-09-24 — The goal glyphs redrawn (`feat/goal-glyphs`)._

**Three of the four goal glyphs, redrawn to be named at a glance.** In the footer and the mobile menu the glyphs sit about 32px tall, and there the rose window (Witness) read as a sun, a gear or a virus, and the jug, basin and towel (Work) were three objects too small to read. At Nathan's direction, `BuildingGlyph.astro` now draws The Way as the door with a paved path narrowing in perspective to its threshold (the door's handles came off: at 32px they merged with the centre line into a cross), Witness as a clay oil lamp, its flame rising from the nozzle tip, on a slim lampstand (Matthew 5:14-15; a first pedestal lamp read as a gravy boat or a genie lamp, and Nathan picked this one from three), and Work as one large basin seen a little from above with a towel draped over its front rim (John 13, the jug dropped). Worship's window is unchanged. Two or three candidates were drawn for each and the pick made by the at-a-glance test (the comparison sheet and its screenshots are kept in the session scratchpad, not the repo). The `name` values stay (`rose` is a stored Sanity value); the Studio's option titles now read "Lamp on a stand" and "Basin and towel", and the Help guide says the same, with no data migration. Same 48x64 box, 2px stroke and caps; 5 or 6 strokes each, all direct children with `pathLength="1"`, so the staggered draw is unchanged. No glyph carries a dotted stroke any more, so the `.glyph-dots` draw rule in globals.css is dormant, not removed.

Gates, after merging main (This Sunday from YouTube, the footer sign-off): check 0 errors (lint: the one known warning in `scripts/scaffold.mjs`), format clean, 1169 unit tests, `audit:studio` clean, typegen no diff, build with the rule 20 grep empty, Playwright 416 passed (2 skipped) including the menu's with-motion draw test on both projects, parity 167/167 after a fixpoint recapture (the only diff class from this branch: the three glyphs' `<path>`/`<circle>` markup, in the footer and menu on every page and in the goal doors, FAQ, give band, timeline, hours and styleguide; `index.html` 287,351 B on both sides).

_2026-09-24 — This Sunday's sermon from YouTube (`feat/this-sunday-youtube`)._

**The dated line names the sermon again.** The church stopped writing sermon previews in January 2026, so the home hero's "This Sunday" line, which names the sermon from a preview, never did. The coming Sunday's livestream is already scheduled on YouTube by Wednesday with the sermon in its title, so the line now takes it from there when there is no preview: `THIS SUNDAY, SEPTEMBER 27 · 'HOW TO LET YOUR 'YES'…' · MATTHEW 21:23-32`, linking to the watch page in a new tab. The order is `src/lib/this-sunday.ts`: a preview for that Sunday, else the broadcast, else the line exactly as before. `upcomingBroadcast()` in `src/lib/youtube-feed.ts` finds it. The live feed has no explicit "scheduled" marker (no `yt:liveBroadcastContent`, no scheduled start time, no future `<published>`). What it does have is `views="0"`, a midweek `<published>` (2026-09-23 18:03 UTC) and an `<updated>` two seconds later. So the broadcast's Sunday is the first Sunday strictly after its publish day, church time, and it must be the coming Sunday. The title must split into sermon and reading, and only one broadcast may claim that Sunday. Otherwise there is no sermon. `index.astro` now fetches the feed once for the line and the Last Sunday band, and decides both at one build moment. The BaseLayout upgrade script is unchanged: its stale check reads `data-sermon-sunday`, which a YouTube sermon carries too, so the drift tests still hold. `shortSermonTitle` now opens a quoted word with ‘. `deploy.yml` adds Thursday and Saturday 12:00 UTC rebuilds so a midweek broadcast reaches the line before Sunday. `/styleguide/this-sunday/<state>` renders the home hero on fixed data for the new Playwright suite. This entry also resolves merge-conflict markers that the `feat/last-sunday` merge left in `CLAUDE.md`.

Gates: check 0 errors (lint: the one known warning in `scripts/scaffold.mjs`), format clean, 1169 unit tests (89 files), 43 script tests, build with the rule 20 grep empty. Parity was 163/164 against main's baselines, and the one diff was Home's dated line (the YouTube sermon). A recapture adds the three styleguide states, and the fixpoint after a fresh rebuild is 167/167, with the inline sheet at 158,521 B on both sides. Playwright: 416 passed, 2 skipped (`tests/this-sunday.spec.ts` new, 8 tests). At 320 px the sermon link measures 22 px tall, its right edge at 244 px, and scrollWidth equals clientWidth.

_2026-09-24 — The footer's sign-off moves into the poster (`feat/footer-signoff`)._

**One band fewer.** The footer's poster (This Sunday, the time, the street, Give) filled only its left half, and the Praise & Proclaim mark with the bottom line "An American Baptist congregation in downtown Muncie since 1859" sat in a band of its own at the foot, over the Hannaford rendering. The mark and the line now sit in the poster's right half from `lg`, on the link columns' own grid (`2fr 1fr 1fr`, gap `l`), so the watchword shares the Elsewhere column's left edge and its top is level with the time; below `lg` they follow Give in the stack. The rendering moved up behind the poster's right side, full bleed to the right edge, resting on the goals rule: still aria-hidden, masked gold at 0.16 (worst case under a full-alpha line leaves gold text at 5.25:1), still inking in on the reveal observer and instant under reduced motion. The mark takes a footer-scoped size between `band` and `hero` (`--mark-a: clamp(40px, 4.2vw, 62px)`), so it sits level with the 10:45 figure rather than over it; WatchwordMark keeps its two sizes. The street line is `text-balance`, so where it wraps (1024, phones) it breaks at the comma. Every link, the credit, the rail and the mobile menu are unchanged.

Footer height on Home (`getBoundingClientRect`, real scrollbars): 1440 1,487.8 to 1,123.4 px (-364, -24%), 1024 1,350.6 to 1,076.9 (-274, -20%), 768 1,459.1 to 1,390.4 (-69), 390 1,852.8 to 1,784.8 (-68), 320 1,986.1 to 1,918.1 (-68), no horizontal overflow at any of them.

Gates: check 0 errors (lint: the one known warning in `scripts/scaffold.mjs`), format clean, 1152 unit tests, build with the rule 20 grep empty, parity 164/164 after a fixpoint recapture (163 pages differ inside `<footer>` only, from its first child to the base rail, which is unchanged; the inline sheet on Home 157,850 to 158,733 B, identical on both sides of the recapture), Playwright 408 passed, 2 skipped (axe clean; no footer selector needed changing: the tests read `footer [data-live-sunday]` and the social row, both kept).

_2026-09-24 — Church links, for the move to Church Trac (`feat/church-links`)._

**One place per church-system link.** The church is leaving Planning Center (Church Center) for Church Trac. A read-only scan found 132 Church Center or Planning Center addresses in 109 documents, all of them link targets. Site settings gained a **Church systems** tab: `givingUrl`, `visitorFormUrl` and `lifeEventFormUrl` moved into it and were retitled (names and data unchanged), and seven boxes were added (`sermonsUrl`, `wednesdayUrl`, `calendarUrl`, `prayerUrl`, `appUrl`, `weddingEnquiryUrl`, `weddingBookingUrl`), none with an `initialValue`. A link target can hold a token (`{giving}`, `{connect}`, `{contact-form}`, `{sermons}`, `{wednesday}`, `{calendar}`, `{prayer}`, `{app}`, `{wedding-enquiry}`, `{wedding-booking}`; `src/lib/church-links.ts`). `fillPlaceholders()` fills it at the two fetch chokepoints when it is a string's whole value. An empty box sends the link to `/contact` and logs a build warning. `{sermons}` first falls back to the live stream address. The link boxes accept tokens through `_linkRule.ts`, which declares its own relative `uri()` because a `url` field's hidden absolute-only default is only dropped when the field declares one. A side effect, measured with `sanity documents validate`: 10 documents (21 errors) were invalid on `main`, mostly journal links holding `mailto:` or relative paths, and the branch leaves 1 (the privacy page's `mailto:` link, a schema this branch did not touch).

**A sermon preview links its own recording.** When `{sermons}` is on YouTube, the post page matches a preview to its video in the channel's public Atom feed by Sunday and passage (`src/lib/sermon-video.ts`, `sermon-feed.ts`; no API key, no scraping) and retargets the Listen row and the body's recording links. It is derived at build time, not stored by the migration, per rule 15. It matches 0 of 118 previews today: the newest preview is 2026-01-06, and the feed's 15 videos start 2026-06-22.

**Migration, not yet applied.** `scripts/church-links.mjs` is dry by default and backup-first, and it refuses `--apply` without `--deployed`. The dry run turns 113 link targets in 102 documents into tokens ({sermons} 98, {connect} 5, {giving} 4, {wednesday} 2, {contact-form} 1, {app} 1, {wedding-enquiry} 1, {wedding-booking} 1) and fills 6 new boxes with today's Church Center addresses. 84 of the 113 links fill back to exactly the address they had. 28 sermon series and episode links become the sermon channel, and the broken `%0A` Wednesday link becomes the working one. It leaves alone the privacy policy and the footer's Elsewhere column (their words name Church Center), plus 13 past-event links. `seed-pages.mjs` writes tokens only for boxes that are filled. `OPERATIONS.md` has the switching runbook.

Gates: typegen, check 0 errors, format clean, 1076 unit tests, 38 script tests, `audit:studio` clean, `sanity schema validate` 0 errors. The build's rule 20 grep printed nothing. Parity was 163/163 before the change, 163/163 with the new code and untouched content, and 163/163 on the final commit. Playwright: 392 passed, 2 skipped.

_2026-09-24 — Scripture text and the post tools (`feat/scripture-text`)._

**The reading opens into its passage.** Every sermon preview's "The reading" block now ends in a native `<details>`, "Read Romans 13:11-14", holding the passage in Castoro roman with gold superscript verse numbers and the credit "Berean Standard Bible, public domain"; the 5 previews whose reading is only in the masthead get a reading block of their own. It needs no JavaScript and prints open (`::details-content` under print, plus a `beforeprint` fallback). The text is fetched at build time by `scripts/fetch-scripture.mjs` (inside `npm run build`, before Astro, because the prerender runs in workerd with no disk) from bible.helloao.org, one request per chapter, four at a time, cached in `node_modules/.cache/scripture/` (restored in CI and deploy after `npm ci`), into the gitignored `src/data/scripture.generated.json`. 107 of 118 previews got text (every preview with a reading: 106 readings, 90 chapters, 1,037 verses); cold 5.0 s, warm 1.2 s; a failed fetch drops only its passages, with a warning, and never fails the build. `src/lib/scripture-text.ts` (21 unit tests) holds the translation config and the pure parts. **The NIV** is a first-class option: with `API_BIBLE_KEY` and the NIV available to it, the newest readings get the NIV up to Biblica's allowance (500 distinct verses, under 25% of any book and of the page), the rest stay BSB with a warning; FUMS is wired and loads only when an NIV passage is opened. The research and the numbers (1,014 distinct verses; three books over a quarter) are in PENDING, with the steps for Nathan.

**The post tools.** A row under the order: Read aloud (Web Speech, loaded on first press, one utterance per block, a natural voice where there is one, `aria-pressed`, stops on navigation), Share (`navigator.share`, else copy with "Link copied" in a live region) and, on a preview, Add to calendar, a static `/post/<slug>/sunday.ics` (118 files) at the Site settings service time and length, in `America/Indiana/Indianapolis` with a VTIMEZONE, hidden client-side once the Sunday has passed. `src/lib/ics.ts` (7 tests) is the reusable writer, exported for the Visit page's weekly event; `src/lib/worship-ics.ts` (5 tests) builds a preview's. The bootstrap script is 1,760 B (885 B gzip). "Read aloud" rather than "Listen", because the order already has a Listen row.

Gates: check 0 errors, format clean, 1084 unit tests, 43 script tests, build 119 to 127 s warm with the rule 20 grep empty, parity 163/163 after a fixpoint recapture (inline sheet 142,522 B on both sides; diff classes, all on the 142 post pages and nowhere else: the post CSS chunk, the tools row and its script tag, the print script's passage lines, and the passage `<details>` on 107), Playwright 399 passed, 2 skipped as before (the 7 new `post-tools.spec.ts` tests among them). Post HTML vs main: +3,988 B raw on a post with no passage, median +5,893 B (max +8,392 B) raw and +1,165 B brotli with one. Mobile Lighthouse on /post/a-light-wardrobe, 3 runs each interleaved, compressed server, medians main to branch: performance 95 to 98, LCP 2,852 to 2,102 ms (main's runs spread 2,256 to 2,928; the branch adds nothing above the fold, so this is variance), CLS 0.02 to 0.02, TBT 0 to 0, accessibility 100 to 100, bytes 288,968 to 291,036.

_2026-09-24 — Last Sunday, Sunday weather and the Sunday calendar (`feat/last-sunday`)._

**Last Sunday on Home.** The most recent Sunday service recording on the church's YouTube channel, as an indigo band before the Church Blog rows: date, sermon title, reading, series, preacher, a lite facade (YouTube's own thumbnail from `i.ytimg.com`, lazy, in a 16:9 door arch with a gold play mark; no iframe, no player script) and a gold "Watch on YouTube" plate; when a sermon preview was posted for that Sunday it pairs with the post (`previewForSunday`). Read at BUILD time from the public channel feed (no key; `src/lib/last-sunday.ts`, every failure null so the band is absent and the build goes on) and picked by `src/lib/youtube-feed.ts`. The real feed on 2026-09-24 held 15 entries, every one titled "Sermon - Reading - Series"; 13 replays published just after midnight Monday church time, one at 12:14 pm Sunday, and next Sunday's scheduled broadcast already present (published Wednesday, 0 views). So the rule is: published on a Sunday or a Monday church time, at least one view, not in the future, within 21 days. The band is placed from code through a new `SectionRenderer` `insert` slot (`src/lib/band-insert.ts`), outside the cadence, the spare-image pool and the heading numbering, so no Sanity write and no block colour. `deploy.yml` gains a schedule (Sunday 18:00 UTC, Monday 10:00 UTC) so the band, and the hero's This Sunday line, keep up in a quiet week.

**Sunday weather on Visit.** "Sunday: 58°, light rain." under Find us in the doors band, fetched by the browser from the National Weather Service (the gridpoint cached in code, one call), Wednesday to Sunday noon only, hidden on any failure and revealed only while its place is off screen (CLS 0.000 measured). No rain note: Visit's words never say the entrance is covered. The first cut imported `live-service.ts`, which made Vite split a shared chunk that every page's BaseLayout script then fetched (Home 33 to 34 requests, LCP 1,727 to 2,026 ms in two of three runs); `sunday-weather.ts` now imports nothing and a unit test holds it to that.

**Add Sundays to your calendar.** `/visit/sunday.ics`, one weekly event (`RRULE:FREQ=WEEKLY;BYDAY=SU`, `TZID=America/Indiana/Indianapolis` with a VTIMEZONE, the start and length from Site settings, the address, `GEO`), linked under Visit's hero facts beside the service time (`HeroFacts.astro` `calendarHref`). `src/lib/sunday-ics.ts` is named to fold into `feat/scripture-text`'s `src/lib/ics.ts` (PENDING).

Gates: check 0 errors (lint: the one known warning in `scripts/scaffold.mjs`), format clean, 1094 unit tests (83 files), 38 script tests, build with the rule 20 grep empty, parity 164/164 after a fixpoint recapture (the recapture also carries a dataset drift that is not this branch's: unfilled `{giving}`-style placeholders in Site settings links, see PENDING), Playwright 401 passed (2 skipped; `tests/last-sunday.spec.ts` new). Mobile Lighthouse, same dataset, main against branch, 3 runs each, medians: `/` performance 100 to 100, LCP 1,727 to 1,726 ms, CLS 0 to 0 (the LCP element is the header logo in both); `/visit` performance 94 to 94, LCP 3,003 to 3,002 ms, CLS 0 to 0.

_2026-09-24 — Social links (`feat/social-links`)._

**One derived list, three places.** Site settings gained the church's Facebook and Instagram earlier the same day; YouTube lives in its own `youtubeUrl` (Watch live). `src/lib/social-links.ts` `socialLinksOf()` now derives the list every surface draws: the stored array (legacy fields as the fallback), YouTube added from `youtubeUrl` unless already stored, de-duplicated by normalised address, ordered Facebook, Instagram, YouTube (15 unit tests, stega included). `SocialIcon.tsx` is the one icon map. **The footer** renders from it, so YouTube joins the row, and each icon button is named "First Baptist Church Muncie on Facebook" (it was the bare platform); a gold focus outline. **The mobile menu** gains the same icons as its last row, in a list named "Follow along"; Header.astro passes `{ platform, url, label }` (island props +619 B per page, the island's JS +1,233 B gzip for the icons). The sheet's content box is now `shrink-0`, which fixes a lost `pb-8` (the last row sat on the screen edge) and puts the menu's rendering back at the sheet's foot on a short phone. **The Contact page** gets a "Follow along" group on its office door (Hours.astro, the Contact page's own block), icon plus visible name, in code from Site settings: no schema change and no page write. New words ("Follow along", the accessible names) are in the approval note's generator (`scripts/lib/approval-note.mjs`).

Gates: check 0 errors, format clean, 1051 unit tests, 38 script tests, build with the rule 20 grep empty, parity 163/163 after a fixpoint recapture (diff classes: the inline CSS comment on 162 pages for the new focus utilities, the menu island's props and the footer row on 161, the office door on /contact), Playwright 390 passed (2 skipped; `tests/social.spec.ts` new).

_2026-09-24 — Print and motion (`feat/print-motion`)._

**A post prints as a bulletin.** `@media print` at the end of the post page's own `<style is:global>` (the post CSS chunk, 10,055 B to 12,969 B; the global sheet only gained a small reveal reset): US Letter with "n of N" in the margin box, the masthead and the order as a ruled list (the Listen link prints its address), a photograph cover as a plain rectangle, the body in Castoro at 11pt on a 5.9in measure, headings kept with what follows, figures, table rows, Q and A and the lection never split, black ink with gold only as thin rules, and a derived foot line (site name, the Site settings address, the post URL). The chrome, the side column, tags, More from this series, the doors and the search dialog do not print; a `beforeprint` listener makes the lazy figures load. Checked with `page.pdf()` on three posts, pages rasterised and read; `tests/print.spec.ts` is the gate. The generic print block now also forces every reveal to its final state, so nothing unscrolled prints blank.

**The building glyphs draw themselves.** Every `BuildingGlyph` stroke has `pathLength="1"` and the svg is `data-reveal="draw"`: once in view, the lines draw one after another and stay. With `vector-effect: non-scaling-stroke`, Chromium and WebKit both lay the dash out on screen (measured: a glyph at twice its viewBox stopped halfway), so the reveal script measures each stroke's screen scale into `--k` and the dash comes off 2 s later. Drawing the arch mould too was tried and rejected (its stretch is non-uniform). **The Hannaford rendering inks in**: the footer's line art and Home's Our Building drawing fade in slowly, the drawing from pale pencil to its full grade; the menu's copy inks in after the rows rise. All of it under `prefers-reduced-motion: no-preference`; `tests/motion.spec.ts` gained both halves.

**View transitions.** A blog row's title now carries over into the post's h1 on a forward navigation (a shared `post-title` name set for that navigation only, `src/components/transitions/shared-title.ts`, rules in `src/lib/shared-title.ts` with 10 unit tests). And the page no longer SLIDES during the cross-fade: `<main>` and the footer were named, and a named group animates between its old and new boxes, so leaving a page scrolled 1000px down carried the whole page down the screen (seen frame by frame, on `main` too). Only the header is named now; the page cross-fades in place as the root snapshot. `tests/transitions.spec.ts` walks Home, Blog, a post and Back.

**Lenis is gone** (Nathan's call, mid-branch). It cost 5.4 KB gzip per page (gzipped JS on `/` 98,272 B to 92,707 B, a post 99,376 B to 93,811 B, one request fewer), ran a rAF loop forever, started 1.5 to 2 s late, and caused the dead-wheel bug `595a65c` fixed. The router owns the scroll reset and restore (proved at `astro:after-swap`); anchors glide through `html[data-smooth-scroll]`, set on the first press because smooth scrolling from load made Chrome glide its reload restoration (and left the header unseeded, which `header.spec.ts` caught). CLAUDE.md rule 5 rewritten.

Gates: check 0 errors, format clean, 1024 unit tests, 34 script tests, Playwright 385 passed (2 skipped, as before), parity 163/163 after a fixpoint recapture (every diff class listed in the recapture commit). Mobile Lighthouse, 3 runs each interleaved, compressed server, medians main to branch: `/` LCP 2,101 to 2,029 ms, CLS 0 to 0, TBT 0 to 0, performance 98 to 99; a post LCP 2,926 to 2,926 ms, CLS 0.020 to 0.020, TBT 0 to 0, performance 94 to 94.

_2026-09-24 — Local search and AI visibility (`feat/local-seo`)._

**Titles and descriptions that name the place.** Every key page's `seoTitle`/`seoDescription`
(set by `scripts/pages/*.mjs`) now says the church is an American Baptist church in downtown
Muncie, Indiana, within the limits once placeholders are filled: titles 34 to 60 characters,
descriptions 145 to 160 (Beliefs' were 73 and 286). Written, not applied: the dry run changes
only those two fields on 11 documents, and `seed-pages` now prints a changed text field's before
and after. Every new line is in the approval note, which also got back two hand-typed sections a
regeneration had wiped (now `CHROME_SECTIONS`). Ball State is not mentioned: about a mile and a
half away, not a walk, and nothing in the church's content speaks to students.

**JSON-LD.** An `FAQPage` on any page with a question band (`/visit`, `/ministries`), derived
from the band (`src/lib/faq-schema.ts`, 7 tests; links kept as addresses; stega-clean), with
FAQPage/Question/Answer and Google's required fields in `schema-vocab.ts`. The Church node gained
Church Trac in `sameAs` (de-duplicated across spellings), `isAccessibleForFree` and
`publicAccess`, and an empty `site.googleBusinessProfile` slot that becomes `sameAs` and `hasMap`
once the church claims its listing. `check:jsonld`: 379 pages, 899 blocks, FAQPage 2, no findings.

**Crawlers.** robots.txt names and allows eleven search and AI crawlers beside `*`. `/llms.txt`
is a build-time route from Site settings, the pages' own descriptions and Visit's own questions
(`src/lib/llms-text.ts`, 3 tests), replacing a hand-typed `public/llms.txt`. IndexNow: the key in
`site.ts`, served at `/<key>.txt`; `scripts/indexnow.mjs` submits the sitemap after each deploy
(`deploy.yml`, continue-on-error) only once `site.url` serves the key, so it no-ops until the
cutover (Wix answers 400 today). The cutover plan gained "Search and AI visibility at cutover".

Parity: 161 of 163 pages changed, all inside their JSON-LD only (checked by stripping the blocks),
recaptured to a fixpoint (163/163, largest inline style 153,458 B on both builds).

_2026-09-24 — The scripture index and site search (`feat/scripture-search`)._

**`/blog/scripture` lists every passage preached**, Genesis to Revelation: 106 passages from 24
books across the 107 previews that name a reading, each linked to its post with the Sunday it
was preached. Derived at build time (`src/lib/scripture-index.ts`, 21 unit tests) from the same
`readingOf()` the post page prints, so the places a reading appears cannot disagree; no schema
change. All 107 readings parsed (the "Other readings" list is empty); the 11 previews without a
reading are the ones `readingOf()` already leaves without a Reading row. The blog's browse row
gained "By passage", and all 107 posts' Reading rows now link to their book.

**Site search, with Pagefind 1.5.2** (a devDependency Nathan approved). `npm run build` is now
`with-workerd astro build && node scripts/pagefind-index.mjs`; 153 pages are indexed (142 posts,
home, the nine builder pages and /privacy). The UI is the site's own: a native `<dialog>` built
on first open, register-style rows, no Pagefind UI stylesheet. A dialog rather than a /search
page because the search is reached from every page and a reader mid-sermon wants to look
something up and come back. Cost on load: no extra request (the ~0.7 KB trigger rides in the
layout's existing script; a first cut as its own module added one), so home and a post keep 34
and 27 requests. An interleaved Lighthouse A/B on one build (trigger stripped vs in, 5 runs
each, home, mobile): FCP 1202 ms and LCP 1727 ms medians on both. Verified through the Worker
(`wrangler dev`): `/pagefind/pagefind.js`, the WASM and the fragments serve 200 and a query
answers. New tests: `search-results` (5 unit), `tests/scripture.spec.ts` and
`tests/search.spec.ts` (header and mobile menu, "Jeremiah", Escape, arrows, axe on the open
dialog at 1440 and 320, nothing loads until opened); `/blog/scripture` joined `tests/routes.ts`.

_2026-09-24 — This Sunday's sermon, and a real "Live now" (`feat/sunday`)._

**The home hero's dated line names this Sunday's sermon** when the church has posted the preview
for it: `THIS SUNDAY, SEPTEMBER 27 · 'WHEN GOD SHOWS UP' · JEREMIAH 29:10-12`, the sermon half a
link to the post. Nothing is typed (CLAUDE.md rule 15): `src/lib/sunday-sermon.ts` picks the
preview whose derived Sunday is the coming Sunday on the church's calendar, at build time, and
the reading comes from the post's opening. Length rules in `src/lib/live-sunday.ts`, measured at
320 px: a title over 24 characters loses a trailing parenthesis, then is cut at a word with an
ellipsis; the reading shows on phones only when it fits beside the title. The server renders
"Sunday, September 27"; the inline call beside the span says "This Sunday" or "Today" before
first paint, or drops the sermon and puts the service time back once the page has outlived that
Sunday. Home mobile LCP with a sermon on the line: 1.73 s median, unchanged. `/visit` does not
carry it (its bands describe any Sunday).

**"Live now" asks YouTube.** `GET /api/live-status` (SSR) answers live / not-live / unknown from
two 1-unit YouTube Data API calls (the uploads playlist, then the videos' broadcast state; not the
100-unit `search.list`), only inside Sunday 9:30 am to 1:00 pm church time, cached 90 s in the
isolate and at the edge. The header asks it at most once a minute inside that window; a fresh
answer beats the clock, and anything else leaves the old time window in charge. With no
`YOUTUBE_API_KEY` (the state today) it answers `unknown` and the site behaves exactly as before.
Tests: `sunday-sermon`, `live-status`, and new cases in `live-sunday`, `live-service` and both
inline drift gates, which now run the inlined sermon and endpoint decisions against the modules.

_2026-09-24 — Post bodies as static HTML, and no Toaster (`perf/post-body`)._

**The two speed-pass follow-ups Nathan approved.** A post body was one `client:visible` React
island, which shipped `@portabletext/react`, the journal renderers and `@sanity/client` (through
`urlFor`) to every post and serialised the whole body into the page a second time as island props.
`src/components/JournalBody.astro` now runs the unchanged `JournalPortableText.tsx` through
`react-dom/server` at build time, so the rendering rules are the same code, and hydrates only a
before/after slider (none exists yet), cut out of the body by `splitAtSliders` in `post-body.ts`.
The Studio preview has no post route, so there was no click-to-edit path to keep. `<Toaster />`
came out of `BaseLayout.astro`: its only caller, `CopyEmailButton`, is rendered by no page; the
package and primitive stay. On the Messiah post (mobile, 3 runs): JS 147.6 KB to 97.1 KB
transferred (19 requests to 14), HTML 53.2 to 47.8 KB, LCP 3.31 s to 2.93 s, perf 0.92 to 0.94.
Parity: 153 of 162 pages identical once the Toaster, the island wrapper and Astro's `visible`
script are set aside; 9 posts differ by one space the old baseline's normaliser had collapsed
between React's text separators. Baselines recaptured to a fixpoint. Details in
`docs/agent/performance.md`; the starter finding is on PORTS.md card 52.

_2026-09-24 — Craft details: share cards, structured data, "Which door?" (`feat/details`)._

**A share card for every page and post.** `npm run build` now starts with `npm run og:pages`
(`scripts/generate-og-pages.mjs`, rewritten): 154 cards, 1200x630, in the identity (indigo, a
gold frame, the Hannaford rendering in faint gold, the title in Castoro Titling fitted by
`src/lib/og-card.ts`, the wordmark under a door glyph; a post's eyebrow and its Sunday and
reading or its date). Text is set as outlines by opentype.js from the site's own .woff files
and rasterised by sharp, so it runs in CI with no browser and no new dependency; cards are
cached by a content hash and not committed. 8.6 MB in all, 64.5 KB at most, 3 to 5 s cold.
BaseLayout now ranks a route's card above a post's cover photo, and the old `og:pages`
script (which could not have run: it called an unimported `closeRenderer`) is gone. BaseLayout knows which routes have a card from the generator's manifest
(`src/data/og-cards.generated.json`), not from a glob of `public/og/*.png`: a lazy glob made
Vite publish every card a second time into `_astro/` (+8.97 MB, caught by comparing `dist/`
against main's). Net cost: `dist/client` 93.2 MB to 102.5 MB (9.0 MB of cards, 0.35 MB of
HTML); `/visit` mobile Lighthouse unchanged (perf 0.93, LCP 3.08 to 3.15 s before and after).

**Structured data.** The starter's LocalBusiness became one `["Church", "Organization"]` node
from Site settings (full address, the building's map point from OpenStreetMap, phone, email,
YouTube, Church Center and Wikidata in `sameAs`), /visit gained the Sunday service as an
`Event` with a weekly `eventSchedule`, and each post's `BlogPosting` now leads with its card,
names the church as publisher, and for a sermon preview is `about` its Sunday and cites its
reading. `src/lib/schema-vocab.ts` validates all of it offline: unit tests per builder and
`npm run check:jsonld` over the built site (378 pages, 895 blocks, no findings). A bug found
on the way: the accented post slug (`/post/händel-...`) reached BaseLayout percent-encoded and
missed its card.

**"Which door?" on Visit.** `DoorPlan.astro` draws the street side (Adams along the top,
Jefferson down the left, the drive, the tower, the lot) with a numbered pin per door, placed by
the doors' own words (`src/lib/door-plan.ts`). The list stays the interface: each door's name
links to its pin, which works with no JavaScript; with it, choosing a door lights the pin and
shows the church's words under the sketch. Geography from the church's History and Visit text,
OpenStreetMap and the library's photographs, drawn as a sketch, not a floor plan.

_2026-09-24 — The mobile speed pass (`perf/speed-audit`)._

**Measured first, one resource class at a time.** Home mobile LCP was 3.80 s locally (2.34 s
on production), and the LCP element was the hero's dated line. Blocking fonts, JS, images,
the slideshow frames, the fade-up, and purging the inline sheet to what the page uses each
moved it 0.1 to 1.2 s; removing the live-Sunday script alone took it to 1.73 s. That script
rewrote the dated line at the end of `<body>`, after the hero had painted, and a replaced text
node is a new LCP candidate; Lighthouse then counted every request already in flight (four
2400 px slideshow frames, the islands) in front of it. The full tables are in
`docs/agent/performance.md`.

**Four changes.** The live-Sunday function is defined in `<head>` and called inline beside the
hero's span, writing only when the text differs. Slideshow frames 2-6 wait in a `<template>`
until `load`, with the cross-fade held on frame 1 until they arrive (bytes requested before
`load` on Home: 1,360 KB to 579 KB; none under reduced motion). Sofia Sans is preloaded from the
home hero's body, which stopped its swap from re-arming LCP (a `<head>` preload did the same but
delayed first paint on every other page). Post-body figures use width descriptors and their
drawn width (a 268 KB portrait is 59 KB). Home is now perf 1.00, LCP 1.73 s in 5 of 5 runs;
`/blog` 0.98 / 2.10 s; `/visit` 0.93 / 3.15 s and the post 0.91 / 3.38 s are image-LCP pages
whose remaining cost is island JS, left as an owner decision in `docs/PENDING.md`. Rule 20's
limit is now documented as per CSS chunk, not per page (CLAUDE.md).

_2026-09-24 — The home hero shows people, and two hero fixes (`feat/hero-people`)._

**People in the hero.** Nathan approved replacing the building frames with five
photographs of the church at work: the worship team (frame 1, the LCP image), teenagers
over cards, communion being prepared, children on the chancel steps with Kendall, and
the congregation from the balcony. They are new keys in `scripts/data/page-images.json`
(`hero-worship`, `hero-teens`, `hero-communion`, `hero-chancel-steps`, `hero-balcony`),
each with its alt, its consent flag and, new, a `hotspot` that `page-images.mjs` writes
as a Sanity hotspot. The old keys stay (the tower feeds the 404, the sanctuary Wedding,
the building Contact). What to Expect's wide arch moved from the teenagers (now in the
hero) to the girls at a fellowship dinner, so no photo appears twice on Home; the
spare-image pool lends nothing on Home (checked on the fixture render). A dry run now
reports a photo it would upload, with a placeholder ref, instead of stopping the plan.

**The full hero honours hotspots.** Every frame was cropped dead centre, which put faces
under the headline. `heroObjectPosition` turns a frame's hotspot (mapped through any crop)
into `object-position`, as the split hero already did; no hotspot keeps the centre.

**Phone frames were blurry.** `sizes="100vw"` made a 390x844 DPR 3 phone fetch the 1200
variant for a picture cover draws 1271 CSS px wide (3813 device px). `heroSizes` states
the covered width with a media condition, so that phone now fetches 2400; a 1440 desktop
still gets `100vw` and the same 1600 (DPR 1) or 2400 (DPR 2) variant as before.

**Library labels.** `81f7ac_0d2d` is children on the chancel steps (not teens on outdoor
steps), `08181c_5d24` is a man handing a woman a listening headset (not a greeting), and
the Ministries youth photo's alt says the teens are singing.

_2026-09-24 — Light-only, Watch live, the menu's groups, the designer credit, and the menu test flake (`feat/light-only`)._

**Light-only.** Dark mode left Home practically unchanged (its identity is fixed
brand bands) and only flipped the cream reading pages, while costing each branch a
second design pass, dark-only clashes and about a third of its checks, so the site now
always renders light (CLAUDE.md rule 3, `site.theme` in `src/data/site.ts`). The theme
init never reads localStorage or `prefers-color-scheme` and never adds `.dark`; the head
says `color-scheme: light` and no longer offers a dark `theme-color`. The theme toggle
came out of the header, the footer rail and the mobile menu; `ThemeToggle.tsx` and the
`.dark` block stay, dormant. The dark axe sweep (`a11y-dark.spec.ts`), the dark runs of
`contrast.spec.ts` and `menu.spec.ts`, the dark styleguide shot and baseline, and the
dark pairs in `theme-tokens.test.ts` came off; the shoot scripts shoot light only.

**Watch live.** A "Watch live" link beside Give on the desktop bar (the nav's own quiet
link style, not a second plate) and above Give in the mobile menu (44px tap target),
to Site settings' live stream address, else the YouTube channel, else nothing; new tab,
`rel="noopener noreferrer"`. During the service it reads "Live now" with a pulsing gold
dot: Sunday, from the Site settings service time, for 75 minutes, on the church's clock
(America/Indiana/Indianapolis), start inclusive and end exclusive. The logic is
`src/lib/live-service.ts` (15 unit tests: before, at start, inside, at end, other days,
the visitor's zone, winter time, both DST changeover Sundays, a late service past
midnight); the header is upgraded by a hand-inlined copy in BaseLayout (re-checked every
minute and on every navigation) guarded by `live-service-inline.test.ts`, which also
runs both copies over two days of instants; the menu imports the module, because its
rows only render in the browser. The dot is `aria-hidden` and stops pulsing under
reduced motion; the words carry the state.

**The menu's dropdown group** (Nathan's review): "Our Church" is set in the rows' own
display face and size, is not a link, carries a small gold caret, and names a nested
list (`aria-labelledby`) whose links are indented 25px, one step smaller, under a thin
gold rule. Always open.

**The designer credit.** The footer rail now always carries "Designed by Nixon Creative
Studio" (Site settings' `footerCredit` / `footerCreditUrl` still override it), the
prefix in the rail's small caps and the name in Castoro italic with a gold rule that
draws in from the left on hover and focus (instant under reduced motion). Below `sm`
the small-print row keeps 5rem clear of the back-to-top chip.

**The menu test flake.** `tests/menu.spec.ts` clicked the server-rendered trigger before
the `client:idle` island had hydrated, and under load the click was lost. MobileNav now
sets `data-menu-ready` in a mount effect (not in the server HTML) and the tests wait for
it. `--repeat-each=10 --workers=4`: 70 passed, 10 skipped (the WebKit-on-Windows skip),
0 failed.

_2026-09-24 — Footer and mobile menu in the church identity (`feat/footer-identity`)._

The rollout plan's "footer carries the Praise & Proclaim mark and the four
goals". The 01 to 10 numbers came off the footer's link columns and the
mobile menu's rows (rule 11: a menu is not a sequence), and both lists are
now `<ul>`. The footer gained a row of the four goals under the poster row
(`src/components/church/GoalsRow.astro`, glyph, name and Who We Are's small
line, each to its band on /who-we-are, two by two on a phone), the Praise &
Proclaim mark as its sign-off in place of the italic tagline, and the
bottom line "An American Baptist congregation in downtown Muncie since 1859"
(`site.founded`, a new constant in `src/data/site.ts`). The stained-glass
photo texture is gone; the 1927 Hannaford rendering runs along the bottom
edge as faint gold line art (`src/assets/footer-rendering.webp`, the pencil
lines lifted off the paper into a four-step alpha, 31,556 B, used as a CSS
mask over the gold token, inside a `content-visibility: auto` box so it is
not fetched until the footer nears the viewport: the eager fetch measured
~75 ms of simulated LCP on /, and with the box the drawing is not requested
during load at all). The Pages column sets its list in two short
columns; Office now holds the hours, phone and email, and prints the street
only when the poster row above it did not, so the address appears once. The
wordmark moved to the base rail as the footer's home link. The mobile menu
gained the same goals, compact, at its foot, slotted into the island by
Header.astro; a goal followed from the menu closes the sheet (a new
menu.spec.ts test covers it, and the numbering test became a no-numbers
test). `src/lib/church-goals.ts` is the one code-side list of the goals,
outside the `church` scaffold capability because the chrome draws it on
every page; `ministry-goals.ts` reads its `GOALS` from it. The theme toggle
is untouched.

_2026-09-24 — The document list as a ruled list (`feat/document-list-rows`)._

DocumentList's one-to-four form gave up its arched door cards for a ruled list:
Nathan's call, from an approved mock, that the arch cards felt repetitive and an
arch doesn't suit a document. Each row is a three-column grid at desktop (the year
in Castoro Titling gold, an empty cell when there's no year, so titles still align;
the title in Castoro paper with its note beneath in italic taupe; the action at the
right, a gold UI-caps text link with a trailing arrow), stacking to year, title,
note, link on a phone, between a gold rule above the list and a hairline below each
row. The title is plain text now; the action link is the one control, and its
accessible name folds in the document's title (several rows in a list say
"Download PDF"). `documentForm()` in `src/lib/document-doors.ts` returns `'rows'`
in place of `'doors'` (tests updated); `DOOR_LIMIT` is now `ROW_LIMIT`. The
five-or-more register form is unchanged, styled to read as the same family (the
same heading grammar, the same gold rule). The dead door-card CSS (`.dl-doors`,
`.dl-door`, `.dl-head`, `.dl-body`, and their two breakpoint overrides) came out of
`globals.css`; the ruled list's own grid lives in `DocumentList.astro`'s `<style>`.

_2026-09-24 — Utility identity: /give, /contact, /404 and /privacy (`feat/utility-identity`)._

The four utility pages in the church identity (rollout plan step 8 and 10).
Hours.astro became the office door: a fixed taupe band with the door glyph and
the hours from Site settings as ruled days-and-times rows, split by
`src/lib/office-hours.ts` (unit-tested). GiveBand's /give h1 opener moved to
the indigo page-opener grammar with the basin drawn large in gold, so /give
no longer opens and closes on two gold bands; Home's gold h2 band is
byte-identical. /404 is an indigo apology with four glyphed doors (Visit, Who
We Are, Blog, Give; `notFoundPage` gained an optional fourth door pair and
lost its starter residue); /privacy has the same opener over one readable
column, and its fallback copy is this church's policy, not the starter
client's. `scripts/pages/contact.mjs` now uses the church's own headings
(Contact, Church Office Hours, Pastors' Office Hours, Notify Us), lede and
button labels, a hero photo no other page uses (the church at dusk,
`contact-exterior`), and prints the Tuesday hours once; `give.mjs` dropped
its two eyebrows; `not-found.mjs` names the four doors and drops the reused
tower photo. Dry runs only; `/styleguide/give` and `/styleguide/contact`
render the compositions from read-only fixtures.

_2026-09-24 — Beliefs identity: /beliefs and the RichText body in the church identity (`feat/beliefs-identity`)._

The overnight rollout's Beliefs branch, owning the RichText BODY (`RichBody.astro`,
`src/lib/rich-shape.ts`, the `.rt-*` CSS, now in `src/styles/ledger.css`); the band
heading stays the Visit pass's. **Grounds:** a new pure module, `src/lib/rich-ground.ts`,
gives each text band a ground from its place on the page: the cadence's paper turn stays
paper, its muted turn becomes a full-width brand band (indigo, brown or taupe), never
the colour of the band beside it or of the previous brand text band; SectionRenderer
passes it as `ground` and draws no divider beside a brand band. No schema change, no
colour field (rule 9). **Shapes (rule 11):** prose is always one reading measure (the
`run2` / `run3` newspaper columns are gone, in both flows), three or four h3 columns
hold at most 70 words each (`columnWords()`), a section of reading text sets its head
beside the text (`beside`), the row shape lost its decorative rules, and run-in labels
are italic heads instead of tracked capitals. **The page:** `scripts/pages/beliefs.mjs`
takes the church's own headings back (Our Basic Beliefs; Four Values Baptists
Emphasize with its four headings unmerged; Our Confession & Denominational Identity
Statement; Membership; Our Church Covenant; Our Baptist Affiliation; Have questions?),
drops every band eyebrow, and moves Membership before the covenant so the covenant is
read on the indigo. Not a word of doctrine changed. `/styleguide/beliefs` renders the
composition from `scripts/data/fixtures/beliefs.json`. Dry run only.

_2026-09-24 — Ministries identity: the four goals as the page's organising motif (`feat/ministries-identity`)._

The overnight rollout's Ministries branch, owning `src/lib/ministry-band.ts` and how
a Ministry band draws. The ministry document gains an optional **"Goal it serves"**
(`goal`: worship, the-way, witness, work; the ids of the goals on /who-we-are; in
NON_STEGA_FIELDS). `resolveMinistryBands()` now puts a derived **goal index** in front
of a page's first Ministry band when any ministry names its goal
(`src/lib/ministry-goals.ts`, `sections/MinistryGoals.astro`): "Our Goals" on the deep
indigo band, the four goals with their building glyphs and the church's bracketed
words, each listing its ministries linked to their bands. Nothing stores it, so it
cannot disagree with the documents, and with no goal answered it is not drawn.
Which goal a ministry serves is written only where the church's own words say so:
`scripts/set-ministry-goals.mjs` (dry by default, backup-first) writes Worship ->
Worship and Youth, Adult -> The Way from `scripts/data/ministry-goals.json`, which
quotes the line for each; Children and Outreach are left for the church. The rendered
block types gained a `DerivedBlocks` registry in `pageBuilder.types.ts` so a church
scaffold removal leaves `RenderedBlock` whole. `scripts/pages/ministries.mjs`: a window
hero (every age in three lights, photos no other page uses), no decorative small lines
on the hero or the timeline, and the two children's-church lines written as class
lines ("Kickstart Children's Church (102): Preschool - 2nd grade") so the timeline
reads each as a class with its room. Dry run only; `/styleguide/ministries` renders it
from a read-only fixture, with each ministry's goal taken from the answers file.

_2026-09-24 — History identity: /history in the church identity (`feat/history-identity`)._

The overnight rollout's History branch (`docs/superpowers/plans/2026-09-24-fbcm-rollout-overnight.md`),
owning HeritageBand's h1 opener path and the history composition. A band with no dates
that opens its page now draws as **`HeritageOpener.astro`**: the church's brown, the span
"1859 to <build year>" derived from the first timeline row and the build date
(`src/lib/heritage-opener.ts`, 7 tests), the h1 sized by length, the block's photo in a
door arch and `archive` in a lancet. The dated cream band and the undated brown h2 band
are untouched. `scripts/pages/history.mjs` restores the church's own heading "Our
History", opens on the Wix history page's own header photograph (the women's group) and
Pastor Cassius M. Carter, heads the timeline with the church's "highlights of our
history" and ends it with a **Today** row in the church's present-tense words (no year
typed), drops three decorative eyebrows, and corrects three era alts (the courthouse
engraving, a stone house in the snow, George Saunders). The Hannaford rendering stays on
Home only. Dry run only; `/styleguide/history` renders it from a read-only fixture.

_2026-09-24 — Visit identity: the Visit page and the shared looks it settles (`feat/visit-identity`)._

The Visit page composed from the approved prototype
(`docs/superpowers/prototypes/2026-09-23-visit/visit.html`) with Nathan's
four answers, and the shared components it restyles for every page: the
Timeline as the numbered door-step path (`src/lib/morning-path.ts`), the FAQ
band on the deep indigo, ImageText's people in arches with a small second
photo and a room board (`src/lib/photo-subject.ts`), the gold closing band,
the split and text-only heroes on the indigo brand band with the window
hero's facts and closing gold accent, SundayTimes' doors path, HeritageBand's
undated Our building on cream, and the RichText band heading on the one
grammar. Schema, additive and optional: `heroSection.headingAccent`,
`imageTextSection.detail`, `timelineRow.image`, and the timeline marker is
no longer required. `scripts/pages/visit.mjs` composes the page (dry run
only; waits on a deploy) and `/styleguide/visit` renders it from a
read-only fixture.
_2026-09-24 — Staff identity: /staff in the church identity (`feat/staff-identity`)._

The overnight rollout's Staff branch (`docs/superpowers/plans/2026-09-24-fbcm-rollout-overnight.md`),
owning StaffGrid, ScriptureBand and TeamGrid. **StaffGrid** is now a band of
lancet portraits, its ground derived from the group it shows
(`src/lib/staff-band.ts`: pastors gold, coordination brown, support taupe,
everyone paper), with the band h2 in `H2_DISPLAY` and a new optional `intro`
(the church's own paragraphs) beside it; it moved to SELF_CONTAINED in
`sectionCadence.ts`. **ScriptureBand** takes the Watchword band's verse
treatment on indigo-dark, highlights every occurrence of its accent word, and
gains an optional `heading` and `intro`. **TeamGrid** (unused) follows the staff
list layout. `scripts/pages/staff.mjs` recomposes the page under the church's
own headings: a two-light window hero of the Co-Pastors (library headshots used
nowhere else), Pastors & Staff, the pastors' whole letter (`#letter`, kept on
both /staff and /who-we-are until the owner decides), Church Coordination Team,
Deacons (with "What are Deacons?" restored), Support and volunteer roles, and
Every Member of this Church as the whole church section (1 Corinthians
12:4-6). Dry run only;
`/styleguide/staff` renders it from a read-only fixture until it is applied.
/ministries and /beliefs change with the two components.

_2026-09-24 — Wedding identity: the wedding page, the gallery, the document list and the quote (`feat/wedding-identity`)._

One branch of the overnight rollout (`docs/superpowers/plans/2026-09-24-fbcm-rollout-overnight.md`),
owning GalleryGrid, DocumentList and QuoteBlock. **GalleryGrid** now draws in two forms
chosen by its photos (`src/lib/gallery-form.ts`): every photo named is a row of door
arches on indigo-dark with each room's name under it; otherwise an arcade of lancets with
no text. The caption field is retitled "Name (optional)", same field. **DocumentList** is an
indigo band: one to four documents are cream door cards with a gold plate that says
"Download PDF" or "Open on <host>" (`src/lib/document-doors.ts`), five or more a year
register (the blog's publications). **QuoteBlock** is a gold band. `scripts/pages/wedding.mjs`
is recomposed (dry run only): the window hero with three weddings, Ella Mae Lemen's own band
off her staff document, the five rooms named in the church's words, Hanna and Nathan on gold,
"Weddings here" as an arcade, and the documents as doors; its PDF uploader now refuses to
upload without `--apply`. `/styleguide/wedding` renders the fixture. No schema field added.

_2026-09-24 — Journal identity: /blog, the archives and the post page in the church identity (`feat/journal-identity`)._

An identity pass over the "I1 Register" and "P2 Bulletin" designs, not a
redesign: their structure and every derivation stay. The home page's Church
Blog row became `src/components/blog/PostRow.astro` (DynamicList draws it,
markup unchanged) and the journal uses it everywhere a list of posts appears:
the register on /blog and every archive (paper tone, grouped under gold-ruled
years in the display face; the 4:3 plates became lancets), Worth coming back
for (the taupe band, `H2_DISPLAY`), and a post's More from this series (the
taupe foot band with the Sunday before/after doors and the gold All posts
plate). The opener is the indigo band, with the index's door showing its
post's featured image in a door arch. On a post, every ink is a brand token
and the cover hangs in a door arch with no caption (a slide uncropped under an
indigo door head, a photograph as a wide door). `weekOfLabel()` moved to the
church's day (`localDay()`), closing the PENDING item; `SeriesRow` gained
`cover` and `datetime`. No schema change, no page-module change.

_2026-09-23 — Home identity: the home page composed from the church blocks (`feat/home-identity`)._

The home page's six bands, ported from the approved prototype
(`docs/superpowers/prototypes/2026-09-23-home/home.html`) with Nathan's
overrides, and the section changes they needed, which also reach /visit,
/contact, /history and /give. **What to Expect** is the hymn board: the
Sunday-times band redrawn as a full-width brown band with the times set
straight onto it in gold numerals (`src/lib/hymn-board.ts`), optional
`intro`, `notes`, `photos` and `cta` fields, the photos in a wide door arch
with a lancet over its corner. **Our Goals** is the link-card doors with a
new `glyph` per card, drawn on indigo-dark as the four goals. **Our
Building** is the heritage band with `dates` and an `archive` photograph: a
fixed cream band, the Hannaford rendering multiplied onto the paper, and a
dated list ending in the present, whose year is the build year
(`src/lib/heritage-dates.ts`). **Church Blog** is the journal list as taupe
rows with a lancet cover each, and **Give** is gold on every page, in both
themes. The hero is unchanged except that its buttons are the gold plate
(the one button family, ruled the same day). `scripts/pages/home.mjs`
composes it and waits on a deploy before `--apply`; `/styleguide/home`
renders it from a read-only fixture until then.

Task 6 closed the review's loose ends. **One heading grammar** for every
church band h2, Castoro Titling at `text-h2` (`H2_DISPLAY`,
`src/lib/heading-grammar.ts`): the arched-door LinkCards heading came down
from `text-title` and HeritageBand's moved from the reading face through a
new `SectionHeading face="display"`, measured before and after at 1440 so
that only those headings moved. The footer's closing band now reads "10:45
am", not "10:45 AM" (`clockParts()` in `live-sunday.ts`). The 1890 date is
cut to its move clause. The greeter photo, already on Who We Are, left the
home page for the teenagers at a table with a Bible (Nathan's decision).
`goalsEndDark` went with its last caller; GiveBand's h1 width is a `wide`
prop instead of two fighting `max-w` classes; the blog rows print and stamp
one day, the church's (America/Indiana/Indianapolis); a seed dry run refuses, with instructions, rather than
uploads (`scripts/lib/page-images.mjs`, now tested).

Gates: 792 unit tests across 53 files, `test:scripts` 24, `astro check` 0
errors, format clean, `audit:studio` clean, Playwright 339 passed, 1 skipped.
Sheet 127,475 B inline on the home page (limit 147,456 B). Parity
recaptured at the fixpoint, 164/164, the sheet identical on both builds.

_2026-09-23 — Who We Are: brand palette only, church year removed, window proportions (`fix/window-height`)._

The site owner reviewed the identity pass below and ruled on three things.
**Brand colours only.** The off-brand identity tokens (the six season fills,
goal green and purple, mint, gold-light, night green, season-deep and the
purple and green inks) are gone from `@theme` and `.dark`; the bands now read
`--color-band-indigo` (#292854), `-deep` (#1c1b3a), `-gold` (#d59b29),
`-brown` (#39251e), `-taupe` (#b5aba3) and `-ink` (#1c1b3a), with the brand's
own dark values (#22214a, #1b1a3a, #2b1b16) under `.dark`. The window hero is
indigo with gold accents, the Watchword band indigo-dark, the goals indigo,
gold, brown, taupe (dark, light, dark, light: brown-mid could not carry the
gold accent at body size, so Witness took brown and Work taupe), the pledge
indigo, the letter brown-mid, the link-card doors indigo, and the rule button
indigo (gold on dark bands). The nave scrim is 80% indigo-dark, measured over
pure white. `theme-tokens.test.ts` measures every pair in both themes.
**No church year.** A Baptist church does not follow it: `church-year.ts`,
its test, `SeasonLine.astro`, the season lookup in Hero, the styleguide's
season fixtures and the daily 05:15 UTC deploy schedule are removed.
**The window fills its column.** The arches started ~290px below the words at
1440; from 1200px the window now takes 8/12 of the grid, the headline is a
modest `clamp(36px, 3.5vw, 54px)` and the text's bottom padding shrank, so
the middle arch's top sits within ~30 to 65px of the label's top at 1024 to
1920, both faces still inside it. Sheet 119,658 B inline on the home page
(from 120,848 B); 760 unit tests across 50 files. Parity 163/163 after the
recapture.

_2026-09-23 — Who We Are "alive": the church identity pass (`feat/who-we-are-alive`)._

The Who We Are page was rebuilt from the prototype
(`docs/superpowers/prototypes/2026-09-23-who-we-are/c-alive.html`) as a set of
reusable church sections, so the identity can reach other pages later. New
primitives in `src/components/church/` (ArchFrame, BuildingGlyph,
WatchwordMark, SeasonLine) and a `rule` variant on CtaLink (square, gold rule
beneath: the site owner rejected the prototype's arched button head, and ruled
out visible photo captions anywhere). New identity tokens in globals.css
`@theme` and `.dark`, every pair gated in `theme-tokens.test.ts`, with the
geometry in a `/* Church identity (2026-09-23) */` block. The season of the
church year is derived from the date (`src/lib/church-year.ts`, rule 15), so
the hero band and the season line turn over with the daily scheduled deploy
(`.github/workflows/deploy.yml`, 05:15 UTC).

Four new blocks in `churchSections.ts`: `watchwordSection` (WatchwordBand,
with `src/lib/highlight-words.ts` picking out "praise" and "proclaim"
stega-safely; `RUN_SOURCE` is now exported from `preview-stega.ts`, noted on
PORTS.md card 29), `goalsSection` (GoalsBand, four goals in four compositions
and colours chosen by position through `src/lib/goal-layout.ts`),
`pledgeSection` (PledgeReading) and `letterSection` (PastorsLetter). Hero
gained `layout: 'window'` (the season band with a triple lancet, dropping into
the Watchword band when that is the next block, through SectionRenderer's
`dropInto`), and `linkCard` gained an optional `image`: when every card has
one, LinkCards draws arched doors. `glyph` joined `NON_STEGA_FIELDS`;
`isDarkBand` and `heroOverlay.ts` learned the new bands; the Help guides cover
each block. The site sheet is 120,810 B inline after the merge of the dead-CSS
trim; the CSS inline ceiling went to 155,648 B mid-branch and came back to
147,456 B once the trim landed (rule 20). 765 unit tests across 51 files.

`scripts/pages/who-we-are.mjs` is recomposed around the new blocks but NOT
applied: the schema has to deploy first, then
`npm run seed-pages -- --only who-we-are --apply` uploads the Welcome Booklet
and writes the page. Until then `/styleguide/who-we-are` renders the
composition from `scripts/data/fixtures/who-we-are.json`
(`scripts/page-fixture.mjs`, page-agnostic). Parity recaptured: before the
recapture every page differed only in its inline sheet, and `/styleguide` in
its new fixtures; after it, 163/163 PASS with the sheet at 120,810 B on both
builds. Open loops are in `docs/PENDING.md` under "Who We Are alive".

_2026-09-23 — Dead CSS trimmed from the inline stylesheet (about 34 KB per page)._

The inline site sheet was close to its 147,456 B ceiling (CLAUDE.md rule 20):
the post-page sheet was 143,982 B. Most of the waste was Tailwind generating
utilities from files that never render, because v4 scans every tracked file.
`globals.css` now carries `@source not` for archive/, modules/, scripts/,
tests/, prototypes/, the Playwright configs, src/sanity/, public/, brand/,
the root config files, `src/**/*.test.ts`, and the starter's unimported
component-library files (eleven shadcn / Magic UI primitives, Starwind,
PrimeReact, the orphaned CopyEmailButton). New `src/lib/css-sources.test.ts`
fails if anything in src/ imports a file excluded that way, so reaching for
one of those components later is a loud failure instead of a silently
unstyled one. Also removed: `starwind.css`'s import (Tailwind never compiled
it, so its `@theme` blocks shipped verbatim and did nothing), the unused
chart, sidebar and Starwind colour tokens (also out of
`brand/brand.config.json`), `@import 'shadcn/tailwind.css'` in favour of its
data-state variants vendored verbatim (the import emitted scroll-fade and
shimmer `@property` rules unconditionally), and globals.css rules for the
archived portfolio module and two long-gone post-body hooks. Every removed
class was checked against all built output. Sheets: home and pages 133,453 B
to 99,471 B; post pages 143,982 B to 110,148 B. Left in place, with reasons,
in the branch report: utilities generated only by explanatory comments
(`ring`, `text-cream` and about ten more, roughly 770 B) and Sofia's Greek and
Cyrillic `@font-face` subsets (about 860 B).

_2026-09-23 — No more visible captions printing the photograph's alt text._

The owner: "we don't need the photos on the website to have captions like
this, the pictures speak for themselves." `ImageText.astro` printed the
image's alt text under every shape as a `figcaption` (a policy from the
RichText Ledger and photo-shapes pass, "THE CAPTION IS THE ALT TEXT"), and
`SundayTimes.astro` did the same for its borrowed frame photograph. Both are
now silent: the alt text stays on the `<img>` for screen readers, nothing
prints it as reading copy. The P2 Bulletin's plate caption
(`src/pages/post/[slug].astro`) had a related but narrower bug: when a series
slide's cover carried no editor-typed caption, it fell back to the cover's
alt text; that fallback is gone too, and the plate now falls back to the post
title instead. Kept as-is: `GalleryGrid`'s per-image caption and
`VideoEmbed`'s caption, both real editor-typed fields distinct from alt, not
a restatement of it. Dead CSS removed with the markup: `.ph-cap`, `.ph-gcap`
and their shape-specific margin overrides; `.ph-tick` stays, it is also the
band eyebrow's hairline. The site stylesheet dropped from 134,013 B to
133,305 B; the parity baseline was recaptured (162/162 PASS, the recapture
and rebuild agree on the byte count, the fixpoint CLAUDE.md rule 20 asks for).

_2026-09-23 — The header no longer shifts the page when you scroll._

On every image-hero page the first 8px of scroll removed overlay mode's negative
margin, so the whole page dropped by a header height (measured on the live home
page: `#main` from 0 to 89px). The header is now sticky at minus its own height, so
it scrolls away with the page, and once past 150px a scroll up pins it: `top` eases
to 0 and the bar slides in over the content, and a scroll down slides it away again.
The layout slot never changes (`#main` holds still at every scroll position, 375
and 1440, both themes), and a new test in `tests/anchors.spec.ts` guards it.

_2026-09-23 — Hero headlines sized by their own length; the Sunday band's photograph hung in the grid._

The RichText Ledger and photo shapes fixed the text and text-and-photo bands but left
two things the site owner still called out on production. Every hero h1 was titling
capitals at `text-h1` (or `text-display` on the home hero) inside a 12ch measure
whatever its length, so the 76-character /who-we-are statement set as nine lines of
capitals and /visit, /beliefs and /give each filled the first screen with four. And
the home page's Sunday band hard-coded its borrowed photograph as a half-page 4:3
`bleed-right` crop.

`src/lib/headline-scale.ts` now classifies a headline from its stega-cleaned text
into `poster` (short: today's look, unchanged), `title` (medium: capitals one size
down at the new `--text-title`, 18ch) or `sentence` (long: Castoro, sentence case,
`text-h2`, 22ch), with the longest word demoting a headline whose widest word would
not fit a 320px phone at that scale. Hero, the text-only hero through
`SectionHeading`'s new `scale` prop, the band-opening h1 of `GiveBand` and
`HeritageBand`, and the journal `Opener` all use it. Measured at 1280px: /who-we-are
went from 9 lines and 766px to 4 lines and 233px; /visit and /beliefs from 4 lines
(341px) to 3 (190px); /give from 4 (341px) to 3 (190px); /ministries, /staff and
/blog from 3 to 2. The posters (/history, /wedding, /contact, home) are byte-identical.
A sweep from 320px to 1680px in 16px steps found no word split across lines and no
horizontal overflow on any of the eleven pages.

`SundayTimes` now hangs the photograph inside the grid in ImageText's frame (`.ph-hung`
hairline, `.ph-cap` caption), sized from the asset's own aspect via `photoAspect()`:
landscape fills the right column at 3:2, squarish and portrait pictures are held to
26rem and 20rem at 4:5. At 1280px it is 373px tall against a 581px left door (it was
468px, bled to the viewport edge).

_2026-09-22 — Five branches integrated to `main` (`integrate/2026-09-23`)._

The RichText Ledger and photo shapes, `chore/cleanup`, the Studio pass
(`feat/ministry-bands` with `feat/editor-guide`, `feat/studio-readability` and
`feat/settings-placeholders` beneath it), the journal polish (with
`feat/journal-index`) and the photo library's two data files were merged in that
order on one integration branch. The code conflicts were small: `SectionRenderer`
now resolves Ministry bands first and then runs the Ledger's photo-shape pass over
the resolved rows, so a Ministry band with a photograph gets a photo shape like any
other ImageText band; the dead `proseBody` copy in `richSections.ts` stays deleted
(the live one in `sections.ts` carries both `h4` and the mailto/tel link fix); and
`scripts/pages/ministries.mjs` loses both of its now-unused helpers. Site settings
placeholders are filled at the fetch chokepoints, before the Ledger or the photo
classifier measures any text, so the order needed no change. Parity was recaptured
once on the integrated tree and proved as a fixpoint. Full conflict log and gate
output are in the integration report.

_2026-09-22 — The RichText Ledger and photo shapes: a photograph belongs to its text, not to a column below it._

A per-section critique of the deployed art-direction site (92 section screenshots at
1440 with real scrollbars, 12 phone pages) found the vocabulary had landed but the
composition had not: about half the site's bands were the same heading-left,
prose-right shape, and every ImageText photograph sat as a large 16:9 rectangle
below the text in the opposite column. Nathan: "the whole huge rectangle in a
different column just looks bad and I don't see other websites doing it." An audit
of thirteen church sites (Two Ten Creatives' "best of 2026" list plus Highland Park
Presbyterian and Peachtree Church) confirmed it: nobody does that. Two variant
loops, each judged against a prototype approved as the visual spec, replaced it.

`RichTextSection` now lays its body out from the body's own shape (the "Ledger"),
classified in `src/lib/rich-shape.ts`, first match wins: `row` (a band with a
heading whose body has no h3, h4, list or quote, 3 or fewer paragraphs, 80 words
or fewer),
`columns` (2 or more h3 groups whose bodies are only paragraphs, 150 words or fewer
per group), `sections` (any other body with an h3), `register` (8 or more
paragraphs, at least 80% of them 35 words or fewer), `ledger` (lists of 3 or more
items carrying at least 40% of the words) or `prose`. A body h2 counts as an h3, a
blockquote is its own piece, a numbered list stays an ordered list, and a body with
h4 but no h3 has its h4s promoted to h3 (final-review fixes, 2026-09-22). Nothing
is decided from a field. `ImageText` now places its photograph by the photograph's
own shape, classified in `src/lib/photo-shape.ts`, first match wins: `window` (the
page's first portrait, aspect 0.85 or less, set in a lancet arch taken from the
church's own window tracery), `frame` (any later portrait of aspect 0.85 or less), `legend` (aspect 1.8 or
more with a "left to right" paragraph over 3 to 8 listed names), `plate` (aspect
under 1.25 with a year from 1500 to 1949 in the alt or eyebrow), `ground` (aspect
1.3 or more and 2000px wide or more, not the band straight after a photo hero, and
a second one only 4 or more rows after the first on a page of 6 or more rows) or
`row` (beside the text, the default). A page-level pass assigns shapes across all
of a page's photo bands together, so there is at most one window and at most two
grounds per page, and an editor swapping one band's picture can change another
band's shape.
One shared renderer, `RichBody.astro`, draws both, so a photo band's prose and a
text band's prose read as one grammar. See `docs/agent/components.md`.

Two new type sizes were added to the theme: `--text-item` and `--text-dense`, no
more. Zero Sanity schema changes for Parts A and B; one deliberate exception
afterward (see below). Ten tasks, subagent-driven, Sonnet for the mechanical span
splitting and classifiers, Opus for the two renderer rewrites and both gate
passes.

**The stylesheet crossed the inline limit mid-branch.** The new `.rt-*` and
`.ph-*` CSS grew the site sheet from 122,466 B to 133,535 B, past the
131,072 B threshold that had kept it inlined since plan 2c, and every page
silently fell back to a render-blocking linked sheet with no gate noticing
(parity is the only gate that would have caught it, and it was mid-branch by
design). Fixed by splitting the inline-asset limit in `astro.config.mjs`: CSS
files alone get a 147,456 B ceiling, kept under the embedded Studio's
165,056 B sheet so the Studio never inlines; every other asset keeps the
131,072 B limit. CLAUDE.md rule 20.

**One schema change, made deliberately mid-branch with Nathan's sign-off.**
Opening the Studio's Text field on the Ministries Adults band, which the
seeded content already carried as `h4`, crashed with "Could not find Sanity
schema type for style: h4". The section body schemas had never declared it.
Added `h4` ("Small heading") to the `proseBody` style list in `sections.ts`
and `richSections.ts`, the one place both files need it; typegen and a
render-identity diff (`dist/client/ministries/index.html` byte-identical
before and after) confirmed the schema widening changed nothing already
built.

**The ground's eyebrow moved from gold to cream.** The plan specified
`text-gold` for the ground's eyebrow, matching the prototype, but measured at
2.86:1 on the home page's ground photograph, below the 4.5:1 AA floor for
16px UI text, and the failure was real rather than a test artefact (confirmed
under the words themselves, not just the whole eyebrow box). Switched to the
same `text-bg` cream the full-bleed hero's own eyebrow already uses over a
photograph, per the plan's brand rule that gold is never set as text over a
light or uncertain ground; measured 7.18:1 or better on every ground
afterward.

Gates: 632 unit tests (up from 588), `astro check` and lint clean, Playwright
305 passed / 0 failed / 1 skipped by design (chromium 171, chromium-scrollbars
68, webkit-iphone 66). Parity recaptured twice, reaching a fixpoint both times
at a 133,857 B inline stylesheet, 162/162. Studio click-to-edit was verified
in Nathan's signed-in Chrome against local `wrangler dev` on the Ledger's said
lists, piped table, run-in labels, the lancet heading/body/caption, and the
legend names. Open items, content findings and parked minors are in
`docs/PENDING.md`.

_2026-09-22 — The service time, address, phone and email live in one place._

The page seeds had typed Site settings values into 46 places across 14 documents, so a
new service time meant a hunt. Site settings placeholders (`{time}`, `{address}` and six
more, `src/lib/settings-placeholders.ts`) are now filled at the two fetch chokepoints,
`sanityFetch` for the build and `previewFetch` for Presentation, so no component needed to
change and the editor sees the real value in the preview. `seed-pages` converts typed
copies before writing, and `scripts/settings-placeholders.mjs` is both the one-time,
backup-first migration and the standing audit (`--check`). The converter is narrow on
purpose: "(Mark 10:45)" and the "10:15-10:45 a.m." fellowship hour look like the service
time and are left alone, and the script refuses to write if any change fails to fill back
to the church's text. Parity was 162/162 with no placeholders in the data, and a local
build that simulated the migration changed only "10:45 AM" to "10:45 am". Same branch:
blog posts no longer default their Author to "Your Name", staff members get a "Show on
the Staff page" switch, Presentation labels the Blog page "Blog", guide links lost a double
slash, and scheduled publishing is switched on pending one repo secret.

_2026-09-22 — The Studio made easier to read._

Nathan found the Studio hard to read. The cause was measurable: every label, list row
and form field was set in Castoro, the site's reading serif, at Sanity's small UI sizes,
and the Help guides drew their prose in the theme's muted grey (6.73:1 in the dark
scheme against about 14.6:1 for ordinary text). The interface stack is now the system
sans (his choice), with Castoro Titling kept for pane headings; `brand.config.json`'s
`studio.fonts.body` was changed with it so `apply-brand` writes the same line back. The
guides' paragraphs and leads are no longer muted (14.59:1 dark, 14.61:1 light). The guide
icons are `@sanity/icons` components chosen by name (`src/sanity/guides/icons.ts`)
instead of emoji, which Windows drew small and unevenly. The workspace title "My Studio",
which also named the Studio's own photo source in every image menu, is now "First
Baptist Studio", and the church-at-a-glance pane no longer says "business".

_2026-09-22 — The Studio's Help guides, rewritten for the church secretary (PORTS.md card 41)._

`src/sanity/guides/content.ts` was still the starter's design-studio template and had
been unhooked from the desk on 2026-09-19. It is now ten guides in five categories
(Start here; Sundays and notices; Blog, staff and ministries; Pictures; When something
is wrong), each one a job the secretary will actually do, following the stonesteps-50k
rewrite. They sit in the Help group under "How the website works" and "Your church at a
glance". Every click path was checked against the schemas and then walked in the real
Studio, which corrected several guesses (there is no Discard or Unpublish in these
menus, the Media tool's tags sit on the right, and Presentation lists pages by their own
titles). The walk also found things the Studio cannot do yet, most importantly that the
service time was copied into about fifteen bands at seed time and that the `ministry`
documents are read by no page; those are listed in `docs/PENDING.md`. A guide on how a
band's picture decides its shape is drafted there; it waited for
feat/richtext-ledger-photo-shapes, which merged to `main` with this work on 2026-09-22.

_2026-09-22 — The journal polish: the post page as a bulletin, the archive as a register._

The journal (142 posts, /blog and its archives) was the one part of the site the
art-direction pass had not redrawn. An audit (`docs/superpowers/prototypes/2026-09-22-journal/audit.md`)
found the index showing the same posts twice, a "This week" band eight months stale,
a grid made of sermon slides, blockquotes louder than the sermon, Wix underlines on
130 posts, two event tables stored as bullet lists and dead `#viewer-` anchors. Nathan
chose P2 Bulletin and I1 Register from five prototypes. The post page now leads with
the Sunday's order derived from the post itself (`sermon-derive.ts`: Sunday, reading,
series; `post-body.ts`: tables, points, Q and A, the reading), hangs the series slide as
a plate or bleeds a real photograph, and ends without the closing CTA band. The index
and archives are a register grouped by year, with text filters, a de-duplicated "Worth
coming back for", a door that says "This Sunday" only when true, year spans on the pager
and a thin state for small archives. Built by two parallel Opus agents (post page;
index) from the shared derivation module, integrated and gated in the main session;
parity recaptured at 162/162 as a fixpoint (non-journal pages changed only by the
shared stylesheet's checksum, proved page by page).

_2026-09-21 — The art-direction pass: a full identity and layout rebuild off the generic starter look._

Nathan's read on the deployed plan-2 site was blunt: "very generic and plain... not
portfolio quality... I wouldn't hand it over to the client." Research against a
rubric scored it 6/20 against the best church sites in the country (King's Chapel,
Trinity Wall Street, Washington National Cathedral, St Bride's, St Paul's London),
and a photo-inventory audit found 118 real archive photographs against 22 in use.
The type system is Castoro Titling (capitals only, no weight axis), Castoro (roman
and italic) and Sofia Sans Semi Condensed, chosen from a five-system specimen page
after the first proposal (Fraunces / Newsreader / Archivo) was rejected as "typical
ai chosen fonts". Thirteen tasks, run as subagent-driven development with a fresh
implementer per task and a task-scoped review after each:

Header, footer and mobile menu rebuilt in the Stone Steps chrome idiom (an
overlay header that goes transparent over a full-bleed hero, a drop-from-top
indigo menu with numbered rows and a window-texture background, a footer with a
live-updating "this Sunday" line and numbered columns). The hero gained a
cross-fading photo slideshow with a WCAG 2.2.2 pause control, a live dated Sunday
line (`src/lib/live-sunday.ts`, server-static then client-upgraded), and
display-scale titling type. Every page-builder section was redrawn into the same
editorial grammar: ruled rows, asymmetric grids, hairlines instead of cards,
oldstyle figures, sticky narrow columns. A new shared derived-data module,
`src/lib/spare-images.ts`, computes a pool of "spare" photographs once per page
(from image/gallery/heritage blocks and unused hero frames) so a statement band,
a Sunday-times door photo and a heritage detail strip can each borrow a real
photograph with no schema change and no image ever borrowed twice. The journal
(blog index, post template, 404, privacy) moved into the same reading face. A
motion pass added scroll reveals on photographs and numerals, one hover language,
and two ambient loops, with `prefers-reduced-motion` honoured throughout.

Zero Sanity schema changes. Every task passed its own spec-and-quality review,
several with fix rounds; load-bearing cross-task defects (a missing dark-mode
value for `--color-gold-ink` that failed 34 axe-dark checks site-wide, a hero
frame borrowed for the Sunday-times door that silently duplicated a photograph
elsewhere on the home page, a plan instruction to delete the hero's pause control
that would have shipped a WCAG 2.2.2 violation) were caught and fixed before they
could compound. Closing gates found one real regression the per-task reviews
missed: `StaffGrid.astro`'s email links sat in a `grid-cols-2` card and overflowed
their column by up to 12px at the 320px reflow gate, because `overflow-wrap:
break-word` does not reduce a shrink-to-fit element's own intrinsic width (fixed
with `max-w-full`; the general lesson is CLAUDE.md rule 18). Merged to `main` at
`183a61f` and deployed. Three unused starter font packages and three dead starter
components (`FeaturedWork.astro`, `FeaturedJournal.astro`, `ProjectCard.astro`)
came out in the same closing pass. `playwright.config.ts` lost its `PORTABLE`
marker here: it now carries FBCM-specific `testMatch` entries (PORTS.md card 35).

_2026-09-06 — The starter catches up: Sanity phase 1, the family test standard, and two workflows harvested from the retiring church starter._

The starter had become the odd one out. It is structurally the canonical source (57 files carry the `PORTABLE` marker, PORTS.md has 44 cards, every client repo's `scripts/sync-check.mjs` diffs against it), but its stack and its gates were older than the sites it governs.

**A — Sanity phase 1** (PORTS card 10). `sanity` 6.4.0 to 6.9.1, `@sanity/vision` to 6.9.1, `@sanity/ui` 3.3.5 to 3.5.4, `@sanity/client` 7.23.0 to 7.26.2, `@sanity/visual-editing` 5.4.5 to 5.7.3 in both `dependencies` and `overrides` (npm refuses the whole install with EOVERRIDE otherwise), `@sanity/preview-url-secret` 4.0.8 to 4.1.5 (5.7.3 and 6.9.1 both want ^4.1.2, and 4.0.8 would nest a second copy). Stops at 6.9.1 deliberately: 6.9.2 is a PATCH release that crosses to `@sanity/ui` 4, which is a real migration. `@sanity/icons` stays on 3.x hoisted and the `sanity-plugin-utils` 2.0.6 override stays pinned. The same set is already human-verified in a signed-in Studio on presacademy, reid-design-site and mas-monograms. Verified here: exactly one `@sanity/ui` and one `styled-components` on disk and in the lockfile, one `errors.md#` bundle, typegen byte-stable, parity 10/10 after re-capture (the Studio's vendor CSS chunks moved; no page content did).

**B — The family test standard** (new PORTS card 35). The repo had `ci.yml`, `deploy-staging.yml` and `publish-due.yml`, no Playwright, no Lighthouse, and a CI job that ran typegen, build and the unit tests only. It now runs the family's whole gate: `astro check`, eslint, `prettier --check`, unit tests, `check:links`, the four Playwright suites on chromium and a WebKit iPhone profile, and a separate `lighthouse.yml` with an explicit url list and accessibility as a hard gate at 1.0.

Turning gates on for the first time is where the value was. `astro check` reported **222 errors**, and 163 of them were one bug: `sanityFetch(query, {}, null)` let TypeScript infer `T` from the empty fallback, so every page helper resolved to `Promise<null>` and every property read downstream was "does not exist on type 'never'". Two overloads on `sanityFetch` name what an untyped GROQ projection actually returns. The rest: `modules/` was being type checked in place when it is staged by design; nine components each redeclared a narrower image type than the projection returns (one shared `SanityImageObject` now); four hand-authored "U7" projected block types had drifted from the generated ones, which was a TODO the type check closed; a patch-builder interface that made `.setIfMissing(...).commit()` uncompilable; a spacer-divider branch testing for a variant the schema has never offered.

`check:links` found **135 broken internal links across ten pages**, all one cause: the nine opt-in module routes were treated as visible-unless-switched-off, like core sections, so a fresh clone rendered a footer and a nav full of links to routes it never builds. `getSectionVisibility` now has two rules, one per kind of route.

The Playwright suites found three real bugs on their first run: two region landmarks with the same accessible name on `/privacy`; `text-foreground/60` under 4.5:1 in two places; and every `<select>` on `/contact` with no focus indicator at all on Safari and iOS, because a Tailwind `focus:ring` is a box-shadow and WebKit drops box-shadow on native form controls. Chromium showed nothing wrong for that last one, which is the argument for running the sweep on both engines.

The format pass was verified with `npm run parity`, not by eye. A prettier pass can silently eat a meaningful space in an Astro template, and the one apparent text difference turned out to be React's `<!-- -->` separator moving where the parity normalizer collapses whitespace; the real `dist/client` HTML still reads "How did you hear about us? (optional)".

**C — Harvested from `ncs-church-starter`** before it is retired as a second library of record: `sanity-backup.yml` and `uptime.yml`, in the church starter's template stance (gated, schedule commented out, project id and origin read from repo variables) with the fixes the client repos had already earned folded in, encrypt-before-upload and the `--project-id` flag. The church-specific schema types were deliberately not taken; that is a separate decision.

---

_2026-08-28 — The Squarespace-grade editor: Astro 7, Sanity 6.4, embedded single-package Studio, live preview, in-canvas section controls._

The template takes the whole modern stack its descendant presacademy pioneered, so every future site is born with it. Four phases, each gated before the next.

**A — Framework upgrade.** Astro 6.3 to 7.2, `@astrojs/cloudflare` 13.5.5 to **14.2.4 exact** (the last release whose wrangler peer range fits the pin below), `@astrojs/react` 6, `@astrojs/mdx` 7, `wrangler` pinned `~4.110.0` (PORTS card 14), react/react-dom/react-is pinned **exact** 19.2.7 (card 13), and the `overrides: { vite: "^7" }` pin removed (it broke Astro 7's prerender step). `scripts/with-workerd.mjs` is now wired into `npm run build` (card 1), so the Windows prerender crash is handled rather than merely documented. Plus `session: false` in `astro.config.mjs`, `nodejs_compat` in `wrangler.jsonc`, `assets.not_found_handling` removed, and deploy switched to `wrangler deploy -c dist/server/wrangler.json`. Adapter 14 splits the output: `dist/client` is the static site, `dist/server` the SSR bundle.

Parity baselines were re-captured. Every diff across all nine routes was categorized first, and all of them fell into four framework-caused classes with nothing structural left over: the `<meta name="generator">` version string; `<astro-island uid="...">` (a generated identity, same family as the `prefix` the harness already normalizes); inline `<script>` and `<style>` bodies (esbuild and lightningcss changed their output); and whitespace inside text nodes (the Astro 7 compiler trims it). No class, id, aria, href, JSON-LD or text changed anywhere.

**B — Sanity 6.4 pin set and the studio fold.** The nested `studio/` package is **gone**. Schemas, structure and components moved to `src/sanity/`, the configs to the repo root (`sanity.config.ts`, `sanity.cli.ts`): one `package.json`, one `node_modules`. That is the real fix for the dual-module-tree crash that took presacademy's production Studio down on 2026-08-26 (card 10); `resolve.dedupe` is kept anyway as cheap insurance against a fork reintroducing a second resolution root. The Studio is now **embedded at `/studio`** through `@sanity/astro` and rebuilds with every deploy, so there is no hosted Studio to drift and no `studio:deploy` step; `sanity.cli.ts` deliberately omits `studioHost`/`deployment` so a stray `sanity deploy` cannot recreate the split. `buildLegacyTheme` (light-only, which left the Studio's dark mode all-white) gave way to `@sanity/ui`'s `buildTheme`; `apply-brand` now rewrites the Studio's two font stacks instead of a dozen legacy colour variables, and `brand.config.json`'s `studio.themeProps` became `studio.fonts`. `sanity-plugin-iframe-pane` retired in favour of the Presentation tool. CI lost its studio-prefix steps. Verified: exactly one `@sanity/ui` on disk, exactly one `errors.md#` chunk in the build, typegen byte-stable, standalone `npx sanity build .studio-dist` green, and the embedded Studio mounting in a real browser.

One markup change arrived with the refreshed lockfile and is unrelated to the fold: a newer react-aria inside `sonner` adds `data-react-aria-top-layer="true"` to the toaster region. After masking the framework-caused classes above, that attribute was the **only** residual difference on any page, which is what proved the fold itself render-neutral. Baselines re-captured a second time to absorb it.

**C — The preview stack** (cards 10 and 11). `src/lib/cms-preview.ts` (a second, runtime, draft-and-stega Sanity client, with this template's own enum fields seeded into `NON_STEGA_FIELDS`), `src/lib/preview-auth.ts` (a token fingerprint in the preview cookie, not the package's forgeable `'true'`), `/api/draft-mode/enable` and `/disable`, `/preview/live` (an SSE proxy over Sanity's listen API, never a poll), `/preview/[...slug]`, `PreviewLayout.astro` (chrome-less, forced motion end-states, the embedded-frame exit-button fix, and the click interceptor carrying this template's route map), `VisualEditingOverlay.tsx`, plus `src/sanity/resolve.ts` and a `PreviewNavigator` page list wired into `presentationTool`.

Because this template is page-builder-first, the four builder pages and every custom `page` doc preview in **full fidelity** through the same `SectionRenderer` the live page uses. The bespoke pages (faq, journal, privacy, 404) preview as their editable surface with a note saying so. (Contact was a fifth until plan 2b made it a `page` document, so it previews in full fidelity now.) No page-builder conversion was attempted: that is card 12 and a separate job.

Everything **fails closed** without `SANITY_TOKEN`, and legibly. The preview entry points answer 503 naming the missing pieces rather than throwing a Sanity client error, because a fresh clone hitting `/preview` should read as "not set up yet", not as a bug in the template.

**D — In-canvas section controls** (card 17). `src/lib/preview-edit-attr.ts` plus a preview-only wrapper in `SectionRenderer`: with `editDoc` absent the wrapper is a `<Fragment>` and renders nothing at all, which is why the static build stayed byte-identical and `npm run parity compare` passes 10/10 with the feature installed. The `pageBuilder` arrays gained a shared grouped, searchable insert menu (`SECTION_INSERT_MENU` in `sections.ts`), which is the menu that opens **in the canvas** when an editor inserts a section. The seeded in-Studio guide gained a Preview map row, two how-tos and a tip covering all of it.

---

_2026-05-30 — Forked from the Reid Design build; genericized to the ncs-astro-sanity-starter (core foundation + opt-in module library + bootstrap docs). Future projects start their own history from this entry._

---

_2026-06-12 — Audit-driven hardening + UI component stack + CI (U1-U10)._

- **Structured data genericization.** Replaced client-specific nouns in JSON-LD, OG, and page copy with generic tokens. `businessType` field on `siteSettings` drives the schema.org `@type` value.
- **Robots + RSS endpoints.** `src/pages/robots.txt.ts` generates allow-all + correct sitemap reference at build time; `src/pages/journal/rss.xml.ts` wires `@astrojs/rss` for the journal feed.
- **Accessibility fixes.** Skip-link, aria labels, color contrast, heading hierarchy, and keyboard-nav passes across all section components.
- **Module query fixes.** Co-located query files for all 13 modules audited and corrected; module routes verified against `siteSettings.sectionVisibility` toggles.
- **apply-brand hardening.** `--check` flag (dry-run diff mode), `brand.config.schema.json` validation, `--radius` knob for border-radius token, `workerName`/`domain` field coverage, print footer rewrite. `docs/brand/` is current.
- **CI + lint + 79 tests.** `.github/workflows/ci.yml` mirrors the local gate (`npm run check`): typegen, site build, Studio build, all tests. `npm run check` is the canonical one-command pre-commit gate. New scripts: `lint`, `lint:fix`, `format`. Test suite expanded to 79 tests across 6 files in `src/lib/` (adds `scriptAccent`, `slugify`, `sectionVisibility`, `utils`).
- **UI component stack.** `src/components/starwind/` (Astro-native accordion, dialog, dropdown, tabs primitives). `src/components/primereact/` (PrimeReact escape hatch with `PrimeIsland.tsx` wrapper). Magic UI token audit applied. `docs/agent/component-sources.md` added (shadcn, Radix, Vega, Starwind, Magic UI, PrimeReact sourcing guide + token-remap cheat sheet).
- **Four new page-builder blocks.** `faqSection` (inline FAQ accordion, SELF_CONTAINED, references `faqItem` docs), `logoStripSection` (client/partner logo row or grid, SELF_CONTAINED), `embedSection` (sandboxed iframe/URL embed for Calendly/Tally/etc., SELF_CONTAINED), `teamSection` (inline team member grid, SELF_CONTAINED). Block library grows from 17 to 21 total (11 general + 10 rich).
- **Schema flexibility.** `businessInfo` gains `businessModel` (`'in-person'`/`'remote'`) and `additionalLocations`. `siteSettings` gains `socialLinks` structured array (supersedes legacy flat social fields). `faqCategory` document type added; `faqItem` gains `categoryRef` reference field.
- **Three new modules + virtual-services rename.** `events`, `donations`, `team` modules added (routes: `/events`, `/donate`, `/team`). `e-design` module renamed to `virtual-services` (route: `/virtual-services`). Total modules: 13.

---

_2026-06-12 — Page-builder-first upgrade (A through D)._

**A -- Page-builder core.** `studio/schemaTypes/sections.ts` defines 9 general block types (heroSection, richTextSection, imageTextSection, gallerySection, quoteSection, statSection, ctaBandSection, videoSection, spacerSection), a `SECTION_TYPES` constant as the single source of truth, and `additionalSectionsField` as an append zone any page can import. `src/components/SectionRenderer.astro` maps each block `_type` to a component and owns the alternating-surface cadence (logic extracted to `src/lib/sectionCadence.ts`, unit-tested; blocks carry no color field). A custom `page` document type gives editors free-form pages served by `src/pages/[slug].astro`. Reserved-slug guard lives inside `getStaticPaths` (Astro isolated-scope requirement); shared list at `src/lib/reservedSlugs.ts`, unit-tested. `businessInfo` singleton split out of `siteSettings` (service areas, travel, availability, geo); `getSiteSettings()` merges them back under flat names. GROQ `sectionsProjection()`, `getPage`, `getAllPageSlugs`, and `getNavPages` added to `src/lib/queries.ts`.

**B -- Section-driven core pages.** `studio/schemaTypes/richSections.ts` defines 8 rich section types (founderSection, servicesGridSection, testimonialsSection, storySection, valuesSection, processSection, serviceAreaSection, guaranteeSection) and per-page curated lists. The home, about, services, and process pages now hold a `pageBuilder` array (their old structured fields are hidden + readOnly for rollback); all four routes render via `<SectionRenderer>`. `src/data/defaultSections.ts` holds code-defined default section arrays so a fresh clone with no Sanity project still renders non-blank. The process page graduated from a module into core. `scripts/seed-core.mjs` seeds the `pageBuilder` arrays.

**C -- Modules (lean).** The 9 feature modules (portfolio, shop, e-design, gift-certificates, press, resources, lead-magnets, style-quiz, budget-calculator) ship built and OFF under `modules/`. Enabling is now copy-a-folder: each module's query functions live at `modules/<name>/src/lib/<name>Queries.ts`, so there is no hand-pasting into core `queries.ts`. `siteSettings.sectionVisibility` toggles each. Offering pages (e-design, gift, press, resources) stay fixed-order by choice.

**D -- Brand reskin system.** `brand/brand.config.json` is the single source of truth (identity + palette + fonts + logo paths). `npm run apply-brand` (`scripts/apply-brand.mjs`) deterministically and idempotently rewrites `globals.css` tokens, `src/data/site.ts`, `studio/sanity.config.ts`, OG inputs, and font imports, then regenerates the OG image. The `/reskin` Claude skill (`.claude/skills/reskin/SKILL.md`) orchestrates the full rebrand: interview, font package install, apply-brand, WCAG AA contrast check, visual check via defaultSections, copy retone, and human checklist.

**Verification baseline after this upgrade:** `npm run build`, `npm run typegen`, `npm test` (22 node --test unit tests for sectionCadence + reservedSlugs), `npm --prefix studio run build`. Live Playwright screenshots and actual seed runs require a connected Sanity project.*

---

_2026-08-27: This starter becomes the library of record for the site family._

Six canonical files were installed at their natural paths, each carrying a first-line
`PORTABLE:` marker naming this repo as the library of record: `scripts/with-workerd.mjs`
(Windows workerd wrapper, a no-op until the Astro 7 / adapter 14 upgrade),
`scripts/free-dist.mjs` (releases a stale dev server's handle on `dist/`, genericized so
a copy needs no edit in any repo), `scripts/page-parity.mjs` (rendered-HTML parity
harness, parameterized to auto-detect `dist/client` versus `dist` and to auto-discover
its routes), `scripts/lib/sanity-lib.mjs` (seed/patch plumbing: dry-run-by-default apply
gate, Portable Text builders, idempotent asset uploader, reconciled onto the existing
`scripts/lib/loadEnv.mjs` rather than carrying a second env parser), `src/lib/contrast.ts`
(WCAG contrast math), and the new `scripts/sync-check.mjs` (the drift check itself).

`src/lib/theme-tokens.test.ts` applies contrast.ts to this repo's own `@theme` palette,
so a reskin that pushes body text under 4.5:1 fails `npm test` instead of shipping.
`.github/workflows/ci.yml` gained the stale-types guard: CI regenerates the Sanity types
and fails if the committed `src/lib/sanity.types.ts` differs. New npm scripts: `parity`,
`sync-check`, `free-dist`. Parity baselines for the nine built routes are committed in
`scripts/.parity/`, proven by a build, capture, rebuild, compare cycle at 9/9 PASS.

`PORTS.md` was created with fifteen port cards and the applied-to matrix. See the
[Library of record](../../CLAUDE.md) section of CLAUDE.md for the working rules, above
all the docs-in-sync clause: an improvement that generalizes gets a card in the same
commit that generalizes it.

## 2026-10-09: door plan hover only highlights

Hovering or choosing a pin on the Visit "Which door?" sketch no longer reprints the door's words under the map (that line changed height and made the page jump). It now only lights the pin and the matching row in the doors list; the list is the one place the words live. `[data-dp-say]` and the "Choose a door to see where it is." line are gone. The Visit and styleguide parity baselines still carry the old caption and need a recapture on the next render-neutral baseline pass.

## 2026-10-19: Jonathan's corrections (photos, one Sunday class, office band)

Applied to the live documents by `scripts/apply-jonathan-corrections-2026-10-19.mjs` (backup-first, verbatim copy in `scripts/data/backups/jonathan-corrections-2026-10-19.json`). Home: the "What to expect" pair and the Way, Witness and Work goal doors take new church photos, and the hero slideshow loses the fellowship-luncheon and four-children frames and gains a Christmas Eve candlelight frame. Ministries: the musicians light of the hero window is the guitarist portrait Jonathan chose (added to the library by `scripts/add-church-photos.mjs`). Ministries and Visit: the Kickstart and Underground classes are one, "Children's Sunday School (102)". Wedding: the hero label reads "Weddings and building use", and the closing band says "Contact us." with the street address instead of "Talk to the office" with the Sunday service time (the office is empty during worship). Nav item "Weddings" is now "Weddings & Events". `scripts/pages/wedding.mjs` carries the new band so a re-seed does not undo it; the Sunday-class seeds in `visit.mjs` and `ministries.mjs` still derive the two-class wording from `what-to-expect.txt`, so do not re-seed those two pages without redoing the one-class change.
