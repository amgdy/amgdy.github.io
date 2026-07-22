import { startTransition, useState } from 'react';
import {
    CareerBlueprint,
    CareerCloudAiStack,
    CareerCompanyNodes,
    CareerEditorialChapters,
    CareerElevation,
    CareerLadder,
    CareerMetro,
    CareerRiver,
    CareerSkillRiver,
    CareerSpine,
    CareerStoryline,
} from './career-history';
import './career-design-switcher.css';

type CareerDesign =
    | 'storyline'
    | 'metro'
    | 'spine'
    | 'ladder'
    | 'editorial'
    | 'nodes'
    | 'river'
    | 'blueprint'
    | 'elevation'
    | 'skills'
    | 'cloud-ai';

const careerDesigns: Array<{ id: CareerDesign; label: string }> = [
    { id: 'storyline', label: 'Storyline' },
    { id: 'metro', label: 'Metro Map' },
    { id: 'spine', label: 'Career Spine' },
    { id: 'ladder', label: 'Career Ladder' },
    { id: 'editorial', label: 'Editorial Chapters' },
    { id: 'nodes', label: 'Company Nodes' },
    { id: 'river', label: 'Career River' },
    { id: 'blueprint', label: 'Architecture Blueprint' },
    { id: 'elevation', label: 'Elevation Map' },
    { id: 'skills', label: 'Skill Evolution' },
    { id: 'cloud-ai', label: 'Cloud AI Stack' },
];

const renderCareerDesign = (design: CareerDesign) => {
    switch (design) {
        case 'metro':
            return <CareerMetro />;
        case 'spine':
            return <CareerSpine />;
        case 'ladder':
            return <CareerLadder />;
        case 'editorial':
            return <CareerEditorialChapters />;
        case 'nodes':
            return <CareerCompanyNodes />;
        case 'river':
            return <CareerRiver />;
        case 'blueprint':
            return <CareerBlueprint />;
        case 'elevation':
            return <CareerElevation />;
        case 'skills':
            return <CareerSkillRiver />;
        case 'cloud-ai':
            return <CareerCloudAiStack />;
        default:
            return <CareerStoryline />;
    }
};

export function CareerDesignSwitcher() {
    const [activeDesign, setActiveDesign] = useState<CareerDesign>('storyline');

    const selectDesign = (design: CareerDesign) => {
        startTransition(() => setActiveDesign(design));
    };

    return (
        <div className="career-design-preview">
            <div className="career-design-toolbar">
                <div className="career-design-toolbar-label">
                    <span>Temporary preview</span>
                    <strong>Career view</strong>
                </div>
                <div className="career-design-options" role="group" aria-label="Career design preview">
                    {careerDesigns.map(({ id, label }) => (
                        <button
                            type="button"
                            className={activeDesign === id ? 'is-active' : ''}
                            aria-pressed={activeDesign === id}
                            key={id}
                            onClick={() => selectDesign(id)}
                        >
                            {label}
                        </button>
                    ))}
                </div>
            </div>
            <div className="career-design-stage">
                {renderCareerDesign(activeDesign)}
            </div>
        </div>
    );
}