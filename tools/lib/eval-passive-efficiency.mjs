// Reusable PoE2 1.0 Passive Tree Efficiency Evaluator (Value-per-Point) & Class Override Extractor
// Run: node tools/lib/eval-passive-efficiency.mjs [infiltrator|infernalist|pathfinder|shaman]
import fs from 'node:fs';
import path from 'node:path';
import { DATA, ROOT, readJson } from './core.mjs';

const graph = readJson(path.join(DATA, 'tree', 'graph.json'));
const notables = readJson(path.join(DATA, 'tree', 'notables.json'));
const notMap = new Map(notables.map((x) => [x.name.toLowerCase(), x.stats || []]));
const isMastery = (n) => !n || (n.k === 0 && /Mastery$/i.test(n.n || ''));

// Ensure data/tree/class-overrides.json exists (extracted from official cached GGG 1.0 tree)
const ovOutPath = path.join(DATA, 'tree', 'class-overrides.json');
if (!fs.existsSync(ovOutPath)) {
  const cacheDir = path.join(DATA, '.cache');
  for (const f of fs.readdirSync(cacheDir)) {
    const p = path.join(cacheDir, f);
    if (fs.statSync(p).size < 2_000_000) continue;
    const txt = fs.readFileSync(p, 'utf8');
    if (!txt.includes('"skillOverrides"')) continue;
    const raw = JSON.parse(txt);
    const out = {};
    for (const c of raw.classes || []) {
      const map = {};
      for (const [origId, ovId] of Object.entries(c.overridePairs || {})) {
        const ov = raw.skillOverrides?.[ovId];
        if (ov) {
          map[origId] = {
            name: ov.name,
            isNotable: !!ov.isNotable,
            stats: (ov.stats || []).map((s) => s.replace(/\[([^|\]]+)\|([^\]]+)\]/g, '$2').replace(/[\[\]]/g, '')),
          };
        }
      }
      if (Object.keys(map).length) out[c.name] = map;
    }
    fs.writeFileSync(ovOutPath, JSON.stringify(out, null, 2));
    console.log('Generated data/tree/class-overrides.json for:', Object.keys(out).join(', '));
    break;
  }
}
const classOverrides = fs.existsSync(ovOutPath) ? readJson(ovOutPath) : {};

const SCORERS = {
  infiltrator: {
    className: 'Shadow',
    score(stats) {
      let pts = 0;
      for (const s of stats) {
        const m = s.match(/(\d+(?:\.\d+)?)/);
        const v = m ? Number(m[1]) : 1;
        if (/Level of all Trap/i.test(s)) pts += v * 16;
        else if (/Trap Limit/i.test(s)) pts += v * 8;
        else if (/Cooldown Use/i.test(s)) pts += v * 14;
        else if (/Cooldown Recovery/i.test(s)) pts += v * 0.6;
        else if (/Rearm/i.test(s)) pts += v * 0.7;
        else if (/Skill Speed/i.test(s)) pts += v * 1.1;
        else if (/Movement Speed/i.test(s)) pts += v * 1.4;
        else if (/Trap.*Damage|Hazard.*Damage|increased Damage/i.test(s) && !/Minion|Totem|Melee|Bow|Spell|Crossbow|Wand/i.test(s)) pts += v * 0.35;
        else if (/Impale/i.test(s)) pts += v * 0.6;
        else if (/Freeze|Immobilis|Intimidate/i.test(s)) pts += v * 0.35;
        else if (/Evasion|Energy Shield/i.test(s) && !/Minion/i.test(s)) pts += v * 0.22;
        else if (/Mana Regeneration|Recover.*Mana/i.test(s)) pts += v * 0.2;
      }
      return pts;
    },
  },
  infernalist: {
    className: 'Witch',
    score(stats) {
      let pts = 0;
      for (const s of stats) {
        const m = s.match(/(\d+(?:\.\d+)?)/);
        const v = m ? Number(m[1]) : 1;
        if (/Minions?.*Reservation/i.test(s)) pts += v * 1.2;
        else if (/Minions?.*Damage/i.test(s)) pts += v * 0.55;
        else if (/Minions?.*Attack|Minions?.*Cast|Minions?.*Speed/i.test(s)) pts += v * 1.0;
        else if (/Minions?.*Area|Minions?.*Cooldown/i.test(s)) pts += v * 0.45;
        else if (/Minions?.*Life|Minions?.*Resistance|Minions?.*Revive/i.test(s)) pts += v * 0.35;
        else if (/Energy Shield/i.test(s)) pts += v * 0.25;
        else if (/Spirit/i.test(s)) pts += v * 1.5;
      }
      return pts;
    },
  },
};

const targetSlug = process.argv[2] || 'infiltrator';
const cfg = SCORERS[targetSlug] || SCORERS.infiltrator;
const ovMap = classOverrides[cfg.className] || {};
const code = fs.readFileSync(path.join(ROOT, `kb/06-builds/assets/${targetSlug}-tree-data.js`), 'utf8');
const data = JSON.parse(code.slice(code.indexOf('{'), code.lastIndexOf('}') + 1));
const alloc = new Set(data.allocNodes.map((n) => n.id));

// Multi-source BFS from allocated tree (max 4 pts away)
const dist = new Map();
const q = [];
for (const id of alloc) { dist.set(id, 0); q.push(id); }
let head = 0;
while (head < q.length) {
  const u = q[head++];
  const d = dist.get(u);
  if (d >= 4) continue;
  for (const v of graph[u]?.e || []) {
    if (dist.has(v) || isMastery(graph[v])) continue;
    dist.set(v, d + 1);
    q.push(v);
  }
}

const cands = [];
for (const [id, d] of dist) {
  if (d === 0) continue;
  const n = graph[id];
  const ov = ovMap[id];
  const isNot = ov ? ov.isNotable : n.k === 1;
  if (!isNot) continue;
  const name = ov ? ov.name : n.n;
  const stats = ov ? ov.stats : (notMap.get((n.n || '').toLowerCase()) || []);
  const sc = cfg.score(stats);
  if (sc >= 8) cands.push({ id, name, d, sc: +sc.toFixed(1), perPt: +(sc / d).toFixed(2), stats });
}
cands.sort((a, b) => b.perPt - a.perPt);

console.log(`\n=== [${targetSlug}] (${cfg.className}) Top 12 Skipped High-Efficiency Nearby Notables (<=4 pts away) ===`);
for (const c of cands.slice(0, 12)) {
  console.log(`  [${c.perPt}/pt | +${c.d}pt | score ${c.sc}] ${c.id} ${c.name} :: ${c.stats.join(' | ')}`);
}
