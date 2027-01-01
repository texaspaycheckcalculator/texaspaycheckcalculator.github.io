import type { FilingStatus, PayFrequency, StateKey } from './tax/types';

export type Locale = 'en' | 'es';

/* ------------------------------------------------------------------ */
/* Routes and hreflang pairs                                           */
/* ------------------------------------------------------------------ */

export const ES_ROUTES: Record<string, string> = {
  '/': '/es/',
  '/florida-paycheck-calculator/': '/es/calculadora-de-cheque-florida/',
  '/nyc-paycheck-calculator/': '/es/calculadora-de-cheque-nyc/',
  '/illinois-paycheck-calculator/': '/es/calculadora-de-cheque-illinois/',
  '/ohio-paycheck-calculator/': '/es/calculadora-de-cheque-ohio/',
  '/michigan-paycheck-calculator/': '/es/calculadora-de-cheque-michigan/',
  '/colorado-paycheck-calculator/': '/es/calculadora-de-cheque-colorado/',
  '/oregon-paycheck-calculator/': '/es/calculadora-de-cheque-oregon/',
  '/california-paycheck-calculator/': '/es/calculadora-de-cheque-california/',
  '/new-jersey-paycheck-calculator/': '/es/calculadora-de-cheque-nueva-jersey/',
  '/georgia-paycheck-calculator/': '/es/calculadora-de-cheque-georgia/',
  '/arizona-paycheck-calculator/': '/es/calculadora-de-cheque-arizona/',
  '/pennsylvania-paycheck-calculator/': '/es/calculadora-de-cheque-pensilvania/',
  '/north-carolina-paycheck-calculator/': '/es/calculadora-de-cheque-carolina-del-norte/',
  '/virginia-paycheck-calculator/': '/es/calculadora-de-cheque-virginia/',
  '/washington-paycheck-calculator/': '/es/calculadora-de-cheque-washington/',
  '/massachusetts-paycheck-calculator/': '/es/calculadora-de-cheque-massachusetts/',
  '/maryland-paycheck-calculator/': '/es/calculadora-de-cheque-maryland/',
  '/connecticut-paycheck-calculator/': '/es/calculadora-de-cheque-connecticut/',
  '/utah-paycheck-calculator/': '/es/calculadora-de-cheque-utah/',
  '/iowa-paycheck-calculator/': '/es/calculadora-de-cheque-iowa/',
  '/kentucky-paycheck-calculator/': '/es/calculadora-de-cheque-kentucky/',
  '/louisiana-paycheck-calculator/': '/es/calculadora-de-cheque-luisiana/',
  '/nevada-paycheck-calculator/': '/es/calculadora-de-cheque-nevada/',
  '/tennessee-paycheck-calculator/': '/es/calculadora-de-cheque-tennessee/',
  '/indiana-paycheck-calculator/': '/es/calculadora-de-cheque-indiana/',
  '/oklahoma-paycheck-calculator/': '/es/calculadora-de-cheque-oklahoma/',
  '/south-carolina-paycheck-calculator/': '/es/calculadora-de-cheque-carolina-del-sur/',
  '/alabama-paycheck-calculator/': '/es/calculadora-de-cheque-alabama/',
  '/kansas-paycheck-calculator/': '/es/calculadora-de-cheque-kansas/',
  '/guides/': '/es/guias/',
  '/calculators/': '/es/calculadoras/',
  '/search/': '/es/buscar/',
  '/updates/': '/es/actualizaciones/',
  '/editorial-policy/': '/es/politica-editorial/',
  '/guides/hourly-to-salary-chart/': '/es/guias/tabla-de-salario-por-hora/',
  '/guides/what-is-fica-on-my-paycheck/': '/es/guias/que-es-fica-en-mi-cheque-de-pago/',
  '/guides/what-is-oasdi-on-my-paycheck/': '/es/guias/que-es-oasdi-en-mi-cheque-de-pago/',
  '/guides/what-is-fit-on-my-paycheck/': '/es/guias/que-es-fit-en-mi-cheque-de-pago/',
  '/guides/how-many-paychecks-in-a-year/': '/es/guias/cuantos-cheques-de-pago-en-un-ano/',
  '/guides/how-much-tax-is-taken-out-of-my-paycheck/': '/es/guias/cuanto-impuesto-se-quita-de-mi-cheque-de-pago/',
  '/guides/what-does-ytd-mean-on-a-paycheck/': '/es/guias/que-significa-ytd-en-mi-cheque-de-pago/',
  '/guides/texas-vs-florida-vs-nyc-paycheck-comparison/': '/es/guias/texas-vs-florida-vs-nyc-comparacion/',
  '/guides/w2-vs-1099-taxes/': '/es/guias/w2-vs-1099-impuestos/',
  '/guides/severance-pay-tax/': '/es/guias/impuestos-sobre-finiquito/',
  '/guides/how-to-read-pay-stub/': '/es/guias/como-leer-un-recibo-de-pago/',
  '/guides/401k-contribution-limits-2027/': '/es/guias/limites-401k-2027/',
  '/guides/overtime-pay-rules-2027/': '/es/guias/reglas-horas-extra-2027/',
  '/guides/hsa-vs-fsa-2027/': '/es/guias/hsa-vs-fsa-2027/',
  '/guides/tax-refund-under-withholding/': '/es/guias/reembolso-o-deuda-de-impuestos/',
  '/bonus-tax-calculator/': '/es/calculadora-de-bonos/',
  '/compare-paycheck-offers/': '/es/comparar-ofertas-de-trabajo/',
  '/target-take-home-pay-calculator/': '/es/calculadora-de-pago-neto-deseado/',
  '/hourly-to-salary-calculator/': '/es/calculadora-de-salario-por-hora/',
  '/pay-raise-calculator/': '/es/calculadora-de-aumento-de-sueldo/',
  '/1099-tax-calculator/': '/es/calculadora-de-impuestos-1099/',
  '/employer-payroll-tax-calculator/': '/es/calculadora-de-costo-de-empleador/',
  '/401k-calculator/': '/es/calculadora-de-401k/',
  '/w4-withholding-calculator/': '/es/calculadora-de-retencion-w4/',
  '/overtime-pay-calculator/': '/es/calculadora-de-horas-extra/',
  '/severance-pay-calculator/': '/es/calculadora-de-finiquito/',
  '/hsa-fsa-tax-savings-calculator/': '/es/calculadora-de-ahorro-hsa-fsa/',
  '/pay-frequency-converter/': '/es/conversor-de-frecuencia-de-pago/',
  '/about/': '/es/metodologia/',
  '/privacy-policy/': '/es/privacidad/',
  '/contact/': '/es/contacto/',
  '/terms/': '/es/terminos/',
  '/disclaimer/': '/es/aviso-legal/',
};

