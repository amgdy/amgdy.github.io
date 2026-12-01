import { useEffect, useRef, useState } from 'react';

// Flips to true the first time the element scrolls into view, then stops observing.
export const useInView = <T extends Element>(rootMargin = '0px 0px -15% 0px') => {
    const ref = useRef<T>(null);
    const [inView, setInView] = useState(() => typeof IntersectionObserver === 'undefined');

    useEffect(() => {
        const element = ref.current;
        if (!element || inView) return;
        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) {
                setInView(true);
                observer.disconnect();
            }
        }, { rootMargin });
        observer.observe(element);
        return () => observer.disconnect();
    }, [inView, rootMargin]);

    return [ref, inView] as const;
};
