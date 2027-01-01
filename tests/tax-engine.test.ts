import { describe, expect, it } from 'vitest';
import { createDefaultInput } from '../src/lib/defaults';
import { calculatePaycheck, computeGrossAnnual } from '../src/lib/tax';

function input(overrides: Record<string, unknown> = {}) {
  return { ...createDefaultInput('TX'), ...overrides };
}

describe('federal + Texas (federal only)', () => {
  it('matches the 2027 $60,000 single biweekly benchmark', () => {
    const result = calculatePaycheck(input());
    expect(result.grossAnnual).toBe(60000);
    expect(result.grossPerPeriod).toBe(2307.69);
    expect(result.federalIncomeTax).toBe(4952);
    expect(result.socialSecurity).toBe(3720);
    expect(result.medicare).toBe(870);
    expect(result.totalTaxes).toBe(9542);
    expect(result.netAnnual).toBe(50458);
    expect(result.netPerPeriod).toBe(1940.69);
    expect(result.stateIncomeTax).toBe(0);
    expect(result.localTax).toBe(0);
    expect(result.marginalNext100).toBe(19.65);
  });

  it('computes $100,000 salary after federal taxes', () => {
    const result = calculatePaycheck(input({ annualSalary: 100000 }));
    expect(result.federalIncomeTax).toBe(12889.5);
    expect(result.socialSecurity).toBe(6200);
    expect(result.medicare).toBe(1450);
    expect(result.netAnnual).toBe(79460.5);
  });

  it('caps Social Security and adds Additional Medicare at high income', () => {
    const result = calculatePaycheck(input({ annualSalary: 300000 }));
    expect(result.socialSecurity).toBe(11922.6);
    expect(result.additionalMedicare).toBe(900);
    expect(result.medicare).toBe(4350);
  });

  it('applies W-4 Step 2, credits and extra withholding', () => {
    const step2 = calculatePaycheck(input({ w4Step2: true }));
    expect(step2.federalIncomeTax).toBe(8644.64);

    const credits = calculatePaycheck(input({ w4Credits: 2000 }));
    expect(credits.federalIncomeTax).toBe(2952);

    const extra = calculatePaycheck(input({ w4ExtraPerPaycheck: 50 }));
    expect(extra.federalIncomeTax).toBe(6252);
  });

  it('handles traditional 401(k) and Section 125 health deductions differently for FICA', () => {
    const k401 = calculatePaycheck(input({ k401Percent: 5 }));
    expect(k401.pretax401k).toBe(3000);
    expect(k401.federalTaxableWages).toBe(57000);
    expect(k401.federalIncomeTax).toBe(4592);
    expect(k401.socialSecurity).toBe(3720); // 401(k) does not reduce FICA
    expect(k401.netAnnual).toBe(47818);

    const health = calculatePaycheck(input({ healthPerPaycheck: 100 }));
    expect(health.healthInsurance).toBe(2600);
    expect(health.ficaWages).toBe(57400);
    expect(health.federalIncomeTax).toBe(4640);
    expect(health.socialSecurity).toBe(3558.8);
    expect(health.medicare).toBe(832.3);
    expect(health.netAnnual).toBe(48368.9);
  });

  it('caps 401(k) at the 2027 employee limit', () => {
    const result = calculatePaycheck(input({ annualSalary: 200000, k401Percent: 20 }));
    expect(result.pretax401k).toBe(25500);
    expect(result.warnings.some((w) => w.includes('401(k)'))).toBe(true);
  });

  it('calculates hourly pay with overtime and double time', () => {
    const hourly = input({
      payMode: 'hourly',
      hourlyRate: 25,
      hoursPerWeek: 40,
      overtimeHours: 5,
      doubleTimeHours: 1,
    });
    expect(computeGrossAnnual(hourly)).toBe(64350);
    const result = calculatePaycheck(hourly);
    expect(result.grossAnnual).toBe(64350);
  });
});

describe('Florida', () => {
  it('has no state or local wage tax', () => {
    const result = calculatePaycheck(input({ state: 'FL' }));
    expect(result.stateIncomeTax).toBe(0);
    expect(result.localTax).toBe(0);
    expect(result.netAnnual).toBe(50458);
  });
});

