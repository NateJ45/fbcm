// scaffold-file: journal
// Safe to edit by hand
// How long an MP3 plays, worked out from the file itself (CLAUDE.md rule 15:
// nobody types a length). Only the first few kilobytes are needed: the first
// audio frame gives the bitrate, and a variable-bitrate file says how many
// frames it holds in a "Xing"/"Info" header inside that frame.
//
// PURE. A file this cannot read gives null, and the caller leaves the length out.

const RATES: Record<number, number[]> = {
  3: [44100, 48000, 32000], // MPEG 1
  2: [22050, 24000, 16000], // MPEG 2
  0: [11025, 12000, 8000], // MPEG 2.5
};
const KBPS_V1 = [0, 32, 40, 48, 56, 64, 80, 96, 112, 128, 160, 192, 224, 256, 320];
const KBPS_V2 = [0, 8, 16, 24, 32, 40, 48, 56, 64, 80, 96, 112, 128, 144, 160];

/** Bytes taken by an ID3v2 tag at the start of the file (0 for none). */
export function id3Size(b: Uint8Array): number {
  if (b.length < 10 || b[0] !== 0x49 || b[1] !== 0x44 || b[2] !== 0x33) return 0;
  const size = (b[6] << 21) | (b[7] << 14) | (b[8] << 7) | b[9];
  return 10 + size + (b[5] & 0x10 ? 10 : 0);
}

interface Frame {
  kbps: number;
  rate: number;
  samples: number;
  /** Bytes from the frame's start to its Xing/Info header. */
  xingAt: number;
  length: number;
}

function frameAt(b: Uint8Array, i: number): Frame | null {
  if (i + 4 > b.length || b[i] !== 0xff || (b[i + 1] & 0xe0) !== 0xe0) return null;
  const version = (b[i + 1] >> 3) & 3;
  const layer = (b[i + 1] >> 1) & 3;
  const rate = RATES[version]?.[(b[i + 2] >> 2) & 3];
  const kbps = (version === 3 ? KBPS_V1 : KBPS_V2)[b[i + 2] >> 4];
  if (layer !== 1 || !rate || !kbps) return null; // layer III only
  const mono = b[i + 3] >> 6 === 3;
  const samples = version === 3 ? 1152 : 576;
  return {
    kbps,
    rate,
    samples,
    xingAt: 4 + (version === 3 ? (mono ? 17 : 32) : mono ? 9 : 17),
    length: Math.floor(((samples / 8) * kbps * 1000) / rate) + ((b[i + 2] >> 1) & 1),
  };
}

/**
 * Seconds of audio. `audio` is the start of the file AFTER any ID3 tag, and
 * `audioBytes` is the size of the file without that tag.
 */
export function mp3Seconds(audio: Uint8Array, audioBytes: number): number | null {
  for (let i = 0; i < audio.length - 4; i++) {
    const f = frameAt(audio, i);
    if (!f) continue;
    // A stray 0xFF in padding can look like a frame: the next one must follow
    // where this one says it ends, when that is inside what was read.
    const next = i + f.length;
    if (next + 4 <= audio.length && !frameAt(audio, next)) continue;
    const x = i + f.xingAt;
    const tag = String.fromCharCode(...audio.slice(x, x + 4));
    if ((tag === 'Xing' || tag === 'Info') && x + 12 <= audio.length && audio[x + 7] & 1) {
      const frames = new DataView(audio.buffer, audio.byteOffset + x + 8, 4).getUint32(0);
      if (frames > 0) return Math.round((frames * f.samples) / f.rate);
    }
    return Math.round(((audioBytes - i) * 8) / (f.kbps * 1000)) || null;
  }
  return null;
}

/** 2712 as "45:12", 3723 as "1:02:03": the form podcast apps and people both read. */
export function clock(seconds: number): string {
  const s = Math.round(seconds);
  const h = Math.floor(s / 3600);
  const mm = String(Math.floor((s % 3600) / 60));
  const ss = String(s % 60).padStart(2, '0');
  return h ? `${h}:${mm.padStart(2, '0')}:${ss}` : `${mm}:${ss}`;
}

/**
 * The length of an MP3 at a web address, reading two small pieces of it. Null
 * when it cannot be read: a missing length must never stop a build.
 */
export async function remoteMp3Seconds(url: string, size: number): Promise<number | null> {
  const piece = async (from: number, to: number) => {
    const res = await fetch(url, {
      headers: { Range: `bytes=${from}-${to}` },
      signal: AbortSignal.timeout(10_000),
    });
    // 206 only: a server that ignores Range would send the whole sermon.
    if (res.status !== 206) {
      await res.body?.cancel();
      return null;
    }
    return new Uint8Array(await res.arrayBuffer());
  };
  try {
    const head = await piece(0, 9);
    if (!head) return null;
    const skip = id3Size(head);
    const audio = await piece(skip, skip + 8191);
    return audio ? mp3Seconds(audio, size - skip) : null;
  } catch {
    return null;
  }
}
