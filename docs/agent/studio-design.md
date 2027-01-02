# The Studio's own design: First Baptist Church Muncie

Written 2026-12-18, built 2026-12-19. The design is live in the code; **"As built", right below, lists where the build differs from
the plan**, and wins where the two disagree. The shared structure (side menu, top bar, command palette, tables, focused editor) comes from
`ncs-astro-sanity-starter`; this page says what fills it here and how it looks. It builds on `studio-plan.md` (who edits and their
jobs), `studio-kit.md` (the tools that exist today) and `DESIGN.md` (the site's design language).

## As built (2026-12-19)

Where things are:

| What                                                        | File                                                                       |
| ----------------------------------------------------------- | -------------------------------------------------------------------------- |
| Menu, colours, Home's cards, tables, editor, reminders      | `src/sanity/studioInterface.config.ts`                                     |
| What the settings cannot say: faces, gold button, the board | `src/sanity/office/office.css`                                             |
| The hymn board on Home                                      | `src/sanity/office/HymnBoard.tsx`, words in `src/lib/studio-hymn-board.ts` |
| The large pencil drawings (Home, empty, first, done)        | `public/studio-art/large/` (from craft-studio), `largeArt` in the config   |
| The masthead                                                | `src/sanity/office/Masthead.tsx`                                           |
| "Start a page", every page template on one screen           | `src/sanity/office/StartAPage.tsx`                                         |
| The order of pages and staff, shared by lists and tables    | `src/lib/desk-order.ts`                                                    |
| The shared interface (PORTABLE, never edited here)          | `src/sanity/interface/`, guide in `studio-interface.md`                    |

## The sermon podcast (2027-01-02)

Most weeks a recording arrives as a draft and the office checks it and presses Publish. Three screens, all in
`src/sanity/office/podcast/` (styles `podcast.css`):

- **The Podcast list** keeps the shared table's heading, tabs (All, To check, Live, No sermon preview), search and sorting, and draws
  its own rows (`view` in `studioInterface.config.ts`): the title wraps with its passage under it, then status, Sunday, preacher and
  length. The own rows have no tick boxes or row menu; Move to Trash is in the episode's own menu. Search reads titles only.
- **The episode form** (`EpisodeForm.tsx`, swapped in by `plugin.tsx`) has the recording with the website's player, the real upload and
  sermon preview fields, and the reminders on the left; what listeners will see on the right. "Change the details" is the ordinary form.
- **"A recording is ready for you to check"** shows on Home and above the list while a never-published draft is waiting.

The reminders are `src/lib/podcast-checks.ts` (tested): the date in the file name, a recording or sermon preview already used, and a
length over 60 or under 15 minutes. None of them stops Publish. The length is read from the file (`length.ts`), never stored.

`src/lib/hymn-board.ts` is the WEBSITE's hymn board ("What to Expect"), not this one.

Different from the plan below, and why:

- **One row for Church details and menus.** Two rows opening the same document would both show as the open one.
- **Help has a folded group of its own** at the end of the menu, "About the website": how the website works, and your church at a glance.
- **The tables have one extra column each**, the most the shared tables allow. Blog shows category and author together; banners show their
  style; staff, their role. The wider "as a table" lists for posts and staff are kept, one click away in the row of links above each table.
- **New > Page from a template opens "Start a page"**, which groups the templates and says what each is for. "New page" on the Pages
  table asks the same question in the shared, shorter window.
- **Home has the shared two columns** (wide and narrow), not 7 to 5. The four jobs are a row of buttons under the greeting.
- **"Needs a fix" is red words on a pale tint**, not solid red: a picture with no description is a job, not an alarm.
- **Titles are in sentence case Castoro.** The all-capitals titling face is for the board only; long post titles were hard to read in it.
- **Messages is not listed anywhere**, search included, because the shared menu hides a tool from both. It still opens at
  `/studio/messages`. The site has no forms, so it has nothing to show.
- **Field comments stay on** because `OPERATIONS.md` ("Field comments") tells the office how to use them. Sanity's Tasks panel is off: nothing here used it.
- **Phones** open the menu with the person's name at the top, as the shared drawer does, not the masthead.
- **No bell.** A failed website update already shows on Home and in the line under the top bar.

To look at it without signing in: `node tools/studio-bench/shoot.mjs` (this site's screens are in `tools/studio-bench/screens.json`).

## The idea in one paragraph

**The church office's desk: printed paper, with the hymn board on the wall.** The public site is warm paper and near-black ink,
with the church's colours kept for a few fixed bands. The Studio is the same. The menu is paper, not a dark slab. Home is one ruled
sheet, not a grid of floating cards, and its centrepiece is the hymn board from the site's own "What to Expect" band (brown, gold
numerals, gold hairlines) showing what is ready for this Sunday. Corners are square, rules are hairlines, nothing has a shadow.

## How it differs from First Baptist Auburn's Studio

Both are churches, so this is checked on purpose. If a row stops being true, the design has drifted.

| Part           | Auburn                                            | Muncie                                                                                                    |
| -------------- | ------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| Menu ground    | Deep brick-brown, pale words                      | Soft paper, ink words, under an indigo masthead                                                           |
| Menu contents  | Tools, with Content's lists nested under one item | The office's jobs: lists, pages and settings are first-class entries                                      |
| Current item   | Pale lift, peach bar at the side                  | Paper plate, ink words, the gold lancet marker in place of the icon (no side stripe: `DESIGN.md`, Don'ts) |
| Mark           | Cross in a white disc                             | The bell tower inside the church's wordmark, no disc                                                      |
| Corners        | 12px cards, pill tags                             | 2px everywhere, square stone tags                                                                         |
| Home           | Greeting band, then a grid of white cards         | The hymn board on the left, one ruled column on the right, ledger rows below                              |
| Home's subject | The state of the website                          | This coming Sunday                                                                                        |
| Type           | Its own display face, system body                 | Castoro for words, Sofia Sans Semi Condensed for labels, Castoro Titling for the masthead and numerals    |
| Art            | Stepping stones, illustrated icons                | Building glyphs (window, door, lamp, basin) and the 1927 Hannaford rendering                              |
| Words          | Sermons, Events, Notices                          | Sermon previews, Banners, The Visitor, Church Trac                                                        |

## Who edits, and what they do

From `studio-plan.md`; the short version that decides the menu.

| Who           | Where                          | What they come to do                                                                    |
| ------------- | ------------------------------ | --------------------------------------------------------------------------------------- |
| Church office | Desk computer, sometimes phone | Banners, blog posts, The Visitor each month, staff and ministry changes, church details |
| A pastor      | Phone first                    | Sunday's sermon preview, now and then a news post                                       |
| Nathan        | Desk                           | Menus on request, Checkup's harder items, restores, sections                            |

**Weekly:** sermon preview, a banner up or down, a short post, a photo; and two jobs done elsewhere (livestream on YouTube, calendar
in Church Trac). **Monthly:** The Visitor, a look at Checkup. **Seasonal:** Christmas and Holy Week banners, summer service time,
pages from a template. **When it happens:** snow day, a staff member joins or leaves, a ministry changes hands, a form, a moved page.

The site has no sermon type, no event type and no form of its own. Nothing in the Studio may suggest it does.

## The side menu

Home and Quick update at the top, four named groups, then a foot. Labels are the words the office already uses in the guides. An entry can be a tool, a list, one document,
or one field of a document, so "The Visitor" goes straight to the list of issues.

| Group                     | Entry             | Opens (today's address)                                    | Hint                                                       |
| ------------------------- | ----------------- | ---------------------------------------------------------- | ---------------------------------------------------------- |
| (no title)                | Home              | tool `home`                                                | This Sunday, and anything that needs you                   |
|                           | Quick update      | tool `quick-update`                                        | The weekly jobs, made for a phone                          |
| **Week by week**          | Blog              | `blog;journalEntry`                                        | Sermon previews, news and stories                          |
|                           | Banners           | `settings;announcement`                                    | The line across the top of every page                      |
|                           | The Visitor       | document `page-visitor`, field `pageBuilder` issues `docs` | The monthly newsletter, newest first                       |
| **The website's pages**   | Pages             | `pages;page`                                               | Every page, in the order of the top menu                   |
|                           | Live preview      | tool `presentation`                                        | Change the words on the page itself                        |
|                           | Photos and files  | tool `media`                                               | Everything that has been uploaded                          |
| **People and ministries** | Staff             | `people;staffMember`                                       | Pastors, the coordination team, support and volunteers     |
|                           | Ministries        | `ministry`                                                 | Who leads each one and what it does                        |
|                           | Church Trac forms | `churchTracForm`                                           | Forms from Church Trac, ready to put on a page             |
| **The church office**     | Church details    | `siteSettings`, field `serviceTime`                        | Service time, address, office hours, giving and form links |
|                           | Menus and footer  | `siteSettings`, field `navItems`                           | The top menu, the phone menu and the footer                |
|                           | Old web addresses | `settings;redirect`                                        | Sends visitors on from a page that moved                   |
|                           | Checkup           | tool `checkup`                                             | Things on the website worth a look                         |
|                           | Report            | tool `report`, only when it is switched on                 | Who visited and what they read                             |
|                           | Trash             | the Trash list                                             | Bring something back                                       |
| Foot                      | Site Guide        | tool `site-guide`                                          | Step-by-step help for every job                            |
|                           | View the website  | the live site, new tab                                     |                                                            |

- **Counts.** A quiet number beside Blog, Pages, Staff and Ministries; a small square tag when something there is saved but not
  published. Banners shows how many are up now, which is the number that matters.
- **No "Recently edited" in the menu.** Home has it. The menu has 17 entries above its foot and must stay readable at 768px tall: groups fold, the
  fold is remembered, and the group holding the current screen is always open.
- **Folded to icons:** the tower alone, then icons with the group titles as hairlines.
- **Phones:** the same groups in the drawer, on paper under the indigo masthead.
- **Church office** is for everyone today. If `kitConfig.staffHiddenPanes` ever names a pane, its entry goes too.

### Every current tool and list, and where it goes

| Today                                                                                        | In the new Studio                                                                                        |
| -------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| Home, Quick update, Live preview, Site Guide, Checkup, Report, Media                         | In the menu, as above                                                                                    |
| Content (`structure`)                                                                        | Its lists are the menu entries; bare Content opens the overview, reached from the palette                |
| Pages: Home page, all other pages, Blog page, Privacy policy, Page not found, Saved sections | Pages, with Home first; built-in pages and Saved sections are links in the table's header                |
| Blog: Blog page, Posts, Categories                                                           | Blog, with Blog page and Categories in the table's header                                                |
| "Blog posts as a table", "Staff members as a table"                                          | Become the normal lists. Their columns (author, categories, picture; role, group, shown, photo) are kept |
| People: Staff members, in the Staff page's order                                             | Staff, same order by default                                                                             |
| Ministries, Church Trac forms, Announcement banner, Old web addresses, Trash                 | In the menu                                                                                              |
| Site settings, all six tabs                                                                  | Church details and Menus and footer open it at the right tab; every tab stays                            |
| Help: How the website works; Your church at a glance                                         | Links at the foot of the Site Guide and in the palette; same addresses                                   |
| Messages                                                                                     | Not in the menu: the site has no forms, so it only says "not set up". Reachable in the palette           |
| Vision                                                                                       | Development only, unchanged                                                                              |

Old desk addresses (`blog;journalEntry`, `people;staffMember`, `settings;announcement` and the rest) must all still open, because the
32 guides, the tours, Checkup and the How to chips link to them.

### Document features that must still be there afterwards

Publish, Undo and Redo, Discard, Duplicate and Archive (pages), Save section as a preset, Check this page, Share draft link, Share a
preview, Move to Trash and Bring it back, the old-address prompt when a web address changes, the Changed and Draft badges, the Before
you publish panel, Help for this page, Earlier versions, How to chips, character counts, the page-section picker with saved
sections, page rules as yellow warnings, page templates, the Google preview, the staff view (no Delete, fewer tools), the welcome,
the tours and What's new, the publish note and live status, the phone app, and in Live preview the page list and section controls.
Phase 2 lists these before and after.

Tour stops point at today's tabs and Home cards (`src/sanity/studio-tours.ts`). Every anchor must still find something: the
`tool:` ones in the new menu (Pages stands in for Content), `home-banner` (the opening line), `home-this-week` (the board), `home-is-it-live` (Your website),
`home-recent` on Home. The words "Click Content in the top bar" in the tour,
welcome and guides need rewording, and guide pictures of the old frame retaking.

## The top bar

Paper, one hairline under it. Left: the screen's name in Castoro, with the trail under it in Sofia Sans. Middle: "Search or jump
to". Right: New, then the person. **New** is an indigo outline button. Gold is kept for the one
main act on each screen, as on the site: Publish in the editor, Write a blog post on Home, New in an empty list.

New menu, in order: Blog post, Banner, Page (from a template), Staff member, Ministry, Church Trac form. "Sermon preview" is first of
all and opens Quick update, because the form there files it correctly.

Palette extras: Change the service time, Add this month's Visitor, Cancel or change something this week, Post a photo, Take down a
banner, Change the giving link, Search everything.

## Home

Wide screens: 7 parts to 5, the site's own split, one column below 1000px. No card grid.

1. **Opening line**, on paper, no band: "Good morning, [name]" in Castoro italic, the date as the site's gold-hairline eyebrow above
   it, the Hannaford rendering faint at the right edge, only where there is room.
2. **The board** (left, brown). Heading: the coming Sunday's date. Rows in the hymn board's grammar, gold numeral or short word on
   the left, title and one line on the right, gold hairlines between:
   - **10:45** Worship. Read from Church details, never typed here; a link to change it.
   - **Sermon** the preview's title, passage and preacher, or "No preview yet" with **Post the preview**.
   - **Banner** what is showing across the site and until when, or "None up" with **Put one up**.
   - **Livestream** and **Calendar** the two jobs done elsewhere, ticked by hand, stored where the Sunday checklist stores them now.
   - **Blog** whether anything was posted this week.

   This is the Sunday checklist that exists today, redrawn. Same items, same rules, same saved ticks. A row that is ready has a small
   gold window; a row that is not is simply open. Nothing turns red for a missing preview: some weeks there isn't one.

3. **Right column**, ruled, on paper: **Your website** (live, updating or failed, when it last changed, View the website, Try again
   on a failure) and **Needs you** (Checkup's "needs doing", unpublished changes, banners past their date; four, then Show all).
4. **The jobs you do most**, a row of four square tiles with building glyphs: Write a blog post (lamp), Put up a banner (lamp with a
   hairline), Add this month's Visitor (window), Change the service time (door). The same four as today; the gold one is Write a blog
   post.
5. **Recent edits**, a ledger: name, kind, who and when, status. Six rows.
6. **Foot line**: visitors this week if set up, Watch how it is done, Ask Nathan.

On a phone the order is: greeting, board, jobs, Needs you, website, recent edits. The board comes first because that is the reason a
pastor opens it.

## Lists as tables

Ledger look: hairlines between rows, no outer box, column heads in small Sofia capitals.

| List              | Columns after the title                  | Tabs                               | Starts sorted by       |
| ----------------- | ---------------------------------------- | ---------------------------------- | ---------------------- |
| Blog              | Date, categories, author, picture        | All, Sermon previews, Live, Drafts | Newest                 |
| Banners           | Message, style, showing from and until   | Showing now, Off or ended, Drafts  | Showing first          |
| Pages             | Web address, in the footer, archived     | All, Live, Drafts, Archived        | The top menu's order   |
| Staff             | Role, group, on the Staff page, photo    | All, one per group, Hidden         | The Staff page's order |
| Ministries        | Goal it serves, people to talk to, photo | none (five rows)                   | Position in the list   |
| Church Trac forms | Size, changed                            | none                               | Name                   |
| Old web addresses | Sends them to, permanent, note           | none                               | Old address            |
| Categories        | Web address, number of posts             | none                               | Name                   |
| Saved sections    | Kind of section, note                    | none                               | Name                   |

Bulk and row actions follow the rules that exist: Move to Trash only for the types in `kitConfig.trashTypes`, so never for a page;
no Delete for staff. Search stays quick at 142 posts.

## The editor

Writing on the left, settings on the right, one bar on top with the way back, status, History and Publish.

| Type            | Left                                      | Right, top to bottom                                                                                                                      |
| --------------- | ----------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| Blog post       | Title, The post                           | Status; Summary (`excerpt`); Cover picture; Filed under (`categories`, `tags`, `author`, `publishedAt`, `updatedAt`); Web address; Google |
| Banner          | Message, internal name, link              | Status with Show this banner; Dates (`startDate`, `endDate`); Style                                                                       |
| Page            | Title, Sections                           | Status; Web address; Menu and footer; Google and sharing                                                                                  |
| Staff member    | Name, role, About them                    | Show on the Staff page; Photo; Contact (`email`, `phone`); Group and position; Web address                                                |
| Ministry        | Name, headline, small line, summary, text | Photo; People to talk to; Goal and position; Web address                                                                                  |
| Everything else | One column, as now                        | none                                                                                                                                      |

Site settings keeps its tabs and one column: it is a form to look things up in, and 40-odd fields don't split sensibly. The Home page
and Blog page keep one column for the same reason as the section builder: width.

**Ready to publish**, per type, as reminders that never block: a post has a summary, a category and a picture with a description; a
banner has a last day; a page has a Google description and passes Check this page; a staff member has a photo. A photo reminder
always carries the church's line about children: parent's permission first, no child's name.

## Colour

All from `brand/brand.config.json`; only the red, green and amber are new, and only as status colours inside the Studio.

| Use                     | Light                                                    | Contrast                          |
| ----------------------- | -------------------------------------------------------- | --------------------------------- |
| Page ground             | Paper `#F4EFE6`                                          | ink 15.76, muted 7.26             |
| Menu ground             | Soft paper `#EBE4D8`                                     | ink 14.29, muted 6.58             |
| Current menu item       | Paper plate, ink, gold lancet marker                     | ink 15.76                         |
| Masthead                | Indigo `#1C1B3A`, paper words                            | 14.47 (gold on it 6.75)           |
| Sheets (editor, tables) | `#FBF9F6`, paper lightened                               | ink 17.18, muted 7.92             |
| Small labels            | Gold-ink `#805709`                                       | paper 5.58, soft 5.06, sheet 6.08 |
| Gold button             | `#D59B29` with indigo `#1C1B3A`                          | 6.75                              |
| Second button           | Indigo `#292854` outline and words                       | paper 12.02, sheet 13.10          |
| The board               | Brown `#39251E`: paper words, gold numerals, taupe notes | 12.58, 5.87, 6.39                 |
| Field borders           | `#857F88`                                                | sheet 3.71, paper 3.40 (3 needed) |
| Dividers                | Ink at 16%                                               | decoration only                   |

Gold is never text on paper (2.14). The gold marker is never the only sign of the current item: the plate, full-strength ink and
`aria-current` say it too.

**Status tags**, square, always with a word: Live `#1F5F43` on `#E3EFE5` (6.39); Changes `#6B4706` on `#F7E7C4` (6.79); Draft
brown-mid `#724F43` outline (6.86 on a sheet); Scheduled indigo on `#E4E3EE` (10.83); Ended or Off muted on soft paper (6.58); Needs
fixing white on `#8E2F24` (8.13).

**Dark appearance.** The site is light only and so is this design, but Sanity's Appearance menu exists today and some people will
have picked Dark, so it must stay readable: ground `#14121B`, menu `#1C1926`, words `#F1ECE3` (14.67 on the menu), quieter words
`#C2BCC9` (9.31), gold `#D59B29` (7.03). The board keeps its brown with a gold hairline round it, since brown on that ground is only
1.29. Indigo icons sit on the stone tile already set for them (`#D9CFC2`, 8.95).

## Type

- **Castoro**: screen names, the greeting (italic), document titles, table titles, text in the post editor. One weight, so emphasis
  comes from size, never from bold.
- **Sofia Sans Semi Condensed**: menu entries (16px, sentence case), buttons, column heads and tags (13px, capitals, 0.08em). Wider
  spacing as on the site is kept for the date eyebrow only; a whole menu in spaced capitals is hard to read.
- **Castoro Titling**: the masthead and the board's date and numerals. Nothing under 20px.
- **System sans**: field names, help text and inputs, as today. Field names 16px at 600.
- All three faces are already loaded in the Studio; no new package.

## Art and icons

- **Mark:** the church's wordmark with the tower (`src/assets/logo-dark.svg`) on the masthead; the tower alone when folded.
- **Menu icons:** Window for Pages, Lamp for Blog and Banners, Basin for Staff and Ministries, Door for Church details, Tower for
  Home (`brandIconArt.tsx`). The rest keep plain line icons in indigo. The four glyphs mean the church's four goals on the site, so they
  are not reused for anything they would mislabel.
- **Current marker:** `public/studio-art/lancet-marker.svg`.
- **Empty lists:** one glyph inside the thin gold lancet (`lancet.svg`), one line, one button. "No banner is up. When there is news
  or a snow day, put one up here." "No drafts. Everything you have written is on the website." Search with no match uses words only.
- **Texture:** the ashlar tile on the masthead only. The Hannaford rendering on Home only.
- **Loading:** ruled lines at the height of the rows to come.
- **Motion:** 150 to 200ms fades. The one moment is the gold window filling when a board row is done. All off with reduced motion.

## Left out, and why

| Left out                              | Why                                                                                                                                                  |
| ------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| This Sunday tool, Rota, Calendar      | Nothing to run them on: no sermon, event or rota data here. Church Trac holds the calendar. The board is Home's view of the checklist, not that tool |
| Inbox, Contacts, Messages in the menu | The site has no forms of its own. They would need a database, which is not set up tonight                                                            |
| Requests, Church accounts             | Not asked for; accounts would need owner decisions                                                                                                   |
| Newsletter sending, RSVPs             | No mail provider. The Visitor is a PDF                                                                                                               |
| Coming up, Scheduled tab              | There is no scheduled publishing (removed, starter card 247): leave a draft and press Publish on the day                                             |
| A setup checklist                     | The site has launched                                                                                                                                |
| The notification bell                 | Its sources are mostly the tools above. Failed updates already show on Home and in the status line                                                   |
| Sanity's promo cards and paid prompts | Hidden, as the shared code does                                                                                                                      |

Nothing is removed from the schema or the dataset, and no public page changes.

## What this design needs from the shared code

1. Menu entries that are a tool, a list, a document, or a document at a field, in any group.
2. A light menu ground, with its own masthead colours, and a light and a dark value for each.
3. Corner radius, card or ruled-sheet style, tag shape and the current-item marker as settings.
4. Home as slots a site arranges, with room for one site-drawn part (the board).
5. A New entry that opens Quick update.
6. Per-list columns, tabs on a field's value (category, group), and "the site's own order" as a sort.
7. The bell, Recently edited and the greeting band each switchable.

If a piece is missing in phase 2: the menu and colours come first, then the board as this site's own file. A setting the shared code
lacks is reported to the starter session, not patched into a PORTABLE copy here.

## Checks for phase 2

320, 375, 1280 and 1440, light and dark: no sideways scroll; every menu entry reached by keyboard; the menu with all groups open at
768px tall; the longest banner and sermon title on the board; a Sunday with nothing ready and one with everything ready; Blog with
142 rows; focus rings on paper, indigo and brown; reduced motion. Then put a screenshot beside Auburn's and read the table at the top
of this page again. `npm run parity compare` must show no public page changed.
