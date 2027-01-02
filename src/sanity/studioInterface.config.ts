// Safe to edit by hand
// =============================================================================
// The Studio's interface for First Baptist Church Muncie (starter PORTS.md card 241)
// =============================================================================
// The ONE site-owned file for the shared interface in src/sanity/interface/ (PORTABLE: never edit
// it here). The design, and why each choice was made: docs/agent/studio-design.md. What can go in
// this file: docs/agent/studio-interface.md.
//
// The idea: the church office's desk. Printed paper, hairlines, square corners, an indigo masthead,
// and the hymn board on the wall showing what is ready for Sunday. What settings cannot say (the
// faces, the gold button, the lancet marker) is src/sanity/office/office.css.
//
// The church's own parts: office/Masthead.tsx, office/HymnBoard.tsx, office/StartAPage.tsx, and
// office/podcast/ (the Podcast list, the episode form and the "ready to check" card).
// =============================================================================
import type { StudioInterfaceConfig } from '../lib/studio-interface';
import { CHURCH_TIME_ZONE } from '../lib/church-calendar';
import { NAV_PAGE_RANK, STAFF_RANK } from '../lib/desk-order';
import { largeArtFrom } from '../lib/studio-large-art';
import { brandIcon, typeIcon } from './brandIcons';
import { HymnBoard } from './office/HymnBoard';
import { EpisodeList } from './office/podcast/EpisodeList'; // scaffold: journal
import { HomeReadyCard } from './office/podcast/ReadyCard'; // scaffold: journal
import { Masthead } from './office/Masthead';

const PREVIEW = '"category-sermon-preview" in categories[]._ref';
/** No side column for this type: every field in one column, in the schema's order. */
const ONE_COLUMN = { cards: { status: [], web: [], image: [], organize: [], google: [] } };

