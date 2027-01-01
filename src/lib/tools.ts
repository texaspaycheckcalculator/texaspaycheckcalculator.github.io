import { createDefaultInput } from './defaults';
import {
  calculatePaycheck,
  FEDERAL,
  FEDERAL_TAX_BRACKETS_2027,
  PERIODS_PER_YEAR,
  taxFromBrackets,
  type CalculatorInput,
  type FilingStatus,
  type NyResidency,
  type PayFrequency,
  type PaycheckResult,
  type StateKey,
} from './tax';

const round2 = (n: number): number => {
  if (!Number.isFinite(n)) return 0;
  return Math.round((n + Number.EPSILON) * 100) / 100;
};

const safe = (n: number): number => (Number.isFinite(n) && n > 0 ? n : 0);

function stateBase(state: StateKey, filingStatus: FilingStatus, nyResidency: NyResidency): CalculatorInput {
  return {
    ...createDefaultInput(state),
    filingStatus,
    nyResidency,
  };
}

/* ------------------------------------------------------------------ */
/* Bonus tax calculator                                                */
/* ------------------------------------------------------------------ */

export interface BonusInput {
  bonus: number;
  ytdWages: number;
  state: StateKey;
  filingStatus: FilingStatus;
  nyResidency?: NyResidency;
}

export interface BonusResult {
  bonus: number;
  federal: number;
  socialSecurity: number;
  medicare: number;
  additionalMedicare: number;
  fica: number;
  stateLocal: number;
  totalTaxes: number;
  net: number;
  keepRate: number;
}

/**
 * Estimate the take-home value of a bonus using the 22% flat federal
 * supplemental rate (37% over $1 million), incremental FICA against
 * year-to-date wages, and incremental state/local payroll taxes.
 */
export function calculateBonus(input: BonusInput): BonusResult {
  const bonus = safe(input.bonus);
  const ytd = safe(input.ytdWages);
  const residency = input.nyResidency ?? 'nyc';

  const federal = 0.22 * Math.min(bonus, 1_000_000) + 0.37 * Math.max(0, bonus - 1_000_000);

  const ssBaseBefore = Math.min(ytd, FEDERAL.socialSecurityWageBase);
  const ssBaseAfter = Math.min(ytd + bonus, FEDERAL.socialSecurityWageBase);
  const socialSecurity = Math.max(0, ssBaseAfter - ssBaseBefore) * FEDERAL.socialSecurityRate;
  const medicare = bonus * FEDERAL.medicareRate;
  const additionalMedicare =
    (Math.max(0, ytd + bonus - FEDERAL.additionalMedicareThreshold) -
      Math.max(0, ytd - FEDERAL.additionalMedicareThreshold)) *
    FEDERAL.additionalMedicareRate;

  // Incremental state and local payroll taxes (including NY PFL/DI, CO FAMLI, OR Paid Leave, etc.)
  const base = calculatePaycheck({
    ...stateBase(input.state, input.filingStatus, residency),
    annualSalary: ytd,
  });
  const total = calculatePaycheck({
    ...stateBase(input.state, input.filingStatus, residency),
    annualSalary: ytd + bonus,
  });
  const stateLocal = Math.max(
    0,
    total.stateIncomeTax + total.localTax + total.stateLeave -
      (base.stateIncomeTax + base.localTax + base.stateLeave),
  );

  const fica = socialSecurity + medicare + additionalMedicare;
  const totalTaxes = federal + fica + stateLocal;
  const net = Math.max(0, bonus - totalTaxes);

  return {
    bonus: round2(bonus),
    federal: round2(federal),
    socialSecurity: round2(socialSecurity),
    medicare: round2(medicare),
    additionalMedicare: round2(additionalMedicare),
    fica: round2(fica),
    stateLocal: round2(stateLocal),
    totalTaxes: round2(totalTaxes),
    net: round2(net),
    keepRate: bonus > 0 ? net / bonus : 0,
  };
}

/* ------------------------------------------------------------------ */
/* Compare two offers / states                                         */
/* ------------------------------------------------------------------ */

export interface CompareOffersInput {
  salaryA: number;
  stateA: StateKey;
  salaryB: number;
  stateB: StateKey;
  filingStatus: FilingStatus;
  payFrequency: PayFrequency;
  nyResidencyA?: NyResidency;
  nyResidencyB?: NyResidency;
}

export interface CompareOffersResult {
  a: PaycheckResult;
  b: PaycheckResult;
  annualDiff: number;
  perPeriodDiff: number;
  winner: 'A' | 'B' | 'tie';
}

export function compareOffers(input: CompareOffersInput): CompareOffersResult {
  const a = calculatePaycheck({
    ...stateBase(input.stateA, input.filingStatus, input.nyResidencyA ?? 'nyc'),
    annualSalary: safe(input.salaryA),
    payFrequency: input.payFrequency,
  });
  const b = calculatePaycheck({
    ...stateBase(input.stateB, input.filingStatus, input.nyResidencyB ?? 'nyc'),
    annualSalary: safe(input.salaryB),
    payFrequency: input.payFrequency,
  });
  const annualDiff = round2(b.netAnnual - a.netAnnual);
  const perPeriodDiff = round2(b.netPerPeriod - a.netPerPeriod);
  return {
    a,
    b,
    annualDiff,
    perPeriodDiff,
    winner: annualDiff === 0 ? 'tie' : annualDiff > 0 ? 'B' : 'A',
  };
}