export const EN_ROUTES: Record<string, string> = Object.fromEntries(
  Object.entries(ES_ROUTES).map(([en, es]) => [es, en]),
);

export function normalizePath(pathname: string): string {
  if (pathname === '/') return '/';
  return pathname.endsWith('/') ? pathname : `${pathname}/`;
}

/** Returns the equivalent page path in the other language, when one exists. */
export function getAlternatePath(pathname: string): string | null {
  const normalized = normalizePath(pathname);
  return ES_ROUTES[normalized] ?? EN_ROUTES[normalized] ?? null;
}

export const ES_TRUST_PATHS = [
  '/es/metodologia/',
  '/es/privacidad/',
  '/es/contacto/',
  '/es/terminos/',
  '/es/aviso-legal/',
  '/es/actualizaciones/',
  '/es/politica-editorial/',
];

/* ------------------------------------------------------------------ */
/* Spanish calculator registry                                         */
/* ------------------------------------------------------------------ */

export interface EsCalculatorNav {
  slug: string;
  path: string;
  stateKey: StateKey;
  navLabel: string;
  badge: string;
  title: string;
  ogSlug: string;
}

export const ES_CALCULATORS: EsCalculatorNav[] = [
  { slug: 'inicio', path: '/es/', stateKey: 'TX', navLabel: 'Texas', badge: 'TX', title: 'Calculadora de cheque de pago de Texas', ogSlug: 'es-home' },
  { slug: 'calculadora-de-cheque-florida', path: '/es/calculadora-de-cheque-florida/', stateKey: 'FL', navLabel: 'Florida', badge: 'FL', title: 'Calculadora de cheque de pago de Florida', ogSlug: 'es-florida-paycheck-calculator' },
  { slug: 'calculadora-de-cheque-nyc', path: '/es/calculadora-de-cheque-nyc/', stateKey: 'NYC', navLabel: 'Nueva York (NYC)', badge: 'NYC', title: 'Calculadora de cheque de pago de NYC', ogSlug: 'es-nyc-paycheck-calculator' },
  { slug: 'calculadora-de-cheque-illinois', path: '/es/calculadora-de-cheque-illinois/', stateKey: 'IL', navLabel: 'Illinois', badge: 'IL', title: 'Calculadora de cheque de pago de Illinois', ogSlug: 'es-illinois-paycheck-calculator' },
  { slug: 'calculadora-de-cheque-ohio', path: '/es/calculadora-de-cheque-ohio/', stateKey: 'OH', navLabel: 'Ohio', badge: 'OH', title: 'Calculadora de cheque de pago de Ohio', ogSlug: 'es-ohio-paycheck-calculator' },
  { slug: 'calculadora-de-cheque-michigan', path: '/es/calculadora-de-cheque-michigan/', stateKey: 'MI', navLabel: 'Míchigan', badge: 'MI', title: 'Calculadora de cheque de pago de Míchigan', ogSlug: 'es-michigan-paycheck-calculator' },
  { slug: 'calculadora-de-cheque-colorado', path: '/es/calculadora-de-cheque-colorado/', stateKey: 'CO', navLabel: 'Colorado', badge: 'CO', title: 'Calculadora de cheque de pago de Colorado', ogSlug: 'es-colorado-paycheck-calculator' },
  { slug: 'calculadora-de-cheque-oregon', path: '/es/calculadora-de-cheque-oregon/', stateKey: 'OR', navLabel: 'Oregón', badge: 'OR', title: 'Calculadora de cheque de pago de Oregón', ogSlug: 'es-oregon-paycheck-calculator' },
  { slug: 'calculadora-de-cheque-california', path: '/es/calculadora-de-cheque-california/', stateKey: 'CA', navLabel: 'California', badge: 'CA', title: 'Calculadora de cheque de pago de California', ogSlug: 'es-california-paycheck-calculator' },
  { slug: 'calculadora-de-cheque-nueva-jersey', path: '/es/calculadora-de-cheque-nueva-jersey/', stateKey: 'NJ', navLabel: 'Nueva Jersey', badge: 'NJ', title: 'Calculadora de cheque de pago de Nueva Jersey', ogSlug: 'es-new-jersey-paycheck-calculator' },
  { slug: 'calculadora-de-cheque-georgia', path: '/es/calculadora-de-cheque-georgia/', stateKey: 'GA', navLabel: 'Georgia', badge: 'GA', title: 'Calculadora de cheque de pago de Georgia', ogSlug: 'es-georgia-paycheck-calculator' },
  { slug: 'calculadora-de-cheque-arizona', path: '/es/calculadora-de-cheque-arizona/', stateKey: 'AZ', navLabel: 'Arizona', badge: 'AZ', title: 'Calculadora de cheque de pago de Arizona', ogSlug: 'es-arizona-paycheck-calculator' },
  { slug: 'calculadora-de-cheque-pensilvania', path: '/es/calculadora-de-cheque-pensilvania/', stateKey: 'PA', navLabel: 'Pensilvania', badge: 'PA', title: 'Calculadora de cheque de pago de Pensilvania', ogSlug: 'es-pennsylvania-paycheck-calculator' },
  { slug: 'calculadora-de-cheque-carolina-del-norte', path: '/es/calculadora-de-cheque-carolina-del-norte/', stateKey: 'NC', navLabel: 'Carolina del Norte', badge: 'NC', title: 'Calculadora de cheque de pago de Carolina del Norte', ogSlug: 'es-north-carolina-paycheck-calculator' },
  { slug: 'calculadora-de-cheque-virginia', path: '/es/calculadora-de-cheque-virginia/', stateKey: 'VA', navLabel: 'Virginia', badge: 'VA', title: 'Calculadora de cheque de pago de Virginia', ogSlug: 'es-virginia-paycheck-calculator' },
  { slug: 'calculadora-de-cheque-washington', path: '/es/calculadora-de-cheque-washington/', stateKey: 'WA', navLabel: 'Washington', badge: 'WA', title: 'Calculadora de cheque de pago de Washington', ogSlug: 'es-washington-paycheck-calculator' },
  { slug: 'calculadora-de-cheque-massachusetts', path: '/es/calculadora-de-cheque-massachusetts/', stateKey: 'MA', navLabel: 'Massachusetts', badge: 'MA', title: 'Calculadora de cheque de pago de Massachusetts', ogSlug: 'es-massachusetts-paycheck-calculator' },
  { slug: 'calculadora-de-cheque-maryland', path: '/es/calculadora-de-cheque-maryland/', stateKey: 'MD', navLabel: 'Maryland', badge: 'MD', title: 'Calculadora de cheque de pago de Maryland', ogSlug: 'es-maryland-paycheck-calculator' },
  { slug: 'calculadora-de-cheque-connecticut', path: '/es/calculadora-de-cheque-connecticut/', stateKey: 'CT', navLabel: 'Connecticut', badge: 'CT', title: 'Calculadora de cheque de pago de Connecticut', ogSlug: 'es-connecticut-paycheck-calculator' },
  { slug: 'calculadora-de-cheque-utah', path: '/es/calculadora-de-cheque-utah/', stateKey: 'UT', navLabel: 'Utah', badge: 'UT', title: 'Calculadora de cheque de pago de Utah', ogSlug: 'es-utah-paycheck-calculator' },
  { slug: 'calculadora-de-cheque-iowa', path: '/es/calculadora-de-cheque-iowa/', stateKey: 'IA', navLabel: 'Iowa', badge: 'IA', title: 'Calculadora de cheque de pago de Iowa', ogSlug: 'es-iowa-paycheck-calculator' },
  { slug: 'calculadora-de-cheque-kentucky', path: '/es/calculadora-de-cheque-kentucky/', stateKey: 'KY', navLabel: 'Kentucky', badge: 'KY', title: 'Calculadora de cheque de pago de Kentucky', ogSlug: 'es-kentucky-paycheck-calculator' },
  { slug: 'calculadora-de-cheque-luisiana', path: '/es/calculadora-de-cheque-luisiana/', stateKey: 'LA', navLabel: 'Luisiana', badge: 'LA', title: 'Calculadora de cheque de pago de Luisiana', ogSlug: 'es-louisiana-paycheck-calculator' },
  { slug: 'calculadora-de-cheque-nevada', path: '/es/calculadora-de-cheque-nevada/', stateKey: 'NV', navLabel: 'Nevada', badge: 'NV', title: 'Calculadora de cheque de pago de Nevada', ogSlug: 'es-nevada-paycheck-calculator' },
  { slug: 'calculadora-de-cheque-tennessee', path: '/es/calculadora-de-cheque-tennessee/', stateKey: 'TN', navLabel: 'Tennessee', badge: 'TN', title: 'Calculadora de cheque de pago de Tennessee', ogSlug: 'es-tennessee-paycheck-calculator' },
  { slug: 'calculadora-de-cheque-indiana', path: '/es/calculadora-de-cheque-indiana/', stateKey: 'IN', navLabel: 'Indiana', badge: 'IN', title: 'Calculadora de cheque de pago de Indiana', ogSlug: 'es-indiana-paycheck-calculator' },
  { slug: 'calculadora-de-cheque-oklahoma', path: '/es/calculadora-de-cheque-oklahoma/', stateKey: 'OK', navLabel: 'Oklahoma', badge: 'OK', title: 'Calculadora de cheque de pago de Oklahoma', ogSlug: 'es-oklahoma-paycheck-calculator' },
  { slug: 'calculadora-de-cheque-carolina-del-sur', path: '/es/calculadora-de-cheque-carolina-del-sur/', stateKey: 'SC', navLabel: 'Carolina del Sur', badge: 'SC', title: 'Calculadora de cheque de pago de Carolina del Sur', ogSlug: 'es-south-carolina-paycheck-calculator' },
  { slug: 'calculadora-de-cheque-alabama', path: '/es/calculadora-de-cheque-alabama/', stateKey: 'AL', navLabel: 'Alabama', badge: 'AL', title: 'Calculadora de cheque de pago de Alabama', ogSlug: 'es-alabama-paycheck-calculator' },
  { slug: 'calculadora-de-cheque-kansas', path: '/es/calculadora-de-cheque-kansas/', stateKey: 'KS', navLabel: 'Kansas', badge: 'KS', title: 'Calculadora de cheque de pago de Kansas', ogSlug: 'es-kansas-paycheck-calculator' },
];

