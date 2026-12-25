// Export pure Traditional Chinese interactive passive tree JS data for every build in build-specs.mjs
// Run: node tools/lib/export-interactive-tree.mjs [slug]   (prefer: node tools/cli.mjs regen-trees [slug])
// using real GGG 1.0 coordinates and curved arcs.
import fs from 'node:fs';
import path from 'node:path';
import { DATA, ROOT, readJson, writeText } from './core.mjs';
import { BUILDS } from './build-specs.mjs';
import { isUnallocatableMastery, routeTargets } from './tree-route.mjs';
import { statsZh } from './stat-zh.mjs';

const onlySlug = process.argv[2];

const graph = readJson(path.join(DATA, 'tree', 'graph.json'));
const notables = readJson(path.join(DATA, 'tree', 'notables.json'));
const keystones = fs.existsSync(path.join(DATA, 'tree', 'keystones.json')) ? readJson(path.join(DATA, 'tree', 'keystones.json')) : [];
const arcs = fs.existsSync(path.join(DATA, 'tree', 'arcs.json')) ? readJson(path.join(DATA, 'tree', 'arcs.json')) : {};
const classOverrides = fs.existsSync(path.join(DATA, 'tree', 'class-overrides.json')) ? readJson(path.join(DATA, 'tree', 'class-overrides.json')) : {};
const smallStats = fs.existsSync(path.join(DATA, 'tree', 'small-stats.json')) ? readJson(path.join(DATA, 'tree', 'small-stats.json')) : {};
const rawStatMap = new Map([...notables, ...keystones].map((x) => [x.name.toLowerCase(), x.stats || []]));
const tradeStats = fs.existsSync(path.join(DATA, 'dict', 'trade-stats.json')) ? readJson(path.join(DATA, 'dict', 'trade-stats.json')) : [];
const allocZhName = new Map();
for (const st of tradeStats) {
  if (st.en && st.zh && /^Allocates /i.test(st.en)) {
    allocZhName.set(st.en.replace(/^Allocates /i, '').trim().toLowerCase(), st.zh.replace(/^配置/, '').trim());
  }
}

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