describe('New York City', () => {
  it('calculates NY State, NYC resident tax, PFL and disability for $60,000', () => {
    const result = calculatePaycheck(input({ state: 'NYC' }));
    expect(result.stateIncomeTax).toBe(2591);
    expect(result.localTax).toBe(1890.69);
    expect(result.stateLeave).toBe(302.4);
    expect(result.totalTaxes).toBe(14326.09);
    expect(result.netAnnual).toBe(45673.91);
  });

  it('does not charge NYC resident tax to a commuter (NY State only)', () => {
    const result = calculatePaycheck(input({ state: 'NYC', nyResidency: 'ny_state' }));
    expect(result.localTax).toBe(0);
    expect(result.stateIncomeTax).toBe(2591);
    expect(result.netAnnual).toBe(47564.6);
  });

  it('adds the Yonkers resident surcharge', () => {
    const result = calculatePaycheck(input({ state: 'NYC', nyResidency: 'yonkers' }));
    expect(result.localTax).toBeCloseTo(2591 * 0.1675, 2);
  });

  it('allows PFL and disability deductions to be switched off', () => {
    const result = calculatePaycheck(
      input({ state: 'NYC', nyPfl: false, nyDisability: false }),
    );
    expect(result.stateLeave).toBe(0);
  });
});

describe('Illinois', () => {
  it('applies the 4.95% flat rate with one basic allowance', () => {
    const result = calculatePaycheck(input({ state: 'IL' }));
    expect(result.stateIncomeTax).toBe(2820.26);
    expect(result.netAnnual).toBe(47637.74);
  });

  it('uses two allowances for married filing jointly', () => {
    const result = calculatePaycheck(input({ state: 'IL', filingStatus: 'mfj' }));
    expect(result.stateIncomeTax).toBe(2670.53);
    expect(result.stateIncomeTax).toBeCloseTo((60000 - 6050) * 0.0495, 1);
  });
});

describe('Ohio', () => {
  it('applies 2027 withholding bands and city tax', () => {
    const stateOnly = calculatePaycheck(input({ state: 'OH' }));
    expect(stateOnly.stateIncomeTax).toBeCloseTo(1412.47, 2);
    expect(stateOnly.localTax).toBe(0);

    const columbus = calculatePaycheck(input({ state: 'OH', ohioCity: 'columbus' }));
    expect(columbus.localTax).toBe(1500);

    const school = calculatePaycheck(
      input({ state: 'OH', ohioCity: 'columbus', ohioSchoolRate: 1.25 }),
    );
    expect(school.localTax).toBe(1500 + 750);
  });
});

describe('Michigan', () => {
  it('applies the 4.25% flat rate with the 2027 personal exemption', () => {
    const stateOnly = calculatePaycheck(input({ state: 'MI' }));
    expect(stateOnly.stateIncomeTax).toBe(2290.75);
    expect(stateOnly.localTax).toBe(0);

    const detroit = calculatePaycheck(
      input({ state: 'MI', michiganCity: 'detroit_resident' }),
    );
    expect(detroit.localTax).toBe(1440);
    expect(detroit.breakdown.some((row) => row.label.includes('Detroit'))).toBe(true);
  });

  it('uses two personal exemptions for married filing jointly', () => {
    const result = calculatePaycheck(input({ state: 'MI', filingStatus: 'mfj' }));
    expect(result.stateIncomeTax).toBeCloseTo((60000 - 12200) * 0.0425, 2);
  });
});

describe('Colorado', () => {
  it('applies the 2027 graduated brackets and FAMLI employee share', () => {
    const result = calculatePaycheck(input({ state: 'CO' }));
    expect(result.stateIncomeTax).toBe(2164);
    expect(result.stateLeave).toBe(258);
    expect(result.netAnnual).toBe(48036);
  });

  it('uses the $11,000 allowance for married filing jointly', () => {
    const result = calculatePaycheck(input({ state: 'CO', filingStatus: 'mfj' }));
    const taxable = 60000 - 11000; // 49,000
    expect(result.stateIncomeTax).toBeCloseTo(925 + (taxable - 25000) * 0.042, 2);
  });

  it('reaches the top 8.4% bracket for very high wages', () => {
    const result = calculatePaycheck(input({ state: 'CO', annualSalary: 2000000 }));
    const expected = 59925 + (2000000 - 5500 - 1000000) * 0.084;
    expect(result.stateIncomeTax).toBeCloseTo(expected, 2);
  });
});

