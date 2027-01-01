import { describe, expect, it } from 'vitest';
import {
  calculate401kImpact,
  calculateBonus,
  calculateEmployerCost,
  calculateHsaFsa,
  calculateOvertime,
  calculateRaise,
  calculateSelfEmployment,
  calculateSeverance,
  calculateW4,
  compareOffers,
  convertPayFrequency,
  hourlyToSalary,
  targetGrossForNet,
  calculateRelocation,
  calculateRothVsTraditional,
  calculateEmployerMatch,
  compareW2Vs1099,
  calculateMultiState,
  checkWithholding,
  calculateRsu,
  calculateBonusGrossUp,
} from '../src/lib/tools';

describe('bonus calculator', () => {
  it('applies 22% federal, 7.65% FICA and no Texas state tax on a $5,000 bonus', () => {
    const r = calculateBonus({ bonus: 5000, ytdWages: 60000, state: 'TX', filingStatus: 'single' });
    expect(r.federal).toBe(1100);
    expect(r.socialSecurity).toBe(310);
    expect(r.medicare).toBe(72.5);
    expect(r.fica).toBe(382.5);
    expect(r.stateLocal).toBe(0);
    expect(r.totalTaxes).toBe(1482.5);
    expect(r.net).toBe(3517.5);
  });

  it('stops Social Security when year-to-date wages are near the wage base', () => {
    const r = calculateBonus({ bonus: 5000, ytdWages: 190000, state: 'TX', filingStatus: 'single' });
    expect(r.socialSecurity).toBe(142.6);
    expect(r.net).toBe(3684.9);
  });

  it('includes incremental state tax for NYC', () => {
    const r = calculateBonus({ bonus: 5000, ytdWages: 60000, state: 'NYC', filingStatus: 'single' });
    expect(r.stateLocal).toBeGreaterThan(300);
    expect(r.net).toBeLessThan(3517.5);
  });
});

describe('compare offers', () => {
  it('compares take-home pay across states', () => {
    const r = compareOffers({
      salaryA: 70000,
      stateA: 'TX',
      salaryB: 75000,
      stateB: 'NYC',
      filingStatus: 'single',
      payFrequency: 'biweekly',
    });
    expect(r.annualDiff).not.toBe(0);
    expect(['A', 'B', 'tie']).toContain(r.winner);
  });
});

describe('target take-home', () => {
  it('finds a gross salary that meets the requested biweekly net', () => {
    const r = targetGrossForNet({
      targetNetPerPaycheck: 2000,
      state: 'TX',
      filingStatus: 'single',
      payFrequency: 'biweekly',
    });
    expect(r).not.toBeNull();
    expect(r!.result.netPerPeriod).toBeGreaterThanOrEqual(2000);
    expect(r!.grossAnnual % 100).toBe(0);
  });
});

describe('hourly to salary', () => {
  it('converts $25/hour with overtime into annual pay', () => {
    const r = hourlyToSalary({ hourlyRate: 25, hoursPerWeek: 40, overtimeHours: 5 });
    expect(r.weeklyPay).toBe(1187.5);
    expect(r.annualPay).toBe(61750);
    expect(r.monthlyPay).toBe(5145.83);
  });
});

describe('pay raise calculator', () => {
  it('shows the after-tax value of a 10% raise', () => {
    const r = calculateRaise({
      currentSalary: 60000,
      raiseType: 'percent',
      raiseValue: 10,
      state: 'TX',
      filingStatus: 'single',
      payFrequency: 'biweekly',
    });
    expect(r.newSalary).toBe(66000);
    expect(r.raiseAmount).toBe(6000);
    expect(r.annualNetIncrease).toBeGreaterThan(4000);
    expect(r.annualNetIncrease).toBeLessThan(6000);
  });
});

describe('1099 self-employment tax', () => {
  it('calculates SE tax, federal income tax and quarterly payment for $100,000', () => {
    const r = calculateSelfEmployment({ netProfit: 100000, otherWages: 0, state: 'TX', filingStatus: 'single' });
    expect(r.seTax).toBeCloseTo(14129.55, 2);
    expect(r.totalTax).toBe(25477.3);
    expect(r.quarterlyPayment).toBe(6369.33);
    expect(r.afterTaxProfit).toBeCloseTo(100000 - r.totalTax, 2);
  });
});

