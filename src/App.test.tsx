import React from 'react';
import { fireEvent, render, screen, within } from '@testing-library/react';
import App from './App';
import { getCareerDurationLabel, getCareerYears } from './utils/career-duration';

class TestPointerEvent extends MouseEvent {
  pointerId: number;
  pointerType: string;

  constructor(type: string, eventInit: PointerEventInit = {}) {
    super(type, eventInit);
    this.pointerId = eventInit.pointerId ?? 0;
    this.pointerType = eventInit.pointerType ?? '';
  }
}

Object.defineProperty(window, 'PointerEvent', {
  configurable: true,
  value: TestPointerEvent,
});

afterEach(() => {
  jest.restoreAllMocks();
  Object.defineProperty(window, 'scrollY', { configurable: true, value: 0 });
});

test('renders Ahmed Magdy current professional profile', () => {
  render(<App />);

  expect(document.title).toBe('Ahmed Magdy | Copiloteer & Cloud AI Solution Engineer');
  expect(screen.getByRole('heading', { level: 1, name: 'Ahmed Magdy' })).toBeInTheDocument();
  expect(screen.getByText('Copiloteer', { selector: '.greeting-brand' })).toBeInTheDocument();
  const welcome = screen.getByText(/Greetings!/);
  expect(welcome).toHaveTextContent('مَرْحَبًا - Greetings!');
  expect(welcome.querySelector('img.greeting-wave')).toHaveAttribute('src', '/waving-hand.svg');
  expect(welcome).not.toHaveTextContent('👋');
  expect(screen.getByText(/Senior Cloud & AI Apps Solution Engineer at/)).toHaveTextContent(
    'Senior Cloud & AI Apps Solution Engineer at Microsoft'
  );
  const profileMicrosoftLink = within(screen.getByRole('region', { name: 'Ahmed Magdy' }))
    .getByRole('link', { name: 'Microsoft' });
  expect(profileMicrosoftLink.querySelector('.microsoft-mark')?.children).toHaveLength(4);
  expect(screen.getByText(/From Egypt/, { selector: '.greeting-location > span' }).parentElement)
    .toHaveTextContent('From Egypt · Based in Saudi Arabia');
  const careerSummary = screen.getByText(new RegExp(`With ${getCareerDurationLabel()}`));
  expect(careerSummary).toHaveTextContent(
    'software engineering, cloud solution architecture, technical presales, and AI'
  );
  expect(careerSummary).toHaveTextContent('secure, scalable, production-ready applications');
  expect(careerSummary).not.toHaveTextContent('on Azure');
  const microsoftSummary = screen.getByText(/At Microsoft, I partner with technical leaders/);
  expect(microsoftSummary).toHaveTextContent(
    'build agentic AI solutions'
  );
  expect(microsoftSummary).toHaveTextContent(
    'modern engineering practices, DevOps, automation, and AI-assisted development'
  );
  expect(microsoftSummary).not.toHaveTextContent('Microsoft Foundry');
  expect(microsoftSummary).not.toHaveTextContent('GitHub Actions');
  expect(microsoftSummary).not.toHaveTextContent('GitHub Copilot');
  const expertise = screen.getByRole('list', { name: 'Areas of expertise' });
  expect(within(expertise).getAllByRole('listitem').map((item) => item.textContent?.trim())).toEqual([
    'Agentic AI',
    'Cloud Architecture',
    'App Modernization',
    'DevOps & Automation',
    'Developer Productivity',
    'Software Engineering',
  ]);
  const technologyStack = screen.getByRole('list', { name: 'Technologies, products, and solutions' });
  expect(within(technologyStack).getAllByRole('listitem').map((item) => item.textContent?.trim())).toEqual([
    'Microsoft Azure',
    'Microsoft Foundry',
    'GitHub Copilot',
    'GitHub Actions',
    'Azure DevOps',
    'Microsoft Copilot Studio',
    'Azure OpenAI Service',
    'Azure AI Search',
    'Azure Kubernetes Service',
    'Azure API Management',
    'Azure Logic Apps',
    'Microsoft Entra ID',
    'Microsoft Agent Framework',
    'Semantic Kernel',
    'Visual Studio Code',
    'Model Context Protocol',
    '.NET',
    'ASP.NET Core',
    'React',
    'TypeScript',
    'JavaScript',
    'Python',
    'C#',
  ]);
  const stackToggle = screen.getByRole('button', { name: 'Pause technology stack' });
  fireEvent.click(stackToggle);
  expect(screen.getByRole('button', { name: 'Resume technology stack' })).toBeInTheDocument();
  expect(document.querySelector('.greeting-stack-track')).toHaveClass('is-paused');
  expect(screen.getAllByRole('link', { name: 'LinkedIn' })).toHaveLength(2);
});