export function getEsCalculator(slug: string): EsCalculatorNav | undefined {
  return ES_CALCULATORS.find((item) => item.slug === slug);
}

export function getEsCalculatorByStateKey(stateKey: StateKey): EsCalculatorNav | undefined {
  return ES_CALCULATORS.find((item) => item.stateKey === stateKey);
}

/* ------------------------------------------------------------------ */
/* Tax option labels in Spanish                                        */
/* ------------------------------------------------------------------ */

export const STATE_LABELS_ES: Record<StateKey, string> = {
  TX: 'Texas',
  FL: 'Florida',
  NYC: 'Nueva York (NYC)',
  IL: 'Illinois',
  OH: 'Ohio',
  MI: 'Míchigan',
  CO: 'Colorado',
  OR: 'Oregón',
  CA: 'California',
  NJ: 'Nueva Jersey',
  GA: 'Georgia',
  AZ: 'Arizona',
  PA: 'Pensilvania',
  NC: 'Carolina del Norte',
  VA: 'Virginia',
  WA: 'Washington',
  MA: 'Massachusetts',
  MD: 'Maryland',
  CT: 'Connecticut',
  UT: 'Utah',
  IA: 'Iowa',
  KY: 'Kentucky',
  LA: 'Luisiana',
  NV: 'Nevada',
  TN: 'Tennessee',
  IN: 'Indiana',
  OK: 'Oklahoma',
  SC: 'Carolina del Sur',
  AL: 'Alabama',
  KS: 'Kansas',
  OTHER: 'Otro estado (solo federal)',
};

export const FILING_LABELS_ES: Record<FilingStatus, string> = {
  single: 'Soltero/a',
  mfj: 'Casado/a en conjunto',
  mfs: 'Casado/a por separado',
  hoh: 'Jefe/a de familia',
};

export const FREQUENCY_LABELS_ES: Record<PayFrequency, string> = {
  weekly: 'Semanal',
  biweekly: 'Cada 2 semanas',
  semimonthly: 'Dos veces al mes',
  monthly: 'Mensual',
};

export const FREQUENCY_SHORT_ES: Record<PayFrequency, string> = {
  weekly: 'semanal',
  biweekly: 'quincenal',
  semimonthly: 'dos veces al mes',
  monthly: 'mensual',
};

export const NY_RESIDENCY_LABELS_ES: Record<string, string> = {
  nyc: 'Residente de NYC (cinco condados)',
  ny_state: 'Resto de Nueva York / viajero',
  yonkers: 'Residente de Yonkers',
};

