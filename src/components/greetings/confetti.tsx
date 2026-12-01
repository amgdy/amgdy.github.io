import { CSSProperties, useEffect, useRef, useState } from 'react';

const COLORS = ['#a4ffdb', '#9dcaff', '#d3bdf7', '#ffd39a', '#ff9f8a'];
const EMOJI = ['🚀', '✨', '🤖', '💡', '🎉', '👋'];
const PIECES_PER_BURST = 18;
export const BURST_DURATION_MS = 1400;

interface Piece {
    id: number;
    style: CSSProperties;
    emoji?: string;
}

const createBurst = (): Piece[] => Array.from({ length: PIECES_PER_BURST }, (_, id) => {
    const angle = (id / PIECES_PER_BURST) * Math.PI * 2 + Math.random() * .5;
    const distance = 70 + Math.random() * 90;
    const isEmoji = id % 3 === 0;

    return {
        id,
        emoji: isEmoji ? EMOJI[(id / 3) % EMOJI.length] : undefined,
        style: {
            '--dx': `${Math.cos(angle) * distance}px`,
            '--dy': `${Math.sin(angle) * distance * .75 - 40}px`,
            '--spin': `${(Math.random() - .5) * 720}deg`,
            '--color': COLORS[id % COLORS.length],
            '--delay': `${Math.random() * 90}ms`,
        } as CSSProperties,
    };
});

export const useConfetti = () => {
    const [bursts, setBursts] = useState<{ id: number; pieces: Piece[] }[]>([]);
    const timers = useRef(new Set<number>());

    useEffect(() => () => timers.current.forEach(window.clearTimeout), []);

    const fire = () => {
        const id = Date.now() + Math.random();
        const burst = { id, pieces: createBurst() };
        setBursts(current => [...current.slice(-2), burst]);
        const timer = window.setTimeout(() => {
            timers.current.delete(timer);
            setBursts(current => current.filter(burst => burst.id !== id));
        }, BURST_DURATION_MS);
        timers.current.add(timer);
    };

    const confetti = bursts.map(burst => (
        <span key={burst.id} className="confetti" aria-hidden="true">
            {burst.pieces.map(piece => (
                <span key={piece.id} className={piece.emoji ? 'confetti-piece is-emoji' : 'confetti-piece'} style={piece.style}>
                    {piece.emoji}
                </span>
            ))}
        </span>
    ));

    return { confetti, fire };
};