test('drags the technology stack and resumes automatic movement after release', () => {
  render(<App />);

  const viewport = screen.getByRole('group', { name: 'Draggable technology stack' });
  const dragLayer = viewport.querySelector('.greeting-stack-drag') as HTMLElement;
  const track = viewport.querySelector('.greeting-stack-track');
  const setPointerCapture = jest.fn();
  const releasePointerCapture = jest.fn();
  Object.defineProperties(viewport, {
    setPointerCapture: { configurable: true, value: setPointerCapture },
    releasePointerCapture: { configurable: true, value: releasePointerCapture },
  });

  fireEvent.pointerDown(viewport, { button: 0, clientX: 200, pointerId: 7, pointerType: 'mouse' });
  expect(viewport).toHaveClass('is-dragging');
  expect(setPointerCapture).toHaveBeenCalledTimes(1);

  fireEvent.pointerMove(viewport, { clientX: 280, pointerId: 7, pointerType: 'mouse' });
  expect(dragLayer.style.getPropertyValue('--stack-drag-offset')).toBe('80px');

  fireEvent.pointerUp(viewport, { clientX: 280, pointerId: 7, pointerType: 'mouse' });
  expect(viewport).not.toHaveClass('is-dragging');
  expect(track).not.toHaveClass('is-paused');
  expect(releasePointerCapture).toHaveBeenCalledTimes(1);
});

test('provides direct and accessible profile navigation', () => {
  render(<App />);

  const navigation = screen.getByRole('navigation', { name: 'Primary navigation' });
  expect(within(navigation).getByRole('link', { name: 'Profile' })).toHaveAttribute('aria-current', 'location');
  expect(within(navigation).getByRole('link', { name: 'Work' })).toHaveAttribute('href', '#work');
  expect(within(navigation).getByRole('link', { name: 'Career' })).toHaveAttribute('href', '#career');
  expect(navigation.querySelectorAll('svg')).toHaveLength(3);
  expect(screen.getByRole('link', { name: 'Ahmed Magdy profile' })).toHaveAttribute('href', '#profile');
  expect(screen.getByRole('link', { name: 'Skip to content' })).toHaveAttribute('href', '#main-content');

  const socialNavigation = screen.getByRole('navigation', { name: 'Social links' });
  expect(within(socialNavigation).getByRole('link', { name: 'GitHub' })).toHaveAttribute(
    'href',
    'https://github.com/amgdy'
  );
});

test('marks the visible page section as current in the primary navigation', () => {
  render(<App />);

  const work = document.getElementById('work');
  const career = document.getElementById('career');

  expect(work).not.toBeNull();
  expect(career).not.toBeNull();

  Object.defineProperty(window, 'scrollY', { configurable: true, value: 500 });
  jest.spyOn(work as HTMLElement, 'getBoundingClientRect').mockReturnValue({ top: 80 } as DOMRect);
  jest.spyOn(career as HTMLElement, 'getBoundingClientRect').mockReturnValue({ top: 900 } as DOMRect);
  fireEvent.scroll(window);

  expect(screen.getByRole('link', { name: 'Work' })).toHaveAttribute('aria-current', 'location');
  expect(screen.getByRole('link', { name: 'Profile' })).not.toHaveAttribute('aria-current');

  Object.defineProperty(window, 'scrollY', { configurable: true, value: 0 });
});

