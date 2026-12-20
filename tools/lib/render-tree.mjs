// Render a real PoE2 1.0 passive skill tree route to a dark-theme SVG image
// using official GGG node coordinates, ordered stage routing, compact numbered nodes,
// and an unobstructed right-hand legend panel (zero labels covering passive clusters!).
import fs from 'node:fs';
import path from 'node:path';
import { DATA, ROOT, readJson, writeText } from './core.mjs';
import { weightedPathFromSet } from './tree-route.mjs';

const CLASS_START_ALIAS = {
  warrior: 'MARAUDER', marauder: 'MARAUDER',
  ranger: 'RANGER', huntress: 'RANGER',
  duelist: 'DUELIST', mercenary: 'DUELIST',
  witch: 'WITCH', sorceress: 'WITCH',
  templar: 'TEMPLAR', druid: 'TEMPLAR',
  shadow: 'SIX', monk: 'SIX',
};

const STAGE_STYLE = {
  1: { name: '階段 1：早期 Lv1–25', color: '#38bdf8', glow: 'rgba(56,189,248,0.22)', fill: '#0c2436' },
  2: { name: '階段 2：中期 Lv26–45', color: '#4ade80', glow: 'rgba(74,222,128,0.22)', fill: '#0b2919' },
  3: { name: '階段 3：後期 Lv46–70+', color: '#f59e0b', glow: 'rgba(245,158,11,0.22)', fill: '#2e1d06' },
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

const isUnallocatableMastery = (n) => !n || (n.k === 0 && /Mastery$/i.test(n.n || ''));

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/**
 * @param {object} opts
 * @param {string} opts.className  e.g. "Ranger"
 * @param {Array<{name:string, label?:string, stage?:number}>} opts.targets  ordered targets
 * @param {string} opts.outFile  output .svg path
 * @param {string} [opts.title]
 * @param {RegExp} [opts.synergyRe]  build synergy regex (same as build-specs.mjs)
 */
export function renderTreeSvg({ className, targets, outFile, title, synergyRe = null }) {
  const graph = readJson(path.join(DATA, 'tree', 'graph.json'));
  const arcsPath = path.join(DATA, 'tree', 'arcs.json');
  const arcs = fs.existsSync(arcsPath) ? readJson(arcsPath) : {};
  const ovPath = path.join(DATA, 'tree', 'class-overrides.json');
  const allOv = fs.existsSync(ovPath) ? readJson(ovPath) : {};
  const ovMap = allOv[className] || {};
  const startId = findStartId(graph, className);

  const nameToIds = new Map();
  for (const [id, n] of Object.entries(graph)) {
    if (!n.n) continue;
    const key = n.n.toLowerCase();
    if (!nameToIds.has(key)) nameToIds.set(key, []);
    nameToIds.get(key).push(id);
  }
  for (const [id, ov] of Object.entries(ovMap)) {
    if (!ov?.name) continue;
    const key = ov.name.toLowerCase();
    if (!nameToIds.has(key)) nameToIds.set(key, []);
    if (!nameToIds.get(key).includes(id)) nameToIds.get(key).push(id);
  }

  const resolvedTargets = [];
  for (let idx = 0; idx < targets.length; idx++) {
    const t = targets[idx];
    if (t.nodeId && graph[String(t.nodeId)]) {
      const stage = t.stage || 3;
      resolvedTargets.push({ id: String(t.nodeId), order: resolvedTargets.length + 1, stage, name: graph[String(t.nodeId)].n, label: t.label || t.zhName || graph[String(t.nodeId)].n });
      continue;
    }
    const ids = nameToIds.get(t.name.toLowerCase()) || [];
    if (!ids.length) { console.warn(`  ⚠ notable not found in tree: ${t.name}`); continue; }
    const s = graph[startId];
    ids.sort((a, b) => Math.hypot(graph[a].x - s.x, graph[a].y - s.y) - Math.hypot(graph[b].x - s.x, graph[b].y - s.y));
    const stage = t.stage || (idx < Math.ceil(targets.length / 3) ? 1 : idx < Math.ceil((targets.length * 2) / 3) ? 2 : 3);
    resolvedTargets.push({ id: ids[0], order: resolvedTargets.length + 1, stage, name: graph[ids[0]].n, label: t.label || graph[ids[0]].n });
  }

  // Ordered routing: connect targets in exact leveling sequence (1 -> 2 -> 3 ...)
  const allocated = new Set([startId]);
  const nodeStage = new Map([[startId, 0]]);
  const allocEdges = new Map();
  for (const t of resolvedTargets) {
    // Same weighted router as the interactive tree data → SVG and interactive tree always match.
    const p = weightedPathFromSet(graph, allocated, t.id, synergyRe, ovMap);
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

  // Layout: left map canvas (unobstructed) + right side legend panel
  const W = 1360, H = 840, HEADER = 74, PANEL_W = 360;
  const MAP_W = W - PANEL_W;

  let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
  for (const id of allocated) {
    const n = graph[id];
    if (n.x < minX) minX = n.x;
    if (n.x > maxX) maxX = n.x;
    if (n.y < minY) minY = n.y;
    if (n.y > maxY) maxY = n.y;
  }
  const padX = Math.max(1400, (maxX - minX) * 0.14);
  const padY = Math.max(1300, (maxY - minY) * 0.14);
  minX -= padX; maxX += padX; minY -= padY; maxY += padY;

  const scale = Math.min((MAP_W - 44) / (maxX - minX), (H - HEADER - 44) / (maxY - minY));
  const ox = (MAP_W - (maxX - minX) * scale) / 2 - minX * scale;
  const oy = HEADER + (H - HEADER - (maxY - minY) * scale) / 2 - minY * scale;
  const tx = (x) => +(x * scale + ox).toFixed(1);
  const ty = (y) => +(y * scale + oy).toFixed(1);

  const inView = (n) => {
    const sx = tx(n.x), sy = ty(n.y);
    return sx >= -10 && sx <= MAP_W + 10 && sy >= HEADER - 10 && sy <= H + 10;
  };

  const edgeSvg = (idA, idB, attrs = '') => {
    const na = graph[idA], nb = graph[idB];
    const x1 = tx(na.x), y1 = ty(na.y), x2 = tx(nb.x), y2 = ty(nb.y);
    const k = idA < idB ? `${idA}|${idB}` : `${idB}|${idA}`;
    const center = arcs[k];
    if (center) {
      const cx = tx(center[0]), cy = ty(center[1]);
      const r1 = Math.hypot(x1 - cx, y1 - cy);
      const r2 = Math.hypot(x2 - cx, y2 - cy);
      const cross = (x1 - cx) * (y2 - cy) - (y1 - cy) * (x2 - cx);
      if (r1 > 1.5 && Math.abs(r1 - r2) <= Math.max(2.5, r1 * 0.06) && Math.abs(cross) > 1e-2) {
        const r = +((r1 + r2) / 2).toFixed(1);
        const sweep = cross > 0 ? 1 : 0;
        return `<path d="M ${x1} ${y1} A ${r} ${r} 0 0 ${sweep} ${x2} ${y2}" fill="none"${attrs} />`;
      }
    }
    return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"${attrs} />`;
  };

  // 1. Background tree edges
  const bgEdges = [];
  const seenBg = new Set();
  for (const [id, n] of Object.entries(graph)) {
    if (isUnallocatableMastery(n) || !inView(n)) continue;
    for (const nb of n.e) {
      const k = id < nb ? `${id}|${nb}` : `${nb}|${id}`;
      if (seenBg.has(k) || allocEdges.has(k)) continue;
      seenBg.add(k);
      const m = graph[nb];
      if (!m || isUnallocatableMastery(m) || !inView(m)) continue;
      bgEdges.push(edgeSvg(id, nb));
    }
  }

  // 2. Allocated edges (two-layer crisp curved arcs / lines, zero SVG filter so edges never disappear)
  const fgGlow = [];
  const fgCore = [];
  for (const { a, b, stage } of allocEdges.values()) {
    const st = STAGE_STYLE[stage] || STAGE_STYLE[2];
    fgGlow.push(edgeSvg(a, b, ` stroke="${st.glow}" stroke-width="6.5" stroke-linecap="round"`));
    fgCore.push(edgeSvg(a, b, ` stroke="${st.color}" stroke-width="2.6" stroke-linecap="round"`));
  }

  // 3. Nodes: compact circles so inner cluster wheels stay 100% clear!
  const targetMap = new Map(resolvedTargets.map((t) => [t.id, t]));
  const bgNodes = [];
  const allocSmallNodes = [];
  const targetNodesSvg = [];

  for (const [id, n] of Object.entries(graph)) {
    if (isUnallocatableMastery(n) || !inView(n)) continue;
    const cx = tx(n.x), cy = ty(n.y);
    if (!allocated.has(id)) {
      const r = n.k === 2 ? 5 : n.k === 1 ? 3.4 : 1.7;
      bgNodes.push(`<circle cx="${cx}" cy="${cy}" r="${r}" class="${n.k >= 1 ? 'bg-notable' : 'bg-small'}" />`);
      continue;
    }
    if (id === startId) {
      targetNodesSvg.push(
        `<circle cx="${cx}" cy="${cy}" r="10.5" fill="rgba(223,184,107,0.28)" />` +
        `<circle cx="${cx}" cy="${cy}" r="7.5" fill="#dfb86b" stroke="#ffffff" stroke-width="1.8" />` +
        `<text x="${cx}" y="${cy + 3.5}" text-anchor="middle" fill="#0b0d10" font-size="9.5" font-weight="900">起</text>`
      );
    } else if (targetMap.has(id)) {
      const t = targetMap.get(id);
      const st = STAGE_STYLE[t.stage] || STAGE_STYLE[2];
      // Compact numbered dot right on the notable (r=7.2) — never hides neighboring cluster dots!
      targetNodesSvg.push(
        `<circle cx="${cx}" cy="${cy}" r="9.5" fill="${st.glow}" />` +
        `<circle cx="${cx}" cy="${cy}" r="7.2" fill="${st.color}" stroke="#0b0d10" stroke-width="1.6" />` +
        `<text x="${cx}" y="${cy + 3.5}" text-anchor="middle" fill="#0b0d10" font-size="10" font-weight="900">${t.order}</text>`
      );
    } else {
      const st = STAGE_STYLE[nodeStage.get(id)] || STAGE_STYLE[2];
      const r = n.k === 1 ? 4.8 : 3.2;
      allocSmallNodes.push(`<circle cx="${cx}" cy="${cy}" r="${r}" fill="${st.color}" stroke="#0b0d10" stroke-width="1.1" />`);
    }
  }

  // 4. Right-hand side legend panel (clean, ordered, ZERO overlap on the passive tree!)
  const panelX = MAP_W;
  const panelItems = [];
  let py = HEADER + 26;

  panelItems.push(`<text x="${panelX + 18}" y="${py}" fill="#dfb86b" font-size="15" font-weight="700">建議點法順序（照編號點）</text>`);
  py += 24;
  panelItems.push(
    `<circle cx="${panelX + 26}" cy="${py - 4}" r="7.5" fill="#dfb86b" stroke="#fff" stroke-width="1.4" />` +
    `<text x="${panelX + 26}" y="${py - 0.5}" text-anchor="middle" fill="#0b0d10" font-size="9" font-weight="900">起</text>` +
    `<text x="${panelX + 42}" y="${py}" fill="#fde68a" font-size="13" font-weight="700">${esc(className)} 職業起點 (Lv 1)</text>`
  );
  py += 26;

  for (const stNum of [1, 2, 3]) {
    const group = resolvedTargets.filter((t) => t.stage === stNum);
    if (!group.length) continue;
    const st = STAGE_STYLE[stNum];
    panelItems.push(
      `<rect x="${panelX + 14}" y="${py - 14}" width="${PANEL_W - 28}" height="24" rx="5" fill="${st.fill}" stroke="${st.color}" stroke-width="1" />` +
      `<line x1="${panelX + 22}" y1="${py - 2}" x2="${panelX + 40}" y2="${py - 2}" stroke="${st.color}" stroke-width="3.5" stroke-linecap="round" />` +
      `<text x="${panelX + 48}" y="${py + 2}" fill="${st.color}" font-size="12.5" font-weight="700">${esc(st.name)}</text>`
    );
    py += 30;
    for (const t of group) {
      const m = t.label.match(/^([^(]+?)\s*\(([^)]+)\)$/);
      const mainName = m ? m[1].trim() : t.label;
      const subDesc = m ? m[2].trim() : '';
      panelItems.push(
        `<circle cx="${panelX + 26}" cy="${py - 4}" r="8" fill="${st.color}" stroke="#0b0d10" stroke-width="1.4" />` +
        `<text x="${panelX + 26}" y="${py - 0.5}" text-anchor="middle" fill="#0b0d10" font-size="10.5" font-weight="900">${t.order}</text>` +
        `<text x="${panelX + 42}" y="${py - 1}" fill="#f1f5f9" font-size="13" font-weight="700">${esc(mainName)}</text>`
      );
      if (subDesc) {
        py += 17;
        panelItems.push(`<text x="${panelX + 42}" y="${py - 1}" fill="#9aa7b8" font-size="11.5">${esc(subDesc)}</text>`);
      }
      py += 26;
    }
    py += 8;
  }

  // Footnote inside panel
  panelItems.push(
    `<line x1="${panelX + 16}" y1="${H - 64}" x2="${W - 16}" y2="${H - 64}" stroke="#2a3342" stroke-width="1" />` +
    `<text x="${panelX + 18}" y="${H - 42}" fill="#94a3b8" font-size="11.5">小圓點＝過路必點節點（依階段分色）</text>` +
    `<text x="${panelX + 18}" y="${H - 22}" fill="#94a3b8" font-size="11.5">編號 1–${resolvedTargets.length}＝核心大點（完全無框遮擋圈內節點）</text>`
  );

  const pts = allocated.size - 1;
  const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
  <defs>
    <radialGradient id="bgGrad" cx="45%" cy="45%" r="75%">
      <stop offset="0%" stop-color="#13221a" />
      <stop offset="100%" stop-color="#0b0d10" />
    </radialGradient>
    <clipPath id="mapClip"><rect x="0" y="${HEADER}" width="${MAP_W}" height="${H - HEADER}" /></clipPath>
  </defs>
  <style>
    text { font-family: "Microsoft JhengHei", "Noto Sans TC", system-ui, sans-serif; }
    .bg-edge line, .bg-edge path { stroke: #202938; stroke-width: 1.1; fill: none; }
    .bg-small { fill: #2c3748; }
    .bg-notable { fill: #465872; }
  </style>
  <rect width="${W}" height="${H}" fill="url(#bgGrad)" rx="10" />
  <rect x="0" y="0" width="${W}" height="${HEADER}" fill="#11161f" />
  <line x1="0" y1="${HEADER}" x2="${W}" y2="${HEADER}" stroke="#2a3342" stroke-width="1" />
  <text x="22" y="32" fill="#dfb86b" font-size="19" font-weight="700">${esc(title || `${className} 天賦樹路線圖 (PoE2 1.0)`)}</text>
  <text x="22" y="56" fill="#9aa7b8" font-size="12.5">依點選順序連接：起 → 1 → 2 → … → ${resolvedTargets.length}（共 ${pts} 點 · 資料來源：GGG 官方 1.0 天賦樹真實座標 · 文字移至右側避免遮擋節點）</text>

  <g clip-path="url(#mapClip)">
    <g class="bg-edge">${bgEdges.join('')}</g>
    <g>${bgNodes.join('')}</g>
    <g>${fgGlow.join('')}</g>
    <g>${fgCore.join('')}</g>
    <g>${allocSmallNodes.join('')}</g>
    <g>${targetNodesSvg.join('')}</g>
  </g>

  <rect x="${panelX}" y="${HEADER}" width="${PANEL_W}" height="${H - HEADER}" fill="#10151e" />
  <line x1="${panelX}" y1="${HEADER}" x2="${panelX}" y2="${H}" stroke="#2a3342" stroke-width="1.2" />
  <g>${panelItems.join('')}</g>
</svg>
`;
  const absOut = path.isAbsolute(outFile) ? outFile : path.join(ROOT, outFile);
  writeText(absOut, svg);
  return { outFile: absOut, points: pts, edges: allocEdges.size, targets: resolvedTargets.length };
}
