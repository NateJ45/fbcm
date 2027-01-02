// Safe to edit by hand. Guides: Every week. How to write one: docs/agent/studio-guides.md.
import { h, list, more, note, p, see, shot, steps, table, trouble, where } from '../blocks.ts';
import { ASK, CHECKED, type Guide } from '../types.ts';

/** The Visitor page, at its list of issues: the same place the menu and Home open. */
const VISITOR_ISSUES = {
  doc: 'page-visitor',
  type: 'page',
  field: 'pageBuilder[_key=="visitor-issues"].docs',
};

export const weeklyGuides: Guide[] = [
  {
    slug: 'sunday-checklist',
    category: 'Every week',
    title: 'The Sunday checklist',
    icon: 'check',
    lead: 'The hymn board on Home shows what is ready for this Sunday, and what is left.',
    diy: 'self',
    checked: CHECKED,
    body: [
      where(['Home'], { tool: 'home' }),
      p(
        'Each row is one weekly job. The small window at the end of a row turns gold when the job is done.',
      ),
      table(
        ['Row', 'How it gets done'],
        ['Worship', 'The service time. It is there to check, not to do.'],
        [
          'Sermon',
          'By itself, once a [sermon preview](guide:sermon-preview) is published this week.',
        ],
        ['Blog', 'By itself, once a [post](guide:blog-post) dated this week is published.'],
        ['Banner', 'By itself, when no banner is still switched on past its last day.'],
        [
          'Stream',
          "You tick it, once Sunday's [livestream](guide:livestream) is scheduled on YouTube.",
        ],
        ['Dates', 'You tick it, once the events in Church Trac are right.'],
      ),
      shot('home-checklist'),
      p('The board is wiped clean every Monday. A week with a row left undone is fine.'),
      see('quick-update', 'sermon-preview', 'studio-home'),
    ],
  },
  {
    slug: 'quick-update',
    category: 'Every week',
    title: 'Quick update from your phone',
    icon: 'bolt',
    lead: 'The weekly jobs, made small enough for a phone.',
    diy: 'self',
    checked: CHECKED,
    body: [
      where(['Quick update'], { tool: 'quick-update' }),
      steps(
        'Open the Studio on your phone, tap `Menu` at the top and choose `Quick update`.',
        'Pick a job.',
        'Fill in the boxes, read them over, and press the button at the bottom.',
      ),
      note(
        'caution',
        'It goes on the website straight away.',
        'There is no `Publish` to press afterwards. Only `Post a photo` is saved as a draft for you to check.',
      ),
      shot('quick-update-tiles'),
      table(
        ['Job', 'What it does'],
        [
          "`Post Sunday's sermon preview`",
          'Puts it on the blog, and names the sermon on the home page.',
        ],
        ['`Put up a banner`', 'A line across the top of every page, until the day you pick.'],
        [
          '`Cancel or change something this week`',
          'A red banner that takes itself down after Sunday.',
        ],
        ['`Write a short news post`', 'An event, or a word from a ministry.'],
        ['`Post a photo`', 'Into a gallery on a page, or a new blog post.'],
        ["`Add this month's Visitor`", 'The month, the year and the PDF.'],
        ['`Take down a banner`', 'Switches one off. Nothing is deleted.'],
        ['`Change the service time or phone`', 'Every page that says them follows.'],
        ['`Show or hide a staff member`', 'For someone who is away or has left.'],
      ),
      more(
        'Banners for Christmas and Easter',
        p(
          'In November and December there is also a Christmas services banner, and in spring one for Holy Week and Easter. Each shows only in its own weeks.',
        ),
      ),
      h('Change it afterwards'),
      p(
        'Press `Open it in the full editor` on the last screen, or find it under `Banners` or `Blog` in the menu.',
      ),
      h('Put it on your home screen'),
      p('The Studio then opens from its own icon, like an app.'),
      list(
        'On an iPhone, open the Studio in **Safari**, tap `Share`, then `Add to Home Screen`.',
        'On Android, open it in **Chrome**, tap the three dots, then `Add to Home screen`.',
      ),
      see('sermon-preview', 'this-week-change', 'post-a-photo'),
    ],
  },
  {
    slug: 'sermon-preview',
    category: 'Every week',
    title: "Post Sunday's sermon preview",
    icon: 'scripture',
    lead: "A few lines each week, and the home page names Sunday's sermon from them.",
    diy: 'self',
    checked: CHECKED,
    takes: 'About 5 minutes',
    ready: [
      "The sermon's title",
      'The Bible passage',
      'Who is preaching',
      'A sentence or two about it',
    ],
    body: [
      where(['Quick update', "Post Sunday's sermon preview"], { tool: 'quick-update' }),
      steps(
        "Open `Quick update` and pick `Post Sunday's sermon preview`.",
        'Fill in the title, the passage, who is preaching and a sentence or two.',
        'Add more if you like. Leave a blank line between paragraphs.',
        {
          text: 'Press `Post the preview`.',
          see: 'the preview on the blog and the home page in a few minutes.',
        },
      ),
      p(
        'To add a picture or fix a word, press `Open it in the full editor`. Later on, it is in `Blog`, under the `Sermon previews` tab.',
      ),
      h('Which Sunday it is for'),
      p(
        'The first Sunday on or after its `Date`. Post it any day from Monday to Sunday morning and it is for that Sunday.',
      ),
      h('Who is preaching'),
      p(
        "The home page names whoever is in `Author`. Leave it empty, or use the church's name, and no preacher is named.",
      ),
      h('Filing it as a sermon preview'),
      p(
        'The quick job does this for you. If you write one as an ordinary post, add **Sermon Preview** under `Categories`, or the home page will not name the sermon.',
      ),
      more(
        'How to type the Bible passage',
        p(
          'Book, chapter and verses, like "John 6:35-40" or "Psalm 23:1-6". The website uses the first passage it finds in the opening lines, so keep it at the top.',
        ),
      ),
      trouble(
        "The home page does not show this Sunday's sermon",
        list(
          'Open the post and check its `Date`. A date after Sunday puts it in the next week.',
          'Check that **Sermon Preview** is under `Categories`.',
          'Check that it says `Live` at the top. If it says `Draft`, press `Publish`.',
        ),
      ),
      see('blog-post', 'home-page', 'sunday-checklist'),
    ],
  },
  {
    slug: 'podcast-episode',
    category: 'Every week',
    title: 'Add a sermon to the podcast',
    icon: 'music',
    lead: 'Most weeks the recording arrives by itself. You listen, then publish.',
    diy: 'self',
    checked: CHECKED,
    takes: 'A few minutes',
    body: [
      where(['Podcast', 'To check'], { pane: 'blog;podcastEpisode' }),
      steps(
        'Open `Podcast`, choose `To check` and open the new episode.',
        'Press play and listen to the start and the end.',
        'Read the reminders under `Before you publish`. They never stop you.',
        {
          text: 'Press `Publish`.',
          see: "a player on the sermon's page and the Sermons page in a few minutes. Podcast apps can take a day.",
        },
      ),
      p(
        'The title, date, preacher and passage come from the sermon preview. To say something different, use `Change one of these`.',
      ),
      h('If it did not arrive'),
      steps(
        'Open `Podcast` and press `New episode`.',
        "Pick that Sunday's sermon preview.",
        'Drag the MP3 onto `Recording (MP3)` and wait for it to finish.',
        'Press `Publish`.',
      ),
      see('sermon-preview'),
    ],
  },
  {
    slug: 'this-week-change',
    category: 'Every week',
    title: 'Snow days and changes this week',
    icon: 'place',
    lead: 'A red line across the top of every page that takes itself down after Sunday.',
    diy: 'self',
    checked: CHECKED,
    takes: 'A minute',
    body: [
      where(['Quick update', 'Cancel or change something this week'], { tool: 'quick-update' }),
      steps(
        'Open `Quick update` and pick `Cancel or change something this week`.',
        'Say what is changing in one sentence: "No Wednesday Night Live this week because of the snow."',
        {
          text: 'Press the button at the bottom.',
          see: 'the red line on every page in a few minutes.',
        },
      ),
      note(
        'caution',
        'Leave the service time alone.',
        'For one Sunday that is different, this is the right tool. Change the service time only when it changes for good.',
      ),
      p(
        'For news that should stay up longer, or that needs a link, [put up a banner](guide:announcement) instead. Back to normal early? Use `Take down a banner` in Quick update.',
      ),
      see('announcement', 'quick-update'),
    ],
  },
  {
    slug: 'announcement',
    category: 'Every week',
    title: 'Put a notice across every page',
    icon: 'notice',
    lead: 'A banner is one short line above the menu, for news everyone should see.',
    diy: 'self',
    checked: CHECKED,
    body: [
      where(['Quick update', 'Put up a banner'], { tool: 'quick-update' }),
      steps(
        'Open `Quick update` and pick `Put up a banner`.',
        'Type one short sentence.',
        'Pick the last day it should show. Add a link if there is more to read.',
        'Press the button at the bottom.',
      ),
      h('Taking it down'),
      p(
        'It comes down by itself after the day you picked. To take it down early, use `Take down a banner` in Quick update. It stays in the list in case you want it again.',
      ),
      h('Choose its color, or write it ahead of time'),
      where(['Banners'], { pane: 'settings;announcement' }),
      steps(
        'Open `Banners` and press `New banner`.',
        'Type an `Internal name` to find it by, like "Snow closing, January". Visitors never see it.',
        'Type the `Message`.',
        'Pick a `Style`: `Info` for everyday news, `Highlight` for good news, `Urgent` (red) for a closing.',
        'Set `Hide after (optional)`, and `Show from (optional)` if it should wait.',
        'Check that `Show this banner` is on, then press `Publish`.',
      ),
      shot('banner-form'),
      p(
        'The tabs on the list, `Showing now` and `Off or ended`, sort them out. If two are on at once, the most urgent one shows.',
      ),
      trouble(
        'A banner is still up after its last day',
        p(
          'The website checks the dates when it rebuilds, so one can stay up a little late. To take it down now, open it, switch off `Show this banner` and publish.',
        ),
      ),
      see('this-week-change', 'quick-update'),
    ],
  },
  {
    slug: 'visitor-newsletter',
    category: 'Every week',
    title: "Add this month's Visitor",
    icon: 'download',
    lead: 'Pick the month and the year and upload the PDF. The website draws the cover.',
    diy: 'self',
    checked: CHECKED,
    takes: 'About 2 minutes',
    ready: ['The PDF of the issue'],
    body: [
      where(['Quick update', "Add this month's Visitor"], { tool: 'quick-update' }),
      steps(
        "Open `Quick update` and pick `Add this month's Visitor`.",
        'Pick the month and check the year.',
        'Choose the PDF.',
        {
          text: 'Press `Add it to The Visitor`.',
          see: 'the new issue on The Visitor page and the home page in a few minutes.',
        },
      ),
      note(
        'positive',
        'The newest issue goes to the top by itself.',
        'There is nothing to move, and the cover is drawn from the first page of the PDF.',
      ),
      h('Change or remove an issue'),
      where(['The Visitor'], VISITOR_ISSUES),
      steps(
        "Open `The Visitor` in the menu. If you see the page's sections instead of the issues, click the one called The Visitor.",
        'Click an issue to change its month, year or file. To take it off, use the three dots on its row, then `Remove`.',
        'Press `Publish`.',
      ),
      shot('visitor-issues'),
      more(
        'Add an issue by hand',
        p(
          'Click `Add item` at the end of the list. Type only the month in `Title`, like "November", because the website sorts by it: "November 2026 issue" will not sort. Then fill in `Year` and upload the PDF to `File`.',
        ),
      ),
      see('home-page', 'quick-update'),
    ],
  },
  {
    slug: 'livestream',
    category: 'Every week',
    title: "Sunday's livestream and last week's replay",
    icon: 'event',
    lead: 'The website finds both on YouTube by itself. You only schedule the stream.',
    diy: 'mixed',
    body: [
      steps(
        "Schedule Sunday's stream on YouTube during the week, set to public.",
        'On Home, tick the Stream row on the hymn board.',
      ),
      p(
        "The Watch live link on the home page then goes to that stream. After the service, the recording becomes last Sunday's replay. The website looks for it on Sunday afternoon and Monday morning.",
      ),
      trouble(
        "Last Sunday's replay is missing",
        p(
          `Check that the video is public on YouTube. If it is, and the replay is still missing by Monday lunchtime, tell ${ASK}.`,
        ),
      ),
      more(
        'The church moved to a new YouTube channel',
        p(
          'Put the new address in `YouTube channel`, under `Church details and menus`, on the `Church details` tab.',
        ),
      ),
      see('sunday-checklist', 'home-page'),
    ],
  },
];
