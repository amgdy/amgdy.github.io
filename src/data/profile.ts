import { CURRENT_ROLE_TITLE } from '../components/career-history/career-data';
import { careerRoles } from '../components/career-history/career-visual-data';

// One source for the facts that search engines, social previews and AI agents read about the site owner.
export const SITE_URL = 'https://amgdy.com/';

export const PROFILE = {
    name: 'Ahmed Magdy',
    givenName: 'Ahmed',
    familyName: 'Magdy',
    alias: 'Copiloteer',
    jobTitle: CURRENT_ROLE_TITLE,
    employer: { name: 'Microsoft', url: 'https://www.microsoft.com/' },
    // Completes "I help …" on the page and "He helps …" for search engines and agents.
    helps: 'engineering teams across the Middle East and Africa bring AI apps and agents into production',
    city: 'Riyadh',
    country: 'Saudi Arabia',
    countryCode: 'SA',
    origin: 'Egypt',
    portrait: { path: 'portrait-460.webp', width: 460, height: 460 },
} as const;

export const PROFILE_LINKS = [
    { name: 'LinkedIn', href: 'https://www.linkedin.com/in/ahmedmagdy' },
    { name: 'GitHub', href: 'https://github.com/amgdy' },
    { name: 'X', href: 'https://x.com/amgdy' },
    { name: 'Stack Overflow', href: 'https://stackoverflow.com/users/70439/ahmed-magdy' },
] as const;

export const profileLink = (name: (typeof PROFILE_LINKS)[number]['name']) =>
    PROFILE_LINKS.find(link => link.name === name)!.href;

export const PROFILE_SUMMARY = `${PROFILE.name} (${PROFILE.alias}) is ${PROFILE.jobTitle} at ${PROFILE.employer.name}, `
    + `based in ${PROFILE.city}, ${PROFILE.country}. He helps ${PROFILE.helps}.`;

// Newest first; a role ends the year the next one starts.
export const CAREER_TIMELINE = careerRoles.map((role, index) => ({
    title: role.title,
    company: role.company,
    website: role.website,
    country: role.country,
    startYear: Number(role.startYear),
    endYear: index === 0 ? null : Number(careerRoles[index - 1].startYear),
}));
