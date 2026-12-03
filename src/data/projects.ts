export interface Project {
    name: string;
    technology: string;
    description: string;
    href: string;
    drawing: string;
}

export const projects: Project[] = [
    {
        name: 'GitHub Copilot Insights Dashboard',
        technology: 'TypeScript',
        description: 'See how teams use Copilot and where licenses go.',
        href: 'https://github.com/amgdy/github-copilot-insights-dashboard',
        drawing: 'M6 57H94 M15 50V38H25V50Z M36 50V29H46V50Z M57 50V21H67V50Z M78 50V10H88V50Z',
    },
    {
        name: 'Copilot FinOps Automation',
        technology: 'JavaScript',
        description: 'Manage Copilot budgets and cost centers with GitHub Actions.',
        href: 'https://github.com/amgdy/copilot-finops-automation',
        drawing: 'M8 32H27Q35 32 40 22L43 17Q46 12 52 12H76 M27 32Q35 32 40 42L43 47Q46 52 52 52H76 M76 6H89V18H76Z M76 46H89V58H76Z',
    },
    {
        name: 'RFP Analyzer',
        technology: 'Python',
        description: 'Compare vendor proposals against the requirements in an RFP.',
        href: 'https://github.com/amgdy/rfp-analyzer',
        drawing: 'M28 52H17V6H64V15 M32 16H77V60H32Z M42 29H65 M42 38H59 M43 48L48 52L61 43',
    },
    {
        name: 'Signature Studio',
        technology: 'TypeScript',
        description: 'Create email signatures with 36 designs, Outlook checks, and portable YAML profiles.',
        href: 'https://github.com/amgdy/signature-studio',
        drawing: 'M20 6H66L80 20V60H20Z M66 6V20H80 M29 29H58 M29 38H47 M29 50H48 M61 38V53 M55 47L61 53L67 47',
    },
];
