import { readFileSync } from 'fs';
import { join } from 'path';
import { careerEntries, CURRENT_ROLE_TITLE } from './components/career-history/career-data';
import { FOCUS_AREAS } from './components/what-i-do/focus-areas';
import { PROFILE_LINKS } from './data/profile';
import { projects } from './data/projects';
import { buildLlmsTxt } from './seo/llms-txt';
import { buildStructuredData } from './seo/structured-data';

const projectFile = (...path: string[]) => readFileSync(join(process.cwd(), ...path), 'utf8');
type GraphNode = { '@type': string; [key: string]: unknown };
const structuredGraph = () => buildStructuredData({ modified: '2026-12-01' })['@graph'] as GraphNode[];

test('the installable profile, search metadata and share cards agree on the current role', () => {
    const page = new DOMParser().parseFromString(projectFile('index.html'), 'text/html');
    const person = structuredGraph().find(entry => entry['@type'] === 'Person')!;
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

test('structured data and llms.txt describe the same person, skills, employers and projects as the page', () => {
    const page = new DOMParser().parseFromString(projectFile('index.html'), 'text/html');
    const graph = structuredGraph();
    const person = graph.find(entry => entry['@type'] === 'Person')!;
    const relMe = [...page.querySelectorAll('link[rel="me"]')].map(link => link.getAttribute('href'));
    expect(person.sameAs).toEqual(PROFILE_LINKS.map(link => link.href));
    expect(relMe.sort()).toEqual([...(person.sameAs as string[])].sort());
    expect(person.knowsAbout).toEqual(FOCUS_AREAS.map(area => area.name));
    expect(graph.filter(entry => entry['@type'] === 'SoftwareSourceCode').map(entry => entry.url))
        .toEqual(projects.map(project => project.href));

    const llms = buildLlmsTxt();
    expect(llms).toMatch(/^# Ahmed Magdy\n\n> .+/);
    expect(llms).toContain(`2026–present: ${CURRENT_ROLE_TITLE}, [Microsoft]`);
    for (const { company, website } of careerEntries) expect(llms).toContain(`[${company}](${website})`);
    for (const { name, href } of projects) expect(llms).toContain(`[${name}](${href})`);
    for (const { href } of PROFILE_LINKS) expect(llms).toContain(href);
});

test('the share image is a 1200x630 file small enough for WhatsApp and declared with its real type', () => {
    const page = new DOMParser().parseFromString(projectFile('index.html'), 'text/html');
    const url = page.querySelector('[property="og:image"]')!.getAttribute('content')!;
    expect(page.querySelector('[name="twitter:image"]')?.getAttribute('content')).toBe(url);
    const image = readFileSync(join(process.cwd(), 'public', new URL(url).pathname));
    expect(image.length).toBeLessThan(300 * 1024);
    expect(page.querySelector('[property="og:image:type"]')?.getAttribute('content')).toBe('image/jpeg');
    // Walk the JPEG markers to the start-of-frame segment, which holds the pixel size.
    let offset = 2;
    while (image[offset + 1] < 0xc0 || image[offset + 1] > 0xc2) offset += 2 + image.readUInt16BE(offset + 2);
    expect(`${image.readUInt16BE(offset + 7)}x${image.readUInt16BE(offset + 5)}`).toBe('1200x630');
});
