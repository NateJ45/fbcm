// Safe to edit by hand. Guides: The blog and photos. How to write one: docs/agent/studio-guides.md.
import { h, list, more, note, p, see, shot, steps, trouble, where } from '../blocks.ts';
import { CHECKED, type Guide } from '../types.ts';

export const blogGuides: Guide[] = [
  {
    slug: 'blog-post',
    category: 'The blog and photos',
    title: 'Write a blog post',
    icon: 'post',
    lead: 'A new post goes at the top of the Blog page by itself.',
    diy: 'self',
    checked: CHECKED,
    body: [
      note(
        'tip',
        'A few lines with no picture?',
        'Use `Write a short news post` in `Quick update`. It fills in the address, the date and the category for you.',
      ),
      where(['Blog', 'New post'], { create: 'journalEntry' }),
      steps(
        'Open `Blog` and press `New post`.',
        'Type the `Title`, then write in `The post` below it.',
        'Beside them, under `Web address`, click `Generate`.',
        'Add a `Cover picture` and say what it shows in `Describe the picture`.',
        'Write a `Short summary`: one or two sentences, shown under the title on the Blog page.',
        'Under `Categories`, click `Add item` and choose one.',
        'Type who wrote it in `Author`. Leave it empty for no name.',
        'Press `Publish`.',
      ),
      shot('new-post-form'),
      more(
        'What you can put in a post',
        p(
          'The toolbar above the words has headings, lists, quotes and links. Its plus button adds a `Photo`, a `Photo gallery`, a `Pull quote`, a `Tip box` or a `Video`.',
        ),
      ),
      more(
        'The date, tags and new categories',
        list(
          '`Date` starts as today. A later date does not hold the post back: it goes on the website when you publish.',
          '`Tags` are short labels like "Advent". Press Enter after each.',
          'Every category has a page of its own on the website, so use the ones that are there where you can. New ones are made from the `Categories` link above the list of posts.',
        ),
      ),
      h('The web address'),
      p(
        'Click `Generate` once, while the post (or page, or person) is new. After it is published, leave it alone: people and Google have the old one. If you must change it, the old address [keeps working](guide:old-web-addresses).',
      ),
      h('See it first'),
      p(
        'Give it a web address, then open `Live preview` and pick the post. To show someone else, [share a preview](guide:share-a-preview).',
      ),
      see('sermon-preview', 'photos', 'take-it-down'),
    ],
  },
  {
    slug: 'photos',
    category: 'The blog and photos',
    title: 'Add or change a photo',
    icon: 'image',
    lead: 'Put the photo in, then write the one sentence that says what it shows.',
    diy: 'self',
    checked: CHECKED,
    body: [
      steps(
        'Open the page, post or person, and find the photo box.',
        'For an empty box, drag a photo onto it or click `Upload`. Click `Select` to use one the church already has.',
        'To change a photo, use the three dots on it. The same choices are there.',
        'Say what is in it, in the box under the photo.',
        'Press `Publish`.',
      ),
      note(
        'critical',
        'Photos of children need a consent form first.',
        "Before a photo that shows a child goes on the website, check that the church office has a signed form for that child. Never add a child's name.",
      ),
      h('Why every photo needs a description'),
      p(
        'It is read aloud to people who cannot see the photo, and Google reads it too. Say what is happening: "The choir singing at the Christmas Eve service", not "IMG_4471". Web designers call it **alt text**.',
      ),
      p('Staff photos have no such box. The name printed beside the photo does that job.'),
      note(
        'positive',
        'Upload the biggest one you have.',
        'The website makes every size it needs. A photo you shrank first only looks worse.',
      ),
      trouble(
        'The website cuts off part of my photo',
        p(
          'Point at the photo in its box and click `Crop image`. Move the circle onto the part that must always show, like a face, and publish.',
        ),
      ),
      see('find-a-photo', 'post-a-photo'),
    ],
  },
  {
    slug: 'find-a-photo',
    category: 'The blog and photos',
    title: 'Find a photo the church already has',
    icon: 'search',
    lead: 'Every photo ever uploaded is kept, with labels to narrow them down.',
    diy: 'self',
    checked: CHECKED,
    body: [
      where(['Photos and files'], { tool: 'media' }),
      steps(
        'Open `Photos and files` in the menu.',
        "Click a label under `Tags`, like **Worship**, **Historic** or **Building exterior**. Or type part of the file's name in the search box.",
        'Click a photo to see it larger, with its details.',
      ),
      p(
        'To put one on a page, start from the page: click `Select` on the photo box and the same library opens.',
      ),
      see('photos', 'post-a-photo'),
    ],
  },
  {
    slug: 'post-a-photo',
    category: 'The blog and photos',
    title: 'Post a photo from your phone',
    icon: 'image',
    lead: 'From the camera to a gallery on a page, or a new blog post.',
    diy: 'self',
    checked: CHECKED,
    body: [
      where(['Quick update', 'Post a photo'], { tool: 'quick-update' }),
      steps(
        'Open `Quick update` on your phone and tap `Post a photo`.',
        'Tap `Take a photo`, or `Choose from your photos`.',
        'Say what is in it: "Children decorating pumpkins in Fellowship Hall".',
        'Under `Where should it go?`, pick a gallery on one of the pages, or a new blog post.',
        'Tap `Save as a draft`, then `Open it to check and publish`.',
        'Look it over and press `Publish`.',
      ),
      note(
        'critical',
        "Children need a parent's permission first.",
        "Only post a photo of a child when the church has permission on file, and never add a child's name.",
      ),
      see('photos', 'quick-update'),
    ],
  },
];
