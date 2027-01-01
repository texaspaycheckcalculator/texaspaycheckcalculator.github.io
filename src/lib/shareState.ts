import {
  OHIO_CITY_OPTIONS,
  MICHIGAN_CITY_OPTIONS,
  OREGON_AREA_OPTIONS,
  NY_RESIDENCY_OPTIONS,
  STATE_OPTIONS,
  FILING_STATUS_LABELS,
  PERIODS_PER_YEAR,
} from './tax/rates2027';
import type {
  CalculatorInput,
  FilingStatus,
  MichiganCity,
  NyResidency,
  OhioCity,
  OregonArea,
  PayFrequency,
  StateKey,
} from './tax/types';

const STATE_VALUES = STATE_OPTIONS.map((o) => o.value) as string[];
const FILING_VALUES = Object.keys(FILING_STATUS_LABELS) as FilingStatus[];
const FREQ_VALUES = Object.keys(PERIODS_PER_YEAR) as PayFrequency[];
const NY_VALUES = NY_RESIDENCY_OPTIONS.map((o) => o.value) as string[];
const OH_VALUES = OHIO_CITY_OPTIONS.map((o) => o.value) as string[];
const MI_VALUES = MICHIGAN_CITY_OPTIONS.map((o) => o.value) as string[];
const OR_VALUES = OREGON_AREA_OPTIONS.map((o) => o.value) as string[];

function encodeBase64Url(text: string): string {
  const bytes = new TextEncoder().encode(text);
  let binary = '';
  bytes.forEach((byte) => {
    binary += String.fromCharCode(byte);
  });
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}

function decodeBase64Url(encoded: string): string {
  const padded = encoded.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((encoded.length + 3) % 4);
  const binary = atob(padded);
  const bytes = Uint8Array.from(binary, (char) => char.charCodeAt(0));
  return new TextDecoder().decode(bytes);
}

export function encodeShareState(input: CalculatorInput): string {
  return encodeBase64Url(JSON.stringify(input));
}

export function decodeShareState(token: string | null, fallback: CalculatorInput): CalculatorInput {
  if (!token) return fallback;
  try {
    const raw = JSON.parse(decodeBase64Url(token)) as Record<string, unknown>;
    if (!raw || typeof raw !== 'object') return fallback;
    return normalizeInput(raw, fallback);
  } catch {
    return fallback;
  }
}

function pick<T extends string>(value: unknown, allowed: string[], fallback: T): T {
  return typeof value === 'string' && allowed.includes(value) ? (value as T) : fallback;
}

function num(value: unknown, fallback: number, min: number, max: number): number {
  const n = typeof value === 'number' ? value : typeof value === 'string' ? Number(value) : NaN;
  if (!Number.isFinite(n)) return fallback;
  return Math.min(max, Math.max(min, n));
}

function bool(value: unknown, fallback: boolean): boolean {
  return typeof value === 'boolean' ? value : fallback;
}

/** Validate a decoded share payload and merge it over page defaults. */
export function normalizeInput(raw: Record<string, unknown>, fallback: CalculatorInput): CalculatorInput {
  return {
    payMode: pick(raw.payMode, ['salary', 'hourly'], fallback.payMode),
    annualSalary: num(raw.annualSalary, fallback.annualSalary, 0, 10000000),
    hourlyRate: num(raw.hourlyRate, fallback.hourlyRate, 0, 10000),
    hoursPerWeek: num(raw.hoursPerWeek, fallback.hoursPerWeek, 0, 168),
    overtimeHours: num(raw.overtimeHours, fallback.overtimeHours, 0, 168),
    doubleTimeHours: num(raw.doubleTimeHours, fallback.doubleTimeHours, 0, 168),
    state: pick<StateKey>(raw.state, STATE_VALUES, fallback.state),
    payFrequency: pick<PayFrequency>(raw.payFrequency, FREQ_VALUES, fallback.payFrequency),
    filingStatus: pick<FilingStatus>(raw.filingStatus, FILING_VALUES, fallback.filingStatus),
    k401Percent: num(raw.k401Percent, fallback.k401Percent, 0, 100),
    healthPerPaycheck: num(raw.healthPerPaycheck, fallback.healthPerPaycheck, 0, 100000),
    hsaFsaPerPaycheck: num(raw.hsaFsaPerPaycheck, fallback.hsaFsaPerPaycheck, 0, 100000),
    otherPostTaxPerPaycheck: num(raw.otherPostTaxPerPaycheck, fallback.otherPostTaxPerPaycheck, 0, 100000),
    w4Step2: bool(raw.w4Step2, fallback.w4Step2),
    w4Credits: num(raw.w4Credits, fallback.w4Credits, 0, 1000000),
    w4OtherIncome: num(raw.w4OtherIncome, fallback.w4OtherIncome, 0, 10000000),
    w4Deductions: num(raw.w4Deductions, fallback.w4Deductions, 0, 10000000),
    w4ExtraPerPaycheck: num(raw.w4ExtraPerPaycheck, fallback.w4ExtraPerPaycheck, 0, 100000),
    nyResidency: pick<NyResidency>(raw.nyResidency, NY_VALUES, fallback.nyResidency),
    nyPfl: bool(raw.nyPfl, fallback.nyPfl),
    nyDisability: bool(raw.nyDisability, fallback.nyDisability),
    ohioCity: pick<OhioCity>(raw.ohioCity, OH_VALUES, fallback.ohioCity),
    ohioCityRate: num(raw.ohioCityRate, fallback.ohioCityRate, 0, 20),
    ohioSchoolRate: num(raw.ohioSchoolRate, fallback.ohioSchoolRate, 0, 20),
    michiganCity: pick<MichiganCity>(raw.michiganCity, MI_VALUES, fallback.michiganCity),
    michiganCityRate: num(raw.michiganCityRate, fallback.michiganCityRate, 0, 20),
    oregonArea: pick<OregonArea>(raw.oregonArea, OR_VALUES, fallback.oregonArea),
    paLocalRate: num(raw.paLocalRate, fallback.paLocalRate, 0, 20),
    mdCountyRate: num(raw.mdCountyRate, fallback.mdCountyRate, 0, 20),
    indianaCountyRate: num(raw.indianaCountyRate, fallback.indianaCountyRate, 0, 3),
    kentuckyLocalRate: num(raw.kentuckyLocalRate, fallback.kentuckyLocalRate, 0, 6),
    alabamaLocalRate: num(raw.alabamaLocalRate, fallback.alabamaLocalRate, 0, 6),
    delawareLocalRate: num(raw.delawareLocalRate, fallback.delawareLocalRate, 0, 6),
    missouriLocalRate: num(raw.missouriLocalRate, fallback.missouriLocalRate, 0, 6),
  };
}
