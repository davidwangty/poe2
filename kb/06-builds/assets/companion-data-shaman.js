// Side panel data for the Shaman minion guide, Lv 1 → 90, patch 1.0.1.
// act 1–5 = campaign, act 6 = Act 6 and maps. Numbers: kb/06-builds/research/shaman-sources.md
window.COMPANION_SHAMAN = {
  buildId: 'shaman',
  title: '速查',
  stages: [
    { label: '第 1 章', short: '第 1 章', act: 1, pts: 13 },
    { label: '第 2 章', short: '第 2 章', act: 2, pts: 33 },
    { label: '第 3 章', short: '第 3 章', act: 3, pts: 55 },
    { label: '第 4 章', short: '第 4 章', act: 4, pts: 63 },
    { label: '第 5 章', short: '第 5 章', act: 5, pts: 74 },
    { label: '第 6 章、輿圖', short: '第 6 章、輿圖', act: 6, pts: 114 },
  ],
  actSkills: {
    1: {
      spirit: '精魂 100，打完迷霧之王變 130。Lv 1–5：狙擊手 1 隻。Lv 6–9：狙擊手 2 隻。Lv 10 起：<strong>蟲群 30 ＋ 狂靈 30</strong> ＋ 狙擊手 1 隻。',
      items: [
        { name: '火山 (Volcano)', type: 'skill', tag: '原始分頁 · Lv 1', sups: ['過剩 I [T1]'], note: '一直放。Lv 10 後靠它叫出狂靈。寶石停在 5 級，省魔力。' },
        { name: '骷髏狙擊手 (Skeletal Sniper)', type: 'skill', tag: '秘巫分頁 · Lv 1', sups: ['疾速攻擊 I [T1]'], note: '寶石 1 級要 90 精魂，3 級 50，5 級 37。' },
        { name: '憤怒狂靈 (Raging Spirits)', type: 'spirit', tag: '秘巫分頁 · Lv 10 · 30 精魂', sups: ['火焰同調 [T1]', '元素武裝 I [T1]'], note: '火山打中敵人才會出現，一次最多 2 隻，活 5 秒。' },
        { name: '貪婪蟲群 (Ravenous Swarm)', type: 'spirit', tag: '秘巫分頁 · Lv 10 · 30 精魂', sups: ['野性殘暴 I [T1]'], note: '自動攻擊你周圍 4 公尺內的敵人。' },
        { name: '骷髏戰士 (Skeletal Warrior)', type: 'skill', tag: '雜響權杖給的 2 隻，不吃精魂', sups: [], note: '擋在前面，之後當劇痛獻祭的祭品。' },
      ],
    },
    2: {
      spirit: '精魂 130。Lv 22 點神聖流向後，<strong>每個空的護符欄位 +40</strong>：拿掉護符 170，加 2 欄腰帶和遠古誓言 250。多的精魂全部放狙擊手。',
      items: [
        { name: '憤怒狂靈 (Raging Spirits)', type: 'spirit', tag: '30 精魂', sups: ['火焰同調 [T1]', '元素武裝 II [T2]'], note: 'Lv 28 點到消耗軍團，蟲群和狂靈上限各 +2。' },
        { name: '貪婪蟲群 (Ravenous Swarm)', type: 'spirit', tag: '30 精魂', sups: ['野性殘暴 II [T2]', '疾速攻擊 I [T1]'], note: '離敵人 4 公尺內才會打。' },
        { name: '骷髏狙擊手 (Skeletal Sniper)', type: 'skill', tag: '用掉剩下的精魂', sups: ['野性殘暴 II [T2]', '疾速攻擊 I [T1]'], note: '寶石 7 級每隻 35 精魂，點到恐懼領主後 31。' },
        { name: '火山 (Volcano)', type: 'skill', tag: '寶石 5 級', sups: ['過剩 I [T1]', '效率 I [T1]'], note: '遇到怪就放。' },
        { name: '劇痛獻祭 (Pain Offering)', type: 'skill', tag: 'Lv 14 · 對骷髏放', sups: ['延長持續時間 I [T1]'], note: '6 公尺內的召喚物更快、傷害更高。留給稀有怪和王。' },
        { name: '元素要害 (Elemental Weakness)', type: 'skill', tag: '元素分頁 · Lv 22 · 打王時放', sups: [], note: '延遲 1.5 秒生效。' },
      ],
    },
    3: {
      spirit: '精魂 280（沼澤女巫 +30，三個空欄）。Lv 41 加風暴法師 1 隻，插感電和閃電同調。<strong>Lv 43 到奧札爾抓瓦爾守衛</strong>：4 隻。戴寶石之源 6 隻。',
      items: [
        { name: '瓦爾守衛 (Vaal Guard)', type: 'skill', tag: '束縛幽魂抓 · 每隻 45 精魂', sups: ['召集 [T3]', '豢養狂熱 I [T3]', '多重射擊 II [T2]'], note: '抓丟擲彈的那一種。看寶石的保留精魂：50 才對，53 是拿長矛的。' },
        { name: '憤怒狂靈 (Raging Spirits)', type: 'spirit', tag: '30 精魂', sups: ['豢養狂熱 I [T3]', '火焰同調 [T1]', '元素武裝 II [T2]'], note: '火山一直放，牠們就一直出現。' },
        { name: '貪婪蟲群 (Ravenous Swarm)', type: 'spirit', tag: '30 精魂', sups: ['野性殘暴 II [T2]', '集中範圍 [T1]'], note: '豢養狂熱對蟲群沒效果。疾速攻擊 I 要拔掉，敏捷不夠。' },
        { name: '骷髏狙擊手 (Skeletal Sniper)', type: 'skill', tag: 'Lv 43 以前用剩下的精魂', sups: ['豢養狂熱 I [T3]', '野性殘暴 II [T2]'], note: '抓到瓦爾守衛後收掉。' },
        { name: '劇痛獻祭 (Pain Offering)', type: 'skill', tag: '稀有怪和王', sups: ['延長持續時間 II [T3]', '骷髏之舞 [T2]'], note: '骷髏之舞要旁邊有第二隻骷髏才有效。' },
        { name: '元素要害 (Elemental Weakness)', type: 'skill', tag: '打王時放', sups: [], note: '寶石跟著升級。11 級只對 56 級以下的敵人有效。' },
      ],
    },
    4: {
      spirit: '精魂 280：蟲群 ＋ 狂靈 ＋ 風暴法師 ＋ 瓦爾守衛 4 隻。Lv 52 加骷髏牧師，守衛變 3 隻。戴寶石之源再多 2 隻。',
      items: [
        { name: '瓦爾守衛 (Vaal Guard)', type: 'skill', tag: '主要傷害', sups: ['召集 [T3]', '豢養狂熱 II [T4]', '多重射擊 II [T2]', '火焰同調 [T1]'], note: '離目標 3–10 公尺才會丟擲彈，1.5 秒後爆炸。' },
        { name: '憤怒狂靈 (Raging Spirits)', type: 'spirit', tag: '30 精魂', sups: ['豢養狂熱 II [T4]', '召集 [T3]', '火焰同調 [T1]', '元素武裝 II [T2]'], note: '火山每 6 秒放 3 次，約 5 隻。' },
        { name: '貪婪蟲群 (Ravenous Swarm)', type: 'spirit', tag: '30 精魂', sups: ['野性殘暴 II [T2]', '沉重揮擊 [T4]', '集中範圍 [T1]'], note: '離敵人 4 公尺內才會打。' },
        { name: '骷髏風暴法師 (Skeletal Storm Mage)', type: 'skill', tag: '1 隻', sups: ['召集 [T3]', '感電 [T1]', '豢養狂熱 II [T4]', '閃電同調 [T1]'], note: '負責感電。' },
        { name: '骷髏牧師 (Skeletal Cleric)', type: 'skill', tag: 'Lv 52 · 1 隻', sups: ['肉盾 II [T3]', '疾速施法 II [T4]'], note: '補血，復活倒下的骷髏。要 92 智慧。' },
        { name: '火山 (Volcano)', type: 'skill', tag: '寶石 5 級', sups: ['效率 I [T1]'], note: '叫狂靈。鼓舞領導也靠它。' },
        { name: '劇痛獻祭 (Pain Offering)', type: 'skill', tag: '稀有怪和王', sups: ['延長持續時間 II [T3]', '骷髏之舞 [T2]', '效率 II [T4]'], note: '骷髏之舞要旁邊有第二隻骷髏才有效。' },
        { name: '元素要害 (Elemental Weakness)', type: 'skill', tag: '打王時放', sups: ['效率 II [T4]'], note: '寶石跟著升級。13 級只對 66 級以下的敵人有效。' },
      ],
    },
    5: {
      spirit: '精魂 320（凋落者 +40）：蟲群 ＋ 狂靈 ＋ 風暴法師 ＋ 牧師 ＋ 瓦爾守衛 4 隻。戴寶石之源再多 2 隻。',
      items: [
        { name: '瓦爾守衛 (Vaal Guard)', type: 'skill', tag: '主要傷害', sups: ['召集 [T3]', '豢養狂熱 II [T4]', '多重射擊 II [T2]', '火焰同調 [T1]'], note: '寶石先升這一顆。' },
        { name: '憤怒狂靈 (Raging Spirits)', type: 'spirit', tag: '30 精魂', sups: ['豢養狂熱 II [T4]', '召集 [T3]', '火焰同調 [T1]', '元素武裝 II [T2]'], note: '火山一直放。' },
        { name: '貪婪蟲群 (Ravenous Swarm)', type: 'spirit', tag: '30 精魂', sups: ['撲殺 II [T5]', '野性殘暴 II [T2]', '沉重揮擊 [T4]'], note: '撲殺 II：王剩 5% 生命就直接死。' },
        { name: '骷髏風暴法師 (Skeletal Storm Mage)', type: 'skill', tag: '1 隻', sups: ['召集 [T3]', '感電 [T1]', '豢養狂熱 II [T4]', '閃電同調 [T1]'], note: '負責感電。' },
        { name: '骷髏牧師 (Skeletal Cleric)', type: 'skill', tag: '1 隻', sups: ['肉盾 II [T3]', '疾速施法 II [T4]', '召喚物專精 [T5]'], note: '補血，復活倒下的骷髏。' },
        { name: '火山 (Volcano)', type: 'skill', tag: '寶石 5 級', sups: ['效率 I [T1]'], note: '叫狂靈。' },
        { name: '劇痛獻祭 (Pain Offering)', type: 'skill', tag: '稀有怪和王', sups: ['骷髏之舞 [T2]', '延長持續時間 II [T3]', '效率 II [T4]', '增幅光環 II [T3]'], note: '骷髏之舞要旁邊有第二隻骷髏才有效。' },
        { name: '元素要害 (Elemental Weakness)', type: 'skill', tag: '打王時放', sups: ['效率 II [T4]'], note: '15 級只對 74 級以下的敵人有效。' },
      ],
    },
    6: {
      spirit: '第 6 章和第 5 章一樣。進輿圖照升級順序買，精魂到 570：<strong>瓦爾守衛 13 隻</strong> ＋ 蟲群 ＋ 狂靈 ＋ 風暴法師、牧師、狙擊手各 1 隻。寶石升級：16 級 Lv 66、18 級 Lv 78、20 級 Lv 90。',
      items: [
        { name: '瓦爾守衛 (Vaal Guard)', type: 'skill', tag: '4 → 13 隻 · 每隻 36 精魂', sups: ['召集 [T3]', '豢養狂熱 II [T4]', '多重射擊 II [T2]', '火焰同調 [T1]', '元素武裝 II [T2]'], note: '第 5 孔要完美工匠石，傷害 +11%。' },
        { name: '貪婪蟲群 (Ravenous Swarm)', type: 'spirit', tag: '30 精魂', sups: ['厄羅克的鍛鍊', '撲殺 II [T5]', '野性殘暴 II [T2]', '沉重揮擊 [T4]'], note: '厄羅克的鍛鍊：每次打光護甲，敵人受到的物理傷害 +5%，最多 20%。' },
        { name: '憤怒狂靈 (Raging Spirits)', type: 'spirit', tag: '30 精魂', sups: ['豢養狂熱 II [T4]', '召集 [T3]', '火焰同調 [T1]', '元素武裝 II [T2]'], note: '要一直放火山才會出現。不想按就不帶，連火山一起收，傷害 −15%。' },
        { name: '骷髏風暴法師 (Skeletal Storm Mage)', type: 'skill', tag: '1 隻', sups: ['召集 [T3]', '感電 [T1]', '豢養狂熱 II [T4]', '閃電同調 [T1]'], note: '沒有他和感電，全隊傷害少 21%。' },
        { name: '骷髏牧師 (Skeletal Cleric)', type: 'skill', tag: '1 隻', sups: ['肉盾 II [T3]', '疾速施法 II [T4]', '召喚物專精 [T5]'], note: '補血，復活倒下的骷髏。' },
        { name: '骷髏狙擊手 (Skeletal Sniper)', type: 'skill', tag: '1 隻，讓召集多算一種', sups: ['召集 [T3]', '豢養狂熱 II [T4]'], note: '全隊傷害 +6%。' },
        { name: '火山 (Volcano)', type: 'skill', tag: '寶石 5 級 · 每 6 秒 3 次', sups: ['效率 I [T1]'], note: '叫狂靈，也讓鼓舞領導生效。' },
        { name: '劇痛獻祭 (Pain Offering)', type: 'skill', tag: '稀有怪和王 · 每 11 秒', sups: ['骷髏之舞 [T2]', '延長持續時間 II [T3]', '效率 II [T4]', '增幅光環 II [T3]'], note: '骷髏之舞要旁邊有第二隻骷髏才有效。全隊傷害 +28%。' },
        { name: '元素要害 (Elemental Weakness)', type: 'skill', tag: '打王時放 · 18 級以上', sups: ['效率 II [T4]', '增強詛咒 [T5]'], note: '16 級只對 76 級以下的敵人有效。T15 的怪是 79 級。' },
      ],
    },
  },
  actGear: {
    1: {
      summary: '先有雜響權杖，其他撿到有生命和冰冷抗性的就穿。',
      regex: '"召喚物技能等級|精魂|雜響權杖|移動速度"',
      slots: [
        { slot: '權杖', mods: ['雜響權杖：100 精魂，送 2 隻骷髏戰士', '有 6 崇高就插巨熊魔偶 (Bear Idol)：Lv 10–12 傷害約 3 倍'] },
        { slot: '鞋子', mods: ['移動速度'] },
        { slot: '戒指、腰帶', mods: ['冰冷抗性（尾王吉恩諾伯爵）'] },
      ],
    },
    2: {
      summary: 'Lv 22 點了神聖流向，換固定有 2 個護符欄位的腰帶，護符全部拿掉。',
      regex: '"召喚物技能等級|精魂|雜響權杖|有 2 個護符欄位"',
      slots: [
        { slot: '腰帶', mods: ['固定屬性「有 2 個護符欄位」，1 崇高以下'] },
        { slot: '護符', mods: ['全部留空。每個空欄 +40 精魂'] },
        { slot: '權杖、頭盔、項鍊', mods: ['召喚物技能等級'] },
        { slot: '戒指', mods: ['閃電抗性（尾王賈嫚拉）'] },
      ],
    },
    3: {
      summary: 'Lv 44 換寶石之源，守衛 4 隻變 6 隻。',
      regex: '"召喚物技能等級|精魂|雜響權杖|力量"',
      slots: [
        { slot: '腰帶', mods: ['寶石之源 (Bijouborne)：固定屬性有 2 個護符欄位的，2–12 崇高'] },
        { slot: '鞋子', mods: ['烏勒爾之骨 (Bones of Ullr)：保留效用 25% 以上，4–12 崇高'] },
        { slot: '胸甲', mods: ['晨曦之擁 (Enfolding Dawn)：+100 精魂，1–2 崇高。會變脆'] },
        { slot: '其他', mods: ['火焰、閃電抗性（尾王多里亞尼）'] },
      ],
    },
    4: {
      summary: '補力量到 50，紅色輔助才插得滿。',
      regex: '"召喚物技能等級|精魂|雜響權杖|力量"',
      slots: [
        { slot: '戒指、項鍊', mods: ['力量、生命、抗性'] },
        { slot: '頭盔', mods: ['召喚物技能等級、生命'] },
      ],
    },
    5: {
      summary: '進輿圖前三種元素抗性 75%。',
      regex: '"召喚物技能等級|精魂|雜響權杖|力量"',
      slots: [
        { slot: '胸甲', mods: ['Lv 65 換稀有胸甲：精魂 50、生命 100，1 崇高'] },
        { slot: '盾', mods: ['生命、抗性。Lv 65 後換元素的庇護 (Prism Guardian)'] },
      ],
    },
    6: {
      summary: '照這個順序買。前 8 項約 100 崇高，連結在本文的「進輿圖後的升級順序」。',
      regex: '"召喚物技能等級|召喚物造成的傷害|召喚物的冷卻時間恢復率|精魂"',
      slots: [
        { slot: '1. 胸甲', mods: ['精魂 50、生命 100、能量護盾 200'] },
        { slot: '2. 腰帶', mods: ['寶石之源 (Bijouborne)：固定屬性有 2 個護符欄位'] },
        { slot: '3. 鞋子', mods: ['烏勒爾之骨 (Bones of Ullr)：25% 以上'] },
        { slot: '4. 頭盔', mods: ['召喚物技能等級 +2、生命 70、能量護盾 150'] },
        { slot: '5. 項鍊', mods: ['召喚物技能等級 +3、生命 60，哪種底材都行'] },
        { slot: '6. 權杖', mods: ['召喚物技能等級 +3，友方額外攻擊火焰傷害平均 30'] },
        { slot: '7. 權杖的孔', mods: ['巨熊魔偶 (Bear Idol)'] },
        { slot: '8. 守衛品質', mods: ['瓦爾守衛的寶石品質 20%，寶石匠的稜鏡約 4 顆'] },
        { slot: '9. 塗油', mods: ['狩獵者巫符：液態偏執 3 份。護符欄位 +1'] },
        { slot: '10. 頭盔的孔', mods: ['埃格林魔偶 (Idol of Egrin)'] },
        { slot: '11. 盾', mods: ['元素的庇護 (Prism Guardian)：要 50 力量、50 智慧'] },
        { slot: '12. 胸甲', mods: ['精魂 58 以上，插 2 顆高階肉體符文'] },
        { slot: '13. 珠寶', mods: ['藍寶石：召喚物傷害 10、最大能量護盾 14'] },
        { slot: '14. 守衛第 5 孔', mods: ['完美工匠石，插元素武裝 II'] },
        { slot: '15. 戒指', mods: ['召喚物傷害 20、生命 60、抗性、力量'] },
      ],
    },
  },
};
