import type { CalculatorPageData } from '../types';
import { COMMON_FEDERAL_SOURCES } from '../common';

const nyc: CalculatorPageData = {
  slug: 'nyc-paycheck-calculator',
  path: '/nyc-paycheck-calculator/',
  stateKey: 'NYC',
  title: 'NYC Paycheck Calculator 2027 – Take-Home Pay After Taxes',
  description:
    'Free NYC paycheck calculator for 2027. Estimate take-home pay after federal tax, New York State tax, NYC resident tax, Paid Family Leave and disability.',
  h1: 'NYC Paycheck Calculator',
  heroLead:
    'Estimate your New York City take-home pay in 2027. This calculator stacks federal withholding, New York State tax, the NYC resident tax, Paid Family Leave and disability so you can see what actually lands in your account.',
  quickAnswer:
    '<p><strong>New York City residents pay federal, New York State and New York City income taxes.</strong> A single NYC resident earning <strong>$60,000</strong> takes home about <strong>$45,674 a year</strong> — roughly <strong>$1,756.69 every two weeks</strong> — after federal, state, city and FICA taxes and typical PFL and disability deductions.</p>',
  examples: {
    state: 'NYC',
    nyResidency: 'nyc',
    note: 'Single NYC resident, paid every two weeks, no pre-tax deductions. Includes New York State income tax, NYC resident tax, NY Paid Family Leave (0.452%) and NY disability insurance (0.5% up to $0.60/week).',
  },
  sections: [
    {
      id: 'how-nyc-paycheck-taxes-work',
      title: 'How NYC paycheck taxes work in 2027',
      tocLabel: 'How NYC paycheck taxes stack',
      html: `
        <p>New York City has one of the most layered paychecks in the United States. Before your salary reaches your bank account, up to five different buckets can take a cut:</p>
        <div class="check-grid">
          <div class="check-card"><strong>Federal income tax</strong>IRS Publication 15-T (2027) tables based on your pay, filing status and Form W-4.</div>
          <div class="check-card"><strong>New York State income tax</strong>The 2027 state rate schedule, which was revised downward for several brackets. A single renter or homeowner gets an $8,000 standard deduction.</div>
          <div class="check-card"><strong>New York City resident tax</strong>A separate city tax of 3.078% to 3.876% on your New York taxable income. Only NYC residents pay it — commuters do not.</div>
          <div class="check-card"><strong>FICA and NY payroll deductions</strong>Social Security and Medicare, plus NY Paid Family Leave and disability insurance, which are deducted from gross wages after tax.</div>
        </div>
        <p>Because both the state tax and the city tax use the same New York taxable income base, a raise in NYC is taxed by both layers at once. Pre-tax benefits become especially valuable: a traditional 401(k) or health premium reduces federal, New York State and New York City income tax at the same time.</p>
      `,
    },
    {
      id: 'nyc-paycheck-tax-calculator-rates-2027',
      title: 'NYC paycheck tax calculator: 2027 rates and brackets',
      tocLabel: '2027 NYS + NYC rates',
      html: `
        <p>New York State reduced several personal income tax rates for 2027 under Chapter 59 of the Laws of 2025, and the Department of Taxation and Finance issued revised withholding tables (NYS-50-T-NYS, 1/27). New York City resident tax rates did not change. This <strong>NYC paycheck tax calculator</strong> applies both schedules to your annualized New York taxable income.</p>
        <div class="table-wrap"><table>
          <thead><tr><th>New York State taxable income (single)</th><th>NYS rate</th><th>NYC resident rate on the same income</th></tr></thead>
          <tbody>
            <tr><td>$0 – $8,500</td><td class="num">3.80%</td><td class="num">3.078% (first $12,000)</td></tr>
            <tr><td>$8,500 – $11,700</td><td class="num">4.30%</td><td class="num">3.078%</td></tr>
            <tr><td>$11,700 – $13,900</td><td class="num">5.05%</td><td class="num">3.762% (from $12,000)</td></tr>
            <tr><td>$13,900 – $80,650</td><td class="num">5.30%</td><td class="num">3.762% – 3.819%</td></tr>
            <tr><td>$80,650 – $215,400</td><td class="num">5.80%</td><td class="num">3.819% – 3.876%</td></tr>
            <tr><td>$215,400 – $1,077,550</td><td class="num">6.85%</td><td class="num">3.876%</td></tr>
            <tr><td>$1,077,550 – $5,000,000</td><td class="num">9.65%</td><td class="num">3.876%</td></tr>
            <tr><td>Over $5,000,000</td><td class="num">10.30% – 10.90%</td><td class="num">3.876%</td></tr>
          </tbody>
        </table></div>
        <p class="note">NYC resident tax brackets for single and married-filing-separately filers are shown. Married filing jointly and head of household brackets are wider. New York taxable income starts after the NY standard deduction: $8,000 for single or married filing separately, $16,050 for married filing jointly and $11,200 for head of household. The state schedule also includes a high-income recapture that can make effective marginal rates higher than the table rate.</p>
        <p>For a single New Yorker with $60,000 of wages, New York taxable income is $52,000. State tax comes to about $2,591 and city resident tax about $1,890.69. Your employer withholds these amounts through the wage-bracket or exact-calculation methods in the official NYS-50-T tables, so actual withholding may differ slightly from an annualized estimate.</p>
      `,
    },
    {
      id: 'new-york-city-resident-tax-vs-commuters',
      title: 'New York City resident tax vs commuters',
      tocLabel: 'NYC residents vs commuters',
      html: `
        <p>The New York City resident tax is based on <strong>where you live</strong>, not where your office is. If you are domiciled in one of the five boroughs — or maintain a permanent place of abode in NYC and spend more than 183 days there in the year — you generally owe city tax on your New York taxable income, even if you work remotely for an employer outside the city.</p>
        <p>Commuters are treated differently. If you live in New Jersey, Connecticut, Westchester, Long Island or elsewhere outside the five boroughs and work in Manhattan, you pay <strong>New York State income tax but no NYC resident tax</strong>. There has been no NYC commuter tax since 1999. Use the residency selector in the calculator to switch between:</p>
        <ul>
          <li><strong>NYC resident:</strong> adds the New York City resident tax.</li>
          <li><strong>Rest of New York / commuter:</strong> calculates New York State tax only, with no city tax.</li>
          <li><strong>Yonkers resident:</strong> adds the Yonkers resident surcharge, equal to 16.75% of New York State tax.</li>
        </ul>
        <div class="callout"><div><p><strong>Part-year residents:</strong> if you move into or out of NYC during the year, city tax is prorated on Form IT-360.1. This calculator models a full year of the residency you select, so treat the result as an annual snapshot rather than a move-in or move-out estimate.</p></div></div>
      `,
    },
    {
      id: 'ny-paid-family-leave-disability-2027',
      title: 'NY Paid Family Leave and disability deductions (2027)',
      tocLabel: 'PFL and disability',
      html: `
        <p>Two small New York payroll deductions sit alongside income tax and FICA. Both are taken from gross wages and do not reduce your federal, state or city taxable income:</p>
        <div class="table-wrap"><table>
          <thead><tr><th>Deduction</th><th>2027 rate</th><th>Maximum annual cost</th><th>Who pays</th></tr></thead>
          <tbody>
            <tr><td>NY Paid Family Leave</td><td class="num">0.452% of gross wages</td><td class="num">$451.81</td><td>Employee (unless the employer chooses to cover it)</td></tr>
            <tr><td>NY disability insurance (DBL)</td><td class="num">0.5% of wages, capped at $0.60 per week</td><td class="num">$31.20 (52 weeks)</td><td>Employee contribution is optional for the employer to collect; shown by default</td></tr>
          </tbody>
        </table></div>
        <p>At $60,000 of gross wages, Paid Family Leave costs $271.20 a year and disability insurance hits its $0.60 weekly cap, or $31.20 a year. That is $302.40 combined — about $11.63 per biweekly paycheck. The PFL deduction reaches its $451.81 cap at $99,957 of gross wages; disability reaches its weekly cap at just $120 of weekly wages.</p>
        <p>Both deductions are shown by default in this NYC paycheck calculator. You can switch either one off under <strong>Deductions &amp; W-4 details</strong> if your employer pays the benefit or you have a PFL waiver on file.</p>
      `,
    },
    {
      id: 'take-home-paycheck-calculator-nyc-examples',
      title: 'Take-home paycheck calculator NYC: salary examples',
      tocLabel: 'Take-home pay examples',
      html: `
        <p>These are estimated annual and biweekly take-home amounts for a single NYC resident in 2027, after federal tax, New York State tax, NYC resident tax, FICA, Paid Family Leave and disability, with no pre-tax deductions:</p>
        {{EXAMPLES_TABLE}}
        <p>At $60,000, the combined New York State tax, NYC resident tax, PFL and disability cost about <strong>$4,784</strong> a year compared with the same salary in Texas. At $100,000, the city and state layers add up to roughly $8,692. Federal tax and FICA are identical across the comparison because they do not depend on state residency.</p>
        <p>Those extra taxes are why pre-tax benefits matter more in New York City than almost anywhere else. Every dollar put into a traditional 401(k) or Section 125 health plan avoids federal, state and city income tax on the way in.</p>
      `,
    },
    {
      id: 'nyc-paycheck-calculator-hourly',
      title: 'NYC paycheck calculator hourly: overtime and second jobs',
      tocLabel: 'Hourly pay & overtime',
      html: `
        <p>Switch the calculator to <strong>Hourly</strong> to use it as an NYC paycheck calculator for an hourly schedule. Enter your rate, regular hours and any overtime or double-time hours. For example, $25 an hour at 40 hours a week produces $52,000 of gross pay. A single NYC resident with no pre-tax deductions keeps about <strong>$40,013 a year</strong>, or <strong>$1,538.95 every two weeks</strong>, after federal, state, city and FICA taxes plus PFL and disability.</p>
        <p>Most New York hourly workers covered by federal and state wage law earn 1.5 times their regular rate after 40 hours in a workweek. New York has no general daily overtime rule for adults, with exceptions in certain industries. Overtime is taxed like regular wages; it does not jump to a special overtime rate.</p>
        <p>If you work a second job in NYC, both employers generally withhold New York State and NYC tax on their own payroll. Check <strong>W-4 Step 2</strong> at your main job and review Form IT-2104 for state and city allowances so you do not end up owing tax in April. The calculator models one job at a time.</p>
      `,
    },
    {
      id: 'nyc-paycheck-tax-calculator-deductions',
      title: 'NYC paycheck tax calculator: 401(k), benefits and W-4',
      tocLabel: '401(k), benefits & W-4',
      html: `
        <p>Pre-tax deductions are the most valuable input in an NYC paycheck tax calculator because they can cut three income taxes at once:</p>
        <ul class="check-list">
          <li><strong>Traditional 401(k):</strong> lowers federal, New York State and New York City income tax. It does not lower Social Security, Medicare, PFL or disability. In our $60,000 NYC example, a 5% deferral ($3,000) reduces take-home pay by about $2,365 while putting $3,000 into your account — roughly $635 less in income tax across federal, state and city.</li>
          <li><strong>Health insurance through a Section 125 plan:</strong> lowers income tax at all three levels plus FICA. It also does not reduce PFL or disability, which are calculated on gross wages.</li>
          <li><strong>HSA and FSA contributions:</strong> reduce federal, state, city and FICA withholding when made through payroll. The 2027 HSA limit is $4,500 for self-only coverage and $9,000 for family coverage.</li>
          <li><strong>Roth 401(k) and other post-tax deductions:</strong> do not lower current taxable wages; enter them under “Other post-tax” to see the effect on take-home pay.</li>
        </ul>
        <p>For withholding, most employees submit the federal <strong>Form W-4</strong> and New York's <strong>Form IT-2104</strong>. The IT-2104 tells your employer whether you are a NYC resident and how many state and city allowances to use. If your refund is consistently large, or you owe every year, update both forms with payroll. Our calculator applies a simplified allowance assumption (one federal deduction, standard W-4 entries, no IT-2104 overrides).</p>
      `,
    },
    {
      id: 'adp-paycheck-calculator-nyc',
      title: 'ADP paycheck calculator NYC: what affects your check',
      tocLabel: 'ADP & payroll differences',
      html: `
        <p>Comparing this result with an <strong>ADP paycheck calculator NYC</strong> estimate or your actual pay stub? Check these NYC-specific items first:</p>
        <ul>
          <li><strong>Residency in the payroll system.</strong> Some employers accidentally withhold NYC tax for employees who live in New Jersey or Westchester, or fail to withhold it for remote NYC residents. Your address on file matters.</li>
          <li><strong>IT-2104 allowances.</strong> State and city allowances are separate from federal W-4 entries. A change in allowances moves both the NYS and NYC lines.</li>
          <li><strong>Benefit deductions.</strong> Health, 401(k), commuter benefits, HSA and FSA elections all reduce take-home pay; most also reduce New York taxable wages.</li>
          <li><strong>PFL and disability.</strong> PFL is capped at $451.81 in 2027 and disability at $0.60 per week; payroll systems stop the deduction automatically once the cap is reached.</li>
          <li><strong>Bonuses and commissions.</strong> Supplemental wages can be withheld at special rates — for 2027, New York State's supplemental rate is 11.70% and New York City's is 4.25%, in addition to federal supplemental withholding.</li>
        </ul>
        <p>This tool is independent and not affiliated with ADP. Use our <a href="/adp-salary-paycheck-calculator/">salary paycheck calculator</a> as a second estimate, then ask your payroll team about any line that still does not match.</p>
      `,
    },
  ],
  faqs: [
    {
      question: 'How much is $60,000 after taxes in NYC?',
      answer:
        'A single New York City resident earning $60,000 in 2027 takes home about $45,673.91 a year, or $1,756.69 every two weeks, with no pre-tax deductions. That includes federal income tax of about $4,952, New York State tax of about $2,591, NYC resident tax of about $1,890.69, FICA of $4,590, and PFL plus disability of $302.40.',
    },
    {
      question: 'How much is $100,000 after taxes in NYC?',
      answer:
        'A single NYC resident earning $100,000 takes home about $70,768.65 in 2027, or $2,721.87 every two weeks, with no pre-tax deductions. New York State tax is about $4,767.75, NYC resident tax about $3,441.09, PFL and disability about $483.01, federal income tax about $12,889.50 and FICA $7,650.',
    },
    {
      question: 'Does NYC have a city income tax?',
      answer:
        'Yes. New York City residents pay a city income tax of 3.078% to 3.876% on New York taxable income, in addition to New York State income tax. The city tax applies to residents only; commuters who live outside the five boroughs do not pay it.',
    },
    {
      question: 'Do I pay NYC tax if I live in New Jersey and work in Manhattan?',
      answer:
        'No NYC resident tax. New Jersey residents who work in Manhattan generally pay New York State income tax on the wages, file a New York nonresident return (IT-203), and may claim a credit for the New York tax on their New Jersey return. They do not pay the New York City resident tax.',
    },
    {
      question: 'What is the NY Paid Family Leave rate for 2027?',
      answer:
        'Employees contribute 0.452% of gross wages to New York Paid Family Leave in 2027, up to an annual maximum of $451.81. The deduction is taken after tax and does not reduce federal, state or city income tax.',
    },
    {
      question: 'How much is the NYC disability deduction?',
      answer:
        'New York disability insurance can cost an employee up to 0.5% of wages, capped at $0.60 per week. For a full year that is at most $31.20 (52 weeks). Employers are not required to collect the employee share, and the calculator lets you switch it off.',
    },
    {
      question: 'How much is $25 an hour after taxes in NYC?',
      answer:
        'At $25 an hour and 40 hours a week, gross pay is $52,000 a year. A single NYC resident with no pre-tax deductions takes home about $40,012.73 a year, or $1,538.95 every two weeks, after federal, New York State and NYC taxes, FICA, PFL and disability.',
    },
    {
      question: 'Why is my NYC take-home pay lower than in Texas?',
      answer:
        'At the same $60,000 salary, New York adds state income tax, NYC resident tax and PFL/disability deductions. In our 2027 example those add $4,784.09 a year compared with Texas, which has no state or local income tax. Federal income tax and FICA are the same in both states.',
    },
  ],
  sources: [
    ...COMMON_FEDERAL_SOURCES,
    {
      label: 'New York State Withholding Tax Tables and Methods, NYS-50-T-NYS (1/27)',
      url: 'https://www.tax.ny.gov/forms/publications/2027/wt/nys50-t-nys-127.htm',
    },
    {
      label: 'New York City Withholding Tax Tables and Methods, NYS-50-T-NYC (1/27)',
      url: 'https://www.tax.ny.gov/forms/publications/2027/wt/nys50-t-nyc-127.htm',
    },
    {
      label: 'New York Paid Family Leave: 2027 updates and employee contribution',
      url: 'https://paidfamilyleave.ny.gov/2027',
    },
    {
      label: 'NYSIF: Disability benefits and Paid Family Leave contribution rates',
      url: 'https://ww3.nysif.com/Home/Employer/DBpolicyholder/AboutYourPolicy/DBPremiumRates',
    },
  ],
  related: ['', 'florida-paycheck-calculator', 'adp-salary-paycheck-calculator'],
};

export default nyc;
