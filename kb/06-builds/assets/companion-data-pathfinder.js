// Side panel data for the Poisonburst Arrow Pathfinder guide, Lv 1 → 90, patch 1.0.1.
// act 1–5 = campaign (5 = Acts 5 and 6), act 6 = maps. Numbers: kb/06-builds/research/pathfinder-sources.md
window.COMPANION_PATHFINDER = {
  buildId: 'pathfinder',
  title: '速查',
  stages: [
    { label: '第 1 章', short: '第 1 章', act: 1, pts: 15 },
    { label: '第 2 章', short: '第 2 章', act: 2, pts: 37 },
    { label: '第 3 章', short: '第 3 章', act: 3, pts: 60 },
    { label: '第 4 章', short: '第 4 章', act: 4, pts: 68 },
    { label: '第 5、6 章', short: '第 5、6 章', act: 5, pts: 82 },
    { label: '輿圖', short: '輿圖', act: 6, pts: 114 },
  ],
  actSkills: {
    1: {
      spirit: '打完迷霧之王有 30 精魂：開<strong>風魔舞者</strong>。',
      items: [
        { name: '毒爆箭矢 (Poisonburst Arrow)', type: 'skill', tag: '弓分頁 · Lv 1 · 清小怪', sups: ['遞增之毒 [T1]', '極速苦痛 I [T1]'], note: '第一顆技能寶石就切它。' },
        { name: '藤蔓箭矢 (Vine Arrow)', type: 'skill', tag: '弓分頁 · Lv 6 · 打稀有怪和王先種', sups: ['極速苦痛 I [T1]'], note: '持續 12 秒，讓敵人慢 40%。中毒的植物會多打傷害。' },
        { name: '毒素植栽 (Toxic Growth)', type: 'skill', tag: '弓分頁 · Lv 14 · 打王', sups: ['遞增之毒 [T1]', '極速苦痛 I [T1]'], note: '先射膿包，再用毒爆箭矢去射它們。' },
        { name: '風魔舞者 (Wind Dancer)', type: 'spirit', tag: '弓分頁 · Lv 10 · 30 精魂', sups: [], note: '最多 3 層，每層多 10% 閃避值。被打中就全部消失。' },
      ],
    },
    2: {
      spirit: '精魂 30：Lv 26 把風魔舞者換成<strong>瘟疫之捷</strong>。',
      items: [
        { name: '毒爆箭矢 (Poisonburst Arrow)', type: 'skill', tag: '清小怪', sups: ['遞增之毒 [T1]', '極速苦痛 I [T1]'], note: '' },
        { name: '毒氣箭矢 (Gas Arrow)', type: 'skill', tag: '弓分頁 · Lv 22 · 打王第一發', sups: ['致命毒藥 I [T2]', '極速苦痛 I [T1]'], note: '毒霧 4 秒。毒素植栽射進毒霧，約 0.3 秒就爆。' },
        { name: '毒素植栽 (Toxic Growth)', type: 'skill', tag: '打王主力，連射進毒霧', sups: ['遞增之毒 [T1]', '致命毒藥 I [T2]'], note: '低階工匠石先給它開第 3 孔。' },
        { name: '藤蔓箭矢 (Vine Arrow)', type: 'skill', tag: '打王先種', sups: ['極速苦痛 I [T1]'], note: '' },
        { name: '瘟疫之捷 (Herald of Plague)', type: 'spirit', tag: '弓分頁 · Lv 26 · 30 精魂', sups: [], note: '殺死中毒的怪，毒傳給旁邊 3–5 隻。' },
      ],
    },
    3: {
      spirit: '精魂 60（沼澤女巫 +30）：瘟疫之捷 30 ＋ 風魔舞者 30。',
      items: [
        { name: '毒爆箭矢 (Poisonburst Arrow)', type: 'skill', tag: '清小怪', sups: ['遞增之毒 [T1]', '極速苦痛 II [T3]', '分裂 [T3]'], note: '' },
        { name: '毒氣箭矢 (Gas Arrow)', type: 'skill', tag: '打王第一發', sups: ['致命毒藥 I [T2]', '極速苦痛 II [T3]', '持續地面 I [T2]'], note: '' },
        { name: '毒素植栽 (Toxic Growth)', type: 'skill', tag: '打王主力，連射進毒霧', sups: ['遞增之毒 [T1]', '極速苦痛 II [T3]', '集中範圍 [T1]'], note: '' },
        { name: '藤蔓箭矢 (Vine Arrow)', type: 'skill', tag: '打王先種', sups: ['極速苦痛 II [T3]'], note: '' },
      ],
    },
    4: {
      spirit: '精魂 60：瘟疫之捷 30 ＋ 風魔舞者 30。',
      items: [
        { name: '毒爆箭矢 (Poisonburst Arrow)', type: 'skill', tag: '清小怪', sups: ['致命毒藥 II [T4]', '極速苦痛 II [T3]', '分裂 [T3]'], note: '' },
        { name: '毒氣箭矢 (Gas Arrow)', type: 'skill', tag: '打王第一發', sups: ['致命毒藥 II [T4]', '極速苦痛 II [T3]', '持續地面 I [T2]'], note: '' },
        { name: '毒素植栽 (Toxic Growth)', type: 'skill', tag: '打王主力，連射進毒霧', sups: ['致命毒藥 II [T4]', '極速苦痛 II [T3]', '遞增之毒 [T1]'], note: '' },
        { name: '藤蔓箭矢 (Vine Arrow)', type: 'skill', tag: '打王先種', sups: ['極速苦痛 II [T3]'], note: '' },
      ],
    },
    5: {
      spirit: '精魂 100（凋落者 +40）：瘟疫之捷 30 ＋ 風魔舞者 30 ＋ <strong>凋零光環 30</strong>。',
      items: [
        { name: '毒爆箭矢 (Poisonburst Arrow)', type: 'skill', tag: '清小怪', sups: ['致命毒藥 II [T4]', '極速苦痛 II [T3]', '分裂 [T3]'], note: '' },
        { name: '毒氣箭矢 (Gas Arrow)', type: 'skill', tag: '打王第一發', sups: ['致命毒藥 II [T4]', '持續地面 II [T5]', '增幅光環 II [T3]'], note: '持續地面 II 讓毒霧變 6 秒。' },
        { name: '毒素植栽 (Toxic Growth)', type: 'skill', tag: '打王主力，連射進毒霧', sups: ['致命毒藥 II [T4]', '極速苦痛 II [T3]', '遞增之毒 [T1]'], note: '' },
        { name: '藤蔓箭矢 (Vine Arrow)', type: 'skill', tag: '打王先種', sups: ['極速苦痛 II [T3]', '延長持續時間 II [T3]'], note: '' },
        { name: '瘟疫之捷 (Herald of Plague)', type: 'spirit', tag: '30 精魂', sups: ['混沌專精 [T5]'], note: '' },
        { name: '凋零光環 (Withering Presence)', type: 'spirit', tag: '秘巫分頁 · 切 6 級 · 30 精魂', sups: [], note: '要 35 智慧。站在敵人 4 公尺內才會疊。' },
      ],
    },
    6: {
      spirit: '精魂約 195：瘟疫之捷 30 ＋ 風魔舞者 30 ＋ 凋零光環 30。最後再加無盡怒火 100。',
      items: [
        { name: '毒素植栽 (Toxic Growth)', type: 'skill', tag: '打王主力，連射進毒霧', sups: ['致命毒藥 II [T4]', '極速苦痛 II [T3]', '艾爾卡莉之慾', '長引線 II [T5]', '集中範圍 [T1]'], note: '契機的 10 箭留給它。第 5 孔最後再開。' },
        { name: '毒氣箭矢 (Gas Arrow)', type: 'skill', tag: '打王第一發，每 8 發補一次', sups: ['致命毒藥 II [T4]', '持續地面 II [T5]', '增幅光環 II [T3]', '進逼地面 [T2]'], note: '' },
        { name: '毒爆箭矢 (Poisonburst Arrow)', type: 'skill', tag: '清地圖', sups: ['致命毒藥 II [T4]', '極速苦痛 II [T3]', '遞增之毒 [T1]', '分裂 [T3]'], note: '開了無盡怒火，遞增之毒換成特卡蒂的憤怒。' },
        { name: '藤蔓箭矢 (Vine Arrow)', type: 'skill', tag: '打王先種', sups: ['極速苦痛 II [T3]', '延長持續時間 II [T3]'], note: '' },
        { name: '瘟疫之捷 (Herald of Plague)', type: 'spirit', tag: '30 精魂', sups: ['混沌專精 [T5]'], note: '' },
        { name: '無盡怒火 (Eternal Rage)', type: 'spirit', tag: '原始分頁 · Lv 72 起 · 100 精魂、103 力量', sups: [], note: '兩個武器組都要打開。能不能一直停在 30 盛怒，還沒在遊戲內確認。' },
      ],
    },
  },
  actGear: {
    1: {
      summary: '看到物理傷害更高的弓就換。Lv 5 短弓、Lv 11 守護者之弓。',
      regex: '"物理傷害|移動速度|攻擊速度"',
      slots: [
        { slot: '弓', mods: ['物理傷害'] },
        { slot: '手套', mods: ['有 8 崇高就買瘟疫之指 (Plaguefinger)，Lv 4 就能戴'] },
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
      summary: 'Lv 39 換裂舌 (Slivertongue)，1 崇高。Lv 41 起要多補一點敏捷。',
      regex: '"物理傷害|中毒的幅度|敏捷|火焰抗性"',
      slots: [
        { slot: '弓', mods: ['裂舌 (Slivertongue)，用到 Lv 54'] },
        { slot: '箭袋', mods: ['Lv 39 劇毒箭袋：固定詞綴有中毒幅度'] },
        { slot: '戒指', mods: ['敏捷 10 以上，攻擊附加傷害'] },
      ],
    },
    4: {
      summary: 'Lv 48 點到兩個珠寶插槽，放 1 崇高的綠寶石。Lv 52 要 92 敏捷。',
      regex: '"中毒的幅度|投射物傷害|敏捷|攻擊附加"',
      slots: [
        { slot: '珠寶', mods: ['綠寶石：你施加中毒的幅度、投射物傷害'] },
        { slot: '其他', mods: ['生命、抗性、敏捷'] },
      ],
    },
    5: {
      summary: '<strong>Lv 55 一起換符鍛滅世和瘟疫之指，約 33 崇高。</strong>要 97 敏捷。進輿圖前三種抗性 75%。',
      regex: '"精魂|攻擊附加.*物理傷害|移動速度|敏捷"',
      slots: [
        { slot: '弓', mods: ['符鍛滅世 (Doomfletch)：每一元素額外傷害 100%'] },
        { slot: '手套', mods: ['瘟疫之指 (Plaguefinger)'] },
        { slot: '胸甲', mods: ['Lv 65：精魂 40、生命 80、閃避值'] },
      ],
    },
    6: {
      summary: '照這個順序買。前 5 項約 100 崇高，連結在本文的「進輿圖後的升級順序」。',
      regex: '"攻擊附加.*物理傷害|精魂|中毒的幅度|投射物傷害"',
      slots: [
        { slot: '1. 珠寶', mods: ['綠寶石：中毒幅度 10、投射物傷害 10'] },
        { slot: '2. 第 4 孔', mods: ['毒素植栽：艾爾卡莉之慾、長引線 II'] },
        { slot: '3. 弓、手套', mods: ['符鍛滅世 (Doomfletch) 100%＋瘟疫之指 (Plaguefinger)'] },
        { slot: '4. 防具', mods: ['胸甲精魂 40、頭盔、鞋子移速 30%、腰帶'] },
        { slot: '5. 箭袋、藥劑', mods: ['致命抽取 (The Lethal Draw) 8%＋契機 (Opportunity) 125%'] },
        { slot: '6. 弓的孔', mods: ['特盧達納魔偶'] },
        { slot: '7. 項鍊', mods: ['精魂 45、生命 80；塗油重磅彈藥'] },
        { slot: '8. 戒指', mods: ['攻擊附加物理傷害 16、生命 60、抗性'] },
        { slot: '9. 符文', mods: ['高階肉體符文 3 顆、花魁蔓南的殘酷符文'] },
        { slot: '10. 弓的第 2 孔', mods: ['費爾羅的狩獵符文'] },
        { slot: '11. 無盡怒火', mods: ['＋特卡蒂的憤怒。要 103 力量'] },
      ],
    },
  },
};
