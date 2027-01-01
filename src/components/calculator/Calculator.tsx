import { useEffect, useMemo, useRef, useState } from 'preact/hooks';
import type { ComponentChildren } from 'preact';
import './calculator.css';
import { createDefaultInput } from '../../lib/defaults';
import { money, money0, percent } from '../../lib/format';
import { downloadComparisonImage, downloadPaycheckImage } from '../../lib/imageCard';
import {
  CALC_TEXT,
  FILING_LABELS_ES,
  FREQUENCY_LABELS_ES,
  FREQUENCY_SHORT_ES,
  MICHIGAN_CITY_LABELS_ES,
  NY_RESIDENCY_LABELS_ES,
  OHIO_CITY_LABELS_ES,
  OREGON_AREA_LABELS_ES,
  STATE_LABELS_ES,
  localizeBreakdownLabel,
  localizeWarning,
  type Locale,
} from '../../lib/i18n';
import { decodeShareState, encodeShareState } from '../../lib/shareState';
import {
  ALABAMA_LOCAL_PRESETS,
  DELAWARE_LOCAL_PRESETS,
  INDIANA_COUNTIES,
  KENTUCKY_LOCAL_PRESETS,
  MARYLAND_COUNTY_PRESETS,
  MISSOURI_LOCAL_PRESETS,
  PENNSYLVANIA_LOCAL_PRESETS,
  type LocalPreset,
} from '../../lib/localTaxPresets';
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
  locale?: Locale;
}

const QUICK_STATES: { value: StateKey; label: string }[] = [
  { value: 'TX', label: 'Texas' },
  { value: 'FL', label: 'Florida' },
  { value: 'NYC', label: 'NYC' },
];

const BUCKET_KEYS: PayBucket[] = ['net', 'federal', 'fica', 'state', 'local', 'deductions'];

const SALARY_PRESETS = [50000, 60000, 75000, 100000];
const SAVED_KEY = 'tpc_saved_comparisons_v1';

interface SavedComparison {
  id: string;
  aState: StateKey;
  bState: StateKey;
  aNetAnnual: number;
  bNetAnnual: number;
  aNetPerPeriod: number;
  bNetPerPeriod: number;
  savedAt: string;
}

function toNumber(event: Event): number {
  const value = (event.currentTarget as HTMLInputElement).value;
  if (value.trim() === '') return 0;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : 0;
}

function numValue(value: number): string {
  return value === 0 ? '' : String(value);
}

