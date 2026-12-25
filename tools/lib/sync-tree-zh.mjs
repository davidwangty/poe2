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
// broken keyword marks in the Chinese copy: "[Totem圖騰]", "[Poison|中毒" (never closed), "[Chill|]"
const mend = (s) => String(s).replace(/\[Chill\|\]/g, '冰緩').replace(/\[[A-Za-z]+([\u4e00-\u9fff]+)\]/g, '$1').replace(/\[[A-Za-z]+\|([^\[\]\n]*)(?=\n|\[|$)/g, '$1');
const tidyZh = (s) => cleanStat(mend(s)).replace(/[ \t]+/g, ' ').replace(new RegExp(`(?<=[${CJK}]) (?=[${CJK}])`, 'g'), '').replace(/(?<!目)的的/g, '的').trim();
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
  ['Non-Necrotic Poison you inflict has 50% chance to be re-inflicted as Necrotic Poison after expiring, with an unscalable duration of 16 seconds', '你所施加的非壞死中毒有50%機率於消逝後被再次以壞死劇毒的方式重新施加，其擁有無法被加成的16秒持續時間'], // Lethal Venom
  ['Conduit of the Stormy Seas creates two Conduits', '怒海導引會創造兩個導引'], // Deadly Current
  ['Conduit of the Stormy Seas also Triggers Brinerot Arc when you use a Strike within its radius', '怒海導引會在你於其範圍內使用打擊時觸發布琳洛特電弧'], // Lightning Strikes
  ["Deflect Hits you take if you haven't Deflected Recently", '若你近期沒有偏斜，偏斜你承受的擊中'], // Defensive Styles
  ['Grants 4 Passive Skill Points', '賦予 4 天賦點數'], // Path of the Warrior / Sorceress: same wording as the official 「賦予 1 天賦點數」
  // the Chinese copy of these lines lacks a number of the live English text, or has an older one
  ['Spells for which this Sacrifice was fully made deal 30% more Damage', '犧牲完成後該法術造成30%更多傷害'], // Eldritch Empowerment
  ['10% increased Life Regeneration rate per Hazard Triggered in the past 8 seconds, up to 30%', '過去8秒內每觸發一個危險，即增加10%生命回復率，最多30%'], // Mechanical Genius
  ['10% increased Mana Regeneration rate per Hazard Triggered in the past 8 seconds, up to 30%', '過去8秒內每觸發一個危險，即增加10%魔力回復率，最多30%'], // Mechanical Genius
  ['Gain a Vivid Wisp for every 10 metres you move, up to a maximum of 3', '每移動10公尺獲得一個靈現靈火，上限為3個'], // Vivid Stampede
  ['5% increased Life and Mana Regeneration Rate for each Minion in your Presence, up to a maximum of 40%', '你存在範圍中的每隻召喚物都會增加你5%的生命和魔力回復率，最多40%'], // Licking Wounds
];
const NUM = /\d+(?:\.\d+)?/g;
// The Chinese copy is sometimes one balance change behind: when exactly one number of a line differs, the English one is right
// (not when the number only moved to another line of the same node).
const liveNumber = (en, zh, allEn, allZh) => {
  const a = en.match(NUM) ?? []; const b = zh.match(NUM) ?? []; const rest = [...b]; const onlyEn = a.filter((x) => { const i = rest.indexOf(x); if (i < 0) return true; rest.splice(i, 1); return false; });
  const elsewhere = (allZh.match(NUM) ?? []).includes(onlyEn[0]) || (allEn.match(NUM) ?? []).includes(rest[0]);
  return a.length === b.length && onlyEn.length === 1 && rest.length === 1 && !elsewhere && b.filter((x) => x === rest[0]).length === 1 ? zh.replace(NUM, (x) => (x === rest[0] ? onlyEn[0] : x)) : zh;
};
const lostNumbers = (en, zh) => { const b = zh.match(NUM) ?? []; return (en.match(NUM) ?? []).filter((x) => !b.includes(x) && !(x === '25' && zh.includes('四分之一'))); };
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
  return { names, line, extra: new Map(EXTRA) };
}

