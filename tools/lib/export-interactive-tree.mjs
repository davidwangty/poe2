// Export pure Traditional Chinese interactive passive tree JS data for ALL 4 PoE2 1.0 builds
// using real GGG 1.0 coordinates and curved arcs.
import fs from 'node:fs';
import path from 'node:path';
import { DATA, ROOT, readJson, writeText } from './core.mjs';

const graph = readJson(path.join(DATA, 'tree', 'graph.json'));
const notables = readJson(path.join(DATA, 'tree', 'notables.json'));
const keystones = fs.existsSync(path.join(DATA, 'tree', 'keystones.json')) ? readJson(path.join(DATA, 'tree', 'keystones.json')) : [];
const arcs = fs.existsSync(path.join(DATA, 'tree', 'arcs.json')) ? readJson(path.join(DATA, 'tree', 'arcs.json')) : {};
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
  if (/[A-Za-z]{4,}/.test(zh)) return { zhName: '過路強化點', zhStats: [`強化：${zh}`] };
  return { zhName: zh, zhStats: [`過路小點：${zh}`] };
}

const BUILDS = [
  {
    slug: 'infernalist',
    globalVar: 'INFERNALIST_TREE_DATA',
    className: 'Witch',
    startZh: '女巫起點',
    targets: [
      { name: 'Deadly Swarm', zhName: '致命蜂群', zhStats: ['召喚物增加 15% 傷害', '暴擊後召喚物 +20% 移速（出門直衝召喚傷害！）'], stage: 1, act: 1 },
      { name: 'Emboldening Lead', zhName: '鼓舞領袖', zhStats: ['近期擊中敵人時召喚物 +30% 傷害（放烈焰之牆就常駐觸發！）'], stage: 1, act: 1 },
      { name: 'Relentless Fallen', zhName: '無情亡者', zhStats: ['召喚物 +20% 移速、+8% 攻速與施法速度', '自身 +3% 移動速度（前期刷圖手感起飛！）'], stage: 1, act: 1 },
      { name: 'Restless Dead', zhName: '不息亡靈', zhStats: ['召喚物復甦速度加快 25%'], stage: 1, act: 2 },
      { name: 'Growing Swarm', zhName: '人海戰術', zhStats: ['召喚物範圍 +20%、冷卻恢復 +20%（縱火者炸彈清圖質變！）'], stage: 2, act: 2 },
      { name: 'Comradery', zhName: '並肩作戰', zhStats: ['召喚物增加 30% 傷害', '自身增加 30% 傷害'], stage: 2, act: 2 },
      { name: 'Vile Mending', zhName: '惡毒療癒', zhStats: ['召喚物 +20% 生命、每秒回 3% 血、+13% 混抗'], stage: 2, act: 3 },
      { name: 'Crystalline Flesh', zhName: '結晶血肉', zhStats: ['召喚物 +20% 全部元素抗性', '召喚物 +5% 最大元素抗性上限（防小弟暴斃神點！）'], stage: 2, act: 3 },
      { name: 'Pure Energy', zhName: '純粹能量', zhStats: ['增加 30% 最大能量護盾、+10 智慧（Act 4 開冷酷之宴後補防禦！）'], stage: 3, act: 4 },
      { name: 'Left Hand of Darkness', zhName: '黑暗左手', zhStats: ['召喚物額外 20% 物理減傷、+23% 混沌抗性'], stage: 3, act: 4 },
      { name: 'Expendable Army', zhName: '消耗軍團', zhStats: ['暫時召喚物上限 +2（憤怒狂靈爆發）、持續 +20%'], stage: 3, act: 5 },
      { name: 'Lord of Horrors', zhName: '恐懼領主', zhStats: ['召喚物精魂保留效用 +12%（同等精魂多招縱火者！）'], stage: 3, act: 5 },
    ],
  },
  {
    slug: 'infiltrator',
    globalVar: 'INFILTRATOR_TREE_DATA',
    className: 'Shadow',
    startZh: '暗影刺客起點',
    targets: [
      { name: 'Flow Like Water', zhName: '靈巧雙手', zhStats: ['暗影內圈專屬替換：技能速度 +8%、敏捷與智慧 +5'], stage: 1, act: 1 },
      { name: 'Crashing Wave', zhName: '恐懼癱瘓', zhStats: ['暗影內圈專屬替換：癱瘓累積 +20%（含冰凍與釘身）', '癱瘓敵人施加威嚇（承受 10% 更多攻擊傷）'], stage: 1, act: 1 },
      { name: 'Vile Wounds', zhName: '惡毒傷口', zhStats: ['對冰緩／冰凍／釘身／中毒敵人 +33% 擊中傷害（絕配急凍陷阱！）'], stage: 1, act: 1 },
      { name: 'Catalytic Trigger', zhName: '催化觸發', zhStats: ['擊殺帶異常敵人回滿陷阱冷卻（Act 2 冰凍碎冰刷圖不斷招！）'], stage: 1, act: 2 },
      { name: 'Engineering Enigma', zhName: '工程謎團', zhStats: ['陷阱技能 +1 次冷卻使用次數（搭 1 昇華直接 +2 次！）'], stage: 1, act: 2 },
      { name: 'Specialty Sapper', zhName: '特種工兵', zhStats: ['額外消耗一次冰凍（放大急凍＋震盪核爆！）', '陷阱 +10% 重新裝填機率'], stage: 2, act: 2 },
      { name: 'Subterfuge Mask', zhName: '詭計面具', zhStats: ['頭盔每 1 點能量護盾賦予 +2 閃避值（EV/ES 雙防起飛！）'], stage: 2, act: 2 },
      { name: 'Lasting Anguish', zhName: '持久劇痛', zhStats: ['+25% 機率額外抽取 1 層穿刺（剛好對齊 Act 3 第 2 昇華飛鏢陷阱！）'], stage: 2, act: 3 },
      { name: 'Careful Planning', zhName: '謹慎規劃', zhStats: ['技能速度 +5%', '冷卻時間恢復率 +15%'], stage: 2, act: 3 },
      { name: 'Spectral Ward', zhName: '幽靈結界', zhStats: ['胸甲閃避值轉換為額外最大能量護盾（搭鬼魂之舞超硬！）'], stage: 2, act: 3 },
      { name: 'Mechanical Genius', zhName: '機械天才', zhStats: ['觸發陷阱大幅提高生命與魔力回復速率'], stage: 2, act: 4 },
      { name: "Torturer's Thrill", zhName: '拷問快感', zhStats: ['近期每抽取 1 次穿刺 +4% 穿刺幅度（對齊第 3 昇華靈體穿刺！）'], stage: 3, act: 4 },
      { name: 'Devastating Devices', zhName: '毀滅裝置', zhStats: ['破隱觸發陷阱享最高 +40% 重新裝填機率'], stage: 3, act: 5 },
      { name: 'Clever Construction', zhName: '巧妙構造', zhStats: ['全部陷阱技能 +1 等級、+1 陷阱上限'], stage: 3, act: 5 },
      { name: 'Vivisection', zhName: '活體解剖', zhStats: ['目標最大穿刺上限 +5（單體秒王天花板！）'], stage: 3, act: 5 },
    ],
  },
  {
    slug: 'pathfinder',
    globalVar: 'PATHFINDER_TREE_DATA',
    className: 'Ranger',
    startZh: '遊俠起點',
    targets: [
      { name: 'Crippling Toxins', zhName: '致殘毒素', zhStats: ['+25% 中毒幅度', '對中毒敵人 25% 機率造成癱瘓'], stage: 1, act: 1 },
      { name: 'Low Tolerance', zhName: '低耐受度', zhStats: ['對未中毒目標 +60% 中毒幅度（一箭秒殺整群小怪！）'], stage: 1, act: 1 },
      { name: 'Leeching Toxins', zhName: '汲取毒素', zhStats: ['+30% 中毒幅度', '擊殺中毒敵人回復 3% 最大生命（推圖神續航）'], stage: 1, act: 2 },
      { name: 'Lasting Toxins', zhName: '持久毒素', zhStats: ['+10% 技能持續時間', '+40% 中毒持續時間（抵銷昇華減時）'], stage: 2, act: 2 },
      { name: 'Building Toxins', zhName: '疊加劇毒', zhStats: ['目標最大中毒層數 +1（-20% 持續時間）'], stage: 2, act: 3 },
      { name: 'Stacking Toxins', zhName: '堆疊劇毒', zhStats: ['目標最大中毒層數 +1（打王疊滿 6–8 層核心！）'], stage: 2, act: 3 },
      { name: 'Escalating Toxins', zhName: '遞增劇毒', zhStats: ['近期每施加一次中毒 +10% 持續時間（最高 +100%！）'], stage: 3, act: 4 },
      { name: "Viridi's Boon", zhName: '維里迪之賜', zhStats: ['喝藥獲得猛攻 (Onslaught)', '喝生命藥劑移除自身中毒'], stage: 3, act: 4 },
      { name: 'Toxic Sludge', zhName: '劇毒污泥', zhStats: ['對被緩速敵人的中毒持續時間 +40%（絕配藤蔓箭矢）'], stage: 3, act: 5 },
    ],
  },
  {
    slug: 'shaman',
    globalVar: 'SHAMAN_TREE_DATA',
    className: 'Druid',
    startZh: '德魯伊起點',
    targets: [
      { name: 'Profane Commander', zhName: '褻瀆指揮官', zhStats: ['存在範圍 +30%', '最大精魂 +4%（起步直接多精魂！）'], stage: 1, act: 1 },
      { name: 'Lord of Horrors', zhName: '恐懼領主', zhStats: ['召喚物精魂保留效用 +12%（直接多招召喚物！）'], stage: 1, act: 1 },
      { name: 'Growing Swarm', zhName: '人海戰術', zhStats: ['召喚物範圍 +20%、冷卻恢復 +20%（清圖範圍質變！）'], stage: 1, act: 2 },
      { name: 'Expendable Army', zhName: '消耗軍團', zhStats: ['暫時召喚物上限 +2、持續時間 +20%（狂靈爆發！）'], stage: 2, act: 2 },
      { name: 'Holy Protector', zhName: '神聖守護者', zhStats: ['召喚物 +25% 最大生命', '自身 +10% 格擋機率（Act 3 補小弟與自身坦度！）'], stage: 2, act: 3 },
      { name: 'Silent Guardian', zhName: '沉默守衛', zhStats: ['召喚物 +20% 全部元素抗性'], stage: 2, act: 3 },
      { name: 'Vile Mending', zhName: '惡毒療癒', zhStats: ['召喚物 +20% 生命、每秒回 3% 血、+13% 混抗'], stage: 2, act: 4 },
      { name: 'Left Hand of Darkness', zhName: '黑暗左手', zhStats: ['召喚物額外 20% 物理減傷、+23% 混沌抗性'], stage: 3, act: 4 },
      { name: 'Fleshcrafting', zhName: '血肉塑形', zhStats: ['召喚物 +15% 生命轉額外 ES、自身 4% 生命轉 ES'], stage: 3, act: 5 },
      { name: 'Restless Dead', zhName: '不息亡靈', zhStats: ['召喚物復甦速度加快 25%'], stage: 3, act: 5 },
    ],
  },
];

