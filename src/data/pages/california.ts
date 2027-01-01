import { buildStatePage } from '../statePageBuilder';

export const california = buildStatePage({
  slug: 'california-paycheck-calculator',
  stateKey: 'CA',
  stateName: 'California',
  title: 'California Paycheck Calculator 2027 – Take-Home Pay, Taxes & SDI',
  description:
    'Free California paycheck calculator for 2027. Estimate take-home pay after federal tax, California income tax brackets, 1.4% SDI and FICA.',
  heroLead:
    'California layers 1% to 13.3% income tax rates and a 1.4% SDI payroll deduction on top of federal withholding. Enter your pay and see what actually reaches your bank account in 2027.',
  heroFact: {
    value: '1.4%',
    label: 'California SDI rate in 2027',
    note: 'Withheld on all wages with no cap. Income tax brackets run from 1% to 13.3%.',
  },
  quickLead:
    'California taxes wages at 1% to 13.3% and withholds 1.4% for State Disability Insurance on every paycheck, with no wage cap.',
  taxSummary: 'federal income tax, California income tax, 1.4% SDI, Social Security and Medicare',
  stateTaxLabel: 'California income tax',
  leaveLabel: 'California SDI',
  paycheckIntro:
    'A 2027 California paycheck has four main layers of withholding. California has no city or county wage income tax, so the state layer is simpler than New York City or Ohio — but SDI applies to every dollar and the top income tax brackets are the highest in the country.',
  stateTaxCard:
    'Graduated 1%–13.3% rates after the $5,900 single / $11,800 joint standard deduction and a $158 or $316 exemption credit. A 1% Mental Health Services surtax applies to taxable income over $1,000,000.',
  localCard:
    'No local wage income tax. Employees pay 1.4% State Disability Insurance (SDI) on all wages in 2027 with no wage cap. SDI funds disability and Paid Family Leave benefits.',
  localTaxHtml: `
    <p>California does not have city or county income taxes on wages. There are payroll taxes beyond income tax, though: <strong>SDI is withheld at 1.4% of all wages in 2027</strong>, with no wage limit, so a $60,000 salary pays $840 and a $100,000 salary pays $1,400. SDI is separate from income tax and is not reduced by the standard deduction. California Paid Family Leave is also funded through SDI.</p>
  `,
  rateTableTitle: 'California income tax brackets for 2027',
  rateIntro:
    'California uses nine income tax rates, from 1% to 12.3%, plus an additional 1% Mental Health Services surtax on taxable income over $1,000,000 — an effective top rate of 13.3%. The 2027 withholding schedule uses a $5,900 standard deduction for single and married filing separately, and $11,800 for married filing jointly and head of household.',
  rateTableHtml: `
    <div class="table-wrap"><table>
      <thead><tr><th>California taxable income (single)</th><th>Rate</th></tr></thead>
      <tbody>
        <tr><td>$0 – $11,456</td><td class="num">1%</td></tr>
        <tr><td>$11,456 – $27,157</td><td class="num">2%</td></tr>
        <tr><td>$27,157 – $42,861</td><td class="num">4%</td></tr>
        <tr><td>$42,861 – $59,498</td><td class="num">6%</td></tr>
        <tr><td>$59,498 – $75,197</td><td class="num">8%</td></tr>
        <tr><td>$75,197 – $384,109</td><td class="num">9.3%</td></tr>
        <tr><td>$384,109 – $460,927</td><td class="num">10.3%</td></tr>
        <tr><td>$460,927 – $768,213</td><td class="num">11.3%</td></tr>
        <tr><td>$768,213 – $1,000,000</td><td class="num">12.3%</td></tr>
        <tr><td>Over $1,000,000</td><td class="num">12.3% + 1% surtax = 13.3%</td></tr>
      </tbody>
    </table></div>
    <p class="note">Joint filer thresholds are double the single amounts from 1% through 11.3%; the 1% Mental Health Services surtax applies to taxable income over $1,000,000 for all filing statuses. Head of household uses the joint schedule as an estimate.</p>
  `,
  rateExplanationHtml: `
    <p>After subtracting the $5,900 single standard deduction, the first $11,456 of taxable income is taxed at 1% and the next band at 2%. A single worker earning $60,000 has $54,100 of taxable income; the tax before credits is about $1,731, reduced by the $158 personal exemption credit to about <strong>$1,573</strong>. At $100,000, California income tax is about $4,911.</p>
    <p>The top 12.3% rate begins at $768,213 of single taxable income, and the extra 1% surtax starts above $1,000,000. At typical salaries, most California workers stay in the 4% to 9.3% brackets.</p>
  `,
  extraSections: [
    {
      id: 'california-sdi-2027',
      title: 'California SDI on your 2027 paycheck',
      tocLabel: 'SDI withholding',
      html: `
        <p><strong>State Disability Insurance (SDI) is 1.4% of wages in 2027</strong>, up from 1.3% in 2026. Since 2024 there is no taxable wage limit, so every dollar of wages is subject to SDI. It funds short-term disability and Paid Family Leave benefits for California workers.</p>
        <div class="table-wrap"><table>
          <thead><tr><th>Annual wages</th><th>SDI withheld (1.4%)</th><th>Every 2 weeks</th></tr></thead>
          <tbody>
            <tr><td>$40,000</td><td class="num">$560.00</td><td class="num">$21.54</td></tr>
            <tr><td>$60,000</td><td class="num">$840.00</td><td class="num">$32.31</td></tr>
            <tr><td>$100,000</td><td class="num">$1,400.00</td><td class="num">$53.85</td></tr>
            <tr><td>$200,000</td><td class="num">$2,800.00</td><td class="num">$107.69</td></tr>
          </tbody>
        </table></div>
        <p class="note">SDI is generally based on gross wages, so traditional 401(k) deferrals do not reduce it. SDI is a payroll deduction, not income tax, and does not reduce federal or California taxable income.</p>
      `,
    },
  ],
  withholdingHtml: `
    <p>California employees use federal <strong>Form W-4</strong> for federal withholding and California's <strong>Form DE 4</strong> for state withholding. If you do not file a DE 4, your employer uses the default withholding based on your federal filing status. California's withholding tables include the standard deduction and exemption credit automatically.</p>
    <p>California conforms to traditional 401(k) deferrals but <strong>does not conform to HSA deductions</strong>. Health insurance premiums under a Section 125 plan generally reduce California wages; HSA contributions reduce federal tax but not California tax.</p>
  `,
  retirementNote:
    'California conforms to traditional 401(k) deferrals, so a traditional 401(k) lowers federal and California taxable wages — but not SDI or FICA. California does not conform to HSA deductions, so HSA contributions lower federal tax but not California tax.',
  examplesNote:
    'Single filer, paid every two weeks, no pre-tax deductions. Includes the 2027 California brackets, the $5,900 standard deduction, the $158 personal exemption credit and 1.4% SDI on all wages.',
  sources: [
    {
      label: 'California EDD: 2027 Withholding Schedules (Method B)',
      url: 'https://edd.ca.gov/siteassets/files/pdf_pub_ctr/27methb.pdf',
    },
    {
      label: 'California EDD: Rates and withholding (SDI 2027)',
      url: 'https://edd.ca.gov/en/payroll_taxes/rates_and_withholding/',
    },
  ],
  faqRate: {
    question: 'What are the California income tax brackets for 2027?',
    answer:
      'California has 1%, 2%, 4%, 6%, 8%, 9.3%, 10.3%, 11.3% and 12.3% brackets, plus a 1% Mental Health Services surtax on taxable income over $1,000,000 (13.3% top rate). For a single filer the 9.3% bracket starts at $75,197 of taxable income, and the standard deduction is $5,900.',
  },
  faqLocal: {
    question: 'Does California have local income tax or SDI?',
    answer:
      'California has no city or county income tax on wages. Employees do pay State Disability Insurance (SDI) at 1.4% of all wages in 2027 with no wage cap. SDI is separate from income tax and funds disability and Paid Family Leave benefits.',
  },
  related: ['', 'florida-paycheck-calculator', 'nyc-paycheck-calculator'],
});
