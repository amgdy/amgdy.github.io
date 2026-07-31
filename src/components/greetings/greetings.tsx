import { Component } from 'react';
import './greetings.css';
import { FaBrain, FaCloud, FaCode, FaMapMarkerAlt, FaMicrosoft } from 'react-icons/fa';
import { TbBoxModel, TbBuildingFactory2 } from 'react-icons/tb';
import { VscAzure, VscCopilot } from 'react-icons/vsc';
import { getCareerYears } from '../../utils/career-duration';

export class Greeting extends Component {
    render() {
        const careerYears = getCareerYears();

        return (
            <section id="profile" className="greeting" aria-labelledby="greeting-heading">
                <img
                    className="greeting-photo"
                    alt="Ahmed Magdy"
                    src="/portrait-240.webp"
                    srcSet="/portrait-240.webp 240w, /portrait-460.webp 460w"
                    sizes="(max-width: 480px) 144px, (max-width: 900px) 168px, (max-height: 700px) 200px, 240px"
                    height="240"
                    width="240"
                    loading="eager"
                    decoding="async"
                />
                <h1 className="greeting-name" id="greeting-heading">Ahmed Magdy</h1>
                <p className="greeting-welcome">
                    <span lang="ar" dir="rtl">مَرْحَبًا</span> - Greetings!{' '}
                    <img className="greeting-wave" src="/waving-hand.svg" alt="" height="48" width="48" />
                </p>
                <p className="greeting-title">
                    Senior Cloud &amp; AI Apps Solution Engineer at{' '}
                    <a href="https://www.microsoft.com/" target="_blank" rel="noreferrer">
                        <FaMicrosoft aria-hidden="true" /> Microsoft
                    </a>
                </p>
                <p className="greeting-location">
                    <span><img className="greeting-location-flag country-flag" src="/flags/egypt.svg" alt="" aria-hidden="true" /> Egypt</span>{' '}
                    <span className="greeting-location-separator" aria-hidden="true">·</span>{' '}
                    <span>
                        <FaMapMarkerAlt aria-hidden="true" /> Saudi Arabia
                        <img className="greeting-location-flag country-flag" src="/flags/saudi-arabia.svg" alt="" aria-hidden="true" />
                    </span>
                </p>
                <div className="greeting-body">
                    <p>
                        With over {careerYears} years in software engineering, solution architecture,
                        technical presales, and AI, I help organizations turn ambitious ideas into
                        secure, scalable applications.
                    </p>
                    <ul className="greeting-expertise" aria-label="Areas of expertise">
                        <li><VscAzure aria-hidden="true" /> Microsoft Azure</li>
                        <li><FaBrain aria-hidden="true" /> AI Applications</li>
                        <li><FaCloud aria-hidden="true" /> Cloud Architecture</li>
                        <li><FaCode aria-hidden="true" /> App Innovation</li>
                        <li><VscCopilot aria-hidden="true" /> GitHub Copilot</li>
                        <li><TbBuildingFactory2 aria-hidden="true" /> Microsoft Foundry</li>
                        <li><TbBoxModel aria-hidden="true" /> AI Models</li>
                    </ul>
                    <p>
                        At Microsoft, I work with technical leaders and engineering teams to modernize
                        applications, design cloud-native architectures, build intelligent solutions
                        with Microsoft Foundry and AI models, and improve developer productivity with
                        DevOps and GitHub Copilot.
                    </p>
                    <p>
                        My focus is practical: connect business priorities to a clear technical
                        strategy and help teams move confidently from architecture to production.
                    </p>
                </div>
            </section>
        );
    }
}