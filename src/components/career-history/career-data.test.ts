import { CURRENT_ROLE_TITLE, careerEntries } from './career-data';

test('career data has one current employer and unique tenure IDs', () => {
    expect(careerEntries.filter((entry) => entry.layer === 'current')).toHaveLength(1);
    expect(new Set(careerEntries.map((entry) => entry.tenureId)).size).toBe(careerEntries.length);
});

test('career roles are ordered newest first within each employer', () => {
    careerEntries.forEach((entry) => {
        const years = entry.roles.map((role) => Number(role.startYear));
        expect(years).toEqual([...years].sort((left, right) => right - left));
    });
});

test('career entries contain complete public links and role locations', () => {
    careerEntries.forEach((entry) => {
        expect(entry.website).toMatch(/^https:\/\//);
        expect(entry.logo).toBeTruthy();
        expect(entry.roles.length).toBeGreaterThan(0);
        entry.roles.forEach((role) => expect(role.country ?? entry.country).toBeTruthy());
    });

    const currentEmployer = careerEntries.find((entry) => entry.layer === 'current');
    expect(currentEmployer?.roles[0].title).toBe(CURRENT_ROLE_TITLE);
    expect(currentEmployer?.company).toBe('Microsoft');
    currentEmployer?.roles.forEach((role) => {
        expect(role.country ?? currentEmployer.country).toBe('Saudi Arabia');
    });
});