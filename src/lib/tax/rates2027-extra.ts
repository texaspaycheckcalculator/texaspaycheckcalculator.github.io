import type { FilingStatus } from './types';

export interface ExtraBracket {
  min: number;
  max: number;
  base: number;
  rate: number;
  over: number;
}

function build(rows: [number, number, number][]): ExtraBracket[] {
  let base = 0;
  return rows.map(([min, max, rate], i) => {
    if (i > 0) {
      const [prevMin, prevMax, prevRate] = rows[i - 1];
      base += (prevMax - prevMin) * prevRate;
    }
    return { min, max, base, rate, over: min };
  });
}

function scale(rows: [number, number, number][], factor: number): ExtraBracket[] {
  return build(
    rows.map(([min, max, rate]) => [
      Math.round(min * factor),
      max === Infinity ? Infinity : Math.round(max * factor),
      rate,
    ]),
  );
}

/* Arkansas 2027 (AR DFA; top rate cut to 3.7% for tax years beginning 2026+) */
export const ARKANSAS = {
  standardDeduction: { single: 2470, mfs: 2470, hoh: 2470, mfj: 4940 } as Record<FilingStatus, number>,
  brackets: build([
    [0, 5600, 0],
    [5600, 11200, 0.02],
    [11200, 16000, 0.03],
    [16000, 26400, 0.034],
    [26400, Infinity, 0.037],
  ]),
  credit: { single: 29, mfs: 29, hoh: 29, mfj: 58 } as Record<FilingStatus, number>,
} as const;

/* Delaware 2027 (rates unchanged since 2014; standard deduction and credit per exemption) */
export const DELAWARE = {
  standardDeduction: { single: 3250, mfs: 3250, hoh: 3250, mfj: 6500 } as Record<FilingStatus, number>,
  brackets: build([
    [0, 2000, 0],
    [2000, 5000, 0.022],
    [5000, 10000, 0.039],
    [10000, 20000, 0.048],
    [20000, 25000, 0.052],
    [25000, 60000, 0.0555],
    [60000, Infinity, 0.066],
  ]),
  creditPerExemption: 110,
  exemptionCount: { single: 1, mfs: 1, hoh: 1, mfj: 2 } as Record<FilingStatus, number>,
  paidLeaveRate: 0.004,
  paidLeaveWageBase: 192300,
} as const;

/* Washington, D.C. 2027 (rates unchanged since 2022; federal-aligned standard deduction) */
export const DISTRICT_OF_COLUMBIA = {
  standardDeduction: { single: 16600, mfs: 16600, hoh: 24925, mfj: 33200 } as Record<FilingStatus, number>,
  brackets: build([
    [0, 10000, 0.04],
    [10000, 40000, 0.06],
    [40000, 60000, 0.065],
    [60000, 250000, 0.085],
    [250000, 500000, 0.0925],
    [500000, 1000000, 0.0975],
    [1000000, Infinity, 0.1075],
  ]),
} as const;

/* Hawaii 2027 (Act 24 of 2026; single table, joint = 2x, HOH = 1.5x) */
const HI_SINGLE_ROWS: [number, number, number][] = [
  [0, 14400, 0.014],
  [14400, 19200, 0.025],
  [19200, 24000, 0.05],
  [24000, 36000, 0.064],
  [36000, 48000, 0.068],
  [48000, 125000, 0.072],
  [125000, 175000, 0.076],
  [175000, 225000, 0.0825],
  [225000, 275000, 0.09],
  [275000, 325000, 0.1],
  [325000, 500000, 0.11],
  [500000, Infinity, 0.13],
];

export const HAWAII = {
  standardDeduction: { single: 8000, mfs: 8000, hoh: 12000, mfj: 16000 } as Record<FilingStatus, number>,
  personalExemption: 1144,
  exemptionCount: { single: 1, mfs: 1, hoh: 1, mfj: 2 } as Record<FilingStatus, number>,
  brackets: {
    single: build(HI_SINGLE_ROWS),
    mfs: build(HI_SINGLE_ROWS),
    hoh: scale(HI_SINGLE_ROWS, 1.5),
    mfj: scale(HI_SINGLE_ROWS, 2),
  } as Record<FilingStatus, ExtraBracket[]>,
  tdiRate: 0.005,
  tdiAnnualMax: 406.64,
} as const;

