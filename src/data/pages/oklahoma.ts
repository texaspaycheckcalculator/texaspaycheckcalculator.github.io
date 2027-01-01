import { buildStatePage } from '../statePageBuilder';
import { quickFigure } from '../../lib/examples';
import { money } from '../../lib/format';

const r40 = quickFigure('OK', 40000).result;
const r60 = quickFigure('OK').result;
const r100 = quickFigure('OK', 100000).result;

export const oklahoma = buildStatePage({
  slug: 'oklahoma-paycheck-calculator',
  stateKey: 'OK',
  stateName: 'Oklahoma',
  title: 'Oklahoma Paycheck Calculator 2027 – 0% to 4.5% Income Tax Brackets',
  description:
    'Free Oklahoma paycheck calculator for 2027. Estimate take-home pay after Oklahoma’s 0%–4.5% income tax brackets, $6,350 standard deduction, personal exemption, federal tax and FICA.',
  heroLead:
    'Oklahoma taxes taxable income at 0%, 2.5%, 3.5% and 4.5% in 2027. Enter your salary to see Oklahoma income tax after the standard deduction and personal exemption, plus federal withholding and FICA.',
  heroFact: {
    value: '4.5%',
    label: 'Top Oklahoma income tax rate for 2027',
    note: 'First $3,750 of taxable income is tax-free for single filers; $7,500 for joint and head of household.',
  },
  quickLead:
    'Oklahoma taxes taxable income at 0%, 2.5%, 3.5% and 4.5% in 2027, after a $6,350 standard deduction and a $1,000 personal exemption for single filers.',
  taxSummary: 'federal income tax, Oklahoma income tax, Social Security and Medicare',
  stateTaxLabel: 'Oklahoma income tax',
  paycheckIntro:
    'A 2027 Oklahoma paycheck has three withholding layers: federal income tax, Oklahoma income tax and FICA. Oklahoma uses four graduated brackets with a zero-rate band at the bottom, plus a standard deduction and a $1,000 personal exemption. There is no local wage income tax.',
  stateTaxCard:
    'Four brackets: 0% on the first $3,750 of taxable income ($7,500 joint/HOH), then 2.5% to $4,900 ($9,800 joint/HOH), 3.5% to $7,200 ($14,400), and 4.5% above. Standard deduction is $6,350 single / $9,350 HOH / $12,700 joint, plus $1,000 per personal exemption.',
  localCard:
    'No Oklahoma city or county wage income tax and no employee-paid state family leave or disability deduction.',
  localTaxHtml: `
    <p>Oklahoma has <strong>no local income tax</strong> on wages — cities and counties do not withhold an earnings tax, and the state does not collect an employee-paid disability or paid family leave contribution. Your Oklahoma withholding is limited to state income tax, alongside federal income tax and FICA.</p>
    <p>Oklahoma tax returns also offer credits such as the earned income credit and child tax credit that are not part of payroll withholding. The calculator estimates the withholding formula using the standard deduction, personal exemptions and bracket table.</p>
  `,
  rateTableTitle: 'Oklahoma income tax brackets and deductions for 2027',
  rateIntro:
    'Oklahoma kept its 2026 rate schedule for 2027: <strong>0%, 2.5%, 3.5% and 4.5%</strong>. The standard deduction is fixed in statute at $6,350 for single or married filing separately and $12,700 joint, with $9,350 for head of household, and each personal exemption is worth $1,000.',
  rateTableHtml: `
    <div class="table-wrap"><table>
      <thead><tr><th>Oklahoma taxable income</th><th>Single / MFS rate</th><th>Joint / HOH threshold</th></tr></thead>
      <tbody>
        <tr><td>First band</td><td class="num">0% up to $3,750</td><td class="num">0% up to $7,500</td></tr>
        <tr><td>Second band</td><td class="num">2.5% — $3,750 to $4,900</td><td class="num">2.5% — $7,500 to $9,800</td></tr>
        <tr><td>Third band</td><td class="num">3.5% — $4,900 to $7,200</td><td class="num">3.5% — $9,800 to $14,400</td></tr>
        <tr><td>Top band</td><td class="num">4.5% over $7,200</td><td class="num">4.5% over $14,400</td></tr>
        <tr><td>Standard deduction</td><td class="num">$6,350</td><td class="num">Joint $12,700 · HOH $9,350</td></tr>
        <tr><td>Personal exemption</td><td class="num">$1,000</td><td class="num">$1,000 each ($2,000 joint)</td></tr>
      </tbody>
    </table></div>
    <p class="note">The calculator subtracts the standard deduction and $1,000 per personal exemption (one for single, MFS or HOH; two for married filing jointly). Dependent exemptions, the child tax credit and other credits are not modeled. No automatic rate cut takes effect for 2027; a revenue-triggered reduction could be considered for 2028 at the earliest.</p>
  `,
  rateExplanationHtml: `
    <p>For a single worker earning $60,000, Oklahoma taxable income is $52,650 after the $6,350 standard deduction and $1,000 personal exemption. Oklahoma income tax is <strong>${money(r60.stateIncomeTax)}</strong>. At $40,000, state tax is about <strong>${money(r40.stateIncomeTax)}</strong>; at $100,000, about <strong>${money(r100.stateIncomeTax)}</strong>.</p>
    <p>Oklahoma’s zero-rate band and graduated brackets make the state tax progressive at lower incomes, but the 4.5% top rate applies to most of the taxable income of middle- and higher-earning workers.</p>
  `,
  withholdingHtml: `
    <p>Oklahoma employees can file <strong>Form OK-W-4</strong> to claim withholding allowances. Each allowance is worth the $1,000 personal exemption. Federal withholding follows <strong>Form W-4</strong>. If no Oklahoma form is filed, employers generally withhold as single with no allowances; the calculator assumes you claim your own exemption (one allowance for single/MFS/HOH, two for married filing jointly).</p>
    <p>Oklahoma starts from federal adjusted gross income, so traditional 401(k) deferrals, Section 125 health premiums and HSA/FSA contributions generally reduce Oklahoma taxable wages as well as federal wages. This calculator applies the same pre-tax wage base for federal and Oklahoma withholding.</p>
  `,
  retirementNote:
    'Oklahoma generally follows federal treatment of traditional 401(k) deferrals, Section 125 health premiums and HSA/FSA contributions, so these payroll deductions reduce Oklahoma taxable wages as well as federal wages. Traditional 401(k) deferrals do not reduce Social Security or Medicare.',
  examplesNote:
    'Single filer, paid every two weeks, no pre-tax deductions. Includes Oklahoma’s 2027 brackets (0%, 2.5%, 3.5%, 4.5%), the $6,350 single standard deduction and one $1,000 personal exemption. No local income tax.',
  sources: [
    {
      label: 'Oklahoma Tax Commission: 2027 withholding tables (Packet OW-2)',
      url: 'https://oklahoma.gov/content/dam/ok/en/tax/documents/resources/publications/businesses/withholding-tables/WHTables-2027.pdf',
    },
    {
      label: 'Oklahoma Tax Commission: 2027 individual estimated tax worksheet',
      url: 'https://oklahoma.gov/content/dam/ok/en/tax/documents/forms/software-developers/DevOW-8-ES-27.pdf',
    },
  ],
  faqRate: {
    question: 'What are Oklahoma’s income tax rates for 2027?',
    answer:
      'Oklahoma’s individual income tax rates are 0%, 2.5%, 3.5% and 4.5% for 2027, unchanged from 2026. The first $3,750 of taxable income is taxed at 0% for single filers ($7,500 for married filing jointly and head of household), then 2.5% to $4,900, 3.5% to $7,200 and 4.5% above ($9,800 and $14,400 for joint/HOH). The standard deduction is $6,350 single, $9,350 head of household or $12,700 joint, plus $1,000 per personal exemption.',
  },
  faqLocal: {
    question: 'Does Oklahoma have local income taxes or paid leave deductions?',
    answer:
      'No. Oklahoma has no city or county wage income tax and no employee-paid state family leave or disability payroll deduction. Oklahoma withholding consists only of the state income tax, alongside federal income tax and FICA.',
  },
  related: ['', 'kansas-paycheck-calculator', 'tennessee-paycheck-calculator', 'louisiana-paycheck-calculator'],
});
