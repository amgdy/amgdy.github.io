import { useEffect, useLayoutEffect, useState } from 'react';
import { FaChevronDown } from 'react-icons/fa';
import './App.css';
import { NavBar, NavSection } from './components/nav-bar/nav-bar';
import { Greeting } from './components/greetings/greetings';
import { ProfessionalPresence } from './components/professional-presence/professional-presence';
import { CareerSpine } from './components/career-history/career-spine';
import { Footer } from './components/footer/footer';
import { WhatIDo } from './components/what-i-do/what-i-do';
import { Region } from './components/region-map/region-map';
import { AskPalette } from './components/ask-palette/ask-palette';
import { TypeToggle } from './components/type-toggle/type-toggle';

function App() {
  const [scrollDirection, setScrollDirection] = useState<'down' | 'up'>('down');
  const [activeSection, setActiveSection] = useState<NavSection>('profile');

  useEffect(() => {
    const career = document.getElementById('career');
    const sections = (['profile', 'career', 'work'] as NavSection[])
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null);

    if (!career || sections.length === 0) {
      return;
    }

    const updateScrollState = () => {
      const careerTop = window.scrollY + career.getBoundingClientRect().top;
      const atEnd = window.scrollY > 1 &&
        window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1;

      if (careerTop > 0) {
        setScrollDirection(!atEnd && window.scrollY < careerTop - 120 ? 'down' : 'up');
      }

      if (window.scrollY <= 1 || atEnd) {
        setActiveSection(atEnd ? 'work' : 'profile');
        return;
      }

      const headerOffset = 120;
      const visibleSection = sections.reduce((active, section) => (
        section.getBoundingClientRect().top <= headerOffset ? section : active
      ), sections[0]);

      setActiveSection(visibleSection.id as NavSection);
    };

    updateScrollState();
    window.addEventListener('scroll', updateScrollState, { passive: true });
    window.addEventListener('resize', updateScrollState);

    return () => {
      window.removeEventListener('scroll', updateScrollState);
      window.removeEventListener('resize', updateScrollState);
    };
  }, []);

  useLayoutEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;

    const root = document.documentElement;
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          observer.unobserve(entry.target);
        }
      }
    }, { rootMargin: '0px 0px -12% 0px' });

    root.classList.add('reveal-ready');
    document.querySelectorAll('[data-reveal]').forEach(element => observer.observe(element));
    return () => {
      observer.disconnect();
      root.classList.remove('reveal-ready');
    };
  }, []);

  const handleScrollCue = () => {
    const prefersReducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const behavior = prefersReducedMotion ? 'auto' : 'smooth';

    if (scrollDirection === 'up') {
      window.scrollTo({ top: 0, behavior });
      setScrollDirection('down');
      return;
    }

    const career = document.getElementById('career');

    if (!career) {
      return;
    }

    career.scrollIntoView({ behavior, block: 'start' });
    setScrollDirection('up');
  };

  const scrollCueLabel = scrollDirection === 'down'
    ? 'Scroll to career history'
    : 'Back to top';

  return (
    <div className="App">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <NavBar activeSection={activeSection}>
        <div className="navbar-actions">
          <AskPalette />
          <TypeToggle />
          <button className="scroll-cue" type="button" aria-label={scrollCueLabel} title={scrollCueLabel}
            data-direction={scrollDirection} onClick={handleScrollCue}>
            <FaChevronDown aria-hidden="true" />
          </button>
        </div>
      </NavBar>
      <main id="main-content" tabIndex={-1}>
        <Greeting />
        <WhatIDo />
        <Region />
        <CareerSpine />
        <ProfessionalPresence />
      </main>
      <Footer />
    </div>
  );
}

export default App;