/** Effect lines of a downloaded PoE2DB page (used for nodes that a patch changed after PoE2DB copied the tree). */
function pageName(en) { const f = path.join(ROOT, 'kb/90-reference/poe2db', `${en.replace(/['’]/g, '').replace(/ /g, '_')}.md`); const g = path.join(ROOT, 'kb/90-reference/poe2db', `${en.replace(/ /g, '_')}.md`); for (const p of [f, g]) if (fs.existsSync(p)) return fs.readFileSync(p, 'utf8').split('\n', 1)[0].match(/^#\s*(.+?)\s*\//)?.[1]; return null; }

/** Chinese effect lines of that page, when it has as many as the node. */
function pageLines(en, count) {
  const p = path.join(ROOT, 'kb/90-reference/poe2db', `${en.replace(/['’]/g, '').replace(/ /g, '_')}.md`); if (!fs.existsSync(p)) return null;
  const m = fs.readFileSync(p, 'utf8').replace(/\r/g, '').match(/\*\*說明:\*\* ([\s\S]*?)\n(?:\*\*Description|\n)/); const l = (m?.[1] ?? '').split('\n').map((x) => tidyZh(x)).filter((x) => x && !/^需要/.test(x)); return l.length === count ? l : null;
}

export async function syncTreeZh(tree) {
  const [tw, us] = await Promise.all(['tw', 'us'].map((l) => http(`${BASE}/data_${l}.json`, { cacheTtlMs: 12 * 3600e3 })));
  const d = dictionary(tw, us); const missing = [];
  const fill = (name, s) => { if (s.every((l) => /[\u4e00-\u9fff]/.test(l))) return s; const p = pageLines(name, s.length); return p ? s.map((l, i) => (/[\u4e00-\u9fff]/.test(l) ? l : p[i])) : s; };
  // a line break inside one sentence is only layout: the English line after it starts with a small letter
  const unwrap = (n, zst) => (zst ?? []).flatMap((t, i) => { const l = zhLines([t]); const en = cleanStat(n.stats?.[i] ?? '').split('\n').map((x) => x.trim()).filter(Boolean); return l.length > 1 && en.length && !en.slice(1).some((x) => /^[^a-z]/.test(x)) ? [l.join('')] : l; });
  const zhOf = (part, id, n) => {
    const e = us[part]?.[id]; const z = tw[part]?.[id]; const same = e && z && e.name === n.name && lines(e.stats).join('|') === lines(n.stats).join('|');
    if (same) {
      const a = lines(n.stats); const b = zhLines(z.stats); const s = a.length === b.length ? b.map((l, i) => (d.extra.has(a[i]) ? d.extra.get(a[i]) : liveNumber(a[i], l, a.join(' '), b.join(' ')))) : b;
      const lost = lostNumbers(a.join(' '), s.join(' ')); if (lost.length) missing.push(`${id} ${n.name}: number ${lost.join(', ')} is not in the Chinese text`);
      const u = unwrap(n, z.stats); // same text, joined
      return { zh: tidyZh(z.name), s: s.join('|') === b.join('|') && u.length < b.length ? u : fill(n.name, s) };
    }
    const s = lines(n.stats).map((l) => d.line(l) ?? l); const zh = d.names.get(n.name) || pageName(n.name); if (!zh) missing.push(`${id} ${n.name}`); else if (s.some((l) => !/[\u4e00-\u9fff]/.test(l))) missing.push(`${id} ${n.name}: ${s.filter((l) => !/[\u4e00-\u9fff]/.test(l)).join(' / ')}`);
    return { zh: zh ? tidyZh(zh) : null, s };
  };
  // nodes where you pick one of several effects (The Grand Heist, Infernal Covenant…): one list of lines per choice
  const choices = (id, n) => {
    const z = tw.nodes?.[id]?.variantEffects ?? []; const e = us.nodes?.[id]?.variantEffects ?? [];
    return n.variantEffects.map((v, i) => { const l = lines(v.stats); const same = e[i] && lines(e[i].stats).join('|') === l.join('|'); const zl = same ? zhLines(z[i]?.stats) : []; return l.map((x, k) => (/[\u4e00-\u9fff]/.test(zl[k] ?? '') ? zl[k] : d.line(x) ?? x)); });
  };
  const asc = Object.fromEntries(tree.classes.flatMap((c) => (c.ascendancies ?? []).map((a) => [a.id, a.name]))); const out = {};
  for (const [id, n] of Object.entries(tree.nodes)) {
    if (!n.name || !(n.stats?.length || n.isNotable || n.isKeystone)) continue;
    const kind = n.isKeystone ? 'keystone' : n.isNotable ? 'notable' : 'small';
    out[id] = { en: n.name, ...zhOf('nodes', id, n), kind, ...(n.variantEffects ? { v: choices(id, n) } : {}), ...(n.ascendancyId ? { asc: asc[n.ascendancyId] } : {}), ...(n.unlockConstraint ? { lock: n.unlockConstraint.nodes.map(String) } : {}), ...(n.recipe?.length ? { recipe: n.recipe.map((r) => r.replace(/([a-z])([A-Z])/g, '$1 $2')) } : {}) };
  }
  writeJson(path.join(DATA, 'tree', 'nodes-zh.json'), out, false);

  // class-specific replacements of the inner ring
  const classes = {};
  for (const c of tree.classes ?? []) {
    const map = {}; for (const [from, to] of Object.entries(c.overridePairs ?? {})) { const n = tree.skillOverrides?.[to]; if (!n) continue; const z = zhOf('skillOverrides', to, n); map[from] = { name: n.name, isNotable: !!n.isNotable, stats: (n.stats ?? []).map((s) => cleanStat(s)), zh: z.zh, zhStats: z.s }; }
    if (Object.keys(map).length) classes[c.name] = map;
  }
  writeJson(path.join(DATA, 'tree', 'class-overrides.json'), classes);
  // a second version of an ascendancy that swaps some of its nodes (Abyssal Lich)
  const second = {};
  for (const a of (tree.classes ?? []).flatMap((c) => c.ascendancies ?? [])) {
    const swap = Object.entries(a.overridePairs ?? {}).filter(([, to]) => tree.skillOverrides?.[to]); if (!swap.length) continue;
    const nodes = Object.fromEntries(swap.map(([from, to]) => { const n = tree.skillOverrides[to]; const z = zhOf('skillOverrides', to, n); return [from, { en: n.name, zh: z.zh, s: z.s, kind: n.isNotable ? 'notable' : 'small', asc: a.name }]; }));
    second[a.name] = { base: asc[tree.nodes[swap[0][0]].ascendancyId], nodes };
  }
  writeJson(path.join(DATA, 'tree', 'ascendancy-variants.json'), second);
  return { nodes: Object.keys(out).length, missing: [...new Set(missing)] };
}
