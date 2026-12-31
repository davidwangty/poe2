// Sync the official passive skill tree export (grindinggear/poe2-skilltree-export)
// -> data/tree/passives.json (every node, shape: passives.mjs), classes.json, arcs.json.
import path from 'node:path';
import { DATA, http, writeJson } from './core.mjs';
import { statLines } from './sync-tree-zh.mjs';

const URL_TREE = 'https://raw.githubusercontent.com/grindinggear/poe2-skilltree-export/main/data.json';

export async function syncTree() {
  console.log('  GET ' + URL_TREE);
  const tree = await http(URL_TREE, { cacheTtlMs: 12 * 3600e3 });
  const ascName = {};
  const classes = tree.classes.map((c) => {
    const asc = (c.ascendancies ?? []).filter((a) => a.name).map((a) => { ascName[a.id] = a.name; return { id: a.id, name: a.name }; });
    return { name: c.name, str: c.base_str, dex: c.base_dex, int: c.base_int, ascendancies: asc };
  });
  const nodes = Object.entries(tree.nodes).map(([k, n]) => ({ key: k, ...n }));
  writeJson(path.join(DATA, 'tree', 'classes.json'), classes);
  // campaign reward nodes (Candlemass' Essence, Uhtred's Boon…) have coordinates but no connections: they are not part of the tree
  const mainNodes = nodes.filter((n) => !n.ascendancyId && typeof n.x === 'number' && typeof n.y === 'number' && (n.out?.length || n.in?.length));
  const mainSet = new Set(mainNodes.map((n) => n.key));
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
  writeJson(path.join(DATA, 'tree', 'arcs.json'), arcs, false);

  const zh = await (await import('./sync-tree-zh.mjs')).chineseNodes(tree); const passives = {};
  const kindOf = (n) => (n.isKeystone ? 'keystone' : n.isNotable ? 'notable' : n.isJewelSocket ? 'socket' : /^(MARAUDER|RANGER|DUELIST|WITCH|TEMPLAR|SHADOW|MONK|SIX)$/i.test(n.name || '') ? 'start' : (/Mastery$/i.test(n.name || '') || /^mastery_/.test(n.id || '')) && !n.stats?.length ? 'mastery' : 'small');
  for (const n of nodes) {
    const onTree = mainSet.has(n.key), t = zh.nodes[n.key]; if (!onTree && !n.ascendancyId && !t) continue;
    const links = [...new Set([...(n.out ?? []), ...(n.in ?? [])])].filter((id) => (onTree ? mainSet.has(id) : n.ascendancyId && tree.nodes[id]?.ascendancyId === n.ascendancyId));
    const swaps = Object.entries(zh.versions).filter(([, v]) => v[n.key]).map(([who, v]) => [who, v[n.key]]);
    // 191+ nodes stay closed until other nodes are taken (all of them): 197 belong to the Oracle (The Unseen Path), the rest sit behind notables. PoB loads them without a check.
    passives[n.key] = { en: n.name || '', zh: t?.zh ?? (n.name === '[Jewel] Socket' ? '珠寶插槽' : null), kind: kindOf(n), lines: t?.lines ?? [], linesEn: statLines(n.stats), ...(onTree || n.ascendancyId ? { x: Math.round(n.x), y: Math.round(n.y), links } : {}), ...(n.ascendancyId ? { asc: ascName[n.ascendancyId] ?? n.ascendancyId } : {}),
      ...(n.isAscendancyStart ? { first: true } : {}), ...(n.isFree ? { free: true } : {}), ...(n.isMultipleChoiceOption ? { option: true } : {}), ...(n.unlockConstraint?.nodes ? { needs: n.unlockConstraint.nodes.map(String) } : {}), ...(t?.choices ? { choices: t.choices } : {}), ...(n.variantEffects ? { choiceIds: n.variantEffects.map((v) => String(v.effect)) } : {}),
      ...(n.recipe?.length ? { recipe: n.recipe.map((r) => r.replace(/([a-z])([A-Z])/g, '$1 $2')) } : {}), ...(n.id && (onTree || n.ascendancyId) ? { key: n.id } : {}), ...(swaps.length ? { as: Object.fromEntries(swaps) } : {}) };
  }
  writeJson(path.join(DATA, 'tree', 'passives.json'), passives, false);
  const count = (k) => Object.values(passives).filter(k).length;
  console.log(`  -> ${Object.keys(passives).length} passives (${count((n) => n.kind === 'keystone')} keystones, ${count((n) => n.kind === 'notable')} notables, ${count((n) => n.asc)} on ascendancies)${zh.missing.length ? `; without a full translation: ${zh.missing.length}\n     ${zh.missing.join('\n     ')}` : ''}`);
}
