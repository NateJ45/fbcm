// scaffold-file: journal
// Podcast episode: one Sunday's sermon recording. Publishing one adds it to
// /podcast.xml (src/lib/podcast.ts) and puts a player on its sermon preview.
//
// The title, date, preacher and passage come from the sermon preview. The
// boxes here are only for when they should differ, or there is no preview
// (CLAUDE.md rule 15).
import { MicrophoneIcon } from '@sanity/icons/Microphone';
import { defineField, defineType } from 'sanity';

const SERMON_PREVIEWS =
  'count(categories[@->slug.current == "sermon-preview" || @->title match "Sermon Preview*"]) > 0';

type Parent = { sermon?: { _ref?: string } } | undefined;
const neededAlone = (what: string) => (value: unknown, context: { document?: unknown }) =>
  value || (context.document as Parent)?.sermon?._ref
    ? true
    : `Pick the sermon preview above, or fill in ${what}.`;

export const podcastEpisode = defineType({
  name: 'podcastEpisode',
  title: 'Podcast episode',
  type: 'document',
  icon: MicrophoneIcon,
  groups: [
    { name: 'episode', title: 'The episode', default: true },
    { name: 'change', title: 'Change the details' },
  ],
  fields: [
    defineField({
      name: 'sermon',
      title: 'Sermon preview',
      type: 'reference',
      to: [{ type: 'journalEntry' }],
      options: { filter: SERMON_PREVIEWS, disableNew: true },
      description:
        "Pick that Sunday's sermon preview. The title, date, preacher and Bible passage come from it, and the player shows on it.",
      group: 'episode',
    }),
    defineField({
      name: 'audio',
      title: 'Recording (MP3)',
      type: 'file',
      options: { accept: 'audio/mpeg,.mp3' },
      description: 'The sermon as an MP3. Its length and size are worked out for you.',
      group: 'episode',
      validation: (r) =>
        r.custom((value) => {
          const ref = (value as { asset?: { _ref?: string } } | undefined)?.asset?._ref;
          if (!ref) return 'Add the recording.';
          return ref.endsWith('-mp3') || 'This needs to be an MP3 file.';
        }),
    }),
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      description: "Leave blank to use the sermon preview's title.",
      group: 'change',
      validation: (r) => r.custom(neededAlone('the title')),
    }),
    defineField({
      name: 'date',
      title: 'Date and time',
      type: 'datetime',
      description: "Leave blank to use the sermon preview's Sunday.",
      group: 'change',
      validation: (r) => r.custom(neededAlone('the date')),
    }),
    defineField({
      name: 'preacher',
      title: 'Preacher',
      type: 'string',
      description: "Leave blank to use the sermon preview's author.",
      group: 'change',
    }),
    defineField({
      name: 'scripture',
      title: 'Bible passage',
      type: 'string',
      description: 'Leave blank to use the passage in the sermon preview, like "John 14:8-17".',
      group: 'change',
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
      rows: 6,
      description:
        "What podcast apps show under the title. Leave blank to use the sermon preview's short summary.",
      group: 'change',
    }),
    defineField({
      name: 'guid',
      title: 'Episode ID from the old podcast',
      type: 'string',
      description:
        'Podcast apps know an old episode by this, so it must not change. New episodes do not need one.',
      group: 'change',
      readOnly: true,
      hidden: ({ value }) => !value,
    }),
  ],
  orderings: [
    { title: 'Newest first', name: 'newest', by: [{ field: '_createdAt', direction: 'desc' }] },
  ],
  preview: {
    select: {
      title: 'title',
      sermonTitle: 'sermon.title',
      preacher: 'preacher',
      author: 'sermon.author',
      file: 'audio.asset._ref',
    },
    prepare: ({ title, sermonTitle, preacher, author, file }) => ({
      title: title || sermonTitle || 'Podcast episode',
      subtitle: file ? preacher || author || '' : 'Add the recording',
      media: undefined,
    }),
  },
});
