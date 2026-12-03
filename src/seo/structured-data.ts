import { careerEntries } from '../components/career-history/career-data';
import { FOCUS_AREAS } from '../components/what-i-do/focus-areas';
import { PROFILE, PROFILE_LINKS, PROFILE_SUMMARY, SITE_URL } from '../data/profile';
import { projects } from '../data/projects';

const PERSON_ID = `${SITE_URL}#ahmed-magdy`;
const PORTRAIT_ID = `${SITE_URL}#portrait`;
const TITLE = `${PROFILE.name} | ${PROFILE.alias}`;

const formerEmployers = [...new Map(careerEntries
    .filter(entry => entry.company !== PROFILE.employer.name)
    .map(entry => [entry.company, { '@type': 'Organization', name: entry.company, url: entry.website }])).values()];

// schema.org graph for the home page; dateModified is the date of the last commit.
export const buildStructuredData = ({ modified }: { modified: string }) => ({
    '@context': 'https://schema.org',
    '@graph': [
        {
            '@type': 'WebSite',
            '@id': `${SITE_URL}#website`,
            url: SITE_URL,
            name: PROFILE.name,
            alternateName: PROFILE.alias,
            description: `${PROFILE.name}'s open-source work and career timeline.`,
            inLanguage: 'en',
            publisher: { '@id': PERSON_ID },
        },
        {
            '@type': 'ProfilePage',
            '@id': `${SITE_URL}#profile-page`,
            url: SITE_URL,
            name: TITLE,
            description: PROFILE_SUMMARY,
            inLanguage: 'en',
            dateModified: modified,
            isPartOf: { '@id': `${SITE_URL}#website` },
            primaryImageOfPage: { '@id': PORTRAIT_ID },
            mainEntity: { '@id': PERSON_ID },
        },
        {
            '@type': 'Person',
            '@id': PERSON_ID,
            name: PROFILE.name,
            givenName: PROFILE.givenName,
            familyName: PROFILE.familyName,
            alternateName: PROFILE.alias,
            url: SITE_URL,
            image: {
                '@type': 'ImageObject',
                '@id': PORTRAIT_ID,
                url: `${SITE_URL}${PROFILE.portrait.path}`,
                contentUrl: `${SITE_URL}${PROFILE.portrait.path}`,
                width: PROFILE.portrait.width,
                height: PROFILE.portrait.height,
                caption: PROFILE.name,
            },
            description: PROFILE_SUMMARY,
            jobTitle: PROFILE.jobTitle,
            worksFor: { '@type': 'Organization', name: PROFILE.employer.name, url: PROFILE.employer.url },
            alumniOf: formerEmployers,
            homeLocation: {
                '@type': 'Place',
                name: `${PROFILE.city}, ${PROFILE.country}`,
                address: { '@type': 'PostalAddress', addressLocality: PROFILE.city, addressCountry: PROFILE.countryCode },
            },
            knowsAbout: FOCUS_AREAS.map(area => area.name),
            sameAs: PROFILE_LINKS.map(link => link.href),
        },
        ...projects.map(project => ({
            '@type': 'SoftwareSourceCode',
            '@id': project.href,
            name: project.name,
            description: project.description,
            url: project.href,
            codeRepository: project.href,
            programmingLanguage: project.technology,
            author: { '@id': PERSON_ID },
        })),
    ],
});

// Safe to drop straight into a <script> element.
export const structuredDataScript = (modified: string) =>
    `<script type="application/ld+json">${JSON.stringify(buildStructuredData({ modified })).replace(/</g, '\\u003c')}</script>`;
