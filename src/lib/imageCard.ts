export interface PaycheckImageRow {
  label: string;
  annual: number;
  kind: 'tax' | 'deduction' | 'net';
}

export interface PaycheckImageData {
  stateLabel: string;
  filingLabel: string;
  frequencyLabel: string;
  grossAnnual: number;
  netAnnual: number;
  netPerPeriod: number;
  totalTaxes: number;
  effectiveRate: number;
  rows: PaycheckImageRow[];
  url: string;
}

const PAPER = '#f3eee3';
const INK = '#14181c';
const ACCENT = '#d84a24';
const MUTED = '#6b6558';
const LINE = '#cfc5b2';
const MONO = 'ui-monospace, SFMono-Regular, Menlo, Consolas, monospace';
const DISPLAY = 'Georgia, "Times New Roman", serif';

function money(value: number, digits = 2): string {
  const sign = value < 0 ? '−' : '';
  return `${sign}$${Math.abs(value).toLocaleString('en-US', {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  })}`;
}

function fitText(ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string {
  if (ctx.measureText(text).width <= maxWidth) return text;
  let out = text;
  while (out.length > 4 && ctx.measureText(`${out}…`).width > maxWidth) {
    out = out.slice(0, -1);
  }
  return `${out}…`;
}

export async function downloadPaycheckImage(data: PaycheckImageData): Promise<boolean> {
  if (typeof document === 'undefined') return false;
  const canvas = document.createElement('canvas');
  canvas.width = 1200;
  canvas.height = 630;
  const ctx = canvas.getContext('2d');
  if (!ctx) return false;

  // Paper background and borders
  ctx.fillStyle = PAPER;
  ctx.fillRect(0, 0, 1200, 630);

  // Subtle grid
  ctx.strokeStyle = 'rgba(20, 24, 28, 0.055)';
  ctx.lineWidth = 1;
  for (let y = 32; y < 630; y += 32) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(1200, y);
    ctx.stroke();
  }

  ctx.strokeStyle = INK;
  ctx.lineWidth = 6;
  ctx.strokeRect(3, 3, 1194, 624);
  ctx.fillStyle = ACCENT;
  ctx.fillRect(0, 0, 14, 630);

  // Kicker
  ctx.fillStyle = ACCENT;
  ctx.font = `700 16px ${MONO}`;
  ctx.textBaseline = 'alphabetic';
  ctx.fillText('THE PAYCHECK DESK  /  TAX YEAR 2027', 58, 56);
  ctx.fillStyle = MUTED;
  ctx.textAlign = 'right';
  ctx.fillText('PAYCHECK ESTIMATE', 1142, 56);
  ctx.textAlign = 'left';

  // State title
  ctx.fillStyle = INK;
  ctx.font = `700 46px ${DISPLAY}`;
  ctx.fillText(fitText(ctx, data.stateLabel, 620), 58, 120);

  // Take-home hero
  ctx.fillStyle = MUTED;
  ctx.font = `600 14px ${MONO}`;
  ctx.fillText('ESTIMATED TAKE-HOME PAY', 58, 170);
  ctx.fillStyle = INK;
  ctx.font = `700 78px ${DISPLAY}`;
  const netPer = money(data.netPerPeriod);
  ctx.fillText(fitText(ctx, netPer, 620), 58, 248);
  ctx.fillStyle = MUTED;
  ctx.font = `500 19px ${DISPLAY}`;
  ctx.fillText(`per paycheck · ${data.frequencyLabel} · ${money(data.netAnnual, 0)} per year`, 58, 284);

  // Breakdown rows
  const rows = data.rows.slice(0, 7);
  let y = 336;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(58, 304);
  ctx.lineTo(676, 304);
  ctx.stroke();
  ctx.font = `500 17px ${DISPLAY}`;
  for (const row of rows) {
    ctx.fillStyle = row.kind === 'net' ? INK : MUTED;
    ctx.font = row.kind === 'net' ? `700 18px ${DISPLAY}` : `500 17px ${DISPLAY}`;
    ctx.fillText(fitText(ctx, row.label, 410), 58, y);
    ctx.textAlign = 'right';
    ctx.fillStyle = INK;
    ctx.font = `600 16px ${MONO}`;
    const amount = row.kind === 'net' ? money(row.annual, 0) : `−${money(row.annual, 0)}`;
    ctx.fillText(amount, 676, y);
    ctx.textAlign = 'left';
    ctx.strokeStyle = LINE;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(58, y + 12);
    ctx.lineTo(676, y + 12);
    ctx.stroke();
    y += 38;
    if (y > 548) break;
  }

  // Right summary card
  const cardX = 726;
  const cardY = 96;
  const cardW = 414;
  ctx.fillStyle = INK;
  ctx.fillRect(cardX, cardY, cardW, 338);
  ctx.fillStyle = ACCENT;
  ctx.fillRect(cardX, cardY, 10, 338);

  ctx.fillStyle = '#bfb7a7';
  ctx.font = `600 13px ${MONO}`;
  ctx.fillText('GROSS PAY / YEAR', cardX + 38, cardY + 46);
  ctx.fillStyle = PAPER;
  ctx.font = `700 38px ${DISPLAY}`;
  ctx.fillText(fitText(ctx, money(data.grossAnnual, 0), cardW - 72), cardX + 38, cardY + 92);

  ctx.strokeStyle = 'rgba(243, 238, 227, 0.22)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(cardX + 38, cardY + 116);
  ctx.lineTo(cardX + cardW - 30, cardY + 116);
  ctx.stroke();

  ctx.fillStyle = '#bfb7a7';
  ctx.font = `600 13px ${MONO}`;
  ctx.fillText('TOTAL TAXES / YEAR', cardX + 38, cardY + 154);
  ctx.fillStyle = PAPER;
  ctx.font = `700 32px ${DISPLAY}`;
  ctx.fillText(fitText(ctx, money(data.totalTaxes, 0), cardW - 72), cardX + 38, cardY + 194);

  ctx.fillStyle = '#bfb7a7';
  ctx.font = `600 13px ${MONO}`;
  ctx.fillText('EFFECTIVE TAX RATE', cardX + 38, cardY + 242);
  ctx.fillStyle = '#f08a63';
  ctx.font = `700 32px ${DISPLAY}`;
  ctx.fillText(`${(data.effectiveRate * 100).toFixed(1)}%`, cardX + 38, cardY + 282);

  // Footer
  ctx.fillStyle = MUTED;
  ctx.font = `500 13px ${MONO}`;
  ctx.fillText(`${data.filingLabel} · ${data.stateLabel}`, 58, 594);
  ctx.textAlign = 'right';
  ctx.fillText('Estimates only — not tax advice', 1142, 594);
  ctx.fillStyle = INK;
  ctx.fillText(data.url.replace(/^https?:\/\//, ''), 1142, 574);
  ctx.textAlign = 'left';

  const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, 'image/png'));
  if (!blob) return false;
  const link = document.createElement('a');
  const slug = data.stateLabel.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  link.download = `paycheck-estimate-2027-${slug || 'us'}.png`;
  link.href = URL.createObjectURL(blob);
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(link.href), 4000);
  return true;
}

