import { useEffect, useEffectEvent, useState } from 'react';
import { FaRotateRight } from 'react-icons/fa6';
import { useInView } from '../../hooks/use-in-view';
import { useReducedMotion } from '../../hooks/use-reduced-motion';
import { useConfetti } from '../greetings/confetti';

const PROMPT = 'build an agent that triages support tickets';
const STEPS = [
    ['plan', 'retrieve → classify → route'],
    ['model', 'Microsoft Foundry'],
    ['tools', 'MCP · tickets, knowledge base'],
    ['evals', 'quality and safety checks passed'],
    ['deploy', 'Azure Container Apps'],
] as const;
const DONE = PROMPT.length + STEPS.length + 1;
const delayFor = (tick: number) => (tick === 0 ? 500 : tick < PROMPT.length ? 38 : 720);

export const AgentRun = () => {
    const reduced = useReducedMotion();
    const [ref, inView] = useInView<HTMLElement>();
    const [tick, setTick] = useState(0);
    const { confetti, fire } = useConfetti();
    const celebrate = useEffectEvent(fire);

    useEffect(() => {
        if (reduced || !inView || tick >= DONE) return;
        const timer = window.setTimeout(() => {
            setTick(tick + 1);
            if (tick + 1 === DONE) celebrate();
        }, delayFor(tick));
        return () => window.clearTimeout(timer);
    }, [reduced, inView, tick]);

    const shown = reduced ? DONE : tick;
    const typed = Math.min(shown, PROMPT.length);
    const finishedSteps = Math.max(0, shown - PROMPT.length);
    const done = shown >= DONE;

    return (
        <figure ref={ref} className="agent-run" data-reveal>
            <div className="agent-run-bar">
                <span className="agent-run-lights" aria-hidden="true"><i /><i /><i /></span>
                <span className="agent-run-title">agent run · example</span>
                {!reduced && (
                    <button type="button" onClick={() => setTick(0)}>
                        <FaRotateRight aria-hidden="true" /> <span className="agent-run-again">Run again</span>
                    </button>
                )}
            </div>
            <div className="agent-run-body" aria-hidden="true">
                <p className="agent-run-prompt">
                    <span>❯</span> {PROMPT.slice(0, typed)}
                    {typed < PROMPT.length && <span className="agent-run-caret" />}
                </p>
                <ol>
                    {STEPS.map(([label, detail], index) => {
                        const state = index < finishedSteps ? 'is-done'
                            : index === finishedSteps && typed === PROMPT.length ? 'is-running' : 'is-pending';
                        return (
                            <li key={label} className={state}>
                                <span className="agent-run-icon">{state === 'is-done' ? '◆' : '◇'}</span>
                                <span className="agent-run-label">{label}</span>
                                <span className="agent-run-detail">{detail}</span>
                            </li>
                        );
                    })}
                </ol>
                <p className={done ? 'agent-run-done is-done' : 'agent-run-done is-pending'}>
                    <span>✓ in production</span>
                    <span className="agent-run-live">live</span>
                    {confetti}
                </p>
            </div>
            <figcaption className="sr-only">
                Example agent run for the prompt “{PROMPT}”: {STEPS.map(([label, detail]) => `${label}, ${detail}`).join('; ')}; then in production.
            </figcaption>
        </figure>
    );
};
