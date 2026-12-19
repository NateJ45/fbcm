// Safe to edit by hand
// The one rule for a "Web address" box: filled in, and only small letters, numbers and dashes.
// An address that is already live and breaks it gets a warning, not a stop (src/lib/address-rule.ts).
import type { SlugRule, ValidationContext } from 'sanity';
import { addressProblem } from '../../lib/address-rule.ts';

async function problem(value: { current?: string } | undefined, context: ValidationContext) {
  const address = value?.current;
  // The common case asks Sanity nothing.
  if (!addressProblem(address, null)) return null;
  const id = context.document?._id?.replace(/^(drafts\.|versions\.[^.]+\.)/, '');
  // If the live copy cannot be read, warn rather than stop somebody publishing.
  const live = id
    ? await context
        .getClient({ apiVersion: '2024-01-01' })
        .fetch<string | null>('*[_id == $id][0].slug.current', { id })
        .catch(() => address)
    : null;
  return addressProblem(address, live);
}

export const slugRules = (Rule: SlugRule) => {
  const only =
    (level: 'error' | 'warning') =>
    async (value: { current?: string } | undefined, context: ValidationContext) => {
      const found = await problem(value, context);
      return found?.level === level ? found.message : true;
    };
  return [
    Rule.required().error('Click Generate to make the web address.'),
    Rule.custom(only('error')),
    Rule.custom(only('warning')).warning(),
  ];
};
