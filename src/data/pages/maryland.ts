import { buildStatePage } from '../statePageBuilder';

export const maryland = buildStatePage({
  slug: 'maryland-paycheck-calculator',
  stateKey: 'MD',
  stateName: 'Maryland',
  title: 'Maryland Paycheck Calculator 2027 – State, County Tax & FAMLI',
  description:
    'Free Maryland paycheck calculator for 2027. Estimate take-home pay after Maryland income tax, county income tax, new FAMLI deduction, federal tax and FICA.',
  heroLead:
    'Maryland combines a 10-bracket state income tax with a county income tax and a new 0.45% FAMLI payroll deduction starting in 2027. Enter your salary and county rate to see what actually reaches your account.',
  heroFact: {
    value: '0.45%',
    label: 'Maryland FAMLI employee rate from Jan. 1, 2027',
    note: 'Withheld on wages up to $192,300. County income tax adds 2.25%–3.3%.',
  },
  quickLead:
    'Maryland income tax runs from 2% to 6.5%, counties add 2.25% to 3.3%, and a new 0.45% FAMLI deduction starts in 2027.',
  taxSummary: 'federal income tax, Maryland income tax, county income tax, FAMLI, Social Security and Medicare',
  stateTaxLabel: 'Maryland income tax',
  localTaxLabel: 'Maryland county income tax',
  leaveLabel: 'Maryland FAMLI',
  paycheckIntro:
    'A 2027 Maryland paycheck can have five layers: federal income tax, Maryland state income tax, county income tax, the new FAMLI paid leave deduction and FICA. Maryland is one of the few states where nearly every resident pays a local income tax, so your county rate matters as much as the state brackets.',
  stateTaxCard:
    'Ten brackets from 2% to 6.5% on Maryland taxable income after the $3,500 single / $7,000 joint standard deduction and $3,200 per personal exemption.',
  localCard:
    'County income tax of 2.25%–3.3% on Maryland taxable income, plus 0.45% employee FAMLI on wages up to $192,300 starting January 1, 2027.',
  localTaxHtml: `
    <p>Maryland counties and Baltimore City levy a local income tax on Maryland taxable income. Rates range from <strong>2.25% to 3.3%</strong>; examples include Worcester County at 2.25%, Baltimore City at 3.2%, and Montgomery County’s 2027 graduated rates of 2.7% to 3.3%. Because most county taxes are flat, the calculator lets you enter your county rate — it defaults to 3.0% as a middle estimate. If your county uses graduated rates, enter the rate that applies to your income.</p>
    <p><strong>Maryland FAMLI</strong> starts withholding on January 1, 2027. The total contribution rate is 0.9% of wages up to the Social Security wage cap ($192,300 in 2027), split equally between employer and employee. Employers may withhold up to <strong>0.45%</strong> from employees; this calculator includes the full 0.45% employee share.</p>
  `,
  rateTableTitle: 'Maryland income tax brackets and deductions for 2027',
  rateIntro:
    'Maryland’s state income tax has ten brackets. The 2025 budget legislation added 6.25% and 6.5% top rates on high incomes. For withholding, the 2027 standard deduction is $3,500 for single and married filing separately, and $7,000 for married filing jointly or head of household. Each personal exemption is worth $3,200.',
  rateTableHtml: `
    <div class="table-wrap"><table>
      <thead><tr><th>Maryland taxable income (single)</th><th>Rate</th><th>Joint / HOH threshold</th></tr></thead>
      <tbody>
        <tr><td>$0 – $1,000</td><td class="num">2%</td><td class="num">same</td></tr>
        <tr><td>$1,000 – $2,000</td><td class="num">3%</td><td class="num">same</td></tr>
        <tr><td>$2,000 – $3,000</td><td class="num">4%</td><td class="num">same</td></tr>
        <tr><td>$3,000 – $100,000</td><td class="num">4.75%</td><td class="num">$3,000 – $150,000</td></tr>
        <tr><td>$100,000 – $125,000</td><td class="num">5%</td><td class="num">$150,000 – $175,000</td></tr>
        <tr><td>$125,000 – $150,000</td><td class="num">5.25%</td><td class="num">$175,000 – $225,000</td></tr>
        <tr><td>$150,000 – $250,000</td><td class="num">5.5%</td><td class="num">$225,000 – $300,000</td></tr>
        <tr><td>$250,000 – $500,000</td><td class="num">5.75%</td><td class="num">$300,000 – $600,000</td></tr>
        <tr><td>$500,000 – $1,000,000</td><td class="num">6.25%</td><td class="num">$600,000 – $1,200,000</td></tr>
        <tr><td>Over $1,000,000</td><td class="num">6.5%</td><td class="num">Over $1,200,000</td></tr>
      </tbody>
    </table></div>
    <p class="note">The calculator uses the $3,500 / $7,000 standard deduction and one $3,200 personal exemption for single or head of household, two for married filing jointly. Dependent exemptions and itemized deductions are not modeled.</p>
  `,
  rateExplanationHtml: `
    <p>For a single worker earning $60,000, Maryland taxable income is $53,300 after the $3,500 standard deduction and $3,200 personal exemption. State income tax is <strong>$2,479.25</strong>. County tax at the default 3.0% adds <strong>$1,599</strong>, and FAMLI adds <strong>$270</strong> (0.45% of $60,000). Total Maryland state and local deductions are about <strong>$4,348.25</strong>.</p>
    <p>At $100,000, state tax is about $4,379.25, the county tax at 3% is $2,799, and FAMLI is $450. A higher county rate or graduated county schedule changes the local line directly — adjust the county rate field to match where you live.</p>
  `,
  withholdingHtml: `
    <p>Maryland employees complete <strong>Form MW507</strong> for state and county withholding; federal withholding follows <strong>Form W-4</strong>. The MW507 reports your filing status, personal exemptions and county of residence (which sets the local rate). If you do not file an MW507, your employer withholds using single status with no exemptions.</p>
    <p>Maryland starts from federal adjusted gross income, so traditional 401(k) deferrals, Section 125 health premiums and HSA/FSA contributions generally reduce Maryland taxable wages as well as federal wages. This calculator applies the same pre-tax wage base for federal and Maryland withholding.</p>
  `,
  retirementNote:
    'Maryland generally conforms to federal treatment of traditional 401(k) deferrals, Section 125 health premiums and HSA/FSA contributions, so these payroll deductions reduce Maryland state and county taxable wages as well as federal wages. FAMLI is based on gross wages up to $192,300 and is not reduced by a 401(k).',
  examplesNote:
    'Single filer, paid every two weeks, no pre-tax deductions. Includes Maryland’s 2%–6.5% state brackets, the $3,500 single standard deduction, one $3,200 personal exemption, a default 3.0% county income tax and 0.45% FAMLI on wages up to $192,300.',
  sources: [
    {
      label: 'Maryland Comptroller: 2027 Withholding Forms',
      url: 'https://services.marylandcomptroller.gov/taxes/en/2027-withholding-forms?id=kb_article_view&sysparm_article=KB0010275',
    },
    {
      label: 'Maryland Comptroller: Income Tax Rates and Brackets',
      url: 'https://services.marylandcomptroller.gov/taxes?id=kb_article_view&sysparm_article=KB0010014',
    },
    {
      label: 'Maryland FAMLI: Employee contributions (0.45% from January 1, 2027)',
      url: 'https://paidleave.maryland.gov/employees',
    },
    {
      label: 'Maryland Department of Labor: FAMLI employer contributions',
      url: 'https://labor.maryland.gov/famli/employers/make-contributions',
    },
  ],
  faqRate: {
    question: 'What are the Maryland income tax brackets for 2027?',
    answer:
      'Maryland has ten state brackets: 2%, 3%, 4%, 4.75%, 5%, 5.25%, 5.5%, 5.75%, 6.25% and 6.5%. For single filers the 4.75% bracket runs from $3,000 to $100,000 and the 6.5% rate applies above $1,000,000. The 2027 standard deduction is $3,500 single ($7,000 joint or head of household) plus a $3,200 personal exemption per taxpayer.',
  },
  faqLocal: {
    question: 'How much are Maryland county income tax and FAMLI in 2027?',
    answer:
      'Maryland counties and Baltimore City charge local income tax between 2.25% and 3.3% of Maryland taxable income. Starting January 1, 2027, Maryland FAMLI also withholds up to 0.45% of wages up to $192,300 from employees; employers pay a matching 0.45%.',
  },
  related: ['', 'virginia-paycheck-calculator', 'pennsylvania-paycheck-calculator'],
});
