import type { CalculatorPageData } from '../types';
import { COMMON_FEDERAL_SOURCES, SOURCES } from '../common';

const texas: CalculatorPageData = {
  slug: '',
  path: '/',
  stateKey: 'TX',
  title: 'Texas Paycheck Calculator 2027 – Take-Home Pay After Taxes',
  description:
    'Free Texas paycheck calculator for 2027. Estimate take-home pay after federal income tax, Social Security and Medicare — with hourly, 401(k) and W-4 options.',
  h1: 'Texas Paycheck Calculator',
  heroLead:
    'See what a Texas salary really takes home in 2027. Enter your pay, pay schedule and filing status — Texas has no state income tax, and your salary data never leaves your browser.',
  quickAnswer:
    '<p><strong>Texas does not tax wages.</strong> A single Texan earning <strong>$60,000</strong> takes home about <strong>$50,458 a year</strong> — roughly <strong>$1,940.69 every two weeks</strong> — after federal income tax, Social Security and Medicare, before any 401(k) or health premiums.</p>',
  examples: {
    state: 'TX',
    note: 'Single filer, paid every two weeks, no pre-tax deductions. Texas has no state or local wage income tax, so only federal withholding and FICA apply.',
  },
  sections: [
    {
      id: 'how-texas-paycheck-works',
      title: 'What comes out of a Texas paycheck?',
      tocLabel: 'What comes out of your pay',
      html: `
        <p>A Texas paycheck starts with your <strong>gross pay</strong> — your salary or hourly wages before anything is taken out. Four pieces can stand between gross pay and the <strong>net pay</strong> that reaches your bank account:</p>
        <div class="check-grid">
          <div class="check-card"><strong>Federal income tax</strong>Based on your pay, filing status and Form W-4. Employers use the 2027 percentage-method tables in IRS Publication 15-T.</div>
          <div class="check-card"><strong>Social Security and Medicare</strong>Together called FICA. Most workers pay 6.2% for Social Security up to $192,300 of wages and 1.45% for Medicare with no limit.</div>
          <div class="check-card"><strong>Pre-tax and post-tax deductions</strong>Traditional 401(k) contributions and Section 125 health premiums lower taxable wages. Roth 401(k), garnishments and other post-tax items do not.</div>
          <div class="check-card"><strong>Texas state and local tax</strong>None on wages. Texas has no personal income tax, and no Texas city or county withholds an income tax from your paycheck.</div>
        </div>
        <p>Because there is no state income tax layer, a <strong>Texas paycheck calculator</strong> only needs to get the federal part and your deductions right. That makes the math simpler than in New York or Illinois — but small W-4 or benefit changes still move your take-home pay by hundreds of dollars a year.</p>
      `,
    },
    {
      id: 'texas-income-tax-2027',
      title: 'Does Texas have state income tax in 2027?',
      tocLabel: 'Texas income tax in 2027',
      html: `
        <p><strong>No.</strong> Texas does not tax personal income, including wages, salaries, overtime and bonuses. In 2019, voters amended the Texas Constitution to prohibit a state individual income tax, so a new paycheck withholding tax would require another constitutional amendment. Texas also has no local city or county wage income tax.</p>
        <p>That does not mean Texas workers pay no tax at all. You still pay federal income tax, Social Security and Medicare. Texans also pay state and local taxes in other forms — most notably property taxes and sales taxes — but those are not withheld from a paycheck.</p>
        <div class="callout"><div><p><strong>Working from Texas for an out-of-state employer?</strong> If you live and do the work in Texas, the other state generally should not withhold its income tax from your wages. A few states apply special rules to remote employees, so confirm your work location with payroll if your employer is based in New York or another state with strict remote-work rules.</p></div></div>
        <p>Employers in Texas still pay federal and state unemployment taxes on their payroll. Those are business expenses and should never appear as deductions from an employee's paycheck.</p>
      `,
    },
    {
      id: 'texas-paycheck-tax-calculator-2027',
      title: 'Texas paycheck tax calculator: 2027 at a glance',
      tocLabel: '2027 federal numbers',
      html: `
        <p>With no state income tax, the federal rules do most of the work. These are the 2027 figures built into this Texas paycheck tax calculator:</p>
        <div class="table-wrap"><table>
          <thead><tr><th>Payroll item</th><th>2027 rule</th><th>What it means for you</th></tr></thead>
          <tbody>
            <tr><td>Federal income tax</td><td>10% to 37% in seven brackets</td><td>Only the income inside each bracket is taxed at that rate. Most Texas workers have an effective federal rate well below their top bracket.</td></tr>
            <tr><td>Social Security</td><td>6.2% up to $192,300</td><td>The most an employee pays in 2027 is $11,922.60. Wages above $192,300 are free of Social Security tax.</td></tr>
            <tr><td>Medicare</td><td>1.45% with no wage limit</td><td>Applies to all Medicare wages. An extra 0.9% applies to wages above $200,000.</td></tr>
            <tr><td>401(k) employee limit</td><td>$25,500</td><td>Traditional contributions lower federal income tax, but not Social Security or Medicare.</td></tr>
            <tr><td>Standard deduction</td><td>$16,600 single · $33,200 joint · $24,925 head of household</td><td>Used on your annual return. Payroll withholding follows the separate IRS Publication 15-T tables.</td></tr>
            <tr><td>Bonus withholding</td><td>22% flat federal rate (37% over $1 million)</td><td>Many employers use the flat rate on supplemental wages; your annual return reconciles the difference.</td></tr>
          </tbody>
        </table></div>
        <p class="note">Sources: IRS Publication 15-T (2027), IRS Publication 15 (2027), SSA and IRS Notice 2026-66. Your employer's payroll software may round differently by a few cents.</p>
        <div class="callout"><div><p><strong>Your top bracket is not your tax rate.</strong> A single Texan earning $75,000 is in the 22% federal bracket, but after the standard deduction and tiered rates the federal income tax is about $7,389.50 — roughly 9.9% of salary. The 22% rate applies only to the last slice of taxable income, not the whole paycheck.</p></div></div>
      `,
    },
    {
      id: 'texas-take-home-pay-examples',
      title: 'Texas take-home pay examples for 2027',
      tocLabel: 'Take-home pay examples',
      html: `
        <p>Numbers make the brackets easier to see. Here is what a single Texan keeps at four common salaries, using the default assumptions in the calculator above:</p>
        {{EXAMPLES_TABLE}}
        <p>At $40,000, about 86% of gross pay stays with the worker. At $100,000, the share is closer to 79.5%. The drop is gradual because each higher federal rate applies only to additional income, and the Social Security tax stops once wages pass $192,300. There is no Texas state tax pulling the number down further.</p>
        <h3>Paycheck calculator Texas salary: what changes at each level</h3>
        <p>Moving from $60,000 to $75,000 adds $15,000 of gross pay and about $11,415 of take-home pay in this example. The extra $3,585 goes mostly to federal income tax at 22%, plus 7.65% in FICA. A raise never lowers your net pay — it just gets taxed at a higher rate on the top slice.</p>
      `,
    },
    {
      id: 'texas-hourly-paycheck-calculator',
      title: 'Texas hourly paycheck calculator: overtime and double time',
      tocLabel: 'Hourly pay & overtime',
      html: `
        <p>Switch the calculator above to <strong>Hourly</strong> to turn it into a Texas hourly paycheck calculator. Enter your hourly rate and regular hours; add overtime or double-time hours if they apply. The tool converts everything to an annual figure, applies 2027 withholding, then shows the result per week, every two weeks, twice a month or monthly.</p>
        <p>Most Texas employers follow the federal overtime rule under the Fair Labor Standards Act: covered employees earn at least <strong>1.5 times their regular rate</strong> after 40 hours in a workweek. Texas has no separate daily overtime or state double-time requirement. Overtime is simply more gross wages, taxed at your regular withholding rates — there is no special “overtime tax.”</p>
        <div class="table-wrap"><table>
          <thead><tr><th>Hourly rate (40 hours)</th><th>Gross per year</th><th>Federal income tax</th><th>Take-home per year</th><th>Every 2 weeks</th></tr></thead>
          <tbody>
            <tr><td>$20.00</td><td class="num">$41,600</td><td class="num">$2,744.00</td><td class="num">$35,673.60</td><td class="num">$1,372.06</td></tr>
            <tr><td>$25.00</td><td class="num">$52,000</td><td class="num">$3,992.00</td><td class="num">$44,030.00</td><td class="num">$1,693.46</td></tr>
          </tbody>
        </table></div>
        <p class="note">Single filer, no pre-tax deductions, 2027 rates. $25 × 40 hours × 52 weeks = $52,000 gross. Social Security and Medicare are already included in each take-home figure.</p>
        <p>At $25 an hour, five overtime hours in a week adds $187.50 before tax (5 × $37.50). The calculator treats overtime hours as “on top of” your regular hours: enter 40 regular hours and 5 overtime hours, not 45 regular hours.</p>
      `,
    },
    {
      id: 'texas-paycheck-deductions',
      title: '401(k), health insurance and W-4 in Texas',
      tocLabel: '401(k), benefits & W-4',
      html: `
        <p>Pre-tax deductions are the easiest legal way to lower the federal tax shown in a Texas paycheck calculator. They do not all work the same way:</p>
        <ul class="check-list">
          <li><strong>Traditional 401(k):</strong> lowers federal income tax but not Social Security or Medicare. A 5% deferral on a $60,000 salary is $3,000 a year; in our 2027 example it cuts federal income tax from $4,952 to $4,592 while take-home falls by $2,640, not $3,000.</li>
          <li><strong>Health insurance through a Section 125 plan:</strong> lowers federal income tax <em>and</em> FICA, making each pre-tax dollar save more than a 401(k) dollar. At the $60,000 example in the 12% federal bracket, a $100 premium per paycheck lowers federal income tax and FICA by about $19.65 per paycheck.</li>
          <li><strong>HSA or FSA contributions:</strong> also reduce federal income tax and FICA when taken through payroll. HSA money can stay invested for future medical costs; FSA money generally must be used by the plan deadline.</li>
          <li><strong>Roth 401(k) and other post-tax items:</strong> do not lower taxable wages today. Enter them under “Other post-tax” to see the hit to take-home pay.</li>
        </ul>
        <p>Your <strong>Form W-4</strong> controls federal withholding. Check Step 2 if you have two jobs or a working spouse; add credits in Step 3; use Step 4(c) for an extra flat amount per paycheck. If you get a large refund every spring, you are probably over-withholding; a surprise bill usually means the opposite. Change the W-4 with your employer rather than waiting for the return.</p>
        <div class="callout callout--warn"><div><p><strong>Texas teachers and some public employees:</strong> many Texas school employees pay into the Teacher Retirement System instead of Social Security. If your pay stub has no OASDI line, your actual take-home pay will be higher than an estimate that includes the 6.2% Social Security tax.</p></div></div>
      `,
    },
    {
      id: 'calculate-my-paycheck-texas',
      title: 'How to calculate my paycheck in Texas',
      tocLabel: 'Calculate your paycheck',
      html: `
        <p>You can use the calculator above for an instant estimate, or check the math by hand in a few steps:</p>
        <ol class="steps">
          <li><strong>Find gross pay for the period.</strong> Salary ÷ pay periods, or hourly rate × hours worked (with overtime at 1.5× after 40 hours in a week).</li>
          <li><strong>Subtract pre-tax deductions.</strong> Traditional 401(k), health insurance and HSA/FSA reduce the wages used for federal income tax. Health and HSA/FSA also reduce FICA.</li>
          <li><strong>Estimate federal income tax.</strong> Use the IRS Publication 15-T percentage-method tables for 2027, your filing status and your W-4 entries. Do not simply multiply gross pay by your tax bracket.</li>
          <li><strong>Subtract Social Security and Medicare.</strong> 6.2% of Social Security wages up to $192,300, plus 1.45% of Medicare wages and 0.9% above $200,000.</li>
          <li><strong>Skip state and local income tax.</strong> Texas has none for employees. Then subtract post-tax deductions such as Roth 401(k), garnishments or union dues.</li>
          <li><strong>Divide annual take-home pay by your pay periods.</strong> 52 weekly, 26 biweekly, 24 semimonthly or 12 monthly. The result is your estimated net pay.</li>
        </ol>
        <p>If the result looks off by more than a few dollars, compare it with the year-to-date figures on your pay stub. Bonuses, reimbursements, benefit changes or a missed W-4 update can explain the gap.</p>
      `,
    },
    {
      id: 'adp-paycheck-calculator-texas',
      title: 'ADP paycheck calculator Texas: what to check',
      tocLabel: 'ADP & payroll differences',
      html: `
        <p>Many Texas employers run payroll through ADP or a similar provider. An <strong>ADP paycheck calculator Texas</strong> estimate and this calculator should land close together if both use the same inputs — but a few details often explain the difference:</p>
        <ul>
          <li><strong>Benefit elections.</strong> Health, dental, vision, HSA, FSA and 401(k) amounts are set in the payroll system, not on the W-4. A new deduction can shrink take-home pay without any tax change.</li>
          <li><strong>W-4 entries.</strong> Step 2 (multiple jobs), Step 3 credits and Step 4 extra withholding all change federal withholding. An old W-4 can under-withhold after a marriage, new job or second income.</li>
          <li><strong>Rounding.</strong> Payroll systems round each withholding line to the cent per paycheck, so annual totals can differ by a few cents from an annualized estimate.</li>
          <li><strong>Extras.</strong> Bonuses, commissions, reimbursements, imputed income, garnishments, Roth 401(k) and employer-paid benefits follow separate rules.</li>
        </ul>
        <p>Use our independent <a href="/adp-salary-paycheck-calculator/">ADP salary paycheck calculator</a> for a salary-focused estimate. It is not affiliated with ADP and does not use ADP's payroll software — it simply gives you a second number to compare with your pay stub.</p>
      `,
    },
  ],
  faqs: [
    {
      question: 'How much is $60,000 after taxes in Texas?',
      answer:
        'For a single filer with no pre-tax deductions in 2027, a $60,000 salary in Texas leaves about $50,458 a year, or $1,940.69 every two weeks. Federal income tax is about $4,952, Social Security is $3,720 and Medicare is $870. Texas state income tax is $0.',
    },
    {
      question: 'How much is $100,000 after taxes in Texas?',
      answer:
        'A single Texan earning $100,000 takes home about $79,460.50 in 2027, or $3,056.17 every two weeks, assuming no pre-tax deductions. That reflects about $12,889.50 of federal income tax, $6,200 of Social Security and $1,450 of Medicare, with no Texas income tax.',
    },
    {
      question: 'Is there a Texas W-4 form?',
      answer:
        'No. Texas has no state income tax, so there is no Texas withholding certificate. Your employer only needs the federal Form W-4. If you are paid in another state as well, that state may ask for its own form.',
    },
    {
      question: 'Does Texas have city or county income tax?',
      answer:
        'No. Texas cities and counties do not impose a wage income tax. Some local taxes, such as property and sales taxes, still apply in daily life, but they are not withheld from your paycheck.',
    },
    {
      question: 'How is overtime taxed in Texas?',
      answer:
        'Overtime is taxed like regular wages. Under the federal FLSA, most hourly workers earn 1.5 times their regular rate after 40 hours in a workweek. The extra pay is added to gross wages and withheld at your normal federal and FICA rates — there is no special overtime tax rate.',
    },
    {
      question: 'Do Texas teachers pay Social Security?',
      answer:
        'Many Texas public school employees participate in the Teacher Retirement System instead of Social Security. If your pay stub has no OASDI or Social Security line, your take-home pay will be higher than this calculator\'s default Texas estimate, which includes the 6.2% Social Security tax.',
    },
    {
      question: 'Why is my Texas paycheck different from this calculator?',
      answer:
        'Common reasons include benefit deductions, a 401(k) election, W-4 entries, multiple jobs, a bonus or commission, a mid-year pay change, rounding or participation in TRS instead of Social Security. Compare each line on your pay stub with the breakdown above to find the gap.',
    },
    {
      question: 'Is a bonus taxed differently in Texas?',
      answer:
        'Many employers withhold 22% federal income tax from bonuses and other supplemental wages, plus Social Security and Medicare, and no Texas income tax. That 22% is a withholding rate, not a special bonus tax; your annual return reconciles the total and may show more or less tax owed.',
    },
  ],
  sources: [
    ...COMMON_FEDERAL_SOURCES,
    SOURCES.irs15,
    SOURCES.dolOvertime,
    {
      label: 'Texas Comptroller of Public Accounts: Taxes',
      url: 'https://comptroller.texas.gov/taxes/',
    },
  ],
  related: ['florida-paycheck-calculator', 'nyc-paycheck-calculator', 'adp-salary-paycheck-calculator'],
};

export default texas;