/* ------------------------------------------------------------------ */
/* Target take-home (solve for gross salary)                           */
/* ------------------------------------------------------------------ */

export interface TargetNetInput {
  targetNetPerPaycheck: number;
  state: StateKey;
  filingStatus: FilingStatus;
  payFrequency: PayFrequency;
  nyResidency?: NyResidency;
}

export interface TargetNetResult {
  targetAnnualNet: number;
  grossAnnual: number;
  grossPerPaycheck: number;
  result: PaycheckResult;
}

export function targetGrossForNet(input: TargetNetInput): TargetNetResult | null {
  const periods = PERIODS_PER_YEAR[input.payFrequency];
  const targetAnnual = safe(input.targetNetPerPaycheck) * periods;
  if (targetAnnual <= 0) return null;

  const build = (gross: number) =>
    calculatePaycheck({
      ...stateBase(input.state, input.filingStatus, input.nyResidency ?? 'nyc'),
      annualSalary: gross,
      payFrequency: input.payFrequency,
    });

  let low = 0;
  let high = Math.max(targetAnnual * 1.25, 50000);
  let guard = 0;
  while (build(high).netAnnual < targetAnnual && guard < 24) {
    high *= 2;
    guard += 1;
  }
  if (build(high).netAnnual < targetAnnual) return null;

  for (let i = 0; i < 48; i += 1) {
    const mid = (low + high) / 2;
    if (build(mid).netAnnual >= targetAnnual) high = mid;
    else low = mid;
  }

  // Round up to the next $100 of gross salary.
  const grossAnnual = Math.ceil(high / 100) * 100;
  const result = build(grossAnnual);
  return {
    targetAnnualNet: round2(targetAnnual),
    grossAnnual: round2(grossAnnual),
    grossPerPaycheck: round2(grossAnnual / periods),
    result,
  };
}

/* ------------------------------------------------------------------ */
/* Hourly to salary                                                    */
/* ------------------------------------------------------------------ */

export interface HourlyInput {
  hourlyRate: number;
  hoursPerWeek: number;
  overtimeHours: number;
  state?: StateKey;
  filingStatus?: FilingStatus;
  nyResidency?: NyResidency;
}

export interface HourlyResult {
  hourlyRate: number;
  hoursPerWeek: number;
  overtimeHours: number;
  weeklyPay: number;
  monthlyPay: number;
  biweeklyPay: number;
  annualPay: number;
  takeHome: PaycheckResult | null;
}

export function hourlyToSalary(input: HourlyInput): HourlyResult {
  const rate = safe(input.hourlyRate);
  const hours = Math.min(168, safe(input.hoursPerWeek));
  const ot = Math.min(168, safe(input.overtimeHours));
  const weeklyPay = (hours + ot * 1.5) * rate;
  const annualPay = weeklyPay * 52;
  let takeHome: PaycheckResult | null = null;
  if (input.state) {
    takeHome = calculatePaycheck({
      ...stateBase(input.state, input.filingStatus ?? 'single', input.nyResidency ?? 'nyc'),
      payMode: 'hourly',
      hourlyRate: rate,
      hoursPerWeek: hours,
      overtimeHours: ot,
      doubleTimeHours: 0,
    });
  }
  return {
    hourlyRate: round2(rate),
    hoursPerWeek: hours,
    overtimeHours: ot,
    weeklyPay: round2(weeklyPay),
    monthlyPay: round2(annualPay / 12),
    biweeklyPay: round2(annualPay / 26),
    annualPay: round2(annualPay),
    takeHome,
  };
}

/* ------------------------------------------------------------------ */
/* Pay raise calculator                                                */
/* ------------------------------------------------------------------ */

export interface RaiseInput {
  currentSalary: number;
  raiseType: 'percent' | 'amount';
  raiseValue: number;
  state: StateKey;
  filingStatus: FilingStatus;
  payFrequency: PayFrequency;
  nyResidency?: NyResidency;
}

export interface RaiseResult {
  currentSalary: number;
  newSalary: number;
  raiseAmount: number;
  raisePercent: number;
  before: PaycheckResult;
  after: PaycheckResult;
  annualNetIncrease: number;
  perPaycheckIncrease: number;
  netRaiseKeepRate: number;
}

export function calculateRaise(input: RaiseInput): RaiseResult {
  const currentSalary = safe(input.currentSalary);
  const value = safe(input.raiseValue);
  const raiseAmount = input.raiseType === 'percent' ? currentSalary * (value / 100) : value;
  const newSalary = currentSalary + raiseAmount;
  const baseInput = stateBase(input.state, input.filingStatus, input.nyResidency ?? 'nyc');
  const before = calculatePaycheck({ ...baseInput, annualSalary: currentSalary, payFrequency: input.payFrequency });
  const after = calculatePaycheck({ ...baseInput, annualSalary: newSalary, payFrequency: input.payFrequency });
  const annualNetIncrease = after.netAnnual - before.netAnnual;
  return {
    currentSalary: round2(currentSalary),
    newSalary: round2(newSalary),
    raiseAmount: round2(raiseAmount),
    raisePercent: currentSalary > 0 ? (raiseAmount / currentSalary) * 100 : 0,
    before,
    after,
    annualNetIncrease: round2(annualNetIncrease),
    perPaycheckIncrease: round2(after.netPerPeriod - before.netPerPeriod),
    netRaiseKeepRate: raiseAmount > 0 ? annualNetIncrease / raiseAmount : 0,
  };
}

