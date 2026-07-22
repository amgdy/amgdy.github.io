import React from 'react';
import { fireEvent, render, screen, within } from '@testing-library/react';
import App from './App';
import { getCareerYears } from './utils/career-duration';

test('renders Ahmed Magdy current professional profile', () => {
  render(<App />);

  expect(document.title).toBe('Ahmed Magdy | Senior Cloud & AI Apps Solution Engineer');
  expect(screen.getByRole('heading', { level: 1, name: 'Ahmed Magdy' })).toBeInTheDocument();
  const welcome = screen.getByText(/Greetings!/);
  expect(welcome).toHaveTextContent('مَرْحَبًا - Greetings!');
  expect(welcome.querySelector('img.greeting-wave')).toHaveAttribute('src', '/waving-hand.svg');
  expect(welcome).not.toHaveTextContent('👋');
  expect(screen.getByText(/Senior Cloud & AI Apps Solution Engineer at/)).toHaveTextContent(
    'Senior Cloud & AI Apps Solution Engineer at Microsoft'
  );
  expect(screen.getByText('Egypt', { selector: '.greeting-location > span' }).parentElement)
    .toHaveTextContent('Egypt · Saudi Arabia');
  expect(screen.getByText(new RegExp(`With over ${getCareerYears()} years`))).toBeInTheDocument();
  expect(screen.getByText(/At Microsoft, I work with technical leaders/)).toHaveTextContent(
    'Microsoft Foundry and AI models'
  );
  expect(screen.getByText(/My focus is practical/)).toBeInTheDocument();
  expect(screen.getByRole('list', { name: 'Areas of expertise' })).toHaveTextContent(
    'GitHub Copilot Microsoft Foundry AI Models'
  );
  expect(screen.getAllByRole('link', { name: 'LinkedIn' })).toHaveLength(2);
});

test('provides direct and accessible profile navigation', () => {
  render(<App />);

  const navigation = screen.getByRole('navigation', { name: 'Primary navigation' });
  expect(within(navigation).getByRole('link', { name: 'Profile' })).toHaveAttribute('aria-current', 'location');
  expect(within(navigation).getByRole('link', { name: 'Work' })).toHaveAttribute('href', '#work');
  expect(within(navigation).getByRole('link', { name: 'Career' })).toHaveAttribute('href', '#career');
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

test('shows current focus, verified public work, and a contact action', () => {
  render(<App />);

  const presence = screen.getByRole('region', { name: 'Writing, Talks & Open Source' });
  expect(within(presence).getByRole('heading', { name: 'Current Focus' })).toBeInTheDocument();
  expect(within(presence).getByRole('list', { name: 'Current areas of focus' })).toHaveTextContent(
    'Production AI applications GitHub Copilot & AI-assisted development Agentic coding loops Vibe coding & rapid prototyping Model serving Cloud-native modernization'
  );
  expect(within(presence).getByRole('link', { name: 'View GitHub Copilot Insights Dashboard on GitHub' })).toHaveAttribute(
    'href',
    'https://github.com/amgdy/github-copilot-insights-dashboard'
  );
  expect(within(presence).getByRole('link', { name: /Connect on LinkedIn/i })).toHaveAttribute(
    'href',
    'https://www.linkedin.com/in/ahmedmagdy'
  );
});

test('rounds career duration up from 2004', () => {
  expect(getCareerYears(new Date(2004, 0, 1))).toBe(1);
  expect(getCareerYears(new Date(2026, 11, 31))).toBe(23);
  expect(getCareerYears(new Date(2027, 0, 1))).toBe(24);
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
    'Senior Cloud & AI Solution Engineer for Innovative AI Applications': 1,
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
  fireEvent.click(screen.getByRole('button', { name: 'Scroll to career history' }));

  expect(scrollTo).toHaveBeenCalledWith({ behavior: 'smooth', top: 0 });
  expect(document.getElementById('career')).toBeInTheDocument();

  fireEvent.click(screen.getByRole('button', { name: 'Back to top' }));

  expect(scrollTo).toHaveBeenLastCalledWith({ behavior: 'smooth', top: 0 });
  expect(screen.getByRole('button', { name: 'Scroll to career history' })).toBeInTheDocument();
});
