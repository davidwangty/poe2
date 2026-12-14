// Export compact interactive passive tree JSON (real GGG 1.0 coordinates, arcs, stats, and step order)
// for embedding into the in-game-style floating passive tree drawer in build HTML guides.
import fs from 'node:fs';
import path from 'node:path';
import { DATA, ROOT, readJson, writeText } from './core.mjs';

const TARGETS = [
  { name: 'Pure Energy', zh: '純粹能量 (+30% 最大能量護盾 / +10 智慧)', stage: 1, act: 1 },
  { name: 'Dampening Shield', zh: '減震護盾 (+28% ES / 12% ES 轉防暈與抗異常門檻)', stage: 1, act: 1 },
  { name: 'Deadly Swarm', zh: '致命蜂群 (召喚物 +15% 傷害 / 暴擊加速 +20% 跑速)', stage: 1, act: 1 },
  { name: 'Emboldening Lead', zh: '鼓舞領袖 (近期擊中敵人時召喚物 +30% 傷害)', stage: 1, act: 2 },
  { name: 'Restless Dead', zh: '不息亡靈 (召喚物復活速度加快 25%)', stage: 2, act: 2 },
  { name: 'Vile Mending', zh: '邪惡癒合 (召喚物 +20% 血量 / 每秒回 3% 血 / +13% 混抗)', stage: 2, act: 2 },
  { name: 'Growing Swarm', zh: '蔓延蜂群 (召喚物範圍 +20% / 冷卻恢復 +20%)', stage: 2, act: 3 },
  { name: 'Silent Guardian', zh: '沉默守衛 (召喚物 +20% 全元素抗性 / 自身 +20% 異常門檻)', stage: 2, act: 3 },
  { name: 'Fleshcrafting', zh: '血肉塑形 (召喚物 +15% 最大生命轉額外 ES / 自身 4% 生命轉 ES)', stage: 3, act: 4 },
  { name: 'Left Hand of Darkness', zh: '黑暗左手 (召喚物額外 20% 物理減傷 / +23% 混沌抗性)', stage: 3, act: 4 },
  { name: 'Expendable Army', zh: '耗材大軍 (暫時召喚物上限 +2 / 持續時間 +20%，狂靈爆發！)', stage: 3, act: 5 },
  { name: 'Lord of Horrors', zh: '恐懼領主 (召喚物精魂保留效用 +12%，直接多招縱火者！)', stage: 3, act: 5 },
];

const graph = readJson(path.join(DATA, 'tree', 'graph.json'));
const notables = readJson(path.join(DATA, 'tree', 'notables.json'));
const arcs = fs.existsSync(path.join(DATA, 'tree', 'arcs.json')) ? readJson(path.join(DATA, 'tree', 'arcs.json')) : {};
const statMap = new Map(notables.map((x) => [x.name.toLowerCase(), x.stats || []]));

const startId = Object.entries(graph).find(([, n]) => n.n?.toUpperCase() === 'WITCH')?.[0];
if (!startId) throw new Error('WITCH start not found');

const nameToIds = new Map();
for (const [id, n] of Object.entries(graph)) {
  if (!n.n) continue;
  const k = n.n.toLowerCase();
  if (!nameToIds.has(k)) nameToIds.set(k, []);
  nameToIds.get(k).push(id);
}

function shortestPathFromSet(allocated, targetId) {
  if (allocated.has(targetId)) return [targetId];
  const prev = new Map();
  const q = [];
  for (const id of allocated) { prev.set(id, null); q.push(id); }
  let head = 0;
  while (head < q.length) {
    const cur = q[head++];
    for (const nb of graph[cur]?.e ?? []) {
      if (prev.has(nb)) continue;
      prev.set(nb, cur);
      if (nb === targetId) {
        const res = [];
        let p = targetId;
        while (p !== null) { res.push(p); p = prev.get(p); }
        return res.reverse();
      }
      q.push(nb);
    }
  }
  return null;
}

