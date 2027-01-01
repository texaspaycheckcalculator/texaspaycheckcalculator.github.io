import { buildStatePage } from '../statePageBuilder';

export const pennsylvania = buildStatePage({
  slug: 'pennsylvania-paycheck-calculator',
  stateKey: 'PA',
  stateName: 'Pennsylvania',
  title: 'Pennsylvania Paycheck Calculator 2027 – 3.07% Tax + Local EIT',
  description:
    'Free Pennsylvania paycheck calculator for 2027. Estimate take-home pay after the 3.07% state income tax, local earned income tax, federal tax and FICA.',
  heroLead:
    'Pennsylvania takes a flat 3.07% of gross wages with no standard deduction, then many workers pay a local earned income tax on top. This 2027 calculator combines state, local and federal withholding so you can budget from your real take-home pay.',
  heroFact: {
    value: '3.07%',
    label: 'Pennsylvania flat income tax rate',
    note: 'No standard deduction. Most municipalities add a local earned income tax of about 1%.',
  },
  quickLead:
    'Pennsylvania taxes wages at a flat 3.07% with no standard deduction, and most residents also pay a local earned income tax of about 1%.',
  taxSummary: 'federal income tax, Pennsylvania’s 3.07% income tax, local earned income tax, Social Security and Medicare',
  stateTaxLabel: 'Pennsylvania income tax',
  localTaxLabel: 'Local earned income tax',
  paycheckIntro:
    'A 2027 Pennsylvania paycheck includes federal income tax, Pennsylvania’s flat income tax, a local earned income tax for most workers, and FICA. There is no Pennsylvania standard deduction and no exemption amount like most states — the 3.07% rate applies to taxable compensation from the first dollar.',
  stateTaxCard:
    'Flat 3.07% on Pennsylvania taxable wages. No standard deduction and no personal exemption for wage withholding.',
  localCard:
    'Local earned income tax (EIT) is set by your municipality and school district — typically 1%, but higher in cities such as Philadelphia (about 3.73% for residents). Enter your rate in the calculator.',
  localTaxHtml: `
    <p>Pennsylvania has one of the most fragmented local income tax systems in the country. Most employees pay a <strong>local earned income tax around 1%</strong>, split between the municipality and school district. Rates vary widely: some areas have no local EIT, many are at 1%, and Philadelphia residents pay roughly <strong>3.73%</strong> (nonresidents working in Philadelphia pay about 3.42%) under the city wage tax. Use the local rate field in the calculator to match your home municipality; if you live and work in different places, special credit rules may apply.</p>
    <p>Some municipalities also charge a flat Local Services Tax of up to $52 a year. That is not modeled here because it is a flat dollar amount rather than a percentage of wages.</p>
  `,
  rateTableTitle: 'Pennsylvania income tax rate and local EIT for 2027',
  rateIntro:
    'Pennsylvania’s personal income tax is a flat rate under Article III of the state Tax Reform Code. The 2027 rate remains <strong>3.07%</strong>, unchanged from recent years. Unlike most states, Pennsylvania does not allow a standard deduction or personal exemption against wage income.',
  rateTableHtml: `
    <div class="table-wrap"><table>
      <thead><tr><th>Pennsylvania tax</th><th>2027 rate</th><th>Applies to</th></tr></thead>
      <tbody>
        <tr><td>State personal income tax</td><td class="num">3.07%</td><td>Pennsylvania taxable compensation</td></tr>
        <tr><td>Local earned income tax (typical)</td><td class="num">≈ 1.00%</td><td>Wages of residents; nonresidents in some work cities</td></tr>
        <tr><td>Philadelphia resident wage tax</td><td class="num">≈ 3.73%</td><td>Philadelphia residents (rate adjusts each July)</td></tr>
        <tr><td>Philadelphia nonresident wage tax</td><td class="num">≈ 3.42%</td><td>Nonresidents working in Philadelphia</td></tr>
      </tbody>
    </table></div>
    <p class="note">Local rates are set by municipalities and school districts and can change. Confirm your rate with your employer or local tax collector. Philadelphia’s rate steps down slightly on July 1 each year, so 2027 withholding uses a blend of the two rates.</p>
  `,
  rateExplanationHtml: `
    <p>For a $60,000 salary, Pennsylvania state income tax is <strong>$1,842</strong> (3.07% of gross wages). With a typical 1% local earned income tax, local tax is another <strong>$600</strong>, for a combined state and local cost of about <strong>$2,442</strong>. A Philadelphia resident paying roughly 3.73% would owe about $2,238 in city wage tax instead of $600.</p>
    <p>Because Pennsylvania taxes 401(k) deferrals and has no standard deduction, the state tax is higher relative to gross pay than in flat-tax states with large deductions like Georgia or Arizona. Federal income tax still uses the federal standard deduction and W-4 tables.</p>
  `,
  withholdingHtml: `
    <p>Pennsylvania does not use a state allowance certificate like most states. Employers generally withhold Pennsylvania personal income tax at the flat rate without exemptions; <strong>Form REV-419</strong> is used only to claim an exemption from withholding in limited cases (for example, certain reciprocal-state residents or employees who expect no Pennsylvania tax liability). Local earned income tax is withheld based on your residence and work municipality.</p>
    <p>For federal withholding, use <strong>Form W-4</strong>. Pennsylvania generally does not allow traditional 401(k) deferrals to reduce Pennsylvania taxable wages, and this calculator estimates state and local tax on gross wages. Confirm your local withholding with your employer if you have questions.</p>
  `,
  retirementNote:
    'Pennsylvania generally does not allow traditional 401(k) deferrals to reduce Pennsylvania taxable wages — the state taxes deferrals when contributed and generally does not tax the distributions later. This calculator therefore estimates Pennsylvania state and local tax on gross wages; your federal tax still reflects the 401(k) deferral.',
  examplesNote:
    'Single filer, paid every two weeks, no pre-tax deductions. Pennsylvania state tax is 3.07% of gross wages with no standard deduction. Local tax assumes the default 1% earned income tax; change the local rate field for your municipality or Philadelphia.',
  sources: [
    {
      label: 'Pennsylvania Department of Revenue: Tax Rates',
      url: 'https://pa.gov/agencies/revenue/resources/tax-rates',
    },
    {
      label: 'City of Philadelphia: Earnings Tax for employees (2027 rates)',
      url: 'https://www.phila.gov/services/payments-assistance-taxes/taxes/income-taxes/earnings-tax-employees/',
    },
    {
      label: 'Pennsylvania Department of Revenue: Personal Income Tax Guide — Gross Compensation',
      url: 'https://pa.gov/agencies/revenue/forms-and-publications/pa-personal-income-tax-guide/gross-compensation',
    },
  ],
  faqRate: {
    question: 'What is the Pennsylvania income tax rate for 2027?',
    answer:
      'Pennsylvania has a flat 3.07% personal income tax rate on taxable wages in 2027. There is no standard deduction or personal exemption against wage income, and many workers also pay a local earned income tax of about 1% set by their municipality and school district.',
  },
  faqLocal: {
    question: 'How much is local earned income tax in Pennsylvania?',
    answer:
      'Most Pennsylvania municipalities levy a local earned income tax around 1%, often split between the municipality and school district. Rates vary — some places have no local tax, while Philadelphia residents pay about 3.73% (nonresidents about 3.42%). Enter your local rate in the calculator for a closer estimate.',
  },
  related: ['', 'new-jersey-paycheck-calculator', 'ohio-paycheck-calculator'],
});
