import { useEffect, useRef, useState, useSyncExternalStore } from 'react';

const subscribe = () => () => undefined;

// Flips to true the first time the element scrolls into view, then stops observing.
export const useInView = <T extends Element>(rootMargin = '0px 0px -15% 0px') => {
    const ref = useRef<T>(null);
    // Starts false on the server and the client alike so hydration matches.
    const [inView, setInView] = useState(false);
    // Browsers without IntersectionObserver show everything straight after hydration.
    const canObserve = useSyncExternalStore(subscribe, () => typeof IntersectionObserver !== 'undefined', () => true);

    useEffect(() => {
        const element = ref.current;
        if (!element || inView || !canObserve) return;
        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) {
                setInView(true);
                observer.disconnect();
            }
        }, { rootMargin });
        observer.observe(element);
        return () => observer.disconnect();
    }, [canObserve, inView, rootMargin]);

    return [ref, inView || !canObserve] as const;
};
