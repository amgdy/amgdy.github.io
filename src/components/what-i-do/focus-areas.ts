import type { IconType } from 'react-icons';
import { SiPython, SiTypescript } from 'react-icons/si';
import { VscAzure, VscCopilot, VscRobot, VscRocket, VscSparkle } from 'react-icons/vsc';

// Also feeds knowsAbout in the structured data, llms.txt and the WebMCP profile tool.
export const FOCUS_AREAS: { name: string; icon: IconType }[] = [
    { name: 'Agentic AI', icon: VscRobot },
    { name: 'Microsoft Foundry', icon: VscSparkle },
    { name: 'GitHub Copilot', icon: VscCopilot },
    { name: 'Agentic DevOps', icon: VscRocket },
    { name: 'App Modernization', icon: VscAzure },
    { name: 'TypeScript', icon: SiTypescript },
    { name: 'Python', icon: SiPython },
];
