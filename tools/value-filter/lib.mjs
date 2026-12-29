// Shared parts of the value filter: paths, currency conversion, price estimate, NeverSink block parser.
import fs from 'node:fs';
import path from 'node:path';
import { DATA } from '../lib/core.mjs';
import { unitRates } from '../lib/economy.mjs';

export const DIR = path.join(DATA, 'value-filter'); // in git: config, base list
export const STATE = path.join(DATA, '.cache', 'value-filter'); // changes every day, not in git
export const ECONOMY = path.join(STATE, 'economy.json');
/** newest prices: the daily fetch, or the snapshot of the website */
export const economyNow = () => read(ECONOMY, null) ?? read(path.join(DATA, 'economy', 'conquerors-of-wraeclast', 'latest.json'));
export const read = (f, fallback) => { try { return JSON.parse(fs.readFileSync(f, 'utf8')); } catch (e) { if (fallback !== undefined && e.code === 'ENOENT') return fallback; throw e; } };
export const save = (f, v) => { fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f + '.tmp', JSON.stringify(v, null, 1)); fs.renameSync(f + '.tmp', f); };

/** price of a poe.ninja row in exalted. The Exalted Orb is 1 by definition: poe.ninja rounds its divine price, and the way back can end at 0.99, below the minimum */
export function rowValue(economy) { const { ex } = unitRates(economy); return (x) => (x.id === 'exalted' ? 1 : x.value * ex); }

/** price in exalted; null when the currency is unknown */
export function toExalted(economy) {
  const u = unitRates(economy);
  const by = new Map((economy.types.Currency ?? []).map((x) => [x.id, x.value * u.ex]));
  by.set('exalted', 1); by.set('divine', u.ex / u.div); by.set('chaos', u.ex / u.chaos);
  return (amount, currency) => (amount > 0 && by.has(currency) ? amount * by.get(currency) : null);
}

export const median = (a) => { const s = [...a].sort((x, y) => x - y); return s.length ? (s.length % 2 ? s[s.length >> 1] : (s[s.length / 2 - 1] + s[s.length / 2]) / 2) : null; };

/**
 * One listing per seller, the 2 cheapest dropped (mistakes and price fixing), median of the next 8.
 * `low` = the cheapest offer after those 2: nobody pays more while several people sell for that.
 * `ageH` = median age of those cheapest offers: old means nobody buys at that price.
 */
export function estimate(rows, ex) {
  const seen = new Set();
  const plain = rows.map((r) => ({ ...r, ex: ex(r.amount, r.currency) })).filter((r) => r.ex != null && r.q <= 20).sort((a, b) => a.ex - b.ex).filter((r) => !seen.has(r.seller) && seen.add(r.seller));
  if (plain.length < 5) return { est: null, sellers: plain.length, floor: plain[0]?.ex ?? null, ageH: median(plain.map((r) => r.ageH)) };
  return { est: +median(plain.slice(2, 10).map((r) => r.ex)).toFixed(2), low: +plain[2].ex.toFixed(2), sellers: plain.length, floor: +plain[0].ex.toFixed(2), ageH: +median(plain.slice(0, 10).map((r) => r.ageH)).toFixed(1) };
}

/** Estimated value of an unidentified magic or rare item: a share of the white price times a factor per tier; 0 = below the minimum. */
export const JEWELLERY = ['Ring', 'Amulet', 'Belt'];
export function unidentifiedValue(white, cls, tier, u, rarity) {
  const v = white * u.shareOfWhite * u.tierFactor[rarity][tier - 1];
  return v >= u.minExalted[JEWELLERY.includes(cls) ? 'jewellery' : 'large'] ? v : 0;
}
/** Is the white price known at this step? An asked price, or a higher step so cheap that the lower ones were not asked. */
export const priceKnown = (steps, i, price, keepLooking) => price(steps[i][0])?.est != null || (price(steps[0][0])?.est != null && price(steps[0][0]).est < keepLooking);

/** NeverSink filter text -> blocks in file order (commented blocks are left out). */
export function parseBlocks(text) {
  const out = []; let b = null; let section = '';
  text.split(/\r?\n/).forEach((l, i) => {
    const s = l.match(/^#\s*\[\[(\d+)\]\]\s*(.*)/); if (s) section = s[1];
    const m = l.match(/^(Show|Hide)\b\s*(.*)/);
    if (m) { b = { line: i + 1, show: m[1] === 'Show', head: m[2], section, cont: false, lines: [] }; out.push(b); return; }
    if (!b) return;
    if (/^\s*#/.test(l)) return;
    if (!/^\s+\S/.test(l)) { b = null; return; }
    if (/^\s*Continue\b/.test(l)) b.cont = true; else b.lines.push(l.trim());
  });
  return out;
}
export const quoted = (l) => [...l.matchAll(/"([^"]+)"/g)].map((m) => m[1]);
export const tierList = (blocks, tier, type = '') => quoted(blocks.find((b) => b.head.includes(`$tier->${tier} `) && b.head.includes(type))?.lines.find((l) => l.startsWith('BaseType')) ?? '');
