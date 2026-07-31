import { Component } from 'react';
import { FaExternalLinkAlt } from 'react-icons/fa';
import { careerEntries } from './career-data';
import { CountryFlag } from '../country-flag/country-flag';
import './career-editorial-chapters.css';

export class CareerEditorialChapters extends Component {
    render() {
        return (
            <section className="career-editorial" aria-labelledby="career-editorial-heading">
                <header className="career-editorial-header">
                    <p>THE WORK, IN CHAPTERS</p>
                    <h2 id="career-editorial-heading">Editorial Career Chapters</h2>
                    <p>
                        Two decades of building software, leading engineering work, and shaping
                        cloud and AI solutions across Egypt and Saudi Arabia.
                    </p>
                </header>
                <ol className="career-editorial-chapters" aria-label="Career companies, newest first">
                    {careerEntries.map((entry, index) => (
                        <li
                            className={`career-editorial-chapter${index === 0 ? ' career-editorial-chapter--current' : ''}`}
                            key={entry.tenureId}
                        >
                            <div className="career-editorial-index" aria-hidden="true">
                                {String(index + 1).padStart(2, '0')}
                            </div>
                            <div className="career-editorial-company">
                                <img src={entry.logo} alt="" height="72" width="72" />
                                <div>
                                    <span>Chapter {String(index + 1).padStart(2, '0')}</span>
                                    <h3>
                                        <a href={entry.website} target="_blank" rel="noreferrer">
                                            {entry.company}
                                            <FaExternalLinkAlt aria-hidden="true" />
                                        </a>
                                    </h3>
                                    <p>
                                        <CountryFlag country={entry.country} /> {entry.country}
                                    </p>
                                </div>
                            </div>
                            <ol className="career-editorial-roles" aria-label={`Role history at ${entry.company}`}>
                                {entry.roles.map((role, roleIndex) => (
                                    <li key={`${role.title}-${role.startYear}`}>
                                        <time dateTime={role.startYear}>{role.startYear}</time>
                                        <div>
                                            <span>{roleIndex === 0 ? 'Latest role' : 'Previous role'}</span>
                                            <p>{role.title}</p>
                                        </div>
                                        {index === 0 && roleIndex === 0 && <strong>Now</strong>}
                                    </li>
                                ))}
                            </ol>
                        </li>
                    ))}
                </ol>
            </section>
        );
    }
}