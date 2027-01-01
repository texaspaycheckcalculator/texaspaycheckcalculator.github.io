import { buildStatePage } from '../statePageBuilder';
import { quickFigure } from '../../lib/examples';
import { money } from '../../lib/format';

const r60 = quickFigure('IN').result;
const r100 = quickFigure('IN', 100000).result;
const r60Marion = quickFigure('IN', 60000, { indianaCountyRate: 2.02 }).result;

export const indiana = buildStatePage({
  slug: 'indiana-paycheck-calculator',
  stateKey: 'IN',
  stateName: 'Indiana',
  title: 'Indiana Paycheck Calculator 2027 – 2.9% State Tax + County Tax',
  description:
    'Free Indiana paycheck calculator for 2027. Estimate take-home pay after Indiana’s 2.9% state income tax, your county income tax, federal tax and FICA.',
  heroLead:
    'Indiana’s state income tax rate drops to 2.9% for 2027, and most residents also pay a county income tax of 0.5% to 3% on the same taxable wages. Enter your salary and county rate to see what you keep.',
  heroFact: {
    value: '2.9%',
    label: 'Indiana state income tax rate for 2027',
    note: 'Down from 2.95% in 2026. County income tax adds 0.5%–3% depending on where you live.',
  },
  quickLead:
    'Indiana’s state income tax drops to 2.9% for 2027, and most residents also pay a county income tax of 0.5% to 3% on the same taxable wages.',
  taxSummary:
    'federal income tax, Indiana’s 2.9% state income tax, county income tax, Social Security and Medicare',
  stateTaxLabel: 'Indiana income tax',
  localTaxLabel: 'Indiana county income tax',
  paycheckIntro:
    'A 2027 Indiana paycheck has four withholding layers: federal income tax, Indiana’s 2.9% state income tax, Indiana county income tax and FICA. The county rate depends on where you lived on January 1, and it applies to the same taxable wages as the state tax after personal exemptions.',
  stateTaxCard:
    'Flat 2.9% for 2027 after $1,000 per personal exemption (one for single, two for married filing jointly if a spouse is claimed). Indiana has no standard deduction for withholding; dependent exemptions are extra.',
  localCard:
    'County income tax of 0.5% to 3% on the same taxable wages as state tax. Rates vary by county — enter your county of residence’s 2027 rate in the calculator.',
  localTaxHtml: `
    <p>Indiana is one of the few states where <strong>every county</strong> can levy its own income tax on wages. Rates range from <strong>0.5% in Porter County to 3.0% in Randolph County</strong> for 2027. Examples: Marion County (Indianapolis) 2.02%, Lake County 1.5%, Hamilton County 1.1%, Allen County 1.59%, St. Joseph County 1.75%. Four counties changed rates for 2027: LaPorte 1.65%, Miami 2.4%, Monroe 2.205% and Tippecanoe 1.38%.</p>
    <p>The county tax uses the same taxable wage base as Indiana state tax — after the personal exemptions on Form WH-4. The rate that applies is the county where you lived on January 1 (or the Indiana county of principal employment if you lived out of state on January 1). Because the calculator defaults to 0%, enter your county rate to include it.</p>
  `,
  rateTableTitle: 'Indiana state and county income tax rates for 2027',
  rateIntro:
    'Indiana’s individual adjusted gross income tax rate falls to <strong>2.9% for 2027</strong>, down from 2.95% in 2026. The state applies that rate after $1,000 per personal exemption, and counties add their own income tax rates on the same taxable wages.',
  rateTableHtml: `
    <div class="table-wrap"><table>
      <thead><tr><th>Indiana 2027 item</th><th>Amount</th></tr></thead>
      <tbody>
        <tr><td>State income tax rate</td><td class="num">2.90% flat</td></tr>
        <tr><td>Personal exemption (line 5, Form WH-4)</td><td class="num">$1,000 each</td></tr>
        <tr><td>Dependent exemptions (lines 6–8)</td><td class="num">$1,500–$3,000 each (not modeled)</td></tr>
        <tr><td>County income tax range</td><td class="num">0.5% – 3.0%</td></tr>
        <tr><td>Marion County (Indianapolis)</td><td class="num">2.02%</td></tr>
        <tr><td>Lake County / Hamilton County / Allen County</td><td class="num">1.5% / 1.1% / 1.59%</td></tr>
      </tbody>
    </table></div>
    <p class="note">Departmental Notice #1 (effective January 1, 2027) sets county rates. State and county tax both apply to wages after the Form WH-4 exemption deductions. County rates can change in January and October; the calculator clamps the county rate field to 0%–3%.</p>
  `,
  rateExplanationHtml: `
    <p>For a single worker earning $60,000 in a county with no local tax entered, Indiana taxable wages are $59,000 after the $1,000 personal exemption. State income tax is <strong>${money(r60.stateIncomeTax)}</strong>. If you live in Marion County, the 2.02% county tax adds about <strong>${money(r60Marion.localTax)}</strong>, bringing total Indiana state and county tax to roughly <strong>${money(r60Marion.stateIncomeTax + r60Marion.localTax)}</strong>. At $100,000, state tax alone is about <strong>${money(r100.stateIncomeTax)}</strong>.</p>
    <p>Because the county tax uses the same taxable wages as the state tax, every extra dollar of county rate adds roughly 1% of taxable pay at a 1% county rate. Moving or working across a county line can change your county rate; withholding follows your county of residence on January 1.</p>
  `,
  withholdingHtml: `
    <p>Indiana employees complete <strong>Form WH-4</strong> to claim personal and dependent exemptions and to identify their Indiana county of residence. Federal withholding follows <strong>Form W-4</strong>. The calculator includes the personal exemptions you would typically claim (one for single, head of household or married filing separately; two for married filing jointly) and leaves out dependent exemptions.</p>
    <p>Indiana starts from federal adjusted gross income, so traditional 401(k) deferrals, Section 125 health premiums and HSA/FSA contributions generally reduce Indiana state and county taxable wages as well as federal wages. This calculator applies the same pre-tax wage base to federal, state and county withholding.</p>
  `,
  retirementNote:
    'Indiana generally follows federal treatment of traditional 401(k) deferrals, Section 125 health premiums and HSA/FSA contributions, so these payroll deductions reduce Indiana state and county taxable wages as well as federal wages. Traditional 401(k) deferrals do not reduce Social Security or Medicare.',
  examplesNote:
    'Single filer, paid every two weeks, no pre-tax deductions. Uses Indiana’s 2.9% state rate, one $1,000 personal exemption and no county tax by default. Add your county rate (0.5%–3%) in the calculator to include county income tax.',
  sources: [
    {
      label: 'Indiana Department of Revenue: Departmental Notice #1 (2027 county rates)',
      url: 'https://www.in.gov/dor/files/dn01.pdf',
    },
    {
      label: 'Indiana Department of Revenue: Rates, fees and penalties',
      url: 'https://www.in.gov/dor/resources/tax-rates-and-reports/rates-fees-and-penalties/',
    },
    {
      label: 'Indiana Department of Revenue: Withholding tax forms and WH-4',
      url: 'https://www.in.gov/dor/tax-forms/withholding-tax-forms/',
    },
  ],
  faqRate: {
    question: 'What is Indiana’s state income tax rate for 2027?',
    answer:
      'Indiana’s state individual income tax rate is 2.9% for 2027, down from 2.95% in 2026. The rate applies to taxable wages after $1,000 per personal exemption claimed on Form WH-4. Counties add their own income tax rates of 0.5% to 3% on the same taxable wages.',
  },
  faqLocal: {
    question: 'How does Indiana county income tax work in 2027?',
    answer:
      'Indiana’s 92 counties each set a local income tax rate, ranging from 0.5% in Porter County to 3.0% in Randolph County for 2027. Marion County (Indianapolis) is 2.02%, Lake County is 1.5%, Hamilton County is 1.1% and Allen County is 1.59%. The tax uses the same taxable wages as Indiana state income tax after Form WH-4 exemptions and is based on your county of residence on January 1 (or principal Indiana work county for out-of-state residents). Enter your county rate in the calculator.',
  },
  related: ['', 'illinois-paycheck-calculator', 'kentucky-paycheck-calculator', 'michigan-paycheck-calculator'],
});
