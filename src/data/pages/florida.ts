import type { CalculatorPageData } from '../types';
import { COMMON_FEDERAL_SOURCES, SOURCES } from '../common';

const florida: CalculatorPageData = {
  slug: 'florida-paycheck-calculator',
  path: '/florida-paycheck-calculator/',
  stateKey: 'FL',
  title: 'Florida Paycheck Calculator 2027 – Take-Home Pay After Taxes',
  description:
    'Free Florida paycheck calculator for 2027. Estimate take-home pay after federal income tax, Social Security and Medicare — Florida has no state income tax.',
  h1: 'Florida Paycheck Calculator',
  heroLead:
    'Estimate your 2027 Florida take-home pay in seconds. There is no Florida state income tax, so federal withholding, FICA and your own deductions decide what you keep.',
  quickAnswer:
    '<p><strong>Florida has no state income tax on wages.</strong> A single Floridian earning <strong>$60,000</strong> takes home about <strong>$50,458 a year</strong> — roughly <strong>$1,940.69 every two weeks</strong> — after federal income tax, Social Security and Medicare, before any 401(k) or health premiums.</p>',
  examples: {
    state: 'FL',
    note: 'Single filer, paid every two weeks, no pre-tax deductions. Florida has no state or local wage income tax, so only federal income tax and FICA apply.',
  },
  sections: [
    {
      id: 'what-comes-out-of-florida-paycheck',
      title: 'What comes out of a Florida paycheck?',
      tocLabel: 'What comes out of your pay',
      html: `
        <p>A Florida paycheck has fewer lines than pay stubs in most other states. Your <strong>gross pay</strong> is reduced by federal income tax, Social Security and Medicare, then by any benefits or other deductions you elected. There is no Florida state income tax line and no city or county wage tax line.</p>
        <div class="check-grid">
          <div class="check-card"><strong>Federal income tax</strong>Calculated from your pay, filing status and Form W-4 using the 2027 IRS Publication 15-T withholding tables.</div>
          <div class="check-card"><strong>Social Security and Medicare</strong>6.2% for Social Security up to $192,300 of wages in 2027, plus 1.45% for Medicare on all wages and 0.9% above $200,000.</div>
          <div class="check-card"><strong>Your deductions</strong>Traditional 401(k), health insurance, HSA or FSA and any post-tax items such as Roth 401(k), garnishments or union dues.</div>
          <div class="check-card"><strong>Florida state and local tax</strong>None withheld from employee wages. Florida has no personal income tax and no local income tax.</div>
        </div>
        <p>Because the state layer is zero, a Florida paycheck calculator comes down to three questions: how much federal income tax applies, how much FICA is withheld, and which pre-tax benefits you use.</p>
      `,
    },
    {
      id: 'florida-income-tax-2027',
      title: 'Does Florida have state income tax in 2027?',
      tocLabel: 'Florida income tax in 2027',
      html: `
        <p><strong>No.</strong> Florida does not impose a personal income tax on wages, salaries, bonuses, overtime or investment income. The Florida Constitution (Article VII, Section 5) prohibits a personal income tax, and no Florida city or county levies a local wage income tax. There is also no Florida withholding form comparable to a state W-4.</p>
        <p>Other taxes still exist. Florida collects sales tax, property taxes and corporate income tax, and employers pay a reemployment (unemployment) tax on payroll. Those costs are not withheld from an employee's paycheck. If you see a “FL SIT” or “Florida income tax” line on a Florida pay stub, ask payroll to explain it — it should normally be zero or absent.</p>
        <div class="callout"><div><p><strong>Remote workers:</strong> living in Florida does not automatically stop another state from taxing your wages. If you work remotely for an employer based in New York, for example, special remote-work rules may apply. Confirm your work location and withholding state with your employer.</p></div></div>
      `,
    },
    {
      id: 'florida-paycheck-calculator-examples',
      title: 'Florida paycheck calculator: take-home examples for 2027',
      tocLabel: 'Take-home pay examples',
      html: `
        <p>Here is how much a single Floridian keeps at four common salaries, using the federal-only defaults in the calculator above:</p>
        {{EXAMPLES_TABLE}}
        <p>At $40,000, about 86% of gross pay stays with the worker; at $100,000 it is about 79.5%. The federal result is the same as in Texas and other states without a wage income tax. A <strong>paycheck calculator Florida</strong> residents use for budgeting should therefore focus on the federal numbers and on pre-tax benefits, not state brackets.</p>
        <p>If you are comparing job offers, remember that a higher salary in a state with income tax can leave less take-home pay than the same salary in Florida. Use the comparison in our <a href="/adp-salary-paycheck-calculator/">salary paycheck calculator</a> to see $60,000 across 18 state and city calculators.</p>
      `,
    },
    {
      id: 'florida-paycheck-tax-calculator-2027',
      title: 'Florida paycheck tax calculator: 2027 federal numbers',
      tocLabel: '2027 federal numbers',
      html: `
        <p>With no state income tax, these federal figures control your Florida take-home pay in 2027:</p>
        <div class="table-wrap"><table>
          <thead><tr><th>Payroll item</th><th>2027 rule</th><th>What it means in Florida</th></tr></thead>
          <tbody>
            <tr><td>Federal income tax</td><td>10% to 37% across seven brackets</td><td>Based on taxable wages after the standard deduction and W-4 adjustments. Your top rate applies only to your last dollars of income.</td></tr>
            <tr><td>Social Security</td><td>6.2% up to $192,300</td><td>Maximum employee tax in 2027 is $11,922.60. Higher wages stop paying Social Security after the cap.</td></tr>
            <tr><td>Medicare</td><td>1.45%, plus 0.9% above $200,000</td><td>No wage cap. The extra 0.9% applies to wages over $200,000 from one employer.</td></tr>
            <tr><td>401(k) employee limit</td><td>$25,500</td><td>Traditional 401(k) reduces federal income tax, not FICA. Catch-up contributions are extra.</td></tr>
            <tr><td>Standard deduction</td><td>$16,600 single · $33,200 joint · $24,925 head of household</td><td>Used on the annual return; payroll withholding uses the IRS Publication 15-T percentage-method tables.</td></tr>
            <tr><td>Bonuses</td><td>22% flat federal withholding</td><td>Many employers use the supplemental rate; 37% applies to supplemental wages over $1 million.</td></tr>
          </tbody>
        </table></div>
        <p class="note">Sources: IRS Publication 15-T (2027), IRS Publication 15 (2027), SSA and IRS Notice 2026-66. Your employer's payroll system may round differently.</p>
      `,
    },
    {
      id: 'paycheck-calculator-florida-hourly',
      title: 'Paycheck calculator Florida hourly: overtime and tips',
      tocLabel: 'Hourly pay, overtime & tips',
      html: `
        <p>Choose <strong>Hourly</strong> at the top of the calculator to use it as a paycheck calculator Florida hourly workers can rely on. Enter your hourly rate and regular hours, then add overtime or double-time hours if you work them. The tool annualizes your pay (52 weeks), applies 2027 withholding and shows take-home pay per paycheck and per year.</p>
        <p>Florida employers covered by the Fair Labor Standards Act must pay at least 1.5 times the regular rate for hours over 40 in a workweek. Florida has no separate daily overtime rule. Overtime is taxed as ordinary wages — there is no higher “overtime tax rate.”</p>
        <div class="table-wrap"><table>
          <thead><tr><th>Hourly rate (40 hours)</th><th>Gross per year</th><th>Federal income tax</th><th>Take-home per year</th><th>Every 2 weeks</th></tr></thead>
          <tbody>
            <tr><td>$20.00</td><td class="num">$41,600</td><td class="num">$2,744.00</td><td class="num">$35,673.60</td><td class="num">$1,372.06</td></tr>
          </tbody>
        </table></div>
        <p class="note">Single filer, no pre-tax deductions, 2027 rates. Take-home includes Social Security and Medicare after federal income tax.</p>
        <p><strong>Tips and overtime:</strong> tips are taxable wages for federal income tax, Social Security and Medicare, so include average weekly tips in your hourly rate for a more realistic estimate. Overtime is generally based on the regular rate, which can include non-discretionary bonuses and some tips, so ask your employer how your regular rate is calculated.</p>
      `,
    },
    {
      id: 'calculate-paycheck-florida',
      title: 'Calculate paycheck Florida: 401(k), benefits and W-4',
      tocLabel: '401(k), benefits & W-4',
      html: `
        <p>Pre-tax benefits are the main lever Florida employees have to lower federal withholding. Open <strong>Deductions &amp; W-4 details</strong> in the calculator to see each one:</p>
        <ul class="check-list">
          <li><strong>Traditional 401(k):</strong> lowers federal income tax but not Social Security or Medicare. Saving 5% of a $60,000 salary ($3,000) reduces federal income tax from $4,952 to $4,592 in 2027; take-home falls by $2,640 because $360 is saved in tax.</li>
          <li><strong>Health insurance:</strong> premiums taken through a Section 125 cafeteria plan lower federal income tax and FICA. At the $60,000 example, $100 per paycheck saves about $19.65 in combined federal tax and FICA per paycheck.</li>
          <li><strong>HSA or FSA:</strong> payroll contributions lower federal income tax and FICA. An HSA stays with you and can be invested; an FSA is generally use-it-or-lose-it.</li>
          <li><strong>Roth 401(k) and post-tax deductions:</strong> do not reduce taxable wages. Add them under “Other post-tax” to see their effect on take-home pay.</li>
        </ul>
        <p>The federal <strong>Form W-4</strong> is the only withholding certificate most Florida employees need. Tick Step 2 if you have multiple jobs or a working spouse, enter expected credits in Step 3, and use Step 4(c) for an extra dollar amount per paycheck. There is no Florida W-4 to update.</p>
      `,
    },
    {
      id: 'adp-florida-paycheck-calculator',
      title: 'ADP Florida paycheck calculator: why numbers can differ',
      tocLabel: 'ADP & payroll differences',
      html: `
        <p>If you search for an <strong>ADP Florida paycheck calculator</strong> or an <strong>ADP paycheck calculator Florida</strong> estimate, you are usually trying to check a pay stub from ADP or another payroll service. The math should match closely when the inputs are identical. Common reasons for a gap include:</p>
        <ul>
          <li>Benefit deductions elected during open enrollment — health, dental, vision, HSA, FSA or 401(k) — that are not entered in the calculator.</li>
          <li>An older W-4, a missing Step 2 checkbox, or credits and extra withholding that changed during the year.</li>
          <li>Bonuses, commissions, reimbursements, imputed income or a mid-year raise that changes per-paycheck withholding.</li>
          <li>Rounding: payroll systems round each tax line to the cent for each paycheck, which can shift annual totals by a few cents.</li>
          <li>A second job or a spouse's income that affects your total tax but not a single-employer calculator.</li>
        </ul>
        <p>Our <a href="/adp-salary-paycheck-calculator/">ADP salary paycheck calculator</a> is independent and not affiliated with ADP. Use it as a second opinion, then compare line by line with your earnings statement.</p>
      `,
    },
    {
      id: 'living-in-florida-working-elsewhere',
      title: 'Living in Florida and working in another state',
      tocLabel: 'Working across state lines',
      html: `
        <p>Florida residents who commute to Georgia or work remotely for an out-of-state employer can still owe income tax to another state. The general rule is that the state where you physically work can tax that work; remote-work rules vary. Some states, such as New York, apply a “convenience” rule to certain remote employees, while others use a day-count or physical-presence test.</p>
        <p>If you split time between Florida and another state, keep a record of workdays and review a pay stub from each location. Florida has no individual income tax return, so there is no Florida credit to claim for tax paid elsewhere — the other state's tax is a real reduction in take-home pay. Ask your employer to withhold for the correct state; you may need to file a nonresident return there.</p>
      `,
    },
  ],
  faqs: [
    {
      question: 'How much is $60,000 after taxes in Florida?',
      answer:
        'For a single filer with no pre-tax deductions in 2027, $60,000 in Florida leaves about $50,458 a year, or $1,940.69 every two weeks. Federal income tax is about $4,952, Social Security is $3,720 and Medicare is $870. Florida state income tax is $0.',
    },
    {
      question: 'How much is $100,000 after taxes in Florida?',
      answer:
        'A single Floridian earning $100,000 takes home about $79,460.50 in 2027, or $3,056.17 every two weeks, without pre-tax deductions. That includes about $12,889.50 federal income tax, $6,200 Social Security and $1,450 Medicare, and no Florida income tax.',
    },
    {
      question: 'Does Florida have local income tax?',
      answer:
        'No. No Florida city or county imposes a wage income tax. Florida also has no state personal income tax, so employees have no state or local income tax withheld from their paychecks.',
    },
    {
      question: 'Is there a Florida withholding form?',
      answer:
        'No. Florida has no state income tax, so there is no Florida W-4 or state withholding certificate for employees. Your employer uses the federal Form W-4 for federal income tax withholding.',
    },
    {
      question: 'How much is $20 an hour after taxes in Florida?',
      answer:
        'At $20 an hour and 40 hours a week, gross pay is $41,600 a year. A single filer with no pre-tax deductions takes home about $35,673.60 a year, or $1,372.06 every two weeks, after about $2,744 of federal income tax and $3,182.40 of Social Security and Medicare.',
    },
    {
      question: 'Are tips taxed in Florida?',
      answer:
        'Yes. Tips are taxable wages for federal income tax, Social Security and Medicare. Include your average weekly tips when using the hourly calculator for a realistic estimate, and keep a daily tip record for your tax return.',
    },
    {
      question: 'Why is my Florida paycheck lower than expected?',
      answer:
        'Look for new or increased benefit deductions, a 401(k) contribution, an old W-4, a bonus or commission that changed withholding, imputed income or multiple jobs. Compare each line on your stub with the breakdown from the calculator to find the difference.',
    },
    {
      question: 'Does Florida tax overtime differently?',
      answer:
        'No. Florida has no separate overtime tax. Most employees covered by the federal FLSA earn 1.5 times their regular rate for hours over 40 in a workweek, and that overtime pay is taxed like regular wages for federal income tax, Social Security and Medicare.',
    },
  ],
  sources: [
    ...COMMON_FEDERAL_SOURCES,
    SOURCES.irs15,
    SOURCES.dolOvertime,
    {
      label: 'Florida Constitution, Article VII, Section 5 (prohibition on personal income tax)',
      url: 'https://www.flsenate.gov/Laws/Constitution/7/5',
    },
    {
      label: 'Florida Department of Revenue: Taxes',
      url: 'https://floridarevenue.com/taxes/Pages/default.aspx',
    },
  ],
  related: ['', 'nyc-paycheck-calculator', 'adp-salary-paycheck-calculator'],
};

export default florida;
