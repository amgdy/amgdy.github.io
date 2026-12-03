import { CSSProperties, KeyboardEvent, useEffect, useEffectEvent, useId, useMemo, useRef, useState, useSyncExternalStore } from 'react';
import type { IconType } from 'react-icons';
import { FaFont, FaGithub, FaHashtag, FaLinkedin, FaRegCommentDots } from 'react-icons/fa';
import { FaArrowUpRightFromSquare, FaMagnifyingGlass, FaXTwitter } from 'react-icons/fa6';
import { VscSparkleFilled } from 'react-icons/vsc';
import { PROFILE, profileLink } from '../../data/profile';
import { prefersReducedMotion, useReducedMotion } from '../../hooks/use-reduced-motion';
import { toggleTypography } from '../../hooks/use-typography';
import { CAREER_START_YEAR, getCareerYears } from '../../utils/career-duration';
import { careerEntries } from '../career-history/career-data';
import { careerRoles } from '../career-history/career-visual-data';
import { WAVE_EVENT } from '../greetings/greetings';
import { FOCUS_AREAS } from '../what-i-do/focus-areas';
import './ask-palette.css';

type Group = 'Ask' | 'Go to' | 'Links' | 'Theme';
type Command = { id: string; group: Group; label: string; keywords: string; icon: IconType } & (
    | { kind: 'answer'; answer: string }
    | { kind: 'jump'; target: string }
    | { kind: 'link'; href: string }
    | { kind: 'wave' }
    | { kind: 'typography' }
);

const companies = new Set(careerEntries.map(entry => entry.company)).size;

const COMMANDS: Command[] = [
    { id: 'what', group: 'Ask', label: 'What do you do?', keywords: 'role job work microsoft', icon: FaRegCommentDots, kind: 'answer',
        answer: `${PROFILE.jobTitle} at ${PROFILE.employer.name}. I help ${PROFILE.helps}.` },
    { id: 'where', group: 'Ask', label: 'Where are you based?', keywords: 'location city country riyadh saudi egypt', icon: FaRegCommentDots, kind: 'answer',
        answer: `${PROFILE.city}, ${PROFILE.country}. Originally from ${PROFILE.origin}.` },
    { id: 'stack', group: 'Ask', label: "What's your stack?", keywords: 'skills tools tech languages', icon: FaRegCommentDots, kind: 'answer',
        answer: `${FOCUS_AREAS.map(area => area.name).join(', ')}.` },
    { id: 'years', group: 'Ask', label: 'How long have you been in tech?', keywords: 'experience years career', icon: FaRegCommentDots, kind: 'answer',
        answer: `Since ${CAREER_START_YEAR}. That's ${getCareerYears()} years, ${companies} companies and ${careerRoles.length} roles.` },
    { id: 'wave', group: 'Ask', label: 'Wave hello', keywords: 'hi hello salam مرحبا confetti', icon: VscSparkleFilled, kind: 'wave' },
    { id: 'practice', group: 'Go to', label: 'What I do', keywords: 'practice focus agent', icon: FaHashtag, kind: 'jump', target: 'practice' },
    { id: 'region', group: 'Go to', label: 'Region', keywords: 'map middle east africa mea', icon: FaHashtag, kind: 'jump', target: 'region' },
    { id: 'career', group: 'Go to', label: 'Career', keywords: 'timeline history', icon: FaHashtag, kind: 'jump', target: 'career' },
    { id: 'work', group: 'Go to', label: 'Open source', keywords: 'projects github repos work', icon: FaHashtag, kind: 'jump', target: 'work' },
    { id: 'linkedin', group: 'Links', label: 'LinkedIn', keywords: 'contact connect message', icon: FaLinkedin, kind: 'link', href: profileLink('LinkedIn') },
    { id: 'github', group: 'Links', label: 'GitHub', keywords: 'code repos', icon: FaGithub, kind: 'link', href: profileLink('GitHub') },
    { id: 'x', group: 'Links', label: 'X', keywords: 'twitter', icon: FaXTwitter, kind: 'link', href: profileLink('X') },
    { id: 'typography', group: 'Theme', label: 'Switch typography', keywords: 'font type theme segoe editorial design',
        icon: FaFont, kind: 'typography' },
];
const GROUPS: Group[] = ['Ask', 'Go to', 'Links', 'Theme'];

const matches = (command: Command, query: string) => {
    const haystack = `${command.label} ${command.keywords} ${command.group}`.toLowerCase();
    return query.toLowerCase().split(/\s+/).filter(Boolean).every(term => haystack.includes(term));
};

