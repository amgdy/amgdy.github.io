import { CURRENT_ROLE_TITLE } from '../components/career-history/career-data';
import { getCareerYears } from '../utils/career-duration';
import { ModelContext, PROFILE_TOOLS, registerProfileTools, WebMcpTool } from './profile-tools';

const fakeContext = () => {
    const tools = new Map<string, WebMcpTool>();
    const context: ModelContext = {
        registerTool: vi.fn<ModelContext['registerTool']>(async (tool: WebMcpTool) => {
            if (tools.has(tool.name)) throw new DOMException(`${tool.name} is already registered`, 'InvalidStateError');
            tools.set(tool.name, tool);
        }),
    };
    return { context, tools };
};

test('registers read-only profile tools that answer from the same data as the page', async () => {
    const { context, tools } = fakeContext();
    await expect(registerProfileTools(context)).resolves.toBe(true);
    expect([...tools.keys()]).toEqual(['get_profile', 'get_career_history', 'list_open_source_projects', 'show_section']);
    expect(PROFILE_TOOLS.filter(tool => tool.annotations?.readOnlyHint).map(tool => tool.name))
        .toEqual(['get_profile', 'get_career_history', 'list_open_source_projects']);

    const profile = await tools.get('get_profile')!.execute({}) as Record<string, unknown>;
    expect(profile).toMatchObject({ jobTitle: CURRENT_ROLE_TITLE, employer: 'Microsoft', yearsInTechnology: getCareerYears() });
    const { roles } = await tools.get('get_career_history')!.execute({}) as { roles: { title: string; endYear: number | null }[] };
    expect(roles[0]).toMatchObject({ title: CURRENT_ROLE_TITLE, endYear: null });
    expect(roles.at(-1)).toMatchObject({ title: 'Technical Support', startYear: 2004, endYear: 2005 });
    // The result must survive the JSON serialisation the browser applies.
    expect(JSON.parse(JSON.stringify(await tools.get('list_open_source_projects')!.execute({})))).toHaveProperty('projects.3.name', 'Signature Studio');

    // A hot reload registers again; the duplicate is ignored rather than thrown.
    await expect(registerProfileTools(context)).resolves.toBe(true);
});

test('shows a requested section and rejects unknown ones', async () => {
    const { context, tools } = fakeContext();
    await registerProfileTools(context);
    const section = document.createElement('section');
    section.id = 'career';
    section.tabIndex = -1;
    section.scrollIntoView = vi.fn<Element['scrollIntoView']>();
    document.body.append(section);

    await expect(tools.get('show_section')!.execute({ section: 'career' })).resolves.toBe('Showing Career timeline.');
    expect(section.scrollIntoView).toHaveBeenCalledWith({ behavior: 'auto', block: 'start' });
    expect(section).toHaveFocus();
    await expect(tools.get('show_section')!.execute({ section: 'contact' })).rejects.toThrow('Unknown section');
    section.remove();
});

test('does nothing in browsers without WebMCP', async () => {
    await expect(registerProfileTools(undefined)).resolves.toBe(false);
});
