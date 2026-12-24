// data/dict/affinities.json from Path of Building's data: what every affinity of Pale Sovereign's Demand gives.
//   node tools/pob-headless/export-affinities.mjs
// Neither the game client nor PoE2DB lists these bonuses. Chinese: names from Trade2; lines from the official templates (stat-zh),
// or the text that is already in affinities.json with new numbers. Lines marked "own" are our own translation. New lines are printed.
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, DATA, readJson } from '../lib/core.mjs';
import { statZh } from '../lib/stat-zh.mjs';

const SRC = path.join(ROOT, 'data/.cache/pob-headless/repo/src/Data/Affinities.lua'); const OUT = path.join(DATA, 'dict/affinities.json');
const NUM = /\d+(?:\.\d+)?/g; const key = (s) => s.replace(NUM, '#');
const old = fs.existsSync(OUT) ? readJson(OUT) : []; const memory = new Map(old.flatMap((a) => a.lines).filter((l) => l.zh).map((l) => [key(l.en), l]));
const names = new Map(readJson(path.join(DATA, 'dict/trade-stats.json')).filter((x) => /^Grants .* Affinity$/.test(x.en || '')).map((x) => [x.en.slice(7).toLowerCase(), { en: x.en.slice(7), zh: x.zh.replace('賦予', ''), stat: x.id }]));
const list = []; let cur; const todo = new Set();
for (const l of fs.readFileSync(SRC, 'utf8').split('\n')) {
  let m; if ((m = l.match(/^\t\["(.+ affinity)"\] = \{/))) { const n = names.get(m[1]); if (!n) throw new Error(`${m[1]}: no Trade2 name`); list.push(cur = { ...n, tier: m[1].split(' ')[0], tag: '', lines: [] }); }
  else if ((m = l.match(/^\t\t\["tag"\] = "(.+)"/))) cur.tag = m[1];
  else if ((m = l.match(/^\t\t"(.*)",/))) {
    const en = m[1]; const t = memory.get(key(en)); if (!en) { cur.lines.push({ en, zh: '' }); continue; }
    if (t) { const a = t.en.match(NUM) || [], b = en.match(NUM) || []; const map = new Map(a.map((v, i) => [v, b[i]])); cur.lines.push({ en, zh: t.zh.replace(NUM, (v) => map.get(v) ?? v), ...(t.own ? { own: true } : {}) }); }
    else { const zh = statZh(en); if (!zh) todo.add(en); cur.lines.push({ en, zh }); }
  }
}
fs.writeFileSync(OUT, JSON.stringify(list, null, 1) + '\n');
console.log(`${list.length} affinities, ${list.flatMap((a) => a.lines).length} lines, ${todo.size} without Chinese${[...todo].map((x) => '\n  ' + x).join('')}`);
