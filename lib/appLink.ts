/**
 * Links from the marketing site into the app.
 * The app URL lives in one place: NEXT_PUBLIC_APP_URL (default https://beta.practicepapers.io).
 */

export const APP_URL = (process.env.NEXT_PUBLIC_APP_URL || 'https://beta.practicepapers.io').replace(/\/+$/, '');
export const SIGNUP_PATH = '/auth/signup';

/** Attribution params we carry from the landing page onto the sign-up URL. */
export const FORWARDED_PARAMS = [
  'utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'utm_id',
  'fbclid', 'gclid', 'ref',
] as const;

/** Build the app sign-up URL, forwarding attribution params from `search` (e.g. window.location.search). */
export function signupUrl(search?: string | URLSearchParams, extra?: Record<string, string>): string {
  const url = new URL(SIGNUP_PATH, APP_URL);
  const from = typeof search === 'string' ? new URLSearchParams(search) : search;
  if (from) {
    for (const key of FORWARDED_PARAMS) {
      const value = from.get(key);
      if (value) url.searchParams.set(key, value);
    }
  }
  if (extra) for (const [k, v] of Object.entries(extra)) url.searchParams.set(k, v);
  return url.toString();
}

/** Static default for SSR / first render (no params yet). */
export const SIGNUP_URL = signupUrl();
