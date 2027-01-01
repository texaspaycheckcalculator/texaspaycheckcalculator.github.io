import { buildStatePage } from '../statePageBuilder';

export const virginia = buildStatePage({
  slug: 'virginia-paycheck-calculator',
  stateKey: 'VA',
  stateName: 'Virginia',
  title: 'Virginia Paycheck Calculator 2027 – Tax Brackets & Take-Home Pay',
  description:
    'Free Virginia paycheck calculator for 2027. Estimate take-home pay after Virginia’s 2%–5.75% income tax brackets, $9,200 standard deduction, federal tax and FICA.',
  heroLead:
    'Virginia uses four graduated income tax rates and a higher standard deduction in 2027. Enter your pay to see Virginia tax, federal withholding and FICA in one clear take-home estimate.',
  heroFact: {
    value: '5.75%',
    label: 'Top Virginia income tax rate',
    note: 'Applies above $17,000 of Virginia taxable income. Standard deduction rises to $9,200 in 2027.',
  },
  quickLead:
    'Virginia taxes income at 2%, 3%, 5% and 5.75% after a $9,200 standard deduction and $930 personal exemption in 2027.',
  taxSummary: 'federal income tax, Virginia income tax, Social Security and Medicare',
  stateTaxLabel: 'Virginia income tax',
  paycheckIntro:
    'A 2027 Virginia paycheck has three main withholding layers: federal income tax, Virginia income tax and FICA. Virginia has no local wage income tax, so state withholding depends only on your Virginia taxable income after the standard deduction and personal exemption.',
  stateTaxCard:
    'Four brackets — 2%, 3%, 5% and 5.75% — applied after the $9,200 standard deduction ($18,400 married filing jointly) and a $930 personal exemption ($1,860 joint).',
  localCard:
    'No Virginia city or county wage income tax and no employee-paid state paid-leave payroll deduction. Only state income tax is withheld.',
  localTaxHtml: `
    <p>Virginia has no local income tax on wages. Cities and counties levy property taxes (including the personal property tax on vehicles) and some regional taxes, but no general local wage tax is withheld from paychecks. Virginia also does not deduct a state disability or family leave premium from employee wages.</p>
  `,
  rateTableTitle: 'Virginia income tax brackets and standard deduction for 2027',
  rateIntro:
    'Virginia taxes individual income at four graduated rates. Virginia’s 2026 budget legislation raised the standard deduction from $8,750 to <strong>$9,200 for single filers</strong> and from $17,500 to <strong>$18,400 for married filing jointly</strong> for tax year 2027. Each taxpayer also receives a personal exemption of $930 ($1,860 joint).',
  rateTableHtml: `
    <div class="table-wrap"><table>
      <thead><tr><th>Virginia taxable income</th><th>Rate</th></tr></thead>
      <tbody>
        <tr><td>$0 – $3,000</td><td class="num">2%</td></tr>
        <tr><td>$3,000 – $5,000</td><td class="num">3%</td></tr>
        <tr><td>$5,000 – $17,000</td><td class="num">5%</td></tr>
        <tr><td>Over $17,000</td><td class="num">5.75%</td></tr>
      </tbody>
    </table></div>
    <div class="table-wrap"><table>
      <thead><tr><th>Virginia 2027 deduction</th><th>Single / MFS</th><th>Married filing jointly</th></tr></thead>
      <tbody>
        <tr><td>Standard deduction</td><td class="num">$9,200</td><td class="num">$18,400</td></tr>
        <tr><td>Personal exemption</td><td class="num">$930</td><td class="num">$1,860</td></tr>
      </tbody>
    </table></div>
    <p class="note">Head of household uses the $9,200 standard deduction and $930 exemption as an estimate. Virginia’s brackets are not indexed for inflation.</p>
  `,
  rateExplanationHtml: `
    <p>For a single Virginia worker earning $60,000, taxable income is $49,870 after the $9,200 standard deduction and $930 personal exemption. Tax is $60 on the first $3,000 (2%), $60 on the next $2,000 (3%), $600 on the next $12,000 (5%), and $1,890.03 on the remaining $32,870 (5.75%) — about <strong>$2,610.03</strong> for the year, or roughly $100.39 per biweekly paycheck.</p>
    <p>At $40,000, Virginia tax is about $1,460.03; at $100,000, it is about $4,910.03. Because the top 5.75% bracket starts at only $17,000 of taxable income, most full-time workers reach Virginia’s top marginal rate even at modest salaries.</p>
  `,
  withholdingHtml: `
    <p>Virginia employees complete <strong>Form VA-4</strong> for state withholding; federal withholding follows <strong>Form W-4</strong>. The VA-4 reports your exemptions and any additional withholding. If you do not file a VA-4, your employer withholds using zero exemptions unless you are exempt.</p>
    <p>Virginia begins with federal adjusted gross income and generally conforms to pre-tax traditional 401(k) deferrals, Section 125 health premiums and HSA/FSA contributions, so this calculator applies the same pre-tax wage base for federal and Virginia income tax.</p>
  `,
  retirementNote:
    'Virginia generally conforms to federal treatment of traditional 401(k) deferrals, Section 125 health premiums and HSA/FSA contributions, so these payroll deductions reduce Virginia taxable wages as well as federal wages (401(k) deferrals do not reduce Social Security or Medicare).',
  examplesNote:
    'Single filer, paid every two weeks, no pre-tax deductions. Includes Virginia’s 2%–5.75% brackets, the 2027 $9,200 standard deduction and the $930 personal exemption.',
  sources: [
    {
      label: 'Virginia Tax: Legislative Summary 26-82 (2027 standard deduction)',
      url: 'https://tax.virginia.gov/laws-rules-decisions/legislative-summaries/26-82',
    },
    {
      label: 'Virginia Tax: Individual income tax rates',
      url: 'https://tax.virginia.gov/tax-types/individual-income-tax',
    },
  ],
  faqRate: {
    question: 'What are the Virginia income tax brackets for 2027?',
    answer:
      'Virginia has four brackets: 2% on the first $3,000 of taxable income, 3% from $3,000 to $5,000, 5% from $5,000 to $17,000, and 5.75% above $17,000. For 2027 the standard deduction is $9,200 single ($18,400 joint), plus a $930 personal exemption ($1,860 joint).',
  },
  faqLocal: {
    question: 'Does Virginia have local income taxes?',
    answer:
      'No. Virginia cities and counties do not impose a general wage income tax. Paycheck withholding includes federal income tax, Virginia state income tax and FICA; local property taxes and fees are billed separately.',
  },
  related: ['', 'north-carolina-paycheck-calculator', 'maryland-paycheck-calculator'],
});
