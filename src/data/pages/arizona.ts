import { buildStatePage } from '../statePageBuilder';

export const arizona = buildStatePage({
  slug: 'arizona-paycheck-calculator',
  stateKey: 'AZ',
  stateName: 'Arizona',
  title: 'Arizona Paycheck Calculator 2027 – 2.5% Flat Tax & Take-Home Pay',
  description:
    'Free Arizona paycheck calculator for 2027. Estimate take-home pay after Arizona’s 2.5% flat income tax, the $16,600 standard deduction, federal tax and FICA.',
  heroLead:
    'Arizona keeps a single 2.5% income tax rate and lets filers subtract a standard deduction that matches the federal 2027 amount. Enter your salary to see federal tax, Arizona tax and FICA together.',
  heroFact: {
    value: '2.5%',
    label: 'Arizona flat income tax rate',
    note: 'Applied after a $16,600 single / $33,200 joint standard deduction that matches the 2027 federal amount.',
  },
  quickLead:
    'Arizona taxes individual income at a flat 2.5% after a standard deduction that matches the federal 2027 amount: $16,600 for single and $33,200 for married filing jointly.',
  taxSummary: 'federal income tax, Arizona’s 2.5% income tax, Social Security and Medicare',
  stateTaxLabel: 'Arizona income tax',
  paycheckIntro:
    'An Arizona paycheck has three layers of tax withholding: federal income tax, Arizona’s flat income tax and FICA. Cities in Arizona do not levy local wage income taxes, and there is no employee-paid state family leave payroll deduction.',
  stateTaxCard:
    'Flat 2.5% on Arizona taxable income after the 2027 standard deduction: $16,600 single or married filing separately, $24,925 head of household, $33,200 married filing jointly.',
  localCard:
    'No Arizona city or county wage income tax and no state paid-leave payroll deduction. City taxes in Arizona apply to sales, lodging and property, not wages.',
  localTaxHtml: `
    <p>Arizona has no local wage income tax. A few cities, including Phoenix and Tucson, charge resident and nonresident rental or sales taxes, and some cities levy an occupational license tax on businesses, but none of those are withheld from employee wages. Your Arizona paycheck therefore has no local tax line.</p>
  `,
  rateTableTitle: 'Arizona income tax rate and deduction for 2027',
  rateIntro:
    'Arizona replaced its graduated brackets with a single flat 2.5% rate starting in 2023 and has kept it. The Arizona standard deduction is tied to the federal amount under state law (A.R.S. §43-1041), so for 2027 it follows the federal inflation-adjusted figures below.',
  rateTableHtml: `
    <div class="table-wrap"><table>
      <thead><tr><th>Arizona 2027 item</th><th>Amount</th></tr></thead>
      <tbody>
        <tr><td>Flat income tax rate</td><td class="num">2.5%</td></tr>
        <tr><td>Standard deduction — single / married filing separately</td><td class="num">$16,600</td></tr>
        <tr><td>Standard deduction — head of household</td><td class="num">$24,925</td></tr>
        <tr><td>Standard deduction — married filing jointly</td><td class="num">$33,200</td></tr>
        <tr><td>Dependent credit (2027)</td><td class="num">$100 per dependent under 17; $25 for others</td></tr>
      </tbody>
    </table></div>
    <p class="note">Arizona’s flat rate applies to taxable income after the standard deduction or itemized deductions. The calculator uses the standard deduction and does not apply dependent credits.</p>
  `,
  rateExplanationHtml: `
    <p>For a single Arizona worker earning $60,000, taxable income is $43,400 after the $16,600 standard deduction. At 2.5%, Arizona income tax is <strong>$1,085</strong> for the year, or about $41.73 per biweekly paycheck. At $40,000, tax is $585; at $100,000, it is $2,085.</p>
    <p>Because the rate is flat, the Arizona tax on each additional dollar of taxable wages stays 2.5%. The standard deduction is the main reason lower salaries pay a smaller share of income in state tax.</p>
  `,
  withholdingHtml: `
    <p>Arizona employees complete <strong>Form A-4</strong> to choose a withholding percentage or the standard election. If you do not file an A-4, your employer must withhold using the default election for your pay, while federal withholding follows <strong>Form W-4</strong>. The A-4 lets you elect 0%, 0.8%, 1.3%, 2.0%, 2.7%, 3.6%, or another percentage, so your actual Arizona withholding can differ from the annual tax estimate here.</p>
    <p>Arizona starts from federal adjusted gross income with limited modifications, so traditional 401(k) deferrals, Section 125 health premiums and HSA/FSA contributions generally reduce Arizona taxable wages. This calculator applies the same pre-tax wage base as federal withholding.</p>
  `,
  retirementNote:
    'Arizona generally conforms to federal treatment of traditional 401(k) deferrals, Section 125 health premiums and HSA/FSA contributions, so these payroll deductions reduce Arizona taxable wages as well as federal taxable wages (though 401(k) does not reduce FICA).',
  examplesNote:
    'Single filer, paid every two weeks, no pre-tax deductions. Includes Arizona’s 2.5% flat rate and the 2027 standard deductions of $16,600 single / $33,200 joint ($24,925 head of household).',
  sources: [
    {
      label: 'Arizona Department of Revenue: Individual Income Tax Highlights',
      url: 'https://azdor.gov/forms/individual-income-tax-highlights',
    },
    {
      label: 'Arizona Department of Revenue: 2027 Form 140ES Instructions',
      url: 'https://azdor.gov/sites/default/files/document/FORMS_INDIVIDUAL_2027_140ES_i.pdf',
    },
  ],
  faqRate: {
    question: 'What is the Arizona income tax rate for 2027?',
    answer:
      'Arizona has a flat 2.5% individual income tax rate in 2027. It applies after the Arizona standard deduction, which matches the federal amount: $16,600 for single and married filing separately, $24,925 for head of household and $33,200 for married filing jointly.',
  },
  faqLocal: {
    question: 'Does Arizona have local income taxes?',
    answer:
      'No. Arizona cities and counties do not levy wage income taxes. Local taxes in Arizona are mainly sales, property, rental and business taxes, none of which are withheld from employee wages.',
  },
  related: ['', 'california-paycheck-calculator', 'colorado-paycheck-calculator'],
});
