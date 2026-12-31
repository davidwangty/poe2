// Side panel data for the Oil Grenade + Incendiary Shot ignite Gemling Legionnaire guide, Lv 86 → 100, patch 1.0.1.
// act 5 = Lv 86 (steps 1–5), act 6 = steps 6–9 and Lv 86–100. Numbers: kb/06-builds/research/oil-grenade-ignite-sources.md
window.COMPANION_OIL_GRENADE = {
  buildId: 'oil-grenade-ignite',
  title: '速查',
  stages: [
    { label: '保留（Lv 86 已經有的）', short: '保留', act: 5, pts: 125 },
    { label: '退 4 補 8', short: '退 4 補 8', act: 5, pts: 133 },
    { label: 'Lv 86–100', short: 'Lv 86–100', act: 6, pts: 148 },
  ],
  actSkills: {
    5: {
      spirit: '精魂 100 剛好用完：<code>凋零光環 (Withering Presence)</code> 30 ＋ <code>碎屑回收 (Scrap Collector)</code> 30 ＋ 藥草學 II 30 ＋ 清晰 I 10。',
      items: [
        { name: '燃油擲彈 (Oil Grenade)', type: 'skill', tag: '只勾武器組 II · 冷卻約 1.6 秒才對，2.74 秒是武器組沒設好', sups: ['增幅光環 II [T3]', '元素專注 [T3]', '進逼地面 [T2]', '短引線 I [T2]'], note: '元素專注讓它無法施加元素異常狀態，剛好不會自己先燒掉油。油留 6 秒，最多連丟 3 次。換昇華後 143 魔力。' },
        { name: '烈焰射擊 (Incendiary Shot)', type: 'skill', tag: '只勾武器組 I · 站 4 公尺內 · 吃 5 點熱能', sups: ['燐火 [T2]', '極速苦痛 II [T3]', '燒灼烈焰 III [T4]', '點燃 III [T5]'], note: '一發 14 枚碎片合成一下，王著火後會點著腳下的油。熱能不到 5 點，傷害少 52%。換昇華後 79 魔力。' },
        { name: '疾射 (Rapid Shot)', type: 'skill', tag: '只勾武器組 I · 5 級就好 · 累積熱能', sups: ['疾速攻擊 I [T1]', '犧牲 [T3]'], note: '犧牲讓它不能點燃，所以不會提早燒掉油。停射 4 秒後熱能會流失，每一輪都要重射。' },
        { name: '元素要害 (Elemental Weakness)', type: 'skill', tag: '打王用 · 燒起來再丟 · 18 級以上 · 1.5 秒後生效，持續 9 秒', sups: ['詛咒地面 [T3]', '效率 II [T4]'], note: '換昇華時把增幅光環 II 換成效率 II，魔力 208 → 96。小怪不用丟。' },
        { name: '煉獄戰吼 (Infernal Cry)', type: 'skill', tag: '3 級 · 裝著就好，不用按', sups: [], note: '讓高尚禦盾多存 2 個力量碎片。戰吼只強化近戰攻擊，按了不加十字弓傷害。' },
        { name: '裂地戰吼 (Seismic Cry)', type: 'skill', tag: '11 級 · 裝著就好，不用按', sups: [], note: '和煉獄戰吼一起，生命 3,049 → 3,254。' },
        { name: '凋零光環 (Withering Presence)', type: 'spirit', tag: '30 精魂 · 4 公尺內邊打邊疊，約 9 秒滿 10 層', sups: ['延長持續時間 II [T3]', '混沌專精 [T5]', '清晰 I [T1]'], note: '疊滿時，敵人承受的持續傷害多 50%。清晰 I 另外保留 10 精魂，魔力回復 +30%。' },
        { name: '碎屑回收 (Scrap Collector)', type: 'spirit', tag: '30 精魂 · 撿 4 片多一次燃油擲彈', sups: ['和諧痕跡 II [T3]', '豐沛痕跡 I [T2]'], note: '擲彈爆炸後走過去撿。' },
        { name: '高尚禦盾 (Virtuous Barrier)', type: 'spirit', tag: '昇華給的，不花精魂', sups: ['藥草學 II [T4]'], note: '藥草學 II 要另外保留 30 精魂，藥劑生命恢復 +50%。' },
      ],
    },
    6: {
      spirit: '精魂同上，不用改。',
      items: [
        { name: '燃油擲彈 (Oil Grenade)', type: 'skill', tag: '19 級：Lv 84、80 力量、80 敏捷 · 只勾武器組 II', sups: ['增幅光環 II [T3]', '元素專注 [T3]', '進逼地面 [T2]', '短引線 I [T2]', '火焰同調 [T1]'], note: '元素專注讓它無法施加元素異常狀態。做完後 177 魔力，冷卻 1.72 秒。' },
        { name: '烈焰射擊 (Incendiary Shot)', type: 'skill', tag: '19 級：Lv 84、80 力量、80 敏捷 · 只勾武器組 I', sups: ['燐火 [T2]', '極速苦痛 II [T3]', '燒灼烈焰 III [T4]', '點燃 III [T5]', '火焰同調 [T1]'], note: '先開這顆的第 5 孔。做完後 97 魔力。打頂級頭目前，把燐火換成元素武裝 II，傷害 +8%／+23%。' },
        { name: '元素要害 (Elemental Weakness)', type: 'skill', tag: '品質 20%，用 4 顆寶石匠的稜鏡', sups: ['詛咒地面 [T3]', '效率 II [T4]'], note: '詛咒幅度多 10%，生效更快。力量不要低於 137，不然 18 級會變灰。Lv 96 之後開第 3 孔加增強詛咒，傷害 +5%，魔力 96 → 135。' },
      ],
    },
  },
  actGear: {
    5: {
      summary: '第 1–5 步約 45 崇高＋5.8 萬金幣：天賦、昇華，再補生存。連結在本文的「裝備」一節。',
      regex: '',
      slots: [
        { slot: '昇華', mods: ['鑲嵌的寶石 (Gem Studded) 換成 植入寶石 (Implanted Gems)', '選「+2全部具有力量需求的技能等級」', '應變能力 (Adaptive Capability) 要留著', '想穩就先做第 3–5 步：換了之後，被暴擊時多受 30% 傷害'] },
        { slot: '生命藥劑', mods: ['終極生命藥劑 (Ultimate Life Flask)：恢復量增加 71–80%', '不要「使用時，會扣除生命恢復值15%的魔力」'] },
        { slot: '護符', mods: ['止血護符 換成 解凍護符 (Thawing Charm)', '岩石護符 (Stone Charm) 留著'] },
        { slot: '腰帶', mods: ['生命 100 以上、火焰抗性 28% 以上、冰冷抗性 30% 以上', '預算夠再挑混沌抗性 15% 以上'] },
        { slot: '頭盔、手套', mods: ['維里西姆鐵砧符鍛：470 ＋ 330 維里西姆', '用護甲片把品質拉到 20%'] },
        { slot: '胸甲、鞋子、戒指', mods: ['不用換。獸腹 (Belly of the Beast) 讓藥劑馬上回血'] },
      ],
    },
    6: {
      summary: '第 6–9 步約 610 崇高，補傷害。十字弓 → 主技能 19 級 → 項鍊 → 第 5 孔。',
      regex: '',
      slots: [
        { slot: '十字弓，自己做', mods: ['底材選煉獄十字弓 (Infernal Crossbow) 或秘傳十字弓 (Esoteric Crossbow)，要未汙染', '投射物技能等級 +4，附加火焰、冰冷、閃電至少兩種', '兩孔：先插阿德爾的熱情 (Passion of Aldur)，再插普希瓦爾靈魂核心 (Soul Core of Puhuarte)', '不要特拉特斯巨砲 (Trarthan Cannon)：無法裝填彈藥', '不要奢華十字弓 (Extravagant Crossbow)：要 41 智慧'] },
        { slot: '主技能', mods: ['燃油擲彈和烈焰射擊升到 19 級'] },
        { slot: '項鍊', mods: ['投射物技能等級 +3、生命 60 以上', '閃電抗性 18% 以上，不然會掉到上限以下', '未汙染，塗油 烈焰看守者 (Flamekeeper)：稀釋的液態罪惡＋稀釋的液態憤怒＋稀釋的液態憤怒'] },
        { slot: '第 5 孔', mods: ['兩顆主技能各一顆完美工匠石，都插火焰同調'] },
        { slot: '常被毒死再換', mods: ['稀有胸甲：護甲加閃避、生命 110 以上、混沌抗性 15% 以上，插兩顆 高階肉體符文 (Greater Body Rune)'] },
      ],
    },
  },
};
