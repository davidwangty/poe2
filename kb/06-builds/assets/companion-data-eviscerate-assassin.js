// Side panel data for the Eviscerate Assassin guide, Lv 82 → 96, patch 1.0.1.
// act 5 = switch day, act 6 = Lv 87–96. Numbers: kb/06-builds/research/eviscerate-assassin-sources.md
window.COMPANION_EVISCERATE = {
  buildId: 'eviscerate-assassin',
  title: '速查',
  stages: [
    { label: '保留', short: '保留', act: 5, pts: 9 },
    { label: '換流派當天', short: '換流派', act: 5, pts: 102 },
    { label: 'Lv 87–96', short: 'Lv 87–96', act: 6, pts: 116 },
  ],
  actSkills: {
    5: {
      spirit: '精魂 150 剛好用完：<code>戰爭之旗 (War Banner)</code>、<code>鬼魂之舞 (Ghost Dance)</code>、<code>風魔舞者 (Wind Dancer)</code>、<code>充能調節 (Charge Regulation)</code> 加兩顆極惡打擊。',
      items: [
        { name: '剔骨 (Eviscerate)', type: 'skill', tag: '只勾武器組 I · 18 級 · 至少 1 顆狂怒球', sups: ['盛怒鍛造 II [T5]', '處刑 III [T5]', '混沌同調 [T3]', '近身戰 II [T5]', '能量球增強 [T2]'], note: '沒球按不出來。盛怒鍛造每次消耗 10 層盛怒。處刑 III 靠自己貧血生效。近身戰 1 公尺內才有全部加成。' },
        { name: '無畏突刺 (Engage)', type: 'skill', tag: '只勾武器組 II · 綠獠牙 · 戳 1–2 下', sups: ['充能滿盈 II [T5]', '疾速攻擊 II [T4]', '盛怒 III [T5]', '先祖優勢 [T3]', '增幅光環 II [T3]'], note: '拿狂怒球，也讓王受招架。沒有受招架，傷害少 33%。' },
        { name: '詛亡低語 (Whispers of the Damned)', type: 'skill', tag: '18 級 · 冷卻 6 秒', sups: ['延長持續時間 II [T3]', '增幅光環 II [T3]', '憤怒戰吼 [T2]'], note: '給額外混沌傷害和盛怒。' },
        { name: '戰爭之旗 (War Banner)', type: 'spirit', tag: '榮耀滿了就插 · 傷害 +43%', sups: ['延長持續時間 II [T3]', '增幅光環 II [T3]', '榮耀屠戮 [T1]', '極惡打擊 I [T2]'], note: '精魂不夠，先拔極惡打擊 I。' },
        { name: '鬼魂之舞 (Ghost Dance)', type: 'spirit', tag: '15 級', sups: ['極惡打擊 II [T4]', '冷卻時間恢復 II [T4]'], note: '被打中時補能量護盾。' },
      ],
    },
    6: {
      spirit: '項鍊換成近戰技能等級後少 50 精魂：拔掉兩顆極惡打擊，或換有精魂的不敗亡者。',
      items: [
        { name: '剔骨 (Eviscerate)', type: 'skill', tag: 'Lv 84 用 19 級 · Lv 90 用 20 級', sups: ['盛怒鍛造 II [T5]', '處刑 III [T5]', '混沌同調 [T3]', '近身戰 II [T5]', '能量球增強 [T2]'], note: '盛怒鍛造每次消耗 10 層盛怒。處刑 III 靠自己貧血生效。近身戰 1 公尺內才有全部加成。19 級要 80 力量和敏捷，20 級要 86。' },
      ],
    },
  },
  actGear: {
    5: {
      summary: '先買齊再退點，約 8 神聖加 23 萬金幣。',
      regex: '精魂',
      slots: [
        { slot: '武器組 I', mods: ['兩把 仁 (Benevolence)，暴擊率越高越好'] },
        { slot: '武器組 II', mods: ['兩把 綠獠牙 (Greentusk)，你已經有'] },
        { slot: '胸甲', mods: ['不敗亡者 (Morior Invictus)：每孔全抗 8% 以上、每孔全能力值 5 以上', '四孔都要插符文'] },
        { slot: '腰帶', mods: ["懦夫的遺產 (Coward's Legacy)：一直算貧血"] },
        { slot: '項鍊', mods: ['日耀項鍊 (Solar Amulet)：精魂合計 50 以上、力量、冰冷抗性', '塗油 反抗 (Defiance)'] },
        { slot: '其他', mods: ['生命 60 以上，火焰和冰冷抗性補到 75%', '智慧要 115 以上才能戴先祖頭冠'] },
      ],
    },
    6: {
      summary: '三色珠寶 → 剔骨升級 → 近戰等級裝。',
      regex: '近戰技能',
      slots: [
        { slot: '珠寶', mods: ['紅、綠、藍三色各一顆：衰弱、致盲'] },
        { slot: '項鍊、手套', mods: ['近戰技能等級 +3／+2'] },
        { slot: '胸甲', mods: ['每孔全抗 8% 以上、每孔精魂 10 以上，約 10 神聖'] },
      ],
    },
  },
};
