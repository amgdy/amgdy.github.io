import { readFileSync } from 'fs';
import { join } from 'path';
import { CURRENT_ROLE_TITLE } from './components/career-history/career-data';

const publicFile = (name: string) => readFileSync(join(process.cwd(), 'public', name), 'utf8');

test('public metadata connects the Copiloteer brand to the canonical current role', () => {
    const indexHtml = publicFile('index.html');
    const manifest = JSON.parse(publicFile('manifest.json')) as {
        short_name: string;
        name: string;
        description: string;
    };

    expect(indexHtml).toContain(CURRENT_ROLE_TITLE);
    expect(indexHtml).toContain('"alternateName": "Copiloteer"');
    expect(manifest.short_name).toBe('Copiloteer');
    expect(manifest.name).toContain('Copiloteer');
    expect(manifest.description).toContain(CURRENT_ROLE_TITLE);
    expect(manifest.description).toContain('career since 2004');
    expect(indexHtml).toContain('https://amgdy.com/social-preview-copiloteer.png');
    expect(indexHtml).not.toContain('at Microsoft since 2004');
});

test('public metadata reflects the visible expertise positioning', () => {
    const indexHtml = publicFile('index.html');

    [
        'Agentic AI',
        'Cloud Architecture',
        'App Modernization',
        'DevOps & Automation',
        'Developer Productivity',
        'Software Engineering',
        'Microsoft Azure',
        'Microsoft Foundry',
        'GitHub Copilot',
        'GitHub Actions',
        'Azure DevOps',
        'Microsoft Copilot Studio',
        'Azure OpenAI Service',
        'Azure AI Search',
        'Azure Kubernetes Service',
        'Azure API Management',
        'Azure Logic Apps',
        'Microsoft Entra ID',
        'Microsoft Agent Framework',
        'Semantic Kernel',
        'Visual Studio Code',
        'Model Context Protocol',
        '.NET',
        'ASP.NET Core',
        'React',
        'TypeScript',
        'JavaScript',
        'Python',
        'C#',
    ].forEach((expertise) => expect(indexHtml).toContain(expertise));
});