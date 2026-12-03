import { FOCUS_AREAS } from '../components/what-i-do/focus-areas';
import { repoStatsFor } from '../data/github-stats';
import { CAREER_TIMELINE, PROFILE, PROFILE_LINKS, PROFILE_SUMMARY, profileLink, SITE_URL } from '../data/profile';
import { projects } from '../data/projects';
import { prefersReducedMotion } from '../hooks/use-reduced-motion';
import { CAREER_START_YEAR, getCareerYears } from '../utils/career-duration';

// WebMCP (https://webmachinelearning.github.io/webmcp/) lets an in-browser AI agent call these
// instead of scraping the page. Only loaded when the browser exposes a model context.
export interface WebMcpTool {
    name: string;
    title: string;
    description: string;
    inputSchema: object;
    annotations?: { readOnlyHint?: boolean };
    execute: (input: Record<string, unknown>) => Promise<unknown>;
}

export interface ModelContext {
    registerTool: (tool: WebMcpTool, options?: { signal?: AbortSignal }) => Promise<unknown> | unknown;
}

const SECTIONS = {
    profile: 'Introduction',
    practice: 'What I do',
    region: 'Middle East & Africa',
    career: 'Career timeline',
    work: 'Open-source projects',
} as const;

const NO_INPUT = { type: 'object', properties: {} };
const READ_ONLY = { readOnlyHint: true };

export const PROFILE_TOOLS: WebMcpTool[] = [
    {
        name: 'get_profile',
        title: 'Get profile',
        description: `Who ${PROFILE.name} is: current role, employer, location, years in technology, focus areas and profile links.`,
        inputSchema: NO_INPUT,
        annotations: READ_ONLY,
        execute: async () => ({
            name: PROFILE.name,
            alsoKnownAs: PROFILE.alias,
            summary: PROFILE_SUMMARY,
            jobTitle: PROFILE.jobTitle,
            employer: PROFILE.employer.name,
            location: `${PROFILE.city}, ${PROFILE.country}`,
            originallyFrom: PROFILE.origin,
            inTechnologySince: CAREER_START_YEAR,
            yearsInTechnology: getCareerYears(),
            focusAreas: FOCUS_AREAS.map(area => area.name),
            website: SITE_URL,
            links: Object.fromEntries(PROFILE_LINKS.map(link => [link.name, link.href])),
            bestWayToConnect: profileLink('LinkedIn'),
        }),
    },
    {
        name: 'get_career_history',
        title: 'Get career history',
        description: `Every role ${PROFILE.name} has held since ${CAREER_START_YEAR}, newest first, with company, country and years. endYear is null for the current role.`,
        inputSchema: NO_INPUT,
        annotations: READ_ONLY,
        execute: async () => ({ roles: CAREER_TIMELINE }),
    },
    {
        name: 'list_open_source_projects',
        title: 'List open-source projects',
        description: `Featured open-source projects by ${PROFILE.name} on GitHub, with language, stars and last update.`,
        inputSchema: NO_INPUT,
        annotations: READ_ONLY,
        execute: async () => ({
            projects: projects.map(({ name, description, technology, href }) => {
                const stats = repoStatsFor(href);
                return { name, description, language: technology, url: href, stars: stats?.stars ?? null, lastUpdated: stats?.pushedAt ?? null };
            }),
            allRepositories: `${profileLink('GitHub')}?tab=repositories`,
        }),
    },
    {
        name: 'show_section',
        title: 'Show a section of the page',
        description: 'Scrolls the page to one section so the user can see it.',
        inputSchema: {
            type: 'object',
            properties: {
                section: {
                    type: 'string',
                    enum: Object.keys(SECTIONS),
                    description: Object.entries(SECTIONS).map(([id, label]) => `${id}: ${label}`).join('; '),
                },
            },
            required: ['section'],
        },
        execute: async ({ section }) => {
            const element = typeof section === 'string' && section in SECTIONS ? document.getElementById(section) : null;
            if (!element) throw new Error(`Unknown section. Use one of: ${Object.keys(SECTIONS).join(', ')}.`);
            element.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
            element.focus({ preventScroll: true });
            return `Showing ${SECTIONS[section as keyof typeof SECTIONS]}.`;
        },
    },
];

const findModelContext = () =>
    (document as Document & { modelContext?: ModelContext }).modelContext
    // Chrome builds before 152 exposed the API on navigator.
    ?? (navigator as Navigator & { modelContext?: ModelContext }).modelContext;

export const registerProfileTools = async (context = findModelContext()) => {
    if (!context) return false;
    await Promise.all(PROFILE_TOOLS.map(async tool => {
        try {
            await context.registerTool(tool);
        } catch {
            // Registering the same name twice rejects (e.g. after a hot reload); the first one stays.
        }
    }));
    return true;
};