const s = graph[startId];
const resolved = TARGETS.map((t, i) => {
  const ids = (nameToIds.get(t.name.toLowerCase()) || []).slice();
  ids.sort((a, b) => Math.hypot(graph[a].x - s.x, graph[a].y - s.y) - Math.hypot(graph[b].x - s.x, graph[b].y - s.y));
  return { ...t, id: ids[0], order: i + 1 };
});

const allocated = new Set([startId]);
const allocList = [{ id: startId, step: 0, stage: 0, act: 1 }];
const allocEdges = [];
const seenEdges = new Set();

for (const t of resolved) {
  const p = shortestPathFromSet(allocated, t.id);
  if (!p) continue;
  for (let i = 0; i < p.length; i++) {
    const id = p[i];
    if (!allocated.has(id)) {
      allocated.add(id);
      allocList.push({ id, step: allocList.length, stage: t.stage, act: t.act });
    }
    if (i > 0) {
      const a = p[i - 1], b = p[i];
      const ek = a < b ? `${a}|${b}` : `${b}|${a}`;
      if (!seenEdges.has(ek)) {
        seenEdges.add(ek);
        allocEdges.push({ a, b, stage: t.stage, act: t.act, step: allocList.length - 1, arc: arcs[ek] || null });
      }
    }
  }
}

let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
for (const id of allocated) {
  const n = graph[id];
  if (n.x < minX) minX = n.x;
  if (n.x > maxX) maxX = n.x;
  if (n.y < minY) minY = n.y;
  if (n.y > maxY) maxY = n.y;
}
const pad = 950;
minX -= pad; maxX += pad; minY -= pad; maxY += pad;

const targetById = new Map(resolved.map((t) => [t.id, t]));
const allocById = new Map(allocList.map((a) => [a.id, a]));

// Include nearby background nodes for authentic in-game tree look
const bgNodes = [];
const bgSet = new Set();
for (const [id, n] of Object.entries(graph)) {
  if (n.x >= minX && n.x <= maxX && n.y >= minY && n.y <= maxY) {
    bgSet.add(id);
    if (!allocated.has(id)) {
      bgNodes.push({ id, x: Math.round(n.x), y: Math.round(n.y), k: n.k, n: n.n || '' });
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
  const stats = statMap.get((n.n || '').toLowerCase()) || [];
  return {
    id: a.id,
    x: Math.round(n.x),
    y: Math.round(n.y),
    k: a.id === startId ? 3 : n.k, // 3 = start
    n: n.n || 'Passive',
    zh: t?.zh || '',
    s: stats,
    st: a.stage,
    act: a.act,
    step: a.step,
    ord: t?.order || 0,
  };
});

// Compute cumulative step counts per Act
const actMaxStep = {};
for (const a of allocList) actMaxStep[a.act] = Math.max(actMaxStep[a.act] || 0, a.step);

const payload = {
  bounds: { minX: Math.round(minX), maxX: Math.round(maxX), minY: Math.round(minY), maxY: Math.round(maxY) },
  totalPoints: allocList.length - 1,
  actMaxStep,
  allocNodes,
  allocEdges: allocEdges.map((e) => [e.a, e.b, e.stage, e.act, e.step, e.arc]),
  bgNodes,
  bgEdges,
};

const outPath = path.join(ROOT, 'kb/06-builds/assets/infernalist-tree-data.json');
const outJsPath = path.join(ROOT, 'kb/06-builds/assets/infernalist-tree-data.js');
const jsonStr = JSON.stringify(payload);
writeText(outPath, jsonStr);
writeText(outJsPath, `window.INFERNALIST_TREE_DATA = ${jsonStr};\n`);
console.log(`Exported ${outPath} & .js: ${allocNodes.length} alloc nodes (${payload.totalPoints} pts), ${bgNodes.length} bg nodes, ${(jsonStr.length / 1024).toFixed(1)} KB`);
console.log('Act cumulative points:', actMaxStep);
