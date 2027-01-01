import type {
  FilingStatus,
  MichiganCity,
  NyResidency,
  OhioCity,
  OregonArea,
  PayFrequency,
  StateKey,
} from './types';

export const TAX_YEAR = 2027;
export const TAX_YEAR_LABEL = '2027';
export const RATES_VERIFIED_ON = 'January 1, 2027';

export interface TaxBracket {
  min: number;
  max: number;
  base: number;
  rate: number;
  over: number;
}

/** Build progressive tax brackets from [min, max, rate] rows. */
function buildBrackets(rows: [number, number, number][]): TaxBracket[] {
  let base = 0;
  return rows.map(([min, max, rate], i) => {
    if (i > 0) {
      const [prevMin, prevMax, prevRate] = rows[i - 1];
      base += (prevMax - prevMin) * prevRate;
    }
    return { min, max, base, rate, over: min };
  });
}

export const PERIODS_PER_YEAR: Record<PayFrequency, number> = {
  weekly: 52,
  biweekly: 26,
  semimonthly: 24,
  monthly: 12,
};

export const FILING_STATUS_LABELS: Record<FilingStatus, string> = {
  single: 'Single',
  mfj: 'Married filing jointly',
  mfs: 'Married filing separately',
  hoh: 'Head of household',
};

export const FREQUENCY_LABELS: Record<PayFrequency, string> = {
  weekly: 'Weekly',
  biweekly: 'Every 2 weeks',
  semimonthly: 'Twice a month',
  monthly: 'Monthly',
};

export const FREQUENCY_SHORT_LABELS: Record<PayFrequency, string> = {
  weekly: 'weekly',
  biweekly: 'biweekly',
  semimonthly: 'semimonthly',
  monthly: 'monthly',
};

export interface StateOption {
  value: StateKey;
  label: string;
  short: string;
  tab: boolean;
}

export const STATE_OPTIONS: StateOption[] = [
  { value: 'TX', label: 'Texas', short: 'TX', tab: true },
  { value: 'FL', label: 'Florida', short: 'FL', tab: true },
  { value: 'NYC', label: 'New York City (NYC)', short: 'NYC', tab: true },
  { value: 'IL', label: 'Illinois', short: 'IL', tab: false },
  { value: 'OH', label: 'Ohio', short: 'OH', tab: false },
  { value: 'MI', label: 'Michigan', short: 'MI', tab: false },
  { value: 'CO', label: 'Colorado', short: 'CO', tab: false },
  { value: 'OR', label: 'Oregon', short: 'OR', tab: false },
  { value: 'CA', label: 'California', short: 'CA', tab: false },
  { value: 'NJ', label: 'New Jersey', short: 'NJ', tab: false },
  { value: 'GA', label: 'Georgia', short: 'GA', tab: false },
  { value: 'AZ', label: 'Arizona', short: 'AZ', tab: false },
  { value: 'PA', label: 'Pennsylvania', short: 'PA', tab: false },
  { value: 'NC', label: 'North Carolina', short: 'NC', tab: false },
  { value: 'VA', label: 'Virginia', short: 'VA', tab: false },
  { value: 'WA', label: 'Washington', short: 'WA', tab: false },
  { value: 'MA', label: 'Massachusetts', short: 'MA', tab: false },
  { value: 'MD', label: 'Maryland', short: 'MD', tab: false },
  { value: 'CT', label: 'Connecticut', short: 'CT', tab: false },
  { value: 'UT', label: 'Utah', short: 'UT', tab: false },
  { value: 'IA', label: 'Iowa', short: 'IA', tab: false },
  { value: 'KY', label: 'Kentucky', short: 'KY', tab: false },
  { value: 'LA', label: 'Louisiana', short: 'LA', tab: false },
  { value: 'NV', label: 'Nevada', short: 'NV', tab: false },
  { value: 'TN', label: 'Tennessee', short: 'TN', tab: false },
  { value: 'IN', label: 'Indiana', short: 'IN', tab: false },
  { value: 'OK', label: 'Oklahoma', short: 'OK', tab: false },
  { value: 'SC', label: 'South Carolina', short: 'SC', tab: false },
  { value: 'AL', label: 'Alabama', short: 'AL', tab: false },
  { value: 'KS', label: 'Kansas', short: 'KS', tab: false },
  { value: 'AR', label: 'Arkansas', short: 'AR', tab: false },
  { value: 'DE', label: 'Delaware', short: 'DE', tab: false },
  { value: 'DC', label: 'Washington, D.C.', short: 'DC', tab: false },
  { value: 'HI', label: 'Hawaii', short: 'HI', tab: false },
  { value: 'ID', label: 'Idaho', short: 'ID', tab: false },
  { value: 'ME', label: 'Maine', short: 'ME', tab: false },
  { value: 'MN', label: 'Minnesota', short: 'MN', tab: false },
  { value: 'MS', label: 'Mississippi', short: 'MS', tab: false },
  { value: 'MO', label: 'Missouri', short: 'MO', tab: false },
  { value: 'MT', label: 'Montana', short: 'MT', tab: false },
  { value: 'NE', label: 'Nebraska', short: 'NE', tab: false },
  { value: 'NM', label: 'New Mexico', short: 'NM', tab: false },
  { value: 'ND', label: 'North Dakota', short: 'ND', tab: false },
  { value: 'RI', label: 'Rhode Island', short: 'RI', tab: false },
  { value: 'VT', label: 'Vermont', short: 'VT', tab: false },
  { value: 'WV', label: 'West Virginia', short: 'WV', tab: false },
  { value: 'WI', label: 'Wisconsin', short: 'WI', tab: false },
  { value: 'AK', label: 'Alaska', short: 'AK', tab: false },
  { value: 'NH', label: 'New Hampshire', short: 'NH', tab: false },
  { value: 'SD', label: 'South Dakota', short: 'SD', tab: false },
  { value: 'WY', label: 'Wyoming', short: 'WY', tab: false },
  { value: 'OTHER', label: 'Other state (federal only)', short: 'US', tab: false },
];

