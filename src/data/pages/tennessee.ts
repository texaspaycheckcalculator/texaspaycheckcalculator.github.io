import { buildStatePage } from '../statePageBuilder';
import { quickFigure } from '../../lib/examples';
import { money } from '../../lib/format';

const r60 = quickFigure('TN').result;
const r100 = quickFigure('TN', 100000).result;

export const tennessee = buildStatePage({
  slug: 'tennessee-paycheck-calculator',
  stateKey: 'TN',
  stateName: 'Tennessee',
  title: 'Tennessee Paycheck Calculator 2027 – No State Income Tax on Wages',
  description:
    'Free Tennessee paycheck calculator for 2027. Tennessee does not tax wages — estimate take-home pay after federal income tax, Social Security and Medicare.',
  heroLead:
    'Tennessee does not tax wages. Enter your salary to see your 2027 take-home pay after federal income tax, Social Security and Medicare — with no state income tax or state leave deduction subtracted.',
  heroFact: {
    value: '0%',
    label: 'Tennessee state wage income tax',
    note: 'No state income tax on wages and no local wage tax. Federal income tax and FICA only.',
  },
  quickLead:
    'Tennessee does not tax wages, so a Tennessee paycheck only has federal income tax, Social Security and Medicare withheld.',
  taxSummary: 'federal income tax, Social Security and Medicare',
  stateTaxLabel: 'Tennessee income tax',
  paycheckIntro:
    'A 2027 Tennessee paycheck is straightforward: federal income tax, Social Security and Medicare. Tennessee does not tax wages, and there is no local wage income tax or employee-paid state leave contribution.',
  stateTaxCard:
    'No Tennessee state income tax on wages. Employers do not withhold state income tax from Tennessee paychecks.',
  localCard:
    'No Tennessee city or county wage income tax and no employee-paid state family leave or disability deduction.',
  localTaxHtml: `
    <p>Tennessee has <strong>no local wage income tax</strong>. Cities may levy business taxes on companies, but those are not withheld from employees’ wages, and there is no county or city earnings tax on paychecks. Tennessee also does not collect an employee-paid state disability or paid family leave contribution.</p>
    <p>Tennessee once taxed interest and dividends through the Hall income tax, but that tax was fully repealed and never applied to wages. For employees, the only paycheck withholdings are federal income tax, Social Security and Medicare.</p>
  `,
  rateTableTitle: 'Tennessee wage taxes for 2027',
  rateIntro:
    'Tennessee does not impose a state income tax on wages, so the state wage tax rate is <strong>0%</strong> for 2027. There is no local income tax and no employee-paid state leave deduction; federal income tax and FICA still apply.',
  rateTableHtml: `
    <div class="table-wrap"><table>
      <thead><tr><th>Tennessee 2027 item</th><th>Amount</th></tr></thead>
      <tbody>
        <tr><td>State income tax on wages</td><td class="num">0%</td></tr>
        <tr><td>Local wage income tax</td><td class="num">None</td></tr>
        <tr><td>Employee state leave / disability contribution</td><td class="num">None</td></tr>
        <tr><td>Federal income tax</td><td class="num">IRS 2027 Form W-4 tables</td></tr>
        <tr><td>Social Security (6.2%) and Medicare (1.45%)</td><td class="num">$192,300 Social Security wage base</td></tr>
      </tbody>
    </table></div>
    <p class="note">Tennessee has no individual income tax return for wages. The calculator applies the 2027 federal percentage-method withholding tables and FICA.</p>
  `,
  rateExplanationHtml: `
    <p>For a single worker earning $60,000, Tennessee take-home pay is about <strong>${money(r60.netAnnual)}</strong> a year, or <strong>${money(r60.netPerPeriod)}</strong> every two weeks, after federal income tax and FICA. At $100,000, take-home is about <strong>${money(r100.netAnnual)}</strong> a year.</p>
    <p>Workers in states with income taxes — such as Georgia, North Carolina or Virginia — keep less from the same salary. In Tennessee, the only withholdings are federal income tax and FICA.</p>
  `,
  withholdingHtml: `
    <p>Tennessee employers do not withhold state income tax and there is no Tennessee withholding certificate. Your only withholding form is the federal <strong>Form W-4</strong>, which sets federal income tax withholding. Social Security and Medicare follow the 2027 FICA rates and the $192,300 Social Security wage base.</p>
    <p>Pre-tax benefits still affect federal withholding: traditional 401(k) deferrals reduce federal income tax but not FICA; Section 125 health premiums and HSA/FSA contributions reduce both federal income tax and FICA. There is no state tax effect because Tennessee does not tax wages.</p>
  `,
  retirementNote:
    'Tennessee does not tax wages or retirement plan deferrals, so a traditional 401(k) affects only federal taxes here: it lowers federal income tax but not Social Security or Medicare. Section 125 health premiums and HSA/FSA contributions lower both federal income tax and FICA.',
  examplesNote:
    'Single filer, paid every two weeks, no pre-tax deductions. Tennessee has no state income tax on wages, no local wage income tax and no employee-paid state leave deduction, so only federal income tax and FICA are subtracted.',
  sources: [
    {
      label: 'Tennessee Department of Revenue',
      url: 'https://www.tn.gov/revenue.html',
    },
    {
      label: 'Tennessee Department of Revenue: taxes and tax types',
      url: 'https://www.tn.gov/revenue/taxes.html',
    },
  ],
  faqRate: {
    question: 'Does Tennessee have a state income tax?',
    answer:
      'No. Tennessee does not tax wages. The state’s former Hall income tax on interest and dividends was fully repealed and never applied to wages, so a Tennessee paycheck has no state income tax withholding. Only federal income tax, Social Security and Medicare are withheld.',
  },
  faqLocal: {
    question: 'Does Tennessee have local income taxes or paid leave deductions?',
    answer:
      'No. Tennessee cities and counties do not levy a wage income tax. Some cities charge business taxes to employers, but those are not withheld from employee wages, and Tennessee does not collect an employee-paid state family leave or disability deduction.',
  },
  related: ['', 'florida-paycheck-calculator', 'nevada-paycheck-calculator', 'kentucky-paycheck-calculator'],
});
