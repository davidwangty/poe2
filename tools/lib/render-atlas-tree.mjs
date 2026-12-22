// Render official PoE2 1.0 Atlas Passive Skill Trees (Core 75-pt + 5 League Sub-Trees)
// directly from official PoE2DB/GGG 1.0 coordinates (data/tree/atlas-1.0-tw.json & atlas-1.0-en.json)
// into crisp dark-theme SVGs with numbered nodes, glowing routes, and unobstructed right-hand legend panels.
import fs from 'node:fs';
import path from 'node:path';
import { DATA, ROOT, readJson, writeText } from './core.mjs';

const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const cleanStat = (s) => String(s || '').replace(/\[([^|\]]+)\|([^\]]+)\]/g, '$2').replace(/\[([^\]]+)\]/g, '$1').replace(/\n/g, ' · ');

const STAGE_STYLE = {
  1: { label: '階段 1：開荒起步（1–12 點）', color: '#38bdf8', glow: 'rgba(56,189,248,0.24)', fill: '#0b2538' },
  2: { label: '階段 2：直衝三大核心（13–24 點）', color: '#4ade80', glow: 'rgba(74,222,128,0.24)', fill: '#0a2919' },
  3: { label: '階段 3：後期補滿全樹（25–75 點）', color: '#f59e0b', glow: 'rgba(245,158,11,0.22)', fill: '#2d1c06' },
};

function loadAtlas() {
  const en = readJson(path.join(DATA, 'tree', 'atlas-1.0-en.json'));
  const tw = readJson(path.join(DATA, 'tree', 'atlas-1.0-tw.json'));
  const radii = en.constants.orbitRadii;
  const perOrbit = en.constants.skillsPerOrbit;

  const pos = {};
  const adj = {};
  const edgeMeta = new Map();

  for (const [id, n] of Object.entries(en.nodes)) {
    if (id === 'root') continue;
    const g = en.groups[String(n.group)];
    const r = radii[n.orbit] || 0;
    let x = g ? g.x : 0;
    let y = g ? g.y : 0;
    if (r > 0 && g) {
      const total = perOrbit[n.orbit] || 1;
      const angle = (2 * Math.PI * n.orbitIndex) / total;
      x = g.x + r * Math.sin(angle);
      y = g.y - r * Math.cos(angle);
    }
    pos[id] = { x, y, group: n.group, orbit: n.orbit };
    if (!adj[id]) adj[id] = new Set();
    for (const c of n.connections || []) {
      const to = String(c.id ?? c.to);
      if (to === 'root' || !en.nodes[to]) continue;
      adj[id].add(to);
      if (!adj[to]) adj[to] = new Set();
      adj[to].add(id);
      const k = id < to ? `${id}|${to}` : `${to}|${id}`;
      if (!edgeMeta.has(k)) edgeMeta.set(k, { a: id, b: to, orbit: c.orbit || 0 });
    }
  }
  return { en, tw, pos, adj, edgeMeta, radii };
}

function getComponent(adj, startId) {
  const vis = new Set([startId]);
  const q = [startId];
  while (q.length) {
    const u = q.shift();
    for (const v of adj[u] || []) {
      if (!vis.has(v)) { vis.add(v); q.push(v); }
    }
  }
  return vis;
}

function routeOrdered(adj, startId, targets) {
  const allocated = new Set([startId]);
  const nodeStage = new Map([[startId, 0]]);
  const allocEdges = new Map();

  for (const t of targets) {
    const tid = String(t.id);
    if (!adj[tid]) { console.warn(`  ⚠ node ${tid} not found`); continue; }
    if (allocated.has(tid)) continue;
    // Multi-source BFS from all currently allocated nodes to tid
    const prev = new Map();
    const q = [];
    for (const s of allocated) { prev.set(s, null); q.push(s); }
    let found = false;
    while (q.length && !found) {
      const u = q.shift();
      for (const v of adj[u] || []) {
        if (!prev.has(v)) {
          prev.set(v, u);
          if (v === tid) { found = true; break; }
          q.push(v);
        }
      }
    }
    if (!found) { console.warn(`  ⚠ unreachable node ${tid}`); continue; }
    const pathIds = [];
    let cur = tid;
    while (cur !== null && !allocated.has(cur)) {
      pathIds.push(cur);
      cur = prev.get(cur);
    }
    const anchor = cur;
    pathIds.reverse();
    let from = anchor;
    for (const id of pathIds) {
      allocated.add(id);
      if (!nodeStage.has(id)) nodeStage.set(id, t.stage || 1);
      const k = from < id ? `${from}|${id}` : `${id}|${from}`;
      if (!allocEdges.has(k)) allocEdges.set(k, { a: from, b: id, stage: t.stage || 1 });
      from = id;
    }
  }
  return { allocated, nodeStage, allocEdges };
}

