import type { FaqItem, PageSection, SourceLink } from './types';
import { COMMON_FEDERAL_SOURCES, SOURCES } from './common';

export interface GuideRelatedLink {
  href: string;
  label: string;
  badge: string;
  blurb: string;
}

export interface GuidePageData {
  slug: string;
  path: string;
  title: string;
  description: string;
  h1: string;
  kicker: string;
  heroLead: string;
  quickAnswer: string;
  topic: string;
  sections: PageSection[];
  faqs: FaqItem[];
  sources: SourceLink[];
  related: GuideRelatedLink[];
  published?: string;
}

export const GUIDES: GuidePageData[] = [
  /* ------------------------------------------------------------------ */
  /* 1. Hourly to salary chart                                           */
  /* ------------------------------------------------------------------ */
  {
    slug: 'hourly-to-salary-chart',
    path: '/guides/hourly-to-salary-chart/',
    title: 'Hourly to Salary Chart 2027 – $15 to $60 an Hour by Year',
    description:
      'Hourly to salary chart for 2027: convert $15, $20, $25, $30, $40 or $60 an hour into weekly, biweekly, monthly and yearly pay, with take-home examples.',
    h1: 'Hourly to Salary Chart (2027)',
    kicker: 'Guide / Hourly pay',
    heroLead:
      'How much is $25 an hour a year? Use this 2027 chart to convert common hourly rates into weekly, biweekly, monthly and yearly pay — then see what reaches your bank account after taxes.',
    quickAnswer:
      '<p><strong>At 40 hours a week, $25 an hour is $52,000 a year</strong> ($4,333.33 a month or $2,000 every two weeks). $15 an hour is $31,200, $20 is $41,600, $30 is $62,400 and $40 is $83,200. After taxes, a single Texan earning $25 an hour takes home about <strong>$44,030 a year</strong>.</p>',
    topic: 'hourly to salary chart',
    sections: [
      {
        id: 'hourly-to-salary-chart-2027',
        title: 'Hourly to salary chart for 2027',
        html: `
          <p>All figures below assume a full-time schedule of <strong>40 hours a week for 52 weeks</strong> — 2,080 hours a year — and are gross pay before taxes and deductions.</p>
          <div class="table-wrap"><table>
            <thead><tr><th>Hourly rate</th><th>Per week</th><th>Every 2 weeks</th><th>Per month</th><th>Per year</th></tr></thead>
            <tbody>
              <tr><td>$10.00</td><td class="num">$400</td><td class="num">$800</td><td class="num">$1,733.33</td><td class="num">$20,800</td></tr>
              <tr><td>$12.00</td><td class="num">$480</td><td class="num">$960</td><td class="num">$2,080.00</td><td class="num">$24,960</td></tr>
              <tr><td>$15.00</td><td class="num">$600</td><td class="num">$1,200</td><td class="num">$2,600.00</td><td class="num">$31,200</td></tr>
              <tr><td>$18.00</td><td class="num">$720</td><td class="num">$1,440</td><td class="num">$3,120.00</td><td class="num">$37,440</td></tr>
              <tr><td>$20.00</td><td class="num">$800</td><td class="num">$1,600</td><td class="num">$3,466.67</td><td class="num">$41,600</td></tr>
              <tr><td>$22.00</td><td class="num">$880</td><td class="num">$1,760</td><td class="num">$3,813.33</td><td class="num">$45,760</td></tr>
              <tr><td>$25.00</td><td class="num">$1,000</td><td class="num">$2,000</td><td class="num">$4,333.33</td><td class="num">$52,000</td></tr>
              <tr><td>$28.00</td><td class="num">$1,120</td><td class="num">$2,240</td><td class="num">$4,853.33</td><td class="num">$58,240</td></tr>
              <tr><td>$30.00</td><td class="num">$1,200</td><td class="num">$2,400</td><td class="num">$5,200.00</td><td class="num">$62,400</td></tr>
              <tr><td>$35.00</td><td class="num">$1,400</td><td class="num">$2,800</td><td class="num">$6,066.67</td><td class="num">$72,800</td></tr>
              <tr><td>$40.00</td><td class="num">$1,600</td><td class="num">$3,200</td><td class="num">$6,933.33</td><td class="num">$83,200</td></tr>
              <tr><td>$45.00</td><td class="num">$1,800</td><td class="num">$3,600</td><td class="num">$7,800.00</td><td class="num">$93,600</td></tr>
              <tr><td>$50.00</td><td class="num">$2,000</td><td class="num">$4,000</td><td class="num">$8,666.67</td><td class="num">$104,000</td></tr>
              <tr><td>$60.00</td><td class="num">$2,400</td><td class="num">$4,800</td><td class="num">$10,400.00</td><td class="num">$124,800</td></tr>
            </tbody>
          </table></div>
          <p class="note">Gross pay only, before overtime, taxes, health premiums or 401(k) contributions. Monthly pay is yearly pay divided by 12; biweekly pay is yearly pay divided by 26.</p>
        `,
      },
      {
        id: 'how-to-convert-hourly-to-salary',
        title: 'How to convert an hourly wage to a yearly salary',
        html: `
          <p>The formula is simple: <strong>hourly rate × hours per week × weeks worked per year</strong>. For full-time work that is rate × 40 × 52, or rate × 2,080. If you work 30 hours a week, use 30 instead of 40. If you take two unpaid weeks off, use 50 weeks instead of 52.</p>
          <p>To go the other way — salary to hourly — divide the annual salary by 2,080. A $60,000 salary equals about $28.85 an hour on a full-time schedule. Use our <a href="/hourly-to-salary-calculator/">hourly to salary calculator</a> to add overtime hours, change your weekly hours and see an estimated take-home amount for your state.</p>
          <div class="callout"><div><p><strong>Salaried vs hourly:</strong> An hourly job pays you for the hours you work and usually pays 1.5× after 40 hours in a week. A salaried job pays a fixed amount per year and may be exempt from overtime. Compare the total package, not just the hourly equivalent.</p></div></div>
        `,
      },
      {
        id: 'hourly-pay-after-taxes',
        title: 'Hourly pay after taxes: Texas examples for 2027',
        html: `
          <p>Gross pay is not what reaches your bank account. Here is what a single worker with no pre-tax deductions keeps in <strong>Texas</strong>, which has no state income tax, so only federal income tax and FICA come out:</p>
          <div class="table-wrap"><table>
            <thead><tr><th>Hourly rate</th><th>Gross per year</th><th>Federal tax + FICA</th><th>Take-home per year</th><th>Every 2 weeks</th></tr></thead>
            <tbody>
              <tr><td>$15.00</td><td class="num">$31,200</td><td class="num">$3,882.80</td><td class="num">$27,317.20</td><td class="num">$1,050.66</td></tr>
              <tr><td>$20.00</td><td class="num">$41,600</td><td class="num">$5,926.40</td><td class="num">$35,673.60</td><td class="num">$1,372.06</td></tr>
              <tr><td>$25.00</td><td class="num">$52,000</td><td class="num">$7,970.00</td><td class="num">$44,030.00</td><td class="num">$1,693.46</td></tr>
              <tr><td>$30.00</td><td class="num">$62,400</td><td class="num">$10,013.60</td><td class="num">$52,386.40</td><td class="num">$2,014.86</td></tr>
              <tr><td>$40.00</td><td class="num">$83,200</td><td class="num">$15,558.30</td><td class="num">$67,641.70</td><td class="num">$2,601.60</td></tr>
            </tbody>
          </table></div>
          <p class="note">Single filer, 40 hours a week, 52 weeks, no overtime or deductions, 2027 federal rules. In a state with income tax, take-home pay is lower.</p>
          <p>At lower hourly rates, take-home is a higher share of gross because the federal standard deduction shelters more of the income. At $15 an hour, about 87.6% stays with the worker; at $40 an hour, about 81.3%. You can estimate your own state with the <a href="/">Texas paycheck calculator</a> or any state calculator in the menu.</p>
        `,
      },
      {
        id: 'overtime-part-time',
        title: 'Part-time and overtime pay',
        html: `
          <p>Most hourly workers covered by the FLSA earn <strong>1.5 times their regular rate</strong> for hours over 40 in a workweek. Five overtime hours at $20 an hour add $150 before tax each week ($20 × 1.5 × 5). Our <a href="/hourly-to-salary-calculator/">hourly to salary calculator</a> includes an overtime field, so you can see the annual effect.</p>
          <p>Part-time schedules scale down directly. At 20 hours a week, $20 an hour is $20,800 a year, not $41,600. If your hours change from week to week, average a typical month or use a conservative hours figure for budgeting.</p>
        `,
      },
    ],
    faqs: [
      {
        question: 'How much is $25 an hour per year?',
        answer:
          '$25 an hour at 40 hours a week for 52 weeks is $52,000 a year before taxes, or $4,333.33 a month and $2,000 every two weeks. A single Texan with no deductions takes home about $44,030 after federal income tax, Social Security and Medicare.',
      },
      {
        question: 'How much is $20 an hour per year?',
        answer:
          '$20 an hour full-time is $41,600 a year, or $3,466.67 a month. In Texas, a single worker with no deductions keeps about $35,673.60 a year, or $1,372.06 every two weeks.',
      },
      {
        question: 'How much is $30 an hour per year?',
        answer:
          '$30 an hour at 40 hours a week is $62,400 a year before taxes, or $5,200 a month. A single Texan takes home about $52,386.40 a year, or $2,014.86 every two weeks, with no deductions.',
      },
      {
        question: 'How do I convert salary to an hourly rate?',
        answer:
          'Divide annual salary by 2,080 for a full-time schedule. A $60,000 salary is about $28.85 an hour. If you take unpaid time off, divide by the actual hours you work instead.',
      },
      {
        question: 'Is $20 an hour full-time?',
        answer:
          'Full-time usually means 40 hours a week, but an employer may define it as 30–40 hours. At 40 hours, $20 an hour is $41,600 a year; at 30 hours it is $31,200. Check the employer’s benefits rules, since part-time workers may not qualify.',
      },
    ],
    sources: [...COMMON_FEDERAL_SOURCES, SOURCES.dolOvertime],
    related: [
      { href: '/hourly-to-salary-calculator/', label: 'Hourly to Salary Calculator', badge: 'HOURLY', blurb: 'Add overtime and see estimated take-home pay.' },
      { href: '/pay-raise-calculator/', label: 'Pay Raise Calculator', badge: 'RAISE', blurb: 'See how a raise changes your take-home pay.' },
      { href: '/', label: 'Texas Paycheck Calculator', badge: 'TX', blurb: 'Full 2027 estimate with deductions and W-4 details.' },
    ],
  },

  /* ------------------------------------------------------------------ */
  /* 2. FICA                                                             */
  /* ------------------------------------------------------------------ */
  {
    slug: 'what-is-fica-on-my-paycheck',
    path: '/guides/what-is-fica-on-my-paycheck/',
    title: 'What Is FICA on My Paycheck? 2027 Rates & Examples',
    description:
      'FICA is Social Security and Medicare tax. See the 2027 rates, wage base, maximum Social Security withholding and examples of how much comes out of your paycheck.',
    h1: 'What Is FICA on My Paycheck?',
    kicker: 'Guide / Payroll taxes',
    heroLead:
      'FICA is the line on your pay stub that funds Social Security and Medicare. Here is what it stands for, what it costs in 2027 and why your employer takes it out even in states with no income tax.',
    quickAnswer:
      '<p><strong>FICA stands for the Federal Insurance Contributions Act</strong> — the Social Security and Medicare taxes withheld from your pay. In 2027 the employee rate is <strong>7.65%</strong>: 6.2% for Social Security on wages up to $192,300 and 1.45% for Medicare with no limit. On a $60,000 salary, FICA takes about <strong>$4,590</strong> a year.</p>',
    topic: 'FICA tax',
    sections: [
      {
        id: 'what-does-fica-mean',
        title: 'What does FICA stand for?',
        html: `
          <p>FICA is short for the <strong>Federal Insurance Contributions Act</strong>, the law that authorizes Social Security and Medicare payroll taxes. On a pay stub, “FICA” usually combines two taxes:</p>
          <ul>
            <li><strong>Social Security (OASDI):</strong> 6.2% of wages up to a yearly limit. It funds retirement, survivor and disability benefits.</li>
            <li><strong>Medicare (HI):</strong> 1.45% of all wages, with no yearly limit. It funds hospital insurance for people 65 and older and some younger workers with disabilities.</li>
          </ul>
          <p>Together the employee share is 6.2% + 1.45% = <strong>7.65%</strong>. Your employer must pay a matching 7.65%, but that employer share is not deducted from your pay. FICA is separate from federal income tax, which is based on your W-4 and filing status.</p>
        `,
      },
      {
        id: 'fica-rates-2027',
        title: 'FICA rates and limits for 2027',
        html: `
          <div class="table-wrap"><table>
            <thead><tr><th>Tax</th><th>Employee rate</th><th>Employer rate</th><th>2027 wage limit</th><th>Most you pay</th></tr></thead>
            <tbody>
              <tr><td>Social Security (OASDI)</td><td class="num">6.2%</td><td class="num">6.2%</td><td class="num">$192,300</td><td class="num">$11,922.60</td></tr>
              <tr><td>Medicare (HI)</td><td class="num">1.45%</td><td class="num">1.45%</td><td class="num">No limit</td><td class="num">No cap</td></tr>
              <tr><td>Additional Medicare</td><td class="num">0.9%</td><td class="num">None</td><td class="num">Wages over $200,000</td><td class="num">No cap</td></tr>
            </tbody>
          </table></div>
          <p class="note">The Additional Medicare Tax applies to wages above $200,000 from one employer in 2027, regardless of filing status. The $200,000 threshold is for withholding; the annual return reconciles the tax using $200,000 for single and head of household, $250,000 for married filing jointly and $125,000 for married filing separately.</p>
          <p>Once your year-to-date Social Security wages reach <strong>$192,300</strong>, your employer stops withholding the 6.2% Social Security tax for the rest of the year. Medicare continues on every paycheck, and the extra 0.9% starts once year-to-date Medicare wages pass $200,000 with one employer.</p>
        `,
      },
      {
        id: 'fica-examples',
        title: 'How much FICA comes out of your paycheck?',
        html: `
          <div class="table-wrap"><table>
            <thead><tr><th>Annual wages</th><th>Social Security</th><th>Medicare</th><th>Total FICA</th><th>Share of pay</th></tr></thead>
            <tbody>
              <tr><td>$40,000</td><td class="num">$2,480.00</td><td class="num">$580.00</td><td class="num">$3,060.00</td><td class="num">7.65%</td></tr>
              <tr><td>$60,000</td><td class="num">$3,720.00</td><td class="num">$870.00</td><td class="num">$4,590.00</td><td class="num">7.65%</td></tr>
              <tr><td>$100,000</td><td class="num">$6,200.00</td><td class="num">$1,450.00</td><td class="num">$7,650.00</td><td class="num">7.65%</td></tr>
              <tr><td>$200,000</td><td class="num">$11,922.60</td><td class="num">$2,900.00</td><td class="num">$14,822.60</td><td class="num">7.41%</td></tr>
              <tr><td>$250,000</td><td class="num">$11,922.60</td><td class="num">$3,625.00</td><td class="num">$15,547.60</td><td class="num">6.22%</td></tr>
            </tbody>
          </table></div>
          <p class="note">Employee share only, 2027 rates. The $250,000 example includes $450 of Additional Medicare Tax on wages above $200,000. Your employer pays a matching amount of regular Social Security and Medicare, plus its own FUTA and state unemployment taxes.</p>
          <p>Notice that FICA is a flat percentage on most incomes, not a progressive tax. A worker earning $60,000 and a worker earning $200,000 both pay 7.65% on regular wages; only above the Social Security wage base does the effective FICA rate start to fall.</p>
        `,
      },
      {
        id: 'fica-vs-income-tax',
        title: 'FICA vs federal income tax — and how to lower FICA',
        html: `
          <p>Federal income tax is progressive: your rate depends on taxable income after the standard deduction or itemized deductions. FICA is separate and is not reduced by the standard deduction. A low-income worker may owe no federal income tax and still pay 7.65% FICA.</p>
          <p>Some payroll deductions lower FICA, others do not:</p>
          <ul class="check-list">
            <li><strong>Health, dental and vision premiums through a Section 125 plan:</strong> lower federal income tax and FICA.</li>
            <li><strong>HSA and FSA contributions through payroll:</strong> lower federal income tax and FICA.</li>
            <li><strong>Traditional 401(k) contributions:</strong> lower income tax, but <em>not</em> Social Security or Medicare.</li>
            <li><strong>Roth 401(k) contributions:</strong> lower neither today.</li>
          </ul>
          <p>Self-employed workers pay both halves through self-employment tax: 15.3% on 92.35% of net earnings. Use our <a href="/1099-tax-calculator/">1099 tax calculator</a> to estimate that amount. If your pay stub says “OASDI,” that is the Social Security part of FICA — read our <a href="/guides/what-is-oasdi-on-my-paycheck/">OASDI guide</a>.</p>
        `,
      },
    ],
    faqs: [
      {
        question: 'What is FICA on my paycheck?',
        answer:
          'FICA is the combined Social Security and Medicare tax withheld from your wages under the Federal Insurance Contributions Act. In 2027 employees pay 6.2% Social Security on wages up to $192,300 and 1.45% Medicare on all wages — 7.65% total.',
      },
      {
        question: 'How much FICA is taken out of a $60,000 salary?',
        answer:
          'A $60,000 salary incurs about $4,590 of employee FICA in 2027: $3,720 Social Security (6.2%) and $870 Medicare (1.45%). Your employer pays another $4,590, which does not come out of your pay.',
      },
      {
        question: 'Is FICA the same as federal income tax?',
        answer:
          'No. FICA funds Social Security and Medicare and is mostly a flat 7.65% of wages. Federal income tax is progressive, depends on your W-4 and filing status, and is calculated after the standard or itemized deduction.',
      },
      {
        question: 'Why do I pay FICA in Texas or Florida if there is no state income tax?',
        answer:
          'FICA is a federal payroll tax, not a state income tax. Texas and Florida have no state wage income tax, but Social Security and Medicare still apply everywhere in the United States.',
      },
      {
        question: 'At what salary do you stop paying Social Security tax in 2027?',
        answer:
          'Employee Social Security withholding stops after $192,300 of wages in 2027. The maximum withheld is $11,922.60. Medicare continues with no wage limit, plus 0.9% Additional Medicare above $200,000 from one employer.',
      },
    ],
    sources: [
      ...COMMON_FEDERAL_SOURCES,
      SOURCES.irs15,
      { label: 'IRS Topic No. 751: Social Security and Medicare withholding rates', url: 'https://www.irs.gov/taxtopics/tc751' },
      { label: 'IRS Topic No. 560: Additional Medicare Tax', url: 'https://www.irs.gov/taxtopics/tc560' },
    ],
    related: [
      { href: '/guides/what-is-oasdi-on-my-paycheck/', label: 'What Is OASDI on My Paycheck?', badge: 'GUIDE', blurb: 'The Social Security line on your stub explained.' },
      { href: '/', label: 'Texas Paycheck Calculator', badge: 'TX', blurb: 'See FICA and income tax in one estimate.' },
      { href: '/401k-calculator/', label: '401(k) Calculator', badge: '401(k)', blurb: 'What a deferral does — and does not — reduce.' },
    ],
  },

  /* ------------------------------------------------------------------ */
  /* 3. OASDI                                                            */
  /* ------------------------------------------------------------------ */
  {
    slug: 'what-is-oasdi-on-my-paycheck',
    path: '/guides/what-is-oasdi-on-my-paycheck/',
    title: 'What Is OASDI on My Paycheck? 2027 Social Security Tax Guide',
    description:
      'OASDI on your pay stub is the Social Security tax. Learn what it stands for, the 2027 rate and $192,300 wage base, and why some workers have no OASDI line.',
    h1: 'What Is OASDI on My Paycheck?',
    kicker: 'Guide / Social Security',
    heroLead:
      'If your pay stub shows OASDI and you are not sure what it means: it is the Social Security part of FICA. Here is how it works in 2027 and what it costs at different salaries.',
    quickAnswer:
      '<p><strong>OASDI stands for Old-Age, Survivors, and Disability Insurance</strong> — the official name for Social Security. It is the 6.2% tax withheld from your wages up to <strong>$192,300</strong> in 2027. The maximum an employee pays is <strong>$11,922.60</strong>, and your employer pays a matching amount.</p>',
    topic: 'OASDI tax',
    sections: [
      {
        id: 'what-is-oasdi',
        title: 'What does OASDI mean?',
        html: `
          <p>OASDI is the Social Security program created by the Social Security Act. It pays monthly benefits to retired workers, survivors of deceased workers and people with qualifying disabilities. Payroll systems often label the withholding “OASDI,” “OLD AGE,” “SOC SEC” or “SS” depending on the provider.</p>
          <p>Your 6.2% does not go into a personal account with your name on it. It goes into the Social Security trust funds, which pay current benefits. Your future benefit is based on your covered earnings history and the year you claim, not on the exact dollars withheld.</p>
        `,
      },
      {
        id: 'oasdi-rate-2027',
        title: 'OASDI rate and wage base for 2027',
        html: `
          <div class="table-wrap"><table>
            <thead><tr><th>OASDI detail</th><th>2027 figure</th></tr></thead>
            <tbody>
              <tr><td>Employee rate</td><td class="num">6.2%</td></tr>
              <tr><td>Employer rate</td><td class="num">6.2%</td></tr>
              <tr><td>Wage base (taxable maximum)</td><td class="num">$192,300</td></tr>
              <tr><td>Maximum employee tax</td><td class="num">$11,922.60</td></tr>
              <tr><td>Maximum employer tax</td><td class="num">$11,922.60</td></tr>
            </tbody>
          </table></div>
          <p>Every dollar of Social Security wages up to $192,300 is taxed at 6.2% for the employee. Wages above that amount are not subject to Social Security tax for the rest of the year, although Medicare tax continues. The wage base usually rises each year with the national average wage index.</p>
        `,
      },
      {
        id: 'oasdi-examples',
        title: 'OASDI withholding examples for 2027',
        html: `
          <div class="table-wrap"><table>
            <thead><tr><th>Annual wages</th><th>OASDI withheld</th><th>Effective OASDI rate</th></tr></thead>
            <tbody>
              <tr><td>$40,000</td><td class="num">$2,480.00</td><td class="num">6.20%</td></tr>
              <tr><td>$60,000</td><td class="num">$3,720.00</td><td class="num">6.20%</td></tr>
              <tr><td>$100,000</td><td class="num">$6,200.00</td><td class="num">6.20%</td></tr>
              <tr><td>$150,000</td><td class="num">$9,300.00</td><td class="num">6.20%</td></tr>
              <tr><td>$192,300</td><td class="num">$11,922.60</td><td class="num">6.20%</td></tr>
              <tr><td>$250,000</td><td class="num">$11,922.60</td><td class="num">4.77%</td></tr>
            </tbody>
          </table></div>
          <p class="note">Employee share only. Employer withholding is the same amount. A worker earning $60,000 sees about $143.08 of OASDI withheld each biweekly paycheck until the annual cap is reached.</p>
          <p>Near the wage base, the timing matters. If you earn $250,000 a year, your first several months have 6.2% withheld, then the OASDI line drops to zero for the rest of the year. That is why a high earner’s December paycheck can look larger than January’s.</p>
        `,
      },
      {
        id: 'no-oasdi-on-paycheck',
        title: 'Why is there no OASDI on my paycheck?',
        html: `
          <p>A missing OASDI line does not always mean a payroll error. Common reasons include:</p>
          <ul>
            <li><strong>You passed the wage base.</strong> Once year-to-date Social Security wages reach $192,300, withholding stops for the year and restarts in January.</li>
            <li><strong>You participate in a different retirement system.</strong> Many Texas public school employees pay into the Teacher Retirement System (TRS) instead of Social Security. Some police, firefighter and other public pension plans also do not participate. These workers may see no OASDI but still pay Medicare.</li>
            <li><strong>Student or visa status.</strong> Certain student employment and nonresident visa categories are exempt from Social Security and Medicare tax if the work and status qualify.</li>
            <li><strong>Religious or other statutory exemption.</strong> A small number of employees are legally exempt from Social Security coverage.</li>
          </ul>
          <p>If none of these apply and your OASDI line is missing or the amount looks wrong, compare your year-to-date Social Security wages with your pay stubs and ask payroll. For a full paycheck estimate with OASDI, Medicare and income tax included, use our <a href="/">Texas paycheck calculator</a> or the <a href="/guides/what-is-fica-on-my-paycheck/">FICA guide</a>.</p>
        `,
      },
    ],
    faqs: [
      {
        question: 'What is OASDI on my paycheck?',
        answer:
          'OASDI stands for Old-Age, Survivors, and Disability Insurance. It is the Social Security tax withheld from your wages: 6.2% up to $192,300 in 2027, with a maximum employee tax of $11,922.60. Your employer pays a matching 6.2%.',
      },
      {
        question: 'Is OASDI the same as Social Security?',
        answer:
          'Yes. OASDI is the technical name for the Social Security program; the payroll tax line labeled OASDI is your Social Security withholding. It funds retirement, survivor and disability benefits.',
      },
      {
        question: 'How much OASDI is taken out of a $60,000 salary?',
        answer:
          'About $3,720 a year, or 6.2% of $60,000. If you are paid every two weeks, that is roughly $143.08 per paycheck until you reach $192,300 of cumulative wages.',
      },
      {
        question: 'Why do I not see OASDI on my pay stub?',
        answer:
          'The most common reasons are that you already reached the $192,300 wage base for the year, or that you participate in a retirement system such as Texas TRS instead of Social Security. Some student and visa categories are also exempt.',
      },
      {
        question: 'Does OASDI include Medicare?',
        answer:
          'No. OASDI refers only to Social Security. Medicare is a separate 1.45% hospital insurance tax. On many pay stubs both are grouped under FICA, or listed as OASDI and MED separate lines.',
      },
    ],
    sources: [
      ...COMMON_FEDERAL_SOURCES,
      SOURCES.irs15,
      { label: 'SSA: Contribution and Benefit Base (2027)', url: 'https://www.ssa.gov/oact/cola/cbb.html' },
    ],
    related: [
      { href: '/guides/what-is-fica-on-my-paycheck/', label: 'What Is FICA on My Paycheck?', badge: 'GUIDE', blurb: 'FICA, Social Security and Medicare together.' },
      { href: '/guides/what-is-fit-on-my-paycheck/', label: 'What Is FIT on My Paycheck?', badge: 'GUIDE', blurb: 'The federal income tax line explained.' },
      { href: '/', label: 'Texas Paycheck Calculator', badge: 'TX', blurb: 'Estimate your full take-home pay for 2027.' },
    ],
  },

  /* ------------------------------------------------------------------ */
  /* 4. FIT                                                              */
  /* ------------------------------------------------------------------ */
  {
    slug: 'what-is-fit-on-my-paycheck',
    path: '/guides/what-is-fit-on-my-paycheck/',
    title: 'What Is FIT on My Paycheck? Federal Income Tax Withheld (2027)',
    description:
      'FIT on a pay stub means federal income tax withheld. Learn how it differs from FICA, how your W-4 and filing status set it, and how to change your withholding.',
    h1: 'What Is FIT on My Paycheck?',
    kicker: 'Guide / Income tax',
    heroLead:
      'FIT is the federal income tax your employer withholds from each paycheck. It is not FICA and it is not your final tax bill — learn how it is calculated in 2027 and how to make it match your goals.',
    quickAnswer:
      '<p><strong>FIT stands for federal income tax</strong> — the income tax withheld from each paycheck. For a single worker earning $60,000 in 2027 with no pre-tax deductions, FIT is about <strong>$4,952 a year</strong>, or $190.46 on a biweekly paycheck, using the standard W-4 tables. FICA is separate.</p>',
    topic: 'FIT federal income tax',
    sections: [
      {
        id: 'what-does-fit-mean',
        title: 'What does FIT mean on a pay stub?',
        html: `
          <p>FIT, FITW or FWH means <strong>federal income tax withheld</strong>. It is the pay-as-you-go portion of your federal income tax. Your employer does not pick a random percentage: it uses the filing status, Step 2 checkbox, credits and extra withholding from your <strong>Form W-4</strong>, along with the IRS percentage-method tables in Publication 15-T.</p>
          <p>FIT is only federal income tax. It does not include FICA (Social Security and Medicare), state income tax (often SIT) or local tax. Those are separate withholding lines.</p>
        `,
      },
      {
        id: 'fit-vs-fica-vs-sit',
        title: 'FIT vs FICA vs SIT: what is the difference?',
        html: `
          <div class="table-wrap"><table>
            <thead><tr><th>Pay stub line</th><th>What it is</th><th>2027 rate or rule</th></tr></thead>
            <tbody>
              <tr><td>FIT / FITW</td><td>Federal income tax withheld</td><td>Progressive: 10%–37% brackets, based on your W-4 and pay.</td></tr>
              <tr><td>FICA (OASDI + MED)</td><td>Social Security and Medicare</td><td>6.2% up to $192,300 plus 1.45% Medicare; 0.9% extra above $200,000.</td></tr>
              <tr><td>SIT / SITW</td><td>State income tax withheld</td><td>Varies by state; none in Texas or Florida.</td></tr>
              <tr><td>Local / city</td><td>City, county or school district income tax</td><td>Varies; for example NYC resident tax or Ohio city tax.</td></tr>
            </tbody>
          </table></div>
          <p>FIT is the line you can most directly influence with a W-4. Pre-tax benefits such as a traditional 401(k), health insurance and HSA/FSA also lower FIT, though they do not all lower FICA.</p>
        `,
      },
      {
        id: 'how-fit-is-calculated',
        title: 'How FIT is calculated on a $60,000 salary',
        html: `
          <p>Take a single worker paid $2,307.69 every two weeks with no pre-tax deductions. Payroll annualizes the wages to $60,000, subtracts the $8,600 adjustment built into the 2027 percentage-method tables, and applies the single table:</p>
          <ol class="steps">
            <li><strong>Annual wages:</strong> $60,000.</li>
            <li><strong>Adjusted annual wage:</strong> $60,000 − $8,600 = $51,400.</li>
            <li><strong>Annual FIT:</strong> $1,280 + 12% × ($51,400 − $20,800) = <strong>$4,952</strong>.</li>
            <li><strong>Per paycheck:</strong> $4,952 ÷ 26 = <strong>$190.46</strong>.</li>
          </ol>
          <p class="note">The $8,600 adjustment is part of the IRS withholding formula, not the full standard deduction. On the annual return, the 2027 standard deduction is $16,600 for single filers.</p>
          <p>Credits in W-4 Step 3 reduce FIT dollar for dollar. Checking Step 2 (multiple jobs) switches to a table with less built-in credit and withholds more. Step 4(c) adds a flat extra amount per paycheck.</p>
        `,
      },
      {
        id: 'change-fit-withholding',
        title: 'How to change your FIT withholding',
        html: `
          <p>Give your employer a new <strong>Form W-4</strong>. You do not send it to the IRS. Use the IRS Tax Withholding Estimator to estimate the right entries, then update Step 3 credits, Step 4(b) deductions or Step 4(c) extra withholding.</p>
          <ul class="check-list">
            <li><strong>Getting a big refund every year?</strong> You are likely over-withholding. Lower extra withholding or claim credits you are entitled to.</li>
            <li><strong>Owing tax every April?</strong> Check Step 2 if you have two jobs or a working spouse, or ask for extra withholding in Step 4(c).</li>
            <li><strong>Life changed?</strong> Marriage, divorce, a child, a second job or a big raise are all reasons to review your W-4.</li>
          </ul>
          <p>Use our <a href="/">paycheck calculator</a> to see federal income tax, FICA and take-home pay together, or our <a href="/target-take-home-pay-calculator/">target take-home calculator</a> if you prefer to start from the net amount you need.</p>
        `,
      },
    ],
    faqs: [
      {
        question: 'What is FIT on my paycheck?',
        answer:
          'FIT is federal income tax withheld from your wages. It is based on your Form W-4, filing status and pay, using the IRS 2027 Publication 15-T percentage-method tables. It is separate from FICA and state income tax.',
      },
      {
        question: 'How much FIT is taken out of a $60,000 salary?',
        answer:
          'For a single worker with no pre-tax deductions and a standard 2027 W-4, federal income tax is about $4,952 a year, or $190.46 per biweekly paycheck. A traditional 401(k), health premiums or HSA contributions would lower that amount.',
      },
      {
        question: 'Is FIT the same as FICA?',
        answer:
          'No. FIT is federal income tax based on your W-4 and tax brackets. FICA is Social Security and Medicare tax at 7.65% for most workers. They are calculated separately and appear on separate pay stub lines.',
      },
      {
        question: 'Why is my FIT higher than my tax bracket?',
        answer:
          'Each paycheck is annualized for withholding, and a bonus or overtime can temporarily push withholding higher. The extra withholding usually comes back as a refund if your annual tax is lower. Your W-4 entries also change the result.',
      },
      {
        question: 'Can I stop FIT withholding?',
        answer:
          'You can claim exemption from federal income tax withholding only if you had no federal tax liability last year and expect none this year, and you must tell your employer in writing on Form W-4. FICA and state tax withholding still apply.',
      },
    ],
    sources: [...COMMON_FEDERAL_SOURCES, SOURCES.irs15],
    related: [
      { href: '/', label: 'Texas Paycheck Calculator', badge: 'TX', blurb: 'See FIT, FICA and take-home pay for 2027.' },
      { href: '/bonus-tax-calculator/', label: 'Bonus Tax Calculator', badge: 'BONUS', blurb: 'How the 22% supplemental rate affects a bonus.' },
      { href: '/guides/how-much-tax-is-taken-out-of-my-paycheck/', label: 'How Much Tax Is Taken Out?', badge: 'GUIDE', blurb: 'Effective tax rates at common salaries.' },
    ],
  },

  /* ------------------------------------------------------------------ */
  /* 5. How many paychecks in a year                                     */
  /* ------------------------------------------------------------------ */
  {
    slug: 'how-many-paychecks-in-a-year',
    path: '/guides/how-many-paychecks-in-a-year/',
    title: 'How Many Paychecks in a Year? 2027 Pay Calendar Guide',
    description:
      'How many paychecks you get in 2027: weekly 52 (53 if paid Fridays), biweekly 26 or 27, semimonthly 24 and monthly 12 — with gross and take-home pay per check.',
    h1: 'How Many Paychecks in a Year? (2027 Guide)',
    kicker: 'Guide / Pay schedule',
    heroLead:
      'Your pay schedule decides how often you are paid and how big each paycheck looks. Here is how many paychecks you get in 2027, which months have three paydays, and how the schedule changes each check.',
    quickAnswer:
      '<p><strong>Weekly pay gives 52 paychecks a year — 53 in 2027 if you are paid every Friday.</strong> Biweekly pay usually gives 26 (sometimes 27), semimonthly gives 24 and monthly gives 12. Your annual salary is the same, but more frequent pay means smaller checks: $60,000 is $1,153.85 weekly or $2,307.69 every two weeks in gross pay.</p>',
    topic: 'paychecks per year',
    sections: [
      {
        id: 'paychecks-per-year-table',
        title: 'How many paychecks do you get in a year?',
        html: `
          <div class="table-wrap"><table>
            <thead><tr><th>Pay schedule</th><th>Paychecks per year</th><th>Gross per check on $60,000</th><th>Take-home per check (TX, single)</th></tr></thead>
            <tbody>
              <tr><td>Weekly</td><td class="num">52 (53 in some years)</td><td class="num">$1,153.85</td><td class="num">$970.35</td></tr>
              <tr><td>Every two weeks (biweekly)</td><td class="num">26 (sometimes 27)</td><td class="num">$2,307.69</td><td class="num">$1,940.69</td></tr>
              <tr><td>Twice a month (semimonthly)</td><td class="num">24</td><td class="num">$2,500.00</td><td class="num">$2,102.42</td></tr>
              <tr><td>Monthly</td><td class="num">12</td><td class="num">$5,000.00</td><td class="num">$4,204.83</td></tr>
            </tbody>
          </table></div>
          <p class="note">Gross pay is annual salary divided by paychecks per year. Take-home is the federal-only Texas estimate for a single filer with no pre-tax deductions, spread evenly across checks (annual take-home $50,458).</p>
        `,
      },
      {
        id: '2027-pay-calendar',
        title: '2027 calendar: 53 Fridays and 27 biweekly checks',
        html: `
          <p>2027 starts on a Friday and ends on a Friday, so there are <strong>53 Fridays</strong> in the year. If you are paid every Friday, that usually means 53 weekly paychecks instead of 52. Most years have 52 Fridays; a year has 53 when it starts on a Friday or is a leap year starting on Thursday or Friday.</p>
          <p>Biweekly pay is different because it runs on a 14-day cycle that is not tied to the calendar. A biweekly schedule gives <strong>26 paychecks</strong> in most years and <strong>27</strong> in years when the extra day falls on a payday. Whether 2027 has 26 or 27 biweekly checks depends on your employer's first payday of the year.</p>
          <p>Semimonthly pay — usually the 15th and the last day of the month — always gives 24 checks. Monthly pay always gives 12. When a biweekly worker gets a 27th check, it feels like a bonus check, but the annual salary is unchanged: each check is simply a little smaller than it would be on a semimonthly schedule.</p>
        `,
      },
      {
        id: 'biweekly-vs-semimonthly',
        title: 'Biweekly vs semimonthly: which pays more per check?',
        html: `
          <p>Biweekly and semimonthly are easy to confuse. Biweekly means every two weeks (26 checks a year); semimonthly means twice a month (24 checks a year). On a $60,000 salary, the biweekly gross check is $2,307.69, while the semimonthly check is $2,500.00 — larger because it is paid two fewer times a year.</p>
          <p>Biweekly pay has two months in most years with three paydays. Budgeting for 24 checks and treating the extra two as savings or debt payments is a common strategy. Semimonthly pay has no extra-paycheck months and matches monthly bills more predictably.</p>
        `,
      },
    ],
    faqs: [
      {
        question: 'How many paychecks are there in 2027?',
        answer:
          'It depends on the schedule: weekly pay gives 52 (or 53 if paid every Friday in 2027), biweekly gives 26 or 27, semimonthly gives 24 and monthly gives 12. Your annual salary stays the same regardless of the schedule.',
      },
      {
        question: 'Does biweekly mean 26 or 27 paychecks?',
        answer:
          'Usually 26. In some years a 14-day pay cycle lines up with 27 paydays. Check your employer’s 2027 pay calendar or your offer letter to see if there is an extra check.',
      },
      {
        question: 'Is biweekly better than semimonthly?',
        answer:
          'Neither changes your annual pay. Biweekly gives smaller, more frequent checks and two “extra” checks in most years; semimonthly gives 24 larger checks that line up with monthly bills. Choose based on budgeting preference, not total pay.',
      },
      {
        question: 'How much is $60,000 a year per paycheck?',
        answer:
          'Before taxes: $1,153.85 weekly, $2,307.69 every two weeks, $2,500 semimonthly or $5,000 monthly. After federal tax and FICA in Texas, a single worker takes home about $970.35, $1,940.69, $2,102.42 or $4,204.83 respectively.',
      },
      {
        question: 'Why does my third paycheck in a month look different?',
        answer:
          'In a biweekly three-paycheck month, each check is calculated the same way, but if your benefits are monthly they may only be deducted from two of the three checks. A third check can therefore have less deducted and a slightly higher net.',
      },
    ],
    sources: COMMON_FEDERAL_SOURCES,
    related: [
      { href: '/', label: 'Texas Paycheck Calculator', badge: 'TX', blurb: 'Switch pay schedules and see each check update.' },
      { href: '/hourly-to-salary-calculator/', label: 'Hourly to Salary Calculator', badge: 'HOURLY', blurb: 'Weekly, biweekly, monthly and annual pay.' },
      { href: '/guides/how-much-tax-is-taken-out-of-my-paycheck/', label: 'How Much Tax Is Taken Out?', badge: 'GUIDE', blurb: 'See effective tax rates at common salaries.' },
    ],
  },

  /* ------------------------------------------------------------------ */
  /* 6. How much tax is taken out                                        */
  /* ------------------------------------------------------------------ */
  {
    slug: 'how-much-tax-is-taken-out-of-my-paycheck',
    path: '/guides/how-much-tax-is-taken-out-of-my-paycheck/',
    title: 'How Much Tax Is Taken Out of My Paycheck? 2027 Rates by Salary',
    description:
      'See how much tax is taken out of a paycheck in 2027. Compare effective tax rates at $40,000 to $100,000 in Texas and see how state and local taxes change take-home pay.',
    h1: 'How Much Tax Is Taken Out of My Paycheck?',
    kicker: 'Guide / Tax rates',
    heroLead:
      'The percentage taken out of your paycheck depends on your salary, state, filing status and benefits. Here is what a typical worker can expect in 2027, with clear examples.',
    quickAnswer:
      '<p><strong>A single Texas worker earning $60,000 has about 15.9% of gross pay withheld in 2027</strong> — roughly $9,542 — leaving $50,458 a year. That is federal income tax ($4,952) plus Social Security and Medicare ($4,590); Texas has no state income tax. In New York City, the same salary has about 23.9% withheld and leaves $45,674.</p>',
    topic: 'paycheck taxes',
    sections: [
      {
        id: 'three-layers-of-withholding',
        title: 'The three layers of paycheck withholding',
        html: `
          <div class="check-grid">
            <div class="check-card"><strong>Federal income tax</strong>Progressive 10%–37% brackets. Your employer withholds based on your W-4 and the 2027 IRS Publication 15-T tables. This is usually the largest piece at middle incomes.</div>
            <div class="check-card"><strong>FICA</strong>Social Security 6.2% up to $192,300 plus Medicare 1.45% on all wages (and 0.9% above $200,000). Most workers pay 7.65%.</div>
            <div class="check-card"><strong>State and local tax</strong>Zero in Texas and Florida; 4.95% flat in Illinois; graduated in New York, Ohio, Michigan, Colorado and Oregon; city tax may be added.</div>
            <div class="check-card"><strong>Your deductions</strong>Health premiums, HSA/FSA and traditional 401(k) reduce taxable wages before withholding. Post-tax items such as Roth 401(k) do not.</div>
          </div>
        `,
      },
      {
        id: 'effective-tax-rate-by-salary',
        title: 'Effective tax rate by salary in Texas (2027)',
        html: `
          <div class="table-wrap"><table>
            <thead><tr><th>Salary</th><th>Federal income tax</th><th>Social Security + Medicare</th><th>Total tax</th><th>Effective rate</th><th>Take-home per year</th></tr></thead>
            <tbody>
              <tr><td>$40,000</td><td class="num">$2,552.00</td><td class="num">$3,060.00</td><td class="num">$5,612.00</td><td class="num">14.0%</td><td class="num">$34,388.00</td></tr>
              <tr><td>$60,000</td><td class="num">$4,952.00</td><td class="num">$4,590.00</td><td class="num">$9,542.00</td><td class="num">15.9%</td><td class="num">$50,458.00</td></tr>
              <tr><td>$75,000</td><td class="num">$7,389.50</td><td class="num">$5,737.50</td><td class="num">$13,127.00</td><td class="num">17.5%</td><td class="num">$61,873.00</td></tr>
              <tr><td>$100,000</td><td class="num">$12,889.50</td><td class="num">$7,650.00</td><td class="num">$20,539.50</td><td class="num">20.5%</td><td class="num">$79,460.50</td></tr>
            </tbody>
          </table></div>
          <p class="note">Single filer, no pre-tax deductions, Texas (no state income tax), 2027 rules. Effective rate = total tax ÷ gross salary. Your marginal bracket is higher than your effective rate.</p>
          <p>The effective rate rises with income because each additional dollar is taxed at a higher federal rate and because the Social Security tax takes a flat share until the wage base. It is not because the higher rate applies to all your income.</p>
        `,
      },
      {
        id: 'state-taxes-at-60k',
        title: 'How state and local taxes change the picture at $60,000',
        html: `
          <div class="table-wrap"><table>
            <thead><tr><th>State (single, 2027)</th><th>State &amp; local tax</th><th>Total taxes</th><th>Effective rate</th><th>Take-home per year</th></tr></thead>
            <tbody>
              <tr><td>Texas or Florida</td><td class="num">$0.00</td><td class="num">$9,542.00</td><td class="num">15.9%</td><td class="num">$50,458.00</td></tr>
              <tr><td>Ohio (state only)</td><td class="num">$1,412.47</td><td class="num">$10,954.47</td><td class="num">18.3%</td><td class="num">$49,045.53</td></tr>
              <tr><td>Michigan (state only)</td><td class="num">$2,290.75</td><td class="num">$11,832.75</td><td class="num">19.7%</td><td class="num">$48,167.25</td></tr>
              <tr><td>Colorado (incl. FAMLI)</td><td class="num">$2,422.00</td><td class="num">$11,964.00</td><td class="num">19.9%</td><td class="num">$48,036.00</td></tr>
              <tr><td>Illinois</td><td class="num">$2,820.26</td><td class="num">$12,362.26</td><td class="num">20.6%</td><td class="num">$47,637.74</td></tr>
              <tr><td>Oregon (statewide)</td><td class="num">$4,373.20</td><td class="num">$13,915.20</td><td class="num">23.2%</td><td class="num">$46,084.80</td></tr>
              <tr><td>New York City</td><td class="num">$4,784.09</td><td class="num">$14,326.09</td><td class="num">23.9%</td><td class="num">$45,673.91</td></tr>
            </tbody>
          </table></div>
          <p class="note">State &amp; local column includes state income tax and state payroll programs (Colorado FAMLI, Oregon Paid Leave and transit tax, NY PFL and disability). Ohio and Michigan exclude city and school district taxes; NYC assumes NYC residency.</p>
        `,
      },
      {
        id: 'lower-withholding',
        title: 'How to change how much tax is taken out',
        html: `
          <p>You cannot change FICA, but you can influence income tax withholding and taxable wages:</p>
          <ul class="check-list">
            <li><strong>Pre-tax benefits:</strong> traditional 401(k), Section 125 health premiums and HSA/FSA reduce income tax; health and HSA/FSA also reduce FICA.</li>
            <li><strong>Form W-4:</strong> Step 3 credits lower withholding; Step 4(c) adds extra; Step 2 increases withholding for two jobs or dual incomes.</li>
            <li><strong>Check your refund pattern:</strong> a large refund means too much was withheld during the year. Adjust rather than waiting for April.</li>
          </ul>
          <p>Use our state calculators for your exact state and read <a href="/guides/what-is-fit-on-my-paycheck/">What Is FIT on My Paycheck?</a> for the federal line. Your annual return remains the final calculation.</p>
        `,
      },
    ],
    faqs: [
      {
        question: 'How much tax is taken out of a $60,000 paycheck?',
        answer:
          'For a single worker with no pre-tax deductions in Texas in 2027, about $9,542 a year (15.9%): $4,952 federal income tax and $4,590 FICA. Texas has no state income tax. In New York City, total withholding is about $14,326 (23.9%) because of state, city and leave deductions.',
      },
      {
        question: 'What percentage of my paycheck goes to taxes?',
        answer:
          'For a single worker in Texas with no deductions, about 14.0% at $40,000, 15.9% at $60,000, 17.5% at $75,000 and 20.5% at $100,000. State and local taxes can add several percentage points.',
      },
      {
        question: 'Why is my effective tax rate lower than my tax bracket?',
        answer:
          'Tax brackets are marginal: only income above each threshold is taxed at the higher rate. The standard deduction also shelters income. Your effective rate is total tax divided by gross pay, so it is lower than your top bracket.',
      },
      {
        question: 'Do 401(k) contributions reduce taxes on my paycheck?',
        answer:
          'Traditional 401(k) contributions reduce federal and most state income tax withholding, but not Social Security or Medicare. Health premiums and HSA/FSA contributions through payroll reduce both income tax and FICA.',
      },
      {
        question: 'Why did my paycheck tax change during the year?',
        answer:
          'Common reasons are a raise, a bonus, a change in W-4 entries, reaching the Social Security wage base, changing benefit elections or moving to a different state or city. Check your year-to-date totals and each withholding line.',
      },
    ],
    sources: [...COMMON_FEDERAL_SOURCES, SOURCES.irs15],
    related: [
      { href: '/', label: 'Texas Paycheck Calculator', badge: 'TX', blurb: 'See your own tax breakdown for 2027.' },
      { href: '/guides/what-is-fica-on-my-paycheck/', label: 'What Is FICA on My Paycheck?', badge: 'GUIDE', blurb: 'Social Security and Medicare explained.' },
      { href: '/compare-paycheck-offers/', label: 'Compare Paycheck Offers', badge: 'COMPARE', blurb: 'Taxes on two salaries or states side by side.' },
    ],
  },

  /* ------------------------------------------------------------------ */
  /* 7. YTD                                                              */
  /* ------------------------------------------------------------------ */
  {
    slug: 'what-does-ytd-mean-on-a-paycheck',
    path: '/guides/what-does-ytd-mean-on-a-paycheck/',
    title: 'What Does YTD Mean on a Paycheck? Year-to-Date Pay Stub Guide',
    description:
      'YTD means year to date. Learn what YTD gross, YTD net and YTD taxes mean on your pay stub, why they matter for 401(k) and Social Security limits, and how to spot errors.',
    h1: 'What Does YTD Mean on a Paycheck?',
    kicker: 'Guide / Pay stubs',
    heroLead:
      'YTD shows how much you have earned and paid so far this year. Here is how to read the year-to-date columns on your pay stub and why they are worth checking every few months.',
    quickAnswer:
      '<p><strong>YTD means “year to date”</strong> — the total from January 1 through your current payday. On a pay stub, YTD gross pay, YTD federal tax, YTD Social Security and YTD 401(k) show how close you are to annual limits and whether your withholding is on track. YTD resets to zero on January 1.</p>',
    topic: 'YTD pay stub',
    sections: [
      {
        id: 'what-is-ytd',
        title: 'What does YTD mean on a pay stub?',
        html: `
          <p>Pay stubs usually show two sets of numbers: <strong>current period</strong> and <strong>year to date (YTD)</strong>. The current column covers just the paycheck you are looking at. The YTD column adds every paycheck from January 1 through today.</p>
          <p>If you are paid every two weeks and have received 13 checks by early July, your YTD gross is 13 × your gross per check (plus any bonuses or overtime). Your YTD federal income tax is the sum of the FIT withheld on all 13 checks.</p>
          <div class="table-wrap"><table>
            <thead><tr><th>Pay stub line</th><th>What YTD means</th></tr></thead>
            <tbody>
              <tr><td>YTD gross pay</td><td>Total wages before taxes and deductions since January 1.</td></tr>
              <tr><td>YTD federal tax (FIT)</td><td>Total federal income tax withheld this year.</td></tr>
              <tr><td>YTD Social Security / Medicare</td><td>Total FICA withheld; watch the $192,300 Social Security cap in 2027.</td></tr>
              <tr><td>YTD 401(k)</td><td>Your contributions so far; compare with the $25,500 employee limit.</td></tr>
              <tr><td>YTD net pay</td><td>Total take-home pay deposited so far this year.</td></tr>
            </tbody>
          </table></div>
        `,
      },
      {
        id: 'why-ytd-matters',
        title: 'Why YTD figures matter',
        html: `
          <ul class="check-list">
            <li><strong>Social Security cap:</strong> Once YTD Social Security wages pass $192,300 in 2027, the 6.2% tax stops for the rest of the year and your paycheck gets slightly larger.</li>
            <li><strong>401(k) limit:</strong> If you contribute aggressively, YTD 401(k) shows when you approach $25,500 and your deferrals will stop for the year.</li>
            <li><strong>Tax check-up:</strong> Compare YTD federal tax with your expected annual tax. If you are far behind, increase W-4 Step 4(c); if far ahead, reduce withholding.</li>
            <li><strong>Raise and bonus verification:</strong> YTD gross should rise by the expected amount after a raise. A missing increase is easier to catch early.</li>
            <li><strong>W-2 accuracy:</strong> Your final December YTD figures become the numbers on your W-2. Checking them early avoids a January surprise.</li>
          </ul>
        `,
      },
      {
        id: 'ytd-errors',
        title: 'Checking your YTD numbers for mistakes',
        html: `
          <p>At least once a quarter, open your pay stub and check that YTD gross equals the sum of your paychecks, that your YTD retirement contributions match your own records, and that your filing status and W-4 entries are still correct. If you changed address, married, had a child or started a second job, YTD state and local tax lines deserve extra attention.</p>
          <p>If something looks off, ask payroll in writing and include the pay date and the line that differs. Common causes are timing (a deduction taken monthly), a mid-year raise entered late, or an old W-4. Use our <a href="/">paycheck calculator</a> to compare expected federal tax and FICA with your stub.</p>
        `,
      },
    ],
    faqs: [
      {
        question: 'What does YTD stand for on a pay stub?',
        answer:
          'YTD stands for year to date: the total from January 1 through the current payday. YTD gross is total wages before deductions, YTD tax is total withholding, and YTD net is total take-home pay.',
      },
      {
        question: 'When does YTD reset?',
        answer:
          'YTD resets on January 1 for the new calendar year. Your first paycheck of the new year starts YTD figures from zero, even if your pay period spans late December and early January (payroll assigns it by pay date).',
      },
      {
        question: 'What is the difference between YTD gross and YTD net?',
        answer:
          'YTD gross is everything you earned before taxes and deductions. YTD net is what was actually deposited after federal and state tax, FICA, health premiums, 401(k) and other deductions. The difference is your total YTD deductions.',
      },
      {
        question: 'Why is my YTD Social Security tax different from 6.2% of YTD gross?',
        answer:
          'Some pay types may not be Social Security wages, or you may have passed the $192,300 wage base for 2027. Pre-tax health and HSA/FSA deductions also lower Social Security wages. If none of these apply, ask payroll to review the line.',
      },
      {
        question: 'Should I keep old pay stubs?',
        answer:
          'Yes. Keep them at least until you receive your W-2 and confirm the totals. Pay stubs help resolve withholding errors, verify 401(k) contributions and support tax filings. Store them securely because they contain personal information.',
      },
    ],
    sources: COMMON_FEDERAL_SOURCES,
    related: [
      { href: '/', label: 'Texas Paycheck Calculator', badge: 'TX', blurb: 'Compare expected withholding with your stub.' },
      { href: '/guides/how-many-paychecks-in-a-year/', label: 'How Many Paychecks in a Year?', badge: 'GUIDE', blurb: 'Pay schedules and per-check amounts for 2027.' },
      { href: '/401k-calculator/', label: '401(k) Calculator', badge: '401(k)', blurb: 'Check YTD contributions against the 2027 limit.' },
    ],
  },

  /* ------------------------------------------------------------------ */
  /* 8. Texas vs Florida vs NYC                                          */
  /* ------------------------------------------------------------------ */
  {
    slug: 'texas-vs-florida-vs-nyc-paycheck-comparison',
    path: '/guides/texas-vs-florida-vs-nyc-paycheck-comparison/',
    title: 'Texas vs Florida vs NYC Paycheck Comparison 2027 – Same Salary, Different Net',
    description:
      'Compare the same salary in Texas, Florida and New York City for 2027. See take-home pay, state and city taxes, and the NYC salary needed to match Texas take-home pay.',
    h1: 'Texas vs Florida vs NYC: Paycheck Comparison (2027)',
    kicker: 'Guide / State comparison',
    heroLead:
      'The same salary does not produce the same paycheck in Texas, Florida and New York City. See the 2027 side-by-side numbers, the taxes behind the gap and how much more you would need to earn in NYC to break even.',
    quickAnswer:
      '<p><strong>Texas and Florida have no state wage income tax, so a $60,000 salary leaves a single worker about $50,458 in both states.</strong> The same salary in New York City leaves about <strong>$45,674</strong> after New York State tax, NYC resident tax, Paid Family Leave and disability — about $4,784 less. To match the $60,000 Texas take-home, an NYC worker would need roughly $66,800.</p>',
    topic: 'Texas vs Florida vs NYC',
    sections: [
      {
        id: 'three-paycheck-systems',
        title: 'Three paycheck systems compared',
        html: `
          <div class="check-grid">
            <div class="check-card"><strong>Texas</strong>No state personal income tax and no local wage tax. Federal income tax and FICA (7.65%) only. Property and sales taxes apply but are not withheld from pay.</div>
            <div class="check-card"><strong>Florida</strong>No state personal income tax, no local wage income tax and no state withholding form. Federal income tax and FICA only — the same paycheck math as Texas.</div>
            <div class="check-card"><strong>New York City</strong>Federal tax and FICA plus New York State income tax (3.8%–10.9% across brackets) and NYC resident tax (3.078%–3.876%). NY Paid Family Leave (0.452%) and disability (up to $0.60/week) also come out.</div>
            <div class="check-card"><strong>Commuters</strong>If you live outside the five boroughs and work in Manhattan, you pay New York State tax but not the NYC resident tax. That keeps about $1,891 more at $60,000.</div>
          </div>
        `,
      },
      {
        id: 'take-home-comparison-table',
        title: 'Same salary, different take-home in 2027',
        html: `
          <div class="table-wrap"><table>
            <thead><tr><th>Salary (single, no deductions)</th><th>Texas or Florida take-home</th><th>New York City take-home</th><th>NYC taxes &amp; leave</th><th>NYC shortfall vs Texas</th></tr></thead>
            <tbody>
              <tr><td>$40,000</td><td class="num">$34,388.00</td><td class="num">$31,519.25</td><td class="num">$2,868.75</td><td class="num">−$2,868.75</td></tr>
              <tr><td>$60,000</td><td class="num">$50,458.00</td><td class="num">$45,673.91</td><td class="num">$4,784.09</td><td class="num">−$4,784.09</td></tr>
              <tr><td>$75,000</td><td class="num">$61,873.00</td><td class="num">$55,644.71</td><td class="num">$6,228.29</td><td class="num">−$6,228.29</td></tr>
              <tr><td>$100,000</td><td class="num">$79,460.50</td><td class="num">$70,768.65</td><td class="num">$8,691.85</td><td class="num">−$8,691.85</td></tr>
            </tbody>
          </table></div>
          <p class="note">Biweekly pay, single filer, no pre-tax deductions, 2027 rules. NYC column includes New York State tax, NYC resident tax, Paid Family Leave and disability. Federal income tax and FICA are the same in all three places.</p>
          <p>The gap grows faster than the salary because New York State tax rises in brackets and the city adds its own tax on the same income. At $100,000, the New York layers cost about $8,692 a year, or roughly $334 per biweekly paycheck.</p>
        `,
      },
      {
        id: 'nyc-salary-to-match-texas',
        title: 'How much salary does NYC need to match Texas take-home?',
        html: `
          <div class="table-wrap"><table>
            <thead><tr><th>Texas or Florida gross salary</th><th>Texas/FL take-home</th><th>NYC gross salary for similar take-home</th><th>Extra gross needed</th></tr></thead>
            <tbody>
              <tr><td>$60,000</td><td class="num">$50,458</td><td class="num">≈ $66,800</td><td class="num">+$6,800 (11%)</td></tr>
              <tr><td>$100,000</td><td class="num">$79,460.50</td><td class="num">≈ $114,400</td><td class="num">+$14,400 (14%)</td></tr>
            </tbody>
          </table></div>
          <p class="note">Estimated with our target take-home calculator: single filer, biweekly, no pre-tax deductions, NYC resident. Rounded up to the next $100 of salary.</p>
          <p>That extra salary is what you would need just to keep the same after-tax income. Housing, commuting, sales tax and the general cost of living in New York City often need additional salary on top. Our <a href="/compare-paycheck-offers/">offer comparison tool</a> can compare any two offers directly.</p>
        `,
      },
      {
        id: 'beyond-income-tax',
        title: 'Beyond income tax: what else changes the math',
        html: `
          <p>Income tax is only one part of the decision. Texas and Florida rely more on property and sales taxes, while New York has its own mix of income, property and sales taxes. Rent, car insurance, utilities, commute costs and salaries vary by city as well.</p>
          <p><strong>Remote work matters.</strong> If you live in Texas and work remotely for a New York employer, New York may still try to tax your wages under its convenience rule, while your home state may also claim tax. Confirm your work location and withholding state with payroll before accepting a cross-state remote offer.</p>
          <p>If you are deciding between offers, compare the full budget, not only the take-home number. Use the <a href="/">Texas calculator</a>, <a href="/florida-paycheck-calculator/">Florida calculator</a> and <a href="/nyc-paycheck-calculator/">NYC calculator</a> with your real deductions for a closer view.</p>
        `,
      },
    ],
    faqs: [
      {
        question: 'Is Texas or Florida better for taxes?',
        answer:
          'Neither state taxes wages. Both have no personal income tax and no local wage income tax, so a paycheck in Texas and Florida is the same before any state-specific deductions. Property taxes, sales taxes and insurance costs differ and can matter more than paycheck tax.',
      },
      {
        question: 'How much less take-home pay is NYC than Texas on $60,000?',
        answer:
          'About $4,784 less for a single worker with no pre-tax deductions in 2027: $45,673.91 in NYC versus $50,458 in Texas. New York State tax, NYC resident tax, Paid Family Leave and disability cause the gap.',
      },
      {
        question: 'How much salary do I need in NYC to match $60,000 in Texas?',
        answer:
          'Roughly $66,800 a year for a single NYC resident with no deductions, about 11% more than $60,000. For a $100,000 Texas salary, the equivalent NYC gross is about $114,400.',
      },
      {
        question: 'Do commuters pay New York City income tax?',
        answer:
          'No. People who live outside the five boroughs and commute into Manhattan pay New York State income tax but not the New York City resident tax. At $60,000, skipping the city tax keeps about $1,891 more than an NYC resident.',
      },
      {
        question: 'Does Florida have a state income tax in 2027?',
        answer:
          'No. Florida has no personal income tax on wages, and no Florida city or county levies a wage income tax. Federal income tax and FICA still apply.',
      },
    ],
    sources: [...COMMON_FEDERAL_SOURCES, SOURCES.irs15],
    related: [
      { href: '/', label: 'Texas Paycheck Calculator', badge: 'TX', blurb: 'No state tax: see your 2027 take-home.' },
      { href: '/florida-paycheck-calculator/', label: 'Florida Paycheck Calculator', badge: 'FL', blurb: 'The same federal-only math for Florida.' },
      { href: '/nyc-paycheck-calculator/', label: 'NYC Paycheck Calculator', badge: 'NYC', blurb: 'State, city, PFL and disability together.' },
    ],
  },
  {
    slug: 'w2-vs-1099-taxes',
    path: '/guides/w2-vs-1099-taxes/',
    title: 'W-2 vs 1099: Tax Differences, Costs and Take-Home Pay (2027)',
    description:
      'W-2 employee or 1099 independent contractor? Compare 2027 withholding, self-employment tax, benefits, deductions and how much gross pay you need.',
    h1: 'W-2 vs 1099: What’s the Difference?',
    kicker: 'Guide / Worker status',
    heroLead:
      'A W-2 job and a 1099 contract can look similar on the surface, but the tax math, withholding and benefits are very different. Here is how each works in 2027.',
    quickAnswer:
      '<p><strong>With a W-2, your employer withholds income tax and half of FICA and may offer benefits, overtime protections and unemployment coverage.</strong> With a 1099, you are self-employed: nobody withholds, you pay self-employment tax of 15.3% on 92.35% of net profit, and you usually pay estimated taxes quarterly. As a rough rule, a 1099 rate needs to be about 15–25% higher than an equivalent W-2 salary to cover the extra payroll tax, lost benefits and unpaid time off.</p>',
    topic: 'W-2 vs 1099',
    sections: [
      {
        id: 'w2-vs-1099-tax-table',
        title: 'W-2 vs 1099 at a glance',
        html: `
          <div class="table-wrap"><table>
            <thead><tr><th>Feature</th><th>W-2 employee</th><th>1099 independent contractor</th></tr></thead>
            <tbody>
              <tr><td>Who withholds tax</td><td>Employer withholds federal and state tax</td><td>Nobody withholds; you pay quarterly estimates</td></tr>
              <tr><td>Social Security and Medicare</td><td>Employee pays 7.65%; employer pays another 7.65%</td><td>You pay both halves: 15.3% on 92.35% of net profit</td></tr>
              <tr><td>Business expenses</td><td>Generally not deductible on your personal return</td><td>Ordinary and necessary business expenses reduce net profit</td></tr>
              <tr><td>Benefits</td><td>Employer may offer health insurance, 401(k) match, paid leave</td><td>You arrange and pay for your own benefits</td></tr>
              <tr><td>Overtime and unemployment</td><td>FLSA overtime and unemployment insurance generally apply</td><td>Generally not covered; you are running a business</td></tr>
            </tbody>
          </table></div>
          <p class="note">Worker classification is based on the actual working relationship, not just the form the employer chooses. Misclassification can create tax and wage liabilities for the employer.</p>
        `,
      },
      {
        id: 'w2-vs-1099-cost-example',
        title: 'What a $60,000 salary vs. $60,000 1099 pays',
        html: `
          <p>Take the same $60,000 gross for a single worker in Texas. A W-2 employee pays $4,590 of FICA (7.65%) and the employer pays another $4,590. A 1099 worker with $60,000 of net profit pays $8,477.73 of self-employment tax (15.3% × 92.35% × $60,000), though half ($4,238.87) is deductible against federal income tax.</p>
          <p>The 1099 worker also gets no employer 401(k) match, no paid health premium contribution and no paid vacation. On the other hand, a 1099 contract can deduct home office, equipment, mileage and other ordinary business costs, and may qualify for the 20% qualified business income deduction if other rules are met.</p>
          <div class="callout"><div><p><strong>Converting salary to a contractor rate:</strong> start with your required annual take-home, add taxes (including the extra 7.65% employer half), add health insurance and retirement contributions, add unpaid time off, then divide by realistic billable hours — often 1,400–1,600 rather than 2,080 — to get an hourly rate.</p></div></div>
          <p>Estimate your 1099 taxes with our <a href="/1099-tax-calculator/">1099 tax calculator</a> or compare a W-2 paycheck with the <a href="/">Texas paycheck calculator</a>.</p>
        `,
      },
      {
        id: 'w2-vs-1099-tips',
        title: 'Practical rules for W-2 and 1099 workers',
        html: `
          <ul class="check-list">
            <li><strong>1099 workers must set aside taxes:</strong> a common target is 25–35% of every payment, depending on state and income. If you expect to owe $1,000 or more, the IRS generally requires quarterly estimated payments (April 15, June 15, September 15 and January 15).</li>
            <li><strong>Check your classification:</strong> if an employer controls your hours, schedule, tools and how you work, you may legally be an employee. The IRS and state labor agencies have tests; you can file Form SS-8 for a determination.</li>
            <li><strong>Keep business records:</strong> a separate bank account and a simple ledger make expenses, quarterly estimates and tax filing much easier.</li>
            <li><strong>W-2 workers should review withholding:</strong> a second job or a spouse’s income can cause under-withholding. Use Form W-4 Step 2 or Step 4(c) to adjust.</li>
          </ul>
        `,
      },
    ],
    faqs: [
      {
        question: 'Is 1099 better than W-2 for taxes?',
        answer:
          'Not automatically. A 1099 lets you deduct business expenses and contributes to retirement through a SEP or Solo 401(k), but you pay the full 15.3% self-employment tax, lose employer benefits and must handle quarterly taxes yourself. Compare total compensation, not just the gross rate.',
      },
      {
        question: 'How much more should a 1099 rate be than a W-2 salary?',
        answer:
          'A common starting point is 15–25% higher to cover the extra employer half of FICA, benefits, unpaid time off and administration. The exact number depends on health insurance, retirement match, paid leave and deductions you can claim.',
      },
      {
        question: 'Does a 1099 worker pay Social Security and Medicare?',
        answer:
          'Yes. Self-employed workers pay 15.3% self-employment tax on 92.35% of net profit: 12.4% Social Security up to the $192,300 wage base in 2027 and 2.9% Medicare with no limit. Half of the tax is deductible for federal income tax purposes.',
      },
      {
        question: 'Can I have a W-2 job and 1099 income at the same time?',
        answer:
          'Yes. Many people have a W-2 job and freelance or side income reported on 1099-NEC or 1099-K. Enter your W-2 wages in the 1099 tax calculator so the Social Security wage base, Medicare and federal brackets are applied to combined income.',
      },
    ],
    sources: COMMON_FEDERAL_SOURCES,
    related: [
      { href: '/1099-tax-calculator/', label: '1099 Tax Calculator', badge: '1099', blurb: 'Self-employment tax and quarterly payments.' },
      { href: '/compare-paycheck-offers/', label: 'Compare Paycheck Offers', badge: 'OFFERS', blurb: 'Compare two salary and state offers.' },
      { href: '/', label: 'Texas Paycheck Calculator', badge: 'TX', blurb: 'Estimate a W-2 paycheck after taxes.' },
    ],
  },
  {
    slug: 'severance-pay-tax',
    path: '/guides/severance-pay-tax/',
    title: 'Severance Pay Tax: How Severance Is Taxed in 2027',
    description:
      'How severance pay is taxed in 2027: the 22% federal supplemental withholding rate, FICA, state tax, gross-ups and how to estimate what you keep.',
    h1: 'How Is Severance Pay Taxed?',
    kicker: 'Guide / Severance & taxes',
    heroLead:
      'Severance is usually taxed like a bonus, not like regular salary withholding. Here is how the 22% federal rule, FICA and state tax apply in 2027 and how to estimate your take-home.',
    quickAnswer:
      '<p><strong>Severance pay is generally treated as supplemental wages.</strong> If your employer pays it separately from regular wages, it typically withholds a flat <strong>22% federal rate</strong> up to $1 million (37% above $1 million), plus 6.2% Social Security up to the wage base, 1.45% Medicare and state or local tax. The 22% is only withholding — your actual tax on the payment is settled on your annual return.</p>',
    topic: 'severance pay tax',
    sections: [
      {
        id: 'severance-withholding-2027',
        title: 'How severance withholding works in 2027',
        html: `
          <div class="check-grid">
            <div class="check-card"><strong>Federal income tax</strong>22% flat on a separately paid severance up to $1 million; 37% on the portion above $1 million. If the employer combines it with regular pay, regular tables may apply instead.</div>
            <div class="check-card"><strong>Social Security</strong>6.2% until your year-to-date wages reach $192,300. If you already crossed the wage base, no more Social Security is withheld from the severance.</div>
            <div class="check-card"><strong>Medicare</strong>1.45% on all severance pay, plus 0.9% Additional Medicare on wages above $200,000 from one employer.</div>
            <div class="check-card"><strong>State and local</strong>Most states tax severance as ordinary income, with either supplemental rates or regular tables. Your state page lists the rules modeled here.</div>
          </div>
        `,
      },
      {
        id: 'severance-example-calculation',
        title: 'Example: $10,000 severance in Texas',
        html: `
          <div class="table-wrap"><table>
            <thead><tr><th>Item</th><th>Amount</th></tr></thead>
            <tbody>
              <tr><td>Severance pay</td><td class="num">$10,000.00</td></tr>
              <tr><td>Federal income tax withheld (22%)</td><td class="num">−$2,200.00</td></tr>
              <tr><td>Social Security (6.2%)</td><td class="num">−$620.00</td></tr>
              <tr><td>Medicare (1.45%)</td><td class="num">−$145.00</td></tr>
              <tr><td>Texas state income tax</td><td class="num">$0.00</td></tr>
              <tr class="total"><td>Estimated net severance</td><td class="num">$7,035.00</td></tr>
            </tbody>
          </table></div>
          <p class="note">Assumes a single worker with $60,000 of year-to-date wages (below the Social Security wage base) and no pre-tax deductions. In a state with income tax, state and local amounts are also withheld.</p>
          <p>Use the <a href="/severance-pay-calculator/">severance pay calculator</a> to change the amount, year-to-date wages and state.</p>
        `,
      },
      {
        id: 'severance-final-tax',
        title: 'Why your final tax may differ from 22%',
        html: `
          <p>The 22% flat rate is designed to approximate a middle-bracket taxpayer, but your actual marginal federal rate could be 12%, 22%, 24%, 32% or higher depending on your total income for the year.</p>
          <ul class="check-list">
            <li><strong>If you are in the 12% bracket:</strong> too much may be withheld and you may get part back as a refund when you file.</li>
            <li><strong>If you are in the 24% or higher bracket:</strong> 22% may be too little and you could owe additional tax in April.</li>
            <li><strong>No new job this year:</strong> lower total income may move you into a lower bracket, making the refund larger.</li>
            <li><strong>Employer-paid tax (gross-up):</strong> if the employer covers your withholding, the extra payment is also taxable wages and increases the withholding.</li>
          </ul>
          <p>Severance may affect other thresholds too, such as Roth IRA eligibility, ACA premium tax credits or student loan repayment. For a large package, ask a tax professional about your specific numbers.</p>
        `,
      },
    ],
    faqs: [
      {
        question: 'Is severance taxed at 22%?',
        answer:
          'Usually yes for federal withholding if the severance is paid separately from regular wages: a flat 22% up to $1 million and 37% above $1 million. It is supplemental wage withholding, not a separate final tax bracket; your annual return determines the actual tax.',
      },
      {
        question: 'Does severance pay get Social Security and Medicare taken out?',
        answer:
          'Yes, severance is wages for FICA. Social Security at 6.2% applies until year-to-date wages reach $192,300 in 2027, and Medicare at 1.45% applies to all of it, plus 0.9% Additional Medicare on wages above $200,000 from one employer.',
      },
      {
        question: 'Are severance payments taxable in Texas?',
        answer:
          'Texas has no state income tax, so no Texas state tax is withheld from severance. Federal income tax and FICA still apply. In states with income tax, severance is generally taxable as ordinary income.',
      },
      {
        question: 'Can I avoid tax on severance?',
        answer:
          'There is generally no way to make severance tax-free in the year received, though contributing to retirement accounts or using pre-tax deductions from other wages can lower taxable income. Some structured settlements or deferred compensation have special rules; consult a tax professional before choosing.',
      },
    ],
    sources: COMMON_FEDERAL_SOURCES,
    related: [
      { href: '/severance-pay-calculator/', label: 'Severance Pay Calculator', badge: 'SEVERANCE', blurb: 'Estimate federal withholding, FICA and net pay.' },
      { href: '/bonus-tax-calculator/', label: 'Bonus Tax Calculator', badge: 'BONUS', blurb: 'The same 22% supplemental rules.' },
      { href: '/guides/what-is-fit-on-my-paycheck/', label: 'What Is FIT on My Paycheck?', badge: 'GUIDE', blurb: 'How federal withholding is set.' },
    ],
  },
  {
    slug: 'how-to-read-pay-stub',
    path: '/guides/how-to-read-pay-stub/',
    title: 'How to Read a Pay Stub: 2027 Glossary of Every Line',
    description:
      'Learn how to read a pay stub in 2027: gross pay, net pay, FIT, FICA, OASDI, SIT, YTD, pre-tax and post-tax deductions, pay period vs pay date.',
    h1: 'How to Read a Pay Stub (2027 Glossary)',
    kicker: 'Guide / Pay stubs',
    heroLead:
      'Pay stubs are packed with acronyms and year-to-date totals. This glossary explains every common line — from gross pay and FIT to OASDI, SIT and YTD — so you can check your paycheck with confidence.',
    quickAnswer:
      '<p><strong>Your pay stub shows gross pay, withholdings, deductions and net pay for both the current period and year to date (YTD).</strong> Common abbreviations: <strong>FIT</strong> = federal income tax withheld, <strong>FICA</strong> = Social Security and Medicare, <strong>OASDI</strong> = Social Security, <strong>SIT</strong> = state income tax, and <strong>YTD</strong> = year to date. Gross pay minus taxes and deductions equals net pay.</p>',
    topic: 'pay stub',
    sections: [
      {
        id: 'pay-stub-glossary',
        title: 'Pay stub terms explained',
        html: `
          <div class="table-wrap"><table>
            <thead><tr><th>Label on your stub</th><th>What it means</th></tr></thead>
            <tbody>
              <tr><td>Gross pay</td><td>Pay before any tax or deduction. For hourly workers it is regular hours × rate plus overtime/double time.</td></tr>
              <tr><td>Net pay</td><td>Take-home pay after all taxes and deductions; what is deposited.</td></tr>
              <tr><td>FIT / FITW</td><td>Federal income tax withheld, based on your Form W-4.</td></tr>
              <tr><td>FICA</td><td>Combined Social Security and Medicare tax; employees pay 7.65% on most wages.</td></tr>
              <tr><td>OASDI / SOC SEC</td><td>Social Security portion of FICA: 6.2% up to the annual wage base ($192,300 in 2027).</td></tr>
              <tr><td>MED / Medicare</td><td>Medicare portion of FICA: 1.45% of all wages, plus 0.9% above $200,000.</td></tr>
              <tr><td>SIT / SITW</td><td>State income tax withheld; absent in states with no income tax like Texas and Florida (Washington has PFML/WA Cares instead).</td></tr>
              <tr><td>Local / city</td><td>City, county or school district tax, such as NYC resident tax or Ohio city tax.</td></tr>
              <tr><td>YTD</td><td>Year to date: cumulative totals since January 1.</td></tr>
              <tr><td>Pay period vs. pay date</td><td>The dates worked versus the date you were paid. A pay date in the new year resets YTD even if the period began in December.</td></tr>
              <tr><td>Pre-tax deductions</td><td>Deductions taken before income tax, such as traditional 401(k), health premiums and HSA/FSA (health and HSA/FSA also reduce FICA).</td></tr>
              <tr><td>Post-tax deductions</td><td>Deductions taken after tax, such as Roth 401(k), garnishments or union dues.</td></tr>
            </tbody>
          </table></div>
        `,
      },
      {
        id: 'checking-pay-stub-errors',
        title: 'How to check your pay stub for errors',
        html: `
          <ol class="steps">
            <li><strong>Check hours and rate:</strong> compare regular and overtime hours with your time records. Overtime should be paid at 1.5× after 40 hours in a workweek for covered workers.</li>
            <li><strong>Check gross pay:</strong> hourly = regular hours × rate + overtime hours × 1.5 × rate. Salary = annual salary ÷ pay periods; biweekly has 26 checks, semimonthly 24, monthly 12.</li>
            <li><strong>Check federal and state withholding:</strong> compare FIT with our <a href="/w4-withholding-calculator/">W-4 withholding calculator</a> and the state tax with that state’s paycheck calculator.</li>
            <li><strong>Check FICA:</strong> normally 6.2% Social Security until YTD wages reach $192,300 and 1.45% Medicare on all wages. Pre-tax health and HSA/FSA lower the FICA base.</li>
            <li><strong>Check YTD totals:</strong> current pay should add to the prior YTD. Compare 401(k) YTD with the $25,500 employee limit for 2027.</li>
            <li><strong>Check net pay:</strong> gross minus all taxes, deductions and reimbursements should equal net.</li>
          </ol>
          <p>If something does not match, ask payroll in writing and include the pay date and line item. Keep pay stubs until you verify your W-2.</p>
        `,
      },
      {
        id: 'pay-stub-ytd-and-w2',
        title: 'How pay stubs connect to your W-2',
        html: `
          <p>Your final pay stub of the year and your Form W-2 should generally match: Box 1 federal taxable wages (gross minus traditional 401(k), health and HSA/FSA), Box 3 Social Security wages, Box 5 Medicare wages and Box 2 federal income tax withheld. State boxes reflect state wages and state tax.</p>
          <p>Differences can come from imputed income, third-party sick pay, moving expenses or fringe benefits. If Box 1 does not match your final YTD taxable wages, ask payroll before filing your return.</p>
        `,
      },
    ],
    faqs: [
      {
        question: 'What are the main lines on a pay stub?',
        answer:
          'Gross pay, taxes withheld (federal FIT, FICA/OASDI/Medicare, state SIT and local tax), pre-tax and post-tax deductions, net pay and year-to-date totals. Employers must show enough detail for you to verify pay and hours under state wage laws.',
      },
      {
        question: 'What does FICA stand for on my pay stub?',
        answer:
          'FICA is the Federal Insurance Contributions Act: Social Security (6.2% up to the wage base) and Medicare (1.45%) withheld from your wages. Your employer pays a matching amount that does not appear as a deduction from your pay.',
      },
      {
        question: 'Why is my federal withholding different from my tax bracket?',
        answer:
          'Withholding is calculated per paycheck using annualized wage tables and your W-4 entries, while your tax bracket applies only to the top slice of taxable income. Bonuses, overtime and inconsistent hours can make a single check’s withholding look higher or lower than usual.',
      },
      {
        question: 'What does YTD mean on a pay stub?',
        answer:
          'YTD means year to date: cumulative amounts from January 1 through the current pay date. It resets each January and is useful for checking Social Security wage base, 401(k) limits and expected annual tax.',
      },
    ],
    sources: COMMON_FEDERAL_SOURCES,
    related: [
      { href: '/guides/what-does-ytd-mean-on-a-paycheck/', label: 'What Does YTD Mean?', badge: 'GUIDE', blurb: 'Year-to-date totals and annual limits.' },
      { href: '/guides/what-is-fica-on-my-paycheck/', label: 'What Is FICA?', badge: 'GUIDE', blurb: 'Social Security and Medicare explained.' },
      { href: '/', label: 'Texas Paycheck Calculator', badge: 'TX', blurb: 'Compare expected withholding with your stub.' },
    ],
  },
  {
    slug: '401k-contribution-limits-2027',
    path: '/guides/401k-contribution-limits-2027/',
    title: '401(k) Contribution Limits 2027 & How Employer Match Works',
    description:
      '2027 401(k) employee contribution limit of $25,500, employer match rules, traditional vs Roth, vesting and how much a contribution lowers take-home pay.',
    h1: '401(k) Contribution Limits 2027',
    kicker: 'Guide / Retirement accounts',
    heroLead:
      'The 2027 employee 401(k) limit is $25,500. Here is how the limit works, how employer match fits in, and how to choose a deferral percentage without wrecking your take-home pay.',
    quickAnswer:
      '<p><strong>For 2027, the employee 401(k) elective deferral limit is $25,500.</strong> Catch-up contributions for age 50 and older are separate and listed in IRS Notice 2026-66. Employer matching contributions do not count toward the $25,500 employee limit. A 5% traditional deferral on a $60,000 salary is $3,000 and saves about $360 of federal income tax in Texas, but lowers take-home pay to about $47,818.</p>',
    topic: '401(k) limits 2027',
    sections: [
      {
        id: '401k-limits-2027-table',
        title: '2027 401(k) limits at a glance',
        html: `
          <div class="table-wrap"><table>
            <thead><tr><th>Limit</th><th>2027 amount</th></tr></thead>
            <tbody>
              <tr><td>Employee elective deferrals (traditional + Roth combined)</td><td class="num">$25,500</td></tr>
              <tr><td>Catch-up contributions for age 50+</td><td>Separate limit — see IRS Notice 2026-66</td></tr>
              <tr><td>Employer match / contributions</td><td>Do not count toward the employee $25,500 limit; total plan limit is higher</td></tr>
              <tr><td>HSA self-only / family (separate account)</td><td class="num">$4,500 / $9,000</td></tr>
            </tbody>
          </table></div>
          <p class="note">The employee limit is per person, across all 401(k), 403(b) and most 457(b) plans combined. Employer match generally has its own vesting schedule. For official figures see IRS Notice 2026-66 and Publication 15.</p>
        `,
      },
      {
        id: 'employer-match-explained',
        title: 'How employer match works',
        html: `
          <p>An employer match is extra compensation paid into your account when you contribute. Common formulas include 100% of the first 3% and 50% of the next 2%, or a flat 50% match up to 6% of pay. The match usually has a vesting schedule — for example, 20% per year over five years for cliff or graded vesting.</p>
          <div class="table-wrap"><table>
            <thead><tr><th>Salary</th><th>Your 5% deferral</th><th>Example match: 100% on first 3% + 50% on next 2%</th></tr></thead>
            <tbody>
              <tr><td>$60,000</td><td class="num">$3,000</td><td class="num">$2,400</td></tr>
              <tr><td>$100,000</td><td class="num">$5,000</td><td class="num">$4,000</td></tr>
            </tbody>
          </table></div>
          <p>Always contribute at least enough to capture the full match if your budget allows — declining it is leaving part of your compensation on the table.</p>
        `,
      },
      {
        id: 'traditional-vs-roth-401k',
        title: 'Traditional vs. Roth 401(k) and take-home pay',
        html: `
          <p><strong>Traditional 401(k):</strong> contributions reduce federal and most state income tax now; withdrawals in retirement are taxed as ordinary income. The deferral does not reduce Social Security or Medicare tax. <strong>Roth 401(k):</strong> contributions are after-tax, grow tax-free and qualified withdrawals are tax-free; no current tax break.</p>
          <p>On a $60,000 Texas salary, a 5% traditional deferral ($3,000) saves about $360 of federal income tax at a 12% marginal rate and reduces take-home pay from $50,458 to $47,818. A 10% deferral ($6,000) saves about $720 and leaves $45,178. Use our <a href="/401k-calculator/">401(k) calculator</a> to test your percentage and state.</p>
        `,
      },
    ],
    faqs: [
      {
        question: 'What is the 401(k) contribution limit for 2027?',
        answer:
          'The employee elective deferral limit for 2027 is $25,500 for traditional and Roth 401(k) contributions combined. Catch-up contributions for age 50 and older are separate and listed in IRS Notice 2026-66. Employer contributions do not count toward the employee limit.',
      },
      {
        question: 'Do employer match contributions count toward the limit?',
        answer:
          'No. Employer matching or profit-sharing contributions are separate from the $25,500 employee limit and are subject to a higher overall plan limit. Match may be subject to a vesting schedule.',
      },
      {
        question: 'Does a 401(k) reduce take-home pay dollar for dollar?',
        answer:
          'Not exactly. Your contribution reduces take-home pay by the contribution amount minus the income tax you save. In Texas, a $3,000 deferral at a 12% federal bracket reduces take-home pay by about $2,640 because you save $360 in federal income tax.',
      },
      {
        question: 'Can I contribute to a 401(k) and an IRA in the same year?',
        answer:
          'Yes, if you meet the IRA eligibility rules. The 401(k) employee limit and IRA limit are separate. However, Roth IRA income phase-outs depend on your modified adjusted gross income, which includes your wages before the 401(k) deferral.',
      },
    ],
    sources: [...COMMON_FEDERAL_SOURCES, SOURCES.notice66],
    related: [
      { href: '/401k-calculator/', label: '401(k) Tax Savings Calculator', badge: '401(k)', blurb: 'Test a deferral percentage and see take-home impact.' },
      { href: '/guides/hsa-vs-fsa-2027/', label: 'HSA vs FSA 2027', badge: 'GUIDE', blurb: 'Compare health account limits and tax savings.' },
      { href: '/', label: 'Texas Paycheck Calculator', badge: 'TX', blurb: 'Add a 401(k) percentage to your paycheck.' },
    ],
  },
  {
    slug: 'overtime-pay-rules-2027',
    path: '/guides/overtime-pay-rules-2027/',
    title: 'Overtime Pay Rules 2027: FLSA, Time and a Half & State Rules',
    description:
      'Who qualifies for overtime in 2027, how time and a half is calculated, which bonuses count in the regular rate, and state daily overtime rules.',
    h1: 'Overtime Pay Rules in 2027',
    kicker: 'Guide / Overtime',
    heroLead:
      'Overtime rules sound simple — 1.5 times pay after 40 hours — but the details decide your check. Here is how federal and state overtime rules work in 2027 and how to calculate what you should earn.',
    quickAnswer:
      '<p><strong>Under the federal FLSA, most hourly employees earn 1.5 times their regular rate for hours worked over 40 in a workweek.</strong> The regular rate includes nondiscretionary bonuses and shift differentials, not just the hourly wage. Salaried workers may be exempt based on salary level and job duties. Some states require daily overtime or double time on certain shifts.</p>',
    topic: 'overtime pay rules',
    sections: [
      {
        id: 'flsa-overtime-basics',
        title: 'Federal overtime basics',
        html: `
          <ul class="check-list">
            <li><strong>Workweek:</strong> overtime is counted per fixed 168-hour workweek, usually Monday to Sunday. Two weeks are not averaged together. Long workdays do not count as overtime under federal law unless the week passes 40 hours.</li>
            <li><strong>Covered employees:</strong> most hourly workers are covered by the FLSA. Executive, administrative, professional and outside sales employees may be exempt if they pass the salary and duties tests.</li>
            <li><strong>Regular rate:</strong> divide total non-overtime compensation for the workweek by hours worked, including non-discretionary bonuses, commissions and shift differentials.</li>
            <li><strong>Time and a half:</strong> overtime pay = regular rate × 1.5 × overtime hours. The premium portion is the extra 0.5× beyond regular pay for those hours.</li>
          </ul>
        `,
      },
      {
        id: 'overtime-calculation-example',
        title: 'Overtime calculation example',
        html: `
          <p>An employee earns $25 per hour and works 45 hours in a week: 40 regular hours plus 5 overtime hours. Gross pay is (40 × $25) + (5 × $37.50) = $1,000 + $187.50 = $1,187.50 for the week.</p>
          <div class="table-wrap"><table>
            <thead><tr><th>Annual assumption (52 weeks)</th><th>Without overtime</th><th>With 5 OT hours weekly</th></tr></thead>
            <tbody>
              <tr><td>Regular pay</td><td class="num">$52,000</td><td class="num">$52,000</td></tr>
              <tr><td>Overtime pay</td><td class="num">$0</td><td class="num">$9,750</td></tr>
              <tr><td>Total gross</td><td class="num">$52,000</td><td class="num">$61,750</td></tr>
              <tr><td>Estimated take-home (TX, single)</td><td class="num">$44,030</td><td class="num">$51,864.12</td></tr>
            </tbody>
          </table></div>
          <p class="note">Single filer, no pre-tax deductions, Texas (no state wage tax), 2027 federal rules. Use the <a href="/overtime-pay-calculator/">overtime pay calculator</a> for your state, rate, double-time hours and weeks worked.</p>
        `,
      },
      {
        id: 'state-overtime-rules-2027',
        title: 'State and special overtime rules',
        html: `
          <p>Federal law sets a floor, not a ceiling. States and employers can require more:</p>
          <ul class="check-list">
            <li><strong>Daily overtime:</strong> some states, including California, require 1.5× after 8 hours in a day and 2× after 12 hours; other states have daily rules for specific industries.</li>
            <li><strong>Seventh-day rules:</strong> a few states require premium pay for working seven days in a row.</li>
            <li><strong>Nurses and health care:</strong> some states limit mandatory overtime or require alternative shift rules.</li>
            <li><strong>Salaried non-exempt:</strong> salaried workers who are not exempt must still be paid overtime based on their regular rate.</li>
          </ul>
          <p>Overtime is taxed as ordinary wages; it can push a particular paycheck into higher withholding, but the annual return reconciles your tax. This guide is general information, not legal advice — check your state labor agency or a qualified professional for your situation.</p>
        `,
      },
    ],
    faqs: [
      {
        question: 'How is time and a half calculated?',
        answer:
          'Multiply your regular hourly rate by 1.5, then multiply by overtime hours. At $25 per hour: $25 × 1.5 = $37.50 per overtime hour. If your regular rate includes a shift differential, add that first.',
      },
      {
        question: 'Do salaried employees get overtime?',
        answer:
          'Only if they are non-exempt. Exempt status generally requires meeting a salary threshold and passing duties tests for executive, administrative or professional roles. Salaried employees who do not qualify must be paid overtime for hours over 40 in a workweek.',
      },
      {
        question: 'Does a bonus increase overtime pay?',
        answer:
          'Nondiscretionary bonuses (such as production or attendance bonuses promised in advance) usually must be included in the regular rate, which can increase overtime owed for that workweek. Discretionary bonuses can generally be excluded.',
      },
      {
        question: 'Is overtime taxed differently?',
        answer:
          'No. Overtime is taxed as ordinary wages for federal income tax, state tax and FICA. A bigger paycheck may have higher withholding for that period, but your annual tax return reconciles total income and tax.',
      },
    ],
    sources: [...COMMON_FEDERAL_SOURCES, SOURCES.dolOvertime],
    related: [
      { href: '/overtime-pay-calculator/', label: 'Overtime Pay Calculator', badge: 'OVERTIME', blurb: 'Calculate 1.5× and 2× with take-home pay.' },
      { href: '/hourly-to-salary-calculator/', label: 'Hourly to Salary Calculator', badge: 'HOURLY', blurb: 'Convert an hourly rate into annual pay.' },
      { href: '/guides/hourly-to-salary-chart/', label: 'Hourly to Salary Chart', badge: 'GUIDE', blurb: 'Common hourly rates by year, month and week.' },
    ],
  },
  {
    slug: 'hsa-vs-fsa-2027',
    path: '/guides/hsa-vs-fsa-2027/',
    title: 'HSA vs FSA 2027: Limits, Tax Savings and How to Choose',
    description:
      'Compare HSA and FSA in 2027: contribution limits ($4,500/$9,000 HSA and $3,500 FSA), income tax and FICA savings, rollover rules, eligibility and state conformity.',
    h1: 'HSA vs. FSA in 2027',
    kicker: 'Guide / Health accounts',
    heroLead:
      'Both HSA and FSA lower your taxes, but they work differently. Compare 2027 limits, tax savings, rollover rules and eligibility to choose the right account for your health plan.',
    quickAnswer:
      '<p><strong>For 2027, HSA limits are $4,500 self-only and $9,000 family; health FSA limit is $3,500.</strong> Both reduce federal income tax and FICA when funded through payroll, plus state tax in most states. HSA requires a high-deductible health plan, rolls over and can be invested; FSA is employer-offered, usually use-it-or-lose-it and does not require an HDHP. A $4,500 HSA saves about $884 in taxes for a single Texas worker earning $60,000.</p>',
    topic: 'HSA vs FSA',
    sections: [
      {
        id: 'hsa-vs-fsa-2027-table',
        title: 'HSA vs. FSA in 2027',
        html: `
          <div class="table-wrap"><table>
            <thead><tr><th>Feature</th><th>HSA (2027)</th><th>Health FSA (2027)</th></tr></thead>
            <tbody>
              <tr><td>Contribution limit</td><td class="num">$4,500 self-only / $9,000 family</td><td class="num">$3,500 per employee</td></tr>
              <tr><td>Requires high-deductible health plan</td><td>Yes</td><td>No</td></tr>
              <tr><td>Who owns the account</td><td>You — stays with you if you change jobs</td><td>Employer plan — usually ends when you leave</td></tr>
              <tr><td>Unused funds</td><td>Roll over indefinitely and can be invested</td><td>Use-it-or-lose-it with limited carryover or grace period if offered</td></tr>
              <tr><td>Income tax and FICA savings</td><td>Yes through payroll</td><td>Yes through payroll</td></tr>
              <tr><td>State conformity</td><td>Most states; California and New Jersey do not conform</td><td>Most states follow federal treatment; confirm yours</td></tr>
              <tr><td>Catch-up (55+)</td><td>Extra contribution allowed — see IRS guidance</td><td>Not applicable</td></tr>
            </tbody>
          </table></div>
        `,
      },
      {
        id: 'hsa-fsa-tax-savings-example',
        title: 'How much HSA or FSA saves in taxes',
        html: `
          <p>Payroll contributions through a Section 125 plan reduce both income tax and FICA. Here is a single Texas worker earning $60,000 in 2027:</p>
          <div class="table-wrap"><table>
            <thead><tr><th>Contribution</th><th>Federal tax saved</th><th>FICA saved</th><th>Total savings</th><th>Net cost</th></tr></thead>
            <tbody>
              <tr><td>$2,000 HSA</td><td class="num">$240</td><td class="num">$153</td><td class="num">$393</td><td class="num">$1,607</td></tr>
              <tr><td>$4,500 HSA (limit)</td><td class="num">$540</td><td class="num">$344.25</td><td class="num">$884.25</td><td class="num">$3,615.75</td></tr>
              <tr><td>$3,500 FSA (limit)</td><td class="num">$420</td><td class="num">$267.75</td><td class="num">$687.75</td><td class="num">$2,812.25</td></tr>
            </tbody>
          </table></div>
          <p class="note">Assumes no other pre-tax deductions, a 12% federal marginal bracket and Texas (no state wage tax). Higher brackets save more federal income tax; states with income tax add state savings.</p>
          <p>Use the <a href="/hsa-fsa-tax-savings-calculator/">HSA/FSA tax savings calculator</a> with your own salary, contribution and state.</p>
        `,
      },
      {
        id: 'choosing-hsa-or-fsa',
        title: 'How to choose',
        html: `
          <ul class="check-list">
            <li><strong>Choose an HSA if</strong> you have an HSA-qualified high-deductible health plan, want to invest for future medical costs, or value portability when changing jobs.</li>
            <li><strong>Choose an FSA if</strong> you do not have an HDHP, have predictable medical spending, or want payroll deductions available immediately for eligible expenses.</li>
            <li><strong>Use both carefully:</strong> a general-purpose health FSA disqualifies HSA contributions. A limited-purpose FSA (dental, vision, preventive) can work with an HSA, and a dependent care FSA is separate.</li>
            <li><strong>Always run it through payroll</strong> if possible: payroll contributions also avoid Social Security and Medicare tax, while a tax-return deduction saves only income tax.</li>
          </ul>
        `,
      },
    ],
    faqs: [
      {
        question: 'What are the 2027 HSA and FSA limits?',
        answer:
          'For 2027, the HSA limit is $4,500 for self-only coverage and $9,000 for family coverage, plus catch-up contributions for age 55 and older. The health FSA salary reduction limit is $3,500 per employee.',
      },
      {
        question: 'Do HSA and FSA reduce Social Security tax?',
        answer:
          'Yes, when contributions are made through a Section 125 payroll deduction. They reduce federal income tax and FICA. This lowers your Social Security wages for the year, which may slightly affect future benefits, but increases current take-home pay.',
      },
      {
        question: 'Can I have both an HSA and an FSA?',
        answer:
          'You cannot contribute to an HSA while covered by a general-purpose health FSA. You may combine an HSA with a limited-purpose FSA for dental and vision or with a dependent care FSA, which has separate rules and limits.',
      },
      {
        question: 'Does California allow HSA deductions?',
        answer:
          'No. California does not conform to federal HSA rules, so HSA contributions do not reduce California taxable wages even though they reduce federal tax and FICA. New Jersey also generally does not conform. State tax savings elsewhere depend on state conformity.',
      },
    ],
    sources: [...COMMON_FEDERAL_SOURCES, SOURCES.notice66],
    related: [
      { href: '/hsa-fsa-tax-savings-calculator/', label: 'HSA/FSA Tax Savings Calculator', badge: 'HSA/FSA', blurb: 'Estimate income tax and FICA savings.' },
      { href: '/guides/401k-contribution-limits-2027/', label: '401(k) Contribution Limits 2027', badge: 'GUIDE', blurb: 'Retirement deferral limits and match.' },
      { href: '/', label: 'Texas Paycheck Calculator', badge: 'TX', blurb: 'See take-home pay with pre-tax benefits.' },
    ],
  },
  {
    slug: 'tax-refund-under-withholding',
    path: '/guides/tax-refund-under-withholding/',
    title: 'Tax Refund or Owe Taxes in 2027? How to Fix W-4 Withholding',
    description:
      'Why you get a tax refund or owe tax, how withholding works during the year, safe harbor rules and how to adjust W-4 Steps 2, 3 and 4 for 2027.',
    h1: 'Tax Refund or Owe Taxes? How to Fix Your W-4',
    kicker: 'Guide / Tax planning',
    heroLead:
      'A large refund means you loaned the government money interest-free; a surprise balance due can carry penalties. Here is how withholding works, why the mismatch happens and how to tune your 2027 W-4.',
    quickAnswer:
      '<p><strong>A tax refund means too much tax was withheld during the year; a balance due means too little.</strong> The IRS generally expects at least 90% of your 2027 tax or 100% of your 2026 tax (110% if 2026 adjusted gross income was over $150,000) paid through withholding and estimated payments to avoid an underpayment penalty. Fix the gap with Form W-4: check Step 2 for two jobs, claim credits in Step 3, add extra withholding in Step 4(c), or add other income/deductions in Step 4(a)–(b).</p>',
    topic: 'tax refund and W-4 withholding',
    sections: [
      {
        id: 'why-refund-or-owe',
        title: 'Why you get a refund or owe',
        html: `
          <p>Withholding is a pay-as-you-go estimate. Your employer computes federal withholding from your W-4 and each paycheck’s wages; your actual tax depends on total annual income, filing status, deductions and credits. Common mismatches in 2027:</p>
          <ul class="check-list">
            <li><strong>Two jobs or a working spouse:</strong> each job withholds as if it were your only income, so combined withholding is too low unless Step 2 is checked.</li>
            <li><strong>Side income or 1099 work:</strong> no withholding on freelance, gig or investment income; estimated payments may be needed.</li>
            <li><strong>Life changes:</strong> marriage, divorce, a child or a spouse changing jobs alters credits and brackets mid-year.</li>
            <li><strong>Bonus or overtime:</strong> supplemental withholding at 22% can over- or under-withhold depending on your bracket.</li>
            <li><strong>Credits and deductions:</strong> claiming the child tax credit, education credits or itemized deductions lowers tax but does not lower withholding unless you put them on the W-4.</li>
          </ul>
        `,
      },
      {
        id: 'safe-harbor-and-penalties',
        title: 'Safe harbor rules and underpayment penalties',
        html: `
          <p>You can owe tax in April without a penalty if you meet a safe harbor through timely withholding and estimated payments. For most taxpayers that means paying at least <strong>90% of the current year’s tax</strong> or <strong>100% of the prior year’s tax</strong>. If your prior-year adjusted gross income was more than $150,000 (or $75,000 for married filing separately), the prior-year safe harbor rises to <strong>110%</strong>.</p>
          <p>The penalty is calculated on the underpaid amount for the period it was unpaid, so catching up earlier in the year costs less. Withholding is treated as paid evenly through the year, while estimated payments are credited when made. Special rules apply to farmers, fishermen and some higher-income taxpayers.</p>
          <p class="note">These are general 2027 planning rules, not tax advice. Use IRS Form 2210 or consult a tax professional if you may owe a penalty.</p>
        `,
      },
      {
        id: 'fix-w4-withholding-steps',
        title: 'How to fix your W-4 step by step',
        html: `
          <ol class="steps">
            <li><strong>Estimate your 2027 tax:</strong> project total income from all jobs, subtract the standard deduction or itemized deductions, apply credits and compare with expected withholding. Our <a href="/w4-withholding-calculator/">W-4 withholding calculator</a> can help with federal withholding.</li>
            <li><strong>Two incomes? Check Step 2:</strong> if you have two jobs or a working spouse, use the IRS Tax Withholding Estimator and check Step 2 (or use the multiple-jobs worksheet on the W-4) so each job withholds enough.</li>
            <li><strong>Credits in Step 3:</strong> enter the total dollar amount of credits you expect — for example, child tax credit or education credits — not a number of allowances. Credits reduce withholding dollar for dollar.</li>
            <li><strong>Adjust for other income or deductions in Step 4(a)/(b):</strong> enter non-job income such as interest, dividends or 1099 profit in 4(a), and deductions you expect to claim beyond the standard deduction in 4(b).</li>
            <li><strong>Use Step 4(c) for fine-tuning:</strong> ask your employer for an extra flat dollar amount per paycheck. Divide your projected shortfall by the number of paychecks left in the year.</li>
            <li><strong>Recheck after a few paychecks:</strong> compare YTD withholding with your estimate and adjust if needed. Give a new W-4 to your employer; never send it to the IRS.</li>
          </ol>
        `,
      },
    ],
    faqs: [
      {
        question: 'Why do I owe taxes instead of getting a refund?',
        answer:
          'Usually because too little was withheld during the year: two jobs or a working spouse without Step 2 checked, side income without estimated payments, a life change mid-year, or credits/deductions not entered on your W-4. A large balance due can also trigger an underpayment penalty.',
      },
      {
        question: 'What is the safe harbor rule for underpayment penalties?',
        answer:
          'For most taxpayers, no penalty applies if timely withholding and estimated payments cover at least 90% of the current year’s tax or 100% of the prior year’s tax. If prior-year AGI exceeded $150,000 ($75,000 married filing separately), the prior-year safe harbor is 110%.',
      },
      {
        question: 'How do I stop getting a big refund?',
        answer:
          'Increase your take-home pay during the year by lowering excess withholding: claim credits you are entitled to in W-4 Step 3, reduce any extra withholding in Step 4(c), and use the IRS Tax Withholding Estimator or our W-4 calculator to check the result. Remember that a refund is only the return of your own over-withheld money.',
      },
      {
        question: 'Do I need to file a new W-4 every year?',
        answer:
          'No. A W-4 stays in effect until you give your employer a new one. You should review it after marriage, divorce, a child, a new job, a raise, a spouse’s job change or a large change in other income or deductions.',
      },
    ],
    sources: COMMON_FEDERAL_SOURCES.filter((source) => source.url.includes('p15t') || source.url.includes('fw4')),
    related: [
      { href: '/w4-withholding-calculator/', label: 'W-4 Withholding Calculator', badge: 'W-4', blurb: 'See federal withholding per paycheck.' },
      { href: '/guides/what-is-fit-on-my-paycheck/', label: 'What Is FIT on My Paycheck?', badge: 'GUIDE', blurb: 'Federal income tax withheld explained.' },
      { href: '/', label: 'Texas Paycheck Calculator', badge: 'TX', blurb: 'Estimate take-home pay for 2027.' },
    ],
  },
];

export function getGuide(slug: string): GuidePageData | undefined {
  return GUIDES.find((guide) => guide.slug === slug);
}
