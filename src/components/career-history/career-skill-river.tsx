import { Component } from 'react';
import { careerEntries } from './career-data';
import { CountryFlag } from '../country-flag/country-flag';
import './career-skill-river.css';

const skillStreams = [
    { name: 'Software engineering', className: 'engineering', path: 'M 150 105 C 380 105, 585 155, 900 300' },
    { name: 'Leadership', className: 'leadership', path: 'M 275 195 C 500 195, 665 220, 900 300' },
    { name: 'Cloud architecture', className: 'cloud', path: 'M 500 285 C 665 285, 760 282, 900 300' },
    { name: 'Customer engineering', className: 'customer', path: 'M 645 375 C 760 375, 820 338, 900 300' },
    { name: 'AI applications', className: 'ai', path: 'M 790 465 C 840 430, 870 365, 900 300' },
];

export class CareerSkillRiver extends Component {
    render() {
        const chronologicalEntries = [...careerEntries].reverse();

        return (
            <section className="career-skill-river" aria-labelledby="career-skill-river-heading">
                <header className="career-skill-river-header">
                    <div>
                        <p>CAPABILITIES ACROSS TIME</p>
                        <h2 id="career-skill-river-heading">Skill Evolution River</h2>
                    </div>
                    <p>Technical depth and leadership streams converge in cloud-native AI solution engineering.</p>
                </header>
                <div className="career-skill-river-map">
                    <svg viewBox="0 0 1000 570" role="img" aria-label="Five professional skill streams converging into the current role">
                        <defs>
                            <filter id="career-skill-glow" x="-40%" y="-40%" width="180%" height="180%">
                                <feGaussianBlur stdDeviation="8" result="blur" />
                                <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
                            </filter>
                        </defs>
                        {skillStreams.map((skill) => (
                            <g className={`career-skill-stream career-skill-stream--${skill.className}`} key={skill.name}>
                                <path d={skill.path} />
                                <circle cx={skill.path.match(/^M\s(\d+)/)?.[1] || '150'} cy={skill.path.match(/^M\s\d+\s(\d+)/)?.[1] || '105'} r="8" />
                                <text x="28" y={skill.className === 'engineering' ? 110 : skill.className === 'leadership' ? 200 : skill.className === 'cloud' ? 290 : skill.className === 'customer' ? 380 : 470}>{skill.name}</text>
                            </g>
                        ))}
                        <circle className="career-skill-convergence" cx="900" cy="300" r="30" />
                        <circle className="career-skill-convergence-core" cx="900" cy="300" r="11" />
                        <text className="career-skill-now" x="900" y="350" textAnchor="middle">CURRENT ROLE</text>
                        <line className="career-skill-axis" x1="145" y1="525" x2="905" y2="525" />
                        {chronologicalEntries.map((entry, index) => {
                            const x = 150 + (index * 150);
                            return (
                                <g className="career-skill-company" key={entry.tenureId}>
                                    <line x1={x} y1="515" x2={x} y2="535" />
                                    <text x={x} y="553" textAnchor="middle">{entry.roles[entry.roles.length - 1].startYear}</text>
                                </g>
                            );
                        })}
                    </svg>
                </div>
                <ol className="career-skill-chapters" aria-label="Career companies, oldest first">
                    {chronologicalEntries.map((entry) => (
                        <li key={entry.tenureId}>
                            <img src={entry.logo} alt="" height="42" width="42" />
                            <div>
                                <strong>{entry.company}</strong>
                                <span><CountryFlag country={entry.country} /> {entry.roles.length} {entry.roles.length === 1 ? 'role' : 'roles'}</span>
                            </div>
                        </li>
                    ))}
                </ol>
            </section>
        );
    }
}