export interface ComparisonImageData {
  title: string;
  aLabel: string;
  bLabel: string;
  aNetAnnual: number;
  bNetAnnual: number;
  aNetPerPeriod: number;
  bNetPerPeriod: number;
  perLabel: string;
  url: string;
}

export async function downloadComparisonImage(data: ComparisonImageData): Promise<boolean> {
  if (typeof document === 'undefined') return false;
  const canvas = document.createElement('canvas');
  canvas.width = 1200;
  canvas.height = 630;
  const ctx = canvas.getContext('2d');
  if (!ctx) return false;
  ctx.fillStyle = PAPER;
  ctx.fillRect(0, 0, 1200, 630);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 6;
  ctx.strokeRect(3, 3, 1194, 624);
  ctx.fillStyle = ACCENT;
  ctx.fillRect(0, 0, 14, 630);
  ctx.fillStyle = ACCENT;
  ctx.font = `700 16px ${MONO}`;
  ctx.fillText('THE PAYCHECK DESK  /  STATE COMPARISON  /  2027', 58, 56);
  ctx.fillStyle = INK;
  ctx.font = `700 44px ${DISPLAY}`;
  ctx.fillText(fitText(ctx, data.title, 1080), 58, 118);
  const columns = [
    { x: 58, label: data.aLabel, annual: data.aNetAnnual, per: data.aNetPerPeriod },
    { x: 620, label: data.bLabel, annual: data.bNetAnnual, per: data.bNetPerPeriod },
  ];
  for (const col of columns) {
    ctx.strokeStyle = LINE;
    ctx.lineWidth = 2;
    ctx.strokeRect(col.x, 156, 520, 320);
    ctx.fillStyle = INK;
    ctx.font = `700 26px ${DISPLAY}`;
    ctx.fillText(fitText(ctx, col.label, 470), col.x + 24, 206);
    ctx.fillStyle = MUTED;
    ctx.font = `600 13px ${MONO}`;
    ctx.fillText('ANNUAL TAKE-HOME', col.x + 24, 250);
    ctx.fillStyle = INK;
    ctx.font = `700 42px ${DISPLAY}`;
    ctx.fillText(fitText(ctx, money(col.annual, 0), 470), col.x + 24, 300);
    ctx.fillStyle = MUTED;
    ctx.font = `600 13px ${MONO}`;
    ctx.fillText(data.perLabel.toUpperCase(), col.x + 24, 350);
    ctx.fillStyle = ACCENT;
    ctx.font = `700 34px ${DISPLAY}`;
    ctx.fillText(fitText(ctx, money(col.per), 470), col.x + 24, 394);
  }
  const diff = data.bNetAnnual - data.aNetAnnual;
  ctx.fillStyle = INK;
  ctx.font = `700 26px ${DISPLAY}`;
  ctx.fillText(`Difference: ${diff >= 0 ? '+' : '−'}${money(Math.abs(diff), 0)} / year`, 58, 540);
  ctx.fillStyle = MUTED;
  ctx.font = `500 13px ${MONO}`;
  ctx.fillText('Estimates only — not tax advice', 58, 594);
  ctx.textAlign = 'right';
  ctx.fillStyle = INK;
  ctx.fillText(data.url.replace(/^https?:\/\//, ''), 1142, 594);
  ctx.textAlign = 'left';
  const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, 'image/png'));
  if (!blob) return false;
  const link = document.createElement('a');
  link.download = 'paycheck-comparison-2027.png';
  link.href = URL.createObjectURL(blob);
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(link.href), 4000);
  return true;
}
