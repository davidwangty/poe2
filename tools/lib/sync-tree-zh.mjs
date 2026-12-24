// Official Chinese names and effects for every passive node -> data/tree/nodes-zh.json, and into class-overrides.json.
// Source of the ids and the English text: the official tree export (always the live patch). Source of the Chinese text:
// PoE2DB's copy of the tree. Where PoE2DB is one patch behind, the line is taken from another node with the same wording,
// from the Trade2 stat templates, or from the downloaded PoE2DB page of the node.
import fs from 'node:fs';
import path from 'node:path';
import { DATA, ROOT, http, writeJson } from './core.mjs';
import { statZh } from './stat-zh.mjs';

const BASE = 'https://poe2db.tw/data/passive-skill-tree/1.0';
export const cleanStat = (s) => String(s).replace(/<\w+>\{([^}]*)\}/g, '$1').replace(/\[([^|\]]+)\|([^\]]+)\]/g, '$2').replace(/\[([^\]]+)\]/g, '$1').replace(/\r/g, '');
const CJK = '\\u3000-\\u303f\\u4e00-\\u9fff\\uff00-\\uffef';
const tidyZh = (s) => cleanStat(s).replace(/[ \t]+/g, ' ').replace(new RegExp(`(?<=[${CJK}]) (?=[${CJK}])`, 'g'), '').replace(/(?<!目)的的/g, '的').trim();
const lines = (stats) => (stats ?? []).flatMap((s) => cleanStat(s).split('\n')).map((l) => l.trim()).filter(Boolean);
const zhLines = (stats) => (stats ?? []).flatMap((s) => tidyZh(s).split('\n')).map((l) => l.trim()).filter(Boolean);
// Lines that only exist since a patch; the Chinese is copied from the PoE2DB page of the node named behind it.
const EXTRA = [
  ['40% increased Critical Damage Bonus with Traps', '增加40%陷阱的暴擊傷害加成'], // Explosives Expert
  ['15% reduced Trap Detonation Time', '減少15%陷阱的引爆時間'], // Explosives Expert, Trap Detonation Time
  ['5% reduced Movement Speed Penalty from using Lightning Skills while moving', '減少5%移動時使用閃電技能的移動速度懲罰'], // Stormwalker
  ['6% increased Cast Speed per Spell Echoed Recently, up to 30%', '近期每迴響一個法術，即增加6%施法速度，最多30%'], // Infinite Incantation
  ['Non-Keystone Passive Skills in Very Large Radius of allocated Keystone Passive Skills can be allocated without being connected to your tree', '天賦樹中在已配置的關鍵天賦非常大型範圍內未連結的非關鍵天賦仍然可以配置'], // Entwined Realities
  ['• Chosen Skill has 100% increased Runic Ward Cost Efficiency and no base Reservation', '• 選中的技能會增加100%符文保護消耗效用，且沒有基礎保留'], // Target: Cadigan's Forge
];
const NUM = /\d+(?:\.\d+)?/g;
const key = (l) => l.replace(NUM, '#').toLowerCase();

function dictionary(tw, us) {
  const exact = new Map(); const template = new Map(); const names = new Map();
  for (const part of ['nodes', 'skillOverrides']) for (const [id, e] of Object.entries(us[part] ?? {})) {
    const z = tw[part]?.[id]; if (!z) continue; if (e.name && z.name && /[\u4e00-\u9fff]/.test(z.name)) names.set(e.name, z.name);
    const a = lines(e.stats); const b = zhLines(z.stats); if (a.length !== b.length) continue;
    a.forEach((l, i) => {
      if (!/[\u4e00-\u9fff]/.test(b[i])) return; exact.set(l, b[i]); const na = l.match(NUM) ?? []; const nb = b[i].match(NUM) ?? [];
      if (na.length !== nb.length || new Set(na).size !== na.length || [...na].sort().join() !== [...nb].sort().join()) return;
      template.set(key(l), b[i].replace(NUM, (n) => `{${na.indexOf(n)}}`));
    });
  }
  for (const [en, zh] of EXTRA) { exact.set(en, zh); const n = en.match(NUM) ?? []; if (new Set(n).size === n.length) template.set(key(en), zh.replace(NUM, (x) => `{${n.indexOf(x)}}`)); }
  const line = (l) => { if (exact.has(l)) return exact.get(l); const t = template.get(key(l)); if (t) { const n = l.match(NUM) ?? []; return t.replace(/\{(\d+)\}/g, (_, i) => n[+i]); } return statZh(l) || null; };
  return { names, line };
}

