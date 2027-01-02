// scaffold-file: journal
// Safe to edit by hand
// =============================================================================
// The podcast episode form: check a recording, then publish it
// =============================================================================
// Left: the recording (player and the real upload field), the real sermon preview
// field, and the reminders. Right: what listeners will see and where each fact
// came from. The "Change the details" tab stays Sanity's ordinary form. The way
// back, the status and Publish are the shared bar above (interface/editor).
// Nothing here writes: both fields are Sanity's own.
// =============================================================================
import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { getPublishedId, useClient, type ObjectInputProps, type ObjectMember } from 'sanity';
import { checkEpisode, factsOf, minutesLabel, type Check } from '../../../lib/podcast-checks';
import { clock } from '../../../lib/mp3-duration';
import { seriesIn } from '../../../lib/podcast';
import { formatDay } from '../../../lib/sermon-derive';
import { ObjectInputMembers, useEditState } from '../../interface/internals';
import { API_VERSION } from '../../kit/shared';
import { SITE_URL_FOR_PREVIEW } from '../../urls';
import { SERMON_PROJECTION, useEpisodes, type RawEpisode } from './episodes';
import { useSeconds } from './length';
import { Player } from './Player';

interface Value {
  _id?: string;
  sermon?: { _ref?: string };
  audio?: { asset?: { _ref?: string } };
  title?: string;
  date?: string;
  preacher?: string;
  scripture?: string;
  description?: string;
}

interface Linked {
  sermon: RawEpisode['sermon'];
  asset: { url?: string; size?: number; originalFilename?: string } | null;
}

/** The sermon preview and the file the editor has picked, read again when either changes. */
function useLinked(sermonRef: string, assetRef: string): Linked | null {
  const client = useClient({ apiVersion: API_VERSION });
  const [state, setState] = useState<(Linked & { key: string }) | null>(null);
  const key = `${sermonRef}|${assetRef}`;
  useEffect(() => {
    let live = true;
    void client
      .fetch<Linked>(
        `{"sermon": *[_id == $sermon][0] ${SERMON_PROJECTION},
          "asset": *[_id == $asset][0]{url, size, originalFilename}}`,
        { sermon: sermonRef, asset: assetRef },
        { perspective: 'raw' },
      )
      .then((read) => live && setState({ ...read, key }))
      .catch(() => undefined);
    return () => {
      live = false;
    };
  }, [client, sermonRef, assetRef, key]);
  return state?.key === key ? state : null;
}

const WIDEST = 1100;

/** Sanity caps a form at about 640px; two columns need the pane. Put back on the way out. */
function useWideForm(ref: React.RefObject<HTMLDivElement | null>, on: boolean) {
  useLayoutEffect(() => {
    if (!on) return;
    let lifted: HTMLElement | null = null;
    const apply = () => {
      for (let el = ref.current?.parentElement, i = 0; el && i < 40; el = el.parentElement, i++) {
        const max = getComputedStyle(el).maxWidth;
        if (el === lifted || (max.endsWith('px') && parseFloat(max) < WIDEST)) {
          lifted = el;
          el.style.maxWidth = `${WIDEST}px`;
          el.style.width = '100%';
          return;
        }
      }
    };
    apply();
    const id = window.setInterval(apply, 1000);
    return () => {
      window.clearInterval(id);
      if (lifted) {
        lifted.style.maxWidth = '';
        lifted.style.width = '';
      }
    };
  }, [ref, on]);
}

const TICK = 'M5 12.5l4.5 4.5L19 7.5';
const WARN = 'M12 4L21.5 20H2.5ZM12 10v4.5M12 17.2v.1';

function CheckLine({ check }: { check: Check }) {
  const warn = check.tone === 'warn';
  return (
    <li className={warn ? 'fbcm-ep__check is-warn' : 'fbcm-ep__check'}>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d={warn ? WARN : TICK} />
      </svg>
      <span>
        {warn ? <b>{check.title}</b> : null}
        {check.text}
      </span>
    </li>
  );
}

function Fact({ name, value, from }: { name: string; value: string; from: string }) {
  if (!value) return null;
  return (
    <div>
      <dt>{name}</dt>
      <dd>
        <span className="fbcm-ep__value">{value}</span>
        <small>{from}</small>
      </dd>
    </div>
  );
}

const source = (typed: string | undefined) =>
  typed?.trim() ? 'Typed on this episode' : 'From the sermon preview';

function OutLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
      <span className="fbcm-sr"> (opens in a new tab)</span>
    </a>
  );
}

