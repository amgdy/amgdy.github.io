import { useSyncExternalStore } from 'react';
import { flushSync } from 'react-dom';
import { prefersReducedMotion } from './use-reduced-motion';

export type Typography = 'editorial' | 'segoe';

// Segoe is the default and needs no attribute; only the editorial option sets data-type.
// index.html reads the same key before first paint, so a saved choice never flashes.
export const TYPOGRAPHY_STORAGE_KEY = 'copiloteer-type';
const SWITCHING_CLASS = 'is-type-switching';
const listeners = new Set<() => void>();

const subscribe = (onChange: () => void) => {
    listeners.add(onChange);
    return () => listeners.delete(onChange);
};

export const getTypography = (): Typography =>
    document.documentElement.dataset.type === 'editorial' ? 'editorial' : 'segoe';

const apply = (next: Typography) => {
    const root = document.documentElement;
    if (next === 'editorial') root.dataset.type = 'editorial'; else delete root.dataset.type;
    try {
        localStorage.setItem(TYPOGRAPHY_STORAGE_KEY, next);
    } catch {
        // Storage can be unavailable (private mode); the switch still applies for this visit.
    }
    listeners.forEach(listener => listener());
};

type Point = { x: number; y: number };

export const setTypography = (next: Typography, origin?: Point) => {
    if (next === getTypography()) return;
    if (typeof document.startViewTransition !== 'function' || prefersReducedMotion()) {
        apply(next);
        return;
    }

    const root = document.documentElement;
    const { innerWidth: width, innerHeight: height } = window;
    const { x, y } = origin ?? { x: width / 2, y: height / 2 };
    const radius = Math.hypot(Math.max(x, width - x), Math.max(y, height - y));

    root.classList.add(SWITCHING_CLASS);
    const transition = document.startViewTransition(() => flushSync(() => apply(next)));
    transition.ready.then(() => root.animate(
        { clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: 700, easing: 'cubic-bezier(.65, 0, .35, 1)', pseudoElement: '::view-transition-new(root)' },
    )).catch(() => undefined);
    const cleanUp = () => root.classList.remove(SWITCHING_CLASS);
    transition.finished.then(cleanUp, cleanUp);
};

export const toggleTypography = (origin?: Point) =>
    setTypography(getTypography() === 'segoe' ? 'editorial' : 'segoe', origin);

export const useTypography = () => useSyncExternalStore(subscribe, getTypography, (): Typography => 'segoe');
