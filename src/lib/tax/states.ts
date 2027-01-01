import { taxFromBrackets } from './federal';
import {
  ARIZONA,
  CALIFORNIA,
  COLORADO,
  GEORGIA,
  ILLINOIS,
  MARYLAND,
  MASSACHUSETTS,
  MICHIGAN,
  NEW_JERSEY,
  NEW_YORK,
  NORTH_CAROLINA,
  OHIO,
  OREGON,
  PENNSYLVANIA,
  VIRGINIA,
  WASHINGTON,
} from './rates2027';
import type { CalculatorInput, FilingStatus, PayBucket } from './types';

export interface LeaveItem {
  id: string;
  label: string;
  amount: number;
  bucket: PayBucket;
}

export interface StateTaxResult {
  stateIncomeTax: number;
  stateTaxLabel: string;
  localTax: number;
  localTaxLabel: string;
  localBucket: PayBucket;
  leaveItems: LeaveItem[];
  stateLeave: number;
  notes: string[];
}

export interface StateTaxContext {
  incomeTaxWages: number;
  grossAnnual: number;
  federalIncomeTax: number;
}

const ZERO: StateTaxResult = {
  stateIncomeTax: 0,
  stateTaxLabel: '',
  localTax: 0,
  localTaxLabel: '',
  localBucket: 'local',
  leaveItems: [],
  stateLeave: 0,
  notes: [],
};

function clampRate(percent: number): number {
  if (!Number.isFinite(percent)) return 0;
  return Math.min(20, Math.max(0, percent)) / 100;
}

function exemptionsFor(filing: FilingStatus, singleCount = 1, marriedCount = 2): number {
  return filing === 'mfj' ? marriedCount : singleCount;
}

function sumLeave(items: LeaveItem[]): number {
  return items.reduce((total, item) => total + item.amount, 0);
}

/**
 * Estimate 2027 state and local wage taxes.
 * These formulas follow each state's published 2027 withholding/estimate
 * methodology as closely as possible; they are estimates, not payroll advice.
 */
