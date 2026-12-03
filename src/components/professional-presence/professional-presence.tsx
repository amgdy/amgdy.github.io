import { PointerEvent } from 'react';
import { FaArrowRight, FaGithub, FaStar } from 'react-icons/fa';
import { formatUpdated, repoStatsFor } from '../../data/github-stats';
import { projects } from '../../data/projects';
import { HeadingSquiggle } from '../heading-squiggle';
import './professional-presence.css';

const tilt = (event: PointerEvent<HTMLAnchorElement>) => {
    if (event.pointerType !== 'mouse') return;
    const card = event.currentTarget;
    const { left, top, width, height } = card.getBoundingClientRect();
    const x = (event.clientX - left) / width;
    const y = (event.clientY - top) / height;
    card.style.setProperty('--tilt-x', `${((.5 - y) * 10).toFixed(2)}deg`);
    card.style.setProperty('--tilt-y', `${((x - .5) * 12).toFixed(2)}deg`);
    card.style.setProperty('--glare-x', `${(x * 100).toFixed(1)}%`);
    card.style.setProperty('--glare-y', `${(y * 100).toFixed(1)}%`);
};

const untilt = (event: PointerEvent<HTMLAnchorElement>) => {
    event.currentTarget.style.removeProperty('--tilt-x');
    event.currentTarget.style.removeProperty('--tilt-y');
};

const BRAND = 'GitHub Actions';

// Plain-text descriptions feed search and agents; the card adds the brand mark back.
const describe = (text: string) => {
    const [before, after] = text.split(BRAND);
    if (after === undefined) return text;
    return <>{before}<span className="brand-name"><FaGithub aria-hidden="true" /> {BRAND}</span>{after}</>;
};

export const ProfessionalPresence = () => (
    <section id="work" className="professional-presence" aria-labelledby="work-heading" tabIndex={-1}>
        <div className="professional-presence-inner">
            <header data-reveal>
                <div><p className="eyebrow">04 / Open source</p><h2 id="work-heading">Selected work</h2><HeadingSquiggle /></div>
                <a href="https://github.com/amgdy?tab=repositories" target="_blank" rel="noreferrer">
                    <FaGithub aria-hidden="true" /> All repositories <FaArrowRight aria-hidden="true" />
                </a>
            </header>
            <ul className="professional-projects" aria-label="Selected open-source projects">
                {projects.map(({ name, technology, description, href, drawing }) => {
                    const stats = repoStatsFor(href);
                    return (
                        <li key={href} data-reveal>
                            <a href={href} target="_blank" rel="noreferrer" aria-label={`View ${name} on GitHub`}
                                onPointerMove={tilt} onPointerLeave={untilt}>
                                <div className="project-art" aria-hidden="true">
                                    <svg viewBox="0 0 100 66" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d={drawing} opacity=".16" />
                                        <path className="project-ink" d={drawing} pathLength="1" />
                                    </svg>
                                </div>
                                <small>{technology}</small>
                                <h3>{name.startsWith('GitHub ') && <><FaGithub aria-hidden="true" /> </>}{name}</h3>
                                <p>{describe(description)}</p>
                                {stats && (
                                    <p className="project-stats">
                                        {stats.stars > 0 && (
                                            <span className="project-stars"><FaStar aria-hidden="true" /> {stats.stars}
                                                <span className="sr-only"> stars</span></span>
                                        )}
                                        <span>Updated <time dateTime={stats.pushedAt}>{formatUpdated(stats.pushedAt)}</time></span>
                                    </p>
                                )}
                                <FaArrowRight className="project-arrow" aria-hidden="true" />
                            </a>
                        </li>
                    );
                })}
            </ul>
        </div>
    </section>
);
