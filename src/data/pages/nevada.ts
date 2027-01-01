import { buildStatePage } from '../statePageBuilder';
import { quickFigure } from '../../lib/examples';
import { money } from '../../lib/format';

const r60 = quickFigure('NV').result;
const r100 = quickFigure('NV', 100000).result;

export const nevada = buildStatePage({
  slug: 'nevada-paycheck-calculator',
  stateKey: 'NV',
  stateName: 'Nevada',
  title: 'Nevada Paycheck Calculator 2027 – No State Income Tax',
  description:
    'Free Nevada paycheck calculator for 2027. Nevada has no state income tax on wages — estimate take-home pay after federal income tax, Social Security and Medicare.',
  heroLead:
    'Nevada does not tax wages. Enter your salary to see your 2027 take-home pay after federal income tax, Social Security and Medicare — with no state or local income tax subtracted.',
  heroFact: {
    value: '0%',
    label: 'Nevada state wage income tax',
    note: 'No state or local wage income tax. Federal income tax and FICA only.',
  },
  quickLead:
    'Nevada has no state income tax on wages, so a Nevada paycheck only has federal income tax, Social Security and Medicare withheld.',
  taxSummary: 'federal income tax, Social Security and Medicare',
  stateTaxLabel: 'Nevada income tax',
  paycheckIntro:
    'A 2027 Nevada paycheck is simple: federal income tax, Social Security and Medicare. Nevada does not impose a state income tax on wages, and there is no local wage income tax or employee-paid state leave contribution.',
  stateTaxCard:
    'No Nevada state income tax on wages. Employers do not withhold state income tax from Nevada paychecks.',
  localCard:
    'No Nevada city or county wage income tax and no employee-paid state family leave or disability deduction.',
  localTaxHtml: `
    <p>Nevada has <strong>no local income tax</strong> on wages. Cities and counties do not withhold a local earnings tax, and Nevada does not collect an employee-paid state disability or paid family leave contribution from paychecks. State unemployment insurance is paid by employers, not withheld from employees.</p>
    <p>Because there is no Nevada income tax return for wages, your only paycheck withholding is federal: income tax under <strong>Form W-4</strong>, Social Security and Medicare. That also makes Nevada one of the highest take-home states at any salary.</p>
  `,
  rateTableTitle: 'Nevada wage taxes for 2027',
  rateIntro:
    'Nevada’s Constitution prohibits a state income tax on individuals, so the state wage income tax rate is <strong>0%</strong> for 2027. There is no local income tax and no employee-paid state leave deduction; federal income tax and FICA still apply.',
  rateTableHtml: `
    <div class="table-wrap"><table>
      <thead><tr><th>Nevada 2027 item</th><th>Amount</th></tr></thead>
      <tbody>
        <tr><td>State income tax on wages</td><td class="num">0%</td></tr>
        <tr><td>Local wage income tax</td><td class="num">None</td></tr>
        <tr><td>Employee state leave / disability contribution</td><td class="num">None</td></tr>
        <tr><td>Federal income tax</td><td class="num">IRS 2027 Form W-4 tables</td></tr>
        <tr><td>Social Security (6.2%) and Medicare (1.45%)</td><td class="num">$192,300 Social Security wage base</td></tr>
      </tbody>
    </table></div>
    <p class="note">Nevada employers pay state unemployment insurance, but it is not deducted from employee wages. The calculator still applies the 2027 federal percentage-method withholding tables and FICA.</p>
  `,
  rateExplanationHtml: `
    <p>For a single worker earning $60,000, Nevada take-home pay is about <strong>${money(r60.netAnnual)}</strong> a year, or <strong>${money(r60.netPerPeriod)}</strong> every two weeks, after federal income tax and FICA. At $100,000, take-home is about <strong>${money(r100.netAnnual)}</strong> a year.</p>
    <p>New York City, Maryland or California workers earning the same salary keep thousands less because of state and local taxes. In Nevada, the only withholding besides federal income tax is Social Security and Medicare.</p>
  `,
  withholdingHtml: `
    <p>Nevada employers do not withhold state income tax and there is no Nevada withholding certificate. Your only withholding form is the federal <strong>Form W-4</strong>, which sets federal income tax withholding. Social Security and Medicare are withheld at the standard 2027 FICA rates up to the $192,300 Social Security wage base.</p>
    <p>Pre-tax benefits still matter for federal taxes: traditional 401(k) deferrals reduce federal income tax but not FICA; Section 125 health premiums and HSA/FSA contributions reduce both federal income tax and FICA. There is no state tax effect because Nevada does not tax wages.</p>
  `,
  retirementNote:
    'Nevada does not tax wages or retirement plan deferrals, so a traditional 401(k) affects only federal taxes here: it lowers federal income tax but not Social Security or Medicare. Section 125 health premiums and HSA/FSA contributions lower both federal income tax and FICA.',
  examplesNote:
    'Single filer, paid every two weeks, no pre-tax deductions. Nevada has no state income tax, no local wage income tax and no employee-paid state leave deduction, so only federal income tax and FICA are subtracted.',
  sources: [
    {
      label: 'Nevada Department of Taxation',
      url: 'https://tax.nv.gov/',
    },
    {
      label: 'Nevada Department of Taxation: taxes administered',
      url: 'https://tax.nv.gov/TaxTypes/',
    },
  ],
  faqRate: {
    question: 'Does Nevada have a state income tax?',
    answer:
      'No. Nevada does not impose a state income tax on wages or other individual income. Employers do not withhold Nevada income tax from paychecks, and there is no state income tax return for wages. Only federal income tax and FICA are withheld from a Nevada paycheck.',
  },
  faqLocal: {
    question: 'Does Nevada have local income taxes or paid leave deductions?',
    answer:
      'No. Nevada cities and counties do not levy a wage income tax, and employees do not pay a Nevada state family leave or disability payroll deduction. Nevada employers pay unemployment insurance, but it is not withheld from employee pay.',
  },
  related: ['', 'tennessee-paycheck-calculator', 'washington-paycheck-calculator', 'florida-paycheck-calculator'],
});