describe('Oregon', () => {
  it('applies 2027 brackets with federal subtraction, Paid Leave and transit tax', () => {
    const result = calculatePaycheck(input({ state: 'OR' }));
    expect(result.stateIncomeTax).toBe(3953.2);
    expect(result.stateLeave).toBe(420); // 360 Paid Leave + 60 transit
    expect(result.localTax).toBe(0);
  });

  it('adds Portland-area local taxes for high earners', () => {
    const result = calculatePaycheck(
      input({ state: 'OR', annualSalary: 200000, oregonArea: 'both' }),
    );
    expect(result.localTax).toBeGreaterThan(0);
    expect(result.breakdown.some((row) => row.label.includes('Metro'))).toBe(true);
  });

  it('reduces the federal subtraction as income rises', () => {
    const result = calculatePaycheck(input({ state: 'OR', annualSalary: 200000 }));
    expect(result.stateIncomeTax).toBeGreaterThan(0);
  });
});

describe('California', () => {
  it('applies graduating brackets, exemption credit and 1.4% SDI', () => {
    const result = calculatePaycheck(input({ state: 'CA' }));
    expect(result.stateIncomeTax).toBe(1573.08);
    expect(result.stateLeave).toBe(840);
    expect(result.netAnnual).toBe(48044.92);
    expect(result.breakdown.some((row) => row.label.includes('SDI'))).toBe(true);
  });

  it('adds the 1% mental health surtax on taxable income over $1,000,000', () => {
    const result = calculatePaycheck(input({ state: 'CA', annualSalary: 1500000 }));
    expect(result.stateIncomeTax).toBeGreaterThan(90000);
  });
});

describe('New Jersey', () => {
  it('applies NJ brackets plus worker TDI, FLI, UI and workforce deductions', () => {
    const result = calculatePaycheck(input({ state: 'NJ' }));
    expect(result.stateIncomeTax).toBe(1767.25);
    expect(result.stateLeave).toBeCloseTo(485.2, 2);
    expect(result.netAnnual).toBe(48205.55);
  });
});

describe('Georgia', () => {
  it('applies the 4.99% flat rate after the $15,000 standard deduction', () => {
    const result = calculatePaycheck(input({ state: 'GA' }));
    expect(result.stateIncomeTax).toBe(2245.5);
    expect(result.netAnnual).toBe(48212.5);
  });
});

describe('Arizona', () => {
  it('applies the 2.5% flat rate after the federal-matching standard deduction', () => {
    const result = calculatePaycheck(input({ state: 'AZ' }));
    expect(result.stateIncomeTax).toBe(1085);
    expect(result.netAnnual).toBe(49373);
  });
});

describe('Pennsylvania', () => {
  it('applies the 3.07% state rate and default 1% local EIT on gross wages', () => {
    const result = calculatePaycheck(input({ state: 'PA' }));
    expect(result.stateIncomeTax).toBe(1842);
    expect(result.localTax).toBe(600);
    expect(result.netAnnual).toBe(48016);

    const philly = calculatePaycheck(input({ state: 'PA', paLocalRate: 3.735 }));
    expect(philly.localTax).toBeCloseTo(2241, 0);
  });
});

describe('North Carolina', () => {
  it('applies the 3.49% flat rate after the $12,750 standard deduction', () => {
    const result = calculatePaycheck(input({ state: 'NC' }));
    expect(result.stateIncomeTax).toBe(1649.03);
    expect(result.netAnnual).toBe(48808.97);
  });
});

describe('Virginia', () => {
  it('applies VA brackets after the $9,200 standard deduction and $930 exemption', () => {
    const result = calculatePaycheck(input({ state: 'VA' }));
    expect(result.stateIncomeTax).toBe(2610.03);
    expect(result.netAnnual).toBe(47847.97);
  });
});

describe('Washington', () => {
  it('has no income tax but withholds PFML and WA Cares premiums', () => {
    const result = calculatePaycheck(input({ state: 'WA' }));
    expect(result.stateIncomeTax).toBe(0);
    expect(result.stateLeave).toBeCloseTo(857.04, 2);
    expect(result.netAnnual).toBe(49600.96);
  });
});

