// scaffold-file: journal
// Safe to edit by hand
// The website's sermon player, for listening to a recording before publishing.
// The look is the website's own (src/styles/sermon-player.css and
// src/lib/sermon-player-art.ts); the colors it reads are set in podcast.css.
import { useRef, useState } from 'react';
import { clock } from '../../../lib/mp3-duration';
import {
  BACK_ICON,
  DOOR_ICON,
  FORWARD_ICON,
  SKIP_BACK,
  SKIP_FORWARD,
  SPEEDS,
} from '../../../lib/sermon-player-art';

/** Give it key={src}, so a replaced recording starts a fresh player. */
export function Player({ src, seconds }: { src: string; seconds: number | null }) {
  const audio = useRef<HTMLAudioElement>(null);
  const wanted = useRef<number | null>(null);
  const [playing, setPlaying] = useState(false);
  const [at, setAt] = useState(0);
  const [loaded, setLoaded] = useState(0);
  const [speed, setSpeed] = useState(1);
  const [failed, setFailed] = useState(false);
  const length = loaded || seconds || 0;

  const seek = (to: number) => {
    const a = audio.current;
    if (!a) return;
    const t = Math.max(0, length ? Math.min(to, length) : to);
    setAt(t);
    // Nothing is downloaded until asked for, so a jump made before then waits.
    if (a.readyState > 0) a.currentTime = t;
    else wanted.current = t;
  };
  const toggle = () => {
    const a = audio.current;
    if (!a) return;
    if (playing) return a.pause();
    setFailed(false);
    // After a failure only a fresh load can play again; it starts where it stopped.
    if (a.error) {
      wanted.current = at;
      a.load();
    }
    a.play().catch((err: Error) => {
      // AbortError: Pause was pressed before it began. Not a fault.
      if (err.name !== 'AbortError') fail();
    });
  };
  // The browser does not call a recording that failed "paused", so say so here.
  const fail = () => {
    setPlaying(false);
    setFailed(true);
  };

  return (
    <div className="sp-box">
      <audio
        ref={audio}
        src={src}
        preload="none"
        onPlay={() => {
          setPlaying(true);
          setFailed(false);
        }}
        onPause={() => setPlaying(false)}
        onTimeUpdate={(e) => setAt(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => {
          const a = e.currentTarget;
          if (Number.isFinite(a.duration)) setLoaded(a.duration);
          if (wanted.current !== null) a.currentTime = wanted.current;
          wanted.current = null;
          a.playbackRate = speed;
        }}
        onError={fail}
      />
      <div className="sp">
        <button
          type="button"
          className={playing ? 'sp-play is-playing' : 'sp-play'}
          aria-label={playing ? 'Pause' : 'Play'}
          onClick={toggle}
          dangerouslySetInnerHTML={{ __html: DOOR_ICON }}
        />
        <div className="sp-track">
          <input
            className="sp-range"
            type="range"
            min={0}
            max={length || 1}
            step={1}
            value={Math.round(at)}
            disabled={!length}
            aria-label="Where you are in the recording"
            aria-valuetext={`${clock(at)} of ${clock(length)}`}
            style={{ '--sp-at': `${length ? (at / length) * 100 : 0}%` } as React.CSSProperties}
            onChange={(e) => seek(Number(e.target.value))}
          />
          <span>{clock(at)}</span>
          <span>{length ? clock(length) : ''}</span>
        </div>
        <div className="sp-controls">
          <button
            type="button"
            className="sp-skip"
            aria-label={`Back ${SKIP_BACK} seconds`}
            onClick={() => seek(at - SKIP_BACK)}
            dangerouslySetInnerHTML={{ __html: BACK_ICON }}
          />
          <button
            type="button"
            className="sp-skip"
            aria-label={`Forward ${SKIP_FORWARD} seconds`}
            onClick={() => seek(at + SKIP_FORWARD)}
            dangerouslySetInnerHTML={{ __html: FORWARD_ICON }}
          />
          <label className="sp-speed">
            <select
              aria-label="Speed"
              value={speed}
              onChange={(e) => {
                const v = Number(e.target.value);
                setSpeed(v);
                if (audio.current) audio.current.playbackRate = v;
              }}
            >
              {SPEEDS.map((s) => (
                <option key={s} value={s}>
                  {s}×
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>
      {failed ? (
        <p className="sp-note" role="alert">
          The recording would not play just now. Check your connection and try again.
        </p>
      ) : null}
    </div>
  );
}
