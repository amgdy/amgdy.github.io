import { createElement } from 'react';
import type { IconType } from 'react-icons';
import {
    FaBriefcase, FaCode, FaCompassDrafting, FaGlobe, FaHeadset, FaLaptopCode, FaLightbulb,
    FaPeopleGroup, FaRobot, FaScrewdriverWrench, FaToolbox, FaUsersGear, FaWandMagicSparkles,
} from 'react-icons/fa6';
import { CURRENT_ROLE_TITLE } from './career-data';

const ROLE_ICONS: Record<string, IconType> = {
    [CURRENT_ROLE_TITLE]: FaWandMagicSparkles,
    'Senior Cloud & AI Apps Solution Engineer': FaRobot,
    'Senior Azure Technology Specialist - Digital & App Innovation': FaLightbulb,
    'Cloud Solution Architect - Engineering (App Innovation)': FaCompassDrafting,
    'Senior Customer Engineer - AppDev': FaLaptopCode,
    'Senior Premier Field Engineer': FaScrewdriverWrench,
    'Premier Field Engineer': FaToolbox,
    'Team Leader': FaPeopleGroup,
    'Technical Team Leader': FaUsersGear,
    'Senior Software Engineer': FaCode,
    'Senior Web Developer': FaGlobe,
    'Technical Support': FaHeadset,
};

export const RoleIcon = ({ title }: { title: string }) => createElement(ROLE_ICONS[title] ?? FaBriefcase);
