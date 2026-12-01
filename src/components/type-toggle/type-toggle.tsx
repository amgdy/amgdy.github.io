import { MouseEvent } from 'react';
import { toggleTypography, useTypography } from '../../hooks/use-typography';
import './type-toggle.css';

export const TypeToggle = () => {
    const type = useTypography();
    const editorial = type === 'editorial';
    const title = editorial ? 'Editorial typography. Switch to Segoe' : 'Segoe typography (default). Switch to editorial';

    // Keyboard clicks report clientX/Y as 0, so reveal from the button itself.
    const onClick = (event: MouseEvent<HTMLButtonElement>) => {
        const rect = event.currentTarget.getBoundingClientRect();
        toggleTypography({ x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 });
    };

    return (
        <button type="button" className="type-toggle" aria-pressed={editorial} aria-label="Editorial typography"
            title={title} onClick={onClick}>
            <span key={type} className={`type-toggle-face is-${type}`} aria-hidden="true">Aa</span>
        </button>
    );
};
