import { act, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';
import { CURRENT_ROLE_TITLE, careerEntries } from './components/career-history/career-data';
import { BURST_DURATION_MS } from './components/greetings/confetti';
import * as stats from './data/github-stats';
import { getCareerDurationLabel, getCareerYears } from './utils/career-duration';

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
  window.history.replaceState(null, '', '/');
  Object.defineProperty(window, 'scrollY', { configurable: true, value: 0 });
  delete document.documentElement.dataset.type;
  localStorage.clear();
});

const allowMotion = () => vi.stubGlobal('matchMedia', (media: string) => ({
  matches: false, media, addEventListener: () => undefined, removeEventListener: () => undefined,
}));

const agentRun = () => screen.getByText(/^Example agent run for the prompt/).closest('figure') as HTMLElement;

test('introduces the current role and links directly to the timeline and LinkedIn', () => {
  render(<App />);
  const profile = within(screen.getByRole('region', { name: 'Ahmed Magdy' }));
  expect(profile.getByRole('heading', { level: 1 })).toHaveTextContent('Ahmed Magdy');
  expect(profile.getByText(CURRENT_ROLE_TITLE, { exact: false })).toHaveTextContent(`${CURRENT_ROLE_TITLE} at Microsoft`);
  expect(profile.getByRole('link', { name: 'Career timeline' })).toHaveAttribute('href', '#career');
  expect(profile.getByRole('link', { name: 'Microsoft' }).querySelector('img')).toHaveAttribute('src', careerEntries[0].logo);
  for (const location of ['From Egypt', 'Riyadh, Saudi Arabia']) {
    expect(profile.getByText(location).querySelector('.country-flag')).toBeInTheDocument();
  }
  expect(profile.getByRole('link', { name: 'Connect on LinkedIn' })).toHaveAttribute(
    'href', 'https://www.linkedin.com/in/ahmedmagdy'
  );
  const projects = within(screen.getByRole('region', { name: 'Selected work' }));
  expect(projects.getByRole('link', { name: 'View GitHub Copilot Insights Dashboard on GitHub' })).toHaveAttribute(
    'href', 'https://github.com/amgdy/github-copilot-insights-dashboard'
  );
  expect(projects.getByRole('link', { name: 'View Signature Studio on GitHub' })).toHaveAttribute(
    'href', 'https://github.com/amgdy/signature-studio'
  );
  expect(projects.getByText(/36 designs, Outlook checks, and portable YAML profiles/)).toBeInTheDocument();
  expect(projects.getByRole('link', { name: 'All repositories' })).toHaveAttribute(
    'href', 'https://github.com/amgdy?tab=repositories'
  );
});

test('waves hello with a confetti burst that cleans itself up', () => {
  vi.useFakeTimers();
  render(<App />);
  const wave = screen.getByRole('button', { name: 'Wave hello' });
  fireEvent.click(wave);
  fireEvent.click(wave);
  expect(wave.querySelectorAll('.confetti')).toHaveLength(2);
  expect(wave.querySelector('.confetti')).toHaveAttribute('aria-hidden', 'true');
  expect(wave.querySelectorAll('.confetti-piece').length).toBeGreaterThan(0);
  act(() => vi.advanceTimersByTime(BURST_DURATION_MS));
  expect(wave.querySelector('.confetti')).toBeNull();
  expect(screen.getByRole('heading', { level: 1, name: 'Ahmed Magdy' })).toBeInTheDocument();
});

test('keeps recent roles visible and makes earlier roles available on demand', async () => {
  const user = userEvent.setup();
  render(<App />);
  const career = within(screen.getByRole('region', { name: 'Career timeline' }));
  const rows = career.getAllByRole('heading', { level: 3, hidden: true });
  expect(rows[0]).toHaveTextContent(CURRENT_ROLE_TITLE);
  expect(rows[0].closest('li')).toHaveTextContent('2026Now');
  expect(rows[1]).toHaveTextContent('Senior Cloud & AI Apps Solution Engineer');
  expect(rows[1]).toBeVisible();
  const earliest = career.getByText('Technical Support');
  expect(earliest).not.toBeVisible();
  await user.click(career.getByText('Earlier roles'));
  expect(earliest).toBeVisible();
  expect(earliest.closest('li')).toHaveTextContent('2004Technical SupportSEKEM');
  expect(rows.map(row => row.textContent)).toEqual(careerEntries.flatMap(entry => entry.roles.map(role => role.title)));
  for (const entry of careerEntries) {
    for (const link of career.getAllByRole('link', { name: entry.company })) {
      expect(link.querySelector('img')).toHaveAttribute('src', entry.logo);
      expect(link.closest('li')?.querySelector('.country-flag')).toBeInTheDocument();
    }
  }
  await user.click(career.getByText('Earlier roles'));
  expect(earliest).not.toBeVisible();
});

