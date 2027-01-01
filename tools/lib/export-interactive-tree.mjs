// Export pure Traditional Chinese interactive passive tree JS data for every build in build-specs.mjs
// Run: node tools/lib/export-interactive-tree.mjs [slug]   (prefer: node tools/cli.mjs regen-trees [slug])
// using real GGG 1.0 coordinates and curved arcs.
import fs from 'node:fs';
import path from 'node:path';
import { DATA, ROOT, readJson, writeText } from './core.mjs';
import { passivesFor, treeGraph, versionsOf } from './passives.mjs';
import { BUILDS } from './build-specs.mjs';
import { isUnallocatableMastery, routeTargets } from './tree-route.mjs';

const onlySlug = process.argv[2];

const graph = treeGraph(), classes = readJson(path.join(DATA, 'tree', 'classes.json'));
const arcs = fs.existsSync(path.join(DATA, 'tree', 'arcs.json')) ? readJson(path.join(DATA, 'tree', 'arcs.json')) : {};
const CLASS_START_ALIAS = {
  witch: 'WITCH',
  ranger: 'RANGER',
  druid: 'TEMPLAR',
  shadow: 'SIX',
  monk: 'SIX',
  mercenary: 'DUELIST',
};

function findStartId(className) {
  const want = CLASS_START_ALIAS[className.toLowerCase()] || className.toUpperCase();
  for (const [id, n] of Object.entries(graph)) {
    if (n.n?.toUpperCase() === want) return id;
  }
  if (want === 'SHADOW') {
    let best = null, bestD = Infinity;
    for (const [id, n] of Object.entries(graph)) {
      const d = Math.hypot(n.x - 1250, n.y + 730);
      if ((n.e?.length ?? 0) >= 6 && d < bestD) { bestD = d; best = id; }
    }
    return best;
  }
  throw new Error(`Unknown class start: ${className}`);
}

const nameToIds = new Map();
for (const [id, n] of Object.entries(graph)) {
  if (!n.n) continue;
  const k = n.n.toLowerCase();
  if (!nameToIds.has(k)) nameToIds.set(k, []);
  nameToIds.get(k).push(id);
}

