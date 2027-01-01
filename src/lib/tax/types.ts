export type FilingStatus = 'single' | 'mfj' | 'mfs' | 'hoh';

export type PayFrequency = 'weekly' | 'biweekly' | 'semimonthly' | 'monthly';

export type StateKey =
  | 'TX'
  | 'FL'
  | 'NYC'
  | 'IL'
  | 'OH'
  | 'MI'
  | 'CO'
  | 'OR'
  | 'CA'
  | 'NJ'
  | 'GA'
  | 'AZ'
  | 'PA'
  | 'NC'
  | 'VA'
  | 'WA'
  | 'MA'
  | 'MD'
  | 'CT'
  | 'UT'
  | 'IA'
  | 'KY'
  | 'LA'
  | 'NV'
  | 'TN'
  | 'IN'
  | 'OK'
  | 'SC'
  | 'AL'
  | 'KS'
  | 'AR'
  | 'DE'
  | 'DC'
  | 'HI'
  | 'ID'
  | 'ME'
  | 'MN'
  | 'MS'
  | 'MO'
  | 'MT'
  | 'NE'
  | 'NM'
  | 'ND'
  | 'RI'
  | 'VT'
  | 'WV'
  | 'WI'
  | 'AK'
  | 'NH'
  | 'SD'
  | 'WY'
  | 'OTHER';

export type NyResidency = 'nyc' | 'yonkers' | 'ny_state';

export type OhioCity =
  | 'none'
  | 'columbus'
  | 'cleveland'
  | 'cincinnati'
  | 'toledo'
  | 'dayton'
  | 'akron'
  | 'youngstown'
  | 'custom';

export type MichiganCity =
  | 'none'
  | 'detroit_resident'
  | 'detroit_nonresident'
  | 'grand_rapids_resident'
  | 'grand_rapids_nonresident'
  | 'custom';

export type OregonArea = 'none' | 'metro' | 'multnomah' | 'both';

export type PayMode = 'salary' | 'hourly';

export interface CalculatorInput {
  payMode: PayMode;
  /** Gross annual salary when payMode is "salary". */
  annualSalary: number;
  /** Hourly rate when payMode is "hourly". */
  hourlyRate: number;
  /** Regular hours worked per week (hourly mode). */
  hoursPerWeek: number;
  /** Overtime hours per week, paid at 1.5x (on top of regular hours). */
  overtimeHours: number;
  /** Double-time hours per week, paid at 2x (on top of regular hours). */
  doubleTimeHours: number;
  state: StateKey;
  payFrequency: PayFrequency;
  filingStatus: FilingStatus;
  /** Traditional 401(k) deferral as a percent of gross pay (0-100). */
  k401Percent: number;
  /** Section 125 health / dental / vision premium per paycheck. */
  healthPerPaycheck: number;
  /** HSA or FSA contribution per paycheck (pre-tax, also reduces FICA). */
  hsaFsaPerPaycheck: number;
  /** Roth 401(k), garnishments or other post-tax deductions per paycheck. */
  otherPostTaxPerPaycheck: number;
  w4Step2: boolean;
  /** Step 3 credits, annual dollar amount. */
  w4Credits: number;
  /** Step 4(a) other income, annual dollar amount. */
  w4OtherIncome: number;
  /** Step 4(b) deductions, annual dollar amount. */
  w4Deductions: number;
  /** Step 4(c) extra withholding, per paycheck. */
  w4ExtraPerPaycheck: number;
  nyResidency: NyResidency;
  nyPfl: boolean;
  nyDisability: boolean;
  ohioCity: OhioCity;
  /** Custom Ohio city rate in percent (e.g. 2.25). */
  ohioCityRate: number;
  /** Ohio school district income tax rate in percent. */
  ohioSchoolRate: number;
  michiganCity: MichiganCity;
  /** Custom Michigan city rate in percent. */
  michiganCityRate: number;
  oregonArea: OregonArea;
  /** Pennsylvania local earned income tax rate in percent (typically 1%). */
  paLocalRate: number;
  /** Maryland county income tax rate in percent (2.25–3.3%). */
  mdCountyRate: number;
  /** Indiana county income tax rate in percent (0–3%). */
  indianaCountyRate: number;
  /** Kentucky local occupational tax rate in percent (e.g. Louisville 2.2%, Lexington 2.25%). */
  kentuckyLocalRate: number;
  /** Alabama city occupational tax rate in percent (varies by city; 0 if none). */
  alabamaLocalRate: number;
  /** Delaware local wage tax rate in percent (Wilmington 1.25%; 0 if none). */
  delawareLocalRate: number;
  /** Missouri local earnings tax rate in percent (Kansas City / St. Louis 1%; 0 if none). */
  missouriLocalRate: number;
}

export type PayBucket =
  | 'net'
  | 'federal'
  | 'fica'
  | 'state'
  | 'local'
  | 'deductions';

export type BreakdownKind = 'gross' | 'tax' | 'deduction' | 'net';

export interface BreakdownItem {
  id: string;
  label: string;
  annual: number;
  perPeriod: number;
  kind: BreakdownKind;
  bucket: PayBucket | null;
}

export interface PaycheckResult {
  taxYear: number;
  periodsPerYear: number;
  payFrequency: PayFrequency;
  state: StateKey;
  grossAnnual: number;
  grossPerPeriod: number;
  federalTaxableWages: number;
  ficaWages: number;
  federalIncomeTax: number;
  socialSecurity: number;
  medicare: number;
  additionalMedicare: number;
  stateIncomeTax: number;
  localTax: number;
  stateLeave: number;
  totalTaxes: number;
  pretax401k: number;
  healthInsurance: number;
  hsaFsa: number;
  postTaxDeductions: number;
  totalDeductions: number;
  netAnnual: number;
  netPerPeriod: number;
  effectiveTaxRate: number;
  keepRate: number;
  /** Estimated tax on the next $100 of annual gross pay. */
  marginalNext100: number;
  buckets: Record<PayBucket, number>;
  breakdown: BreakdownItem[];
  warnings: string[];
}
