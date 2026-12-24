// Side panel data for the Blade Vortex Pathfinder guide, Lv 1 → 90, patch 1.0.1.
// act 1–5 = campaign with the poison bow, act 6 = Act 6 and maps with two daggers. Numbers: kb/06-builds/research/acidic-concoction-sources.md
window.COMPANION_ACIDIC = {
  buildId: 'acidic-concoction',
  title: '速查',
  stages: [
    { label: '第 1 章', short: '第 1 章', act: 1, pts: 17 },
    { label: '第 2 章', short: '第 2 章', act: 2, pts: 34 },
    { label: '第 3 章', short: '第 3 章', act: 3, pts: 49 },
    { label: '第 4 章', short: '第 4 章', act: 4, pts: 68 },
    { label: '第 5 章', short: '第 5 章', act: 5, pts: 72 },
    { label: '第 6 章、輿圖', short: '第 6 章、輿圖', act: 6, pts: 114 },
  ],
  actSkills: {
    1: {
      spirit: '打完迷霧之王有 30 精魂：開<strong>風魔舞者</strong>。',
      items: [
        { name: '毒爆箭矢 (Poisonburst Arrow)', type: 'skill', tag: '弓分頁 · Lv 1 · 清小怪', sups: ['遞增之毒 [T1]', '極速苦痛 I [T1]'], note: '第一顆技能寶石就切它。' },
        { name: '藤蔓箭矢 (Vine Arrow)', type: 'skill', tag: '弓分頁 · Lv 6 · 打稀有怪和王先種', sups: ['極速苦痛 I [T1]'], note: '讓敵人慢 40%。' },
        { name: '毒素植栽 (Toxic Growth)', type: 'skill', tag: '弓分頁 · Lv 14 · 打王', sups: ['遞增之毒 [T1]', '極速苦痛 I [T1]'], note: '先射膿包，再用毒爆箭矢去射它們。' },
        { name: '風魔舞者 (Wind Dancer)', type: 'spirit', tag: '弓分頁 · Lv 10 · 30 精魂', sups: [], note: '被打中就全部消失。' },
      ],
    },
    2: {
      spirit: '精魂 30：Lv 26 把風魔舞者換成<strong>瘟疫之捷</strong>。',
      items: [
        { name: '毒爆箭矢 (Poisonburst Arrow)', type: 'skill', tag: '清小怪', sups: ['遞增之毒 [T1]', '極速苦痛 I [T1]'], note: '' },
        { name: '毒氣箭矢 (Gas Arrow)', type: 'skill', tag: '弓分頁 · Lv 22 · 打王第一發', sups: ['致命毒藥 I [T2]', '極速苦痛 I [T1]'], note: '毒素植栽射進毒霧，約 0.3 秒就爆。' },
        { name: '毒素植栽 (Toxic Growth)', type: 'skill', tag: '打王主力，連射進毒霧', sups: ['遞增之毒 [T1]', '致命毒藥 I [T2]'], note: '低階工匠石先給它開第 3 孔。' },
        { name: '瘟疫之捷 (Herald of Plague)', type: 'spirit', tag: '弓分頁 · Lv 26 · 30 精魂', sups: [], note: '殺死中毒的怪，毒傳給旁邊 3–5 隻。' },
      ],
    },
    3: {
      spirit: '精魂 60（沼澤女巫 +30）：瘟疫之捷 30 ＋ 風魔舞者 30。',
      items: [
        { name: '毒爆箭矢 (Poisonburst Arrow)', type: 'skill', tag: '清小怪', sups: ['遞增之毒 [T1]', '極速苦痛 II [T3]', '分裂 [T3]'], note: '' },
        { name: '毒氣箭矢 (Gas Arrow)', type: 'skill', tag: '打王第一發', sups: ['致命毒藥 I [T2]', '極速苦痛 II [T3]', '持續地面 I [T2]'], note: '' },
        { name: '毒素植栽 (Toxic Growth)', type: 'skill', tag: '打王主力，連射進毒霧', sups: ['遞增之毒 [T1]', '極速苦痛 II [T3]', '集中範圍 [T1]'], note: '' },
      ],
    },
    4: {
      spirit: '精魂 60：瘟疫之捷 30 ＋ 風魔舞者 30。',
      items: [
        { name: '毒爆箭矢 (Poisonburst Arrow)', type: 'skill', tag: '清小怪', sups: ['致命毒藥 II [T4]', '極速苦痛 II [T3]', '分裂 [T3]'], note: '' },
        { name: '毒氣箭矢 (Gas Arrow)', type: 'skill', tag: '打王第一發', sups: ['致命毒藥 II [T4]', '極速苦痛 II [T3]', '持續地面 I [T2]'], note: '' },
        { name: '毒素植栽 (Toxic Growth)', type: 'skill', tag: '打王主力，連射進毒霧', sups: ['致命毒藥 II [T4]', '極速苦痛 II [T3]', '遞增之毒 [T1]'], note: '' },
      ],
    },
    5: {
      spirit: '精魂 100（凋落者 +40）：瘟疫之捷 30 ＋ 風魔舞者 30 ＋ <strong>凋零光環 30</strong>。',
      items: [
        { name: '毒爆箭矢 (Poisonburst Arrow)', type: 'skill', tag: '清小怪', sups: ['致命毒藥 II [T4]', '極速苦痛 II [T3]', '分裂 [T3]'], note: '' },
        { name: '毒氣箭矢 (Gas Arrow)', type: 'skill', tag: '打王第一發', sups: ['致命毒藥 II [T4]', '持續地面 II [T5]'], note: '' },
        { name: '毒素植栽 (Toxic Growth)', type: 'skill', tag: '打王主力，連射進毒霧', sups: ['致命毒藥 II [T4]', '極速苦痛 II [T3]', '遞增之毒 [T1]'], note: '' },
        { name: '凋零光環 (Withering Presence)', type: 'spirit', tag: '秘巫分頁 · 30 精魂', sups: [], note: '站在敵人 4 公尺內才會疊。' },
      ],
    },
    6: {
      spirit: '精魂 135（任務 100 ＋ 項鍊 35）：貪婪蟲群、凋零光環、瘟疫之捷，各 30。Lv 66 再加維里西姆顯化 30。',
      items: [
        { name: '毒蛇噬咬 (Viper\'s Bite)', type: 'skill', tag: '匕首及陷阱分頁 · 先咬 3 下', sups: ['穿刺 [T4]', '盛怒 III [T5]', '疾速攻擊 II [T4]', '效率 II [T4]'], note: '把目標的中毒變成壞死劇毒，也疊穿刺和盛怒。插了穿刺輔助，它就不會吃掉穿刺。' },
        { name: '飛刃風暴 (Blade Vortex)', type: 'skill', tag: '匕首及陷阱分頁 · 再引導約 1.5 秒', sups: ['致命毒藥 II [T4]', '野性殘暴 II [T2]', '割除 [T3]', '極速苦痛 II [T3]', '分量 [T5]'], note: '抽穿刺變成飛刃。鬆開以後，飛刃還會繞著你轉。' },
        { name: '貪婪蟲群 (Ravenous Swarm)', type: 'spirit', tag: '秘巫分頁 · 切 10 級 · 30 精魂、65 智慧', sups: ['穿刺 [T4]', '疾速攻擊 II [T4]'], note: '替你下毒和疊穿刺。9 級以上有 4 群。' },
        { name: '凋零光環 (Withering Presence)', type: 'spirit', tag: '秘巫分頁 · 30 精魂', sups: [], note: '4 公尺內的敵人受到更多持續傷害。' },
        { name: '瘟疫之捷 (Herald of Plague)', type: 'spirit', tag: '弓分頁 · 30 精魂', sups: [], note: '清圖用。' },
        { name: '維里西姆顯化 (Verisium Manifestations)', type: 'spirit', tag: '市集 2 崇高 · Lv 66 · 30 精魂', sups: ['穿刺 [T4]', '疾速攻擊 II [T4]', '連鎖 II [T2]', '多重射擊 II [T2]'], note: '清圖用：遠處的怪先被疊好穿刺。穿上拒絕命運後，精魂不夠就關掉它。' },
      ],
    },
  },
  actGear: {
    1: {
      summary: '看到物理傷害更高的弓就換。Lv 5 短弓、Lv 11 守護者之弓。',
      regex: '"物理傷害|移動速度|攻擊速度"',
      slots: [
        { slot: '弓', mods: ['物理傷害'] },
        { slot: '手套', mods: ['有 8 崇高就買瘟疫之指，Lv 4 就能戴'] },
        { slot: '戒指', mods: ['攻擊附加傷害；有瘟疫之指時，火、冰、電都算'] },
        { slot: '鞋子', mods: ['移動速度'] },
      ],
    },
    2: {
      summary: 'Lv 16 反曲弓，Lv 22 合成弓。打尾王前補閃電抗性。',
      regex: '"物理傷害|移動速度|攻擊速度|閃電抗性"',
      slots: [
        { slot: '弓', mods: ['物理傷害'] },
        { slot: '箭袋', mods: ['弓技能的傷害、攻擊速度'] },
        { slot: '其他', mods: ['生命、抗性'] },
      ],
    },
    3: {
      summary: 'Lv 39 換裂舌，1 崇高，用到 Lv 54。',
      regex: '"物理傷害|中毒的幅度|火焰抗性|移動速度"',
      slots: [
        { slot: '弓', mods: ['裂舌'] },
        { slot: '箭袋', mods: ['Lv 39 劇毒箭袋：固定詞綴有中毒幅度'] },
        { slot: '戒指', mods: ['攻擊附加傷害、生命、抗性'] },
      ],
    },
    4: {
      summary: 'Lv 52 的 13 級寶石要 92 敏捷。天賦給 85，裝備補 7。',
      regex: '"物理傷害|中毒的幅度|敏捷|攻擊附加"',
      slots: [
        { slot: '弓', mods: ['裂舌，或物理傷害更高的稀有弓'] },
        { slot: '戒指', mods: ['攻擊附加物理傷害、敏捷'] },
        { slot: '其他', mods: ['生命、抗性'] },
      ],
    },
    5: {
      summary: '開始收 Lv 61 要用的東西：兩把五指短劍、蝮吻、有精魂的項鍊。',
      regex: '"物理傷害|精魂|攻擊附加|移動速度"',
      slots: [
        { slot: '匕首', mods: ['五指短劍 ×2：物理每秒傷害 180 以上'] },
        { slot: '手套', mods: ['蝮吻'] },
        { slot: '項鍊', mods: ['精魂 35、生命、抗性'] },
        { slot: '其他', mods: ['生命、抗性。進輿圖前三種抗性 75%'] },
      ],
    },
    6: {
      summary: '照這個順序買。前 6 步約 100 崇高，連結在本文的「進輿圖後的升級順序」。',
      regex: '"物理傷害|精魂|中毒的幅度|攻擊附加"',
      slots: [
        { slot: '1. 飛刃第 4 孔', mods: ['極速苦痛 II'] },
        { slot: '2. 項鍊塗油', mods: ['流沙，2 崇高'] },
        { slot: '3. 匕首的孔', mods: ['兩把都插高階鍛鐵符文'] },
        { slot: '4. 戒指兩枚', mods: ['攻擊附加物理傷害 11、生命 50、抗性'] },
        { slot: '5. 胸甲的孔', mods: ['增援保護符文 ×2'] },
        { slot: '6. 頭盔、鞋子', mods: ['符鍛死亡之面、符鍛片狀輕鞋：生命、抗性'] },
        { slot: '7. 匕首', mods: ['兩把都換成物理每秒傷害 230'] },
        { slot: '8. 珠寶三顆', mods: ['綠寶石：中毒幅度 9、攻擊傷害 9'] },
        { slot: '9. 項鍊', mods: ['拒絕命運，重新塗流沙'] },
        { slot: '10. 飛刃第 5 孔', mods: ['分量'] },
        { slot: '11. Lv 80 頭盔、鞋子', mods: ['符鍛獰笑之面、符鍛捷足輕鞋'] },
        { slot: '12. 匕首', mods: ['兩把都換成物理每秒傷害 280'] },
      ],
    },
  },
};
