// scaffold-file: journal
// Safe to edit by hand
// How long each recording plays. Nothing stores it (CLAUDE.md rule 15): it is
// read from the file with two tiny requests, at most four files at a time, and
// remembered by asset id until the Studio is reloaded.
import { useEffect, useState } from 'react';
import { remoteMp3Seconds } from '../../../lib/mp3-duration';

const known = new Map<string, number>();
const pending = new Map<string, Promise<number | null>>();
const queue: (() => void)[] = [];
let running = 0;
const AT_ONCE = 4;

function next() {
  while (running < AT_ONCE && queue.length) {
    running += 1;
    queue.shift()?.();
  }
}

function read(id: string, url: string, size: number): Promise<number | null> {
  const already = pending.get(id);
  if (already) return already;
  const job = new Promise<number | null>((resolve) => {
    queue.push(() => {
      void remoteMp3Seconds(url, size).then((seconds) => {
        running -= 1;
        if (seconds) known.set(id, seconds);
        pending.delete(id);
        resolve(seconds);
        next();
      });
    });
  });
  pending.set(id, job);
  next();
  return job;
}

/** Seconds of the recording, or null until (or unless) it is known. */
export function useSeconds(
  assetId: string | null | undefined,
  url: string | null | undefined,
  size: number | null | undefined,
  wanted = true,
): number | null {
  const [, draw] = useState(0);
  useEffect(() => {
    if (!wanted || !assetId || !url || !size || known.has(assetId)) return;
    let live = true;
    void read(assetId, url, size).then(() => live && draw((n) => n + 1));
    return () => {
      live = false;
    };
  }, [assetId, url, size, wanted]);
  return (assetId && known.get(assetId)) || null;
}