describe('employer cost calculator', () => {
  it('adds employer FICA, FUTA and SUI to salary', () => {
    const r = calculateEmployerCost({ salary: 60000, suiRatePercent: 2.7, suiWageBase: 9000, includeFuta: true });
    expect(r.socialSecurity).toBe(3720);
    expect(r.medicare).toBe(870);
    expect(r.futa).toBe(42);
    expect(r.sui).toBe(243);
    expect(r.totalCost).toBe(64875);
  });
});

describe('W-4 withholding calculator', () => {
  it('matches the 2027 standard $60,000 single biweekly federal withholding', () => {
    const r = calculateW4({
      annualSalary: 60000,
      payFrequency: 'biweekly',
      filingStatus: 'single',
      step2: false,
      credits: 0,
      otherIncome: 0,
      deductions: 0,
      extraPerPaycheck: 0,
      state: 'TX',
    });
    expect(r.federalIncomeTax).toBe(4952);
    expect(r.federalPerPaycheck).toBe(190.46);
    expect(r.netAnnual).toBe(50458);
    expect(r.netPerPaycheck).toBe(1940.69);
  });

  it('increases withholding when Step 2 is checked and applies credits', () => {
    const step2 = calculateW4({
      annualSalary: 60000,
      payFrequency: 'biweekly',
      filingStatus: 'single',
      step2: true,
      credits: 0,
      otherIncome: 0,
      deductions: 0,
      extraPerPaycheck: 0,
      state: 'TX',
    });
    expect(step2.federalIncomeTax).toBe(8644.64);

    const credits = calculateW4({
      annualSalary: 60000,
      payFrequency: 'biweekly',
      filingStatus: 'single',
      step2: false,
      credits: 2000,
      otherIncome: 0,
      deductions: 0,
      extraPerPaycheck: 0,
      state: 'TX',
    });
    expect(credits.federalIncomeTax).toBe(2952);
  });
});

describe('overtime pay calculator', () => {
  it('calculates 1.5x overtime and double-time pay and take-home', () => {
    const r = calculateOvertime({
      hourlyRate: 25,
      regularHours: 40,
      overtimeHours: 5,
      doubleTimeHours: 0,
      weeksPerYear: 52,
      state: 'TX',
      filingStatus: 'single',
      payFrequency: 'biweekly',
    });
    expect(r.regularPay).toBe(52000);
    expect(r.overtimePay).toBe(9750);
    expect(r.totalOvertimePay).toBe(9750);
    expect(r.grossAnnual).toBe(61750);
    expect(r.netAnnual).toBe(51864.12);
    expect(r.netPerPeriod).toBe(1994.77);
  });

  it('adds double-time hours at 2x', () => {
    const r = calculateOvertime({
      hourlyRate: 20,
      regularHours: 40,
      overtimeHours: 4,
      doubleTimeHours: 2,
      weeksPerYear: 50,
      state: 'TX',
      filingStatus: 'single',
      payFrequency: 'weekly',
    });
    expect(r.regularPay).toBe(40000);
    expect(r.overtimePay).toBe(6000);
    expect(r.doubleTimePay).toBe(4000);
    expect(r.grossAnnual).toBe(50000);
  });
});

describe('severance pay calculator', () => {
  it('applies the 22% supplemental rate and FICA to severance', () => {
    const r = calculateSeverance({ severance: 10000, ytdWages: 60000, state: 'TX', filingStatus: 'single' });
    expect(r.severance).toBe(10000);
    expect(r.federal).toBe(2200);
    expect(r.fica).toBe(765);
    expect(r.totalTaxes).toBe(2965);
    expect(r.net).toBe(7035);
  });
});

describe('HSA / FSA tax savings calculator', () => {
  it('caps HSA at the self-only limit and estimates income tax and FICA savings', () => {
    const r = calculateHsaFsa({
      contribution: 6000,
      plan: 'hsa',
      coverage: 'self',
      salary: 60000,
      state: 'TX',
      filingStatus: 'single',
      payFrequency: 'biweekly',
    });
    expect(r.limit).toBe(4500);
    expect(r.contribution).toBe(4500);
    expect(r.capApplied).toBe(true);
    expect(r.federalTaxSavings).toBe(540);
    expect(r.ficaSavings).toBeCloseTo(344.25, 2);
    expect(r.totalTaxSavings).toBeCloseTo(884.25, 2);
    expect(r.netCost).toBeCloseTo(3615.75, 2);
  });

  it('caps a health FSA at $3,500', () => {
    const r = calculateHsaFsa({
      contribution: 4000,
      plan: 'fsa',
      coverage: 'family',
      salary: 60000,
      state: 'TX',
      filingStatus: 'single',
      payFrequency: 'biweekly',
    });
    expect(r.limit).toBe(3500);
    expect(r.contribution).toBe(3500);
  });
});

