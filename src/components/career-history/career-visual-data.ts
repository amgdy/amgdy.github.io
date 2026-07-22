import { careerEntries } from './career-data';

export const careerRoles = careerEntries.flatMap((entry, companyIndex) =>
    entry.roles.map((role, roleIndex) => ({
        ...role,
        company: entry.company,
        country: entry.country,
        flag: entry.flag,
        logo: entry.logo,
        website: entry.website,
        tenureId: entry.tenureId,
        companyIndex,
        roleIndex,
        isCompanyStart: roleIndex === 0,
        isCurrent: companyIndex === 0 && roleIndex === 0,
    }))
);

export const chronologicalCareerRoles = [...careerRoles].reverse();