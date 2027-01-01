import { buildStatePage } from '../statePageBuilder';

export const washington = buildStatePage({
  slug: 'washington-paycheck-calculator',
  stateKey: 'WA',
  stateName: 'Washington',
  title: 'Washington Paycheck Calculator 2027 – PFML & WA Cares Take-Home',
  description:
    'Free Washington paycheck calculator for 2027. No state income tax — estimate take-home pay after federal tax, FICA, 0.8484% paid leave and 0.58% WA Cares.',
  heroLead:
    'Washington has no state income tax on wages, but two payroll programs still come out: Paid Family & Medical Leave and WA Cares. This 2027 calculator shows those deductions alongside federal withholding and FICA.',
  heroFact: {
    value: '1.43%',
    label: 'Combined WA payroll deduction in 2027',
    note: '0.8484% employee PFML share on wages up to $192,300 plus 0.58% WA Cares with no wage cap.',
  },
  quickLead:
    'Washington has no state income tax, but workers pay a 0.8484% Paid Family & Medical Leave employee share (up to $192,300 of wages) and a 0.58% WA Cares premium in 2027.',
  taxSummary: 'federal income tax, Washington PFML, WA Cares, Social Security and Medicare',
  stateTaxLabel: 'Washington income tax',
  leaveLabel: 'WA PFML and WA Cares',
  paycheckIntro:
    'A 2027 Washington paycheck has no state income tax withholding. Instead, workers see two state payroll deductions: the employee share of Paid Family & Medical Leave (PFML) and the WA Cares Fund premium. Federal income tax and FICA still apply as they do everywhere.',
  stateTaxCard:
    'No Washington state income tax on wages. The state’s capital gains excise tax applies to certain large investment gains, not regular paychecks.',
  localCard:
    'No local wage income tax. Employees pay 0.8484% PFML on wages up to $192,300 and 0.58% WA Cares with no wage cap in 2027.',
  localTaxHtml: `
    <p>Washington has no state or local income tax on wages, but two employee payroll programs are withheld in 2027:</p>
    <div class="table-wrap"><table>
      <thead><tr><th>Washington deduction</th><th>2027 employee rate</th><th>Wage limit</th><th>Maximum withheld</th></tr></thead>
      <tbody>
        <tr><td>Paid Family &amp; Medical Leave (PFML)</td><td class="num">0.8484%</td><td class="num">$192,300</td><td class="num">$1,631.47</td></tr>
        <tr><td>WA Cares Fund premium</td><td class="num">0.58%</td><td class="num">No cap</td><td class="num">No cap</td></tr>
      </tbody>
    </table></div>
    <p>The PFML total premium for 2027 is 1.20% of covered wages, up from 1.13% in 2026. Employees pay 70.7% of the total (0.8484%) and employers pay the remaining 29.3% (0.3516%). The PFML wage cap follows the Social Security wage base, which is $192,300 in 2027. WA Cares is 0.58% of gross wages with no cap; workers with an approved exemption (for example, certain workers with private long-term care insurance or specific visa/out-of-state status) do not pay it.</p>
  `,
  rateTableTitle: 'Washington payroll rates for 2027',
  rateIntro:
    'Washington does not have a personal income tax on wages, so there are no income tax brackets to look up. The 2027 payroll math instead depends on the PFML premium and the WA Cares premium, both published by Washington state agencies.',
  rateTableHtml: `
    <div class="table-wrap"><table>
      <thead><tr><th>Washington 2027 item</th><th>Rule</th></tr></thead>
      <tbody>
        <tr><td>State income tax on wages</td><td class="num">None</td></tr>
        <tr><td>PFML total premium</td><td class="num">1.20% of covered wages</td></tr>
        <tr><td>PFML employee share</td><td class="num">70.7% of total = 0.8484%</td></tr>
        <tr><td>PFML employer share</td><td class="num">29.3% of total = 0.3516%</td></tr>
        <tr><td>PFML wage cap</td><td class="num">$192,300 (2027 Social Security wage base)</td></tr>
        <tr><td>WA Cares employee premium</td><td class="num">0.58% of gross wages, no cap</td></tr>
      </tbody>
    </table></div>
    <p class="note">PFML and WA Cares are generally calculated on gross wages, so a traditional 401(k) or health premium does not lower them. Employers may choose to pay the employee PFML share as a benefit; if yours does, your take-home pay is higher than this estimate.</p>
  `,
  rateExplanationHtml: `
    <p>At $60,000 of gross wages, the employee PFML contribution is about <strong>$509.04</strong> (0.8484%) and WA Cares is <strong>$348</strong> (0.58%), for a combined <strong>$857.04</strong> — roughly $32.96 per biweekly paycheck. At $100,000, the combined deduction is about $1,428.40. Once wages pass $192,300, PFML stops but WA Cares continues on every dollar.</p>
    <p>Because Washington has no income tax, a Washington worker keeps more of each paycheck than a worker at the same salary in a state with a 5% or higher income tax, even after PFML and WA Cares. Federal income tax and FICA are the same everywhere.</p>
  `,
  withholdingHtml: `
    <p>Washington has no state income tax withholding form. Employers withhold federal income tax based on <strong>Form W-4</strong>, FICA, the employee PFML share and WA Cares. New employees complete the WA Cares exemption process only if they qualify for an exemption; otherwise the 0.58% premium is withheld automatically.</p>
    <p>Because there is no state income tax, a traditional 401(k), health premium or HSA/FSA contribution only changes federal withholding and FICA (health/HSA/FSA also reduce FICA; 401(k) does not). None of those deductions reduce PFML or WA Cares, which are based on gross wages.</p>
  `,
  retirementNote:
    'Washington has no state income tax, so a traditional 401(k) only reduces federal taxable wages and federal income tax — it does not reduce FICA, PFML or WA Cares. HSA/FSA and Section 125 health contributions reduce federal income tax and FICA, but not PFML or WA Cares.',
  examplesNote:
    'Single filer, paid every two weeks, no pre-tax deductions. No Washington income tax. Includes 0.8484% employee PFML on wages up to $192,300 and 0.58% WA Cares on all wages.',
  sources: [
    {
      label: 'Washington Paid Family & Medical Leave: 2027 updates',
      url: 'https://paidleave.wa.gov/updates',
    },
    {
      label: 'Washington Employment Security Department: 2027 PFML premium rate news release',
      url: 'https://esd.wa.gov/about-us/news-release/2026/paid-family-medical-leave-premium-rate-increases-12-2027',
    },
    {
      label: 'WA Cares Fund: Premium and exemption information',
      url: 'https://wacaresfund.wa.gov/',
    },
  ],
  faqRate: {
    question: 'Does Washington have a state income tax in 2027?',
    answer:
      'No. Washington does not tax regular wages with a state income tax. Workers pay federal income tax and FICA, plus a 0.8484% employee Paid Family & Medical Leave premium on wages up to $192,300 and a 0.58% WA Cares premium on all wages in 2027. Washington does tax certain large capital gains, which is not paycheck withholding.',
  },
  faqLocal: {
    question: 'What are the Washington PFML and WA Cares rates for 2027?',
    answer:
      'The 2027 PFML total premium is 1.20% of covered wages; employees pay 70.7% of that, or 0.8484%, up to the $192,300 Social Security wage base. The WA Cares premium is 0.58% of gross wages with no wage cap. Together they are about 1.43% of wages for most workers.',
  },
  related: ['', 'oregon-paycheck-calculator', 'california-paycheck-calculator'],
});
