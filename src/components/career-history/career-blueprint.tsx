import { Component } from 'react';
import { FaExternalLinkAlt } from 'react-icons/fa';
import { careerEntries } from './career-data';
import { CountryFlag } from '../country-flag/country-flag';
import { getCareerYears } from '../../utils/career-duration';
import './career-blueprint.css';

export class CareerBlueprint extends Component {
    render() {
        const careerYears = getCareerYears();

        return (
            <section className="career-blueprint" aria-labelledby="career-blueprint-heading">
                <header className="career-blueprint-header">
                    <div>
                        <p>SYSTEM: CAREER ARCHITECTURE</p>
                        <h2 id="career-blueprint-heading">Architecture Blueprint</h2>
                    </div>
                    <dl>
                        <div><dt>Tenures</dt><dd>06</dd></div>
                        <div><dt>Roles</dt><dd>12</dd></div>
                        <div><dt>Span</dt><dd>{careerYears}+</dd></div>
                    </dl>
                </header>
                <div className="career-blueprint-board">
                    <svg className="career-blueprint-wiring" viewBox="0 0 1000 900" preserveAspectRatio="none" aria-hidden="true">
                        <path d="M 500 810 L 500 755 C 500 700 250 700 250 645 L 250 570 C 250 525 750 525 750 470 L 750 390 C 750 345 250 345 250 290 L 250 210 C 250 155 500 155 500 90" />
                        <path className="career-blueprint-signal" d="M 500 810 L 500 755 C 500 700 250 700 250 645 L 250 570 C 250 525 750 525 750 470 L 750 390 C 750 345 250 345 250 290 L 250 210 C 250 155 500 155 500 90" />
                    </svg>
                    <ol aria-label="Career companies, newest first">
                        {careerEntries.map((entry, index) => (
                            <li className={index === 0 ? 'career-blueprint-module career-blueprint-module--current' : 'career-blueprint-module'} key={entry.tenureId}>
                                <span className="career-blueprint-port" aria-hidden="true">{String(6 - index).padStart(2, '0')}</span>
                                <header>
                                    <img src={entry.logo} alt="" height="54" width="54" />
                                    <div>
                                        <span>MODULE / {entry.roles[entry.roles.length - 1].startYear}</span>
                                        <h3>
                                            <a href={entry.website} target="_blank" rel="noreferrer">
                                                {entry.company}<FaExternalLinkAlt aria-hidden="true" />
                                            </a>
                                        </h3>
                                        <p><CountryFlag country={entry.country} /> {entry.country}</p>
                                    </div>
                                </header>
                                <ol aria-label={`Role history at ${entry.company}`}>
                                    {entry.roles.map((role) => (
                                        <li key={`${role.title}-${role.startYear}`}>
                                            <time dateTime={role.startYear}>{role.startYear}</time>
                                            <span>{role.title}</span>
                                        </li>
                                    ))}
                                </ol>
                            </li>
                        ))}
                    </ol>
                </div>
            </section>
        );
    }
}