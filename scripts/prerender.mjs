// Runs after `vite build`: renders the app to static HTML and writes the files crawlers and agents read.
import { execFileSync } from 'node:child_process';
import { readFile, rm, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { build } from 'vite';

const root = fileURLToPath(new URL('..', import.meta.url));
const outDir = join(root, 'build');
const ssrDir = join(root, 'node_modules', '.prerender');
const ROOT = '<div id="root"></div>';

// The last commit date, so a weekly stats-only rebuild doesn't claim the page changed.
const lastModified = () => {
    try {
        return execFileSync('git', ['log', '-1', '--format=%cI'], { cwd: root, encoding: 'utf8' }).trim() || new Date().toISOString();
    } catch {
        return new Date().toISOString();
    }
};

await build({
    root,
    logLevel: 'warn',
    build: { ssr: 'src/entry-server.tsx', outDir: ssrDir, emptyOutDir: true, copyPublicDir: false },
});

try {
    const { render, structuredDataScript, buildLlmsTxt, buildSitemap } =
        await import(pathToFileURL(join(ssrDir, 'entry-server.js')).href);
    const modified = lastModified();
    const indexPath = join(outDir, 'index.html');
    const template = await readFile(indexPath, 'utf8');
    if (!template.includes(ROOT)) throw new Error(`${ROOT} not found in ${indexPath}`);

    // Function replacements, so a "$" in the content is never read as a replacement pattern.
    const html = template
        .replace(ROOT, () => `<div id="root">${render()}</div>`)
        .replace('</head>', () => `  ${structuredDataScript(modified)}\n  </head>`);

    await writeFile(indexPath, html);
    await writeFile(join(outDir, 'llms.txt'), buildLlmsTxt());
    await writeFile(join(outDir, 'sitemap.xml'), buildSitemap(modified));
    console.log(`Pre-rendered index.html (${Math.round(html.length / 1024)} kB), llms.txt and sitemap.xml, last modified ${modified}`);
} finally {
    await rm(ssrDir, { recursive: true, force: true });
}