export const STATE_NAMES: Record<StateKey, string> = {
  TX: 'Texas',
  FL: 'Florida',
  NYC: 'New York City',
  IL: 'Illinois',
  OH: 'Ohio',
  MI: 'Michigan',
  CO: 'Colorado',
  OR: 'Oregon',
  CA: 'California',
  NJ: 'New Jersey',
  GA: 'Georgia',
  AZ: 'Arizona',
  PA: 'Pennsylvania',
  NC: 'North Carolina',
  VA: 'Virginia',
  WA: 'Washington',
  MA: 'Massachusetts',
  MD: 'Maryland',
  CT: 'Connecticut',
  UT: 'Utah',
  IA: 'Iowa',
  KY: 'Kentucky',
  LA: 'Louisiana',
  NV: 'Nevada',
  TN: 'Tennessee',
  IN: 'Indiana',
  OK: 'Oklahoma',
  SC: 'South Carolina',
  AL: 'Alabama',
  KS: 'Kansas',
  AR: 'Arkansas',
  DE: 'Delaware',
  DC: 'Washington, D.C.',
  HI: 'Hawaii',
  ID: 'Idaho',
  ME: 'Maine',
  MN: 'Minnesota',
  MS: 'Mississippi',
  MO: 'Missouri',
  MT: 'Montana',
  NE: 'Nebraska',
  NM: 'New Mexico',
  ND: 'North Dakota',
  RI: 'Rhode Island',
  VT: 'Vermont',
  WV: 'West Virginia',
  WI: 'Wisconsin',
  AK: 'Alaska',
  NH: 'New Hampshire',
  SD: 'South Dakota',
  WY: 'Wyoming',
  OTHER: 'your state',
};

export const NO_STATE_TAX_STATES: StateKey[] = [
  'TX',
  'FL',
  'NV',
  'TN',
  'WA',
  'AK',
  'NH',
  'SD',
  'WY',
  'OTHER',
];

/* ------------------------------------------------------------------ */
/* Federal 2027 (IRS Publication 15-T, 2027)                           */
/* ------------------------------------------------------------------ */

export const FEDERAL = {
  standardDeduction: { single: 16600, mfs: 16600, mfj: 33200, hoh: 24925 } as Record<FilingStatus, number>,
  w4Adjustment: { mfj: 12900, other: 8600 },
  socialSecurityRate: 0.062,
  socialSecurityWageBase: 192300,
  medicareRate: 0.0145,
  additionalMedicareRate: 0.009,
  additionalMedicareThreshold: 200000,
  roth401kLimit: 25500,
  hsaLimitSelfOnly: 4500,
  hsaLimitFamily: 9000,
  healthFsaLimit: 3500,
} as const;

/**
 * Annual Percentage Method tables — Standard (Form W-4 Step 2 NOT checked).
 * Values are taken directly from IRS Publication 15-T (2027), Worksheet 1A tables.
 */
export const FEDERAL_STANDARD_TABLES: Record<FilingStatus, TaxBracket[]> = {
  mfj: [
    { min: 0, max: 20300, base: 0, rate: 0, over: 0 },
    { min: 20300, max: 45900, base: 0, rate: 0.1, over: 20300 },
    { min: 45900, max: 124350, base: 2560, rate: 0.12, over: 45900 },
    { min: 124350, max: 238550, base: 11974, rate: 0.22, over: 124350 },
    { min: 238550, max: 436950, base: 37098, rate: 0.24, over: 238550 },
    { min: 436950, max: 549400, base: 84714, rate: 0.32, over: 436950 },
    { min: 549400, max: 813950, base: 120698, rate: 0.35, over: 549400 },
    { min: 813950, max: Infinity, base: 213290.5, rate: 0.37, over: 813950 },
  ],
  single: [
    { min: 0, max: 8000, base: 0, rate: 0, over: 0 },
    { min: 8000, max: 20800, base: 0, rate: 0.1, over: 8000 },
    { min: 20800, max: 60025, base: 1280, rate: 0.12, over: 20800 },
    { min: 60025, max: 117125, base: 5987, rate: 0.22, over: 60025 },
    { min: 117125, max: 216325, base: 18549, rate: 0.24, over: 117125 },
    { min: 216325, max: 272550, base: 42357, rate: 0.32, over: 216325 },
    { min: 272550, max: 669375, base: 60349, rate: 0.35, over: 272550 },
    { min: 669375, max: Infinity, base: 199237.75, rate: 0.37, over: 669375 },
  ],
  mfs: [
    { min: 0, max: 8000, base: 0, rate: 0, over: 0 },
    { min: 8000, max: 20800, base: 0, rate: 0.1, over: 8000 },
    { min: 20800, max: 60025, base: 1280, rate: 0.12, over: 20800 },
    { min: 60025, max: 117125, base: 5987, rate: 0.22, over: 60025 },
    { min: 117125, max: 216325, base: 18549, rate: 0.24, over: 117125 },
    { min: 216325, max: 272550, base: 42357, rate: 0.32, over: 216325 },
    { min: 272550, max: 669375, base: 60349, rate: 0.35, over: 272550 },
    { min: 669375, max: Infinity, base: 199237.75, rate: 0.37, over: 669375 },
  ],
  hoh: [
    { min: 0, max: 16325, base: 0, rate: 0, over: 0 },
    { min: 16325, max: 34575, base: 0, rate: 0.1, over: 16325 },
    { min: 34575, max: 85975, base: 1825, rate: 0.12, over: 34575 },
    { min: 85975, max: 125425, base: 7993, rate: 0.22, over: 85975 },
    { min: 125425, max: 224625, base: 16672, rate: 0.24, over: 125425 },
    { min: 224625, max: 280875, base: 40480, rate: 0.32, over: 224625 },
    { min: 280875, max: 677675, base: 58480, rate: 0.35, over: 280875 },
    { min: 677675, max: Infinity, base: 197360, rate: 0.37, over: 677675 },
  ],
};

