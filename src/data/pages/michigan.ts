import type { CalculatorPageData } from '../types';
import { COMMON_FEDERAL_SOURCES, SOURCES } from '../common';

const michigan: CalculatorPageData = {
  slug: 'michigan-paycheck-calculator',
  path: '/michigan-paycheck-calculator/',
  stateKey: 'MI',
  title: 'Michigan Paycheck Calculator 2027 – State & City Tax',
  description:
    'Free Michigan paycheck calculator for 2027. Estimate take-home pay after federal tax, the 4.25% flat state tax, city taxes and FICA.',
  h1: 'Michigan Paycheck Calculator',
  heroLead:
    'Estimate your 2027 Michigan take-home pay in seconds. See federal withholding, the 4.25% state tax, the $6,100 personal exemption and city taxes for Detroit, Grand Rapids or your own municipality.',
  quickAnswer:
    '<p><strong>Michigan taxes wages at a flat 4.25% after a $6,100 personal exemption.</strong> A single Michigan worker earning <strong>$60,000</strong> with no city tax takes home about <strong>$48,167 a year</strong> — roughly <strong>$1,852.59 every two weeks</strong> — after federal income tax, Michigan tax, Social Security and Medicare. A Detroit resident pays an extra 2.4% in city tax.</p>',
  examples: {
    state: 'MI',
    note: 'Single filer, paid every two weeks, no pre-tax deductions. Includes Michigan income tax with one $6,100 personal exemption. City income tax is excluded — enter Detroit, Grand Rapids or a custom rate in the calculator.',
  },
  sections: [
    {
      id: 'what-comes-out-of-michigan-paycheck',
      title: 'What comes out of a Michigan paycheck?',
      tocLabel: 'What comes out of your pay',
      html: `
        <p>Most Michigan paychecks follow the same pattern as the national baseline, with two potential state and local additions:</p>
        <div class="check-grid">
          <div class="check-card"><strong>Federal income tax</strong>IRS Publication 15-T (2027) tables based on your pay, filing status and Form W-4.</div>
          <div class="check-card"><strong>Michigan income tax</strong>A flat 4.25% on wages above the $6,100 personal exemption for each exemption claimed on Form MI-W4.</div>
          <div class="check-card"><strong>City income tax</strong>Twenty-four Michigan cities levy a local income tax. Detroit and Grand Rapids have the best-known rates; most others use 1% for residents and 0.5% for nonresidents.</div>
          <div class="check-card"><strong>FICA and benefits</strong>Social Security (6.2% up to $192,300), Medicare (1.45% plus 0.9% above $200,000), plus 401(k), health, HSA and other deductions.</div>
        </div>
        <p>Outside those cities, a Michigan paycheck calculator only needs federal tax, the flat state rate and FICA. Inside Detroit or Grand Rapids, the local line changes the answer by hundreds or thousands of dollars a year.</p>
      `,
    },
    {
      id: 'michigan-income-tax-rate-2027',
      title: 'Michigan income tax rate and exemption for 2027',
      tocLabel: 'Michigan rate & exemption',
      html: `
        <p>Michigan uses a <strong>flat 4.25% income tax</strong> for 2027. There are no graduated brackets: every dollar above the exemption is taxed at the same rate. The <strong>personal exemption is $6,100</strong> per exemption for 2027, up from $5,900 in 2026.</p>
        <p>For withholding, Michigan starts from federal taxable wages and subtracts the personal exemption. A single worker with one exemption earning $60,000 has $53,900 of Michigan taxable wages, so state withholding is about $53,900 × 4.25% = <strong>$2,290.75</strong>. A married worker filing jointly with two exemptions uses a $12,200 exemption.</p>
        <div class="table-wrap"><table>
          <thead><tr><th>Michigan payroll item</th><th>2027 value</th><th>Notes</th></tr></thead>
          <tbody>
            <tr><td>State income tax rate</td><td class="num">4.25% flat</td><td>Same rate for all filing statuses and income levels.</td></tr>
            <tr><td>Personal exemption</td><td class="num">$6,100 each</td><td>Claimed on Form MI-W4; one for single, two for married filing jointly in this calculator.</td></tr>
            <tr><td>State withholding form</td><td>Form MI-W4</td><td>Separate from the federal W-4; without one, withhold with no exemptions.</td></tr>
            <tr><td>City income tax</td><td>0% to 2.4%</td><td>Depends on where you live and work; 24 cities levy a tax.</td></tr>
            <tr><td>Social Security wage base</td><td class="num">$192,300</td><td>6.2% employee rate; maximum $11,922.60 in 2027.</td></tr>
            <tr><td>401(k) employee limit</td><td class="num">$25,500</td><td>Traditional contributions reduce federal and Michigan income tax, not FICA.</td></tr>
          </tbody>
        </table></div>
      `,
    },
    {
      id: 'michigan-city-income-tax',
      title: 'Michigan city income taxes: Detroit, Grand Rapids and more',
      tocLabel: 'City income taxes',
      html: `
        <p>Michigan is one of the few states where many cities levy their own income tax. Employers generally withhold the <strong>work city's nonresident rate</strong> from nonresidents and the <strong>resident rate</strong> from residents. If you live in one taxing city and work in another, you may owe your home city on its annual return, often with a credit for tax paid to the work city.</p>
        <div class="table-wrap"><table>
          <thead><tr><th>City</th><th>Resident rate</th><th>Nonresident rate</th></tr></thead>
          <tbody>
            <tr><td>Detroit</td><td class="num">2.40%</td><td class="num">1.20%</td></tr>
            <tr><td>Grand Rapids</td><td class="num">1.50%</td><td class="num">0.75%</td></tr>
            <tr><td>Highland Park</td><td class="num">2.00%</td><td class="num">1.00%</td></tr>
            <tr><td>Saginaw</td><td class="num">1.50%</td><td class="num">0.75%</td></tr>
            <tr><td>Most other taxing cities</td><td class="num">1.00%</td><td class="num">0.50%</td></tr>
          </tbody>
        </table></div>
        <p>At $60,000 of gross wages, a Detroit resident pays about <strong>$1,440</strong> in city tax, while a Detroit nonresident who works in the city pays about $720. For a Detroit resident, total taxes rise to about $13,272.75 and take-home pay falls to about <strong>$46,727.25</strong>, or <strong>$1,797.20 every two weeks</strong>. A Grand Rapids resident pays about $900 on the same salary.</p>
        <p class="note">City taxable wages are not always identical to gross pay — Detroit, for example, has its own exemption rules. This calculator applies the city rate to gross wages as a practical estimate. Check with your city's income tax office for exact withholding.</p>
      `,
    },
    {
      id: 'michigan-paycheck-calculator-examples',
      title: 'Michigan paycheck calculator: take-home examples for 2027',
      tocLabel: 'Take-home pay examples',
      html: `
        <p>These estimates are for a single worker with one $6,100 exemption, no pre-tax deductions and <strong>no city income tax</strong>:</p>
        {{EXAMPLES_TABLE}}
        <p>Michigan's state tax is simple to plan around: each additional $1,000 of wages above the exemption costs about $42.50 in state tax. The larger swings come from city taxes and pre-tax benefits. Adding a 2.4% Detroit resident tax on a $75,000 salary, for example, costs $1,800 a year on top of the state and federal amounts.</p>
      `,
    },
    {
      id: 'michigan-hourly-paycheck-calculator',
      title: 'Michigan hourly paycheck calculator and overtime',
      tocLabel: 'Hourly pay & overtime',
      html: `
        <p>Use the <strong>Hourly</strong> toggle for an hourly schedule. Enter your rate, regular hours and any overtime or double-time hours. At $25 an hour and 40 hours a week, gross pay is $52,000. A single Michigan worker with one exemption and no city tax keeps about <strong>$42,079.25 a year</strong>, or <strong>$1,618.43 every two weeks</strong>, after federal and Michigan income tax, Social Security and Medicare.</p>
        <p>Most Michigan employees covered by the federal FLSA earn 1.5 times their regular rate after 40 hours in a workweek. Overtime is taxed like regular wages, and if you live or work in a taxing Michigan city, city income tax generally applies to overtime pay as well.</p>
      `,
    },
    {
      id: 'michigan-401k-benefits-w4',
      title: '401(k), benefits, W-4 and MI-W4 in Michigan',
      tocLabel: '401(k), benefits & forms',
      html: `
        <p>Michigan withholding begins with federal taxable wages, so pre-tax benefits generally lower both federal and state income tax:</p>
        <ul class="check-list">
          <li><strong>Traditional 401(k):</strong> reduces federal and Michigan income tax, but not Social Security or Medicare. City tax typically applies to gross wages, so the local tax may not fall.</li>
          <li><strong>Health insurance through a Section 125 plan:</strong> lowers federal and Michigan income tax plus FICA. City treatment varies.</li>
          <li><strong>HSA and FSA contributions:</strong> lower federal and Michigan income tax and FICA when made through payroll.</li>
          <li><strong>Roth 401(k) and other post-tax deductions:</strong> do not lower current income tax.</li>
        </ul>
        <p>Keep an eye on two forms: the federal <strong>W-4</strong> for federal withholding and Michigan's <strong>MI-W4</strong> for state exemptions. If you live or work in a city with an income tax, your employer may also ask for that city's withholding certificate. This calculator assumes one MI-W4 exemption for single or head of household filers and two for married filing jointly.</p>
      `,
    },
    {
      id: 'adp-michigan-paycheck-calculator',
      title: 'ADP Michigan paycheck calculator: why numbers differ',
      tocLabel: 'ADP & payroll differences',
      html: `
        <p>Comparing this page with an <strong>ADP Michigan paycheck calculator</strong> estimate or your pay stub? These are the usual reasons for a mismatch:</p>
        <ul>
          <li><strong>City tax.</strong> Your payroll system may withhold for your work city or your home city at a different rate, or apply a city-specific exemption that this calculator does not model.</li>
          <li><strong>MI-W4 exemptions.</strong> Missing or outdated MI-W4 forms can change state withholding by hundreds of dollars a year.</li>
          <li><strong>Benefits.</strong> 401(k), health, HSA and FSA elections reduce federal and state withholding; if they are not entered here, take-home pay will look too high.</li>
          <li><strong>Rounding and supplemental pay.</strong> Bonuses, commissions and mid-year changes can shift withholding from one paycheck to the next.</li>
        </ul>
        <p>Our tool is independent and not affiliated with ADP. For a salary-focused comparison, try the <a href="/adp-salary-paycheck-calculator/">ADP salary paycheck calculator</a>.</p>
      `,
    },
  ],
  faqs: [
    {
      question: 'How much is $60,000 after taxes in Michigan?',
      answer:
        'A single Michigan worker with one $6,100 exemption, no pre-tax deductions and no city income tax takes home about $48,167.25 in 2027, or $1,852.59 every two weeks. Michigan income tax is about $2,290.75, federal income tax about $4,952, Social Security $3,720 and Medicare $870.',
    },
    {
      question: 'How much is $100,000 after taxes in Michigan?',
      answer:
        'A single Michigan worker earning $100,000 with no city tax and no pre-tax deductions keeps about $75,469.75 in 2027, or $2,902.68 every two weeks. Michigan income tax is about $3,990.75, federal income tax about $12,889.50, Social Security $6,200 and Medicare $1,450.',
    },
    {
      question: 'What is the 2027 Michigan personal exemption?',
      answer:
        'The 2027 Michigan personal exemption is $6,100 per exemption, up from $5,900 in 2026. A single filer with one exemption subtracts $6,100 before applying the 4.25% state rate; a married couple filing jointly with two exemptions subtracts $12,200.',
    },
    {
      question: 'Does Detroit have an income tax?',
      answer:
        'Yes. Detroit residents pay 2.4% city income tax on taxable wages, and nonresidents who work in Detroit pay 1.2%. At $60,000 of gross wages, that is about $1,440 for a resident or $720 for a nonresident who works in the city.',
    },
    {
      question: 'How much is Grand Rapids income tax?',
      answer:
        'Grand Rapids residents pay 1.5% city income tax on wages, and nonresidents who work in Grand Rapids pay 0.75%. On $60,000 of gross wages, that is about $900 for a resident or $450 for a nonresident working in the city.',
    },
    {
      question: 'Does a 401(k) reduce Michigan income tax?',
      answer:
        'Yes. Traditional 401(k) contributions lower federal and Michigan income tax for withholding because Michigan starts from federal taxable wages. They do not reduce Social Security or Medicare. City income tax often applies to gross wages, so local tax may not change.',
    },
    {
      question: 'How much is $25 an hour after taxes in Michigan?',
      answer:
        'At $25 an hour and 40 hours a week, gross pay is $52,000 a year. A single Michigan worker with one exemption and no city income tax takes home about $42,079.25 a year, or $1,618.43 every two weeks, in 2027.',
    },
    {
      question: 'How is overtime taxed in Michigan?',
      answer:
        'Overtime is taxed like regular wages. Most covered employees earn 1.5 times their regular rate after 40 hours in a workweek under federal law. Overtime pay is subject to federal and Michigan income tax, FICA, and city income tax where you live or work in a taxing city.',
    },
  ],
  sources: [
    ...COMMON_FEDERAL_SOURCES,
    {
      label: 'Michigan Department of Treasury: Withholding Tax Information by Calendar Year',
      url: 'https://www.michigan.gov/taxes/business-taxes/withholding/calendar-year-tax-information',
    },
    {
      label: 'Michigan Department of Treasury: Which cities impose an income tax?',
      url: 'https://www.michigan.gov/taxes/citytax/what-cities-impose-an-income-tax',
    },
    {
      label: 'City of Grand Rapids: Other Michigan cities with income tax',
      url: 'https://www.grandrapidsmi.gov/departments/fiscal-services/income-tax/other-michigan-cities-with-income-tax/',
    },
    SOURCES.dolOvertime,
  ],
  related: ['', 'ohio-paycheck-calculator', 'adp-salary-paycheck-calculator'],
};

export default michigan;