function EpisodePage(props: ObjectInputProps) {
  const value = (props.value ?? {}) as Value;
  const id = value._id ? getPublishedId(value._id) : '';
  const sermonRef = value.sermon?._ref ?? '';
  const assetRef = value.audio?.asset?._ref ?? '';
  const ref = useRef<HTMLDivElement>(null);
  useWideForm(ref, true);

  const linked = useLinked(sermonRef, assetRef);
  const episodes = useEpisodes();
  const edit = useEditState(id, 'podcastEpisode', 'low');
  const published = Boolean(edit.published);
  const draft = Boolean(edit.draft) || !published;

  const asset = linked?.asset;
  const doc: RawEpisode = {
    _id: id,
    title: value.title,
    date: value.date,
    preacher: value.preacher,
    scripture: value.scripture,
    description: value.description,
    audioUrl: asset?.url,
    audioSize: asset?.size,
    sermon: linked?.sermon,
  };
  const facts = factsOf(doc, seriesIn(episodes?.map((e) => e.doc.title?.trim() ?? '') ?? []));
  const seconds = useSeconds(assetRef, asset?.url, asset?.size);
  const checks =
    episodes && linked
      ? checkEpisode({
          id,
          fileName: asset?.originalFilename,
          day: facts.day,
          assetId: assetRef,
          sermonRef,
          seconds,
          others: episodes.map((e) => ({
            id: e.id,
            title: e.facts.title,
            day: e.facts.day,
            assetId: e.doc.assetId,
            sermonRef: e.doc.sermonRef,
          })),
        })
      : [];
  const warned = checks.some((c) => c.tone === 'warn');

  const audioError = props.validation.some((v) => v.path[0] === 'audio' && v.level === 'error');
  const [replacing, setReplacing] = useState(false);
  const uploadOpen = replacing || !assetRef || audioError || props.focusPath[0] === 'audio';

  const field = (name: string) => (
    <ObjectInputMembers
      members={props.members.filter((m: ObjectMember) =>
        m.kind === 'field' ? m.name === name : m.kind === 'error' && m.fieldName === name,
      )}
      renderAnnotation={props.renderAnnotation}
      renderBlock={props.renderBlock}
      renderInlineBlock={props.renderInlineBlock}
      renderInput={props.renderInput}
      renderField={props.renderField}
      renderItem={props.renderItem}
      renderPreview={props.renderPreview}
    />
  );

  const dateLine = facts.day
    ? formatDay(facts.day, { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })
    : '';
  const shortDay = facts.day ? formatDay(facts.day, { month: 'short', day: 'numeric' }) : '';
  const about =
    facts.description.length > 260
      ? `${facts.description.slice(0, 260).replace(/\s+\S*$/, '')}...`
      : facts.description;

  const checkCard = checks.length ? (
    <section className={warned ? 'fbcm-ep__card is-first' : 'fbcm-ep__card'}>
      <h2>{draft ? 'Before you publish' : 'Checks'}</h2>
      <ul className="fbcm-ep__checks">
        {checks.map((c) => (
          <CheckLine key={c.key} check={c} />
        ))}
      </ul>
    </section>
  ) : null;

  return (
    <div ref={ref} className="fbcm-ep">
      <header className="fbcm-ep__head">
        <h1>{facts.title || 'New episode'}</h1>
        <p>{dateLine}</p>
      </header>
      <div className="fbcm-ep__cols">
        <div className="fbcm-ep__col">
          {warned ? checkCard : null}
          <section className="fbcm-ep__card">
            <div className="fbcm-ep__part">
              <h2 className="fbcm-ep__label">Recording</h2>
              <p className="fbcm-ep__help">
                {!assetRef
                  ? 'Add the MP3 of the sermon here.'
                  : draft
                    ? 'Listen to the start and the end before you publish.'
                    : 'This is what people hear.'}
              </p>
              {assetRef && asset ? (
                <>
                  <p className="fbcm-ep__file">
                    <b>{asset.originalFilename || 'The recording'}</b>
                    <span>{asset.size ? `${(asset.size / 1048576).toFixed(1)} MB` : ''}</span>
                  </p>
                  {asset.url ? <Player key={asset.url} src={asset.url} seconds={seconds} /> : null}
                </>
              ) : null}
              <details
                className="fbcm-ep__replace"
                data-empty={assetRef ? undefined : ''}
                open={uploadOpen}
                onToggle={(e) => setReplacing(e.currentTarget.open)}
              >
                <summary>Replace the recording</summary>
                {field('audio')}
              </details>
            </div>
            <div className="fbcm-ep__part">{field('sermon')}</div>
          </section>
          {warned ? null : checkCard}
        </div>

        <div className="fbcm-ep__col">
          <section className="fbcm-ep__card">
            <h2>What listeners will see</h2>
            <div className="fbcm-ep__see">
              <img src="/podcast-cover.jpg" alt="The podcast's cover" />
              <div>
                <b>{facts.title || 'No title yet'}</b>
                <p>
                  {[shortDay, minutesLabel(seconds)].filter(Boolean).join(' · ')}
                  <br />
                  {facts.preacher}
                </p>
              </div>
            </div>
            <dl className="fbcm-ep__facts">
              <Fact name="Preacher" value={facts.preacher} from={source(value.preacher)} />
              <Fact name="Passage" value={facts.scripture} from={source(value.scripture)} />
              <Fact
                name="Length"
                value={seconds ? clock(seconds) : ''}
                from="Worked out from the recording"
              />
              <Fact name="About" value={about} from={source(value.description)} />
            </dl>
            <button
              type="button"
              className="fbcm-ep__change"
              onClick={() => props.onFieldGroupSelect('change')}
            >
              Change one of these
            </button>
          </section>
          <section className="fbcm-ep__card">
            <h2>{published ? 'Where it plays' : 'Where it will play'}</h2>
            <ul className="fbcm-ep__where">
              {facts.slug ? (
                <li>
                  <OutLink href={`${SITE_URL_FOR_PREVIEW}/post/${facts.slug}/`}>
                    This sermon’s page
                  </OutLink>
                </li>
              ) : null}
              <li>
                <OutLink href={`${SITE_URL_FOR_PREVIEW}/sermons/`}>The Sermons page</OutLink>
              </li>
              <li>Podcast apps that follow the church&apos;s feed</li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}

/** The designed page on "The episode" tab; any other tab is Sanity's ordinary form. */
export function EpisodeForm(props: ObjectInputProps) {
  const tab = props.groups.find((g) => g.selected)?.name;
  return tab === 'episode' ? <EpisodePage {...props} /> : props.renderDefault(props);
}