/** Annual Percentage Method tables — Step 2 checkbox checked. */
export const FEDERAL_STEP2_TABLES: Record<FilingStatus, TaxBracket[]> = {
  mfj: [
    { min: 0, max: 16600, base: 0, rate: 0, over: 0 },
    { min: 16600, max: 29400, base: 0, rate: 0.1, over: 16600 },
    { min: 29400, max: 68625, base: 1280, rate: 0.12, over: 29400 },
    { min: 68625, max: 125725, base: 5987, rate: 0.22, over: 68625 },
    { min: 125725, max: 224925, base: 18549, rate: 0.24, over: 125725 },
    { min: 224925, max: 281150, base: 42357, rate: 0.32, over: 224925 },
    { min: 281150, max: 413425, base: 60349, rate: 0.35, over: 281150 },
    { min: 413425, max: Infinity, base: 106645.25, rate: 0.37, over: 413425 },
  ],
  single: [
    { min: 0, max: 8300, base: 0, rate: 0, over: 0 },
    { min: 8300, max: 14700, base: 0, rate: 0.1, over: 8300 },
    { min: 14700, max: 34313, base: 640, rate: 0.12, over: 14700 },
    { min: 34313, max: 62863, base: 2993.5, rate: 0.22, over: 34313 },
    { min: 62863, max: 112463, base: 9274.5, rate: 0.24, over: 62863 },
    { min: 112463, max: 140575, base: 21178.5, rate: 0.32, over: 112463 },
    { min: 140575, max: 338988, base: 30174.5, rate: 0.35, over: 140575 },
    { min: 338988, max: Infinity, base: 99618.88, rate: 0.37, over: 338988 },
  ],
  mfs: [
    { min: 0, max: 8300, base: 0, rate: 0, over: 0 },
    { min: 8300, max: 14700, base: 0, rate: 0.1, over: 8300 },
    { min: 14700, max: 34313, base: 640, rate: 0.12, over: 14700 },
    { min: 34313, max: 62863, base: 2993.5, rate: 0.22, over: 34313 },
    { min: 62863, max: 112463, base: 9274.5, rate: 0.24, over: 62863 },
    { min: 112463, max: 140575, base: 21178.5, rate: 0.32, over: 112463 },
    { min: 140575, max: 338988, base: 30174.5, rate: 0.35, over: 140575 },
    { min: 338988, max: Infinity, base: 99618.88, rate: 0.37, over: 338988 },
  ],
  hoh: [
    { min: 0, max: 12463, base: 0, rate: 0, over: 0 },
    { min: 12463, max: 21588, base: 0, rate: 0.1, over: 12463 },
    { min: 21588, max: 47288, base: 912.5, rate: 0.12, over: 21588 },
    { min: 47288, max: 67013, base: 3996.5, rate: 0.22, over: 47288 },
    { min: 67013, max: 116613, base: 8336, rate: 0.24, over: 67013 },
    { min: 116613, max: 144738, base: 20240, rate: 0.32, over: 116613 },
    { min: 144738, max: 343138, base: 29240, rate: 0.35, over: 144738 },
    { min: 343138, max: Infinity, base: 98680, rate: 0.37, over: 343138 },
  ],
};

/** Federal income tax brackets applied to taxable income on a 2027 return (for reference tables). */
export const FEDERAL_TAX_BRACKETS_2027: Record<FilingStatus, TaxBracket[]> = {
  single: buildBrackets([
    [0, 12800, 0.1],
    [12800, 51900, 0.12],
    [51900, 110600, 0.22],
    [110600, 210450, 0.24],
    [210450, 265800, 0.32],
    [265800, 663750, 0.35],
    [663750, Infinity, 0.37],
  ]),
  mfs: buildBrackets([
    [0, 12800, 0.1],
    [12800, 51900, 0.12],
    [51900, 110600, 0.22],
    [110600, 210450, 0.24],
    [210450, 265800, 0.32],
    [265800, 663750, 0.35],
    [663750, Infinity, 0.37],
  ]),
  hoh: buildBrackets([
    [0, 18250, 0.1],
    [18250, 69900, 0.12],
    [69900, 110100, 0.22],
    [110100, 209950, 0.24],
    [209950, 265200, 0.32],
    [265200, 663700, 0.35],
    [663700, Infinity, 0.37],
  ]),
  mfj: buildBrackets([
    [0, 25600, 0.1],
    [25600, 103800, 0.12],
    [103800, 221200, 0.22],
    [221200, 420900, 0.24],
    [420900, 531600, 0.32],
    [531600, 797250, 0.35],
    [797250, Infinity, 0.37],
  ]),
};

/* ------------------------------------------------------------------ */
/* State 2027 parameters                                               */
/* ------------------------------------------------------------------ */

export const ILLINOIS = {
  rate: 0.0495,
  basicAllowance: 3025,
  additionalAllowance: 1000,
} as const;

export const MICHIGAN = {
  rate: 0.0425,
  personalExemption: 6100,
  cities: {
    detroit_resident: { label: 'Detroit city income tax (resident)', rate: 0.024 },
    detroit_nonresident: { label: 'Detroit city income tax (nonresident)', rate: 0.012 },
    grand_rapids_resident: { label: 'Grand Rapids city income tax (resident)', rate: 0.015 },
    grand_rapids_nonresident: { label: 'Grand Rapids city income tax (nonresident)', rate: 0.0075 },
  } satisfies Record<Exclude<MichiganCity, 'none' | 'custom'>, { label: string; rate: number }>,
} as const;

