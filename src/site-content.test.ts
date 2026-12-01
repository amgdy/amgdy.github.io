import { readFileSync } from 'fs';
import { join } from 'path';
import { CURRENT_ROLE_TITLE } from './components/career-history/career-data';

const projectFile = (...path: string[]) => readFileSync(join(process.cwd(), ...path), 'utf8');

test('the installable profile, search metadata and share cards agree on the current role', () => {
    const page = new DOMParser().parseFromString(projectFile('index.html'), 'text/html');
    const graph = JSON.parse(page.querySelector('script[type="application/ld+json"]')!.textContent!)['@graph'];
    const person = graph.find((entry: { '@type': string }) => entry['@type'] === 'Person');
    expect(person.jobTitle).toBe(CURRENT_ROLE_TITLE);
    expect(person.alternateName).toBe('Copiloteer');
    expect(JSON.parse(projectFile('public', 'manifest.json')).description).toContain(CURRENT_ROLE_TITLE);
    for (const selector of ['[name="description"]', '[property="og:description"]', '[name="twitter:description"]']) {
        expect(page.querySelector(selector)?.getAttribute('content')).toContain(CURRENT_ROLE_TITLE);
    }
    expect(page.querySelector('[property="og:title"]')?.getAttribute('content')).toBe(page.title);
    expect(page.querySelector('[name="twitter:title"]')?.getAttribute('content')).toBe(page.title);
});
