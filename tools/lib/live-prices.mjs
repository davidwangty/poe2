// Prices inside the guides that stay current. Write <!--p:神聖石--><!--/p--> in any kb/**/*.md; this fills in the text
// between the two comments from the latest poe.ninja snapshot. Runs after every `economy` sync, or with `refresh-prices`.
// Special names: @date = snapshot date, @div = how many Exalted Orbs one Divine Orb buys. A suffix *N multiplies (set prices).
// "@7d 名稱" = how much the price moved in 7 days (−49%).
// Unique items and tablets: the plain name is the normal version (tablets: 普通); 滅世#符鍛, 譫妄碑牌#稀有, 巨光譜#綠寶石 pick another one.
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, loadConfig, slugLeague } from './core.mjs';

const TOKEN = /<!--p:([^>]+?)-->([\s\S]*?)<!--\/p-->/g;

/** Unique items: the zh-TW names of data/dict/uniques.json (official text of the current patch) win over the Trade2 names. */
export function uniqueNames(types, root = ROOT) {
  const f = path.join(root, 'data/dict/uniques.json'); if (!fs.existsSync(f)) return types;
  const official = new Map(JSON.parse(fs.readFileSync(f, 'utf8')).map((u) => [u.en, u.zh]));
  for (const list of Object.values(types)) for (const x of list) if (x.listings != null && official.get(x.en)) x.zh = official.get(x.en);
  return types;
}

export function loadPrices(root = ROOT, league = loadConfig().league) {
  const d = JSON.parse(fs.readFileSync(path.join(root, 'data/economy', slugLeague(league), 'latest.json'), 'utf8'));
  const by = new Map();
  uniqueNames(d.types, root);
  for (const list of Object.values(d.types)) for (const x of list) for (const k of [x.zh, x.name, x.en]) if (k && !by.has(k)) by.set(k, x);
  const plain = (x) => (/^Rune(forged|mastered) /.test(x.base || '') ? 1 : 0) + ({ Magic: 1, Rare: 2 }[x.variant] || 0);
  const stash = Object.values(d.types).flat().filter((x) => x.listings != null).sort((a, b) => plain(a) - plain(b) || b.listings - a.listings); const VARIANT = { Normal: '普通', Magic: '魔法', Rare: '稀有' };
  for (const n of new Set(stash.map((x) => x.en))) { const l = stash.filter((x) => x.en === n); for (const k of [l[0].zh, n]) if (k) { by.set(k, l[0]); for (const x of l) for (const v of [x.baseZh, x.base, VARIANT[x.variant], /^Rune(forged|mastered) /.test(x.base || '') && '符鍛']) if (v && !by.has(`${k}#${v}`)) by.set(`${k}#${v}`, x); } }
  const ex = (name) => { const x = by.get(name); return x ? x.value * d.rates.exalted : null; };
  return { ex, find: (name) => by.get(name) || null, text: (x) => (x.en === 'Divine Orb' ? `${Math.round(d.rates.exalted)} 崇高` : fmt(x.value * d.rates.exalted, d.rates.exalted)), perDiv: d.rates.exalted, date: new Date(d.fetchedAt).toLocaleDateString('sv-SE', { timeZone: 'Asia/Taipei' }), fetchedAt: d.fetchedAt };
}

const trim = (t) => t.replace(/\.?0+$/, '');

export function fmt(ex, perDiv) {
  if (ex >= perDiv * 0.8) { const v = ex / perDiv; return `${v >= 100 ? Math.round(v).toLocaleString('en-US') : trim(v.toFixed(v >= 10 ? 1 : 2))} 神聖`; }
  return `${ex >= 10 ? Math.round(ex) : ex >= 1 ? trim(ex.toFixed(1)) : ex.toFixed(2)} 崇高`;
}

/** Text for one token: "名稱", "名稱*3", "甲+乙+丙", "@date" or "@div". Returns null when an item is unknown. */
export function priceOf(spec, prices) {
  if (spec === '@date') return prices.date;
  if (spec === '@div') return `${Math.round(prices.perDiv)}`;
  if (spec.startsWith('@7d ')) { const x = prices.find(spec.slice(4).trim()); if (!x) return null; const c = x.change7d; return c == null ? '—' : `${c > 0 ? '+' : c < 0 ? '−' : ''}${Math.abs(Math.round(c)).toLocaleString('en-US')}%`; }
  let sum = 0;
  for (const part of spec.split('+')) {
    const [name, n] = part.split('*'); const v = prices.ex(name.trim());
    if (v == null) return null;
    sum += v * (Number(n) || 1);
  }
  return fmt(sum, prices.perDiv);
}

function* markdown(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) { if (e.name !== '90-reference') yield* markdown(p); } else if (e.name.endsWith('.md')) yield p;
  }
}

export function refreshPrices(root = ROOT, { write = true } = {}) {
  const prices = loadPrices(root); const unknown = []; let files = 0; let tokens = 0; let stale = 0;
  for (const f of markdown(path.join(root, 'kb'))) {
    const src = fs.readFileSync(f, 'utf8');
    if (!src.includes('<!--p:')) continue;
    const out = src.replace(TOKEN, (all, spec, old) => {
      const v = priceOf(spec.trim(), prices); tokens++;
      if (v == null) { unknown.push(`${path.relative(root, f).replace(/\\/g, '/')}: ${spec}`); return all; }
      if (old !== v) stale++;
      return `<!--p:${spec}-->${v}<!--/p-->`;
    });
    if (out !== src) { if (write) fs.writeFileSync(f, out); files++; }
  }
  return { files, tokens, unknown, stale, date: prices.date, ageDays: Math.floor((Date.now() - new Date(prices.fetchedAt)) / 864e5) };
}

/** The same scan without changing any file. */
export const checkPrices = (root = ROOT) => refreshPrices(root, { write: false });
