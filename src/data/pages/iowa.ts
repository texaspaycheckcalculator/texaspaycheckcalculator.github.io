import { buildStatePage } from '../statePageBuilder';
import { quickFigure } from '../../lib/examples';
import { money } from '../../lib/format';

const r60 = quickFigure('IA').result;
const r100 = quickFigure('IA', 100000).result;

export const iowa = buildStatePage({
  slug: 'iowa-paycheck-calculator',
  stateKey: 'IA',
  stateName: 'Iowa',
  title: 'Iowa Paycheck Calculator 2027 – 3.8% Flat Income Tax',
  description:
    'Free Iowa paycheck calculator for 2027. Estimate take-home pay after Iowa’s 3.8% flat income tax, the 2027 withholding deduction, federal tax and FICA.',
  heroLead:
    'Iowa taxes wages at a flat 3.8% in 2027 after an inflation-adjusted withholding deduction. Enter your salary to see Iowa tax, federal withholding and FICA together.',
  heroFact: {
    value: '3.8%',
    label: 'Iowa flat income tax rate for 2027',
    note: 'Withholding deducts $13,400 single, $20,125 head of household or $26,800 joint one-earner before the 3.8% rate.',
  },
  quickLead:
    'Iowa taxes wages at a flat 3.8% in 2027 after an annual withholding deduction of $13,400 for single filers, $20,125 for head of household or $26,800 for a married couple with one earner.',
  taxSummary: 'federal income tax, Iowa’s 3.8% income tax, Social Security and Medicare',
  stateTaxLabel: 'Iowa income tax',
  paycheckIntro:
    'A 2027 Iowa paycheck has three layers: federal income tax, Iowa’s flat 3.8% income tax and FICA. Iowa has no local wage income tax and no employee-paid state family leave or disability deduction, so state withholding is one flat rate after the Iowa W-4 deduction.',
  stateTaxCard:
    'Flat 3.8% for 2027 after a withholding deduction of $13,400 single or married filing separately, $20,125 head of household, or $26,800 married filing jointly with a spouse who has no earned income.',
  localCard:
    'No Iowa city or county wage income tax and no employee-paid state leave deduction. Iowa withholding is limited to the 3.8% state income tax.',
  localTaxHtml: `
    <p>Iowa has <strong>no local income tax</strong> on wages — cities and counties do not withhold an earnings tax from paychecks. Iowa also does not withhold a state disability or paid family leave contribution from employees. Your paycheck withholding is federal income tax, Iowa income tax and FICA.</p>
    <p>The calculator follows the Iowa Department of Revenue’s 2027 withholding formula. The deduction amounts differ from the federal standard deduction and are adjusted for inflation each year; employees with extra allowances or credits on Form IA W-4 can see a different withholding amount.</p>
  `,
  rateTableTitle: 'Iowa income tax rate and withholding deductions for 2027',
  rateIntro:
    'Iowa moved to a flat individual income tax. The 2027 withholding formula keeps a rate of <strong>3.8%</strong> and adjusts the annual deduction amounts for inflation. The new deductions take effect with wages paid on or after January 1, 2027.',
  rateTableHtml: `
    <div class="table-wrap"><table>
      <thead><tr><th>Iowa 2027 withholding item</th><th>Annual amount</th></tr></thead>
      <tbody>
        <tr><td>Flat income tax rate</td><td class="num">3.80%</td></tr>
        <tr><td>Deduction — single, married filing separately or other</td><td class="num">$13,400</td></tr>
        <tr><td>Deduction — head of household</td><td class="num">$20,125</td></tr>
        <tr><td>Deduction — married filing jointly, spouse with no earned income</td><td class="num">$26,800</td></tr>
        <tr><td>Local wage income tax</td><td class="num">None</td></tr>
      </tbody>
    </table></div>
    <p class="note">The deduction is subtracted from gross taxable wages for the pay period, then the balance is multiplied by 3.8%. The calculator assumes the standard deduction for your filing status and no extra Iowa W-4 allowances. For married filing jointly where both spouses work, Iowa uses the $13,400 deduction column unless you choose otherwise.</p>
  `,
  rateExplanationHtml: `
    <p>For a single worker earning $60,000, Iowa taxable wages are $46,600 after the $13,400 deduction. At 3.8%, state income tax is <strong>${money(r60.stateIncomeTax)}</strong>. At $100,000, Iowa tax is about <strong>${money(r100.stateIncomeTax)}</strong>.</p>
    <p>Because Iowa uses a flat rate, each additional dollar of Iowa taxable wages is taxed at 3.8%. The main variable is the deduction that applies to your filing status and spousal income, not a set of tax brackets.</p>
  `,
  withholdingHtml: `
    <p>Iowa employees complete <strong>Form IA W-4</strong> (2024 or later version) to report filing status, whether a spouse has earned income, and any additional withholding allowances or extra amount. Federal withholding still follows <strong>Form W-4</strong>. If no current IA W-4 is on file, employers use the default single/other deduction.</p>
    <p>Iowa withholding starts from gross taxable wages after pre-tax deductions such as traditional 401(k) deferrals and Section 125 health premiums. This calculator applies the same pre-tax wage base for federal and Iowa withholding; additional IA W-4 allowances of $40 a year each are not modeled.</p>
  `,
  retirementNote:
    'Iowa generally conforms to federal treatment of traditional 401(k) deferrals, Section 125 health premiums and HSA/FSA contributions, so these payroll deductions reduce Iowa taxable wages as well as federal wages. Traditional 401(k) deferrals do not reduce Social Security or Medicare.',
  examplesNote:
    'Single filer, paid every two weeks, no pre-tax deductions. Includes Iowa’s 3.8% flat rate and the $13,400 annual withholding deduction for 2027, with no extra Iowa W-4 allowances and no local income tax.',
  sources: [
    {
      label: 'Iowa Department of Revenue: 2027 withholding formula instructions',
      url: 'https://revenue.iowa.gov/media/61/download?inline=',
    },
    {
      label: 'Iowa Department of Revenue: Withholding tax information',
      url: 'https://revenue.iowa.gov/taxes/tax-guidance/withholding-tax/iowa-withholding-tax-information',
    },
    {
      label: 'Iowa Department of Revenue: 2027 withholding formulas and tables release',
      url: 'https://revenue.iowa.gov/press-release/2026-11-17/idr-releases-2027-individual-income-tax-withholding-formulas-tables',
    },
  ],
  faqRate: {
    question: 'What is Iowa’s income tax rate for 2027?',
    answer:
      'Iowa taxes individual wages at a flat 3.8% in 2027. Withholding subtracts an annual deduction of $13,400 for single filers, married filing separately or other; $20,125 for head of household; or $26,800 for married filing jointly with a spouse who has no earned income. The 2027 deduction amounts are adjusted for inflation and apply to wages paid on or after January 1, 2027.',
  },
  faqLocal: {
    question: 'Does Iowa have local income taxes or paid leave deductions?',
    answer:
      'No. Iowa has no city or county wage income tax and no employee-paid state family leave or disability payroll deduction. Iowa withholding is the 3.8% state income tax; the other paycheck withholdings are federal income tax and FICA.',
  },
  related: ['', 'illinois-paycheck-calculator', 'kansas-paycheck-calculator'],
});