/* ------------------------------------------------------------------ */
/* 1099 / self-employment tax                                          */
/* ------------------------------------------------------------------ */

export interface SelfEmploymentInput {
  netProfit: number;
  otherWages: number;
  state: StateKey;
  filingStatus: FilingStatus;
  nyResidency?: NyResidency;
}

export interface SelfEmploymentResult {
  netProfit: number;
  netEarnings: number;
  socialSecurity: number;
  medicare: number;
  additionalMedicare: number;
  seTax: number;
  deductibleHalf: number;
  federalTaxableIncome: number;
  federalIncomeTax: number;
  stateAndLocalTax: number;
  totalTax: number;
  afterTaxProfit: number;
  quarterlyPayment: number;
  effectiveTaxRate: number;
}

export function calculateSelfEmployment(input: SelfEmploymentInput): SelfEmploymentResult {
  const netProfit = safe(input.netProfit);
  const otherWages = safe(input.otherWages);
  const netEarnings = netProfit * 0.9235;

  const ssRoom = Math.max(0, FEDERAL.socialSecurityWageBase - otherWages);
  const socialSecurity = 0.124 * Math.min(netEarnings, ssRoom);
  const medicare = 0.029 * netEarnings;
  const threshold =
    input.filingStatus === 'mfj' ? 250000 : input.filingStatus === 'mfs' ? 125000 : 200000;
  const additionalMedicare = 0.009 * Math.max(0, otherWages + netEarnings - threshold);
  const seTax = socialSecurity + medicare + additionalMedicare;
  const deductibleHalf = seTax / 2;

  const federalTaxableIncome = Math.max(
    0,
    netProfit - deductibleHalf - FEDERAL.standardDeduction[input.filingStatus],
  );
  const federalIncomeTax = taxFromBrackets(
    federalTaxableIncome,
    FEDERAL_TAX_BRACKETS_2027[input.filingStatus],
  );

  const stateCalc = calculatePaycheck({
    ...stateBase(input.state, input.filingStatus, input.nyResidency ?? 'nyc'),
    annualSalary: netProfit,
  });
  const stateAndLocalTax = Math.max(0, stateCalc.stateIncomeTax + stateCalc.localTax);

  const seTaxOut = round2(seTax);
  const federalOut = round2(federalIncomeTax);
  const stateOut = round2(stateAndLocalTax);
  const totalTaxOut = round2(seTaxOut + federalOut + stateOut);

  return {
    netProfit: round2(netProfit),
    netEarnings: round2(netEarnings),
    socialSecurity: round2(socialSecurity),
    medicare: round2(medicare),
    additionalMedicare: round2(additionalMedicare),
    seTax: seTaxOut,
    deductibleHalf: round2(deductibleHalf),
    federalTaxableIncome: round2(federalTaxableIncome),
    federalIncomeTax: federalOut,
    stateAndLocalTax: stateOut,
    totalTax: totalTaxOut,
    afterTaxProfit: round2(Math.max(0, netProfit - totalTaxOut)),
    quarterlyPayment: Math.ceil((totalTaxOut / 4) * 100 - 1e-9) / 100,
    effectiveTaxRate: netProfit > 0 ? totalTaxOut / netProfit : 0,
  };
}

/* ------------------------------------------------------------------ */
/* W-4 withholding estimator                                           */
/* ------------------------------------------------------------------ */

export interface W4Input {
  annualSalary: number;
  payFrequency: PayFrequency;
  filingStatus: FilingStatus;
  step2: boolean;
  credits: number;
  otherIncome: number;
  deductions: number;
  extraPerPaycheck: number;
  state: StateKey;
  nyResidency?: NyResidency;
}

export interface W4Result {
  result: PaycheckResult;
  federalIncomeTax: number;
  federalPerPaycheck: number;
  federalPerYear: number;
  taxableWages: number;
  fica: number;
  netAnnual: number;
  netPerPaycheck: number;
}

export function calculateW4(input: W4Input): W4Result {
  const base = stateBase(input.state, input.filingStatus, input.nyResidency ?? 'nyc');
  const result = calculatePaycheck({
    ...base,
    annualSalary: safe(input.annualSalary),
    payFrequency: input.payFrequency,
    w4Step2: Boolean(input.step2),
    w4Credits: safe(input.credits),
    w4OtherIncome: safe(input.otherIncome),
    w4Deductions: safe(input.deductions),
    w4ExtraPerPaycheck: safe(input.extraPerPaycheck),
  });
  return {
    result,
    federalIncomeTax: result.federalIncomeTax,
    federalPerPaycheck: round2(result.federalIncomeTax / result.periodsPerYear),
    federalPerYear: result.federalIncomeTax,
    taxableWages: result.federalTaxableWages,
    fica: round2(result.socialSecurity + result.medicare + result.additionalMedicare),
    netAnnual: result.netAnnual,
    netPerPaycheck: result.netPerPeriod,
  };
}