export const OHIO = {
  exemptionValue: 650,
  brackets: buildBrackets([
    [0, 26050, 0.016],
    [26050, 100000, 0.0299],
    [100000, Infinity, 0.034],
  ]),
  cities: {
    columbus: { label: 'Columbus city income tax', rate: 2.5 },
    cleveland: { label: 'Cleveland city income tax', rate: 2.5 },
    cincinnati: { label: 'Cincinnati city income tax', rate: 1.8 },
    toledo: { label: 'Toledo city income tax', rate: 2.5 },
    dayton: { label: 'Dayton city income tax', rate: 2.5 },
    akron: { label: 'Akron city income tax', rate: 2.5 },
    youngstown: { label: 'Youngstown city income tax', rate: 2.75 },
  } satisfies Record<Exclude<OhioCity, 'none' | 'custom'>, { label: string; rate: number }>,
} as const;

export const COLORADO = {
  // 2027 withholding allowance per employee (Form DR 1098 / DR 0004)
  allowance: { single: 5500, mfs: 5500, mfj: 11000, hoh: 8500 } as Record<FilingStatus, number>,
  // 2027 graduated schedule (Amendment 87), used for all filing statuses.
  brackets: buildBrackets([
    [0, 25000, 0.037],
    [25000, 100000, 0.042],
    [100000, 500000, 0.044],
    [500000, 750000, 0.074],
    [750000, 1000000, 0.079],
    [1000000, Infinity, 0.084],
  ]),
  famliTotalRate: 0.0086,
  famliEmployeeRate: 0.0043,
  famliWageBase: 192300,
} as const;

const NY_SINGLE = buildBrackets([
  [0, 8500, 0.038],
  [8500, 11700, 0.043],
  [11700, 13900, 0.0505],
  [13900, 80650, 0.053],
  [80650, 215400, 0.058],
  [215400, 1077550, 0.0685],
  [1077550, 5000000, 0.0965],
  [5000000, 25000000, 0.103],
  [25000000, Infinity, 0.109],
]);

const NY_MFJ = buildBrackets([
  [0, 17150, 0.038],
  [17150, 23600, 0.043],
  [23600, 27900, 0.0505],
  [27900, 161550, 0.053],
  [161550, 323200, 0.058],
  [323200, 2155350, 0.0685],
  [2155350, 5000000, 0.0965],
  [5000000, 25000000, 0.103],
  [25000000, Infinity, 0.109],
]);

const NY_HOH = buildBrackets([
  [0, 12800, 0.038],
  [12800, 17650, 0.043],
  [17650, 20900, 0.0505],
  [20900, 107650, 0.053],
  [107650, 269300, 0.058],
  [269300, 1616450, 0.0685],
  [1616450, 5000000, 0.0965],
  [5000000, 25000000, 0.103],
  [25000000, Infinity, 0.109],
]);

const NYC_SINGLE = buildBrackets([
  [0, 12000, 0.03078],
  [12000, 25000, 0.03762],
  [25000, 50000, 0.03819],
  [50000, Infinity, 0.03876],
]);

const NYC_MFJ = buildBrackets([
  [0, 21600, 0.03078],
  [21600, 45000, 0.03762],
  [45000, 90000, 0.03819],
  [90000, Infinity, 0.03876],
]);

const NYC_HOH = buildBrackets([
  [0, 14400, 0.03078],
  [14400, 30000, 0.03762],
  [30000, 60000, 0.03819],
  [60000, Infinity, 0.03876],
]);

export const NEW_YORK = {
  standardDeduction: { single: 8000, mfs: 8000, mfj: 16050, hoh: 11200 } as Record<FilingStatus, number>,
  // 2027 New York State rates (NYS-50-T-NYS, 1/27; Chapter 59 of the Laws of 2025).
  stateBrackets: { single: NY_SINGLE, mfs: NY_SINGLE, mfj: NY_MFJ, hoh: NY_HOH } as Record<
    FilingStatus,
    TaxBracket[]
  >,
  // NYC resident tax (unchanged for 2027).
  nycBrackets: { single: NYC_SINGLE, mfs: NYC_SINGLE, mfj: NYC_MFJ, hoh: NYC_HOH } as Record<
    FilingStatus,
    TaxBracket[]
  >,
  yonkersSurchargeRate: 0.1675,
  pflRate: 0.00452,
  pflAnnualCap: 451.81,
  disabilityRate: 0.005,
  disabilityWeeklyCap: 0.6,
} as const;

const OR_SINGLE = buildBrackets([
  [0, 4700, 0.0475],
  [4700, 11750, 0.0675],
  [11750, 125000, 0.0875],
  [125000, Infinity, 0.099],
]);

const OR_MFJ = buildBrackets([
  [0, 9400, 0.0475],
  [9400, 23500, 0.0675],
  [23500, 250000, 0.0875],
  [250000, Infinity, 0.099],
]);

export const OREGON = {
  standardDeduction: { single: 3000, mfs: 3000, hoh: 6000, mfj: 6000 } as Record<FilingStatus, number>,
  brackets: { single: OR_SINGLE, mfs: OR_SINGLE, hoh: OR_SINGLE, mfj: OR_MFJ } as Record<
    FilingStatus,
    TaxBracket[]
  >,
  personalCredit: { single: 272, mfs: 272, mfj: 544, hoh: 272 } as Record<FilingStatus, number>,
  paidLeaveEmployeeRate: 0.006,
  paidLeaveWageBase: 192300,
  transitTaxRate: 0.001,
  federalSubtractionCap: 9000,
  metroThreshold: { single: 132000, mfs: 132000, mfj: 211000, hoh: 211000 } as Record<FilingStatus, number>,
  pfaFirstThreshold: { single: 125000, mfs: 125000, mfj: 200000, hoh: 200000 } as Record<FilingStatus, number>,
  pfaSecondThreshold: { single: 250000, mfs: 250000, mfj: 400000, hoh: 400000 } as Record<FilingStatus, number>,
  pfaRate: 0.015,
} as const;

