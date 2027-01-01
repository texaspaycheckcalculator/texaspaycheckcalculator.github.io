import { buildStatePage } from '../statePageBuilder';

export const georgia = buildStatePage({
  slug: 'georgia-paycheck-calculator',
  stateKey: 'GA',
  stateName: 'Georgia',
  title: 'Georgia Paycheck Calculator 2027 – 4.99% Flat Tax & Take-Home Pay',
  description:
    'Free Georgia paycheck calculator for 2027. Estimate take-home pay after Georgia’s 4.99% flat income tax, the $15,000 standard deduction, federal tax and FICA.',
  heroLead:
    'Georgia switched to a single flat income tax rate and a larger standard deduction. This 2027 calculator applies the 4.99% rate after the $15,000 single deduction so you can see your real take-home pay.',
  heroFact: {
    value: '4.99%',
    label: 'Georgia flat income tax rate',
    note: 'One rate for all income levels, after a $15,000 single or $30,000 joint standard deduction.',
  },
  quickLead:
    'Georgia taxes individual income at a flat 4.99% in 2027 after a $15,000 single standard deduction ($30,000 married filing jointly).',
  taxSummary: 'federal income tax, Georgia’s 4.99% income tax, Social Security and Medicare',
  stateTaxLabel: 'Georgia income tax',
  paycheckIntro:
    'A 2027 Georgia paycheck has three tax layers: federal income tax, Georgia’s flat income tax, and FICA. Georgia has no local wage income tax, so the state calculation is one multiplication after subtracting the standard deduction.',
  stateTaxCard:
    'Flat 4.99% on Georgia taxable income after the standard deduction: $15,000 for single, head of household or married filing separately, and $30,000 for married filing jointly.',
  localCard:
    'No Georgia city or county wage income tax. Georgia does not have a state paid-leave payroll deduction on employees, so no extra state payroll line is withheld.',
  localTaxHtml: `
    <p>Georgia has no local wage income tax and no employee-paid state disability or paid leave contribution. That keeps the withholding picture clean: federal income tax, Georgia income tax and FICA. Georgia does levy sales, property and excise taxes, but those are not withheld from your paycheck.</p>
  `,
  rateTableTitle: 'Georgia income tax rate for 2027',
  rateIntro:
    'Georgia imposes a single flat rate on individual taxable income. The Georgia Department of Revenue’s 2027 Employer’s Tax Guide lists a <strong>4.99% rate</strong> and increased standard deductions of $15,000 for single, head of household and married filing separately taxpayers, and $30,000 for married filing jointly.',
  rateTableHtml: `
    <div class="table-wrap"><table>
      <thead><tr><th>Georgia 2027 item</th><th>Amount</th></tr></thead>
      <tbody>
        <tr><td>Flat income tax rate</td><td class="num">4.99%</td></tr>
        <tr><td>Standard deduction — single, head of household, married filing separately</td><td class="num">$15,000</td></tr>
        <tr><td>Standard deduction — married filing jointly</td><td class="num">$30,000</td></tr>
        <tr><td>Dependent exemption</td><td class="num">$5,000 per dependent</td></tr>
      </tbody>
    </table></div>
    <p class="note">The calculator applies the standard deduction for your filing status. Dependent exemptions are claimed on your Georgia return and your state withholding certificate, not automatically here.</p>
  `,
  rateExplanationHtml: `
    <p>For a single Georgia worker earning $60,000, taxable income is $45,000 after the $15,000 standard deduction. At 4.99%, Georgia income tax is about <strong>$2,245.50</strong> for the year, or roughly $86.37 per biweekly paycheck. At $100,000, taxable income is $85,000 and the tax is about $4,241.50.</p>
    <p>Because the rate is flat, every additional dollar of Georgia taxable wages is taxed at the same 4.99%. Married couples filing jointly get a $30,000 standard deduction, so a $60,000 joint income has $30,000 of Georgia taxable income and about $1,497 of state tax.</p>
  `,
  withholdingHtml: `
    <p>Georgia employers use <strong>Form G-4</strong> for state withholding. Your filing status, allowances and any additional withholding on the G-4 determine how much Georgia tax comes out, while federal withholding follows <strong>Form W-4</strong>. If you do not submit a G-4, the employer withholds using the default single status with no allowances.</p>
    <p>Georgia starts from federal taxable wages for most employees, so pre-tax 401(k) and Section 125 health contributions generally reduce Georgia income tax as well. This calculator applies the same pre-tax wage base used for federal withholding.</p>
  `,
  retirementNote:
    'Georgia generally conforms to federal treatment of traditional 401(k) deferrals, health premiums and HSA/FSA contributions made through payroll, so they reduce Georgia taxable wages as well as federal wages (but not Social Security and Medicare, except health and HSA/FSA).',
  examplesNote:
    'Single filer, paid every two weeks, no pre-tax deductions. Includes Georgia’s 4.99% flat rate and the $15,000 single standard deduction for 2027.',
  sources: [
    {
      label: 'Georgia Department of Revenue: Important Tax Updates',
      url: 'https://dor.georgia.gov/taxes/important-tax-updates',
    },
    {
      label: 'Georgia Department of Revenue: 2027 Employer’s Tax Guide',
      url: 'https://dor.georgia.gov/document/document/2027-employers-tax-guide/download',
    },
  ],
  faqRate: {
    question: 'What is the Georgia income tax rate for 2027?',
    answer:
      'Georgia taxes individual income at a flat 4.99% rate in 2027. The standard deduction is $15,000 for single, head of household and married filing separately filers, and $30,000 for married filing jointly.',
  },
  faqLocal: {
    question: 'Does Georgia have local income taxes or paid leave deductions?',
    answer:
      'No. Georgia has no city or county wage income tax, and there is no employee-paid state family leave or disability deduction like New York or New Jersey. Federal income tax, Georgia income tax and FICA are the main paycheck taxes.',
  },
  related: ['', 'florida-paycheck-calculator', 'north-carolina-paycheck-calculator'],
});
