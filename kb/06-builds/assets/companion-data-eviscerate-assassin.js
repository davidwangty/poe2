// Side panel data for the two-Benevolence Eviscerate Assassin guide, Lv 93 → 96, patch 1.0.1.
// act 5 = switch day, act 6 = later upgrades. Numbers: kb/06-builds/research/eviscerate-assassin-sources.md
window.COMPANION_EVISCERATE = {
  buildId: 'eviscerate-assassin',
  title: '速查',
  stages: [
    { label: '共用點', short: '共用點', act: 5, pts: 101 },
    { label: '武器組 I 和 II', short: '武器組', act: 5, pts: 131 },
    { label: 'Lv 94–96', short: 'Lv 94–96', act: 6, pts: 134 },
  ],
  actSkills: {
    5: {
      spirit: '精魂 152 用掉 147：<code>戰爭之旗 (War Banner)</code>、<code>鬼魂之舞 (Ghost Dance)</code>、<code>充能調節 (Charge Regulation)</code>、<code>凋零光環 (Withering Presence)</code>。不夠就先拔極惡打擊 II。',
      items: [
        { name: '剔骨 (Eviscerate)', type: 'skill', tag: '只勾武器組 I · 19 級 · 3 顆以上狂怒球', sups: ['盛怒鍛造 II [T5]', '能量球增強 [T2]', '處刑 III [T5]', '近身戰 II [T5]', '混沌同調 [T3]'], note: '沒球按不出來。盛怒鍛造每次消耗 10 層盛怒。處刑 III 靠自己貧血生效。近身戰 1 公尺內才有全部加成。4 顆球 100%，3 顆只有 68%。19 級要 Lv 84、80 力量和敏捷。' },
        { name: '無畏突刺 (Engage)', type: 'skill', tag: '只勾武器組 II · 綠獠牙 · 戳 1–3 下', sups: ['充能滿盈 II [T5]', '盛怒 III [T5]', '先祖怒嚎 II [T5]', '先祖優勢 [T3]', '疾速攻擊 II [T4]'], note: '拿狂怒球，也讓王受招架。沒有受招架，傷害少 43%。四孔就不插疾速攻擊 II。' },
        { name: '詛亡低語 (Whispers of the Damned)', type: 'skill', tag: '18 級 · 冷卻 6 秒', sups: ['憤怒戰吼 [T2]', '增幅光環 II [T3]', '機動性 [T3]', '孜孜不倦 [T1]'], note: '走過去的路上先喊。給混沌傷害和盛怒。' },
        { name: '戰爭之旗 (War Banner)', type: 'spirit', tag: '18 級 · 榮耀滿了就插', sups: ['德瑞索的熱情', '折射 II [T3]', '增幅光環 II [T3]', '延長持續時間 II [T3]'], note: '沒開，有效生命少 9%。' },
        { name: '鬼魂之舞 (Ghost Dance)', type: 'spirit', tag: '18 級', sups: ['冷卻時間恢復 II [T4]'], note: '被打中時補能量護盾。' },
        { name: '充能調節 (Charge Regulation)', type: 'spirit', tag: '18 級', sups: ['極惡打擊 II [T4]'], note: '極惡打擊 II 多保留 40 精魂，給 10% 傷害。' },
        { name: '凋零光環 (Withering Presence)', type: 'spirit', tag: '16 級 · 116 智慧', sups: ['延長持續時間 II [T3]', '混沌專精 [T5]'], note: '附近的敵人自動凋零。' },
        { name: '步入陰影 (Into the Shadows)', type: 'skill', tag: '昇華給的 · 被打中自動觸發', sups: ['冷卻時間恢復 II [T4]', '迷惑幽影 [T3]', '噬亡者 [T4]', '隱藏 [T1]', '頑強幽影 II [T5]'], note: '不用按。' },
      ],
    },
    6: {
      spirit: '精魂設定不變。',
      items: [
        { name: '剔骨 (Eviscerate)', type: 'skill', tag: 'Lv 90 用 20 級 · 傷害 +8%', sups: ['盛怒鍛造 II [T5]', '能量球增強 [T2]', '處刑 III [T5]', '近身戰 II [T5]', '混沌同調 [T3]'], note: '20 級要 86 力量和敏捷。盛怒鍛造每次消耗 10 層盛怒。處刑 III 靠自己貧血生效。近身戰 1 公尺內才有全部加成。其他技能跟換完當天一樣。' },
      ],
    },
  },
  actGear: {
    5: {
      summary: '先買齊再退點，約 17 神聖加 100 萬金幣（估計）。',
      regex: '仁|不敗亡者|懦夫的遺產|群魔殿|精華收割器',
      slots: [
        { slot: '武器組 I', mods: ['兩把 仁 (Benevolence)：附加混沌傷害接近 137–367', '各一顆菲恩絲的苦痛符文'] },
        { slot: '武器組 II', mods: ['兩把 綠獠牙 (Greentusk)，你已經有'] },
        { slot: '胸甲', mods: ['不敗亡者 (Morior Invictus)：每孔精魂 12 以上、每孔全抗 8% 以上', '四孔都要插滿'] },
        { slot: '頭盔', mods: ['先祖頭冠 (Ancestral Tiara)：能量護盾約 450、暴擊率、火焰抗性'] },
        { slot: '手套', mods: ['精華收割器 (Essentia Sanguis)，隱秘裹手底材'] },
        { slot: '項鍊', mods: ['群魔殿 (The Pandemonius)，塗油 反抗 (Defiance)'] },
        { slot: '戒指', mods: ['A：生命、魔力、火焰、混沌抗性、智慧', 'B：生命、火焰抗性、閃電抗性'] },
        { slot: '腰帶', mods: ["懦夫的遺產 (Coward's Legacy)：一直算貧血"] },
      ],
    },
    6: {
      summary: '普洛斯彼羅之幣 → 水井之心 → 剔骨 20 級 → 有錢再買 +1 狂怒球手套。',
      regex: '最大狂怒球',
      slots: [
        { slot: '昇華', mods: ['兩枚普洛斯彼羅之幣，都要「機率加倍」22% 以上，另一條致盲效果：約 2 神聖，傷害 +50%'] },
        { slot: '手套', mods: ['精華收割器，汙染 +1 最大狂怒球：滿 5 顆球 +36%，實戰平均約 +9%'] },
        { slot: '珠寶', mods: ['水井之心 (Heart of the Well)：暴擊傷害加攻擊傷害，換掉翡翠'] },
      ],
    },
  },
};