const isMac = () => /Mac|iPhone|iPad/.test(navigator.userAgent);
const subscribeToPlatform = () => () => undefined;
// Pre-rendered HTML shows Ctrl K; Apple devices switch to ⌘K right after hydration.
const useShortcutLabel = () =>
    useSyncExternalStore(subscribeToPlatform, () => (isMac() ? '⌘K' : 'Ctrl K'), () => 'Ctrl K');

const TypedAnswer = ({ text }: { text: string }) => {
    const reduced = useReducedMotion();
    const [count, setCount] = useState(0);

    useEffect(() => {
        if (reduced) return;
        const timer = window.setInterval(() => setCount(current => {
            if (current >= text.length) window.clearInterval(timer);
            return Math.min(text.length, current + 2);
        }), 22);
        return () => window.clearInterval(timer);
    }, [reduced, text]);

    const shown = reduced ? text.length : count;
    return (
        <p className={shown < text.length ? 'ask-answer-text is-typing' : 'ask-answer-text'} aria-hidden="true">
            {text.slice(0, shown)}
        </p>
    );
};

export const AskPalette = () => {
    const [query, setQuery] = useState('');
    const [active, setActive] = useState(0);
    const [answer, setAnswer] = useState<Extract<Command, { kind: 'answer' }> | null>(null);
    const dialogRef = useRef<HTMLDialogElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);
    const resultsRef = useRef<HTMLDivElement>(null);
    const returnFocus = useRef<HTMLElement | null>(null);
    const baseId = useId();
    const shortcut = useShortcutLabel();

    const results = useMemo(() => COMMANDS.filter(command => matches(command, query)), [query]);
    const activeCommand = results[Math.min(active, results.length - 1)];
    const optionId = (command: Command) => `${baseId}-${command.id}`;

    // jsdom has no showModal/close, so fall back to toggling the open attribute.
    const show = () => {
        const dialog = dialogRef.current;
        if (!dialog || dialog.open) return;
        returnFocus.current = document.activeElement as HTMLElement | null;
        setQuery('');
        setActive(0);
        setAnswer(null);
        if (typeof dialog.showModal === 'function') dialog.showModal(); else dialog.setAttribute('open', '');
        if (resultsRef.current) resultsRef.current.scrollTop = 0;
        inputRef.current?.focus();
    };
    const hide = () => {
        const dialog = dialogRef.current;
        if (!dialog?.open) return;
        if (typeof dialog.close === 'function') dialog.close(); else dialog.removeAttribute('open');
        returnFocus.current?.focus?.();
    };

    const onShortcut = useEffectEvent((event: globalThis.KeyboardEvent) => {
        if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
            event.preventDefault();
            if (dialogRef.current?.open) hide(); else show();
        }
    });
    const onBackdrop = useEffectEvent((event: globalThis.MouseEvent) => {
        if (event.target === dialogRef.current) hide();
    });
    useEffect(() => {
        const dialog = dialogRef.current;
        const keyListener = (event: globalThis.KeyboardEvent) => onShortcut(event);
        const clickListener = (event: globalThis.MouseEvent) => onBackdrop(event);
        window.addEventListener('keydown', keyListener);
        dialog?.addEventListener('click', clickListener);
        return () => {
            window.removeEventListener('keydown', keyListener);
            dialog?.removeEventListener('click', clickListener);
        };
    }, []);

    const choose = (command: Command) => {
        if (command.kind === 'answer') {
            setAnswer(command);
            if (resultsRef.current) resultsRef.current.scrollTop = 0;
            return;
        }
        hide();
        if (command.kind === 'typography') {
            toggleTypography();
        } else if (command.kind === 'wave') {
            const animate = !prefersReducedMotion() && window.scrollY > 200;
            window.scrollTo({ top: 0, behavior: 'auto' });
            window.setTimeout(() => window.dispatchEvent(new CustomEvent(WAVE_EVENT)), animate ? 600 : 0);
        }
    };

    const onQuery = (value: string) => {
        const term = value.trim().toLowerCase();
        setQuery(value);
        setAnswer(null);
        setActive(Math.max(0, COMMANDS.filter(command => matches(command, value))
            .findIndex(command => term && command.label.toLowerCase().startsWith(term))));
    };

    const onInputKey = (event: KeyboardEvent<HTMLInputElement>) => {
        const move = { ArrowDown: 1, ArrowUp: -1 }[event.key];
        if (move && results.length) {
            event.preventDefault();
            const next = (Math.min(active, results.length - 1) + move + results.length) % results.length;
            setActive(next);
            document.getElementById(optionId(results[next]))?.scrollIntoView?.({ block: 'nearest' });
        } else if (event.key === 'Enter') {
            event.preventDefault();
            if (activeCommand) document.getElementById(optionId(activeCommand))?.click();
        } else if (event.key === 'Escape') {
            event.preventDefault();
            hide();
        }
    };

    return (
        <>
            <button type="button" className="ask-trigger" onClick={show} aria-haspopup="dialog"
                aria-label="Ask Copiloteer" aria-keyshortcuts="Meta+K Control+K" title={`Ask Copiloteer (${shortcut})`}>
                <VscSparkleFilled aria-hidden="true" />
                <span className="ask-trigger-label" aria-hidden="true">Ask</span>
                <kbd aria-hidden="true">{shortcut}</kbd>
            </button>
            <dialog ref={dialogRef} className="ask-palette" aria-labelledby={`${baseId}-title`}>
                <div className="ask-panel">
                    <h2 id={`${baseId}-title`} className="sr-only">Ask Copiloteer</h2>
                    <div className="ask-search">
                        <FaMagnifyingGlass aria-hidden="true" />
                        <input ref={inputRef} name="command" type="text" role="combobox" value={query} autoComplete="off" spellCheck={false}
                            placeholder="Ask Copiloteer or jump to…" aria-label="Ask Copiloteer"
                            aria-expanded="true" aria-controls={`${baseId}-list`} aria-autocomplete="list"
                            aria-activedescendant={activeCommand ? optionId(activeCommand) : undefined}
                            onChange={event => onQuery(event.target.value)} onKeyDown={onInputKey} />
                        <button type="button" className="ask-esc" onClick={hide} aria-label="Close">esc</button>
                    </div>
                    <div className="ask-results" ref={resultsRef}>
                        {answer && (
                            <div className="ask-answer" key={answer.id}>
                                <span className="ask-answer-avatar" aria-hidden="true"><VscSparkleFilled /></span>
                                <div>
                                    <p className="ask-answer-question" aria-hidden="true">{answer.label}</p>
                                    <TypedAnswer text={answer.answer} />
                                </div>
                            </div>
                        )}
                        <p className="sr-only" aria-live="polite">{answer?.answer ?? (!results.length ? 'No matching suggestions.' : '')}</p>
                        <div className="ask-list" id={`${baseId}-list`} role="listbox" aria-label="Suggestions">
                            {GROUPS.map(group => {
                                const items = results.filter(command => command.group === group);
                                if (!items.length) return null;
                                return (
                                    <fieldset key={group} className="ask-group">
                                        <legend className="ask-group-label">{group}</legend>
                                        {items.map(command => {
                                            const Icon = command.icon;
                                            const index = results.indexOf(command);
                                            const selected = command === activeCommand;
                                            const Option = command.kind === 'jump' || command.kind === 'link' ? 'a' : 'button';
                                            const action = command.kind === 'jump' ? { href: `#${command.target}` }
                                                : command.kind === 'link' ? { href: command.href, target: '_blank', rel: 'noreferrer' }
                                                : { type: 'button' as const };
                                            return (
                                                <Option {...action} key={command.id} id={optionId(command)} role="option" aria-selected={selected} tabIndex={-1}
                                                    className={selected ? 'ask-option is-active' : 'ask-option'}
                                                    style={{ '--i': index } as CSSProperties}
                                                    onMouseMove={() => index !== active && setActive(index)}
                                                    onMouseDown={event => { if (event.button === 0) event.preventDefault(); }} onClick={() => choose(command)}>
                                                    <Icon aria-hidden="true" />
                                                    <span>{command.label}</span>
                                                    <span className="ask-option-end" aria-hidden="true">
                                                        {command.kind === 'link' && <FaArrowUpRightFromSquare />}
                                                        {selected && <kbd>↵</kbd>}
                                                    </span>
                                                </Option>
                                            );
                                        })}
                                    </fieldset>
                                );
                            })}
                        </div>
                        {!results.length && (
                            <p className="ask-empty">
                                No match yet. <a href={profileLink('LinkedIn')} target="_blank" rel="noreferrer">Ask me on LinkedIn</a>
                            </p>
                        )}
                    </div>
                    <p className="ask-hints" aria-hidden="true">
                        <span><kbd>↑</kbd><kbd>↓</kbd> move</span><span><kbd>↵</kbd> choose</span><span><kbd>esc</kbd> close</span>
                    </p>
                </div>
            </dialog>
        </>
    );
};