const SMALL_MAP = {
  'WITCH': { zhName: '女巫起點', zhStats: ['初始屬性：力 7 ／ 敏 7 ／ 智 15', '往上往純粹能量與召喚核心推進'] },
  'RANGER': { zhName: '遊俠起點', zhStats: ['初始屬性：力 7 ／ 敏 15 ／ 智 7', '往右側投射物與中毒核心推進'] },
  'TEMPLAR': { zhName: '德魯伊起點', zhStats: ['初始屬性：力 11 ／ 敏 7 ／ 智 11', '往上方精魂與召喚大軍核心推進'] },
  'SIX': { zhName: '暗影刺客起點', zhStats: ['初始屬性：力 7 ／ 敏 11 ／ 智 11', '往右上方靈巧雙手、恐懼癱瘓與陷阱冷卻核心推進'] },
  'DUELIST': { zhName: '傭兵起點', zhStats: ['初始屬性：力 11 ／ 敏 11 ／ 智 7', '往上方投射物與十字弓核心推進'] },
  'Attribute': { zhName: '自選屬性點', zhStats: ['自由選擇 +5 力量 ／ +5 敏捷 ／ +5 智慧'] },
  'Energy Shield': { zhName: '能量護盾', zhStats: ['增加最大能量護盾'] },
  'Evasion': { zhName: '閃避值', zhStats: ['增加閃避值'] },
  'Evasion and Energy Shield': { zhName: '閃避與能量護盾', zhStats: ['增加閃避值與最大能量護盾'] },
  'Armour and Energy Shield': { zhName: '護甲與能量護盾', zhStats: ['增加護甲與最大能量護盾'] },
  'Stun and Ailment Threshold from Energy Shield': { zhName: '護盾防暈與抗異常', zhStats: ['將部分最大能量護盾加至暈眩與異常狀態門檻'] },
  'Spell Damage': { zhName: '法術傷害', zhStats: ['過路小點：增加法術傷害'] },
  'Minion Damage': { zhName: '召喚物傷害', zhStats: ['召喚物增加傷害'] },
  'Spell and Minion Damage': { zhName: '法術與召喚物傷害', zhStats: ['增加法術傷害與召喚物傷害'] },
  'Minion Revive Speed': { zhName: '召喚物復甦速度', zhStats: ['召喚物復甦速度加快'] },
  'Minion Life and Chaos Resistance': { zhName: '召喚物生命與混抗', zhStats: ['召喚物增加最大生命與混沌抗性'] },
  'Minion Offence Mastery': { zhName: '召喚物進攻強化', zhStats: ['召喚物增加傷害／範圍或冷卻恢復'] },
  'Sentinels': { zhName: '召喚物防禦過路點', zhStats: ['強化召喚物生存與抗性'] },
  'Minion Life': { zhName: '召喚物最大生命', zhStats: ['召喚物增加最大生命'] },
  'Minion Life and Physical Damage Reduction': { zhName: '召喚物生命與物理減傷', zhStats: ['召喚物增加最大生命與物理傷害減免'] },
  'Minion Resistances': { zhName: '召喚物元素抗性', zhStats: ['召喚物增加全部元素抗性'] },
  'Minion Damage and Duration': { zhName: '召喚物傷害與持續時間', zhStats: ['召喚物增加傷害與持續時間'] },
  'Projectile Damage': { zhName: '投射物傷害', zhStats: ['增加投射物傷害'] },
  'Bow Damage': { zhName: '弓攻擊傷害', zhStats: ['使用弓時增加攻擊傷害'] },
  'Attack Speed': { zhName: '攻擊速度', zhStats: ['增加攻擊速度'] },
  'Movement Speed': { zhName: '移動速度', zhStats: ['增加移動速度'] },
  'Poison Magnitude': { zhName: '中毒幅度', zhStats: ['增加中毒幅度'] },
  'Poison Duration': { zhName: '中毒持續時間', zhStats: ['增加中毒持續時間'] },
  'Chance to Poison': { zhName: '中毒機率', zhStats: ['增加擊中中毒機率'] },
  'Trap Damage': { zhName: '陷阱傷害', zhStats: ['增加陷阱傷害'] },
  'Trap Cooldown Recovery Rate': { zhName: '陷阱冷卻恢復', zhStats: ['增加陷阱冷卻時間恢復率'] },
  'Impale Magnitude': { zhName: '穿刺幅度', zhStats: ['增加穿刺幅度'] },
  'Skill Speed': { zhName: '技能速度', zhStats: ['增加技能速度'] },
  'Presence Area of Effect': { zhName: '存在範圍', zhStats: ['增加存在範圍效果'] },
};

