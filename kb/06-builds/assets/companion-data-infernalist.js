// Side panel data for the Infernalist minion guide, Lv 1 → 90, patch 1.0.1.
// act 1–5 = campaign (5 = Acts 5 and 6), act 6 = maps. Numbers: kb/06-builds/research/infernalist-sources.md
window.COMPANION_INFERNALIST = {
  buildId: 'infernalist',
  title: '速查',
  stages: [
    { label: '第 1 章', short: '第 1 章', act: 1, pts: 15 },
    { label: '第 2 章', short: '第 2 章', act: 2, pts: 37 },
    { label: '第 3 章', short: '第 3 章', act: 3, pts: 57 },
    { label: '第 4 章', short: '第 4 章', act: 4, pts: 68 },
    { label: '第 5、6 章', short: '第 5、6 章', act: 5, pts: 88 },
    { label: '輿圖', short: '輿圖', act: 6, pts: 114 },
  ],
  actSkills: {
    1: {
      spirit: '精魂 100，打完迷霧之王變 130。Lv 1–5：狙擊手 1 隻。Lv 6–9：狙擊手 2 隻。Lv 10 起：<strong>蟲群 30 ＋ 狂靈 30</strong> ＋ 狙擊手 1 隻。',
      items: [
        { name: '骷髏狙擊手 (Skeletal Sniper)', type: 'skill', tag: '秘巫分頁 · Lv 1', sups: ['疾速攻擊 I [T1]'], note: '開場主力。寶石 1 級要 90 精魂，3 級 50，5 級 37。' },
        { name: '烈焰之牆 (Flame Wall)', type: 'skill', tag: '元素分頁 · Lv 1', sups: [], note: '放在狙擊手和敵人中間，箭穿過去會附加火焰傷害。Lv 10 後一直補，用來叫出狂靈。' },
        { name: '憤怒狂靈 (Raging Spirits)', type: 'spirit', tag: '秘巫分頁 · Lv 10 · 30 精魂', sups: ['火焰同調 [T1]', '元素武裝 I [T1]'], note: '火焰法術一次叫 2 隻，活 5 秒。' },
        { name: '貪婪蟲群 (Ravenous Swarm)', type: 'spirit', tag: '秘巫分頁 · Lv 10 · 30 精魂', sups: ['野性殘暴 I [T1]'], note: '自動攻擊你周圍 4 公尺內的敵人。' },
        { name: '骷髏戰士 (Skeletal Warrior)', type: 'skill', tag: '雜響權杖給的 2 隻，不吃精魂', sups: [], note: '擋在前面，之後當劇痛獻祭的祭品。' },
      ],
    },
    2: {
      spirit: '精魂 130：蟲群 30 ＋ 狂靈 30 ＋ 狙擊手 1 隻，Lv 22 起 2 隻（寶石 7 級，每隻 35）。',
      items: [
        { name: '憤怒狂靈 (Raging Spirits)', type: 'spirit', tag: '30 精魂', sups: ['火焰同調 [T1]', '元素武裝 II [T2]'], note: 'Lv 22 前自己放烈焰之牆，之後交給惡魔瑪格思。' },
        { name: '貪婪蟲群 (Ravenous Swarm)', type: 'spirit', tag: '30 精魂', sups: ['野性殘暴 II [T2]', '疾速攻擊 I [T1]'], note: 'Lv 25 點到消耗軍團，蟲群和狂靈上限各 +2。' },
        { name: '骷髏狙擊手 (Skeletal Sniper)', type: 'skill', tag: '用掉剩下的精魂', sups: ['野性殘暴 II [T2]', '疾速攻擊 I [T1]'], note: '想要範圍傷害就換成骷髏縱火者，每點精魂的傷害差不多。' },
        { name: '惡魔瑪格思 (Demon Magus)', type: 'skill', tag: '第 1 次昇華給的 · 約 Lv 22', sups: ['烈焰之牆', '活體炸彈'], note: '插進去的法術他會自己放，魔力由你付一半。每一個不同技能讓他多 15% 傷害。' },
        { name: '劇痛獻祭 (Pain Offering)', type: 'skill', tag: 'Lv 14 · 對骷髏放', sups: ['延長持續時間 I [T1]'], note: '6 公尺內的召喚物更快、傷害更高，持續 6 秒。' },
        { name: '元素要害 (Elemental Weakness)', type: 'skill', tag: '元素分頁 · Lv 22 · 打王時放', sups: [], note: '延遲 1.5 秒生效。' },
      ],
    },
    3: {
      spirit: '精魂 160（沼澤女巫 +30）。Lv 41 加風暴法師 1 隻。<strong>Lv 43 到奧札爾抓瓦爾守衛</strong>：一般裝備放 1 隻，穿晨曦之擁和烏勒爾之骨放 5 隻。',
      items: [
        { name: '瓦爾守衛 (Vaal Guard)', type: 'skill', tag: '束縛幽魂抓 · 每隻 45 精魂', sups: ['召集 [T3]', '豢養狂熱 I [T3]', '集中範圍 [T1]'], note: '抓丟擲彈的那一種。看寶石的保留精魂：50 才對，53 是拿長矛的。' },
        { name: '憤怒狂靈 (Raging Spirits)', type: 'spirit', tag: '30 精魂', sups: ['豢養狂熱 I [T3]', '火焰同調 [T1]', '元素武裝 II [T2]'], note: '惡魔瑪格思放烈焰之牆和活體炸彈，牠們就一直出現。' },
        { name: '貪婪蟲群 (Ravenous Swarm)', type: 'spirit', tag: '30 精魂', sups: ['豢養狂熱 I [T3]', '野性殘暴 II [T2]', '疾速攻擊 I [T1]'], note: '點到人海戰術後生得更快。' },
        { name: '骷髏狙擊手 (Skeletal Sniper)', type: 'skill', tag: 'Lv 43 以前用剩下的精魂', sups: ['豢養狂熱 I [T3]', '野性殘暴 II [T2]'], note: '抓到瓦爾守衛後收掉。' },
        { name: '惡魔瑪格思 (Demon Magus)', type: 'skill', tag: '昇華給的', sups: ['烈焰之牆', '活體炸彈', '增幅光環 II [T3]'], note: '增幅光環 II 讓活體炸彈一次叫 2 隻狂靈。' },
        { name: '劇痛獻祭 (Pain Offering)', type: 'skill', tag: '稀有怪和王', sups: ['延長持續時間 II [T3]', '骷髏之舞 [T2]'], note: '骷髏之舞要旁邊有第二隻骷髏才有效。' },
        { name: '元素要害 (Elemental Weakness)', type: 'skill', tag: '打王時放', sups: [], note: '寶石跟著升級。11 級只對 56 級以下的敵人有效。' },
      ],
    },
    4: {
      spirit: '精魂 160：蟲群 ＋ 狂靈 ＋ 風暴法師 1 隻 ＋ 瓦爾守衛 1 隻；穿晨曦之擁和烏勒爾之骨放 5 隻。',
      items: [
        { name: '瓦爾守衛 (Vaal Guard)', type: 'skill', tag: '主要傷害', sups: ['召集 [T3]', '豢養狂熱 II [T4]', '集中範圍 [T1]', '火焰同調 [T1]'], note: '離目標 3–10 公尺才會丟擲彈，1.5 秒後爆炸。' },
        { name: '憤怒狂靈 (Raging Spirits)', type: 'spirit', tag: '30 精魂', sups: ['豢養狂熱 II [T4]', '召集 [T3]', '火焰同調 [T1]', '元素武裝 II [T2]'], note: '上限 12 隻。' },
        { name: '貪婪蟲群 (Ravenous Swarm)', type: 'spirit', tag: '30 精魂', sups: ['豢養狂熱 II [T4]', '野性殘暴 II [T2]', '沉重揮擊 [T4]'], note: '離敵人 4 公尺內才會打。' },
        { name: '骷髏風暴法師 (Skeletal Storm Mage)', type: 'skill', tag: 'Lv 41 · 只要 1 隻', sups: ['召集 [T3]', '感電 [T1]', '豢養狂熱 II [T4]', '閃電同調 [T1]'], note: '負責感電：敵人受到的傷害多 20%。' },
        { name: '骷髏牧師 (Skeletal Cleric)', type: 'skill', tag: 'Lv 52 · 1 隻', sups: ['肉盾 II [T3]', '疾速施法 II [T4]'], note: '補血，復活倒下的骷髏。要 92 智慧。' },
        { name: '惡魔瑪格思 (Demon Magus)', type: 'skill', tag: '昇華給的', sups: ['烈焰之牆', '活體炸彈', '增幅光環 II [T3]'], note: '魔力由你付。' },
        { name: '劇痛獻祭 (Pain Offering)', type: 'skill', tag: '稀有怪和王', sups: ['延長持續時間 II [T3]', '骷髏之舞 [T2]', '增幅光環 II [T3]'], note: '骷髏之舞要旁邊有第二隻骷髏才有效。' },
        { name: '元素要害 (Elemental Weakness)', type: 'skill', tag: '打王時放', sups: ['效率 II [T4]'], note: '寶石跟著升級。13 級只對 66 級以下的敵人有效。' },
      ],
    },
    5: {
      spirit: '精魂 200（凋落者 +40）：瓦爾守衛 2 隻，穿晨曦之擁和烏勒爾之骨放 6 隻。Lv 60 後第 3 次昇華貝達特之志，再多 1–2 隻。',
      items: [
        { name: '瓦爾守衛 (Vaal Guard)', type: 'skill', tag: '主要傷害', sups: ['召集 [T3]', '豢養狂熱 II [T4]', '集中範圍 [T1]', '火焰同調 [T1]'], note: '寶石先升這一顆。' },
        { name: '憤怒狂靈 (Raging Spirits)', type: 'spirit', tag: '30 精魂', sups: ['豢養狂熱 II [T4]', '召集 [T3]', '火焰同調 [T1]', '元素武裝 II [T2]'], note: '一直開著。' },
        { name: '貪婪蟲群 (Ravenous Swarm)', type: 'spirit', tag: '30 精魂', sups: ['豢養狂熱 II [T4]', '野性殘暴 II [T2]', '沉重揮擊 [T4]', '分量 [T5]'], note: '一直開著。' },
        { name: '骷髏風暴法師 (Skeletal Storm Mage)', type: 'skill', tag: '1 隻', sups: ['召集 [T3]', '感電 [T1]', '豢養狂熱 II [T4]', '閃電同調 [T1]'], note: '負責感電。' },
        { name: '骷髏牧師 (Skeletal Cleric)', type: 'skill', tag: '1 隻', sups: ['肉盾 II [T3]', '疾速施法 II [T4]', '召喚物專精 [T5]'], note: '補血，復活倒下的骷髏。' },
        { name: '惡魔瑪格思 (Demon Magus)', type: 'skill', tag: '昇華給的 · Lv 64 有 4 孔', sups: ['烈焰之牆', '活體炸彈', '增幅光環 II [T3]'], note: '魔力由你付。' },
        { name: '劇痛獻祭 (Pain Offering)', type: 'skill', tag: '稀有怪和王', sups: ['延長持續時間 II [T3]', '骷髏之舞 [T2]', '增幅光環 II [T3]', '效率 II [T4]'], note: '骷髏之舞要旁邊有第二隻骷髏才有效。' },
        { name: '元素要害 (Elemental Weakness)', type: 'skill', tag: '打王時放', sups: ['效率 II [T4]'], note: '15 級只對 74 級以下的敵人有效。' },
      ],
    },
    6: {
      spirit: '精魂 340–400：瓦爾守衛 6–8 隻 ＋ 蟲群 ＋ 狂靈 ＋ 風暴法師、牧師、狙擊手各 1 隻。寶石升級：16 級 Lv 66、18 級 Lv 78、20 級 Lv 90。',
      items: [
        { name: '瓦爾守衛 (Vaal Guard)', type: 'skill', tag: '6–8 隻 · 每隻 36 精魂', sups: ['召集 [T3]', '豢養狂熱 II [T4]', '集中範圍 [T1]', '火焰同調 [T1]', '沉重投射物 II [T3]'], note: '第 5 孔要完美工匠石，傷害 +10%。清圖嫌範圍小，集中範圍換增幅光環 II。' },
        { name: '貪婪蟲群 (Ravenous Swarm)', type: 'spirit', tag: '30 精魂', sups: ['厄羅克的鍛鍊', '豢養狂熱 II [T4]', '野性殘暴 II [T2]', '沉重揮擊 [T4]'], note: '厄羅克的鍛鍊：每次打光護甲，敵人受到的物理傷害 +5%，最多 20%。' },
        { name: '憤怒狂靈 (Raging Spirits)', type: 'spirit', tag: '30 精魂', sups: ['豢養狂熱 II [T4]', '召集 [T3]', '火焰同調 [T1]', '元素武裝 II [T2]'], note: '要有人放火焰法術才會出現。' },
        { name: '骷髏風暴法師 (Skeletal Storm Mage)', type: 'skill', tag: '1 隻', sups: ['召集 [T3]', '感電 [T1]', '豢養狂熱 II [T4]', '閃電同調 [T1]'], note: '沒有感電，全隊傷害少 17%。' },
        { name: '骷髏牧師 (Skeletal Cleric)', type: 'skill', tag: '1 隻', sups: ['肉盾 II [T3]', '疾速施法 II [T4]', '召喚物專精 [T5]'], note: '補血，復活倒下的骷髏。' },
        { name: '骷髏狙擊手 (Skeletal Sniper)', type: 'skill', tag: '1 隻，讓召集多算一種', sups: ['召集 [T3]', '豢養狂熱 II [T4]'], note: '全隊傷害 +7%。' },
        { name: '惡魔瑪格思 (Demon Magus)', type: 'skill', tag: '昇華給的 · Lv 64 有 4 孔', sups: ['烈焰之牆', '活體炸彈', '羅米拉的報復', '增幅光環 II [T3]'], note: '羅米拉的報復：你受到的擊中傷害有 10% 先由他扣。' },
        { name: '劇痛獻祭 (Pain Offering)', type: 'skill', tag: '稀有怪和王', sups: ['延長持續時間 II [T3]', '骷髏之舞 [T2]', '增幅光環 II [T3]', '效率 II [T4]'], note: '骷髏之舞要旁邊有第二隻骷髏才有效。全隊傷害 +26%。' },
        { name: '元素要害 (Elemental Weakness)', type: 'skill', tag: '打王時放 · 18 級以上', sups: ['效率 II [T4]', '增強詛咒 [T5]'], note: '16 級只對 76 級以下的敵人有效。T15 的怪是 79 級。' },
        { name: '恢復期 (Convalescence)', type: 'spirit', tag: '可選 · 30 精魂', sups: [], note: '按下去護盾馬上開始回，每 30 秒一次。兩個武器組都要打開。' },
      ],
    },
  },
  actGear: {
    1: {
      summary: '先有權杖，其他撿到有生命和冰冷抗性的就穿。',
      regex: '"召喚物技能等級|精魂|雜響權杖|移動速度"',
      slots: [
        { slot: '權杖', mods: ['雜響權杖：100 精魂，送 2 隻骷髏戰士', '有「全部召喚物技能等級」最好'] },
        { slot: '鞋子', mods: ['移動速度'] },
        { slot: '戒指、腰帶', mods: ['冰冷抗性（尾王吉恩諾伯爵）', '力量：每 5 點多插一顆紅色輔助'] },
      ],
    },
    2: {
      summary: '尾王賈嫚拉打閃電和物理，先湊閃電抗性。',
      regex: '"召喚物技能等級|精魂|雜響權杖|移動速度"',
      slots: [
        { slot: '權杖', mods: ['全部召喚物技能等級 +1 到 +2'] },
        { slot: '頭盔、項鍊', mods: ['全部召喚物技能等級', '生命、抗性'] },
        { slot: '戒指', mods: ['閃電抗性'] },
      ],
    },
    3: {
      summary: 'Lv 43 買這兩件，合計約 10 崇高，傷害多 71%。',
      regex: '"召喚物技能等級|精魂|雜響權杖|日耀項鍊"',
      slots: [
        { slot: '胸甲', mods: ['晨曦之擁 (Enfolding Dawn)：+100 精魂，1–2 崇高'] },
        { slot: '鞋子', mods: ['烏勒爾之骨 (Bones of Ullr)：保留效用 25% 以上，4–12 崇高'] },
        { slot: '權杖', mods: ['全部召喚物技能等級 +2'] },
        { slot: '其他', mods: ['火焰、閃電抗性（尾王多里亞尼）'] },
      ],
    },
    4: {
      summary: '補力量到 35，紅色輔助才插得滿。',
      regex: '"召喚物技能等級|精魂|雜響權杖|日耀項鍊"',
      slots: [
        { slot: '戒指、腰帶', mods: ['力量、生命、抗性'] },
        { slot: '項鍊', mods: ['日耀項鍊：召喚物技能等級、生命'] },
      ],
    },
    5: {
      summary: '進輿圖前三種元素抗性 75%，並脫掉晨曦之擁。',
      regex: '"召喚物技能等級|精魂|雜響權杖|日耀項鍊"',
      slots: [
        { slot: '胸甲', mods: ['Lv 65 換稀有胸甲：精魂 50、生命 100，1 崇高'] },
        { slot: '盾', mods: ['生命、抗性。Lv 65 後換元素的庇護 (Prism Guardian)'] },
      ],
    },
    6: {
      summary: '照這個順序買。前 7 項約 80 崇高，連結在本文的「進輿圖後的升級順序」。',
      regex: '"召喚物技能等級|召喚物造成的傷害|精魂|日耀項鍊"',
      slots: [
        { slot: '1. 項鍊', mods: ['日耀項鍊：召喚物技能等級 +2、生命 80'] },
        { slot: '2. 胸甲', mods: ['精魂 50、生命 100、能量護盾 250'] },
        { slot: '3. 頭盔', mods: ['召喚物技能等級 +2、生命 70、能量護盾 150'] },
        { slot: '4. 鞋子', mods: ['烏勒爾之骨 (Bones of Ullr)：25% 以上'] },
        { slot: '5. 權杖', mods: ['召喚物技能等級 +3'] },
        { slot: '6. 塗油', mods: ['武裝力量：液態忌妒＋液態偏執＋稀釋的液態罪惡'] },
        { slot: '7. 珠寶', mods: ['藍寶石：召喚物傷害 10、最大能量護盾 14'] },
        { slot: '8. 盾', mods: ['元素的庇護 (Prism Guardian)：要 50 力量、50 智慧'] },
        { slot: '9. 胸甲的孔', mods: ['2 顆高階肉體符文'] },
        { slot: '10. 權杖', mods: ['+3，加存在範圍內的友方傷害 50% 以上，再插靈長魔偶'] },
        { slot: '11. 戒指', mods: ['召喚物傷害 20、生命 60、抗性、力量'] },
      ],
    },
  },
};
