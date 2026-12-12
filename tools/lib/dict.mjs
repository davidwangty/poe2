// Bilingual dictionary: 繁體中文 <-> English lookups for items, gems, currency, stats, passives.
import path from 'node:path';
import { DATA, readJson } from './core.mjs';

let cache;
const norm = (s) => String(s ?? '').toLowerCase().replace(/[\s'’,.\-:：，]/g, '');
const hasCJK = (s) => /[\u3400-\u9fff]/.test(s);
export { hasCJK };

export function loadDict() {
  if (cache) return cache;
  const items = readJson(path.join(DATA, 'dict', 'items.json'), []);
  const statics = readJson(path.join(DATA, 'dict', 'trade-static.json'), []);
  const stats = readJson(path.join(DATA, 'dict', 'trade-stats.json'), []);
  const p2 = readJson(path.join(DATA, 'dict', 'poe2db-index.json'), {});
  const enToZh = new Map();
  const zhToEn = new Map();
  const add = (en, zh) => {
    if (!en || !zh) return;
    if (!enToZh.has(norm(en))) enToZh.set(norm(en), zh);
    if (!zhToEn.has(norm(zh))) zhToEn.set(norm(zh), en);
  };
  for (const i of items) add(i.en, i.zh);
  for (const s of statics) add(s.en, s.zh);
  for (const rows of Object.values(p2)) for (const r of rows) add(r.en, r.zh);
  cache = { items, statics, stats, p2, enToZh, zhToEn };
  return cache;
}

export function toZh(en) { return loadDict().enToZh.get(norm(en)) ?? null; }
export function toEn(zh) { return loadDict().zhToEn.get(norm(zh)) ?? null; }
export function bi(en) { const zh = toZh(en); return zh ? `${zh} (${en})` : en; }

/** Find an item (unique / base / gem / currency) by zh or en name. */
export function findItem(q) {
  const d = loadDict();
  const n = norm(q);
  const exact = d.items.filter((i) => norm(i.en) === n || norm(i.zh) === n);
  if (exact.length) return exact;
  return d.items.filter((i) => norm(i.en).includes(n) || norm(i.zh).includes(n)).slice(0, 20);
}

/** Find trade stat ids matching zh or en text (supports '#' placeholders or partial text). */
export function findStat(q, { type } = {}) {
  const d = loadDict();
  const n = norm(q).replace(/#/g, '');
  const tokens = n.split(/\d+/).filter(Boolean);
  const score = (s) => {
    const cands = [norm(s.en).replace(/#/g, ''), norm(s.zh).replace(/#/g, '')];
    if (cands.some((c) => c === n)) return 3;
    if (cands.some((c) => tokens.every((t) => c.includes(t)))) return 2 - (Math.min(...cands.map((c) => c.length)) / 1000);
    return 0;
  };
  const typeRank = { explicit: 0, pseudo: 1, implicit: 2, rune: 3, desecrated: 4, fractured: 5, enchant: 6, sanctum: 7, skill: 8 };
  return d.stats
    .filter((s) => !type || s.type === type)
    .map((s) => ({ s, sc: score(s) }))
    .filter((x) => x.sc > 0)
    .sort((a, b) => b.sc - a.sc || (typeRank[a.s.type] ?? 9) - (typeRank[b.s.type] ?? 9))
    .map((x) => x.s)
    .slice(0, 15);
}

/** General search across everything. */
export function searchAll(q, limit = 30) {
  const d = loadDict();
  const n = norm(q);
  const out = [];
  for (const i of d.items) if (norm(i.en).includes(n) || norm(i.zh).includes(n)) out.push({ kind: i.ns, zh: i.zh, en: i.en, extra: i.base ?? i.category ?? '' });
  for (const s of d.statics) if (norm(s.en).includes(n) || norm(s.zh).includes(n)) out.push({ kind: 'STATIC:' + s.group, zh: s.zh, en: s.en, extra: s.id });
  for (const [k, rows] of Object.entries(d.p2)) for (const r of rows) if (norm(r.en).includes(n) || norm(r.zh).includes(n)) out.push({ kind: 'POE2DB:' + k, zh: r.zh, en: r.en, extra: r.url });
  for (const s of d.stats) if (norm(s.en).includes(n) || norm(s.zh).includes(n)) out.push({ kind: 'STAT:' + s.type, zh: s.zh, en: s.en, extra: s.id });
  const seen = new Set();
  return out.filter((o) => { const k = o.kind + o.en; if (seen.has(k)) return false; seen.add(k); return true; }).slice(0, limit);
}
