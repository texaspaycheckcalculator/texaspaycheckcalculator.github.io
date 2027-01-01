import type { CalculatorPageData } from '../types';
import { COMMON_FEDERAL_SOURCES, SOURCES } from '../common';

const adpSalary: CalculatorPageData = {
  slug: 'adp-salary-paycheck-calculator',
  path: '/adp-salary-paycheck-calculator/',
  stateKey: 'OTHER',
  title: 'ADP Salary Paycheck Calculator 2027 – Free Take-Home Estimate',
  description:
    'Independent ADP salary paycheck calculator for 2027. See take-home pay after federal tax, FICA, state and local taxes. Not affiliated with ADP.',
  h1: 'ADP Salary Paycheck Calculator',
  heroLead:
    'Turn an annual salary into an estimated 2027 take-home paycheck. Choose one of 51 state and city calculators covering all 50 states and Washington, D.C. — including Texas, Florida, New York City, California and New Jersey — or use the federal-only estimate. Independent tool; not affiliated with ADP.',
  quickAnswer:
    '<p><strong>A salary paycheck calculator turns gross salary into net pay</strong> by subtracting federal income tax, Social Security, Medicare, state and local taxes, and any deductions you elect. On a $60,000 salary with no state income tax, a single worker takes home about <strong>$50,458 a year</strong> — roughly <strong>$1,940.69 every two weeks</strong> — in 2027. Add your state in the calculator for a state-specific result.</p>',
  examples: {
    state: 'OTHER',
    salaries: [50000, 60000, 75000, 100000],
    note: 'Federal-only estimate: single filer, paid every two weeks, no pre-tax deductions, no state income tax. Choose a supported state in the calculator to add state and local taxes, including New York City, Colorado FAMLI, Oregon Paid Leave and local Ohio or Michigan taxes.',
  },
  showStateComparison: true,
  sections: [
    {
      id: 'what-is-adp-salary-paycheck-calculator',
      title: 'What is an ADP salary paycheck calculator?',
      tocLabel: 'What this calculator does',
      html: `
        <p>An <strong>ADP salary paycheck calculator</strong> is a tool that estimates what a yearly salary pays after taxes and deductions. ADP is a large payroll and human-resources company, and “ADP paycheck calculator” is a common search because many employees see ADP on their pay stub or employee portal. This page is an independent salary-to-take-home estimator built with the same public 2027 tax rules — it is <strong>not affiliated with, endorsed by or connected to ADP</strong>.</p>
        <p>Enter an annual salary, choose a state and filing status, and the calculator estimates:</p>
        <ul class="check-list">
          <li>Federal income tax withholding using the 2027 IRS Publication 15-T percentage method.</li>
          <li>Social Security and Medicare, including the Additional Medicare Tax above $200,000.</li>
          <li>State income tax for all 50 states and Washington, D.C. (51 state and city calculators, including New York City), plus local taxes where they apply.</li>
          <li>Pre-tax 401(k), health insurance and HSA/FSA contributions, and post-tax deductions.</li>
        </ul>
        <p>Use it to sanity-check a job offer, plan a budget or compare your take-home pay with an actual ADP pay stub. It is a salary-focused companion to our state calculators for <a href="/">Texas</a>, <a href="/florida-paycheck-calculator/">Florida</a> and <a href="/nyc-paycheck-calculator/">New York City</a>.</p>
      `,
    },
    {
      id: 'how-to-use-salary-paycheck-calculator',
      title: 'How to use the salary paycheck calculator',
      tocLabel: 'How to use it',
      html: `
        <ol class="steps">
          <li><strong>Keep “Salary” selected and enter gross annual pay.</strong> Use the pre-tax salary from your offer letter or pay stub — not the monthly or biweekly amount. Or switch to Hourly to enter an hourly rate, hours and overtime.</li>
          <li><strong>Choose your state.</strong> The quick tabs cover Texas, Florida and New York City. Use the state menu for any of the 50 states and Washington, D.C. — including California, Illinois, Ohio, Michigan, Colorado, Oregon, New Jersey, Georgia, Arizona, Pennsylvania, North Carolina, Virginia, Washington, Massachusetts, Maryland, Connecticut, Utah, Iowa, Kentucky, Louisiana, Nevada, Tennessee, Indiana, Oklahoma, South Carolina, Alabama, Kansas, Arkansas, Delaware, Hawaii, Idaho, Maine, Minnesota, Mississippi, Missouri, Montana, Nebraska, New Mexico, North Dakota, Rhode Island, Vermont, West Virginia, Wisconsin, Alaska, New Hampshire, South Dakota and Wyoming — or “Other state” for a federal-only estimate.</li>
          <li><strong>Pick your pay schedule and filing status.</strong> Weekly, every two weeks, twice a month and monthly show the same annual pay split into a different number of paychecks. Filing status changes federal withholding.</li>
          <li><strong>Add local details if your state asks.</strong> NYC residency, Ohio city or school district rate, Michigan city tax, Portland-area local taxes, Pennsylvania, Maryland, Indiana, Delaware and Missouri local tax presets or fields, or Kentucky and Alabama local occupational tax rates appear automatically for those states.</li>
          <li><strong>Open “Deductions &amp; W-4 details” for a closer match.</strong> Add 401(k) percent, health premiums, HSA/FSA, post-tax deductions and W-4 Step 2, 3 or 4 entries if you use them.</li>
          <li><strong>Read the take-home figure and breakdown.</strong> The big number is per paycheck; the table below shows every tax and deduction per paycheck and per year.</li>
        </ol>
        <div class="callout"><div><p><strong>Supported states in this calculator:</strong> all 50 states and Washington, D.C. are supported (51 state and city calculators). New York includes NYC resident, Yonkers and rest-of-state/commuter options. Local tax fields appear for Ohio, Michigan, Oregon, Pennsylvania, Maryland, Indiana, Kentucky, Alabama, Delaware and Missouri. “Other state” estimates federal income tax and FICA only — it leaves out state income tax, so your real take-home pay in a state with an income tax will generally be lower.</p></div></div>
      `,
    },
    {
      id: 'what-the-calculator-includes',
      title: 'What the salary paycheck calculator includes',
      tocLabel: 'What is included',
      html: `
        <div class="table-wrap"><table>
          <thead><tr><th>Component</th><th>2027 treatment</th><th>Included?</th></tr></thead>
          <tbody>
            <tr><td>Federal income tax</td><td>IRS Publication 15-T percentage method using your filing status and W-4 entries.</td><td>Yes</td></tr>
            <tr><td>Social Security</td><td>6.2% of wages up to $192,300; maximum $11,922.60.</td><td>Yes</td></tr>
            <tr><td>Medicare</td><td>1.45% of all wages, plus 0.9% on wages above $200,000.</td><td>Yes</td></tr>
            <tr><td>State and local income tax</td><td>2027 rules for all 50 states and Washington, D.C. (51 state and city calculators including NYC); local city, county, school, occupational and Portland-area taxes where modeled.</td><td>Yes</td></tr>
            <tr><td>State paid leave / disability</td><td>NY PFL and disability, Colorado FAMLI, Paid Leave Oregon and transit tax, California SDI, New Jersey TDI/FLI/UI, Washington PFML/WA Cares, Massachusetts PFML, Maryland FAMLI, Connecticut Paid Leave, Delaware Paid Leave, Hawaii TDI, Maine PFML, Minnesota Paid Leave and Rhode Island TDI.</td><td>Yes</td></tr>
            <tr><td>Pre-tax deductions</td><td>Traditional 401(k) up to $25,500, Section 125 health premiums, HSA/FSA.</td><td>Yes</td></tr>
            <tr><td>Post-tax deductions</td><td>Roth 401(k), garnishments, union dues or other after-tax items you enter.</td><td>Yes</td></tr>
            <tr><td>Bonuses, RSUs, commissions</td><td>Supplemental wages have separate withholding rules.</td><td>No</td></tr>
            <tr><td>Employer payroll taxes</td><td>Employer Social Security, Medicare, FUTA and state unemployment taxes.</td><td>No</td></tr>
            <tr><td>Self-employment tax</td><td>1099 income and quarterly estimated taxes.</td><td>No</td></tr>
          </tbody>
        </table></div>
      `,
    },
    {
      id: 'salary-take-home-examples',
      title: 'Salary take-home pay examples for 2027',
      tocLabel: 'Salary examples',
      html: `
        <p>Here is what a single worker with no pre-tax deductions and no state income tax keeps at four salaries, using the calculator's federal-only mode:</p>
        {{EXAMPLES_TABLE}}
        <p>At $50,000, federal income tax is about $3,752, FICA is $3,825 and take-home pay is $42,423 a year, or $1,631.65 every two weeks. At $60,000 the federal tax is $4,952 and take-home pay is $50,458. The share of pay that reaches your account falls slowly as income rises because each new federal bracket applies only to the next slice of income.</p>
      `,
    },
    {
      id: 'salary-after-taxes-by-state',
      title: '$60,000 salary after taxes across all 50 states and D.C.',
      tocLabel: '$60,000 by state',
      html: `
        <p>State taxes are often the biggest difference between two offers with the same salary. This table runs the same $60,000 salary through all 51 supported 2027 calculators:</p>
        {{STATE_COMPARISON_TABLE}}
        <p>At $60,000, the nine states without a wage income tax — Alaska, Florida, Nevada, New Hampshire, South Dakota, Tennessee, Texas, Washington and Wyoming — leave the most take-home pay. Washington is close behind: it has no income tax, but PFML and WA Cares still take about $857. New York City, Oregon, Maryland, Massachusetts, Connecticut and Hawaii leave the least: New York City taxes state, city and leave programs; Oregon adds Paid Leave and a transit tax; Maryland combines state brackets with county tax and FAMLI; Massachusetts adds PFML on top of its 5% tax; Connecticut adds 0.5% Paid Leave plus a phase-out exemption; and Hawaii adds TDI and new 2027 brackets.</p>
        <p>If you are comparing offers in different cities, remember that local taxes can move the result too. A 2.5% Ohio city tax on $60,000 adds $1,500, a 2.4% Detroit resident tax adds $1,440, and a 2.02% Marion County, Indiana rate adds about $1,192. Use the state dropdown in the calculator above to add local details.</p>
      `,
    },
    {
      id: 'salary-vs-hourly-pay',
      title: 'Salary vs hourly pay: converting between them',
      tocLabel: 'Salary vs hourly',
      html: `
        <p>A salary is usually stated as gross pay per year, while hourly workers are paid for the hours they actually work. To compare the two, multiply the hourly rate by hours per week and by 52 weeks. At $25 an hour and 40 hours a week, annual gross pay is $52,000. Add overtime and the effective hourly value of a salaried job changes.</p>
        <div class="table-wrap"><table>
          <thead><tr><th>Pay schedule for a $60,000 salary</th><th>Paychecks per year</th><th>Gross per paycheck</th><th>Take-home per paycheck (federal-only example)</th></tr></thead>
          <tbody>
            <tr><td>Weekly</td><td class="num">52</td><td class="num">$1,153.85</td><td class="num">$970.35</td></tr>
            <tr><td>Every two weeks</td><td class="num">26</td><td class="num">$2,307.69</td><td class="num">$1,940.69</td></tr>
            <tr><td>Twice a month</td><td class="num">24</td><td class="num">$2,500.00</td><td class="num">$2,102.42</td></tr>
            <tr><td>Monthly</td><td class="num">12</td><td class="num">$5,000.00</td><td class="num">$4,204.83</td></tr>
          </tbody>
        </table></div>
        <p>Your annual take-home pay is the same in each row; the paycheck size changes with the schedule. Biweekly paychecks are smaller than semimonthly paychecks because 26 checks cover the year instead of 24. Switch the pay schedule in the calculator to see the per-paycheck figure update.</p>
        <p><strong>Salaried vs hourly and overtime:</strong> salaried employees are often exempt from overtime, but not always. Hourly employees covered by the FLSA generally earn 1.5 times their regular rate after 40 hours in a workweek. Switch to <strong>Hourly</strong> in the calculator to add overtime and double-time hours.</p>
      `,
    },
    {
      id: 'why-numbers-differ-from-adp',
      title: 'Why your paycheck may differ from ADP',
      tocLabel: 'Why numbers differ',
      html: `
        <p>Payroll providers such as ADP calculate paychecks from the elections and settings your employer gives them. If your actual pay stub differs from this estimate, one of these is usually responsible:</p>
        <ul>
          <li><strong>Benefit elections.</strong> Health, dental, vision, life insurance, HSA, FSA and 401(k) amounts are set in payroll. A premium or contribution you did not enter here lowers your real take-home pay.</li>
          <li><strong>W-4 and state certificates.</strong> Step 2 (multiple jobs), Step 3 credits, Step 4 extra withholding and state allowances all change withholding. An old W-4 can be wrong after a marriage, a second job or a new child.</li>
          <li><strong>Local taxes.</strong> City, school district, county and transit taxes depend on your address and work location. They appear only if your employer has the right local tax codes.</li>
          <li><strong>Supplemental pay.</strong> Bonuses, commissions, shift differentials, RSUs and reimbursements follow separate withholding rules and can change the tax on a single paycheck.</li>
          <li><strong>Timing and rounding.</strong> Mid-year raises, a first or final partial paycheck, benefit changes and per-paycheck rounding shift amounts by a few dollars.</li>
          <li><strong>Multiple jobs or a working spouse.</strong> One employer does not know about the other income unless you check Step 2 or request extra withholding.</li>
        </ul>
        <p>Compare your pay stub line by line with the breakdown in the calculator. If a line does not match, ask your payroll team how that deduction or tax is calculated. This page is not affiliated with ADP.</p>
      `,
    },
    {
      id: '401k-benefits-and-w4',
      title: '401(k), health insurance and W-4 details',
      tocLabel: '401(k), benefits & W-4',
      html: `
        <p>Deductions change a salary paycheck estimate more than most people expect. Open the advanced section of the calculator to model them:</p>
        <ul class="check-list">
          <li><strong>Traditional 401(k):</strong> lowers federal and state income tax (except in states with different rules), but not Social Security or Medicare. The 2027 employee limit is $25,500, with an extra $8,500 catch-up for workers 50 and older.</li>
          <li><strong>Health insurance through a Section 125 plan:</strong> lowers income tax and FICA. An HSA through payroll lowers income tax and FICA too; 2027 limits are $4,500 for self-only coverage and $9,000 for family coverage.</li>
          <li><strong>Health FSA:</strong> the 2027 salary reduction limit is $3,500. Dependent care FSA limits are separate.</li>
          <li><strong>Roth 401(k) and post-tax deductions:</strong> do not lower current taxable wages, but still reduce the cash that reaches your bank account.</li>
        </ul>
        <p>If you are paid a salary and want a more accurate withholding number, check your most recent pay stub for your federal and state filing status, year-to-date gross wages and pre-tax deductions, then mirror those inputs here.</p>
      `,
    },
  ],
  faqs: [
    {
      question: 'Is this ADP’s official paycheck calculator?',
      answer:
        'No. This is an independent salary paycheck calculator that uses public 2027 tax rules. It is not affiliated with, endorsed by or connected to ADP. ADP is a payroll provider; its official calculator may use different assumptions and state coverage.',
    },
    {
      question: 'How does ADP calculate salary paychecks?',
      answer:
        'Payroll providers generally divide annual salary by the number of pay periods to get gross pay, subtract pre-tax deductions, apply federal, state and local withholding plus FICA, then subtract post-tax deductions. The exact result depends on the W-4, state certificates, benefits and local tax codes your employer has on file.',
    },
    {
      question: 'How much is $60,000 a year per paycheck before taxes?',
      answer:
        'A $60,000 salary is $1,153.85 per week (52 checks), $2,307.69 every two weeks (26), $2,500.00 twice a month (24) or $5,000.00 per month (12), before any taxes or deductions.',
    },
    {
      question: 'How much is $60,000 after taxes?',
      answer:
        'For a single filer with no pre-tax deductions in 2027, federal-only take-home pay is about $50,458 a year, or $1,940.69 every two weeks. Among the states in this calculator, the same salary leaves about $50,458 in Texas and Florida, $49,045.53 in Ohio, $48,167.25 in Michigan, $48,036 in Colorado, $47,637.74 in Illinois, $46,084.80 in Oregon and $45,673.91 in New York City, before local city or school taxes.',
    },
    {
      question: 'Does ADP take taxes out of salary?',
      answer:
        'Payroll providers such as ADP withhold taxes on behalf of the employer and send them to the IRS and state or local agencies. The money is not kept by ADP. Your employer sets up your salary, withholding certificates and deductions, and ADP calculates the paycheck from those inputs.',
    },
    {
      question: 'Which states does this salary paycheck calculator support?',
      answer:
        'It includes detailed 2027 state calculators for Texas, Florida, New York City, Illinois, Ohio, Michigan, Colorado and Oregon. Choose “Other state” for a federal-only estimate if your state is not listed; state income tax is not included in that mode.',
    },
    {
      question: 'Can I use this calculator for hourly pay?',
      answer:
        'Yes. Switch from Salary to Hourly, enter your hourly rate, regular hours per week and any overtime or double-time hours. The calculator converts your schedule to annual gross pay, applies 2027 withholding and shows take-home pay per paycheck and per year.',
    },
    {
      question: 'How much is $75,000 a year after taxes?',
      answer:
        'With no state income tax and no pre-tax deductions, a single worker earning $75,000 takes home about $61,873 a year, or $2,379.73 every two weeks, in 2027. Add your state in the calculator to subtract state and local taxes; New York City, Oregon and Illinois reduce take-home pay the most among the states covered here.',
    },
  ],
  sources: [
    ...COMMON_FEDERAL_SOURCES,
    SOURCES.irs15,
    {
      label: 'Texas Paycheck Calculator: 2027 take-home examples',
      url: 'https://texaspaycheckcalculator.github.io/',
    },
    {
      label: 'NYC Paycheck Calculator: 2027 state, city and PFL guide',
      url: 'https://texaspaycheckcalculator.github.io/nyc-paycheck-calculator/',
    },
  ],
  related: ['', 'nyc-paycheck-calculator', 'colorado-paycheck-calculator'],
};

export default adpSalary;
