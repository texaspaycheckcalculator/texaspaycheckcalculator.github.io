import type { CalculatorPageData } from '../types';
import { COMMON_FEDERAL_SOURCES, SOURCES } from '../common';

const ohio: CalculatorPageData = {
  slug: 'ohio-paycheck-calculator',
  path: '/ohio-paycheck-calculator/',
  stateKey: 'OH',
  title: 'Ohio Paycheck Calculator 2027 – State, City & School Tax',
  description:
    'Free Ohio paycheck calculator for 2027. Estimate take-home pay after federal tax, Ohio withholding, city and school district taxes, and FICA.',
  h1: 'Ohio Paycheck Calculator',
  heroLead:
    'Ohio paychecks can carry three layers of income tax: federal, state and local. Enter your salary, city and school district rate to see a realistic 2027 take-home estimate.',
  quickAnswer:
    '<p><strong>Ohio withholds state tax plus local city and school district taxes where they apply.</strong> A single Ohio worker earning <strong>$60,000</strong> with no city or school district tax takes home about <strong>$49,046 a year</strong> — roughly <strong>$1,886.37 every two weeks</strong> — after federal tax, Ohio withholding, Social Security and Medicare. A 2.5% city tax such as Columbus adds about $1,500 a year.</p>',
  examples: {
    state: 'OH',
    note: 'Single filer, paid every two weeks, no pre-tax deductions. Includes Ohio state withholding with one IT-4 exemption ($650) but no city or school district income tax. Add your local rate in the calculator to see the local impact.',
  },
  sections: [
    {
      id: 'what-comes-out-of-ohio-paycheck',
      title: 'What comes out of an Ohio paycheck?',
      tocLabel: 'What comes out of your pay',
      html: `
        <p>Ohio is one of the more layered paycheck states because local taxes are common. A typical Ohio pay stub can include:</p>
        <div class="check-grid">
          <div class="check-card"><strong>Federal income tax</strong>IRS Publication 15-T (2027) tables based on your pay, filing status and Form W-4.</div>
          <div class="check-card"><strong>Ohio state income tax</strong>Withheld using three 2027 bands (1.6% to 3.4%) after $650 for each exemption on Form IT-4.</div>
          <div class="check-card"><strong>City income tax</strong>Most Ohio cities levy 1.5% to 2.75% on wages earned in the city; residents may also owe their home city, usually with a credit for tax paid where they work.</div>
          <div class="check-card"><strong>School district income tax</strong>Applies only if you live in a school district with an income tax. Rates are set district by district and are based on your residence.</div>
        </div>
        <p>On top of those come Social Security and Medicare, plus any benefits you elected. Because local rates vary by address, an Ohio paycheck calculator without a local field can only give you part of the picture.</p>
      `,
    },
    {
      id: 'ohio-income-tax-withholding-2027',
      title: 'Ohio income tax withholding and brackets for 2027',
      tocLabel: 'Ohio withholding brackets',
      html: `
        <p>Ohio uses a percentage-method withholding formula with three annual bands. The tables effective August 1, 2026 remain in use for 2027. Your employer subtracts <strong>$650 per exemption</strong> claimed on Form IT-4 (line 4), then applies these rates to annualized wages:</p>
        <div class="table-wrap"><table>
          <thead><tr><th>Annual taxable wages after exemptions</th><th>Withholding rate</th><th>Base tax at bracket start</th></tr></thead>
          <tbody>
            <tr><td>$0 – $26,050</td><td class="num">1.60%</td><td class="num">$0</td></tr>
            <tr><td>$26,050 – $100,000</td><td class="num">2.99%</td><td class="num">$416.80</td></tr>
            <tr><td>Over $100,000</td><td class="num">3.40%</td><td class="num">$2,627.91</td></tr>
          </tbody>
        </table></div>
        <p>For a single worker earning $60,000 with one exemption, taxable wages for withholding are $59,350. Ohio withholding is $416.80 + 2.99% × ($59,350 − $26,050), which equals about <strong>$1,412.47</strong> a year. A married worker filing jointly with two exemptions pays slightly less.</p>
        <div class="callout"><div><p><strong>Withholding is not the final tax.</strong> Ohio's withholding tables are designed to approximate the tax after credits on the annual return. The actual tax on the Ohio return may differ slightly; your employer's withholding is still the amount that affects your paycheck during the year.</p></div></div>
      `,
    },
    {
      id: 'ohio-city-and-school-district-tax',
      title: 'Ohio city income tax and school district tax',
      tocLabel: 'City & school district taxes',
      html: `
        <p>Local taxes are where two Ohio workers with the same salary can take home very different amounts. City income tax is usually withheld for the city where you <strong>work</strong>. If you live in another taxing city, that city may also tax your wages, usually with a credit for tax paid to the work city up to the home city's rate. School district income tax is based on where you <strong>live</strong>.</p>
        <div class="table-wrap"><table>
          <thead><tr><th>City (2027 calculator preset)</th><th>Rate</th><th>Typical withholding</th></tr></thead>
          <tbody>
            <tr><td>Columbus</td><td class="num">2.50%</td><td>On wages earned in Columbus</td></tr>
            <tr><td>Cleveland</td><td class="num">2.50%</td><td>On wages earned in Cleveland</td></tr>
            <tr><td>Cincinnati</td><td class="num">1.80%</td><td>On wages earned in Cincinnati</td></tr>
            <tr><td>Toledo</td><td class="num">2.50%</td><td>On wages earned in Toledo</td></tr>
            <tr><td>Dayton</td><td class="num">2.50%</td><td>On wages earned in Dayton</td></tr>
            <tr><td>Akron</td><td class="num">2.50%</td><td>On wages earned in Akron</td></tr>
            <tr><td>Youngstown</td><td class="num">2.75%</td><td>On wages earned in Youngstown</td></tr>
          </tbody>
        </table></div>
        <p>These are presets for common cities, not a complete list — Ohio has hundreds of municipalities and many use RITA or CCA to collect tax. Use “Other city” to enter your own rate. School district rates vary widely, so enter your district's rate from the Ohio Department of Taxation's 2027 list if you live in a taxing district.</p>
        <p>At $60,000 in Columbus with no school district tax, the 2.5% city tax is <strong>$1,500</strong>. Total taxes rise to about $12,454.47 and take-home pay falls to about <strong>$47,545.53</strong>, or <strong>$1,828.67 every two weeks</strong>. If you live in a suburb with a 1% school district tax, add about $600 a year.</p>
        <p class="note">This calculator estimates city and school taxes on gross wages. Actual local taxable wages can differ because cities add back some pre-tax deductions, and residents who work in another city may owe a balance to their home city.</p>
      `,
    },
    {
      id: 'ohio-paycheck-calculator-examples',
      title: 'Ohio paycheck calculator: take-home examples for 2027',
      tocLabel: 'Take-home pay examples',
      html: `
        <p>These estimates are for a single worker with one IT-4 exemption, no pre-tax deductions and <strong>no city or school district tax</strong>:</p>
        {{EXAMPLES_TABLE}}
        <p>Adding a local tax is simple in the calculator: choose your city or enter a rate. At $60,000, every 0.5% of local tax costs $300 a year, or about $11.54 per biweekly paycheck. Over a career, the difference between a 1.5% and 2.5% city rate is real money — worth checking before you accept a job across town.</p>
      `,
    },
    {
      id: 'ohio-hourly-paycheck-calculator',
      title: 'Ohio hourly paycheck calculator and overtime',
      tocLabel: 'Hourly pay & overtime',
      html: `
        <p>Switch to <strong>Hourly</strong> to use the calculator for an hourly schedule. Enter your rate, regular hours and any overtime or double-time hours. For example, $25 an hour at 40 hours a week gives $52,000 of gross pay. A single Ohio worker with one exemption and no local tax keeps about <strong>$42,856.73 a year</strong>, or <strong>$1,648.34 every two weeks</strong>, after federal and Ohio withholding, Social Security and Medicare.</p>
        <p>Most Ohio employees covered by the FLSA earn 1.5 times their regular rate for hours over 40 in a workweek. Overtime is taxed like regular wages for federal, state and local purposes. If you work in a city with a 2.5% income tax, that tax generally applies to overtime pay too, because the local base usually starts from gross wages rather than federal taxable wages.</p>
      `,
    },
    {
      id: 'ohio-401k-benefits-w4',
      title: '401(k), benefits, W-4 and IT-4 in Ohio',
      tocLabel: '401(k), benefits & forms',
      html: `
        <p>Ohio's state withholding starts from federal taxable wages, so pre-tax benefits have a predictable effect:</p>
        <ul class="check-list">
          <li><strong>Traditional 401(k):</strong> lowers federal and Ohio state income tax, but not Social Security or Medicare. City tax generally still applies to gross pay, so a 401(k) may not reduce city withholding.</li>
          <li><strong>Health insurance through a Section 125 plan:</strong> lowers federal and Ohio income tax plus FICA. City tax treatment can vary, so check with your payroll department.</li>
          <li><strong>HSA and FSA:</strong> reduce federal and Ohio income tax plus FICA when taken through payroll; local tax impact depends on the city.</li>
          <li><strong>Roth 401(k) and post-tax deductions:</strong> do not lower current income tax.</li>
        </ul>
        <p>Three forms can matter in Ohio: the federal <strong>W-4</strong>, Ohio's <strong>IT-4</strong> for state exemptions (default is zero exemptions if you do not submit one, which means more withholding), and a city or school district withholding certificate where required. This calculator assumes one IT-4 exemption for single or head of household filers and two for married filing jointly.</p>
      `,
    },
    {
      id: 'adp-ohio-paycheck-calculator',
      title: 'ADP Ohio paycheck calculator: what to check',
      tocLabel: 'ADP & payroll differences',
      html: `
        <p>If an <strong>ADP Ohio paycheck calculator</strong> result differs from this estimate, local taxes and exemptions are usually the reason:</p>
        <ul>
          <li><strong>Work city vs home city.</strong> Your employer withholds for the city where you work. If you live in a different taxing city, you may owe your home city on its annual return, with a credit for tax paid to the work city.</li>
          <li><strong>School district tax.</strong> It depends on your home address. A move across the street can change your school district rate.</li>
          <li><strong>IT-4 exemptions.</strong> Claiming zero exemptions (or never filing an IT-4) increases Ohio withholding. Allowances for a spouse or dependents reduce it.</li>
          <li><strong>Pre-tax benefits and rounding.</strong> 401(k), health, HSA and FSA elections affect federal and state withholding; local taxable wages may differ.</li>
        </ul>
        <p>Our tool is independent and not affiliated with ADP. Use the <a href="/adp-salary-paycheck-calculator/">salary paycheck calculator</a> for a second estimate, and confirm your local rate with your payroll team or the Ohio Department of Taxation's municipal tax lookup.</p>
      `,
    },
  ],
  faqs: [
    {
      question: 'How much is $60,000 after taxes in Ohio?',
      answer:
        'A single Ohio worker with one IT-4 exemption, no pre-tax deductions and no city or school district tax takes home about $49,045.53 in 2027, or $1,886.37 every two weeks. Ohio withholding is about $1,412.47, federal income tax about $4,952, Social Security $3,720 and Medicare $870. A 2.5% city tax would reduce take-home pay by about $1,500 a year.',
    },
    {
      question: 'How much is $100,000 after taxes in Ohio?',
      answer:
        'A single Ohio worker earning $100,000 with no local tax and no pre-tax deductions keeps about $76,852.03 in 2027, or $2,955.85 every two weeks. Ohio withholding is about $2,608.47, federal income tax about $12,889.50, Social Security $6,200 and Medicare $1,450.',
    },
    {
      question: 'Does Ohio have city income tax?',
      answer:
        'Yes. Most Ohio cities levy a municipal income tax, typically between 1.5% and 2.75%. Employers usually withhold for the city where you work. If you live in another taxing city, you may owe your home city on its annual return, with a credit for tax paid to the work city.',
    },
    {
      question: 'What are the 2027 Ohio withholding rates?',
      answer:
        'Ohio withholding uses three bands in 2027: 1.6% on annual taxable wages up to $26,050, 2.99% from $26,050 to $100,000, and 3.4% above $100,000. Each IT-4 exemption is worth $650 a year and is subtracted before applying the rates.',
    },
    {
      question: 'How much is Ohio school district income tax?',
      answer:
        'Rates vary by school district and are set by voters. Many districts with an income tax use rates around 0.5% to 2%, but your exact rate depends on where you live. Enter your district rate in the calculator or check the Ohio Department of Taxation list for 2027.',
    },
    {
      question: 'How much is $25 an hour after taxes in Ohio?',
      answer:
        'At $25 an hour and 40 hours a week, gross pay is $52,000 a year. A single Ohio worker with one exemption and no city or school district tax takes home about $42,856.73 a year, or $1,648.34 every two weeks, in 2027.',
    },
    {
      question: 'Does a 401(k) reduce Ohio income tax?',
      answer:
        'Yes. Traditional 401(k) contributions lower federal and Ohio state income tax for withholding because Ohio starts from federal taxable wages. They do not reduce Social Security or Medicare. City income tax often applies to gross wages, so a 401(k) may not lower city withholding.',
    },
    {
      question: 'How is overtime taxed in Ohio?',
      answer:
        'Overtime is taxed like regular wages. Most covered employees earn 1.5 times their regular rate after 40 hours in a workweek under federal law. Overtime pay is subject to federal and Ohio withholding, FICA, and generally city income tax where you work.',
    },
  ],
  sources: [
    ...COMMON_FEDERAL_SOURCES,
    {
      label: 'Ohio Department of Taxation: Employer Withholding',
      url: 'https://tax.ohio.gov/business/employer-withholding',
    },
    {
      label: 'Ohio Employer Withholding Taxes: Percentage Method (effective August 1, 2026)',
      url: 'https://dam.assets.ohio.gov/image/upload/tax.ohio.gov/employer_withholding/2026%20Withholding%20Tables/WHT_PercentageMethod_2026.pdf',
    },
    {
      label: 'Ohio Department of Taxation: School Districts with an Income Tax for 2027',
      url: 'https://dam.assets.ohio.gov/image/upload/tax.ohio.gov/employer_withholding/2026-2027%20NYP%20Updates/School_Districts_2027.pdf',
    },
    SOURCES.dolOvertime,
  ],
  related: ['', 'michigan-paycheck-calculator', 'adp-salary-paycheck-calculator'],
};

export default ohio;