export const OHIO_CITY_LABELS_ES: Record<string, string> = {
  none: 'Sin impuesto municipal / no estoy seguro',
  columbus: 'Columbus — 2.5%',
  cleveland: 'Cleveland — 2.5%',
  cincinnati: 'Cincinnati — 1.8%',
  toledo: 'Toledo — 2.5%',
  dayton: 'Dayton — 2.5%',
  akron: 'Akron — 2.5%',
  youngstown: 'Youngstown — 2.75%',
  custom: 'Otra ciudad — ingresar tasa',
};

export const MICHIGAN_CITY_LABELS_ES: Record<string, string> = {
  none: 'Sin impuesto municipal / no estoy seguro',
  detroit_resident: 'Detroit — residente (2.4%)',
  detroit_nonresident: 'Detroit — no residente (1.2%)',
  grand_rapids_resident: 'Grand Rapids — residente (1.5%)',
  grand_rapids_nonresident: 'Grand Rapids — no residente (0.75%)',
  custom: 'Otra ciudad de Míchigan — ingresar tasa',
};

export const OREGON_AREA_LABELS_ES: Record<string, string> = {
  none: 'Fuera de Portland / condado de Multnomah',
  both: 'Portland Metro + condado de Multnomah',
  metro: 'Solo distrito Metro',
  multnomah: 'Solo condado de Multnomah',
};

const BREAKDOWN_LABELS_ES: Record<string, string> = {
  'Federal income tax': 'Impuesto federal sobre la renta',
  'Social Security (6.2%)': 'Seguro Social (6.2%)',
  'Medicare (1.45%)': 'Medicare (1.45%)',
  'Additional Medicare (0.9%)': 'Medicare adicional (0.9%)',
  'Net take-home pay': 'Pago neto',
  'Traditional 401(k)': '401(k) tradicional',
  'Health insurance (pre-tax)': 'Seguro médico (antes de impuestos)',
  'HSA / FSA (pre-tax)': 'HSA / FSA (antes de impuestos)',
  'Other post-tax deductions': 'Otras deducciones después de impuestos',
  'New York State income tax': 'Impuesto estatal de Nueva York',
  'New York City resident tax': 'Impuesto de residencia de la ciudad de Nueva York',
  'Yonkers resident surcharge': 'Recargo de residente de Yonkers',
  'NY Paid Family Leave': 'Licencia familiar pagada de Nueva York',
  'NY disability insurance': 'Seguro de discapacidad de Nueva York',
  'Illinois income tax': 'Impuesto de Illinois',
  'Ohio state income tax': 'Impuesto estatal de Ohio',
  'Michigan income tax': 'Impuesto de Míchigan',
  'Colorado income tax': 'Impuesto de Colorado',
  'Colorado FAMLI (employee share)': 'FAMLI de Colorado (parte del empleado)',
  'Oregon income tax': 'Impuesto de Oregón',
  'Paid Leave Oregon (employee share)': 'Licencia Pagada de Oregón (parte del empleado)',
  'Oregon Statewide Transit Tax': 'Impuesto estatal de transporte de Oregón',
  'California income tax': 'Impuesto de California',
  'California SDI (State Disability Insurance)': 'SDI de California (seguro estatal de discapacidad)',
  'New Jersey income tax': 'Impuesto de Nueva Jersey',
  'NJ disability insurance (TDI)': 'Seguro de discapacidad de NJ (TDI)',
  'NJ family leave insurance (FLI)': 'Seguro de licencia familiar de NJ (FLI)',
  'NJ unemployment (UI)': 'Desempleo de NJ (UI)',
  'NJ workforce fund (WF/SWF)': 'Fondo laboral de NJ (WF/SWF)',
  'Georgia income tax': 'Impuesto de Georgia',
  'Arizona income tax': 'Impuesto de Arizona',
  'Pennsylvania income tax': 'Impuesto de Pensilvania',
  'Local earned income tax': 'Impuesto local sobre ingresos',
  'North Carolina income tax': 'Impuesto de Carolina del Norte',
  'Virginia income tax': 'Impuesto de Virginia',
  'Washington income tax': 'Impuesto de Washington',
  'Washington Paid Family & Medical Leave (employee share)':
    'Licencia Familiar y Médica Pagada de Washington (parte del empleado)',
  'WA Cares Fund premium': 'Prima del Fondo WA Cares',
  'Massachusetts income tax': 'Impuesto de Massachusetts',
  'Massachusetts PFML (employee share)': 'PFML de Massachusetts (parte del empleado)',
  'Maryland income tax': 'Impuesto de Maryland',
  'Maryland county income tax': 'Impuesto del condado de Maryland',
  'Maryland FAMLI (employee share)': 'FAMLI de Maryland (parte del empleado)',
  'Connecticut income tax': 'Impuesto de Connecticut',
  'Connecticut Paid Leave (employee)': 'Licencia Pagada de Connecticut (empleado)',
  'Utah income tax': 'Impuesto de Utah',
  'Iowa income tax': 'Impuesto de Iowa',
  'Kentucky income tax': 'Impuesto de Kentucky',
  'Louisiana income tax': 'Impuesto de Luisiana',
  'Indiana income tax': 'Impuesto de Indiana',
  'Indiana county income tax': 'Impuesto del condado de Indiana',
  'Kentucky local occupational tax': 'Impuesto ocupacional local de Kentucky',
  'Alabama local occupational tax': 'Impuesto ocupacional local de Alabama',
  'Oklahoma income tax': 'Impuesto de Oklahoma',
  'South Carolina income tax': 'Impuesto de Carolina del Sur',
  'Alabama income tax': 'Impuesto de Alabama',
  'Kansas income tax': 'Impuesto de Kansas',
  'Columbus city income tax': 'Impuesto municipal de Columbus',
  'Cleveland city income tax': 'Impuesto municipal de Cleveland',
  'Cincinnati city income tax': 'Impuesto municipal de Cincinnati',
  'Toledo city income tax': 'Impuesto municipal de Toledo',
  'Dayton city income tax': 'Impuesto municipal de Dayton',
  'Akron city income tax': 'Impuesto municipal de Akron',
  'Youngstown city income tax': 'Impuesto municipal de Youngstown',
  'Detroit city income tax (resident)': 'Impuesto municipal de Detroit (residente)',
  'Detroit city income tax (nonresident)': 'Impuesto municipal de Detroit (no residente)',
  'Grand Rapids city income tax (resident)': 'Impuesto municipal de Grand Rapids (residente)',
  'Grand Rapids city income tax (nonresident)': 'Impuesto municipal de Grand Rapids (no residente)',
  'Ohio school district income tax': 'Impuesto del distrito escolar de Ohio',
  'Metro Supportive Housing Services tax': 'Impuesto Metro de Servicios de Vivienda',
  'Multnomah County Preschool for All tax': 'Impuesto Preescolar para Todos del condado de Multnomah',
};

