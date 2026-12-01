import { CSSProperties, PointerEvent, AnimationEvent, useEffect, useEffectEvent, useState } from 'react';
import { FaArrowDown, FaLinkedin } from 'react-icons/fa';
import { careerRoles } from '../career-history/career-visual-data';
import { EmployerLink } from '../career-history/employer-link';
import { CountryFlag } from '../country-flag/country-flag';
import { prefersReducedMotion } from '../../hooks/use-reduced-motion';
import { useConfetti } from './confetti';
import './greetings.css';

export const WAVE_EVENT = 'copiloteer:wave';

const [currentRole] = careerRoles;

const hop = (event: PointerEvent<HTMLSpanElement>) => {
    const letter = event.target as HTMLElement;
    if (letter.classList.contains('bouncy-glyph') && !prefersReducedMotion()) letter.classList.add('is-hopping');
};

const land = (event: AnimationEvent<HTMLSpanElement>) => {
    (event.target as HTMLElement).classList.remove('is-hopping');
};

const BouncyWord = ({ word, offset }: { word: string; offset: number }) => (
    <span className="bouncy-word" aria-hidden="true" onPointerOver={hop} onAnimationEnd={land}>
        {[...word].map((letter, index) => (
            <span key={index} className="bouncy-letter" style={{ '--i': offset + index } as CSSProperties}>
                <span className="bouncy-glyph">{letter}</span>
            </span>
        ))}
    </span>
);

export const Greeting = () => {
    const [waves, setWaves] = useState(0);
    const { confetti, fire } = useConfetti();

    const sayHello = () => {
        setWaves(count => count + 1);
        fire();
    };

    const onWaveRequest = useEffectEvent(sayHello);
    useEffect(() => {
        const listener = () => onWaveRequest();
        window.addEventListener(WAVE_EVENT, listener);
        return () => window.removeEventListener(WAVE_EVENT, listener);
    }, []);

    return (
        <section id="profile" className="greeting" aria-labelledby="greeting-heading" tabIndex={-1}>
            <div className="greeting-stage">
                <div className="greeting-copy">
                    <p className="eyebrow greeting-brand">
                        <button type="button" className="wave-button" aria-label="Wave hello" title="Wave hello" onClick={sayHello}>
                            <img key={waves} className="wave-hand" src="/waving-hand.svg" alt="" width="32" height="32" />
                            {confetti}
                        </button>
                        <span lang="ar" dir="rtl">مَرْحَبًا</span> / Copiloteer
                    </p>
                    <h1 id="greeting-heading">
                        <span className="sr-only">Ahmed Magdy</span>
                        <BouncyWord word="Ahmed" offset={0} />{' '}
                        <em><BouncyWord word="Magdy" offset={5} /></em>
                    </h1>
                    <p className="greeting-title">{currentRole.title} at{' '}
                        <EmployerLink employer={currentRole} />
                    </p>
                    <p className="greeting-bio">
                        I work with engineering teams across the Middle East and Africa<span className="ghost-caret" aria-hidden="true" />
                        <span className="ghost-suggestion"> to bring AI apps and agents into production.</span>
                        <kbd className="ghost-tab" aria-hidden="true">Tab</kbd>
                    </p>
                    <div className="greeting-actions">
                        <a href="#career">Career timeline <FaArrowDown aria-hidden="true" /></a>
                        <a href="https://www.linkedin.com/in/ahmedmagdy" target="_blank" rel="noreferrer">
                            <FaLinkedin aria-hidden="true" /> Connect on LinkedIn
                        </a>
                    </div>
                </div>
                <figure className="portrait-plate">
                    <div className="portrait-field">
                        <span className="portrait-index" aria-hidden="true">AM / 001</span>
                        <span className="portrait-sparkle" aria-hidden="true">✦</span>
                        <span className="portrait-sparkle" aria-hidden="true">✦</span>
                        <span className="portrait-sparkle" aria-hidden="true">✧</span>
                        <div className="portrait-system">
                            <span className="portrait-orbit" aria-hidden="true" />
                            <img alt="Ahmed Magdy" src="/portrait-460.webp"
                                srcSet="/portrait-240.webp 240w, /portrait-460.webp 460w"
                                sizes="(max-width: 700px) 48vw, 260px" height="460" width="460" />
                        </div>
                        <span className="portrait-monogram" aria-hidden="true">am.</span>
                    </div>
                    <figcaption>
                        <span><CountryFlag country="Egypt" /> From Egypt</span>
                        <span><CountryFlag country="Saudi Arabia" /> Riyadh, Saudi Arabia</span>
                    </figcaption>
                </figure>
            </div>
        </section>
    );
};