test('provides direct and accessible profile navigation', () => {
  render(<App />);

  const navigation = screen.getByRole('navigation', { name: 'Primary navigation' });
  expect(within(navigation).getAllByRole('link').map(link => link.getAttribute('href'))).toEqual(['#profile', '#career', '#work']);
  const regions = within(screen.getByRole('main')).getAllByRole('region');
  expect(regions.map(region => region.id)).toEqual(['profile', 'practice', 'region', 'career', 'work']);
  expect(within(navigation).getByRole('link', { name: 'Profile' })).toHaveAttribute('aria-current', 'location');
  expect(within(navigation).getByRole('link', { name: 'Work' })).toHaveAttribute('href', '#work');
  expect(within(navigation).getByRole('link', { name: 'Career' })).toHaveAttribute('href', '#career');
  expect(screen.getByRole('link', { name: 'Ahmed Magdy profile' })).toHaveAttribute('href', '#profile');
  expect(screen.getByRole('link', { name: 'Skip to content' })).toHaveAttribute('href', '#main-content');
  const socialNavigation = screen.getByRole('navigation', { name: 'Social links' });
  expect(within(socialNavigation).getByRole('link', { name: 'GitHub' })).toHaveAttribute('href', 'https://github.com/amgdy');
});

test('gives every interactive control an accessible name', () => {
  render(<App />);
  const controls = [...screen.getAllByRole('button'), ...screen.getAllByRole('link')];
  for (const element of controls) {
    expect(element).toHaveAccessibleName();
  }
});

test('marks the visible page section as current in the primary navigation', () => {
  render(<App />);
  const height = vi.spyOn(Element.prototype, 'scrollHeight', 'get').mockReturnValue(2000);
  Object.defineProperty(window, 'scrollY', { configurable: true, value: 500 });
  vi.spyOn(screen.getByRole('region', { name: 'Career timeline' }), 'getBoundingClientRect').mockReturnValue({ top: 80 } as DOMRect);
  vi.spyOn(screen.getByRole('region', { name: 'Selected work' }), 'getBoundingClientRect').mockReturnValue({ top: 900 } as DOMRect);
  fireEvent.scroll(window);
  expect(screen.getByRole('link', { name: 'Career' })).toHaveAttribute('aria-current', 'location');
  expect(screen.getByRole('link', { name: 'Profile' })).not.toHaveAttribute('aria-current');
  height.mockReturnValue(500 + window.innerHeight);
  fireEvent.scroll(window);
  expect(screen.getByRole('link', { name: 'Work' })).toHaveAttribute('aria-current', 'location');
  expect(screen.getByRole('button', { name: 'Back to top' })).toBeVisible();
});

test('calculates elapsed career years from 2004', () => {
  expect(getCareerYears(new Date(2003, 5, 1))).toBe(0);
  expect(getCareerYears(new Date(2004, 0, 1))).toBe(0);
  expect(getCareerYears(new Date(2004, 0, 2))).toBe(1);
  expect(getCareerYears(new Date(2026, 0, 2))).toBe(23);
  expect(getCareerYears(new Date(2026, 11, 31))).toBe(23);
  expect(getCareerYears(new Date(2027, 0, 1))).toBe(23);
  expect(getCareerDurationLabel(new Date(2024, 0, 1))).toBe('two decades');
  expect(getCareerDurationLabel(new Date(2026, 0, 1))).toBe('more than two decades');
  expect(getCareerDurationLabel(new Date(2034, 0, 1))).toBe('three decades');
});

