import { CareerEntry } from './career-data';

type Employer = Pick<CareerEntry, 'company' | 'logo' | 'website'>;

export const EmployerLink = ({ employer }: { employer: Employer }) => (
    <a className="employer-link" href={employer.website} target="_blank" rel="noreferrer">
        <img src={employer.logo} alt="" width="28" height="28" />
        {employer.company}
    </a>
);
