export interface CareerRole {
    title: string;
    startYear: string;
}

export interface CareerEntry {
    company: string;
    roles: CareerRole[];
    tenureId: string;
    logo: string;
    website: string;
    country: 'Saudi Arabia' | 'Egypt';
    flag: string;
}

export const careerEntries: CareerEntry[] = [
    {
        company: 'Microsoft',
        roles: [
            { title: 'Senior Cloud & AI Solution Engineer for Innovative AI Applications', startYear: '2025' },
            { title: 'Senior Azure Technology Specialist - Digital & App Innovation', startYear: '2023' },
            { title: 'Cloud Solution Architect - Engineering (App Innovation)', startYear: '2022' },
            { title: 'Senior Customer Engineer - AppDev', startYear: '2020' },
            { title: 'Senior Premier Field Engineer', startYear: '2020' },
            { title: 'Premier Field Engineer', startYear: '2016' },
        ],
        tenureId: 'microsoft-2016',
        logo: `${process.env.PUBLIC_URL}/career-logos/microsoft.jpg`,
        website: 'https://www.microsoft.com/',
        country: 'Saudi Arabia',
        flag: `${process.env.PUBLIC_URL}/flags/saudi-arabia.svg`,
    },
    {
        company: 'SURE International Technology',
        roles: [{ title: 'Team Leader', startYear: '2013' }],
        tenureId: 'sure-2013',
        logo: `${process.env.PUBLIC_URL}/career-logos/sure.jpg`,
        website: 'https://sure.com.sa/en/',
        country: 'Saudi Arabia',
        flag: `${process.env.PUBLIC_URL}/flags/saudi-arabia.svg`,
    },
    {
        company: 'ITWORX',
        roles: [{ title: 'Senior Software Engineer', startYear: '2012' }],
        tenureId: 'itworx-2012',
        logo: `${process.env.PUBLIC_URL}/career-logos/itworx.jpg`,
        website: 'https://www.itworx.com/',
        country: 'Egypt',
        flag: `${process.env.PUBLIC_URL}/flags/egypt.svg`,
    },
    {
        company: 'SURE International Technology',
        roles: [
            { title: 'Technical Team Leader', startYear: '2012' },
            { title: 'Senior Software Engineer', startYear: '2011' },
        ],
        tenureId: 'sure-2011',
        logo: `${process.env.PUBLIC_URL}/career-logos/sure.jpg`,
        website: 'https://sure.com.sa/en/',
        country: 'Egypt',
        flag: `${process.env.PUBLIC_URL}/flags/egypt.svg`,
    },
    {
        company: 'Salis IT Services',
        roles: [{ title: 'Senior Web Developer', startYear: '2005' }],
        tenureId: 'salis-2005',
        logo: `${process.env.PUBLIC_URL}/career-logos/salis.jpg`,
        website: 'https://www.salis-it.com/',
        country: 'Egypt',
        flag: `${process.env.PUBLIC_URL}/flags/egypt.svg`,
    },
    {
        company: 'SEKEM',
        roles: [{ title: 'Technical Support', startYear: '2004' }],
        tenureId: 'sekem-2004',
        logo: `${process.env.PUBLIC_URL}/career-logos/sekem.png`,
        website: 'https://sekem.com/',
        country: 'Egypt',
        flag: `${process.env.PUBLIC_URL}/flags/egypt.svg`,
    },
];