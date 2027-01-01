export interface SalarySpec {
  param: string;
  esParam: string;
  mode: 'salary' | 'hourly';
  annualSalary: number;
  hourlyRate?: number;
  label: string;
  labelEs: string;
  ogSlug: string;
}

export const SALARY_SPECS: SalarySpec[] = [
  { param: '50000', esParam: '50000', mode: 'salary', annualSalary: 50000, label: '$50,000', labelEs: '$50,000', ogSlug: 'after-taxes-50000' },
  { param: '60000', esParam: '60000', mode: 'salary', annualSalary: 60000, label: '$60,000', labelEs: '$60,000', ogSlug: 'after-taxes-60000' },
  { param: '75000', esParam: '75000', mode: 'salary', annualSalary: 75000, label: '$75,000', labelEs: '$75,000', ogSlug: 'after-taxes-75000' },
  { param: '100000', esParam: '100000', mode: 'salary', annualSalary: 100000, label: '$100,000', labelEs: '$100,000', ogSlug: 'after-taxes-100000' },
  { param: 'hourly-20', esParam: 'hora-20', mode: 'hourly', annualSalary: 41600, hourlyRate: 20, label: '$20/hour', labelEs: '$20/hora', ogSlug: 'after-taxes-hourly-20' },
  { param: 'hourly-25', esParam: 'hora-25', mode: 'hourly', annualSalary: 52000, hourlyRate: 25, label: '$25/hour', labelEs: '$25/hora', ogSlug: 'after-taxes-hourly-25' },
];

export function getSalarySpec(param: string): SalarySpec | undefined {
  return SALARY_SPECS.find((spec) => spec.param === param || spec.esParam === param);
}