/* ------------------------------------------------------------------ */
/* Overtime pay calculator                                             */
/* ------------------------------------------------------------------ */

export interface OvertimeInput {
  hourlyRate: number;
  regularHours: number;
  overtimeHours: number;
  doubleTimeHours: number;
  weeksPerYear: number;
  state: StateKey;
  filingStatus: FilingStatus;
  payFrequency: PayFrequency;
}

export interface OvertimeResult {
  hourlyRate: number;
  regularHours: number;
  overtimeHours: number;
  doubleTimeHours: number;
  weeksPerYear: number;
  regularPay: number;
  overtimePay: number;
  doubleTimePay: number;
  overtimePremium: number;
  totalOvertimePay: number;
  totalHours: number;
  grossAnnual: number;
  result: PaycheckResult;
  netAnnual: number;
  netPerPeriod: number;
}

export function calculateOvertime(input: OvertimeInput): OvertimeResult {
  const rate = safe(input.hourlyRate);
  const regularHours = Math.min(168, safe(input.regularHours));
  const overtimeHours = Math.min(168, safe(input.overtimeHours));
  const doubleTimeHours = Math.min(168, safe(input.doubleTimeHours));
  const weeks = Math.max(1, Math.min(53, safe(input.weeksPerYear) || 52));
  const regularPay = rate * regularHours * weeks;
  const overtimePay = rate * 1.5 * overtimeHours * weeks;
  const doubleTimePay = rate * 2 * doubleTimeHours * weeks;
  const overtimePremium = rate * 0.5 * overtimeHours * weeks + rate * 1 * doubleTimeHours * weeks;
  const totalOvertimePay = overtimePay + doubleTimePay;
  const grossAnnual = regularPay + overtimePay + doubleTimePay;
  const base = stateBase(input.state, input.filingStatus, 'nyc');
  const result = calculatePaycheck({
    ...base,
    payMode: 'salary',
    annualSalary: grossAnnual,
    payFrequency: input.payFrequency,
  });
  return {
    hourlyRate: rate,
    regularHours,
    overtimeHours,
    doubleTimeHours,
    weeksPerYear: weeks,
    regularPay: round2(regularPay),
    overtimePay: round2(overtimePay),
    doubleTimePay: round2(doubleTimePay),
    overtimePremium: round2(overtimePremium),
    totalOvertimePay: round2(totalOvertimePay),
    totalHours: round2((regularHours + overtimeHours + doubleTimeHours) * weeks),
    grossAnnual: round2(grossAnnual),
    result,
    netAnnual: result.netAnnual,
    netPerPeriod: result.netPerPeriod,
  };
}

/* ------------------------------------------------------------------ */
/* Severance pay calculator                                            */
/* ------------------------------------------------------------------ */

export interface SeveranceInput {
  severance: number;
  ytdWages: number;
  state: StateKey;
  filingStatus: FilingStatus;
  nyResidency?: NyResidency;
}

export interface SeveranceResult extends BonusResult {
  severance: number;
}

export function calculateSeverance(input: SeveranceInput): SeveranceResult {
  const base = calculateBonus({
    bonus: input.severance,
    ytdWages: input.ytdWages,
    state: input.state,
    filingStatus: input.filingStatus,
    nyResidency: input.nyResidency,
  });
  return { ...base, severance: base.bonus };
}

/* ------------------------------------------------------------------ */
/* HSA / FSA tax savings                                               */
/* ------------------------------------------------------------------ */

export interface HsaFsaInput {
  contribution: number;
  plan: 'hsa' | 'fsa';
  coverage: 'self' | 'family';
  salary: number;
  state: StateKey;
  filingStatus: FilingStatus;
  payFrequency: PayFrequency;
}

export interface HsaFsaResult {
  plan: 'hsa' | 'fsa';
  requested: number;
  contribution: number;
  limit: number;
  capApplied: boolean;
  federalTaxSavings: number;
  stateTaxSavings: number;
  ficaSavings: number;
  totalTaxSavings: number;
  netCost: number;
  before: PaycheckResult;
  after: PaycheckResult;
  takeHomeReduction: number;
  perPaycheck: number;
}

