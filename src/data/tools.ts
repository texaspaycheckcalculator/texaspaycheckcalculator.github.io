import type { FaqItem, PageSection, SourceLink } from './types';
import { COMMON_FEDERAL_SOURCES, SOURCES } from './common';
import { EXTRA_TOOLS } from './extraTools';

export interface ToolRelatedLink {
  href: string;
  label: string;
  badge: string;
  blurb: string;
}

export interface ToolPageData {
  slug: string;
  path: string;
  title: string;
  description: string;
  h1: string;
  kicker: string;
  heroLead: string;
  heroFact: { value: string; label: string; note: string };
  quickAnswer: string;
  sections: PageSection[];
  faqs: FaqItem[];
  sources: SourceLink[];
  related: ToolRelatedLink[];
}

const base = 'https://texaspaycheckcalculator.github.io';

export const TOOLS: ToolPageData[] = [
  /* ------------------------------------------------------------------ */
  /* Bonus tax calculator                                                */
  /* ------------------------------------------------------------------ */
  {
    slug: 'bonus-tax-calculator',
    path: '/bonus-tax-calculator/',
    title: 'Bonus Tax Calculator 2027 – Bonus Take-Home Pay After Tax',
    description:
      'See how much of your 2027 bonus you keep after the 22% federal supplemental rate, Social Security, Medicare, state and local taxes.',
    h1: 'Bonus Tax Calculator',
    kicker: 'Bonus desk',
    heroLead:
      'A bonus can feel smaller than expected once withholding hits. Enter the amount and your state to see the estimated take-home value of your 2027 bonus, line by line.',
    heroFact: {
      value: '22%',
      label: 'Flat federal supplemental rate',
      note: 'Most employers withhold 22% federal income tax on a separate bonus, plus FICA and state tax.',
    },
    quickAnswer:
      '<p><strong>A $5,000 bonus in Texas leaves about $3,517.50</strong> after 22% federal withholding ($1,100) and 7.65% FICA ($382.50). In a state with income tax, the state and local amount comes off too. The 22% rate is withholding, not a final bonus tax — your annual return reconciles the total.</p>',
    sections: [
      {
        id: 'how-bonus-tax-works',
        title: 'How bonus tax works in 2027',
        html: `
          <p>Bonuses are <strong>supplemental wages</strong>, and employers usually withhold them in one of two ways. If the bonus is paid separately from your regular paycheck, most payroll systems use the flat federal rate: <strong>22%</strong> of the bonus. If the bonus is added to your regular wages, the employer can use the normal percentage-method tables instead, which may withhold more or less depending on your salary.</p>
          <div class="check-grid">
            <div class="check-card"><strong>Federal withholding</strong>22% flat on a separate bonus. Once supplemental wages for the year exceed $1 million, the mandatory rate on the excess is 37%.</div>
            <div class="check-card"><strong>Social Security and Medicare</strong>Bonuses are wages for FICA. Expect 6.2% Social Security until your year-to-date pay reaches $192,300, plus 1.45% Medicare and 0.9% Additional Medicare above $200,000.</div>
            <div class="check-card"><strong>State and local tax</strong>Most states tax bonuses as ordinary wages. Some withhold at a flat supplemental rate; others add the bonus to regular pay and use their normal tables.</div>
            <div class="check-card"><strong>Not a separate tax</strong>There is no special federal “bonus tax bracket.” The 22% is a prepayment. Your annual tax depends on total income, so a bonus can lead to a refund or a balance due.</div>
          </div>
        `,
      },
      {
        id: 'bonus-tax-examples',
        title: 'Bonus take-home examples for 2027',
        html: `
          <p>Here is what a separate bonus is worth for a single worker in Texas, assuming year-to-date wages are still below the Social Security wage base:</p>
          <div class="table-wrap"><table>
            <thead><tr><th>Gross bonus</th><th>Federal (22%)</th><th>FICA (7.65%)</th><th>State tax</th><th>Estimated net</th></tr></thead>
            <tbody>
              <tr><td>$1,000</td><td class="num">$220.00</td><td class="num">$76.50</td><td class="num">$0.00</td><td class="num">$703.50</td></tr>
              <tr><td>$5,000</td><td class="num">$1,100.00</td><td class="num">$382.50</td><td class="num">$0.00</td><td class="num">$3,517.50</td></tr>
              <tr><td>$10,000</td><td class="num">$2,200.00</td><td class="num">$765.00</td><td class="num">$0.00</td><td class="num">$7,035.00</td></tr>
            </tbody>
          </table></div>
          <p class="note">Single filer, no state income tax, year-to-date wages below $192,300. Add your state in the calculator above for an estimate that includes state and local tax.</p>
          <p>Two situations change the answer quickly. Near the end of the year, if your year-to-date wages have passed <strong>$192,300</strong>, Social Security withholding on the bonus drops to zero — so you keep more. High earners with year-to-date Medicare wages above $200,000 also pay the extra 0.9% Medicare tax.</p>
        `,
      },
      {
        id: 'bonus-vs-salary',
        title: 'Bonus vs salary: why the withholding looks high',
        html: `
          <p>A 22% federal rate plus 7.65% FICA already takes 29.65% of a bonus before any state tax. If you live in New York City, state and city withholding can push the total above 40%. That can feel like a penalty, but the flat 22% is designed to approximate your marginal federal rate.</p>
          <p>If your top federal bracket is 12%, your employer may withhold too much from a separate bonus, and you get the difference back as a refund. If your bracket is 32% or higher, 22% may be too little and you could owe tax in April. You can ask payroll to add extra withholding, or adjust your W-4 Step 4(c).</p>
          <div class="callout"><div><p><strong>Raises, bonuses and 401(k):</strong> A traditional 401(k) deferral is a percentage of your regular pay, not usually of a separate bonus, unless your plan says otherwise. A bonus may also be paid before the deferral starts or after you hit the annual limit.</p></div></div>
        `,
      },
      {
        id: 'bonus-tax-questions',
        title: 'How to plan around bonus withholding',
        html: `
          <ul class="check-list">
            <li><strong>Use the net number for budgeting, not the gross.</strong> A $10,000 bonus in Texas is about $7,035 in your account if it is paid separately and your wages are under the Social Security cap.</li>
            <li><strong>Check your year-to-date wages.</strong> Enter them in the calculator so it can reduce Social Security withholding once you pass $192,300 and add Additional Medicare above $200,000.</li>
            <li><strong>Expect a reconciliation at tax time.</strong> If your effective tax rate ends up below 22%, the extra withholding comes back as a refund. If it ends up higher, you may owe.</li>
            <li><strong>Allocate part of the bonus to tax.</strong> If you expect a balance due, move the state or federal difference into savings when the bonus arrives.</li>
          </ul>
        `,
      },
    ],
    faqs: [
      {
        question: 'How much is a $5,000 bonus after taxes?',
        answer:
          'In Texas, a separate $5,000 bonus paid to a single worker with year-to-date wages under $192,300 leaves about $3,517.50 after 22% federal withholding ($1,100) and 7.65% FICA ($382.50). State income tax reduces it further in states that tax wages.',
      },
      {
        question: 'Why is my bonus taxed at 22%?',
        answer:
          'The IRS lets employers withhold a flat 22% federal rate on supplemental wages such as a separate bonus. It is a withholding method, not a special tax bracket. Your actual federal tax on the bonus depends on your total annual income and is settled on your return.',
      },
      {
        question: 'Is a bonus taxed at a higher rate than my salary?',
        answer:
          'The withholding may look higher because 22% is a flat rate, but there is no separate federal bonus tax rate. At tax time the bonus is included in ordinary income. If your marginal rate is below 22%, you may get some back; if it is above, you may owe.',
      },
      {
        question: 'Does a bonus count toward the Social Security wage base?',
        answer:
          'Yes. Bonuses are wages for Social Security and Medicare. Your employer withholds 6.2% Social Security until year-to-date wages reach $192,300 in 2027, then stops. Medicare’s 1.45% has no cap, and the extra 0.9% applies above $200,000.',
      },
      {
        question: 'Can I avoid tax on a bonus by putting it in my 401(k)?',
        answer:
          'Only if your plan allows bonus deferrals and you elect them. Most plans take 401(k) contributions from regular salary, not a separate bonus. Even when a bonus can be deferred, traditional 401(k) contributions reduce income tax, not Social Security or Medicare.',
      },
    ],
    sources: [...COMMON_FEDERAL_SOURCES, SOURCES.irs15],
    related: [
      { href: '/401k-calculator/', label: '401(k) Take-Home Pay Calculator', badge: '401(k)', blurb: 'See how a deferral changes taxes and take-home pay.' },
      { href: '/pay-raise-calculator/', label: 'Pay Raise Calculator', badge: 'RAISE', blurb: 'What a raise is worth after tax.' },
      { href: '/', label: 'Texas Paycheck Calculator', badge: 'TX', blurb: 'Full 2027 take-home estimate for salary or hourly pay.' },
    ],
  },

  /* ------------------------------------------------------------------ */
  /* Compare offers / states                                             */
  /* ------------------------------------------------------------------ */
  {
    slug: 'compare-paycheck-offers',
    path: '/compare-paycheck-offers/',
    title: 'Compare Job Offers 2027 – Take-Home Pay Side by Side',
    description:
      'Compare two job offers or two states after federal, state, local and payroll taxes. See which offer really pays more take-home pay in 2027.',
    h1: 'Compare Paycheck Offers',
    kicker: 'Offer desk',
    heroLead:
      'A bigger salary is not always a bigger paycheck. Put two offers side by side and compare what actually reaches your bank account after 2027 federal, state and local taxes.',
    heroFact: {
      value: '$2,711',
      label: 'More take-home on $70k in Texas vs $75k in NYC',
      note: 'Single filer, biweekly, 2027 rules. The higher NYC salary nets less because of state and city taxes.',
    },
    quickAnswer:
      '<p><strong>A $70,000 offer in Texas beats a $75,000 offer in New York City</strong> for a single worker in 2027: about <strong>$58,356</strong> versus <strong>$55,645</strong> a year, or $2,711 more take-home on the smaller salary. Use the calculator above to compare your own offers, states or cities.</p>',
    sections: [
      {
        id: 'why-compare-take-home',
        title: 'Why compare take-home pay, not salary',
        html: `
          <p>Two offers with the same salary can differ by thousands of dollars a year depending on where the job is. State income tax, city tax and payroll deductions such as New York Paid Family Leave or Colorado FAMLI all come out before your salary reaches the bank.</p>
          <p>This comparator runs each offer through the same 2027 federal withholding, FICA and state rules used by our state calculators. It then shows the annual and per-paycheck difference, so you can see how much of a raise you would need in one location to match another.</p>
          <div class="check-grid">
            <div class="check-card"><strong>Same filer, same schedule</strong>Both offers use the filing status and pay schedule you choose, so the comparison isolates salary, state and local rules.</div>
            <div class="check-card"><strong>State and local taxes included</strong>Pick any supported state; New York City, Ohio and Michigan include city estimates, and Colorado, Oregon and New York include their payroll programs.</div>
            <div class="check-card"><strong>Per-paycheck difference</strong>An annual gap of $2,711 is about $104 more every two weeks — useful for comparing rent or commuting costs.</div>
            <div class="check-card"><strong>What it leaves out</strong>Health benefits, 401(k) match, bonuses, cost of living and commute are not included unless you adjust the salaries yourself.</div>
          </div>
        `,
      },
      {
        id: 'offer-comparison-example',
        title: 'Worked example: $70,000 in Texas vs $75,000 in NYC',
        html: `
          <div class="table-wrap"><table>
            <thead><tr><th>2027 comparison</th><th>Offer A · $70,000 Texas</th><th>Offer B · $75,000 New York City</th></tr></thead>
            <tbody>
              <tr><td>Gross salary</td><td class="num">$70,000.00</td><td class="num">$75,000.00</td></tr>
              <tr><td>Federal income tax</td><td class="num">−$6,289.50</td><td class="num">−$7,389.50</td></tr>
              <tr><td>FICA</td><td class="num">−$5,355.00</td><td class="num">−$5,737.50</td></tr>
              <tr><td>State, city and leave</td><td class="num">$0.00</td><td class="num">−$6,228.29</td></tr>
              <tr><td>Take-home per year</td><td class="num">$58,355.50</td><td class="num">$55,644.71</td></tr>
              <tr><td>Every two weeks</td><td class="num">$2,244.44</td><td class="num">$2,140.18</td></tr>
            </tbody>
          </table></div>
          <p class="note">Single filer, paid every two weeks, no pre-tax deductions. Offer B includes New York State tax, NYC resident tax, Paid Family Leave and disability.</p>
          <p>Offer B pays $5,000 more in salary but takes home $2,710.79 less over the year. To match Offer A’s take-home, Offer B would need a salary of roughly $79,500 in this simplified comparison. That does not automatically make Offer A better — a lower cost of living or better benefits could still tip the decision the other way.</p>
        `,
      },
      {
        id: 'same-salary-different-states',
        title: 'The same salary in different states',
        html: `
          <p>When salaries are equal, state rules decide the winner. On a $60,000 salary with no deductions, a single worker keeps the most in Texas and Florida (no wage income tax) and the least among our supported states in New York City, where state tax, city tax and leave contributions stack up.</p>
          <p>Before accepting a cross-state offer, check more than income tax: property taxes, sales tax, rent, insurance and commuting costs can erase a take-home advantage. Use our state calculators for the full breakdown and the relevant guides for local rules.</p>
        `,
      },
    ],
    faqs: [
      {
        question: 'How do I compare two job offers after taxes?',
        answer:
          'Enter each offer’s annual salary and state in the comparator above. It calculates estimated take-home pay for both using the same filing status and pay schedule, then shows the annual and per-paycheck difference.',
      },
      {
        question: 'Is a $75,000 salary in NYC better than $70,000 in Texas?',
        answer:
          'For a single worker with no deductions in 2027, no. The Texas offer leaves about $58,356 a year versus $55,645 in New York City, so the lower Texas salary takes home about $2,711 more. Benefits and cost of living could still change the decision.',
      },
      {
        question: 'Does the comparison include city taxes?',
        answer:
          'Yes for the cities modeled in the calculators: New York City and Yonkers, Ohio cities such as Columbus and Cleveland, Detroit and Grand Rapids in Michigan, and optional Portland-area taxes in Oregon.',
      },
      {
        question: 'Can I compare hourly jobs with this tool?',
        answer:
          'The comparator uses annual salaries. Convert hourly pay to a yearly figure first — for example, $25 an hour at 40 hours a week is $52,000 a year — then enter that salary. Our hourly to salary calculator does the conversion.',
      },
      {
        question: 'Does the tool include benefits or cost of living?',
        answer:
          'No. It compares pre-tax salary after federal, state and local taxes and payroll deductions only. To account for a better 401(k) match or lower rent, adjust the salary inputs to reflect what those benefits are worth to you.',
      },
    ],
    sources: [...COMMON_FEDERAL_SOURCES, SOURCES.irs15],
    related: [
      { href: '/', label: 'Texas Paycheck Calculator', badge: 'TX', blurb: 'See the full Texas breakdown behind Offer A.' },
      { href: '/nyc-paycheck-calculator/', label: 'NYC Paycheck Calculator', badge: 'NYC', blurb: 'State, city, PFL and disability in one estimate.' },
      { href: '/guides/texas-vs-florida-vs-nyc-paycheck-comparison/', label: 'Texas vs Florida vs NYC Guide', badge: 'GUIDE', blurb: 'See what the same salary buys in three states.' },
    ],
  },

  /* ------------------------------------------------------------------ */
  /* Target take-home                                                    */
  /* ------------------------------------------------------------------ */
  {
    slug: 'target-take-home-pay-calculator',
    path: '/target-take-home-pay-calculator/',
    title: 'Target Take-Home Pay Calculator 2027 – Salary Needed After Tax',
    description:
      'Enter the take-home pay you want per paycheck and see the gross salary needed to reach it after 2027 federal, state and local taxes.',
    h1: 'Target Take-Home Pay Calculator',
    kicker: 'Reverse salary desk',
    heroLead:
      'Start with the number you need in your bank account. This reverse paycheck calculator works backward through 2027 taxes to estimate the gross salary that produces your target take-home pay.',
    heroFact: {
      value: 'Backward',
      label: 'From net pay to gross salary',
      note: 'Uses the same 2027 federal, FICA and state formulas as our paycheck calculators.',
    },
    quickAnswer:
      '<p><strong>To take home $2,000 every two weeks in Texas</strong>, a single worker needs roughly a <strong>$62,000 salary</strong> in 2027 — about $2,384.62 gross per paycheck. In New York City, taking home $3,000 every two weeks requires roughly $112,000 a year because state and city taxes take a larger share.</p>',
    sections: [
      {
        id: 'how-reverse-paycheck-works',
        title: 'How to calculate the salary for a target take-home pay',
        html: `
          <p>Most paycheck calculators go from gross salary to net pay. This one solves the opposite problem: you know the monthly or per-paycheck amount you need, and you want the salary to ask for. Because tax brackets are progressive, there is no single percentage you can divide by. Instead the tool tests salaries until estimated net pay reaches your target, then rounds up to the next $100.</p>
          <ol class="steps">
            <li><strong>Choose the take-home amount you need per paycheck</strong> and how often you are paid.</li>
            <li><strong>Pick your state and filing status.</strong> State and city taxes determine how much gross pay has to cover them.</li>
            <li><strong>Read the gross salary.</strong> The table shows how much goes to federal tax, FICA and state/local tax on the way.</li>
          </ol>
          <p>This is useful when you are negotiating a salary, budgeting for a move, or setting a minimum offer for a new job. Keep in mind that the target includes no pre-tax benefits — if you plan to contribute to a 401(k) or pay health premiums, you will need a higher gross salary than the calculator shows.</p>
        `,
      },
      {
        id: 'target-examples',
        title: 'Target take-home examples for 2027',
        html: `
          <div class="table-wrap"><table>
            <thead><tr><th>Target take-home</th><th>State</th><th>Estimated gross salary</th><th>Gross per paycheck</th></tr></thead>
            <tbody>
              <tr><td>$2,000 every two weeks</td><td>Texas</td><td class="num">$62,000</td><td class="num">$2,384.62</td></tr>
              <tr><td>$3,000 every two weeks</td><td>New York City</td><td class="num">$112,000</td><td class="num">$4,307.69</td></tr>
            </tbody>
          </table></div>
          <p class="note">Single filer, no pre-tax deductions. The Texas salary produces about $2,002.50 net per paycheck; the rounded-up NYC salary produces about $3,001.91. Actual employer offers may round differently.</p>
          <p>In a no-income-tax state like Texas or Florida, the gap between gross and target is mainly federal income tax, Social Security and Medicare. In New York City, the salary needed for the same $3,000 take-home jumps because New York State tax, the NYC resident tax, Paid Family Leave and disability come out first.</p>
        `,
      },
      {
        id: 'target-net-vs-gross',
        title: 'Target net vs gross: what to negotiate',
        html: `
          <p>When you negotiate, always name a <strong>gross salary</strong>, because that is what the employer pays and what your offer letter shows. Use the target take-home number privately to decide the lowest gross salary you would accept. For example, if you need $2,300 per paycheck every two weeks in Texas, ask for a salary above the calculator’s result to leave room for benefits and taxes.</p>
          <div class="callout"><div><p><strong>Pre-tax benefits lower take-home.</strong> A 5% 401(k) contribution or a health premium comes out of gross pay before taxes, so a salary that hits your target with no deductions may fall short once you enroll. Add 8–15% to your target gross if you plan to use benefits heavily.</p></div></div>
        `,
      },
    ],
    faqs: [
      {
        question: 'What salary do I need to take home $2,000 every two weeks?',
        answer:
          'For a single filer in Texas with no pre-tax deductions, about $62,000 a year in 2027. That is roughly $2,384.62 gross per paycheck, leaving about $2,002.50 after federal income tax, Social Security and Medicare.',
      },
      {
        question: 'How much salary do I need in NYC to take home $3,000 every two weeks?',
        answer:
          'Roughly $112,000 a year for a single NYC resident in 2027, or about $4,307.69 gross per paycheck. That estimate includes federal income tax, FICA, New York State tax, NYC resident tax, Paid Family Leave and disability.',
      },
      {
        question: 'Does this reverse paycheck calculator include 401(k) and health insurance?',
        answer:
          'No. It assumes no pre-tax deductions. If you plan to contribute to a 401(k) or pay health premiums, the gross salary you need will be higher. Add about 8–15% to the result as a rough cushion, or test the number in our full paycheck calculator with your deductions.',
      },
      {
        question: 'Why is the gross salary rounded to the next $100?',
        answer:
          'The tool solves for the exact salary where net pay meets your target, then rounds up to the next $100 so the result still covers the target. The table shows the actual estimated take-home at that rounded salary.',
      },
      {
        question: 'Is the target take-home calculator accurate for hourly jobs?',
        answer:
          'It estimates salary-based gross pay. If you are paid hourly, divide the gross salary by 2,080 (40 hours × 52 weeks) to get the equivalent hourly rate, then verify overtime and unpaid time off separately.',
      },
    ],
    sources: COMMON_FEDERAL_SOURCES,
    related: [
      { href: '/', label: 'Texas Paycheck Calculator', badge: 'TX', blurb: 'Check a gross salary with deductions and hourly pay.' },
      { href: '/compare-paycheck-offers/', label: 'Compare Paycheck Offers', badge: 'COMPARE', blurb: 'Put two salaries or states side by side.' },
      { href: '/hourly-to-salary-calculator/', label: 'Hourly to Salary Calculator', badge: 'HOURLY', blurb: 'Convert an hourly rate into yearly and monthly pay.' },
    ],
  },

  /* ------------------------------------------------------------------ */
  /* Hourly to salary                                                    */
  /* ------------------------------------------------------------------ */
  {
    slug: 'hourly-to-salary-calculator',
    path: '/hourly-to-salary-calculator/',
    title: 'Hourly to Salary Calculator 2027 – Yearly, Monthly & Biweekly Pay',
    description:
      'Convert an hourly wage to yearly, monthly, biweekly and weekly salary for 2027. Add overtime and see estimated take-home pay after taxes.',
    h1: 'Hourly to Salary Calculator',
    kicker: 'Hourly desk',
    heroLead:
      'Turn an hourly rate into a yearly salary in seconds. Add overtime if you work it, then see weekly, biweekly and monthly pay before and after estimated 2027 taxes.',
    heroFact: {
      value: '2,080',
      label: 'Hours in a full-time work year',
      note: '40 hours a week × 52 weeks. At $25 an hour that is $52,000 a year before overtime.',
    },
    quickAnswer:
      '<p><strong>$25 an hour at 40 hours a week is $52,000 a year</strong> — about $4,333.33 a month, $2,000 every two weeks or $1,000 a week before tax. In Texas, a single worker with no deductions takes home about <strong>$44,030 a year</strong>, or $1,693.46 every two weeks.</p>',
    sections: [
      {
        id: 'hourly-to-salary-formula',
        title: 'How to convert hourly pay to salary',
        html: `
          <p>For a full-time schedule, multiply your hourly rate by 40 hours and then by 52 weeks — or simply multiply by <strong>2,080 hours</strong>. Part-time and seasonal schedules need a smaller hours figure. Here are the common pay conversions for a full-time year:</p>
          <div class="table-wrap"><table>
            <thead><tr><th>Hourly rate</th><th>Weekly (40 hrs)</th><th>Biweekly</th><th>Monthly</th><th>Yearly (2,080 hrs)</th></tr></thead>
            <tbody>
              <tr><td>$15.00</td><td class="num">$600.00</td><td class="num">$1,200.00</td><td class="num">$2,600.00</td><td class="num">$31,200.00</td></tr>
              <tr><td>$18.00</td><td class="num">$720.00</td><td class="num">$1,440.00</td><td class="num">$3,120.00</td><td class="num">$37,440.00</td></tr>
              <tr><td>$20.00</td><td class="num">$800.00</td><td class="num">$1,600.00</td><td class="num">$3,466.67</td><td class="num">$41,600.00</td></tr>
              <tr><td>$25.00</td><td class="num">$1,000.00</td><td class="num">$2,000.00</td><td class="num">$4,333.33</td><td class="num">$52,000.00</td></tr>
              <tr><td>$30.00</td><td class="num">$1,200.00</td><td class="num">$2,400.00</td><td class="num">$5,200.00</td><td class="num">$62,400.00</td></tr>
              <tr><td>$40.00</td><td class="num">$1,600.00</td><td class="num">$3,200.00</td><td class="num">$6,933.33</td><td class="num">$83,200.00</td></tr>
            </tbody>
          </table></div>
          <p class="note">Gross pay before taxes, 52 weeks a year, no overtime or unpaid time off.</p>
        `,
      },
      {
        id: 'hourly-with-overtime',
        title: 'Adding overtime to hourly pay',
        html: `
          <p>Most hourly workers covered by the Fair Labor Standards Act earn <strong>1.5 times their regular rate</strong> for hours worked beyond 40 in a workweek. The calculator multiplies overtime hours by 1.5 before adding them to regular weekly pay. At $25 an hour, five overtime hours add $187.50 a week, or $9,750 a year if you work them every week.</p>
          <p>Overtime is taxed like regular wages. It can make a single paycheck look heavily taxed because payroll withholds as if you earn that amount all year — but a raise or extra shift does not lower your total take-home pay. Our <a href="/">Texas paycheck calculator</a> and other state pages let you compare overtime scenarios.</p>
        `,
      },
      {
        id: 'hourly-take-home',
        title: 'Hourly pay after taxes',
        html: `
          <p>Gross salary is only part of the picture. The calculator above can also estimate take-home pay for your state using the 2027 federal, FICA and state rules. For example, $25 an hour in Texas leaves about <strong>$44,030</strong> a year for a single worker with no pre-tax deductions. The same rate in New York City leaves about $40,013 after state tax, city tax, Paid Family Leave and disability.</p>
          <p>If you are comparing an hourly job with a salaried offer, convert both to annual gross pay, then compare take-home pay with our <a href="/compare-paycheck-offers/">offer comparison tool</a>. Remember that salaried roles may be exempt from overtime while hourly roles are usually not.</p>
        `,
      },
    ],
    faqs: [
      {
        question: 'How much is $25 an hour per year?',
        answer:
          '$25 an hour at 40 hours a week is $52,000 a year before taxes, or $4,333.33 a month and $2,000 every two weeks. In Texas, a single worker with no deductions takes home about $44,030 a year after federal tax, Social Security and Medicare.',
      },
      {
        question: 'How do I convert salary to an hourly rate?',
        answer:
          'Divide the annual salary by 2,080 for a full-time schedule. A $60,000 salary equals about $28.85 an hour. If you get paid overtime, remember that an exempt salaried job may not pay extra for hours over 40.',
      },
      {
        question: 'How is overtime calculated for hourly workers?',
        answer:
          'Under the federal FLSA, most covered employees receive 1.5 times their regular rate for hours over 40 in a workweek. Our calculator adds overtime hours at 1.5× on top of your regular hours, then multiplies by 52 weeks for an annual estimate.',
      },
      {
        question: 'Does this calculator account for unpaid time off?',
        answer:
          'It assumes 52 paid weeks a year. If you take unpaid weeks off, your real annual pay will be lower. Reduce your hours per week or use 50 or 51 paid weeks to approximate unpaid leave in your own calculation.',
      },
      {
        question: 'Is $20 an hour a good wage?',
        answer:
          '$20 an hour is $41,600 a year full-time, or about $3,466.67 a month before taxes. Whether it is enough depends on your location, rent and benefits; use the take-home estimate for your state and compare it with your monthly expenses.',
      },
    ],
    sources: [...COMMON_FEDERAL_SOURCES, SOURCES.dolOvertime],
    related: [
      { href: '/guides/hourly-to-salary-chart/', label: 'Hourly to Salary Chart', badge: 'GUIDE', blurb: 'Full chart from $10 to $60 an hour with take-home examples.' },
      { href: '/pay-raise-calculator/', label: 'Pay Raise Calculator', badge: 'RAISE', blurb: 'See what a raise adds after tax.' },
      { href: '/', label: 'Texas Paycheck Calculator', badge: 'TX', blurb: 'Estimate take-home with overtime, 401(k) and W-4 details.' },
    ],
  },

  /* ------------------------------------------------------------------ */
  /* Pay raise                                                           */
  /* ------------------------------------------------------------------ */
  {
    slug: 'pay-raise-calculator',
    path: '/pay-raise-calculator/',
    title: 'Pay Raise Calculator 2027 – See Your New Take-Home Pay',
    description:
      'Calculate a 2027 pay raise as a percentage or dollar amount and see how much more take-home pay you get per year and per paycheck after taxes.',
    h1: 'Pay Raise Calculator',
    kicker: 'Raise desk',
    heroLead:
      'Got a raise? Enter your current salary and the increase to see how much of it reaches your bank account after 2027 federal, state and local taxes.',
    heroFact: {
      value: '80.4%',
      label: 'Of a 10% raise kept after tax in Texas',
      note: 'On a $60,000 salary, a 10% raise adds $6,000 gross and about $4,821 to annual take-home pay.',
    },
    quickAnswer:
      '<p><strong>A 10% raise from $60,000 to $66,000 adds about $4,821 to annual take-home pay in Texas</strong> — roughly <strong>$185.43 more per biweekly paycheck</strong> for a single worker with no deductions. The raise is $6,000 gross, so you keep about 80% of it after federal tax, Social Security and Medicare.</p>',
    sections: [
      {
        id: 'raise-after-tax',
        title: 'How much of a raise do you actually keep?',
        html: `
          <p>A raise is taxed at your <strong>marginal rate</strong>, not your average rate. Only the extra dollars are taxed at the higher bracket, and Social Security and Medicare still take 7.65% until you reach the wage base. That is why a 10% raise usually adds less than 10% to take-home pay — but it never lowers your net pay.</p>
          <div class="check-grid">
            <div class="check-card"><strong>Federal tax on the raise</strong>Your marginal federal bracket, 12% to 37% depending on income. The rest of your salary keeps its lower rates.</div>
            <div class="check-card"><strong>FICA</strong>Social Security takes 6.2% until year-to-date wages reach $192,300, plus 1.45% Medicare (and 0.9% above $200,000).</div>
            <div class="check-card"><strong>State and local tax</strong>Your state's marginal tax on the extra salary; city or school district tax may add another layer.</div>
            <div class="check-card"><strong>Retirement and benefits</strong>A percentage-based 401(k) deferral rises with your salary, which can lower take-home growth unless you adjust your election.</div>
          </div>
        `,
      },
      {
        id: 'raise-examples',
        title: 'Pay raise examples for 2027',
        html: `
          <p>These examples compare a single Texas worker before and after a 10% raise, paid every two weeks with no pre-tax deductions:</p>
          <div class="table-wrap"><table>
            <thead><tr><th>Current salary</th><th>New salary (+10%)</th><th>Raise</th><th>More take-home per year</th><th>More per paycheck</th></tr></thead>
            <tbody>
              <tr><td>$50,000</td><td class="num">$55,000</td><td class="num">$5,000</td><td class="num">$4,017.50</td><td class="num">$154.52</td></tr>
              <tr><td>$60,000</td><td class="num">$66,000</td><td class="num">$6,000</td><td class="num">$4,821</td><td class="num">$185.43</td></tr>
              <tr><td>$75,000</td><td class="num">$82,500</td><td class="num">$7,500</td><td class="num">$5,276.25</td><td class="num">$202.93</td></tr>
              <tr><td>$100,000</td><td class="num">$110,000</td><td class="num">$10,000</td><td class="num">$7,035</td><td class="num">$270.58</td></tr>
            </tbody>
          </table></div>
          <p class="note">Texas has no state income tax. At $100,000, part of the raise falls in the 24% federal bracket, so slightly less of each extra dollar is kept. In states with income tax, the take-home increase would be smaller.</p>
        `,
      },
      {
        id: 'negotiating-raise',
        title: 'Using the raise calculator when negotiating',
        html: `
          <p>When you ask for a raise, think in both gross and net terms. A $5,000 raise sounds bigger than “about $300 more a month,” but the monthly net figure is what changes your budget. Enter a few scenarios — 5%, 8%, 12% — to find the number that makes a real difference to your take-home pay.</p>
          <p>If you receive a promotion that moves you into a higher bracket, calculate the new net before deciding whether the offer is worth it. You can also test a raise against a higher 401(k) contribution to keep your take-home steady while increasing retirement savings.</p>
        `,
      },
    ],
    faqs: [
      {
        question: 'How much is a 10% raise after taxes?',
        answer:
          'On a $60,000 salary in Texas, a 10% raise to $66,000 adds about $4,821 a year, or $185.43 per biweekly paycheck, for a single worker with no deductions. That is about 80% of the $6,000 raise. State income tax would reduce it further.',
      },
      {
        question: 'Does a raise put my whole salary in a higher tax bracket?',
        answer:
          'No. Only the income above each bracket threshold is taxed at the higher rate. If a raise moves you into a higher bracket, your earlier dollars keep their lower rates, so your take-home pay still rises.',
      },
      {
        question: 'Can a raise make my paycheck smaller because of the 401(k)?',
        answer:
          'If your 401(k) is a percentage of salary, the contribution rises automatically with a raise, which can slow the growth of take-home pay. You can lower the percentage or keep it to save more. Income tax alone will not make a raise reduce your net pay.',
      },
      {
        question: 'How much more per paycheck is a $5,000 raise?',
        answer:
          'Gross, a $5,000 annual raise is about $192.31 more every two weeks or $416.67 a month. After taxes the amount is smaller; use the calculator above with your state and salary to see the estimated take-home increase.',
      },
      {
        question: 'Should I count a bonus as part of a raise?',
        answer:
          'Treat a bonus separately. Bonuses are often paid at 22% federal withholding and depend on performance, while a salary raise is permanent and affects overtime, 401(k) match and future raises. Compare the guaranteed salary increase separately from any bonus.',
      },
    ],
    sources: COMMON_FEDERAL_SOURCES,
    related: [
      { href: '/bonus-tax-calculator/', label: 'Bonus Tax Calculator', badge: 'BONUS', blurb: 'See what a bonus is worth after withholding.' },
      { href: '/401k-calculator/', label: '401(k) Take-Home Pay Calculator', badge: '401(k)', blurb: 'Plan a higher deferral with your raise.' },
      { href: '/compare-paycheck-offers/', label: 'Compare Paycheck Offers', badge: 'COMPARE', blurb: 'Compare a raise with a new job offer.' },
    ],
  },

  /* ------------------------------------------------------------------ */
  /* 1099 / self-employment tax                                          */
  /* ------------------------------------------------------------------ */
  {
    slug: '1099-tax-calculator',
    path: '/1099-tax-calculator/',
    title: '1099 Tax Calculator 2027 – Self-Employment Tax & Quarterly Estimate',
    description:
      'Estimate 2027 self-employment tax, federal and state income tax, take-home profit and quarterly tax payments for 1099 and freelance income.',
    h1: '1099 Tax Calculator',
    kicker: 'Freelance desk',
    heroLead:
      'When you are paid on a 1099, nobody withholds tax for you. Enter your expected net profit to estimate self-employment tax, income tax and how much to set aside each quarter.',
    heroFact: {
      value: '15.3%',
      label: 'Self-employment tax on net earnings',
      note: '12.4% Social Security up to the wage base plus 2.9% Medicare, on 92.35% of net profit.',
    },
    quickAnswer:
      '<p><strong>A single freelancer with $100,000 of net profit in Texas owes about $25,477 in 2027</strong> — roughly <strong>$6,369 per quarter</strong> — after self-employment tax ($14,130) and federal income tax ($11,348). State income tax adds more in states that tax earnings. The estimate leaves about $74,523 of after-tax profit.</p>',
    sections: [
      {
        id: 'how-1099-tax-works',
        title: 'How 1099 taxes work in 2027',
        html: `
          <p>As a self-employed worker you generally pay two kinds of federal tax. <strong>Self-employment tax</strong> covers both the employee and employer shares of Social Security and Medicare: 12.4% for Social Security and 2.9% for Medicare on 92.35% of your net profit. <strong>Federal income tax</strong> is then calculated on profit after the standard deduction and the deduction for half of your SE tax.</p>
          <div class="check-grid">
            <div class="check-card"><strong>Self-employment tax</strong>12.4% Social Security up to $192,300 of combined wages and net earnings, plus 2.9% Medicare with no cap. An extra 0.9% applies above $200,000 single or $250,000 joint.</div>
            <div class="check-card"><strong>Federal income tax</strong>Normal 10%–37% brackets after the 2027 standard deduction ($16,600 single, $33,200 joint, $24,925 head of household) and half of SE tax.</div>
            <div class="check-card"><strong>State and local tax</strong>Most states tax self-employment profit like other income. Rates and rules vary; this calculator estimates them using the state selected.</div>
            <div class="check-card"><strong>Quarterly payments</strong>The U.S. tax system is pay-as-you-go. If you expect to owe $1,000 or more, make estimated payments in April, June, September and January.</div>
          </div>
        `,
      },
      {
        id: '1099-example',
        title: 'Example: $100,000 of 1099 profit',
        html: `
          <div class="table-wrap"><table>
            <thead><tr><th>2027 estimate</th><th>Texas (no state tax)</th><th>New York City resident</th></tr></thead>
            <tbody>
              <tr><td>Net profit</td><td class="num">$100,000.00</td><td class="num">$100,000.00</td></tr>
              <tr><td>Self-employment tax</td><td class="num">−$14,129.55</td><td class="num">−$14,129.55</td></tr>
              <tr><td>Federal income tax</td><td class="num">−$11,347.75</td><td class="num">−$11,347.75</td></tr>
              <tr><td>State and local income tax</td><td class="num">$0.00</td><td class="num">−$8,208.84</td></tr>
              <tr><td>Total estimated tax</td><td class="num">$25,477.30</td><td class="num">$33,686.14</td></tr>
              <tr><td>Quarterly set-aside</td><td class="num">$6,369.33</td><td class="num">$8,421.54</td></tr>
              <tr><td>After-tax profit</td><td class="num">$74,522.70</td><td class="num">$66,313.86</td></tr>
            </tbody>
          </table></div>
          <p class="note">Single filer, no other income, no QBI deduction, credits or itemized deductions. City tax estimate assumes NYC residency. This is a planning estimate, not a tax return.</p>
          <p>Your real tax bill can be lower. Many self-employed workers qualify for the <strong>qualified business income (QBI) deduction</strong>, self-employed health insurance deduction, retirement plan contributions and credits. None of those are included here, so treat the result as a conservative set-aside target.</p>
        `,
      },
      {
        id: 'quarterly-taxes',
        title: 'How much should I set aside each quarter?',
        html: `
          <p>A simple rule is to divide the estimated total tax by four. For $100,000 of profit in Texas, that is about $6,369 per quarter. If your income is uneven, base each payment on the profit you actually earned during the quarter plus a cushion, because underpayment can trigger penalties even if you pay everything in April.</p>
          <ul class="check-list">
            <li><strong>April 15, 2027:</strong> first payment for January–March income (or the prior-year safe harbor).</li>
            <li><strong>June 15, 2027:</strong> second payment for April–May.</li>
            <li><strong>September 15, 2027:</strong> third payment for June–August.</li>
            <li><strong>January 15, 2028:</strong> fourth payment for September–December 2027.</li>
          </ul>
          <p>Keep business income and expenses separate, save receipts, and set aside the percentage as each payment arrives. If you also have a W-2 job, enter those wages in the calculator: they count toward the Social Security wage base and Medicare thresholds, and payroll withholding may cover part of your tax.</p>
        `,
      },
    ],
    faqs: [
      {
        question: 'How much tax do I owe on $100,000 of 1099 income?',
        answer:
          'For a single filer in Texas in 2027, about $25,477 in total federal tax: $14,130 of self-employment tax and $11,348 of federal income tax. That is roughly $6,369 per quarter. A New York City resident could owe about $33,686 including state and city income tax. The estimate excludes QBI and other deductions.',
      },
      {
        question: 'What is the self-employment tax rate for 2027?',
        answer:
          '15.3% on 92.35% of net earnings: 12.4% for Social Security up to the $192,300 wage base and 2.9% for Medicare with no cap. An additional 0.9% Medicare tax applies above $200,000 for single filers or $250,000 for married filing jointly.',
      },
      {
        question: 'Can I deduct half of my self-employment tax?',
        answer:
          'Yes. You can deduct the employer-equivalent half of SE tax on Form 1040, even if you claim the standard deduction. The calculator subtracts half of SE tax when estimating federal income tax.',
      },
      {
        question: 'When are quarterly estimated taxes due in 2027?',
        answer:
          'Generally April 15, June 15 and September 15, 2027, and January 15, 2028. If a due date falls on a weekend or holiday, it moves to the next business day. You may owe a penalty if you do not pay enough during the year.',
      },
      {
        question: 'Does this calculator include the QBI deduction?',
        answer:
          'No. It excludes the qualified business income deduction, self-employed health insurance, retirement contributions and credits. Those can lower your real tax bill, so the estimate is conservative. Ask a tax professional before making quarterly payments.',
      },
    ],
    sources: [...COMMON_FEDERAL_SOURCES, SOURCES.irs15],
    related: [
      { href: '/employer-payroll-tax-calculator/', label: 'Employer Payroll Cost Calculator', badge: 'EMPLOYER', blurb: 'Compare hiring an employee vs contractor cost.' },
      { href: '/target-take-home-pay-calculator/', label: 'Target Take-Home Pay Calculator', badge: 'TARGET', blurb: 'See the salary needed for a target net.' },
      { href: '/compare-paycheck-offers/', label: 'Compare Paycheck Offers', badge: 'COMPARE', blurb: 'Compare a 1099 rate with a salaried offer.' },
    ],
  },

  /* ------------------------------------------------------------------ */
  /* Employer payroll cost                                               */
  /* ------------------------------------------------------------------ */
  {
    slug: 'employer-payroll-tax-calculator',
    path: '/employer-payroll-tax-calculator/',
    title: 'Employer Payroll Tax Calculator 2027 – True Cost of an Employee',
    description:
      'Calculate the true cost of an employee in 2027: salary plus employer Social Security, Medicare, FUTA and state unemployment tax estimates.',
    h1: 'Employer Payroll Cost Calculator',
    kicker: 'Employer desk',
    heroLead:
      'An employee costs more than their salary. Add employer Social Security, Medicare, FUTA and state unemployment tax to see the real annual, monthly and quarterly payroll budget.',
    heroFact: {
      value: '7.65%',
      label: 'Employer FICA match on salary',
      note: '6.2% Social Security up to $192,300 plus 1.45% Medicare with no cap, on top of gross wages.',
    },
    quickAnswer:
      '<p><strong>A $75,000 employee costs about $81,023 a year in 2027</strong> in this example — the salary plus roughly <strong>$6,023</strong> of employer payroll taxes (6.2% Social Security, 1.45% Medicare, FUTA and an assumed 2.7% SUI rate on a $9,000 wage base). That is about 8% on top of salary, or $6,752 a month.</p>',
    sections: [
      {
        id: 'employer-payroll-taxes',
        title: 'Which payroll taxes does an employer pay?',
        html: `
          <p>Employees see their share of FICA on every pay stub. Employers pay a matching amount, plus federal and state unemployment taxes, and none of it is deducted from the employee's wages.</p>
          <div class="table-wrap"><table>
            <thead><tr><th>Tax</th><th>2027 employer rate</th><th>Wage limit</th></tr></thead>
            <tbody>
              <tr><td>Social Security</td><td>6.2%</td><td>$192,300 per employee</td></tr>
              <tr><td>Medicare</td><td>1.45%</td><td>No limit</td></tr>
              <tr><td>Federal unemployment (FUTA)</td><td>0.6% after state credit</td><td>First $7,000</td></tr>
              <tr><td>State unemployment (SUI)</td><td>Varies by state and experience rating</td><td>State wage base (for example $9,000)</td></tr>
            </tbody>
          </table></div>
          <p class="note">FUTA can be higher in credit-reduction states. SUI rates depend on your account's experience rating and the state's taxable wage base; use your state's notice in the calculator.</p>
        `,
      },
      {
        id: 'employer-cost-example',
        title: 'Worked example: the true cost of a $75,000 employee',
        html: `
          <div class="table-wrap"><table>
            <thead><tr><th>Cost item</th><th>Annual amount</th></tr></thead>
            <tbody>
              <tr><td>Gross salary</td><td class="num">$75,000.00</td></tr>
              <tr><td>Employer Social Security (6.2%)</td><td class="num">$4,650.00</td></tr>
              <tr><td>Employer Medicare (1.45%)</td><td class="num">$1,087.50</td></tr>
              <tr><td>FUTA (0.6% on first $7,000)</td><td class="num">$42.00</td></tr>
              <tr><td>SUI (2.7% on first $9,000, example rate)</td><td class="num">$243.00</td></tr>
              <tr><td>Total payroll cost</td><td class="num">$81,022.50</td></tr>
            </tbody>
          </table></div>
          <p class="note">The calculator above uses 2.7% SUI on a $9,000 wage base and includes FUTA. Enter your own state rate and wage base for a closer estimate.</p>
          <p>Budget roughly 7.65% of salary for FICA on most wages, plus a small unemployment amount. Benefits such as health insurance, a 401(k) match, workers' compensation and paid time off are not included here and often add another 15–30%.</p>
        `,
      },
      {
        id: 'employee-vs-contractor',
        title: 'Employee vs 1099 contractor cost',
        html: `
          <p>Hiring a contractor can look cheaper because you do not pay employer FICA, FUTA or SUI, and you do not withhold income tax. But worker classification is a legal test, not a budgeting choice: if you control how, when and where the work is done, the worker may legally be an employee.</p>
          <p>To compare offers fairly, a contractor needs to cover their own self-employment tax (15.3%), health insurance and unpaid time off. A common starting point is that a contractor rate should be 25–40% higher than an equivalent hourly employee cost. Use our <a href="/1099-tax-calculator/">1099 tax calculator</a> to see what the contractor keeps after tax.</p>
        `,
      },
    ],
    faqs: [
      {
        question: 'How much does an employee cost on top of salary?',
        answer:
          'At minimum, budget 7.65% of salary for the employer share of Social Security and Medicare, plus FUTA and state unemployment tax. In the $75,000 example, employer payroll taxes add about $6,023, or 8%, before benefits such as health insurance and retirement matching.',
      },
      {
        question: 'What is the employer Social Security and Medicare rate for 2027?',
        answer:
          'Employers pay 6.2% Social Security on wages up to $192,300 per employee and 1.45% Medicare on all wages. That matches the employee share, but is paid on top of salary instead of being deducted from it.',
      },
      {
        question: 'How is FUTA calculated?',
        answer:
          'FUTA is 6% of the first $7,000 of wages, reduced by a credit of up to 5.4% when you pay state unemployment tax on time, for a net 0.6% or $42 per employee. Employers in credit-reduction states may pay more.',
      },
      {
        question: 'What state unemployment (SUI) rate should I use?',
        answer:
          'Use the rate and taxable wage base shown on your state unemployment tax notice. New employers often start at a new-employer rate. The calculator defaults to 2.7% on $9,000 only as an example; actual rates vary widely by state and experience.',
      },
      {
        question: 'Does this calculator include health insurance or 401(k) match?',
        answer:
          'No. It covers employer payroll taxes and salary only. Add health premiums, retirement matching, workers’ compensation and other benefits to get your full cost of employment.',
      },
    ],
    sources: [
      ...COMMON_FEDERAL_SOURCES,
      SOURCES.irs15,
      { label: 'IRS Publication 15-A: Employer’s Supplemental Tax Guide', url: 'https://www.irs.gov/publications/p15a' },
    ],
    related: [
      { href: '/1099-tax-calculator/', label: '1099 Tax Calculator', badge: '1099', blurb: 'What a self-employed worker owes and keeps.' },
      { href: '/compare-paycheck-offers/', label: 'Compare Paycheck Offers', badge: 'COMPARE', blurb: 'Compare two salary offers after tax.' },
      { href: '/', label: 'Texas Paycheck Calculator', badge: 'TX', blurb: 'See the employee side of the same payroll.' },
    ],
  },

  /* ------------------------------------------------------------------ */
  /* 401(k) calculator                                                   */
  /* ------------------------------------------------------------------ */
  {
    slug: '401k-calculator',
    path: '/401k-calculator/',
    title: '401(k) Calculator 2027 – See How Contributions Change Take-Home Pay',
    description:
      'Enter a 2027 traditional 401(k) deferral to see your contribution, annual tax savings, and how much less take-home pay you receive each year.',
    h1: '401(k) Take-Home Pay Calculator',
    kicker: 'Retirement desk',
    heroLead:
      'A traditional 401(k) lowers your taxes today, not just your retirement balance tomorrow. Enter a deferral percentage to see the tax saving and the change in take-home pay.',
    heroFact: {
      value: '$25,500',
      label: '2027 employee 401(k) deferral limit',
      note: 'Catch-up contributions for workers 50 and older are extra. Employer match does not count toward this limit.',
    },
    quickAnswer:
      '<p><strong>Contributing 5% of a $60,000 salary to a traditional 401(k)</strong> puts <strong>$3,000</strong> into retirement and reduces take-home pay by about <strong>$2,640</strong> a year in Texas. Federal income tax falls by about <strong>$360</strong>, and you still keep 88% of your take-home pay while saving $3,000.</p>',
    sections: [
      {
        id: 'how-401k-affects-paycheck',
        title: 'How a 401(k) changes your paycheck',
        html: `
          <p>A <strong>traditional 401(k)</strong> contribution comes out of gross pay before federal income tax is calculated. That lowers your taxable wages, so less tax is withheld. It does not lower Social Security or Medicare tax, which are still calculated on the pre-401(k) wage. A <strong>Roth 401(k)</strong> works the other way: no tax break today, but qualified withdrawals in retirement are tax-free.</p>
          <div class="table-wrap"><table>
            <thead><tr><th>5% traditional 401(k) on $60,000 in Texas</th><th>Without 401(k)</th><th>With 5%</th></tr></thead>
            <tbody>
              <tr><td>Gross salary</td><td class="num">$60,000.00</td><td class="num">$60,000.00</td></tr>
              <tr><td>401(k) contribution</td><td class="num">$0.00</td><td class="num">$3,000.00</td></tr>
              <tr><td>Federal income tax</td><td class="num">−$4,952.00</td><td class="num">−$4,592.00</td></tr>
              <tr><td>Social Security &amp; Medicare</td><td class="num">−$4,590.00</td><td class="num">−$4,590.00</td></tr>
              <tr><td>Take-home pay per year</td><td class="num">$50,458.00</td><td class="num">$47,818.00</td></tr>
              <tr><td>Retirement account</td><td class="num">$0.00</td><td class="num">$3,000.00</td></tr>
            </tbody>
          </table></div>
          <p class="note">Single filer, 2027 rules, biweekly pay, no other deductions. The $3,000 contribution reduces take-home pay by $2,640 because $360 of federal income tax is saved.</p>
        `,
      },
      {
        id: '401k-tax-savings',
        title: 'Why the tax saving is not the same in every state',
        html: `
          <p>Most states start their income tax from federal taxable wages, so a traditional 401(k) also reduces state income tax. In a state like Texas or Florida with no wage income tax, the saving is federal only. New York City residents get a triple benefit: federal, New York State and NYC resident tax are all reduced by the same deferral.</p>
          <p>The federal tax saving equals your marginal bracket on the deferred dollars. At a 12% bracket, $1,000 deferred saves $120 of federal income tax, plus FICA is unchanged. At 22%, it saves $220. Higher earners get a bigger tax break per dollar, but the annual limit is the same for everyone.</p>
        `,
      },
      {
        id: '401k-limits-2027',
        title: '2027 401(k) limits and employer match',
        html: `
          <ul class="check-list">
            <li><strong>Employee deferral limit:</strong> $25,500 for 2027. The calculator caps your contribution at this amount if a percentage would exceed it.</li>
            <li><strong>Catch-up contributions:</strong> workers 50 and older can add $8,500 in 2027, on top of the $25,500 limit.</li>
            <li><strong>Employer match:</strong> a match is extra money from your employer and does not reduce your take-home pay. It is not included in this calculator, so your total retirement contribution may be higher.</li>
            <li><strong>Roth vs traditional:</strong> Roth 401(k) contributions do not lower current taxable wages. Compare both options before choosing.</li>
          </ul>
          <p>If your goal is to keep take-home pay stable while saving more, increase your deferral by 1% each raise. Use our <a href="/pay-raise-calculator/">pay raise calculator</a> to see how much of a raise you can redirect without reducing your net pay.</p>
        `,
      },
    ],
    faqs: [
      {
        question: 'How much does a 401(k) reduce my take-home pay?',
        answer:
          'A traditional 401(k) reduces take-home pay by less than the amount you contribute, because it lowers income tax withholding. In the $60,000 Texas example, a $3,000 contribution (5%) lowers take-home pay by about $2,640 a year, while $3,000 goes into the account.',
      },
      {
        question: 'Does a 401(k) reduce Social Security and Medicare tax?',
        answer:
          'No. Traditional 401(k) contributions lower federal and most state income tax withholding, but Social Security and Medicare are still calculated on the pre-401(k) wages. Health insurance premiums through a Section 125 plan do reduce FICA.',
      },
      {
        question: 'What is the 401(k) contribution limit for 2027?',
        answer:
          'The 2027 employee deferral limit is $25,500. Workers aged 50 and older can add an $8,500 catch-up contribution. Employer matching contributions do not count toward the employee limit.',
      },
      {
        question: 'Is it better to contribute to a traditional or Roth 401(k)?',
        answer:
          'It depends on whether you expect a higher or lower tax rate in retirement. Traditional contributions lower tax now; Roth contributions are after-tax now but qualified withdrawals are tax-free. Many workers split contributions between both.',
      },
      {
        question: 'Does a 401(k) lower my state income tax?',
        answer:
          'In most states, yes, because state withholding starts from federal taxable wages. Texas and Florida have no state wage income tax, so there is only a federal saving. New York City residents save federal, state and city tax on traditional deferrals.',
      },
    ],
    sources: [...COMMON_FEDERAL_SOURCES, SOURCES.notice66],
    related: [
      { href: '/bonus-tax-calculator/', label: 'Bonus Tax Calculator', badge: 'BONUS', blurb: 'What a bonus is worth after withholding.' },
      { href: '/pay-raise-calculator/', label: 'Pay Raise Calculator', badge: 'RAISE', blurb: 'Direct part of a raise into savings.' },
      { href: '/', label: 'Texas Paycheck Calculator', badge: 'TX', blurb: 'Add a 401(k), health premiums and W-4 details.' },
    ],
  },
  {
    slug: 'w4-withholding-calculator',
    path: '/w4-withholding-calculator/',
    title: 'W-4 Withholding Calculator 2027 – Estimate Federal Tax Per Paycheck',
    description:
      'Enter your 2027 Form W-4 Steps 2, 3 and 4 to estimate federal income tax withheld per paycheck and take-home pay using IRS Publication 15-T.',
    h1: 'W-4 Withholding Calculator',
    kicker: 'W-4 desk',
    heroLead:
      'Changing your W-4 changes every paycheck. Enter your filing status, salary and W-4 Steps 2–4 to see the estimated federal income tax withheld per paycheck and per year under 2027 rules.',
    heroFact: {
      value: '$190.46',
      label: 'Federal income tax withheld per biweekly paycheck on $60,000 (single, standard W-4)',
      note: '$4,952 per year using the 2027 IRS Publication 15-T percentage-method tables. Take-home: $1,940.69 per paycheck.',
    },
    quickAnswer:
      '<p><strong>A single worker earning $60,000 with a standard 2027 W-4 has about $190.46 of federal income tax withheld each biweekly paycheck</strong> ($4,952 per year), leaving about $1,940.69 take-home per paycheck after FICA. Checking Step 2 (multiple jobs) raises federal withholding to about $332.49 per check. A $2,000 Step 3 credit reduces it to about $113.54 per check.</p>',
    sections: [
      {
        id: 'how-w4-changes-withholding',
        title: 'How each W-4 step changes your paycheck',
        html: `
          <p>Your employer calculates federal withholding from the Form W-4 you have on file using the percentage-method tables in IRS Publication 15-T. Each section of the 2027 form does something different:</p>
          <div class="check-grid">
            <div class="check-card"><strong>Step 1 — filing status</strong>Single, married filing jointly or head of household selects the withholding table. Married filing separately uses the single table.</div>
            <div class="check-card"><strong>Step 2 — multiple jobs</strong>Checking the box uses a table with less built-in credit, so each job withholds more. It is the usual fix when two incomes lead to an April balance due.</div>
            <div class="check-card"><strong>Step 3 — credits</strong>Dependents and other credits reduce annual withholding dollar for dollar. Enter the total credit amount, not a number of allowances.</div>
            <div class="check-card"><strong>Step 4 — adjustments</strong>4(a) other income adds to taxable wages, 4(b) deductions reduce them, and 4(c) asks for a flat extra dollar amount per paycheck.</div>
          </div>
        `,
      },
      {
        id: 'w4-examples-2027',
        title: 'W-4 withholding examples for 2027',
        html: `
          <p>Here is how a single worker paid every two weeks on a $60,000 salary changes federal withholding with common W-4 entries:</p>
          <div class="table-wrap"><table>
            <thead><tr><th>W-4 setup</th><th>Federal tax per year</th><th>Per biweekly paycheck</th></tr></thead>
            <tbody>
              <tr><td>Standard W-4 (no Steps 2–4 entries)</td><td class="num">$4,952.00</td><td class="num">$190.46</td></tr>
              <tr><td>Step 2 checked (multiple jobs)</td><td class="num">$8,644.64</td><td class="num">$332.49</td></tr>
              <tr><td>$2,000 Step 3 credit</td><td class="num">$2,952.00</td><td class="num">$113.54</td></tr>
              <tr><td>$50 extra per paycheck in Step 4(c)</td><td class="num">$6,252.00</td><td class="num">$240.46</td></tr>
            </tbody>
          </table></div>
          <p class="note">Single filer, $60,000 salary, Texas (no state wage tax), biweekly pay, no pre-tax deductions, 2027 Publication 15-T percentage-method tables. Examples assume one change at a time.</p>
          <p>Step 2 nearly doubles withholding for this worker because the standard table builds in the full single standard deduction and lower brackets. Step 3 credits lower it. Use the calculator above to combine several steps at once.</p>
        `,
      },
      {
        id: 'when-to-update-w4',
        title: 'When to give your employer a new W-4',
        html: `
          <ul class="check-list">
            <li><strong>Life changes:</strong> marriage, divorce, a child, a spouse starting or stopping work, or a second job.</li>
            <li><strong>Big income changes:</strong> a raise, bonus, side income or a large deduction you expect to itemize.</li>
            <li><strong>Refund too large or balance due:</strong> compare last year’s refund or balance with your current W-4 and adjust credits or extra withholding.</li>
            <li><strong>Changing jobs:</strong> every new employer needs a new W-4. The old one does not follow you.</li>
          </ul>
          <p>Give the completed form to your employer, not the IRS. Employers do not send W-4s to the agency; they keep them for payroll. Re-check after a few paychecks that the new withholding matches your estimate.</p>
        `,
      },
    ],
    faqs: [
      {
        question: 'How much federal tax is withheld on $60,000 with a standard W-4?',
        answer:
          'A single worker paid biweekly has about $4,952 per year withheld under 2027 percentage-method tables, or $190.46 per paycheck. That is only federal income tax; FICA is separate. Texas has no state income tax.',
      },
      {
        question: 'How much more is withheld if I check Step 2 on my W-4?',
        answer:
          'For a single $60,000 biweekly worker in 2027, checking Step 2 raises federal withholding from about $190.46 to $332.49 per paycheck. Step 2 is designed for two jobs or a working spouse so each job withholds closer to its share of total tax.',
      },
      {
        question: 'How do I enter credits in W-4 Step 3?',
        answer:
          'Enter the total dollar amount of credits you expect for the year — for example, $2,000 as a single total for two children claiming the child tax credit — rather than a number of allowances. The credit reduces withholding dollar for dollar.',
      },
      {
        question: 'Can I put an extra flat amount on my W-4?',
        answer:
          'Yes. Use Step 4(c) to ask your employer to withhold an additional flat amount from each paycheck. It is useful when you have side income, a spouse with income or a predictable balance due that Step 2 does not fully cover.',
      },
    ],
    sources: [...COMMON_FEDERAL_SOURCES],
    related: [
      { href: '/bonus-tax-calculator/', label: 'Bonus Tax Calculator', badge: 'BONUS', blurb: 'Why a bonus can be withheld at 22%.' },
      { href: '/guides/what-is-fit-on-my-paycheck/', label: 'What Is FIT on My Paycheck?', badge: 'GUIDE', blurb: 'The federal tax line explained.' },
      { href: '/', label: 'Texas Paycheck Calculator', badge: 'TX', blurb: 'See federal tax, FICA and net pay together.' },
    ],
  },
  {
    slug: 'overtime-pay-calculator',
    path: '/overtime-pay-calculator/',
    title: 'Overtime Pay Calculator 2027 – Time and a Half & Take-Home Pay',
    description:
      'Calculate overtime pay at 1.5× and double-time at 2×, total annual gross pay and estimated take-home pay after 2027 federal, state and FICA taxes.',
    h1: 'Overtime Pay Calculator',
    kicker: 'Overtime desk',
    heroLead:
      'Overtime adds 1.5 times your regular rate for hours beyond 40 in a workweek. Enter your hourly rate, regular and overtime hours and weeks worked to see gross overtime pay and estimated take-home pay.',
    heroFact: {
      value: '$9,750',
      label: 'Overtime pay on 5 extra hours a week at $25/hour for 52 weeks',
      note: 'Gross pay rises from $52,000 to $61,750 before taxes. Take-home is about $51,864 a year in Texas, or $1,994.77 biweekly.',
    },
    quickAnswer:
      '<p><strong>At $25 an hour, 5 overtime hours a week add $9,750 a year</strong> (5 × $37.50 × 52 weeks). Total gross pay is $61,750 including 40 regular hours. A single Texas worker without deductions takes home about <strong>$51,864.12 a year</strong>, or $1,994.77 every two weeks. The overtime premium — the extra 0.5× — is $3,250 of that increase; the rest is pay for hours worked.</p>',
    sections: [
      {
        id: 'how-overtime-is-calculated',
        title: 'How overtime pay is calculated',
        html: `
          <p>Under the federal Fair Labor Standards Act (FLSA), covered hourly workers must receive <strong>1.5 times their regular rate</strong> for hours worked over 40 in a workweek. Double-time pay at 2× is not a federal requirement; it applies when an employer promises it, a union contract requires it, or a state law mandates it for certain shifts.</p>
          <div class="table-wrap"><table>
            <thead><tr><th>Component</th><th>Formula</th><th>Example: $25/hour, 5 OT hrs, 52 weeks</th></tr></thead>
            <tbody>
              <tr><td>Regular pay</td><td>40 × $25 × 52</td><td class="num">$52,000</td></tr>
              <tr><td>Overtime pay (1.5×)</td><td>5 × $37.50 × 52</td><td class="num">$9,750</td></tr>
              <tr><td>Overtime premium</td><td>5 × $12.50 × 52</td><td class="num">$3,250</td></tr>
              <tr><td>Double-time pay (2×)</td><td>Hours × $50 × 52</td><td class="num">$0</td></tr>
              <tr><td>Total gross</td><td>Regular + overtime + double time</td><td class="num">$61,750</td></tr>
            </tbody>
          </table></div>
          <p class="note">Overtime premium is the extra half-time portion of the overtime rate. Your total overtime increase includes both the regular pay for those hours and the premium.</p>
        `,
      },
      {
        id: 'overtime-take-home',
        title: 'Overtime taxes and take-home pay',
        html: `
          <p>Overtime is taxed like ordinary wages for federal income tax, state income tax and FICA. There is no special overtime tax rate, although a larger paycheck can push withholding higher in that period. Note that the 2027 federal tax rules apply to total wages; some states offer limited overtime deductions or exemptions with their own rules and eligibility.</p>
          <div class="table-wrap"><table>
            <thead><tr><th>Without overtime</th><th>With 5 OT hours</th><th>Change</th></tr></thead>
            <tbody>
              <tr><td>Gross: $52,000</td><td>Gross: $61,750</td><td class="num">+$9,750</td></tr>
              <tr><td>Take-home (TX): $44,030</td><td>Take-home (TX): $51,864.12</td><td class="num">+$7,834.12</td></tr>
              <tr><td>Biweekly net: $1,693.46</td><td>Biweekly net: $1,994.77</td><td class="num">+$301.31</td></tr>
            </tbody>
          </table></div>
          <p class="note">Single filer, no pre-tax deductions, Texas (no state wage tax), biweekly pay, 2027 rules, 40 regular hours plus 5 overtime hours at $25/hour for 52 weeks.</p>
          <p>About 80% of the extra gross overtime reaches the worker in this Texas example; the rest goes to federal income tax and FICA. In states with income tax, the net increase is smaller.</p>
        `,
      },
      {
        id: 'overtime-rules-state',
        title: 'Federal, state and salaried-worker rules',
        html: `
          <ul class="check-list">
            <li><strong>Workweek, not pay period:</strong> overtime is counted per workweek (168 hours, usually Monday–Sunday). Working 45 hours one week and 35 the next does not average out to 40.</li>
            <li><strong>Regular rate:</strong> nondiscretionary bonuses, shift differentials and certain other pay can raise the regular rate used to calculate overtime.</li>
            <li><strong>Salaried doesn’t always mean exempt:</strong> salaried employees earning below the salary threshold or working in certain roles may still be owed overtime. Job duties matter too.</li>
            <li><strong>State rules:</strong> some states require daily overtime (after 8 or 12 hours), double time on certain shifts, or higher thresholds. Check your state labor department.</li>
          </ul>
          <p>This calculator is an educational estimate. Confirm your legal overtime entitlement with your state labor office or a qualified professional.</p>
        `,
      },
    ],
    faqs: [
      {
        question: 'How much is time and a half on $25 an hour?',
        answer:
          '$25 × 1.5 = $37.50 per overtime hour. At 5 overtime hours per week for 52 weeks, that is $9,750 in overtime pay on top of $52,000 of regular pay at 40 hours.',
      },
      {
        question: 'How is overtime taxed?',
        answer:
          'Overtime is taxed as ordinary wages for federal income tax, state income tax and FICA. There is no separate federal overtime tax rate. Higher gross pay in a week can increase withholding for that check, but your annual return reconciles total tax.',
      },
      {
        question: 'When does double-time pay apply?',
        answer:
          'Double-time pay at 2× is not required by federal FLSA. It applies when an employer policy, union contract or state law provides it. You can enter those hours separately in the calculator to see the gross and take-home impact.',
      },
      {
        question: 'Does overtime count toward the Social Security wage base?',
        answer:
          'Yes. Overtime pay is wages for Social Security and Medicare. Once year-to-date wages pass $192,300 in 2027, Social Security stops being withheld for the rest of the year, while Medicare continues.',
      },
    ],
    sources: [...COMMON_FEDERAL_SOURCES, SOURCES.dolOvertime],
    related: [
      { href: '/hourly-to-salary-calculator/', label: 'Hourly to Salary Calculator', badge: 'HOURLY', blurb: 'Convert an hourly rate into yearly pay.' },
      { href: '/guides/hourly-to-salary-chart/', label: 'Hourly to Salary Chart', badge: 'GUIDE', blurb: 'Common hourly rates converted to annual pay.' },
      { href: '/', label: 'Texas Paycheck Calculator', badge: 'TX', blurb: 'Switch to hourly mode for overtime estimates.' },
    ],
  },
  {
    slug: 'severance-pay-calculator',
    path: '/severance-pay-calculator/',
    title: 'Severance Pay Calculator 2027 – Tax & Take-Home Pay',
    description:
      'Estimate how much of your 2027 severance payment you keep after the 22% federal supplemental withholding, Social Security, Medicare and state taxes.',
    h1: 'Severance Pay Calculator',
    kicker: 'Severance desk',
    heroLead:
      'Severance pay is usually taxed as supplemental wages. Enter the amount and your year-to-date wages to see the estimated 22% federal withholding, FICA, state and local taxes, and what reaches your account.',
    heroFact: {
      value: '$7,035',
      label: 'Estimated net severance from a $10,000 payment in Texas (single, $60,000 YTD wages)',
      note: '$2,200 federal withholding (22%), $765 FICA, no Texas state tax. 22% is withholding, not necessarily the final tax.',
    },
    quickAnswer:
      '<p><strong>A $10,000 severance payment in Texas leaves about $7,035</strong> for a single worker with $60,000 of year-to-date wages. That assumes $2,200 of federal supplemental withholding (22%), $620 Social Security and $145 Medicare, and no state income tax. In a state with income tax, state and local withholding also applies. The 22% is a prepayment: your annual return reconciles the actual tax.</p>',
    sections: [
      {
        id: 'how-severance-is-taxed',
        title: 'How severance pay is taxed in 2027',
        html: `
          <div class="check-grid">
            <div class="check-card"><strong>Federal withholding</strong>Severance is generally supplemental wages. If paid separately from regular wages, most employers withhold a flat 22% up to $1 million and 37% over $1 million.</div>
            <div class="check-card"><strong>FICA</strong>Severance is wages for Social Security and Medicare. Expect 6.2% Social Security until year-to-date wages reach $192,300, plus 1.45% Medicare and 0.9% Additional Medicare over $200,000.</div>
            <div class="check-card"><strong>State and local tax</strong>Most states tax severance as ordinary income. Some withhold at a flat supplemental rate; others add it to regular wages. Local taxes may also apply.</div>
            <div class="check-card"><strong>Final tax at filing</strong>Your actual tax on severance depends on total annual income, deductions and credits. If your marginal rate is below 22%, part of the withholding may come back as a refund.</div>
          </div>
        `,
      },
      {
        id: 'severance-examples',
        title: 'Severance take-home examples',
        html: `
          <div class="table-wrap"><table>
            <thead><tr><th>Severance amount</th><th>Federal 22%</th><th>FICA 7.65%</th><th>State tax (TX)</th><th>Estimated net</th></tr></thead>
            <tbody>
              <tr><td>$5,000</td><td class="num">$1,100.00</td><td class="num">$382.50</td><td class="num">$0.00</td><td class="num">$3,517.50</td></tr>
              <tr><td>$10,000</td><td class="num">$2,200.00</td><td class="num">$765.00</td><td class="num">$0.00</td><td class="num">$7,035.00</td></tr>
              <tr><td>$25,000</td><td class="num">$5,500.00</td><td class="num">$1,912.50</td><td class="num">$0.00</td><td class="num">$17,587.50</td></tr>
            </tbody>
          </table></div>
          <p class="note">Single filer, Texas, year-to-date wages of $60,000 (below the Social Security wage base), no pre-tax deductions. FICA applies at 7.65% until the annual Social Security limit is reached.</p>
        `,
      },
      {
        id: 'severance-planning',
        title: 'Planning for a severance payment',
        html: `
          <ul class="check-list">
            <li><strong>Check your marginal tax rate:</strong> if your total income puts you in the 12% or 22% federal bracket, 22% withholding is close. In the 24% or higher bracket, you may owe more in April.</li>
            <li><strong>Employer-paid taxes:</strong> if your employer pays your share of withholding as an additional benefit, the gross amount rises and so does the withholding. Ask payroll for the gross-up details.</li>
            <li><strong>Health coverage and 401(k):</strong> severance can raise annual wages and affect contribution limits or benefit eligibility. Confirm timing with HR.</li>
            <li><strong>State rules:</strong> state tax treatment varies. Some states have special rules for severance or retirement-related payouts.</li>
            <li><strong>Not tax advice:</strong> for large severance packages, consult a tax professional before electing lump-sum or installment payments.</li>
          </ul>
        `,
      },
    ],
    faqs: [
      {
        question: 'How much tax is taken out of a $10,000 severance payment?',
        answer:
          'In Texas, a single worker with $60,000 of year-to-date wages has about $2,965 withheld: $2,200 federal supplemental tax (22%), $620 Social Security and $145 Medicare. Net pay is about $7,035. State income tax would reduce it further in states that tax wages.',
      },
      {
        question: 'Is severance taxed at 22%?',
        answer:
          'If paid separately from regular wages, employers generally withhold a flat 22% federal rate on the first $1 million of supplemental wages, and 37% above $1 million. That is withholding, not a final tax bracket; your annual return determines the actual tax.',
      },
      {
        question: 'Does severance pay count toward the Social Security wage base?',
        answer:
          'Yes. Severance is wages for FICA and counts toward the $192,300 Social Security wage base and the $200,000 Additional Medicare threshold in 2027. If year-to-date wages already exceeded $192,300, no additional Social Security is withheld.',
      },
      {
        question: 'Can my employer pay the taxes on my severance?',
        answer:
          'Some employers gross up a severance payment to cover the employee’s tax withholding. That additional amount is usually taxable wages itself, so the gross pay and withholding both increase. Ask your employer to show the gross-up calculation.',
      },
    ],
    sources: [...COMMON_FEDERAL_SOURCES],
    related: [
      { href: '/bonus-tax-calculator/', label: 'Bonus Tax Calculator', badge: 'BONUS', blurb: 'Same 22% supplemental rules as a bonus.' },
      { href: '/1099-tax-calculator/', label: '1099 Tax Calculator', badge: '1099', blurb: 'If your next income is self-employment.' },
      { href: '/', label: 'Texas Paycheck Calculator', badge: 'TX', blurb: 'Estimate regular paychecks after taxes.' },
    ],
  },
  {
    slug: 'hsa-fsa-tax-savings-calculator',
    path: '/hsa-fsa-tax-savings-calculator/',
    title: 'HSA & FSA Tax Savings Calculator 2027 – Income Tax and FICA',
    description:
      'Estimate the federal income tax, state tax and FICA savings from 2027 HSA or health FSA contributions, the net cost after tax savings, and take-home impact.',
    h1: 'HSA & FSA Tax Savings Calculator',
    kicker: 'Benefits desk',
    heroLead:
      'HSA and FSA contributions through payroll lower both income tax and FICA. Enter your contribution, salary and state to see the estimated tax savings, the net cost, and how much your take-home pay changes.',
    heroFact: {
      value: '$884.25',
      label: 'Estimated tax savings on a $4,500 self-only HSA contribution ($60,000 salary, Texas, single)',
      note: '$540 federal income tax + $344.25 FICA. Net cost after tax savings: $3,615.75; $173.08 per biweekly paycheck.',
    },
    quickAnswer:
      '<p><strong>A $4,500 self-only HSA contribution on a $60,000 salary saves about $884.25 in taxes</strong> for a single Texas worker in 2027: $540 of federal income tax (12% bracket) and $344.25 of FICA (7.65%). The net cost after tax savings is $3,615.75, or about $173.08 per biweekly paycheck. HSA and health FSA contributions reduce both income tax and Social Security/Medicare when made through payroll.</p>',
    sections: [
      {
        id: 'how-hsa-fsa-save-taxes',
        title: 'HSA vs. FSA: how the tax savings work',
        html: `
          <div class="table-wrap"><table>
            <thead><tr><th>Feature</th><th>HSA (2027)</th><th>Health FSA (2027)</th></tr></thead>
            <tbody>
              <tr><td>Contribution limit</td><td class="num">$4,500 self-only; $9,000 family</td><td class="num">$3,500 per employee</td></tr>
              <tr><td>Reduces federal income tax</td><td>Yes, if through payroll or deducted</td><td>Yes, through payroll</td></tr>
              <tr><td>Reduces Social Security and Medicare</td><td>Yes, through payroll</td><td>Yes, through payroll</td></tr>
              <tr><td>Reduces state income tax</td><td>Usually; California and New Jersey do not conform</td><td>Usually; check your state</td></tr>
              <tr><td>Rollover</td><td>Unused balance carries forward and can be invested</td><td>Limited carryover or grace period if the plan offers it</td></tr>
              <tr><td>Eligibility</td><td>Requires a high-deductible health plan</td><td>Offered by your employer</td></tr>
            </tbody>
          </table></div>
          <p class="note">2027 limits from IRS Notice 2026-66 and the 2027 health FSA limit. Catch-up contributions for age 55+ (HSA) are not included in these figures. Contribution limits are per person, not per paycheck.</p>
        `,
      },
      {
        id: 'hsa-fsa-examples',
        title: 'HSA and FSA savings examples',
        html: `
          <div class="table-wrap"><table>
            <thead><tr><th>Contribution (Texas, single, $60,000 salary)</th><th>Federal income tax saved</th><th>FICA saved</th><th>Total saved</th><th>Net cost</th></tr></thead>
            <tbody>
              <tr><td>$2,000 HSA</td><td class="num">$240.00</td><td class="num">$153.00</td><td class="num">$393.00</td><td class="num">$1,607.00</td></tr>
              <tr><td>$4,500 HSA (self-only limit)</td><td class="num">$540.00</td><td class="num">$344.25</td><td class="num">$884.25</td><td class="num">$3,615.75</td></tr>
              <tr><td>$3,500 health FSA (limit)</td><td class="num">$420.00</td><td class="num">$267.75</td><td class="num">$687.75</td><td class="num">$2,812.25</td></tr>
            </tbody>
          </table></div>
          <p class="note">Estimates assume no other pre-tax deductions and Texas (no state wage tax). The federal savings depend on your marginal bracket; a 22% bracket taxpayer saves more federal income tax, and a state with income tax adds state savings.</p>
        `,
      },
      {
        id: 'choosing-hsa-fsa',
        title: 'Choosing between an HSA and an FSA',
        html: `
          <ul class="check-list">
            <li><strong>HSA if you have a qualifying high-deductible health plan:</strong> lower limits than an FSA, but balances roll over, can be invested after a threshold, and withdrawals for qualified medical expenses are tax-free.</li>
            <li><strong>FSA if you need predictable medical spending:</strong> available immediately for eligible expenses and useful if you do not have an HSA-eligible plan, but use-it-or-lose-it rules apply with limited carryover or grace period.</li>
            <li><strong>Coordinate limits:</strong> you cannot contribute to an HSA while covered by a general-purpose health FSA. A limited-purpose FSA for dental and vision can coexist with an HSA.</li>
            <li><strong>Payroll is better:</strong> contributions made through a cafeteria plan avoid not only income tax but also FICA. Contributions you deduct on your return save income tax but not FICA.</li>
          </ul>
          <p>This tool is an educational estimate and not tax or benefits advice. Confirm account eligibility and plan rules with your employer or benefits administrator.</p>
        `,
      },
    ],
    faqs: [
      {
        question: 'How much does an HSA save in taxes?',
        answer:
          'For a single Texas worker earning $60,000 in 2027, a $4,500 self-only HSA contribution through payroll saves about $540 of federal income tax and $344.25 of FICA, for $884.25 total. In a state with income tax, state savings add more; California and New Jersey do not conform to HSA deductions.',
      },
      {
        question: 'What is the 2027 HSA and FSA contribution limit?',
        answer:
          'For 2027, the HSA limit is $4,500 for self-only coverage and $9,000 for family coverage, plus catch-up contributions for age 55 and older. The health FSA salary reduction limit is $3,500 per employee.',
      },
      {
        question: 'Do FSA contributions reduce Social Security and Medicare tax?',
        answer:
          'Yes, if made through a Section 125 cafeteria plan payroll deduction. Health FSA contributions reduce both federal income tax and FICA. This lowers your Social Security wages for the year, which can slightly reduce future benefits but increases current take-home pay.',
      },
      {
        question: 'Can I have both an HSA and an FSA?',
        answer:
          'You cannot contribute to an HSA if you are covered by a general-purpose health FSA. You may be able to pair an HSA with a limited-purpose FSA that covers only dental, vision and preventive care, or a dependent care FSA with different limits. Check your plan documents.',
      },
    ],
    sources: [...COMMON_FEDERAL_SOURCES, SOURCES.notice66],
    related: [
      { href: '/401k-calculator/', label: '401(k) Impact Calculator', badge: '401(k)', blurb: 'Compare a retirement deferral with HSA/FSA savings.' },
      { href: '/', label: 'Texas Paycheck Calculator', badge: 'TX', blurb: 'See your take-home pay with pre-tax benefits.' },
      { href: '/guides/what-is-fica-on-my-paycheck/', label: 'What Is FICA?', badge: 'GUIDE', blurb: 'Why health and HSA deductions lower FICA.' },
    ],
  },
  {
    slug: 'pay-frequency-converter',
    path: '/pay-frequency-converter/',
    title: 'Pay Frequency Converter 2027 – Weekly, Biweekly, Semimonthly & Monthly',
    description:
      'Convert an annual salary into weekly, biweekly, semimonthly and monthly gross and take-home pay for 2027, plus hourly and daily equivalents.',
    h1: 'Pay Frequency Converter',
    kicker: 'Pay schedule desk',
    heroLead:
      'The same salary looks different depending on how often you are paid. Enter an annual salary and state to see gross and take-home pay per week, every two weeks, twice a month and monthly.',
    heroFact: {
      value: '$60,000',
      label: 'Annual salary converted into four pay schedules',
      note: 'Biweekly gross is $2,307.69 and take-home is $1,940.69 (single, Texas). Monthly gross is $5,000 and take-home is $4,204.83.',
    },
    quickAnswer:
      '<p><strong>A $60,000 salary is $1,153.85 gross per week, $2,307.69 every two weeks, $2,500 twice a month or $5,000 per month.</strong> For a single Texas worker with no deductions, take-home is about $970.35 weekly, $1,940.69 biweekly, $2,102.42 semimonthly or $4,204.83 monthly. The annual pay is identical — more frequent paychecks just mean smaller checks.</p>',
    sections: [
      {
        id: 'pay-frequency-table',
        title: 'Pay frequency comparison for a $60,000 salary',
        html: `
          <div class="table-wrap"><table>
            <thead><tr><th>Pay schedule</th><th>Checks per year</th><th>Gross per check</th><th>Take-home per check (TX, single)</th></tr></thead>
            <tbody>
              <tr><td>Weekly</td><td class="num">52</td><td class="num">$1,153.85</td><td class="num">$970.35</td></tr>
              <tr><td>Every 2 weeks (biweekly)</td><td class="num">26</td><td class="num">$2,307.69</td><td class="num">$1,940.69</td></tr>
              <tr><td>Twice a month (semimonthly)</td><td class="num">24</td><td class="num">$2,500.00</td><td class="num">$2,102.42</td></tr>
              <tr><td>Monthly</td><td class="num">12</td><td class="num">$5,000.00</td><td class="num">$4,204.83</td></tr>
            </tbody>
          </table></div>
          <p class="note">Gross per check = annual salary ÷ checks per year. Take-home is the Texas single estimate with federal tax and FICA only, spread evenly across checks. The annual take-home is $50,458 in every column.</p>
        `,
      },
      {
        id: 'biweekly-vs-semimonthly',
        title: 'Biweekly vs. semimonthly: which is right for you?',
        html: `
          <p><strong>Biweekly</strong> means every two weeks (26 checks a year, sometimes 27 in a calendar year). <strong>Semimonthly</strong> means twice a month (24 checks a year), usually on the 15th and the last day of the month.</p>
          <ul class="check-list">
            <li><strong>Biweekly:</strong> smaller checks that arrive on the same weekday; two months a year usually have a third paycheck, which is useful for extra savings or debt payments.</li>
            <li><strong>Semimonthly:</strong> larger checks that line up with monthly bills; no three-check months.</li>
            <li><strong>Monthly:</strong> one large check per month; requires careful budgeting for weekly expenses.</li>
            <li><strong>Weekly:</strong> smallest and most frequent checks; sometimes preferred by hourly workers.</li>
          </ul>
        `,
      },
      {
        id: 'gross-to-net-across-schedules',
        title: 'Why the take-home per check is not exactly proportional',
        html: `
          <p>Annual taxes depend on your total annual wages, not on how often you are paid. This calculator divides the annual take-home estimate evenly across checks. Real payroll systems calculate withholding per period and round to the nearest cent, so a biweekly check times 26 may differ from the annual amount by a few cents.</p>
          <p>If you have pre-tax deductions such as a 401(k) or health premiums, some benefits are deducted monthly (24 times) while others are deducted per paycheck. That can make a third paycheck in a biweekly month look larger. For a full estimate with deductions, use the <a href="/">paycheck calculator</a> for your state.</p>
        `,
      },
    ],
    faqs: [
      {
        question: 'How many paychecks are in a year?',
        answer:
          'Weekly pay gives 52 checks (53 in some years, including 2027 if you are paid every Friday), biweekly gives 26 or sometimes 27, semimonthly gives 24 and monthly gives 12.',
      },
      {
        question: 'How much is $60,000 a year biweekly?',
        answer:
          '$60,000 divided by 26 is $2,307.69 gross per biweekly paycheck. A single Texas worker without pre-tax deductions takes home about $1,940.69 per check in 2027.',
      },
      {
        question: 'Is biweekly better than monthly?',
        answer:
          'Neither changes your annual salary. More frequent paychecks make budgeting easier and can coincide with extra-paycheck months; monthly pay gives one larger check. Choose based on how you manage bills and savings.',
      },
      {
        question: 'How do I convert a salary to an hourly rate?',
        answer:
          'Divide the annual salary by 2,080 full-time hours (40 hours × 52 weeks). A $60,000 salary is about $28.85 per hour. This calculator also shows a daily equivalent based on 260 workdays per year.',
      },
    ],
    sources: COMMON_FEDERAL_SOURCES,
    related: [
      { href: '/hourly-to-salary-calculator/', label: 'Hourly to Salary Calculator', badge: 'HOURLY', blurb: 'Convert hourly rates with overtime.' },
      { href: '/guides/how-many-paychecks-in-a-year/', label: 'How Many Paychecks in a Year?', badge: 'GUIDE', blurb: '2027 pay calendar and schedules.' },
      { href: '/', label: 'Texas Paycheck Calculator', badge: 'TX', blurb: 'Add deductions and W-4 to your estimate.' },
    ],
  },
];

TOOLS.push(...EXTRA_TOOLS);

export function getTool(slug: string): ToolPageData | undefined {
  return TOOLS.find((tool) => tool.slug === slug);
}

export const TOOL_BASE_URL = base;
