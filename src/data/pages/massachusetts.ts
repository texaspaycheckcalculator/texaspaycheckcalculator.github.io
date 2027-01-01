import { buildStatePage } from '../statePageBuilder';

export const massachusetts = buildStatePage({
  slug: 'massachusetts-paycheck-calculator',
  stateKey: 'MA',
  stateName: 'Massachusetts',
  title: 'Massachusetts Paycheck Calculator 2027 – 5% Tax, Surtax & PFML',
  description:
    'Free Massachusetts paycheck calculator for 2027. Estimate take-home pay after the 5% state income tax, 4% surtax on high income, 0.46% PFML, federal tax and FICA.',
  heroLead:
    'Massachusetts keeps a flat 5% income tax, adds a 4% surtax on very high incomes, and withholds 0.46% for Paid Family and Medical Leave. Enter your pay to see all of those layers plus federal tax and FICA.',
  heroFact: {
    value: '5%',
    label: 'Massachusetts flat income tax rate',
    note: 'Plus a 4% surtax above the high-income threshold and 0.46% employee PFML up to $192,300.',
  },
  quickLead:
    'Massachusetts taxes wages at a flat 5% after a personal exemption, plus 0.46% PFML in 2027; taxable income above $1,143,700 pays an additional 4% surtax.',
  taxSummary: 'federal income tax, Massachusetts’ 5% income tax, 0.46% PFML, Social Security and Medicare',
  stateTaxLabel: 'Massachusetts income tax',
  leaveLabel: 'Massachusetts PFML',
  paycheckIntro:
    'A 2027 Massachusetts paycheck includes federal income tax, Massachusetts’ flat 5% income tax, the 0.46% employee PFML contribution and FICA. Massachusetts has no local wage income tax, but it uses personal exemptions instead of a standard deduction and has a high-income surtax.',
  stateTaxCard:
    'Flat 5% on wages after the personal exemption ($4,400 single, $6,800 head of household, $8,800 joint), plus 4% on taxable income above $1,143,700.',
  localCard:
    'No local wage income tax. Employees pay 0.46% Massachusetts Paid Family and Medical Leave (PFML) on wages up to $192,300.',
  localTaxHtml: `
    <p>Massachusetts has no city or county income tax on wages. The statewide Paid Family and Medical Leave (PFML) program is funded by a payroll contribution: for 2027 the total rate is 0.88% of covered wages, with employees paying up to <strong>0.46%</strong> and large employers paying the other 0.42%. The wage base is the Social Security wage base, <strong>$192,300 in 2027</strong>, so the maximum employee contribution is about $884.58 for the year.</p>
    <p>PFML applies to gross wages up to the cap, so a traditional 401(k) deferral does not reduce it. Employers may choose to cover more of the employee share, but they cannot require employees to pay more than 0.46% in 2027.</p>
  `,
  rateTableTitle: 'Massachusetts income tax rates, exemption and PFML for 2027',
  rateIntro:
    'Massachusetts uses a flat 5% individual income tax rate on most taxable income. Voters approved a 4% Fair Share surtax on taxable income above a threshold that rises with inflation each year; the 2027 draft withholding threshold is <strong>$1,143,700</strong>, up from $1,107,750 in 2026. Massachusetts has no standard deduction — instead it allows a personal exemption.',
  rateTableHtml: `
    <div class="table-wrap"><table>
      <thead><tr><th>Massachusetts 2027 item</th><th>Amount</th></tr></thead>
      <tbody>
        <tr><td>Base income tax rate</td><td class="num">5%</td></tr>
        <tr><td>High-income surtax</td><td class="num">+4% (9% total) above $1,143,700</td></tr>
        <tr><td>Personal exemption — single / married filing separately</td><td class="num">$4,400</td></tr>
        <tr><td>Personal exemption — head of household</td><td class="num">$6,800</td></tr>
        <tr><td>Personal exemption — married filing jointly</td><td class="num">$8,800</td></tr>
        <tr><td>PFML employee rate (2027)</td><td class="num">0.46% up to $192,300</td></tr>
      </tbody>
    </table></div>
    <p class="note">The personal exemption phases out at high income on the annual return; the calculator applies the full exemption as a withholding estimate. The 2027 surtax threshold is the draft inflation-adjusted figure and may be finalized by the Department of Revenue.</p>
  `,
  rateExplanationHtml: `
    <p>For a $60,000 salary, the personal exemption leaves $55,600 of Massachusetts taxable wages. At 5%, state income tax is <strong>$2,780</strong>. The 0.46% PFML deduction adds $276, for a combined state cost of <strong>$3,056</strong>. At $100,000, Massachusetts tax is $4,780 and PFML is $460.</p>
    <p>The 4% surtax only affects taxable income above the high-income threshold. A worker earning $1.2 million does not pay 9% on the whole salary — only the excess over $1,143,700 is taxed at the extra 4%.</p>
  `,
  withholdingHtml: `
    <p>Massachusetts employees complete <strong>Form M-4</strong> for state withholding; federal withholding follows <strong>Form W-4</strong>. The M-4 reports your filing status, personal exemption count and any additional withholding. If you do not file an M-4, your employer withholds using the default single status with zero exemptions plus the PFML contribution.</p>
    <p>Massachusetts generally starts from federal gross income and allows traditional 401(k) deferrals and HSA contributions to reduce Massachusetts taxable wages. Section 125 health premiums also reduce Massachusetts wages. This calculator applies the same pre-tax wage base used for federal withholding.</p>
  `,
  retirementNote:
    'Massachusetts generally conforms to federal treatment of traditional 401(k) deferrals, Section 125 health premiums and HSA/FSA contributions, so these payroll deductions reduce Massachusetts taxable wages as well as federal wages. PFML is based on gross wages and is not reduced by a 401(k).',
  examplesNote:
    'Single filer, paid every two weeks, no pre-tax deductions. Includes Massachusetts’ 5% rate, $4,400 personal exemption, 0.46% employee PFML on wages up to $192,300 and the 4% surtax above $1,143,700 (2027 draft threshold).',
  sources: [
    {
      label: 'Massachusetts Department of Revenue: Tax rates',
      url: 'https://mass.gov/info-details/tax-rates',
    },
    {
      label: 'Massachusetts Department of Revenue: Personal income tax exemptions',
      url: 'https://mass.gov/info-details/personal-income-tax-exemptions',
    },
    {
      label: 'Massachusetts Department of Family and Medical Leave: Employer contribution rates',
      url: 'https://www.mass.gov/info-details/paid-family-and-medical-leave-employer-contribution-rates-and-calculator',
    },
  ],
  faqRate: {
    question: 'What is the Massachusetts income tax rate for 2027?',
    answer:
      'Massachusetts has a flat 5% income tax rate. Taxable income above the high-income surtax threshold — $1,143,700 in the 2027 draft withholding guidance — pays an additional 4%, for 9% on that portion. Massachusetts also withholds 0.46% employee PFML on wages up to $192,300.',
  },
  faqLocal: {
    question: 'Does Massachusetts have local income taxes or paid leave deductions?',
    answer:
      'Massachusetts has no local city or county wage income tax. Workers do pay a state Paid Family and Medical Leave contribution of up to 0.46% of wages up to $192,300 in 2027. The total PFML premium is 0.88%, with large employers paying the remaining 0.42%.',
  },
  related: ['', 'new-jersey-paycheck-calculator', 'maryland-paycheck-calculator'],
});
