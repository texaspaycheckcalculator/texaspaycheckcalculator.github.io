import { useEffect, useMemo, useRef, useState } from 'preact/hooks';
import type { ComponentChildren } from 'preact';
import './calculator.css';
import { createDefaultInput } from '../../lib/defaults';
import { money, money0, percent } from '../../lib/format';
import { downloadPaycheckImage } from '../../lib/imageCard';
import { decodeShareState, encodeShareState } from '../../lib/shareState';
import { trackEvent } from '../../lib/track';
import {
  FILING_STATUS_LABELS,
  FREQUENCY_LABELS,
  FREQUENCY_SHORT_LABELS,
  MICHIGAN_CITY_OPTIONS,
  NY_RESIDENCY_OPTIONS,
  OHIO_CITY_OPTIONS,
  OREGON_AREA_OPTIONS,
  PERIODS_PER_YEAR,
  STATE_OPTIONS,
  calculatePaycheck,
  type CalculatorInput,
  type PayBucket,
  type StateKey,
} from '../../lib/tax';

interface Props {
  defaultState?: StateKey;
}

const QUICK_STATES: { value: StateKey; label: string }[] = [
  { value: 'TX', label: 'Texas' },
  { value: 'FL', label: 'Florida' },
  { value: 'NYC', label: 'NYC' },
];

const BUCKETS: { key: PayBucket; label: string }[] = [
  { key: 'net', label: 'Take-home' },
  { key: 'federal', label: 'Federal income tax' },
  { key: 'fica', label: 'Social Security & Medicare' },
  { key: 'state', label: 'State & leave' },
  { key: 'local', label: 'Local tax' },
  { key: 'deductions', label: '401(k) & benefits' },
];

const SALARY_PRESETS = [50000, 60000, 75000, 100000];

function toNumber(event: Event): number {
  const value = (event.currentTarget as HTMLInputElement).value;
  if (value.trim() === '') return 0;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : 0;
}

function numValue(value: number): string {
  return value === 0 ? '' : String(value);
}

async function writeClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fall through to the legacy path.
  }
  try {
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', 'true');
    area.style.position = 'fixed';
    area.style.top = '-1000px';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(area);
    return ok;
  } catch {
    return false;
  }
}

