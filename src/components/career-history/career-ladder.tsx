import { Component, CSSProperties } from 'react';
import { FaExternalLinkAlt } from 'react-icons/fa';
import { careerEntries } from './career-data';
import './career-ladder.css';

const ladderRoles = careerEntries.flatMap((entry, companyIndex) =>
    entry.roles.map((role, roleIndex) => ({
        ...role,
        company: entry.company,
        country: entry.country,
        flag: entry.flag,
        logo: entry.logo,
        website: entry.website,
        tenureId: entry.tenureId,
        isCompanyStart: roleIndex === 0,
        isCurrent: companyIndex === 0 && roleIndex === 0,
    }))
);

export class CareerLadder extends Component {
    render() {
        return (
            <section className="career-ladder" aria-labelledby="career-ladder-heading">
                <header className="career-ladder-header">
                    <div>
                        <p>2004 TO PRESENT</p>
                        <h2 id="career-ladder-heading">Career Ladder</h2>
                    </div>
                    <dl>
                        <div><dt>Roles</dt><dd>{ladderRoles.length}</dd></div>
                        <div><dt>Tenures</dt><dd>{careerEntries.length}</dd></div>
                        <div><dt>Countries</dt><dd>2</dd></div>
                    </dl>
                </header>
                <ol className="career-ladder-list" aria-label="Career roles, newest first">
                    {ladderRoles.map((role, index) => (
                        <li
                            className={`career-ladder-role${role.isCompanyStart ? ' career-ladder-role--company' : ''}${role.isCurrent ? ' career-ladder-role--current' : ''}`}
                            key={`${role.tenureId}-${role.title}-${role.startYear}`}
                            style={{
                                '--ladder-reach': `${100 - (index * 5.5)}%`,
                                '--ladder-delay': `${index * 45}ms`,
                            } as CSSProperties}
                        >
                            <time dateTime={role.startYear}>{role.startYear}</time>
                            <span className="career-ladder-rung" aria-hidden="true">
                                <i />
                            </span>
                            <div className="career-ladder-copy">
                                <div className="career-ladder-company">
                                    {role.isCompanyStart && (
                                        <img src={role.logo} alt="" height="42" width="42" />
                                    )}
                                    <a href={role.website} target="_blank" rel="noreferrer">
                                        {role.company}
                                        <FaExternalLinkAlt aria-hidden="true" />
                                    </a>
                                    <span title={role.country}>
                                        <img className="country-flag" src={role.flag} alt="" aria-hidden="true" /> {role.country}
                                    </span>
                                </div>
                                <p>{role.title}</p>
                                {role.isCurrent && <strong>Current role</strong>}
                            </div>
                        </li>
                    ))}
                </ol>
            </section>
        );
    }
}