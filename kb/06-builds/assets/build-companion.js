// Side panel shared by all build guides: interactive passive tree, skills with supports, gear per stage.
// initBuildCompanion({ treeData, companion }) or initBuildCompanion({ ...companion, treeData }).
// companion.stages (optional): [{ label, short, act, pts }]. act = which actSkills/actGear entry to show, pts = points taken at the end of the stage.
window.initBuildCompanion = function initBuildCompanion(input) {
  const cfg = { ...(input?.companion || {}), ...(input || {}) };
  const {
    buildId = 'default',
    accent = '#d4b679',
    treeData: TREE = null,
    actSkills: ACT_SKILLS = {},
    actGear: ACT_GEAR = {},
    title: PANEL_TITLE = '拓荒速查',
  } = cfg;
  const STAGES = cfg.stages || [
    { label: 'Act 1 (T1)', short: 'Act 1', act: 1 }, { label: 'Act 2 (T1–T2)', short: 'Act 2', act: 2 }, { label: 'Act 3 (T1–T3)', short: 'Act 3', act: 3 },
    { label: 'Act 4 (T1–T4)', short: 'Act 4', act: 4 }, { label: 'Act 5–6 ／ 輿圖前期', short: 'Act 5–6', act: 5 }, { label: '最終成形', short: '最終成形', act: 6 },
  ];
  const stagePts = (st) => st.pts ?? TREE?.actMaxStep?.[String(st.act)] ?? (TREE ? TREE.totalPoints : 0);
  const stageOfStep = (step) => STAGES.find((st) => step <= stagePts(st)) || STAGES[STAGES.length - 1];

  document.documentElement.style.setProperty('--comp-accent', accent);

  // Old hand-made pages have no site header: add a link back to the homepage
  const mainWrap = document.querySelector('.wrap');
  if (mainWrap && !document.querySelector('.shell') && !mainWrap.querySelector('.back-link')) {
    const a = document.createElement('a');
    a.className = 'back-link';
    a.href = '../../index.html';
    a.textContent = '← 回首頁';
    mainWrap.insertBefore(a, mainWrap.firstChild);
  }

  const totalPts = TREE ? TREE.totalPoints : 70;
  const initAct1Pts = TREE ? stagePts(STAGES[0]) : 0;

  // Inject floating button, drawer, and tooltip DOM
  const host = document.createElement('div');
  host.innerHTML = `
    <button id="tree-fab" title="開啟天賦樹、技能與裝備速查"></button>
    <aside id="tree-drawer" aria-label="天賦、技能與裝備速查面板">
      <div class="td-header">
        <div class="td-title">${PANEL_TITLE}</div>
        <div style="display:flex;gap:6px;flex-wrap:wrap;">
          <button class="td-btn td-tree-only" id="td-zoom-in" title="放大天賦樹">＋ 放大</button>
          <button class="td-btn td-tree-only" id="td-zoom-out" title="縮小天賦樹">－ 縮小</button>
          <button class="td-btn td-tree-only" id="td-focus" title="聚焦到目前章節進度">聚焦</button>
          <button class="td-btn td-tree-only" id="td-reset" title="檢視整條路線">全圖</button>
          <button class="td-btn td-tree-only" id="td-labels" title="切換是否常駐顯示大點名稱">名稱</button>
          <button class="td-btn" id="td-wide">寬屏</button>
          <button class="td-btn" id="td-close">關閉</button>
        </div>
      </div>
      <div class="td-mode-tabs">
        <button class="td-mode-btn active" data-mode="tree">天賦樹</button>
        <button class="td-mode-btn" data-mode="skills">技能與輔助</button>
        <button class="td-mode-btn" data-mode="gear">裝備</button>
      </div>
      <div class="td-controls">
        ${STAGES.map((st, i) => `<button class="td-btn td-act" data-stage="${i}">${st.label}</button>`).join('')}
        <div class="td-tree-only" style="display:flex;align-items:center;gap:6px;margin-left:auto;font-size:12px;color:var(--comp-gold);">
          <span id="td-zoom-label" style="color:#9a9082;">縮放 100%</span>
          <input type="range" id="td-zoom-slider" min="40" max="800" value="150" style="width:78px;accent-color:#806843;cursor:pointer;" />
          <span id="td-pts-label">${initAct1Pts} / ${totalPts} 點</span>
          <input type="range" id="td-pts-slider" min="0" max="${totalPts}" value="${initAct1Pts}" style="width:88px;accent-color:var(--comp-accent);cursor:pointer;" />
        </div>
      </div>
      <div class="td-canvas-wrap" id="td-canvas-wrap">
        <canvas id="poe-tree-canvas"></canvas>
        <div class="td-hint">拖曳移動，滾輪或雙指縮放，點節點看效果。實線＝這個階段已點，虛線＝之後才點。</div>
      </div>
      <div id="td-skills-pane"></div>
      <div id="td-gear-pane"></div>
      <div class="td-footer" id="td-chips"></div>
    </aside>
    <div id="tree-tooltip">
      <div class="tt-head">
        <div class="tt-name" id="tt-name"></div>
        <div class="tt-sub" id="tt-sub"></div>
      </div>
      <div class="tt-body">
        <div id="tt-stats"></div>
        <div class="tt-meta" id="tt-meta"></div>
      </div>
    </div>
  `;
  document.body.appendChild(host);

  const fab = document.getElementById('tree-fab');
  const drawer = document.getElementById('tree-drawer');
  const canvas = document.getElementById('poe-tree-canvas');
  const wrap = document.getElementById('td-canvas-wrap');
  const tooltip = document.getElementById('tree-tooltip');
  const ptsSlider = document.getElementById('td-pts-slider');
  const ptsLabel = document.getElementById('td-pts-label');
  const zoomSlider = document.getElementById('td-zoom-slider');
  const zoomLabel = document.getElementById('td-zoom-label');
  const chipsBox = document.getElementById('td-chips');
  const skillsPane = document.getElementById('td-skills-pane');
  const gearPane = document.getElementById('td-gear-pane');
  const actBtns = drawer.querySelectorAll('.td-act');
  const modeBtns = drawer.querySelectorAll('.td-mode-btn');
  const treeOnlyEls = drawer.querySelectorAll('.td-tree-only');

  const STAGE_COLORS = { 0: '#d4b679', 1: '#6fb7d6', 2: '#93cc7c', 3: '#e39a4c' };
  // weapon-set passives in the build: colour by weapon set (main / I / II), the same as the picture in the guide
  const WS_COLORS = { 0: STAGE_COLORS[1], 1: STAGE_COLORS[3], 2: STAGE_COLORS[2] };
  const wsOf = new Map((TREE?.allocNodes || []).filter((n) => n.ws).map((n) => [n.id, n.ws]));
  const nodeColor = (id, st) => (wsOf.size && st ? WS_COLORS[wsOf.get(id) || 0] || STAGE_COLORS[1] : STAGE_COLORS[st]);
  const CIRCLED = ['①', '②', '③', '④', '⑤', '⑥'];
  const MIN_SCALE = 0.035, MAX_SCALE = 0.85;

  let drawerMode = 'tree';
  let showLabels = false;
  const STORE = 'poe2_comp_stage_' + buildId;
  let curStage = Math.min(STAGES.length - 1, Math.max(0, Number(localStorage.getItem(STORE) ?? (Number(localStorage.getItem('poe2_comp_act_' + buildId)) || 1) - 1) || 0));
  let curMaxStep = TREE ? stagePts(STAGES[curStage]) : initAct1Pts;
  let camX = 0, camY = 0, camScale = 0.12;
  let dragging = false, dragStartX = 0, dragStartY = 0, camStartX = 0, camStartY = 0;
  let hoveredNode = null, selectedNode = null;
  const nodeById = new Map();

  if (TREE) {
    TREE.allocNodes.forEach(n => nodeById.set(n.id, n));
    TREE.bgNodes.forEach(n => { if (!nodeById.has(n.id)) nodeById.set(n.id, n); });
    const notables = TREE.allocNodes.filter(n => n.ord > 0).sort((a, b) => a.ord - b.ord);
    chipsBox.innerHTML = notables.map(n =>
      `<button class="td-chip" data-id="${n.id}" data-step="${n.step}">${n.ord}. ${n.n}</button>`
    ).join('');
    chipsBox.querySelectorAll('.td-chip').forEach(ch => {
      ch.addEventListener('click', () => {
        const nd = nodeById.get(ch.dataset.id);
        if (!nd) return;
        camX = nd.x; camY = nd.y;
        camScale = Math.max(camScale, 0.18);
        selectedNode = nd;
        syncZoomUI();
        drawTree();
        const rect = canvas.getBoundingClientRect();
        showTooltip(nd, rect.left + rect.width / 2, rect.top + rect.height / 2 - 20);
      });
    });
  }

  function syncZoomUI() {
    const pct = Math.round((camScale / 0.08) * 100);
    zoomLabel.textContent = `縮放 ${pct}%`;
    zoomSlider.value = Math.min(800, Math.max(40, pct));
  }

  function worldToScreen(wx, wy) {
    const w = wrap.clientWidth || 560, h = wrap.clientHeight || 600;
    return [(wx - camX) * camScale + w / 2, (wy - camY) * camScale + h / 2];
  }

  function screenToWorld(sx, sy) {
    const w = wrap.clientWidth || 560, h = wrap.clientHeight || 600;
    return [(sx - w / 2) / camScale + camX, (sy - h / 2) / camScale + camY];
  }

  function zoomBy(factor, anchorSx, anchorSy) {
    const w = wrap.clientWidth || 560, h = wrap.clientHeight || 600;
    const sx = anchorSx ?? w / 2, sy = anchorSy ?? h / 2;
    const [wx, wy] = screenToWorld(sx, sy);
    camScale = Math.max(MIN_SCALE, Math.min(MAX_SCALE, camScale * factor));
    const [nx, ny] = screenToWorld(sx, sy);
    camX += wx - nx; camY += wy - ny;
    syncZoomUI();
    drawTree();
  }

  function fitNodes(nodes, padWorld = 450) {
    if (!TREE || !nodes.length) return;
    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    for (const n of nodes) {
      if (n.x < minX) minX = n.x; if (n.x > maxX) maxX = n.x;
      if (n.y < minY) minY = n.y; if (n.y > maxY) maxY = n.y;
    }
    minX -= padWorld; maxX += padWorld; minY -= padWorld; maxY += padWorld;
    const w = wrap.clientWidth || 560, h = wrap.clientHeight || 600;
    camX = (minX + maxX) / 2; camY = (minY + maxY) / 2;
    camScale = Math.max(MIN_SCALE, Math.min(0.28, Math.min(w / (maxX - minX), h / (maxY - minY)) * 0.94));
    syncZoomUI();
    drawTree();
  }

  function resetCamera() { if (TREE) fitNodes(TREE.allocNodes, 420); }
  function focusActiveProgress() {
    if (!TREE) return;
    const active = TREE.allocNodes.filter(n => n.step <= Math.max(5, curMaxStep));
    fitNodes(active.length ? active : TREE.allocNodes, 450);
  }

  function resizeCanvas() {
    const dpr = window.devicePixelRatio || 1;
    const w = wrap.clientWidth || 560, h = wrap.clientHeight || 600;
    canvas.width = w * dpr; canvas.height = h * dpr;
    canvas.style.width = w + 'px'; canvas.style.height = h + 'px';
    drawTree();
  }

  function setDrawerMode(mode) {
    drawerMode = mode;
    modeBtns.forEach(b => b.classList.toggle('active', b.dataset.mode === mode));
    const isTree = mode === 'tree';
    wrap.style.display = isTree ? 'block' : 'none';
    chipsBox.style.display = isTree ? 'flex' : 'none';
    skillsPane.style.display = mode === 'skills' ? 'block' : 'none';
    gearPane.style.display = mode === 'gear' ? 'block' : 'none';
    treeOnlyEls.forEach(el => el.style.display = isTree ? '' : 'none');
    tooltip.style.display = 'none';
    if (isTree) { setTimeout(() => { resizeCanvas(); drawTree(); }, 30); }
    else if (mode === 'skills') renderSkills();
    else renderGear();
  }
  modeBtns.forEach(b => b.addEventListener('click', () => setDrawerMode(b.dataset.mode)));

  function renderSkills() {
    const data = ACT_SKILLS[STAGES[curStage].act] || ACT_SKILLS[5];
    if (!data) { skillsPane.innerHTML = '<div class="td-spirit-bar">這篇攻略沒有技能速查資料。</div>'; return; }
    skillsPane.innerHTML =
      `<div class="td-spirit-bar">${data.spirit}</div>` +
      `<div class="td-prio-legend"><strong>輔助照順序插：</strong> <span class="td-gem core">①② 寶石自帶 2 孔</span> <span class="td-gem extra">③ 低階工匠石</span> <span class="td-gem extra">④ 高階工匠石</span> <span class="td-gem extra">⑤ 完美工匠石</span></div>` +
      data.items.map(it => `
        <div class="td-skill-card">
          <div class="td-skill-head">
            <span class="td-gem ${it.type || 'skill'}">${it.name}</span>
            <span class="td-skill-meta">${it.tag || ''}</span>
          </div>
          <div>${(it.sups || []).map((s, idx) => `<span class="td-gem ${idx < 2 ? 'core' : 'extra'}">${CIRCLED[idx] || (idx + 1) + '.'} ${s}</span>`).join(' ')}</div>
          ${it.note ? `<div class="td-skill-note">${it.note}</div>` : ''}
        </div>
      `).join('');
  }

  function renderGear() {
    const data = ACT_GEAR[STAGES[curStage].act] || ACT_GEAR[5];
    if (!data) { gearPane.innerHTML = '<div class="td-spirit-bar">這篇攻略沒有裝備速查資料。</div>'; return; }
    gearPane.innerHTML =
      `<div class="td-spirit-bar">${data.summary}</div>` +
      (data.regex ? `<div class="td-regex-box"><code>${data.regex}</code><button class="td-btn" id="td-copy-regex">複製商店搜尋字</button></div>` : '') +
      data.slots.map(s => `
        <div class="td-skill-card">
          <div class="td-skill-head"><strong style="color:var(--comp-gold);font-size:13.5px;">${s.slot}</strong></div>
          <div>${s.mods.map((m, idx) => `<span class="td-gem ${idx === 0 ? 'core' : 'extra'}">${s.mods.length > 1 ? (CIRCLED[idx] || "") + " " : ""}${m}</span>`).join(' ')}</div>
        </div>
      `).join('');
    const btn = document.getElementById('td-copy-regex');
    if (btn) btn.addEventListener('click', async () => {
      await navigator.clipboard.writeText(data.regex);
      btn.textContent = '已複製';
      setTimeout(() => btn.textContent = '複製商店搜尋字', 1200);
    });
  }

  function setProgress(pts, stage) {
    curMaxStep = Math.max(0, Math.min(totalPts, pts));
    if (stage != null) { curStage = stage; localStorage.setItem(STORE, String(stage)); }
    ptsSlider.value = curMaxStep;
    ptsLabel.textContent = `${curMaxStep} / ${totalPts} 點`;
    fab.textContent = `${PANEL_TITLE} · ${STAGES[curStage].short || STAGES[curStage].label}`;
    actBtns.forEach(b => b.classList.toggle('active', Number(b.dataset.stage) === curStage));
    chipsBox.querySelectorAll('.td-chip').forEach(ch => ch.classList.toggle('lit', Number(ch.dataset.step) <= curMaxStep));
    if (drawerMode === 'skills') renderSkills();
    else if (drawerMode === 'gear') renderGear();
    drawTree();
  }

  function openDrawer(mode) {
    drawer.classList.add('open');
    if (mode) setDrawerMode(mode);
    if (drawerMode === 'tree') setTimeout(() => { resizeCanvas(); focusActiveProgress(); }, 60);
  }

  fab.addEventListener('click', () => {
    if (drawer.classList.contains('open')) drawer.classList.remove('open');
    else openDrawer();
  });
  document.getElementById('td-close').addEventListener('click', () => {
    drawer.classList.remove('open'); tooltip.style.display = 'none';
  });
  document.getElementById('td-zoom-in').addEventListener('click', () => zoomBy(1.32));
  document.getElementById('td-zoom-out').addEventListener('click', () => zoomBy(0.75));
  zoomSlider.addEventListener('input', () => {
    camScale = Math.max(MIN_SCALE, Math.min(MAX_SCALE, (Number(zoomSlider.value) / 100) * 0.08));
    zoomLabel.textContent = `縮放 ${zoomSlider.value}%`;
    drawTree();
  });
  document.getElementById('td-focus').addEventListener('click', () => {
    selectedNode = null; tooltip.style.display = 'none'; focusActiveProgress();
  });
  document.getElementById('td-reset').addEventListener('click', () => {
    selectedNode = null; tooltip.style.display = 'none'; resetCamera();
  });
  document.getElementById('td-labels').addEventListener('click', (e) => {
    showLabels = !showLabels;
    e.target.classList.toggle('active', showLabels);
    drawTree();
  });
  document.getElementById('td-wide').addEventListener('click', (e) => {
    drawer.classList.toggle('wide');
    e.target.textContent = drawer.classList.contains('wide') ? '窄欄' : '寬屏';
    setTimeout(() => { resizeCanvas(); focusActiveProgress(); }, 220);
  });
  actBtns.forEach(b => b.addEventListener('click', () => {
    const i = Number(b.dataset.stage);
    setProgress(stagePts(STAGES[i]), i);
    if (drawerMode === 'tree') focusActiveProgress();
  }));
  ptsSlider.addEventListener('input', () => {
    const pts = Number(ptsSlider.value);
    setProgress(pts, STAGES.indexOf(stageOfStep(pts)));
  });

  function drawEdge(ctx, n1, n2, arc) {
    const [x1, y1] = worldToScreen(n1.x, n1.y), [x2, y2] = worldToScreen(n2.x, n2.y);
    ctx.beginPath();
    if (arc && arc.r) {
      const [cx, cy] = worldToScreen(arc.cx, arc.cy);
      const r = arc.r * camScale;
      const a1 = Math.atan2(y1 - cy, x1 - cx), a2 = Math.atan2(y2 - cy, x2 - cx);
      let diff = a2 - a1;
      while (diff > Math.PI) diff -= 2 * Math.PI;
      while (diff < -Math.PI) diff += 2 * Math.PI;
      ctx.arc(cx, cy, r, a1, a2, diff < 0);
    } else { ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); }
    ctx.stroke();
  }

  function drawTree() {
    if (!TREE || !drawer.classList.contains('open') || drawerMode !== 'tree') return;
    const dpr = window.devicePixelRatio || 1;
    const w = wrap.clientWidth || 560, h = wrap.clientHeight || 600;
    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    ctx.lineWidth = Math.max(0.8, 14 * camScale);
    ctx.strokeStyle = '#2f2822';
    for (const [a, b, arc] of TREE.bgEdges) {
      const n1 = nodeById.get(a), n2 = nodeById.get(b);
      if (n1 && n2) drawEdge(ctx, n1, n2, arc);
    }

    for (const n of TREE.bgNodes) {
      const [sx, sy] = worldToScreen(n.x, n.y);
      if (sx < -20 || sx > w + 20 || sy < -20 || sy > h + 20) continue;
      const rad = Math.max(1.8, (n.k === 1 ? 54 : n.k === 2 ? 68 : 30) * camScale);
      const isFocus = (hoveredNode && hoveredNode.id === n.id) || (selectedNode && selectedNode.id === n.id);
      ctx.beginPath(); ctx.arc(sx, sy, rad, 0, Math.PI * 2);
      ctx.fillStyle = isFocus ? '#806843' : (n.k === 1 ? '#5a4c3d' : n.k === 2 ? '#806843' : '#3d342b');
      ctx.fill();
      if (isFocus) {
        ctx.lineWidth = 2; ctx.strokeStyle = '#d4b679'; ctx.stroke();
      }
    }

    for (const [a, b, st, act, step, arc] of TREE.allocEdges) {
      const n1 = nodeById.get(a), n2 = nodeById.get(b);
      if (!n1 || !n2) continue;
      const active = step <= curMaxStep;
      const col = nodeColor(wsOf.has(b) ? b : a, st) || accent;
      ctx.save();
      if (active) {
        ctx.strokeStyle = col; ctx.globalAlpha = 0.22; ctx.lineWidth = Math.max(3.2, 36 * camScale);
        drawEdge(ctx, n1, n2, arc);
        ctx.globalAlpha = 1; ctx.lineWidth = Math.max(1.6, 18 * camScale);
        drawEdge(ctx, n1, n2, arc);
      } else {
        ctx.setLineDash([4, 4]); ctx.strokeStyle = col; ctx.globalAlpha = 0.35; ctx.lineWidth = Math.max(1.2, 14 * camScale);
        drawEdge(ctx, n1, n2, arc);
      }
      ctx.restore();
    }

    for (const n of TREE.allocNodes) {
      const [sx, sy] = worldToScreen(n.x, n.y);
      if (sx < -40 || sx > w + 40 || sy < -40 || sy > h + 40) continue;
      const active = n.step <= curMaxStep;
      const col = nodeColor(n.id, n.st) || '#d4b679';
      const isStart = n.k === 3, isNotable = n.ord > 0 || n.k === 1;
      const baseR = isStart ? 80 : isNotable ? 62 : 34;
      const rad = Math.max(isStart ? 9.5 : isNotable ? 7.5 : 3.2, baseR * camScale);
      const isFocus = (hoveredNode && hoveredNode.id === n.id) || (selectedNode && selectedNode.id === n.id);

      ctx.save();
      if (active || isFocus) {
        ctx.beginPath(); ctx.arc(sx, sy, rad + (isFocus ? 4 : 2), 0, Math.PI * 2);
        ctx.fillStyle = isFocus ? 'rgba(222,215,203,0.30)' : 'rgba(212,182,121,0.20)';
        ctx.fill();
      }
      ctx.beginPath(); ctx.arc(sx, sy, rad, 0, Math.PI * 2);
      ctx.fillStyle = active ? (isStart ? '#561a1a' : isNotable ? '#2a231c' : '#211c17') : '#161412';
      ctx.fill();
      ctx.lineWidth = isFocus ? 2.4 : isNotable || isStart ? 1.8 : 1.3;
      ctx.strokeStyle = isFocus ? '#ffffff' : col;
      ctx.globalAlpha = active || isFocus ? 1 : 0.42;
      ctx.stroke();

      if (isStart || n.ord > 0) {
        ctx.fillStyle = active ? '#ffffff' : '#9a9082';
        ctx.font = `800 ${Math.max(9.5, Math.min(15, rad * 1.1))}px "Microsoft JhengHei", sans-serif`;
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText(isStart ? '起' : String(n.ord), sx, sy + 0.5);
        if (showLabels && camScale >= 0.085) {
          ctx.font = `700 ${Math.max(10, Math.min(13, rad * 0.9))}px "Microsoft JhengHei", sans-serif`;
          const lbl = n.n;
          ctx.fillStyle = 'rgba(22,20,18,0.86)';
          const tw = ctx.measureText(lbl).width + 8;
          ctx.fillRect(sx - tw / 2, sy + rad + 3, tw, 16);
          ctx.fillStyle = active ? '#d4b679' : '#9a9082';
          ctx.fillText(lbl, sx, sy + rad + 11);
        }
      }
      ctx.restore();
    }
  }

  function hitTest(clientX, clientY) {
    if (!TREE) return null;
    const rect = canvas.getBoundingClientRect();
    const sx = clientX - rect.left, sy = clientY - rect.top;
    let best = null, bestD = 18;
    for (const n of TREE.allocNodes) {
      const [nx, ny] = worldToScreen(n.x, n.y);
      const d = Math.hypot(nx - sx, ny - sy);
      const hitR = (n.ord > 0 || n.k === 3) ? 16 : 10;
      if (d < hitR && d < bestD) { bestD = d; best = n; }
    }
    if (best) return best;
    for (const n of TREE.bgNodes) {
      const [nx, ny] = worldToScreen(n.x, n.y);
      const d = Math.hypot(nx - sx, ny - sy);
      const hitR = n.k > 0 ? 13 : 9;
      if (d < hitR && d < bestD) { bestD = d; best = n; }
    }
    return best;
  }

  function showTooltip(n, cx, cy) {
    if (!n) { tooltip.style.display = 'none'; return; }
    const isAlloc = typeof n.step === 'number';
    const isStart = n.k === 3, isNotable = n.ord > 0 || n.k === 1;
    document.getElementById('tt-name').textContent = n.n;
    document.getElementById('tt-sub').textContent = isStart
      ? '職業起始節點'
      : isNotable
        ? (n.ord ? `第 ${n.ord} 個大點 · ${stageOfStep(n.step).short || stageOfStep(n.step).label}` : '這條路線不點的大點')
        : (isAlloc ? `路上的小點 · 第 ${n.step} 點` : '這條路線不點的小點');
    if (isAlloc && wsOf.has(n.id) && wsOf.get(n.id) !== 3) document.getElementById('tt-sub').textContent += ` · 武器組 ${wsOf.get(n.id) === 2 ? 'II' : 'I'} 專用`;
    document.getElementById('tt-stats').innerHTML = (n.s && n.s.length)
      ? n.s.map(s => `<div>• ${s}</div>`).join('')
      : '<div>• 沒有中文敘述，請在遊戲內查看</div>';
    document.getElementById('tt-meta').innerHTML = isAlloc
      ? (n.step <= curMaxStep
        ? `<span style="color:#93cc7c;">這個階段已點（第 ${n.step} / ${totalPts} 點）</span>`
        : `<span style="color:#e39a4c;">之後才點（第 ${n.step} / ${totalPts} 點，${stageOfStep(n.step).label}）</span>`)
      : '不在路線上';
    tooltip.style.display = 'block';
    const tw = tooltip.offsetWidth || 260, th = tooltip.offsetHeight || 110;
    tooltip.style.left = Math.min(window.innerWidth - tw - 12, Math.max(12, cx + 16)) + 'px';
    tooltip.style.top = Math.min(window.innerHeight - th - 12, Math.max(12, cy - th / 2)) + 'px';
  }

  canvas.addEventListener('mousedown', (e) => {
    dragging = true; dragStartX = e.clientX; dragStartY = e.clientY; camStartX = camX; camStartY = camY;
  });
  window.addEventListener('mousemove', (e) => {
    if (dragging) {
      camX = camStartX - (e.clientX - dragStartX) / camScale;
      camY = camStartY - (e.clientY - dragStartY) / camScale;
      drawTree(); tooltip.style.display = 'none'; return;
    }
    if (!drawer.classList.contains('open') || drawerMode !== 'tree') return;
    const rect = canvas.getBoundingClientRect();
    if (e.clientX >= rect.left && e.clientX <= rect.right && e.clientY >= rect.top && e.clientY <= rect.bottom) {
      const hit = hitTest(e.clientX, e.clientY);
      if (hit !== hoveredNode) { hoveredNode = hit; drawTree(); }
      if (hit) showTooltip(hit, e.clientX, e.clientY);
      else if (!selectedNode) tooltip.style.display = 'none';
    }
  });
  window.addEventListener('mouseup', (e) => {
    if (dragging && Math.hypot(e.clientX - dragStartX, e.clientY - dragStartY) < 4) {
      const hit = hitTest(e.clientX, e.clientY);
      selectedNode = hit; drawTree(); showTooltip(hit, e.clientX, e.clientY);
    }
    dragging = false;
  });
  canvas.addEventListener('wheel', (e) => {
    e.preventDefault();
    const rect = canvas.getBoundingClientRect();
    zoomBy(e.deltaY < 0 ? 1.2 : 0.83, e.clientX - rect.left, e.clientY - rect.top);
  }, { passive: false });
  let lastTouchDist = 0;
  canvas.addEventListener('touchstart', (e) => {
    if (e.touches.length === 1) {
      dragging = true; dragStartX = e.touches[0].clientX; dragStartY = e.touches[0].clientY; camStartX = camX; camStartY = camY;
    } else if (e.touches.length === 2) {
      dragging = false;
      lastTouchDist = Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY);
    }
  }, { passive: true });
  canvas.addEventListener('touchmove', (e) => {
    if (e.touches.length === 1 && dragging) {
      e.preventDefault();
      camX = camStartX - (e.touches[0].clientX - dragStartX) / camScale;
      camY = camStartY - (e.touches[0].clientY - dragStartY) / camScale;
      drawTree();
    } else if (e.touches.length === 2) {
      e.preventDefault();
      const dist = Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY);
      if (lastTouchDist > 0) {
        const rect = canvas.getBoundingClientRect();
        zoomBy(dist / lastTouchDist, (e.touches[0].clientX + e.touches[1].clientX) / 2 - rect.left, (e.touches[0].clientY + e.touches[1].clientY) / 2 - rect.top);
      }
      lastTouchDist = dist;
    }
  }, { passive: false });
  canvas.addEventListener('touchend', () => { dragging = false; lastTouchDist = 0; });
  window.addEventListener('resize', resizeCanvas);

  setProgress(curMaxStep, curStage);

  // Force clean .filter file downloads (prevents browsers opening raw text in tab)
  if (!window.__poe2FilterDownloadBound) {
    window.__poe2FilterDownloadBound = true;
    document.addEventListener('click', async (e) => {
      const a = e.target.closest && e.target.closest('a[href$=".filter"]');
      if (!a || location.protocol === 'file:') return;
      e.preventDefault();
      const origText = a.textContent;
      try {
        a.textContent = '下載中...';
        const resp = await fetch(a.href);
        if (!resp.ok) throw new Error('HTTP ' + resp.status);
        const blob = await resp.blob();
        const url = URL.createObjectURL(blob);
        const tmp = document.createElement('a');
        tmp.href = url;
        tmp.download = a.getAttribute('download') || a.href.split('/').pop();
        document.body.appendChild(tmp);
        tmp.click();
        tmp.remove();
        setTimeout(() => URL.revokeObjectURL(url), 1500);
        a.textContent = '已下載!';
        setTimeout(() => a.textContent = origText, 1200);
      } catch {
        a.textContent = origText;
        window.open(a.href, '_blank');
      }
    });
  }

  return { open: openDrawer, setProgress, setMode: setDrawerMode };
};
