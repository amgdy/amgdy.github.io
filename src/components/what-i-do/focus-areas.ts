import type { IconType } from 'react-icons';
import { SiPython, SiTypescript } from 'react-icons/si';
import { VscAzure, VscCopilot, VscRobot, VscRocket, VscSparkle } from 'react-icons/vsc';

// Mirrors the knowsAbout list in index.html plus the languages of the featured projects.
export const FOCUS_AREAS: { name: string; icon: IconType }[] = [
    { name: 'Agentic AI', icon: VscRobot },
    { name: 'Microsoft Foundry', icon: VscSparkle },
    { name: 'GitHub Copilot', icon: VscCopilot },
    { name: 'Agentic DevOps', icon: VscRocket },
    { name: 'App Modernization', icon: VscAzure },
    { name: 'TypeScript', icon: SiTypescript },
    { name: 'Python', icon: SiPython },
];
