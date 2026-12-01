// Refreshes src/data/github-stats.json from the GitHub REST API.
// Repositories are discovered from the project cards so the two never drift.
// On any failure the existing snapshot is kept and the script exits 0, so a
// rate-limited or offline build still ships the last known numbers.
import { readFile, writeFile } from 'node:fs/promises';

const OWNER = 'amgdy';
const SOURCE = new URL('../src/components/professional-presence/professional-presence.tsx', import.meta.url);
const OUTPUT = new URL('../src/data/github-stats.json', import.meta.url);

const headers = {
    Accept: 'application/vnd.github+json',
    'User-Agent': `${OWNER}-website-stats`,
    'X-GitHub-Api-Version': '2022-11-28',
    ...(process.env.GITHUB_TOKEN ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {}),
};

const getJson = async (path) => {
    const response = await fetch(`https://api.github.com${path}`, { headers });
    if (!response.ok) throw new Error(`${path} returned ${response.status}`);
    return response.json();
};

try {
    const source = await readFile(SOURCE, 'utf8');
    const pattern = new RegExp(`https://github\\.com/${OWNER}/([\\w.-]+)`, 'g');
    const repos = [...new Set([...source.matchAll(pattern)].map(([, name]) => name))];
    if (repos.length === 0) throw new Error('no repositories found in the project cards');

    const user = await getJson(`/users/${OWNER}`);
    const entries = await Promise.all(repos.map(async (name) => {
        const repo = await getJson(`/repos/${OWNER}/${name}`);
        return [name, {
            stars: repo.stargazers_count,
            forks: repo.forks_count,
            pushedAt: repo.pushed_at,
            language: repo.language,
        }];
    }));

    const stats = {
        generatedAt: new Date().toISOString(),
        user: { publicRepos: user.public_repos, followers: user.followers },
        repos: Object.fromEntries(entries),
    };
    await writeFile(OUTPUT, `${JSON.stringify(stats, null, 2)}\n`);
    console.log(`GitHub stats updated for ${repos.length} repositories.`);
} catch (error) {
    console.warn(`GitHub stats not refreshed, keeping the existing snapshot: ${error.message}`);
}
