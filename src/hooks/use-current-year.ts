import { useSyncExternalStore } from 'react';
import { getCareerYears } from '../utils/career-duration';

const subscribe = () => () => undefined;

// The server snapshot is the build year, so hydration always matches the pre-rendered HTML
// and the browser's own clock takes over straight after.
export const useCurrentYear = () =>
    useSyncExternalStore(subscribe, () => new Date().getFullYear(), () => __BUILD_YEAR__);

export const useCareerYears = () =>
    useSyncExternalStore(subscribe, () => getCareerYears(), () => getCareerYears(new Date(__BUILD_YEAR__, 11, 31)));
