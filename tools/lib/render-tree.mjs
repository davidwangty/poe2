// Render a real PoE2 1.0 passive skill tree route to a dark-theme SVG image
// using official GGG node coordinates and shortest-path graph routing.
import path from 'node:path';
import { DATA, ROOT, readJson, writeText } from './core.mjs';

const CLASS_START_ALIAS = {
  warrior: 'MARAUDER', marauder: 'MARAUDER',
  ranger: 'RANGER', huntress: 'RANGER',
  duelist: 'DUELIST', mercenary: 'DUELIST',
  witch: 'WITCH', sorceress: 'WITCH',
  templar: 'TEMPLAR', druid: 'TEMPLAR',
  shadow: 'SHADOW', monk: 'SHADOW',
};

function findStartId(graph, className) {
  const want = CLASS_START_ALIAS[(className || 'ranger').toLowerCase()] || className.toUpperCase();
  for (const [id, n] of Object.entries(graph)) {
    if (n.n.toUpperCase() === want) return id;
  }
  // Fallback for 6th corner (Shadow/Monk near x≈1250, y≈-730)
  if (want === 'SHADOW') {
    let best = null, bestD = Infinity;
    for (const [id, n] of Object.entries(graph)) {
      const d = Math.hypot(n.x - 1250, n.y + 730);
      if (n.e.length >= 6 && d < bestD) { bestD = d; best = id; }
    }
    return best;
  }
  throw new Error(`Unknown starting class: ${className}`);
}

/** BFS shortest path from ANY node currently in `allocated` to `targetId`. */
function shortestPathFromSet(graph, allocated, targetId) {
  if (allocated.has(targetId)) return [targetId];
  const prev = new Map();
  const queue = [];
  for (const id of allocated) { prev.set(id, null); queue.push(id); }
  let head = 0;
  while (head < queue.length) {
    const cur = queue[head++];
    for (const nb of graph[cur]?.e ?? []) {
      if (prev.has(nb)) continue;
      prev.set(nb, cur);
      if (nb === targetId) {
        const pathIds = [];
        let p = targetId;
        while (p !== null) { pathIds.push(p); p = prev.get(p); }
        return pathIds.reverse();
      }
      queue.push(nb);
    }
  }
  return null;
}

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/**
 * @param {object} opts
 * @param {string} opts.className  e.g. "Ranger"
 * @param {Array<{name:string, label?:string}>} opts.targets  target notables/keystones
 * @param {string} opts.outFile  output .svg path
 * @param {string} [opts.title]
 */