export function computeStateTaxes(
  input: CalculatorInput,
  ctx: StateTaxContext,
): StateTaxResult {
  const { incomeTaxWages, grossAnnual, federalIncomeTax } = ctx;
  const wages = Math.max(0, incomeTaxWages);
  const gross = Math.max(0, grossAnnual);
  const filing = input.filingStatus;

  switch (input.state) {
    case 'TX':
    case 'FL':
    case 'OTHER':
      return { ...ZERO, notes: [] };

    case 'NYC': {
      const std = NEW_YORK.standardDeduction[filing];
      const nyTaxable = Math.max(0, wages - std);
      const stateIncomeTax = taxFromBrackets(nyTaxable, NEW_YORK.stateBrackets[filing]);

      let localTax = 0;
      let localTaxLabel = '';
      if (input.nyResidency === 'nyc') {
        localTax = taxFromBrackets(nyTaxable, NEW_YORK.nycBrackets[filing]);
        localTaxLabel = 'New York City resident tax';
      } else if (input.nyResidency === 'yonkers') {
        localTax = stateIncomeTax * NEW_YORK.yonkersSurchargeRate;
        localTaxLabel = 'Yonkers resident surcharge';
      }

      const leaveItems: LeaveItem[] = [];
      if (input.nyPfl) {
        leaveItems.push({
          id: 'ny-pfl',
          label: 'NY Paid Family Leave',
          amount: Math.min(gross * NEW_YORK.pflRate, NEW_YORK.pflAnnualCap),
          bucket: 'state',
        });
      }
      if (input.nyDisability) {
        leaveItems.push({
          id: 'ny-disability',
          label: 'NY disability insurance',
          amount: Math.min(
            gross * NEW_YORK.disabilityRate,
            NEW_YORK.disabilityWeeklyCap * 52,
          ),
          bucket: 'state',
        });
      }

      const notes: string[] = [];
      if (input.nyResidency === 'nyc') {
        notes.push('Includes New York City resident tax on your New York taxable income.');
      } else if (input.nyResidency === 'yonkers') {
        notes.push('Includes the Yonkers resident surcharge (16.75% of NY State tax).');
      } else {
        notes.push('No NYC resident tax is included for non-NYC residents.');
      }

      return {
        stateIncomeTax,
        stateTaxLabel: 'New York State income tax',
        localTax,
        localTaxLabel,
        localBucket: 'local',
        leaveItems,
        stateLeave: sumLeave(leaveItems),
        notes,
      };
    }

    case 'IL': {
      const exemptions = exemptionsFor(filing);
      const taxable = Math.max(0, wages - ILLINOIS.basicAllowance * exemptions);
      return {
        ...ZERO,
        stateIncomeTax: taxable * ILLINOIS.rate,
        stateTaxLabel: 'Illinois income tax',
        notes: [
          `Assumes ${exemptions} Illinois basic allowance${exemptions > 1 ? 's' : ''} ($${ILLINOIS.basicAllowance.toLocaleString('en-US')} each).`,
        ],
      };
    }

    case 'MI': {
      const exemptions = exemptionsFor(filing);
      const taxable = Math.max(
        0,
        wages - MICHIGAN.personalExemption * exemptions,
      );
      const stateIncomeTax = taxable * MICHIGAN.rate;

      let localTax = 0;
      let localTaxLabel = '';
      if (input.michiganCity !== 'none') {
        if (input.michiganCity === 'custom') {
          localTax = gross * clampRate(input.michiganCityRate);
          localTaxLabel = 'Michigan city income tax (custom rate)';
        } else {
          const city = MICHIGAN.cities[input.michiganCity];
          localTax = gross * city.rate;
          localTaxLabel = city.label;
        }
      }

      return {
        ...ZERO,
        stateIncomeTax,
        stateTaxLabel: 'Michigan income tax',
        localTax,
        localTaxLabel,
        notes: [
          `Assumes ${exemptions} Michigan personal exemption${exemptions > 1 ? 's' : ''} ($${MICHIGAN.personalExemption.toLocaleString('en-US')} each).`,
        ],
      };
    }

    case 'OH': {
      const exemptions = exemptionsFor(filing);
      const taxable = Math.max(0, wages - OHIO.exemptionValue * exemptions);
      const stateIncomeTax = taxFromBrackets(taxable, OHIO.brackets);

      let cityTax = 0;
      let cityLabel = '';
      if (input.ohioCity !== 'none') {
        if (input.ohioCity === 'custom') {
          cityTax = gross * clampRate(input.ohioCityRate);
          cityLabel = 'Ohio city income tax (custom rate)';
        } else {
          const city = OHIO.cities[input.ohioCity];
          cityTax = gross * (city.rate / 100);
          cityLabel = city.label;
        }
      }
      const schoolRate = clampRate(input.ohioSchoolRate);
      const schoolTax = gross * schoolRate;

      let localTax = cityTax + schoolTax;
      let localTaxLabel = '';
      if (cityTax > 0 && schoolTax > 0) localTaxLabel = `${cityLabel} + school district tax`;
      else if (cityTax > 0) localTaxLabel = cityLabel;
      else if (schoolTax > 0) localTaxLabel = 'Ohio school district income tax';

      return {
        ...ZERO,
        stateIncomeTax,
        stateTaxLabel: 'Ohio state income tax',
        localTax,
        localTaxLabel,
        notes: [
          `Ohio withholding uses ${exemptions} exemption${exemptions > 1 ? 's' : ''} at $${OHIO.exemptionValue} each.`,
          ...(localTax > 0
            ? ['City and school district taxes are estimated on gross wages.']
            : []),
        ],
      };
    }

    case 'CO': {
      const taxable = Math.max(0, wages - COLORADO.allowance[filing]);
      const stateIncomeTax = taxFromBrackets(taxable, COLORADO.brackets);
      const famli = Math.min(gross, COLORADO.famliWageBase) * COLORADO.famliEmployeeRate;
      const leaveItems: LeaveItem[] = [
        {
          id: 'co-famli',
          label: 'Colorado FAMLI (employee share)',
          amount: famli,
          bucket: 'state',
        },
      ];
      return {
        ...ZERO,
        stateIncomeTax,
        stateTaxLabel: 'Colorado income tax',
        leaveItems,
        stateLeave: sumLeave(leaveItems),
        notes: [
          'Uses the 2027 Colorado graduated withholding schedule and the 0.43% employee FAMLI share.',
        ],
      };
    }

    case 'OR': {
      const orStd = OREGON.standardDeduction[filing];
      const fedSub = oregonFederalSubtraction(gross, filing, federalIncomeTax);
      const orBase = Math.max(0, wages - orStd - fedSub);
      const rawTax = taxFromBrackets(orBase, OREGON.brackets[filing]);
      const stateIncomeTax = Math.max(0, rawTax - OREGON.personalCredit[filing]);

      const leaveItems: LeaveItem[] = [
        {
          id: 'or-paid-leave',
          label: 'Paid Leave Oregon (employee share)',
          amount:
            Math.min(gross, OREGON.paidLeaveWageBase) * OREGON.paidLeaveEmployeeRate,
          bucket: 'state',
        },
        {
          id: 'or-transit',
          label: 'Oregon Statewide Transit Tax',
          amount: gross * OREGON.transitTaxRate,
          bucket: 'state',
        },
      ];

      let localTax = 0;
      const localLabels: string[] = [];
      const localBase = orBase; // approximation of Oregon taxable income for local add-ons
      if (input.oregonArea === 'metro' || input.oregonArea === 'both') {
        const metro = Math.max(0, localBase - OREGON.metroThreshold[filing]) * 0.01;
        localTax += metro;
        localLabels.push('Metro Supportive Housing Services tax');
      }
      if (input.oregonArea === 'multnomah' || input.oregonArea === 'both') {
        const pfa =
          Math.max(0, localBase - OREGON.pfaFirstThreshold[filing]) * OREGON.pfaRate +
          Math.max(0, localBase - OREGON.pfaSecondThreshold[filing]) * OREGON.pfaRate;
        localTax += pfa;
        localLabels.push('Multnomah County Preschool for All tax');
      }

      const notes: string[] = [
        `Oregon estimate subtracts up to $${fedSub.toLocaleString('en-US')} of federal income tax and includes the $${OREGON.personalCredit[filing]} personal credit.`,
      ];
      if (localTax > 0) {
        notes.push('Portland-area local taxes are estimated on Oregon taxable income.');
      }

      return {
        ...ZERO,
        stateIncomeTax,
        stateTaxLabel: 'Oregon income tax',
        localTax,
        localTaxLabel: localLabels.join(' + '),
        leaveItems,
        stateLeave: sumLeave(leaveItems),
        notes,
      };
    }

    case 'CA': {
      const taxable = Math.max(0, wages - CALIFORNIA.standardDeduction[filing]);
      const grossTax = taxFromBrackets(taxable, CALIFORNIA.brackets[filing]);
      const credit = CALIFORNIA.exemptionCredit[filing];
      const surtax = Math.max(0, taxable - CALIFORNIA.mentalHealthThreshold) * CALIFORNIA.mentalHealthRate;
      const stateIncomeTax = Math.max(0, grossTax - credit) + surtax;
      const leaveItems: LeaveItem[] = [
        {
          id: 'ca-sdi',
          label: 'California SDI (State Disability Insurance)',
          amount: gross * CALIFORNIA.sdiRate,
          bucket: 'state',
        },
      ];
      return {
        ...ZERO,
        stateIncomeTax,
        stateTaxLabel: 'California income tax',
        leaveItems,
        stateLeave: sumLeave(leaveItems),
        notes: [
          'Includes the 1.4% California SDI withholding on all wages (no wage cap) and the 1% Mental Health Services surtax on taxable income over $1,000,000.',
          'Head of household uses the joint rate schedule as an estimate.',
        ],
      };
    }

    case 'NJ': {
      const taxable = Math.max(0, wages - NEW_JERSEY.standardDeduction[filing]);
      const stateIncomeTax = taxFromBrackets(taxable, NEW_JERSEY.brackets[filing]);
      const leaveItems: LeaveItem[] = [
        {
          id: 'nj-tdi',
          label: 'NJ disability insurance (TDI)',
          amount: Math.min(gross, NEW_JERSEY.leaveWageBase) * NEW_JERSEY.tdiRate,
          bucket: 'state',
        },
        {
          id: 'nj-fli',
          label: 'NJ family leave insurance (FLI)',
          amount: Math.min(gross, NEW_JERSEY.leaveWageBase) * NEW_JERSEY.fliRate,
          bucket: 'state',
        },
        {
          id: 'nj-ui',
          label: 'NJ unemployment (UI)',
          amount: Math.min(gross, NEW_JERSEY.uiWageBase) * NEW_JERSEY.uiRate,
          bucket: 'state',
        },
        {
          id: 'nj-wf',
          label: 'NJ workforce fund (WF/SWF)',
          amount: Math.min(gross, NEW_JERSEY.uiWageBase) * NEW_JERSEY.wfRate,
          bucket: 'state',
        },
      ];
      return {
        ...ZERO,
        stateIncomeTax,
        stateTaxLabel: 'New Jersey income tax',
        leaveItems,
        stateLeave: sumLeave(leaveItems),
        notes: [
          'Includes 2027 New Jersey worker deductions: 0.24% TDI, 0.24% FLI (wage base $177,100), 0.3825% UI and 0.0425% WF/SWF (wage base $46,400).',
        ],
      };
    }

    case 'GA': {
      const taxable = Math.max(0, wages - GEORGIA.standardDeduction[filing]);
      return {
        ...ZERO,
        stateIncomeTax: taxable * GEORGIA.rate,
        stateTaxLabel: 'Georgia income tax',
        notes: [
          `Georgia flat rate of 4.99% after the $${GEORGIA.standardDeduction[filing].toLocaleString('en-US')} standard deduction.`,
        ],
      };
    }

    case 'AZ': {
      const taxable = Math.max(0, wages - ARIZONA.standardDeduction[filing]);
      return {
        ...ZERO,
        stateIncomeTax: taxable * ARIZONA.rate,
        stateTaxLabel: 'Arizona income tax',
        notes: [
          `Arizona flat rate of 2.5% after the $${ARIZONA.standardDeduction[filing].toLocaleString('en-US')} standard deduction.`,
        ],
      };
    }

    case 'PA': {
      const stateIncomeTax = gross * PENNSYLVANIA.rate;
      const localRate = clampRate(input.paLocalRate);
      const localTax = gross * localRate;
      return {
        ...ZERO,
        stateIncomeTax,
        stateTaxLabel: 'Pennsylvania income tax',
        localTax,
        localTaxLabel: 'Local earned income tax',
        notes: [
          'Pennsylvania has no standard deduction and generally does not reduce taxable wages for 401(k) deferrals; state and local tax are estimated on gross wages.',
        ],
      };
    }

    case 'NC': {
      const taxable = Math.max(0, wages - NORTH_CAROLINA.standardDeduction[filing]);
      return {
        ...ZERO,
        stateIncomeTax: taxable * NORTH_CAROLINA.rate,
        stateTaxLabel: 'North Carolina income tax',
        notes: [
          `North Carolina flat rate of 3.49% for 2027 after the $${NORTH_CAROLINA.standardDeduction[filing].toLocaleString('en-US')} standard deduction.`,
        ],
      };
    }

    case 'VA': {
      const taxable = Math.max(
        0,
        wages - VIRGINIA.standardDeduction[filing] - VIRGINIA.personalExemption[filing],
      );
      return {
        ...ZERO,
        stateIncomeTax: taxFromBrackets(taxable, VIRGINIA.brackets),
        stateTaxLabel: 'Virginia income tax',
        notes: [
          `Uses Virginia's 2027 standard deduction ($${VIRGINIA.standardDeduction[filing].toLocaleString('en-US')}) and $${VIRGINIA.personalExemption[filing].toLocaleString('en-US')} personal exemption before the 2%–5.75% brackets.`,
        ],
      };
    }

    case 'WA': {
      const leaveItems: LeaveItem[] = [
        {
          id: 'wa-pfml',
          label: 'Washington Paid Family & Medical Leave (employee share)',
          amount: Math.min(gross, WASHINGTON.pfmlWageBase) * WASHINGTON.pfmlEmployeeRate,
          bucket: 'state',
        },
        {
          id: 'wa-cares',
          label: 'WA Cares Fund premium',
          amount: gross * WASHINGTON.caresRate,
          bucket: 'state',
        },
      ];
      return {
        ...ZERO,
        leaveItems,
        stateLeave: sumLeave(leaveItems),
        notes: [
          'Washington has no state income tax. The estimate includes the 0.8484% employee PFML share (up to $192,300) and the 0.58% WA Cares premium; employees with an approved WA Cares exemption do not pay the 0.58%.',
        ],
      };
    }

    case 'MA': {
      const taxable = Math.max(0, wages - MASSACHUSETTS.personalExemption[filing]);
      const base = taxable * MASSACHUSETTS.rate;
      const surtax =
        Math.max(0, taxable - MASSACHUSETTS.surtaxThreshold) * MASSACHUSETTS.surtaxRate;
      const leaveItems: LeaveItem[] = [
        {
          id: 'ma-pfml',
          label: 'Massachusetts PFML (employee share)',
          amount: Math.min(gross, MASSACHUSETTS.pfmlWageBase) * MASSACHUSETTS.pfmlEmployeeRate,
          bucket: 'state',
        },
      ];
      return {
        ...ZERO,
        stateIncomeTax: base + surtax,
        stateTaxLabel: 'Massachusetts income tax',
        leaveItems,
        stateLeave: sumLeave(leaveItems),
        notes: [
          'Massachusetts taxes wages at 5% after the personal exemption, plus a 4% surtax on taxable income above $1,143,700 (2027 draft threshold). Includes the 0.46% employee PFML contribution up to $192,300.',
        ],
      };
    }

    case 'MD': {
      const exemptionAmount = MARYLAND.personalExemption * MARYLAND.exemptionCount[filing];
      const taxable = Math.max(
        0,
        wages - MARYLAND.standardDeduction[filing] - exemptionAmount,
      );
      const stateIncomeTax = taxFromBrackets(taxable, MARYLAND.brackets[filing]);
      const countyRate = clampRate(input.mdCountyRate);
      const localTax = taxable * countyRate;
      const leaveItems: LeaveItem[] = [
        {
          id: 'md-famli',
          label: 'Maryland FAMLI (employee share)',
          amount: Math.min(gross, MARYLAND.famliWageBase) * MARYLAND.famliEmployeeRate,
          bucket: 'state',
        },
      ];
      return {
        ...ZERO,
        stateIncomeTax,
        stateTaxLabel: 'Maryland income tax',
        localTax,
        localTaxLabel: 'Maryland county income tax',
        leaveItems,
        stateLeave: sumLeave(leaveItems),
        notes: [
          'Includes the $3,500 single / $7,000 joint or head-of-household standard deduction, $3,200 per personal exemption, and Maryland FAMLI employee contribution of 0.45% up to $192,300 starting January 1, 2027.',
          `County tax estimated at ${(countyRate * 100).toFixed(2)}% of Maryland taxable income.`,
        ],
      };
    }

    default:
      return ZERO;
  }
}

/**
 * Deduction for federal income tax withheld in Oregon's 2027 withholding
 * formula — up to $9,000, phased down at higher wages.
 */
export function oregonFederalSubtraction(
  grossAnnual: number,
  filing: FilingStatus,
  federalIncomeTax: number,
): number {
  const isJoint = filing === 'mfj';
  const start = isJoint ? 250000 : 125000;
  const step = isJoint ? 10000 : 5000;
  let allowed: number;
  if (grossAnnual < start) {
    allowed = OREGON.federalSubtractionCap;
  } else {
    // $9,000 -> $7,200 -> $5,400 -> $3,600 -> $1,800 -> $0
    const index = Math.min(5, Math.floor((grossAnnual - start) / step) + 1);
    allowed = Math.max(0, OREGON.federalSubtractionCap - index * 1800);
  }
  return Math.min(Math.max(0, federalIncomeTax), allowed);
}
