// Tree picture of the level 81 page: the points that stay, then the new ones in the order of the page. Reads the route of the guide (sh-order-fin.json), holds no route of its own.
//   node calc/shaman/up81-tree.mjs     (from the project folder)
import fs from 'node:fs'; import { treeGraph, passives, versionsOf } from '../../tools/lib/passives.mjs'; import { renderTreeSvg, findStartId } from '../../tools/lib/render-tree.mjs';
const g = treeGraph(), zh = passives(), ov = versionsOf('Druid'), nm = (i) => ov[i]?.zh ?? zh[i]?.zh ?? g[i].n, seq = JSON.parse(fs.readFileSync('calc/shaman/sh-order-fin.json', 'utf8')).seq.slice(0, 104), has = new Set(JSON.parse(fs.readFileSync('calc/shaman/up81-base.json', 'utf8')).nodes);
const left = new Set(seq.filter((n) => has.has(n))), add = seq.filter((n) => !has.has(n)), seen = new Set([+findStartId(g, 'Druid')]), targets = [];
const put = (nodes, label, stage) => targets.push({ nodeId: String(nodes.at(-1)), name: g[nodes.at(-1)].n, label, stage, nodes });
// kept points that touch what is drawn so far; a second part of them joins only through new points
const keep = () => { const k = []; for (let go = true; go;) { go = false; for (const n of left) if (g[n].e.some((m) => seen.has(+m))) { k.push(n); seen.add(n); left.delete(n); go = true; } } if (k.length) put(k, `本來就有的 ${k.length} 點`, 1); };
keep(); let part = []; for (const n of add) { part.push(n); seen.add(n); if (g[n].k > 0 || n === add.at(-1) || [...left].some((k) => g[k].e.some((m) => seen.has(+m)))) { put(part, nm(n), 2); part = []; keep(); } }
if (left.size) throw new Error(`kept points that do not connect: ${[...left]}`);
const r = renderTreeSvg({ className: 'Druid', targets, outFile: 'kb/09-characters/assets/shaman-81-minions-1.0-tree.svg', title: '薩滿 81 級：改完的天賦（104 點）', stageNames: { 1: '保留', 2: '這次要點的' } }); console.log(`${seq.length - add.length} kept, ${add.length} new, ${r.points} points, ${r.targets} groups`);
