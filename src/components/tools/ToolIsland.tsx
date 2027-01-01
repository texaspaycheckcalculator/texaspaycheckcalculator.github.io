import { useEffect, useMemo, useRef, useState } from 'preact/hooks';
import type { ComponentChildren } from 'preact';
import './tools.css';
import ScenarioTool from './ScenarioTool';
import { trackEvent } from '../../lib/track';
import { money, money0, percent } from '../../lib/format';
import {
  calculate401kImpact,
  calculateBonus,
  calculateEmployerCost,
  calculateHsaFsa,
  calculateOvertime,
  calculateRaise,
  calculateSelfEmployment,
  calculateSeverance,
  calculateW4,
  compareOffers,
  convertPayFrequency,
  hourlyToSalary,
  targetGrossForNet,
} from '../../lib/tools';
import {
  FILING_STATUS_LABELS,
  FREQUENCY_LABELS,
  PERIODS_PER_YEAR,
  STATE_OPTIONS,
  type FilingStatus,
  type PayFrequency,
  type StateKey,
} from '../../lib/tax';

interface Props {
  tool: string;
}

interface Option {
  value: string;
  label: string;
}

const STATE_OPTIONS_LIST: Option[] = STATE_OPTIONS.map(({ value, label }) => ({ value, label }));
const FILING_OPTIONS: Option[] = (Object.keys(FILING_STATUS_LABELS) as FilingStatus[]).map((value) => ({
  value,
  label: FILING_STATUS_LABELS[value],
}));
const FREQUENCY_OPTIONS: Option[] = (Object.keys(PERIODS_PER_YEAR) as PayFrequency[]).map((value) => ({
  value,
  label: `${FREQUENCY_LABELS[value]} (${PERIODS_PER_YEAR[value]})`,
}));

function toNumber(event: Event): number {
  const value = (event.currentTarget as HTMLInputElement).value;
  if (value.trim() === '') return 0;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : 0;
}

function nv(value: number): string {
  return value === 0 ? '' : String(value);
}

function NumField({
  label,
  value,
  onChange,
  prefix,
  suffix,
  step = 1,
  children,
}: {
  label: string;
  value: number;
  onChange: (value: number) => void;
  prefix?: string;
  suffix?: string;
  step?: number;
  children?: ComponentChildren;
}) {
  return (
    <label class="tool-field">
      <span class="tool-label">{label}</span>
      <span class="tool-affix">
        {prefix && <span class="tool-prefix">{prefix}</span>}
        <input
          type="number"
          inputMode="decimal"
          min="0"
          step={step}
          placeholder="0"
          value={nv(value)}
          onInput={(event) => onChange(Math.max(0, toNumber(event)))}
        />
        {suffix && <span class="tool-suffix">{suffix}</span>}
      </span>
      {children}
    </label>
  );
}

