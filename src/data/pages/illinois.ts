import type { CalculatorPageData } from '../types';
import { COMMON_FEDERAL_SOURCES } from '../common';

const illinois: CalculatorPageData = {
  slug: 'illinois-paycheck-calculator',
  path: '/illinois-paycheck-calculator/',
  stateKey: 'IL',
  title: 'Illinois Paycheck Calculator 2027 – Take-Home Pay After Taxes',
  description:
    'Free Illinois paycheck calculator for 2027. Estimate take-home pay after federal income tax, the 4.95% flat Illinois tax, Social Security and Medicare.',
  h1: 'Illinois Paycheck Calculator',
  heroLead:
    'Estimate your 2027 Illinois take-home pay. Enter salary or hourly wages, filing status and pre-tax deductions to see federal tax, the 4.95% Illinois flat tax and FICA in one clean breakdown.',
  quickAnswer:
    '<p><strong>Illinois taxes wages at a flat 4.95%.</strong> A single Illinois worker earning <strong>$60,000</strong> takes home about <strong>$47,638 a year</strong> — roughly <strong>$1,832.22 every two weeks</strong> — after federal income tax, Illinois income tax, Social Security and Medicare, before any 401(k) or health premiums.</p>',
  examples: {
    state: 'IL',
    note: 'Single filer, paid every two weeks, no pre-tax deductions. Includes the 4.95% Illinois flat tax with one basic IL-W-4 allowance ($3,025). Local wage income taxes do not apply.',
  },
  sections: [
    {
      id: 'what-comes-out-of-illinois-paycheck',
      title: 'What comes out of an Illinois paycheck?',
      tocLabel: 'What comes out of your pay',
      html: `
        <p>An Illinois paycheck has the same federal foundation as every other state, plus one state income tax line. There is no city or county wage income tax in Illinois, which keeps the state and local side simple:</p>
        <div class="check-grid">
          <div class="check-card"><strong>Federal income tax</strong>IRS Publication 15-T (2027) percentage-method withholding based on your pay, filing status and Form W-4.</div>
          <div class="check-card"><strong>Illinois income tax</strong>A flat 4.95% on taxable wages after any Illinois withholding allowances claimed on Form IL-W-4.</div>
          <div class="check-card"><strong>Social Security and Medicare</strong>6.2% up to $192,300 of wages in 2027, plus 1.45% for Medicare and 0.9% above $200,000.</div>
          <div class="check-card"><strong>Benefits and other deductions</strong>Traditional 401(k), health insurance, HSA or FSA, plus post-tax items like Roth 401(k), garnishments or union dues.</div>
        </div>
        <p>An Illinois paycheck calculator only needs three tax layers: federal, state and FICA. The state layer is a single rate, but allowances and pre-tax benefits still change the result.</p>
      `,
    },
    {
      id: 'illinois-income-tax-rate-2027',
      title: 'Illinois income tax rate and IL-W-4 allowances for 2027',
      tocLabel: 'Illinois tax rate & allowances',
      html: `
        <p>Illinois uses a <strong>flat individual income tax rate of 4.95%</strong> for 2027. Unlike a graduated state, the same rate applies to every dollar of Illinois taxable wages, whether you earn $40,000 or $400,000.</p>
        <p>For payroll withholding, the Illinois Department of Revenue's <strong>IL-700-T</strong> booklet gives two kinds of allowances on Form IL-W-4:</p>
        <div class="table-wrap"><table>
          <thead><tr><th>IL-W-4 allowance</th><th>2027 value</th><th>What it covers</th></tr></thead>
          <tbody>
            <tr><td>Line 1 basic allowance</td><td class="num">$3,025 each</td><td>You, a spouse if filing jointly, and dependents claimed on your return.</td></tr>
            <tr><td>Line 2 additional allowance</td><td class="num">$1,000 each</td><td>Age 65 or older, blindness, or certain federal deductions.</td></tr>
          </tbody>
        </table></div>
        <p>The withholding formula is straightforward: subtract the annual allowance value from annual wages, then multiply by 4.95% and divide by pay periods. For a single worker earning $60,000 with one basic allowance:</p>
        <ul>
          <li>Taxable wages: $60,000 − $3,025 = $56,975</li>
          <li>Illinois income tax: $56,975 × 4.95% = <strong>$2,820.26</strong> per year</li>
        </ul>
        <p>A married worker filing jointly with two basic allowances pays 4.95% on $53,950, or about $2,670.53. Illinois has no separate local wage tax, so the state line is the only state or local income tax on most pay stubs.</p>
        <p class="note">This calculator assumes one basic allowance for single, head of household or married filing separately, and two for married filing jointly. Additional dependents or Line 2 allowances can lower your actual withholding further; update Form IL-W-4 with your employer to match your situation.</p>
      `,
    },
    {
      id: 'illinois-paycheck-calculator-examples',
      title: 'Illinois paycheck calculator: take-home examples for 2027',
      tocLabel: 'Take-home pay examples',
      html: `
        <p>Here is what a single Illinois worker keeps at four common salaries, using the default assumptions in the calculator above:</p>
        {{EXAMPLES_TABLE}}
        <p>Because the Illinois tax is flat, the state line rises in proportion to wages: about $1,830 at $40,000, $2,820 at $60,000, $3,563 at $75,000 and $4,800 at $100,000. The federal side is progressive, so higher earners keep a slightly smaller share overall. At $60,000, for example, the Illinois state tax takes about 4.7% of gross pay after the allowance, while federal income tax takes about 8.3%.</p>
      `,
    },
    {
      id: 'illinois-hourly-paycheck-calculator',
      title: 'Illinois hourly paycheck calculator and overtime',
      tocLabel: 'Hourly pay & overtime',
      html: `
        <p>Switch the calculator above to <strong>Hourly</strong> to use it as an Illinois hourly paycheck calculator. Enter your hourly rate and regular hours, then add overtime or double-time hours if they apply. The tool converts your schedule into annual gross pay, applies 2027 federal and Illinois withholding, then shows the result per paycheck and per year.</p>
        <p>Most Illinois employees covered by the federal FLSA earn at least 1.5 times their regular rate after 40 hours in a workweek. There is no general daily overtime requirement in Illinois for adult workers, with some industry-specific exceptions. Overtime is taxed like regular wages for federal and Illinois income tax and for FICA.</p>
        <div class="table-wrap"><table>
          <thead><tr><th>Hourly rate (40 hours)</th><th>Gross per year</th><th>Federal income tax</th><th>Illinois tax</th><th>Take-home per year</th><th>Every 2 weeks</th></tr></thead>
          <tbody>
            <tr><td>$25.00</td><td class="num">$52,000</td><td class="num">$3,992.00</td><td class="num">$2,424.26</td><td class="num">$41,605.74</td><td class="num">$1,600.22</td></tr>
          </tbody>
        </table></div>
        <p class="note">Single filer, one Illinois basic allowance, no pre-tax deductions, 2027 rates. Social Security and Medicare are already included in take-home pay.</p>
      `,
    },
    {
      id: 'illinois-paycheck-tax-calculator-2027',
      title: 'Illinois paycheck tax calculator: 2027 at a glance',
      tocLabel: '2027 numbers at a glance',
      html: `
        <div class="table-wrap"><table>
          <thead><tr><th>Payroll item</th><th>2027 figure</th><th>Notes</th></tr></thead>
          <tbody>
            <tr><td>Illinois income tax rate</td><td class="num">4.95% flat</td><td>Applied to wages after IL-W-4 allowances.</td></tr>
            <tr><td>IL-W-4 basic allowance</td><td class="num">$3,025</td><td>Per basic allowance (self, spouse, dependents).</td></tr>
            <tr><td>IL-W-4 additional allowance</td><td class="num">$1,000</td><td>Age 65, blindness or certain federal deductions.</td></tr>
            <tr><td>Social Security</td><td class="num">6.2% up to $192,300</td><td>Maximum employee tax: $11,922.60.</td></tr>
            <tr><td>Medicare</td><td class="num">1.45% + 0.9% over $200,000</td><td>No wage limit on the base 1.45%.</td></tr>
            <tr><td>401(k) employee limit</td><td class="num">$25,500</td><td>Traditional deferrals reduce federal and Illinois income tax, not FICA.</td></tr>
            <tr><td>Federal income tax</td><td class="num">10% – 37%</td><td>Seven brackets; standard deduction $16,600 single, $33,200 joint, $24,925 head of household.</td></tr>
          </tbody>
        </table></div>
        <p class="note">Sources: Illinois Department of Revenue Booklet IL-700-T (2027), IRS Publication 15-T (2027), SSA and IRS Notice 2026-66.</p>
      `,
    },
    {
      id: 'illinois-401k-benefits-w4',
      title: '401(k), health insurance and W-4 in Illinois',
      tocLabel: '401(k), benefits & W-4',
      html: `
        <p>Pre-tax deductions work especially cleanly in Illinois because the state's withholding base follows federal taxable wages. A dollar that escapes federal income tax generally escapes Illinois income tax too:</p>
        <ul class="check-list">
          <li><strong>Traditional 401(k):</strong> lowers federal and Illinois income tax, but not Social Security or Medicare.</li>
          <li><strong>Health insurance through a Section 125 plan:</strong> lowers federal and Illinois income tax plus FICA.</li>
          <li><strong>HSA and FSA contributions:</strong> lower federal and Illinois income tax plus FICA when made through payroll.</li>
          <li><strong>Roth 401(k) and post-tax deductions:</strong> do not reduce current federal or Illinois taxable wages.</li>
        </ul>
        <p>Your federal <strong>Form W-4</strong> controls federal withholding, while <strong>Form IL-W-4</strong> controls Illinois allowances. They are separate forms; changing one does not automatically update the other. If you have a second job, check Step 2 on the federal W-4 so both employers withhold enough federal tax. Illinois itself uses the same flat rate regardless of filing status, so the main state lever is the number of allowances you claim.</p>
      `,
    },
    {
      id: 'adp-illinois-paycheck-calculator',
      title: 'ADP Illinois paycheck calculator: why estimates differ',
      tocLabel: 'ADP & payroll differences',
      html: `
        <p>Checking an <strong>ADP Illinois paycheck calculator</strong> result against your stub? Payroll providers use the same 4.95% state rate, so a difference usually comes from inputs rather than the rate:</p>
        <ul>
          <li><strong>Illinois allowances.</strong> Your employer may be using a different number of IL-W-4 allowances than the one or two assumed here, especially if you claimed dependents or Line 2 allowances.</li>
          <li><strong>Pre-tax benefits.</strong> A 401(k) percentage, health premium, HSA or FSA election lowers federal and Illinois withholding; if it is missing from the calculator, state tax will look too high or low.</li>
          <li><strong>Federal W-4 entries.</strong> Step 2, Step 3 credits and Step 4 extra withholding change the federal line only.</li>
          <li><strong>Rounding and timing.</strong> Payroll software rounds every line to cents per paycheck, and a mid-year raise or bonus changes withholding during the year.</li>
        </ul>
        <p>Our tool is independent and not affiliated with ADP. For a salary-focused second opinion, try the <a href="/adp-salary-paycheck-calculator/">ADP salary paycheck calculator</a> and compare it with your earnings statement.</p>
      `,
    },
  ],
  faqs: [
    {
      question: 'How much is $60,000 after taxes in Illinois?',
      answer:
        'A single Illinois worker earning $60,000 in 2027 takes home about $47,637.74 a year, or $1,832.22 every two weeks, with no pre-tax deductions. Illinois income tax is about $2,820.26, federal income tax about $4,952, Social Security $3,720 and Medicare $870.',
    },
    {
      question: 'How much is $100,000 after taxes in Illinois?',
      answer:
        'A single Illinois worker earning $100,000 keeps about $74,660.24 in 2027, or $2,871.55 every two weeks, assuming no pre-tax deductions. Illinois income tax is about $4,800.26, federal income tax about $12,889.50, Social Security $6,200 and Medicare $1,450.',
    },
    {
      question: 'Does Illinois have local income tax on wages?',
      answer:
        'No. Illinois does not have city or county wage income taxes. Employees pay the flat 4.95% state income tax plus federal taxes; local property and sales taxes are separate from payroll withholding.',
    },
    {
      question: 'What is the 2027 IL-W-4 allowance?',
      answer:
        'For 2027, each basic Illinois allowance is worth $3,025 a year, and each additional allowance for age 65, blindness or certain federal deductions is worth $1,000. Your employer subtracts the allowance value from wages before applying the 4.95% rate.',
    },
    {
      question: 'Does a 401(k) reduce Illinois income tax?',
      answer:
        'Yes. A traditional 401(k) deferral reduces federal and Illinois income tax because Illinois withholding starts from federal taxable wages. It does not reduce Social Security or Medicare tax. Roth 401(k) contributions do not lower current Illinois tax.',
    },
    {
      question: 'How much is $25 an hour after taxes in Illinois?',
      answer:
        'At $25 an hour and 40 hours a week, gross pay is $52,000 a year. A single Illinois worker with one basic allowance and no pre-tax deductions takes home about $41,605.74 a year, or $1,600.22 every two weeks, in 2027.',
    },
    {
      question: 'Is there an Illinois standard deduction?',
      answer:
        'Illinois does not use a federal-style standard deduction for wage withholding. Instead, Form IL-W-4 allowances reduce the wages subject to the 4.95% rate. The Illinois return also has its own exemption allowances, which are separate from the withholding allowances used in this calculator.',
    },
    {
      question: 'How is overtime taxed in Illinois?',
      answer:
        'Overtime is taxed like regular wages. Most covered employees earn 1.5 times their regular rate after 40 hours in a workweek under federal law. The extra pay is added to gross wages and subject to federal income tax, Illinois income tax, Social Security and Medicare at the same rates.',
    },
  ],
  sources: [
    ...COMMON_FEDERAL_SOURCES,
    {
      label: 'Illinois Department of Revenue: 2027 IL-700-T Withholding Tax Tables',
      url: 'https://tax.illinois.gov/forms/withholding/currentyear/il-700-t-withholding-guide-tables.html',
    },
    {
      label: 'Illinois Department of Revenue: Income Tax Rates',
      url: 'https://tax.illinois.gov/research/taxrates/income.html',
    },
  ],
  related: ['', 'ohio-paycheck-calculator', 'adp-salary-paycheck-calculator'],
};

export default illinois;
