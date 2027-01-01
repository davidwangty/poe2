// In-game Build Planner file (*.build) for every build in build-specs.mjs that has a `planner` entry.
// Format: https://www.pathofexile.com/developer/docs/game (Build Planner, version 1, experimental).
// The game reads *.build files from  Documents/My Games/Path of Exile 2/BuildPlanner
import fs from 'node:fs';
import path from 'node:path';
import { DATA, ROOT, readJson } from './core.mjs';
import { passives as allPassives } from './passives.mjs';
import { SECOND_START } from './weapon-sets.mjs';

const SLOT = {
  'Weapon 1': ['Weapon1', 0], 'Weapon 2': ['Offhand1', 0], 'Weapon 1 Swap': ['Weapon2', 0], 'Weapon 2 Swap': ['Offhand2', 0],
  Helmet: ['Helm1', 0], 'Body Armour': ['BodyArmour1', 0], Gloves: ['Gloves1', 0], Boots: ['Boots1', 0], Belt: ['Belt1', 0],
  Amulet: ['Amulet1', 0], 'Ring 1': ['Ring1', 0], 'Ring 2': ['Ring2', 0], 'Flask 1': ['Flask1', 0], 'Flask 2': ['Flask1', 1], 'Charm 1': ['Flask1', 2],
};
const ATTR = { str: '力量', dex: '敏捷', int: '智慧' };
const WS = { 0: '主樹', 1: '武器組 I', 2: '武器組 II' };
const clean = (s) => String(s).replace(/[{}]/g, ''); // braces are the markup delimiters

/** @returns {string|null} repo-relative path of the written file */
export function exportPlanner(b) {
  const p = b.planner; if (!p) return null;
  const nodes = allPassives(), gems = readJson(path.join(DATA, 'dict/gem-ids.json'));
  const sid = (n) => { const v = nodes[n]?.key; if (!v) throw new Error(`[${b.slug}] passive ${n} has no string id (run: node tools/cli.mjs sync-all)`); return v; };
  const gid = (n) => { const v = gems[n]; if (!v) throw new Error(`[${b.slug}] gem "${n}" has no game id (run: node tools/pob-headless/export-gem-ids.mjs)`); return v; };
  const passives = [], seen = new Set();
  b.targets.forEach((t, i) => {
    if (!t.nodes) throw new Error(`[${b.slug}] the planner needs exact nodes on every target (${t.zhName})`);
    const from = p.levels?.[i + 1] ?? p.levels?.['s' + t.stage] ?? 1;
    for (const id of t.nodes) {
      if (Object.values(SECOND_START).includes(String(id))) continue; // costs no point and has no string id
      const ws = t.ws || 0, key = id + '|' + ws; if (seen.has(key)) continue; seen.add(key);
      const at = b.attrs?.[id]; const last = String(id) === String(t.nodeId);
      const text = `<b>{#${i + 1} ${clean(t.zhName)}} ${WS[ws]}` + (at ? `\n<gold>{屬性選${ATTR[at]}}` : '') + (last && t.zhStats?.length ? '\n' + t.zhStats.filter((x) => !/^武器組/.test(x)).map(clean).join('\n') : '');
      passives.push({ id: sid(id), level_interval: [from, 100], weapon_set: ws, additional_text: text });
    }
  });
  for (const a of p.ascendancyNodes || []) passives.push({ id: sid(a.id), level_interval: [a.from || 1, 100], weapon_set: 0, additional_text: clean(a.text || '') });
  const out = {
    name: p.name, link: p.link, description: p.description, ascendancy: p.ascendancy, passives,
    skills: (p.skills || []).map((s) => ({ id: gid(s.en), level_interval: [s.from || 1, 100], additional_text: clean(s.text || ''), support_skills: (s.supports || []).map((x) => (typeof x === 'string' ? { id: gid(x) } : { id: gid(x.en), additional_text: clean(x.text) })) })),
    inventory_slots: Object.entries(p.slots || {}).map(([k, v]) => { const [id, x] = SLOT[k] || (() => { throw new Error('unknown slot ' + k); })(); return { inventory_id: id, slot_x: x, slot_y: 0, level_interval: [1, 100], ...(v.unique ? { unique_name: v.unique } : {}), additional_text: clean(v.text) }; }),
  };
  const rel = `kb/06-builds/planner/${p.file}`; fs.mkdirSync(path.join(ROOT, path.dirname(rel)), { recursive: true });
  fs.writeFileSync(path.join(ROOT, rel), JSON.stringify(out, null, 1) + '\n');
  return rel;
}
