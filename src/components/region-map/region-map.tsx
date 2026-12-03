import { CSSProperties, useEffect, useState } from 'react';
import { githubStats } from '../../data/github-stats';
import { useCareerYears } from '../../hooks/use-current-year';
import { useInView } from '../../hooks/use-in-view';
import { useReducedMotion } from '../../hooks/use-reduced-motion';
import { careerEntries } from '../career-history/career-data';
import { careerRoles } from '../career-history/career-visual-data';
import { CountryFlag } from '../country-flag/country-flag';
import { HeadingSquiggle } from '../heading-squiggle';
import { LAND_ROWS, MAP_GRID } from './mea-dots';
import './region.css';

type Point = readonly [number, number];

const project = (lon: number, lat: number): Point => [
    (lon - MAP_GRID.west) / MAP_GRID.step,
    (MAP_GRID.north - lat) / MAP_GRID.step,
];

const LAND = LAND_ROWS.flatMap((row, y) => [...row].flatMap((cell, x) => (cell === 'x' ? [`M${x} ${y}h.001`] : []))).join('');

const RIYADH = project(46.7, 24.7);
const EGYPT = project(30.8, 26.8);
const DESTINATIONS = [
    [55.3, 25.2], [51.5, 25.3], [47.98, 29.37], [35.9, 31.95],
    [-7.6, 33.6], [3.38, 6.52], [36.82, -1.29], [28.05, -26.2],
].map(([lon, lat]) => project(lon, lat));

// Quadratic curve that always bows towards the top of the map.
const arc = ([x1, y1]: Point, [x2, y2]: Point, bend = .3) => {
    const flip = x2 - x1 > 0 ? -1 : 1;
    const cx = (x1 + x2) / 2 - (y2 - y1) * bend * flip;
    const cy = (y1 + y2) / 2 + (x2 - x1) * bend * flip;
    return `M${x1.toFixed(2)} ${y1.toFixed(2)}Q${cx.toFixed(2)} ${cy.toFixed(2)} ${x2.toFixed(2)} ${y2.toFixed(2)}`;
};

const ARCS = DESTINATIONS.map(point => arc(RIYADH, point));
const VIEW = { x: -1, y: -1, width: MAP_GRID.cols + 1, height: MAP_GRID.rows + 1 };
const toPercent = ([x, y]: Point): CSSProperties => ({
    left: `${((x - VIEW.x) / VIEW.width) * 100}%`,
    top: `${((y - VIEW.y) / VIEW.height) * 100}%`,
});

const COUNTERS = [
    { label: 'Companies', value: new Set(careerEntries.map(entry => entry.company)).size },
    { label: 'Roles', value: careerRoles.length },
    { label: 'Public repos', value: githubStats.user.publicRepos },
];

const CountUp = ({ value, run }: { value: number; run: boolean }) => {
    const reduced = useReducedMotion();
    const [current, setCurrent] = useState(0);

    useEffect(() => {
        if (reduced || !run) return;
        const start = performance.now();
        let frame = 0;
        const step = (now: number) => {
            const progress = Math.min(1, (now - start) / 1400);
            setCurrent(Math.round(value * (1 - (1 - progress) ** 3)));
            if (progress < 1) frame = requestAnimationFrame(step);
        };
        frame = requestAnimationFrame(step);
        return () => cancelAnimationFrame(frame);
    }, [reduced, run, value]);

    const shown = reduced ? value : current;
    return (
        <>
            <span aria-hidden="true" className={shown === value ? 'is-final' : undefined}>{shown}</span>
            <span className="sr-only">{value}</span>
        </>
    );
};

export const Region = () => {
    const [countersRef, countersInView] = useInView<HTMLDListElement>();
    const [mapRef, mapInView] = useInView<HTMLDivElement>();
    const counters = [{ label: 'Years in tech', value: useCareerYears() }, ...COUNTERS];

    return (
        <section id="region" className="region" aria-labelledby="region-heading" tabIndex={-1}>
            <div className="region-inner">
                <header data-reveal>
                    <span className="chapter-number" aria-hidden="true">02</span>
                    <p className="eyebrow">Region</p>
                    <h2 id="region-heading">Middle East &amp; Africa</h2>
                    <HeadingSquiggle />
                    <dl ref={countersRef} className="region-counters">
                        {counters.map(({ label, value }, index) => (
                            <div key={label} style={{ '--i': index } as CSSProperties}>
                                <dt>{label}</dt>
                                <dd><CountUp value={value} run={countersInView} /></dd>
                            </div>
                        ))}
                    </dl>
                </header>
                <div ref={mapRef} className={mapInView ? 'region-map is-live' : 'region-map'}>
                    <svg viewBox={`${VIEW.x} ${VIEW.y} ${VIEW.width} ${VIEW.height}`} role="img"
                        aria-label="Dot map of the Middle East and Africa with arcs reaching out from Riyadh">
                        <defs>
                            <radialGradient id="region-glow" gradientUnits="userSpaceOnUse" cx={RIYADH[0]} cy={RIYADH[1]} r="40">
                                <stop offset="0" stopColor="#a4ffdb" />
                                <stop offset=".3" stopColor="#5fb7c2" />
                                <stop offset="1" stopColor="#2f4a72" />
                            </radialGradient>
                        </defs>
                        <path className="region-land" d={LAND} stroke="url(#region-glow)" />
                        <path className="region-journey" d={arc(EGYPT, RIYADH, .45)} pathLength="1" />
                        {ARCS.map((d, index) => (
                            <path key={d} className="region-arc" d={d} pathLength="1" style={{ '--i': index } as CSSProperties} />
                        ))}
                        {DESTINATIONS.map(([x, y], index) => (
                            <circle key={`${x}-${y}`} className="region-city" cx={x} cy={y} r=".55" style={{ '--i': index } as CSSProperties} />
                        ))}
                        <circle className="region-origin" cx={EGYPT[0]} cy={EGYPT[1]} r=".7" />
                        <circle className="region-hub-ring" cx={RIYADH[0]} cy={RIYADH[1]} r="1.7" />
                        <circle className="region-hub" cx={RIYADH[0]} cy={RIYADH[1]} r=".95" />
                        {ARCS.map((d, index) => (
                            <circle key={d} className="region-packet" r=".38"
                                style={{ offsetPath: `path('${d}')`, animationDuration: `${1.6 + index * .15}s` }} />
                        ))}
                    </svg>
                    <span className="region-label is-hub" style={toPercent(RIYADH)} aria-hidden="true">
                        <CountryFlag country="Saudi Arabia" /> Riyadh
                    </span>
                    <span className="region-label is-origin" style={toPercent(EGYPT)} aria-hidden="true">
                        <CountryFlag country="Egypt" /> From Egypt
                    </span>
                </div>
            </div>
        </section>
    );
};