describe('Massachusetts', () => {
  it('applies the 5% rate after the personal exemption plus 0.46% PFML', () => {
    const result = calculatePaycheck(input({ state: 'MA' }));
    expect(result.stateIncomeTax).toBe(2780);
    expect(result.stateLeave).toBe(276);
    expect(result.netAnnual).toBe(47402);
  });

  it('adds the 4% surtax above the 2027 threshold', () => {
    const result = calculatePaycheck(input({ state: 'MA', annualSalary: 1500000 }));
    expect(result.stateIncomeTax).toBeGreaterThan(75000);
  });
});

describe('Maryland', () => {
  it('applies MD brackets, county tax and FAMLI', () => {
    const result = calculatePaycheck(input({ state: 'MD' }));
    expect(result.stateIncomeTax).toBe(2479.25);
    expect(result.localTax).toBe(1599);
    expect(result.stateLeave).toBe(270);
    expect(result.netAnnual).toBe(46109.75);
  });

  it('uses the entered county rate', () => {
    const result = calculatePaycheck(input({ state: 'MD', mdCountyRate: 2.25 }));
    expect(result.localTax).toBeCloseTo(53300 * 0.0225, 2);
  });
});

describe('Connecticut', () => {
  it('applies 2027 brackets, exemption phase-out, add-back, credit and Paid Leave', () => {
    const result = calculatePaycheck(input({ state: 'CT' }));
    expect(result.stateIncomeTax).toBe(2317.5);
    expect(result.stateLeave).toBe(300);
    expect(result.netAnnual).toBe(47840.5);
  });

  it('uses the wider joint schedule for married filing jointly', () => {
    const result = calculatePaycheck(input({ state: 'CT', filingStatus: 'mfj' }));
    expect(result.stateIncomeTax).toBe(1494);
    expect(result.netAnnual).toBe(50912);
  });
});

describe('Utah', () => {
  it('applies the 4.45% flat rate and phase-out withholding allowance', () => {
    const result = calculatePaycheck(input({ state: 'UT' }));
    expect(result.stateIncomeTax).toBe(2670);
    expect(result.netAnnual).toBe(47788);

    const lower = calculatePaycheck(input({ state: 'UT', annualSalary: 40000 }));
    expect(lower.stateIncomeTax).toBe(1693.48);
  });
});

describe('Iowa', () => {
  it('applies the 3.8% flat rate after the 2027 withholding deduction', () => {
    const result = calculatePaycheck(input({ state: 'IA' }));
    expect(result.stateIncomeTax).toBe(1770.8);
    expect(result.netAnnual).toBe(48687.2);
  });
});

describe('Kentucky', () => {
  it('applies the 3.5% flat rate after the $3,470 standard deduction', () => {
    const result = calculatePaycheck(input({ state: 'KY' }));
    expect(result.stateIncomeTax).toBe(1978.55);
    expect(result.netAnnual).toBe(48479.45);
  });

  it('adds an optional local occupational tax on gross wages', () => {
    const result = calculatePaycheck(input({ state: 'KY', kentuckyLocalRate: 2.2 }));
    expect(result.localTax).toBe(1320);
    expect(result.netAnnual).toBe(47159.45);
  });
});

describe('Louisiana', () => {
  it('uses the 3.09% withholding rate after the 2027 L-4 standard deduction', () => {
    const result = calculatePaycheck(input({ state: 'LA' }));
    expect(result.stateIncomeTax).toBe(1442.63);
    expect(result.netAnnual).toBe(49015.37);
  });
});

describe('Nevada and Tennessee', () => {
  it('have no state income tax or employee leave deduction', () => {
    for (const state of ['NV', 'TN'] as const) {
      const result = calculatePaycheck(input({ state }));
      expect(result.stateIncomeTax).toBe(0);
      expect(result.localTax).toBe(0);
      expect(result.stateLeave).toBe(0);
      expect(result.netAnnual).toBe(50458);
    }
  });
});

describe('Indiana', () => {
  it('applies the 2.9% state rate after the $1,000 personal exemption', () => {
    const result = calculatePaycheck(input({ state: 'IN' }));
    expect(result.stateIncomeTax).toBe(1711);
    expect(result.localTax).toBe(0);
    expect(result.netAnnual).toBe(48747);
  });

  it('adds county income tax on the same taxable wages', () => {
    const result = calculatePaycheck(input({ state: 'IN', indianaCountyRate: 2.02 }));
    expect(result.localTax).toBe(1191.8);
    expect(result.netAnnual).toBe(47555.2);
  });
});

