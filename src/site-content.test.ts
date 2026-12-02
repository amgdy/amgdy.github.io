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

test('sets up iPhone safe areas, color-scheme browser chrome and a Home Screen icon', () => {
    const page = new DOMParser().parseFromString(projectFile('index.html'), 'text/html');
    const viewport = page.querySelector('meta[name="viewport"]')?.getAttribute('content');
    expect(viewport).toContain('viewport-fit=cover');
    const touchIcon = page.querySelector('link[rel="apple-touch-icon"]');
    expect(touchIcon?.getAttribute('sizes')).toBe('180x180');
    expect(touchIcon?.getAttribute('href')).toBe('/apple-touch-icon.png');
    expect(page.querySelector('meta[name="theme-color"][media*="light"]')?.getAttribute('content')).toBe('#f3f7f6');
    expect(page.querySelector('meta[name="theme-color"][media*="dark"]')?.getAttribute('content')).toBe('#0b1424');

    const manifest = JSON.parse(projectFile('public', 'manifest.json'));
    expect(manifest.icons).toContainEqual(expect.objectContaining({
        src: 'apple-touch-icon.png',
        sizes: '180x180',
        type: 'image/png',
    }));
    expect(projectFile('src', 'index.css')).toContain('prefers-color-scheme: dark');
});

test('every declared icon exists at its stated size, including an Android maskable icon', () => {
    const page = new DOMParser().parseFromString(projectFile('index.html'), 'text/html');
    expect(page.querySelector('link[rel="icon"][type="image/svg+xml"]')?.getAttribute('href')).toBe('/favicon.svg');
    expect(page.querySelector('link[rel="icon"][href="/favicon.ico"]')?.getAttribute('sizes')).toBe('32x32');
    expect(projectFile('public', 'favicon.svg')).toContain('<title>Ahmed Magdy</title>');

    const manifest = JSON.parse(projectFile('public', 'manifest.json'));
    const pngIcons = manifest.icons.filter((icon: { type: string }) => icon.type === 'image/png');
    for (const icon of pngIcons as { src: string; sizes: string }[]) {
        const png = readFileSync(join(process.cwd(), 'public', icon.src));
        expect(`${png.readUInt32BE(16)}x${png.readUInt32BE(20)}`).toBe(icon.sizes);
    }
    expect(manifest.icons).toContainEqual(expect.objectContaining({ src: 'icon-maskable-512.png', purpose: 'maskable' }));
});
