import { CSSProperties } from 'react';
import { HeadingSquiggle } from '../heading-squiggle';
import { AgentRun } from './agent-run';
import { FOCUS_AREAS } from './focus-areas';
import './what-i-do.css';

export const WhatIDo = () => (
    <section id="practice" className="what-i-do" aria-labelledby="practice-heading" tabIndex={-1}>
        <header data-reveal>
            <span className="chapter-number" aria-hidden="true">01</span>
            <p className="eyebrow">What I do</p>
            <h2 id="practice-heading">Prompt to production</h2>
            <HeadingSquiggle />
            <ul className="focus-areas" aria-label="Focus areas">
                {FOCUS_AREAS.map(({ name, icon: Icon }, index) => (
                    <li key={name} style={{ '--i': index } as CSSProperties}>
                        <Icon aria-hidden="true" /> {name}
                    </li>
                ))}
            </ul>
        </header>
        <AgentRun />
    </section>
);
