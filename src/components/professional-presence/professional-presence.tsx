import { PointerEvent } from 'react';
import { FaArrowRight, FaGithub, FaStar } from 'react-icons/fa';
import { formatUpdated, repoStatsFor } from '../../data/github-stats';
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

const projects = [
    {
        name: 'GitHub Copilot Insights Dashboard',
        technology: 'TypeScript',
        description: 'See how teams use Copilot and where licenses go.',
        href: 'https://github.com/amgdy/github-copilot-insights-dashboard',
        drawing: 'M6 57H94 M15 50V38H25V50Z M36 50V29H46V50Z M57 50V21H67V50Z M78 50V10H88V50Z',
    },
    {
        name: 'Copilot FinOps Automation',
        technology: 'JavaScript',
        description: <>Manage Copilot budgets and cost centers with <span className="brand-name"><FaGithub aria-hidden="true" /> GitHub Actions</span>.</>,
        href: 'https://github.com/amgdy/copilot-finops-automation',
        drawing: 'M8 32H27Q35 32 40 22L43 17Q46 12 52 12H76 M27 32Q35 32 40 42L43 47Q46 52 52 52H76 M76 6H89V18H76Z M76 46H89V58H76Z',
    },
    {
        name: 'RFP Analyzer',
        technology: 'Python',
        description: 'Compare vendor proposals against the requirements in an RFP.',
        href: 'https://github.com/amgdy/rfp-analyzer',
        drawing: 'M28 52H17V6H64V15 M32 16H77V60H32Z M42 29H65 M42 38H59 M43 48L48 52L61 43',
    },
    {
        name: 'Signature Studio',
        technology: 'TypeScript',
        description: 'Create email signatures with 36 designs, Outlook checks, and portable YAML profiles.',
        href: 'https://github.com/amgdy/signature-studio',
        drawing: 'M20 6H66L80 20V60H20Z M66 6V20H80 M29 29H58 M29 38H47 M29 50H48 M61 38V53 M55 47L61 53L67 47',
    },
];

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
                                <p>{description}</p>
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
