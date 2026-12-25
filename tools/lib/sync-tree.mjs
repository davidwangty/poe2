// Sync the official passive skill tree export (grindinggear/poe2-skilltree-export)
// and store a slim, searchable version: classes, ascendancies, keystones, notables.
import path from 'node:path';
import { DATA, http, writeJson } from './core.mjs';

const URL_TREE = 'https://raw.githubusercontent.com/grindinggear/poe2-skilltree-export/main/data.json';
const clean = (s) => String(s).replace(/\[([^|\]]+)\|([^\]]+)\]/g, '$2').replace(/\[([^\]]+)\]/g, '$1');

export async function syncTree() {
  console.log('  GET ' + URL_TREE);
  const tree = await http(URL_TREE, { cacheTtlMs: 12 * 3600e3 });
  const ascName = {};
  const classes = tree.classes.map((c) => {
    const asc = (c.ascendancies ?? []).filter((a) => a.name).map((a) => { ascName[a.id] = a.name; return { id: a.id, name: a.name }; });
    return { name: c.name, str: c.base_str, dex: c.base_dex, int: c.base_int, ascendancies: asc };
  });
  const nodes = Object.entries(tree.nodes).map(([k, n]) => ({ key: k, ...n }));
  // 191+ nodes stay closed until other nodes are taken (all of them): 197 belong to the Oracle (The Unseen Path), the rest sit behind notables. PoB loads them without a check.
  const needs = (n) => (n.unlockConstraint?.nodes ?? []).map((id) => { const t = tree.nodes[id]; return t ? t.name + (t.ascendancyId ? ` (${ascName[t.ascendancyId] ?? t.ascendancyId})` : '') : String(id); });
  const slim = (n) => ({ id: n.key, name: n.name, stats: (n.stats ?? []).map(clean), ...(n.unlockConstraint ? { needs: needs(n) } : {}), ...(n.ascendancyId ? { ascendancy: ascName[n.ascendancyId] ?? n.ascendancyId } : {}) });
  const keystones = nodes.filter((n) => n.isKeystone).map(slim);
  const notables = nodes.filter((n) => n.isNotable && !n.ascendancyId).map(slim);
  const ascNodes = nodes.filter((n) => n.ascendancyId && (n.isNotable || n.isKeystone)).map(slim);
  writeJson(path.join(DATA, 'tree', 'classes.json'), classes);
  writeJson(path.join(DATA, 'tree', 'keystones.json'), keystones);
  writeJson(path.join(DATA, 'tree', 'notables.json'), notables);
  writeJson(path.join(DATA, 'tree', 'ascendancy-nodes.json'), ascNodes);
  // Ascendancy trees: which small node leads to which big one (tools/lib/gen-classes.mjs)
  const ascGraph = {};
  for (const n of nodes.filter((x) => x.ascendancyId)) {
    const a = (ascGraph[ascName[n.ascendancyId] ?? n.ascendancyId] ??= { start: null, nodes: {} }); if (n.isAscendancyStart) a.start = n.key;
    a.nodes[n.key] = { n: n.name, k: n.isAscendancyStart ? 'start' : n.isMultipleChoiceOption ? 'option' : n.isNotable || n.isKeystone ? 'notable' : 'small', x: Math.round(n.x), y: Math.round(n.y), e: [...new Set([...(n.out ?? []), ...(n.in ?? [])])].filter((id) => tree.nodes[id]?.ascendancyId === n.ascendancyId), ...(n.isFree ? { free: true } : {}), ...(n.unlockConstraint?.nodes ? { needs: n.unlockConstraint.nodes.map(String) } : {}), ...(n.variantEffects ? { v: n.variantEffects.map((v) => String(v.effect)) } : {}) };
  }
  writeJson(path.join(DATA, 'tree', 'ascendancy-graph.json'), ascGraph, false);
  // Compact graph for offline SVG passive tree rendering (main tree only, no ascendancy islands)
  // campaign reward nodes (Candlemass' Essence, Uhtred's Boon…) have coordinates but no connections: they are not part of the tree
  const mainNodes = nodes.filter((n) => !n.ascendancyId && typeof n.x === 'number' && typeof n.y === 'number' && (n.out?.length || n.in?.length));
  const mainSet = new Set(mainNodes.map((n) => n.key));
  const graph = {};
  for (const n of mainNodes) {
    const kind = n.isKeystone ? 2 : n.isNotable ? 1 : n.isJewelSocket ? 4 : (/^(MARAUDER|RANGER|DUELIST|WITCH|TEMPLAR|SHADOW|MONK|SIX)$/i.test(n.name || '') ? 3 : 0);
    const nb = [...new Set([...(n.out ?? []), ...(n.in ?? [])])].filter((id) => mainSet.has(id));
    graph[n.key] = { x: Math.round(n.x), y: Math.round(n.y), k: kind, n: n.name || '', e: nb, ...(n.unlockConstraint ? { l: n.unlockConstraint.nodes.map(String) } : {}) };
  }
  // Curved arc centers for edges that follow circular orbits on the passive tree
  const straightSet = new Set();
  const arcs = {};
  for (const n of mainNodes) {
    for (const c of n.connections ?? []) {
      if (!mainSet.has(c.to)) continue;
      const k = n.key < c.to ? `${n.key}|${c.to}` : `${c.to}|${n.key}`;
      if (c.orbit === 0) { straightSet.add(k); continue; }
      if (c.orbit > 0 && typeof c.orbitX === 'number' && typeof c.orbitY === 'number') {
        arcs[k] = [Math.round(c.orbitX), Math.round(c.orbitY)];
      }
    }
  }
  for (const n of mainNodes) {
    if (!n.group || !n.orbit || n.orbit <= 0) continue;
    const g = tree.groups?.[String(n.group)];
    if (!g || typeof g.x !== 'number' || typeof g.y !== 'number') continue;
    for (const to of n.out ?? []) {
      const m = tree.nodes[to];
      if (!m || !mainSet.has(to) || m.group !== n.group || m.orbit !== n.orbit) continue;
      const k = n.key < to ? `${n.key}|${to}` : `${to}|${n.key}`;
      if (!arcs[k] && !straightSet.has(k)) arcs[k] = [Math.round(g.x), Math.round(g.y)];
    }
  }
  writeJson(path.join(DATA, 'tree', 'graph.json'), graph, false);
  // official text of the small passives (notables and keystones have their own files)
  writeJson(path.join(DATA, 'tree', 'small-stats.json'), Object.fromEntries(mainNodes.filter((n) => !n.isNotable && !n.isKeystone && n.stats?.length).map((n) => [n.key, n.stats.map(clean)])), false);
  writeJson(path.join(DATA, 'tree', 'arcs.json'), arcs, false);
  // string ids: the in-game Build Planner names passives by these (tools/lib/export-build-planner.mjs)
  writeJson(path.join(DATA, 'tree', 'string-ids.json'), Object.fromEntries(nodes.filter((n) => n.id && (mainSet.has(n.key) || n.ascendancyId)).map((n) => [n.key, n.id])), false);
  const zh = await (await import('./sync-tree-zh.mjs')).syncTreeZh(tree);
  console.log(`  -> ${zh.nodes} nodes with Chinese text${zh.missing.length ? `; without a full translation: ${zh.missing.length}\n     ` + zh.missing.slice(0, 40).join('\n     ') : ''}`);
  console.log(`  -> ${classes.length} classes, ${keystones.length} keystones, ${notables.length} notables, ${ascNodes.length} ascendancy nodes, ${mainNodes.length} graph nodes, ${Object.keys(arcs).length} curved arcs`);
  return { classes, keystones, notables, ascNodes };
}
