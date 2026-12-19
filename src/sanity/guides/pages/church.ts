// Safe to edit by hand. Guides: People and ministries, Church details. How to write one:
// docs/agent/studio-guides.md. The placeholders listed here are checked against the code that fills
// them in by src/lib/guide-placeholders.test.ts.
import { h, list, more, note, p, see, steps, table, trouble, where } from '../blocks.ts';
import { ASK, CHECKED, type Guide } from '../types.ts';

const DETAILS = ['Church details and menus', 'Church details'];

export const churchGuides: Guide[] = [
  // ── People and ministries ──────────────────────────────────────────────────
  {
    slug: 'staff',
    category: 'People and ministries',
    title: 'Add or change a staff member',
    icon: 'people',
    lead: 'The Staff page reads from this list, and so do the names on the Ministries page.',
    diy: 'self',
    checked: CHECKED,
    body: [
      where(['Staff'], { pane: 'people;staffMember' }),
      steps(
        'Open `Staff`. Click a person to change them, or press `New staff member`.',
        'Type their `Name`, and their `Role` the way it should read, like "Church Clerk".',
        'For someone new, click `Generate` under `Web address`.',
        'Choose their `Group`: `Pastors`, `Church Coordination Team` or `Support and volunteer roles`.',
        'Add a `Photo`, an `Email address` and a `Phone number` if they want them shown.',
        'Press `Publish`.',
      ),
      p(
        'The page shows the pastors first, then the Coordination Team, then everyone else. Within a group, the lowest `Position in the list` comes first.',
      ),
      h('When someone leaves, or is away for a while'),
      steps(
        'Open `Quick update` and pick `Show or hide a staff member`.',
        'Choose the person, switch off `Show on the Staff page` and save.',
      ),
      p(
        'Their details stay in the Studio, under the `Not on the page` tab, so switching them back on is all it takes if they return. If they led a ministry, [change that too](guide:ministries#When a coordinator changes).',
      ),
      more(
        'Take someone off for good',
        p(
          'Open them, click the three dots beside `Publish` at the bottom right and choose `Move to Trash`. If a ministry still names them, the Studio says so: take them off the ministry first.',
        ),
      ),
      see('deacons', 'ministries', 'photos'),
    ],
  },
  {
    slug: 'deacons',
    category: 'People and ministries',
    title: 'Change the list of deacons',
    icon: 'people',
    lead: 'The deacons are part of the Staff page itself, not the staff list.',
    diy: 'self',
    checked: CHECKED,
    body: [
      where(['Pages'], { doc: 'page-staff', type: 'page' }),
      steps(
        'Open `Pages`, then Ministers (that is the name of the Staff page in the list).',
        'Click the section called Deacons.',
        'Change the names in the text. The chair’s email address is there too.',
        'For a new group photograph, change the photo and its description.',
        'Press `Publish`.',
      ),
      note(
        'caution',
        'Keep the names in the order of the photograph.',
        'They are listed left to right, so a new photograph usually means a new order.',
      ),
      see('staff', 'photos'),
    ],
  },
  {
    slug: 'ministries',
    category: 'People and ministries',
    title: 'A ministry and who leads it',
    icon: 'value',
    lead: 'Change a ministry here and the Ministries page follows.',
    diy: 'self',
    checked: CHECKED,
    body: [
      where(['Ministries'], { pane: 'ministry' }),
      steps(
        'Open `Ministries` and choose one: Worship, Children, Youth, Adult or Outreach.',
        'Change the `Headline`, the `Text` or the `Photo`.',
        'Press `Publish`.',
      ),
      h('When a coordinator changes'),
      steps(
        'Someone new has to be on the staff list first. [Add them there](guide:staff) and publish.',
        'Open the ministry. Under `People to talk to`, remove the person who has stepped down and add the new one.',
        'Press `Publish`.',
      ),
      p(
        'Their name, role and email address on the page come from the staff list, so there is nothing to type twice.',
      ),
      h('The rest of the Ministries page'),
      p(
        'The Sunday timeline, the questions parents ask and Get involved are ordinary sections of the page. Change them in `Live preview`.',
      ),
      see('staff', 'edit-a-page'),
    ],
  },

  // ── Church details ─────────────────────────────────────────────────────────
  {
    slug: 'service-times',
    category: 'Church details',
    title: 'Change the service time',
    icon: 'clock',
    lead: 'Change it once and every page follows. The address, phone and office hours work the same way.',
    diy: 'self',
    checked: CHECKED,
    body: [
      where(DETAILS, { doc: 'siteSettings', field: 'serviceTime' }),
      steps(
        'Open `Church details and menus` in the menu. It opens at the `Service time`.',
        'Type it the way it should read: "Sundays at 10:45 am".',
        "While you are there, check `Street address`, `Office hours` and `Pastors' office hours`.",
        'Press `Publish`.',
      ),
      p(
        'The email address and the phone number are on the tab beside it, `Name and contact`. From a phone, `Change the service time or phone` in `Quick update` is quicker.',
      ),
      note(
        'caution',
        'Only for a change that lasts.',
        'For one Sunday that is different, [put up a banner](guide:this-week-change) instead.',
      ),
      h('If Sunday school or fellowship time changes'),
      p(
        'Those two times (9:30 and 10:15 am) are typed on the pages themselves, so they have to be changed in each place:',
      ),
      table(
        ['Open', 'Look for'],
        ['The home page', 'What to Expect'],
        ['Plan a visit', 'How the morning runs'],
        ['The Ministries page', 'A Sunday for every age'],
        ['`Ministries`, then Adult and Youth', 'The time in the text'],
      ),
      see('sunday-times-section', 'placeholders', 'this-week-change'),
    ],
  },
  {
    slug: 'sunday-times-section',
    category: 'Church details',
    title: 'The brown section with the Sunday times',
    icon: 'clock',
    lead: 'It is on the home page, Plan a visit and Contact, and each page has its own.',
    diy: 'self',
    checked: CHECKED,
    body: [
      p('It is called `Sunday times and location` in the list of sections.'),
      steps(
        'Open the page and click its `Sunday times and location` section.',
        'Change a row: a `Small label`, a `Big line` (the time) and a line of `Text`.',
        'Press `Publish`.',
      ),
      table(
        ['Box', 'What it does'],
        ['`Introduction`', 'A sentence or two above the times.'],
        ['`Notes`', 'Up to three short lines, like the nursery or communion.'],
        ['`Photos`', "One or two. Leave it empty and one of the church's photos is used."],
        ['`Button (optional)`', 'Leave it empty and it shows the directions button.'],
      ),
      note(
        'positive',
        'The main service is drawn largest by itself.',
        'It is the row whose time matches the `Service time` in the church details, so it moves when that changes.',
      ),
      see('service-times', 'edit-a-page'),
    ],
  },
  {
    slug: 'placeholders',
    category: 'Church details',
    title: 'Words the site fills in',
    icon: 'text',
    lead: 'Type {time} in any text and visitors see the real service time.',
    diy: 'self',
    checked: CHECKED,
    body: [
      p(
        'A word in curly brackets is a **placeholder**. The website swaps it for what is in `Church details and menus`, so a time or a phone number is kept in one place. In `Live preview` you see the real words.',
      ),
      table(
        ['Type this', 'Visitors see'],
        ['**{service time}**', 'Sundays at 10:45 am'],
        ['**{time}**', '10:45 am'],
        ['**{service length}**', 'About an hour'],
        ['**{address}**', '309 East Adams Street'],
        ['**{short address}**', '309 East Adams'],
        ['**{city}**', 'Muncie, IN 47305'],
        ['**{phone}**', 'The church phone number'],
        ['**{email}**', 'The church email address'],
      ),
      trouble(
        'The website shows a word in curly brackets',
        p(
          'Either it has a typing mistake, or its box in `Church details and menus` is empty. Type it exactly as it is in the table, brackets and all, or fill in the box. Then publish.',
        ),
      ),
      p('Links have placeholders of their own: see [Where links go](guide:church-links).'),
      see('service-times', 'church-links'),
    ],
  },
  {
    slug: 'church-links',
    category: 'Church details',
    title: 'Where the Give button and other links go',
    icon: 'link',
    lead: 'Online giving, the forms, sermons and the calendar each have one box.',
    diy: 'self',
    checked: CHECKED,
    body: [
      h('Changing where a link goes'),
      where(['Church details and menus', 'Church systems'], {
        doc: 'siteSettings',
        field: 'givingUrl',
      }),
      steps(
        'Open `Church details and menus`, then the `Church systems` tab.',
        'Paste the new address into its box, like `Online giving`.',
        'Press `Publish`.',
        'When the website is up to date, click the link there to check it.',
      ),
      p('Every link that uses that box goes to the new address. You do not hunt for them.'),
      h('Link to one of these yourself'),
      steps(
        'Select the words in the text and press the link button in the toolbar.',
        'In its `Web address` box, type the placeholder from this table and nothing else.',
      ),
      table(
        ['Type this', 'It goes to the box called'],
        ['`{giving}`', '`Online giving`'],
        ['`{connect}`', '`Connection card`'],
        ['`{contact-form}`', '`Contact form (Notify us)`'],
        ['`{sermons}`', '`Sermon recordings`'],
        ['`{wednesday}`', '`Wednesday page`'],
        ['`{calendar}`', '`Events calendar`'],
        ['`{prayer}`', '`Prayer list`'],
        ['`{app}`', '`Church app`'],
        ['`{wedding-enquiry}`', '`Wedding inquiry form`'],
        ['`{wedding-booking}`', '`Building booking form`'],
      ),
      more(
        'What happens when a box is empty',
        list(
          '`Online giving`: the link goes to the Give page.',
          '`Wedding inquiry form` and `Building booking form`: it emails the wedding office.',
          '`Wednesday page` and `Contact form (Notify us)`: the words stay but the link goes.',
          '`Sermon recordings`: it goes to the `Live stream address`, the past services on YouTube.',
          'Any other: it goes to the Contact page.',
        ),
      ),
      more(
        'Old posts still say Church Center',
        p(
          'Some blog posts from before the move to Church Trac name it in the sentence. Their links go to the right place. The words are only worth changing if someone asks.',
        ),
      ),
      see('church-trac-forms', 'placeholders', 'menus'),
    ],
  },
  {
    slug: 'menus',
    category: 'Church details',
    title: 'Change the top menu or the footer',
    icon: 'menu',
    lead: 'A new page usually belongs in a dropdown: Our Church or News.',
    diy: 'self',
    checked: CHECKED,
    body: [
      where(['Church details and menus', 'Menus'], { doc: 'siteSettings', field: 'navItems' }),
      h('Add a page to a dropdown'),
      steps(
        'Open `Church details and menus`, then the `Menus` tab.',
        'Under `Top menu`, click Our Church or News.',
        'Under `Links in the dropdown`, add a link.',
        'Type the `Words` people will see, and the `Address`: the end of the page’s web address with a slash in front, like /history.',
        'Press `Publish`.',
      ),
      h('Rename, move or remove'),
      p(
        'Click a row to change its words. Drag it by its dots to move it. The three dots at its end have `Remove`. The phone menu is the same list.',
      ),
      note(
        'caution',
        'Keep the top row to six.',
        'That is what fits on one line on a laptop, and it has six now. To add one, take one out or use a dropdown.',
      ),
      h('The footer'),
      p(
        'The links at the bottom of every page are on the `Social media and footer` tab, in `Footer link columns`. For a page you made, there is a quicker way: turn on `Show in the footer` on its `Footer and archive` tab.',
      ),
      see('page-templates', 'church-links'),
    ],
  },
  {
    slug: 'church-trac-content',
    category: 'Church details',
    title: 'What comes from Church Trac',
    icon: 'event',
    lead: 'The calendar and the two ministry newsletters are written there, not here.',
    diy: 'self',
    body: [
      table(
        ['On the website', 'Change it in Church Trac'],
        ["What's On, and the events on the home page", 'The calendar.'],
        ["The Kid's Corner", 'Its own page there.'],
        ["The Moose's Message", 'Its own page there.'],
        [
          'Forms, like the connection card',
          'The form. To put one on a page, see [Put a Church Trac form on a page](guide:church-trac-forms).',
        ],
      ),
      note(
        'primary',
        'Changes show by the next morning.',
        'The website copies in what is there every morning. It also does so whenever anyone publishes something here.',
      ),
      see('church-trac-forms', 'home-page'),
    ],
  },
  {
    slug: 'church-trac-forms',
    category: 'Church details',
    title: 'Put a Church Trac form on a page',
    icon: 'form',
    lead: 'Visitors fill it in without leaving the website.',
    diy: 'mixed',
    body: [
      h('Already in the list? Put it on a page'),
      steps(
        'Open the page and click `Add a section`.',
        'Search for **form** and pick `Church Trac form`.',
        'Type a `Heading`, and pick the form under `Form`.',
        'Press `Publish`.',
      ),
      h('Add a new form to the list'),
      where(['Church Trac forms'], { pane: 'churchTracForm' }),
      steps(
        'Copy its code from Church Trac. The steps are just below.',
        'Open `Church Trac forms` and press `New form`.',
        'Type a `Form name`, like "Connection card".',
        'Paste the code into `Embed code from Church Trac`.',
        'Pick a `Form size` and press `Publish`.',
      ),
      more(
        'Copy the code from Church Trac',
        steps(
          "In Church Trac, open `Church Connect`, then `Cards`, and click the form's card.",
          'Choose the `Form` tab. In `Form/Giving Embed Domain`, type **www.fbcmuncie.org** and save. Until you do, the code is not shown.',
          'Copy the code under `Embed Form`.',
          'Check `Notify User` too: it is who gets an email when someone fills the form in. If it is empty, nobody is told.',
        ),
        p('For online giving, the code is under `Connect Setup`, then `Online Giving`.'),
      ),
      p('Change a form here and every page that shows it changes with it.'),
      trouble(
        'The form is cut off, or has its own scroll bar',
        p(
          'Open it under `Church Trac forms`, change its `Form size` to the next one up and publish.',
        ),
      ),
      trouble(
        'The code box turns red',
        p(
          `It is usually the wrong code. Copy the one under \`Embed Form\`, which starts with **<iframe**. Only Church Trac forms can go in this box. Still red? Ask ${ASK}.`,
        ),
      ),
      see('church-trac-content', 'church-links'),
    ],
  },
];