export function localizeBreakdownLabel(label: string, locale: Locale): string {
  if (locale === 'en') return label;
  if (BREAKDOWN_LABELS_ES[label]) return BREAKDOWN_LABELS_ES[label];
  if (label.includes('Michigan city income tax (custom')) return 'Impuesto municipal de Míchigan (tasa personalizada)';
  if (label.includes('Ohio city income tax (custom')) return 'Impuesto municipal de Ohio (tasa personalizada)';
  if (label.includes('+ school district tax')) return `${label.replace('+ school district tax', '').trim()} + impuesto del distrito escolar`;
  return label;
}

export function localizeWarning(warning: string, locale: Locale): string | null {
  if (locale === 'en') return warning;
  if (warning.startsWith('401(k) deferral is capped')) {
    return 'La aportación al 401(k) está limitada al máximo de $25,500 para 2027.';
  }
  if (warning.startsWith('Health and HSA/FSA deductions were limited')) {
    return 'Las deducciones de salud y HSA/FSA se limitaron al sueldo bruto restante.';
  }
  if (warning.startsWith('Deductions are larger than gross pay')) {
    return 'Las deducciones superan el sueldo bruto. El pago neto se ajustó a $0; revisa tus datos.';
  }
  if (warning.startsWith('Only federal taxes are included')) {
    return 'Para “Otro estado” solo se incluyen impuestos federales. Elige un estado compatible para estimar impuestos estatales.';
  }
  return null;
}

/* ------------------------------------------------------------------ */
/* Calculator island strings                                           */
/* ------------------------------------------------------------------ */

