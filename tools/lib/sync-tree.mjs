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
  const slim = (n) => ({ id: n.key, name: n.name, stats: (n.stats ?? []).map(clean), ...(n.ascendancyId ? { ascendancy: ascName[n.ascendancyId] ?? n.ascendancyId } : {}) });
  const keystones = nodes.filter((n) => n.isKeystone).map(slim);
  const notables = nodes.filter((n) => n.isNotable && !n.ascendancyId).map(slim);
  const ascNodes = nodes.filter((n) => n.ascendancyId && (n.isNotable || n.isKeystone)).map(slim);
  writeJson(path.join(DATA, 'tree', 'classes.json'), classes);
  writeJson(path.join(DATA, 'tree', 'keystones.json'), keystones);
  writeJson(path.join(DATA, 'tree', 'notables.json'), notables);
  writeJson(path.join(DATA, 'tree', 'ascendancy-nodes.json'), ascNodes);
  console.log(`  -> ${classes.length} classes, ${keystones.length} keystones, ${notables.length} notables, ${ascNodes.length} ascendancy nodes`);
  return { classes, keystones, notables, ascNodes };
}
