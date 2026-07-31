import { Component } from 'react';
import { FaChevronDown, FaExternalLinkAlt } from 'react-icons/fa';
import { careerEntries } from './career-data';
import { CountryFlag } from '../country-flag/country-flag';
import './career-company-nodes.css';

interface CareerCompanyNodesState {
    openTenureId: string | null;
}

export class CareerCompanyNodes extends Component<{}, CareerCompanyNodesState> {
    state: CareerCompanyNodesState = { openTenureId: careerEntries[0].tenureId };

    private toggleNode = (tenureId: string) => {
        this.setState(({ openTenureId }) => ({
            openTenureId: openTenureId === tenureId ? null : tenureId,
        }));
    };

    render() {
        const { openTenureId } = this.state;

        return (
            <section className="career-nodes" aria-labelledby="career-nodes-heading">
                <header className="career-nodes-header">
                    <div>
                        <p>SELECT A COMPANY TO EXPLORE</p>
                        <h2 id="career-nodes-heading">Expanding Company Nodes</h2>
                    </div>
                    <p>Six company chapters connected across two countries and twelve roles.</p>
                </header>
                <ol className="career-nodes-list" aria-label="Career companies, newest first">
                    {careerEntries.map((entry, index) => {
                        const isOpen = openTenureId === entry.tenureId;
                        const panelId = `career-node-panel-${entry.tenureId}`;

                        return (
                            <li className={`career-node${isOpen ? ' is-open' : ''}`} key={entry.tenureId}>
                                <button
                                    type="button"
                                    aria-expanded={isOpen}
                                    aria-controls={panelId}
                                    onClick={() => this.toggleNode(entry.tenureId)}
                                >
                                    <span className="career-node-index" aria-hidden="true">
                                        {String(index + 1).padStart(2, '0')}
                                    </span>
                                    <span className="career-node-logo" aria-hidden="true">
                                        <img src={entry.logo} alt="" height="64" width="64" />
                                    </span>
                                    <span className="career-node-summary">
                                        <strong>{entry.company}</strong>
                                        <span>
                                            <time dateTime={entry.roles[0].startYear}>{entry.roles[0].startYear}</time>
                                            <i aria-hidden="true" />
                                            <span><CountryFlag country={entry.country} /> {entry.country}</span>
                                        </span>
                                    </span>
                                    <span className="career-node-count">
                                        {entry.roles.length} {entry.roles.length === 1 ? 'role' : 'roles'}
                                    </span>
                                    <FaChevronDown className="career-node-chevron" aria-hidden="true" />
                                </button>
                                <div className="career-node-disclosure" id={panelId} hidden={!isOpen}>
                                    <div className="career-node-panel">
                                        <div className="career-node-panel-heading">
                                            <span>Role progression</span>
                                            <a href={entry.website} target="_blank" rel="noreferrer">
                                                Company website
                                                <FaExternalLinkAlt aria-hidden="true" />
                                            </a>
                                        </div>
                                        <ol aria-label={`Role history at ${entry.company}`}>
                                            {entry.roles.map((role, roleIndex) => (
                                                <li key={`${role.title}-${role.startYear}`}>
                                                    <time dateTime={role.startYear}>{role.startYear}</time>
                                                    <p>{role.title}</p>
                                                    {index === 0 && roleIndex === 0 && <strong>Current</strong>}
                                                </li>
                                            ))}
                                        </ol>
                                    </div>
                                </div>
                            </li>
                        );
                    })}
                </ol>
            </section>
        );
    }
}