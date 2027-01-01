import { createHash } from 'node:crypto';
import { readFile, writeFile, appendFile } from 'node:fs/promises';
import path from 'node:path';
import process from 'node:process';

const SOURCES_PATH = path.resolve('scripts/tax-sources.json');
const REPORT_MD = path.resolve(process.argv.includes('--report') ? process.argv[process.argv.indexOf('--report') + 1] : 'tax-source-report.md');
const REPORT_JSON = path.resolve('tax-source-report.json');
const UPDATE_BASELINE = process.argv.includes('--update-baseline');
const USER_AGENT =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36 PaycheckDeskMonitor/1.0';
const TIMEOUT_MS = 30000;

const decodeEntities = (text) =>
  text
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)))
    .replace(/&#x([0-9a-f]+);/gi, (_, code) => String.fromCodePoint(parseInt(code, 16)));

function htmlToText(html) {
  return decodeEntities(
    html
      .replace(/<script[\s\S]*?<\/script>/gi, ' ')
      .replace(/<style[\s\S]*?<\/style>/gi, ' ')
      .replace(/<noscript[\s\S]*?<\/noscript>/gi, ' ')
      .replace(/<svg[\s\S]*?<\/svg>/gi, ' ')
      .replace(/<!--[\s\S]*?-->/g, ' ')
      .replace(/<[^>]+>/g, ' '),
  )
    .replace(/\s+/g, ' ')
    .trim();
}

function snippetsFor(text, keywords) {
  const snippets = [];
  const lower = text.toLowerCase();
  for (const keyword of keywords ?? []) {
    const needle = keyword.toLowerCase();
    const index = lower.indexOf(needle);
    if (index === -1) continue;
    const start = Math.max(0, index - 100);
    const end = Math.min(text.length, index + keyword.length + 140);
    const snippet = `${start > 0 ? '…' : ''}${text.slice(start, end).trim()}${end < text.length ? '…' : ''}`;
    if (!snippets.includes(snippet)) snippets.push(snippet);
    if (snippets.length >= 3) break;
  }
  return snippets;
}

async function fetchSource(source) {
  let lastError;
  for (let attempt = 1; attempt <= 3; attempt += 1) {
    try {
      const response = await fetch(source.url, {
        redirect: 'follow',
        signal: AbortSignal.timeout(TIMEOUT_MS),
        headers: {
          'User-Agent': USER_AGENT,
          'Accept-Language': 'en-US,en;q=0.9',
          Accept:
            source.type === 'pdf'
              ? 'application/pdf,*/*;q=0.8'
              : 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
        },
      });
      if (!response.ok) {
        throw new Error(`HTTP ${response.status} ${response.statusText}`);
      }
      if (source.type === 'pdf') {
        const buffer = Buffer.from(await response.arrayBuffer());
        if (buffer.length < 500) throw new Error(`Suspiciously small PDF (${buffer.length} bytes)`);
        return {
          hash: createHash('sha256').update(buffer).digest('hex'),
          length: buffer.length,
          text: '',
          snippets: [],
        };
      }
      const html = await response.text();
      const text = htmlToText(html);
      if (text.length < 80) throw new Error(`Page text too short (${text.length} chars) — possible bot block`);
      return {
        hash: createHash('sha256').update(text).digest('hex'),
        length: text.length,
        text,
        snippets: snippetsFor(text, source.keywords),
      };
    } catch (error) {
      lastError = error;
      if (attempt < 3) await new Promise((resolve) => setTimeout(resolve, attempt * 1000));
    }
  }
  throw lastError;
}

const store = JSON.parse(await readFile(SOURCES_PATH, 'utf8'));
const results = [];
let changedCount = 0;
let newCount = 0;
let fetchErrorCount = 0;

for (const source of store.sources) {
  const checkedAt = new Date().toISOString();
  try {
    const fetched = await fetchSource(source);
    let status = 'unchanged';
    if (!source.sha256) {
      status = UPDATE_BASELINE ? 'baseline-set' : 'new';
      if (status === 'new') newCount += 1;
    } else if (source.sha256 !== fetched.hash) {
      status = 'changed';
      changedCount += 1;
    }
    results.push({
      id: source.id,
      label: source.label,
      url: source.url,
      type: source.type,
      status,
      checkedAt,
      previousHash: source.sha256,
      currentHash: fetched.hash,
      length: fetched.length,
      snippets: fetched.snippets,
    });
    if (UPDATE_BASELINE || !source.sha256) {
      source.sha256 = fetched.hash;
      source.baselineAt = checkedAt;
    }
  } catch (error) {
    fetchErrorCount += 1;
    results.push({
      id: source.id,
      label: source.label,
      url: source.url,
      type: source.type,
      status: 'fetch-error',
      checkedAt,
      error: error.message,
      previousHash: source.sha256,
      currentHash: null,
      snippets: [],
    });
  }
  process.stdout.write(`[${results.at(-1).status}] ${source.label}\n`);
}

if (UPDATE_BASELINE) {
  await writeFile(
    SOURCES_PATH,
    `${JSON.stringify({ ...store, lastBaselineUpdate: new Date().toISOString() }, null, 2)}\n`,
  );
}

const changed = results.filter((item) => item.status === 'changed');
const fresh = results.filter((item) => item.status === 'new');
const errors = results.filter((item) => item.status === 'fetch-error');
const unchanged = results.filter((item) => item.status === 'unchanged' || item.status === 'baseline-set');

const lines = [];
lines.push('# Tax source change report');
lines.push('');
lines.push(`Checked: ${new Date().toISOString()}`);
lines.push('');
lines.push(`- Sources checked: ${results.length}`);
lines.push(`- Changed since baseline: ${changedCount}`);
lines.push(`- New sources without baseline: ${newCount}`);
lines.push(`- Fetch errors: ${fetchErrorCount}`);
lines.push('');
lines.push('> This monitor never edits calculator rates automatically. A human must review the official source and update `src/lib/tax/rates2027.ts`, page copy, tests and review dates.');
lines.push('');

if (changed.length) {
  lines.push('## Changed sources — review required');
  lines.push('');
  for (const item of changed) {
    lines.push(`### ${item.label}`);
    lines.push('');
    lines.push(`- URL: ${item.url}`);
    lines.push(`- Previous hash: \`${item.previousHash}\``);
    lines.push(`- Current hash: \`${item.currentHash}\``);
    if (item.type === 'pdf') {
      lines.push('- Binary PDF changed. Open the official PDF and compare the 2027 figures with the calculator.');
    }
    for (const snippet of item.snippets ?? []) {
      lines.push(`- Snippet: “${snippet}”`);
    }
    lines.push('');
  }
}

if (fresh.length) {
  lines.push('## New sources without a baseline');
  lines.push('');
  for (const item of fresh) {
    lines.push(`- ${item.label} — ${item.url} (hash \`${item.currentHash}\`)`);
  }
  lines.push('');
}

if (errors.length) {
  lines.push('## Fetch errors');
  lines.push('');
  for (const item of errors) {
    lines.push(`- ${item.label} — ${item.url}: ${item.error}`);
  }
  lines.push('');
}

lines.push('## Unchanged sources');
lines.push('');
for (const item of unchanged) {
  lines.push(`- ${item.label} — \`${String(item.currentHash ?? '').slice(0, 12)}…\``);
}
lines.push('');

await writeFile(REPORT_MD, `${lines.join('\n')}\n`);
await writeFile(
  REPORT_JSON,
  `${JSON.stringify(
    {
      checkedAt: new Date().toISOString(),
      changedCount,
      newCount,
      fetchErrorCount,
      results,
    },
    null,
    2,
  )}\n`,
);

if (process.env.GITHUB_OUTPUT) {
  const hasReview = changedCount > 0 || newCount > 0;
  await appendFile(
    process.env.GITHUB_OUTPUT,
    `changed=${changedCount}\nnew=${newCount}\nreviews=${hasReview ? 'true' : 'false'}\nfetch_errors=${fetchErrorCount}\n`,
  );
}

console.log(`\nReport written to ${path.relative(process.cwd(), REPORT_MD)} (${changedCount} changed, ${newCount} new, ${fetchErrorCount} fetch errors).`);
process.exit(0);
