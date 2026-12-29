// Which bases are priced, and up to which item level: data/value-filter/bases.json. Run again after a game patch.
//   node tools/value-filter/make-bases.mjs
// Source: NeverSink's gear lists (what drops and matters in maps) + PoB (highest affix level a base can roll).
import fs from 'node:fs';
import path from 'node:path';
import { DATA } from '../lib/core.mjs';
import { DIR, STATE, read, save, parseBlocks, tierList } from './lib.mjs';

/** Every base of PoB with its type and the highest item level at which one more affix can appear. */
function pobBases() {
  const R = path.join(DATA, '.cache/pob-headless/repo/src/Data'); const list = (l, re, item) => [...(l.match(re)?.[1] ?? '').matchAll(item)].map((x) => x[1]);
  const mods = [];
  for (const l of fs.readFileSync(path.join(R, 'ModItem.lua'), 'utf8').split('\n')) {
    if (!/^\s*\["[^"]+"\] = \{ type = "(Prefix|Suffix)"/.test(l)) continue;
    mods.push({ lv: +(l.match(/ level = (\d+)/)?.[1] ?? 0), k: list(l, /weightKey = \{([^}]*)\}/, /"([^"]+)"/g), v: list(l, /weightVal = \{([^}]*)\}/, /(\d+)/g).map(Number) });
  }
  // the first tag of the affix that the base has decides whether it can appear
  const can = (tags, m) => { const i = m.k.findIndex((k) => k === 'default' || tags.includes(k)); return i >= 0 && m.v[i] > 0; };
  const zh = new Map(read(path.join(DATA, 'dict/items.json')).map((x) => [x.en, x.zh])); const out = [];
  for (const f of fs.readdirSync(path.join(R, 'Bases'))) for (const b of fs.readFileSync(path.join(R, 'Bases', f), 'utf8').split(/\nitemBases\[/).slice(1)) {
    const g = (re) => b.match(re)?.[1]; const tags = list(b, /tags = \{([^}]*)\}/, /(\w+) = true/g); const name = g(/name = "([^"]+)"/);
    out.push({ name, zh: zh.get(name), type: g(/type = "([^"]+)"/), sub: g(/subType = "([^"]+)"/), hidden: /hidden = true/.test(b), max: Math.max(0, ...mods.filter((m) => can(tags, m)).map((m) => m.lv)) });
  }
  return out;
}

const pob = pobBases();
const by = new Map(); for (const b of pob) if (!by.has(b.name) || (by.get(b.name).hidden && !b.hidden)) by.set(b.name, b);
const blocks = parseBlocks(fs.readFileSync(path.join(STATE, 'neversink.filter'), 'utf8'));
const out = new Map();
const add = (names, src) => { for (const n of names) { if (out.has(n)) continue; const b = by.get(n); if (!b) { console.log('not in PoB:', n, src); continue; } out.set(n, { name: n, zh: b.zh, class: b.type, sub: b.sub, max: b.max, src }); } };
// the order is the order of the survey: what is most likely to be worth something comes first
for (const [t, src] of [['j5a', 'jewel-a'], ['j5b', 'jewel-b'], ['j5c', 'jewel-c'], ['gear5a', 'a'], ['chancea', 'chance'], ['gear5b', 'b'], ['gear5c', 'c']]) add(tierList(blocks, t, t[0] === 'g' ? 'magic' : ''), src);
add(pob.filter((b) => ['Amulet', 'Ring', 'Belt', 'Quiver'].includes(b.type) && !b.hidden && b.zh).map((b) => b.name), 'other-jewel');
const next = { madeAt: new Date().toISOString().slice(0, 10), bases: [...out.values()] };
save(path.join(DIR, 'bases.json'), next);
console.log(`${out.size} bases`);
