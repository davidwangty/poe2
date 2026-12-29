// What a loot filter shows. node tools/dev/filter-sim.mjs <a.filter> [b.filter …]  — compares filters on the same T15 drops.
import fs from 'node:fs'; import path from 'node:path';
const ROOT = path.resolve(import.meta.dirname, '../..');
const words = (s) => [...s.matchAll(/"([^"]*)"|(\S+)/g)].map((m) => m[1] ?? m[2]);
const RAR = ['Normal', 'Magic', 'Rare', 'Unique'];
const STYLE = /^(Set|Play|Minimap|Disable|Enable|Custom)/;
/** Filter text → blocks { show, cont, conds, head }. */
export function parse(text) {
  const out = []; let b = null;
  for (const raw of text.split(/\r?\n/)) {
    const line = raw.replace(/^\s+/, ''); if (!line || line.startsWith('#')) continue;
    const m = line.match(/^(Show|Hide)\b\s*(.*)$/); if (m) { b = { show: m[1] === 'Show', cont: false, conds: [], head: m[2] }; out.push(b); continue; }
    if (!b) continue; if (/^Continue/.test(line)) { b.cont = true; continue; } if (STYLE.test(line)) continue;
    const c = line.replace(/\s+#.*$/, '').match(/^(\w+)\s*(==|!=|>=|<=|=|>|<|!)?\s*(.*)$/); b.conds.push({ key: c[1], op: c[2] || '', vals: words(c[3]) });
  }
  return out;
}
const cmp = (a, op, b) => op === '>=' ? a >= b : op === '<=' ? a <= b : op === '>' ? a > b : op === '<' ? a < b : a === b;
const unknown = new Set();
function hit(c, it) {
  if (c.key === 'Class' || c.key === 'BaseType') { const v = it[c.key] || ''; const ok = c.vals.some((x) => c.op === '==' ? v === x : v.toLowerCase().includes(x.toLowerCase())); return /!/.test(c.op) ? !ok : ok; }
  if (c.key === 'Rarity') { const r = RAR.indexOf(it.Rarity); return /[<>]/.test(c.op) ? cmp(r, c.op, RAR.indexOf(c.vals[0])) : c.vals.includes(it.Rarity); }
  if (/^(True|False)$/i.test(c.vals[0] || '')) return !!it[c.key] === /true/i.test(c.vals[0]);
  if (c.key === 'HasExplicitMod') { const n = /^\d+$/.test(c.vals[0]) ? +c.vals[0] : 1; const v = /^\d+$/.test(c.vals[0]) ? c.vals.slice(1) : c.vals; return (it.mods ?? []).filter((m) => v.some((x) => m.includes(x))).length >= n; }
  if (!Number.isNaN(+c.vals[0])) { if (it[c.key] === undefined) return false; return c.op && c.op !== '==' && c.op !== '=' ? cmp(it[c.key], c.op, +c.vals[0]) : c.vals.map(Number).includes(it[c.key]); }
  unknown.add(c.key); return false;
}
/** First matching block without Continue decides; an item no block matches is shown by the game. */
export const shown = (blocks, it) => { let last = true; for (const b of blocks) if (b.conds.every((c) => hit(c, it))) { last = b.show; if (!b.cont) return b.show; } return last; };

/** The first matching block itself; null = no block matches. */
export const firstMatch = (blocks, it) => blocks.find((b) => !b.cont && b.conds.every((c) => hit(c, it))) ?? null;

/** Every gear base of PoB with its class, size and defences. */
export function bases() {
  const dir = path.join(ROOT, 'data/.cache/pob-headless/repo/src/Data/Bases'); const out = []; const SIZE = { 'Body Armours': [2, 3], Boots: [2, 2], Gloves: [2, 2], Helmets: [2, 2], Belts: [2, 1], Rings: [1, 1], Amulets: [1, 1], Quivers: [2, 3] };
  const CLASS = { Gloves: 'Gloves', Boots: 'Boots', Helmet: 'Helmets', 'Body Armour': 'Body Armours', Ring: 'Rings', Amulet: 'Amulets', Belt: 'Belts', Quiver: 'Quivers', Bow: 'Bows', Crossbow: 'Crossbows', Spear: 'Spears', Dagger: 'Daggers', Wand: 'Wands', Staff: 'Staves', Sceptre: 'Sceptres', Talisman: 'Talismans', Focus: 'Foci', 'One Hand Mace': 'One Hand Maces', 'Two Hand Mace': 'Two Hand Maces', 'One Hand Sword': 'One Hand Swords', 'Two Hand Sword': 'Two Hand Swords' };
  for (const f of fs.readdirSync(dir)) for (const blk of fs.readFileSync(path.join(dir, f), 'utf8').split(/^itemBases\[/m).slice(1)) {
    const g = (re) => blk.match(re)?.[1]; const name = g(/name = "([^"]+)"/); const Class = CLASS[g(/\btype = "([^"]+)"/)]; if (!name || !Class || /hidden = true/.test(blk)) continue;
    const n = (k) => +(blk.match(new RegExp(`\\b${k} = (\\d+)`))?.[1] || 0); const [Width, Height] = SIZE[Class] || [2, 3];
    out.push({ BaseType: name, Class, level: n('level'), BaseArmour: n('Armour'), BaseEvasion: n('Evasion'), BaseEnergyShield: n('EnergyShield'), Width, Height });
  }
  return [...new Map(out.map((b) => [b.BaseType, b])).values()];
}
const T15 = { AreaLevel: 79, StackSize: 1, Quality: 0, Sockets: 0, Corrupted: false, Mirrored: false, Identified: false };
/** Economy items as drops, with their price in exalted orbs. */
export function stackables() {
  const e = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/economy/conquerors-of-wraeclast/latest.json'), 'utf8')); const ex = e.rates.exalted; const out = [];
  const CL = { Currency: 'Stackable Currency', Essences: 'Stackable Currency', Expedition: 'Stackable Currency', Breach: 'Stackable Currency', Delirium: 'Stackable Currency', Abyss: 'Stackable Currency', Verisium: 'Stackable Currency', Forgemarks: 'Stackable Currency', Ritual: 'Omen', Runes: 'Augment', SoulCores: 'Augment', Idols: 'Augment', LineageSupportGems: 'Support Gems' };
  for (const [type, Class] of Object.entries(CL)) for (const x of e.types[type] || []) out.push({ ...T15, type, zh: x.zh, BaseType: x.en, Class, Rarity: 'Normal', ex: x.value * ex });
  return out;
}
if (path.resolve(process.argv[1] || '') === path.resolve(import.meta.filename)) {
  const F = process.argv.slice(2).map((f) => ({ name: path.basename(f, '.filter').slice(0, 14), b: parse(fs.readFileSync(f, 'utf8')) })); const row = (l, v) => console.log(l.padEnd(34), v.map((x) => String(x).padStart(12)).join(''));
  row('T15 drops shown', F.map((f) => f.name)); const all = bases().filter((b) => b.level >= 60 || /Rings|Amulets|Belts/.test(b.Class));
  const pct = (list) => F.map((f) => `${Math.round(100 * list.filter((i) => shown(f.b, i)).length / (list.length || 1))}%`);
  for (const [l, re] of [['body', /^Body/], ['gloves/boots/helmet', /^(Gloves|Boots|Helmets)/], ['weapon/offhand', /Bows|Spears|Daggers|Wands|Staves|Sceptres|Talismans|Foci|Maces|Swords/], ['belt', /Belts/], ['ring', /Rings/], ['amulet', /Amulets/]]) for (const t of [1, 2, 3, 4, 5]) row(`rare ${l} mod tier ${t}`, pct(all.filter((b) => re.test(b.Class)).map((b) => ({ ...T15, ...b, Rarity: 'Rare', ItemLevel: 81, UnidentifiedItemTier: t }))));
  for (const r of ['Magic', 'Normal']) row(`${r} gear`, pct(all.map((b) => ({ ...T15, ...b, Rarity: r, ItemLevel: 80, UnidentifiedItemTier: 1 }))));
  for (const t of [1, 5, 10, 13, 14, 15]) row(`waystone T${t}`, F.map((f) => ['Normal', 'Magic', 'Rare'].map((r) => shown(f.b, { ...T15, Class: 'Waystones', BaseType: `Waystone (Tier ${t})`, WaystoneTier: t, Rarity: r, ItemLevel: 79 }) ? r[0] : '-').join('')));
  const st = stackables(); for (const [l, a, b] of [['< 0.2 ex', 0, 0.2], ['0.2–1 ex', 0.2, 1], ['1–5 ex', 1, 5], ['5–20 ex', 5, 20], ['20+ ex', 20, 1e9]]) row(`stackable ${l}`, F.map((f) => { const x = st.filter((i) => i.ex >= a && i.ex < b); return `${x.filter((i) => shown(f.b, i)).length}/${x.length}`; }));
  if (unknown.size) console.log('ignored conditions:', [...unknown].join(', '));
}
