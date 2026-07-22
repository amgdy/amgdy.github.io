export const CAREER_START_YEAR = 2004;

export const getCareerYears = (asOf = new Date()) => (
  Math.max(0, asOf.getFullYear() - CAREER_START_YEAR + 1)
);