/* ------------------------------------------------------------------ */
/* Additional 2027 state parameters                                    */
/* ------------------------------------------------------------------ */

const CA_SINGLE = buildBrackets([
  [0, 11456, 0.01],
  [11456, 27157, 0.02],
  [27157, 42861, 0.04],
  [42861, 59498, 0.06],
  [59498, 75197, 0.08],
  [75197, 384109, 0.093],
  [384109, 460927, 0.103],
  [460927, 768213, 0.113],
  [768213, Infinity, 0.123],
]);

const CA_MFJ = buildBrackets([
  [0, 22912, 0.01],
  [22912, 54314, 0.02],
  [54314, 85722, 0.04],
  [85722, 118996, 0.06],
  [118996, 150394, 0.08],
  [150394, 768218, 0.093],
  [768218, 921854, 0.103],
  [921854, 1536426, 0.113],
  [1536426, Infinity, 0.123],
]);

export const CALIFORNIA = {
  standardDeduction: { single: 5900, mfs: 5900, hoh: 11800, mfj: 11800 } as Record<FilingStatus, number>,
  exemptionCredit: { single: 158, mfs: 158, hoh: 316, mfj: 316 } as Record<FilingStatus, number>,
  brackets: { single: CA_SINGLE, mfs: CA_SINGLE, hoh: CA_MFJ, mfj: CA_MFJ } as Record<FilingStatus, TaxBracket[]>,
  mentalHealthThreshold: 1000000,
  mentalHealthRate: 0.01,
  sdiRate: 0.014,
} as const;

const NJ_SINGLE = buildBrackets([
  [0, 20000, 0.014],
  [20000, 35000, 0.0175],
  [35000, 40000, 0.035],
  [40000, 75000, 0.05525],
  [75000, 500000, 0.0637],
  [500000, 1000000, 0.0897],
  [1000000, Infinity, 0.1075],
]);

const NJ_MFJ = buildBrackets([
  [0, 20000, 0.014],
  [20000, 50000, 0.0175],
  [50000, 70000, 0.0245],
  [70000, 80000, 0.035],
  [80000, 150000, 0.05525],
  [150000, 500000, 0.0637],
  [500000, 1000000, 0.0897],
  [1000000, Infinity, 0.1075],
]);

export const NEW_JERSEY = {
  standardDeduction: { single: 1000, mfs: 1000, hoh: 1500, mfj: 2000 } as Record<FilingStatus, number>,
  brackets: { single: NJ_SINGLE, mfs: NJ_SINGLE, hoh: NJ_SINGLE, mfj: NJ_MFJ } as Record<
    FilingStatus,
    TaxBracket[]
  >,
  uiRate: 0.003825,
  wfRate: 0.000425,
  uiWageBase: 46400,
  tdiRate: 0.0024,
  fliRate: 0.0024,
  leaveWageBase: 177100,
} as const;

export const GEORGIA = {
  rate: 0.0499,
  standardDeduction: { single: 15000, mfs: 15000, hoh: 15000, mfj: 30000 } as Record<FilingStatus, number>,
} as const;

export const ARIZONA = {
  rate: 0.025,
  standardDeduction: { single: 16600, mfs: 16600, hoh: 24925, mfj: 33200 } as Record<FilingStatus, number>,
} as const;

export const PENNSYLVANIA = {
  rate: 0.0307,
  localDefaultRate: 0.01,
} as const;

export const NORTH_CAROLINA = {
  rate: 0.0349,
  standardDeduction: { single: 12750, mfs: 12750, hoh: 19125, mfj: 25500 } as Record<FilingStatus, number>,
} as const;

export const VIRGINIA = {
  standardDeduction: { single: 9200, mfs: 9200, hoh: 9200, mfj: 18400 } as Record<FilingStatus, number>,
  personalExemption: { single: 930, mfs: 930, hoh: 930, mfj: 1860 } as Record<FilingStatus, number>,
  brackets: buildBrackets([
    [0, 3000, 0.02],
    [3000, 5000, 0.03],
    [5000, 17000, 0.05],
    [17000, Infinity, 0.0575],
  ]),
} as const;

export const WASHINGTON = {
  pfmlTotalRate: 0.012,
  pfmlEmployeeShare: 0.707,
  pfmlEmployeeRate: 0.008484,
  pfmlWageBase: 192300,
  caresRate: 0.0058,
} as const;

export const MASSACHUSETTS = {
  rate: 0.05,
  surtaxRate: 0.04,
  surtaxThreshold: 1143700,
  personalExemption: { single: 4400, mfs: 4400, hoh: 6800, mfj: 8800 } as Record<FilingStatus, number>,
  pfmlEmployeeRate: 0.0046,
  pfmlWageBase: 192300,
} as const;

const MD_SINGLE = buildBrackets([
  [0, 1000, 0.02],
  [1000, 2000, 0.03],
  [2000, 3000, 0.04],
  [3000, 100000, 0.0475],
  [100000, 125000, 0.05],
  [125000, 150000, 0.0525],
  [150000, 250000, 0.055],
  [250000, 500000, 0.0575],
  [500000, 1000000, 0.0625],
  [1000000, Infinity, 0.065],
]);

const MD_MFJ = buildBrackets([
  [0, 1000, 0.02],
  [1000, 2000, 0.03],
  [2000, 3000, 0.04],
  [3000, 150000, 0.0475],
  [150000, 175000, 0.05],
  [175000, 225000, 0.0525],
  [225000, 300000, 0.055],
  [300000, 600000, 0.0575],
  [600000, 1200000, 0.0625],
  [1200000, Infinity, 0.065],
]);