describe('pay frequency converter', () => {
  it('converts $60,000 into gross and net pay per frequency', () => {
    const r = convertPayFrequency({ annualSalary: 60000, state: 'TX', filingStatus: 'single' });
    expect(r.hourlyEquivalent).toBe(28.85);
    expect(r.dailyEquivalent).toBe(230.77);
    expect(r.netAnnual).toBe(50458);
    const biweekly = r.rows.find((row) => row.frequency === 'biweekly');
    expect(biweekly?.grossPerPeriod).toBe(2307.69);
    expect(biweekly?.netPerPeriod).toBe(1940.69);
    const monthly = r.rows.find((row) => row.frequency === 'monthly');
    expect(monthly?.grossPerPeriod).toBe(5000);
    expect(monthly?.netPerPeriod).toBe(4204.83);
  });
});

describe('relocation calculator', () => {
  it('compares take-home from California to Texas and solves for equivalent salary', () => {
    const r = calculateRelocation({
      salary: 80000,
      fromState: 'CA',
      toState: 'TX',
      filingStatus: 'single',
      payFrequency: 'biweekly',
    });
    expect(r.atFrom.netAnnual).toBe(61205.38);
    expect(r.atTo.netAnnual).toBe(65390.5);
    expect(r.fromStateLocal).toBe(4185.12);
    expect(r.toStateLocal).toBe(0);
    expect(r.yearlyDifference).toBe(4185.12);
    expect(r.perPaycheckDifference).toBe(160.97);
    expect(r.equivalentSalaryInTo).toBe(74051);
  });

  it('returns no difference when moving between two no-tax states', () => {
    const r = calculateRelocation({
      salary: 90000,
      fromState: 'TX',
      toState: 'FL',
      filingStatus: 'single',
      payFrequency: 'biweekly',
    });
    expect(r.yearlyDifference).toBe(0);
    expect(r.equivalentSalaryInTo).toBe(90000);
  });
});

describe('Roth vs traditional 401(k)', () => {
  it('values traditional higher when the retirement rate is below the current rate', () => {
    const r = calculateRothVsTraditional({
      annualContribution: 10000,
      currentTaxRatePercent: 24,
      retirementTaxRatePercent: 15,
      years: 25,
      annualReturnPercent: 7,
    });
    expect(r.futureValue).toBe(632490.38);
    expect(r.traditionalAfterTax).toBe(537616.82);
    expect(r.rothAfterTax).toBe(480692.69);
    expect(r.difference).toBe(-56924.13);
    expect(r.rothWins).toBe(false);
  });

  it('prefers Roth when retirement rates are higher and handles zero returns', () => {
    const higher = calculateRothVsTraditional({
      annualContribution: 5000,
      currentTaxRatePercent: 12,
      retirementTaxRatePercent: 22,
      years: 20,
      annualReturnPercent: 5,
    });
    expect(higher.rothWins).toBe(true);
    const flat = calculateRothVsTraditional({
      annualContribution: 1000,
      currentTaxRatePercent: 10,
      retirementTaxRatePercent: 10,
      years: 10,
      annualReturnPercent: 0,
    });
    expect(flat.futureValue).toBe(10000);
    expect(flat.difference).toBe(0);
  });
});

describe('employer 401(k) match', () => {
  it('calculates match, maximum and missed match', () => {
    const r = calculateEmployerMatch({
      salary: 80000,
      employeePercent: 5,
      employerMatchPercent: 50,
      matchLimitPercent: 6,
    });
    expect(r.employeeContribution).toBe(4000);
    expect(r.employerMatch).toBe(2000);
    expect(r.totalContribution).toBe(6000);
    expect(r.maximumMatch).toBe(2400);
    expect(r.missedMatch).toBe(400);
    expect(r.maxEmployeePercent).toBe(6);
  });
});

describe('W-2 vs 1099 offer', () => {
  it('compares after-tax cash including self-employment tax', () => {
    const r = compareW2Vs1099({
      w2Salary: 100000,
      contractorIncome: 110000,
      state: 'TX',
      filingStatus: 'single',
      payFrequency: 'biweekly',
    });
    expect(r.w2Net).toBe(79460.5);
    expect(r.w2Tax).toBe(20539.5);
    expect(r.contractorNet).toBe(81065.17);
    expect(r.contractorTax).toBe(28934.83);
    expect(r.difference).toBe(1604.67);
    expect(r.w2Better).toBe(false);
  });
});