for (const cfg of BUILDS.filter((b) => !onlySlug || b.slug === onlySlug)) {
  const startId = findStartId(cfg.className);
  const ovMap = versionsOf(cfg.className), P = passivesFor(cfg.className), cls = classes.find((c) => c.name === cfg.className);
  const s = graph[startId];
  const resolved = cfg.targets.map((t, i) => {
    if (t.nodeId && graph[String(t.nodeId)]) return { ...t, id: String(t.nodeId), order: i + 1 };
    const wantLow = t.name.toLowerCase();
    const ids = (nameToIds.get(wantLow) || []).slice();
    for (const [ovNodeId, ov] of Object.entries(ovMap)) {
      if (ov.en.toLowerCase() === wantLow && !ids.includes(ovNodeId)) ids.push(ovNodeId);
    }
    if (!ids.length) { console.warn(`  ⚠ [${cfg.slug}] notable not found: ${t.name}`); return null; }
    ids.sort((a, b) => Math.hypot(graph[a].x - s.x, graph[a].y - s.y) - Math.hypot(graph[b].x - s.x, graph[b].y - s.y));
    return { ...t, id: ids[0], order: i + 1 };
  }).filter(Boolean);

  const allocated = new Set([startId]);
  const allocList = [{ id: startId, step: 0, stage: 0, act: 1 }];
  const allocEdges = [];
  const seenEdges = new Set();

  // Shared router (main tree + optional weapon-set targets via t.ws)
  const R = routeTargets(graph, startId, resolved, cfg.synergyRe, ovMap);
  for (const { id, t, step } of R.order) {
    allocated.add(id);
    allocList.push({ id, step, stage: t.stage, act: t.act, ws: R.scope.get(id) });
  }
  for (const e of R.edges) {
    const ek = e.a < e.b ? `${e.a}|${e.b}` : `${e.b}|${e.a}`;
    if (seenEdges.has(ek)) continue;
    seenEdges.add(ek);
    allocEdges.push({ a: e.a, b: e.b, stage: e.t.stage, act: e.t.act, step: e.step, arc: arcs[ek] || null });
  }

  let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
  for (const id of allocated) {
    const n = graph[id];
    if (n.x < minX) minX = n.x; if (n.x > maxX) maxX = n.x;
    if (n.y < minY) minY = n.y; if (n.y > maxY) maxY = n.y;
  }
  const pad = 950;
  minX -= pad; maxX += pad; minY -= pad; maxY += pad;

  const targetById = new Map(resolved.map((t) => [t.id, t]));
  const bgNodes = [];
  const bgSet = new Set();
  for (const [id, n] of Object.entries(graph)) {
    if (isUnallocatableMastery(n)) continue;
    if (n.x >= minX && n.x <= maxX && n.y >= minY && n.y <= maxY) {
      bgSet.add(id);
      if (!allocated.has(id)) {
        const ov = ovMap[id];
        bgNodes.push({ id, x: Math.round(n.x), y: Math.round(n.y), k: (ov ? ov.kind === 'notable' : n.k > 0) ? 1 : n.k, n: P[id].zh ?? P[id].en, s: P[id].lines });
      }
    }
  }
  const bgEdges = [];
  const seenBg = new Set();
  for (const id of bgSet) {
    for (const nb of graph[id]?.e ?? []) {
      if (!bgSet.has(nb)) continue;
      const ek = id < nb ? `${id}|${nb}` : `${nb}|${id}`;
      if (seenEdges.has(ek) || seenBg.has(ek)) continue;
      seenBg.add(ek);
      bgEdges.push([id, nb, arcs[ek] || null]);
    }
  }

  const allocNodes = allocList.map((a) => {
    const n = graph[a.id];
    const t = targetById.get(a.id);
    if (a.id === startId) {
      return { id: a.id, x: Math.round(n.x), y: Math.round(n.y), k: 3, n: cfg.startZh, s: [`初始屬性：力量 ${cls.str}、敏捷 ${cls.dex}、智慧 ${cls.int}`], st: 0, act: 1, step: 0, ord: 0 };
    }
    if (n.k === 3) return { id: a.id, x: Math.round(n.x), y: Math.round(n.y), k: 3, n: '第二個起點', s: ['不花點數。昇華點開以後，可以從這裡開始點'], st: a.stage, act: a.act, step: a.step, ord: 0 };
    const ov = ovMap[a.id];
    const pick = cfg.attrs?.[a.id] && { str: '力量', dex: '敏捷', int: '智慧' }[cfg.attrs[a.id]];
    return {
      id: a.id, x: Math.round(n.x), y: Math.round(n.y), k: ov ? (ov.kind === 'notable' ? 1 : 0) : n.k,
      n: t?.zhName || (pick ? `屬性點：選${pick}` : P[a.id].zh ?? P[a.id].en),
      s: t?.zhStats || (pick ? [`+5 ${pick}（點下去時自己選）`] : P[a.id].lines),
      st: a.stage, act: a.act, step: a.step, ord: t?.order || 0,
      ...(a.ws ? { ws: a.ws } : {}),
    };
  });

  const actMaxStep = {};
  for (const a of allocList) actMaxStep[a.act] = Math.max(actMaxStep[a.act] || 0, a.step);
  // Ensure monotonic actMaxStep for acts 1..6 (act 5 = Lv 80 T1-T15, act 6 = Lv 100 Endgame)
  for (let act = 1; act <= 6; act++) {
    actMaxStep[act] = Math.max(actMaxStep[act] || 0, actMaxStep[act - 1] || 0);
  }

  const payload = {
    bounds: { minX: Math.round(minX), maxX: Math.round(maxX), minY: Math.round(minY), maxY: Math.round(maxY) },
    totalPoints: R.points,
    ...(R.wsPoints.ws1 || R.wsPoints.ws2 ? { wsPoints: R.wsPoints } : {}),
    actMaxStep,
    allocNodes,
    allocEdges: allocEdges.map((e) => [e.a, e.b, e.stage, e.act, e.step, e.arc]),
    bgNodes,
    bgEdges,
  };

  const outJs = path.join(ROOT, `kb/06-builds/assets/${cfg.slug}-tree-data.js`);
  const jsonStr = JSON.stringify(payload);
  writeText(outJs, `window.${cfg.globalVar} = ${jsonStr};\n`);
  console.log(`Exported ${cfg.slug}-tree-data.js: ${payload.totalPoints} pts, ${resolved.length} notables, ${(jsonStr.length / 1024).toFixed(1)} KB, acts=${JSON.stringify(actMaxStep)}`);
}
