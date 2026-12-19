import { useSyncExternalStore } from 'react';

const query = '(prefers-reduced-motion: reduce)';

function subscribe(notify: () => void) {
  const media = window.matchMedia(query);
  media.addEventListener('change', notify);
  return () => media.removeEventListener('change', notify);
}

// Serve the poster first. Only request the background film after checking the device.
export const useReducedMotion = () => useSyncExternalStore(
  subscribe,
  () => window.matchMedia(query).matches,
  () => true,
);