describe('Oklahoma', () => {
  it('applies the 0%–4.5% brackets after the standard deduction and exemption', () => {
    const result = calculatePaycheck(input({ state: 'OK' }));
    expect(result.stateIncomeTax).toBe(2154.5);
    expect(result.netAnnual).toBe(48303.5);
  });
});

describe('South Carolina', () => {
  it('applies the 2027 withholding formula with SCIAD and one allowance', () => {
    const result = calculatePaycheck(input({ state: 'SC' }));
    expect(result.stateIncomeTax).toBe(2201.6);
    expect(result.netAnnual).toBe(48256.4);
  });
});

describe('Alabama', () => {
  it('subtracts federal tax withheld, the sliding deduction and exemption before 2%–5% brackets', () => {
    const result = calculatePaycheck(input({ state: 'AL' }));
    expect(result.stateIncomeTax).toBe(2512.4);
    expect(result.netAnnual).toBe(47945.6);
  });

  it('adds an optional local occupational tax on gross wages', () => {
    const result = calculatePaycheck(input({ state: 'AL', alabamaLocalRate: 1 }));
    expect(result.localTax).toBe(600);
    expect(result.netAnnual).toBe(47345.6);
  });
});

describe('Kansas', () => {
  it('applies 5.2% and 5.58% brackets after the standard deduction and personal exemption', () => {
    const result = calculatePaycheck(input({ state: 'KS' }));
    expect(result.stateIncomeTax).toBe(2548.31);
    expect(result.netAnnual).toBe(47909.69);
  });

  it('includes the extra $2,320 head-of-household exemption', () => {
    const result = calculatePaycheck(input({ state: 'KS', filingStatus: 'hoh' }));
    expect(result.stateIncomeTax).toBeCloseTo(2275.17, 2);
  });
});

describe('Remaining 2027 states and D.C. (default $60,000 single biweekly)', () => {
  const expected: Array<[string, number, number, number]> = [
    ['AR', 1732.41, 0, 0],
    ['DE', 2653.13, 0, 240],
    ['DC', 2421, 0, 0],
    ['HI', 2351.23, 0, 300],
    ['ID', 2045.22, 0, 0],
    ['ME', 2293.25, 0, 300],
    ['MN', 2506.95, 0, 264],
    ['MS', 1563.75, 0, 0],
    ['MO', 1824.26, 0, 0],
    ['MT', 2039.8, 0, 0],
    ['NE', 1682.34, 0, 0],
    ['NM', 1630.8, 0, 0],
    ['ND', 0, 0, 0],
    ['RI', 1614.38, 0, 660],
    ['VT', 1572.83, 0, 0],
    ['WV', 1866.1, 0, 0],
    ['WI', 2069.54, 0, 0],
    ['AK', 0, 0, 0],
    ['NH', 0, 0, 0],
    ['SD', 0, 0, 0],
    ['WY', 0, 0, 0],
  ];
  for (const [state, stateTax, local, leave] of expected) {
    it(`${state} applies 2027 state rules`, () => {
      const result = calculatePaycheck(input({ state }));
      expect(result.stateIncomeTax).toBe(stateTax);
      expect(result.localTax).toBe(local);
      expect(result.stateLeave).toBe(leave);
    });
  }

  it('adds Delaware Paid Leave and optional Wilmington local tax', () => {
    const result = calculatePaycheck(input({ state: 'DE', delawareLocalRate: 1.25 }));
    expect(result.stateLeave).toBe(240);
    expect(result.localTax).toBe(750);
  });

  it('adds Missouri local earnings tax when selected', () => {
    const result = calculatePaycheck(input({ state: 'MO', missouriLocalRate: 1 }));
    expect(result.localTax).toBe(600);
  });

  it('zero-tax states have no state withholding', () => {
    for (const state of ['AK', 'NH', 'SD', 'WY']) {
      const result = calculatePaycheck(input({ state }));
      expect(result.stateIncomeTax).toBe(0);
      expect(result.netAnnual).toBe(50458);
    }
  });
});

describe('Other state (federal only)', () => {
  it('returns federal taxes only and a warning', () => {
    const result = calculatePaycheck(input({ state: 'OTHER' }));
    expect(result.stateIncomeTax).toBe(0);
    expect(result.warnings.some((w) => w.includes('Only federal taxes'))).toBe(true);
  });
});
