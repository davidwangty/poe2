// Render a real PoE2 1.0 passive skill tree route to a dark-theme SVG image
// using official GGG node coordinates, ordered stage routing, and numbered badges.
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

const STAGE_STYLE = {
  1: { name: '早期 Lv1–25', color: '#38bdf8', glow: 'rgba(56,189,248,0.28)', fill: '#0c2436' },
  2: { name: '中期 Lv26–45', color: '#4ade80', glow: 'rgba(74,222,128,0.28)', fill: '#0b2919' },
  3: { name: '後期 Lv46–70+', color: '#f59e0b', glow: 'rgba(245,158,11,0.28)', fill: '#2e1d06' },
};

function findStartId(graph, className) {
  const want = CLASS_START_ALIAS[(className || 'ranger').toLowerCase()] || className.toUpperCase();
  for (const [id, n] of Object.entries(graph)) {
    if (n.n.toUpperCase() === want) return id;
  }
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
 * @param {Array<{name:string, label?:string, stage?:number}>} opts.targets  ordered targets
 * @param {string} opts.outFile  output .svg path
 * @param {string} [opts.title]
 */
export function renderTreeSvg({ className, targets, outFile, title }) {
  const graph = readJson(path.join(DATA, 'tree', 'graph.json'));
  const startId = findStartId(graph, className);

  const nameToIds = new Map();
  for (const [id, n] of Object.entries(graph)) {
    if (!n.n) continue;
    const key = n.n.toLowerCase();
    if (!nameToIds.has(key)) nameToIds.set(key, []);
    nameToIds.get(key).push(id);
  }

  const resolvedTargets = [];
  for (let idx = 0; idx < targets.length; idx++) {
    const t = targets[idx];
    const ids = nameToIds.get(t.name.toLowerCase()) || [];
    if (!ids.length) { console.warn(`  ⚠ notable not found in tree: ${t.name}`); continue; }
    const s = graph[startId];
    ids.sort((a, b) => Math.hypot(graph[a].x - s.x, graph[a].y - s.y) - Math.hypot(graph[b].x - s.x, graph[b].y - s.y));
    const stage = t.stage || (idx < Math.ceil(targets.length / 3) ? 1 : idx < Math.ceil((targets.length * 2) / 3) ? 2 : 3);
    resolvedTargets.push({ id: ids[0], order: resolvedTargets.length + 1, stage, name: graph[ids[0]].n, label: t.label || graph[ids[0]].n });
  }

  // Ordered routing: connect targets in exact leveling sequence (① -> ② -> ③ ...)
  const allocated = new Set([startId]);
  const nodeStage = new Map([[startId, 0]]);
  const allocEdges = new Map(); // edgeKey -> { a, b, stage }
  for (const t of resolvedTargets) {
    const p = shortestPathFromSet(graph, allocated, t.id);
    if (!p) { console.warn(`  ⚠ unreachable notable: ${t.name}`); continue; }
    for (let i = 0; i < p.length; i++) {
      allocated.add(p[i]);
      if (!nodeStage.has(p[i])) nodeStage.set(p[i], t.stage);
      if (i > 0) {
        const a = p[i - 1], b = p[i];
        const k = a < b ? `${a}|${b}` : `${b}|${a}`;
        if (!allocEdges.has(k)) allocEdges.set(k, { a, b, stage: t.stage });
      }
    }
  }

  // Viewport bounds around allocated nodes
  let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
  for (const id of allocated) {
    const n = graph[id];
    if (n.x < minX) minX = n.x;
    if (n.x > maxX) maxX = n.x;
    if (n.y < minY) minY = n.y;
    if (n.y > maxY) maxY = n.y;
  }
  const padX = Math.max(2000, (maxX - minX) * 0.24);
  const padY = Math.max(1600, (maxY - minY) * 0.22);
  minX -= padX; maxX += padX; minY -= padY; maxY += padY;

  const W = 1280, H = 820, HEADER = 88;
  const scale = Math.min((W - 48) / (maxX - minX), (H - HEADER - 44) / (maxY - minY));
  const ox = (W - (maxX - minX) * scale) / 2 - minX * scale;
  const oy = HEADER + (H - HEADER - (maxY - minY) * scale) / 2 - minY * scale;
  const tx = (x) => +(x * scale + ox).toFixed(1);
  const ty = (y) => +(y * scale + oy).toFixed(1);

  const inView = (n) => n.x >= minX - 500 && n.x <= maxX + 500 && n.y >= minY - 500 && n.y <= maxY + 500;

  // 1. Background PoE2 tree edges (all non-allocated edges in view)
  const bgEdges = [];
  const seenBg = new Set();
  for (const [id, n] of Object.entries(graph)) {
    if (!inView(n)) continue;
    for (const nb of n.e) {
      const k = id < nb ? `${id}|${nb}` : `${nb}|${id}`;
      if (seenBg.has(k) || allocEdges.has(k)) continue;
      seenBg.add(k);
      const m = graph[nb];
      if (!m || !inView(m)) continue;
      bgEdges.push(`<line x1="${tx(n.x)}" y1="${ty(n.y)}" x2="${tx(m.x)}" y2="${ty(m.y)}" />`);
    }
  }

  // 2. Allocated edges (two-layer stroke glow — NEVER uses SVG filter so horizontal/vertical lines NEVER disappear!)
  const fgGlow = [];
  const fgCore = [];
  for (const { a, b, stage } of allocEdges.values()) {
    const na = graph[a], nb = graph[b];
    const st = STAGE_STYLE[stage] || STAGE_STYLE[2];
    const x1 = tx(na.x), y1 = ty(na.y), x2 = tx(nb.x), y2 = ty(nb.y);
    fgGlow.push(`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${st.glow}" stroke-width="8" stroke-linecap="round" />`);
    fgCore.push(`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${st.color}" stroke-width="3" stroke-linecap="round" />`);
  }

  // 3. Background & allocated nodes
  const targetMap = new Map(resolvedTargets.map((t) => [t.id, t]));
  const bgNodes = [];
  const allocSmallNodes = [];
  const targetNodesSvg = [];

  for (const [id, n] of Object.entries(graph)) {
    if (!inView(n)) continue;
    const cx = tx(n.x), cy = ty(n.y);
    if (!allocated.has(id)) {
      const r = n.k === 2 ? 5.2 : n.k === 1 ? 3.4 : 1.6;
      bgNodes.push(`<circle cx="${cx}" cy="${cy}" r="${r}" class="${n.k >= 1 ? 'bg-notable' : 'bg-small'}" />`);
      continue;
    }
    if (id === startId) {
      targetNodesSvg.push(
        `<circle cx="${cx}" cy="${cy}" r="13" fill="rgba(223,184,107,0.28)" />` +
        `<circle cx="${cx}" cy="${cy}" r="9" fill="#dfb86b" stroke="#ffffff" stroke-width="2.2" />` +
        `<text x="${cx}" y="${cy + 4}" text-anchor="middle" fill="#0b0d10" font-size="11" font-weight="900">起</text>`
      );
    } else if (targetMap.has(id)) {
      const t = targetMap.get(id);
      const st = STAGE_STYLE[t.stage] || STAGE_STYLE[2];
      targetNodesSvg.push(
        `<circle cx="${cx}" cy="${cy}" r="14" fill="${st.glow}" />` +
        `<circle cx="${cx}" cy="${cy}" r="10" fill="${st.color}" stroke="#0b0d10" stroke-width="2" />` +
        `<text x="${cx}" y="${cy + 4}" text-anchor="middle" fill="#0b0d10" font-size="11.5" font-weight="900">${t.order}</text>`
      );
    } else {
      const st = STAGE_STYLE[nodeStage.get(id)] || STAGE_STYLE[2];
      const r = n.k === 1 ? 5.2 : 3.6;
      allocSmallNodes.push(`<circle cx="${cx}" cy="${cy}" r="${r}" fill="${st.color}" stroke="#0b0d10" stroke-width="1.2" />`);
    }
  }

  // 4. Numbered callout labels with collision avoidance
  const labelItems = [
    { x: tx(graph[startId].x), y: ty(graph[startId].y), text: `${className} 起點 (Lv 1)`, stage: 0, order: 0 },
    ...resolvedTargets.map((t) => ({
      x: tx(graph[t.id].x), y: ty(graph[t.id].y),
      text: `${t.order}. ${t.label}`, stage: t.stage, order: t.order,
    })),
  ].sort((a, b) => a.y - b.y);

  const placed = [];
  const labelSvgs = [];
  for (const it of labelItems) {
    const charW = [...it.text].reduce((acc, ch) => acc + (/[\u3400-\u9fff]/.test(ch) ? 12.2 : 7.2), 0);
    const bw = Math.round(charW + 18);
    const bh = 23;
    let lx = it.x + 16, ly = it.y - bh / 2;
    if (lx + bw > W - 14) lx = it.x - bw - 16;
    if (lx < 14) lx = 14;
    for (let tries = 0; tries < 14; tries++) {
      const hit = placed.find((p) => !(lx + bw + 5 < p.x || lx > p.x + p.w + 5 || ly + bh + 4 < p.y || ly > p.y + p.h + 4));
      if (!hit) break;
      ly += (tries % 2 === 0 ? 26 : -26 * (Math.floor(tries / 2) + 1));
    }
    ly = Math.max(HEADER + 8, Math.min(H - bh - 10, ly));
    placed.push({ x: lx, y: ly, w: bw, h: bh });
    const st = it.stage === 0 ? { color: '#dfb86b', fill: '#2c220e' } : (STAGE_STYLE[it.stage] || STAGE_STYLE[2]);
    const anchorX = lx > it.x ? lx : lx + bw;
    labelSvgs.push(
      `<line x1="${it.x}" y1="${it.y}" x2="${anchorX}" y2="${ly + bh / 2}" stroke="${st.color}" stroke-opacity="0.65" stroke-width="1.2" stroke-dasharray="3,2" />` +
      `<rect x="${lx}" y="${ly}" width="${bw}" height="${bh}" rx="5" fill="${st.fill}" fill-opacity="0.94" stroke="${st.color}" stroke-width="1.3" />` +
      `<text x="${lx + 9}" y="${ly + 15.5}" fill="#f1f5f9" font-size="12" font-weight="700">${esc(it.text)}</text>`
    );
  }

  const pts = allocated.size - 1;
  const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
  <defs>
    <radialGradient id="bgGrad" cx="62%" cy="40%" r="75%">
      <stop offset="0%" stop-color="#13221a" />
      <stop offset="100%" stop-color="#0b0d10" />
    </radialGradient>
  </defs>
  <style>
    text { font-family: "Microsoft JhengHei", "Noto Sans TC", system-ui, sans-serif; }
    .bg-edge line { stroke: #1e2736; stroke-width: 1.1; }
    .bg-small { fill: #2a3444; }
    .bg-notable { fill: #3f4f66; }
  </style>
  <rect width="${W}" height="${H}" fill="url(#bgGrad)" rx="10" />
  <rect x="0" y="0" width="${W}" height="${HEADER}" fill="#11161f" />
  <line x1="0" y1="${HEADER}" x2="${W}" y2="${HEADER}" stroke="#2a3342" stroke-width="1" />
  <text x="22" y="31" fill="#dfb86b" font-size="19" font-weight="700">${esc(title || `${className} 天賦樹路線圖 (PoE2 1.0)`)}</text>
  <text x="22" y="54" fill="#9aa7b8" font-size="12.5">依點選順序連接：起點 → 1 → 2 → … → ${resolvedTargets.length}（共 ${pts} 點 · 資料來源：GGG 官方 1.0 天賦樹真實座標）</text>
  <g transform="translate(22, 74)">
    <circle cx="6" cy="-4" r="6" fill="#dfb86b" stroke="#fff" stroke-width="1.5" /><text x="17" y="0" fill="#fde68a" font-size="12" font-weight="700">職業起點</text>
    <line x1="92" y1="-4" x2="116" y2="-4" stroke="#38bdf8" stroke-width="4" stroke-linecap="round" /><text x="123" y="0" fill="#7dd3fc" font-size="12" font-weight="700">階段 1：早期 Lv1–25</text>
    <line x1="268" y1="-4" x2="292" y2="-4" stroke="#4ade80" stroke-width="4" stroke-linecap="round" /><text x="299" y="0" fill="#86efac" font-size="12" font-weight="700">階段 2：中期 Lv26–45</text>
    <line x1="450" y1="-4" x2="474" y2="-4" stroke="#f59e0b" stroke-width="4" stroke-linecap="round" /><text x="481" y="0" fill="#fcd34d" font-size="12" font-weight="700">階段 3：後期 Lv46–70+</text>
    <text x="646" y="0" fill="#94a3b8" font-size="12">（圓圈內數字 1–${resolvedTargets.length} 即建議點出順序）</text>
  </g>
  <g class="bg-edge">${bgEdges.join('')}</g>
  <g>${bgNodes.join('')}</g>
  <g>${fgGlow.join('')}</g>
  <g>${fgCore.join('')}</g>
  <g>${allocSmallNodes.join('')}</g>
  <g>${targetNodesSvg.join('')}</g>
  <g>${labelSvgs.join('')}</g>
</svg>
`;
  const absOut = path.isAbsolute(outFile) ? outFile : path.join(ROOT, outFile);
  writeText(absOut, svg);
  return { outFile: absOut, points: pts, edges: allocEdges.size, targets: resolvedTargets.length };
}
