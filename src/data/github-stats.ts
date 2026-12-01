import snapshot from './github-stats.json';

export interface RepoStats {
    stars: number;
    forks: number;
    pushedAt: string;
    language: string | null;
}

interface GitHubStats {
    generatedAt: string;
    user: { publicRepos: number; followers: number };
    repos: Record<string, RepoStats | undefined>;
}

export const githubStats: GitHubStats = snapshot;

const monthYear = new Intl.DateTimeFormat('en', { month: 'short', year: 'numeric', timeZone: 'UTC' });

export const formatUpdated = (isoDate: string) => monthYear.format(new Date(isoDate));

export const repoStatsFor = (href: string) => githubStats.repos[href.split('/').pop() ?? ''];