export function calculateHsaFsa(input: HsaFsaInput): HsaFsaResult {
  const requested = safe(input.contribution);
  const limit =
    input.plan === 'hsa'
      ? input.coverage === 'family'
        ? FEDERAL.hsaLimitFamily
        : FEDERAL.hsaLimitSelfOnly
      : FEDERAL.healthFsaLimit;
  const contribution = round2(Math.min(requested, limit));
  const periods = PERIODS_PER_YEAR[input.payFrequency];
  const base = stateBase(input.state, input.filingStatus, 'nyc');
  const before = calculatePaycheck({
    ...base,
    annualSalary: safe(input.salary),
    payFrequency: input.payFrequency,
    hsaFsaPerPaycheck: 0,
  });
  const after = calculatePaycheck({
    ...base,
    annualSalary: safe(input.salary),
    payFrequency: input.payFrequency,
    hsaFsaPerPaycheck: contribution / periods,
  });
  const federalTaxSavings = Math.max(0, before.federalIncomeTax - after.federalIncomeTax);
  const stateTaxSavings = Math.max(
    0,
    before.stateIncomeTax + before.localTax - (after.stateIncomeTax + after.localTax),
  );
  const ficaSavings = Math.max(
    0,
    before.socialSecurity + before.medicare + before.additionalMedicare -
      (after.socialSecurity + after.medicare + after.additionalMedicare),
  );
  const totalTaxSavings = federalTaxSavings + stateTaxSavings + ficaSavings;
  return {
    plan: input.plan,
    requested: round2(requested),
    contribution,
    limit,
    capApplied: requested > limit + 0.005,
    federalTaxSavings: round2(federalTaxSavings),
    stateTaxSavings: round2(stateTaxSavings),
    ficaSavings: round2(ficaSavings),
    totalTaxSavings: round2(totalTaxSavings),
    netCost: round2(Math.max(0, contribution - totalTaxSavings)),
    before,
    after,
    takeHomeReduction: round2(before.netAnnual - after.netAnnual),
    perPaycheck: round2(contribution / periods),
  };
}

/* ------------------------------------------------------------------ */
/* Pay frequency converter                                             */
/* ------------------------------------------------------------------ */

export interface PayFrequencyConvertInput {
  annualSalary: number;
  state: StateKey;
  filingStatus: FilingStatus;
}

export interface PayFrequencyRow {
  frequency: PayFrequency;
  periods: number;
  grossPerPeriod: number;
  netPerPeriod: number;
}

export interface PayFrequencyConvertResult {
  annualSalary: number;
  hourlyEquivalent: number;
  dailyEquivalent: number;
  netAnnual: number;
  result: PaycheckResult;
  rows: PayFrequencyRow[];
}

export function convertPayFrequency(input: PayFrequencyConvertInput): PayFrequencyConvertResult {
  const salary = safe(input.annualSalary);
  const base = stateBase(input.state, input.filingStatus, 'nyc');
  const result = calculatePaycheck({ ...base, annualSalary: salary, payFrequency: 'biweekly' });
  const rows: PayFrequencyRow[] = (Object.keys(PERIODS_PER_YEAR) as PayFrequency[]).map((frequency) => {
    const periods = PERIODS_PER_YEAR[frequency];
    return {
      frequency,
      periods,
      grossPerPeriod: round2(salary / periods),
      netPerPeriod: round2(result.netAnnual / periods),
    };
  });
  return {
    annualSalary: round2(salary),
    hourlyEquivalent: round2(salary / 2080),
    dailyEquivalent: round2(salary / 260),
    netAnnual: result.netAnnual,
    result,
    rows,
  };
}

/* ------------------------------------------------------------------ */
/* Employer payroll cost                                               */
/* ------------------------------------------------------------------ */

export interface EmployerCostInput {
  salary: number;
  suiRatePercent: number;
  suiWageBase: number;
  includeFuta: boolean;
}

export interface EmployerCostResult {
  salary: number;
  socialSecurity: number;
  medicare: number;
  futa: number;
  sui: number;
  totalTaxes: number;
  totalCost: number;
  monthlyCost: number;
  quarterlyCost: number;
  overheadRate: number;
}

export function calculateEmployerCost(input: EmployerCostInput): EmployerCostResult {
  const salary = safe(input.salary);
  const socialSecurity = Math.min(salary, FEDERAL.socialSecurityWageBase) * FEDERAL.socialSecurityRate;
  const medicare = salary * FEDERAL.medicareRate;
  const futa = input.includeFuta ? Math.min(salary, 7000) * 0.006 : 0;
  const sui = Math.min(salary, safe(input.suiWageBase)) * (Math.max(0, input.suiRatePercent) / 100);
  const totalTaxes = socialSecurity + medicare + futa + sui;
  const totalCost = salary + totalTaxes;
  return {
    salary: round2(salary),
    socialSecurity: round2(socialSecurity),
    medicare: round2(medicare),
    futa: round2(futa),
    sui: round2(sui),
    totalTaxes: round2(totalTaxes),
    totalCost: round2(totalCost),
    monthlyCost: round2(totalCost / 12),
    quarterlyCost: round2(totalCost / 4),
    overheadRate: salary > 0 ? totalTaxes / salary : 0,
  };
}

/* ------------------------------------------------------------------ */
/* 401(k) impact                                                       */
/* ------------------------------------------------------------------ */

export interface K401Input {
  salary: number;
  percent: number;
  state: StateKey;
  filingStatus: FilingStatus;
  payFrequency: PayFrequency;
  nyResidency?: NyResidency;
}

export interface K401Result {
  contribution: number;
  before: PaycheckResult;
  after: PaycheckResult;
  annualTakeHomeChange: number;
  perPaycheckChange: number;
  taxSavings: number;
  takeHomeWith: number;
  monthlyContribution: number;
  perPaycheckContribution: number;
  capApplied: boolean;
}

