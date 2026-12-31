import { taxFromBrackets } from './federal';
import {
  COLORADO,
  ILLINOIS,
  MICHIGAN,
  NEW_YORK,
  OHIO,
  OREGON,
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
