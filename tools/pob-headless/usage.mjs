// What do the players in a folder of PoB codes have in common?
//   node tools/pob-headless/usage.mjs <folder with *.txt codes> [section …] [--top 24] [--json out.json]
// Sections: passives, ascendancy, skills, supports, uniques, jewels, anoints, runes, weapons, mods. Every number is "players out of N".
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { codeToXml } from './pob.mjs';
import { passives } from '../lib/passives.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const un = (s) => String(s ?? '').replace(/&apos;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
const attr = (tag, name) => un(tag.match(new RegExp(`\\b${name}="([^"]*)"`))?.[1]);
const list = (s) => (s || '').split(',').filter(Boolean).map(Number);

/** One PoB file as plain data: tree nodes, weapon-set nodes, items by slot, jewels, skill groups. */
export function readBuild(xml) {
  const specs = xml.match(/<Spec [\s\S]*?<\/Spec>/g) || []; const spec = specs[(+xml.match(/<Tree [^>]*activeSpec="(\d+)"/)?.[1] || 1) - 1] || specs[0] || '';
  const nodes = list(spec.match(/<Spec [^>]*\bnodes="([^"]*)"/)?.[1]); const set = (n) => list(spec.match(new RegExp(`<WeaponSet${n} [^>]*nodes="([^"]*)"`))?.[1]);
  const items = new Map(); for (const m of xml.matchAll(/<Item [^>]*\bid="(\d+)"[^>]*>([\s\S]*?)<\/Item>/g)) { const lines = un(m[2]).split('\n').map((l) => l.trim()).filter((l) => l && !/^<ModRange/.test(l)); const rarity = lines[0]?.replace('Rarity: ', ''); items.set(+m[1], { rarity, name: lines[1], base: /UNIQUE|RARE|RELIC/.test(rarity) ? lines[2] : lines[1], lines }); }
  const sets = xml.match(/<ItemSet [\s\S]*?<\/ItemSet>/g) || []; const active = xml.match(/<Items [^>]*activeItemSet="(\d+)"/)?.[1]; const iset = sets.find((s) => s.match(/<ItemSet [^>]*\bid="(\d+)"/)?.[1] === active) || sets[0] || '';
  const slots = {}; for (const m of iset.matchAll(/<Slot [^>]*>/g)) { const it = items.get(+attr(m[0], 'itemId')); if (it) slots[attr(m[0], 'name')] = it; }
  const jewels = []; for (const m of spec.matchAll(/<Socket [^>]*>/g)) { const it = items.get(+attr(m[0], 'itemId')); if (it) jewels.push({ ...it, node: +attr(m[0], 'nodeId') }); }
  const ssets = xml.match(/<SkillSet [\s\S]*?<\/SkillSet>/g) || []; const aset = xml.match(/<Skills [^>]*activeSkillSet="(\d+)"/)?.[1]; const sset = ssets.find((s) => s.match(/<SkillSet [^>]*\bid="(\d+)"/)?.[1] === aset) || ssets[0] || xml;
  const groups = [...sset.matchAll(/<Skill ([^>]*)>([\s\S]*?)<\/Skill>/g)].map((m) => ({ source: attr(m[1], 'source'), gems: [...m[2].matchAll(/<Gem [^>]*>/g)].map((g) => ({ name: attr(g[0], 'nameSpec'), level: +attr(g[0], 'level'), quality: +attr(g[0], 'quality') || 0, support: /Support/.test(attr(g[0], 'gemId')) || /^Support/.test(attr(g[0], 'skillId')) })) })).filter((g) => g.gems.length);
  const b = xml.match(/<Build [^>]*>/)?.[0] || ''; return { level: +attr(b, 'level'), cls: attr(b, 'className'), asc: attr(b, 'ascendClassName'), nodes, set1: set(1), set2: set(2), slots, jewels, groups };
}

export function loadFolder(dir) {
  return fs.readdirSync(dir).filter((f) => f.endsWith('.txt')).sort().map((f) => { const meta = path.join(dir, f.replace('.txt', '.json')); return { file: f, meta: fs.existsSync(meta) ? JSON.parse(fs.readFileSync(meta, 'utf8')) : {}, ...readBuild(codeToXml(fs.readFileSync(path.join(dir, f), 'utf8').trim())) }; });
}

/** Counts per section: { passives: Map(name -> count), … }. */
export function usage(builds) {
  const zh = passives(); const out = {}; const add = (sec, key, n) => { ((out[sec] ??= new Map()).get(key) || out[sec].set(key, new Set()).get(key)).add(n); };
  builds.forEach((b, i) => {
    for (const id of new Set([...b.nodes, ...b.set1, ...b.set2])) { const n = zh[id]; if (n?.kind !== 'notable' && n?.kind !== 'keystone') continue; const both = b.nodes.includes(id) ? '' : b.set1.includes(id) && b.set2.includes(id) ? ' [兩套]' : b.set1.includes(id) ? ' [I]' : ' [II]'; add(n.asc ? 'ascendancy' : 'passives', `${n.en} | ${n.zh}`, i); if (both) add('weapon set nodes', `${n.en}${both}`, i); }
    for (const g of b.groups) { const act = g.gems.filter((x) => !x.support); const main = act[0]?.name; if (!main) continue; for (const a of act) add('skills', a.name, i); for (const s of g.gems.filter((x) => x.support)) add(`supports: ${main}`, s.name, i); if (act.length > 1) add(`socketed in ${main}`, act.slice(1).map((x) => x.name).join(' + '), i); }
    for (const [slot, it] of Object.entries(b.slots)) {
      const s = slot.replace(/ \d( Swap)?$/, '').replace(' Swap', ''); if (/UNIQUE|RELIC/.test(it.rarity)) add('uniques', `${s}: ${it.name}`, i); else if (!/Flask|Charm/.test(slot)) add('bases', `${s}: ${it.base}`, i);
      for (const l of it.lines) { if (l.startsWith('Rune: ')) add('runes', `${s}: ${l.slice(6)}`, i); const a = l.match(/Allocates (.+)$/); if (a) add('anoints', a[1].replace(/\{[^}]*\}/g, ''), i); }
      if (it.rarity === 'RARE') for (const l of it.lines.slice(3)) if (/%|\+|\d/.test(l) && !/^(Rune|Item Level|Quality|Sockets|LevelReq|Implicits|Unique ID|Armour|Evasion|Energy Shield|Crafted|Prefix|Suffix|Radius|Limited|Variant|Selected|Runic|Spirit:|Ward)/.test(l)) add(`mods: ${s}`, l.replace(/\{[^}]*\}/g, '').replace(/[\d.]+/g, '#'), i);
    }
    for (const j of b.jewels) { add('jewels', /UNIQUE|RELIC/.test(j.rarity) ? j.name : `Rare ${j.base}`, i); if (j.rarity === 'RARE') for (const l of j.lines.slice(3)) if (/^\{|%|\d/.test(l) && /[a-z]{4}/.test(l) && !/^(Item Level|LevelReq|Implicits|Unique ID|Radius|Limited|Prefix|Suffix|Crafted|Selected|Rune)/.test(l)) add('mods: Jewel', l.replace(/\{[^}]*\}/g, '').replace(/[\d.]+/g, '#'), i); }
  });
  return out;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
  const args = process.argv.slice(2); const opt = (k, d) => { const i = args.indexOf(k); return i < 0 ? d : args.splice(i, 2)[1]; }; const top = +opt('--top', 24); const json = opt('--json', null); const [dir, ...want] = args;
  if (!dir) { console.log('usage: node tools/pob-headless/usage.mjs <folder> [section …] [--top n] [--json out]'); process.exit(1); }
  const builds = loadFolder(dir); const u = usage(builds); console.log(`${builds.length} builds: ${builds.map((b) => `${b.asc} ${b.level}${b.meta.dps ? ` ${b.meta.dps}` : ''}`).join(', ')}`);
  for (const [sec, m] of Object.entries(u).sort(([a], [b]) => a.localeCompare(b))) { if (want.length && !want.some((w) => sec.includes(w))) continue; console.log(`\n## ${sec}`); for (const [k, s] of [...m].sort((a, b) => b[1].size - a[1].size).slice(0, top)) console.log(`${String(s.size).padStart(3)}  ${k}`); }
  if (json) fs.writeFileSync(json, JSON.stringify({ n: builds.length, sections: Object.fromEntries(Object.entries(u).map(([k, m]) => [k, [...m].map(([a, s]) => [a, s.size]).sort((a, b) => b[1] - a[1])])) }, null, 1));
}
