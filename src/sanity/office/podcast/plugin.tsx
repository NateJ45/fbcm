// scaffold-file: journal
// Safe to edit by hand
// Swaps in the podcast episode form. Listed in sanity.config.ts AFTER the shared
// editor plugin, so the shared top bar (back, status, Publish) stays around it.
import { definePlugin, isObjectInputProps, type InputProps } from 'sanity';
import { EpisodeForm } from './EpisodeForm';

function PodcastInput(props: InputProps) {
  const isEpisode =
    isObjectInputProps(props) &&
    props.id === 'root' &&
    props.path.length === 0 &&
    props.schemaType.name === 'podcastEpisode';
  return isEpisode ? <EpisodeForm {...props} /> : props.renderDefault(props);
}

export const podcastEpisodeForm = definePlugin({
  name: 'fbcm-podcast-episode-form',
  form: { components: { input: PodcastInput } },
});