export const CALC_TEXT = {
  en: {
    stateSelectAria: 'Choose a state',
    quickStateAria: 'Quick state selection',
    howPaid: 'How are you paid?',
    salary: 'Salary',
    hourly: 'Hourly',
    annualSalaryAria: 'Annual salary before taxes',
    annualSalarySr: 'Annual salary before taxes',
    perYear: 'per year',
    try: 'Try',
    hourlyRate: 'Hourly rate',
    regularHours: 'Regular hrs / week',
    overtimeHours: 'Overtime hrs / week',
    doubleHours: 'Double-time hrs / week',
    paySchedule: 'Pay schedule',
    filingStatus: 'Filing status',
    whereLive: 'Where do you live?',
    ohioCity: 'Ohio city income tax',
    cityRate: 'City rate (%)',
    schoolRate: 'School district rate (%)',
    schoolRateOptional: 'School district rate (%) — optional',
    michiganCity: 'Michigan city income tax',
    oregonLocal: 'Portland-area local taxes',
    paLocal: 'Local earned income tax rate (%) — most PA places are 1%',
    mdCounty: 'Maryland county income tax rate (%) — 2.25% to 3.3%',
    inCounty: 'Indiana county income tax rate (%) — 0.5% to 3%; 0 if unsure',
    kentuckyLocal: 'Local occupational tax rate (%) — Louisville 2.2% residents / 1.45% nonresidents; Lexington 2.25%; 0 if none',
    alabamaLocal: 'Local occupational tax rate (%) — varies by city; 0 if none',
    deductionsTitle: 'Deductions & W-4 details',
    added: (n: number) => `${n} added`,
    optional: 'Optional',
    k401: '401(k) deferral (%)',
    health: 'Health insurance ($/paycheck)',
    hsa: 'HSA / FSA ($/paycheck)',
    postTax: 'Other post-tax ($/paycheck)',
    w4Credits: 'W-4 Step 3 credits ($/year)',
    w4OtherIncome: 'W-4 Step 4(a) other income ($/yr)',
    w4Deductions: 'W-4 Step 4(b) deductions ($/yr)',
    w4Extra: 'W-4 Step 4(c) extra ($/paycheck)',
    w4Step2: 'W-4 Step 2: multiple jobs or spouse also works',
    nyPfl: 'NY Paid Family Leave (0.452%, max $451.81)',
    nyDisability: 'NY disability insurance (up to $0.60/week)',
    advNote:
      'Traditional 401(k) lowers income tax but not Social Security or Medicare. Health insurance and HSA/FSA lower both. The calculator applies the 2027 employee 401(k) limit of $25,500.',
    privacy: 'Free to use. No signup, no salary data stored.',
    resultLabel: 'Estimated take-home pay',
    perPaycheck: 'per paycheck',
    perYearAfter: 'per year after taxes',
    paychecksAYear: (n: number) => `${n} paychecks a year`,
    youKeep: 'You keep',
    totalTaxes: 'Total taxes',
    taxNext100: 'Tax on next $100',
    copyLink: 'Copy link',
    copySummary: 'Copy summary',
    print: 'Print estimate',
    downloadImage: 'Download result image',
    includeRules: (label: string) => `Includes ${label} rules for 2027. Employer payroll may differ slightly.`,
    federalOnlyNote: 'Federal taxes only — add a supported state for state and local withholding.',
    toastShare: 'Share link copied',
    toastSummary: 'Summary copied',
    toastImageSaved: 'Result image saved',
    toastImageFailed: 'Could not create image',
    promptShare: 'Copy your share link:',
    promptSummary: 'Copy your summary:',
    yourBreakdown: 'Your pay breakdown',
    everyDollar: (gross: string) => `Every dollar of your ${gross} gross pay, itemized.`,
    colItem: 'Item',
    colPerPaycheck: 'Per paycheck',
    colPerYear: 'Per year',
    footnote:
      'Per-paycheck amounts are rounded to the nearest cent; yearly amounts use unrounded totals. Estimates use 2027 federal and state rules, assume one job and no other income unless you add W-4 details, and are not tax advice.',
    seeMethodology: 'See methodology',
    mobileEstimated: 'Estimated take-home',
    mobileBreakdown: 'See breakdown',
    summaryTitle: '2027 paycheck estimate',
    summaryGross: 'Gross pay',
    summaryNet: 'Estimated take-home',
    summaryTotal: 'Total taxes',
    summaryEffective: 'effective rate',
    summaryPerYear: 'per year',
    summaryPerPaycheck: 'per paycheck',
    summaryCalculated: 'Calculated with the 2027 calculator at',
    buckets: {
      net: 'Take-home',
      federal: 'Federal income tax',
      fica: 'Social Security & Medicare',
      state: 'State & leave',
      local: 'Local tax',
      deductions: '401(k) & benefits',
    },
  },
  es: {
    stateSelectAria: 'Elige un estado',
    quickStateAria: 'Selección rápida de estado',
    howPaid: '¿Cómo te pagan?',
    salary: 'Salario',
    hourly: 'Por hora',
    annualSalaryAria: 'Salario anual antes de impuestos',
    annualSalarySr: 'Salario anual antes de impuestos',
    perYear: 'al año',
    try: 'Prueba',
    hourlyRate: 'Tarifa por hora',
    regularHours: 'Horas regulares / sem.',
    overtimeHours: 'Horas extra / sem.',
    doubleHours: 'Horas dobles / sem.',
    paySchedule: 'Frecuencia de pago',
    filingStatus: 'Estado civil fiscal',
    whereLive: '¿Dónde vives?',
    ohioCity: 'Impuesto municipal de Ohio',
    cityRate: 'Tasa municipal (%)',
    schoolRate: 'Tasa del distrito escolar (%)',
    schoolRateOptional: 'Tasa del distrito escolar (%) — opcional',
    michiganCity: 'Impuesto municipal de Míchigan',
    oregonLocal: 'Impuestos locales del área de Portland',
    paLocal: 'Tasa del impuesto local sobre ingresos (%) — en la mayoría de PA es 1%',
    mdCounty: 'Tasa del impuesto del condado de Maryland (%) — 2.25% a 3.3%',
    inCounty: 'Tasa del impuesto del condado de Indiana (%) — 0.5% a 3%; 0 si no sabes',
    kentuckyLocal: 'Tasa del impuesto ocupacional local (%) — Louisville 2.2% residentes / 1.45% no residentes; Lexington 2.25%; 0 si no aplica',
    alabamaLocal: 'Tasa del impuesto ocupacional local (%) — varía por ciudad; 0 si no aplica',
    deductionsTitle: 'Deducciones y datos del W-4',
    added: (n: number) => `${n} agregado(s)`,
    optional: 'Opcional',
    k401: 'Aportación al 401(k) (%)',
    health: 'Seguro médico ($/cheque)',
    hsa: 'HSA / FSA ($/cheque)',
    postTax: 'Otras deducciones después de impuestos ($/cheque)',
    w4Credits: 'Créditos del W-4 Paso 3 ($/año)',
    w4OtherIncome: 'W-4 Paso 4(a) otros ingresos ($/año)',
    w4Deductions: 'W-4 Paso 4(b) deducciones ($/año)',
    w4Extra: 'W-4 Paso 4(c) retención extra ($/cheque)',
    w4Step2: 'W-4 Paso 2: varios empleos o tu pareja también trabaja',
    nyPfl: 'Licencia familiar pagada de NY (0.452%, máx. $451.81)',
    nyDisability: 'Seguro de discapacidad de NY (hasta $0.60/semana)',
    advNote:
      'El 401(k) tradicional reduce el impuesto sobre la renta, pero no el Seguro Social ni Medicare. El seguro médico y HSA/FSA reducen ambos. La calculadora aplica el límite de 401(k) de $25,500 para 2027.',
    privacy: 'Gratis. Sin registro y sin guardar tus datos de salario.',
    resultLabel: 'Pago neto estimado',
    perPaycheck: 'por cheque',
    perYearAfter: 'al año después de impuestos',
    paychecksAYear: (n: number) => `${n} cheques al año`,
    youKeep: 'Te queda',
    totalTaxes: 'Impuestos totales',
    taxNext100: 'Impuesto por los próximos $100',
    copyLink: 'Copiar enlace',
    copySummary: 'Copiar resumen',
    print: 'Imprimir estimación',
    downloadImage: 'Descargar imagen del resultado',
    includeRules: (label: string) => `Incluye reglas de ${label} para 2027. La nómina del empleador puede variar un poco.`,
    federalOnlyNote: 'Solo impuestos federales — elige un estado compatible para impuestos estatales y locales.',
    toastShare: 'Enlace copiado',
    toastSummary: 'Resumen copiado',
    toastImageSaved: 'Imagen guardada',
    toastImageFailed: 'No se pudo crear la imagen',
    promptShare: 'Copia tu enlace para compartir:',
    promptSummary: 'Copia tu resumen:',
    yourBreakdown: 'Desglose de tu pago',
    everyDollar: (gross: string) => `Cada dólar de tu sueldo bruto de ${gross}, detallado.`,
    colItem: 'Concepto',
    colPerPaycheck: 'Por cheque',
    colPerYear: 'Al año',
    footnote:
      'Los montos por cheque se redondean al centavo; los montos anuales usan totales sin redondear. Las estimaciones usan reglas federales y estatales de 2027, asumen un solo empleo y sin otros ingresos salvo que agregues datos del W-4, y no son asesoría fiscal.',
    seeMethodology: 'Ver metodología',
    mobileEstimated: 'Pago neto estimado',
    mobileBreakdown: 'Ver desglose',
    summaryTitle: 'Estimación de cheque de pago 2027',
    summaryGross: 'Sueldo bruto',
    summaryNet: 'Pago neto estimado',
    summaryTotal: 'Impuestos totales',
    summaryEffective: 'tasa efectiva',
    summaryPerYear: 'al año',
    summaryPerPaycheck: 'por cheque',
    summaryCalculated: 'Calculado con la calculadora 2027 en',
    buckets: {
      net: 'Pago neto',
      federal: 'Impuesto federal',
      fica: 'Seguro Social y Medicare',
      state: 'Estatal y licencias',
      local: 'Impuesto local',
      deductions: '401(k) y beneficios',
    },
  },
} as const;

/* ------------------------------------------------------------------ */
/* Calculator page chrome strings                                      */
/* ------------------------------------------------------------------ */