/* Idaho 2027 (flat 5.3% above zero bracket; federal standard deduction flows through) */
export const IDAHO = {
  standardDeduction: { single: 16600, mfs: 16600, hoh: 24925, mfj: 33200 } as Record<FilingStatus, number>,
  zeroBracket: { single: 4811, mfs: 4811, hoh: 4811, mfj: 9622 } as Record<FilingStatus, number>,
  rate: 0.053,
} as const;

/* Maine 2027 (standard deduction = federal; 2% surcharge above ~$1.03M/$1.545M) */
const ME_SINGLE_ROWS: [number, number, number][] = [
  [0, 28250, 0.058],
  [28250, 66850, 0.0675],
  [66850, 1030400, 0.0715],
  [1030400, Infinity, 0.0915],
];
const ME_HOH_ROWS: [number, number, number][] = [
  [0, 42350, 0.058],
  [42350, 100300, 0.0675],
  [100300, 1545600, 0.0715],
  [1545600, Infinity, 0.0915],
];
const ME_MFJ_ROWS: [number, number, number][] = [
  [0, 56500, 0.058],
  [56500, 133700, 0.0675],
  [133700, 1545600, 0.0715],
  [1545600, Infinity, 0.0915],
];

export const MAINE = {
  standardDeduction: { single: 16600, mfs: 16600, hoh: 24925, mfj: 33200 } as Record<FilingStatus, number>,
  personalExemption: 5450,
  exemptionCount: { single: 1, mfs: 1, hoh: 1, mfj: 2 } as Record<FilingStatus, number>,
  brackets: {
    single: build(ME_SINGLE_ROWS),
    mfs: build(ME_SINGLE_ROWS),
    hoh: build(ME_HOH_ROWS),
    mfj: build(ME_MFJ_ROWS),
  } as Record<FilingStatus, ExtraBracket[]>,
  pfmlEmployeeRate: 0.005,
  pfmlWageBase: 192300,
} as const;

/* Minnesota 2027 (official inflation-adjusted amounts; HOH uses single schedule as estimate) */
const MN_SINGLE = build([
  [0, 34390, 0.0535],
  [34390, 112980, 0.068],
  [112980, 209740, 0.0785],
  [209740, Infinity, 0.0985],
]);
const MN_MFJ = build([
  [0, 50280, 0.0535],
  [50280, 199750, 0.068],
  [199750, 348890, 0.0785],
  [348890, Infinity, 0.0985],
]);

export const MINNESOTA = {
  standardDeduction: { single: 15800, mfs: 15800, hoh: 23750, mfj: 31600 } as Record<FilingStatus, number>,
  brackets: { single: MN_SINGLE, mfs: MN_SINGLE, hoh: MN_SINGLE, mfj: MN_MFJ } as Record<
    FilingStatus,
    ExtraBracket[]
  >,
  paidLeaveRate: 0.0044,
  paidLeaveWageBase: 192300,
} as const;

/* Mississippi 2027 (3.75% above $10,000 taxable; standard deduction + personal exemption) */
export const MISSISSIPPI = {
  standardDeduction: { single: 2300, mfs: 2300, hoh: 2300, mfj: 4600 } as Record<FilingStatus, number>,
  personalExemption: 6000,
  exemptionCount: { single: 1, mfs: 1, hoh: 1, mfj: 2 } as Record<FilingStatus, number>,
  zeroBracket: 10000,
  rate: 0.0375,
} as const;

/* Missouri 2027 (federal standard deduction + deduction for a share of federal income tax) */
const MO_ROWS: [number, number, number][] = [
  [0, 1348, 0],
  [1348, 2696, 0.02],
  [2696, 4044, 0.025],
  [4044, 5392, 0.03],
  [5392, 6740, 0.035],
  [6740, 8088, 0.04],
  [8088, 9436, 0.045],
  [9436, Infinity, 0.047],
];