function renderOneAtlasSvg({ atlas, startId, title, subtitle, targets, outFile, stageLabels = null, accentColor = null, showAllLabels = false }) {
  const { en, tw, pos, adj, edgeMeta, radii } = atlas;
  const comp = getComponent(adj, startId);
  // Exclude DNT placeholder node 15391 if present
  comp.delete('15391');

  const { allocated, nodeStage, allocEdges } = routeOrdered(adj, startId, targets);
  const targetMap = new Map(targets.map((t, i) => [String(t.id), { ...t, order: i + 1 }]));

  const W = 1440, H = 960, HEADER = accentColor ? 78 : 104, PANEL_W = 445;
  const MAP_W = W - PANEL_W;

  let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
  for (const id of comp) {
    const p = pos[id];
    if (p.x < minX) minX = p.x;
    if (p.x > maxX) maxX = p.x;
    if (p.y < minY) minY = p.y;
    if (p.y > maxY) maxY = p.y;
  }
  const spanX = Math.max(400, maxX - minX);
  const spanY = Math.max(400, maxY - minY);
  const padX = spanX * 0.13;
  const padY = spanY * 0.11;
  minX -= padX; maxX += padX; minY -= padY; maxY += padY;

  const scale = Math.min((MAP_W - 44) / (maxX - minX), (H - HEADER - 44) / (maxY - minY));
  const offX = (MAP_W - (maxX - minX) * scale) / 2;
  const offY = HEADER + (H - HEADER - (maxY - minY) * scale) / 2;
  const sx = (x) => +(offX + (x - minX) * scale).toFixed(1);
  const sy = (y) => +(offY + (y - minY) * scale).toFixed(1);

  const stageColor = (st) => accentColor || (STAGE_STYLE[st] || STAGE_STYLE[1]).color;
  const stageGlow = (st) => accentColor ? `${accentColor}40` : (STAGE_STYLE[st] || STAGE_STYLE[1]).glow;
  const stageFill = (st) => accentColor ? '#1b1712' : (STAGE_STYLE[st] || STAGE_STYLE[1]).fill;

  function edgePath(a, b) {
    const pa = pos[a], pb = pos[b];
    const x1 = sx(pa.x), y1 = sy(pa.y), x2 = sx(pb.x), y2 = sy(pb.y);
    if (pa.group === pb.group && pa.orbit === pb.orbit && pa.orbit > 0) {
      const g = en.groups[String(pa.group)];
      const r = (radii[pa.orbit] || 0) * scale;
      if (g && r > 4) {
        const cx = sx(g.x), cy = sy(g.y);
        const a1 = Math.atan2(y1 - cy, x1 - cx);
        const a2 = Math.atan2(y2 - cy, x2 - cx);
        let d = a2 - a1;
        while (d > Math.PI) d -= 2 * Math.PI;
        while (d < -Math.PI) d += 2 * Math.PI;
        if (Math.abs(d) > 0.04 && Math.abs(d) < Math.PI * 0.92) {
          const sweep = d > 0 ? 1 : 0;
          return `M ${x1} ${y1} A ${r.toFixed(1)} ${r.toFixed(1)} 0 0 ${sweep} ${x2} ${y2}`;
        }
      }
    }
    return `M ${x1} ${y1} L ${x2} ${y2}`;
  }

  const out = [];
  out.push(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">`);
  out.push(`<defs>
  <radialGradient id="bgGrad" cx="38%" cy="52%" r="65%">
    <stop offset="0%" stop-color="#1a181f"/>
    <stop offset="100%" stop-color="#0b0d11"/>
  </radialGradient>
  <clipPath id="mapClip"><rect x="0" y="${HEADER}" width="${MAP_W}" height="${H - HEADER}"/></clipPath>
</defs>`);
  out.push(`<rect width="${W}" height="${H}" fill="url(#bgGrad)"/>`);

  // Header bar
  out.push(`<rect x="0" y="0" width="${W}" height="${HEADER}" fill="#12141a"/>`);
  out.push(`<line x1="0" y1="${HEADER}" x2="${W}" y2="${HEADER}" stroke="#2c3342" stroke-width="1.2"/>`);
  out.push(`<text x="24" y="33" fill="#e2c27d" font-size="20" font-weight="700" font-family="Microsoft JhengHei, PingFang TC, sans-serif">${esc(title)}</text>`);
  out.push(`<text x="24" y="57" fill="#9aa7b8" font-size="13" font-family="Microsoft JhengHei, PingFang TC, sans-serif">${esc(subtitle)}</text>`);

  // Stage legend pills on dedicated row 3 of header (zero overlap with title/subtitle)
  if (!accentColor) {
    let lx = 24;
    for (const st of [1, 2, 3]) {
      const s = STAGE_STYLE[st];
      const lbl = (stageLabels && stageLabels[st]) || s.label;
      const bw = Math.max(170, lbl.length * 11 + 32);
      out.push(`<rect x="${lx}" y="66" width="${bw}" height="26" rx="6" fill="${s.fill}" stroke="${s.color}" stroke-width="1.2"/>`);
      out.push(`<circle cx="${lx + 14}" cy="79" r="5" fill="${s.color}"/>`);
      out.push(`<text x="${lx + 26}" y="83.5" fill="#e6ebf2" font-size="12" font-weight="700" font-family="Microsoft JhengHei, sans-serif">${esc(lbl)}</text>`);
      lx += bw + 10;
    }
  }

  // Map layer
  out.push(`<g clip-path="url(#mapClip)">`);

  // 1. Unallocated background edges
  for (const [k, e] of edgeMeta.entries()) {
    if (!comp.has(e.a) || !comp.has(e.b)) continue;
    if (allocEdges.has(k)) continue;
    out.push(`<path d="${edgePath(e.a, e.b)}" fill="none" stroke="#2c3445" stroke-width="1.8" stroke-linecap="round"/>`);
  }

  // 2. Allocated edges (two-layer glow, no SVG filter)
  for (const e of allocEdges.values()) {
    const d = edgePath(e.a, e.b);
    out.push(`<path d="${d}" fill="none" stroke="${stageGlow(e.stage)}" stroke-width="9" stroke-linecap="round"/>`);
    out.push(`<path d="${d}" fill="none" stroke="${stageColor(e.stage)}" stroke-width="3" stroke-linecap="round"/>`);
  }

  // 3. Background unallocated nodes
  for (const id of comp) {
    if (allocated.has(id)) continue;
    const n = en.nodes[id];
    const p = pos[id];
    const cx = sx(p.x), cy = sy(p.y);
    const isKey = !!n.isKeystone;
    const isNot = !!n.isNotable;
    const r = isKey ? 10.5 : isNot ? 8.5 : 5;
    if (isKey) {
      out.push(`<polygon points="${cx},${cy-r} ${cx+r},${cy} ${cx},${cy+r} ${cx-r},${cy}" fill="#171b24" stroke="#475569" stroke-width="1.4"/>`);
    } else {
      out.push(`<circle cx="${cx}" cy="${cy}" r="${r}" fill="#171b24" stroke="${isNot ? '#475569' : '#334155'}" stroke-width="${isNot ? 1.4 : 1}"/>`);
    }
    if (showAllLabels && (isKey || isNot)) {
      const zh = tw.nodes[id]?.name || n.name || '';
      out.push(`<text x="${cx}" y="${cy + r + 11}" text-anchor="middle" fill="#64748b" font-size="9.5" font-family="Microsoft JhengHei, sans-serif">${esc(zh)}</text>`);
    }
  }

  // 4. Allocated non-target transit nodes
  for (const id of allocated) {
    if (id === startId || targetMap.has(id)) continue;
    const n = en.nodes[id];
    const p = pos[id];
    const cx = sx(p.x), cy = sy(p.y);
    const st = nodeStage.get(id) || 1;
    const isKey = !!n.isKeystone;
    const isNot = !!n.isNotable;
    const r = isKey ? 11.5 : isNot ? 9.5 : 6;
    if (isKey) {
      out.push(`<polygon points="${cx},${cy-r} ${cx+r},${cy} ${cx},${cy+r} ${cx-r},${cy}" fill="${stageFill(st)}" stroke="${stageColor(st)}" stroke-width="2"/>`);
    } else {
      out.push(`<circle cx="${cx}" cy="${cy}" r="${r}" fill="${stageFill(st)}" stroke="${stageColor(st)}" stroke-width="2"/>`);
    }
  }

  // 5. Start node
  {
    const p = pos[startId];
    const cx = sx(p.x), cy = sy(p.y);
    out.push(`<circle cx="${cx}" cy="${cy}" r="18" fill="rgba(226,194,125,0.22)"/>`);
    out.push(`<circle cx="${cx}" cy="${cy}" r="13.5" fill="#2a2112" stroke="#e2c27d" stroke-width="2.5"/>`);
    out.push(`<text x="${cx}" y="${cy + 4.5}" text-anchor="middle" fill="#fde68a" font-size="12" font-weight="700" font-family="Microsoft JhengHei, sans-serif">起</text>`);
  }

  // 6. Numbered target nodes + collision-aware labels
  const placedLabels = [];
  for (const [id, t] of targetMap.entries()) {
    const n = en.nodes[id];
    const p = pos[id];
    if (!p) continue;
    const cx = sx(p.x), cy = sy(p.y);
    const st = t.stage || 1;
    const col = stageColor(st);
    const r = n.isKeystone ? 15.5 : 13.5;
    out.push(`<circle cx="${cx}" cy="${cy}" r="${r + 5}" fill="${stageGlow(st)}"/>`);
    if (n.isKeystone) {
      out.push(`<polygon points="${cx},${cy-r} ${cx+r},${cy} ${cx},${cy+r} ${cx-r},${cy}" fill="${stageFill(st)}" stroke="${col}" stroke-width="2.4"/>`);
    } else {
      out.push(`<circle cx="${cx}" cy="${cy}" r="${r}" fill="${stageFill(st)}" stroke="${col}" stroke-width="2.4"/>`);
    }
    out.push(`<text x="${cx}" y="${cy + 4.5}" text-anchor="middle" fill="#ffffff" font-size="12" font-weight="700" font-family="Consolas, Microsoft JhengHei, sans-serif">${t.order}</text>`);
    if (t.tagOnMap) {
      const zh = tw.nodes[id]?.name || n.name;
      let ly = cy - r - 6;
      const lw = zh.length * 11 + 10;
      const collides = (x, y) => placedLabels.some((b) => Math.abs(b.x - x) < (b.w + lw) / 2 && Math.abs(b.y - y) < 15);
      if (collides(cx, ly)) ly = cy + r + 14;
      if (collides(cx, ly)) ly = cy - r - 20;
      placedLabels.push({ x: cx, y: ly, w: lw });
      out.push(`<rect x="${(cx - lw / 2).toFixed(1)}" y="${(ly - 11).toFixed(1)}" width="${lw}" height="14" rx="3" fill="rgba(11,13,17,0.82)"/>`);
      out.push(`<text x="${cx}" y="${ly}" text-anchor="middle" fill="${col}" font-size="10.8" font-weight="700" font-family="Microsoft JhengHei, sans-serif">${esc(zh)}</text>`);
    }
  }
  out.push(`</g>`);

  // Right-hand unobstructed legend panel
  const px = MAP_W;
  out.push(`<rect x="${px}" y="${HEADER}" width="${PANEL_W}" height="${H - HEADER}" fill="#11141c"/>`);
  out.push(`<line x1="${px}" y1="${HEADER}" x2="${px}" y2="${H}" stroke="#2c3342" stroke-width="1.4"/>`);

  const allocPts = allocated.size - 1;
  out.push(`<text x="${px + 18}" y="${HEADER + 28}" fill="#e2c27d" font-size="15" font-weight="700" font-family="Microsoft JhengHei, sans-serif">推薦優先點法順序（已標路線 ${allocPts} 點 / 本樹共 ${comp.size - 1} 點）</text>`);
  out.push(`<line x1="${px + 18}" y1="${HEADER + 38}" x2="${W - 18}" y2="${HEADER + 38}" stroke="#262e3d" stroke-width="1"/>`);

  const rowArea = H - HEADER - 56;
  const rowH = Math.min(44, Math.max(33, Math.floor(rowArea / Math.max(targets.length, 1))));
  let ry = HEADER + 54;
  for (let i = 0; i < targets.length; i++) {
    const t = targets[i];
    const id = String(t.id);
    const st = t.stage || 1;
    const col = stageColor(st);
    const zh = tw.nodes[id]?.name || '';
    const enName = en.nodes[id]?.name || '';
    const isChoice = en.nodes[id]?.isMultipleChoiceVariant ? ' [多選一]' : '';
    const note = t.note || (tw.nodes[id]?.stats || []).map(cleanStat).join(' · ').slice(0, 38);

    out.push(`<circle cx="${px + 29}" cy="${ry + 6}" r="10.5" fill="${stageFill(st)}" stroke="${col}" stroke-width="1.8"/>`);
    out.push(`<text x="${px + 29}" y="${ry + 10}" text-anchor="middle" fill="#ffffff" font-size="10.5" font-weight="700" font-family="Consolas, sans-serif">${i + 1}</text>`);
    out.push(`<text x="${px + 47}" y="${ry + 5}" fill="#f1f5f9" font-size="12.2" font-weight="700" font-family="Microsoft JhengHei, sans-serif">${esc(zh)} <tspan fill="#94a3b8" font-weight="400" font-size="10.5">(${esc(enName)})${esc(isChoice)}</tspan></text>`);
    out.push(`<text x="${px + 47}" y="${ry + 20}" fill="${col}" font-size="10.5" font-family="Microsoft JhengHei, sans-serif">${esc(note)}</text>`);
    ry += rowH;
  }

  out.push(`<text x="${px + 18}" y="${H - 12}" fill="#64748b" font-size="10.5" font-family="Microsoft JhengHei, sans-serif">座標與雙語名稱 100% 來自 PoE2 1.0 官方輿圖天賦樹資料（菱形 = 關鍵天賦 / 圓形 = 顯著天賦）</text>`);
  out.push(`</svg>`);

  writeText(outFile, out.join('\n'));
  console.log(`  Wrote ${path.relative(ROOT, outFile)} (${targets.length} targets, ${allocPts}/${comp.size - 1} pts)`);
}

export function renderAllAtlasTrees() {
  const atlas = loadAtlas();
  const outDir = path.join(ROOT, 'kb', '05-endgame', 'assets');
  fs.mkdirSync(outDir, { recursive: true });

  // 1. Core 75-Point Atlas Tree
  renderOneAtlasSvg({
    atlas,
    startId: '25703',
    title: 'PoE2 1.0 主輿圖天賦樹（75 點核心進階路線圖）',
    subtitle: '起點由下往上推進：綠藍拓荒搶神殿與換界石 → 綠線直衝三大必拿碑牌核心 → 橘線補滿全樹（多選一節點可隨時免費切換）',
    stageLabels: {
      1: '1. 開荒搶換界石＆稀有怪',
      2: '2. 直衝三大核心＆雙柱',
      3: '3. 後期補滿全樹',
    },
    targets: [
      // Stage 1: Early Sustain & Speed + Rare Engine
      { id: 43159, stage: 1, tagOnMap: true, note: '神殿 +300%（Fubgun 推拓荒免費加速保命）' },
      { id: 56321, stage: 1, note: '神殿增益時間/效果 +50%' },
      { id: 23851, stage: 1, tagOnMap: true, note: '+110% 魔法怪 · 掉輻照碑牌 · 頭目換界石 +10%' },
      { id: 10745, stage: 1, tagOnMap: true, note: '精髓 +300% · 15% 額外精髓（拓荒零成本外快）' },
      { id: 53033, stage: 1, note: '50% 精髓額外稀有怪 · 崇高可額外加精髓' },
      { id: 46509, stage: 1, tagOnMap: true, note: '★ +75% 稀有怪 · 複製 1 稀有 · 頭目換界石 +10%' },
      { id: 59620, stage: 1, tagOnMap: true, note: '★ 稀有怪 +1 詞綴(+100%稀有度) · 頭目換界石 +10%' },
      { id: 21512, stage: 1, tagOnMap: true, note: '★ 稀有怪 +1 詞綴(+100%稀有度) · 頭目換界石 +10%' },
      { id: 64838, stage: 1, note: '稀有怪加成（開荒選安全掉落，畢業再增難度）' },
      { id: 16758, stage: 1, note: '前期選物品稀有度/怪群，畢業再切怪物強度' },
      // Stage 2: Beeline the 3 Endgame Cores + Matriarch/Patriarch
      { id: 52081, stage: 2, note: '已淨化區 +8 群怪 · 有機率掉落破裂石 (1.64D)' },
      { id: 58273, stage: 2, tagOnMap: true, note: '★ 影片核心#1：碑牌升稀有+1詞 · 卓越基底 · 換界石+15%' },
      { id: 39067, stage: 2, note: '城市 75% 雙稀有怪 · 怪群大小 +6%' },
      { id: 45829, stage: 2, tagOnMap: true, note: '★ 影片核心#2：額外多插 1 枚碑牌(共4格) · 城市加成' },
      { id: 56668, stage: 2, tagOnMap: true, note: '★ 頭目掉量 +15% · 稀有度 +12% · 每碑牌 +5% 效果' },
      { id: 23554, stage: 2, tagOnMap: true, note: '★ 影片核心#3：8% 不耗碑牌 · 異常王 15% 掉族裔輔助' },
      { id: 29194, stage: 2, tagOnMap: true, note: '★ 每碑牌 +3% 換界石詞綴效果 · 傳奇怪稀有度 +18%' },
      // Stage 3: Complete key remaining pillars
      { id: 1621,  stage: 3, tagOnMap: true, note: '頭目稀有度 +20% · 強力頭目掉總督碑牌 · 換界石+10%' },
      { id: 13897, stage: 3, note: '頭目圖 20% 含腐化 · 腐化區稀有怪詞綴 +65%' },
      { id: 28472, stage: 3, note: '城市城塞入侵 · 人形怪卓越物品 +30%' },
      { id: 50672, stage: 3, note: '20% 嚴密保險箱 · 每條詞綴 +2% 物品數量' },
    ],
    outFile: path.join(outDir, 'atlas-core-tree-1.0.svg'),
  });

  // 2. Abyss Sub-Tree (S-Tier Steady Currency)
  renderOneAtlasSvg({
    atlas,
    startId: '63227',
    accentColor: '#4ade80',
    showAllLabels: false,
    title: '深淵 (Abyss) 機制小樹 — S 級最穩高收益推薦點法',
    subtitle: '核心目標：堆滿坑洞數＋深淵稀有怪詞綴＋遠古褻瀆通貨（特克羅德的邪眼 20.7D / 古老顎骨 3.94D）',
    targets: [
      { id: 6847,  stage: 1, tagOnMap: true, note: '深淵含有額外 1 個坑洞（必點起手）' },
      { id: 53609, stage: 1, tagOnMap: true, note: '30%/20%/10% 機率再多 2–4 個坑洞（怪海暴增）' },
      { id: 3570,  stage: 1, tagOnMap: true, note: '換界石詞綴套用至無盡深淵 · 碑牌 +25% 巫妖/深淵詞綴' },
      { id: 25524, stage: 1, tagOnMap: true, note: '★ 增加 50% 找到深淵物品（邪眼／骨頭）機率' },
      { id: 41515, stage: 1, tagOnMap: true, note: '★ 增加 25% 找到遠古褻瀆通貨機率（顎骨/鎖骨 2–4D）' },
      { id: 64878, stage: 1, tagOnMap: true, note: 'Lv 78+ 無盡深淵 25% 含頭目 · 王房旁出烏拉曼坑洞' },
      { id: 46056, stage: 1, tagOnMap: true, note: '增加 25% 深淵生成的怪物數量' },
      { id: 43434, stage: 1, tagOnMap: true, note: '★ +100% 深淵詞綴與巫妖詞綴機率（掉寶核心）' },
      { id: 59874, stage: 1, tagOnMap: true, note: '深淵掉落 T5 稀有裝必帶一條褻瀆詞綴' },
      { id: 43912, stage: 1, tagOnMap: true, note: '水井之心珠寶 5% 機率多 1 條褻瀆詞綴' },
    ],
    outFile: path.join(outDir, 'atlas-abyss-1.0.svg'),
  });

  // 3. Expedition Sub-Tree (S-Tier Low Investment Starter)
  renderOneAtlasSvg({
    atlas,
    startId: '25844',
    accentColor: '#38bdf8',
    showAllLabels: false,
    title: '死境探險 (Expedition) 機制小樹 — S 級零門檻拓荒首選',
    subtitle: '核心目標：炸藥強化＋符文詞綴疊層＋探險日誌與完美熔劑 (16.34D)（Fubgun 拓荒首推路線）',
    targets: [
      { id: 12090, stage: 1, tagOnMap: true, note: '選擇額外維里西姆遺物或探險機率 [多選一]' },
      { id: 182,   stage: 1, tagOnMap: true, note: '★ 強化探險與大型探險炸藥（爆破範圍／數量核心）' },
      { id: 51877, stage: 1, tagOnMap: true, note: '為符文詞綴選擇額外加成 [多選一]' },
      { id: 2098,  stage: 1, tagOnMap: true, note: '每完成 1 個遺物 +50% 怪物稀有度（越後面越肥）' },
      { id: 11295, stage: 1, tagOnMap: true, note: '★ 大型探險最多 3 詞綴且 +1 區域等級' },
      { id: 52933, stage: 1, tagOnMap: true, note: '額外 +1 炸藥或維里西姆遺物 [多選一]' },
      { id: 11918, stage: 1, tagOnMap: true, note: '★ 符文怪每有 1 條詞綴 +50% 掉落探險日誌機率' },
      { id: 42673, stage: 1, tagOnMap: true, note: '放大後續遺物疊加符文詞綴的收益 [多選一]' },
    ],
    outFile: path.join(outDir, 'atlas-expedition-1.0.svg'),
  });

  // 4. Ritual Sub-Tree (A-Tier Jackpot Omen Farming)
  renderOneAtlasSvg({
    atlas,
    startId: '18887',
    accentColor: '#c084fc',
    showAllLabels: false,
    title: '祭祀 (Ritual) 機制小樹 — A 級不吃打寶裝・高價徵兆樂透',
    subtitle: '核心目標：多一次重骰＋王后的祭祀 (+10 預兆)＋無名之儀（混沌數量之兆 30.5D / 光明之兆 12.89D）',
    targets: [
      { id: 62548, stage: 1, tagOnMap: true, note: '★ 祭祀神壇可額外重骰恩惠之物 1 次（必點核心）' },
      { id: 41045, stage: 1, tagOnMap: true, note: '+40% 復活魔法/稀有怪（大幅拉高每張圖貢禮總量）' },
      { id: 57558, stage: 1, tagOnMap: true, note: '祭祀額外荒林怪物群（再疊貢禮）' },
      { id: 62860, stage: 1, tagOnMap: true, note: '★ 8% 王后的祭祀：第一組恩惠直接給 10 個額外預兆！' },
      { id: 50796, stage: 1, tagOnMap: true, note: '+15% 覲見國王進度（加快開王與無名之儀）' },
      { id: 26375, stage: 1, tagOnMap: true, note: '15% 神壇建在召喚法陣上，額外生頭目給海量貢禮' },
      { id: 20223, stage: 1, tagOnMap: true, note: '調整祭祀難度與獎勵倍率 [多選一]' },
      { id: 58461, stage: 1, tagOnMap: true, note: '無名之儀有機會直接出高價追夢傳奇' },
    ],
    outFile: path.join(outDir, 'atlas-ritual-1.0.svg'),
  });

  // 5. Breach Sub-Tree (A-Tier Catalysts + Gold)
  renderOneAtlasSvg({
    atlas,
    startId: '5477',
    accentColor: '#fb923c',
    showAllLabels: false,
    title: '裂痕 (Breach) 機制小樹 — A 級高速清圖＋催化劑與海量金幣',
    subtitle: '核心目標：胎贈升階＋裂痕延時 10 秒＋弗倫族裔輔助（避開會打斷節奏的「反應性巢種」）',
    targets: [
      { id: 4871,  stage: 1, tagOnMap: true, note: '指定胎贈機率 +100% [多選一]' },
      { id: 53394, stage: 1, tagOnMap: true, note: '★ 每條詞綴 5% 胎贈升階 ＋ 不穩定裂痕多 2 隻稀有怪' },
      { id: 63809, stage: 1, tagOnMap: true, note: '★ 不穩定裂痕延遲 10 秒崩塌（清怪吃滿獎勵）' },
      { id: 57514, stage: 1, tagOnMap: true, note: '選擇裂痕怪物強化加成 [多選一]' },
      { id: 63540, stage: 1, tagOnMap: true, note: '裂痕巢穴多 1 波巢裔怪（催化劑與金幣暴增）' },
      { id: 48183, stage: 1, tagOnMap: true, note: '+100% 不穩定裂痕出現烈許統領・弗倫機率' },
      { id: 16962, stage: 1, tagOnMap: true, note: '★ +50% 弗倫掉落族裔輔助機率' },
      { id: 29245, stage: 1, tagOnMap: true, note: '創生之樹通貨母胎 +5 額外天賦點' },
    ],
    outFile: path.join(outDir, 'atlas-breach-1.0.svg'),
  });

  // 6. Delirium Sub-Tree (S+ Endgame Multiplier)
  renderOneAtlasSvg({
    atlas,
    startId: '30679',
    accentColor: '#2dd4bf',
    showAllLabels: false,
    title: '譫妄 (Delirium) 機制小樹 — S+ 級畢業放大器（液態情感＋幻像異界）',
    subtitle: '核心目標：迷霧減緩消散＋液態情感 25% 增產＋幻像斷片（幻像異界 9.26D / 濃縮液態孤立 8.28D）',
    targets: [
      { id: 55251, stage: 1, tagOnMap: true, note: '★ 減少 30% 譫妄迷霧消散速度（必點核心）' },
      { id: 55418, stage: 1, tagOnMap: true, note: '迷霧中稀有怪必定顯現譫妄惡魔（疊怪與獎勵）' },
      { id: 25235, stage: 1, tagOnMap: true, note: '★ +25% 液態情感掉落 · 20% 升級為遠古液態情感' },
      { id: 43672, stage: 1, tagOnMap: true, note: '★ Lv 75+ 掉幻像斷片 · 妄想症珠寶 10% 配 3 核心天賦' },
      { id: 11083, stage: 1, tagOnMap: true, note: '100% 譫妄度時 25% 機率轉化額外幻像異界 (9.26D)' },
      { id: 2311,  stage: 1, tagOnMap: true, note: '擊殺傳奇怪暫停譫妄倒數 10 秒 ＋ 25% 額外頭目碎片' },
      { id: 25571, stage: 1, tagOnMap: true, note: '傳奇怪 5% 機率直接掉增幅液態憂鬱／蔑視／怨恨' },
      { id: 62042, stage: 1, tagOnMap: true, note: '+50% 譫妄迷霧生成額外增幅碎片機率' },
    ],
    outFile: path.join(outDir, 'atlas-delirium-1.0.svg'),
  });
}

if (import.meta.url === `file://${process.argv[1].replace(/\\/g, '/')}` || process.argv[1]?.endsWith('render-atlas-tree.mjs')) {
  renderAllAtlasTrees();
}
