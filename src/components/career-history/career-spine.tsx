import { Component } from 'react';
import { FaExternalLinkAlt } from 'react-icons/fa';
import { careerEntries } from './career-data';
import { CountryFlag } from '../country-flag/country-flag';
import './career-spine.css';

export class CareerSpine extends Component {
    render() {
        return (
            <section className="career-spine" aria-labelledby="career-spine-heading">
                <p className="career-spine-range">2004 TO PRESENT</p>
                <h2 id="career-spine-heading">Career History</h2>
                <ol className="career-spine-timeline" aria-label="Career companies, newest first">
                    {careerEntries.map(({ company, roles, tenureId, logo, website, country }) => (
                        <li className="career-spine-entry" key={tenureId}>
                            <div className="career-spine-logo-frame">
                                <img src={logo} alt="" height="76" width="76" />
                            </div>
                            <div className="career-spine-details">
                                <h3>
                                    <a href={website} target="_blank" rel="noreferrer">
                                        {company}
                                        <FaExternalLinkAlt aria-hidden="true" />
                                    </a>
                                </h3>
                                <ul aria-label={`Role history at ${company}`}>
                                    {roles.map(({ title, startYear }) => (
                                        <li key={`${title}-${startYear}`}>
                                            <time dateTime={startYear}>{startYear}</time>
                                            <span>{title}</span>
                                            <span className="career-spine-country" title={country}>
                                                <CountryFlag country={country} />
                                                <span className="career-spine-country-name">{country}</span>
                                            </span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </li>
                    ))}
                </ol>
            </section>
        );
    }
}