export const MISSOURI = {
  standardDeduction: { single: 16600, mfs: 16600, hoh: 24925, mfj: 33200 } as Record<FilingStatus, number>,
  brackets: build(MO_ROWS),
} as const;

/* Montana 2027 (HB 337: 4.7% / 5.4% with HOH and joint brackets) */
export const MONTANA = {
  standardDeduction: { single: 16600, mfs: 16600, hoh: 24925, mfj: 33200 } as Record<FilingStatus, number>,
  brackets: {
    single: build([
      [0, 65000, 0.047],
      [65000, Infinity, 0.054],
    ]),
    mfs: build([
      [0, 65000, 0.047],
      [65000, Infinity, 0.054],
    ]),
    hoh: build([
      [0, 97500, 0.047],
      [97500, Infinity, 0.054],
    ]),
    mfj: build([
      [0, 130000, 0.047],
      [130000, Infinity, 0.054],
    ]),
  } as Record<FilingStatus, ExtraBracket[]>,
} as const;

/* Nebraska 2027 (top rate falls to 3.99%; 2027 standard deduction and credit) */
export const NEBRASKA = {
  standardDeduction: { single: 9100, mfs: 9100, hoh: 13400, mfj: 18200 } as Record<FilingStatus, number>,
  brackets: {
    single: build([
      [0, 4270, 0.0246],
      [4270, 25570, 0.0351],
      [25570, Infinity, 0.0399],
    ]),
    mfs: build([
      [0, 4270, 0.0246],
      [4270, 25570, 0.0351],
      [25570, Infinity, 0.0399],
    ]),
    hoh: build([
      [0, 7960, 0.0246],
      [7960, 40910, 0.0351],
      [40910, Infinity, 0.0399],
    ]),
    mfj: build([
      [0, 8520, 0.0246],
      [8520, 51150, 0.0351],
      [51150, Infinity, 0.0399],
    ]),
  } as Record<FilingStatus, ExtraBracket[]>,
  creditPerExemption: 181,
  exemptionCount: { single: 1, mfs: 1, hoh: 1, mfj: 2 } as Record<FilingStatus, number>,
} as const;

/* New Mexico 2027 (six brackets; joint and HOH share wider schedule) */
const NM_SINGLE = build([
  [0, 5500, 0.015],
  [5500, 16500, 0.032],
  [16500, 33500, 0.043],
  [33500, 66500, 0.047],
  [66500, 210000, 0.049],
  [210000, Infinity, 0.059],
]);
const NM_WIDE = build([
  [0, 8000, 0.015],
  [8000, 25000, 0.032],
  [25000, 50000, 0.043],
  [50000, 100000, 0.047],
  [100000, 315000, 0.049],
  [315000, Infinity, 0.059],
]);

export const NEW_MEXICO = {
  standardDeduction: { single: 16600, mfs: 16600, hoh: 24925, mfj: 33200 } as Record<FilingStatus, number>,
  brackets: { single: NM_SINGLE, mfs: NM_SINGLE, hoh: NM_WIDE, mfj: NM_WIDE } as Record<
    FilingStatus,
    ExtraBracket[]
  >,
} as const;

/* North Dakota 2027 (0% band then 1.95% / 2.5%; federal standard deduction flows through) */
export const NORTH_DAKOTA = {
  standardDeduction: { single: 16600, mfs: 16600, hoh: 24925, mfj: 33200 } as Record<FilingStatus, number>,
  brackets: {
    single: build([
      [0, 49575, 0],
      [49575, 250400, 0.0195],
      [250400, Infinity, 0.025],
    ]),
    mfs: build([
      [0, 49575, 0],
      [49575, 250400, 0.0195],
      [250400, Infinity, 0.025],
    ]),
    hoh: build([
      [0, 49575, 0],
      [49575, 250400, 0.0195],
      [250400, Infinity, 0.025],
    ]),
    mfj: build([
      [0, 82800, 0],
      [82800, 304850, 0.0195],
      [304850, Infinity, 0.025],
    ]),
  } as Record<FilingStatus, ExtraBracket[]>,
} as const;

