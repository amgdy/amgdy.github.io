import React, { useEffect, useState } from 'react';
import { FaChevronDown, FaChevronUp } from 'react-icons/fa';
import './App.css';
import { NavBar } from './components/nav-bar/nav-bar';
import { Greeting } from './components/greetings/greetings';
import { CareerCloudAiStack } from './components/career-history/career-history';

function App() {
  const [scrollDirection, setScrollDirection] = useState<'down' | 'up'>('down');

  useEffect(() => {
    document.title = 'Ahmed Magdy | Senior Cloud & AI Apps Solution Engineer';
  }, []);

  useEffect(() => {
    const career = document.getElementById('career');

    if (!career) {
      return;
    }

    const updateScrollDirection = () => {
      const careerTop = window.scrollY + career.getBoundingClientRect().top;

      if (careerTop > 0) {
        setScrollDirection(window.scrollY < careerTop - 120 ? 'down' : 'up');
      }
    };

    updateScrollDirection();
    window.addEventListener('scroll', updateScrollDirection, { passive: true });
    window.addEventListener('resize', updateScrollDirection);

    return () => {
      window.removeEventListener('scroll', updateScrollDirection);
      window.removeEventListener('resize', updateScrollDirection);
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

    window.scrollTo({
      top: window.scrollY + career.getBoundingClientRect().top,
      behavior,
    });
    setScrollDirection('up');
  };

  const scrollCueLabel = scrollDirection === 'down'
    ? 'Scroll to career history'
    : 'Back to top';

  return (
    <div className="App">
      <NavBar />
      <main>
        <Greeting />
        <CareerCloudAiStack />
      </main>
      <button
        className={`scroll-cue scroll-cue--${scrollDirection}`}
        type="button"
        aria-label={scrollCueLabel}
        title={scrollCueLabel}
        onClick={handleScrollCue}
      >
        {scrollDirection === 'down'
          ? <FaChevronDown aria-hidden="true" />
          : <FaChevronUp aria-hidden="true" />}
      </button>
    </div>
  );
}

export default App;
