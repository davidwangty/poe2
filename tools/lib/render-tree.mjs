// Render a real PoE2 1.0 passive skill tree route to a dark-theme SVG image
// using official GGG node coordinates, ordered stage routing, compact numbered nodes,
// and an unobstructed right-hand legend panel (zero labels covering passive clusters!).
import fs from 'node:fs';
import path from 'node:path';
import { DATA, ROOT, readJson, writeText } from './core.mjs';
import { routeTargets } from './tree-route.mjs';

const CLASS_START_ALIAS = {
  warrior: 'MARAUDER', marauder: 'MARAUDER',
  ranger: 'RANGER', huntress: 'RANGER',
  duelist: 'DUELIST', mercenary: 'DUELIST',
  witch: 'WITCH', sorceress: 'WITCH',
  templar: 'TEMPLAR', druid: 'TEMPLAR',
  shadow: 'SIX', monk: 'SIX',
};

const STAGE_STYLE = {
  1: { name: '階段 1：早期 Lv1–25', color: '#6fb7d6', glow: 'rgba(111,183,214,0.24)', fill: '#1a2830' },
  2: { name: '階段 2：中期 Lv26–45', color: '#93cc7c', glow: 'rgba(147,204,124,0.24)', fill: '#1f2a1a' },
  3: { name: '階段 3：後期 Lv46–70+', color: '#e39a4c', glow: 'rgba(227,154,76,0.24)', fill: '#33230f' },
};
// builds with weapon-set passives are coloured by weapon set instead of by stage: 1 = main tree, 2 = set I, 3 = set II
const WS_STYLE = {
  1: { ...STAGE_STYLE[1], name: '主樹：兩組武器都有效' },
  2: { ...STAGE_STYLE[3], name: '武器組 I 專用' },
  3: { ...STAGE_STYLE[2], name: '武器組 II 專用' },
};
const CLASS_ZH = { shadow: '暗影刺客', witch: '女巫', ranger: '遊俠', druid: '德魯伊' };