export function renderTreeSvg({ className, targets, outFile, title }) {
  const graph = readJson(path.join(DATA, 'tree', 'graph.json'));
  const startId = findStartId(graph, className);

  // Resolve target node names -> node ids
  const nameToIds = new Map();
  for (const [id, n] of Object.entries(graph)) {
    if (!n.n) continue;
    const key = n.n.toLowerCase();
    if (!nameToIds.has(key)) nameToIds.set(key, []);
    nameToIds.get(key).push(id);
  }

  const resolvedTargets = [];
  for (const t of targets) {
    const ids = nameToIds.get(t.name.toLowerCase()) || [];
    if (!ids.length) { console.warn(`  ⚠ notable not found in tree: ${t.name}`); continue; }
    // Pick the one closest to startId if multiple exist
    const s = graph[startId];
    ids.sort((a, b) => Math.hypot(graph[a].x - s.x, graph[a].y - s.y) - Math.hypot(graph[b].x - s.x, graph[b].y - s.y));
    resolvedTargets.push({ id: ids[0], name: graph[ids[0]].n, label: t.label || graph[ids[0]].n });
  }

  // Greedy Steiner-like routing: repeatedly connect the closest unallocated target
  const allocated = new Set([startId]);
  const allocEdges = new Set();
  const remaining = [...resolvedTargets];
  while (remaining.length) {
    let bestIdx = -1, bestPath = null;
    for (let i = 0; i < remaining.length; i++) {
      const p = shortestPathFromSet(graph, allocated, remaining[i].id);
      if (p && (!bestPath || p.length < bestPath.length)) { bestPath = p; bestIdx = i; }
    }
    if (bestIdx === -1) break;
    remaining.splice(bestIdx, 1);
    for (let i = 0; i < bestPath.length; i++) {
      allocated.add(bestPath[i]);
      if (i > 0) {
        const a = bestPath[i - 1], b = bestPath[i];
        allocEdges.add(a < b ? `${a}|${b}` : `${b}|${a}`);
      }
    }
  }

  // Compute viewport bounds around allocated nodes + generous context padding
  let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
  for (const id of allocated) {
    const n = graph[id];
    if (n.x < minX) minX = n.x;
    if (n.x > maxX) maxX = n.x;
    if (n.y < minY) minY = n.y;
    if (n.y > maxY) maxY = n.y;
  }
  const padX = Math.max(1800, (maxX - minX) * 0.22);
  const padY = Math.max(1600, (maxY - minY) * 0.25);
  minX -= padX; maxX += padX; minY -= padY; maxY += padY;

  const W = 1200, H = 760, HEADER = 68;
  const scale = Math.min((W - 40) / (maxX - minX), (H - HEADER - 40) / (maxY - minY));
  const ox = (W - (maxX - minX) * scale) / 2 - minX * scale;
  const oy = HEADER + (H - HEADER - (maxY - minY) * scale) / 2 - minY * scale;
  const tx = (x) => +(x * scale + ox).toFixed(1);
  const ty = (y) => +(y * scale + oy).toFixed(1);

  const inView = (n) => n.x >= minX - 400 && n.x <= maxX + 400 && n.y >= minY - 400 && n.y <= maxY + 400;

  // Background edges & nodes
  const bgEdges = [];
  const fgEdges = [];
  const seenEdge = new Set();
  for (const [id, n] of Object.entries(graph)) {
    if (!inView(n)) continue;
    for (const nb of n.e) {
      const k = id < nb ? `${id}|${nb}` : `${nb}|${id}`;
      if (seenEdge.has(k)) continue;
      seenEdge.add(k);
      const m = graph[nb];
      if (!m || !inView(m)) continue;
      const line = `<line x1="${tx(n.x)}" y1="${ty(n.y)}" x2="${tx(m.x)}" y2="${ty(m.y)}" />`;
      if (allocEdges.has(k)) fgEdges.push(line);
      else bgEdges.push(line);
    }
  }

  const targetIds = new Set(resolvedTargets.map((t) => t.id));
  const bgNodes = [];
  const fgNodes = [];
  for (const [id, n] of Object.entries(graph)) {
    if (!inView(n)) continue;
    const cx = tx(n.x), cy = ty(n.y);
    if (allocated.has(id)) {
      const r = id === startId ? 9 : targetIds.has(id) ? 7.5 : n.k === 1 ? 5.5 : 3.6;
      const cls = id === startId ? 'start' : targetIds.has(id) ? 'target' : 'alloc';
      fgNodes.push(`<circle cx="${cx}" cy="${cy}" r="${r}" class="${cls}" />`);
    } else {
      const r = n.k === 2 ? 5.2 : n.k === 1 ? 3.5 : 1.7;
      bgNodes.push(`<circle cx="${cx}" cy="${cy}" r="${r}" class="${n.k >= 1 ? 'bg-notable' : 'bg-small'}" />`);
    }
  }

  // Labels with simple vertical collision nudging
  const labelItems = [
    { x: tx(graph[startId].x), y: ty(graph[startId].y), text: `${className} 起點`, isStart: true },
    ...resolvedTargets.map((t) => ({ x: tx(graph[t.id].x), y: ty(graph[t.id].y), text: t.label, isStart: false })),
  ].sort((a, b) => a.y - b.y);

  const placed = [];
  const labelSvgs = [];
  for (const it of labelItems) {
    let lx = it.x + 12, ly = it.y - 10;
    const bw = Math.max(96, it.text.length * 8.2 + 16);
    const bh = 22;
    if (lx + bw > W - 12) lx = it.x - bw - 12;
    for (let tries = 0; tries < 10; tries++) {
      const hit = placed.find((p) => !(lx + bw + 4 < p.x || lx > p.x + p.w + 4 || ly + bh + 3 < p.y || ly > p.y + p.h + 3));
      if (!hit) break;
      ly += (tries % 2 === 0 ? 25 : -25 * (Math.floor(tries / 2) + 1));
    }
    ly = Math.max(HEADER + 8, Math.min(H - bh - 10, ly));
    placed.push({ x: lx, y: ly, w: bw, h: bh });
    const anchorX = lx > it.x ? lx : lx + bw;
    labelSvgs.push(
      `<line x1="${it.x}" y1="${it.y}" x2="${anchorX}" y2="${ly + bh / 2}" class="callout-line" />` +
      `<rect x="${lx}" y="${ly}" width="${bw}" height="${bh}" rx="5" class="${it.isStart ? 'lbl-start' : 'lbl-target'}" />` +
      `<text x="${lx + 8}" y="${ly + 15}" class="${it.isStart ? 'txt-start' : 'txt-target'}">${esc(it.text)}</text>`
    );
  }

  const pts = allocated.size - 1;
  const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
  <defs>
    <radialGradient id="bgGrad" cx="65%" cy="35%" r="75%">
      <stop offset="0%" stop-color="#13221a" />
      <stop offset="100%" stop-color="#0b0d10" />
    </radialGradient>
    <filter id="glow" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.5" result="b" />
      <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
    </filter>
  </defs>
  <style>
    text { font-family: "Microsoft JhengHei", "Noto Sans TC", system-ui, sans-serif; }
    .bg-edge line { stroke: #1e2736; stroke-width: 1.1; }
    .fg-edge line { stroke: #22c55e; stroke-width: 2.6; filter: url(#glow); }
    .bg-small { fill: #2a3444; }
    .bg-notable { fill: #3f4f66; }
    .alloc { fill: #4ade80; stroke: #052e16; stroke-width: 1; }
    .target { fill: #facc15; stroke: #4ade80; stroke-width: 2.2; filter: url(#glow); }
    .start { fill: #dfb86b; stroke: #ffffff; stroke-width: 2.2; }
    .callout-line { stroke: rgba(223,184,107,0.55); stroke-width: 1.1; stroke-dasharray: 3,2; }
    .lbl-target { fill: rgba(15, 23, 32, 0.92); stroke: #4ade80; stroke-width: 1.1; }
    .lbl-start { fill: rgba(45, 34, 14, 0.95); stroke: #dfb86b; stroke-width: 1.4; }
    .txt-target { fill: #e6ebf2; font-size: 12px; font-weight: 600; }
    .txt-start { fill: #fde68a; font-size: 12.5px; font-weight: 700; }
  </style>
  <rect width="${W}" height="${H}" fill="url(#bgGrad)" rx="10" />
  <rect x="0" y="0" width="${W}" height="${HEADER}" fill="#11161f" />
  <line x1="0" y1="${HEADER}" x2="${W}" y2="${HEADER}" stroke="#2a3342" stroke-width="1" />
  <text x="22" y="30" fill="#dfb86b" font-size="18" font-weight="700">${esc(title || `${className} 天賦樹路線圖 (PoE2 1.0)`)}</text>
  <text x="22" y="52" fill="#9aa7b8" font-size="12.5">資料來源：GGG 官方 1.0 天賦樹真實座標 · 最短路徑連接共 ${pts} 點（未含昇華與珠寶分支）</text>
  <g transform="translate(${W - 315}, 24)">
    <circle cx="0" cy="0" r="6" class="start" /><text x="12" y="4" fill="#cbd5e1" font-size="12">職業起點</text>
    <circle cx="88" cy="0" r="6" class="target" /><text x="100" y="4" fill="#cbd5e1" font-size="12">核心大點</text>
    <circle cx="176" cy="0" r="4" class="alloc" /><text x="188" y="4" fill="#cbd5e1" font-size="12">過路節點 (${pts}點)</text>
  </g>
  <g class="bg-edge">${bgEdges.join('')}</g>
  <g>${bgNodes.join('')}</g>
  <g class="fg-edge">${fgEdges.join('')}</g>
  <g>${fgNodes.join('')}</g>
  <g>${labelSvgs.join('')}</g>
</svg>
`;
  const absOut = path.isAbsolute(outFile) ? outFile : path.join(ROOT, outFile);
  writeText(absOut, svg);
  return { outFile: absOut, points: pts, targets: resolvedTargets.length };
}