export const PAGE_TEXT = {
  en: {
    homeLabel: 'Home',
    figureKicker: 'The number to know',
    quickLabel: 'The short answer',
    onThisPage: 'On this page',
    sectionsLabel: 'sections',
    faqTitleSuffix: 'paycheck FAQs',
    faqLeadPrefix: 'Short, direct answers about',
    faqLeadSuffix: 'and 2027 take-home pay.',
    sourcesTitle: 'Sources and methodology',
    authorName: 'Texas Paycheck Calculator Editorial Team',
    authorText:
      'We build independent personal-finance tools and check every rate against IRS and state revenue department publications. No payroll provider or government agency sponsors this calculator.',
    authorLink: 'Learn more about us',
    disclaimer:
      'This calculator provides educational estimates only and is not tax, legal, financial or payroll advice. Your actual withholding depends on your employer’s payroll system, elections and personal circumstances.',
    relatedTitle: 'More from the Paycheck Desk',
    asideAria: 'On this page',
    indexTitle: 'Index',
    quickFactsTitle: '2027 quick facts',
    factWageBase: 'Social Security wage base',
    fact401k: '401(k) employee limit',
    factStdDeduction: 'Standard deduction (single)',
    factTopRate: 'Top federal rate',
    factsNote: 'Federal figures from IRS Publication 15-T (2027), IRS Notice 2026-66 and SSA.',
    helpTitle: 'Found an error?',
    helpText: 'We review rates every tax year. If something looks off, tell us and we will check it against the official source.',
    helpLink: 'Contact the editors',
    factsAria: 'Key 2027 tax fact',
    taxYearLabel: 'Tax year 2027',
    guidesTitle: 'Guides to read next',
    guidesAll: 'All paycheck guides →',
    inLanguage: 'en-US',
  },
  es: {
    homeLabel: 'Inicio',
    figureKicker: 'El dato clave',
    quickLabel: 'Respuesta corta',
    onThisPage: 'En esta página',
    sectionsLabel: 'secciones',
    faqTitleSuffix: 'preguntas frecuentes',
    faqLeadPrefix: 'Respuestas breves y directas sobre',
    faqLeadSuffix: 'y el pago neto de 2027.',
    sourcesTitle: 'Fuentes y metodología',
    authorName: 'Equipo editorial de Texas Paycheck Calculator',
    authorText:
      'Creamos herramientas independientes de finanzas personales y verificamos cada tasa con publicaciones del IRS y de las agencias de ingresos estatales. Ningún proveedor de nómina ni agencia gubernamental patrocina esta calculadora.',
    authorLink: 'Conoce más sobre nosotros',
    disclaimer:
      'Esta calculadora ofrece estimaciones educativas y no constituye asesoría fiscal, legal, financiera ni de nómina. La retención real depende del sistema de nómina de tu empleador, tus elecciones y tu situación personal.',
    relatedTitle: 'Más de The Paycheck Desk',
    asideAria: 'En esta página',
    indexTitle: 'Índice',
    quickFactsTitle: 'Datos rápidos de 2027',
    factWageBase: 'Base del Seguro Social',
    fact401k: 'Límite 401(k) del empleado',
    factStdDeduction: 'Deducción estándar (soltero)',
    factTopRate: 'Tasa federal máxima',
    factsNote: 'Cifras federales de la Publicación 15-T del IRS (2027), el Aviso 2026-66 del IRS y la SSA.',
    helpTitle: '¿Encontraste un error?',
    helpText: 'Revisamos las tasas cada año fiscal. Si algo no parece correcto, avísanos y lo verificaremos con la fuente oficial.',
    helpLink: 'Contacta al equipo editorial',
    factsAria: 'Dato fiscal clave de 2027',
    taxYearLabel: 'Año fiscal 2027',
    guidesTitle: 'Guías para seguir leyendo',
    guidesAll: 'Todas las guías →',
    inLanguage: 'es-US',
  },
} as const;

/* ------------------------------------------------------------------ */
/* Editorial page (guides) chrome strings                              */
/* ------------------------------------------------------------------ */

export const EDITORIAL_TEXT = {
  en: {
    homeLabel: 'Home',
    guidesLabel: 'Guides',
    taxYearLabel: 'Tax year 2027',
    figureKicker: 'The number to know',
    factsAria: 'Key 2027 tax fact',
    quickLabel: 'The short answer',
    onThisPage: 'On this page',
    sectionsLabel: 'sections',
    sourcesTitle: 'Sources and methodology',
    sourcesIntro: (kind: string) =>
      `This ${kind} uses 2027 federal withholding rules from IRS Publication 15-T, Social Security Administration limits and the state rules published by the relevant revenue agencies. Sources were reviewed on`,
    methodologyLink: 'methodology',
    methodologyText: 'for assumptions and limits.',
    authorName: 'Texas Paycheck Calculator Editorial Team',
    authorText:
      'We build independent personal-finance tools and check every rate against IRS and state revenue department publications. No payroll provider or government agency sponsors this page.',
    authorLink: 'Learn more about us',
    disclaimerTool:
      'This calculator provides educational estimates only and is not tax, legal, financial or payroll advice. Your actual result depends on your full financial situation and your employer’s payroll system. Last reviewed',
    disclaimerGuide:
      'This guide is general educational information only and is not tax, legal, financial or payroll advice. Your actual result depends on your full financial situation and your employer’s payroll system. Last reviewed',
    relatedTitle: 'More from the Paycheck Desk',
    asideAria: 'On this page',
    indexTitle: 'Index',
    quickFactsTitle: '2027 quick facts',
    factWageBase: 'Social Security wage base',
    fact401k: '401(k) employee limit',
    factStdDeduction: 'Standard deduction (single)',
    factTopRate: 'Top federal rate',
    factsNote: 'Federal figures from IRS Publication 15-T (2027), IRS Notice 2026-66 and SSA.',
    helpTitle: 'Found an error?',
    helpText: 'We review rates every tax year. If something looks off, tell us and we will check it against the official source.',
    helpLink: 'Contact the editors',
    inLanguage: 'en-US',
  },
  es: {
    homeLabel: 'Inicio',
    guidesLabel: 'Guías',
    taxYearLabel: 'Año fiscal 2027',
    figureKicker: 'El dato clave',
    factsAria: 'Dato fiscal clave de 2027',
    quickLabel: 'Respuesta corta',
    onThisPage: 'En esta página',
    sectionsLabel: 'secciones',
    sourcesTitle: 'Fuentes y metodología',
    sourcesIntro: (kind: string) =>
      `Esta ${kind} usa las reglas federales de retención de 2027 de la Publicación 15-T del IRS, los límites de la Administración del Seguro Social y las reglas estatales publicadas por las agencias de ingresos correspondientes. Las fuentes se revisaron el`,
    methodologyLink: 'metodología',
    methodologyText: 'para ver supuestos y límites.',
    authorName: 'Equipo editorial de Texas Paycheck Calculator',
    authorText:
      'Creamos herramientas independientes de finanzas personales y verificamos cada tasa con publicaciones del IRS y de las agencias de ingresos estatales. Ningún proveedor de nómina ni agencia gubernamental patrocina esta página.',
    authorLink: 'Conoce más sobre nosotros',
    disclaimerTool:
      'Esta calculadora ofrece estimaciones educativas y no constituye asesoría fiscal, legal, financiera ni de nómina. El resultado real depende de tu situación financiera completa y del sistema de nómina de tu empleador. Última revisión:',
    disclaimerGuide:
      'Esta guía es información educativa general y no constituye asesoría fiscal, legal, financiera ni de nómina. El resultado real depende de tu situación financiera completa y del sistema de nómina de tu empleador. Última revisión:',
    relatedTitle: 'Más de The Paycheck Desk',
    asideAria: 'En esta página',
    indexTitle: 'Índice',
    quickFactsTitle: 'Datos rápidos de 2027',
    factWageBase: 'Base del Seguro Social',
    fact401k: 'Límite 401(k) del empleado',
    factStdDeduction: 'Deducción estándar (soltero)',
    factTopRate: 'Tasa federal máxima',
    factsNote: 'Cifras federales de la Publicación 15-T del IRS (2027), el Aviso 2026-66 del IRS y la SSA.',
    helpTitle: '¿Encontraste un error?',
    helpText: 'Revisamos las tasas cada año fiscal. Si algo no parece correcto, avísanos y lo verificaremos con la fuente oficial.',
    helpLink: 'Contacta al equipo editorial',
    inLanguage: 'es-US',
  },
} as const;