export function findStartId(graph, className) {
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
export function renderTreeSvg({ className, targets, outFile, title, synergyRe = null, stageNames = null }) {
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
      resolvedTargets.push({ id: String(t.nodeId), ws: t.ws, nodes: t.nodes, order: resolvedTargets.length + 1, stage, name: graph[String(t.nodeId)].n, label: t.label || t.zhName || graph[String(t.nodeId)].n });
      continue;
    }
    const ids = nameToIds.get(t.name.toLowerCase()) || [];
    if (!ids.length) { console.warn(`  ⚠ notable not found in tree: ${t.name}`); continue; }
    const s = graph[startId];
    ids.sort((a, b) => Math.hypot(graph[a].x - s.x, graph[a].y - s.y) - Math.hypot(graph[b].x - s.x, graph[b].y - s.y));
    const stage = t.stage || (idx < Math.ceil(targets.length / 3) ? 1 : idx < Math.ceil((targets.length * 2) / 3) ? 2 : 3);
    resolvedTargets.push({ id: ids[0], ws: t.ws, nodes: t.nodes, order: resolvedTargets.length + 1, stage, name: graph[ids[0]].n, label: t.label || graph[ids[0]].n });
  }

  // Ordered routing: connect targets in exact leveling sequence (1 -> 2 -> 3 ...)
  const allocated = new Set([startId]);
  const nodeStage = new Map([[startId, 0]]);
  const allocEdges = new Map();
  // Same shared router as the interactive tree data → SVG and interactive tree always match
  // (main tree + optional weapon-set targets via t.ws).
  const R = routeTargets(graph, startId, resolvedTargets, synergyRe, ovMap);
  const byWs = resolvedTargets.some((t) => t.ws), STYLE = byWs ? WS_STYLE : STAGE_STYLE;
  const groupOf = (stage, ws) => ws === 3 && byWs ? groupOf(stage, 0) : (byWs ? (ws || 0) + 1 : stage);
  for (const { id, t } of R.order) { allocated.add(id); if (!nodeStage.has(id)) nodeStage.set(id, groupOf(t.stage, R.scope.get(id))); }
  for (const e of R.edges) {
    const k = e.a < e.b ? `${e.a}|${e.b}` : `${e.b}|${e.a}`;
    if (!allocEdges.has(k)) allocEdges.set(k, { a: e.a, b: e.b, stage: groupOf(e.t.stage, e.ws), ws: e.ws });
  }

  // Layout: left map canvas (unobstructed) + right side legend panel
  // more than 14 targets: two legend columns, and the picture grows until every entry fits
  const dense = resolvedTargets.length > 14, ROW = dense ? 37 : 43, COLS = dense ? 2 : 1;
  const W = 1360, HEADER = 74, PANEL_W = dense ? 500 : 360, COL_W = PANEL_W / COLS;
  const groups = [1, 2, 3].filter((st) => resolvedTargets.some((t) => groupOf(t.stage, t.ws) === st)).length;
  const H = Math.max(840, HEADER + 130 + Math.ceil((resolvedTargets.length * ROW + groups * 34) / COLS) + 60);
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
  for (const { a, b, stage, ws } of allocEdges.values()) {
    const st = STYLE[stage] || STYLE[2];
    fgGlow.push(edgeSvg(a, b, ` stroke="${st.glow}" stroke-width="6.5" stroke-linecap="round"`));
    fgCore.push(edgeSvg(a, b, ` stroke="${st.color}" stroke-width="2.6" stroke-linecap="round"${ws === 2 ? ' stroke-dasharray="2 6"' : ws === 1 ? ' stroke-dasharray="9 5"' : ''}`));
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
        `<circle cx="${cx}" cy="${cy}" r="7.5" fill="#d4b679" stroke="#ffffff" stroke-width="1.8" />` +
        `<text x="${cx}" y="${cy + 3.5}" text-anchor="middle" fill="#161412" font-size="9.5" font-weight="900">起</text>`
      );
    } else if (targetMap.has(id)) {
      const t = targetMap.get(id);
      const st = STYLE[groupOf(t.stage, t.ws)] || STYLE[2];
      // Compact numbered dot right on the notable (r=7.2) — never hides neighboring cluster dots!
      targetNodesSvg.push(
        `<circle cx="${cx}" cy="${cy}" r="9.5" fill="${st.glow}" />` +
        `<circle cx="${cx}" cy="${cy}" r="7.2" fill="${st.color}" stroke="#161412" stroke-width="1.6" />` +
        `<text x="${cx}" y="${cy + 3.5}" text-anchor="middle" fill="#161412" font-size="10" font-weight="900">${t.order}</text>`
      );
    } else {
      const st = STYLE[nodeStage.get(id)] || STYLE[2];
      const r = n.k === 1 ? 4.8 : 3.2;
      allocSmallNodes.push(`<circle cx="${cx}" cy="${cy}" r="${r}" fill="${st.color}" stroke="#161412" stroke-width="1.1" />`);
    }
  }

  // 4. Right-hand side legend panel (clean, ordered, ZERO overlap on the passive tree!)
  const panelX = MAP_W;
  const panelItems = [];
  const top = HEADER + 76, bottom = H - 84;
  let col = 0, py = top;
  const colX = () => panelX + col * COL_W;
  const room = (h) => { if (py + h > bottom && col < COLS - 1) { col++; py = top; } };

  panelItems.push(`<text x="${panelX + 18}" y="${HEADER + 26}" fill="#d4b679" font-size="15" font-weight="700">點法順序（照編號）</text>`);
  panelItems.push(
    `<circle cx="${panelX + 26}" cy="${HEADER + 46}" r="7.5" fill="#d4b679" stroke="#ded7cb" stroke-width="1.2" />` +
    `<text x="${panelX + 26}" y="${HEADER + 49.5}" text-anchor="middle" fill="#161412" font-size="9" font-weight="900">起</text>` +
    `<text x="${panelX + 42}" y="${HEADER + 50}" fill="#ded7cb" font-size="13">${esc(CLASS_ZH[className?.toLowerCase()] || className)}起點</text>`
  );

  for (const stNum of [1, 2, 3]) {
    const group = resolvedTargets.filter((t) => groupOf(t.stage, t.ws) === stNum);
    if (!group.length) continue;
    const st = STYLE[stNum];
    room(34 + ROW);
    panelItems.push(
      `<rect x="${colX() + 12}" y="${py - 14}" width="${COL_W - 24}" height="24" fill="${st.fill}" stroke="${st.color}" stroke-width="1" />` +
      `<text x="${colX() + 22}" y="${py + 3}" fill="${st.color}" font-size="12.5" font-weight="700">${esc((!byWs && stageNames?.[stNum]) || st.name)}</text>`
    );
    py += 32;
    for (const t of group) {
      const m = t.label.match(/^([^(]+?)\s*\(([^)]+)\)$/);
      const mainName = m ? m[1].trim() : t.label;
      const subDesc = m ? m[2].trim() : '';
      room(ROW - 8);
      panelItems.push(
        `<circle cx="${colX() + 26}" cy="${py - 4}" r="8.5" fill="${st.color}" stroke="#161412" stroke-width="1.2" />` +
        `<text x="${colX() + 26}" y="${py - 0.3}" text-anchor="middle" fill="#161412" font-size="10.5" font-weight="900">${t.order}</text>` +
        `<text x="${colX() + 42}" y="${py}" fill="#ded7cb" font-size="13" font-weight="700">${esc(mainName)}</text>` +
        (subDesc ? `<text x="${colX() + 42}" y="${py + 15}" fill="#9a9082" font-size="11.5">${esc(subDesc)}</text>` : '')
      );
      py += ROW;
    }
    py += 4;
  }

  // Footnote inside panel
  const wsNote = byWs ? '顏色＝武器組。長虛線＝武器組 I 的點，短虛線＝武器組 II 的點' : '小圓點＝路過必點的小點（依階段分色）';
  panelItems.push(
    `<line x1="${panelX + 16}" y1="${H - 56}" x2="${W - 16}" y2="${H - 56}" stroke="#3d342b" stroke-width="1" />` +
    `<text x="${panelX + 18}" y="${H - 35}" fill="#9a9082" font-size="11.5">${wsNote}</text>` +
    `<text x="${panelX + 18}" y="${H - 16}" fill="#9a9082" font-size="11.5">編號 1–${resolvedTargets.length}＝大點；沒有編號的小圓點是路上的小點</text>`
  );

  const pts = R.points;
  const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
  <defs>
    <radialGradient id="bgGrad" cx="45%" cy="45%" r="75%">
      <stop offset="0%" stop-color="#1e1b18" />
      <stop offset="100%" stop-color="#161412" />
    </radialGradient>
    <clipPath id="mapClip"><rect x="0" y="${HEADER}" width="${MAP_W}" height="${H - HEADER}" /></clipPath>
  </defs>
  <style>
    text { font-family: "Microsoft JhengHei", "Noto Sans TC", system-ui, sans-serif; }
    .bg-edge line, .bg-edge path { stroke: #2f2822; stroke-width: 1.1; fill: none; }
    .bg-small { fill: #453b31; }
    .bg-notable { fill: #6b5c4a; }
  </style>
  <rect width="${W}" height="${H}" fill="url(#bgGrad)" />
  <rect x="0" y="0" width="${W}" height="${HEADER}" fill="#1e1b18" />
  <line x1="0" y1="${HEADER}" x2="${W}" y2="${HEADER}" stroke="#3d342b" stroke-width="1" />
  <text x="22" y="32" fill="#d4b679" font-size="19" font-weight="700">${esc(title || `${className} 天賦樹路線圖 (PoE2 1.0)`)}</text>
  <text x="22" y="56" fill="#9a9082" font-size="12.5">依點選順序連接：起 → 1 → 2 → … → ${resolvedTargets.length}（共 ${pts} 點 · 座標來自 GGG 官方天賦樹）</text>

  <g clip-path="url(#mapClip)">
    <g class="bg-edge">${bgEdges.join('')}</g>
    <g>${bgNodes.join('')}</g>
    <g>${fgGlow.join('')}</g>
    <g>${fgCore.join('')}</g>
    <g>${allocSmallNodes.join('')}</g>
    <g>${targetNodesSvg.join('')}</g>
  </g>

  <rect x="${panelX}" y="${HEADER}" width="${PANEL_W}" height="${H - HEADER}" fill="#1b1815" />
  <line x1="${panelX}" y1="${HEADER}" x2="${panelX}" y2="${H}" stroke="#3d342b" stroke-width="1.2" />
  <g>${panelItems.join('')}</g>
</svg>
`;
  const absOut = path.isAbsolute(outFile) ? outFile : path.join(ROOT, outFile);
  writeText(absOut, svg);
  return { outFile: absOut, points: pts, edges: allocEdges.size, targets: resolvedTargets.length };
}
