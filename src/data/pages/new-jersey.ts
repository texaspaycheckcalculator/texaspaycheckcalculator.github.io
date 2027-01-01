import { buildStatePage } from '../statePageBuilder';

export const newJersey = buildStatePage({
  slug: 'new-jersey-paycheck-calculator',
  stateKey: 'NJ',
  stateName: 'New Jersey',
  title: 'New Jersey Paycheck Calculator 2027 – Taxes, TDI, FLI & Take-Home',
  description:
    'Free New Jersey paycheck calculator for 2027. Estimate take-home pay after NJ income tax, TDI, FLI, UI, federal tax and FICA.',
  heroLead:
    'New Jersey paychecks carry graduated state income tax plus four worker payroll deductions — TDI, FLI, UI and workforce fund. This 2027 calculator adds them all to federal withholding so you see a realistic take-home figure.',
  heroFact: {
    value: '0.24%',
    label: 'New Jersey TDI and FLI worker rate each',
    note: 'Each applies up to $177,100 of wages in 2027. UI and WF/SWF also come out.',
  },
  quickLead:
    'New Jersey income tax ranges from 1.4% to 10.75%, and workers also pay TDI, FLI, UI and workforce deductions in 2027.',
  taxSummary: 'federal income tax, New Jersey income tax, TDI, FLI, UI, workforce deductions, Social Security and Medicare',
  stateTaxLabel: 'New Jersey income tax',
  leaveLabel: 'NJ TDI, FLI, UI and WF/SWF',
  paycheckIntro:
    'A 2027 New Jersey paycheck includes federal withholding, graduated New Jersey income tax, and four separate worker payroll deductions. New Jersey has no local wage income tax, so once you know your state filing status and the worker contribution rates the math is straightforward.',
  stateTaxCard:
    'Graduated 1.4%–10.75% rates after the New Jersey standard deduction ($1,000 single, $2,000 married filing jointly, $1,500 head of household).',
  localCard:
    'No local wage income tax. Workers pay 0.24% TDI and 0.24% FLI up to $177,100, plus 0.3825% UI and 0.0425% WF/SWF up to $46,400 in 2027.',
  localTaxHtml: `
    <p>New Jersey has no city or county income tax on wages, but the state collects four worker payroll contributions on top of income tax. The 2027 rates were published by the New Jersey Department of Labor for calendar year 2027:</p>
    <div class="table-wrap"><table>
      <thead><tr><th>Worker deduction</th><th>2027 rate</th><th>Wage base</th><th>Maximum withheld</th></tr></thead>
      <tbody>
        <tr><td>Temporary Disability Insurance (TDI)</td><td class="num">0.24%</td><td class="num">$177,100</td><td class="num">$425.04</td></tr>
        <tr><td>Family Leave Insurance (FLI)</td><td class="num">0.24%</td><td class="num">$177,100</td><td class="num">$425.04</td></tr>
        <tr><td>Unemployment Insurance (UI)</td><td class="num">0.3825%</td><td class="num">$46,400</td><td class="num">$177.48</td></tr>
        <tr><td>Workforce Development / Supplemental Workforce Fund (WF/SWF)</td><td class="num">0.0425%</td><td class="num">$46,400</td><td class="num">$19.72</td></tr>
      </tbody>
    </table></div>
    <p class="note">These are worker rates. Employers pay separate UI, TDI, WF/SWF and FLI contributions on top of wages. At $60,000, the four worker deductions total about $485.20 for the year; above $177,100 they stop.</p>
  `,
  rateTableTitle: 'New Jersey income tax brackets for 2027',
  rateIntro:
    'New Jersey uses graduated tax rates from 1.4% to 10.75%. The brackets below apply to New Jersey taxable income after the standard deduction: $1,000 for single or married filing separately, $1,500 for head of household, and $2,000 for married filing jointly.',
  rateTableHtml: `
    <div class="table-wrap"><table>
      <thead><tr><th>New Jersey taxable income</th><th>Single / MFS</th><th>Married filing jointly</th></tr></thead>
      <tbody>
        <tr><td>$0 – $20,000</td><td class="num">1.4%</td><td class="num">1.4%</td></tr>
        <tr><td>$20,000 – $35,000 (single)</td><td class="num">1.75%</td><td class="num">1.75% to $50,000</td></tr>
        <tr><td>$35,000 – $40,000 (single)</td><td class="num">3.5%</td><td class="num">2.45% $50,000–$70,000</td></tr>
        <tr><td>$40,000 – $75,000 (single)</td><td class="num">5.525%</td><td class="num">3.5% $70,000–$80,000</td></tr>
        <tr><td>$75,000 – $500,000 (single)</td><td class="num">6.37%</td><td class="num">5.525% $80,000–$150,000</td></tr>
        <tr><td>$500,000 – $1,000,000</td><td class="num">8.97%</td><td class="num">6.37% $150,000–$500,000</td></tr>
        <tr><td>Over $1,000,000</td><td class="num">10.75%</td><td class="num">8.97% $500,000–$1M; 10.75% over $1M</td></tr>
      </tbody>
    </table></div>
    <p class="note">Joint thresholds for the 1.4%–6.37% bands are wider as shown; both schedules reach 10.75% above $1,000,000. Head of household uses the single schedule as an estimate with the $1,500 standard deduction.</p>
  `,
  rateExplanationHtml: `
    <p>For a single worker earning $60,000, New Jersey taxable income is $59,000 after the $1,000 standard deduction. Tax is $280 on the first $20,000 (1.4%), $262.50 on the next $15,000 (1.75%), $175 on the next $5,000 (3.5%), and $1,049.75 on the remaining $19,000 (5.525%) — about <strong>$1,767.25</strong> for the year. Add the four worker deductions of roughly $485.20 and New Jersey takes about <strong>$2,252</strong> from a $60,000 salary, or roughly $86.63 per biweekly paycheck.</p>
    <p>At $100,000, the New Jersey income tax is about $4,180 and the worker deductions reach their full $1,047.28 annual maximum ($425.04 + $425.04 + $177.48 + $19.72) only when wages exceed $177,100.</p>
  `,
  withholdingHtml: `
    <p>New Jersey employees complete <strong>Form NJ-W4</strong> for state withholding; federal withholding still follows <strong>Form W-4</strong>. The NJ-W4 selects your filing status and allowances or exemption from withholding, and your employer uses the New Jersey withholding tables.</p>
    <p>New Jersey's standard deduction and personal exemptions are smaller than federal amounts, so a New Jersey state tax bill can appear even when your federal taxable income is low. The calculator estimates New Jersey tax on federal taxable wages after 401(k) and Section 125 deductions, which matches the general withholding approach for most employees.</p>
  `,
  retirementNote:
    'New Jersey generally allows traditional 401(k) deferrals to reduce New Jersey taxable wages; this calculator applies the same pre-tax 401(k) amount for federal and New Jersey income tax, but not to TDI, FLI, UI or WF/SWF deductions. Health and HSA/FSA amounts reduce federal wages; check current New Jersey guidance for any state-specific add-back.',
  examplesNote:
    'Single filer, paid every two weeks, no pre-tax deductions. Includes the 2027 New Jersey brackets, the $1,000 single standard deduction, TDI 0.24% and FLI 0.24% on wages up to $177,100, and UI 0.3825% plus WF/SWF 0.0425% on wages up to $46,400.',
  sources: [
    {
      label: 'New Jersey Department of Labor: 2027 worker contribution rates and wage bases',
      url: 'https://www.nj.gov/labor/ea/employer-services/rate-info/',
    },
    {
      label: 'New Jersey Division of Taxation: Income tax rate schedules',
      url: 'https://www.nj.gov/treasury/taxation/pdf/current/njtaxratesch.pdf',
    },
  ],
  faqRate: {
    question: 'What are the New Jersey income tax rates for 2027?',
    answer:
      'New Jersey income tax rates range from 1.4% to 10.75%. For single filers the brackets are 1.4% up to $20,000, 1.75% to $35,000, 3.5% to $40,000, 5.525% to $75,000, 6.37% to $500,000, 8.97% to $1,000,000 and 10.75% above $1,000,000. The standard deduction is $1,000 single and $2,000 married filing jointly.',
  },
  faqLocal: {
    question: 'What payroll deductions come out of a New Jersey paycheck in 2027?',
    answer:
      'Beyond income tax, New Jersey workers pay 0.24% TDI and 0.24% FLI on wages up to $177,100, plus 0.3825% UI and 0.0425% WF/SWF on wages up to $46,400. There is no local city or county wage income tax in New Jersey.',
  },
  related: ['', 'nyc-paycheck-calculator', 'pennsylvania-paycheck-calculator'],
});