export const MARYLAND = {
  standardDeduction: { single: 3500, mfs: 3500, hoh: 7000, mfj: 7000 } as Record<FilingStatus, number>,
  personalExemption: 3200,
  exemptionCount: { single: 1, mfs: 1, hoh: 1, mfj: 2 } as Record<FilingStatus, number>,
  brackets: { single: MD_SINGLE, mfs: MD_SINGLE, hoh: MD_MFJ, mfj: MD_MFJ } as Record<
    FilingStatus,
    TaxBracket[]
  >,
  famliEmployeeRate: 0.0045,
  famliWageBase: 192300,
} as const;

/* ------------------------------------------------------------------ */
/* 2027 state parameters: CT, UT, IA, KY, LA, NV, TN, IN, OK, SC, AL, KS */
/* ------------------------------------------------------------------ */

const CT_F = buildBrackets([
  [0, 10000, 0.02],
  [10000, 50000, 0.045],
  [50000, 100000, 0.055],
  [100000, 200000, 0.06],
  [200000, 250000, 0.065],
  [250000, 500000, 0.069],
  [500000, Infinity, 0.0699],
]);

const CT_B = buildBrackets([
  [0, 16000, 0.02],
  [16000, 80000, 0.045],
  [80000, 160000, 0.055],
  [160000, 320000, 0.06],
  [320000, 400000, 0.065],
  [400000, 800000, 0.069],
  [800000, Infinity, 0.0699],
]);

const CT_C = buildBrackets([
  [0, 20000, 0.02],
  [20000, 100000, 0.045],
  [100000, 200000, 0.055],
  [200000, 400000, 0.06],
  [400000, 500000, 0.065],
  [500000, 1000000, 0.069],
  [1000000, Infinity, 0.0699],
]);

/**
 * Connecticut personal tax credit (TPG-211 Table E) — first salary threshold
 * that is equal to or greater than the annualized salary sets the credit.
 * Order matches CT_WITHHOLDING_CODES: single = code F, mfs = code A,
 * hoh = code B, mfj = code C (married spouse without earned income).
 */
const CT_CREDIT_PERCENTS = [
  0, 75, 70, 65, 60, 55, 50, 45, 40, 35, 30, 25, 20, 15, 14, 13, 12, 11, 10, 9, 8, 7, 6, 5, 4, 3, 2, 1,
] as const;

const CT_CREDIT_THRESHOLDS: Record<FilingStatus, number[]> = {
  mfs: [
    12000, 15000, 15500, 16000, 16500, 17000, 17500, 18000, 18500, 20000, 20500, 21000, 21500, 25000,
    25500, 26000, 26500, 27000, 48000, 48500, 49000, 49500, 50000, 50500, 51000, 51500, 52000, 52500,
  ],
  hoh: [
    19000, 24000, 24500, 25000, 25500, 26000, 26500, 27000, 27500, 34000, 34500, 35000, 35500, 44000,
    44500, 45000, 45500, 46000, 74000, 74500, 75000, 75500, 76000, 76500, 77000, 77500, 78000, 78500,
  ],
  mfj: [
    24000, 30000, 30500, 31000, 31500, 32000, 32500, 33000, 33500, 40000, 40500, 41000, 41500, 50000,
    50500, 51000, 51500, 52000, 96000, 96500, 97000, 97500, 98000, 98500, 99000, 99500, 100000, 100500,
  ],
  single: [
    15000, 18800, 19300, 19800, 20300, 20800, 21300, 21800, 22300, 25000, 25500, 26000, 26500, 31300,
    31800, 32300, 32800, 33300, 60000, 60500, 61000, 61500, 62000, 62500, 63000, 63500, 64000, 64500,
  ],
};

export const CONNECTICUT = {
  exemptionMax: { single: 15000, mfs: 12000, hoh: 19000, mfj: 24000 } as Record<FilingStatus, number>,
  exemptionPhaseStart: { single: 30000, mfs: 24000, hoh: 38000, mfj: 48000 } as Record<FilingStatus, number>,
  brackets: { single: CT_F, mfs: CT_F, hoh: CT_B, mfj: CT_C } as Record<FilingStatus, TaxBracket[]>,
  /** 2% tax rate phase-out add-back (TPG-211 Table C). */
  phaseOut: {
    single: { start: 56500, step: 5000, increment: 25, max: 250 },
    mfs: { start: 50250, step: 2500, increment: 25, max: 250 },
    hoh: { start: 78500, step: 4000, increment: 40, max: 400 },
    mfj: { start: 100500, step: 5000, increment: 50, max: 500 },
  } as Record<FilingStatus, { start: number; step: number; increment: number; max: number }>,
  creditPercents: CT_CREDIT_PERCENTS,
  creditThresholds: CT_CREDIT_THRESHOLDS,
  paidLeaveRate: 0.005,
  paidLeaveWageBase: 192300,
} as const;

export const UTAH = {
  rate: 0.0445,
  baseAllowance: { single: 485, mfs: 485, hoh: 485, mfj: 970 } as Record<FilingStatus, number>,
  phaseStart: { single: 9348, mfs: 9348, hoh: 9348, mfj: 18696 } as Record<FilingStatus, number>,
  phaseRate: 0.013,
} as const;

export const IOWA = {
  rate: 0.038,
  withholdingDeduction: { single: 13400, mfs: 13400, hoh: 20125, mfj: 26800 } as Record<FilingStatus, number>,
} as const;

export const KENTUCKY = {
  rate: 0.035,
  standardDeduction: 3470,
} as const;

export const LOUISIANA = {
  withholdingRate: 0.0309,
  standardDeduction: { single: 13313, mfs: 13313, hoh: 26626, mfj: 26626 } as Record<FilingStatus, number>,
} as const;

export const INDIANA = {
  rate: 0.029,
  personalExemption: 1000,
  exemptionCount: { single: 1, mfs: 1, hoh: 1, mfj: 2 } as Record<FilingStatus, number>,
} as const;

const OK_SINGLE = buildBrackets([
  [0, 3750, 0],
  [3750, 4900, 0.025],
  [4900, 7200, 0.035],
  [7200, Infinity, 0.045],
]);