test('renders the social footer with location and current copyright year', () => {
  render(<App />);
  const footer = within(screen.getByRole('contentinfo'));
  expect(footer.getByText('Saudi Arabia').querySelector('.country-flag')).toBeInTheDocument();
  expect(footer.getByRole('navigation', { name: 'Footer social links' })).toBeInTheDocument();
  expect(footer.getByText(String(new Date().getFullYear()))).toBeInTheDocument();
  expect(footer.getByRole('link', { name: 'GitHub' })).toHaveAttribute('href', 'https://github.com/amgdy');
});

test('scrolls down to career history and back to the top from the navigation cue', () => {
  const scrollTo = vi.spyOn(window, 'scrollTo').mockImplementation(() => undefined);
  render(<App />);
  const career = screen.getByRole('region', { name: 'Career timeline' });
  career.scrollIntoView = vi.fn<Element['scrollIntoView']>();
  fireEvent.click(screen.getByRole('button', { name: 'Scroll to career history' }));
  expect(career.scrollIntoView).toHaveBeenCalledWith({ behavior: 'smooth', block: 'start' });
  fireEvent.click(screen.getByRole('button', { name: 'Back to top' }));
  expect(scrollTo).toHaveBeenLastCalledWith({ behavior: 'smooth', top: 0 });
  expect(screen.getByRole('button', { name: 'Scroll to career history' })).toBeInTheDocument();
});

test('shows GitHub stars and last update on project cards, hiding zero-star counts', () => {
  const updated = '2026-10-12T12:00:00Z';
  vi.spyOn(stats, 'repoStatsFor').mockImplementation(href => ({
    stars: href.endsWith('/signature-studio') ? 0 : 7, pushedAt: updated, forks: 0, language: 'TypeScript',
  }));
  render(<App />);
  const projects = within(screen.getByRole('region', { name: 'Selected work' }));
  const dashboard = projects.getByRole('link', { name: 'View GitHub Copilot Insights Dashboard on GitHub' });
  expect(dashboard).toHaveTextContent('7 stars');
  expect(dashboard.querySelector('time')).toHaveAttribute('datetime', updated);
  const studio = projects.getByRole('link', { name: 'View Signature Studio on GitHub' });
  expect(studio).toHaveTextContent('Updated');
  expect(studio).not.toHaveTextContent('stars');
});

test('counts years, companies, roles and repos beside the region map', () => {
  render(<App />);
  const region = within(screen.getByRole('region', { name: 'Middle East & Africa' }));
  expect(region.getByRole('img', { name: /Dot map of the Middle East and Africa/ })).toBeInTheDocument();
  const counters = region.getAllByRole('term').map(term => [term.textContent, term.parentElement?.querySelector('.sr-only')?.textContent]);
  expect(counters).toEqual([
    ['Years in tech', String(getCareerYears())],
    ['Companies', String(new Set(careerEntries.map(entry => entry.company)).size)],
    ['Roles', String(careerEntries.flatMap(entry => entry.roles).length)],
    ['Public repos', String(stats.githubStats.user.publicRepos)],
  ]);
});

test('shows the finished agent run straight away when motion is reduced', () => {
  render(<App />);
  const run = agentRun();
  expect(run.querySelector('.agent-run-done')).toHaveClass('is-done');
  expect(within(run).queryByRole('button', { name: 'Run again' })).toBeNull();
});

test('types the agent run through to production, celebrates, and can run again', () => {
  vi.useFakeTimers();
  allowMotion();
  render(<App />);
  const run = agentRun();
  const finished = () => run.querySelector('.agent-run-done.is-done');
  expect(finished()).toBeNull();
  for (let step = 0; step < 120 && !finished(); step++) act(() => vi.runOnlyPendingTimers());
  expect(finished()).not.toBeNull();
  expect(run.querySelector('.confetti')).not.toBeNull();
  fireEvent.click(within(run).getByRole('button', { name: 'Run again' }));
  expect(finished()).toBeNull();
});