/* ------------------------------------------------------------------ */
/* Header / footer / consent / trust strings                           */
/* ------------------------------------------------------------------ */

export const HEADER_TEXT = {
  en: {
    edition: 'The Paycheck Desk',
    taxYear: 'Tax Year 2027',
    wageBase: 'SS wage base',
    limit401k: '401(k) limit',
    reviewed: 'Sources reviewed',
    calculators: 'Calculators',
    tools: 'Tools',
    guides: 'Guides',
    methodology: 'Methodology',
    corrections: 'Corrections',
    cta: 'Calculate pay',
    indexTitle: 'Index of calculators',
    desks: (n: number) => `${n} desks · 2027 tax tables`,
    more: 'More from the desk',
    bonusTax: 'Bonus tax',
    compareOffers: 'Compare offers',
    impact401k: '401(k) impact',
    allGuides: 'All guides →',
    menuOpen: 'Open navigation menu',
    toolsMobile: 'Tools',
    guidesMobile: 'Guides',
    allGuidesMobile: 'All guides',
    disclaimerMobile: 'Disclaimer',
    openCalculator: 'Open the paycheck calculator',
    switchLabel: 'ES',
    switchAria: 'Ver esta página en español',
    lastReviewed: 'Dec 31, 2026',
  },
  es: {
    edition: 'The Paycheck Desk',
    taxYear: 'Año fiscal 2027',
    wageBase: 'Base Seguro Social',
    limit401k: 'Límite 401(k)',
    reviewed: 'Fuentes revisadas',
    calculators: 'Calculadoras',
    tools: 'Herramientas',
    guides: 'Guías',
    methodology: 'Metodología',
    corrections: 'Correcciones',
    cta: 'Calcular pago',
    indexTitle: 'Índice de calculadoras',
    desks: (n: number) => `${n} calculadoras · tablas 2027`,
    more: 'Más de la mesa',
    bonusTax: 'Impuesto de bonos',
    compareOffers: 'Comparar ofertas',
    impact401k: 'Impacto del 401(k)',
    allGuides: 'Todas las guías →',
    menuOpen: 'Abrir menú de navegación',
    toolsMobile: 'Herramientas',
    guidesMobile: 'Guías',
    allGuidesMobile: 'Todas las guías',
    disclaimerMobile: 'Aviso legal',
    openCalculator: 'Abrir la calculadora de cheque',
    switchLabel: 'EN',
    switchAria: 'View this page in English',
    lastReviewed: '1 ene 2027',
  },
} as const;

export const FOOTER_TEXT = {
  en: {
    tagline:
      'Clear, independent paycheck estimates for 2027. Every calculation runs in your browser — no signup, no salary data stored.',
    trustSources: 'Official 2027 sources',
    trustSignup: 'No signup required',
    calculators: 'Calculators',
    tools: 'Tools',
    guides: 'Guides',
    resources: 'Resources',
    allGuides: 'All guides',
    cookieSettings: 'Cookie settings',
    source15t: 'IRS Publication 15-T (2027)',
    sourceSsa: 'SSA wage base (2027)',
    llms: 'llms.txt for AI',
    copyright: 'Estimates only — not tax, legal or payroll advice.',
    taxYear: 'Tax year',
    reviewed: 'Sources reviewed',
  },
  es: {
    tagline:
      'Estimaciones claras e independientes de cheque de pago para 2027. Todo el cálculo ocurre en tu navegador — sin registro y sin guardar tu salario.',
    trustSources: 'Fuentes oficiales 2027',
    trustSignup: 'Sin registro',
    calculators: 'Calculadoras',
    tools: 'Herramientas',
    guides: 'Guías',
    resources: 'Recursos',
    allGuides: 'Todas las guías',
    cookieSettings: 'Configuración de cookies',
    source15t: 'Publicación 15-T del IRS (2027)',
    sourceSsa: 'Base del Seguro Social (2027)',
    llms: 'llms.txt para IA',
    copyright: 'Solo estimaciones — no es asesoría fiscal, legal ni de nómina.',
    taxYear: 'Año fiscal',
    reviewed: 'Fuentes revisadas',
  },
} as const;

export const CONSENT_TEXT = {
  en: {
    kicker: 'Privacy choice',
    title: 'Analytics cookies',
    body:
      'We use Google Tag Manager for anonymous traffic measurement. Your calculator inputs stay in your browser and are never sent to us. Choose whether analytics storage is allowed.',
    link: 'Read the privacy policy',
    linkHref: '/privacy-policy/',
    reject: 'Reject non-essential',
    accept: 'Accept analytics',
  },
  es: {
    kicker: 'Tu privacidad',
    title: 'Cookies de analítica',
    body:
      'Usamos Google Tag Manager para medir tráfico de forma anónima. Los datos de tu calculadora se quedan en tu navegador y nunca se nos envían. Elige si permites el almacenamiento de analítica.',
    link: 'Lee la política de privacidad',
    linkHref: '/es/privacidad/',
    reject: 'Rechazar no esenciales',
    accept: 'Aceptar analítica',
  },
} as const;

export const TRUST_TEXT = {
  en: {
    homeLabel: 'Home',
    eyebrowDefault: 'About this site',
    footerTitle: 'Ready to run your numbers?',
    footerText: 'Try the free 2027 paycheck calculator for Texas, Florida, NYC and 27 more states.',
    footerCta: 'Open the calculator',
    calculatorHref: '/#calculator',
    inLanguage: 'en-US',
  },
  es: {
    homeLabel: 'Inicio',
    eyebrowDefault: 'Sobre este sitio',
    footerTitle: '¿Listo para calcular tus números?',
    footerText: 'Prueba la calculadora gratuita de cheque de pago 2027 para Texas, Florida, NYC y 27 estados más.',
    footerCta: 'Abrir la calculadora',
    calculatorHref: '/es/#calculator',
    inLanguage: 'es-US',
  },
} as const;