function Icon({ children, size = 16 }: { children: ComponentChildren; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 18 18"
      fill="none"
      stroke="currentColor"
      stroke-width="1.7"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

export default function Calculator({ defaultState = 'TX' }: Props) {
  const fallback = useMemo(() => createDefaultInput(defaultState), [defaultState]);
  const [input, setInput] = useState<CalculatorInput>(fallback);
  const [toast, setToast] = useState('');
  const [showMobileBar, setShowMobileBar] = useState(false);
  const toastTimer = useRef<number | null>(null);
  const resultRef = useRef<HTMLDivElement>(null);
  const usedRef = useRef(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const shared = decodeShareState(params.get('d'), fallback);
    setInput(shared);
    trackEvent('calculator_view', { calculator_state: defaultState });
    return () => {
      if (toastTimer.current) window.clearTimeout(toastTimer.current);
    };
  }, [fallback, defaultState]);

  // Show the mobile take-home bar once the main result card has scrolled away.
  useEffect(() => {
    const onScroll = () => {
      const rect = resultRef.current?.getBoundingClientRect();
      const rootRect = resultRef.current?.closest('.calc-root')?.getBoundingClientRect();
      setShowMobileBar(
        Boolean(rect && rootRect && rect.bottom < 70 && rootRect.bottom > 150),
      );
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const result = useMemo(() => calculatePaycheck(input), [input]);
  const periods = PERIODS_PER_YEAR[input.payFrequency];
  const frequencyLabel = FREQUENCY_LABELS[input.payFrequency];
  const freqShort = FREQUENCY_SHORT_LABELS[input.payFrequency];
  const stateOption = STATE_OPTIONS.find((option) => option.value === input.state);

  const advancedActive = [
    input.k401Percent > 0,
    input.healthPerPaycheck > 0,
    input.hsaFsaPerPaycheck > 0,
    input.otherPostTaxPerPaycheck > 0,
    input.w4Step2,
    input.w4Credits > 0,
    input.w4OtherIncome > 0,
    input.w4Deductions > 0,
    input.w4ExtraPerPaycheck > 0,
  ].filter(Boolean).length;

  function markUsed() {
    if (usedRef.current) return;
    usedRef.current = true;
    trackEvent('calculator_use', { calculator_state: fallback.state });
  }

  function update<K extends keyof CalculatorInput>(key: K, value: CalculatorInput[K]) {
    markUsed();
    setInput((prev) => ({ ...prev, [key]: value }));
  }

  function changeState(next: StateKey) {
    markUsed();
    trackEvent('calculator_state_change', { state: next });
    setInput((prev) => ({
      ...prev,
      state: next,
      nyResidency: next === 'NYC' && prev.state !== 'NYC' ? 'nyc' : prev.nyResidency,
    }));
  }

  function showToast(message: string) {
    setToast(message);
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(''), 2600);
  }

  function buildShareUrl(): string {
    return `${window.location.origin}${window.location.pathname}?d=${encodeShareState(input)}`;
  }

  async function copyLink() {
    const url = buildShareUrl();
    const ok = await writeClipboard(url);
    if (ok) {
      trackEvent('share_link_copy', { state: input.state });
      showToast('Share link copied');
    } else {
      window.prompt('Copy your share link:', url);
    }
  }

  async function copySummary() {
    const stateLabel = stateOption?.label ?? 'United States';
    const lines = [
      `2027 paycheck estimate — ${stateLabel}`,
      `Gross pay: ${money(result.grossPerPeriod)} per paycheck (${money(result.grossAnnual)} per year)`,
      `Estimated take-home: ${money(result.netPerPeriod)} per paycheck (${money(result.netAnnual)} per year)`,
      `Total taxes: ${money(result.totalTaxes)} (${percent(result.effectiveTaxRate)} effective rate)`,
      ...result.breakdown
        .filter((row) => row.kind === 'tax' || row.kind === 'deduction')
        .map((row) => `${row.label}: ${money(row.annual)} per year`),
      `Calculated with the 2027 calculator at ${window.location.origin}/`,
    ];
    const ok = await writeClipboard(lines.join('\n'));
    if (ok) {
      trackEvent('summary_copy', { state: input.state });
      showToast('Summary copied');
    } else {
      window.prompt('Copy your summary:', lines.join('\n'));
    }
  }

  async function downloadImage() {
    const rows = result.breakdown
      .filter((row) => row.kind === 'tax' || row.kind === 'deduction')
      .slice(0, 5)
      .map((row) => ({ label: row.label, annual: row.annual, kind: row.kind as 'tax' | 'deduction' }));
    const ok = await downloadPaycheckImage({
      stateLabel: stateOption?.label ?? 'United States',
      filingLabel: FILING_STATUS_LABELS[input.filingStatus],
      frequencyLabel,
      grossAnnual: result.grossAnnual,
      netAnnual: result.netAnnual,
      netPerPeriod: result.netPerPeriod,
      totalTaxes: result.totalTaxes,
      effectiveRate: result.effectiveTaxRate,
      rows: [...rows, { label: 'Net take-home pay', annual: result.netAnnual, kind: 'net' }],
      url: `${window.location.origin}${window.location.pathname}`,
    });
    if (ok) {
      trackEvent('result_image_download', { state: input.state });
      showToast('Result image saved');
    } else {
      showToast('Could not create image');
    }
  }

  // Stacked bar + legend
  const bucketTotal = BUCKETS.reduce((sum, bucket) => sum + (result.buckets[bucket.key] || 0), 0);
  const segments = BUCKETS.map((bucket) => ({
    ...bucket,
    value: result.buckets[bucket.key] || 0,
    share: bucketTotal > 0 ? (result.buckets[bucket.key] || 0) / bucketTotal : 0,
  })).filter((segment) => segment.value > 0.004);

  const barAria = `Pay breakdown for ${money(result.grossAnnual)} gross pay: ${segments
    .map((segment) => `${segment.label} ${percent(segment.share, 0)}`)
    .join(', ')}.`;

  return (
    <div class="calc-root">
      <div class="calc-workspace">
        {/* ------------------------------ Inputs ------------------------------ */}
        <div class="calc-panel">
          <div class="calc-state-row">
            <div class="calc-tabs" role="group" aria-label="Quick state selection">
              {QUICK_STATES.map((item) => (
                <button
                  key={item.value}
                  type="button"
                  class={`calc-tab${input.state === item.value ? ' is-active' : ''}`}
                  aria-pressed={input.state === item.value}
                  onClick={() => changeState(item.value)}
                >
                  {item.label}
                </button>
              ))}
            </div>
            <label class="calc-select-plain calc-state-select">
              <span class="sr-only">State or calculator type</span>
              <select
                value={input.state}
                onChange={(event) => changeState((event.currentTarget as HTMLSelectElement).value as StateKey)}
                aria-label="Choose a state"
              >
                {STATE_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div class="calc-field">
            <div class="calc-field-head">
              <span class="calc-label">How are you paid?</span>
              <div class="calc-seg" role="group" aria-label="Pay type">
                <button
                  type="button"
                  class={input.payMode === 'salary' ? 'is-active' : ''}
                  aria-pressed={input.payMode === 'salary'}
                  onClick={() => update('payMode', 'salary')}
                >
                  Salary
                </button>
                <button
                  type="button"
                  class={input.payMode === 'hourly' ? 'is-active' : ''}
                  aria-pressed={input.payMode === 'hourly'}
                  onClick={() => update('payMode', 'hourly')}
                >
                  Hourly
                </button>
              </div>
            </div>

            {input.payMode === 'salary' ? (
              <>
                <label class="calc-money">
                  <span class="calc-money-symbol" aria-hidden="true">$</span>
                  <span class="sr-only">Annual salary before taxes</span>
                  <input
                    type="number"
                    inputMode="decimal"
                    min="0"
                    step="100"
                    placeholder="60,000"
                    value={input.annualSalary === 0 ? '' : input.annualSalary}
                    onInput={(event) => update('annualSalary', Math.max(0, toNumber(event)))}
                    aria-label="Annual salary before taxes"
                  />
                  <span class="calc-money-suffix">per year</span>
                </label>
                <div class="calc-presets" aria-label="Salary presets">
                  <span class="calc-presets-label">Try</span>
                  {SALARY_PRESETS.map((value) => (
                    <button
                      key={value}
                      type="button"
                      class={input.annualSalary === value ? 'is-active' : ''}
                      onClick={() => update('annualSalary', value)}
                    >
                      ${Math.round(value / 1000)}k
                    </button>
                  ))}
                </div>
              </>
            ) : (
              <div class="calc-hourly-grid">
                <label class="calc-mini-field calc-mini-field--rate">
                  <span>Hourly rate</span>
                  <span class="calc-input-affix">
                    <span aria-hidden="true">$</span>
                    <input
                      type="number"
                      inputMode="decimal"
                      min="0"
                      step="0.25"
                      placeholder="25.00"
                      value={numValue(input.hourlyRate)}
                      onInput={(event) => update('hourlyRate', Math.max(0, toNumber(event)))}
                    />
                    <span class="calc-affix-end">/hr</span>
                  </span>
                </label>
                <label class="calc-mini-field">
                  <span>Regular hrs / week</span>
                  <span class="calc-input-affix">
                    <input
                      type="number"
                      inputMode="decimal"
                      min="0"
                      max="168"
                      step="1"
                      placeholder="40"
                      value={numValue(input.hoursPerWeek)}
                      onInput={(event) => update('hoursPerWeek', Math.max(0, toNumber(event)))}
                    />
                    <span class="calc-affix-end">hrs</span>
                  </span>
                </label>
                <label class="calc-mini-field">
                  <span>Overtime hrs / week</span>
                  <span class="calc-input-affix">
                    <input
                      type="number"
                      inputMode="decimal"
                      min="0"
                      max="168"
                      step="1"
                      placeholder="0"
                      value={numValue(input.overtimeHours)}
                      onInput={(event) => update('overtimeHours', Math.max(0, toNumber(event)))}
                    />
                    <span class="calc-affix-end">×1.5</span>
                  </span>
                </label>
                <label class="calc-mini-field">
                  <span>Double-time hrs / week</span>
                  <span class="calc-input-affix">
                    <input
                      type="number"
                      inputMode="decimal"
                      min="0"
                      max="168"
                      step="1"
                      placeholder="0"
                      value={numValue(input.doubleTimeHours)}
                      onInput={(event) => update('doubleTimeHours', Math.max(0, toNumber(event)))}
                    />
                    <span class="calc-affix-end">×2</span>
                  </span>
                </label>
              </div>
            )}
          </div>

          <div class="calc-grid-2">
            <label class="calc-mini-field">
              <span>Pay schedule</span>
              <span class="calc-select-wrap">
                <select
                  value={input.payFrequency}
                  onChange={(event) =>
                    update('payFrequency', (event.currentTarget as HTMLSelectElement).value as CalculatorInput['payFrequency'])
                  }
                >
                  {(Object.keys(PERIODS_PER_YEAR) as CalculatorInput['payFrequency'][]).map((value) => (
                    <option key={value} value={value}>
                      {FREQUENCY_LABELS[value]} ({PERIODS_PER_YEAR[value]})
                    </option>
                  ))}
                </select>
              </span>
            </label>
            <label class="calc-mini-field">
              <span>Filing status</span>
              <span class="calc-select-wrap">
                <select
                  value={input.filingStatus}
                  onChange={(event) =>
                    update('filingStatus', (event.currentTarget as HTMLSelectElement).value as CalculatorInput['filingStatus'])
                  }
                >
                  {(Object.keys(FILING_STATUS_LABELS) as CalculatorInput['filingStatus'][]).map((value) => (
                    <option key={value} value={value}>
                      {FILING_STATUS_LABELS[value]}
                    </option>
                  ))}
                </select>
              </span>
            </label>
          </div>

          {/* State-specific local fields */}
          {input.state === 'NYC' && (
            <div class="calc-local-grid">
              <label class="calc-mini-field calc-col-span-2">
                <span>Where do you live?</span>
                <span class="calc-select-wrap">
                  <select
                    value={input.nyResidency}
                    onChange={(event) =>
                      update('nyResidency', (event.currentTarget as HTMLSelectElement).value as CalculatorInput['nyResidency'])
                    }
                  >
                    {NY_RESIDENCY_OPTIONS.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </span>
              </label>
            </div>
          )}

          {input.state === 'OH' && (
            <div class="calc-local-grid">
              <label class="calc-mini-field">
                <span>Ohio city income tax</span>
                <span class="calc-select-wrap">
                  <select
                    value={input.ohioCity}
                    onChange={(event) =>
                      update('ohioCity', (event.currentTarget as HTMLSelectElement).value as CalculatorInput['ohioCity'])
                    }
                  >
                    {OHIO_CITY_OPTIONS.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </span>
              </label>
              {input.ohioCity === 'custom' ? (
                <label class="calc-mini-field">
                  <span>City rate (%)</span>
                  <span class="calc-input-affix">
                    <input
                      type="number"
                      inputMode="decimal"
                      min="0"
                      max="20"
                      step="0.05"
                      placeholder="2.5"
                      value={numValue(input.ohioCityRate)}
                      onInput={(event) => update('ohioCityRate', Math.max(0, toNumber(event)))}
                    />
                    <span class="calc-affix-end">%</span>
                  </span>
                </label>
              ) : (
                <label class="calc-mini-field">
                  <span>School district rate (%)</span>
                  <span class="calc-input-affix">
                    <input
                      type="number"
                      inputMode="decimal"
                      min="0"
                      max="20"
                      step="0.05"
                      placeholder="0"
                      value={numValue(input.ohioSchoolRate)}
                      onInput={(event) => update('ohioSchoolRate', Math.max(0, toNumber(event)))}
                    />
                    <span class="calc-affix-end">%</span>
                  </span>
                </label>
              )}
              {input.ohioCity === 'custom' && (
                <label class="calc-mini-field calc-col-span-2">
                  <span>School district rate (%) — optional</span>
                  <span class="calc-input-affix">
                    <input
                      type="number"
                      inputMode="decimal"
                      min="0"
                      max="20"
                      step="0.05"
                      placeholder="0"
                      value={numValue(input.ohioSchoolRate)}
                      onInput={(event) => update('ohioSchoolRate', Math.max(0, toNumber(event)))}
                    />
                    <span class="calc-affix-end">%</span>
                  </span>
                </label>
              )}
            </div>
          )}

          {input.state === 'MI' && (
            <div class="calc-local-grid">
              <label class={`calc-mini-field${input.michiganCity === 'custom' ? '' : ' calc-col-span-2'}`}>
                <span>Michigan city income tax</span>
                <span class="calc-select-wrap">
                  <select
                    value={input.michiganCity}
                    onChange={(event) =>
                      update('michiganCity', (event.currentTarget as HTMLSelectElement).value as CalculatorInput['michiganCity'])
                    }
                  >
                    {MICHIGAN_CITY_OPTIONS.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </span>
              </label>
              {input.michiganCity === 'custom' && (
                <label class="calc-mini-field">
                  <span>City rate (%)</span>
                  <span class="calc-input-affix">
                    <input
                      type="number"
                      inputMode="decimal"
                      min="0"
                      max="20"
                      step="0.05"
                      placeholder="1"
                      value={numValue(input.michiganCityRate)}
                      onInput={(event) => update('michiganCityRate', Math.max(0, toNumber(event)))}
                    />
                    <span class="calc-affix-end">%</span>
                  </span>
                </label>
              )}
            </div>
          )}

          {input.state === 'OR' && (
            <div class="calc-local-grid">
              <label class="calc-mini-field calc-col-span-2">
                <span>Portland-area local taxes</span>
                <span class="calc-select-wrap">
                  <select
                    value={input.oregonArea}
                    onChange={(event) =>
                      update('oregonArea', (event.currentTarget as HTMLSelectElement).value as CalculatorInput['oregonArea'])
                    }
                  >
                    {OREGON_AREA_OPTIONS.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </span>
              </label>
            </div>
          )}

          {input.state === 'PA' && (
            <div class="calc-local-grid">
              <label class="calc-mini-field calc-col-span-2">
                <span>Local earned income tax rate (%) — most PA places are 1%</span>
                <span class="calc-input-affix">
                  <input
                    type="number"
                    inputMode="decimal"
                    min="0"
                    max="4"
                    step="0.05"
                    placeholder="1"
                    value={numValue(input.paLocalRate)}
                    onInput={(event) => update('paLocalRate', Math.max(0, toNumber(event)))}
                  />
                  <span class="calc-affix-end">%</span>
                </span>
              </label>
            </div>
          )}

          {input.state === 'MD' && (
            <div class="calc-local-grid">
              <label class="calc-mini-field calc-col-span-2">
                <span>Maryland county income tax rate (%) — 2.25% to 3.3%</span>
                <span class="calc-input-affix">
                  <input
                    type="number"
                    inputMode="decimal"
                    min="0"
                    max="4"
                    step="0.05"
                    placeholder="3"
                    value={numValue(input.mdCountyRate)}
                    onInput={(event) => update('mdCountyRate', Math.max(0, toNumber(event)))}
                  />
                  <span class="calc-affix-end">%</span>
                </span>
              </label>
            </div>
          )}

          {/* Advanced details */}
          <details class="calc-adv">
            <summary>
              <span class="calc-adv-title">
                <span class="calc-adv-icon" aria-hidden="true">
                  <Icon size={15}>
                    <path d="M3 4.5h12M3 9h12M3 13.5h7" />
                  </Icon>
                </span>
                Deductions &amp; W-4 details
              </span>
              <span class={`calc-adv-badge${advancedActive > 0 ? ' has-items' : ''}`}>
                {advancedActive > 0 ? `${advancedActive} added` : 'Optional'}
              </span>
              <span class="calc-adv-chevron" aria-hidden="true">
                <Icon size={14}>
                  <path d="M4.5 7l4.5 4.5L13.5 7" />
                </Icon>
              </span>
            </summary>
            <div class="calc-adv-body">
              <div class="calc-adv-grid">
                <label class="calc-mini-field">
                  <span>401(k) deferral (%)</span>
                  <span class="calc-input-affix">
                    <input
                      type="number"
                      inputMode="decimal"
                      min="0"
                      max="100"
                      step="0.5"
                      placeholder="0"
                      value={numValue(input.k401Percent)}
                      onInput={(event) => update('k401Percent', Math.min(100, Math.max(0, toNumber(event))))}
                    />
                    <span class="calc-affix-end">%</span>
                  </span>
                </label>
                <label class="calc-mini-field">
                  <span>Health insurance ($/paycheck)</span>
                  <span class="calc-input-affix">
                    <span class="calc-affix-start" aria-hidden="true">$</span>
                    <input
                      type="number"
                      inputMode="decimal"
                      min="0"
                      step="1"
                      placeholder="0"
                      value={numValue(input.healthPerPaycheck)}
                      onInput={(event) => update('healthPerPaycheck', Math.max(0, toNumber(event)))}
                    />
                  </span>
                </label>
                <label class="calc-mini-field">
                  <span>HSA / FSA ($/paycheck)</span>
                  <span class="calc-input-affix">
                    <span class="calc-affix-start" aria-hidden="true">$</span>
                    <input
                      type="number"
                      inputMode="decimal"
                      min="0"
                      step="1"
                      placeholder="0"
                      value={numValue(input.hsaFsaPerPaycheck)}
                      onInput={(event) => update('hsaFsaPerPaycheck', Math.max(0, toNumber(event)))}
                    />
                  </span>
                </label>
                <label class="calc-mini-field">
                  <span>Other post-tax ($/paycheck)</span>
                  <span class="calc-input-affix">
                    <span class="calc-affix-start" aria-hidden="true">$</span>
                    <input
                      type="number"
                      inputMode="decimal"
                      min="0"
                      step="1"
                      placeholder="0"
                      value={numValue(input.otherPostTaxPerPaycheck)}
                      onInput={(event) => update('otherPostTaxPerPaycheck', Math.max(0, toNumber(event)))}
                    />
                  </span>
                </label>
                <label class="calc-mini-field">
                  <span>W-4 Step 3 credits ($/year)</span>
                  <span class="calc-input-affix">
                    <span class="calc-affix-start" aria-hidden="true">$</span>
                    <input
                      type="number"
                      inputMode="decimal"
                      min="0"
                      step="100"
                      placeholder="0"
                      value={numValue(input.w4Credits)}
                      onInput={(event) => update('w4Credits', Math.max(0, toNumber(event)))}
                    />
                  </span>
                </label>
                <label class="calc-mini-field">
                  <span>W-4 Step 4(a) other income ($/yr)</span>
                  <span class="calc-input-affix">
                    <span class="calc-affix-start" aria-hidden="true">$</span>
                    <input
                      type="number"
                      inputMode="decimal"
                      min="0"
                      step="100"
                      placeholder="0"
                      value={numValue(input.w4OtherIncome)}
                      onInput={(event) => update('w4OtherIncome', Math.max(0, toNumber(event)))}
                    />
                  </span>
                </label>
                <label class="calc-mini-field">
                  <span>W-4 Step 4(b) deductions ($/yr)</span>
                  <span class="calc-input-affix">
                    <span class="calc-affix-start" aria-hidden="true">$</span>
                    <input
                      type="number"
                      inputMode="decimal"
                      min="0"
                      step="100"
                      placeholder="0"
                      value={numValue(input.w4Deductions)}
                      onInput={(event) => update('w4Deductions', Math.max(0, toNumber(event)))}
                    />
                  </span>
                </label>
                <label class="calc-mini-field">
                  <span>W-4 Step 4(c) extra ($/paycheck)</span>
                  <span class="calc-input-affix">
                    <span class="calc-affix-start" aria-hidden="true">$</span>
                    <input
                      type="number"
                      inputMode="decimal"
                      min="0"
                      step="5"
                      placeholder="0"
                      value={numValue(input.w4ExtraPerPaycheck)}
                      onInput={(event) => update('w4ExtraPerPaycheck', Math.max(0, toNumber(event)))}
                    />
                  </span>
                </label>
              </div>

              <div class="calc-checks">
                <label class="calc-check">
                  <input
                    type="checkbox"
                    checked={input.w4Step2}
                    onChange={(event) => update('w4Step2', (event.currentTarget as HTMLInputElement).checked)}
                  />
                  <span>
                    <strong>W-4 Step 2:</strong> multiple jobs or spouse also works
                  </span>
                </label>
                {input.state === 'NYC' && (
                  <>
                    <label class="calc-check">
                      <input
                        type="checkbox"
                        checked={input.nyPfl}
                        onChange={(event) => update('nyPfl', (event.currentTarget as HTMLInputElement).checked)}
                      />
                      <span>
                        <strong>NY Paid Family Leave</strong> (0.452%, max $451.81)
                      </span>
                    </label>
                    <label class="calc-check">
                      <input
                        type="checkbox"
                        checked={input.nyDisability}
                        onChange={(event) => update('nyDisability', (event.currentTarget as HTMLInputElement).checked)}
                      />
                      <span>
                        <strong>NY disability insurance</strong> (up to $0.60/week)
                      </span>
                    </label>
                  </>
                )}
              </div>

              <p class="calc-adv-note">
                Traditional 401(k) lowers income tax but not Social Security or Medicare. Health insurance and
                HSA/FSA lower both. The calculator applies the 2027 employee 401(k) limit of $25,500.
              </p>
            </div>
          </details>

          <p class="calc-privacy">
            <Icon size={14}>
              <path d="M9 2.5l5 2v4.2c0 3.1-2 5.5-5 6.8-3-1.3-5-3.7-5-6.8V4.5l5-2z" />
              <path d="M6.8 8.8l1.6 1.6 2.9-3.2" />
            </Icon>
            Free to use. No signup, no salary data stored.
          </p>
        </div>

        {/* ------------------------------ Result ------------------------------ */}
        <div class="calc-result" ref={resultRef}>
          <div class="calc-result-top">
            <span class="calc-result-label">Estimated take-home pay</span>
            <span class="calc-year-pill">2027</span>
          </div>

          <div class="calc-net">
            <span class="calc-net-amount" aria-live="polite" aria-atomic="true">
              {money(result.netPerPeriod)}
            </span>
            <span class="calc-net-unit">per paycheck · {frequencyLabel}</span>
          </div>

          <div class="calc-net-annual">
            <strong>{money(result.netAnnual)}</strong> per year after taxes
            <span class="calc-net-dot" aria-hidden="true">·</span>
            <span>{periods} paychecks a year</span>
          </div>

          <div class="calc-bar" role="img" aria-label={barAria}>
            {segments.length === 0 ? (
              <span class="calc-bar-empty" />
            ) : (
              segments.map((segment) => (
                <span
                  key={segment.key}
                  class={`calc-bar-seg seg--${segment.key}`}
                  style={{ width: `${Math.max(segment.share * 100, 0)}%` }}
                  title={`${segment.label}: ${percent(segment.share)}`}
                />
              ))
            )}
          </div>

          <div class="calc-legend">
            {segments.map((segment) => (
              <span class="calc-legend-item" key={segment.key}>
                <span class={`calc-legend-dot seg--${segment.key}`} aria-hidden="true" />
                {segment.label}
                <span class="calc-legend-pct">{percent(segment.share, 0)}</span>
              </span>
            ))}
          </div>

          <div class="calc-metrics">
            <div class="calc-metric">
              <span class="calc-metric-label">You keep</span>
              <strong class="calc-metric-value">{percent(result.keepRate)}</strong>
            </div>
            <div class="calc-metric">
              <span class="calc-metric-label">Total taxes</span>
              <strong class="calc-metric-value">{money0(result.totalTaxes)}</strong>
            </div>
            <div class="calc-metric">
              <span class="calc-metric-label">Tax on next $100</span>
              <strong class="calc-metric-value">{money(result.marginalNext100)}</strong>
            </div>
          </div>

          <div class="calc-actions no-print">
            <button type="button" class="calc-action calc-action--primary" onClick={copyLink}>
              <Icon size={15}>
                <path d="M7.2 10.8a3 3 0 004.2 0l2.2-2.2a3 3 0 10-4.2-4.2l-1 1" />
                <path d="M10.8 7.2a3 3 0 00-4.2 0L4.4 9.4a3 3 0 104.2 4.2l1-1" />
              </Icon>
              Copy link
            </button>
            <button type="button" class="calc-action" onClick={copySummary}>
              <Icon size={15}>
                <rect x="5" y="4" width="9" height="11" rx="1.8" />
                <path d="M7 7h5M7 10h5M7 13h3" />
              </Icon>
              Copy summary
            </button>
            <button
              type="button"
              class="calc-action calc-action--icon"
              onClick={() => {
                trackEvent('print_estimate', { state: input.state });
                window.print();
              }}
              aria-label="Print estimate"
              title="Print estimate"
            >
              <Icon size={16}>
                <path d="M5 6.5V3h8v3.5M5 12.5H3.5V8.5A1.5 1.5 0 015 7h8a1.5 1.5 0 011.5 1.5v4H13" />
                <rect x="5" y="10.5" width="8" height="4.5" rx="1" />
              </Icon>
            </button>
            <button
              type="button"
              class="calc-action calc-action--icon"
              onClick={downloadImage}
              aria-label="Download result image"
              title="Download result image"
            >
              <Icon size={16}>
                <path d="M9 3v8.5M5.8 8.3L9 11.5l3.2-3.2M4 14.5h10" />
              </Icon>
            </button>
          </div>

          <p class="calc-result-note">
            {result.state === 'OTHER'
              ? 'Federal taxes only — add a supported state for state and local withholding.'
              : `Includes ${stateOption?.label ?? 'federal'} rules for 2027.`}{' '}
            Employer payroll may differ slightly.
          </p>

          {toast && (
            <div class="calc-toast" role="status" aria-live="polite">
              <Icon size={14}>
                <path d="M3.5 9.3l3.2 3.2 7.8-7.8" />
              </Icon>
              {toast}
            </div>
          )}
        </div>
      </div>

      {/* Mobile sticky summary */}
      <div class={`calc-mobile-sticky no-print${showMobileBar ? ' is-visible' : ''}`}>
        <div class="calc-mobile-sticky-copy">
          <span class="calc-mobile-sticky-label">Estimated take-home</span>
          <span class="calc-mobile-sticky-value">
            {money(result.netPerPeriod)} <span>/ {freqShort}</span>
          </span>
        </div>
        <a href="#pay-breakdown">See breakdown</a>
      </div>

      {/* ------------------------------ Breakdown ------------------------------ */}
      <div class="calc-breakdown" id="pay-breakdown">
        <div class="calc-breakdown-head">
          <div>
            <h2>Your pay breakdown</h2>
            <p>Every dollar of your {money(result.grossAnnual)} gross pay, itemized.</p>
          </div>
          <div class="calc-breakdown-tags">
            <span>{FILING_STATUS_LABELS[input.filingStatus]}</span>
            <span>{frequencyLabel} · {periods}/yr</span>
          </div>
        </div>

        <div class="calc-table-wrap">
          <table class="calc-table">
            <thead>
              <tr>
                <th scope="col">Item</th>
                <th scope="col">Per paycheck</th>
                <th scope="col">Per year</th>
              </tr>
            </thead>
            <tbody>
              {result.breakdown.map((row) => {
                const isNegative = row.kind === 'tax' || row.kind === 'deduction';
                return (
                  <tr key={row.id} class={`calc-row calc-row--${row.kind}`}>
                    <th scope="row">
                      <span class={`calc-row-dot${row.bucket ? ` seg--${row.bucket}` : ''}`} aria-hidden="true" />
                      {row.label}
                    </th>
                    <td>{isNegative ? '−' : ''}{money(row.perPeriod)}</td>
                    <td>{isNegative ? '−' : ''}{money(row.annual)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {result.warnings.length > 0 && (
          <ul class="calc-notes">
            {result.warnings.map((warning) => (
              <li key={warning}>{warning}</li>
            ))}
          </ul>
        )}

        <p class="calc-footnote">
          Per-paycheck amounts are rounded to the nearest cent; yearly amounts use unrounded totals. Estimates use
          2027 federal and state rules, assume one job and no other income unless you add W-4 details, and are not
          tax advice. <a href="/about/#methodology">See methodology</a>.
        </p>
      </div>
    </div>
  );
}