const nameToIds = new Map();
for (const [id, n] of Object.entries(graph)) {
  if (!n.n) continue;
  const k = n.n.toLowerCase();
  if (!nameToIds.has(k)) nameToIds.set(k, []);
  nameToIds.get(k).push(id);
}

const isUnallocatableMastery = (n) => !n || (n.k === 0 && /Mastery$/i.test(n.n || ''));

function shortestPathFromSet(allocated, targetId) {
  if (allocated.has(targetId)) return [targetId];
  const prev = new Map();
  const q = [];
  for (const id of allocated) { prev.set(id, null); q.push(id); }
  let head = 0;
  while (head < q.length) {
    const cur = q[head++];
    for (const nb of graph[cur]?.e ?? []) {
      if (prev.has(nb) || isUnallocatableMastery(graph[nb])) continue;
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

for (const cfg of BUILDS) {
  const startId = findStartId(cfg.className);
  const s = graph[startId];
  const resolved = cfg.targets.map((t, i) => {
    const ids = (nameToIds.get(t.name.toLowerCase()) || []).slice();
    if (!ids.length) { console.warn(`  ⚠ [${cfg.slug}] notable not found: ${t.name}`); return null; }
    ids.sort((a, b) => Math.hypot(graph[a].x - s.x, graph[a].y - s.y) - Math.hypot(graph[b].x - s.x, graph[b].y - s.y));
    return { ...t, id: ids[0], order: i + 1 };
  }).filter(Boolean);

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
        const key = (n.n || '').toLowerCase();
        const zhN = allocZhName.get(key) || (n.k === 0 ? translateSmall(n.n).zhName : n.n || '天賦節點');
        const st = n.k > 0 ? (rawStatMap.get(key) || []) : translateSmall(n.n).zhStats;
        bgNodes.push({ id, x: Math.round(n.x), y: Math.round(n.y), k: n.k, n: zhN, s: st });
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
    const sm = translateSmall(n.n);
    return {
      id: a.id, x: Math.round(n.x), y: Math.round(n.y), k: n.k,
      n: t?.zhName || sm.zhName,
      s: t?.zhStats || sm.zhStats,
      st: a.stage, act: a.act, step: a.step, ord: t?.order || 0,
    };
  });

  const actMaxStep = {};
  for (const a of allocList) actMaxStep[a.act] = Math.max(actMaxStep[a.act] || 0, a.step);
  // Ensure monotonic actMaxStep for acts 1..5
  for (let act = 1; act <= 5; act++) {
    actMaxStep[act] = Math.max(actMaxStep[act] || 0, actMaxStep[act - 1] || 0);
  }

  const payload = {
    bounds: { minX: Math.round(minX), maxX: Math.round(maxX), minY: Math.round(minY), maxY: Math.round(maxY) },
    totalPoints: allocList.length - 1,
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
