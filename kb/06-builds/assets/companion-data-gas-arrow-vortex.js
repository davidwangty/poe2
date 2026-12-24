// Side panel data for the Gas Arrow + Blazing Vortex Infiltrator guide, Lv 1 → 90, patch 1.0.1.
// act 1–5 = campaign (5 = Acts 5 and 6), act 6 = maps. Numbers: kb/06-builds/research/gas-arrow-vortex-sources.md
window.COMPANION_GAS_ARROW = {
  buildId: 'gas-arrow-vortex',
  title: '速查',
  stages: [
    { label: '第 1 章', short: '第 1 章', act: 1, pts: 16 },
    { label: '第 2 章', short: '第 2 章', act: 2, pts: 39 },
    { label: '第 3 章', short: '第 3 章', act: 3, pts: 55 },
    { label: '第 4 章', short: '第 4 章', act: 4, pts: 66 },
    { label: '第 5、6 章', short: '第 5、6 章', act: 5, pts: 80 },
    { label: '輿圖', short: '輿圖', act: 6, pts: 114 },
  ],
  actSkills: {
    1: {
      spirit: '打完迷霧之王有 30 精魂：開<strong>閃電之捷</strong>。',
      items: [
        { name: '閃電箭矢 (Lightning Arrow)', type: 'skill', tag: '弓分頁 · Lv 1', sups: ['閃電同調 [T1]', '疾速攻擊 I [T1]'], note: '清怪和打王都用它。' },
        { name: '雷霆之杖 (Lightning Rod)', type: 'skill', tag: '弓分頁 · Lv 1 · 打王', sups: ['閃電同調 [T1]', '疾速攻擊 I [T1]'], note: '先在王旁邊插 2–3 支，再射閃電箭矢。' },
        { name: '閃電之捷 (Herald of Thunder)', type: 'spirit', tag: '弓分頁 · Lv 10 · 30 精魂 · 21 敏捷', sups: [], note: '' },
      ],
    },
    2: {
      spirit: '精魂 30：閃電之捷。昇華後，<strong>卡爾葛之痕</strong>不佔精魂。',
      items: [
        { name: '閃電箭矢 (Lightning Arrow)', type: 'skill', tag: '主力', sups: ['閃電同調 [T1]', '元素武裝 II [T2]', '疾速攻擊 I [T1]'], note: '第 3 孔用低階工匠石。' },
        { name: '雷霆之杖 (Lightning Rod)', type: 'skill', tag: '打王', sups: ['閃電同調 [T1]', '元素武裝 II [T2]'], note: '' },
        { name: '卡爾葛之痕 (Remnants of Kalguur)', type: 'spirit', tag: '第 1 次昇華給的 · 0 精魂', sups: [], note: '不要插輔助，輔助要另外付精魂。' },
      ],
    },
    3: {
      spirit: '精魂 60（沼澤女巫 +30）：關掉閃電之捷，開<strong>幻影投射 60</strong>。',
      items: [
        { name: '毒氣箭矢 (Gas Arrow)', type: 'skill', tag: '弓分頁 · Lv 22 可切，Lv 33 換上', sups: ['火焰同調 [T1]', '元素武裝 II [T2]', '沉重投射物 II [T3]'], note: '射地面。毒霧碰到你腳下的火就爆。' },
        { name: '火焰行者 (Flamewalker)', type: 'skill', tag: '憤怒的誕生自帶 · Lv 33', sups: [], note: '走過的地方燒 6 秒。站著不動就沒有。' },
        { name: '幻影投射 (Projected Mirage)', type: 'spirit', tag: '弓分頁 · Lv 26 · 60 精魂', sups: ['火焰同調 [T1]', '元素武裝 II [T2]'], note: '裡面插第二顆毒氣箭矢。閃避翻滾就觸發。' },
      ],
    },
    4: {
      spirit: '精魂 60：幻影投射。',
      items: [
        { name: '毒氣箭矢 (Gas Arrow)', type: 'skill', tag: '主力', sups: ['火焰同調 [T1]', '元素武裝 II [T2]', '沉重投射物 II [T3]'], note: '' },
        { name: '燃焰漩渦 (Blazing Vortex)', type: 'skill', tag: '希望之火自帶 · Lv 50', sups: ['冷卻時間恢復 II [T4]', '耐久 II [T4]', '多重射擊 II [T2]', '集中範圍 [T1]'], note: '丟在怪群中間，把箭射進去。' },
        { name: '幻影投射 (Projected Mirage)', type: 'spirit', tag: '60 精魂', sups: ['火焰同調 [T1]', '元素武裝 II [T2]'], note: '' },
      ],
    },
    5: {
      spirit: '精魂 100（凋落者 +40）：幻影投射 60 ＋ <strong>魔力痕跡 30</strong>。',
      items: [
        { name: '毒氣箭矢 (Gas Arrow)', type: 'skill', tag: '主力', sups: ['火焰同調 [T1]', '元素武裝 II [T2]', '沉重投射物 II [T3]'], note: '' },
        { name: '燃焰漩渦 (Blazing Vortex)', type: 'skill', tag: '希望之火自帶', sups: ['冷卻時間恢復 II [T4]', '耐久 II [T4]', '多重射擊 II [T2]', '集中範圍 [T1]'], note: '' },
        { name: '幻影投射 (Projected Mirage)', type: 'spirit', tag: '60 精魂', sups: ['火焰同調 [T1]', '元素武裝 II [T2]'], note: '' },
        { name: '魔力痕跡 (Mana Remnants)', type: 'spirit', tag: '元素分頁 · 30 精魂', sups: ['和諧痕跡 II [T3]'], note: '殺死被點燃的怪，25% 掉一個。' },
      ],
    },
    6: {
      spirit: '精魂 112：幻影投射 60 ＋ 魔力痕跡 30。胸甲有 40 精魂後，再開風魔舞者 30 ＋ 鬼魂之舞 30。',
      items: [
        { name: '毒氣箭矢 (Gas Arrow)', type: 'skill', tag: '主力', sups: ['火焰同調 [T1]', '元素武裝 II [T2]', '沉重投射物 II [T3]', '火焰專精 [T5]'], note: '王打超過 30 秒，火焰專精換成效率 II。' },
        { name: '燃焰漩渦 (Blazing Vortex)', type: 'skill', tag: '希望之火自帶', sups: ['冷卻時間恢復 II [T4]', '耐久 II [T4]', '多重射擊 II [T2]', '集中範圍 [T1]'], note: '' },
        { name: '幻影投射 (Projected Mirage)', type: 'spirit', tag: '60 精魂', sups: ['火焰同調 [T1]', '元素武裝 II [T2]', '沉重投射物 II [T3]'], note: '每 6–7 秒翻滾一次。' },
        { name: '元素要害 (Elemental Weakness)', type: 'skill', tag: '元素分頁 · 打王 · Lv 78 要 18 級', sups: ['增強詛咒 [T5]', '效率 II [T4]'], note: '低於 18 級，T15 的敵人不受影響。' },
        { name: '寒霜爆 (Frost Bomb)', type: 'skill', tag: '元素分頁 · 打王', sups: ['強力曝曬 [T2]', '延長持續時間 II [T3]'], note: '三色珠寶買齊後拿掉。' },
        { name: '魔力痕跡 (Mana Remnants)', type: 'spirit', tag: '30 精魂', sups: ['和諧痕跡 II [T3]'], note: '' },
        { name: '風魔舞者 (Wind Dancer)', type: 'spirit', tag: '30 精魂', sups: [], note: '' },
        { name: '鬼魂之舞 (Ghost Dance)', type: 'spirit', tag: '30 精魂', sups: ['冷卻時間恢復 II [T4]'], note: '' },
      ],
    },
  },
  actGear: {
    1: {
      summary: '先找到一把弓。Lv 5 短弓、Lv 11 守護者之弓。',
      regex: '"弓|移動速度|投射物技能"',
      slots: [
        { slot: '弓', mods: ['每秒傷害最高的'] },
        { slot: '箭袋', mods: ['弓技能傷害、攻擊速度'] },
        { slot: '戒指', mods: ['攻擊附加傷害'] },
        { slot: '鞋子', mods: ['移動速度'] },
      ],
    },
    2: {
      summary: 'Lv 16 反曲弓、Lv 22 合成弓、Lv 28 雙弦弓。開始留有力量的裝備。',
      regex: '"物理傷害|移動速度|投射物技能|力量"',
      slots: [
        { slot: '弓', mods: ['每秒傷害最高的'] },
        { slot: '項鍊', mods: ['全部投射物技能等級 +1'] },
        { slot: '腰帶', mods: ['力量 15 以上'] },
        { slot: '其他', mods: ['生命、抗性'] },
      ],
    },
    3: {
      summary: 'Lv 33 穿憤怒的誕生，要 45 力量。天賦給 17，裝備補 28。',
      regex: '"物理傷害|投射物技能|力量|火焰傷害"',
      slots: [
        { slot: '鞋子', mods: ['憤怒的誕生'] },
        { slot: '弓', mods: ['物理每秒傷害 100 以上'] },
        { slot: '項鍊', mods: ['琥珀護身符：固定給力量，全部投射物技能等級 +1'] },
        { slot: '腰帶', mods: ['力量 15 以上、生命'] },
      ],
    },
    4: {
      summary: 'Lv 50 拿希望之火，要 89 敏捷。天賦給 71，裝備補 18。',
      regex: '"投射物技能|敏捷|火焰傷害|力量"',
      slots: [
        { slot: '弓', mods: ['希望之火，物品等級 78 以上'] },
        { slot: '項鍊', mods: ['全部投射物技能等級 +1、敏捷 15 以上'] },
        { slot: '腰帶', mods: ['力量 18、生命'] },
        { slot: '戒指', mods: ['攻擊附加火焰傷害'] },
      ],
    },
    5: {
      summary: '進輿圖前三種抗性 75%。開始收有智慧的戒指。',
      regex: '"投射物技能|智慧|火焰傷害|弓技能"',
      slots: [
        { slot: '箭袋', mods: ['弓技能傷害、攻擊速度、攻擊附加火焰傷害'] },
        { slot: '戒指', mods: ['攻擊附加火焰傷害、智慧、生命、抗性'] },
        { slot: '珠寶', mods: ['弓傷害、攻擊速度'] },
        { slot: '其他', mods: ['生命、抗性'] },
      ],
    },
    6: {
      summary: '照這個順序買。前 8 步約 60 崇高，連結在本文的「進輿圖後的升級順序」。',
      regex: '"投射物技能|火焰傷害|弓技能|精魂"',
      slots: [
        { slot: '1. 箭袋', mods: ['弓技能傷害 25%、攻擊附加火焰傷害、攻擊速度 8%'] },
        { slot: '2. 手套', mods: ['攻擊附加火焰傷害 25、生命 60、抗性'] },
        { slot: '3. 弓的符文', mods: ['爵士邁爾克的盛夏符文'] },
        { slot: '4. 戒指兩枚', mods: ['攻擊附加火焰傷害、智慧 28、生命 50'] },
        { slot: '5. 元素要害', mods: ['16 級寶石、增強詛咒'] },
        { slot: '6. 寒霜爆', mods: ['16 級寶石、強力曝曬'] },
        { slot: '7. 項鍊', mods: ['全部投射物技能等級 +2、敏捷 25、生命；塗油烈焰看守者'] },
        { slot: '8. 第 4 孔', mods: ['毒氣箭矢：火焰專精。幻影投射：沉重投射物 II'] },
        { slot: '9. 防具', mods: ['胸甲精魂 40、頭盔、腰帶力量 18'] },
        { slot: '10. 弓的第 2 孔', mods: ['費爾羅的狩獵符文'] },
        { slot: '11. 三色珠寶', mods: ['虛弱、致盲、曝曬各一；昇華偷取視覺'] },
        { slot: '12. Lv 75–80', mods: ['先祖頭冠、龍鱗外套、牢固裹手'] },
      ],
    },
  },
};