/** Effect lines of a downloaded PoE2DB page (used for nodes that a patch changed after PoE2DB copied the tree). */
function pageName(en) { const f = path.join(ROOT, 'kb/90-reference/poe2db', `${en.replace(/['’]/g, '').replace(/ /g, '_')}.md`); const g = path.join(ROOT, 'kb/90-reference/poe2db', `${en.replace(/ /g, '_')}.md`); for (const p of [f, g]) if (fs.existsSync(p)) return fs.readFileSync(p, 'utf8').split('\n', 1)[0].match(/^#\s*(.+?)\s*\//)?.[1]; return null; }

export async function syncTreeZh(tree) {
  const [tw, us] = await Promise.all(['tw', 'us'].map((l) => http(`${BASE}/data_${l}.json`, { cacheTtlMs: 12 * 3600e3 })));
  const d = dictionary(tw, us); const missing = [];
  const zhOf = (part, id, n) => {
    const e = us[part]?.[id]; const z = tw[part]?.[id]; const same = e && z && e.name === n.name && lines(e.stats).join('|') === lines(n.stats).join('|');
    if (same) return { zh: tidyZh(z.name), s: zhLines(z.stats) };
    const s = lines(n.stats).map((l) => d.line(l) ?? l); const zh = d.names.get(n.name) || pageName(n.name); if (!zh) missing.push(`${id} ${n.name}`); else if (s.some((l) => !/[\u4e00-\u9fff]/.test(l))) missing.push(`${id} ${n.name}: ${s.filter((l) => !/[\u4e00-\u9fff]/.test(l)).join(' / ')}`);
    return { zh: zh ? tidyZh(zh) : null, s };
  };
  const asc = Object.fromEntries(tree.classes.flatMap((c) => (c.ascendancies ?? []).map((a) => [a.id, a.name]))); const out = {};
  for (const [id, n] of Object.entries(tree.nodes)) {
    if (!n.name || !(n.stats?.length || n.isNotable || n.isKeystone)) continue;
    const kind = n.isKeystone ? 'keystone' : n.isNotable ? 'notable' : 'small';
    out[id] = { en: n.name, ...zhOf('nodes', id, n), kind, ...(n.ascendancyId ? { asc: asc[n.ascendancyId] } : {}), ...(n.recipe?.length ? { recipe: n.recipe.map((r) => r.replace(/([a-z])([A-Z])/g, '$1 $2')) } : {}) };
  }
  writeJson(path.join(DATA, 'tree', 'nodes-zh.json'), out, false);

  // class-specific replacements of the inner ring
  const classes = {};
  for (const c of tree.classes ?? []) {
    const map = {}; for (const [from, to] of Object.entries(c.overridePairs ?? {})) { const n = tree.skillOverrides?.[to]; if (!n) continue; const z = zhOf('skillOverrides', to, n); map[from] = { name: n.name, isNotable: !!n.isNotable, stats: (n.stats ?? []).map((s) => cleanStat(s)), zh: z.zh, zhStats: z.s }; }
    if (Object.keys(map).length) classes[c.name] = map;
  }
  writeJson(path.join(DATA, 'tree', 'class-overrides.json'), classes);
  return { nodes: Object.keys(out).length, missing: [...new Set(missing)] };
}
