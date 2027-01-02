// Prices of white bases from Trade2, one base and item level at a time. Resumable: every answer is saved at once.
//   node tools/value-filter/survey.mjs [--full] [--minutes 30] [--max-age 20]
//     --install 20: after every 20 answers build, check and install the filter (a failed check keeps the old file)
//     --pace 65: at least 65 s per search. Not needed for the player: tools/lib/trade-gate.mjs leaves room for price checks in the game
//   node tools/value-filter/survey.mjs --recalc     no network: estimates again from the stored listings
// Every listing seen is added to base-listings.jsonl (one line per question), so a new way to estimate needs no new search.
// Daily run: only bases that were worth something, or were never priced. --full: every base again.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { loadConfig } from '../lib/core.mjs';
import { DIR, STATE, read, save, toExalted, estimate, economyNow } from './lib.mjs';
import { TradeClient, RateLimited, sleep } from './trade-client.mjs'; import { relayHost } from '../lib/trade-relay.mjs';

export const KEEP_LOOKING = 2; // below this at the highest item level the lower levels are not asked
export const PRICES = path.join(STATE, 'base-prices.json');
export const LISTINGS = path.join(STATE, 'base-listings.jsonl');
export const key = (name, lv) => `${name}|${lv}`;

/** One line for the listings file. Sellers become numbers: only "the same seller or not" matters. */
export function listingLine(k, r, at = new Date().toISOString()) {
  const who = [...new Set(r.rows.map((x) => x.seller))];
  return JSON.stringify({ k, at, total: r.total, rows: r.rows.map(({ base, seller, ...x }) => ({ ...x, seller: who.indexOf(seller) })) });
}
/** Prices again from the newest stored listings of every question. Questions without stored listings keep their price. */
export function recalc(prices, lines, ex) {
  const out = { ...prices };
  for (const l of lines) { const { k, at, total, rows } = JSON.parse(l); if (!out[k] || at >= out[k].at) out[k] = { ...estimate(rows, ex), total, at, prev: prices[k]?.prev }; }
  return out;
}

/** the item level steps of one base: [label, min, max] from the highest down */
export function steps(b) {
  const top = Math.max(79, b.max);
  if (top >= 82) return [['82', 82], ['81', 81, 81], ['79', 79, 80]];
  if (top === 80) return [['80', 80], ['79', 79, 79]];
  return [['79', 79]];
}

/** What to ask first: never asked, then the oldest price; a base worth 20 exalted or more counts as a day older. */
export function queue(bases, prices, full = false) {
  const day = 24 * 36e5; const top = (b) => prices[key(b.name, steps(b)[0][0])];
  // a base that was clearly worthless is asked again once a week only
  const due = bases.filter((b) => full || !top(b) || (top(b).est ?? 0) >= KEEP_LOOKING || Date.now() - Date.parse(top(b).at) >= 7 * day);
  if (full) return due;
  const rank = (b) => (top(b) ? Date.parse(top(b).at) - (top(b).est >= 20 ? day : 0) : 0);
  return due.map((b) => [rank(b), b]).sort(([x], [y]) => x - y).map(([, b]) => b);
}

export async function survey({ full = false, minutes = 30, maxAgeH = 20, log = console.log, every = 0, onBatch = () => {}, pace = 0 } = {}) {
  const economy = economyNow();
  const ex = toExalted(economy);
  const bases = read(path.join(DIR, 'bases.json')).bases;
  const prices = read(PRICES, {});
  const client = new TradeClient({ league: loadConfig().league, log, pace, batch: true, relay: relayHost() });
  const end = Date.now() + minutes * 60e3;
  const fresh = (k) => prices[k] && Date.now() - Date.parse(prices[k].at) < maxAgeH * 36e5;
  let waits = 0; let asked = 0;
  const ask = async (b, step) => {
    try { return await askOnce(b, step); } catch (e) {
      // a limit is a pause, not an end: wait it out (3 times at most), then go on
      if (!(e instanceof RateLimited) || ++waits > 3 || Date.now() + e.seconds * 1000 > end) throw e;
      log(`limit reached, wait ${e.seconds}s`); await sleep((e.seconds + 10) * 1000); return askOnce(b, step);
    }
  };
  const askOnce = async (b, [label, ilvl, ilvlMax]) => {
    const k = key(b.name, label);
    if (fresh(k)) return prices[k];
    const r = await client.whites({ type: b.name, ilvl, ilvlMax, n: 10 });
    const at = new Date().toISOString(); const e = estimate(r.rows, ex);
    fs.appendFileSync(LISTINGS, listingLine(k, r, at) + '\n');
    prices[k] = { ...e, total: r.total, at, prev: prices[k]?.est ?? undefined };
    save(PRICES, prices);
    if (every && ++asked % every === 0) onBatch(asked);
    return prices[k];
  };
  let done = 0;
  try {
    for (const b of queue(bases, prices, full)) {
      const st = steps(b);
      if (Date.now() > end) { log(`time is up after ${done} bases`); break; }
      const top = await ask(b, st[0]);
      if ((top.est ?? 0) >= KEEP_LOOKING) for (const s of st.slice(1)) await ask(b, s);
      done++;
      if (done % 20 === 0) log(`${done} bases, ${client.calls.search} searches`);
    }
  } catch (e) {
    if (!(e instanceof RateLimited)) throw e;
    log(`Trade2 limit reached, stop (free again in ${e.seconds}s). The prices so far are saved.`);
    return { done, limited: true, calls: client.calls };
  }
  return { done, calls: client.calls };
}

/** Build, check and install in a process of its own, so that a problem there never ends the survey. */
function installNow(asked) {
  const say = (t) => console.log(`${new Date().toLocaleTimeString('sv-SE')} after ${asked} answers: ${t}`);
  try { const out = execFileSync(process.execPath, [fileURLToPath(new URL('./update.mjs', import.meta.url)), '--offline'], { encoding: 'utf8', timeout: 120000 }); say(out.split('\n').filter((l) => /驗證|顏色|已安裝/.test(l)).map((l) => l.slice(0, 150)).join(' | ')); } catch (e) { say(`not installed, the old file stays: ${String(e.stdout || e.message).slice(0, 300)}`); }
}

if (process.argv[1]?.endsWith('survey.mjs')) {
  const arg = (n, d) => { const i = process.argv.indexOf(n); return i < 0 ? d : +process.argv[i + 1]; };
  if (process.argv.includes('--recalc')) {
    const lines = fs.existsSync(LISTINGS) ? fs.readFileSync(LISTINGS, 'utf8').split('\n').filter(Boolean) : [];
    save(PRICES, recalc(read(PRICES, {}), lines, toExalted(economyNow()))); console.log(`${lines.length} stored questions used`);
  } else console.log(JSON.stringify(await survey({ every: arg('--install', 0), onBatch: installNow, full: process.argv.includes('--full'), minutes: arg('--minutes', 30), maxAgeH: arg('--max-age', 20), pace: arg('--pace', 0) })));
}
