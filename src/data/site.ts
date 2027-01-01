import type { StateKey } from '../lib/tax';
import { TOOLS } from './tools';
import { GUIDES } from './guides';

const TOOL_SHORT: Record<string, string> = {
  'bonus-tax-calculator': 'Bonus Tax',
  'compare-paycheck-offers': 'Compare Offers',
  'target-take-home-pay-calculator': 'Target Take-Home',
  'hourly-to-salary-calculator': 'Hourly to Salary',
  'pay-raise-calculator': 'Pay Raise',
  '1099-tax-calculator': '1099 Tax',
  'employer-payroll-tax-calculator': 'Employer Cost',
  '401k-calculator': '401(k) Impact',
};

const GUIDE_SHORT: Record<string, string> = {
  'hourly-to-salary-chart': 'Hourly to Salary Chart',
  'what-is-fica-on-my-paycheck': 'What Is FICA?',
  'what-is-oasdi-on-my-paycheck': 'What Is OASDI?',
  'what-is-fit-on-my-paycheck': 'What Is FIT?',
  'how-many-paychecks-in-a-year': 'Paychecks per Year',
  'how-much-tax-is-taken-out-of-my-paycheck': 'How Much Tax Is Taken Out?',
  'what-does-ytd-mean-on-a-paycheck': 'What Does YTD Mean?',
  'texas-vs-florida-vs-nyc-paycheck-comparison': 'Texas vs Florida vs NYC',
};

export const TOOL_NAV = TOOLS.map((tool) => ({
  slug: tool.slug,
  path: tool.path,
  label: TOOL_SHORT[tool.slug] ?? tool.h1,
  h1: tool.h1,
}));

export const GUIDE_NAV = GUIDES.map((guide) => ({
  slug: guide.slug,
  path: guide.path,
  label: GUIDE_SHORT[guide.slug] ?? guide.h1,
  h1: guide.h1,
}));

export const SITE = {
  name: 'Texas Paycheck Calculator',
  shortName: 'Paycheck Calculator',
  url: 'https://texaspaycheckcalculator.github.io',
  tagline: 'Free 2027 paycheck calculators powered by official tax sources.',
  description:
    'Free 2027 paycheck calculators for Texas, Florida, NYC, Illinois, Ohio, Michigan, Colorado, Oregon and salary estimates. See your take-home pay after federal, state and local taxes.',
  repoUrl:
    'https://github.com/texaspaycheckcalculator/texaspaycheckcalculator.github.io',
  repoIssuesUrl:
    'https://github.com/texaspaycheckcalculator/texaspaycheckcalculator.github.io/issues',
  updatedLabel: 'December 31, 2026',
  updatedIso: '2026-12-31',
  taxYear: 2027,
} as const;

export interface CalculatorNavItem {
  slug: string;
  path: string;
  navLabel: string;
  badge: string;
  stateKey: StateKey;
  title: string;
  blurb: string;
  primaryKeyword: string;
}

export const CALCULATORS: CalculatorNavItem[] = [
  {
    slug: '',
    path: '/',
    navLabel: 'Texas',
    badge: 'TX',
    stateKey: 'TX',
    title: 'Texas Paycheck Calculator',
    blurb: 'No state income tax — see your 2027 take-home pay after federal taxes and FICA.',
    primaryKeyword: 'texas paycheck calculator',
  },
  {
    slug: 'florida-paycheck-calculator',
    path: '/florida-paycheck-calculator/',
    navLabel: 'Florida',
    badge: 'FL',
    stateKey: 'FL',
    title: 'Florida Paycheck Calculator',
    blurb: 'No state income tax. Estimate federal withholding, FICA and take-home pay.',
    primaryKeyword: 'florida paycheck calculator',
  },
  {
    slug: 'nyc-paycheck-calculator',
    path: '/nyc-paycheck-calculator/',
    navLabel: 'NYC',
    badge: 'NYC',
    stateKey: 'NYC',
    title: 'NYC Paycheck Calculator',
    blurb: 'Federal, New York State and New York City taxes, plus PFL and disability.',
    primaryKeyword: 'nyc paycheck calculator',
  },
  {
    slug: 'illinois-paycheck-calculator',
    path: '/illinois-paycheck-calculator/',
    navLabel: 'Illinois',
    badge: 'IL',
    stateKey: 'IL',
    title: 'Illinois Paycheck Calculator',
    blurb: '4.95% flat state tax and 2027 IL-W-4 allowances in one quick estimate.',
    primaryKeyword: 'illinois paycheck calculator',
  },
  {
    slug: 'ohio-paycheck-calculator',
    path: '/ohio-paycheck-calculator/',
    navLabel: 'Ohio',
    badge: 'OH',
    stateKey: 'OH',
    title: 'Ohio Paycheck Calculator',
    blurb: 'State withholding plus city and school district taxes in one estimate.',
    primaryKeyword: 'ohio paycheck calculator',
  },
  {
    slug: 'michigan-paycheck-calculator',
    path: '/michigan-paycheck-calculator/',
    navLabel: 'Michigan',
    badge: 'MI',
    stateKey: 'MI',
    title: 'Michigan Paycheck Calculator',
    blurb: '4.25% state tax, personal exemptions and city taxes like Detroit or Grand Rapids.',
    primaryKeyword: 'michigan paycheck calculator',
  },
  {
    slug: 'colorado-paycheck-calculator',
    path: '/colorado-paycheck-calculator/',
    navLabel: 'Colorado',
    badge: 'CO',
    stateKey: 'CO',
    title: 'Colorado Paycheck Calculator',
    blurb: '2027 graduated tax rates plus the employee FAMLI premium, estimated together.',
    primaryKeyword: 'colorado paycheck calculator',
  },
  {
    slug: 'oregon-paycheck-calculator',
    path: '/oregon-paycheck-calculator/',
    navLabel: 'Oregon',
    badge: 'OR',
    stateKey: 'OR',
    title: 'Oregon Paycheck Calculator',
    blurb: 'Oregon rates, federal subtraction, Paid Leave, transit tax and Portland-area options.',
    primaryKeyword: 'oregon paycheck calculator',
  },
  {
    slug: 'adp-salary-paycheck-calculator',
    path: '/adp-salary-paycheck-calculator/',
    navLabel: 'ADP Salary',
    badge: 'ADP',
    stateKey: 'OTHER',
    title: 'ADP Salary Paycheck Calculator',
    blurb: 'Independent salary-to-take-home estimate for 2027. Not affiliated with ADP.',
    primaryKeyword: 'adp salary paycheck calculator',
  },
];

export function getCalculator(slug: string): CalculatorNavItem | undefined {
  return CALCULATORS.find((item) => item.slug === slug);
}

export function getCalculatorByPath(pathname: string): CalculatorNavItem | undefined {
  const normalized = pathname.endsWith('/') ? pathname : `${pathname}/`;
  return CALCULATORS.find((item) => item.path === normalized);
}

export const FOOTER_RESOURCE_LINKS = [
  { label: 'About & methodology', href: '/about/' },
  { label: 'Contact & corrections', href: '/contact/' },
  { label: 'Privacy policy', href: '/privacy-policy/' },
  { label: 'Terms of use', href: '/terms/' },
  { label: 'Disclaimer', href: '/disclaimer/' },
  { label: 'Embed calculator', href: '/embed/' },
];
