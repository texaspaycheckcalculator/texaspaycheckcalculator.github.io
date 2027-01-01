import { taxFromBrackets } from './federal';
import {
  ALABAMA,
  ARIZONA,
  CALIFORNIA,
  COLORADO,
  CONNECTICUT,
  GEORGIA,
  ILLINOIS,
  INDIANA,
  IOWA,
  KANSAS,
  KENTUCKY,
  LOUISIANA,
  MARYLAND,
  MASSACHUSETTS,
  MICHIGAN,
  NEW_JERSEY,
  NEW_YORK,
  NORTH_CAROLINA,
  OHIO,
  OKLAHOMA,
  OREGON,
  PENNSYLVANIA,
  SOUTH_CAROLINA,
  UTAH,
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

/** Connecticut tax recapture (TPG-211 Table D) on annualized salary. */
function ctRecapture(filing: FilingStatus, salary: number): number {
  if (filing === 'mfj') {
    // Code C
    if (salary <= 210000) return 0;
    if (salary <= 300000) return 50 * Math.ceil((salary - 210000) / 10000);
    if (salary <= 400000) return 500;
    if (salary <= 690000) return 500 + 180 * Math.ceil((salary - 400000) / 10000);
    if (salary <= 1000000) return 5900;
    if (salary <= 1080000) return 5900 + 100 * Math.ceil((salary - 1000000) / 10000);
    return 6800;
  }
  if (filing === 'hoh') {
    // Code B
    if (salary <= 168000) return 0;
    if (salary <= 240000) return 40 * Math.ceil((salary - 168000) / 8000);
    if (salary <= 320000) return 400;
    if (salary <= 552000) return 400 + 140 * Math.ceil((salary - 320000) / 8000);
    if (salary <= 800000) return 4600;
    if (salary <= 864000) return 4600 + 80 * Math.ceil((salary - 800000) / 8000);
    return 5320;
  }
  // Codes A, D or F: single and married filing separately
  if (salary <= 105000) return 0;
  if (salary <= 150000) return 25 * Math.ceil((salary - 105000) / 5000);
  if (salary <= 200000) return 250;
  if (salary <= 345000) return 250 + 90 * Math.ceil((salary - 200000) / 5000);
  if (salary <= 500000) return 2950;
  if (salary <= 540000) return 2950 + 50 * Math.ceil((salary - 500000) / 5000);
  return 3400;
}

/** Connecticut personal tax credit (TPG-211 Table E) as a decimal. */
function ctCreditRate(filing: FilingStatus, salary: number): number {
  const thresholds = CONNECTICUT.creditThresholds[filing];
  for (let i = 0; i < thresholds.length; i += 1) {
    if (salary <= thresholds[i]) return CONNECTICUT.creditPercents[i] / 100;
  }
  return 0;
}

/** Alabama sliding standard deduction for withholding, by annual gross income. */
function alabamaStandardDeduction(filing: FilingStatus, gross: number): number {
  const g = Math.max(0, gross);
  if (filing === 'mfs') {
    if (g <= 12999) return 4250;
    if (g >= 17750) return 2500;
    return Math.max(2500, 4250 - 88 * Math.ceil((g - 12999) / 250));
  }
  if (filing === 'mfj') {
    if (g <= 25999) return 8500;
    if (g >= 35500) return 5000;
    return Math.max(5000, 8500 - 175 * Math.ceil((g - 25999) / 500));
  }
  if (filing === 'hoh') {
    if (g <= 25999) return 5200;
    if (g >= 35500) return 2500;
    return Math.max(2500, 5200 - 135 * Math.ceil((g - 25999) / 500));
  }
  if (g <= 25999) return 3000;
  if (g >= 35500) return 2500;
  return Math.max(2500, 3000 - 25 * Math.ceil((g - 25999) / 500));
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
    case 'NV':
    case 'TN':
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

    case 'CT': {
      // TPG-211 withholding: annualized wages after pre-tax deductions.
      const maxExemption = CONNECTICUT.exemptionMax[filing];
      const phaseStart = CONNECTICUT.exemptionPhaseStart[filing];
      const exemption =
        wages <= phaseStart
          ? maxExemption
          : Math.max(0, maxExemption - 1000 * Math.ceil((wages - phaseStart) / 1000));
      const taxable = Math.max(0, wages - exemption);
      const initial = taxFromBrackets(taxable, CONNECTICUT.brackets[filing]);
      const phase = CONNECTICUT.phaseOut[filing];
      const phaseOut =
        wages <= phase.start
          ? 0
          : Math.min(phase.max, Math.ceil((wages - phase.start) / phase.step) * phase.increment);
      const recapture = ctRecapture(filing, wages);
      const credit = ctCreditRate(filing, wages);
      const stateIncomeTax = Math.max(0, (initial + phaseOut + recapture) * (1 - credit));
      const leaveItems: LeaveItem[] = [
        {
          id: 'ct-paid-leave',
          label: 'Connecticut Paid Leave (employee)',
          amount: Math.min(gross, CONNECTICUT.paidLeaveWageBase) * CONNECTICUT.paidLeaveRate,
          bucket: 'state',
        },
      ];
      return {
        ...ZERO,
        stateIncomeTax,
        stateTaxLabel: 'Connecticut income tax',
        leaveItems,
        stateLeave: sumLeave(leaveItems),
        notes: [
          'Connecticut 2027 withholding follows TPG-211: code F for single, code C for married filing jointly (one earner), code B for head of household and code A for married filing separately, including the personal exemption phase-out, 2% phase-out add-back, recapture and personal credit. Married filing jointly assumes a spouse without earned income; if both spouses work, code A applies.',
          'Includes the 0.5% Connecticut Paid Leave employee contribution on wages up to $192,300.',
        ],
      };
    }

    case 'UT': {
      const allowance = Math.max(
        0,
        UTAH.baseAllowance[filing] -
          UTAH.phaseRate * Math.max(0, wages - UTAH.phaseStart[filing]),
      );
      const stateIncomeTax = Math.max(0, wages * UTAH.rate - allowance);
      return {
        ...ZERO,
        stateIncomeTax,
        stateTaxLabel: 'Utah income tax',
        notes: [
          'Utah 2027 withholding is a flat 4.45% rate minus a phase-out allowance ($485 single / $970 married, reduced by 1.3% of wages above $9,348 / $18,696). Head of household and married filing separately use the single allowance for withholding.',
        ],
      };
    }

    case 'IA': {
      const taxable = Math.max(0, wages - IOWA.withholdingDeduction[filing]);
      return {
        ...ZERO,
        stateIncomeTax: taxable * IOWA.rate,
        stateTaxLabel: 'Iowa income tax',
        notes: [
          'Iowa 2027 withholding is a 3.8% flat rate after a $13,400 annual deduction ($20,125 head of household; $26,800 married filing jointly with a spouse who has no earned income). Additional IA W-4 allowances are not included.',
        ],
      };
    }

    case 'KY': {
      const taxable = Math.max(0, wages - KENTUCKY.standardDeduction);
      const localRate = clampRate(input.kentuckyLocalRate);
      const localTax = gross * localRate;
      return {
        ...ZERO,
        stateIncomeTax: taxable * KENTUCKY.rate,
        stateTaxLabel: 'Kentucky income tax',
        localTax,
        localTaxLabel: 'Kentucky local occupational tax',
        notes: [
          'Kentucky 2027 withholding is a 3.5% flat rate after the $3,470 standard deduction.',
          localRate > 0
            ? `Local occupational tax is estimated at ${(localRate * 100).toFixed(2)}% of gross wages.`
            : 'Local occupational license taxes (for example, Louisville and Lexington) are separate; enter your local rate to include one.',
        ],
      };
    }

    case 'LA': {
      const taxable = Math.max(0, wages - LOUISIANA.standardDeduction[filing]);
      return {
        ...ZERO,
        stateIncomeTax: taxable * LOUISIANA.withholdingRate,
        stateTaxLabel: 'Louisiana income tax',
        notes: [
          'Louisiana 2027 withholding uses 3.09% after the standard deduction claimed on Form L-4 ($13,313 single or married filing separately; $26,626 married filing jointly, head of household or qualifying surviving spouse). The state income tax rate itself is 3%; 3.09% is the withholding formula rate.',
        ],
      };
    }

    case 'IN': {
      const exemptions = INDIANA.exemptionCount[filing];
      const taxable = Math.max(0, wages - INDIANA.personalExemption * exemptions);
      const stateIncomeTax = taxable * INDIANA.rate;
      const countyRate = Math.min(0.03, clampRate(input.indianaCountyRate));
      const localTax = taxable * countyRate;
      const notes = [
        `Indiana's 2027 state rate is 2.9% after ${exemptions} personal exemption${exemptions > 1 ? 's' : ''} at $1,000 each. Dependent exemptions are not included.`,
        countyRate > 0
          ? `County income tax is estimated at ${(countyRate * 100).toFixed(2)}% on the same taxable wages.`
          : 'No county income tax is included — enter your Indiana county rate (0.5%–3%) for a closer estimate.',
      ];
      return {
        ...ZERO,
        stateIncomeTax,
        stateTaxLabel: 'Indiana income tax',
        localTax,
        localTaxLabel: 'Indiana county income tax',
        notes,
      };
    }

    case 'OK': {
      const taxable = Math.max(
        0,
        wages -
          OKLAHOMA.standardDeduction[filing] -
          OKLAHOMA.personalExemption * OKLAHOMA.exemptionCount[filing],
      );
      return {
        ...ZERO,
        stateIncomeTax: taxFromBrackets(taxable, OKLAHOMA.brackets[filing]),
        stateTaxLabel: 'Oklahoma income tax',
        notes: [
          'Oklahoma 2027 brackets are 0%, 2.5%, 3.5% and 4.5%, applied after the standard deduction ($6,350 single / $12,700 joint / $9,350 head of household) and $1,000 per personal exemption.',
        ],
      };
    }

    case 'SC': {
      const allowances = SOUTH_CAROLINA.defaultAllowances[filing];
      // SCIAD applies when at least one allowance is claimed (our default always does).
      const sciad = Math.min(SOUTH_CAROLINA.sciadMax, wages * SOUTH_CAROLINA.sciadRate);
      const taxable = Math.max(0, wages - sciad - allowances * SOUTH_CAROLINA.allowance);
      const stateIncomeTax =
        taxable < SOUTH_CAROLINA.bracketThreshold
          ? taxable * SOUTH_CAROLINA.lowRate
          : taxable * SOUTH_CAROLINA.highRate - SOUTH_CAROLINA.highRateOffset;
      return {
        ...ZERO,
        stateIncomeTax,
        stateTaxLabel: 'South Carolina income tax',
        notes: [
          `South Carolina 2027 withholding uses 1.99% below $19,000 of taxable wages and 5.21% minus $611.80 above, after $2,250 per allowance and a SCIAD of 10% of wages capped at $3,750. Assumes ${allowances} allowance${allowances > 1 ? 's' : ''} on Form SC W-4.`,
        ],
      };
    }

    case 'AL': {
      const standardDeduction = alabamaStandardDeduction(filing, wages);
      const federalTax = Math.max(0, Math.min(federalIncomeTax, wages));
      const taxable = Math.max(
        0,
        wages - standardDeduction - federalTax - ALABAMA.personalExemption[filing],
      );
      const localRate = clampRate(input.alabamaLocalRate);
      const localTax = gross * localRate;
      return {
        ...ZERO,
        stateIncomeTax: taxFromBrackets(taxable, ALABAMA.brackets[filing]),
        stateTaxLabel: 'Alabama income tax',
        localTax,
        localTaxLabel: 'Alabama local occupational tax',
        notes: [
          'Alabama 2027 withholding subtracts the federal income tax withheld, a sliding standard deduction and a personal exemption ($1,500 single or married filing separately; $3,000 married filing jointly or head of household) before applying 2%, 4% and 5% brackets. Dependent exemptions are not included.',
          localRate > 0
            ? `Local occupational tax is estimated at ${(localRate * 100).toFixed(2)}% of gross wages.`
            : 'No local occupational tax is included — some Alabama cities levy one; enter your city’s rate if it applies.',
        ],
      };
    }

    case 'KS': {
      const taxable = Math.max(
        0,
        wages - KANSAS.standardDeduction[filing] - KANSAS.personalExemption[filing],
      );
      return {
        ...ZERO,
        stateIncomeTax: taxFromBrackets(taxable, KANSAS.brackets[filing]),
        stateTaxLabel: 'Kansas income tax',
        notes: [
          'Kansas applies 5.2% up to $23,000 of taxable income ($46,000 married filing jointly) and 5.58% above, after the standard deduction and personal exemption ($9,160 single or married filing separately, $18,320 joint, plus $2,320 extra for head of household). Dependent exemptions are not included.',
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
