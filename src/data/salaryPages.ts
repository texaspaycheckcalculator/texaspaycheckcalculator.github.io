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
  { param: '40000', esParam: '40000', mode: 'salary', annualSalary: 40000, label: '$40,000', labelEs: '$40,000', ogSlug: 'after-taxes-40000' },
  { param: '50000', esParam: '50000', mode: 'salary', annualSalary: 50000, label: '$50,000', labelEs: '$50,000', ogSlug: 'after-taxes-50000' },
  { param: '60000', esParam: '60000', mode: 'salary', annualSalary: 60000, label: '$60,000', labelEs: '$60,000', ogSlug: 'after-taxes-60000' },
  { param: '75000', esParam: '75000', mode: 'salary', annualSalary: 75000, label: '$75,000', labelEs: '$75,000', ogSlug: 'after-taxes-75000' },
  { param: '80000', esParam: '80000', mode: 'salary', annualSalary: 80000, label: '$80,000', labelEs: '$80,000', ogSlug: 'after-taxes-80000' },
  { param: '100000', esParam: '100000', mode: 'salary', annualSalary: 100000, label: '$100,000', labelEs: '$100,000', ogSlug: 'after-taxes-100000' },
  { param: '120000', esParam: '120000', mode: 'salary', annualSalary: 120000, label: '$120,000', labelEs: '$120,000', ogSlug: 'after-taxes-120000' },
  { param: '150000', esParam: '150000', mode: 'salary', annualSalary: 150000, label: '$150,000', labelEs: '$150,000', ogSlug: 'after-taxes-150000' },
  { param: 'hourly-15', esParam: 'hora-15', mode: 'hourly', annualSalary: 31200, hourlyRate: 15, label: '$15/hour', labelEs: '$15/hora', ogSlug: 'after-taxes-hourly-15' },
  { param: 'hourly-20', esParam: 'hora-20', mode: 'hourly', annualSalary: 41600, hourlyRate: 20, label: '$20/hour', labelEs: '$20/hora', ogSlug: 'after-taxes-hourly-20' },
  { param: 'hourly-25', esParam: 'hora-25', mode: 'hourly', annualSalary: 52000, hourlyRate: 25, label: '$25/hour', labelEs: '$25/hora', ogSlug: 'after-taxes-hourly-25' },
  { param: 'hourly-30', esParam: 'hora-30', mode: 'hourly', annualSalary: 62400, hourlyRate: 30, label: '$30/hour', labelEs: '$30/hora', ogSlug: 'after-taxes-hourly-30' },
  { param: 'hourly-35', esParam: 'hora-35', mode: 'hourly', annualSalary: 72800, hourlyRate: 35, label: '$35/hour', labelEs: '$35/hora', ogSlug: 'after-taxes-hourly-35' },
];

export function getSalarySpec(param: string): SalarySpec | undefined {
  return SALARY_SPECS.find((spec) => spec.param === param || spec.esParam === param);
}

export function salaryHref(spec: SalarySpec, locale: 'en' | 'es' = 'en'): string {
  return locale === 'es'
    ? `/es/despues-de-impuestos/${spec.esParam}/`
    : `/after-taxes/${spec.param}/`;
}

export function salaryLabel(spec: SalarySpec, locale: 'en' | 'es' = 'en'): string {
  return locale === 'es' ? spec.labelEs : spec.label;
}
