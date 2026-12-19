// Safe to edit by hand. Guides: Start here. How to write one: docs/agent/studio-guides.md.
import { h, list, more, note, p, see, shot, steps, table, trouble, where } from '../blocks.ts';
import { ASK, CHECKED, type Guide } from '../types.ts';

export const startGuides: Guide[] = [
  {
    slug: 'start-here',
    was: ['publish-later'],
    category: 'Start here',
    title: 'Start here: how this all works',
    icon: 'bulb',
    lead: 'Two minutes that make everything else make sense.',
    diy: 'self',
    checked: CHECKED,
    body: [
      p(
        'This is the **Studio**: the private place where the church website is edited. The **website** is what the congregation and visitors see. You change things here, press `Publish`, and they show on the website a few minutes later.',
      ),
      note(
        'positive',
        'You cannot break the website by looking around.',
        'Nothing changes for visitors until you press `Publish`. What you type is saved by itself as a private draft, so you can stop halfway and come back tomorrow.',
      ),
      h('How a change reaches the website'),
      steps(
        'Open what you want to change from the menu on the left.',
        'Change the words or the photos. It saves as you go, and only people in the Studio can see it.',
        'Press the gold `Publish` button. On a computer it is at the top right; on a phone it is at the bottom.',
        'Give it a few minutes. The website rebuilds itself and your change appears.',
      ),
      shot('publish-button'),
      p(
        'Want something to go live on a set day? Leave it as a draft and press `Publish` on that day.',
      ),
      note(
        'caution',
        'Quick update is different: it publishes for you.',
        'Its button puts a banner or a sermon preview straight on the website, so read it over first. Only a photo waits for you as a draft.',
      ),
      trouble(
        'I published, but the website has not changed',
        steps(
          'Look at the small line under the top bar. If it says `Updating the website, about 3 minutes`, the change is on its way.',
          'When it says `Website up to date`, open the page on the website and reload it.',
          'Still the old words? Open the page here. If it says `Changes` beside its name, it was not published: press `Publish`.',
        ),
        p(`If nothing has changed after an hour, ask ${ASK}. Your change is safe.`),
      ),
      trouble(
        'I made a mess of a page',
        p(
          'If you have not published, visitors have seen nothing. Click the three dots at the bottom right and choose `Discard changes`. The page goes back to what is on the website now. If you did publish it, see [Undo a change](guide:undo-earlier).',
        ),
      ),
      see('find-your-way', 'edit-a-page', 'quick-update'),
    ],
  },
  {
    slug: 'studio-home',
    category: 'Start here',
    title: 'What Home shows you',
    icon: 'home',
    lead: 'Home opens first every time. Here is what each part is for.',
    diy: 'self',
    checked: CHECKED,
    body: [
      where(['Home'], { tool: 'home' }),
      p(
        'Home changes nothing by itself, apart from the two boxes you tick on the hymn board. Every row and button takes you to the thing it names.',
      ),
      table(
        ['On Home', 'What it is for'],
        [
          'The buttons across the top',
          'The jobs people do most: a blog post, a banner, the Visitor and the service time.',
        ],
        [
          'The hymn board',
          'What is ready for this coming Sunday. See [The Sunday checklist](guide:sunday-checklist).',
        ],
        ['`Recent edits`', 'The last things anyone changed. Click one to open it again.'],
        ['**Your pages**', 'Every page, and the lists you use, one click each.'],
        ['`Your website`', 'Whether the website has your latest changes, and a button to open it.'],
        [
          '`Needs you`',
          'Changes nobody has published yet, and things the Checkup found. See [Work through Needs you](guide:needs-you).',
        ],
      ),
      more(
        'It says visitor numbers are not switched on yet',
        p(`They need connecting once. Ask ${ASK}; after that they fill in by themselves.`),
      ),
      see('sunday-checklist', 'needs-you', 'website-status'),
    ],
  },
  {
    slug: 'find-your-way',
    category: 'Start here',
    title: 'Find anything, and start something new',
    icon: 'search',
    lead: 'The search box and the New button, at the top of every screen.',
    diy: 'self',
    checked: CHECKED,
    body: [
      h('Find anything'),
      steps(
        'Click `Search or jump to…` at the top. On a keyboard, press **Ctrl K** (Command K on a Mac).',
        'Type part of a name: **visit**, **banner**, **Christmas**.',
        'Use the arrow keys and press Enter, or click what you want.',
      ),
      p('It finds pages, posts, people, screens, jobs like a banner, and these guides.'),
      h('Start something new'),
      p(
        'Click `New`, beside the search box. It has a sermon preview, a blog post, a banner, a page from a template, a staff member, a ministry and a Church Trac form. What you start stays private until it is published.',
      ),
      h('What is in the menu'),
      p('On a phone the menu is behind the `Menu` button at the top.'),
      table(
        ['Part of the menu', 'What is in it'],
        ['`Week by week`', 'The `Blog`, the `Banners` and `The Visitor`.'],
        ["`The website's pages`", 'Every page, `Live preview`, and `Photos and files`.'],
        ['`People and ministries`', '`Staff`, `Ministries` and `Church Trac forms`.'],
        [
          '`The church office`',
          '`Church details and menus` (service time, address, hours, links), `Old web addresses`, the `Checkup` and the `Trash`.',
        ],
        ['`Site Guide`', 'These pages, at the foot of the menu.'],
      ),
      see('studio-home', 'lists', 'studio-your-way'),
    ],
  },
  {
    slug: 'website-status',
    category: 'Start here',
    title: 'Is my change on the website yet?',
    icon: 'activity',
    lead: 'The small line under the top bar answers this, wherever you are in the Studio.',
    diy: 'self',
    checked: CHECKED,
    body: [
      table(
        ['It says', 'What it means'],
        ['`Website up to date`', 'Everything you have published is on the website.'],
        [
          '`Updating the website, about 3 minutes`',
          'You published something and the website is rebuilding. You do not need to wait for it.',
        ],
        [
          '`The website update is taking longer than usual`',
          'It has been a while. Your change is safe.',
        ],
        [
          "`The last update didn't go through. Nathan has been told.`",
          'Something stopped it, so the website still shows the older version. Your change is safe.',
        ],
      ),
      p('`Your website` on Home says the same thing, with the time of the last update.'),
      note(
        'why',
        'Why it is not instant',
        'The website is built ahead of time so that it opens fast for visitors. Each time you publish, it is built again.',
      ),
      trouble(
        "The last update didn't go through",
        steps(
          'Press `Try again` once.',
          `If it comes back, leave it. ${ASK} already knows, and nothing you published is lost.`,
        ),
      ),
      see('start-here', 'who-to-ask'),
    ],
  },
  {
    slug: 'help-panel',
    category: 'Start here',
    title: 'Get help while you edit',
    icon: 'help',
    lead: 'The right guide, open beside the page you are working on.',
    diy: 'self',
    checked: CHECKED,
    body: [
      steps(
        'Open anything for editing.',
        'In the row of small icons at its top right, click the question mark, `Help for this page`.',
        'A panel opens beside your boxes. `Worth a look` lists things on this page to check. `How to` holds the guides for this kind of page.',
        'Close it with the cross. It never changes anything.',
      ),
      p(
        'Some boxes also have a small `How to` button. It opens the guide at the part about that box.',
      ),
      more(
        'I cannot see the question mark',
        p(
          'On a narrow screen the icons fold into the menu with three dots in the same place. `Help for this page` is in there.',
        ),
      ),
      h('Be shown around'),
      list(
        '`How this screen works`, on Home and Quick update, points at each part of the screen in turn.',
        'The first page of this guide lists every tour.',
      ),
      see('edit-a-page', 'who-to-ask'),
    ],
  },
];
