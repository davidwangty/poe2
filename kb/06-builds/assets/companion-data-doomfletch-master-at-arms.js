// Side panel data for the Doomfletch / Spiral Volley / Master at Arms guide, Lv 1 → 96, patch 1.0.1.
// act 1–5 = campaign, act 6 = interlude and maps. Numbers: kb/06-builds/research/doomfletch-master-at-arms-sources.md
window.COMPANION_DOOMFLETCH_MASTER_AT_ARMS = {
  buildId: 'doomfletch-master-at-arms',
  title: '速查',
  stages: [
    { label: '第 1 章（Lv 1–15）', short: '第 1 章', act: 1 },
    { label: '第 2 章（Lv 16–31）', short: '第 2 章', act: 2 },
    { label: '第 3 章（Lv 32–45）', short: '第 3 章', act: 3 },
    { label: '第 4 章（Lv 46–51）', short: '第 4 章', act: 4 },
    { label: '第 5 章（Lv 52–57）', short: '第 5 章', act: 5 },
    { label: '間章和輿圖（Lv 58–96）', short: 'Lv 58–96', act: 6 },
  ],
  actSkills: {
    1: {
      spirit: '打完迷霧之王有精魂 30：<code>風魔舞者 (Wind Dancer)</code>。',
      items: [
        { name: '閃電箭矢 (Lightning Arrow)', type: 'skill', tag: '主力', sups: ['閃電同調 [T1]', '疾速攻擊 I [T1]'], note: '打中一隻，閃電會連到旁邊的怪。' },
        { name: '雷霆之杖 (Lightning Rod)', type: 'skill', tag: '打王', sups: ['閃電同調 [T1]', '疾速攻擊 I [T1]'], note: '先在王旁邊插 2–3 支，再射閃電箭矢。' },
      ],
    },
    2: {
      spirit: '精魂 30：<code>風魔舞者 (Wind Dancer)</code>。',
      items: [
        { name: '閃電箭矢 (Lightning Arrow)', type: 'skill', tag: '主力', sups: ['閃電同調 [T1]', '元素武裝 II [T2]', '疾速攻擊 I [T1]'], note: 'Lv 22 可以換滅世，要 41 敏捷。' },
        { name: '雷霆之杖 (Lightning Rod)', type: 'skill', tag: '打王', sups: ['閃電同調 [T1]', '元素武裝 II [T2]'] },
      ],
    },
    3: {
      spirit: '打完沼澤女巫有精魂 60：<code>風魔舞者 (Wind Dancer)</code> 30 ＋ <code>鬼魂之舞 (Ghost Dance)</code> 30。',
      items: [
        { name: '閃電箭矢 (Lightning Arrow)', type: 'skill', tag: '主力', sups: ['閃電同調 [T1]', '元素武裝 II [T2]', '疾速攻擊 I [T1]'] },
        { name: '雷霆之杖 (Lightning Rod)', type: 'skill', tag: '打王', sups: ['閃電同調 [T1]', '元素武裝 II [T2]'] },
      ],
    },
    4: {
      spirit: '精魂 60：<code>風魔舞者 (Wind Dancer)</code> 30 ＋ <code>鬼魂之舞 (Ghost Dance)</code> 30。',
      items: [
        { name: '閃電箭矢 (Lightning Arrow)', type: 'skill', tag: '主力，用到 Lv 51', sups: ['閃電同調 [T1]', '元素武裝 II [T2]', '疾速攻擊 II [T4]'] },
        { name: '無畏突刺 (Engage)', type: 'skill', tag: '武器組 II：雙綠獠牙', sups: ['疾速攻擊 II [T4]', '充能滿盈 I [T1]'], note: '先練手感：戳一下，換武器，射。' },
      ],
    },
    5: {
      spirit: '精魂 100：<code>風魔舞者 (Wind Dancer)</code> 30 ＋ <code>鬼魂之舞 (Ghost Dance)</code> 30 ＋ <code>競技場之血 (Blood of the Arena)</code> 40。',
      items: [
        { name: '螺旋之弦 (Spiral Volley)', type: 'skill', tag: '武器組 I：滅世 · Lv 52、92 敏捷', sups: ['撤退 II [T3]', '能量球增強 [T2]', '處刑 II [T4]'], note: '有狂怒球才射。撤退要先用近戰打中，戳一下就成立。處刑要貧血，懦夫的遺產給。' },
        { name: '無畏突刺 (Engage)', type: 'skill', tag: '武器組 II：雙綠獠牙', sups: ['充能滿盈 I [T1]', '盛怒 II [T4]', '疾速攻擊 II [T4]'], note: '16 級以前，戳一下拿 2 顆狂怒球。' },
        { name: '燃焰漩渦 (Blazing Vortex)', type: 'skill', tag: '武器組 III：希望之火給的', sups: ['耐久 II [T4]', '冷卻時間恢復 II [T4]'], note: '丟在大群怪中間，再把箭射進去。' },
      ],
    },
    6: {
      spirit: '精魂 100：<code>風魔舞者 (Wind Dancer)</code> 30 ＋ <code>鬼魂之舞 (Ghost Dance)</code> 30 ＋ <code>競技場之血 (Blood of the Arena)</code> 40。',
      items: [
        { name: '螺旋之弦 (Spiral Volley)', type: 'skill', tag: '武器組 I · 18 級 Lv 78 · 20 級 Lv 90', sups: ['撤退 III [T5]', '能量球增強 [T2]', '處刑 III [T5]', '彈射 II [T4]', '神主的掌握'], note: '生命藥劑是彈藥，十輪就乾。處刑要貧血，懦夫的遺產給。' },
        { name: '無畏突刺 (Engage)', type: 'skill', tag: '武器組 II · Lv 66 起用 16 級', sups: ['充能滿盈 II [T5]', '盛怒 III [T5]', '疾速攻擊 II [T4]', '先祖怒嚎 II [T5]'], note: '16 級起，戳一下拿 3 顆狂怒球。第 5 孔不用開。' },
        { name: '燃焰漩渦 (Blazing Vortex)', type: 'skill', tag: '武器組 III · 5.6 秒一次', sups: ['耐久 II [T4]', '冷卻時間恢復 II [T4]', '疾速攻擊 II [T4]', '集中範圍 [T1]', '烏特雷的儀式'], note: '魔力不夠，先買烏特雷的儀式。' },
        { name: '冰凍印記 (Freezing Mark)', type: 'skill', tag: '武器組 III · 打王先上，17 秒一次', sups: ['永恆印記 [T3]', '汲取印記 II [T4]', '蓄電印記 [T5]', '冰冷專精 [T5]'] },
        { name: '風魔舞者 (Wind Dancer)', type: 'spirit', tag: '30 精魂', sups: ['增幅光環 II [T3]', '生命偷取 III [T5]', '擊退 [T3]', '奇襲 [T2]'] },
        { name: '鬼魂之舞 (Ghost Dance)', type: 'spirit', tag: '30 精魂', sups: ['冷卻時間恢復 II [T4]'] },
        { name: '競技場之血 (Blood of the Arena)', type: 'spirit', tag: '40 精魂，昇華給的', sups: ['物理專精 [T5]', '極惡打擊 II [T4]'] },
      ],
    },
  },
  actGear: {
    1: { summary: '看到更好的弓就換。', regex: '弓|移動速度', slots: [{ slot: '弓', mods: ['每秒傷害最高的'] }, { slot: '鞋子', mods: ['移動速度'] }] },
    2: { summary: 'Lv 22 換滅世。', regex: '弓|移動速度|敏捷', slots: [{ slot: '弓', mods: ['滅世 (Doomfletch)：約 30 崇高，要 Lv 22、41 敏捷'] }, { slot: '防具', mods: ['閃避和能量護盾、生命'] }] },
    3: { summary: '防具要同時有閃避和能量護盾。', regex: '(火焰|冰冷|閃電)抗性|移動速度', slots: [{ slot: '防具', mods: ['閃避和能量護盾、生命、抗性'] }, { slot: '戒指', mods: ['攻擊附加物理傷害、抗性'] }] },
    4: { summary: '買齊 Lv 52 要換的東西。', regex: '(火焰|冰冷|閃電)抗性|敏捷', slots: [{ slot: '武器組 II', mods: ['兩把綠獠牙 (Greentusk)，每把 5–19 崇高'] }, { slot: '箭袋', mods: ['致命抽取 (The Lethal Draw)：消耗 10%、恢復量 9% 以上'] }, { slot: '武器組 III', mods: ['希望之火 (The Flame of Hope)：Lv 50、89 敏捷'] }] },
    5: { summary: '換成螺旋之弦。要 92 敏捷。', regex: '(火焰|冰冷|閃電|混沌)抗性|附加.*物理', slots: [{ slot: '腰帶', mods: ["懦夫的遺產 (Coward's Legacy)"] }, { slot: '生命藥劑', mods: ['恢復量越高越好，它是彈藥'] }] },
    6: {
      summary: '先買齊核心，再照攻略的升級順序。',
      regex: '(火焰|冰冷|閃電|混沌)抗性|附加.*物理',
      slots: [
        { slot: '生命藥劑', mods: ['契機 (Opportunity)：Lv 60，恢復量 125% 以上'] },
        { slot: '項鍊', mods: ['磨難之軛 (Yoke of Suffering)：未汙染的', '塗油：先敏捷演替，有錢換激情'] },
        { slot: '弓', mods: ['塔普塔特靈魂核心 ＋ 費爾羅的狩獵符文：+17%', '最後換符鍛的，元素額外傷害要 100% 以上'] },
        { slot: '希望之火', mods: ['物品等級 78 以上，漩渦才有 18 級'] },
        { slot: '手套和戒指', mods: ['攻擊附加物理傷害、生命、魔力、抗性'] },
        { slot: '頭盔', mods: ['能量護盾越高越好：欺詐面具把它變成閃避'] },
      ],
    },
  },
};