export function calculate401kImpact(input: K401Input): K401Result {
  const baseInput = stateBase(input.state, input.filingStatus, input.nyResidency ?? 'nyc');
  const salary = safe(input.salary);
  const percent = Math.min(100, safe(input.percent));
  const before = calculatePaycheck({ ...baseInput, annualSalary: salary, payFrequency: input.payFrequency, k401Percent: 0 });
  const after = calculatePaycheck({ ...baseInput, annualSalary: salary, payFrequency: input.payFrequency, k401Percent: percent });
  const contribution = after.pretax401k;
  const annualTakeHomeChange = round2(before.netAnnual - after.netAnnual);
  const taxSavings = round2(Math.max(0, contribution - annualTakeHomeChange));
  return {
    contribution,
    before,
    after,
    annualTakeHomeChange,
    perPaycheckChange: round2(before.netPerPeriod - after.netPerPeriod),
    taxSavings,
    takeHomeWith: after.netAnnual,
    monthlyContribution: round2(contribution / 12),
    perPaycheckContribution: round2(contribution / after.periodsPerYear),
    capApplied: salary * (percent / 100) > FEDERAL.roth401kLimit + 0.005,
  };
}

/* ------------------------------------------------------------------ */
/* Relocation / state comparison                                       */
/* ------------------------------------------------------------------ */

export interface RelocationInput {
  salary: number;
  fromState: StateKey;
  toState: StateKey;
  filingStatus: FilingStatus;
  payFrequency: PayFrequency;
}

export interface RelocationResult {
  salary: number;
  atFrom: PaycheckResult;
  atTo: PaycheckResult;
  fromStateLocal: number;
  toStateLocal: number;
  yearlyDifference: number;
  perPaycheckDifference: number;
  equivalentSalaryInTo: number;
  equivalentSalaryInFrom: number;
}

function stateLocalOfResult(r: PaycheckResult): number {
  return r.stateIncomeTax + r.localTax + r.stateLeave;
}

function grossForTargetNet(
  state: StateKey,
  filingStatus: FilingStatus,
  payFrequency: PayFrequency,
  targetNet: number,
  start: number,
): number {
  const base = { ...createDefaultInput(state), filingStatus, payFrequency };
  let lo = 0;
  let hi = Math.max(10000, start * 2, targetNet * 2);
  for (let i = 0; i < 30; i += 1) {
    if (calculatePaycheck({ ...base, annualSalary: hi }).netAnnual >= targetNet) break;
    hi *= 2;
    if (hi > 100000000) break;
  }
  for (let i = 0; i < 40; i += 1) {
    const mid = (lo + hi) / 2;
    if (calculatePaycheck({ ...base, annualSalary: mid }).netAnnual >= targetNet) hi = mid;
    else lo = mid;
  }
  return round2(hi);
}

export function calculateRelocation(input: RelocationInput): RelocationResult {
  const salary = safe(input.salary);
  const atFrom = calculatePaycheck({
    ...createDefaultInput(input.fromState),
    annualSalary: salary,
    filingStatus: input.filingStatus,
    payFrequency: input.payFrequency,
  });
  const atTo = calculatePaycheck({
    ...createDefaultInput(input.toState),
    annualSalary: salary,
    filingStatus: input.filingStatus,
    payFrequency: input.payFrequency,
  });
  const equivalentSalaryInTo = grossForTargetNet(
    input.toState,
    input.filingStatus,
    input.payFrequency,
    atFrom.netAnnual,
    salary,
  );
  const equivalentSalaryInFrom = grossForTargetNet(
    input.fromState,
    input.filingStatus,
    input.payFrequency,
    atTo.netAnnual,
    salary,
  );
  return {
    salary: round2(salary),
    atFrom,
    atTo,
    fromStateLocal: round2(stateLocalOfResult(atFrom)),
    toStateLocal: round2(stateLocalOfResult(atTo)),
    yearlyDifference: round2(atTo.netAnnual - atFrom.netAnnual),
    perPaycheckDifference: round2(atTo.netPerPeriod - atFrom.netPerPeriod),
    equivalentSalaryInTo,
    equivalentSalaryInFrom,
  };
}

/* ------------------------------------------------------------------ */
/* Scenario tools: Roth vs traditional, match, W-2 vs 1099, remote,   */
/* withholding checkup, RSU and bonus gross-up                         */
/* ------------------------------------------------------------------ */

export interface RothVsTraditionalInput {
  annualContribution: number;
  currentTaxRatePercent: number;
  retirementTaxRatePercent: number;
  years: number;
  annualReturnPercent: number;
}

export interface RothVsTraditionalResult {
  annualContribution: number;
  futureValue: number;
  traditionalAfterTax: number;
  rothAfterTax: number;
  difference: number;
  rothWins: boolean;
}

