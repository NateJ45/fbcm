// Takes the sermon podcast MP3s out of a dataset export (2027-01-01).
// PURE: strings in, strings out. scripts/strip-podcast-audio.mjs does the files.
//
// An export writes each file field as `_sanityAsset: "file@file://./files/<hash>.mp3"`.
// For an episode's recording that becomes a plain WEAK reference to the same
// asset: a restore into the dataset it came from finds the recording still
// there, and a restore anywhere else imports with the recording missing.

const MARK = /^file@file:\/\/\.\/files\/([0-9a-f]+)-mp3\.bin$/;

/** @returns {{ text: string, files: string[] }} the new data.ndjson and the files to delete. */
export function stripPodcastAudio(ndjson) {
  const hashes = new Set();
  const lines = ndjson.split('\n').map((line) => {
    if (!line.includes('"podcastEpisode"')) return line;
    const doc = JSON.parse(line);
    const mark = doc._type === 'podcastEpisode' && doc.audio?._sanityAsset;
    if (!mark) return line;
    const hash = mark.match(MARK)?.[1];
    // A CLI that names files differently must not pass as "nothing to leave out".
    if (!hash) throw new Error(`unrecognised audio file in the export: ${mark}`);
    const { _sanityAsset, ...rest } = doc.audio;
    doc.audio = { ...rest, asset: { _type: 'reference', _ref: `file-${hash}-mp3`, _weak: true } };
    hashes.add(hash);
    return JSON.stringify(doc);
  });
  const text = lines.join('\n');
  // A recording some other document also links to stays in the backup.
  const files = [...hashes]
    .filter((h) => !text.includes(`./files/${h}-mp3.bin`))
    .map((h) => `${h}-mp3.bin`);
  return { text, files };
}
