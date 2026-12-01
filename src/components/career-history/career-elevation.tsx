import { Component } from 'react';
import { chronologicalCareerRoles } from './career-visual-data';
import './career-elevation.css';

const elevationPoints = chronologicalCareerRoles.map((role, index) => ({
    ...role,
    x: 65 + (index * 78),
    y: 455 - (index * 31) - ([3, 6, 9, 11].includes(index) ? 18 : 0),
}));

const elevationLine = elevationPoints.map(({ x, y }, index) => `${index === 0 ? 'M' : 'L'} ${x} ${y}`).join(' ');
const elevationArea = `${elevationLine} L ${elevationPoints[elevationPoints.length - 1].x} 500 L 65 500 Z`;

export class CareerElevation extends Component {
    render() {
        return (
            <section className="career-elevation" aria-labelledby="career-elevation-heading">
                <header className="career-elevation-header">
                    <div>
                        <p>PROFESSIONAL ASCENT / 2004—PRESENT</p>
                        <h2 id="career-elevation-heading">Career Elevation Map</h2>
                    </div>
                    <p>Each milestone marks a new role; larger beacons signal a new company chapter.</p>
                </header>
                <div className="career-elevation-map">
                    <svg viewBox="0 0 1000 550" role="img" aria-label={`Ascending career route from ${elevationPoints[0].title} to ${elevationPoints[elevationPoints.length - 1].title}`}>
                        <defs>
                            <linearGradient id="career-elevation-fill" x1="0" y1="1" x2="0.8" y2="0">
                                <stop offset="0" stopColor="#2e4057" stopOpacity="0.12" />
                                <stop offset="1" stopColor="#80381a" stopOpacity="0.32" />
                            </linearGradient>
                        </defs>
                        <path className="career-elevation-area" d={elevationArea} />
                        {[28, 54, 80].map((offset) => (
                            <path className="career-elevation-contour" d={elevationLine} transform={`translate(0 ${offset})`} key={offset} />
                        ))}
                        <path className="career-elevation-route-bed" d={elevationLine} />
                        <path className="career-elevation-route" d={elevationLine} />
                        {elevationPoints.map((role) => (
                            <g className={role.isCompanyStart ? 'career-elevation-point career-elevation-point--company' : 'career-elevation-point'} key={`${role.tenureId}-${role.title}-${role.startYear}`}>
                                <line x1={role.x} y1={role.y} x2={role.x} y2="510" />
                                <circle cx={role.x} cy={role.y} r={role.isCompanyStart ? 10 : 6} />
                                <text x={role.x} y={role.y - 18} textAnchor="middle">{role.startYear}</text>
                            </g>
                        ))}
                        <text className="career-elevation-base-label" x="64" y="530">FOUNDATION</text>
                        <text className="career-elevation-summit-label" x="928" y="74" textAnchor="end">CURRENT SUMMIT</text>
                    </svg>
                </div>
                <ol className="career-elevation-log" aria-label="Career roles, oldest first">
                    {chronologicalCareerRoles.map((role) => (
                        <li key={`${role.tenureId}-${role.title}-${role.startYear}`}>
                            <time dateTime={role.startYear}>{role.startYear}</time>
                            <div>
                                <span>{role.company}</span>
                                <p>{role.title}</p>
                            </div>
                        </li>
                    ))}
                </ol>
            </section>
        );
    }
}