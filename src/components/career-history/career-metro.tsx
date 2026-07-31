import { Component, createRef, CSSProperties } from 'react';
import { FaExternalLinkAlt } from 'react-icons/fa';
import { careerEntries } from './career-data';
import './career-history.css';

const metroStops = careerEntries.flatMap((entry, companyIndex) =>
    entry.roles.map((role, roleIndex) => ({
        ...role,
        company: entry.company,
        country: entry.country,
        flag: entry.flag,
        logo: entry.logo,
        website: entry.website,
        tenureId: entry.tenureId,
        line: entry.country === 'Saudi Arabia' ? 'saudi' : 'egypt',
        isCompanyStation: roleIndex === 0,
        isCurrent: companyIndex === 0 && roleIndex === 0,
    }))
);

const metroRowHeight = 132;
const routeHeight = metroStops.length * metroRowHeight;
const stopY = (index: number) => (index * metroRowHeight) + (metroRowHeight / 2);
const firstEgyptIndex = metroStops.findIndex(({ line }) => line === 'egypt');
const lastSaudiIndex = firstEgyptIndex - 1;
const firstStopY = stopY(0);
const lastSaudiStopY = stopY(lastSaudiIndex);
const firstEgyptStopY = stopY(firstEgyptIndex);
const lastStopY = stopY(metroStops.length - 1);
const saudiRoute = `M 650 ${firstStopY} L 650 ${lastSaudiStopY}`;
const transferRoute = `M 650 ${lastSaudiStopY} C 650 ${lastSaudiStopY + 66}, 350 ${firstEgyptStopY - 66}, 350 ${firstEgyptStopY}`;
const egyptRoute = `M 350 ${firstEgyptStopY} L 350 ${lastStopY}`;
const mobileSaudiRoute = `M 90 ${firstStopY} L 90 ${lastSaudiStopY}`;
const mobileTransferRoute = `M 90 ${lastSaudiStopY} L 90 ${firstEgyptStopY}`;
const mobileEgyptRoute = `M 90 ${firstEgyptStopY} L 90 ${lastStopY}`;

interface CareerMetroState {
    isVisible: boolean;
}

export class CareerMetro extends Component<{}, CareerMetroState> {
    private observer?: IntersectionObserver;

    private sectionRef = createRef<HTMLElement>();

    state: CareerMetroState = { isVisible: false };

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
        }, { threshold: 0.12 });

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
                className={`career-history${isVisible ? ' is-visible' : ''}`}
                aria-labelledby="career-metro-heading"
                ref={this.sectionRef}
            >
                <p className="career-history-range">2004 TO PRESENT</p>
                <h2 id="career-metro-heading">Career History</h2>
                <div className="career-metro-legend" aria-label="Career locations">
                    <span><i className="career-line-swatch career-line-swatch--saudi" /> <img className="country-flag" src="/flags/saudi-arabia.svg" alt="" aria-hidden="true" /> Saudi Arabia</span>
                    <span><i className="career-line-swatch career-line-swatch--egypt" /> <img className="country-flag" src="/flags/egypt.svg" alt="" aria-hidden="true" /> Egypt</span>
                </div>
                <div
                    className="career-metro-map"
                    style={{ '--metro-stop-count': metroStops.length } as CSSProperties}
                >
                    <svg
                        className="career-metro-route career-metro-route--desktop"
                        viewBox={`0 0 1000 ${routeHeight}`}
                        preserveAspectRatio="none"
                        aria-hidden="true"
                    >
                        <path className="career-route-bed" d={`${saudiRoute} ${transferRoute} ${egyptRoute}`} />
                        <path className="career-route-line career-route-line--saudi" pathLength="1" d={saudiRoute} />
                        <path className="career-route-line career-route-line--transfer" pathLength="1" d={transferRoute} />
                        <path className="career-route-line career-route-line--egypt" pathLength="1" d={egyptRoute} />
                    </svg>
                    <svg
                        className="career-metro-route career-metro-route--mobile"
                        viewBox={`0 0 1000 ${routeHeight}`}
                        preserveAspectRatio="none"
                        aria-hidden="true"
                    >
                        <path className="career-route-bed" d={`${mobileSaudiRoute} ${mobileTransferRoute} ${mobileEgyptRoute}`} />
                        <path className="career-route-line career-route-line--saudi" pathLength="1" d={mobileSaudiRoute} />
                        <path className="career-route-line career-route-line--transfer" pathLength="1" d={mobileTransferRoute} />
                        <path className="career-route-line career-route-line--egypt" pathLength="1" d={mobileEgyptRoute} />
                    </svg>
                    <ol className="career-metro-stops" aria-label="Career roles, newest first">
                        {metroStops.map((stop, index) => (
                            <li
                                className={`career-metro-stop career-metro-stop--${stop.line}`}
                                key={`${stop.tenureId}-${stop.title}-${stop.startYear}`}
                                style={{ '--metro-delay': `${220 + (index * 70)}ms` } as CSSProperties}
                            >
                                <span
                                    className={`career-station${stop.isCompanyStation ? ' career-station--company' : ''}${stop.isCurrent ? ' career-station--current' : ''}`}
                                    aria-hidden="true"
                                >
                                    {stop.isCompanyStation && (
                                        <img src={stop.logo} alt="" height="66" width="66" />
                                    )}
                                </span>
                                <div className="career-stop-copy">
                                    {stop.isCompanyStation && (
                                        <h3>
                                            <a href={stop.website} target="_blank" rel="noreferrer">
                                                {stop.company}
                                                <FaExternalLinkAlt aria-hidden="true" />
                                            </a>
                                        </h3>
                                    )}
                                    <div className="career-stop-meta">
                                        <time dateTime={stop.startYear}>{stop.startYear}</time>
                                        <span className="career-country" title={stop.country}>
                                            <img className="country-flag" src={stop.flag} alt="" aria-hidden="true" />
                                            <span className="career-metro-context">{stop.country}</span>
                                        </span>
                                        {stop.isCurrent && <span className="career-current">Now</span>}
                                    </div>
                                    {!stop.isCompanyStation && (
                                        <span className="career-metro-context">Company: {stop.company}.</span>
                                    )}
                                    <p>{stop.title}</p>
                                </div>
                            </li>
                        ))}
                    </ol>
                </div>
            </section>
        );
    }
}