import { ReactNode, useEffect, useRef, useState } from 'react';
import { FaPlaneUp } from 'react-icons/fa6';
import { useReducedMotion } from '../../hooks/use-reduced-motion';
import { careerRoles } from './career-visual-data';
import { RoleIcon } from './role-icon';
import './career-flight.css';

const READING_LINE = 0.45; // the flyer follows this point of the viewport down the timeline
const SETTLE_MS = 220; // scroll pause before it lands on the nearest role
const FOLLOW_MS = 120; // how loosely it trails the scroll
const TAKE_OFF = 0.12; // px/ms: turns into a plane above this speed...
const TOUCH_DOWN = 0.035; // ...and back into the role icon below this one

interface Geometry {
    x: number;
    stops: number[];
    markers: HTMLElement[];
    lines: { item: HTMLElement; top: number; length: number }[];
}

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

// Marker centres and spine segments relative to the flight path. Markers inside a
// closed <details> are skipped, so opening "Earlier roles" extends the route.
const measure = (path: HTMLElement): Geometry => {
    const origin = path.getBoundingClientRect();
    const markers = [...path.querySelectorAll<HTMLElement>('.career-dot')]
        .filter(marker => !marker.closest('details:not([open])'));
    const boxes = markers.map(marker => marker.getBoundingClientRect());
    const lines = markers.map(marker => {
        const item = marker.parentElement as HTMLElement;
        const box = item.getBoundingClientRect();
        const line = getComputedStyle(item, '::after');
        const inset = parseFloat(line.top) || 0;
        return { item, top: box.top - origin.top + inset, length: box.height - inset - (parseFloat(line.bottom) || 0) };
    });
    return {
        x: boxes[0] ? boxes[0].left + boxes[0].width / 2 - origin.left : 0,
        stops: boxes.map(box => box.top + box.height / 2 - origin.top),
        markers,
        lines,
    };
};

const useCareerFlight = (enabled: boolean) => {
    const pathRef = useRef<HTMLDivElement>(null);
    const flyerRef = useRef<HTMLSpanElement>(null);
    const [stop, setStop] = useState(0);
    const [cruising, setCruising] = useState(false);

    useEffect(() => {
        const path = pathRef.current;
        const flyer = flyerRef.current;
        if (!enabled || !path || !flyer || typeof requestAnimationFrame !== 'function') return;

        let geometry: Geometry | null = null;
        let painted: string | null = null;
        let frame = 0;
        let last = 0;
        let lastScroll = -Infinity;
        let y = Number.NaN;
        let sway = 0;
        let vx = 0;
        let vy = 0;
        let heading = 180;
        let airborne = false;
        let current = 0;

        const tick = (now: number) => {
            frame = 0;
            geometry ??= measure(path);
            const { stops, markers, lines, x } = geometry;
            if (!stops.length) return;

            const dt = last ? clamp(now - last, 1, 64) : 16;
            last = now;
            const first = stops[0];
            const end = stops[stops.length - 1];
            const reading = clamp(innerHeight * READING_LINE - path.getBoundingClientRect().top, first, end);
            const settled = now - lastScroll > SETTLE_MS;
            const target = settled
                ? stops.reduce((best, stopY) => (Math.abs(stopY - reading) < Math.abs(best - reading) ? stopY : best), first)
                : reading;

            const previousY = Number.isNaN(y) ? target : y;
            const previousSway = sway;
            y = previousY + (target - previousY) * (1 - Math.exp(-dt / FOLLOW_MS));
            if (Math.abs(target - y) < 0.5) y = target;
            sway = Math.sin(y / 34) * Math.min((Math.abs(y - previousY) / dt) * 20, 6);
            vy += ((y - previousY) / dt - vy) * 0.3;
            vx += ((sway - previousSway) / dt - vx) * 0.3;

            const done = settled && y === target && Math.abs(vy) < 0.002;
            if (done) {
                vx = 0;
                vy = 0;
                sway = 0;
            }
            const speed = Math.hypot(vx, vy);
            if (speed > 0.01) heading = (Math.atan2(vx, -vy) * 180) / Math.PI;
            const wasAirborne = airborne;
            airborne = !done && (airborne ? speed > TOUCH_DOWN : speed > TAKE_OFF);
            if (airborne !== wasAirborne) setCruising(airborne);

            let index = 0;
            while (index + 1 < stops.length && stops[index + 1] <= y + 1) index++;
            if (index !== current) {
                current = index;
                setStop(index);
            }

            const trail = Math.min(speed * 150, 80);
            const key = `${x + sway}|${y}|${heading}|${trail}`;
            if (painted !== key) {
                painted = key;
                flyer.style.transform = `translate3d(${(x + sway).toFixed(2)}px, ${y.toFixed(2)}px, 0)`;
                flyer.style.setProperty('--heading', `${heading.toFixed(1)}deg`);
                flyer.style.setProperty('--trail', trail.toFixed(1));
                markers.forEach((marker, i) => marker.classList.toggle('is-passed', stops[i] <= y + 1));
                lines.forEach(({ item, top, length }) => {
                    const fill = length > 0 ? clamp((y - top) / length, 0, 1) : Number(y >= top);
                    item.style.setProperty('--fill', fill.toFixed(3));
                });
            }

            if (done) last = 0;
            else frame = requestAnimationFrame(tick);
        };

        const wake = () => {
            if (!frame) frame = requestAnimationFrame(tick);
        };
        const onScroll = () => {
            lastScroll = performance.now();
            wake();
        };
        const invalidate = () => {
            geometry = null;
            painted = null;
            wake();
        };
        const resize = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(invalidate);

        addEventListener('scroll', onScroll, { passive: true });
        addEventListener('resize', invalidate);
        path.addEventListener('toggle', invalidate, true);
        resize?.observe(path);
        wake();

        return () => {
            cancelAnimationFrame(frame);
            removeEventListener('scroll', onScroll);
            removeEventListener('resize', invalidate);
            path.removeEventListener('toggle', invalidate, true);
            resize?.disconnect();
            path.querySelectorAll('.is-passed').forEach(marker => marker.classList.remove('is-passed'));
        };
    }, [enabled]);

    return { pathRef, flyerRef, stop, cruising };
};

// A role badge rides the timeline spine with the scroll. In flight it turns into a plane
// with a contrail; when scrolling pauses it lands on the nearest role and shows that role's icon.
export const CareerFlight = ({ children }: { children: ReactNode }) => {
    const reduced = useReducedMotion();
    const { pathRef, flyerRef, stop, cruising } = useCareerFlight(!reduced);
    const role = careerRoles[stop] ?? careerRoles[0];

    return (
        <div ref={pathRef} className={reduced ? 'career-flight' : 'career-flight is-flying'}>
            {children}
            {!reduced && (
                <span ref={flyerRef} className="career-flyer" data-cruising={cruising || undefined} aria-hidden="true">
                    <span className="career-flyer-trail" />
                    <span className="career-flyer-badge">
                        <span key={cruising ? 'plane' : `role-${stop}`} className="career-flyer-icon">
                            {cruising ? <FaPlaneUp className="career-flyer-plane" /> : <RoleIcon title={role.title} />}
                        </span>
                    </span>
                </span>
            )}
        </div>
    );
};
