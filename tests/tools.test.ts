import { describe, expect, it } from 'vitest';
import {
  calculate401kImpact,
  calculateBonus,
  calculateEmployerCost,
  calculateRaise,
  calculateSelfEmployment,
  compareOffers,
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
