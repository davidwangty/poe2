// Companion Data: 遊俠・毒爆箭矢追獵者 (Poisonburst Arrow Pathfinder)
window.COMPANION_PATHFINDER = {
  buildId: 'pathfinder',
  accent: '#4ade80',
  actSkills: {
    1: {
      spirit: 'Act 1 精魂配置：迷霧之王 <strong>30 精魂</strong> → Lv 10 刻 Lv 4 精魂寶石開 <code>病疫之難 (30)</code>（<code>瘟疫之捷</code> 要 Lv 26 / 精魂 Lv 8 才解鎖；Act 1 前段僅限 <strong>T1 輔助</strong>）',
      items: [
        { name: '毒爆箭矢 (Poisonburst Arrow)', type: 'skill', tag: '清圖核心 · Lv 1', sups: ['穿透 I [T1]', '疾速攻擊 I [T1]', '極速苦痛 I [T1]'], note: '基礎 2 孔先插 ①②（穿透 I 代價：穿透後 -20% 傷）；ilvl 16 拿 T2 輔助後再換爆裂瘟疫。' },
        { name: '藤蔓箭矢 (Vine Arrow)', type: 'skill', tag: '打王緩速 40% · Lv 6', sups: ['延長持續時間 I [T1]', '增幅光環 I [T1]'], note: '射在頭目腳下緩速 40%，再用毒爆箭矢射藤蔓觸發額外混沌持續傷。' },
        { name: '毒素植栽 (Toxic Growth)', type: 'skill', tag: '打王毒莢 · Lv 14', sups: ['集中範圍 [T1]', '遞增之毒 [T1]'], note: 'Act 1 尾 Lv 14 解鎖，每發 4 顆毒莢（上限 12 顆），用毒爆箭矢灌毒引爆打王。' },
        { name: '病疫之難 (Plague Bearer)', type: 'spirit', tag: '常駐 30 精魂 · Lv 10', sups: ['增幅光環 I [T1]'], note: '開啟常駐自動蓄毒，把主動施放鍵拖到快捷列，蓄滿按一下釋放爆發收掉菁英／頭目。' },
      ],
    },
    2: {
      spirit: 'Act 2 精魂配置：<strong>30 精魂</strong> → Lv 17–25 續用 <code>病疫之難 (30)</code>，<strong>Lv 26 拿 Lv 8 精魂寶石換 <code>瘟疫之捷 (30)</code></strong>（解鎖 <strong>T2 輔助</strong>）',
      items: [
        { name: '毒爆箭矢 (Poisonburst Arrow)', type: 'skill', tag: '主力清圖', sups: ['多重射擊 II [T2]', '爆裂瘟疫 [T2]', '穿透 I [T1]', '疾速攻擊 I [T1]'], note: '多重射擊 II 在推薦欄直接有（代價 -25% 傷/-20% 速）；打王可換致命毒藥 I [T2]。' },
        { name: '毒素植栽 (Toxic Growth)', type: 'skill', tag: '打王引爆核心', sups: ['集中範圍 [T1]', '致命毒藥 I [T2]', '遞增之毒 [T1]'], note: '種毒莢後用毒爆／毒氣箭矢灌毒加速並強化引爆。' },
        { name: '藤蔓箭矢 (Vine Arrow)', type: 'skill', tag: '打王緩速 40%', sups: ['延長持續時間 I [T1]', '增幅光環 I [T1]'], note: '打王常駐腳下緩速並增幅混沌持續傷。' },
        { name: '毒氣箭矢 (Gas Arrow)', type: 'skill', tag: '破甲＋毒雲 · Lv 22', sups: ['衰敗 [T1]', '增幅光環 I [T1]', '致命毒藥 I [T2]'], note: 'Lv 22 解鎖；衰敗以中毒傷害 30% 破甲，第 3 孔插致命毒藥 I 同步拉高破甲速度。' },
        { name: '瘟疫之捷 (Herald of Plague)', type: 'spirit', tag: '常駐 30 精魂 · Lv 26', sups: ['不需佔用輔助孔（精魂剛好 30）'], note: 'Lv 26 拿 Lv 8 精魂寶石替換病疫之難；無 AoE 標籤不可插增幅光環，本身無傷害，30 精魂直接裸開即可。' },
        { name: '病疫之難 (Plague Bearer)', type: 'spirit', tag: 'Lv 17–25 過渡 30 精魂', sups: ['增幅光環 I [T1]'], note: 'Lv 26 換瘟疫之捷前續用，蓄滿按快捷列引爆收菁英／頭目。' },
      ],
    },
    3: {
      spirit: 'Act 3 精魂配置：<strong>60 精魂</strong> → <code>瘟疫之捷 (30)</code> + <code>風魔舞者 (30)</code>（智慧達 21 打王可改開 <code>凋零光環</code> 壓 Lv 4）',
      items: [
        { name: '毒爆箭矢 (Poisonburst Arrow)', type: 'skill', tag: '優先開 4 孔', sups: ['多重射擊 II [T2]', '爆裂瘟疫 [T2]', '穿透 I [T1]', '疾速攻擊 I [T1]'], note: '有高階工匠石優先開毒爆箭矢；搭配第 1 昇華懾人劇毒（上限 ×2、持續 -50%）。' },
        { name: '毒素植栽 (Toxic Growth)', type: 'skill', tag: '頭目爆發', sups: ['集中範圍 [T1]', '致命毒藥 I [T2]', '遞增之毒 [T1]'], note: '搭配藤蔓箭矢＋毒爆箭矢引爆毒莢疊滿 6–8 層中毒。' },
        { name: '藤蔓箭矢 (Vine Arrow)', type: 'skill', tag: '打王緩速 40%', sups: ['延長持續時間 I [T1]', '增幅光環 I [T1]'], note: '打王腳下鋪底緩速＋額外混沌持續傷。' },
        { name: '毒氣箭矢 (Gas Arrow)', type: 'skill', tag: '破甲＋毒雲', sups: ['衰敗 [T1]', '增幅光環 I [T1]', '致命毒藥 I [T2]'], note: '維持頭目破甲與持續毒雲。' },
        { name: '絕望 (Despair)', type: 'skill', tag: '神秘學 · Lv 31 / 57+ 智', sups: ['專注詛咒 [T2]', '詛咒地面 [T3]', '延長持續時間 I [T1]'], note: 'Lv 31 切「神秘學」刻印降混沌抗性；增強詛咒是 T5 (ilvl 55 / Act 5) 才解鎖。' },
        { name: '瘟疫之捷 (Herald of Plague)', type: 'spirit', tag: '常駐 30 精魂', sups: ['不需佔用輔助孔（60 精魂剛好開雙光環）'], note: '無 AoE 標籤不可插增幅光環；若項鍊／胸甲有額外 10 精魂再插清晰 I (額外保留 10 精魂)，否則裸開就好。' },
        { name: '風魔舞者 (Wind Dancer)', type: 'spirit', tag: '常駐 30 精魂 · 閃避', sups: ['偷襲'], note: '第 2 個 30 精魂開啟疊閃避；若想打王改開凋零光環 (需 21 智)，把天賦 3 顆過路點選 +5 智慧 (7+15=22 智) 即可達標。' },
      ],
    },
    4: {
      spirit: 'Act 4–5 精魂配置：<strong>90–100 精魂</strong> → <code>瘟疫之捷 (30)</code> + <code>凋零光環 (30 · 壓 Lv 4–8)</code> + <code>風魔舞者 (30)</code>',
      items: [
        { name: '毒爆箭矢 (Poisonburst Arrow)', type: 'skill', tag: '4–5 連清圖', sups: ['多重射擊 II [T2]', '爆裂瘟疫 [T2]', '致命毒藥 II [T4]', '疾速攻擊 II', '穿透 II'], note: '搭配第 2 昇華免緩速＋第 3 昇華衝刺免重暈與移動射擊懲罰 -40%。' },
        { name: '毒素植栽 (Toxic Growth)', type: 'skill', tag: '頭目爆發', sups: ['集中範圍 [T1]', '遞增之毒 [T1]', '致命毒藥 II [T4]', '極速苦痛 I [T1]'], note: '打王種毒莢再以毒爆箭矢引爆疊滿層數。' },
        { name: '藤蔓箭矢 (Vine Arrow)', type: 'skill', tag: '打王緩速＋增幅', sups: ['延長持續時間 I [T1]', '增幅光環 II [T3]', '凋零之觸'], note: '40% 緩速觸發天賦劇毒泥漿 (+40% 中毒持續)。' },
        { name: '毒氣箭矢 (Gas Arrow)', type: 'skill', tag: '破甲＋毒雲', sups: ['衰敗 [T1]', '增幅光環 II [T3]', '致命毒藥 I [T2]'], note: '打王補破甲與持續疊毒。' },
        { name: '絕望 (Despair)', type: 'skill', tag: '神秘學 · 降混抗', sups: ['詛咒地面 [T3]', '專注詛咒 [T2]', '延長持續時間 I [T1]'], note: '隨智慧升級跟上區域怪物等級上限（Act 5 拿 T5 輔助後再換增強詛咒）。' },
        { name: '瘟疫之捷 (Herald of Plague)', type: 'spirit', tag: '常駐 30 精魂', sups: ['清晰 I [T1]（額外 10 精魂，剛好吃滿 100 精魂）'], note: '劇情拿滿 100 精魂開 30×3 後剛好剩 10 精魂插清晰 I (+30% 魔回)；若只 90 精魂則裸開。' },
        { name: '凋零光環 (Withering Presence)', type: 'spirit', tag: '神秘學 · 30 精魂 · 壓 Lv 4–8', sups: ['延長持續時間 I [T1]'], note: 'Lv 4 僅需 21 智慧（Lv 20 需 157 智）；自動疊 10 層凋零 ＝ +50% 混沌／中毒承傷。' },
        { name: '風魔舞者 (Wind Dancer)', type: 'spirit', tag: '常駐 30 精魂 · 閃避', sups: ['偷襲'], note: 'EV/ES 複合防禦也可改開鬼魂之舞。' },
        { name: '病疫之難 (Plague Bearer)', type: 'spirit', tag: '選用 30 精魂 · 需拖快捷列', sups: ['增幅光環 II [T3]'], note: '精魂達 120 時加開，蓄滿主動釋放補刀菁英／頭目。' },
      ],
    },
    5: {
      spirit: '異界終局：<strong>100–150 精魂</strong> → <code>瘟疫之捷 (30)</code> + <code>凋零光環 (30)</code> + <code>風魔舞者 / 鬼魂之舞 (30)</code>（+ <code>病疫之難</code>）',
      items: [
        { name: '毒爆箭矢 (Poisonburst Arrow)', type: 'skill', tag: '5–6 連清圖', sups: ['多重射擊 II', '爆裂瘟疫 [T2]', '致命毒藥 II [T4]', '疾速攻擊 II', '穿透 II/III（或 分裂 [T3]）'], note: '依 ①→⑤ 順序插滿；分裂代價為分裂後 -30% 傷。' },
        { name: '毒素植栽 (Toxic Growth)', type: 'skill', tag: '頭目爆發', sups: ['集中範圍', '遞增之毒', '致命毒藥 II [T4]', '極速苦痛 II', '分量 [T5]'], note: '打王快速疊滿 6–8 層中毒（分量 120% 耗魔）。' },
        { name: '藤蔓箭矢 (Vine Arrow)', type: 'skill', tag: '緩速＋凋零', sups: ['延長持續時間 II', '增幅光環 II', '凋零之觸'], note: '打王鋪底緩速 40% 觸發劇毒泥漿。' },
        { name: '毒氣箭矢 (Gas Arrow)', type: 'skill', tag: '破甲＋毒雲', sups: ['衰敗', '增幅光環 II', '致命毒藥 II [T4]'], note: '維持頭目破甲與持續毒雲。' },
        { name: '絕望 (Despair)', type: 'skill', tag: '神秘學 · 降混抗', sups: ['增強詛咒 [T5]', '詛咒地面 [T3]', '延長持續時間 II'], note: '增強詛咒為 T5 (ilvl 55) 解鎖，+25% 詛咒幅度但 140% 耗魔。' },
        { name: '瘟疫之捷 (Herald of Plague)', type: 'spirit', tag: '常駐 30 精魂', sups: ['混沌專精 [T5]（0 額外精魂）', '清晰 I [T1]（額外 10 精魂）', '食人 I [T3]（額外 15 精魂）'], note: '無 AoE 標籤不可插增幅光環；混沌專精 (+1 等) 不吃精魂，清晰 (10 精魂) 與食人 (15 精魂) 依剩餘精魂決定。' },
        { name: '凋零光環 (Withering Presence)', type: 'spirit', tag: '神秘學 · 30 精魂 · 壓等', sups: ['延長持續時間 II'], note: '壓在裝備智慧穿得上的等級即可疊滿 10 層 +50% 承傷。' },
        { name: '風魔舞者 (Wind Dancer) / 鬼魂之舞', type: 'spirit', tag: '常駐 30 精魂 · 防禦', sups: ['風魔串 偷襲', '鬼魂串 冷卻時間恢復 I'], note: '純閃避開風魔舞者；EV/ES 複合可開鬼魂之舞或 120+ 精魂雙開。' },
        { name: '病疫之難 (Plague Bearer)', type: 'spirit', tag: '選用 30 精魂 · 補刀', sups: ['增幅光環 II', '混沌專精 [T5]'], note: '精魂達 120+ 時加開，主動鍵拖到快捷列收尾。' },
      ],
    },
    6: {
      "spirit": "Endgame 完全體（PoB2 實測單技：≤5D <strong>26.8k</strong> / 100D <strong>79.5k</strong> / 極限 <strong>211.7k</strong> DPS）— 全部確定串法：",
      "items": [
        {
          "name": "毒爆箭矢 (Poisonburst Arrow)",
          "type": "skill",
          "tag": "主動 · 主力清圖 (100D+ 綁武器套裝 II)",
          "sups": [
            "致命毒藥 II",
            "極速苦痛 II",
            "爆裂瘟疫",
            "分量",
            "瑞佛的狂暴"
          ],
          "note": "100D+ 務必綁定武器套裝 II 才能吃瑞佛的狂暴 +30% 更多傷害！"
        },
        {
          "name": "毒素植栽 (Toxic Growth)",
          "type": "skill",
          "tag": "主動 · 頭目毒莢爆發 (武器套裝 I)",
          "sups": [
            "集中範圍",
            "遞增之毒",
            "致命毒藥 II",
            "極速苦痛 II",
            "分量"
          ],
          "note": "頭目戰連射種毒莢再用毒爆箭矢引爆。"
        },
        {
          "name": "藤蔓箭矢 ＋ 毒氣箭矢 ＋ 絕望",
          "type": "skill",
          "tag": "緩速＋破甲＋降混抗",
          "sups": [
            "藤蔓箭矢：延長持續時間 II / 增幅光環 II / 凋零之觸",
            "毒氣箭矢：衰敗 / 增幅光環 II / 極速苦痛 II",
            "絕望：增強詛咒 / 詛咒地面 / 延長持續時間 II"
          ],
          "note": "藤蔓緩速同時觸發劇毒泥漿 (+40% 中毒持續)。"
        },
        {
          "name": "病疫之難 (Plague Bearer)",
          "type": "spirit",
          "tag": "精魂 · 30 精魂 (拖快捷欄手動爆發)",
          "sups": [
            "增幅光環 II",
            "混沌專精"
          ],
          "note": "蓄滿毒池按鍵引爆收尾。"
        },
        {
          "name": "常駐 3 精魂光環 (90 精魂)",
          "type": "spirit",
          "tag": "合計 120 精魂常駐",
          "sups": [
            "瘟疫之捷 (30)：混沌專精",
            "凋零光環 (壓 Lv 8，30)：延長持續時間 II",
            "風魔舞者 (30)：偷襲"
          ],
          "note": "凋零光環務必壓 Lv 8 省智慧需求。"
        }
      ]
    },

  },
  actGear: {
    1: {
      summary: 'Act 1 (ilvl 1–16) 目標：1–3 顆崇高可買 <strong>鰥寡之托 (Lv 1 · 1 崇高)</strong> ＋ <strong>狐毛鎧 (Lv 4 · +20% 移速)</strong> ＋ <strong>苦行之履 (Lv 11 · +20% 移速免緩)</strong>，合計 +40% 移速。',
      regex: '"移動速度|物理傷害|投射物技能|雙弦|藍玉戒指"',
      slots: [
        { slot: '★ 崇高市集優先買 (1–3 崇高)', mods: ['鰥寡之托 (Widowhail · Lv 1 · 1 崇高)：放大箭袋詞綴 150–250%', '狐毛鎧 (Foxshade · Lv 4) ＋ 苦行之履 (Wanderlust · Lv 11)：合計 +40% 移速＋免緩速'] },
        { slot: '箭袋 / 黃弓備案', mods: ['寬頭箭袋找 物理點傷 ＋ 弓技能傷害 ＋ 攻速（搭配鰥寡之托效益極高）', '自刷黃弓打滿 2 孔塞 鍛鐵符文 (+20% 物理傷)'] },
        { slot: '戒指', mods: ['藍玉戒指 (冰抗打吉奧諾伯爵)', '擊殺回復魔力 (緩解前期缺魔)'] },
      ],
    },
    2: {
      summary: 'Act 2 (ilvl 17–32) 目標：視弓的屬性可考慮 <strong>瘟疫之指 (Lv 4 · 1–2 崇高，全擊中傷可疊毒但無法施加元素異常)</strong>，打賈曼拉前備好 <strong>2 顆黃玉戒指 (電抗 50–75%)</strong>。',
      regex: '"移動速度|物理傷害|投射物技能|擊殺.*魔力|雙弦|黃玉戒指"',
      slots: [
        { slot: '★ 崇高市集升級 (1–2 崇高)', mods: ['瘟疫之指 (Plaguefinger · Lv 4 · 6 敏 6 智)：火／冰／電點傷全能貢獻中毒（代價：無法施加元素異常、無血抗）', '高物傷箭袋配 鰥寡之托 或換 +1~2 投射物黃弓'] },
        { slot: '戒指 / 防具', mods: ['擊殺回復魔力 (穩定推圖回魔)', '黃玉戒指 ×2 (閃電抗性 50–75% 打賈曼拉)', '續穿 狐毛鎧 ＋ 苦行之履 保持 40% 移速'] },
      ],
    },
    3: {
      summary: 'Act 3 (ilvl 33–45) 目標：<strong>火＋電抗 60–75%</strong>，戒指／項鍊補 <strong>21+ 智慧</strong>（開壓等 <code>凋零光環</code>）並逐步往 <strong>57+ 智慧</strong>（<code>絕望</code>）靠攏。',
      regex: '"移動速度|物理傷害|投射物技能|精魂|雙弦|日耀項鍊"',
      slots: [
        { slot: '弓 (Bow)', mods: ['高物理 DPS（雙弦弓基底佳）或續用高 roll 鰥寡之托', '投射物技能 +2 等級、攻擊速度', 'Lv 39 可換 裂舌 (Slivertongue)'] },
        { slot: '項鍊 / 戒指', mods: ['投射物技能等級 ＋ 精魂 (日耀項鍊)', '補 21+ 智慧開壓等 凋零光環；補 57+ 智用絕望', '火／電抗 ＋ 擊殺回魔'] },
        { slot: '手套 / 防具', mods: ['Lv 33 可選 蝮吻 (Snakebite，+1 中毒上限＋混抗)', '純閃避胸甲／頭盔 ＋ 生命 ＋ 抗性（準備替換低抗狐毛鎧）'] },
      ],
    },
    4: {
      summary: 'Act 4 (ilvl 46–55) 目標：換上 <strong>裂舌 (Slivertongue · Lv 39 · 1–2 崇高)</strong>（高物傷＋5–8% 偷血＋4–7% 偷魔＋分裂穿透），穩穩推進至異界。',
      regex: '"移動速度|物理傷害|投射物技能|精魂|雙子|日耀項鍊"',
      slots: [
        { slot: '弓 (Bow)', mods: ['傳奇 裂舌 (Slivertongue · Lv 39 · 70 敏)：40–48 至 65–72 物傷＋雙偷取＋分裂穿透', '或高物理 DPS ＋ +2~3 投射物等級黃弓'] },
        { slot: '胸甲 / 頭盔 / 鞋子', mods: ['高閃避 (EV) ＋ 生命 ＋ 精魂', '25% 移動速度 ＋ 補滿 75% 三抗'] },
        { slot: '項鍊 / 箭袋', mods: ['箭袋找 +投射物等級 ＋ 弓傷 ＋ 物理點傷（搭配天賦箭矢大師放大）', '項鍊找 +投射物等級 ＋ 精魂'] },
      ],
    },
    5: {
      summary: 'Act 5+ / 異界終局 (ilvl 56–80+) 目標：<strong>75% 三抗 ＋ 混抗</strong>、高閃避吃第 4 昇華 <code>永續實踐</code>（60% 閃避轉元素減傷），箭袋吃滿天賦 <strong>+40% 加成</strong>。',
      regex: '"移動速度|物理傷害|投射物技能|精魂|雙子|雙弦|日耀項鍊"',
      slots: [
        { slot: '弓 (Bow)', mods: ['高物理雙子弓 / 裂舌（穿 瘟疫之指 後可改高元素總 DPS 弓）', '投射物技能 +4~5 等級', '額外箭矢 / 攻擊速度'] },
        { slot: '手套 / 戒指', mods: ['瘟疫之指 (全擊中傷疊毒) 或 蝮吻 (+1 中毒上限)', '高物理點傷 ＋ 生命 ＋ 混抗 ＋ 擊殺回魔'] },
        { slot: '胸甲 / 鞋子 / 項鍊', mods: ['高閃避胸甲 (1,500+ EV ＋ 精魂)', '30–35% 移速鞋', '日耀項鍊 (+投射物等級 ＋ 精魂，塗油 First Sting / 容錯裝置 / 速效毒素)'] },
      ],
    },
    6: {
      "summary": "Endgame 三價位裝備與 2–4 珠寶洞（綠寶石「箭袋加成＋中毒幅度」讓 PoB2 DPS 直接暴漲 <strong>+40%～+54%</strong>！）",
      "regex": "\"移動速度|物理傷害|投射物技能|弓技能|箭袋|精魂|雙弦\"",
      "slots": [
        {
          "slot": "🟢 ≤5D 核心（Lv 90 · 2 珠寶洞 ★必開）",
          "mods": [
            "裂舌 (1–2 崇高分裂雙偷用到 T15)",
            "蝮吻 (+1 中毒上限；元素毒換瘟疫之指)",
            "40% 高 roll 瑞斯拉薩之纏 + 奧爾羅斯的決心",
            "2 顆綠寶石 (箭袋加成+中毒幅度+弓傷，DPS +40.8%!)"
          ]
        },
        {
          "slot": "🟠 ~100D 核心（Lv 95 · 3 珠寶洞）",
          "mods": [
            "瑞佛的狂暴 (33.4D 第一順位先搶!)",
            "高 roll 獨創 (28–30% 放大雙物點戒)",
            "力抗黑暗 (4% 額外混沌傷+4% 攻速) + 2 顆 15% 箭袋綠寶石 (DPS +54.6%!)",
            "+3 雙弦弓 / +1 高物傷寬頭箭袋 (1.0一般上限+1；速刷選配森林之后+亡者呼喚)"
          ]
        },
        {
          "slot": "🟣 上不封頂（Lv 100 · 4 珠寶洞）",
          "mods": [
            "獵首 (425D 頂級速刷；打王切 30% 獨創)",
            "信仰棱鏡 (+3 毒爆箭矢) + 達拉的渴望 (66D)",
            "卡蘭德之觸 複製極品物點攻速戒",
            "鏡子雙額外箭矢 +5 雙弦弓 / 鏡子寬頭箭袋"
          ]
        }
      ]
    },

  },
};
