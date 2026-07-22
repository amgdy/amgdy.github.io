import React, { Component } from 'react';
import './nav-bar.css';
import { FaGithub, FaHome, FaLinkedin } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';

export class NavBar extends Component {
    render() {
        return (
            <nav className="navbar" aria-label="Primary navigation">
                <ul className="navbar-list">
                    <li><a href="/"><FaHome aria-hidden="true" /><span>Home</span></a></li>
                    <li>
                        <a href="https://www.linkedin.com/in/ahmedmagdy" target="_blank" rel="noreferrer">
                            <FaLinkedin aria-hidden="true" /><span>LinkedIn</span>
                        </a>
                    </li>
                    <li>
                        <a href="https://github.com/amgdy" target="_blank" rel="noreferrer">
                            <FaGithub aria-hidden="true" /><span>GitHub</span>
                        </a>
                    </li>
                    <li>
                        <a href="https://x.com/amgdy" target="_blank" rel="noreferrer">
                            <FaXTwitter aria-hidden="true" /><span>X</span>
                        </a>
                    </li>
                </ul>
            </nav>
        );
    }
}