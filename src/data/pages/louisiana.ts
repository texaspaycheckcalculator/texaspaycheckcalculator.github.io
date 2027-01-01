import { buildStatePage } from '../statePageBuilder';
import { quickFigure } from '../../lib/examples';
import { money } from '../../lib/format';

const r60 = quickFigure('LA').result;
const r100 = quickFigure('LA', 100000).result;

export const louisiana = buildStatePage({
  slug: 'louisiana-paycheck-calculator',
  stateKey: 'LA',
  stateName: 'Louisiana',
  title: 'Louisiana Paycheck Calculator 2027 – 3% Flat Tax & 3.09% Withholding',
  description:
    'Free Louisiana paycheck calculator for 2027. Estimate take-home pay after Louisiana income tax withholding at 3.09%, the 2027 standard deduction, federal tax and FICA.',
  heroLead:
    'Louisiana’s income tax is a flat 3%, and 2027 payroll withholding uses 3.09% after a standard deduction claimed on Form L-4. Enter your salary to see Louisiana tax, federal withholding and FICA.',
  heroFact: {
    value: '3.09%',
    label: 'Louisiana withholding formula rate for 2027',
    note: 'The income tax itself is 3%. Payroll withholds slightly more to reduce year-end balances due.',
  },
  quickLead:
    'Louisiana has a flat 3% income tax, and 2027 payroll withholding uses 3.09% after a standard deduction of $13,313 single or $26,626 for joint, head of household or surviving spouse filers.',
  taxSummary: 'federal income tax, Louisiana income tax withholding, Social Security and Medicare',
  stateTaxLabel: 'Louisiana income tax',
  paycheckIntro:
    'A 2027 Louisiana paycheck has three main withholding layers: federal income tax, Louisiana income tax and FICA. Louisiana uses a flat income tax and a single withholding rate of 3.09% after the standard deduction claimed on Form L-4. There is no local wage income tax.',
  stateTaxCard:
    'Flat 3% income tax for 2027; employers withhold at 3.09% after the standard deduction claimed on Form L-4: $13,313 single or married filing separately, or $26,626 married filing jointly, head of household or qualifying surviving spouse.',
  localCard:
    'No Louisiana city or parish wage income tax and no employee-paid state leave deduction. Only state income tax withholding applies.',
  localTaxHtml: `
    <p>Louisiana has <strong>no local income tax</strong> on wages — parishes and cities do not withhold a local earnings tax, and the state does not deduct a paid family leave or disability contribution from employees’ paychecks. State income tax withholding, federal income tax and FICA are the only payroll withholdings.</p>
    <p>Louisiana’s income tax rate is <strong>3%</strong>, but the 2027 withholding formula uses <strong>3.09%</strong> so employees are less likely to owe a balance at filing. If the higher withholding exceeds your actual 3% tax, the difference is refunded when you file your Louisiana return.</p>
  `,
  rateTableTitle: 'Louisiana income tax rate and standard deduction for 2027',
  rateIntro:
    'Louisiana replaced its graduated income tax with a flat tax. For 2027 the individual income tax rate is <strong>3%</strong>, while payroll withholding uses the <strong>3.09%</strong> formula published by the Louisiana Department of Revenue for 2027. The standard deduction for withholding rises to $13,313 single or $26,626 for joint, head of household and surviving spouse filers.',
  rateTableHtml: `
    <div class="table-wrap"><table>
      <thead><tr><th>Louisiana 2027 item</th><th>Amount</th></tr></thead>
      <tbody>
        <tr><td>Individual income tax rate</td><td class="num">3.00% flat</td></tr>
        <tr><td>Payroll withholding rate</td><td class="num">3.09%</td></tr>
        <tr><td>Standard deduction — Form L-4 code 1 (single / married filing separately)</td><td class="num">$13,313</td></tr>
        <tr><td>Standard deduction — Form L-4 code 2 (married joint, head of household, surviving spouse)</td><td class="num">$26,626</td></tr>
        <tr><td>Standard deduction — Form L-4 code 0 or no form</td><td class="num">$0</td></tr>
        <tr><td>Local wage income tax</td><td class="num">None</td></tr>
      </tbody>
    </table></div>
    <p class="note">The 2027 withholding tables come from an emergency rule effective January 1, 2027 and keep the 3.09% rate used in 2026. The calculator assumes Form L-4 code 1 for single and married filing separately, and code 2 for married filing jointly and head of household. If you filed code 0 or no L-4, your employer withholds with no standard deduction; the income tax return itself may use slightly different inflation-adjusted amounts.</p>
  `,
  rateExplanationHtml: `
    <p>For a single worker earning $60,000, Louisiana taxable wages are $46,687 after the $13,313 standard deduction. At the 3.09% withholding rate, state income tax withheld is <strong>${money(r60.stateIncomeTax)}</strong>. At $100,000, withholding is about <strong>${money(r100.stateIncomeTax)}</strong>.</p>
    <p>At the actual 3% income tax rate, the $60,000 earner’s Louisiana tax would be about $1,400.61, so the 3.09% withholding formula deliberately over-withholds a little; the difference comes back as a refund when you file. The extra margin is modest, roughly 0.09% of taxable wages.</p>
  `,
  withholdingHtml: `
    <p>Louisiana employees complete <strong>Form L-4</strong> to choose a standard deduction code (0, 1 or 2) and request extra or reduced withholding. Federal withholding follows <strong>Form W-4</strong>. The calculator assumes code 1 for single and married filing separately, and code 2 for married filing jointly, head of household or qualifying surviving spouse. If you have a working spouse or a second job, filing code 0 or 1 may avoid under-withholding.</p>
    <p>Louisiana income tax starts from federal adjusted gross income, so traditional 401(k) deferrals, Section 125 health premiums and HSA/FSA contributions generally reduce Louisiana taxable wages as well as federal wages. This calculator applies the same pre-tax wage base for federal and Louisiana withholding.</p>
  `,
  retirementNote:
    'Louisiana generally follows federal treatment of traditional 401(k) deferrals, Section 125 health premiums and HSA/FSA contributions, so these payroll deductions reduce Louisiana taxable wages as well as federal wages. Traditional 401(k) deferrals do not reduce Social Security or Medicare.',
  examplesNote:
    'Single filer, paid every two weeks, no pre-tax deductions. Uses the 2027 Louisiana withholding formula at 3.09% with a $13,313 standard deduction (Form L-4 code 1). The income tax rate itself is 3%; excess withholding is refunded at filing. No local income tax.',
  sources: [
    {
      label: 'Louisiana Department of Revenue: 2027 Withholding Tables (emergency rule)',
      url: 'https://dam.ldr.la.gov/lawspolicies/2027%20Withholding%20Tables.pdf',
    },
    {
      label: 'Louisiana Department of Revenue: R-1306 withholding tables and formulas',
      url: 'https://dam.ldr.la.gov/taxforms/1306-1-26.pdf',
    },
    {
      label: 'Louisiana Department of Revenue: Why the withholding tables use 3.09%',
      url: 'https://revenue.louisiana.gov/tax-education-and-faqs/faqs/income-tax-reform/why-do-the-withholding-tables-use-3-09/',
    },
  ],
  faqRate: {
    question: 'What is Louisiana’s income tax rate for 2027?',
    answer:
      'Louisiana’s individual income tax is a flat 3% for 2027. Payroll withholding uses a 3.09% formula after the standard deduction claimed on Form L-4: $13,313 for single or married filing separately, or $26,626 for married filing jointly, head of household or qualifying surviving spouse. The 3.09% rate is slightly above the 3% tax so employees are less likely to owe at filing.',
  },
  faqLocal: {
    question: 'Does Louisiana have local income taxes or paid leave deductions?',
    answer:
      'No. Louisiana has no city or parish wage income tax and no employee-paid state family leave or disability payroll deduction. Your paycheck withholding is federal income tax, Louisiana income tax withholding (3.09% after the L-4 standard deduction) and FICA.',
  },
  related: ['', 'alabama-paycheck-calculator', 'tennessee-paycheck-calculator'],
});