export function calculateRothVsTraditional(input: RothVsTraditionalInput): RothVsTraditionalResult {
  const contribution = safe(input.annualContribution);
  const years = Math.max(0, Math.min(60, safe(input.years)));
  const rate = Math.min(0.2, Math.max(0, safe(input.annualReturnPercent) / 100));
  const currentTax = Math.max(0, Math.min(1, safe(input.currentTaxRatePercent) / 100));
  const retirementTax = Math.max(0, Math.min(1, safe(input.retirementTaxRatePercent) / 100));
  const factor = rate === 0 ? years : (Math.pow(1 + rate, years) - 1) / rate;
  const futureValue = contribution * factor;
  const traditionalAfterTax = futureValue * (1 - retirementTax);
  const rothAfterTax = futureValue * (1 - currentTax);
  const difference = rothAfterTax - traditionalAfterTax;
  return {
    annualContribution: round2(contribution),
    futureValue: round2(futureValue),
    traditionalAfterTax: round2(traditionalAfterTax),
    rothAfterTax: round2(rothAfterTax),
    difference: round2(difference),
    rothWins: difference > 0,
  };
}

export interface EmployerMatchInput {
  salary: number;
  employeePercent: number;
  employerMatchPercent: number;
  matchLimitPercent: number;
}

export interface EmployerMatchResult {
  salary: number;
  employeeContribution: number;
  employerMatch: number;
  totalContribution: number;
  maximumMatch: number;
  missedMatch: number;
  maxEmployeePercent: number;
}

export function calculateEmployerMatch(input: EmployerMatchInput): EmployerMatchResult {
  const salary = safe(input.salary);
  const employeePercent = Math.min(100, safe(input.employeePercent));
  const matchPercent = Math.min(200, safe(input.employerMatchPercent)) / 100;
  const limitPercent = Math.min(100, safe(input.matchLimitPercent));
  const employeeContribution = salary * (employeePercent / 100);
  const matchLimit = salary * (limitPercent / 100);
  const maximumMatch = matchLimit * matchPercent;
  const employerMatch = Math.min(employeeContribution, matchLimit) * matchPercent;
  return {
    salary: round2(salary),
    employeeContribution: round2(employeeContribution),
    employerMatch: round2(employerMatch),
    totalContribution: round2(employeeContribution + employerMatch),
    maximumMatch: round2(maximumMatch),
    missedMatch: round2(Math.max(0, maximumMatch - employerMatch)),
    maxEmployeePercent: round2(limitPercent),
  };
}

export interface W2Vs1099Input {
  w2Salary: number;
  contractorIncome: number;
  state: StateKey;
  filingStatus: FilingStatus;
  payFrequency: PayFrequency;
}

export interface W2Vs1099Result {
  w2Net: number;
  w2Tax: number;
  contractorNet: number;
  contractorTax: number;
  difference: number;
  w2Better: boolean;
  contractorTotal: number;
}

export function compareW2Vs1099(input: W2Vs1099Input): W2Vs1099Result {
  const w2Salary = safe(input.w2Salary);
  const contractorIncome = safe(input.contractorIncome);
  const w2 = calculatePaycheck({
    ...createDefaultInput(input.state),
    annualSalary: w2Salary,
    filingStatus: input.filingStatus,
    payFrequency: input.payFrequency,
  });
  const contractor = calculateSelfEmployment({
    netProfit: contractorIncome,
    otherWages: 0,
    state: input.state,
    filingStatus: input.filingStatus,
  });
  const difference = round2(contractor.afterTaxProfit - w2.netAnnual);
  return {
    w2Net: w2.netAnnual,
    w2Tax: w2.totalTaxes,
    contractorNet: contractor.afterTaxProfit,
    contractorTax: contractor.totalTax,
    difference,
    w2Better: difference < 0,
    contractorTotal: round2(contractorIncome),
  };
}

export interface MultiStateInput {
  salary: number;
  stateA: StateKey;
  daysA: number;
  stateB: StateKey;
  daysB: number;
  filingStatus: FilingStatus;
  payFrequency: PayFrequency;
}

export interface MultiStateResult {
  salary: number;
  wageA: number;
  wageB: number;
  taxA: number;
  taxB: number;
  stateLocalTotal: number;
  federalAndFica: number;
  netAnnual: number;
  netPerPeriod: number;
  totalDays: number;
}

