import { money, money0, number0 } from './format';
import { createDefaultInput } from './defaults';
import {
  calculatePaycheck,
  STATE_NAMES,
  type FilingStatus,
  type NyResidency,
  type StateKey,
} from './tax';

export interface ExampleSpec {
  state: StateKey;
  salaries?: number[];
  filingStatus?: FilingStatus;
  nyResidency?: NyResidency;
  /** Optional note replacing the default assumptions note. */
  note?: string;
}

const DEFAULT_SALARIES = [40000, 60000, 75000, 100000];

function exampleRow(spec: ExampleSpec, salary: number): string[] {
  const input = {
    ...createDefaultInput(spec.state),
    annualSalary: salary,
    filingStatus: spec.filingStatus ?? 'single',
    nyResidency: spec.nyResidency ?? createDefaultInput(spec.state).nyResidency,
  };
  const r = calculatePaycheck(input);
  const fica = r.socialSecurity + r.medicare + r.additionalMedicare;
  const stateLocal = r.stateIncomeTax + r.localTax + r.stateLeave;
  return [
    money0(salary),
    money(r.federalIncomeTax),
    money(fica),
    stateLocal > 0 ? money(stateLocal) : '—',
    money(r.netAnnual),
    money(r.netPerPeriod),
  ];
}

export function buildExamplesTable(spec: ExampleSpec): string {
  const salaries = spec.salaries?.length ? spec.salaries : DEFAULT_SALARIES;
  const rows = salaries
    .map((salary) => {
      const cells = exampleRow(spec, salary);
      return `<tr>${cells
        .map((cell, index) => `<td${index > 0 ? ' class="num"' : ''}>${cell}</td>`)
        .join('')}</tr>`;
    })
    .join('');

  const note =
    spec.note ??
    'Single filer, paid every two weeks, with no pre-tax deductions. “State &amp; local” includes state income tax, local taxes, and state disability or paid-leave contributions where applicable; city or school district taxes are excluded unless noted.';

  return `<div class="table-wrap"><table class="example-table">
<thead><tr><th scope="col">Annual salary</th><th scope="col">Federal income tax</th><th scope="col">Social Security + Medicare</th><th scope="col">State &amp; local</th><th scope="col">Take-home per year</th><th scope="col">Take-home per paycheck</th></tr></thead>
<tbody>${rows}</tbody>
</table></div><p class="note">${note}</p>`;
}

export function buildStateComparisonTable(): string {
  const states: StateKey[] = [
    'TX', 'FL', 'NYC', 'IL', 'OH', 'MI', 'CO', 'OR',
    'CA', 'NJ', 'GA', 'AZ', 'PA', 'NC', 'VA', 'WA', 'MA', 'MD',
    'CT', 'UT', 'IA', 'KY', 'LA', 'NV', 'TN', 'IN', 'OK', 'SC', 'AL', 'KS',
  ];
  const rows = states
    .map((state) => {
      const r = calculatePaycheck({
        ...createDefaultInput(state),
        annualSalary: 60000,
        filingStatus: 'single',
        nyResidency: 'nyc',
      });
      const stateLocal = r.stateIncomeTax + r.localTax + r.stateLeave;
      return `<tr><td><strong>${STATE_NAMES[state]}</strong></td><td class="num">${
        stateLocal > 0 ? money(stateLocal) : '—'
      }</td><td class="num">${money(r.totalTaxes)}</td><td class="num">${money(r.netAnnual)}</td><td class="num">${money(r.netPerPeriod)}</td></tr>`;
    })
    .join('');

  return `<div class="table-wrap"><table class="example-table">
<thead><tr><th scope="col">State</th><th scope="col">State, local &amp; leave</th><th scope="col">Total taxes</th><th scope="col">Take-home per year</th><th scope="col">Every 2 weeks</th></tr></thead>
<tbody>${rows}</tbody>
</table></div><p class="note">$60,000 salary, single filer, paid every two weeks, no pre-tax deductions. New York City includes NYC resident tax, NY Paid Family Leave and disability. Colorado includes FAMLI; Washington includes PFML and WA Cares; Massachusetts includes PFML; Maryland includes FAMLI and a default 3.0% county rate; Connecticut includes 0.5% Paid Leave; New Jersey includes TDI, FLI, UI and WF/SWF. Oregon includes Paid Leave Oregon and the Statewide Transit Tax. California includes SDI. Pennsylvania includes a default 1% local EIT. Indiana, Kentucky and Alabama use no county, city or occupational tax unless entered; South Carolina uses its 2027 withholding formula. Ohio and Michigan examples exclude city and school district taxes. Rounding may vary by a few cents.</p>`;
}

/** Compact example used inside prose, e.g. "$60,000 salary" figures. */
export function quickFigure(state: StateKey, salary = 60000, overrides: Record<string, unknown> = {}) {
  const r = calculatePaycheck({
    ...createDefaultInput(state),
    annualSalary: salary,
    ...overrides,
  });
  return {
    result: r,
    netPerPeriod: money(r.netPerPeriod),
    netAnnual: money(r.netAnnual),
    totalTaxes: money(r.totalTaxes),
  };
}

export { number0 };
