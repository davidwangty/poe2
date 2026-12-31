// Every passive node of the game in one shape: data/tree/passives.json, written by sync-tree.mjs.
//   id → { en, zh, kind, lines, linesEn, … }
//   kind      small | notable | keystone | socket | start | mastery (a mastery cannot be allocated)
//   lines     official Chinese effect lines; linesEn the English ones
//   links     ids of the connected nodes (absent: a campaign reward that is not on the tree); x, y the position
//   asc       ascendancy; there also: first (its start), free (costs no point), option (one choice of the node next to it)
//   needs     ids that must be allocated first (all of them); on an ascendancy it can be the effect id of a choice
//   choices   effect lines per choice; choiceIds their effect ids
//   recipe    emotions of the amulet anoint; key the name in the Build Planner of the game
//   as        the version another class or ascendancy gets: { Shadow: { en, zh, kind, lines, linesEn } }
import fs from 'node:fs';
import path from 'node:path';
import { ROOT } from './core.mjs';

const FILE = 'data/tree/passives.json';
const cache = new Map();
export function passives(root = ROOT) {
  if (!cache.has(root)) cache.set(root, JSON.parse(fs.readFileSync(path.join(root, FILE), 'utf8')));
  return cache.get(root);
}

/** All nodes as this class (or second version of an ascendancy, such as "Abyssal Lich") sees them. */
export function passivesFor(who, root = ROOT) {
  return Object.fromEntries(Object.entries(passives(root)).map(([id, n]) => [id, n.as?.[who] ? { ...n, ...n.as[who] } : n]));
}

/** Only the nodes that class gets instead of the shared ones: id → its version. */
export const versionsOf = (who, root = ROOT) => Object.fromEntries(Object.entries(passives(root)).filter(([, n]) => n.as?.[who]).map(([id, n]) => [id, n.as[who]]));

const CODE = { small: 0, notable: 1, keystone: 2, start: 3, socket: 4, mastery: 5 };
/** The shared tree for route search and drawing, without ascendancies: id → { x, y, k: kind code, n: English name, e: links, l: needs }. */
export const treeGraph = (root = ROOT) => Object.fromEntries(Object.entries(passives(root)).filter(([, n]) => n.links && !n.asc).map(([id, n]) => [id, { x: n.x, y: n.y, k: CODE[n.kind], n: n.en, e: n.links, ...(n.needs ? { l: n.needs } : {}) }]));
