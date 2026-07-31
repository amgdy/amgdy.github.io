import { Component, CSSProperties } from 'react';
import { FaExternalLinkAlt } from 'react-icons/fa';
import { careerEntries } from './career-data';
import { CountryFlag } from '../country-flag/country-flag';
import { chronologicalCareerRoles } from './career-visual-data';
import './career-river.css';

const riverPoints = chronologicalCareerRoles.map((role, index) => ({
    ...role,
    x: 82 + (index * 76),
    y: 470 - (index * 33) - ([1, 4, 7, 10].includes(index) ? 12 : 0),
}));

const riverPath = riverPoints
    .map(({ x, y }, index) => `${index === 0 ? 'M' : 'L'} ${x} ${y}`)
    .join(' ');

export class CareerRiver extends Component {
    render() {
        return (
            <section className="career-river" aria-labelledby="career-river-heading">
                <header className="career-river-header">
                    <div>
                        <p>2004 TO PRESENT</p>
                        <h2 id="career-river-heading">Career River</h2>
                    </div>
                    <p>Engineering, leadership, cloud, and AI converging into one continuous journey.</p>
                </header>
                <div className="career-river-canvas">
                    <svg viewBox="0 0 1000 560" role="img" aria-label="Career progression flowing from 2004 to the present">
                        <defs>
                            <linearGradient id="career-river-gradient" x1="0" y1="1" x2="1" y2="0">
                                <stop offset="0" stopColor="#2e4057" />
                                <stop offset="0.48" stopColor="#aa6f2f" />
                                <stop offset="1" stopColor="#80381a" />
                            </linearGradient>
                            <filter id="career-river-glow" x="-30%" y="-30%" width="160%" height="160%">
                                <feGaussianBlur stdDeviation="7" result="blur" />
                                <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
                            </filter>
                        </defs>
                        <path className="career-river-bank" d={riverPath} />
                        <path className="career-river-flow" d={riverPath} />
                        <path className="career-river-highlight" d={riverPath} />
                        {riverPoints.map((role, index) => (
                            <g className={role.isCompanyStart ? 'career-river-point career-river-point--company' : 'career-river-point'} key={`${role.tenureId}-${role.title}-${role.startYear}`}>
                                <circle cx={role.x} cy={role.y} r={role.isCompanyStart ? 13 : 7} />
                                <text x={role.x} y={role.y - (role.isCompanyStart ? 23 : 17)} textAnchor="middle">{role.startYear}</text>
                                {index === riverPoints.length - 1 && <text className="career-river-now" x={role.x} y={role.y + 35} textAnchor="middle">NOW</text>}
                            </g>
                        ))}
                        <text className="career-river-country-label" x="88" y="530">EGYPT</text>
                        <text className="career-river-country-label" x="720" y="185">SAUDI ARABIA</text>
                    </svg>
                </div>
                <ol className="career-river-chapters" aria-label="Career companies, oldest first">
                    {[...careerEntries].reverse().map((entry, index) => (
                        <li key={entry.tenureId} style={{ '--river-chapter': index } as CSSProperties}>
                            <img src={entry.logo} alt="" height="50" width="50" />
                            <div>
                                <time dateTime={entry.roles[entry.roles.length - 1].startYear}>
                                    {entry.roles[entry.roles.length - 1].startYear}
                                </time>
                                <h3>
                                    <a href={entry.website} target="_blank" rel="noreferrer">
                                        {entry.company}<FaExternalLinkAlt aria-hidden="true" />
                                    </a>
                                </h3>
                                <p><CountryFlag country={entry.country} /> {entry.country}</p>
                            </div>
                        </li>
                    ))}
                </ol>
            </section>
        );
    }
}