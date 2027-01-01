import { buildStatePage } from '../statePageBuilder';
import { quickFigure } from '../../lib/examples';
import { money } from '../../lib/format';

const r60 = quickFigure('KS').result;
const r100 = quickFigure('KS', 100000).result;

export const kansas = buildStatePage({
  slug: 'kansas-paycheck-calculator',
  stateKey: 'KS',
  stateName: 'Kansas',
  title: 'Kansas Paycheck Calculator 2027 – 5.2% & 5.58% Income Tax',
  description:
    'Free Kansas paycheck calculator for 2027. Estimate take-home pay after Kansas’s 5.2% and 5.58% income tax brackets, the $3,605 standard deduction, personal exemption, federal tax and FICA.',
  heroLead:
    'Kansas taxes the first $23,000 of taxable income at 5.2% and the rest at 5.58% for single filers in 2027, with no rate cut scheduled for the year. Enter your salary to see Kansas tax, federal withholding and FICA.',
  heroFact: {
    value: '5.58%',
    label: 'Top Kansas income tax rate for 2027',
    note: 'Applies above $23,000 of Kansas taxable income ($46,000 joint). No rate reduction for 2027.',
  },
  quickLead:
    'Kansas taxes the first $23,000 of taxable income at 5.2% and the rest at 5.58% for single filers in 2027, after a $3,605 standard deduction and a $9,160 personal exemption.',
  taxSummary: 'federal income tax, Kansas income tax, Social Security and Medicare',
  stateTaxLabel: 'Kansas income tax',
  paycheckIntro:
    'A 2027 Kansas paycheck has three withholding layers: federal income tax, Kansas income tax and FICA. Kansas uses two income tax rates, a standard deduction and a personal exemption that is much larger than most states’ exemptions. There is no local wage income tax.',
  stateTaxCard:
    'Two rates for 2027: 5.2% up to $23,000 of taxable income ($46,000 joint) and 5.58% above. Standard deduction is $3,605 single, $4,120 married filing separately, $6,180 head of household or $8,240 joint; personal exemption is $9,160 single/MFS/HOH plus an extra $2,320 for head of household, or $18,320 joint.',
  localCard:
    'No Kansas city or county wage income tax and no employee-paid state family leave or disability deduction.',
  localTaxHtml: `
    <p>Kansas has <strong>no local income tax</strong> on wages and no employee-paid state disability or paid family leave deduction. Your Kansas withholding is state income tax only, alongside federal income tax and FICA. Cities and counties raise revenue through property and sales taxes rather than paycheck withholding.</p>
    <p>The Kansas Department of Revenue certified in Notice 26-11 that no automatic income tax rate reduction applies for tax year 2027. The 5.2% and 5.58% rates, bracket thresholds, standard deduction and personal exemption remain unchanged from 2026.</p>
  `,
  rateTableTitle: 'Kansas income tax rates and deductions for 2027',
  rateIntro:
    'Kansas has had a two-rate individual income tax since 2024: <strong>5.2% and 5.58%</strong>. The rates and fixed dollar amounts carry into 2027 with no inflation adjustment and no certified rate cut. Kansas also allows a large personal exemption and an extra exemption for head of household filers.',
  rateTableHtml: `
    <div class="table-wrap"><table>
      <thead><tr><th>Kansas 2027 item</th><th>Single / MFS / HOH</th><th>Married filing jointly</th></tr></thead>
      <tbody>
        <tr><td>Lower rate</td><td class="num">5.2% up to $23,000</td><td class="num">5.2% up to $46,000</td></tr>
        <tr><td>Upper rate</td><td class="num">5.58% over $23,000</td><td class="num">5.58% over $46,000</td></tr>
        <tr><td>Standard deduction</td><td class="num">$3,605 single · $4,120 MFS · $6,180 HOH</td><td class="num">$8,240</td></tr>
        <tr><td>Personal exemption</td><td class="num">$9,160 (+ $2,320 extra for HOH)</td><td class="num">$18,320</td></tr>
        <tr><td>Dependent exemption</td><td class="num">$2,320 each (not modeled)</td><td class="num">$2,320 each (not modeled)</td></tr>
        <tr><td>Local wage income tax</td><td class="num">None</td><td class="num">None</td></tr>
      </tbody>
    </table></div>
    <p class="note">The calculator subtracts the standard deduction and personal exemption (including the extra $2,320 for head of household) before applying the two rates. Dependent exemptions, age 65/blind additions and other credits are not modeled. Kansas has not published separate 2027 withholding tables because rates and deductions are unchanged from the 2024 law.</p>
  `,
  rateExplanationHtml: `
    <p>For a single worker earning $60,000, Kansas taxable income is $47,235 after the $3,605 standard deduction and $9,160 personal exemption. Kansas income tax is <strong>${money(r60.stateIncomeTax)}</strong>. At $100,000, state tax is about <strong>${money(r100.stateIncomeTax)}</strong>.</p>
    <p>Most middle-income Kansas workers reach the 5.58% bracket once taxable income passes $23,000 ($46,000 joint), so the difference between the two rates is small at typical salaries. The larger personal exemption is what keeps Kansas tax lower than the top rate alone suggests.</p>
  `,
  withholdingHtml: `
    <p>Kansas employees complete <strong>Form K-4</strong> to claim withholding allowances; federal withholding follows <strong>Form W-4</strong>. In the Kansas withholding tables, the personal exemption is built into the standard allowance ($9,160 for single, head of household or married filing separately, $18,320 for married filing jointly), and head of household filers can claim an extra $2,320 allowance. The calculator assumes the standard personal exemption plus the head of household extra, with no dependents.</p>
    <p>Kansas starts from federal adjusted gross income, so traditional 401(k) deferrals, Section 125 health premiums and HSA/FSA contributions generally reduce Kansas taxable wages as well as federal wages. This calculator applies the same pre-tax wage base for federal and Kansas withholding.</p>
  `,
  retirementNote:
    'Kansas generally follows federal treatment of traditional 401(k) deferrals, Section 125 health premiums and HSA/FSA contributions, so these payroll deductions reduce Kansas taxable wages as well as federal wages. Traditional 401(k) deferrals do not reduce Social Security or Medicare.',
  examplesNote:
    'Single filer, paid every two weeks, no pre-tax deductions. Includes Kansas’s 2027 rates of 5.2% and 5.58%, the $3,605 standard deduction and the $9,160 personal exemption. Head of household adds a $2,320 exemption. No local income tax.',
  sources: [
    {
      label: 'Kansas Department of Revenue: 2027 individual estimated tax form K-40ES',
      url: 'https://www.ksrevenue.gov/pdf/k-40es27.pdf',
    },
    {
      label: 'Kansas Department of Revenue: KW-100 Kansas withholding tax guide',
      url: 'https://www.ksrevenue.gov/kw100.html',
    },
    {
      label: 'Kansas Department of Revenue: 2026 legislative update (2027 rates and deductions)',
      url: 'https://www.ksrevenue.gov/pdf/2026LegChangesPresentation.pdf',
    },
  ],
  faqRate: {
    question: 'What are Kansas’s income tax rates for 2027?',
    answer:
      'Kansas has two individual income tax rates for 2027: 5.2% on taxable income up to $23,000 for single, head of household and married filing separately filers, and 5.58% above that. For married filing jointly the 5.2% bracket runs to $46,000 and 5.58% applies above. The standard deduction is $3,605 single, $4,120 married filing separately, $6,180 head of household or $8,240 joint, and the personal exemption is $9,160 ($18,320 joint) plus an extra $2,320 for head of household. The Department of Revenue certified no rate reduction for tax year 2027.',
  },
  faqLocal: {
    question: 'Does Kansas have local income taxes or paid leave deductions?',
    answer:
      'No. Kansas has no city or county wage income tax and no employee-paid state family leave or disability payroll deduction. Kansas withholding is state income tax only, alongside federal income tax and FICA.',
  },
  related: ['', 'colorado-paycheck-calculator', 'oklahoma-paycheck-calculator', 'iowa-paycheck-calculator'],
});
