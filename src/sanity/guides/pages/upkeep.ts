// Safe to edit by hand. Guides: Looking after the website, Something's wrong? How to write one:
// docs/agent/studio-guides.md.
import { h, list, more, note, p, see, steps, table, trouble, where } from '../blocks.ts';
import { ASK, CHECKED, type Guide } from '../types.ts';

export const upkeepGuides: Guide[] = [
  // ── Looking after the website ──────────────────────────────────────────────
  {
    slug: 'needs-you',
    category: 'Looking after the website',
    title: 'Work through Needs you and the Checkup',
    icon: 'check',
    lead: 'Two lists of things worth a look. None of it is urgent, and none of it stops you.',
    diy: 'self',
    checked: CHECKED,
    body: [
      h('Needs you'),
      steps(
        'On Home, look at `Needs you`.',
        'Press the button on a row. It opens the thing at the right spot.',
        'Fix it and press `Publish`. The row goes by itself.',
      ),
      h('What the rows mean'),
      table(
        ['It says', 'What to do'],
        [
          'Something is not published yet',
          'Open it. Publish it if it is finished. If nobody wants it, choose `Discard changes`, or `Move to Trash` if it was never on the website.',
        ],
        [
          'A picture needs a description',
          'Say what the photo shows. See [Add or change a photo](guide:photos).',
        ],
        ['A link goes to a page that is gone', 'Pick the right page, or take the link out.'],
        ['A banner has ended', 'Switch it off, so the list stays tidy.'],
      ),
      h('The Checkup'),
      where(['Checkup'], { tool: 'checkup' }),
      p(
        'The same findings for the whole website, with the reason for each. `Check again` looks afresh. `Needs doing` comes first; `Good to know` can wait.',
      ),
      see('photos', 'studio-home', 'who-to-ask'),
    ],
  },
  {
    slug: 'lists',
    category: 'Looking after the website',
    title: 'Search, sort and tick in a list',
    icon: 'list',
    lead: 'Posts, banners, pages, staff and the rest all work the same way.',
    diy: 'self',
    checked: CHECKED,
    body: [
      table(
        ['To', 'Do this'],
        ['Open something', 'Click its name.'],
        ['See only some', 'Use the tabs, like `Sermon previews` or `Drafts`.'],
        ['Find one by name', 'Type in the search box above the list.'],
        ['Change the order', 'Click the name of a column. Click it again to turn it round.'],
        [
          'Do several at once',
          'Tick the boxes at the start of the rows. A bar appears with `Publish` and `Move to Trash`.',
        ],
      ),
      note(
        'positive',
        'Ticked the wrong ones?',
        'After `Move to Trash`, the note that comes up has an `Undo` button. Later on, they are [in the Trash](guide:take-it-down).',
      ),
      more(
        'Pages cannot go in the Trash',
        p('A page is put away with `Archive` instead, from the page itself.'),
      ),
      see('find-your-way', 'take-it-down'),
    ],
  },
  {
    slug: 'studio-your-way',
    category: 'Looking after the website',
    title: 'Set the Studio up the way you like it',
    icon: 'settings',
    lead: 'Light or dark, a narrower menu, and shortcuts. Only you see the difference.',
    diy: 'self',
    checked: CHECKED,
    body: [
      table(
        ['To', 'Do this'],
        [
          'Go light or dark',
          'Click your initials at the top right. Choose `Light`, `Dark` or `Same as this device`.',
        ],
        [
          'Make more room',
          'Click `Collapse menu` at the foot of the menu. The icons stay. Click it again to bring the words back.',
        ],
        ['Open or close part of the menu', 'Click its heading, like `About the website`.'],
        [
          'See the keyboard shortcuts',
          'Click `Keyboard shortcuts` at the foot of the menu, or press **?** outside a text box.',
        ],
        ['Sign out', 'Click your initials, then `Sign out`.'],
      ),
      see('find-your-way', 'quick-update'),
    ],
  },
  {
    slug: 'reading-your-report',
    category: 'Looking after the website',
    title: 'Read the Report',
    icon: 'activity',
    lead: 'How many people came to the website and what they did. Only administrators see it.',
    diy: 'self',
    body: [
      steps(
        'Open `Report`, under `The church office` in the menu.',
        'Pick `Month`, `Quarter` or `Year`, then which one from the list beside it.',
        'The small **i** beside a number says how it is counted.',
      ),
      h('What the words mean'),
      table(
        ['It says', 'What it means'],
        ['Up 13%', 'Compared with the same time a year before.'],
        ['so far', 'The period is not over. It is set against the same days a year before.'],
        [
          '`Not tracked yet`',
          'The website was not counting this then. Counting began on October 19, 2026, so there is nothing to compare with until late 2027.',
        ],
      ),
      note(
        'primary',
        'A Give click is not a gift.',
        'The website sees someone press Give. It cannot see whether they gave, or how much. Your giving records are still the true count.',
      ),
      h('Take a chart to a meeting'),
      p('Click `More` on a chart, then `Save picture` or `Copy numbers`.'),
      see('needs-you'),
    ],
  },

  // ── Something's wrong? ─────────────────────────────────────────────────────
  {
    slug: 'undo-earlier',
    category: "Something's wrong?",
    title: 'Undo a change',
    icon: 'restore',
    lead: 'From a minute ago, from this week, or from before that.',
    diy: 'mixed',
    body: [
      h('Just now'),
      p(
        'Click the three dots beside `Publish` at the bottom right and choose `Undo last change`. It steps back one change at a time, and `Redo` steps forward.',
      ),
      h('Not published yet, and you want none of it'),
      p(
        'In the same menu, choose `Discard changes`. It goes back to what is on the website now, and visitors have seen nothing.',
      ),
      h('From the last three days'),
      steps(
        'Open it and click `History`, under its title.',
        'A list of every change opens, with who made it and when. Click one to see it as it was then.',
        'To go back to it, press `Revert to revision` at the bottom right, and say yes.',
        'Look it over and press `Publish`.',
      ),
      h('From before that'),
      p(
        `The website is copied every night and the copies are kept for two weeks. Ask ${ASK}, and say which page and which day. It comes back as a draft, for you to check and publish.`,
      ),
      see('take-it-down', 'who-to-ask'),
    ],
  },
  {
    slug: 'take-it-down',
    category: "Something's wrong?",
    title: 'Take something off the website, or get it back',
    icon: 'trash',
    lead: 'Nothing here is lost for good. You can bring back anything you take down.',
    diy: 'self',
    checked: CHECKED,
    body: [
      p(
        'Open it, and click the three dots beside the `Publish` button at the bottom right. Then choose:',
      ),
      table(
        ['What it is', 'Choose', 'What happens'],
        [
          'A post you may want again',
          '`Take off the website`',
          'Visitors stop seeing it. Your words stay as a draft.',
        ],
        [
          'A post, a person or a form you are done with',
          '`Move to Trash`',
          'It leaves the list and waits in the Trash.',
        ],
        [
          'A page',
          '`Archive`, then publish',
          'Visitors stop seeing it. It waits under the `Archived` tab.',
        ],
      ),
      p(
        'For a banner use `Take down a banner` in [Quick update](guide:quick-update), and for a staff member [switch them off](guide:staff#When someone leaves, or is away for a while).',
      ),
      h('Bring it back'),
      where(['Trash'], { pane: 'trash' }),
      steps(
        'Open `Trash` in the menu.',
        'Open the thing you want and press `Bring it back`.',
        'It goes back where it was, and back on the website if it was there before.',
      ),
      p(
        'For a page, open it from the `Archived` tab of `Pages`, choose `Restore` in the same menu, and publish.',
      ),
      trouble(
        'I deleted something by mistake',
        p(
          'If it was just now, the note that came up has an `Undo` button. Otherwise look in the `Trash` and press `Bring it back`.',
        ),
      ),
      trouble(
        'It says this cannot go in the Trash yet',
        p(
          'Something else on the website still uses it, and the message names what. Take it out of there first, publish that, then try again.',
        ),
      ),
      see('undo-earlier', 'old-web-addresses'),
    ],
  },
  {
    slug: 'old-web-addresses',
    category: "Something's wrong?",
    title: 'A web address changed',
    icon: 'redirect',
    lead: 'Anyone with an old link, a bookmark or a printed bulletin should still arrive.',
    diy: 'self',
    checked: CHECKED,
    body: [
      note(
        'positive',
        'Most of this happens by itself.',
        "Change the web address of a page or a post that is already published, and the old one keeps working. The addresses from the church's old website are in the list too.",
      ),
      h('Make a short address for a flyer'),
      where(['Old web addresses'], { pane: 'settings;redirect' }),
      steps(
        'Open `Old web addresses` and press `New old address`.',
        'In `Old address (that should forward)`, type the short one, starting with a slash: **/easter**.',
        'In `Send them to`, type where it should go: **/visit**, or a full address starting with https://.',
        'Leave `Permanent move?` on, unless it is only for a few weeks.',
        {
          text: 'Press `Publish`.',
          see: 'the short address working after the next website update.',
        },
      ),
      p('Leave the old ones in the list. Each one is a visitor who still finds you.'),
      trouble(
        'A link leads to "page not found"',
        list(
          'If you know where it should go, add its address to this list.',
          'If the link is on our own website, open the page it is on and correct it there.',
        ),
      ),
      see('take-it-down', 'menus'),
    ],
  },
  {
    slug: 'who-to-ask',
    category: "Something's wrong?",
    title: 'Who to ask, and what to send',
    icon: 'help',
    lead: `If a guide does not cover it, leave it alone and ask ${ASK}. A question costs nothing.`,
    diy: 'ask',
    checked: CHECKED,
    body: [
      p('Use `Need a hand?` at the foot of Home.'),
      h('What to send'),
      list(
        'The web address of the page, copied from the top of the browser.',
        'A picture of the screen, if you can take one.',
        'What you changed just before, and roughly when you published it.',
      ),
      h('When to ask'),
      list(
        'You published an hour ago and the website has not changed.',
        'A page shows an error, or looks broken on a phone.',
        'A box has a red warning you do not understand.',
        'You need something the Studio has no place for.',
      ),
      note(
        'critical',
        'Never click "Remove field".',
        `It can appear in a yellow box that says "Unknown field found". It deletes that information for good. Close the page and tell ${ASK}.`,
      ),
      see('undo-earlier', 'help-panel'),
    ],
  },
];
