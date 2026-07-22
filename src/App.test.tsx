import React from 'react';
import { fireEvent, render, screen, within } from '@testing-library/react';
import App from './App';

test('renders Ahmed Magdy current professional profile', () => {
  render(<App />);

  expect(screen.getByRole('heading', { level: 1, name: 'Ahmed Magdy' })).toBeInTheDocument();
  const welcome = screen.getByText(/Greetings!/);
  expect(welcome).toHaveTextContent('مَرْحَبًا - Greetings!');
  expect(welcome.querySelector('img.greeting-wave')).toHaveAttribute('src', '/waving-hand.svg');
  expect(welcome).not.toHaveTextContent('👋');
  expect(screen.getByText(/Senior Cloud & AI Apps Solution Engineer at/)).toHaveTextContent(
    'Senior Cloud & AI Apps Solution Engineer at Microsoft'
  );
  expect(screen.getByText(/With over 22 years/)).toBeInTheDocument();
  expect(screen.getByText(/At Microsoft, I work with technical leaders/)).toHaveTextContent(
    'Microsoft Foundry and AI models'
  );
  expect(screen.getByText(/My focus is practical/)).toBeInTheDocument();
  expect(screen.getByRole('list', { name: 'Areas of expertise' })).toHaveTextContent(
    'GitHub Copilot Microsoft Foundry AI Models'
  );
  expect(screen.getByRole('link', { name: 'LinkedIn' })).toHaveAttribute(
    'href',
    'https://www.linkedin.com/in/ahmedmagdy'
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
