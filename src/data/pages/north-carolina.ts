import { buildStatePage } from '../statePageBuilder';

export const northCarolina = buildStatePage({
  slug: 'north-carolina-paycheck-calculator',
  stateKey: 'NC',
  stateName: 'North Carolina',
  title: 'North Carolina Paycheck Calculator 2027 – 3.49% Flat Tax',
  description:
    'Free North Carolina paycheck calculator for 2027. Estimate take-home pay after the new 3.49% flat state income tax, the $12,750 standard deduction, federal tax and FICA.',
  heroLead:
    'North Carolina’s income tax rate drops to 3.49% for 2027. Enter your pay to see the new flat state rate, the standard deduction and federal withholding combined into one take-home estimate.',
  heroFact: {
    value: '3.49%',
    label: 'North Carolina flat income tax rate for 2027',
    note: 'Down from 3.99% in 2026. Applied after a $12,750 single standard deduction.',
  },
  quickLead:
    'North Carolina taxes individual income at a flat 3.49% in 2027 after a $12,750 single standard deduction ($25,500 married filing jointly).',
  taxSummary: 'federal income tax, North Carolina’s 3.49% income tax, Social Security and Medicare',
  stateTaxLabel: 'North Carolina income tax',
  paycheckIntro:
    'A 2027 North Carolina paycheck has three withholding layers: federal income tax, North Carolina’s flat income tax and FICA. North Carolina has no local wage income tax and no employee-paid state leave deduction, so state withholding is one flat rate after the standard deduction.',
  stateTaxCard:
    'Flat 3.49% for 2027 on North Carolina taxable income after the standard deduction: $12,750 single or married filing separately, $19,125 head of household, $25,500 married filing jointly.',
  localCard:
    'No North Carolina city or county wage income tax and no state paid-leave payroll deduction. State withholding is limited to the 3.49% income tax.',
  localTaxHtml: `
    <p>North Carolina has no local income tax on wages. Counties may levy property and sales taxes, and some cities charge occupancy or privilege taxes, but none of those are withheld from a paycheck. Workers also do not pay a state disability or family leave payroll deduction in North Carolina.</p>
  `,
  rateTableTitle: 'North Carolina income tax rate and deduction for 2027',
  rateIntro:
    'North Carolina moved to a flat individual income tax and scheduled further rate reductions. The rate was 3.99% for 2026 and falls to <strong>3.49% for tax year 2027</strong> under Session Law 2026-41. The North Carolina Department of Revenue’s 2027 withholding tables reflect the 3.49% rate.',
  rateTableHtml: `
    <div class="table-wrap"><table>
      <thead><tr><th>North Carolina 2027 item</th><th>Amount</th></tr></thead>
      <tbody>
        <tr><td>Flat individual income tax rate</td><td class="num">3.49%</td></tr>
        <tr><td>Standard deduction — single / married filing separately</td><td class="num">$12,750</td></tr>
        <tr><td>Standard deduction — head of household</td><td class="num">$19,125</td></tr>
        <tr><td>Standard deduction — married filing jointly</td><td class="num">$25,500</td></tr>
        <tr><td>Local wage income tax</td><td class="num">None</td></tr>
      </tbody>
    </table></div>
    <p class="note">The standard deduction amounts are subtracted before applying the 3.49% rate. North Carolina does not allow a personal exemption deduction for wage withholding in addition to the standard deduction.</p>
  `,
  rateExplanationHtml: `
    <p>For a single North Carolina worker earning $60,000, taxable income is $47,250 after the $12,750 standard deduction. At 3.49%, state income tax is about <strong>$1,649.03</strong> for the year, or roughly $63.42 per biweekly paycheck. At $40,000, tax is about $951.03; at $100,000, it is about $3,045.03.</p>
    <p>The 2027 rate cut saves a single worker with $60,000 of wages about $236 compared with the 2026 3.99% rate. Because the rate is flat, additional North Carolina taxable wages are taxed at 3.49%.</p>
  `,
  withholdingHtml: `
    <p>North Carolina employees complete <strong>Form NC-4</strong> for state withholding; federal withholding follows <strong>Form W-4</strong>. The NC-4 sets your filing status and additional withholding. If you do not file an NC-4, your employer withholds using the default single status with no additional amount.</p>
    <p>North Carolina starts from federal taxable wages for withholding, so pre-tax traditional 401(k) deferrals, Section 125 health premiums and HSA/FSA contributions generally reduce North Carolina income tax as well as federal income tax. This calculator applies the same pre-tax wage base for federal and state withholding.</p>
  `,
  retirementNote:
    'North Carolina generally conforms to federal treatment of traditional 401(k) deferrals, Section 125 health premiums and HSA/FSA contributions, so these payroll deductions reduce North Carolina taxable wages as well as federal wages (401(k) deferrals do not reduce Social Security or Medicare).',
  examplesNote:
    'Single filer, paid every two weeks, no pre-tax deductions. Includes North Carolina’s 3.49% flat rate for 2027 and the $12,750 single standard deduction ($25,500 joint, $19,125 head of household).',
  sources: [
    {
      label: 'North Carolina General Statutes §105-153.7: Individual income tax rates',
      url: 'https://ncleg.gov/gascripts/statutes/statutelookup.pl?statute=105-153.7',
    },
    {
      label: 'North Carolina Department of Revenue: Tax Rate Schedules',
      url: 'https://www.ncdor.gov/taxes-forms/individual-income-tax/tax-rate-schedules',
    },
    {
      label: 'North Carolina Department of Revenue: Standard deduction',
      url: 'https://www.ncdor.gov/taxes-forms/individual-income-tax/filing-topics/north-carolina-standard-deduction-or-north-carolina-itemized-deductions',
    },
  ],
  faqRate: {
    question: 'What is the North Carolina income tax rate for 2027?',
    answer:
      'North Carolina’s individual income tax rate is 3.49% for tax year 2027, down from 3.99% in 2026. The rate is flat across all income levels and applies after the standard deduction: $12,750 single, $19,125 head of household or $25,500 married filing jointly.',
  },
  faqLocal: {
    question: 'Does North Carolina have local income taxes or paid leave deductions?',
    answer:
      'No. North Carolina has no city or county wage income tax and no employee-paid state family leave or disability payroll deduction. Your paycheck withholding is federal income tax, the 3.49% North Carolina income tax and FICA.',
  },
  related: ['', 'georgia-paycheck-calculator', 'virginia-paycheck-calculator'],
});
