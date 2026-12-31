import { computeFica, federalIncomeTaxAnnual } from './federal';
import { FEDERAL, PERIODS_PER_YEAR, TAX_YEAR } from './rates2027';
import { computeStateTaxes } from './states';
import type {
  BreakdownItem,
  CalculatorInput,
  PayBucket,
  PaycheckResult,
} from './types';

const round2 = (n: number): number => {
  if (!Number.isFinite(n)) return 0;
  return Math.round((n + Number.EPSILON) * 100) / 100;
};

const sanitize = (n: number): number => (Number.isFinite(n) && n > 0 ? n : 0);

const clampPercent = (n: number): number => {
  if (!Number.isFinite(n)) return 0;
  return Math.min(100, Math.max(0, n));
};

/** Gross annual pay from salary or hourly inputs (including overtime at 1.5x and double time at 2x). */
export function computeGrossAnnual(input: CalculatorInput): number {
  if (input.payMode === 'hourly') {
    const rate = sanitize(input.hourlyRate);
    const regularHours = Math.min(168, sanitize(input.hoursPerWeek));
    const overtimeHours = Math.min(168, sanitize(input.overtimeHours));
    const doubleTimeHours = Math.min(168, sanitize(input.doubleTimeHours));
    return round2((regularHours + overtimeHours * 1.5 + doubleTimeHours * 2) * rate * 52);
  }
  return round2(sanitize(input.annualSalary));
}

function makeItem(
  id: string,
  label: string,
  rawAnnual: number,
  periods: number,
  kind: BreakdownItem['kind'],
  bucket: PayBucket | null,
): BreakdownItem {
  const annual = round2(rawAnnual);
  return {
    id,
    label,
    annual,
    perPeriod: round2(annual / periods),
    kind,
    bucket,
  };
}