describe('multi-state remote worker', () => {
  it('allocates wages by workdays and taxes each state', () => {
    const r = calculateMultiState({
      salary: 100000,
      stateA: 'CA',
      daysA: 3,
      stateB: 'TX',
      daysB: 2,
      filingStatus: 'single',
      payFrequency: 'biweekly',
    });
    expect(r.wageA).toBe(60000);
    expect(r.wageB).toBe(40000);
    expect(r.taxA).toBe(2413.08);
    expect(r.taxB).toBe(0);
    expect(r.stateLocalTotal).toBe(2413.08);
    expect(r.federalAndFica).toBe(20539.5);
    expect(r.netAnnual).toBe(77047.42);
    expect(r.totalDays).toBe(5);
  });

  it('handles zero workdays without dividing by zero', () => {
    const r = calculateMultiState({
      salary: 100000,
      stateA: 'CA',
      daysA: 0,
      stateB: 'TX',
      daysB: 0,
      filingStatus: 'single',
      payFrequency: 'biweekly',
    });
    expect(r.stateLocalTotal).toBe(0);
    expect(r.wageA).toBe(0);
  });
});

describe('withholding checkup', () => {
  it('estimates refund when withholding exceeds expected tax', () => {
    const r = checkWithholding({
      salary: 75000,
      state: 'TX',
      filingStatus: 'single',
      payFrequency: 'biweekly',
      federalPerCheck: 500,
      statePerCheck: 0,
    });
    expect(r.periods).toBe(26);
    expect(r.expectedFederal).toBe(7389.5);
    expect(r.withheldFederal).toBe(13000);
    expect(r.federalDifference).toBe(5610.5);
    expect(r.totalDifference).toBe(5610.5);
  });

  it('reports amount owed when withholding is below expected tax', () => {
    const r = checkWithholding({
      salary: 75000,
      state: 'TX',
      filingStatus: 'single',
      payFrequency: 'biweekly',
      federalPerCheck: 100,
      statePerCheck: 0,
    });
    expect(r.totalDifference).toBeLessThan(0);
  });
});

describe('RSU tax', () => {
  it('withholds 22% federal plus FICA on a $20,000 vest', () => {
    const r = calculateRsu({ vestValue: 20000, ytdWages: 100000, state: 'TX', filingStatus: 'single' });
    expect(r.federal).toBe(4400);
    expect(r.socialSecurity).toBe(1240);
    expect(r.medicare).toBe(290);
    expect(r.fica).toBe(1530);
    expect(r.totalTaxes).toBe(5930);
    expect(r.net).toBe(14070);
    expect(r.keepRate).toBeCloseTo(0.7035, 4);
  });

  it('respects the Social Security wage base for high earners', () => {
    const r = calculateRsu({ vestValue: 20000, ytdWages: 190000, state: 'TX', filingStatus: 'single' });
    expect(r.socialSecurity).toBeLessThan(1240);
  });
});

describe('bonus gross-up', () => {
  it('finds the gross bonus that nets $5,000 in Texas', () => {
    const r = calculateBonusGrossUp({ desiredNet: 5000, ytdWages: 60000, state: 'TX', filingStatus: 'single' });
    expect(r.grossBonus).toBe(7107.31);
    expect(r.federal).toBe(1563.61);
    expect(r.fica).toBe(543.71);
    expect(r.totalTaxes).toBe(2107.32);
    expect(r.net).toBeCloseTo(5000, 1);
    expect(r.net).toBe(r.grossBonus - r.totalTaxes);
  });

  it('grosses up more in a state with income tax', () => {
    const ny = calculateBonusGrossUp({ desiredNet: 5000, ytdWages: 60000, state: 'NYC', filingStatus: 'single' });
    const tx = calculateBonusGrossUp({ desiredNet: 5000, ytdWages: 60000, state: 'TX', filingStatus: 'single' });
    expect(ny.grossBonus).toBeGreaterThan(tx.grossBonus);
    expect(ny.net).toBeCloseTo(5000, 1);
  });
});

describe('401(k) impact', () => {
  it('shows tax savings from a 5% traditional 401(k) deferral', () => {
    const r = calculate401kImpact({
      salary: 60000,
      percent: 5,
      state: 'TX',
      filingStatus: 'single',
      payFrequency: 'biweekly',
    });
    expect(r.contribution).toBe(3000);
    expect(r.annualTakeHomeChange).toBe(2640);
    expect(r.taxSavings).toBe(360);
  });
});
