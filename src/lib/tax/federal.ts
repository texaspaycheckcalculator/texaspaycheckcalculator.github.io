import {
  FEDERAL,
  FEDERAL_STANDARD_TABLES,
  FEDERAL_STEP2_TABLES,
  PERIODS_PER_YEAR,
  type TaxBracket,
} from './rates2027';
import type { CalculatorInput, FilingStatus } from './types';

/** Find and apply a progressive bracket table. */
export function taxFromBrackets(amount: number, brackets: TaxBracket[]): number {
  if (!Number.isFinite(amount) || amount <= 0) return 0;
  let row = brackets[0];
  for (const bracket of brackets) {
    if (amount >= bracket.min) row = bracket;
    else break;
  }
  return row.base + Math.max(0, amount - row.over) * row.rate;
}

function federalTable(status: FilingStatus, step2: boolean): TaxBracket[] {
  return step2 ? FEDERAL_STEP2_TABLES[status] : FEDERAL_STANDARD_TABLES[status];
}

/**
 * Annualized federal income tax withholding following IRS Publication 15-T (2027),
 * Worksheet 1A (Percentage Method for Automated Payroll Systems).
 */
export function federalIncomeTaxAnnual(input: CalculatorInput, incomeTaxWages: number): number {
  const periods = PERIODS_PER_YEAR[input.payFrequency];
  const step2 = Boolean(input.w4Step2);
  const otherIncome = Math.max(0, input.w4OtherIncome || 0);
  const deductions = Math.max(0, input.w4Deductions || 0);
  const adjustment =
    input.filingStatus === 'mfj' ? FEDERAL.w4Adjustment.mfj : FEDERAL.w4Adjustment.other;
  const preAdjustment = incomeTaxWages + otherIncome;
  const adjustedAnnualWages = Math.max(
    0,
    preAdjustment - deductions - (step2 ? 0 : adjustment),
  );
  const tentativeAnnualTax = taxFromBrackets(
    adjustedAnnualWages,
    federalTable(input.filingStatus, step2),
  );
  const credits = Math.max(0, input.w4Credits || 0);
  const extra = Math.max(0, input.w4ExtraPerPaycheck || 0) * periods;
  return Math.max(0, tentativeAnnualTax - credits) + extra;
}

export interface FicaResult {
  socialSecurity: number;
  medicare: number;
  additionalMedicare: number;
  ficaWages: number;
}

/** Employee-side Social Security and Medicare for 2027. */
export function computeFica(ficaWages: number): FicaResult {
  const wages = Math.max(0, ficaWages);
  const ss = Math.min(wages, FEDERAL.socialSecurityWageBase) * FEDERAL.socialSecurityRate;
  const medicare = wages * FEDERAL.medicareRate;
  const additionalMedicare =
    Math.max(0, wages - FEDERAL.additionalMedicareThreshold) * FEDERAL.additionalMedicareRate;
  return {
    socialSecurity: ss,
    medicare,
    additionalMedicare,
    ficaWages: wages,
  };
}