function SelectField({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: Option[];
}) {
  return (
    <label class="tool-field">
      <span class="tool-label">{label}</span>
      <select
        class="tool-select"
        value={value}
        onChange={(event) => onChange((event.currentTarget as HTMLSelectElement).value)}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}

function Seg({
  value,
  options,
  onChange,
  label,
}: {
  value: string;
  options: Option[];
  onChange: (value: string) => void;
  label: string;
}) {
  return (
    <div class="tool-field">
      <span class="tool-label">{label}</span>
      <div class="tool-seg" role="group" aria-label={label}>
        {options.map((option) => (
          <button
            key={option.value}
            type="button"
            class={value === option.value ? 'is-active' : ''}
            aria-pressed={value === option.value}
            onClick={() => onChange(option.value)}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
}

function Top({ label, tag = '2027' }: { label: string; tag?: string }) {
  return (
    <div class="tool-result-top">
      <span class="tool-result-label">{label}</span>
      <span class="tool-result-tag">{tag}</span>
    </div>
  );
}

function ficaOf(r: { socialSecurity: number; medicare: number; additionalMedicare: number }): number {
  return r.socialSecurity + r.medicare + r.additionalMedicare;
}

function stateLocalOf(r: { stateIncomeTax: number; localTax: number; stateLeave: number }): number {
  return r.stateIncomeTax + r.localTax + r.stateLeave;
}

/* ------------------------------------------------------------------ */
/* 1. Bonus tax calculator                                             */
/* ------------------------------------------------------------------ */
function BonusTool() {
  const [bonus, setBonus] = useState(10000);
  const [ytd, setYtd] = useState(60000);
  const [state, setState] = useState<StateKey>('TX');
  const [filing, setFiling] = useState<FilingStatus>('single');
  const r = useMemo(
    () => calculateBonus({ bonus, ytdWages: ytd, state, filingStatus: filing }),
    [bonus, ytd, state, filing],
  );

  return (
    <div class="tool-root">
      <div class="tool-workspace">
        <div class="tool-panel">
          <div class="tool-panel-title">Bonus details</div>
          <NumField label="Bonus amount before tax" value={bonus} onChange={setBonus} prefix="$" step={500} />
          <div class="tool-grid-2">
            <NumField label="Wages already paid this year" value={ytd} onChange={setYtd} prefix="$" step={1000} />
            <SelectField label="State" value={state} onChange={(v) => setState(v as StateKey)} options={STATE_OPTIONS_LIST} />
          </div>
          <SelectField label="Filing status" value={filing} onChange={(v) => setFiling(v as FilingStatus)} options={FILING_OPTIONS} />
          <p class="tool-footnote">Assumes the bonus is paid separately from regular wages so the 22% flat federal supplemental rate applies. If your employer adds it to regular pay, withholding can differ.</p>
        </div>
        <div class="tool-result">
          <Top label="Estimated bonus take-home" />
          <div class="tool-big">{money(r.net)}</div>
          <div class="tool-unit">
            You keep <strong>{percent(r.keepRate)}</strong> of a {money0(r.bonus)} bonus
          </div>
          <table class="tool-table">
            <thead>
              <tr><th>Withholding</th><th>Amount</th></tr>
            </thead>
            <tbody>
              <tr><td>Federal supplemental tax (22% flat)</td><td class="neg">−{money(r.federal)}</td></tr>
              <tr><td>Social Security (6.2%)</td><td class="neg">−{money(r.socialSecurity)}</td></tr>
              <tr><td>Medicare (1.45%)</td><td class="neg">−{money(r.medicare)}</td></tr>
              {r.additionalMedicare > 0 && (
                <tr><td>Additional Medicare (0.9%)</td><td class="neg">−{money(r.additionalMedicare)}</td></tr>
              )}
              <tr><td>State &amp; local payroll tax</td><td class="neg">−{money(r.stateLocal)}</td></tr>
              <tr class="is-total"><td>Net bonus</td><td>{money(r.net)}</td></tr>
            </tbody>
          </table>
          <p class="tool-note">Federal uses 22% up to $1 million and 37% above $1 million. State and local amounts are incremental 2027 estimates for your selection. Not tax advice.</p>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 2. Compare offers / states                                          */
/* ------------------------------------------------------------------ */
function CompareTool() {
  const [salaryA, setSalaryA] = useState(70000);
  const [stateA, setStateA] = useState<StateKey>('TX');
  const [salaryB, setSalaryB] = useState(75000);
  const [stateB, setStateB] = useState<StateKey>('NYC');
  const [filing, setFiling] = useState<FilingStatus>('single');
  const [frequency, setFrequency] = useState<PayFrequency>('biweekly');
  const r = useMemo(
    () => compareOffers({ salaryA, stateA, salaryB, stateB, filingStatus: filing, payFrequency: frequency }),
    [salaryA, stateA, salaryB, stateB, filing, frequency],
  );
  const stateLabelOf = (s: StateKey) => STATE_OPTIONS.find((o) => o.value === s)?.label ?? s;
  const aLabel = stateLabelOf(stateA);
  const bLabel = stateLabelOf(stateB);

  return (
    <div class="tool-root">
      <div class="tool-workspace">
        <div class="tool-panel">
          <div class="tool-panel-title">Two offers, side by side</div>
          <div class="tool-offer-grid">
            <div class="tool-offer">
              <div class="tool-offer-title"><span class="tool-offer-mark">A</span> Offer A</div>
              <NumField label="Annual salary" value={salaryA} onChange={setSalaryA} prefix="$" step={1000} />
              <SelectField label="State" value={stateA} onChange={(v) => setStateA(v as StateKey)} options={STATE_OPTIONS_LIST} />
            </div>
            <div class="tool-offer">
              <div class="tool-offer-title"><span class="tool-offer-mark">B</span> Offer B</div>
              <NumField label="Annual salary" value={salaryB} onChange={setSalaryB} prefix="$" step={1000} />
              <SelectField label="State" value={stateB} onChange={(v) => setStateB(v as StateKey)} options={STATE_OPTIONS_LIST} />
            </div>
          </div>
          <div class="tool-grid-2">
            <SelectField label="Filing status" value={filing} onChange={(v) => setFiling(v as FilingStatus)} options={FILING_OPTIONS} />
            <SelectField label="Pay schedule" value={frequency} onChange={(v) => setFrequency(v as PayFrequency)} options={FREQUENCY_OPTIONS} />
          </div>
          <p class="tool-footnote">Both offers use the filing status and pay schedule selected above, with no pre-tax deductions or bonuses. New York City offers assume NYC residency.</p>
        </div>
        <div class="tool-result">
          <Top label="Which offer pays more after tax?" />
          {r.winner === 'tie' ? (
            <>
              <div class="tool-big">{money(0)}</div>
              <div class="tool-unit">difference in annual take-home pay</div>
            </>
          ) : (
            <>
              <div class="tool-big">{money(Math.abs(r.annualDiff))}</div>
              <div class="tool-unit">
                more take-home per year with <strong>Offer {r.winner}</strong>
              </div>
            </>
          )}
          <div class="tool-compare">
            <div class={`tool-compare-card${r.winner === 'A' ? ' is-winner' : ''}`}>
              <span>Offer A · {aLabel}</span>
              <strong>{money(r.a.netAnnual)}</strong>
              <small>{money(r.a.netPerPeriod)} per paycheck · {money(r.a.totalTaxes)} taxes</small>
            </div>
            <div class={`tool-compare-card${r.winner === 'B' ? ' is-winner' : ''}`}>
              <span>Offer B · {bLabel}</span>
              <strong>{money(r.b.netAnnual)}</strong>
              <small>{money(r.b.netPerPeriod)} per paycheck · {money(r.b.totalTaxes)} taxes</small>
            </div>
          </div>
          <table class="tool-table">
            <thead>
              <tr><th>Line item</th><th>Offer A</th><th>Offer B</th></tr>
            </thead>
            <tbody>
              <tr><td>Gross salary</td><td>{money(r.a.grossAnnual)}</td><td>{money(r.b.grossAnnual)}</td></tr>
              <tr><td>Federal income tax</td><td class="neg">−{money(r.a.federalIncomeTax)}</td><td class="neg">−{money(r.b.federalIncomeTax)}</td></tr>
              <tr><td>FICA</td><td class="neg">−{money(ficaOf(r.a))}</td><td class="neg">−{money(ficaOf(r.b))}</td></tr>
              <tr><td>State &amp; local</td><td class="neg">−{money(stateLocalOf(r.a))}</td><td class="neg">−{money(stateLocalOf(r.b))}</td></tr>
              <tr class="is-total"><td>Take-home per year</td><td>{money(r.a.netAnnual)}</td><td>{money(r.b.netAnnual)}</td></tr>
            </tbody>
          </table>
          <p class="tool-note">Both offers use the same pay schedule, filing status and no pre-tax deductions. Cost of living, benefits and commute are not included.</p>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 3. Target take-home pay                                             */
/* ------------------------------------------------------------------ */
function TargetNetTool() {
  const [target, setTarget] = useState(2000);
  const [state, setState] = useState<StateKey>('TX');
  const [filing, setFiling] = useState<FilingStatus>('single');
  const [frequency, setFrequency] = useState<PayFrequency>('biweekly');
  const r = useMemo(
    () => targetGrossForNet({ targetNetPerPaycheck: target, state, filingStatus: filing, payFrequency: frequency }),
    [target, state, filing, frequency],
  );
  const stateLabel = STATE_OPTIONS.find((o) => o.value === state)?.label ?? state;

  return (
    <div class="tool-root">
      <div class="tool-workspace">
        <div class="tool-panel">
          <div class="tool-panel-title">Pay you want to take home</div>
          <NumField label="Desired take-home per paycheck" value={target} onChange={setTarget} prefix="$" step={100} />
          <div class="tool-grid-2">
            <SelectField label="Pay schedule" value={frequency} onChange={(v) => setFrequency(v as PayFrequency)} options={FREQUENCY_OPTIONS} />
            <SelectField label="State" value={state} onChange={(v) => setState(v as StateKey)} options={STATE_OPTIONS_LIST} />
          </div>
          <SelectField label="Filing status" value={filing} onChange={(v) => setFiling(v as FilingStatus)} options={FILING_OPTIONS} />
          <p class="tool-footnote">Enter the amount you want to see in your bank account each payday. The tool solves for the gross salary that could produce it under 2027 rules, assuming no pre-tax deductions.</p>
        </div>
        <div class="tool-result">
          <Top label="Salary needed before taxes" />
          {r ? (
            <>
              <div class="tool-big">{money0(r.grossAnnual)}</div>
              <div class="tool-unit">
                gross salary · <strong>{money(r.grossPerPaycheck)}</strong> per paycheck before tax
              </div>
              <div class="tool-sub">
                To take home <strong>{money(target)}</strong> per paycheck ({money(r.targetAnnualNet)} a year) in {stateLabel}.
              </div>
              <table class="tool-table">
                <thead><tr><th>Annual estimate</th><th>Amount</th></tr></thead>
                <tbody>
                  <tr><td>Gross salary needed</td><td>{money(r.result.grossAnnual)}</td></tr>
                  <tr><td>Federal income tax</td><td class="neg">−{money(r.result.federalIncomeTax)}</td></tr>
                  <tr><td>Social Security &amp; Medicare</td><td class="neg">−{money(ficaOf(r.result))}</td></tr>
                  <tr><td>State, local &amp; leave</td><td class="neg">−{money(stateLocalOf(r.result))}</td></tr>
                  <tr class="is-total"><td>Take-home per year</td><td>{money(r.result.netAnnual)}</td></tr>
                </tbody>
              </table>
              <p class="tool-note">Solved by searching gross salary until estimated net pay reached your target. Results are rounded up to the next $100 of salary. Actual offers may differ by a few dollars.</p>
            </>
          ) : (
            <p class="tool-sub">Enter a target take-home amount greater than zero.</p>
          )}
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 4. Hourly to salary                                                 */
/* ------------------------------------------------------------------ */
function HourlySalaryTool() {
  const [rate, setRate] = useState(25);
  const [hours, setHours] = useState(40);
  const [ot, setOt] = useState(0);
  const [state, setState] = useState<StateKey>('TX');
  const [filing, setFiling] = useState<FilingStatus>('single');
  const r = useMemo(
    () => hourlyToSalary({ hourlyRate: rate, hoursPerWeek: hours, overtimeHours: ot, state, filingStatus: filing }),
    [rate, hours, ot, state, filing],
  );
  const stateLabel = STATE_OPTIONS.find((o) => o.value === state)?.label ?? state;
  const th = r.takeHome;

  return (
    <div class="tool-root">
      <div class="tool-workspace">
        <div class="tool-panel">
          <div class="tool-panel-title">Your hourly schedule</div>
          <NumField label="Hourly rate" value={rate} onChange={setRate} prefix="$" suffix="/hr" step={0.5} />
          <div class="tool-grid-2">
            <NumField label="Regular hours per week" value={hours} onChange={setHours} suffix="hrs" step={1} />
            <NumField label="Overtime hours (1.5×)" value={ot} onChange={setOt} suffix="hrs" step={1} />
          </div>
          <div class="tool-grid-2">
            <SelectField label="State for take-home estimate" value={state} onChange={(v) => setState(v as StateKey)} options={STATE_OPTIONS_LIST} />
            <SelectField label="Filing status" value={filing} onChange={(v) => setFiling(v as FilingStatus)} options={FILING_OPTIONS} />
          </div>
          <p class="tool-footnote">Assumes 52 working weeks a year. Overtime hours are paid at 1.5 times the regular rate and are on top of regular hours. Take-home uses biweekly pay and no deductions.</p>
        </div>
        <div class="tool-result">
          <Top label="Yearly pay before taxes" />
          <div class="tool-big">{money(r.annualPay)}</div>
          <div class="tool-unit">
            per year · <strong>{money(r.weeklyPay)}</strong> gross per week
          </div>
          <div class="tool-mini-grid">
            <div class="tool-mini"><span>Weekly</span><strong>{money(r.weeklyPay)}</strong></div>
            <div class="tool-mini"><span>Every 2 weeks</span><strong>{money(r.biweeklyPay)}</strong></div>
            <div class="tool-mini"><span>Monthly</span><strong>{money(r.monthlyPay)}</strong></div>
          </div>
          {th && (
            <table class="tool-table">
              <thead><tr><th>With {stateLabel} taxes</th><th>Gross</th><th>Take-home</th></tr></thead>
              <tbody>
                <tr><td>Per year</td><td>{money(r.annualPay)}</td><td>{money(th.netAnnual)}</td></tr>
                <tr><td>Every 2 weeks</td><td>{money(r.biweeklyPay)}</td><td>{money(th.netPerPeriod)}</td></tr>
                <tr class="is-total"><td>Total taxes per year</td><td>—</td><td>{money(th.totalTaxes)}</td></tr>
              </tbody>
            </table>
          )}
          <p class="tool-note">Gross pay = (regular hours + overtime hours × 1.5) × rate × 52 weeks. Take-home is an estimate after federal tax, FICA and {stateLabel} rules.</p>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 5. Pay raise calculator                                             */
/* ------------------------------------------------------------------ */
function RaiseTool() {
  const [salary, setSalary] = useState(60000);
  const [raiseType, setRaiseType] = useState<'percent' | 'amount'>('percent');
  const [raiseValue, setRaiseValue] = useState(10);
  const [state, setState] = useState<StateKey>('TX');
  const [filing, setFiling] = useState<FilingStatus>('single');
  const [frequency, setFrequency] = useState<PayFrequency>('biweekly');
  const r = useMemo(
    () =>
      calculateRaise({
        currentSalary: salary,
        raiseType,
        raiseValue,
        state,
        filingStatus: filing,
        payFrequency: frequency,
      }),
    [salary, raiseType, raiseValue, state, filing, frequency],
  );

  return (
    <div class="tool-root">
      <div class="tool-workspace">
        <div class="tool-panel">
          <div class="tool-panel-title">Your current pay &amp; raise</div>
          <NumField label="Current annual salary" value={salary} onChange={setSalary} prefix="$" step={1000} />
          <Seg
            label="Raise given as"
            value={raiseType}
            onChange={(v) => setRaiseType(v as 'percent' | 'amount')}
            options={[
              { value: 'percent', label: 'Percent' },
              { value: 'amount', label: 'Dollar amount' },
            ]}
          />
          <NumField
            label={raiseType === 'percent' ? 'Raise percentage' : 'Raise amount per year'}
            value={raiseValue}
            onChange={setRaiseValue}
            prefix={raiseType === 'amount' ? '$' : undefined}
            suffix={raiseType === 'percent' ? '%' : undefined}
            step={raiseType === 'percent' ? 0.5 : 500}
          />
          <div class="tool-grid-2">
            <SelectField label="State" value={state} onChange={(v) => setState(v as StateKey)} options={STATE_OPTIONS_LIST} />
            <SelectField label="Pay schedule" value={frequency} onChange={(v) => setFrequency(v as PayFrequency)} options={FREQUENCY_OPTIONS} />
          </div>
          <SelectField label="Filing status" value={filing} onChange={(v) => setFiling(v as FilingStatus)} options={FILING_OPTIONS} />
        </div>
        <div class="tool-result">
          <Top label="What the raise is worth after tax" />
          <div class="tool-big">{money(r.annualNetIncrease)}</div>
          <div class="tool-unit">
            more take-home per year · <strong>{money(r.perPaycheckIncrease)}</strong> per paycheck
          </div>
          <div class="tool-mini-grid">
            <div class="tool-mini"><span>New salary</span><strong>{money0(r.newSalary)}</strong></div>
            <div class="tool-mini"><span>Raise</span><strong>{money0(r.raiseAmount)}</strong></div>
            <div class="tool-mini"><span>You keep</span><strong>{percent(r.netRaiseKeepRate, 0)}</strong></div>
          </div>
          <table class="tool-table">
            <thead><tr><th>Line item</th><th>Before</th><th>After</th></tr></thead>
            <tbody>
              <tr><td>Gross salary</td><td>{money(r.before.grossAnnual)}</td><td>{money(r.after.grossAnnual)}</td></tr>
              <tr><td>Total taxes</td><td class="neg">−{money(r.before.totalTaxes)}</td><td class="neg">−{money(r.after.totalTaxes)}</td></tr>
              <tr><td>Take-home per year</td><td>{money(r.before.netAnnual)}</td><td>{money(r.after.netAnnual)}</td></tr>
              <tr class="is-total"><td>Increase</td><td>—</td><td class="pos">+{money(r.annualNetIncrease)}</td></tr>
            </tbody>
          </table>
          <p class="tool-note">Same filing status, state and no pre-tax deductions before and after the raise. A raise never lowers your net pay; only the top slice is taxed at a higher rate.</p>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 6. 1099 / self-employment tax                                       */
/* ------------------------------------------------------------------ */
function SelfEmployedTool() {
  const [profit, setProfit] = useState(100000);
  const [otherWages, setOtherWages] = useState(0);
  const [state, setState] = useState<StateKey>('TX');
  const [filing, setFiling] = useState<FilingStatus>('single');
  const r = useMemo(
    () => calculateSelfEmployment({ netProfit: profit, otherWages, state, filingStatus: filing }),
    [profit, otherWages, state, filing],
  );

  return (
    <div class="tool-root">
      <div class="tool-workspace">
        <div class="tool-panel">
          <div class="tool-panel-title">Self-employment income</div>
          <NumField label="Net business profit (after expenses)" value={profit} onChange={setProfit} prefix="$" step={1000} />
          <NumField label="W-2 wages from other jobs (optional)" value={otherWages} onChange={setOtherWages} prefix="$" step={1000} />
          <div class="tool-grid-2">
            <SelectField label="State" value={state} onChange={(v) => setState(v as StateKey)} options={STATE_OPTIONS_LIST} />
            <SelectField label="Filing status" value={filing} onChange={(v) => setFiling(v as FilingStatus)} options={FILING_OPTIONS} />
          </div>
          <p class="tool-footnote">Use your expected net profit for the year (1099-NEC/Schedule C income minus business expenses). We assume you have no other income, credits, itemized deductions or QBI deduction.</p>
        </div>
        <div class="tool-result">
          <Top label="Quarterly tax payment" />
          <div class="tool-big">{money(r.quarterlyPayment)}</div>
          <div class="tool-unit">
            set aside each quarter · <strong>{money(r.totalTax)}</strong> total annual tax
          </div>
          <div class="tool-mini-grid">
            <div class="tool-mini"><span>SE tax</span><strong>{money(r.seTax)}</strong></div>
            <div class="tool-mini"><span>Federal income tax</span><strong>{money(r.federalIncomeTax)}</strong></div>
            <div class="tool-mini"><span>After-tax profit</span><strong>{money(r.afterTaxProfit)}</strong></div>
          </div>
          <table class="tool-table">
            <thead><tr><th>Tax</th><th>Annual estimate</th></tr></thead>
            <tbody>
              <tr><td>Social Security part (12.4% of net earnings)</td><td class="neg">−{money(r.socialSecurity)}</td></tr>
              <tr><td>Medicare part (2.9% of net earnings)</td><td class="neg">−{money(r.medicare)}</td></tr>
              {r.additionalMedicare > 0 && (
                <tr><td>Additional Medicare (0.9%)</td><td class="neg">−{money(r.additionalMedicare)}</td></tr>
              )}
              <tr><td>Self-employment tax</td><td class="neg">−{money(r.seTax)}</td></tr>
              <tr><td>Federal income tax</td><td class="neg">−{money(r.federalIncomeTax)}</td></tr>
              <tr><td>State &amp; local income tax</td><td class="neg">−{money(r.stateAndLocalTax)}</td></tr>
              <tr class="is-total"><td>Total tax</td><td>{money(r.totalTax)}</td></tr>
            </tbody>
          </table>
          <p class="tool-note">Net earnings = 92.35% of net profit. You can deduct half of SE tax on your return, which is reflected in the federal income tax estimate. Quarterly due dates are generally April 15, June 15, September 15 and January 15.</p>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 7. Employer payroll cost                                            */
/* ------------------------------------------------------------------ */
function EmployerCostTool() {
  const [salary, setSalary] = useState(75000);
  const [suiRate, setSuiRate] = useState(2.7);
  const [suiBase, setSuiBase] = useState(9000);
  const [includeFuta, setIncludeFuta] = useState(true);
  const r = useMemo(
    () => calculateEmployerCost({ salary, suiRatePercent: suiRate, suiWageBase: suiBase, includeFuta }),
    [salary, suiRate, suiBase, includeFuta],
  );

  return (
    <div class="tool-root">
      <div class="tool-workspace">
        <div class="tool-panel">
          <div class="tool-panel-title">Employee &amp; state UI settings</div>
          <NumField label="Annual salary" value={salary} onChange={setSalary} prefix="$" step={1000} />
          <div class="tool-grid-2">
            <NumField label="State unemployment (SUI) rate" value={suiRate} onChange={setSuiRate} suffix="%" step={0.1} />
            <NumField label="SUI wage base" value={suiBase} onChange={setSuiBase} prefix="$" step={500} />
          </div>
          <label class="tool-check">
            <input type="checkbox" checked={includeFuta} onChange={(e) => setIncludeFuta((e.currentTarget as HTMLInputElement).checked)} />
            <span>Include federal FUTA (0.6% on first $7,000)</span>
          </label>
          <p class="tool-footnote">SUI rates and wage bases depend on your state and experience rating. The 2.7% / $9,000 figures are a generic example — replace them with your state's notice.</p>
        </div>
        <div class="tool-result">
          <Top label="True annual cost of the employee" />
          <div class="tool-big">{money(r.totalCost)}</div>
          <div class="tool-unit">
            salary plus <strong>{money(r.totalTaxes)}</strong> in employer payroll taxes ({percent(r.overheadRate)} overhead)
          </div>
          <div class="tool-mini-grid">
            <div class="tool-mini"><span>Monthly cost</span><strong>{money(r.monthlyCost)}</strong></div>
            <div class="tool-mini"><span>Quarterly cost</span><strong>{money(r.quarterlyCost)}</strong></div>
            <div class="tool-mini"><span>Employer taxes</span><strong>{money(r.totalTaxes)}</strong></div>
          </div>
          <table class="tool-table">
            <thead><tr><th>Annual cost</th><th>Amount</th></tr></thead>
            <tbody>
              <tr><td>Gross salary</td><td>{money(r.salary)}</td></tr>
              <tr><td>Employer Social Security (6.2%)</td><td>{money(r.socialSecurity)}</td></tr>
              <tr><td>Employer Medicare (1.45%)</td><td>{money(r.medicare)}</td></tr>
              <tr><td>FUTA (0.6% on first $7,000)</td><td>{money(r.futa)}</td></tr>
              <tr><td>State unemployment (SUI)</td><td>{money(r.sui)}</td></tr>
              <tr class="is-total"><td>Total employer cost</td><td>{money(r.totalCost)}</td></tr>
            </tbody>
          </table>
          <p class="tool-note">FUTA assumes the full state credit and no credit reduction. This excludes workers' compensation, health benefits, retirement matches and other perks. Not tax advice.</p>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 8. 401(k) impact                                                    */
/* ------------------------------------------------------------------ */
function K401Tool() {
  const [salary, setSalary] = useState(60000);
  const [pct, setPct] = useState(5);
  const [state, setState] = useState<StateKey>('TX');
  const [filing, setFiling] = useState<FilingStatus>('single');
  const [frequency, setFrequency] = useState<PayFrequency>('biweekly');
  const r = useMemo(
    () =>
      calculate401kImpact({
        salary,
        percent: Math.min(100, pct),
        state,
        filingStatus: filing,
        payFrequency: frequency,
      }),
    [salary, pct, state, filing, frequency],
  );

  return (
    <div class="tool-root">
      <div class="tool-workspace">
        <div class="tool-panel">
          <div class="tool-panel-title">Your 401(k) election</div>
          <NumField label="Annual salary" value={salary} onChange={setSalary} prefix="$" step={1000} />
          <NumField label="Traditional 401(k) deferral" value={pct} onChange={setPct} suffix="% of pay" step={0.5} />
          <div class="tool-grid-2">
            <SelectField label="State" value={state} onChange={(v) => setState(v as StateKey)} options={STATE_OPTIONS_LIST} />
            <SelectField label="Pay schedule" value={frequency} onChange={(v) => setFrequency(v as PayFrequency)} options={FREQUENCY_OPTIONS} />
          </div>
          <SelectField label="Filing status" value={filing} onChange={(v) => setFiling(v as FilingStatus)} options={FILING_OPTIONS} />
          <p class="tool-footnote">Employee deferral only. The 2027 limit is $25,500 (catch-up contributions for age 50+ are separate). Employer match is not included in take-home pay or in these numbers.</p>
        </div>
        <div class="tool-result">
          <Top label="Tax saved by your 401(k)" />
          <div class="tool-big">{money(r.taxSavings)}</div>
          <div class="tool-unit">
            less in income tax this year · <strong>{money(r.contribution)}</strong> invested for retirement
          </div>
          <div class="tool-mini-grid">
            <div class="tool-mini"><span>Per paycheck</span><strong>{money(r.perPaycheckContribution)}</strong></div>
            <div class="tool-mini"><span>Take-home before</span><strong>{money(r.before.netAnnual)}</strong></div>
            <div class="tool-mini"><span>Take-home after</span><strong>{money(r.after.netAnnual)}</strong></div>
          </div>
          <table class="tool-table">
            <thead><tr><th>Annual impact</th><th>Amount</th></tr></thead>
            <tbody>
              <tr><td>401(k) contribution</td><td class="neg">−{money(r.contribution)}</td></tr>
              <tr><td>Take-home without 401(k)</td><td>{money(r.before.netAnnual)}</td></tr>
              <tr><td>Take-home with 401(k)</td><td>{money(r.after.netAnnual)}</td></tr>
              <tr><td>Reduction in take-home pay</td><td class="neg">−{money(r.annualTakeHomeChange)}</td></tr>
              <tr class="is-total"><td>Income tax saved</td><td class="pos">{money(r.taxSavings)}</td></tr>
            </tbody>
          </table>
          {r.capApplied && (
            <div class="tool-message">Your percentage exceeds the 2027 employee limit, so the calculator capped the deferral at $25,500.</div>
          )}
          <p class="tool-note">A traditional 401(k) lowers federal and most state income tax but not Social Security or Medicare. Taxes are calculated on the annual amounts; payroll systems round each paycheck.</p>
        </div>
      </div>
    </div>
  );
}

/* 9. W-4 withholding estimator */
function W4Tool() {
  const [salary, setSalary] = useState(60000);
  const [frequency, setFrequency] = useState<PayFrequency>('biweekly');
  const [filing, setFiling] = useState<FilingStatus>('single');
  const [state, setState] = useState<StateKey>('TX');
  const [step2, setStep2] = useState(false);
  const [credits, setCredits] = useState(0);
  const [otherIncome, setOtherIncome] = useState(0);
  const [deductions, setDeductions] = useState(0);
  const [extra, setExtra] = useState(0);
  const r = useMemo(
    () => calculateW4({ annualSalary: salary, payFrequency: frequency, filingStatus: filing, step2, credits, otherIncome, deductions, extraPerPaycheck: extra, state }),
    [salary, frequency, filing, state, step2, credits, otherIncome, deductions, extra],
  );

  return (
    <div class="tool-root">
      <div class="tool-workspace">
        <div class="tool-panel">
          <div class="tool-panel-title">W-4 withholding details</div>
          <NumField label="Annual salary" value={salary} onChange={setSalary} prefix="$" step={1000} />
          <div class="tool-grid-2">
            <SelectField label="Filing status" value={filing} onChange={(v) => setFiling(v as FilingStatus)} options={FILING_OPTIONS} />
            <SelectField label="Pay schedule" value={frequency} onChange={(v) => setFrequency(v as PayFrequency)} options={FREQUENCY_OPTIONS} />
          </div>
          <SelectField label="State for net estimate" value={state} onChange={(v) => setState(v as StateKey)} options={STATE_OPTIONS_LIST} />
          <label class="tool-check">
            <input type="checkbox" checked={step2} onChange={(e) => setStep2((e.currentTarget as HTMLInputElement).checked)} />
            <span>W-4 Step 2: multiple jobs or spouse also works</span>
          </label>
          <div class="tool-grid-2">
            <NumField label="Step 3 credits ($/year)" value={credits} onChange={setCredits} prefix="$" step={100} />
            <NumField label="Step 4(c) extra withholding ($/paycheck)" value={extra} onChange={setExtra} prefix="$" step={10} />
          </div>
          <div class="tool-grid-2">
            <NumField label="Step 4(a) other income ($/year)" value={otherIncome} onChange={setOtherIncome} prefix="$" step={100} />
            <NumField label="Step 4(b) deductions ($/year)" value={deductions} onChange={setDeductions} prefix="$" step={100} />
          </div>
          <p class="tool-footnote">Uses the 2027 IRS Publication 15-T percentage-method tables. Enter W-4 amounts from your actual form; leave blank for a standard W-4.</p>
        </div>
        <div class="tool-result">
          <Top label="Estimated federal income tax withheld" />
          <div class="tool-big">{money(r.federalPerPaycheck)}</div>
          <div class="tool-unit">
            per paycheck · <strong>{money(r.federalPerYear)}</strong> per year
          </div>
          <div class="tool-mini-grid">
            <div class="tool-mini"><span>Taxable wages</span><strong>{money(r.taxableWages)}</strong></div>
            <div class="tool-mini"><span>FICA</span><strong>{money(r.fica)}</strong></div>
            <div class="tool-mini"><span>Take-home / year</span><strong>{money(r.netAnnual)}</strong></div>
          </div>
          <table class="tool-table">
            <thead><tr><th>Annual estimate</th><th>Amount</th></tr></thead>
            <tbody>
              <tr><td>Federal income tax withheld</td><td class="neg">−{money(r.federalPerYear)}</td></tr>
              <tr><td>Social Security &amp; Medicare</td><td class="neg">−{money(r.fica)}</td></tr>
              <tr><td>Take-home per paycheck</td><td>{money(r.netPerPaycheck)}</td></tr>
              <tr class="is-total"><td>Take-home per year</td><td>{money(r.netAnnual)}</td></tr>
            </tbody>
          </table>
          <p class="tool-note">Along with a new W-4, give your employer the form — not the IRS. This is an annualized withholding estimate, not your final tax liability. State and local taxes depend on your state selection.</p>
        </div>
      </div>
    </div>
  );
}

/* 10. Overtime pay calculator */
function OvertimeTool() {
  const [rate, setRate] = useState(25);
  const [hours, setHours] = useState(40);
  const [ot, setOt] = useState(5);
  const [dt, setDt] = useState(0);
  const [weeks, setWeeks] = useState(52);
  const [state, setState] = useState<StateKey>('TX');
  const [filing, setFiling] = useState<FilingStatus>('single');
  const [frequency, setFrequency] = useState<PayFrequency>('biweekly');
  const r = useMemo(
    () => calculateOvertime({ hourlyRate: rate, regularHours: hours, overtimeHours: ot, doubleTimeHours: dt, weeksPerYear: weeks, state, filingStatus: filing, payFrequency: frequency }),
    [rate, hours, ot, dt, weeks, state, filing, frequency],
  );

  return (
    <div class="tool-root">
      <div class="tool-workspace">
        <div class="tool-panel">
          <div class="tool-panel-title">Overtime hours &amp; rate</div>
          <NumField label="Hourly rate" value={rate} onChange={setRate} prefix="$" suffix="/hr" step={0.5} />
          <div class="tool-grid-2">
            <NumField label="Regular hours per week" value={hours} onChange={setHours} suffix="hrs" step={1} />
            <NumField label="Overtime hours (1.5×)" value={ot} onChange={setOt} suffix="hrs" step={1} />
          </div>
          <div class="tool-grid-2">
            <NumField label="Double-time hours (2×)" value={dt} onChange={setDt} suffix="hrs" step={1} />
            <NumField label="Weeks worked per year" value={weeks} onChange={setWeeks} suffix="wks" step={1} />
          </div>
          <div class="tool-grid-2">
            <SelectField label="State" value={state} onChange={(v) => setState(v as StateKey)} options={STATE_OPTIONS_LIST} />
            <SelectField label="Filing status" value={filing} onChange={(v) => setFiling(v as FilingStatus)} options={FILING_OPTIONS} />
          </div>
          <SelectField label="Pay schedule" value={frequency} onChange={(v) => setFrequency(v as PayFrequency)} options={FREQUENCY_OPTIONS} />
          <p class="tool-footnote">Federal FLSA overtime is 1.5× the regular rate after 40 hours in a workweek. Some states add daily overtime or double-time rules. Enter the hours from your schedule; no pre-tax deductions are included.</p>
        </div>
        <div class="tool-result">
          <Top label="Total pay with overtime" />
          <div class="tool-big">{money(r.grossAnnual)}</div>
          <div class="tool-unit">
            gross per year · <strong>{money(r.totalOvertimePay)}</strong> from overtime and double time
          </div>
          <div class="tool-mini-grid">
            <div class="tool-mini"><span>Regular pay</span><strong>{money(r.regularPay)}</strong></div>
            <div class="tool-mini"><span>Overtime (1.5×)</span><strong>{money(r.overtimePay)}</strong></div>
            <div class="tool-mini"><span>Double time (2×)</span><strong>{money(r.doubleTimePay)}</strong></div>
          </div>
          <table class="tool-table">
            <thead><tr><th>Annual estimate</th><th>Amount</th></tr></thead>
            <tbody>
              <tr><td>Gross pay</td><td>{money(r.grossAnnual)}</td></tr>
              <tr><td>Total hours worked</td><td>{r.totalHours.toLocaleString('en-US')} hrs</td></tr>
              <tr><td>Total taxes</td><td class="neg">−{money(r.result.totalTaxes)}</td></tr>
              <tr><td>Take-home per year</td><td>{money(r.netAnnual)}</td></tr>
              <tr class="is-total"><td>Take-home per paycheck</td><td>{money(r.netPerPeriod)}</td></tr>
            </tbody>
          </table>
          <p class="tool-note">Overtime premium = 0.5× rate for overtime hours plus 1× rate for double-time hours. Taxes are estimated with 2027 rules for your state; overtime is taxed as ordinary wages.</p>
        </div>
      </div>
    </div>
  );
}

/* 11. Severance pay calculator */
function SeveranceTool() {
  const [severance, setSeverance] = useState(10000);
  const [ytd, setYtd] = useState(60000);
  const [state, setState] = useState<StateKey>('TX');
  const [filing, setFiling] = useState<FilingStatus>('single');
  const r = useMemo(() => calculateSeverance({ severance, ytdWages: ytd, state, filingStatus: filing }), [severance, ytd, state, filing]);

  return (
    <div class="tool-root">
      <div class="tool-workspace">
        <div class="tool-panel">
          <div class="tool-panel-title">Severance details</div>
          <NumField label="Severance pay before tax" value={severance} onChange={setSeverance} prefix="$" step={500} />
          <div class="tool-grid-2">
            <NumField label="Wages already paid this year" value={ytd} onChange={setYtd} prefix="$" step={1000} />
            <SelectField label="State" value={state} onChange={(v) => setState(v as StateKey)} options={STATE_OPTIONS_LIST} />
          </div>
          <SelectField label="Filing status" value={filing} onChange={(v) => setFiling(v as FilingStatus)} options={FILING_OPTIONS} />
          <p class="tool-footnote">Assumes severance is paid separately from regular wages so the 22% flat federal supplemental rate applies. If your employer adds it to regular pay, withholding can differ.</p>
        </div>
        <div class="tool-result">
          <Top label="Estimated severance take-home" />
          <div class="tool-big">{money(r.net)}</div>
          <div class="tool-unit">
            You keep <strong>{percent(r.keepRate)}</strong> of a {money0(r.severance)} severance payment
          </div>
          <table class="tool-table">
            <thead><tr><th>Withholding</th><th>Amount</th></tr></thead>
            <tbody>
              <tr><td>Federal supplemental tax (22% flat)</td><td class="neg">−{money(r.federal)}</td></tr>
              <tr><td>Social Security (6.2%)</td><td class="neg">−{money(r.socialSecurity)}</td></tr>
              <tr><td>Medicare (1.45%)</td><td class="neg">−{money(r.medicare)}</td></tr>
              {r.additionalMedicare > 0 && <tr><td>Additional Medicare (0.9%)</td><td class="neg">−{money(r.additionalMedicare)}</td></tr>}
              <tr><td>State &amp; local payroll tax</td><td class="neg">−{money(r.stateLocal)}</td></tr>
              <tr class="is-total"><td>Net severance</td><td>{money(r.net)}</td></tr>
            </tbody>
          </table>
          <p class="tool-note">Federal uses 22% up to $1 million and 37% above $1 million. Severance is generally supplemental wages; the 22% is withholding, not your final tax on it. Not tax advice.</p>
        </div>
      </div>
    </div>
  );
}

/* 12. HSA / FSA tax savings */
function HsaFsaTool() {
  const [contribution, setContribution] = useState(4500);
  const [plan, setPlan] = useState<'hsa' | 'fsa'>('hsa');
  const [coverage, setCoverage] = useState<'self' | 'family'>('self');
  const [salary, setSalary] = useState(60000);
  const [state, setState] = useState<StateKey>('TX');
  const [filing, setFiling] = useState<FilingStatus>('single');
  const [frequency, setFrequency] = useState<PayFrequency>('biweekly');
  const r = useMemo(
    () => calculateHsaFsa({ contribution, plan, coverage, salary, state, filingStatus: filing, payFrequency: frequency }),
    [contribution, plan, coverage, salary, state, filing, frequency],
  );

  return (
    <div class="tool-root">
      <div class="tool-workspace">
        <div class="tool-panel">
          <div class="tool-panel-title">HSA or FSA contribution</div>
          <Seg
            label="Account type"
            value={plan}
            onChange={(v) => setPlan(v as 'hsa' | 'fsa')}
            options={[
              { value: 'hsa', label: 'HSA' },
              { value: 'fsa', label: 'Health FSA' },
            ]}
          />
          {plan === 'hsa' && (
            <Seg
              label="HSA coverage"
              value={coverage}
              onChange={(v) => setCoverage(v as 'self' | 'family')}
              options={[
                { value: 'self', label: 'Self-only' },
                { value: 'family', label: 'Family' },
              ]}
            />
          )}
          <NumField label="Annual contribution" value={contribution} onChange={setContribution} prefix="$" step={250} />
          <NumField label="Annual salary" value={salary} onChange={setSalary} prefix="$" step={1000} />
          <div class="tool-grid-2">
            <SelectField label="State" value={state} onChange={(v) => setState(v as StateKey)} options={STATE_OPTIONS_LIST} />
            <SelectField label="Filing status" value={filing} onChange={(v) => setFiling(v as FilingStatus)} options={FILING_OPTIONS} />
          </div>
          <SelectField label="Pay schedule" value={frequency} onChange={(v) => setFrequency(v as PayFrequency)} options={FREQUENCY_OPTIONS} />
          <p class="tool-footnote">Through payroll, HSA and health FSA contributions reduce federal income tax and FICA. 2027 limits: HSA $4,500 self-only / $9,000 family; health FSA $3,500. No other deductions are included.</p>
        </div>
        <div class="tool-result">
          <Top label="Estimated tax savings" />
          <div class="tool-big">{money(r.totalTaxSavings)}</div>
          <div class="tool-unit">
            on a <strong>{money0(r.contribution)}</strong> contribution · {money(r.netCost)} net cost after tax savings
          </div>
          <div class="tool-mini-grid">
            <div class="tool-mini"><span>Federal income tax saved</span><strong>{money(r.federalTaxSavings)}</strong></div>
            <div class="tool-mini"><span>State / local saved</span><strong>{money(r.stateTaxSavings)}</strong></div>
            <div class="tool-mini"><span>FICA saved</span><strong>{money(r.ficaSavings)}</strong></div>
          </div>
          <table class="tool-table">
            <thead><tr><th>Annual impact</th><th>Amount</th></tr></thead>
            <tbody>
              <tr><td>Contribution</td><td>−{money(r.contribution)}</td></tr>
              <tr><td>Federal income tax saved</td><td class="pos">+{money(r.federalTaxSavings)}</td></tr>
              <tr><td>State and local tax saved</td><td class="pos">+{money(r.stateTaxSavings)}</td></tr>
              <tr><td>FICA saved</td><td class="pos">+{money(r.ficaSavings)}</td></tr>
              <tr class="is-total"><td>Net cost after tax savings</td><td>{money(r.netCost)}</td></tr>
            </tbody>
          </table>
          {r.capApplied && (
            <div class="tool-message">Your contribution exceeds the 2027 limit, so the calculator capped it at {money0(r.limit)}.</div>
          )}
          <p class="tool-note">Per paycheck: {money(r.perPaycheck)}. Take-home falls by {money(r.takeHomeReduction)} over the year. FSA funds are generally use-it-or-lose-it; HSA balances roll over. State treatment can vary.</p>
        </div>
      </div>
    </div>
  );
}

/* 13. Pay frequency converter */
function PayFrequencyTool() {
  const [salary, setSalary] = useState(60000);
  const [state, setState] = useState<StateKey>('TX');
  const [filing, setFiling] = useState<FilingStatus>('single');
  const r = useMemo(() => convertPayFrequency({ annualSalary: salary, state, filingStatus: filing }), [salary, state, filing]);
  const labels: Record<PayFrequency, string> = {
    weekly: 'Weekly',
    biweekly: 'Every 2 weeks',
    semimonthly: 'Twice a month',
    monthly: 'Monthly',
  };

  return (
    <div class="tool-root">
      <div class="tool-workspace">
        <div class="tool-panel">
          <div class="tool-panel-title">Salary &amp; state</div>
          <NumField label="Annual salary" value={salary} onChange={setSalary} prefix="$" step={1000} />
          <div class="tool-grid-2">
            <SelectField label="State" value={state} onChange={(v) => setState(v as StateKey)} options={STATE_OPTIONS_LIST} />
            <SelectField label="Filing status" value={filing} onChange={(v) => setFiling(v as FilingStatus)} options={FILING_OPTIONS} />
          </div>
          <p class="tool-footnote">Converts one annual salary into weekly, biweekly, semimonthly and monthly gross and take-home pay. Uses 2027 rules, no pre-tax deductions, and the same annual salary across schedules.</p>
        </div>
        <div class="tool-result">
          <Top label="Gross &amp; take-home by pay schedule" />
          <div class="tool-big">{money(r.netAnnual)}</div>
          <div class="tool-unit">
            take-home per year · <strong>{money(r.hourlyEquivalent)}</strong>/hour equivalent
          </div>
          <div class="tool-mini-grid">
            <div class="tool-mini"><span>Hourly equivalent</span><strong>{money(r.hourlyEquivalent)}</strong></div>
            <div class="tool-mini"><span>Daily equivalent</span><strong>{money(r.dailyEquivalent)}</strong></div>
            <div class="tool-mini"><span>Annual gross</span><strong>{money(r.annualSalary)}</strong></div>
          </div>
          <table class="tool-table">
            <thead><tr><th>Pay schedule</th><th>Checks</th><th>Gross</th><th>Take-home</th></tr></thead>
            <tbody>
              {r.rows.map((row) => (
                <tr key={row.frequency}>
                  <td>{labels[row.frequency]}</td>
                  <td>{row.periods}</td>
                  <td>{money(row.grossPerPeriod)}</td>
                  <td>{money(row.netPerPeriod)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p class="tool-note">Hourly equivalent assumes 2,080 hours a year; daily equivalent assumes 260 workdays. Take-home per check = annual take-home divided by the number of checks; actual payroll rounding may differ by a few cents.</p>
        </div>
      </div>
    </div>
  );
}

export default function ToolIsland({ tool }: Props) {
  const usedRef = useRef(false);

  useEffect(() => {
    trackEvent('tool_view', { tool });
  }, [tool]);

  const markUsed = () => {
    if (usedRef.current) return;
    usedRef.current = true;
    trackEvent('tool_use', { tool });
  };

  let content: ComponentChildren = null;
  switch (tool) {
    case 'bonus-tax-calculator':
      content = <BonusTool />;
      break;
    case 'compare-paycheck-offers':
      content = <CompareTool />;
      break;
    case 'target-take-home-pay-calculator':
      content = <TargetNetTool />;
      break;
    case 'hourly-to-salary-calculator':
      content = <HourlySalaryTool />;
      break;
    case 'pay-raise-calculator':
      content = <RaiseTool />;
      break;
    case '1099-tax-calculator':
      content = <SelfEmployedTool />;
      break;
    case 'employer-payroll-tax-calculator':
      content = <EmployerCostTool />;
      break;
    case '401k-calculator':
      content = <K401Tool />;
      break;
    case 'w4-withholding-calculator':
      content = <W4Tool />;
      break;
    case 'overtime-pay-calculator':
      content = <OvertimeTool />;
      break;
    case 'severance-pay-calculator':
      content = <SeveranceTool />;
      break;
    case 'hsa-fsa-tax-savings-calculator':
      content = <HsaFsaTool />;
      break;
    case 'pay-frequency-converter':
      content = <PayFrequencyTool />;
      break;
    case 'relocation-calculator':
    case 'roth-vs-traditional-401k-calculator':
    case 'employer-401k-match-calculator':
    case 'w2-vs-1099-offer-calculator':
    case 'multi-state-remote-tax-calculator':
    case 'withholding-checkup-calculator':
    case 'rsu-tax-calculator':
    case 'bonus-gross-up-calculator':
      content = <ScenarioTool slug={tool} locale="en" />;
      break;
    default:
      return null;
  }

  return (
    <div class="tool-island-wrap" onInputCapture={markUsed} onClickCapture={markUsed}>
      {content}
    </div>
  );
}