function translateSmall(name) {
  if (!name) return { zhName: '過路天賦點', zhStats: ['過路天賦小點'] };
  if (SMALL_MAP[name]) return SMALL_MAP[name];
  // Pattern fallback for any remaining small passive names
  const pairs = [
    [/Minion/gi, '召喚物'], [/Energy Shield/gi, '能量護盾'], [/Evasion/gi, '閃避'],
    [/Armour/gi, '護甲'], [/Poison/gi, '中毒'], [/Toxic/gi, '劇毒'], [/Chaos/gi, '混沌'],
    [/Trap/gi, '陷阱'], [/Hazard/gi, '危險'], [/Impale/gi, '穿刺'], [/Projectile/gi, '投射物'],
    [/Bow/gi, '弓'], [/Attack/gi, '攻擊'], [/Spell/gi, '法術'], [/Skill/gi, '技能'],
    [/Cooldown Recovery/gi, '冷卻恢復'], [/Duration/gi, '持續時間'], [/Magnitude/gi, '幅度'],
    [/Damage/gi, '傷害'], [/Speed/gi, '速度'], [/Life/gi, '生命'], [/Mana/gi, '魔力'],
    [/Resistance/gi, '抗性'], [/Block/gi, '格擋'], [/Critical/gi, '暴擊'], [/Flask/gi, '藥劑'],
    [/Ailment/gi, '異常狀態'], [/Freeze/gi, '冰凍'], [/Chill/gi, '冰緩'], [/Stun/gi, '暈眩'],
    [/Area of Effect/gi, '範圍'], [/Reservation/gi, '精魂保留'], [/Spirit/gi, '精魂'],
    [/ and /gi, '與'], [/Chance to /gi, '機率'], [/Maximum /gi, '最大'], [/Increased /gi, '增加'],
    [/Rate/gi, '率'], [/Threshold/gi, '門檻'], [/Recovery/gi, '回復'], [/Regeneration/gi, '再生'],
    [/Effect/gi, '效果'], [/Physical/gi, '物理'], [/Elemental/gi, '元素'], [/Movement/gi, '移動'],
  ];
  let zh = name;
  for (const [re, rep] of pairs) zh = zh.replace(re, rep);
  zh = zh.replace(/\s+/g, '').trim();
  if (/[A-Za-z]{2,}/.test(zh)) return { zhName: '小點', zhStats: [name] }; // no official Chinese name in our data: show the effect only
  return { zhName: zh, zhStats: [`過路小點：${zh}`] };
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
  const ovMap = classOverrides[cfg.className] || {};
  const s = graph[startId];
  const resolved = cfg.targets.map((t, i) => {
    if (t.nodeId && graph[String(t.nodeId)]) return { ...t, id: String(t.nodeId), order: i + 1 };
    const wantLow = t.name.toLowerCase();
    const ids = (nameToIds.get(wantLow) || []).slice();
    for (const [ovNodeId, ov] of Object.entries(ovMap)) {
      if ((ov?.name || '').toLowerCase() === wantLow && !ids.includes(ovNodeId)) ids.push(ovNodeId);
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
  for (const { id, t } of R.order) {
    allocated.add(id);
    allocList.push({ id, step: allocList.length, stage: t.stage, act: t.act, ws: R.scope.get(id) });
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
        const effName = ov?.name || n.n || '';
        const key = effName.toLowerCase();
        const isNot = ov ? ov.isNotable : n.k > 0;
        const zhN = allocZhName.get(key) || (!isNot ? translateSmall(effName).zhName : effName || '天賦節點');
        const own = ov?.stats?.length ? ov.stats : n.k > 0 ? rawStatMap.get(key) : smallStats[id];
        const st = own?.length && !/any attribute/i.test(own[0]) ? statsZh(own) : (n.k > 0 ? [] : translateSmall(effName).zhStats);
        bgNodes.push({ id, x: Math.round(n.x), y: Math.round(n.y), k: isNot ? 1 : n.k, n: zhN, s: st });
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
      return { id: a.id, x: Math.round(n.x), y: Math.round(n.y), k: 3, n: cfg.startZh, s: SMALL_MAP[n.n?.toUpperCase()]?.zhStats || ['職業起始節點'], st: 0, act: 1, step: 0, ord: 0 };
    }
    const ov = ovMap[a.id];
    const pick = cfg.attrs?.[a.id] && { str: '力量', dex: '敏捷', int: '智慧' }[cfg.attrs[a.id]];
    const sm = pick ? { zhName: `屬性點：選${pick}`, zhStats: [`+5 ${pick}（點下去時自己選）`] } : translateSmall(ov?.name || n.n);
    return {
      id: a.id, x: Math.round(n.x), y: Math.round(n.y), k: ov ? (ov.isNotable ? 1 : 0) : n.k,
      n: t?.zhName || sm.zhName,
      s: t?.zhStats || (ov?.stats?.length ? statsZh(ov.stats) : pick || !smallStats[a.id] || /any attribute/i.test(smallStats[a.id][0]) ? sm.zhStats : statsZh(smallStats[a.id])),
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
