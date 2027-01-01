// Shared helpers: paths, HTTP (retry + polite rate limit + disk cache), JSON IO, config.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
export const DATA = path.join(ROOT, 'data');
export const KB = path.join(ROOT, 'kb');
export const CACHE = path.join(DATA, '.cache');

export const UA = 'poe2-kb-toolkit/1.0 (personal knowledge base)';

export function loadConfig() {
  const p = path.join(ROOT, 'config.json');
  const def = {
    league: 'Conquerors of Wraeclast',
    leagueTw: '瓦爾克拉斯征服者',
    realm: 'poe2',
    language: 'zh-TW',
    tradeSite: 'https://www.pathofexile.com',
    tradeSiteTw: 'https://pathofexile.tw',
  };
  if (!fs.existsSync(p)) return def;
  return { ...def, ...JSON.parse(fs.readFileSync(p, 'utf8')) };
}

export function ensureDir(d) { fs.mkdirSync(d, { recursive: true }); return d; }

export function writeJson(file, obj, pretty = true) {
  ensureDir(path.dirname(file));
  fs.writeFileSync(file, JSON.stringify(obj, null, pretty ? 2 : 0) + '\n', 'utf8');
}
export function readJson(file, fallback = undefined) {
  if (!fs.existsSync(file)) {
    if (fallback !== undefined) return fallback;
    throw new Error(`Missing ${path.relative(ROOT, file)} — run the matching sync command first (npm run sync:all).`);
  }
  return JSON.parse(fs.readFileSync(file, 'utf8'));
}
export function writeText(file, text) {
  ensureDir(path.dirname(file));
  fs.writeFileSync(file, text, 'utf8');
}

/** Today in Taipei, for the `updated=` of a generated page. Not the time of a data file: a fresh clone gives every file the time of the clone. */
export const pageDate = () => new Date().toLocaleDateString('sv-SE', { timeZone: 'Asia/Taipei' });
/** The text of a generated page. When only its `updated=` date is new it keeps the date on disk, so the date says when the content changed. */
export function keepDate(file, text) {
  const lf = (s) => s.replace(/\r\n/g, '\n'), content = (s) => lf(s).replace(/^(<!-- meta: updated=)[\d-]+/m, '$1');
  const old = fs.existsSync(file) ? fs.readFileSync(file, 'utf8') : null;
  return old !== null && content(old) === content(text) ? lf(old) : text;
}
/** Writes a generated page only when more than its date is new. Returns true when it wrote. */
export function writePage(file, text) {
  const next = keepDate(file, text);
  if (fs.existsSync(file) && fs.readFileSync(file, 'utf8').replace(/\r\n/g, '\n') === next.replace(/\r\n/g, '\n')) return false;
  writeText(file, text); return true;
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const lastHit = new Map();
// Minimum ms between requests per host (be nice to community sites).
const HOST_GAP = { 'www.pathofexile.com': 1500, 'pathofexile.tw': 1500, 'poe2db.tw': 1200, 'poe.ninja': 800 };

async function throttle(url) {
  const host = new URL(url).host;
  const gap = HOST_GAP[host] ?? 300;
  const last = lastHit.get(host) ?? 0;
  const wait = last + gap - Date.now();
  if (wait > 0) await sleep(wait);
  lastHit.set(host, Date.now());
}

/**
 * fetch with retry, throttle and optional disk cache.
 * opts: { method, body, headers, cacheTtlMs, as: 'json'|'text'|'buffer' }
 */
export async function http(url, opts = {}) {
  const { method = 'GET', body, headers = {}, cacheTtlMs = 0, as = 'json', retries = 3 } = opts;
  const key = crypto.createHash('sha1').update(method + url + (body ? JSON.stringify(body) : '')).digest('hex');
  const cfile = path.join(CACHE, key + (as === 'buffer' ? '.bin' : '.txt'));
  if (cacheTtlMs > 0 && fs.existsSync(cfile) && Date.now() - fs.statSync(cfile).mtimeMs < cacheTtlMs) {
    const raw = fs.readFileSync(cfile);
    return as === 'buffer' ? raw : as === 'json' ? JSON.parse(raw.toString('utf8')) : raw.toString('utf8');
  }
  let lastErr;
  for (let i = 0; i <= retries; i++) {
    try {
      await throttle(url);
      const res = await fetch(url, {
        method,
        headers: {
          'User-Agent': UA,
          Accept: as === 'json' ? 'application/json' : '*/*',
          ...(body ? { 'Content-Type': 'application/json' } : {}),
          ...headers,
        },
        body: body ? JSON.stringify(body) : undefined,
        signal: AbortSignal.timeout(30000),
      });
      if (res.status === 429) {
        const ra = Number(res.headers.get('retry-after') || 10);
        console.warn(`  429 rate limited by ${new URL(url).host}, waiting ${ra}s...`);
        await sleep(ra * 1000);
        continue;
      }
      if (!res.ok) throw new Error(`HTTP ${res.status} ${res.statusText} for ${url}: ${(await res.text()).slice(0, 200)}`);
      const buf = Buffer.from(await res.arrayBuffer());
      if (cacheTtlMs > 0) { ensureDir(CACHE); fs.writeFileSync(cfile, buf); }
      return as === 'buffer' ? buf : as === 'json' ? JSON.parse(buf.toString('utf8')) : buf.toString('utf8');
    } catch (e) {
      lastErr = e;
      if (/HTTP 4\d\d/.test(e.message)) break;
      await sleep(1000 * (i + 1));
    }
  }
  if (/fetch failed|ENOTFOUND/.test(String(lastErr?.message) + String(lastErr?.cause))) {
    lastErr.message += ' (no network? check your internet connection / proxy)';
  }
  throw lastErr;
}

export function parseArgs(argv) {
  const out = { _: [] };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a.startsWith('--')) {
      const [k, v] = a.slice(2).split('=');
      if (v !== undefined) out[k] = v;
      else if (argv[i + 1] && !argv[i + 1].startsWith('--')) out[k] = argv[++i];
      else out[k] = true;
    } else out._.push(a);
  }
  return out;
}

export function slugLeague(league) { return league.toLowerCase().replace(/[^a-z0-9]+/g, '-'); }

export function mdTable(headers, rows) {
  const esc = (s) => String(s ?? '').replace(/\|/g, '\\|').replace(/\n/g, ' ');
  return [
    `| ${headers.join(' | ')} |`,
    `| ${headers.map(() => '---').join(' | ')} |`,
    ...rows.map((r) => `| ${r.map(esc).join(' | ')} |`),
  ].join('\n');
}

export function today() { return new Date().toISOString().slice(0, 10); }
