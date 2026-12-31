const usd = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

const usdWhole = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
});

const whole = new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 });

export function money(value: number): string {
  return usd.format(Number.isFinite(value) ? value : 0);
}

export function money0(value: number): string {
  return usdWhole.format(Number.isFinite(value) ? value : 0);
}

export function number0(value: number): string {
  return whole.format(Number.isFinite(value) ? value : 0);
}

export function percent(value: number, digits = 1): string {
  if (!Number.isFinite(value)) return '0%';
  return `${(value * 100).toFixed(digits)}%`;
}

/** Format a percentage input like 4.95 -> "4.95%" */
export function formatRate(percentValue: number): string {
  return `${Number(percentValue.toFixed(3))}%`;
}

export function titleCase(value: string): string {
  return value.replace(/\b\w/g, (c) => c.toUpperCase());
}
