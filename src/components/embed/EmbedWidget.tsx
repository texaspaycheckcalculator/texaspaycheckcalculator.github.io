import { useEffect, useMemo, useState } from 'preact/hooks';
import { createDefaultInput } from '../../lib/defaults';
import { money, money0, percent } from '../../lib/format';
import { STATE_PATHS } from '../../lib/statePaths';
import {
  FILING_STATUS_LABELS,
  FREQUENCY_LABELS,
  PERIODS_PER_YEAR,
  STATE_OPTIONS,
  calculatePaycheck,
  type FilingStatus,
  type PayFrequency,
  type StateKey,
} from '../../lib/tax';
import './embed.css';

const STATES = STATE_OPTIONS.filter((option) => option.value !== 'OTHER');
const FILINGS: FilingStatus[] = ['single', 'mfj', 'hoh'];
const FREQUENCIES: PayFrequency[] = ['weekly', 'biweekly', 'semimonthly', 'monthly'];

function toNumber(event: Event): number {
  const raw = (event.currentTarget as HTMLInputElement).value.trim();
  if (raw === '') return 0;
  const parsed = Number(raw);
  return Number.isFinite(parsed) ? Math.max(0, parsed) : 0;
}

export default function EmbedWidget() {
  const [state, setState] = useState<StateKey>('TX');
  useEffect(() => {
    try {
      const param = new URLSearchParams(window.location.search).get('state');
      if (param && STATES.some((option) => option.value === param)) setState(param as StateKey);
    } catch {
      /* ignore */
    }
  }, []);
  const [salary, setSalary] = useState(60000);
  const [filing, setFiling] = useState<FilingStatus>('single');
  const [frequency, setFrequency] = useState<PayFrequency>('biweekly');

  const result = useMemo(
    () =>
      calculatePaycheck({
        ...createDefaultInput(state),
        annualSalary: salary,
        filingStatus: filing,
        payFrequency: frequency,
      }),
    [state, salary, filing, frequency],
  );

  const stateOption = STATES.find((option) => option.value === state);
  const href = STATE_PATHS[state] ?? '/';

  return (
    <div class="embed-root">
      <div class="embed-head">
        <span class="embed-brand">The Paycheck Desk</span>
        <span class="embed-year">2027 estimate</span>
      </div>
      <div class="embed-grid">
        <div class="embed-fields">
          <label class="embed-field">
            <span>State</span>
            <select value={state} onChange={(event) => setState((event.currentTarget as HTMLSelectElement).value as StateKey)}>
              {STATES.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>
          <label class="embed-field">
            <span>Gross annual salary</span>
            <span class="embed-affix">
              <i aria-hidden="true">$</i>
              <input
                type="number"
                inputMode="decimal"
                min="0"
                step="1000"
                value={salary === 0 ? '' : salary}
                placeholder="0"
                onInput={(event) => setSalary(toNumber(event))}
              />
            </span>
          </label>
          <div class="embed-row">
            <label class="embed-field">
              <span>Filing status</span>
              <select
                value={filing}
                onChange={(event) => setFiling((event.currentTarget as HTMLSelectElement).value as FilingStatus)}
              >
                {FILINGS.map((value) => (
                  <option key={value} value={value}>
                    {FILING_STATUS_LABELS[value]}
                  </option>
                ))}
              </select>
            </label>
            <label class="embed-field">
              <span>Pay frequency</span>
              <select
                value={frequency}
                onChange={(event) => setFrequency((event.currentTarget as HTMLSelectElement).value as PayFrequency)}
              >
                {FREQUENCIES.map((value) => (
                  <option key={value} value={value}>
                    {FREQUENCY_LABELS[value]}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>
        <div class="embed-result">
          <span class="embed-result-label">Estimated take-home pay</span>
          <strong class="embed-big">{money(result.netPerPeriod)}</strong>
          <span class="embed-unit">
            per paycheck · {FREQUENCY_LABELS[frequency]} ({PERIODS_PER_YEAR[frequency]}/yr)
          </span>
          <div class="embed-stats">
            <div>
              <span>Take-home / year</span>
              <b>{money0(result.netAnnual)}</b>
            </div>
            <div>
              <span>Total taxes</span>
              <b>{money0(result.totalTaxes)}</b>
            </div>
            <div>
              <span>Effective rate</span>
              <b>{percent(result.effectiveTaxRate)}</b>
            </div>
          </div>
        </div>
      </div>
      <div class="embed-foot">
        <span>
          {stateOption?.label ?? 'United States'} · {FILING_STATUS_LABELS[filing]} · no pre-tax deductions · estimates
          only, not tax advice
        </span>
        <a href={href} target="_blank" rel="noopener noreferrer">
          Full calculator →
        </a>
      </div>
    </div>
  );
}