export const studioInterfaceConfig: StudioInterfaceConfig = {
  timeZone: CHURCH_TIME_ZONE,

  // The church's large drawings (card 249): home, rest, empty, first and done. There is no `edit`
  // drawing: the hymn board is a Home card built from the week's pages, not a document type, so
  // there is nothing to name in `lists`.
  largeArt: largeArtFrom('/studio-art/large'),

  menu: {
    treatment: 'light',
    marker: 'outline',
    headings: 'caps',
    density: 'compact',
    width: 256,
    recent: 0,
    brand: Masthead,
    // Folded to icons: the tower alone.
    mark: '/studio-art/tower.svg',
    markShape: 'plain',
    // The lists by the office's names, for search and the overview.
    listItems: [
      { pane: 'blog', title: 'Blog' },
      { pane: 'settings;announcement', title: 'Banners' },
      { pane: 'pages', title: 'Pages' },
      { pane: 'people', title: 'Staff' },
      { pane: 'ministry' },
      { pane: 'churchTracForm' },
      { pane: 'settings;redirect' },
    ],
    // Content has no row of its own: every list in it has one. Messages is for a site with forms.
    // Both still open from their address, as before.
    hidden: ['structure', 'messages', 'schedules', 'releases'],
    groups: [
      { title: '', tools: ['home', 'quick-update'] },
      {
        title: 'Week by week',
        fold: 'open',
        tools: [
          { title: 'Blog', to: { pane: 'blog;journalEntry' }, icon: brandIcon('text') },
          { title: 'Podcast', to: { pane: 'blog;podcastEpisode' }, icon: brandIcon('music') },
          { title: 'Banners', to: { pane: 'settings;announcement' }, icon: brandIcon('notice') },
          {
            title: 'The Visitor',
            to: {
              doc: 'page-visitor',
              type: 'page',
              field: 'pageBuilder[_key=="visitor-issues"].docs',
            },
            icon: brandIcon('download'),
            hint: 'The monthly newsletter, newest first',
          },
        ],
      },
      {
        title: "The website's pages",
        fold: 'open',
        tools: [
          { title: 'Pages', to: { pane: 'pages;page' }, icon: brandIcon('pages') },
          'presentation',
          'media',
        ],
      },
      {
        title: 'People and ministries',
        fold: 'open',
        tools: [
          { title: 'Staff', to: { pane: 'people;staffMember' }, icon: brandIcon('people') },
          { title: 'Ministries', to: { pane: 'ministry' }, icon: brandIcon('value') },
          { title: 'Church Trac forms', to: { pane: 'churchTracForm' }, icon: brandIcon('form') },
        ],
      },
      {
        title: 'The church office',
        fold: 'open',
        tools: [
          {
            title: 'Church details and menus',
            to: { doc: 'siteSettings', field: 'serviceTime' },
            icon: brandIcon('settings'),
            hint: 'Service time, address, office hours, giving and form links, the menus and the footer',
          },
          { title: 'Old web addresses', to: { pane: 'settings;redirect' } },
          'checkup',
          'report',
          { title: 'Trash', to: { pane: 'trash' }, icon: brandIcon('trash') },
        ],
      },
      {
        title: 'About the website',
        fold: 'closed',
        tools: [{ title: 'Your church at a glance', to: { pane: 'help;studioNotes' } }],
      },
    ],
    hints: {
      home: 'This Sunday, and anything that needs you',
      'quick-update': 'The weekly jobs, made for a phone',
      presentation: 'Change the words on the page itself',
      checkup: 'Things on the website worth a look',
      'site-guide': 'Step-by-step help for every job',
    },
  },

  // The site's own palette (brand/brand.config.json). Contrast figures: studio-design.md.
  colors: {
    light: {
      ground: '#F4EFE6',
      card: '#FBF9F6',
      ink: '#14121B',
      accent: '#292854',
      accentDark: '#1C1B3A',
      onAccent: '#F4EFE6',
      link: '#292854',
      ring: '#292854',
      soft: '#EBE4D8',
      tint: '#EBE4D8',
      rail: '#EBE4D8',
      railInk: '#14121B',
      railMark: '#805709',
      railEdge: '#D2C9BC',
    },
    dark: {
      ground: '#14121B',
      card: '#1C1926',
      ink: '#F1ECE3',
      muted: '#C2BCC9',
      accent: '#D59B29',
      accentDark: '#E2AE4A',
      onAccent: '#1C1B3A',
      link: '#E2AE4A',
      ring: '#D59B29',
      rail: '#1C1926',
      railInk: '#F1ECE3',
      railMark: '#D59B29',
    },
    tones: {
      light: {
        ok: { fg: '#1F5F43', bg: '#E3EFE5', bd: '#B9D3C0' },
        warn: { fg: '#6B4706', bg: '#F7E7C4', bd: '#E3C88C' },
        // Words and a tint, not solid red: seventeen pictures with no description is a job, not an alarm.
        alert: { fg: '#8E2F24', bg: '#F6E4DE', bd: '#DDB0A6' },
        info: { fg: '#292854', bg: '#E4E3EE', bd: '#C3C1D8' },
        quiet: { fg: '#544D5B', bg: '#EBE4D8', bd: '#D2C9BC' },
        draft: { fg: '#724F43', bg: '#FBF9F6', bd: '#B99F95' },
      },
      dark: { alert: { fg: '#F3B3A4', bg: '#3A1A15', bd: '#7A3A30' } },
    },
  },

  type: {
    display: '"Castoro", Georgia, serif',
    headingWeight: 400,
    corners: 2,
    buttonCorners: 2,
  },

  home: {
    arrangement: 'split',
    greeting: 'plain',
    thumbnail: false,
    cards: [
      [
        HomeReadyCard, // scaffold: journal -- only drawn when a recording is waiting
        HymnBoard,
        'recent',
        'pages',
      ],
      ['website', 'needs', 'visitors', 'rail'],
    ],
    // The kit's four jobs, in the church's own signs. The first is the gold one.
    actions: [
      {
        title: 'Write a blog post',
        detail: 'A sermon preview, an event or news from a ministry.',
        target: { create: 'journalEntry' },
        icon: brandIcon('text'),
        main: true,
      },
      {
        title: 'Put up a banner',
        detail: 'A line across the top of every page, like a snow closing.',
        target: { create: 'announcement' },
        icon: brandIcon('notice'),
      },
      {
        title: "Add this month's Visitor",
        detail: 'The newsletter: pick the month and year, upload the PDF.',
        target: {
          doc: 'page-visitor',
          type: 'page',
          field: 'pageBuilder[_key=="visitor-issues"].docs',
        },
        icon: brandIcon('download'),
      },
      {
        title: 'Change the service time',
        detail: 'Every page that says the time reads it from here.',
        target: { doc: 'siteSettings', field: 'serviceTime' },
        icon: brandIcon('place'),
      },
    ],
  },

  content: {
    homes: { pages: 'page', blog: 'journalEntry', people: 'staffMember' },
    // The kit's own bookkeeping and the two reading panels are never "content".
    hiddenTypes: ['studioGuide', 'studioNotes', 'studioWeek', 'previewShare', 'businessInfo'],
    // The sermon preview goes through Quick update, which files it where the home page looks.
    newItems: [
      { title: 'Sermon preview', to: { tool: 'quick-update' }, icon: brandIcon('scripture') },
      { type: 'journalEntry', title: 'Blog post' },
      { type: 'podcastEpisode', title: 'Podcast episode' },
      { type: 'announcement', title: 'Banner' },
      { title: 'Page from a template', to: { pane: 'pages;new-page' }, icon: typeIcon('page') },
      { type: 'staffMember', title: 'Staff member' },
      { type: 'ministry', title: 'Ministry' },
      { type: 'churchTracForm', title: 'Church Trac form' },
    ],
    collections: {
      journalEntry: {
        title: 'Blog',
        newLabel: 'New post',
        noun: 'posts',
        one: 'post',
        explain: 'Sermon previews, news and stories.',
        emptyLead: 'Write the first one and it goes at the top of the Blog page.',
        extraLabel: 'Filed under, and by',
        tabs: [
          'all',
          { key: 'previews', label: 'Sermon previews', filter: PREVIEW },
          'live',
          'drafts',
        ],
        groq: {
          extra:
            'array::join([array::join(categories[]->title, ", "), author][defined(@) && @ != ""], " · ")',
        },
      },
      podcastEpisode: {
        title: 'Podcast',
        newLabel: 'New episode',
        noun: 'episodes',
        one: 'episode',
        explain: 'Sermon recordings, for the website and podcast apps.',
        emptyLead: 'The Sunday recording usually arrives by itself. You can also add one here.',
        dateLabel: 'Sunday',
        defaultSort: { key: 'date', dir: 'desc' },
        extraLabel: 'Preacher',
        tabs: [
          'all',
          {
            key: 'check',
            label: 'To check',
            // A draft that has never been published.
            filter:
              '_id in path("drafts.**") && count(*[_id == string::split(^._id, "drafts.")[1]]) == 0',
          },
          'live',
          { key: 'none', label: 'No sermon preview', filter: '!defined(sermon)' },
        ],
        view: { label: 'Episodes', component: EpisodeList, first: true },
        groq: {
          title: 'coalesce(title, sermon->title)',
          // A new episode has no date of its own. The preview is published a few days before
          // its Sunday, which keeps the order; the row shows the Sunday itself.
          date: 'coalesce(date, sermon->publishedAt)',
          extra: 'coalesce(preacher, sermon->author)',
        },
      },
      announcement: {
        title: 'Banners',
        newLabel: 'New banner',
        noun: 'banners',
        one: 'banner',
        explain: 'The line across the top of every page.',
        emptyLead: 'When there is news or a snow day, put one up here.',
        extraLabel: 'Style',
        tabs: [
          'all',
          {
            key: 'showing',
            label: 'Showing now',
            filter:
              'enabled == true && !(_id in path("drafts.**")) && (!defined(startDate) || startDate <= now()) && (!defined(endDate) || endDate >= now())',
          },
          {
            key: 'off',
            label: 'Off or ended',
            filter: 'enabled != true || (defined(endDate) && endDate < now())',
          },
          'drafts',
        ],
        groq: {
          title: 'coalesce(message, internalTitle)',
          extra:
            'select(style == "urgent" => "Urgent", style == "highlight" => "Highlight", "Info")',
        },
      },
      page: {
        title: 'Pages',
        newLabel: 'New page',
        noun: 'pages',
        one: 'page',
        explain: 'Every page, in the order of the top menu.',
        extraLabel: 'In the footer',
        defaultSort: { key: 'rank', dir: 'asc' },
        tabs: ['all', 'live', 'drafts', 'archived'],
        groq: { rank: NAV_PAGE_RANK, extra: 'select(addToFooter == true => "Yes", "")' },
      },
      staffMember: {
        title: 'Staff',
        newLabel: 'New staff member',
        noun: 'people',
        one: 'person',
        explain: 'In the order of the Staff page.',
        extraLabel: 'Role',
        defaultSort: { key: 'rank', dir: 'asc' },
        tabs: [
          'all',
          { key: 'pastors', label: 'Pastors', filter: 'group == "pastors"' },
          { key: 'coordination', label: 'Coordination team', filter: 'group == "coordination"' },
          { key: 'support', label: 'Support', filter: 'group == "support"' },
          { key: 'hidden', label: 'Not on the page', filter: 'showOnSite == false' },
        ],
        groq: { rank: STAFF_RANK, extra: 'role' },
      },
      ministry: {
        title: 'Ministries',
        newLabel: 'New ministry',
        noun: 'ministries',
        one: 'ministry',
        explain: 'What the Ministries page says about each one.',
        extraLabel: 'Goal it serves',
        defaultSort: { key: 'rank', dir: 'asc' },
        tabs: ['all'],
        groq: {
          rank: 'coalesce(order, 999)',
          extra:
            'select(goal == "worship" => "Worship", goal == "the-way" => "The Way", goal == "witness" => "Witness", goal == "work" => "Work", "")',
        },
      },
      churchTracForm: {
        title: 'Church Trac forms',
        newLabel: 'New form',
        noun: 'forms',
        one: 'form',
        explain: 'Forms built in Church Trac, ready to put on a page.',
        extraLabel: 'Size',
        tabs: ['all'],
        groq: {
          extra: 'select(size == "short" => "Short", size == "long" => "Long", "Medium")',
        },
      },
      redirect: {
        title: 'Old web addresses',
        newLabel: 'New old address',
        noun: 'addresses',
        one: 'address',
        explain: 'Sends visitors on from a page that moved.',
        extraLabel: 'Sends them to',
        tabs: ['all'],
        groq: { title: 'from', extra: 'to' },
      },
      journalCategory: {
        title: 'Blog categories',
        tabs: ['all'],
        extraLabel: 'About',
        groq: { extra: 'description' },
      },
      sectionPreset: { title: 'Saved sections', tabs: ['all'] },
    },
  },

  editor: {
    // Has its own designed form: office/podcast/EpisodeForm.tsx.
    plain: ['podcastEpisode'], // scaffold: journal
    layouts: {
      journalEntry: {
        cards: {
          web: ['slug'],
          image: ['coverImage'],
          organize: ['excerpt', 'categories', 'tags', 'author', 'publishedAt', 'updatedAt'],
        },
      },
      staffMember: {
        cards: {
          status: ['showOnSite'],
          web: ['slug'],
          image: ['photo'],
          organize: ['group', 'order', 'email', 'phone'],
        },
      },
      ministry: {
        cards: { web: ['slug'], image: ['image'], organize: ['goal', 'order', 'contacts'] },
      },
      // Long forms people look things up in: one column, as they were.
      siteSettings: ONE_COLUMN,
      homePage: ONE_COLUMN,
      journalPage: ONE_COLUMN,
    },
  },

  // Reminders beside Publish. They never stop anyone.
  ready: {
    // No checklist for staff. It always asks for a description of every picture, and a staff photo
    // has no box for one because the person's name is printed beside it, so that reminder could
    // never be cleared. The Checkup still lists anyone without a photo (kit.config.ts).
    skip: ['staffMember'],
    rules: {
      journalEntry: [
        {
          field: 'excerpt',
          kind: 'google',
          what: 'the summary',
          detail: 'It shows under the title on the Blog page and in Google.',
        },
        { field: 'categories', kind: 'filled', what: 'a category' },
        {
          field: 'coverImage',
          kind: 'filled',
          what: 'a cover picture',
          detail:
            "With children in it, a parent's permission comes first, and never add a child's name.",
        },
      ],
      announcement: [
        {
          field: 'endDate',
          kind: 'filled',
          what: 'the last day to show it',
          detail: 'With a last day, it takes itself down.',
        },
      ],
    },
  },

  // No "Add to menu" in the Live preview's page list. It only knows menu links made with the page
  // picker, and every link in this menu is a typed address, so it would call each page "not in the
  // menu" and offer to add it a second time. Menus are changed under Church details and menus.
  preview: { menu: false },

  // Failed updates already show on Home and in the line under the bar; nothing else here rings.
  bell: { hide: true },
};
