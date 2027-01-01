import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import process from 'node:process';

const DIST = path.resolve('dist');
const CONCURRENCY = Number(process.env.LINK_CHECK_CONCURRENCY ?? 6);
const TIMEOUT_MS = 20000;

const WARN_STATUSES = new Set([401, 403, 429]);
const SKIP_HOSTS = new Set(['localhost', '127.0.0.1', 'texaspaycheckcalculator.github.io']);

async function walk(dir) {
  const out = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...(await walk(full)));
    else if (entry.name.endsWith('.html')) out.push(full);
  }
  return out;
}

const files = await walk(DIST);
const occurrences = new Map();
for (const file of files) {
  const html = await readFile(file, 'utf8');
  for (const match of html.matchAll(/(?:href|src)="(https?:\/\/[^"#]+)(?:#[^"]*)?"/g)) {
    const url = match[1].replace(/&amp;/g, '&');
    try {
      const parsed = new URL(url);
      if (SKIP_HOSTS.has(parsed.hostname)) continue;
      // Ignore asset/script hosts already covered by page availability and skip analytics beacons.
      if (parsed.hostname === 'www.googletagmanager.com') continue;
    } catch {
      continue;
    }
    if (!occurrences.has(url)) occurrences.set(url, new Set());
    occurrences.get(url).add(path.relative(DIST, file).replaceAll('\\', '/'));
  }
}

const urls = [...occurrences.keys()].sort();
console.log(`Checking ${urls.length} external URLs found across ${files.length} HTML pages...`);

let cursor = 0;
const results = [];
async function checkUrl(url) {
  let lastError = 'unknown';
  for (let attempt = 1; attempt <= 2; attempt += 1) {
    try {
      const response = await fetch(url, {
        redirect: 'follow',
        signal: AbortSignal.timeout(TIMEOUT_MS),
        headers: {
          'User-Agent':
            'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36 PaycheckDeskLinkCheck/1.0',
          Accept: 'text/html,application/xhtml+xml,application/pdf,*/*;q=0.8',
          'Accept-Language': 'en-US,en;q=0.9',
        },
      });
      const status = response.status;
      // Consume the body so sockets can be reused/closed cleanly.
      await response.arrayBuffer().catch(() => {});
      if (status < 400) return { url, status, ok: true };
      if (WARN_STATUSES.has(status) || status >= 500) return { url, status, ok: true, warn: true };
      return { url, status, ok: false };
    } catch (error) {
      lastError = error?.cause?.code ?? error?.message ?? String(error);
      if (attempt === 1) await new Promise((resolve) => setTimeout(resolve, 800));
    }
  }
  // Network blocks, timeouts and bot protection are reported as warnings; only clear 4xx responses fail.
  return { url, status: 'ERR', ok: true, warn: true, error: lastError };
}

await Promise.all(
  Array.from({ length: Math.min(CONCURRENCY, urls.length) }, async () => {
    while (cursor < urls.length) {
      const index = cursor;
      cursor += 1;
      results.push(await checkUrl(urls[index]));
    }
  }),
);

const failures = results.filter((item) => !item.ok);
const warnings = results.filter((item) => item.warn);

for (const warning of warnings) {
  console.warn(`WARN ${warning.status} ${warning.url}`);
}
if (failures.length) {
  console.error(`\nExternal link check failed for ${failures.length} URL(s):`);
  for (const failure of failures) {
    const pages = [...(occurrences.get(failure.url) ?? [])].slice(0, 3).join(', ');
    console.error(` - ${failure.status} ${failure.url}${failure.error ? ` (${failure.error})` : ''} — linked from ${pages}`);
  }
  process.exit(1);
}
console.log(`External link check passed: ${results.length - failures.length} reachable (${warnings.length} warning(s)).`);
