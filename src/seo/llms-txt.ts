import { FOCUS_AREAS } from '../components/what-i-do/focus-areas';
import { CAREER_TIMELINE, PROFILE, PROFILE_LINKS, PROFILE_SUMMARY, profileLink, SITE_URL } from '../data/profile';
import { projects } from '../data/projects';
import { CAREER_START_YEAR } from '../utils/career-duration';

const years = ({ startYear, endYear }: { startYear: number; endYear: number | null }) =>
    endYear === null ? `${startYear}–present` : endYear === startYear ? `${startYear}` : `${startYear}–${endYear}`;

// Plain-Markdown summary for AI agents, following https://llmstxt.org.
export const buildLlmsTxt = () => [
    `# ${PROFILE.name}`,
    '',
    `> ${PROFILE_SUMMARY}`,
    '',
    `- Website: ${SITE_URL}`,
    `- Also known as: ${PROFILE.alias}`,
    `- Location: ${PROFILE.city}, ${PROFILE.country} (originally from ${PROFILE.origin})`,
    `- In technology since ${CAREER_START_YEAR}`,
    `- Focus: ${FOCUS_AREAS.map(area => area.name).join(', ')}`,
    '',
    '## Career',
    '',
    ...CAREER_TIMELINE.map(role => `- ${years(role)}: ${role.title}, [${role.company}](${role.website}), ${role.country}`),
    '',
    '## Open source',
    '',
    ...projects.map(project => `- [${project.name}](${project.href}): ${project.description} ${project.technology}.`),
    `- [All repositories](${profileLink('GitHub')}?tab=repositories)`,
    '',
    '## Profiles',
    '',
    ...PROFILE_LINKS.map(link => `- [${link.name}](${link.href})`),
    '',
].join('\n');
