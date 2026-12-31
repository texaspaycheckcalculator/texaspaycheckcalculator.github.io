import type { SourceLink } from './types';

export const SOURCES = {
  irs15t: {
    label: 'IRS Publication 15-T (2027): Federal Income Tax Withholding Methods',
    url: 'https://www.irs.gov/publications/p15t',
  },
  irs15: {
    label: 'IRS Publication 15 (2027): Employer’s Tax Guide',
    url: 'https://www.irs.gov/pub/irs-pdf/p15.pdf',
  },
  ssa: {
    label: 'SSA: Contribution and Benefit Base for 2027',
    url: 'https://www.ssa.gov/oact/cola/cbb.html',
  },
  w4: {
    label: 'IRS Form W-4 (2027)',
    url: 'https://www.irs.gov/pub/irs-pdf/fw4.pdf',
  },
  notice66: {
    label: 'IRS Notice 2026-66: 2027 retirement plan limits',
    url: 'https://www.irs.gov/pub/irs-drop/n-26-66.pdf',
  },
  dolOvertime: {
    label: 'U.S. Department of Labor: Overtime pay under the FLSA',
    url: 'https://www.dol.gov/agencies/whd/overtime',
  },
} satisfies Record<string, SourceLink>;

export const COMMON_FEDERAL_SOURCES: SourceLink[] = [
  SOURCES.irs15t,
  SOURCES.ssa,
  SOURCES.w4,
  SOURCES.notice66,
];