test('opens Ask Copiloteer with Ctrl+K, answers, navigates by keyboard and returns focus', async () => {
  const user = userEvent.setup();
  render(<App />);
  const trigger = screen.getByRole('button', { name: 'Ask Copiloteer' });
  trigger.focus();
  await user.keyboard('{Control>}k{/Control}');
  const dialog = screen.getByRole('dialog', { name: 'Ask Copiloteer' });
  const input = within(dialog).getByRole('combobox', { name: 'Ask Copiloteer' });
  expect(dialog).toHaveAttribute('open');
  expect(input).toHaveFocus();

  const options = within(dialog).getAllByRole('option');
  expect(within(dialog).getByRole('group', { name: 'Go to' })).toContainElement(
    within(dialog).getByRole('option', { name: 'Career' })
  );
  expect(input).toHaveAttribute('aria-activedescendant', options[0].id);
  await user.keyboard('{ArrowDown}');
  expect(input).toHaveAttribute('aria-activedescendant', options[1].id);
  expect(options[1]).toHaveAttribute('aria-selected', 'true');
  await user.keyboard('{ArrowUp}{ArrowUp}');
  expect(input).toHaveAttribute('aria-activedescendant', options.at(-1)?.id);

  await user.type(input, 'based');
  expect(within(dialog).getAllByRole('option')).toHaveLength(1);
  expect(within(dialog).getByRole('option', { name: 'Where are you based?' })).toHaveAttribute('aria-selected', 'true');
  await user.keyboard('{Enter}');
  expect(dialog.querySelector('[aria-live="polite"]')).toHaveTextContent('Riyadh, Saudi Arabia. Originally from Egypt.');

  await user.clear(input);
  await user.type(input, 'zzz');
  expect(within(dialog).queryByText('Riyadh, Saudi Arabia. Originally from Egypt.')).not.toBeInTheDocument();
  expect(dialog.querySelector('[aria-live="polite"]')).toHaveTextContent('No matching suggestions.');
  expect(within(dialog).getByRole('link', { name: 'Ask me on LinkedIn' })).toHaveAttribute('href', 'https://www.linkedin.com/in/ahmedmagdy');

  await user.keyboard('{Escape}');
  expect(dialog).not.toHaveAttribute('open');
  expect(trigger).toHaveFocus();
});

test('jumps to a section and waves hello from the Ask palette', async () => {
  const scroll = vi.spyOn(window, 'scrollTo').mockImplementation(() => undefined);
  const user = userEvent.setup();
  render(<App />);
  const trigger = screen.getByRole('button', { name: 'Ask Copiloteer' });
  const dialog = screen.getByRole('dialog', { hidden: true });

  await user.click(trigger);
  await user.type(within(dialog).getByRole('combobox'), 'career{Enter}');
  expect(dialog).not.toHaveAttribute('open');
  await waitFor(() => expect(window.location.hash).toBe('#career'));

  await user.click(trigger);
  await user.type(within(dialog).getByRole('combobox'), 'salam');
  await user.click(within(dialog).getByRole('option', { name: 'Wave hello' }));
  expect(dialog).not.toHaveAttribute('open');
  expect(scroll).toHaveBeenCalledWith({ top: 0, behavior: 'auto' });
  const wave = screen.getByRole('button', { name: 'Wave hello' });
  await waitFor(() => expect(wave.querySelector('.confetti')).not.toBeNull());
});

test('defaults to Segoe typography, switches to editorial and remembers it, and switches back from the Ask palette', async () => {
  const user = userEvent.setup();
  render(<App />);
  const toggle = screen.getByRole('button', { name: 'Editorial typography' });
  expect(toggle).toHaveAttribute('aria-pressed', 'false');
  expect(document.documentElement.dataset.type).toBeUndefined();

  await user.click(toggle);
  expect(toggle).toHaveAttribute('aria-pressed', 'true');
  expect(document.documentElement.dataset.type).toBe('editorial');
  expect(localStorage.getItem('copiloteer-type')).toBe('editorial');

  await user.click(screen.getByRole('button', { name: 'Ask Copiloteer' }));
  await user.type(screen.getByRole('combobox', { name: 'Ask Copiloteer' }), 'font{Enter}');
  expect(toggle).toHaveAttribute('aria-pressed', 'false');
  expect(document.documentElement.dataset.type).toBeUndefined();
  expect(localStorage.getItem('copiloteer-type')).toBe('segoe');
});
