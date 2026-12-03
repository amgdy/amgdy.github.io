// @vitest-environment node
import { careerEntries, CURRENT_ROLE_TITLE } from './components/career-history/career-data';
import { PROFILE_LINKS } from './data/profile';
import { projects } from './data/projects';
import { render } from './entry-server';

test('pre-renders the whole page without a browser, so crawlers and link previews see the content', () => {
    expect(typeof document).toBe('undefined');
    const html = render();
    expect(html).toMatch(/<h1[^>]*>.*Ahmed.*Magdy.*<\/h1>/s);
    expect(html).toContain(CURRENT_ROLE_TITLE.replace('&', '&amp;'));
    for (const { company } of careerEntries) expect(html).toContain(company);
    for (const { name } of projects) expect(html).toContain(name);
    for (const { href } of PROFILE_LINKS) expect(html).toContain(`href="${href}"`);
    expect(html).toContain(`>${__BUILD_YEAR__}</time>`);
    expect(html).toContain('>Ctrl K</kbd>');
});
