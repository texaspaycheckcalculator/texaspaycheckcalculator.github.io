import { buildStatePage } from '../statePageBuilder';
import { quickFigure } from '../../lib/examples';
import { money } from '../../lib/format';

const r40 = quickFigure('UT', 40000).result;
const r60 = quickFigure('UT').result;
const r100 = quickFigure('UT', 100000).result;

export const utah = buildStatePage({
  slug: 'utah-paycheck-calculator',
  stateKey: 'UT',
  stateName: 'Utah',
  title: 'Utah Paycheck Calculator 2027 – 4.45% Flat Income Tax',
  description:
    'Free Utah paycheck calculator for 2027. Estimate take-home pay after Utah’s 4.45% flat income tax, the phase-out withholding allowance, federal tax and FICA.',
  heroLead:
    'Utah keeps a single flat income tax rate of 4.45% in 2027. Enter your pay to apply Utah’s phase-out withholding allowance on top of federal withholding and FICA.',
  heroFact: {
    value: '4.45%',
    label: 'Utah flat income tax rate for 2027',
    note: 'Withholding subtracts an allowance of up to $485 single or $970 married, phased out at higher wages.',
  },
  quickLead:
    'Utah taxes wages at a flat 4.45% in 2027, minus a phase-out withholding allowance worth up to $485 single or $970 married.',
  taxSummary: 'federal income tax, Utah’s 4.45% income tax, Social Security and Medicare',
  stateTaxLabel: 'Utah income tax',
  paycheckIntro:
    'A 2027 Utah paycheck has three withholding layers: federal income tax, Utah’s flat 4.45% income tax and FICA. Utah has no local wage income tax and no employee-paid state family leave or disability deduction, so state withholding is one flat rate with a phased-out allowance.',
  stateTaxCard:
    'Flat 4.45% for 2027 on Utah taxable wages. Withholding subtracts an annual allowance of $485 single (or $970 married), reduced by 1.3% of wages above $9,348 single / $18,696 married.',
  localCard:
    'No Utah city or county wage income tax and no employee-paid state leave deduction. Only federal income tax, Utah income tax and FICA come out.',
  localTaxHtml: `
    <p>Utah has <strong>no local income tax</strong> on wages, and employers do not withhold a Utah state disability or paid family leave contribution from employees. Utah’s state income tax return uses a taxpayer tax credit based on the federal standard deduction and personal exemptions; withholding instead uses the simpler allowance shown here, so a year-end refund or small balance is possible.</p>
    <p>If you are married filing jointly, Utah withholding uses the married allowance ($970, phased out above $18,696). Head of household and married filing separately use the single allowance ($485, phased out above $9,348).</p>
  `,
  rateTableTitle: 'Utah income tax rate and withholding allowance for 2027',
  rateIntro:
    'Utah has used a flat individual income tax since 2021. The rate is <strong>4.45% for 2027</strong>, unchanged from 2026. Instead of a standard deduction in the withholding tables, Utah subtracts a phase-out allowance from annual taxable wages before applying 4.45%.',
  rateTableHtml: `
    <div class="table-wrap"><table>
      <thead><tr><th>Utah 2027 item</th><th>Single / MFS / HOH</th><th>Married filing jointly</th></tr></thead>
      <tbody>
        <tr><td>Flat income tax rate</td><td class="num">4.45%</td><td class="num">4.45%</td></tr>
        <tr><td>Annual withholding allowance</td><td class="num">$485</td><td class="num">$970</td></tr>
        <tr><td>Allowance phase-out starts at wages above</td><td class="num">$9,348</td><td class="num">$18,696</td></tr>
        <tr><td>Phase-out rate</td><td class="num">1.3% of excess wages</td><td class="num">1.3% of excess wages</td></tr>
        <tr><td>Local wage income tax</td><td class="num">None</td><td class="num">None</td></tr>
      </tbody>
    </table></div>
    <p class="note">The allowance is $485 (or $970) minus 1.3% of wages over $9,348 (or $18,696), never below zero. Utah’s 2027 return uses a separate taxpayer tax credit of 6% of the federal standard deduction and personal exemptions, phased out on the return; the withholding tables above are what employers use.</p>
  `,
  rateExplanationHtml: `
    <p>For a single worker earning $40,000, Utah wages are taxed at 4.45% ($1,780) minus an allowance of about $86.52, leaving state income tax of <strong>${money(r40.stateIncomeTax)}</strong>. At $60,000 the allowance has fully phased out, so state tax is <strong>${money(r60.stateIncomeTax)}</strong> — exactly 4.45% of wages. At $100,000, Utah income tax is about <strong>${money(r100.stateIncomeTax)}</strong>.</p>
    <p>Because the withholding allowance disappears once wages exceed roughly $46,656 for single filers (about $93,312 for married), higher salaries pay the full 4.45% flat rate from the first dollar of withholding.</p>
  `,
  withholdingHtml: `
    <p>Utah does not require a separate state withholding certificate. Employers use the filing status from your federal <strong>Form W-4</strong>: single, married filing separately and head of household use the single Utah schedule; married filing jointly uses the married schedule. Federal withholding itself still follows your W-4.</p>
    <p>Utah calculates withholding on wages subject to federal withholding, so traditional 401(k) deferrals and Section 125 health premiums that reduce federal taxable wages generally reduce Utah taxable wages too. This calculator applies the same pre-tax wage base to federal and Utah withholding.</p>
  `,
  retirementNote:
    'Utah withholding starts from wages subject to federal withholding, so traditional 401(k) deferrals, Section 125 health premiums and HSA/FSA contributions generally reduce Utah taxable wages as well as federal wages. Traditional 401(k) deferrals do not reduce Social Security or Medicare.',
  examplesNote:
    'Single filer, paid every two weeks, no pre-tax deductions. Includes Utah’s 4.45% flat rate and the 2027 phase-out withholding allowance ($485 single, reduced by 1.3% of wages above $9,348). No local income tax.',
  sources: [
    {
      label: 'Utah State Tax Commission: Publication 14, Withholding Tax Guide',
      url: 'https://tax.utah.gov/forms-pubs/pub-14/',
    },
    {
      label: 'Utah State Tax Commission: Income tax forms and instructions',
      url: 'https://tax.utah.gov/forms-pubs/',
    },
  ],
  faqRate: {
    question: 'What is the Utah income tax rate for 2027?',
    answer:
      'Utah’s individual income tax rate is a flat 4.45% for 2027, unchanged from 2026. For withholding, Utah subtracts an annual allowance of $485 for single, head of household and married filing separately filers, or $970 for married filing jointly, reduced by 1.3% of wages above $9,348 or $18,696. On the annual return, Utah instead allows a taxpayer tax credit based on the federal standard deduction and personal exemptions.',
  },
  faqLocal: {
    question: 'Does Utah have local income taxes or paid leave deductions?',
    answer:
      'No. Utah has no city or county wage income tax and no employee-paid state family leave or disability payroll deduction. Utah withholding consists only of the flat 4.45% state income tax, alongside federal income tax and FICA.',
  },
  related: ['', 'colorado-paycheck-calculator', 'arizona-paycheck-calculator'],
});
