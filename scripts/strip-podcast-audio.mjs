// Usage: node scripts/strip-podcast-audio.mjs <export.tar.gz>
//
// Rewrites a full dataset export in place without the sermon podcast MP3s
// (sanity-backup.yml). The original is replaced only when every step worked, so
// a failure leaves the complete export to be uploaded as it was.
import { execFileSync } from 'node:child_process';
import {
  existsSync,
  mkdtempSync,
  readFileSync,
  readdirSync,
  renameSync,
  rmSync,
  statSync,
  writeFileSync,
} from 'node:fs';
import { basename, dirname, join, resolve } from 'node:path';
import { stripPodcastAudio } from './lib/podcast-backup.mjs';

const input = resolve(process.argv[2] ?? '');
if (!process.argv[2] || !existsSync(input)) {
  console.error('strip-podcast-audio: pass the export tarball.');
  process.exit(1);
}

// tar gets bare names with a cwd: a Windows drive letter reads as a remote host.
const here = dirname(input);
const work = mkdtempSync(join(here, '.strip-'));
try {
  execFileSync('tar', ['-xzf', join('..', basename(input))], { cwd: work });
  const [top, ...others] = readdirSync(work);
  if (!top || others.length) throw new Error('expected one folder inside the export');
  const data = join(work, top, 'data.ndjson');
  const { text, files } = stripPodcastAudio(readFileSync(data, 'utf8'));
  if (!files.length) {
    console.log('strip-podcast-audio: no podcast recordings in this export.');
  } else {
    writeFileSync(data, text);
    for (const name of files) rmSync(join(work, top, 'files', name));
    const before = statSync(input).size;
    execFileSync('tar', ['-czf', 'out.tar.gz', top], { cwd: work });
    renameSync(join(work, 'out.tar.gz'), input);
    const mb = (n) => Math.round(n / 1e6);
    console.log(
      `strip-podcast-audio: left out ${files.length} recordings, ${mb(before)} MB to ${mb(statSync(input).size)} MB.`,
    );
  }
} finally {
  rmSync(work, { recursive: true, force: true });
}
