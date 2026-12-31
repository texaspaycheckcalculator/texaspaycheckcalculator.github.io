import type { CalculatorPageData } from '../types';
import { COMMON_FEDERAL_SOURCES, SOURCES } from '../common';

const colorado: CalculatorPageData = {
  slug: 'colorado-paycheck-calculator',
  path: '/colorado-paycheck-calculator/',
  stateKey: 'CO',
  title: 'Colorado Paycheck Calculator 2027 – Tax Brackets & FAMLI',
  description:
    'Free Colorado paycheck calculator for 2027. Estimate take-home pay after federal tax, the new graduated Colorado brackets, FAMLI and FICA.',
  h1: 'Colorado Paycheck Calculator',
  heroLead:
    'Colorado changed its income tax for 2027. This calculator combines the new graduated state brackets, the FAMLI employee premium, federal withholding and FICA so you can see your real 2027 take-home estimate.',
  quickAnswer:
    '<p><strong>Colorado’s 2027 income tax uses six graduated rates from 3.7% to 8.4%</strong>, plus a 0.43% employee FAMLI premium. A single Colorado worker earning <strong>$60,000</strong> takes home about <strong>$48,036 a year</strong> — roughly <strong>$1,847.54 every two weeks</strong> — after federal tax, Colorado tax, FAMLI, Social Security and Medicare.</p>',
  examples: {
    state: 'CO',
    note: 'Single filer, paid every two weeks, no pre-tax deductions. Includes the 2027 Colorado graduated income tax, the $5,500 withholding allowance and the 0.43% employee FAMLI premium. Local occupational privilege taxes are not included.',
  },
  sections: [
    {
      id: 'what-comes-out-of-colorado-paycheck',
      title: 'What comes out of a Colorado paycheck?',
      tocLabel: 'What comes out of your pay',
      html: `
        <p>A 2027 Colorado paycheck has five possible tax or program lines before benefits and other deductions:</p>
        <div class="check-grid">
          <div class="check-card"><strong>Federal income tax</strong>IRS Publication 15-T (2027) percentage-method withholding based on your pay, filing status and Form W-4.</div>
          <div class="check-card"><strong>Colorado income tax</strong>A new six-bracket graduated schedule for 2027, ranging from 3.7% to 8.4%, after the Colorado withholding allowance.</div>
          <div class="check-card"><strong>FAMLI premium</strong>The employee share of Colorado's Family and Medical Leave Insurance program is 0.43% of gross wages in 2027, up to the Social Security wage cap.</div>
          <div class="check-card"><strong>FICA</strong>Social Security at 6.2% up to $192,300 and Medicare at 1.45%, plus 0.9% on wages above $200,000.</div>
        </div>
        <p>Unlike Ohio or Michigan, Colorado does not have broad city or county income taxes on wages. A few cities, such as Denver, charge flat occupational privilege taxes on employers and employees; those amounts are small and are not part of this calculator. For most workers, the state income tax and FAMLI are the only non-federal lines that matter.</p>
      `,
    },
    {
      id: 'colorado-income-tax-brackets-2027',
      title: 'Colorado income tax brackets for 2027',
      tocLabel: '2027 Colorado brackets',
      html: `
        <p>Colorado voters approved <strong>Amendment 87</strong> in November 2026, replacing the state's flat 4.4% income tax with a graduated schedule starting in tax year 2027. The Colorado Department of Revenue finalized the 2027 withholding formula (Form DR 1098) using the same brackets. The rates below apply to all filing statuses; filing status affects the annual withholding allowance instead.</p>
        <div class="table-wrap"><table>
          <thead><tr><th>Colorado taxable wages (after allowance)</th><th>Tax rate</th></tr></thead>
          <tbody>
            <tr><td>$0 – $25,000</td><td class="num">3.70%</td></tr>
            <tr><td>$25,000 – $100,000</td><td class="num">4.20%</td></tr>
            <tr><td>$100,000 – $500,000</td><td class="num">4.40%</td></tr>
            <tr><td>$500,000 – $750,000</td><td class="num">7.40%</td></tr>
            <tr><td>$750,000 – $1,000,000</td><td class="num">7.90%</td></tr>
            <tr><td>Over $1,000,000</td><td class="num">8.40%</td></tr>
          </tbody>
        </table></div>
        <p><strong>2027 Colorado withholding allowance:</strong> $5,500 for single or married filing separately, $11,000 for married filing jointly, and $8,500 for head of household. It is subtracted from annual wages before the brackets are applied.</p>
        <p>At $60,000 with the single allowance, Colorado taxable wages are $54,500. Tax is $925 plus 4.2% of the amount over $25,000: $925 + $1,239 = <strong>$2,164</strong>. At $40,000 the state tax is $1,324; at $100,000 it is $3,844. Most Colorado workers stay in the 3.7% or 4.2% bracket.</p>
        <div class="callout"><div><p><strong>New for 2027:</strong> if you are comparing your 2027 paycheck with 2026, expect a slightly lower Colorado income tax at typical salaries under $500,000, offset in part by the separate FAMLI premium described below.</p></div></div>
      `,
    },
    {
      id: 'colorado-famli-premium-2027',
      title: 'Colorado FAMLI premium on your paycheck',
      tocLabel: 'FAMLI premium',
      html: `
        <p>Colorado's Family and Medical Leave Insurance (FAMLI) program is funded by payroll premiums. For 2027, the total premium is <strong>0.86% of covered wages</strong>, down from 0.88% in 2026. Most employers split it evenly with employees:</p>
        <div class="table-wrap"><table>
          <thead><tr><th>FAMLI detail</th><th>2027 rule</th></tr></thead>
          <tbody>
            <tr><td>Total premium rate</td><td class="num">0.86%</td></tr>
            <tr><td>Employee share</td><td class="num">0.43% of gross wages</td></tr>
            <tr><td>Employer share (10+ employees)</td><td class="num">0.43%</td></tr>
            <tr><td>Wage cap</td><td class="num">$192,300 (2027 Social Security wage base)</td></tr>
            <tr><td>Maximum employee premium</td><td class="num">$826.89 per year</td></tr>
            <tr><td>Tax treatment</td><td>Post-tax payroll deduction; does not reduce federal or Colorado taxable income. Reported in Box 14 of your W-2.</td></tr>
          </tbody>
        </table></div>
        <p>FAMLI is based on <strong>gross wages</strong>, so a traditional 401(k), health insurance or HSA does not lower the premium. At $60,000, the employee share is $258 a year, or about $9.92 per biweekly paycheck. At $100,000 it is $430 a year. Once wages reach $192,300, the employee premium stops at $826.89.</p>
        <p>Employers with fewer than 10 employees nationwide do not owe the employer share, but they still withhold the employee's 0.43%. Some employers choose to cover the employee share as a benefit — if yours does, your actual take-home pay will be higher than this estimate.</p>
      `,
    },
    {
      id: 'colorado-paycheck-calculator-examples',
      title: 'Colorado paycheck calculator: take-home examples for 2027',
      tocLabel: 'Take-home pay examples',
      html: `
        <p>These estimates are for a single worker paid every two weeks, with no pre-tax deductions, using the 2027 Colorado brackets and a 0.43% FAMLI deduction:</p>
        {{EXAMPLES_TABLE}}
        <p>For a $60,000 salary, Colorado income tax takes about $2,164 and FAMLI about $258, for a combined state cost of roughly $2,422. That is about 4% of gross pay. Wages above $500,000 face the new 7.4% to 8.4% top rates, while typical salaries stay in the 3.7% to 4.4% range.</p>
      `,
    },
    {
      id: 'colorado-hourly-paycheck-calculator',
      title: 'Colorado hourly paycheck calculator and overtime',
      tocLabel: 'Hourly pay & overtime',
      html: `
        <p>Switch to <strong>Hourly</strong> to estimate an hourly schedule. Enter your rate, regular hours and any overtime or double-time hours. At $25 an hour and 40 hours a week, gross pay is $52,000. A single Colorado worker with no pre-tax deductions keeps about <strong>$41,978.40 a year</strong>, or <strong>$1,614.55 every two weeks</strong>, after federal tax, Colorado income tax of about $1,828, FAMLI of about $223.60, Social Security and Medicare.</p>
        <p>Most Colorado employees covered by the federal FLSA earn 1.5 times their regular rate after 40 hours in a workweek. Colorado wage law also has daily overtime rules for certain jobs, such as some retail, food service and health care workers, so your actual overtime could be higher than a federal-only calculation. Overtime pay is taxed like regular wages, and FAMLI applies to the extra gross wages.</p>
      `,
    },
    {
      id: 'colorado-401k-benefits-w4',
      title: '401(k), HSA and W-4 details in Colorado',
      tocLabel: '401(k), benefits & W-4',
      html: `
        <ul class="check-list">
          <li><strong>Traditional 401(k):</strong> lowers federal and Colorado income tax, but not Social Security, Medicare or FAMLI. The 2027 employee 401(k) limit is $25,500.</li>
          <li><strong>Health insurance through a Section 125 plan:</strong> lowers federal and Colorado income tax plus FICA. FAMLI is still withheld on gross wages.</li>
          <li><strong>HSA and FSA contributions:</strong> lower federal and Colorado income tax plus FICA when made through payroll. FAMLI is unaffected.</li>
          <li><strong>Roth 401(k) and post-tax deductions:</strong> do not lower current taxable wages.</li>
        </ul>
        <p>Your employer uses the federal <strong>Form W-4</strong> for federal withholding and Colorado's <strong>Form DR 0004</strong> for state withholding. If you do not file a DR 0004, Colorado uses the standard allowance for your W-4 filing status, which is what this calculator assumes. A DR 0004 can adjust your Colorado allowance or add a flat extra amount per paycheck. The 2027 form also added a line for tax credits.</p>
      `,
    },
    {
      id: 'adp-colorado-paycheck-calculator',
      title: 'ADP Colorado paycheck calculator: why estimates vary',
      tocLabel: 'ADP & payroll differences',
      html: `
        <p>If an <strong>ADP Colorado paycheck calculator</strong> result or your pay stub does not match this page, check these items:</p>
        <ul>
          <li><strong>2027 tax table updates.</strong> Payroll systems had to update for Colorado's new graduated withholding schedule. A stub using 2026 flat-rate logic will not match a 2027 estimate.</li>
          <li><strong>FAMLI rate.</strong> The employee share is 0.43% in 2027, down from 0.44% in 2026. If your employer covers the employee share, your take-home pay is higher.</li>
          <li><strong>DR 0004 allowances.</strong> Head of household, credits or an extra withholding request change the state line.</li>
          <li><strong>Local taxes and benefits.</strong> Denver-area occupational privilege taxes, 401(k), health, HSA and FSA elections all affect take-home pay.</li>
        </ul>
        <p>Our tool is independent and not affiliated with ADP. Use the <a href="/adp-salary-paycheck-calculator/">salary paycheck calculator</a> for a second estimate and ask your payroll team about any remaining gap.</p>
      `,
    },
  ],
  faqs: [
    {
      question: 'How much is $60,000 after taxes in Colorado?',
      answer:
        'A single Colorado worker earning $60,000 in 2027 takes home about $48,036 a year, or $1,847.54 every two weeks, with no pre-tax deductions. Colorado income tax is about $2,164, the FAMLI employee premium is $258, federal income tax is about $4,952, Social Security is $3,720 and Medicare is $870.',
    },
    {
      question: 'How much is $100,000 after taxes in Colorado?',
      answer:
        'A single Colorado worker earning $100,000 with no pre-tax deductions keeps about $75,186.50 in 2027, or $2,891.79 every two weeks. Colorado income tax is about $3,844, FAMLI is $430, federal income tax is about $12,889.50, Social Security is $6,200 and Medicare is $1,450.',
    },
    {
      question: 'What is the Colorado FAMLI employee rate for 2027?',
      answer:
        'Employees pay 0.43% of gross wages toward FAMLI in 2027, half of the 0.86% total premium. The wage cap is $192,300, so the maximum employee premium is $826.89 a year. FAMLI is a post-tax deduction and does not reduce federal or Colorado taxable income.',
    },
    {
      question: 'Did Colorado switch to a graduated income tax?',
      answer:
        'Yes. Colorado voters approved Amendment 87 in November 2026. Starting with tax year 2027, the state replaced its 4.4% flat income tax with six graduated rates from 3.7% to 8.4%. The Colorado Department of Revenue finalized the 2027 withholding formula using those brackets.',
    },
    {
      question: 'What are the 2027 Colorado income tax brackets?',
      answer:
        'The 2027 brackets are 3.7% up to $25,000 of Colorado taxable wages, 4.2% from $25,000 to $100,000, 4.4% from $100,000 to $500,000, 7.4% from $500,000 to $750,000, 7.9% from $750,000 to $1,000,000 and 8.4% above $1,000,000. The annual withholding allowance is subtracted first: $5,500 single, $11,000 married filing jointly or $8,500 head of household.',
    },
    {
      question: 'Does Colorado have local income tax?',
      answer:
        'Colorado has no broad city or county income tax on wages. A few cities, including Denver, levy small flat occupational privilege taxes on employers and employees. Those local amounts are not modeled here and usually change take-home pay by only a few dollars per month.',
    },
    {
      question: 'Does a 401(k) reduce FAMLI?',
      answer:
        'No. FAMLI is calculated on gross wages, so traditional 401(k), health insurance and HSA contributions do not lower the premium. A traditional 401(k) does reduce federal and Colorado income tax withholding, but not Social Security or Medicare.',
    },
    {
      question: 'How much is $25 an hour after taxes in Colorado?',
      answer:
        'At $25 an hour and 40 hours a week, gross pay is $52,000 a year. A single Colorado worker with no pre-tax deductions takes home about $41,978.40 a year, or $1,614.55 every two weeks, in 2027 after federal tax, Colorado tax, FAMLI, Social Security and Medicare.',
    },
  ],
  sources: [
    ...COMMON_FEDERAL_SOURCES,
    {
      label: 'Colorado FAMLI: Premium and Benefits Calculator (2027 rates)',
      url: 'https://famli.colorado.gov/individuals-and-families/how-famli-works/premium-and-benefits-calculator',
    },
    {
      label: 'Colorado FAMLI: Employer FAQ — post-tax treatment of premiums',
      url: 'https://famli.colorado.gov/employers/employer-faqs',
    },
    {
      label: 'Colorado General Assembly: Amendment 87 Blue Book (graduated income tax)',
      url: 'https://www.leg.colorado.gov/ballots/graduated-income-tax-2/files/blue-book',
    },
    {
      label: 'Colorado Department of Revenue: Withholding',
      url: 'https://tax.colorado.gov/withholding',
    },
    SOURCES.dolOvertime,
  ],
  related: ['', 'oregon-paycheck-calculator', 'adp-salary-paycheck-calculator'],
};

export default colorado;
