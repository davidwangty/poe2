// Tree picture of the level 78 page: the points that stay, the one to take now, then the later ones in the order of the page (LATER in inf78.mjs, without the last point).
//   node calc/infernalist/inf78-tree.mjs     (from the project folder)
import fs from 'node:fs'; import { treeGraph, passives, versionsOf } from '../../tools/lib/passives.mjs'; import { renderTreeSvg, findStartId } from '../../tools/lib/render-tree.mjs';
const src = fs.readFileSync('calc/infernalist/inf78.mjs', 'utf8'), later = src.match(/LATER = '([\d ]+)'/)[1].split(' ').slice(0, 12).map(Number), now = [64653];
const g = treeGraph(), zh = passives(), ov = versionsOf('Witch'), nm = (i) => ov[i]?.zh ?? zh[i]?.zh ?? g[i].n, left = new Set(JSON.parse(fs.readFileSync('calc/infernalist/inf78-base.json', 'utf8')).nodes.map(Number).filter((n) => g[n])), seen = new Set([+findStartId(g, 'Witch')]), targets = [], kept = [];
const put = (nodes, label, stage) => targets.push({ nodeId: String(nodes.at(-1)), name: g[nodes.at(-1)].n, label, stage, nodes });
for (let go = true; go;) { go = false; for (const n of left) if (g[n].e.some((m) => seen.has(+m))) { kept.push(n); seen.add(n); left.delete(n); go = true; } }
if (left.size) console.log(`not drawn (ascendancy or not connected): ${[...left].map((n) => `${n} ${g[n].n}`).join(', ')}`);
put(kept, `本來就有的 ${kept.length} 點`, 1); put(now, `${nm(now[0])}（現在就點）`, 2);
let part = []; for (const n of later) { part.push(n); if (g[n].k > 0 || n === later.at(-1) || n === 7960) { put(part, nm(n), 3); part = []; } }
const r = renderTreeSvg({ className: 'Witch', targets, outFile: 'kb/09-characters/assets/infernalist-78-minions-1.0-tree.svg', title: '獄火師：現在的天賦，加上 79 到 90 級要點的', stageNames: { 1: '保留', 2: '現在就點', 3: '79 到 90 級' } }); console.log(`${kept.length} kept, ${later.length} later, ${r.points} points, ${r.targets} groups`);