function computeCore(
  input: CalculatorInput,
  grossOverride: number | undefined,
  includeMarginal: boolean,
): PaycheckResult {
  const periods = PERIODS_PER_YEAR[input.payFrequency];
  const grossAnnual = round2(Math.max(0, grossOverride ?? computeGrossAnnual(input)));
  const warnings: string[] = [];

  // Pre-tax deductions
  const k401Percent = clampPercent(input.k401Percent);
  const k401Raw = grossAnnual * (k401Percent / 100);
  const pretax401k = round2(Math.min(FEDERAL.roth401kLimit, k401Raw));
  if (k401Raw > FEDERAL.roth401kLimit + 0.005) {
    warnings.push(
      `401(k) deferral is capped at the 2027 employee limit of $${FEDERAL.roth401kLimit.toLocaleString('en-US')}.`,
    );
  }

  const healthRequested = round2(sanitize(input.healthPerPaycheck) * periods);
  const hsaRequested = round2(sanitize(input.hsaFsaPerPaycheck) * periods);
  const cafeteriaRoom = Math.max(0, grossAnnual - pretax401k);
  const healthInsurance = round2(Math.min(healthRequested, cafeteriaRoom));
  const hsaFsa = round2(Math.min(hsaRequested, Math.max(0, cafeteriaRoom - healthInsurance)));
  if (healthRequested + hsaRequested > cafeteriaRoom + 0.005) {
    warnings.push('Health and HSA/FSA deductions were limited to your remaining gross pay.');
  }

  const postTaxDeductions = round2(sanitize(input.otherPostTaxPerPaycheck) * periods);

  // Taxable wage bases
  const federalTaxableWages = round2(
    Math.max(0, grossAnnual - pretax401k - healthInsurance - hsaFsa),
  );
  const ficaWages = round2(Math.max(0, grossAnnual - healthInsurance - hsaFsa));

  // Federal income tax and FICA
  const federalIncomeTax = round2(federalIncomeTaxAnnual(input, federalTaxableWages));
  const fica = computeFica(ficaWages);
  const socialSecurity = round2(fica.socialSecurity);
  const medicare = round2(fica.medicare);
  const additionalMedicare = round2(fica.additionalMedicare);

  // State and local
  const stateResult = computeStateTaxes(input, {
    incomeTaxWages: federalTaxableWages,
    grossAnnual,
    federalIncomeTax,
  });
  const stateIncomeTax = round2(stateResult.stateIncomeTax);
  const localTax = round2(stateResult.localTax);
  const stateLeave = round2(stateResult.stateLeave);

  const totalTaxes = round2(
    federalIncomeTax +
      socialSecurity +
      medicare +
      additionalMedicare +
      stateIncomeTax +
      localTax +
      stateLeave,
  );

  const netRaw =
    grossAnnual -
    totalTaxes -
    pretax401k -
    healthInsurance -
    hsaFsa -
    postTaxDeductions;
  if (netRaw < -0.005) {
    warnings.push('Deductions are larger than gross pay. Take-home pay was floored at $0 — review your inputs.');
  }
  const netAnnual = round2(Math.max(0, netRaw));
  const totalDeductions = round2(
    totalTaxes + pretax401k + healthInsurance + hsaFsa + postTaxDeductions,
  );

  // Breakdown rows
  const breakdown: BreakdownItem[] = [];
  breakdown.push(makeItem('gross', 'Gross pay', grossAnnual, periods, 'gross', null));
  if (federalIncomeTax > 0.004) {
    breakdown.push(
      makeItem('federal', 'Federal income tax', federalIncomeTax, periods, 'tax', 'federal'),
    );
  }
  if (socialSecurity > 0.004) {
    breakdown.push(
      makeItem('social-security', 'Social Security (6.2%)', socialSecurity, periods, 'tax', 'fica'),
    );
  }
  if (medicare > 0.004) {
    breakdown.push(makeItem('medicare', 'Medicare (1.45%)', medicare, periods, 'tax', 'fica'));
  }
  if (additionalMedicare > 0.004) {
    breakdown.push(
      makeItem(
        'additional-medicare',
        'Additional Medicare (0.9%)',
        additionalMedicare,
        periods,
        'tax',
        'fica',
      ),
    );
  }
  if (stateIncomeTax > 0.004) {
    breakdown.push(
      makeItem('state', stateResult.stateTaxLabel, stateIncomeTax, periods, 'tax', 'state'),
    );
  }
  if (localTax > 0.004) {
    breakdown.push(
      makeItem(
        'local',
        stateResult.localTaxLabel || 'Local income tax',
        localTax,
        periods,
        'tax',
        'local',
      ),
    );
  }
  for (const item of stateResult.leaveItems) {
    if (item.amount > 0.004) {
      breakdown.push(makeItem(item.id, item.label, item.amount, periods, 'tax', 'state'));
    }
  }
  if (pretax401k > 0.004) {
    breakdown.push(
      makeItem('401k', 'Traditional 401(k)', pretax401k, periods, 'deduction', 'deductions'),
    );
  }
  if (healthInsurance > 0.004) {
    breakdown.push(
      makeItem('health', 'Health insurance (pre-tax)', healthInsurance, periods, 'deduction', 'deductions'),
    );
  }
  if (hsaFsa > 0.004) {
    breakdown.push(
      makeItem('hsa-fsa', 'HSA / FSA (pre-tax)', hsaFsa, periods, 'deduction', 'deductions'),
    );
  }
  if (postTaxDeductions > 0.004) {
    breakdown.push(
      makeItem(
        'post-tax',
        'Other post-tax deductions',
        postTaxDeductions,
        periods,
        'deduction',
        'deductions',
      ),
    );
  }
  breakdown.push(makeItem('net', 'Net take-home pay', netAnnual, periods, 'net', 'net'));

  if (input.state === 'OTHER') {
    warnings.push(
      'Only federal taxes are included for “Other state.” Choose a supported state for an estimate that includes state taxes.',
    );
  }
  warnings.push(...stateResult.notes);

  const buckets: Record<PayBucket, number> = {
    net: netAnnual,
    federal: federalIncomeTax,
    fica: round2(socialSecurity + medicare + additionalMedicare),
    state: round2(stateIncomeTax + stateLeave),
    local: localTax,
    deductions: round2(pretax401k + healthInsurance + hsaFsa + postTaxDeductions),
  };

  const totalTaxesOut = totalTaxes;
  const baseResult: PaycheckResult = {
    taxYear: TAX_YEAR,
    periodsPerYear: periods,
    payFrequency: input.payFrequency,
    state: input.state,
    grossAnnual,
    grossPerPeriod: round2(grossAnnual / periods),
    federalTaxableWages,
    ficaWages,
    federalIncomeTax,
    socialSecurity,
    medicare,
    additionalMedicare,
    stateIncomeTax,
    localTax,
    stateLeave,
    totalTaxes: totalTaxesOut,
    pretax401k,
    healthInsurance,
    hsaFsa,
    postTaxDeductions,
    totalDeductions,
    netAnnual,
    netPerPeriod: round2(netAnnual / periods),
    effectiveTaxRate: grossAnnual > 0 ? totalTaxesOut / grossAnnual : 0,
    keepRate: grossAnnual > 0 ? netAnnual / grossAnnual : 0,
    marginalNext100: 0,
    buckets,
    breakdown,
    warnings,
  };

  if (includeMarginal && grossAnnual > 0) {
    const withExtra = computeCore(input, grossAnnual + 100, false);
    baseResult.marginalNext100 = round2(withExtra.totalTaxes - totalTaxesOut);
  }

  return baseResult;
}

/** Main entry point: calculate a full 2027 paycheck estimate. */
export function calculatePaycheck(input: CalculatorInput): PaycheckResult {
  return computeCore(input, undefined, true);
}
