import {
    FaArrowRight,
    FaBrain,
    FaCloud,
    FaCode,
    FaCodeBranch,
    FaExternalLinkAlt,
    FaGithub,
    FaLinkedin,
    FaRobot,
    FaServer,
    FaStackOverflow,
} from 'react-icons/fa';
import { VscCopilot } from 'react-icons/vsc';
import './professional-presence.css';

const projects = [
    {
        name: 'GitHub Copilot Insights Dashboard',
        description: 'Enterprise analytics for Copilot adoption, usage, licensing, premium requests, and AI model activity.',
        technology: 'TypeScript',
        href: 'https://github.com/amgdy/github-copilot-insights-dashboard',
    },
    {
        name: 'Copilot FinOps Automation',
        description: 'GitHub Actions automation for Copilot budgets, cost centers, membership, and billing governance.',
        technology: 'JavaScript',
        href: 'https://github.com/amgdy/copilot-finops-automation',
    },
    {
        name: 'RFP Analyzer',
        description: 'An AI-powered proposal analysis application built with Azure AI services and a multi-agent architecture.',
        technology: 'Python',
        href: 'https://github.com/amgdy/rfp-analyzer',
    },
];

export const ProfessionalPresence = () => (
    <section id="work" className="professional-presence" aria-labelledby="professional-presence-heading">
        <div className="professional-presence-inner">
            <header className="current-focus">
                <div>
                    <p>NOW://BUILDING</p>
                    <h2>Current Focus</h2>
                </div>
                <ul aria-label="Current areas of focus">
                    <li><FaBrain aria-hidden="true" /> Production AI applications</li>
                    <li><VscCopilot aria-hidden="true" /> GitHub Copilot &amp; AI-assisted development</li>
                    <li><FaRobot aria-hidden="true" /> Agentic coding loops</li>
                    <li><FaCode aria-hidden="true" /> Vibe coding &amp; rapid prototyping</li>
                    <li><FaServer aria-hidden="true" /> Model serving</li>
                    <li><FaCloud aria-hidden="true" /> Cloud-native modernization</li>
                </ul>
            </header>

            <div className="professional-presence-heading">
                <div>
                    <p>BUILD://SHARE</p>
                    <h2 id="professional-presence-heading">Writing, Talks &amp; Open Source</h2>
                </div>
                <a href="https://github.com/amgdy?tab=repositories" target="_blank" rel="noreferrer">
                    All repositories <FaArrowRight aria-hidden="true" />
                </a>
            </div>

            <ul className="professional-projects" aria-label="Selected open-source projects">
                {projects.map((project) => (
                    <li key={project.name}>
                        <div className="professional-project-meta">
                            <span><FaCodeBranch aria-hidden="true" /> {project.technology}</span>
                            <FaGithub aria-hidden="true" />
                        </div>
                        <h3>{project.name}</h3>
                        <p>{project.description}</p>
                        <a
                            href={project.href}
                            target="_blank"
                            rel="noreferrer"
                            aria-label={`View ${project.name} on GitHub`}
                        >
                            View project <FaExternalLinkAlt aria-hidden="true" />
                        </a>
                    </li>
                ))}
            </ul>

            <div className="professional-channels">
                <a href="https://www.linkedin.com/in/ahmedmagdy" target="_blank" rel="noreferrer">
                    <FaLinkedin aria-hidden="true" />
                    <span><strong>Writing &amp; talks</strong>Follow technical posts and session updates on LinkedIn.</span>
                    <FaArrowRight aria-hidden="true" />
                </a>
                <a href="https://stackoverflow.com/users/70439/ahmed-magdy" target="_blank" rel="noreferrer">
                    <FaStackOverflow aria-hidden="true" />
                    <span><strong>Developer community</strong>Explore engineering activity on Stack Overflow.</span>
                    <FaArrowRight aria-hidden="true" />
                </a>
            </div>

            <div className="professional-contact" aria-labelledby="professional-contact-heading">
                <div>
                    <p>CONNECT://NEXT</p>
                    <h2 id="professional-contact-heading">Start a conversation</h2>
                    <span>Cloud-native application architecture, production AI, and developer productivity.</span>
                </div>
                <a href="https://www.linkedin.com/in/ahmedmagdy" target="_blank" rel="noreferrer">
                    <FaLinkedin aria-hidden="true" /> Connect on LinkedIn
                </a>
            </div>
        </div>
    </section>
);