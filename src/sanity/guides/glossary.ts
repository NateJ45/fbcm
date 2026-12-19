// Safe to edit by hand. How to write an entry: docs/agent/studio-guides.md, "The glossary".
// The words every site shares (draft, publish, section and the like) come with the shared Studio.

import type { GlossaryEntry } from '../../lib/guide-glossary.ts';

/** This site's own words. An entry with the same `word` as a shared one replaces what it gives. */
export const GLOSSARY: GlossaryEntry[] = [
  {
    word: 'Studio',
    means:
      'The private place where the church website is edited. Visitors never see it, and you sign in to use it.',
    guide: 'start-here',
  },
  {
    word: 'Hymn board',
    means:
      'The panel on Home that shows what is ready for this coming Sunday. A row with a gold window is done.',
    guide: 'sunday-checklist',
  },
  {
    word: 'Quick update',
    means:
      'A screen of short jobs made for a phone, like a sermon preview or a banner. It puts them on the website for you.',
    guide: 'quick-update',
  },
  {
    word: 'Needs you',
    means:
      'A list on Home of changes nobody has published yet, and small things on the website worth fixing.',
    guide: 'needs-you',
  },
  {
    word: 'Banner',
    means:
      'One short line across the top of every page, for news everyone should see. It can take itself down after a day you pick.',
    also: ['banner message'],
    guide: 'announcement',
  },
  {
    word: 'Sermon preview',
    means:
      "A short blog post about the coming Sunday's sermon. The home page takes the title and the preacher from it.",
    guide: 'sermon-preview',
  },
  {
    word: 'The Visitor',
    means: "The church's monthly newsletter. Each issue is a PDF on The Visitor page.",
    also: ["this month's Visitor"],
    guide: 'visitor-newsletter',
  },
  {
    word: "The Kid's Corner",
    means:
      "The children's ministry newsletter. It is written in Church Trac, and the website copies it in.",
    also: ["Kid's Corner"],
    guide: 'church-trac-content',
  },
  {
    word: "The Moose's Message",
    means:
      'The youth ministry newsletter. It is written in Church Trac, and the website copies it in.',
    also: ["Moose's Message"],
    guide: 'church-trac-content',
  },
  {
    word: 'Church Trac',
    means:
      'The separate service where the church keeps its calendar, its forms and its records. The website shows some of what is in it.',
    also: ['ChurchTrac'],
    guide: 'church-trac-content',
  },
  {
    word: 'Church Connect',
    means:
      'The part of Church Trac that visitors can see. The forms for the website are made there.',
    guide: 'church-trac-forms',
  },
  {
    word: 'Church Center',
    means:
      'The service the church used before Church Trac. A few old blog posts still name it, and their links go to the right place.',
    guide: 'church-links',
  },
  {
    word: 'Embed code',
    means:
      'A few lines copied from another website that make its form show on our page. You paste it in and never need to read it.',
    guide: 'church-trac-forms',
  },
  {
    word: 'Connection card',
    means: 'The form a visitor fills in to say hello or ask to hear from the church.',
    guide: 'church-trac-forms',
  },
  {
    word: 'Placeholder',
    means:
      'A word in curly brackets, like {time}. The website swaps it for the real service time, phone number or link.',
    also: ['curly brackets'],
    guide: 'placeholders',
  },
  {
    word: 'Watchword',
    means: "The church's own chosen Bible verse. It opens the Who We Are page.",
    guide: 'who-we-are#The watchword',
  },
  {
    word: 'Pledge',
    means: 'The words the whole church says together when a new member joins.',
    guide: 'who-we-are#The pledge',
  },
  {
    word: 'Church Coordination Team',
    means:
      'The members who lead an area of church life, like the treasurer or the youth coordinator. They are a group on the Staff page.',
    also: ['Coordination Team'],
    guide: 'staff',
  },
  {
    word: 'Category',
    means:
      'A group of blog posts about one kind of thing, like Sermon Preview. Each one has its own page on the website.',
    guide: 'blog-post',
  },
  {
    word: 'Tag',
    means:
      'A short label, like "Advent" on a blog post or "Worship" on a photo, that helps people find it later.',
    guide: 'find-a-photo',
  },
  {
    word: 'Replay',
    means:
      "The recording of a service, for people to watch afterward. The website finds last Sunday's on YouTube.",
    guide: 'livestream',
  },
  {
    word: 'Consent form',
    means:
      "A paper a parent signs to say their child's photo may be used. The church office keeps them.",
    guide: 'photos',
  },
  {
    word: 'Footer',
    means: 'The strip at the bottom of every page, with the address, the office hours and links.',
    guide: 'menus#The footer',
  },
  // Shared words, said for this site and pointed at its own guides.
  {
    word: 'Alt text',
    means:
      'A sentence that says what a photo shows, for people who cannot see it. A screen reader reads it aloud.',
    guide: 'photos',
  },
  {
    word: 'Hotspot',
    means:
      'The spot you mark on a photo as the part that matters, usually a face, so it stays in view when the photo is cropped.',
    guide: 'photos',
  },
  {
    word: 'Redirect',
    means:
      'An old web address that sends people on to the right page, so a printed or saved link still works.',
    guide: 'old-web-addresses',
  },
  {
    word: 'Web address',
    means: 'The end of a page\'s address, like "visit" in fbcmuncie.org/visit.',
    guide: 'old-web-addresses',
  },
  {
    word: 'Checkup',
    means:
      'A list of small things on the website worth fixing, like a link to a page that is gone.',
    guide: 'needs-you',
  },
];

/** Shared words this Studio has no use for, by `word`. */
export const GLOSSARY_LEAVE_OUT: string[] = [
  'Banner message',
  'Hero',
  'Popup',
  'Short link',
  'Slug',
];
