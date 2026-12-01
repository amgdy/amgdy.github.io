import { useSyncExternalStore } from 'react';

const QUERY = '(prefers-reduced-motion: reduce)';
const supported = () => typeof window.matchMedia === 'function';

const subscribe = (onChange: () => void) => {
    if (!supported()) return () => undefined;
    const media = window.matchMedia(QUERY);
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
};

// Without matchMedia (tests, very old browsers) we play it safe and render final states.
export const prefersReducedMotion = () => !supported() || window.matchMedia(QUERY).matches;

export const useReducedMotion = () => useSyncExternalStore(subscribe, prefersReducedMotion, () => true);