const OK_JOINT = buildBrackets([
  [0, 7500, 0],
  [7500, 9800, 0.025],
  [9800, 14400, 0.035],
  [14400, Infinity, 0.045],
]);

export const OKLAHOMA = {
  standardDeduction: { single: 6350, mfs: 6350, hoh: 9350, mfj: 12700 } as Record<FilingStatus, number>,
  personalExemption: 1000,
  exemptionCount: { single: 1, mfs: 1, hoh: 1, mfj: 2 } as Record<FilingStatus, number>,
  brackets: { single: OK_SINGLE, mfs: OK_SINGLE, hoh: OK_JOINT, mfj: OK_JOINT } as Record<
    FilingStatus,
    TaxBracket[]
  >,
} as const;

/**
 * South Carolina 2027 withholding formula (WH-1603F, Rev. 10/28/26).
 * The return-level SCIAD differs; this mirrors the paycheck withholding formula.
 */
export const SOUTH_CAROLINA = {
  lowRate: 0.0199,
  highRate: 0.0521,
  bracketThreshold: 19000,
  highRateOffset: 611.8,
  allowance: 2250,
  sciadRate: 0.1,
  sciadMax: 3750,
  /** Assumed SC W-4 allowances: 1 single/MFS/HOH, 2 married filing jointly. */
  defaultAllowances: { single: 1, mfs: 1, hoh: 1, mfj: 2 } as Record<FilingStatus, number>,
} as const;

const AL_SINGLE = buildBrackets([
  [0, 500, 0.02],
  [500, 3000, 0.04],
  [3000, Infinity, 0.05],
]);

const AL_MFJ = buildBrackets([
  [0, 1000, 0.02],
  [1000, 6000, 0.04],
  [6000, Infinity, 0.05],
]);

export const ALABAMA = {
  brackets: { single: AL_SINGLE, mfs: AL_SINGLE, hoh: AL_SINGLE, mfj: AL_MFJ } as Record<
    FilingStatus,
    TaxBracket[]
  >,
  standardDeductionMax: { single: 3000, mfs: 4250, hoh: 5200, mfj: 8500 } as Record<FilingStatus, number>,
  standardDeductionFloor: { single: 2500, mfs: 2500, hoh: 2500, mfj: 5000 } as Record<FilingStatus, number>,
  personalExemption: { single: 1500, mfs: 1500, hoh: 3000, mfj: 3000 } as Record<FilingStatus, number>,
} as const;

const KS_SINGLE = buildBrackets([
  [0, 23000, 0.052],
  [23000, Infinity, 0.0558],
]);

const KS_MFJ = buildBrackets([
  [0, 46000, 0.052],
  [46000, Infinity, 0.0558],
]);

export const KANSAS = {
  standardDeduction: { single: 3605, mfs: 4120, hoh: 6180, mfj: 8240 } as Record<FilingStatus, number>,
  personalExemption: { single: 9160, mfs: 9160, hoh: 11480, mfj: 18320 } as Record<FilingStatus, number>,
  brackets: { single: KS_SINGLE, mfs: KS_SINGLE, hoh: KS_SINGLE, mfj: KS_MFJ } as Record<
    FilingStatus,
    TaxBracket[]
  >,
} as const;

/* ------------------------------------------------------------------ */
/* Public metadata used by UI copy                                     */
/* ------------------------------------------------------------------ */

export const STATE_TAX_SUMMARY: Record<
  StateKey,
  { name: string; taxLine: string; hasStateIncomeTax: boolean }
