import { buildStatePage } from '../statePageBuilder';
import { quickFigure } from '../../lib/examples';
import { money } from '../../lib/format';

const r60 = quickFigure('KY').result;
const r100 = quickFigure('KY', 100000).result;
const r60Louisville = quickFigure('KY', 60000, { kentuckyLocalRate: 2.2 }).result;

export const kentucky = buildStatePage({
  slug: 'kentucky-paycheck-calculator',
  stateKey: 'KY',
  stateName: 'Kentucky',
  title: 'Kentucky Paycheck Calculator 2027 – 3.5% Flat Tax & $3,470 Deduction',
  description:
    'Free Kentucky paycheck calculator for 2027. Estimate take-home pay after Kentucky’s 3.5% flat income tax, the $3,470 standard deduction, optional local occupational tax, federal tax and FICA.',
  heroLead:
    'Kentucky taxes wages at a flat 3.5% in 2027 after a $3,470 standard deduction. Enter your salary — and your local occupational tax rate if one applies — to see what reaches your account.',
  heroFact: {
    value: '3.5%',
    label: 'Kentucky flat income tax rate for 2027',
    note: 'Applied after the $3,470 standard deduction. Louisville and Lexington add separate local occupational taxes.',
  },
  quickLead:
    'Kentucky taxes wages at a flat 3.5% in 2027 after a $3,470 standard deduction, and some cities add a local occupational license tax.',
  taxSummary:
    'federal income tax, Kentucky’s 3.5% income tax, any local occupational tax, Social Security and Medicare',
  stateTaxLabel: 'Kentucky income tax',
  localTaxLabel: 'Kentucky local occupational tax',
  paycheckIntro:
    'A 2027 Kentucky paycheck has federal income tax, a flat 3.5% Kentucky income tax after the $3,470 standard deduction, FICA and, in some cities or counties, a local occupational license tax. Kentucky state withholding itself is simple: one rate, one deduction and no personal exemptions or allowances.',
  stateTaxCard:
    'Flat 3.5% for 2027 after the $3,470 standard deduction. The same formula applies to every filing status; there are no personal exemptions or allowances for state withholding.',
  localCard:
    'No statewide local income tax, but some cities and counties levy occupational license taxes — for example Louisville Metro (2.2% residents, 1.45% nonresidents) and Lexington-Fayette (2.25%). Enter your local rate if one applies.',
  localTaxHtml: `
    <p>Kentucky’s state income tax is uniform statewide, but <strong>local occupational license taxes</strong> are not. Louisville Metro (Jefferson County) generally withholds <strong>2.2%</strong> from residents who work in the county and <strong>1.45%</strong> from nonresident workers. Lexington-Fayette Urban County charges a <strong>2.25%</strong> occupational license fee on compensation, and Fayette County residents may also see a separate school district tax. Other cities, counties and school districts set their own rates — some have none.</p>
    <p>These local taxes are separate from Kentucky income tax and are usually calculated on gross wages. Enter your local rate in the calculator to include it; leave it at 0 if you do not work in a taxing jurisdiction. Rules about residency, work location and credits can be complex, so confirm your rate with your employer or local government.</p>
  `,
  rateTableTitle: 'Kentucky income tax rate and standard deduction for 2027',
  rateIntro:
    'Kentucky uses a flat individual income tax. The rate is <strong>3.5% for 2027</strong> (unchanged from 2026), applied after an inflation-adjusted standard deduction of <strong>$3,470</strong> for 2027. Kentucky has no personal exemptions or filing-status brackets for wage withholding.',
  rateTableHtml: `
    <div class="table-wrap"><table>
      <thead><tr><th>Kentucky 2027 item</th><th>Amount</th></tr></thead>
      <tbody>
        <tr><td>Flat income tax rate</td><td class="num">3.50%</td></tr>
        <tr><td>Standard deduction</td><td class="num">$3,470</td></tr>
        <tr><td>Personal exemptions</td><td class="num">None</td></tr>
        <tr><td>Filing-status brackets</td><td class="num">None — same rate and deduction</td></tr>
        <tr><td>Local occupational tax (optional)</td><td class="num">Enter your city/county rate</td></tr>
      </tbody>
    </table></div>
    <p class="note">The Kentucky Department of Revenue’s 2027 withholding formula multiplies annual wages minus $3,470 by 3.5% and divides by the number of pay periods. Local occupational taxes, where they apply, are set separately by city, county or school district.</p>
  `,
  rateExplanationHtml: `
    <p>For a single worker earning $60,000, Kentucky taxable wages are $56,530 after the $3,470 standard deduction. At 3.5%, state income tax is <strong>${money(r60.stateIncomeTax)}</strong>. At $100,000, Kentucky tax is about <strong>${money(r100.stateIncomeTax)}</strong>.</p>
    <p>If you work in Louisville Metro and live in Jefferson County, the 2.2% local occupational tax adds about <strong>${money(r60Louisville.localTax)}</strong> on $60,000 of gross wages, bringing total Kentucky state and local tax to roughly <strong>${money(r60Louisville.stateIncomeTax + r60Louisville.localTax)}</strong> before federal income tax and FICA.</p>
  `,
  withholdingHtml: `
    <p>Kentucky does not use allowances for withholding. Employees only need <strong>Form K-4</strong> if they claim an exemption or want extra withholding. Employers apply the flat 3.5% rate to annualized wages after the $3,470 standard deduction; federal withholding follows <strong>Form W-4</strong>. Local occupational taxes use separate city or county forms and rules.</p>
    <p>Kentucky income tax starts from federal adjusted gross income, so traditional 401(k) deferrals, Section 125 health premiums and HSA/FSA contributions that reduce federal wages generally reduce Kentucky wages as well. Local occupational taxes are often based on gross pay and may not follow the same deductions.</p>
  `,
  retirementNote:
    'Kentucky generally follows federal treatment of traditional 401(k) deferrals, Section 125 health premiums and HSA/FSA contributions, so these payroll deductions reduce Kentucky taxable wages as well as federal wages. Traditional 401(k) deferrals do not reduce Social Security or Medicare. Local occupational taxes may be based on gross wages instead.',
  examplesNote:
    'Single filer, paid every two weeks, no pre-tax deductions and no local occupational tax. Includes Kentucky’s 3.5% flat rate and the $3,470 standard deduction for 2027. Add your city or county occupational rate if one applies.',
  sources: [
    {
      label: 'Kentucky Department of Revenue: 2027 Withholding Tax Formula',
      url: 'https://revenue.ky.gov/Forms/2027%20Withholding%20Comp%20Formula%2042A003%20TCF.pdf',
    },
    {
      label: 'Kentucky Department of Revenue: 2027 standard deduction announcement',
      url: 'https://revenue.ky.gov/News/Pages/Kentucky-DOR-Announces-2027-Standard-Deduction.aspx',
    },
    {
      label: 'Kentucky Department of Revenue: Employer payroll withholding',
      url: 'https://revenue.ky.gov/Business/Pages/Employer-Payroll-Withholding.aspx',
    },
  ],
  faqRate: {
    question: 'What is Kentucky’s income tax rate for 2027?',
    answer:
      'Kentucky’s individual income tax rate is a flat 3.5% for 2027, unchanged from 2026. The 2027 standard deduction used in the withholding formula is $3,470. There are no personal exemptions or filing-status brackets, so annual wages minus $3,470 are taxed at 3.5% for every filing status.',
  },
  faqLocal: {
    question: 'Does Kentucky have local income taxes?',
    answer:
      'Kentucky has no statewide local income tax, but some cities and counties levy occupational license taxes on wages. Louisville Metro generally charges 2.2% for residents and 1.45% for nonresidents, and Lexington-Fayette charges 2.25%. Other places set their own rates or have none. These local taxes are separate from the 3.5% state income tax and can be entered in the calculator’s local rate field.',
  },
  related: ['', 'tennessee-paycheck-calculator', 'indiana-paycheck-calculator', 'ohio-paycheck-calculator'],
});