function LocalPresetField({
  label,
  placeholder,
  presets,
  onPick,
}: {
  label: string;
  placeholder: string;
  presets: LocalPreset[];
  onPick: (rate: number) => void;
}) {
  return (
    <label class="calc-mini-field calc-col-span-2">
      <span>{label}</span>
      <span class="calc-select-wrap">
        <select
          value=""
          onChange={(event) => {
            const value = (event.currentTarget as HTMLSelectElement).value;
            if (value !== '') onPick(Number(value));
          }}
        >
          <option value="">{placeholder}</option>
          {presets.map((preset) => (
            <option key={preset.label} value={preset.rate}>
              {preset.label} — {preset.rate}%
            </option>
          ))}
        </select>
      </span>
    </label>
  );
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

export default function Calculator({ defaultState = 'TX', locale = 'en' }: Props) {
  const T = CALC_TEXT[locale];
  const BUCKETS = BUCKET_KEYS.map((key) => ({ key, label: T.buckets[key] }));
  const filingLabels = locale === 'es' ? FILING_LABELS_ES : FILING_STATUS_LABELS;
  const frequencyLabels = locale === 'es' ? FREQUENCY_LABELS_ES : FREQUENCY_LABELS;
  const frequencyShortLabels = locale === 'es' ? FREQUENCY_SHORT_ES : FREQUENCY_SHORT_LABELS;
  const fallback = useMemo(() => createDefaultInput(defaultState), [defaultState]);
  const [input, setInput] = useState<CalculatorInput>(fallback);
  const [toast, setToast] = useState('');
  const [compareState, setCompareState] = useState<StateKey | ''>('');
  const [savedComparisons, setSavedComparisons] = useState<SavedComparison[]>([]);
  const [showMobileBar, setShowMobileBar] = useState(false);
  const toastTimer = useRef<number | null>(null);
  const resultRef = useRef<HTMLDivElement>(null);
  const usedRef = useRef(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const shared = decodeShareState(params.get('d'), fallback);
    setInput(shared);
    trackEvent('calculator_view', { calculator_state: defaultState });
    try {
      const raw = localStorage.getItem(SAVED_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) setSavedComparisons(parsed.slice(0, 8));
      }
    } catch {
      /* ignore storage errors */
    }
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
  const frequencyLabel = frequencyLabels[input.payFrequency];
  const freqShort = frequencyShortLabels[input.payFrequency];
  const stateLabelFor = (stateKey: StateKey) =>
    locale === 'es' ? STATE_LABELS_ES[stateKey] : (STATE_OPTIONS.find((option) => option.value === stateKey)?.label ?? stateKey);
  const stateLabelText = stateLabelFor(input.state);
  const filingLabelText = filingLabels[input.filingStatus];
  const compareResult = useMemo(() => {
    if (!compareState || compareState === input.state) return null;
    const base = createDefaultInput(compareState);
    const compareInput: CalculatorInput = {
      ...base,
      payMode: input.payMode,
      annualSalary: input.annualSalary,
      hourlyRate: input.hourlyRate,
      hoursPerWeek: input.hoursPerWeek,
      overtimeHours: input.overtimeHours,
      doubleTimeHours: input.doubleTimeHours,
      payFrequency: input.payFrequency,
      filingStatus: input.filingStatus,
      k401Percent: input.k401Percent,
      healthPerPaycheck: input.healthPerPaycheck,
      hsaFsaPerPaycheck: input.hsaFsaPerPaycheck,
      otherPostTaxPerPaycheck: input.otherPostTaxPerPaycheck,
      w4Step2: input.w4Step2,
      w4Credits: input.w4Credits,
      w4OtherIncome: input.w4OtherIncome,
      w4Deductions: input.w4Deductions,
      w4ExtraPerPaycheck: input.w4ExtraPerPaycheck,
    };
    return { input: compareInput, result: calculatePaycheck(compareInput) };
  }, [compareState, input]);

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
      showToast(T.toastShare);
    } else {
      window.prompt(T.promptShare, url);
    }
  }

  async function copySummary() {
    const lines = [
      `${T.summaryTitle} — ${stateLabelText}`,
      `${T.summaryGross}: ${money(result.grossPerPeriod)} ${T.perPaycheck} (${money(result.grossAnnual)} ${T.summaryPerYear})`,
      `${T.summaryNet}: ${money(result.netPerPeriod)} ${T.perPaycheck} (${money(result.netAnnual)} ${T.summaryPerYear})`,
      `${T.summaryTotal}: ${money(result.totalTaxes)} (${percent(result.effectiveTaxRate)} ${T.summaryEffective})`,
      ...result.breakdown
        .filter((row) => row.kind === 'tax' || row.kind === 'deduction')
        .map((row) => `${localizeBreakdownLabel(row.label, locale)}: ${money(row.annual)} ${T.summaryPerYear}`),
      `${T.summaryCalculated} ${window.location.origin}${window.location.pathname}`,
    ];
    const ok = await writeClipboard(lines.join('\n'));
    if (ok) {
      trackEvent('summary_copy', { state: input.state });
      showToast(T.toastSummary);
    } else {
      window.prompt(T.promptSummary, lines.join('\n'));
    }
  }

  async function downloadImage() {
    const rows = result.breakdown
      .filter((row) => row.kind === 'tax' || row.kind === 'deduction')
      .slice(0, 5)
      .map((row) => ({
        label: localizeBreakdownLabel(row.label, locale),
        annual: row.annual,
        kind: row.kind as 'tax' | 'deduction',
      }));
    const ok = await downloadPaycheckImage({
      stateLabel: stateLabelText,
      filingLabel: filingLabelText,
      frequencyLabel,
      grossAnnual: result.grossAnnual,
      netAnnual: result.netAnnual,
      netPerPeriod: result.netPerPeriod,
      totalTaxes: result.totalTaxes,
      effectiveRate: result.effectiveTaxRate,
      rows: [...rows, { label: T.buckets.net, annual: result.netAnnual, kind: 'net' }],
      url: `${window.location.origin}${window.location.pathname}`,
    });
    if (ok) {
      trackEvent('result_image_download', { state: input.state });
      showToast(T.toastImageSaved);
    } else {
      showToast(T.toastImageFailed);
    }
  }

  function downloadCsv() {
    const rows: string[][] = [
      [T.colItem, T.colPerPaycheck, T.colPerYear],
      ...result.breakdown.map((row) => {
        const negative = row.kind === 'tax' || row.kind === 'deduction';
        return [
          localizeBreakdownLabel(row.label, locale),
          `${negative ? '-' : ''}${row.perPeriod.toFixed(2)}`,
          `${negative ? '-' : ''}${row.annual.toFixed(2)}`,
        ];
      }),
    ];
    const csv = rows
      .map((row) => row.map((cell) => `"${cell.replace(/"/g, '""')}"`).join(','))
      .join('\r\n');
    const blob = new Blob([`\uFEFF${csv}`], { type: 'text/csv;charset=utf-8' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `paycheck-2027-${input.state.toLowerCase()}.csv`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(link.href), 4000);
    trackEvent('csv_download', { state: input.state });
    showToast(T.toastCsv);
  }

  function shareTo(kind: 'x' | 'whatsapp') {
    const url = buildShareUrl();
    const text = `${T.resultLabel}: ${money(result.netPerPeriod)} ${T.perPaycheck} — ${stateLabelText} 2027`;
    const target =
      kind === 'x'
        ? `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`
        : `https://wa.me/?text=${encodeURIComponent(`${text} ${url}`)}`;
    trackEvent(kind === 'x' ? 'share_x' : 'share_whatsapp', { state: input.state });
    window.open(target, '_blank', 'noopener,noreferrer');
  }

  function saveComparison() {
    if (!compareResult || !compareState) return;
    const entry: SavedComparison = {
      id: `${Date.now()}-${compareState}`,
      aState: input.state,
      bState: compareState,
      aNetAnnual: result.netAnnual,
      bNetAnnual: compareResult.result.netAnnual,
      aNetPerPeriod: result.netPerPeriod,
      bNetPerPeriod: compareResult.result.netPerPeriod,
      savedAt: new Date().toISOString(),
    };
    const next = [entry, ...savedComparisons].slice(0, 8);
    setSavedComparisons(next);
    try {
      localStorage.setItem(SAVED_KEY, JSON.stringify(next));
    } catch {
      /* storage may be blocked */
    }
    trackEvent('comparison_save', { state_a: input.state, state_b: compareState });
    showToast(T.compareToastSaved);
  }

  function clearSavedComparisons() {
    setSavedComparisons([]);
    try {
      localStorage.removeItem(SAVED_KEY);
    } catch {
      /* ignore */
    }
  }

  async function downloadCompareImage() {
    if (!compareResult || !compareState) return;
    const ok = await downloadComparisonImage({
      title: `${stateLabelText} vs ${stateLabelFor(compareState)}`,
      aLabel: stateLabelText,
      bLabel: stateLabelFor(compareState),
      aNetAnnual: result.netAnnual,
      bNetAnnual: compareResult.result.netAnnual,
      aNetPerPeriod: result.netPerPeriod,
      bNetPerPeriod: compareResult.result.netPerPeriod,
      perLabel: T.comparePerCheck,
      url: `${window.location.origin}${window.location.pathname}`,
    });
    if (ok) {
      trackEvent('comparison_image_download', { state: input.state, compare_state: compareState });
      showToast(T.toastImageSaved);
    } else {
      showToast(T.toastImageFailed);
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
            <div class="calc-tabs" role="group" aria-label={T.quickStateAria}>
              {QUICK_STATES.map((item) => (
                <button
                  key={item.value}
                  type="button"
                  class={`calc-tab${input.state === item.value ? ' is-active' : ''}`}
                  aria-pressed={input.state === item.value}
                  onClick={() => changeState(item.value)}
                >
                  {locale === 'es' && item.value === 'NYC' ? 'NYC' : item.label}
                </button>
              ))}
            </div>
            <label class="calc-select-plain calc-state-select">
              <span class="sr-only">{T.stateSelectAria}</span>
              <select
                value={input.state}
                onChange={(event) => changeState((event.currentTarget as HTMLSelectElement).value as StateKey)}
                aria-label={T.stateSelectAria}
              >
                {STATE_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {locale === 'es' ? STATE_LABELS_ES[option.value] : option.label}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div class="calc-field">
            <div class="calc-field-head">
              <span class="calc-label">{T.howPaid}</span>
              <div class="calc-seg" role="group" aria-label={T.howPaid}>
                <button
                  type="button"
                  class={input.payMode === 'salary' ? 'is-active' : ''}
                  aria-pressed={input.payMode === 'salary'}
                  onClick={() => update('payMode', 'salary')}
                >
                  {T.salary}
                </button>
                <button
                  type="button"
                  class={input.payMode === 'hourly' ? 'is-active' : ''}
                  aria-pressed={input.payMode === 'hourly'}
                  onClick={() => update('payMode', 'hourly')}
                >
                  {T.hourly}
                </button>
              </div>
            </div>

            {input.payMode === 'salary' ? (
              <>
                <label class="calc-money">
                  <span class="calc-money-symbol" aria-hidden="true">$</span>
                  <span class="sr-only">{T.annualSalarySr}</span>
                  <input
                    type="number"
                    inputMode="decimal"
                    min="0"
                    step="100"
                    placeholder="60,000"
                    value={input.annualSalary === 0 ? '' : input.annualSalary}
                    onInput={(event) => update('annualSalary', Math.max(0, toNumber(event)))}
                    aria-label={T.annualSalaryAria}
                  />
                  <span class="calc-money-suffix">{T.perYear}</span>
                </label>
                <div class="calc-presets" aria-label={T.try}>
                  <span class="calc-presets-label">{T.try}</span>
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
                  <span>{T.hourlyRate}</span>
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
                  <span>{T.regularHours}</span>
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
                  <span>{T.overtimeHours}</span>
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
                  <span>{T.doubleHours}</span>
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
              <span>{T.paySchedule}</span>
              <span class="calc-select-wrap">
                <select
                  value={input.payFrequency}
                  onChange={(event) =>
                    update('payFrequency', (event.currentTarget as HTMLSelectElement).value as CalculatorInput['payFrequency'])
                  }
                >
                  {(Object.keys(PERIODS_PER_YEAR) as CalculatorInput['payFrequency'][]).map((value) => (
                    <option key={value} value={value}>
                      {frequencyLabels[value]} ({PERIODS_PER_YEAR[value]})
                    </option>
                  ))}
                </select>
              </span>
            </label>
            <label class="calc-mini-field">
              <span>{T.filingStatus}</span>
              <span class="calc-select-wrap">
                <select
                  value={input.filingStatus}
                  onChange={(event) =>
                    update('filingStatus', (event.currentTarget as HTMLSelectElement).value as CalculatorInput['filingStatus'])
                  }
                >
                  {(Object.keys(FILING_STATUS_LABELS) as CalculatorInput['filingStatus'][]).map((value) => (
                    <option key={value} value={value}>
                      {filingLabels[value]}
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
                <span>{T.whereLive}</span>
                <span class="calc-select-wrap">
                  <select
                    value={input.nyResidency}
                    onChange={(event) =>
                      update('nyResidency', (event.currentTarget as HTMLSelectElement).value as CalculatorInput['nyResidency'])
                    }
                  >
                    {NY_RESIDENCY_OPTIONS.map((option) => (
                      <option key={option.value} value={option.value}>
                        {locale === 'es' ? NY_RESIDENCY_LABELS_ES[option.value] : option.label}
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
                <span>{T.ohioCity}</span>
                <span class="calc-select-wrap">
                  <select
                    value={input.ohioCity}
                    onChange={(event) =>
                      update('ohioCity', (event.currentTarget as HTMLSelectElement).value as CalculatorInput['ohioCity'])
                    }
                  >
                    {OHIO_CITY_OPTIONS.map((option) => (
                      <option key={option.value} value={option.value}>
                        {locale === 'es' ? OHIO_CITY_LABELS_ES[option.value] : option.label}
                      </option>
                    ))}
                  </select>
                </span>
              </label>
              {input.ohioCity === 'custom' ? (
                <label class="calc-mini-field">
                  <span>{T.cityRate}</span>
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
                  <span>{T.schoolRate}</span>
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
                  <span>{T.schoolRateOptional}</span>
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
                <span>{T.michiganCity}</span>
                <span class="calc-select-wrap">
                  <select
                    value={input.michiganCity}
                    onChange={(event) =>
                      update('michiganCity', (event.currentTarget as HTMLSelectElement).value as CalculatorInput['michiganCity'])
                    }
                  >
                    {MICHIGAN_CITY_OPTIONS.map((option) => (
                      <option key={option.value} value={option.value}>
                        {locale === 'es' ? MICHIGAN_CITY_LABELS_ES[option.value] : option.label}
                      </option>
                    ))}
                  </select>
                </span>
              </label>
              {input.michiganCity === 'custom' && (
                <label class="calc-mini-field">
                  <span>{T.cityRate}</span>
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
                <span>{T.oregonLocal}</span>
                <span class="calc-select-wrap">
                  <select
                    value={input.oregonArea}
                    onChange={(event) =>
                      update('oregonArea', (event.currentTarget as HTMLSelectElement).value as CalculatorInput['oregonArea'])
                    }
                  >
                    {OREGON_AREA_OPTIONS.map((option) => (
                      <option key={option.value} value={option.value}>
                        {locale === 'es' ? OREGON_AREA_LABELS_ES[option.value] : option.label}
                      </option>
                    ))}
                  </select>
                </span>
              </label>
            </div>
          )}

          {input.state === 'PA' && (
            <div class="calc-local-grid">
              <LocalPresetField
                label={T.localPreset}
                placeholder={T.localPresetNone}
                presets={PENNSYLVANIA_LOCAL_PRESETS}
                onPick={(rate) => update('paLocalRate', rate)}
              />
              <label class="calc-mini-field calc-col-span-2">
                <span>{T.paLocal}</span>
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
              <LocalPresetField
                label={T.localPreset}
                placeholder={T.localPresetNone}
                presets={MARYLAND_COUNTY_PRESETS}
                onPick={(rate) => update('mdCountyRate', rate)}
              />
              <label class="calc-mini-field calc-col-span-2">
                <span>{T.mdCounty}</span>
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

          {input.state === 'IN' && (
            <div class="calc-local-grid">
              <LocalPresetField
                label={T.localPreset}
                placeholder={T.localPresetNone}
                presets={INDIANA_COUNTIES}
                onPick={(rate) => update('indianaCountyRate', rate)}
              />
              <label class="calc-mini-field calc-col-span-2">
                <span>{T.inCounty}</span>
                <span class="calc-input-affix">
                  <input
                    type="number"
                    inputMode="decimal"
                    min="0"
                    max="3"
                    step="0.01"
                    placeholder="0"
                    value={numValue(input.indianaCountyRate)}
                    onInput={(event) => update('indianaCountyRate', Math.min(3, Math.max(0, toNumber(event))))}
                  />
                  <span class="calc-affix-end">%</span>
                </span>
              </label>
            </div>
          )}

          {input.state === 'KY' && (
            <div class="calc-local-grid">
              <LocalPresetField
                label={T.localPreset}
                placeholder={T.localPresetNone}
                presets={KENTUCKY_LOCAL_PRESETS}
                onPick={(rate) => update('kentuckyLocalRate', rate)}
              />
              <label class="calc-mini-field calc-col-span-2">
                <span>{T.kentuckyLocal}</span>
                <span class="calc-input-affix">
                  <input
                    type="number"
                    inputMode="decimal"
                    min="0"
                    max="6"
                    step="0.05"
                    placeholder="0"
                    value={numValue(input.kentuckyLocalRate)}
                    onInput={(event) => update('kentuckyLocalRate', Math.min(6, Math.max(0, toNumber(event))))}
                  />
                  <span class="calc-affix-end">%</span>
                </span>
              </label>
            </div>
          )}

          {input.state === 'AL' && (
            <div class="calc-local-grid">
              <LocalPresetField
                label={T.localPreset}
                placeholder={T.localPresetNone}
                presets={ALABAMA_LOCAL_PRESETS}
                onPick={(rate) => update('alabamaLocalRate', rate)}
              />
              <label class="calc-mini-field calc-col-span-2">
                <span>{T.alabamaLocal}</span>
                <span class="calc-input-affix">
                  <input
                    type="number"
                    inputMode="decimal"
                    min="0"
                    max="6"
                    step="0.05"
                    placeholder="0"
                    value={numValue(input.alabamaLocalRate)}
                    onInput={(event) => update('alabamaLocalRate', Math.min(6, Math.max(0, toNumber(event))))}
                  />
                  <span class="calc-affix-end">%</span>
                </span>
              </label>
            </div>
          )}

          {input.state === 'DE' && (
            <div class="calc-local-grid">
              <LocalPresetField
                label={T.localPreset}
                placeholder={T.localPresetNone}
                presets={DELAWARE_LOCAL_PRESETS}
                onPick={(rate) => update('delawareLocalRate', rate)}
              />
              <label class="calc-mini-field calc-col-span-2">
                <span>{T.delawareLocal}</span>
                <span class="calc-input-affix">
                  <input
                    type="number"
                    inputMode="decimal"
                    min="0"
                    max="6"
                    step="0.05"
                    placeholder="0"
                    value={numValue(input.delawareLocalRate)}
                    onInput={(event) => update('delawareLocalRate', Math.min(6, Math.max(0, toNumber(event))))}
                  />
                  <span class="calc-affix-end">%</span>
                </span>
              </label>
            </div>
          )}

          {input.state === 'MO' && (
            <div class="calc-local-grid">
              <LocalPresetField
                label={T.localPreset}
                placeholder={T.localPresetNone}
                presets={MISSOURI_LOCAL_PRESETS}
                onPick={(rate) => update('missouriLocalRate', rate)}
              />
              <label class="calc-mini-field calc-col-span-2">
                <span>{T.missouriLocal}</span>
                <span class="calc-input-affix">
                  <input
                    type="number"
                    inputMode="decimal"
                    min="0"
                    max="6"
                    step="0.05"
                    placeholder="0"
                    value={numValue(input.missouriLocalRate)}
                    onInput={(event) => update('missouriLocalRate', Math.min(6, Math.max(0, toNumber(event))))}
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
                {T.deductionsTitle}
              </span>
              <span class={`calc-adv-badge${advancedActive > 0 ? ' has-items' : ''}`}>
                {advancedActive > 0 ? T.added(advancedActive) : T.optional}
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
                  <span>{T.k401}</span>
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
                  <span>{T.health}</span>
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
                  <span>{T.hsa}</span>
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
                  <span>{T.postTax}</span>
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
                  <span>{T.w4Credits}</span>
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
                  <span>{T.w4OtherIncome}</span>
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
                  <span>{T.w4Deductions}</span>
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
                  <span>{T.w4Extra}</span>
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
                  <span>{T.w4Step2}</span>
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
                        <strong>{locale === 'es' ? 'Licencia familiar pagada de NY' : 'NY Paid Family Leave'}</strong>{' '}
                        (0.452%, {locale === 'es' ? 'máx.' : 'max'} $451.81)
                      </span>
                    </label>
                    <label class="calc-check">
                      <input
                        type="checkbox"
                        checked={input.nyDisability}
                        onChange={(event) => update('nyDisability', (event.currentTarget as HTMLInputElement).checked)}
                      />
                      <span>
                        <strong>
                          {locale === 'es' ? 'Seguro de discapacidad de NY' : 'NY disability insurance'}
                        </strong>{' '}
                        ({locale === 'es' ? 'hasta' : 'up to'} $0.60/{locale === 'es' ? 'semana' : 'week'})
                      </span>
                    </label>
                  </>
                )}
              </div>

              <p class="calc-adv-note">{T.advNote}</p>
            </div>
          </details>

          <p class="calc-privacy">
            <Icon size={14}>
              <path d="M9 2.5l5 2v4.2c0 3.1-2 5.5-5 6.8-3-1.3-5-3.7-5-6.8V4.5l5-2z" />
              <path d="M6.8 8.8l1.6 1.6 2.9-3.2" />
            </Icon>
            {T.privacy}
          </p>
        </div>

        {/* ------------------------------ Result ------------------------------ */}
        <div class="calc-result" ref={resultRef}>
          <div class="calc-result-top">
            <span class="calc-result-label">{T.resultLabel}</span>
            <span class="calc-year-pill">2027</span>
          </div>

          <div class="calc-net">
            <span class="calc-net-amount" aria-live="polite" aria-atomic="true">
              {money(result.netPerPeriod)}
            </span>
            <span class="calc-net-unit">{T.perPaycheck} · {frequencyLabel}</span>
          </div>

          <div class="calc-net-annual">
            <strong>{money(result.netAnnual)}</strong> {T.perYearAfter}
            <span class="calc-net-dot" aria-hidden="true">·</span>
            <span>{T.paychecksAYear(periods)}</span>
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
              <span class="calc-metric-label">{T.youKeep}</span>
              <strong class="calc-metric-value">{percent(result.keepRate)}</strong>
            </div>
            <div class="calc-metric">
              <span class="calc-metric-label">{T.totalTaxes}</span>
              <strong class="calc-metric-value">{money0(result.totalTaxes)}</strong>
            </div>
            <div class="calc-metric">
              <span class="calc-metric-label">{T.taxNext100}</span>
              <strong class="calc-metric-value">{money(result.marginalNext100)}</strong>
            </div>
          </div>

          <div class="calc-actions no-print">
            <button type="button" class="calc-action calc-action--primary" onClick={copyLink}>
              <Icon size={15}>
                <path d="M7.2 10.8a3 3 0 004.2 0l2.2-2.2a3 3 0 10-4.2-4.2l-1 1" />
                <path d="M10.8 7.2a3 3 0 00-4.2 0L4.4 9.4a3 3 0 104.2 4.2l1-1" />
              </Icon>
              {T.copyLink}
            </button>
            <button type="button" class="calc-action" onClick={copySummary}>
              <Icon size={15}>
                <rect x="5" y="4" width="9" height="11" rx="1.8" />
                <path d="M7 7h5M7 10h5M7 13h3" />
              </Icon>
              {T.copySummary}
            </button>
            <button type="button" class="calc-action" onClick={downloadCsv}>
              {T.downloadCsv}
            </button>
            <button type="button" class="calc-action" onClick={() => shareTo('x')}>
              {T.shareX}
            </button>
            <button type="button" class="calc-action" onClick={() => shareTo('whatsapp')}>
              {T.shareWhatsapp}
            </button>
            <button
              type="button"
              class="calc-action calc-action--icon"
              onClick={downloadImage}
              aria-label={T.downloadImage}
              title={T.downloadImage}
            >
              <Icon size={16}>
                <path d="M9 3v8.5M5.8 8.3L9 11.5l3.2-3.2M4 14.5h10" />
              </Icon>
            </button>
            <button
              type="button"
              class="calc-action"
              onClick={() => {
                trackEvent('print_estimate', { state: input.state });
                window.print();
              }}
            >
              <Icon size={16}>
                <path d="M5 6.5V3h8v3.5M5 12.5H3.5V8.5A1.5 1.5 0 015 7h8a1.5 1.5 0 011.5 1.5v4H13" />
                <rect x="5" y="10.5" width="8" height="4.5" rx="1" />
              </Icon>
              {T.print}
            </button>
          </div>

          <p class="calc-result-note">
            {result.state === 'OTHER' ? T.federalOnlyNote : T.includeRules(stateLabelText)}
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

      {/* Compare mode */}
      <div class="calc-compare no-print">
        <div class="calc-compare-head">
          <div>
            <h2>{T.compareTitle}</h2>
            <p>{T.compareAnnual} · {T.comparePerCheck}</p>
          </div>
          <label class="calc-compare-select">
            <span class="sr-only">{T.compareWith}</span>
            <select
              value={compareState}
              onChange={(event) => {
                markUsed();
                const value = (event.currentTarget as HTMLSelectElement).value as StateKey | '';
                setCompareState(value);
                trackEvent('compare_state', { state: value || 'none' });
              }}
            >
              <option value="">{T.compareNone}</option>
              {STATE_OPTIONS.filter((option) => option.value !== 'OTHER' && option.value !== input.state).map((option) => (
                <option key={option.value} value={option.value}>
                  {stateLabelFor(option.value)}
                </option>
              ))}
            </select>
          </label>
        </div>
        {compareResult && compareState && (
          <div class="calc-compare-body">
            <div class="calc-compare-cols">
              <div class="calc-compare-card">
                <span>{stateLabelText}</span>
                <strong>{money(result.netPerPeriod)}</strong>
                <small>{money(result.netAnnual)} / {locale === 'es' ? 'año' : 'yr'}</small>
              </div>
              <div class="calc-compare-card is-compare">
                <span>{stateLabelFor(compareState)}</span>
                <strong>{money(compareResult.result.netPerPeriod)}</strong>
                <small>{money(compareResult.result.netAnnual)} / {locale === 'es' ? 'año' : 'yr'}</small>
              </div>
            </div>
            <p class="calc-compare-diff">
              {T.compareDiffYear}: <strong>{money(compareResult.result.netAnnual - result.netAnnual)}</strong>
              <span aria-hidden="true"> · </span>
              {T.compareDiffCheck}: <strong>{money(compareResult.result.netPerPeriod - result.netPerPeriod)}</strong>
            </p>
            <div class="calc-compare-actions">
              <button type="button" class="calc-action calc-action--primary" onClick={saveComparison}>
                {T.compareSave}
              </button>
              <button type="button" class="calc-action" onClick={downloadCompareImage}>
                {T.compareImage}
              </button>
            </div>
          </div>
        )}
        <div class="calc-compare-saved">
          <h3>{T.compareSaved}</h3>
          {savedComparisons.length === 0 ? (
            <p>{T.compareEmpty}</p>
          ) : (
            <ul>
              {savedComparisons.map((item) => (
                <li key={item.id}>
                  <strong>
                    {stateLabelFor(item.aState)} vs {stateLabelFor(item.bState)}
                  </strong>
                  : {money(item.aNetAnnual)} vs {money(item.bNetAnnual)} ({money(item.bNetAnnual - item.aNetAnnual)} / {locale === 'es' ? 'año' : 'yr'})
                </li>
              ))}
            </ul>
          )}
          {savedComparisons.length > 0 && (
            <button type="button" class="calc-compare-clear" onClick={clearSavedComparisons}>
              {T.compareClear}
            </button>
          )}
        </div>
      </div>

      {/* Mobile sticky summary */}
      <div class={`calc-mobile-sticky no-print${showMobileBar ? ' is-visible' : ''}`}>
        <div class="calc-mobile-sticky-copy">
          <span class="calc-mobile-sticky-label">{T.mobileEstimated}</span>
          <span class="calc-mobile-sticky-value">
            {money(result.netPerPeriod)} <span>/ {freqShort}</span>
          </span>
        </div>
        <a href="#pay-breakdown">{T.mobileBreakdown}</a>
      </div>

      {/* ------------------------------ Breakdown ------------------------------ */}
      <div class="calc-breakdown" id="pay-breakdown">
        <div class="calc-breakdown-head">
          <div>
            <h2>{T.yourBreakdown}</h2>
            <p>{T.everyDollar(money(result.grossAnnual))}</p>
          </div>
          <div class="calc-breakdown-tags">
            <span>{filingLabelText}</span>
            <span>{frequencyLabel} · {periods}/{locale === 'es' ? 'año' : 'yr'}</span>
          </div>
        </div>

        <div class="calc-table-wrap">
          <table class="calc-table">
            <thead>
              <tr>
                <th scope="col">{T.colItem}</th>
                <th scope="col">{T.colPerPaycheck}</th>
                <th scope="col">{T.colPerYear}</th>
              </tr>
            </thead>
            <tbody>
              {result.breakdown.map((row) => {
                const isNegative = row.kind === 'tax' || row.kind === 'deduction';
                return (
                  <tr key={row.id} class={`calc-row calc-row--${row.kind}`}>
                    <th scope="row">
                      <span class={`calc-row-dot${row.bucket ? ` seg--${row.bucket}` : ''}`} aria-hidden="true" />
                      {localizeBreakdownLabel(row.label, locale)}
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
            {result.warnings
              .map((warning) => localizeWarning(warning, locale))
              .filter((warning): warning is string => Boolean(warning))
              .map((warning) => (
                <li key={warning}>{warning}</li>
              ))}
          </ul>
        )}

        <p class="calc-footnote">
          {T.footnote} <a href={locale === 'es' ? '/es/metodologia/#metodologia' : '/about/#methodology'}>{T.seeMethodology}</a>.
        </p>
      </div>
    </div>
  );
}
