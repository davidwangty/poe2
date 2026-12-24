// Side panel data for the trap Infiltrator guide, Lv 1 → 90, patch 1.0.1.
// act 1–5 = campaign (5 = Acts 5 and 6), act 6 = maps. Numbers: kb/06-builds/research/infiltrator-sources.md
window.COMPANION_INFILTRATOR = {
  buildId: 'infiltrator',
  title: '速查',
  stages: [
    { label: '第 1 章', short: '第 1 章', act: 1, pts: 18 },
    { label: '第 2 章', short: '第 2 章', act: 2, pts: 37 },
    { label: '第 3 章', short: '第 3 章', act: 3, pts: 51 },
    { label: '第 4 章', short: '第 4 章', act: 4, pts: 69 },
    { label: '第 5、6 章', short: '第 5、6 章', act: 5, pts: 79 },
    { label: '輿圖', short: '輿圖', act: 6, pts: 115 },
  ],
  actSkills: {
    1: {
      spirit: '打完迷霧之王有 30 精魂：開<strong>碎屑回收</strong>。',
      items: [
        { name: '破片陷阱 (Shrapnel Trap)', type: 'skill', tag: '陷阱武器自帶 · 0 魔力', sups: ['野性殘暴 I [T1]', '重新佈署 I [T1]'], note: '丟在怪會經過的地方。1.6 公尺內就爆。' },
        { name: '急凍陷阱 (Freezing Trap)', type: 'skill', tag: '匕首及陷阱分頁 · Lv 1', sups: ['集中範圍 [T1]', '重新佈署 I [T1]'], note: '先冰住敵人。' },
        { name: '震盪陷阱 (Concussive Trap)', type: 'skill', tag: '匕首及陷阱分頁 · Lv 6', sups: ['集中範圍 [T1]', '重新佈署 I [T1]'], note: '丟在冰住的敵人身上，傷害多 3 倍以上。' },
        { name: '虛空匕首 (Ethereal Knives)', type: 'skill', tag: '匕首及陷阱分頁 · Lv 1 · 匕首放武器組 II', sups: [], note: '陷阱用完時射。Lv 16 以後不需要。' },
        { name: '暗影斗篷 (Shroud)', type: 'skill', tag: '匕首及陷阱分頁 · Lv 1 · 要匕首', sups: ['隱藏 [T1]'], note: '保命。每種陷阱回 1 次使用次數。' },
        { name: '碎屑回收 (Scrap Collector)', type: 'spirit', tag: '匕首及陷阱分頁 · Lv 10 · 30 精魂', sups: [], note: '撿 4 片碎屑，多丟一次陷阱。' },
      ],
    },
    2: {
      spirit: '精魂 30：碎屑回收。',
      items: [
        { name: '破片陷阱 (Shrapnel Trap)', type: 'skill', tag: '主力', sups: ['野性殘暴 II [T2]', '重新佈署 I [T1]'], note: '' },
        { name: '飛鏢陷阱 (Dart Traps)', type: 'skill', tag: '第 1 次昇華自帶 · Lv 22 · 自動射', sups: ['活體閃電 I [T2]', '連鎖 II [T2]'], note: '一枚戒指要有攻擊附加閃電傷害，活體閃電才會出現。' },
        { name: '急凍陷阱 (Freezing Trap)', type: 'skill', tag: '先冰住', sups: ['集中範圍 [T1]', '重新佈署 I [T1]'], note: '' },
        { name: '震盪陷阱 (Concussive Trap)', type: 'skill', tag: '丟在冰住的敵人身上', sups: ['集中範圍 [T1]', '重新佈署 I [T1]'], note: '' },
        { name: '碎屑回收 (Scrap Collector)', type: 'spirit', tag: '30 精魂', sups: ['豐沛痕跡 I [T2]', '和諧痕跡 I [T2]'], note: '' },
      ],
    },
    3: {
      spirit: '精魂 60（沼澤女巫 +30）：碎屑回收 30 ＋ <strong>風魔舞者 30</strong>。',
      items: [
        { name: '破片陷阱 (Shrapnel Trap)', type: 'skill', tag: '主力 · Lv 36 自動有第 3 孔', sups: ['野性殘暴 II [T2]', '重新佈署 I [T1]', '集中範圍 [T1]'], note: '' },
        { name: '飛鏢陷阱 (Dart Traps)', type: 'skill', tag: '自動射 · Lv 36 自動有第 3 孔', sups: ['割除 [T3]', '活體閃電 I [T2]', '連鎖 II [T2]'], note: '' },
        { name: '空無陷阱 (Null Trap)', type: 'skill', tag: '匕首及陷阱分頁 · Lv 41 · 換掉震盪陷阱', sups: ['集中範圍 [T1]', '野性殘暴 II [T2]', '重新佈署 I [T1]'], note: '' },
        { name: '急凍陷阱 (Freezing Trap)', type: 'skill', tag: '先冰住', sups: ['集中範圍 [T1]', '重新佈署 I [T1]'], note: '' },
        { name: '應急計畫 (Contingency Plan)', type: 'skill', tag: '匕首及陷阱分頁 · Lv 41 · 只給頭目', sups: ['延長持續時間 II [T3]', '冷卻時間恢復 I [T3]'], note: '6 秒內每次多丟 2 個。冷卻 50 秒。' },
        { name: '引爆 (Detonate)', type: 'skill', tag: '匕首及陷阱分頁 · Lv 31 · 不能插輔助', sups: [], note: '觸發目標點 5.5 公尺內的陷阱。最後一個落地 0.4 秒後再按。' },
        { name: '風魔舞者 (Wind Dancer)', type: 'spirit', tag: '弓分頁 · Lv 10 · 30 精魂', sups: [], note: '' },
      ],
    },
    4: {
      spirit: '精魂 60：碎屑回收 30 ＋ 風魔舞者 30。',
      items: [
        { name: '破片陷阱 (Shrapnel Trap)', type: 'skill', tag: '主力', sups: ['野性殘暴 II [T2]', '重新佈署 I [T1]', '集中範圍 [T1]'], note: '' },
        { name: '飛鏢陷阱 (Dart Traps)', type: 'skill', tag: '自動射', sups: ['割除 [T3]', '活體閃電 II [T4]', '連鎖 II [T2]'], note: '活體閃電 II：同時 8 道，原本 5 道。' },
        { name: '空無陷阱 (Null Trap)', type: 'skill', tag: '', sups: ['集中範圍 [T1]', '野性殘暴 II [T2]', '重新佈署 I [T1]'], note: '' },
        { name: '急凍陷阱 (Freezing Trap)', type: 'skill', tag: '用到 Lv 52', sups: ['集中範圍 [T1]', '重新佈署 I [T1]'], note: '' },
        { name: '應急計畫 (Contingency Plan)', type: 'skill', tag: '只給頭目', sups: ['延長持續時間 II [T3]', '冷卻時間恢復 II [T4]'], note: '' },
        { name: '碎屑回收 (Scrap Collector)', type: 'spirit', tag: '30 精魂', sups: ['豐沛痕跡 II [T4]', '和諧痕跡 II [T3]'], note: '' },
      ],
    },
    5: {
      spirit: '精魂 100（凋落者 +40）：碎屑回收 30 ＋ 風魔舞者 30 ＋ <strong>鬼魂之舞 30</strong>。',
      items: [
        { name: '集束陷阱 (Cluster Trap)', type: 'skill', tag: '匕首及陷阱分頁 · Lv 52 · 換掉急凍陷阱', sups: ['效率 II [T4]', '集中範圍 [T1]', '野性殘暴 II [T2]'], note: '先爆一次，3 秒後 15 顆小炸彈再爆。' },
        { name: '空無陷阱 (Null Trap)', type: 'skill', tag: '', sups: ['集中範圍 [T1]', '野性殘暴 II [T2]', '重新佈署 I [T1]'], note: '' },
        { name: '破片陷阱 (Shrapnel Trap)', type: 'skill', tag: 'Lv 64 自動有第 4 孔', sups: ['野性殘暴 II [T2]', '集中範圍 [T1]', '重新佈署 I [T1]', '分量 [T5]'], note: '' },
        { name: '飛鏢陷阱 (Dart Traps)', type: 'skill', tag: 'Lv 64 自動有第 4 孔', sups: ['割除 [T3]', '活體閃電 II [T4]', '連鎖 II [T2]', '彈射 II [T4]'], note: '' },
        { name: '鬼魂之舞 (Ghost Dance)', type: 'spirit', tag: '匕首及陷阱分頁 · 30 精魂', sups: ['冷卻時間恢復 II [T4]'], note: '被打中時，依閃避值回能量護盾。' },
      ],
    },
    6: {
      spirit: '精魂 100 多：碎屑回收 30 ＋ 風魔舞者 30 ＋ 鬼魂之舞 30。',
      items: [
        { name: '集束陷阱 (Cluster Trap)', type: 'skill', tag: '打王和稀有怪先丟', sups: ['效率 II [T4]', '集中範圍 [T1]', '野性殘暴 II [T2]', '分量 [T5]'], note: '第 4 孔用高階工匠石。' },
        { name: '空無陷阱 (Null Trap)', type: 'skill', tag: '第二個丟', sups: ['集中範圍 [T1]', '野性殘暴 II [T2]', '重新佈署 II [T5]', '混沌同調 [T3]'], note: '第 4 孔用高階工匠石。' },
        { name: '破片陷阱 (Shrapnel Trap)', type: 'skill', tag: '清圖主力，有次數就丟', sups: ['野性殘暴 II [T2]', '集中範圍 [T1]', '重新佈署 II [T5]', '分量 [T5]'], note: 'Lv 90 第 5 孔：多重陷阱。多丟 2 個，但是少 1 次冷卻使用次數、傷害少 20%。' },
        { name: '飛鏢陷阱 (Dart Traps)', type: 'skill', tag: '自動射，負責抽', sups: ['割除 [T3]', '活體閃電 II [T4]', '連鎖 III [T5]', '彈射 II [T4]'], note: '不要插野性殘暴，它會減少閃電傷害。' },
        { name: '絕望 (Despair)', type: 'skill', tag: '秘巫分頁 · Lv 78、18 級、137 智慧', sups: ['增強詛咒 [T5]'], note: '低於 18 級，T15 的敵人不受影響。' },
        { name: '應急計畫 (Contingency Plan)', type: 'skill', tag: '開王用', sups: ['延長持續時間 II [T3]', '冷卻時間恢復 II [T4]'], note: '' },
        { name: '暗影斗篷 (Shroud)', type: 'skill', tag: '保命', sups: ['冷卻時間恢復 II [T4]'], note: '' },
        { name: '引爆 (Detonate)', type: 'skill', tag: '陷阱沒有自己爆的時候按', sups: [], note: '' },
      ],
    },
  },
  actGear: {
    1: {
      summary: '看到物理傷害更高的陷阱就換。Lv 5 陶泥陷阱、Lv 11 鉗咬陷阱。',
      regex: '"物理傷害|移動速度|陷阱技能"',
      slots: [
        { slot: '陷阱', mods: ['物理傷害'] },
        { slot: '武器組 II', mods: ['任何匕首'] },
        { slot: '戒指', mods: ['攻擊附加物理傷害'] },
        { slot: '鞋子', mods: ['移動速度'] },
      ],
    },
    2: {
      summary: 'Lv 16 甕陷阱，Lv 26 刀刃陷阱。Lv 22 前準備一枚有閃電傷害的戒指。',
      regex: '"物理傷害|移動速度|陷阱技能|附加.*閃電傷害"',
      slots: [
        { slot: '陷阱', mods: ['物理傷害、暴擊率'] },
        { slot: '項鍊', mods: ['全部陷阱技能等級 +1'] },
        { slot: '戒指', mods: ['攻擊附加閃電傷害、攻擊附加物理傷害'] },
        { slot: '其他', mods: ['生命、抗性'] },
      ],
    },
    3: {
      summary: 'Lv 33 尖刺陷阱：每次多存 1 層穿刺。',
      regex: '"物理傷害|移動速度|陷阱技能|火焰抗性"',
      slots: [
        { slot: '陷阱', mods: ['尖刺陷阱，物理傷害'] },
        { slot: '項鍊', mods: ['全部陷阱技能等級'] },
        { slot: '戒指', mods: ['攻擊附加物理傷害，一枚有閃電傷害'] },
      ],
    },
    4: {
      summary: 'Lv 45 絆索陷阱。不要用誘導陷阱。腰帶找 8 點以上的力量。',
      regex: '"物理傷害|陷阱技能|穿刺|力量"',
      slots: [
        { slot: '陷阱', mods: ['絆索陷阱，物理傷害'] },
        { slot: '腰帶', mods: ['力量、生命'] },
      ],
    },
    5: {
      summary: 'Lv 57 發條陷阱，Lv 61 精製陷阱。進輿圖前三種抗性 75%。',
      regex: '"物理傷害|陷阱技能|暴擊率|敏捷|移動速度"',
      slots: [
        { slot: '陷阱', mods: ['物理每秒傷害 250 以上'] },
        { slot: '項鍊', mods: ['全部陷阱技能等級 +2、敏捷'] },
        { slot: '珠寶（Lv 54）', mods: ['綠寶石：穿刺幅度、暴擊傷害'] },
        { slot: '其他', mods: ['生命、抗性'] },
      ],
    },
    6: {
      summary: '照這個順序買。前 5 項約 20 崇高，連結在本文的「進輿圖後的升級順序」。',
      regex: '"攻擊附加.*物理傷害|陷阱技能|穿刺幅度|暴擊率"',
      slots: [
        { slot: '1. 陷阱', mods: ['物理每秒傷害 350 以上'] },
        { slot: '2. 項鍊', mods: ['全部陷阱技能等級 +3、暴擊率 20%；塗油流沙'] },
        { slot: '3. 手套', mods: ['攻擊附加物理傷害、暴擊率 20%、生命 70'] },
        { slot: '4. 珠寶', mods: ['綠寶石：穿刺幅度 8、暴擊傷害 12'] },
        { slot: '5. 陷阱的孔', mods: ['高階鍛鐵符文 2 顆'] },
        { slot: '6. 防具', mods: ['頭盔、胸甲、鞋子移速 30%、腰帶力量 18'] },
        { slot: '7. 第 4 孔', mods: ['破片、集束：分量'] },
        { slot: '8. 戒指', mods: ['攻擊附加物理傷害 14。一枚有閃電傷害，一枚有智慧'] },
        { slot: '9. 5 級輔助', mods: ['重新佈署 II 兩顆、混沌同調'] },
        { slot: '10. 防具的孔', mods: ['高階肉體符文 3 顆'] },
        { slot: '11. Lv 74', mods: ['致命陷阱，物理 400、攻擊技能等級 +3'] },
        { slot: '12. 第 4 次昇華', mods: ['偷取視覺'] },
        { slot: '13. 防具的底', mods: ['刺客裝束、先祖頭冠、捷足輕鞋、牢固裹手'] },
        { slot: '14. 塗油', mods: ['混亂攻擊，或效率裝置'] },
      ],
    },
  },
};