test('shows verified public work and a contact action without a current-focus block', () => {
  render(<App />);

  const presence = screen.getByRole('region', { name: 'Open Source & Community' });
  expect(within(presence).queryByRole('heading', { name: 'Current Focus' })).not.toBeInTheDocument();
  expect(within(presence).getByRole('link', { name: 'View GitHub Copilot Insights Dashboard on GitHub' })).toHaveAttribute(
    'href',
    'https://github.com/amgdy/github-copilot-insights-dashboard'
  );
  expect(within(presence).getByRole('link', { name: 'View all repositories on GitHub' })).toHaveAttribute(
    'href',
    'https://github.com/amgdy?tab=repositories'
  );
  const career = screen.getByRole('region', { name: 'Cloud AI Career Stack' });
  const contact = screen.getByRole('region', { name: 'Start a conversation' });
  expect(career.compareDocumentPosition(contact) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  expect(within(contact).getByRole('link', { name: /Connect on LinkedIn/i })).toHaveAttribute(
    'href',
    'https://www.linkedin.com/in/ahmedmagdy'
  );
});

test('calculates elapsed career years from 2004', () => {
  expect(getCareerYears(new Date(2004, 0, 1))).toBe(0);
  expect(getCareerYears(new Date(2026, 11, 31))).toBe(22);
  expect(getCareerYears(new Date(2027, 0, 1))).toBe(23);
  expect(getCareerDurationLabel(new Date(2024, 0, 1))).toBe('two decades');
  expect(getCareerDurationLabel(new Date(2026, 0, 1))).toBe('more than two decades');
  expect(getCareerDurationLabel(new Date(2034, 0, 1))).toBe('three decades');
});

test('renders the social footer with location and current copyright year', () => {
  render(<App />);

  const footer = screen.getByRole('contentinfo');
  expect(within(footer).getByText('Saudi Arabia')).toBeInTheDocument();
  expect(within(footer).getByRole('navigation', { name: 'Footer social links' })).toBeInTheDocument();
  expect(within(footer).getByText(String(new Date().getFullYear()))).toBeInTheDocument();
  expect(within(footer).getByRole('link', { name: 'GitHub' })).toHaveAttribute(
    'href',
    'https://github.com/amgdy'
  );
});

test('renders Cloud AI Career Stack as the complete career history', () => {
  render(<App />);

  const careerHistory = screen.getByRole('region', { name: 'Cloud AI Career Stack' });
  const expectedRoleCounts: Record<string, number> = {
    'Senior Cloud & AI Apps Solution Engineer': 1,
    'Senior Azure Technology Specialist - Digital & App Innovation': 1,
    'Cloud Solution Architect - Engineering (App Innovation)': 1,
    'Senior Customer Engineer - AppDev': 1,
    'Senior Premier Field Engineer': 1,
    'Premier Field Engineer': 1,
    'Team Leader': 1,
    'Senior Software Engineer': 2,
    'Technical Team Leader': 1,
    'Senior Web Developer': 1,
    'Technical Support': 1,
  };

  Object.entries(expectedRoleCounts).forEach(([role, count]) => {
    expect(within(careerHistory).getAllByText(role)).toHaveLength(count);
  });

  expect(within(careerHistory).getByRole('link', { name: 'Microsoft' })).toHaveAttribute(
    'href',
    'https://www.microsoft.com/'
  );
  const latestRole = within(careerHistory)
    .getByText('Senior Cloud & AI Apps Solution Engineer')
    .closest('.career-cloud-stack-current');
  expect(latestRole).not.toBeNull();
  expect(latestRole?.querySelector('.career-cloud-stack-current-location .country-flag')).toBeInTheDocument();
  expect(latestRole).toHaveTextContent('Saudi Arabia');
  expect(within(careerHistory).getByRole('group', { name: 'Career summary' })).toHaveTextContent(
    `${getCareerYears()} years of experience`
  );
  ['Senior Premier Field Engineer', 'Premier Field Engineer'].forEach((roleName) => {
    const role = within(careerHistory).getByText(roleName).closest('li');
    expect(role).not.toBeNull();
    expect(role).toHaveTextContent('Saudi Arabia');
    expect(role?.querySelector('.career-cloud-stack-role .country-flag')).toBeInTheDocument();
  });
  ['Senior Web Developer', 'Technical Support'].forEach((roleName) => {
    const role = within(careerHistory).getByText(roleName).closest('li');
    expect(role).not.toBeNull();
    expect(role).toHaveTextContent('Egypt');
    expect(role?.querySelector('.career-cloud-stack-layer--foundation .country-flag')).toBeInTheDocument();
  });
  expect(within(careerHistory).getAllByRole('link', { name: 'SURE International Technology' })).toHaveLength(2);
  expect(within(careerHistory).getByRole('link', { name: 'ITWORX' })).toHaveAttribute(
    'href',
    'https://www.itworx.com/'
  );
  expect(screen.queryByRole('group', { name: 'Career design preview' })).not.toBeInTheDocument();
});

test('scrolls down to career history and back to the top from the floating cue', () => {
  const scrollTo = jest.spyOn(window, 'scrollTo').mockImplementation(() => undefined);

  render(<App />);
  const career = document.getElementById('career');

  expect(career).not.toBeNull();
  jest.spyOn(career as HTMLElement, 'getBoundingClientRect').mockReturnValue({ top: 720 } as DOMRect);
  fireEvent.click(screen.getByRole('button', { name: 'Scroll to career history' }));

  expect(scrollTo).toHaveBeenCalledWith({ behavior: 'smooth', top: 720 });

  fireEvent.click(screen.getByRole('button', { name: 'Back to top' }));

  expect(scrollTo).toHaveBeenLastCalledWith({ behavior: 'smooth', top: 0 });
  expect(screen.getByRole('button', { name: 'Scroll to career history' })).toBeInTheDocument();
});