/* Rhode Island 2027 (2027 indexed brackets, deduction, exemption and TDI) */
const RI_ROWS: [number, number, number][] = [
  [0, 84700, 0.0375],
  [84700, 192550, 0.0475],
  [192550, 1000000, 0.0599],
  [1000000, Infinity, 0.0699],
];

export const RHODE_ISLAND = {
  standardDeduction: { single: 11550, mfs: 11550, hoh: 17350, mfj: 23150 } as Record<FilingStatus, number>,
  personalExemption: 5400,
  exemptionCount: { single: 1, mfs: 1, hoh: 1, mfj: 2 } as Record<FilingStatus, number>,
  brackets: build(RI_ROWS),
  tdiRate: 0.011,
  tdiWageBase: 100000,
} as const;

/* Vermont 2027 (four brackets; joint schedule wider) */
export const VERMONT = {
  standardDeduction: { single: 7650, mfs: 7650, hoh: 7650, mfj: 15300 } as Record<FilingStatus, number>,
  personalExemption: 5400,
  exemptionCount: { single: 1, mfs: 1, hoh: 1, mfj: 2 } as Record<FilingStatus, number>,
  brackets: {
    single: build([
      [0, 52400, 0.0335],
      [52400, 126800, 0.066],
      [126800, 264700, 0.076],
      [264700, Infinity, 0.0875],
    ]),
    mfs: build([
      [0, 52400, 0.0335],
      [52400, 126800, 0.066],
      [126800, 264700, 0.076],
      [264700, Infinity, 0.0875],
    ]),
    hoh: build([
      [0, 52400, 0.0335],
      [52400, 126800, 0.066],
      [126800, 264700, 0.076],
      [264700, Infinity, 0.0875],
    ]),
    mfj: build([
      [0, 87450, 0.0335],
      [87450, 211400, 0.066],
      [211400, 322200, 0.076],
      [322200, Infinity, 0.0875],
    ]),
  } as Record<FilingStatus, ExtraBracket[]>,
} as const;

/* West Virginia 2027 (S.B. 392 rates; no standard deduction, $2,000 personal exemption) */
export const WEST_VIRGINIA = {
  personalExemption: 2000,
  exemptionCount: { single: 1, mfs: 1, hoh: 1, mfj: 2 } as Record<FilingStatus, number>,
  brackets: build([
    [0, 10000, 0.0211],
    [10000, 25000, 0.0281],
    [25000, 40000, 0.0316],
    [40000, 60000, 0.0422],
    [60000, Infinity, 0.0458],
  ]),
} as const;

/* Wisconsin 2027 (rates and phase-out standard deduction; HOH uses single schedule) */
export const WISCONSIN = {
  standardDeductionMax: { single: 13960, mfs: 13960, hoh: 18030, mfj: 25840 } as Record<FilingStatus, number>,
  phaseStart: { single: 20119, mfs: 20119, hoh: 20119, mfj: 29039 } as Record<FilingStatus, number>,
  phaseRate: { single: 0.12, mfs: 0.12, hoh: 0.12, mfj: 0.1978 } as Record<FilingStatus, number>,
  personalExemption: 700,
  exemptionCount: { single: 1, mfs: 1, hoh: 1, mfj: 2 } as Record<FilingStatus, number>,
  brackets: {
    single: build([
      [0, 15110, 0.035],
      [15110, 51950, 0.044],
      [51950, 332720, 0.053],
      [332720, Infinity, 0.0765],
    ]),
    mfs: build([
      [0, 15110, 0.035],
      [15110, 51950, 0.044],
      [51950, 332720, 0.053],
      [332720, Infinity, 0.0765],
    ]),
    hoh: build([
      [0, 15110, 0.035],
      [15110, 51950, 0.044],
      [51950, 332720, 0.053],
      [332720, Infinity, 0.0765],
    ]),
    mfj: build([
      [0, 20150, 0.035],
      [20150, 69260, 0.044],
      [69260, 443630, 0.053],
      [443630, Infinity, 0.0765],
    ]),
  } as Record<FilingStatus, ExtraBracket[]>,
} as const;
