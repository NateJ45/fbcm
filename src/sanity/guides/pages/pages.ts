// Safe to edit by hand. Guides: Pages. How to write one: docs/agent/studio-guides.md.
import { h, more, note, p, see, shot, steps, table, trouble, where } from '../blocks.ts';
import { ASK, CHECKED, type Guide } from '../types.ts';

export const pageGuides: Guide[] = [
  {
    slug: 'edit-a-page',
    category: 'Pages',
    title: 'Change the words on a page',
    icon: 'page',
    lead: 'Click the words on the real page, type, and publish.',
    diy: 'self',
    body: [
      where(['Live preview'], { tool: 'presentation' }),
      steps(
        'Open `Live preview` in the menu.',
        'Click `All pages` and pick the page. The real page opens, with your unpublished changes on it.',
        'Click the words you want to change. The box that holds them opens beside the page.',
        'Type. The page changes as you go.',
        'Press `Publish`.',
      ),
      h('Without the preview'),
      p(
        'Open `Pages` in the menu and click the page. Its sections are listed from top to bottom. Click one and its boxes open in a window.',
      ),
      h('Before you publish a big change'),
      p(
        'A small pill beside `Publish` may say how many things are left to do. Click `Ready to publish`, in the row of icons at the top right, to see them. `Show me` jumps to the box it means. None of it stops you publishing.',
      ),
      more(
        'Why there are no colors to pick',
        p(
          'The design sets colors and spacing from where a section sits on the page. That is why the website looks the same whoever edits it.',
        ),
      ),
      trouble(
        'I click words in the preview and nothing opens',
        p(
          'Check that `Edit mode`, above the page, is on. When it is off, the page works like the website and a click follows the link instead. If the page looks stuck, press the round arrow, `Reload the preview`.',
        ),
      ),
      trouble(
        'The words I want to change are in curly brackets',
        p(
          'Something like {time} is filled in by the website. Change it in one place instead: see [Words the site fills in](guide:placeholders).',
        ),
      ),
      see('add-a-section', 'live-preview', 'photos'),
    ],
  },
  {
    slug: 'add-a-section',
    category: 'Pages',
    title: 'Add, move or remove a section',
    icon: 'blocks',
    lead: 'Sections are the bands a page is built from. Change their order any time.',
    diy: 'self',
    checked: CHECKED,
    body: [
      where(['Pages'], { pane: 'pages;page' }),
      h('Add one'),
      steps(
        'Open the page and go to its `Sections`.',
        'Click `Add a section`, at the end of the list. To put it between two others, point at the gap and click `Add a section here`.',
        'A window shows a picture of every kind. Pick one under `Suggested for this page`, choose a kind on the left, or type in the search box: **photos**, **questions**, **form**.',
        'Click it. It goes on the page and its boxes open.',
        'Fill it in, then press `Publish`.',
      ),
      shot('add-section'),
      h('Move one'),
      p('Drag it by the dots at its left edge, or use its arrows, `Move up` and `Move down`.'),
      h('Copy or remove one'),
      p(
        'Click the three dots on the section. `Duplicate` puts a copy below it. `Remove` takes it off the page. Nothing changes for visitors until you publish.',
      ),
      shot('section-row'),
      more(
        'Take a section off for a while',
        p(
          'There is no switch to hide one. [Save it first](guide:reuse-sections#Save one), then remove it. You can add it back from your saved sections when you want it.',
        ),
      ),
      trouble(
        'I removed the wrong section',
        p(
          'Click the three dots beside `Publish` at the bottom right and choose `Undo last change`. It steps back one change at a time.',
        ),
      ),
      see('copy-a-section', 'reuse-sections', 'edit-a-page'),
    ],
  },
  {
    slug: 'copy-a-section',
    category: 'Pages',
    title: 'Copy a section to another page',
    icon: 'copy',
    lead: 'Copy it on one page, paste it on the other.',
    diy: 'self',
    checked: CHECKED,
    body: [
      steps(
        'Open the page that has the section.',
        'Click the three dots on the section and choose `Copy`.',
        'Open the other page.',
        'Click the three dots at the top of its list of `Sections` and choose `Paste field`.',
        'Move it where you want it, change what is different, and press `Publish`.',
      ),
      p(
        'The copy is on its own from then on. Changing it never changes the first one. For a section you will want again, [save it](guide:reuse-sections).',
      ),
      see('reuse-sections', 'synced-sections', 'add-a-section'),
    ],
  },
  {
    slug: 'live-preview',
    category: 'Pages',
    title: 'Work in Live preview',
    icon: 'preview',
    lead: 'The website with your unpublished changes on it. Only you can see them.',
    diy: 'self',
    body: [
      where(['Live preview'], { tool: 'presentation' }),
      table(
        ['Use this', 'To do this'],
        ['`All pages`', 'Pick which page to look at, or make a new one.'],
        ['`This page`', 'Move, copy, add or remove its sections, and see the page follow.'],
        ['`Desktop` and `Phone`', 'See the page at each size. Most visitors are on a phone.'],
        ['`Edit mode`', 'On, a click opens the words. Off, the page works like the website.'],
        ['`Open on the website`', 'See what visitors see now, without your changes.'],
      ),
      trouble(
        'A post or a page does not show in the preview',
        p('It needs its `Web address` first. Open it, click `Generate`, and look again.'),
      ),
      see('edit-a-page', 'add-a-section', 'share-a-preview'),
    ],
  },
  {
    slug: 'page-templates',
    category: 'Pages',
    title: 'Make a new page',
    icon: 'add',
    lead: 'Start from a page that is already laid out, then change the words.',
    diy: 'self',
    checked: CHECKED,
    takes: 'About 15 minutes for a short page',
    ready: ['The words, even a rough draft', 'One or two photos'],
    body: [
      where(['Pages', 'Start a page from a template'], { pane: 'pages;new-page' }),
      steps(
        'Click `New` at the top, then `Page from a template`.',
        'Pick the one nearest to what you need. `Simple page` is right for most.',
        'Type the `Page title`, and click `Generate` under `Web address`.',
        'Replace every line that starts with **Example:**. A yellow note marks each one until you do.',
        'Add your photos, and press `Publish`.',
      ),
      table(
        ['Templates for', 'What is there'],
        ['Visitors', 'A special service, an event, a weekend or retreat.'],
        ['Ministries', 'A ministry, children or youth, a Bible study, missions.'],
        ['Life events', 'Baptism, becoming a member, funerals.'],
        [
          'The church year',
          'Christmas, Easter, Vacation Bible School, Thanksgiving, a mission offering, a memorial.',
        ],
        ['News and records', 'Reports to download, a photo album, a video.'],
      ),
      note(
        'primary',
        'Leave anything in curly brackets as it is.',
        'Where a template says {service time}, {address} or {phone}, the website fills it in from the church details.',
      ),
      h('Help people find it'),
      p(
        'A new page is not in any menu yet. Add it to a dropdown in [the top menu](guide:menus), link to it from another page, or turn on `Show in the footer` on its `Footer and archive` tab.',
      ),
      see('add-a-section', 'menus', 'share-a-preview'),
    ],
  },
  {
    slug: 'publish-later',
    category: 'Pages',
    title: 'Publish a page at a set time',
    icon: 'clock',
    lead: 'Get a page ready now and let it publish itself. Look afterwards to be sure it did.',
    diy: 'self',
    body: [
      steps(
        'Open the page and click its `Publishing` tab.',
        'Under `Publish automatically at`, pick the day and time.',
        'Leave it there. Pressing `Publish` would publish it now.',
        'After that time, open the page on the website and check that it is there.',
      ),
      note(
        'caution',
        'It can be several hours late.',
        'The website looks for pages to publish a few times a day, not on the minute. If it has to be up by a certain hour, set it for the day before or press `Publish` yourself.',
      ),
      trouble(
        'The page did not publish itself',
        p(
          `Open it and press \`Publish\`. Then tell ${ASK} which page it was and the time you had picked.`,
        ),
      ),
      p('To call it off, empty the box before the time comes.'),
      see('website-status', 'share-a-preview', 'take-it-down'),
    ],
  },
  {
    slug: 'share-a-preview',
    category: 'Pages',
    title: 'Show someone before it goes live',
    icon: 'play',
    lead: 'A private link to your draft that works for a few days. They need no login.',
    diy: 'self',
    body: [
      steps(
        'Open the page you are working on.',
        'In the row of small icons at its top right, click `Share a preview`.',
        'Pick how long the link should work.',
        'Click `Make the link`, then `Copy`, and paste it into an email or a message.',
      ),
      note(
        'primary',
        'The link is shown once.',
        'Copy it right away. If you lose it, make another.',
      ),
      h('Stop a link early'),
      p(
        'Open `Share a preview` on the same page. Under `Links for this page that still work`, click `Stop this link`.',
      ),
      more(
        'It says preview links are not set up',
        p(
          'Use `Copy share link` instead. It is behind the three dots beside `Publish` at the bottom right, and the link works for about an hour.',
        ),
      ),
      see('live-preview', 'edit-a-page'),
    ],
  },
  {
    slug: 'reuse-sections',
    category: 'Pages',
    title: 'Save a section to use again',
    icon: 'savedSection',
    lead: 'Save it once, then add a copy of it to any page.',
    diy: 'self',
    checked: CHECKED,
    body: [
      h('Save one'),
      steps(
        'Open the page that has the section you like.',
        'Click the three dots beside `Publish` at the bottom right, and choose `Save a section as preset...`.',
        'Pick the section and give it a name you will know later.',
        'Click `Save section`.',
      ),
      h('Add it to a page'),
      steps(
        'Open the other page and click `Add a section`.',
        'On the left of the window, click `Saved sections`.',
        'Find yours and click `Add a copy`.',
        'Press `Publish`.',
      ),
      note(
        'primary',
        'A copy is yours to change.',
        'Changing it on one page never changes the saved one or any other page. For a section that stays the same everywhere, see [Keep a section the same everywhere](guide:synced-sections).',
      ),
      p('Saved sections are kept behind the `Saved sections` link above the list of `Pages`.'),
      see('synced-sections', 'copy-a-section', 'add-a-section'),
    ],
  },
  {
    slug: 'synced-sections',
    category: 'Pages',
    title: 'Keep a section the same everywhere',
    icon: 'sync',
    lead: 'Change it once and every page that uses it changes.',
    diy: 'self',
    checked: CHECKED,
    body: [
      p(
        'A **synced section** shows a saved section, live. It suits a band that must say the same thing on several pages.',
      ),
      h('Add one'),
      steps(
        '[Save the section](guide:reuse-sections#Save one) first. Then open it from `Saved sections`, above the list of `Pages`, and press `Publish`.',
        'Open the page it should go on and click `Add a section`.',
        'Click `Saved sections`, find yours and click `Add synced`.',
        'Press `Publish`.',
      ),
      h('Change it everywhere'),
      where(['Pages', 'Saved sections'], { pane: 'pages;sectionPreset' }),
      p(
        'Open the saved section, change it and publish. Every page that shows it follows at the next website update.',
      ),
      note(
        'caution',
        'It really does change everywhere.',
        'If one page needs different words, remove the synced section from that page and add a copy instead.',
      ),
      more(
        'Add synced is grayed out',
        p('The saved section has not been published yet. Open it, press `Publish`, and come back.'),
      ),
      see('reuse-sections', 'add-a-section'),
    ],
  },
  {
    slug: 'home-page',
    category: 'Pages',
    title: 'What the home page fills in by itself',
    icon: 'home',
    lead: 'Some of the home page is not in its list of sections, because it comes from somewhere else.',
    diy: 'self',
    checked: CHECKED,
    body: [
      table(
        ['On the home page', 'Where it comes from, and how to change it'],
        [
          "This Sunday's sermon and preacher",
          "The [sermon preview](guide:sermon-preview). Without one, Sunday's scheduled stream on YouTube.",
        ],
        ['Last Sunday', "The newest service on the church's YouTube channel."],
        [
          'The Visitor',
          'The newest issue on The Visitor page. [Add an issue](guide:visitor-newsletter) and it follows.',
        ],
        ["What's On", 'The next three dated events on the Church Trac calendar.'],
        [
          'The church app',
          'The `Church app` box, on the `Church systems` tab of the church details. Empty the box and it goes.',
        ],
        ['The latest blog posts', 'The [blog](guide:blog-post), newest first.'],
      ),
      p(
        'Everything else (the opening, the Sunday times, the goals, the building and giving) is in the list of `Sections`, like any page.',
      ),
      where(['Built-in pages', 'Home page'], { doc: 'homePage' }),
      trouble(
        'Part of the home page is missing',
        p(
          'These parts leave themselves out when they have nothing to show, like no events ahead on the calendar. They come back by themselves at the next website update.',
        ),
      ),
      see('church-trac-content', 'livestream', 'edit-a-page'),
    ],
  },
  {
    slug: 'building-section',
    category: 'Pages',
    title: 'The building section and its dates',
    icon: 'place',
    lead: 'The section about the building, on the home page, Visit, History and Architecture.',
    diy: 'self',
    checked: CHECKED,
    body: [
      p(
        'It is called `Building and history` in the list of sections. Each page has its own, so changing one does not change the others.',
      ),
      h('With dates, or without'),
      table(
        ['If it has', 'It looks like'],
        ['No `Dates`', 'A brown section with a photo.'],
        [
          '`Dates`',
          'A cream section, as on the home page: the first and last years large beside the heading, and the dates listed underneath.',
        ],
      ),
      h('Add or change a date'),
      steps(
        'Open the page and click its `Building and history` section.',
        'Under `Dates`, click a date, or add one. There is room for six.',
        'Type the `Year` and one sentence under `What happened`.',
        'Press `Publish`.',
      ),
      note(
        'tip',
        'For what the church is doing now, tick `This year`.',
        'The website fills in the year by itself, so it never goes out of date.',
      ),
      see('edit-a-page', 'photos'),
    ],
  },
  {
    slug: 'who-we-are',
    category: 'Pages',
    title: 'The Who We Are page',
    icon: 'page',
    lead: 'The watchword, the goals, the pledge and the letter from the pastors.',
    diy: 'self',
    checked: CHECKED,
    body: [
      where(['Pages', 'Who We Are'], { doc: 'page-who-we-are', type: 'page' }),
      p(
        'Open the page and click a section to change its words, or click the words in `Live preview`. These four sections were made for this page.',
      ),
      h('The watchword'),
      p(
        'Type the `Verse` without quotation marks, and where it is from in `Reference`. The words **praise** and **proclaim** are highlighted by themselves. `Read more` is the longer explanation, shown only when a visitor opens it.',
      ),
      h('The goals'),
      p(
        'Up to four, colored in order: green, gold, purple, brown. Each has a `Name`, a `Subtitle`, up to four `Points` and up to six `Photos`. The first photo is the largest, and every photo needs its description.',
      ),
      more(
        'The drawing beside each goal',
        p(
          '`Building drawing` picks it: the window, the door, the lamp or the basin and towel. A point with a `Short label`, like "Serve", uses that word on the drawing.',
        ),
      ),
      h('The pledge'),
      p(
        'The pledge the church says together when a member joins. Each line is one row under `Lines said together`, with its own `Scripture` if it has one.',
      ),
      h('The letter from the pastors'),
      p(
        'Write the `Letter` as ordinary paragraphs. `Signed` is how they sign it, and `Under the signature` is the line below.',
      ),
      more(
        'The doors at the foot of the page',
        p(
          'The Where To Go Next cards are drawn as arched doors while every card has a photo. Leave the photo off one and the whole row becomes plain cards.',
        ),
      ),
      see('edit-a-page', 'photos'),
    ],
  },
];
