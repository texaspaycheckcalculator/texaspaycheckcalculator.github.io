import type { CalculatorPageData } from '../types';
import { COMMON_FEDERAL_SOURCES, SOURCES } from '../common';

const oregon: CalculatorPageData = {
  slug: 'oregon-paycheck-calculator',
  path: '/oregon-paycheck-calculator/',
  stateKey: 'OR',
  title: 'Oregon Paycheck Calculator 2027 – Take-Home Pay & Local Tax',
  description:
    'Free Oregon paycheck calculator for 2027. Estimate take-home pay after federal tax, Oregon income tax, Paid Leave, transit tax and FICA.',
  h1: 'Oregon Paycheck Calculator',
  heroLead:
    'Estimate your 2027 Oregon take-home pay with the state income tax, federal tax subtraction, Paid Leave Oregon, the Statewide Transit Tax and optional Portland-area local taxes included.',
  quickAnswer:
    '<p><strong>Oregon taxes wages at 4.75% to 9.9% and lets you subtract federal income tax first.</strong> A single Oregon worker earning <strong>$60,000</strong> takes home about <strong>$46,085 a year</strong> — roughly <strong>$1,772.49 every two weeks</strong> — after federal tax, Oregon income tax, Paid Leave Oregon, the Statewide Transit Tax, Social Security and Medicare.</p>',
  examples: {
    state: 'OR',
    note: 'Single filer, paid every two weeks, no pre-tax deductions, living outside the Portland-area local tax districts. Includes Oregon income tax, Paid Leave Oregon (0.6% employee share), the 0.1% Statewide Transit Tax, federal income tax and FICA.',
  },
  sections: [
    {
      id: 'what-comes-out-of-oregon-paycheck',
      title: 'What comes out of an Oregon paycheck?',
      tocLabel: 'What comes out of your pay',
      html: `
        <p>An Oregon paycheck has more state-level lines than most states. Before benefits and post-tax deductions, you can see up to six:</p>
        <div class="check-grid">
          <div class="check-card"><strong>Federal income tax</strong>IRS Publication 15-T (2027) withholding based on your pay, filing status and Form W-4.</div>
          <div class="check-card"><strong>Oregon income tax</strong>A graduated tax from 4.75% to 9.9% that allows a subtraction for federal income tax withheld, up to $9,000.</div>
          <div class="check-card"><strong>Paid Leave Oregon</strong>The employee share is 0.6% of gross wages in 2027, up to the Social Security wage cap. It does not reduce income tax.</div>
          <div class="check-card"><strong>Statewide Transit Tax</strong>0.1% of gross wages, withheld from most Oregon employees. Portland-area Metro and Multnomah County taxes may add more for higher earners.</div>
        </div>
        <p>Paid Leave Oregon and the transit tax are relatively small, but together they cost a typical worker several hundred dollars a year. Add the federal tax subtraction and the local Portland thresholds, and an Oregon paycheck calculator needs more than a single flat rate to be useful.</p>
      `,
    },
    {
      id: 'oregon-income-tax-brackets-2027',
      title: 'Oregon income tax brackets and 2027 withholding',
      tocLabel: 'Oregon brackets & subtraction',
      html: `
        <p>Oregon uses four graduated rates for 2027. The brackets are the same for single, married filing separately and head of household filers; married filing jointly gets double the thresholds:</p>
        <div class="table-wrap"><table>
          <thead><tr><th>Oregon taxable income</th><th>Single / MFS / HOH rate</th><th>Married filing jointly rate</th></tr></thead>
          <tbody>
            <tr><td>First $4,700 single · $9,400 joint</td><td class="num">4.75%</td><td class="num">4.75%</td></tr>
            <tr><td>$4,700 – $11,750 single · $9,400 – $23,500 joint</td><td class="num">6.75%</td><td class="num">6.75%</td></tr>
            <tr><td>$11,750 – $125,000 single · $23,500 – $250,000 joint</td><td class="num">8.75%</td><td class="num">8.75%</td></tr>
            <tr><td>Over $125,000 single · over $250,000 joint</td><td class="num">9.90%</td><td class="num">9.90%</td></tr>
          </tbody>
        </table></div>
        <p>Three features separate Oregon's payroll math from a simple bracket table:</p>
        <ul class="check-list">
          <li><strong>Standard deduction in the withholding formula:</strong> this calculator uses $3,000 for single or married filing separately and $6,000 for married filing jointly or head of household, matching the two-tier structure of Oregon's withholding formula.</li>
          <li><strong>Federal income tax subtraction:</strong> Oregon lets workers subtract federal income tax withheld from Oregon wages, up to $9,000 for 2027. The subtraction phases down at higher incomes and reaches zero at $145,000 for single filers or $290,000 for joint filers.</li>
          <li><strong>Personal credit:</strong> the calculator applies the full $272 credit for single, married filing separately or head of household filers and $544 for married filing jointly. Oregon phases this credit out at higher incomes, which this estimate does not model.</li>
        </ul>
        <p>For a single worker earning $60,000, the calculator starts with $60,000, subtracts the $3,000 standard deduction and $4,952 of federal income tax withheld, leaving $52,048. The bracket tax is about $4,225.20; after the $272 credit, Oregon income tax is about <strong>$3,953.20</strong>. Your employer's actual withholding follows the Oregon Department of Revenue's 2027 formulas and may vary slightly with allowances.</p>
      `,
    },
    {
      id: 'paid-leave-oregon-and-transit-tax',
      title: 'Paid Leave Oregon and Statewide Transit Tax',
      tocLabel: 'Paid Leave & transit tax',
      html: `
        <p>Two statewide payroll deductions appear on almost every Oregon paycheck, separate from income tax:</p>
        <div class="table-wrap"><table>
          <thead><tr><th>Deduction</th><th>2027 employee cost</th><th>Wage cap</th><th>Details</th></tr></thead>
          <tbody>
            <tr><td>Paid Leave Oregon</td><td class="num">0.6% of gross wages</td><td class="num">$192,300</td><td>Total contribution rate is 1%. Employees pay 60% (0.6%); employers with 25+ employees pay 0.4%. Maximum employee cost in 2027 is $1,153.80.</td></tr>
            <tr><td>Oregon Statewide Transit Tax</td><td class="num">0.1% of gross wages</td><td class="num">No cap</td><td>Withheld from wages of most Oregon employees to fund public transit across the state.</td></tr>
          </tbody>
        </table></div>
        <p>At $60,000 of gross wages, Paid Leave Oregon costs $360 a year and the transit tax costs $60, for $420 combined — about $16.15 per biweekly paycheck. At $100,000, the combined cost is $700. Both are based on <strong>gross wages</strong>, so 401(k) and health deductions do not reduce them, and both are post-tax deductions that do not lower federal or Oregon income tax.</p>
        <p>Small employers with fewer than 25 employees do not pay the employer share of Paid Leave Oregon, but the employee share is still withheld. If you are self-employed or an independent contractor, participation is optional and handled differently.</p>
      `,
    },
    {
      id: 'portland-area-local-taxes',
      title: 'Portland-area local taxes: Metro SHS and Multnomah PFA',
      tocLabel: 'Portland-area local taxes',
      html: `
        <p>Most of Oregon has no local income tax on wages. In the Portland area, two personal income taxes apply to higher earners who live or work in the relevant district:</p>
        <div class="table-wrap"><table>
          <thead><tr><th>Local tax</th><th>2027 rate</th><th>2027 income threshold (single / joint)</th></tr></thead>
          <tbody>
            <tr><td>Metro Supportive Housing Services (SHS)</td><td class="num">1%</td><td class="num">Over $132,000 single · over $211,000 joint</td></tr>
            <tr><td>Multnomah County Preschool for All (PFA)</td><td class="num">1.5% + 1.5%</td><td class="num">1.5% over $125,000 single / $200,000 joint, plus another 1.5% over $250,000 single / $400,000 joint</td></tr>
          </tbody>
        </table></div>
        <p>These are not payroll taxes on every dollar. They apply only to income above the thresholds and only if you live or work in the Metro district or Multnomah County. Your employer may withhold them if you earn $200,000 or more, or you can elect withholding. Use the <strong>Portland-area local taxes</strong> selector in the calculator to add one or both.</p>
        <p>For a single filer earning $200,000 and living in both districts, the calculator estimates about $1,730 of combined Metro and PFA tax on top of Oregon income tax. That is an estimate based on Oregon taxable income; the official local forms use their own additions and subtractions, so treat the local figure as a planning number rather than an exact withholding amount.</p>
      `,
    },
    {
      id: 'oregon-paycheck-calculator-examples',
      title: 'Oregon paycheck calculator: take-home examples for 2027',
      tocLabel: 'Take-home pay examples',
      html: `
        <p>These estimates are for a single worker paid every two weeks, with no pre-tax deductions and no Portland-area local tax:</p>
        {{EXAMPLES_TABLE}}
        <p>Oregon's combined state and paid-leave cost rises quickly with income. At $60,000, Oregon income tax plus Paid Leave and transit taxes are about $4,373 a year, compared with about $2,422 in Colorado and zero in Texas or Florida, which have no state income tax or paid-leave payroll deduction. The federal tax subtraction keeps the Oregon income tax from rising even faster at middle incomes, but it phases out above $125,000 for single filers.</p>
      `,
    },
    {
      id: 'oregon-hourly-paycheck-calculator',
      title: 'Oregon hourly paycheck calculator and overtime',
      tocLabel: 'Hourly pay & overtime',
      html: `
        <p>Switch the calculator to <strong>Hourly</strong> to estimate an hourly schedule. Enter your rate, regular hours and any overtime or double-time hours. At $25 an hour and 40 hours a week, gross pay is $52,000. A single Oregon worker with no pre-tax deductions and no local tax keeps about <strong>$40,328.80 a year</strong>, or <strong>$1,551.11 every two weeks</strong>, after federal tax, Oregon income tax of about $3,337.20, Paid Leave Oregon, the transit tax, Social Security and Medicare.</p>
        <p>Most Oregon employees covered by the federal FLSA earn 1.5 times their regular rate after 40 hours in a workweek, and some Oregon industries also have daily overtime rules. Overtime is taxed like regular wages and counts toward gross wages for Paid Leave Oregon and the transit tax. The calculator adds overtime at 1.5 times your rate for the hours you enter.</p>
      `,
    },
    {
      id: 'oregon-401k-pers-w4',
      title: '401(k), PERS and W-4 details in Oregon',
      tocLabel: '401(k), PERS & W-4',
      html: `
        <ul class="check-list">
          <li><strong>Traditional 401(k) or 403(b):</strong> lowers federal and Oregon income tax, but not Social Security, Medicare, Paid Leave Oregon or the transit tax.</li>
          <li><strong>PERS contributions:</strong> public employees may pay into PERS on a pre-tax or post-tax basis depending on the plan and member category. Use the 401(k) field for pre-tax retirement contributions; check your pay stub for the exact treatment.</li>
          <li><strong>Health insurance, HSA and FSA:</strong> payroll contributions lower federal and Oregon income tax plus FICA. Paid Leave and the transit tax remain based on gross wages.</li>
          <li><strong>Roth 401(k) and other post-tax deductions:</strong> do not reduce current taxable wages.</li>
        </ul>
        <p>Oregon generally uses your federal <strong>Form W-4</strong> filing status and allowances for state withholding unless you submit a different number of Oregon allowances. If your federal and state allowances differ, or you want extra Oregon withholding, give your employer a new Oregon withholding certificate. This calculator assumes the same filing status for federal and Oregon purposes and the standard credits described above.</p>
      `,
    },
    {
      id: 'adp-oregon-paycheck-calculator',
      title: 'ADP Oregon paycheck calculator: why numbers differ',
      tocLabel: 'ADP & payroll differences',
      html: `
        <p>If an <strong>ADP Oregon paycheck calculator</strong> estimate or your stub is different, check these Oregon-specific items:</p>
        <ul>
          <li><strong>Paid Leave and transit tax.</strong> Both are small but visible. If your employer pays the employee share or your pay stub shows a different transit treatment, take-home pay will differ.</li>
          <li><strong>PERS or retirement plan.</strong> Public employers may withhold PERS contributions that are not a standard 401(k) election; pre-tax and post-tax treatment changes take-home pay.</li>
          <li><strong>Portland-area local taxes.</strong> Metro SHS and Multnomah PFA apply only above income thresholds and only in certain districts. They are not statewide.</li>
          <li><strong>Federal subtraction and allowances.</strong> Oregon withholding depends on federal tax withheld and your withholding allowances; a mid-year W-4 change affects both federal and state withholding.</li>
        </ul>
        <p>Our tool is independent and not affiliated with ADP. For a salary-focused comparison, use the <a href="/adp-salary-paycheck-calculator/">ADP salary paycheck calculator</a> and review each line against your earnings statement.</p>
      `,
    },
  ],
  faqs: [
    {
      question: 'How much is $60,000 after taxes in Oregon?',
      answer:
        'A single Oregon worker earning $60,000 in 2027, with no pre-tax deductions and no Portland-area local tax, takes home about $46,084.80 a year, or $1,772.49 every two weeks. Oregon income tax is about $3,953.20, Paid Leave Oregon plus the transit tax is $420, federal income tax is about $4,952, Social Security is $3,720 and Medicare is $870.',
    },
    {
      question: 'How much is $100,000 after taxes in Oregon?',
      answer:
        'A single Oregon worker earning $100,000 with no pre-tax deductions and no local tax keeps about $71,661.50 in 2027, or $2,756.21 every two weeks. Oregon income tax is about $7,099, Paid Leave and transit taxes total $700, federal income tax is about $12,889.50, Social Security is $6,200 and Medicare is $1,450.',
    },
    {
      question: 'What is the Paid Leave Oregon employee rate for 2027?',
      answer:
        'Employees pay 0.6% of gross wages toward Paid Leave Oregon in 2027, which is 60% of the 1% total rate. The wage cap is $192,300, so the maximum employee contribution is $1,153.80 a year. Employers with 25 or more employees pay the remaining 0.4%.',
    },
    {
      question: 'What is the Oregon federal tax subtraction?',
      answer:
        'Oregon lets workers subtract federal income tax withheld from Oregon wages, up to $9,000 in 2027. The subtraction phases down at higher incomes and reaches zero at $145,000 for single filers or $290,000 for married filing jointly. This calculator applies your estimated federal income tax withheld, capped at the allowed amount.',
    },
    {
      question: 'Does Portland have a local income tax?',
      answer:
        'The City of Portland does not levy a general wage tax, but Portland-area residents and workers may owe Metro Supportive Housing Services tax (1% over $132,000 single or $211,000 joint in 2027) and Multnomah County Preschool for All tax (1.5% over $125,000 single or $200,000 joint, plus another 1.5% above $250,000 single or $400,000 joint). Use the local selector in the calculator to include them.',
    },
    {
      question: 'What is the Oregon Statewide Transit Tax?',
      answer:
        'It is a 0.1% employee withholding tax on wages, paid through payroll, to fund public transit across Oregon. It has no wage cap. At $60,000 of gross wages, it costs $60 a year.',
    },
    {
      question: 'How much is $25 an hour after taxes in Oregon?',
      answer:
        'At $25 an hour and 40 hours a week, gross pay is $52,000 a year. A single Oregon worker with no pre-tax deductions and no local tax takes home about $40,328.80 a year, or $1,551.11 every two weeks, in 2027.',
    },
    {
      question: 'How is overtime taxed in Oregon?',
      answer:
        'Overtime is taxed like regular wages. Most covered employees earn 1.5 times their regular rate after 40 hours in a workweek under federal law, and some Oregon industries have daily overtime rules. Overtime pay is subject to federal and Oregon income tax, FICA, Paid Leave Oregon and the transit tax.',
    },
  ],
  sources: [
    ...COMMON_FEDERAL_SOURCES,
    {
      label: 'Oregon Department of Revenue: Withholding Tax Formulas, 150-206-436 (2027)',
      url: 'https://www.oregon.gov/dor/forms/formspubs/withholding-tax-formulas_206-436_2027.pdf',
    },
    {
      label: 'Oregon Employment Department: Current Tax and Contribution Rates (2027)',
      url: 'https://www.oregon.gov/employ/businesses/pages/current-tax-rate.aspx',
    },
    {
      label: 'Paid Leave Oregon: Contributions calculator',
      url: 'https://paidleave.oregon.gov/employers/contributions-calculator.html',
    },
    {
      label: 'City of Portland Revenue Division: Personal Income Tax Filing and Payment Information',
      url: 'https://www.portland.gov/revenue/personal-tax',
    },
    SOURCES.dolOvertime,
  ],
  related: ['', 'colorado-paycheck-calculator', 'adp-salary-paycheck-calculator'],
};

export default oregon;
