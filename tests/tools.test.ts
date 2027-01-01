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
