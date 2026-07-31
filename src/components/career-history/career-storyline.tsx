import { Component, createRef, CSSProperties } from 'react';
import { FaExternalLinkAlt } from 'react-icons/fa';
import { careerEntries } from './career-data';
import './career-storyline.css';

const storylineEntries = careerEntries.flatMap((entry, companyIndex) =>
    entry.roles.map((role, roleIndex) => ({
        ...role,
        company: entry.company,
        country: entry.country,
        flag: entry.flag,
        logo: entry.logo,
        website: entry.website,
        tenureId: entry.tenureId,
        chapterNumber: companyIndex + 1,
        isChapterStart: roleIndex === 0,
        isCountryShift: companyIndex > 0 && entry.country !== careerEntries[companyIndex - 1].country,
        isCurrent: companyIndex === 0 && roleIndex === 0,
    }))
);

interface CareerStorylineState {
    isVisible: boolean;
}

export class CareerStoryline extends Component<{}, CareerStorylineState> {
    private observer?: IntersectionObserver;

    private sectionRef = createRef<HTMLElement>();

    state: CareerStorylineState = { isVisible: false };

    componentDidMount() {
        if (typeof IntersectionObserver === 'undefined') {
            this.setState({ isVisible: true });
            return;
        }

        this.observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) {
                this.setState({ isVisible: true });
                this.observer?.disconnect();
            }
        }, { threshold: 0.08 });

        if (this.sectionRef.current) {
            this.observer.observe(this.sectionRef.current);
        }
    }

    componentWillUnmount() {
        this.observer?.disconnect();
    }

    render() {
        const { isVisible } = this.state;

        return (
            <section
                className={`career-storyline${isVisible ? ' is-visible' : ''}`}
                aria-labelledby="career-storyline-heading"
                ref={this.sectionRef}
            >
                <header className="career-storyline-header">
                    <p>2004 TO PRESENT</p>
                    <h2 id="career-storyline-heading">Career Storyline</h2>
                    <div aria-label="Career locations">
                        <span><img className="country-flag" src="/flags/saudi-arabia.svg" alt="" aria-hidden="true" /> Saudi Arabia</span>
                        <span><img className="country-flag" src="/flags/egypt.svg" alt="" aria-hidden="true" /> Egypt</span>
                    </div>
                </header>
                <ol className="career-storyline-list" aria-label="Career roles, newest first">
                    {storylineEntries.map((entry, index) => (
                        <li
                            className={`career-storyline-entry${entry.isChapterStart ? ' career-storyline-entry--chapter' : ''}${entry.isCountryShift ? ' career-storyline-entry--country-shift' : ''}`}
                            key={`${entry.tenureId}-${entry.title}-${entry.startYear}`}
                            style={{ '--story-delay': `${140 + (index * 65)}ms` } as CSSProperties}
                        >
                            <time dateTime={entry.startYear}>{entry.startYear}</time>
                            <span className="career-storyline-marker" aria-hidden="true">
                                {entry.isChapterStart && (
                                    <img src={entry.logo} alt="" height="72" width="72" />
                                )}
                            </span>
                            <div className="career-storyline-copy">
                                {entry.isCountryShift && (
                                    <p className="career-storyline-shift">
                                        <img className="country-flag" src={entry.flag} alt="" aria-hidden="true" /> Continuing in {entry.country}
                                    </p>
                                )}
                                {entry.isChapterStart && (
                                    <div className="career-storyline-company">
                                        <span>Chapter {String(entry.chapterNumber).padStart(2, '0')}</span>
                                        <h3>
                                            <a href={entry.website} target="_blank" rel="noreferrer">
                                                {entry.company}
                                                <FaExternalLinkAlt aria-hidden="true" />
                                            </a>
                                        </h3>
                                        <span className="career-storyline-place" aria-label={entry.country} title={entry.country}>
                                            <img className="country-flag" src={entry.flag} alt="" aria-hidden="true" /> {entry.country}
                                        </span>
                                        <span className="career-storyline-chapter-number" aria-hidden="true">
                                            {String(entry.chapterNumber).padStart(2, '0')}
                                        </span>
                                    </div>
                                )}
                                {!entry.isChapterStart && (
                                    <>
                                        <span className="career-storyline-context">Company: {entry.company}.</span>
                                        <span className="career-storyline-place" aria-label={entry.country} title={entry.country}>
                                            <img className="country-flag" src={entry.flag} alt="" aria-hidden="true" /> {entry.country}
                                        </span>
                                    </>
                                )}
                                <p className="career-storyline-role">{entry.title}</p>
                                {entry.isCurrent && <span className="career-storyline-current">Current chapter</span>}
                            </div>
                        </li>
                    ))}
                </ol>
            </section>
        );
    }
}