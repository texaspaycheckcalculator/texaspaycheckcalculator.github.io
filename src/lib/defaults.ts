import type { CalculatorInput, StateKey } from './tax/types';

/** Sensible starting values for every calculator page. */
export function createDefaultInput(state: StateKey = 'TX'): CalculatorInput {
  return {
    payMode: 'salary',
    annualSalary: 60000,
    hourlyRate: 25,
    hoursPerWeek: 40,
    overtimeHours: 0,
    doubleTimeHours: 0,
    state,
    payFrequency: 'biweekly',
    filingStatus: 'single',
    k401Percent: 0,
    healthPerPaycheck: 0,
    hsaFsaPerPaycheck: 0,
    otherPostTaxPerPaycheck: 0,
    w4Step2: false,
    w4Credits: 0,
    w4OtherIncome: 0,
    w4Deductions: 0,
    w4ExtraPerPaycheck: 0,
    nyResidency: 'nyc',
    nyPfl: true,
    nyDisability: true,
    ohioCity: 'none',
    ohioCityRate: 2.5,
    ohioSchoolRate: 0,
    michiganCity: 'none',
    michiganCityRate: 1,
    oregonArea: 'none',
    paLocalRate: 1,
    mdCountyRate: 3,
    indianaCountyRate: 0,
    kentuckyLocalRate: 0,
    alabamaLocalRate: 0,
  };
}
