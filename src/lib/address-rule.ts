// Safe to edit by hand
// What a web address may hold: small letters, numbers and dashes. A space in one ("Christmas Eve
// 2026") is how a redirect once stopped every deploy (2026-12-19; see redirect-spaces.ts).
//
// An address that is already live and breaks the rule keeps working, so it only gets a word of
// warning: changing it would break links people have. Anything new, or changed, must follow the rule.

const GOOD = /^[a-z0-9-]+$/;

export function addressProblem(
  address: string | null | undefined,
  live: string | null | undefined,
): { level: 'error' | 'warning'; message: string } | null {
  if (!address || GOOD.test(address)) return null;
  if (address === live)
    return {
      level: 'warning',
      message:
        'This address has more in it than small letters, numbers and dashes. It works, so leave it as it is.',
    };
  return {
    level: 'error',
    message: 'Use only small letters, numbers and dashes. Click Generate to make one.',
  };
}