export function calculateMultiState(input: MultiStateInput): MultiStateResult {
  const salary = safe(input.salary);
  const daysA = safe(input.daysA);
  const daysB = safe(input.daysB);
  const totalDays = daysA + daysB;
  if (totalDays <= 0) {
    return {
      salary: round2(salary),
      wageA: 0,
      wageB: 0,
      taxA: 0,
      taxB: 0,
      stateLocalTotal: 0,
      federalAndFica: calculatePaycheck({
        ...createDefaultInput('TX'),
        annualSalary: salary,
        filingStatus: input.filingStatus,
        payFrequency: input.payFrequency,
      }).totalTaxes,
      netAnnual: salary,
      netPerPeriod: round2(salary / PERIODS_PER_YEAR[input.payFrequency]),
      totalDays: 0,
    };
  }
  const wageA = salary * (daysA / totalDays);
  const wageB = salary * (daysB / totalDays);
  const resA = calculatePaycheck({
    ...createDefaultInput(input.stateA),
    annualSalary: wageA,
    filingStatus: input.filingStatus,
    payFrequency: input.payFrequency,
  });
  const resB = calculatePaycheck({
    ...createDefaultInput(input.stateB),
    annualSalary: wageB,
    filingStatus: input.filingStatus,
    payFrequency: input.payFrequency,
  });
  const baseFed = calculatePaycheck({
    ...createDefaultInput('TX'),
    annualSalary: salary,
    filingStatus: input.filingStatus,
    payFrequency: input.payFrequency,
  });
  const taxA = stateLocalOfResult(resA);
  const taxB = stateLocalOfResult(resB);
  const stateLocalTotal = taxA + taxB;
  const federalAndFica = baseFed.totalTaxes;
  const netAnnual = Math.max(0, salary - federalAndFica - stateLocalTotal);
  return {
    salary: round2(salary),
    wageA: round2(wageA),
    wageB: round2(wageB),
    taxA: round2(taxA),
    taxB: round2(taxB),
    stateLocalTotal: round2(stateLocalTotal),
    federalAndFica: round2(federalAndFica),
    netAnnual: round2(netAnnual),
    netPerPeriod: round2(netAnnual / PERIODS_PER_YEAR[input.payFrequency]),
    totalDays: round2(totalDays),
  };
}

export interface WithholdingCheckupInput {
  salary: number;
  state: StateKey;
  filingStatus: FilingStatus;
  payFrequency: PayFrequency;
  federalPerCheck: number;
  statePerCheck: number;
}

export interface WithholdingCheckupResult {
  periods: number;
  expectedFederal: number;
  withheldFederal: number;
  federalDifference: number;
  expectedStateLocal: number;
  withheldState: number;
  stateDifference: number;
  totalDifference: number;
  result: PaycheckResult;
}

export function checkWithholding(input: WithholdingCheckupInput): WithholdingCheckupResult {
  const periods = PERIODS_PER_YEAR[input.payFrequency];
  const result = calculatePaycheck({
    ...createDefaultInput(input.state),
    annualSalary: safe(input.salary),
    filingStatus: input.filingStatus,
    payFrequency: input.payFrequency,
  });
  const expectedFederal = result.federalIncomeTax;
  const expectedStateLocal = stateLocalOfResult(result);
  const withheldFederal = safe(input.federalPerCheck) * periods;
  const withheldState = safe(input.statePerCheck) * periods;
  const federalDifference = withheldFederal - expectedFederal;
  const stateDifference = withheldState - expectedStateLocal;
  return {
    periods,
    expectedFederal: round2(expectedFederal),
    withheldFederal: round2(withheldFederal),
    federalDifference: round2(federalDifference),
    expectedStateLocal: round2(expectedStateLocal),
    withheldState: round2(withheldState),
    stateDifference: round2(stateDifference),
    totalDifference: round2(federalDifference + stateDifference),
    result,
  };
}

export interface RsuInput {
  vestValue: number;
  ytdWages: number;
  state: StateKey;
  filingStatus: FilingStatus;
  nyResidency?: NyResidency;
}

export function calculateRsu(input: RsuInput): BonusResult {
  return calculateBonus({
    bonus: input.vestValue,
    ytdWages: input.ytdWages,
    state: input.state,
    filingStatus: input.filingStatus,
    nyResidency: input.nyResidency,
  });
}

export interface BonusGrossUpInput {
  desiredNet: number;
  ytdWages: number;
  state: StateKey;
  filingStatus: FilingStatus;
  nyResidency?: NyResidency;
}

export interface BonusGrossUpResult {
  desiredNet: number;
  grossBonus: number;
  federal: number;
  fica: number;
  stateLocal: number;
  totalTaxes: number;
  net: number;
}

export function calculateBonusGrossUp(input: BonusGrossUpInput): BonusGrossUpResult {
  const desiredNet = safe(input.desiredNet);
  let lo = desiredNet;
  let hi = Math.max(desiredNet * 2, desiredNet + 1000);
  for (let i = 0; i < 12; i += 1) {
    const net = calculateBonus({
      bonus: hi,
      ytdWages: input.ytdWages,
      state: input.state,
      filingStatus: input.filingStatus,
      nyResidency: input.nyResidency,
    }).net;
    if (net >= desiredNet) break;
    hi *= 2;
    if (hi > 100000000) break;
  }
  for (let i = 0; i < 40; i += 1) {
    const mid = (lo + hi) / 2;
    const net = calculateBonus({
      bonus: mid,
      ytdWages: input.ytdWages,
      state: input.state,
      filingStatus: input.filingStatus,
      nyResidency: input.nyResidency,
    }).net;
    if (net >= desiredNet) hi = mid;
    else lo = mid;
  }
  const grossBonus = round2(hi);
  const final = calculateBonus({
    bonus: grossBonus,
    ytdWages: input.ytdWages,
    state: input.state,
    filingStatus: input.filingStatus,
    nyResidency: input.nyResidency,
  });
  return {
    desiredNet: round2(desiredNet),
    grossBonus,
    federal: final.federal,
    fica: final.fica,
    stateLocal: final.stateLocal,
    totalTaxes: final.totalTaxes,
    net: final.net,
  };
}
