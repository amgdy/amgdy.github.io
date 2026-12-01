import { CSSProperties } from 'react';
import { EmployerLink } from './employer-link';
import { careerRoles } from './career-visual-data';
import { CareerFlight } from './career-flight';
import { RoleIcon } from './role-icon';
import { CountryFlag } from '../country-flag/country-flag';
import { HeadingSquiggle } from '../heading-squiggle';
import './career-spine.css';

const Timeline = ({ roles }: { roles: typeof careerRoles }) => (
    <ol className="career-spine-timeline" aria-label="Career roles, newest first">
        {roles.map((role, index) => (
            <li data-reveal key={`${role.tenureId}-${role.title}`} className={role.isCurrent ? 'current-position' : undefined}
                style={{ '--reveal-delay': `${Math.min(index, 2) * 80}ms` } as CSSProperties}>
                <span className="career-dot" aria-hidden="true"><RoleIcon title={role.title} /></span>
                <div className="career-date">
                    <time dateTime={role.startYear}>{role.startYear}</time>
                    {role.isCurrent && <span>Now</span>}
                </div>
                <div className="career-position">
                    <h3>{role.title}</h3>
                    <div className="career-meta">
                        <EmployerLink employer={role} />
                        <span><CountryFlag country={role.country} /> {role.country}</span>
                    </div>
                </div>
            </li>
        ))}
    </ol>
);

export const CareerSpine = () => (
    <section id="career" className="career-spine" aria-labelledby="career-spine-heading" tabIndex={-1}>
        <header data-reveal>
            <span className="chapter-number" aria-hidden="true">03</span>
            <p className="eyebrow">Experience / 2004 to now</p>
            <h2 id="career-spine-heading">Career timeline</h2>
            <HeadingSquiggle />
        </header>
        <CareerFlight>
            <Timeline roles={careerRoles.slice(0, 2)} />
            <details className="career-archive">
                <summary>Earlier roles <span aria-hidden="true">({careerRoles.length - 2})</span></summary>
                <Timeline roles={careerRoles.slice(2)} />
            </details>
        </CareerFlight>
    </section>
);
