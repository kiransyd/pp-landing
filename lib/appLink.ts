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

export const coursePaths = {
  '/hsc-maths-advanced': 'advanced',
  '/hsc-maths-standard-2': 'standard2',
  '/hsc-maths-extension-1': 'extension1',
  '/hsc-maths-extension-2': 'extension2',
} as const;

export function pageCourse(path: string) {
  return coursePaths[path.replace(/\/$/, '') as keyof typeof coursePaths];
}

// Keep only short campaign labels and the course in this tab. Never store
// the referrer, arbitrary query strings or advertising identifiers.
const handoffKey = 'pp_study_entry';
export function studySignupUrl(course?: string, topic?: string) {
  const current = new URLSearchParams(window.location.search);
  let previous = new URLSearchParams();
  try { previous = new URLSearchParams(sessionStorage.getItem(handoffKey) || ''); } catch {}
  if (!current.has('utm_source') && !previous.has('utm_source') && document.referrer) {
    try {
      const from = new URL(document.referrer);
      if (from.origin === 'https://blog.practicepapers.io' || (from.origin === window.location.origin && from.pathname.startsWith('/blog/'))) {
        current.set('utm_source', 'blog');
        current.set('utm_medium', 'referral');
        const slug = from.pathname.match(/^\/blog\/([a-z0-9-]+)\/?$/)?.[1];
        if (slug) current.set('utm_content', slug);
      }
    } catch {}
  }
  const saved = new URLSearchParams();
  const fresh = current.has('utm_source');
  for (const key of FORWARDED_PARAMS) {
    if (!key.startsWith('utm_')) continue;
    const value = (fresh ? current : previous).get(key);
    if (value && /^[a-zA-Z0-9][a-zA-Z0-9 ._-]{0,119}$/.test(value)) {
      saved.set(key, value);
      if (!current.has(key)) current.set(key, value);
    }
  }
  const selected = pageCourse(window.location.pathname) || (fresh ? null : previous.get('course'));
  if (selected && Object.values<string>(coursePaths).includes(selected)) saved.set('course', selected);
  try { sessionStorage.setItem(handoffKey, saved.toString()); } catch {}
  const target = course || saved.get('course');
  return signupUrl(current, target ? {
    callbackUrl: '/topics?course=' + target + (topic ? '&topic=' + topic : ''),
  } : undefined);
}
