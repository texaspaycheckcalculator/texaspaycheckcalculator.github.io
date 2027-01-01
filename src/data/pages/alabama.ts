import { buildStatePage } from '../statePageBuilder';
import { quickFigure } from '../../lib/examples';
import { money } from '../../lib/format';

const r60 = quickFigure('AL').result;
const r100 = quickFigure('AL', 100000).result;

export const alabama = buildStatePage({
  slug: 'alabama-paycheck-calculator',
  stateKey: 'AL',
  stateName: 'Alabama',
  title: 'Alabama Paycheck Calculator 2027 – 2% to 5% Tax & Federal Deduction',
  description:
    'Free Alabama paycheck calculator for 2027. Estimate take-home pay after Alabama’s 2%–5% income tax, the federal tax deduction, sliding standard deduction, federal tax and FICA.',
  heroLead:
    'Alabama applies 2%, 4% and 5% brackets after subtracting the federal income tax you pay, a sliding standard deduction and a personal exemption. Enter your salary to see Alabama tax, federal withholding and FICA together.',
  heroFact: {
    value: '5%',
    label: 'Top Alabama income tax rate for 2027',
    note: 'Alabama subtracts the federal income tax withheld before applying its 2%, 4% and 5% brackets.',
  },
  quickLead:
    'Alabama taxes wages at 2%, 4% and 5% after a sliding standard deduction, a $1,500 single personal exemption and a deduction for federal income tax withheld.',
  taxSummary: 'federal income tax, Alabama income tax, any local occupational tax, Social Security and Medicare',
  stateTaxLabel: 'Alabama income tax',
  localTaxLabel: 'Alabama local occupational tax',
  paycheckIntro:
    'A 2027 Alabama paycheck has federal income tax, Alabama income tax, FICA and, in some cities, a local occupational tax. Alabama is unusual because its withholding formula subtracts the federal income tax withheld from your pay before applying state tax — so the federal and state calculations are linked.',
  stateTaxCard:
    'Three brackets — 2% on the first $500, 4% on the next $2,500 and 5% above $3,000 (double for married filing jointly) — applied after a sliding standard deduction, a $1,500 single or $3,000 married/head of household personal exemption, and the federal income tax withheld.',
  localCard:
    'No statewide local income tax. Some cities levy a local occupational tax on wages; enter your city’s rate if one applies, otherwise leave it at 0.',
  localTaxHtml: `
    <p>Alabama has <strong>no statewide local income tax</strong>. Some cities — Birmingham is the best-known example — levy a local <strong>occupational tax</strong> on wages earned in the city. Rates, exemptions and filing rules vary by city, and the tax is separate from Alabama income tax. Enter your city’s rate in the calculator if your workplace withholds one; otherwise leave it at 0.</p>
    <p>Alabama also has no employee-paid state family leave or disability payroll deduction. Your only state-level withholdings are Alabama income tax and any local occupational tax, on top of federal income tax and FICA.</p>
  `,
  rateTableTitle: 'Alabama income tax rates and deductions for 2027',
  rateIntro:
    'Alabama’s individual income tax rates and withholding structure are unchanged for 2027: <strong>2%, 4% and 5%</strong>. The withholding formula subtracts the federal income tax withheld, a sliding standard deduction that shrinks as annual gross income rises, and a personal exemption before applying the brackets. No Alabama bill changed these amounts for 2027; the January 2026 withholding booklet remains the current guidance.',
  rateTableHtml: `
    <div class="table-wrap"><table>
      <thead><tr><th>Alabama 2027 withholding item</th><th>Single / MFS / HOH</th><th>Married filing jointly</th></tr></thead>
      <tbody>
        <tr><td>First bracket</td><td class="num">2% on first $500</td><td class="num">2% on first $1,000</td></tr>
        <tr><td>Second bracket</td><td class="num">4% on next $2,500</td><td class="num">4% on next $5,000</td></tr>
        <tr><td>Top bracket</td><td class="num">5% over $3,000</td><td class="num">5% over $6,000</td></tr>
        <tr><td>Standard deduction — maximum</td><td class="num">$3,000 single · $5,200 HOH · $4,250 MFS</td><td class="num">$8,500</td></tr>
        <tr><td>Standard deduction — floor</td><td class="num">$2,500</td><td class="num">$5,000</td></tr>
        <tr><td>Personal exemption</td><td class="num">$1,500 single/MFS · $3,000 HOH</td><td class="num">$3,000</td></tr>
        <tr><td>Federal income tax deduction</td><td class="num">Federal tax withheld is subtracted</td><td class="num">Federal tax withheld is subtracted</td></tr>
      </tbody>
    </table></div>
    <p class="note">The sliding standard deduction steps down as annual gross income rises from roughly $26,000 to $35,500 for single, head of household and joint filers (and $13,000 to $17,750 for married filing separately). Dependent exemptions and local city occupational taxes are not included unless you enter a local rate.</p>
  `,
  rateExplanationHtml: `
    <p>For a single worker earning $60,000, the federal income tax withheld is about $4,952. Alabama then subtracts that federal tax, the $2,500 floor standard deduction and the $1,500 personal exemption, leaving $51,048 of taxable wages. Alabama income tax is <strong>${money(r60.stateIncomeTax)}</strong>. At $100,000, Alabama tax is about <strong>${money(r100.stateIncomeTax)}</strong>.</p>
    <p>The federal tax deduction is why Alabama state income tax is lower than the 5% top rate might suggest. It also means changing your federal W-4 withholding can shift Alabama withholding indirectly, because more federal tax withheld reduces Alabama taxable wages.</p>
  `,
  withholdingHtml: `
    <p>Alabama employees complete <strong>Form A-4</strong> to choose a withholding claim: 0, single (S), married filing separately (MS), married filing jointly (M) or head of family (H). Federal withholding follows <strong>Form W-4</strong>. The calculator applies the standard A-4 claim for your filing status with the full personal exemption and no dependent exemptions.</p>
    <p>Alabama’s withholding formula starts from wages after pre-tax deductions that reduce federal taxable wages, then subtracts the annualized federal income tax withheld. Traditional 401(k) deferrals, Section 125 health premiums and HSA/FSA contributions therefore reduce Alabama taxable wages as well as federal wages, and also change the federal tax deduction.</p>
  `,
  retirementNote:
    'Alabama generally follows federal treatment of traditional 401(k) deferrals, Section 125 health premiums and HSA/FSA contributions, so these payroll deductions reduce Alabama taxable wages as well as federal wages. Alabama also subtracts federal income tax withheld in its withholding formula, so your federal W-4 elections can affect the state result. Traditional 401(k) deferrals do not reduce Social Security or Medicare.',
  examplesNote:
    'Single filer, paid every two weeks, no pre-tax deductions and no local occupational tax. Includes Alabama’s 2%–5% brackets, the sliding standard deduction ($2,500 at this income), the $1,500 single personal exemption and the deduction for federal income tax withheld.',
  sources: [
    {
      label: 'Alabama DOR: Withholding Tax Tables booklet (January 2026 edition, current for 2027)',
      url: 'https://www.revenue.alabama.gov/wp-content/uploads/2026/01/whbooklet_0126.pdf',
    },
    {
      label: 'Alabama DOR: Income Tax Withholding',
      url: 'https://www.revenue.alabama.gov/tax-types/income-tax-withholding',
    },
    {
      label: 'Alabama DOR: How much is the Alabama standard deduction?',
      url: 'https://www.revenue.alabama.gov/faqs/how-much-is-the-alabama-standard-deduction/',
    },
  ],
  faqRate: {
    question: 'What are Alabama’s income tax rates for 2027?',
    answer:
      'Alabama’s individual income tax rates are 2% on the first $500 of taxable income, 4% on the next $2,500 and 5% above $3,000 for single, head of household and married filing separately filers. For married filing jointly the brackets are 2% on the first $1,000, 4% on the next $5,000 and 5% above $6,000. The withholding formula subtracts federal income tax withheld, a sliding standard deduction and a personal exemption ($1,500 single, $3,000 married or head of household) before applying the rates. Rates and deductions are unchanged for 2027.',
  },
  faqLocal: {
    question: 'Does Alabama have local income taxes or paid leave deductions?',
    answer:
      'Alabama has no statewide local income tax and no employee-paid state family leave or disability payroll deduction. Some cities levy a local occupational tax on wages earned in the city, and rates vary. Enter your city’s rate in the calculator if one applies; otherwise the local field stays at 0.',
  },
  related: ['', 'georgia-paycheck-calculator', 'tennessee-paycheck-calculator', 'florida-paycheck-calculator'],
});