> = {
  TX: { name: 'Texas', taxLine: 'No state income tax', hasStateIncomeTax: false },
  FL: { name: 'Florida', taxLine: 'No state income tax', hasStateIncomeTax: false },
  NYC: { name: 'New York City', taxLine: 'NY State + NYC resident tax', hasStateIncomeTax: true },
  IL: { name: 'Illinois', taxLine: '4.95% flat state income tax', hasStateIncomeTax: true },
  OH: { name: 'Ohio', taxLine: 'OH withholding + city / school tax', hasStateIncomeTax: true },
  MI: { name: 'Michigan', taxLine: '4.25% flat + city tax if applicable', hasStateIncomeTax: true },
  CO: { name: 'Colorado', taxLine: '3.7%–8.4% + FAMLI', hasStateIncomeTax: true },
  OR: { name: 'Oregon', taxLine: 'OR rates + Paid Leave + local', hasStateIncomeTax: true },
  CA: { name: 'California', taxLine: '1%–13.3% + 1.4% SDI', hasStateIncomeTax: true },
  NJ: { name: 'New Jersey', taxLine: '1.4%–10.75% + TDI, FLI, UI', hasStateIncomeTax: true },
  GA: { name: 'Georgia', taxLine: '4.99% flat state income tax', hasStateIncomeTax: true },
  AZ: { name: 'Arizona', taxLine: '2.5% flat state income tax', hasStateIncomeTax: true },
  PA: { name: 'Pennsylvania', taxLine: '3.07% flat + local EIT', hasStateIncomeTax: true },
  NC: { name: 'North Carolina', taxLine: '3.49% flat state income tax', hasStateIncomeTax: true },
  VA: { name: 'Virginia', taxLine: '2%–5.75% state income tax', hasStateIncomeTax: true },
  WA: { name: 'Washington', taxLine: 'No income tax · PFML + WA Cares', hasStateIncomeTax: false },
  MA: { name: 'Massachusetts', taxLine: '5% flat + PFML (4% surtax >$1.14M)', hasStateIncomeTax: true },
  MD: { name: 'Maryland', taxLine: '2%–6.5% + county tax + FAMLI', hasStateIncomeTax: true },
  CT: { name: 'Connecticut', taxLine: '2%–6.99% + 0.5% paid leave', hasStateIncomeTax: true },
  UT: { name: 'Utah', taxLine: '4.45% flat minus withholding allowance', hasStateIncomeTax: true },
  IA: { name: 'Iowa', taxLine: '3.8% flat state income tax', hasStateIncomeTax: true },
  KY: { name: 'Kentucky', taxLine: '3.5% flat state income tax', hasStateIncomeTax: true },
  LA: { name: 'Louisiana', taxLine: '3% income tax (3.09% withholding)', hasStateIncomeTax: true },
  NV: { name: 'Nevada', taxLine: 'No state income tax', hasStateIncomeTax: false },
  TN: { name: 'Tennessee', taxLine: 'No state income tax on wages', hasStateIncomeTax: false },
  IN: { name: 'Indiana', taxLine: '2.9% flat + county income tax', hasStateIncomeTax: true },
  OK: { name: 'Oklahoma', taxLine: '0%–4.5% brackets', hasStateIncomeTax: true },
  SC: { name: 'South Carolina', taxLine: '1.99%–5.21% withholding + SCIAD', hasStateIncomeTax: true },
  AL: { name: 'Alabama', taxLine: '2%–5% + federal tax deduction', hasStateIncomeTax: true },
  KS: { name: 'Kansas', taxLine: '5.2%–5.58% brackets', hasStateIncomeTax: true },
  AR: { name: 'Arkansas', taxLine: '0%–3.7% brackets + $29 credit', hasStateIncomeTax: true },
  DE: { name: 'Delaware', taxLine: '0%–6.6% brackets + 0.4% Paid Leave', hasStateIncomeTax: true },
  DC: { name: 'Washington, D.C.', taxLine: '4%–10.75% brackets', hasStateIncomeTax: true },
  HI: { name: 'Hawaii', taxLine: '1.4%–13% brackets + TDI', hasStateIncomeTax: true },
  ID: { name: 'Idaho', taxLine: '5.3% flat above zero bracket', hasStateIncomeTax: true },
  ME: { name: 'Maine', taxLine: '5.8%–9.15% brackets + PFML', hasStateIncomeTax: true },
  MN: { name: 'Minnesota', taxLine: '5.35%–9.85% brackets + Paid Leave', hasStateIncomeTax: true },
  MS: { name: 'Mississippi', taxLine: '3.75% flat above $10,000', hasStateIncomeTax: true },
  MO: { name: 'Missouri', taxLine: '0%–4.7% brackets + local city tax', hasStateIncomeTax: true },
  MT: { name: 'Montana', taxLine: '4.7%–5.4% brackets', hasStateIncomeTax: true },
  NE: { name: 'Nebraska', taxLine: '2.46%–3.99% brackets + credit', hasStateIncomeTax: true },
  NM: { name: 'New Mexico', taxLine: '1.5%–5.9% brackets', hasStateIncomeTax: true },
  ND: { name: 'North Dakota', taxLine: '0%–2.5% brackets', hasStateIncomeTax: true },
  RI: { name: 'Rhode Island', taxLine: '3.75%–6.99% brackets + TDI', hasStateIncomeTax: true },
  VT: { name: 'Vermont', taxLine: '3.35%–8.75% brackets', hasStateIncomeTax: true },
  WV: { name: 'West Virginia', taxLine: '2.11%–4.58% brackets', hasStateIncomeTax: true },
  WI: { name: 'Wisconsin', taxLine: '3.5%–7.65% brackets', hasStateIncomeTax: true },
  AK: { name: 'Alaska', taxLine: 'No state income tax', hasStateIncomeTax: false },
  NH: { name: 'New Hampshire', taxLine: 'No state wage income tax', hasStateIncomeTax: false },
  SD: { name: 'South Dakota', taxLine: 'No state income tax', hasStateIncomeTax: false },
  WY: { name: 'Wyoming', taxLine: 'No state income tax', hasStateIncomeTax: false },
  OTHER: { name: 'Other state', taxLine: 'Federal only — state tax not included', hasStateIncomeTax: false },
};

export const OHIO_CITY_OPTIONS: { value: OhioCity; label: string }[] = [
  { value: 'none', label: 'No city tax / not sure' },
  { value: 'columbus', label: 'Columbus — 2.5%' },
  { value: 'cleveland', label: 'Cleveland — 2.5%' },
  { value: 'cincinnati', label: 'Cincinnati — 1.8%' },
  { value: 'toledo', label: 'Toledo — 2.5%' },
  { value: 'dayton', label: 'Dayton — 2.5%' },
  { value: 'akron', label: 'Akron — 2.5%' },
  { value: 'youngstown', label: 'Youngstown — 2.75%' },
  { value: 'custom', label: 'Other city — enter rate' },
];

export const MICHIGAN_CITY_OPTIONS: { value: MichiganCity; label: string }[] = [
  { value: 'none', label: 'No city tax / not sure' },
  { value: 'detroit_resident', label: 'Detroit — resident (2.4%)' },
  { value: 'detroit_nonresident', label: 'Detroit — nonresident (1.2%)' },
  { value: 'grand_rapids_resident', label: 'Grand Rapids — resident (1.5%)' },
  { value: 'grand_rapids_nonresident', label: 'Grand Rapids — nonresident (0.75%)' },
  { value: 'custom', label: 'Other Michigan city — enter rate' },
];

export const OREGON_AREA_OPTIONS: { value: OregonArea; label: string }[] = [
  { value: 'none', label: 'Outside Portland / Multnomah County' },
  { value: 'both', label: 'Portland Metro + Multnomah County' },
  { value: 'metro', label: 'Metro district only' },
  { value: 'multnomah', label: 'Multnomah County only' },
];

export const NY_RESIDENCY_OPTIONS: { value: NyResidency; label: string }[] = [
  { value: 'nyc', label: 'NYC resident (five boroughs)' },
  { value: 'ny_state', label: 'Rest of New York / commuter' },
  { value: 'yonkers', label: 'Yonkers resident' },
];
