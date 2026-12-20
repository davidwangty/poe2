// Companion Data: 暗影刺客・潛伏者破片穿刺飛鏢陷阱 (Infiltrator Trap)
window.COMPANION_INFILTRATOR = {
  buildId: 'infiltrator',
  accent: '#c084fc',
  actSkills: {
    1: {
      spirit: 'Act 1 精魂：Lv 10 後 <strong>30 精魂</strong> → <code>冰霜之捷 (Herald of Ice)</code> 或 <code>碎屑回收 (Scrap Collector)</code>（僅 <strong>T1 輔助</strong>）',
      items: [
        { name: '破片陷阱 (Shrapnel Trap)', type: 'skill', tag: '陷阱武器自帶 · 0 魔力 · 疊穿刺', sups: ['野性殘暴 I [T1]', '重新佈署 I [T1]'], note: '每次擊中施加 3–5 層穿刺。武器自帶技能隨等級自動開孔（Lv 10→3孔）。' },
        { name: '急凍陷阱 (Freezing Trap)', type: 'skill', tag: '★ 優先升級＋第一顆工匠石開第 3 孔', sups: ['霜咬 I [T1]', '元素武裝 I [T1]', '重新佈署 I [T1]'], note: 'Lv 1 城鎮 NPC。物理全轉冰冷、300% 更多冰凍累積，擊中時額外抽取穿刺。' },
        { name: '震盪陷阱 (Concussive Trap)', type: 'skill', tag: 'Lv 6 鐵鏽之王 · 碎冰', sups: ['集中範圍 [T1]', '元素武裝 I [T1]', '重新佈署 I [T1]'], note: '擊中冰凍敵人消耗冰凍觸發冰爆；清怪可換增幅光環 I。打王首次冰凍前留 3 發。' },
        { name: '寒霜爆 (Frost Bomb)', type: 'skill', tag: '元素頁籤 · 皆伐補給箱 · 隨等級升級', sups: ['Act 1 免插孔（留給主力）'], note: '曝曬降抗。寶石等級要跟上區域等級，否則對高等怪無效。' },
        { name: '暗影斗篷 (Shroud)', type: 'skill', tag: '副手匕首 · 潛行＋致盲', sups: ['隱藏 [T1]'], note: '在 G 面板限定武器組 II。沒有剩餘次數且不在潛行中時，擊殺會重置冷卻。' },
        { name: '冰霜之捷 (Herald of Ice) / 碎屑回收', type: 'spirit', tag: '常駐 30 精魂 · Lv 10', sups: ['增幅光環 I [T1]'], note: '二選一：冰霜之捷碎冰清圖；碎屑回收撿 4 碎片回 1 次陷阱使用。' },
      ],
    },
    2: {
      spirit: 'Act 2 精魂：<strong>30–60 精魂</strong> → <code>冰霜之捷 / 碎屑回收 (30)</code> ＋ <code>風魔舞者 (30)</code>（解鎖 <strong>T2 輔助</strong>：冰凍 / 強力曝曬）',
      items: [
        { name: '破片陷阱 (Shrapnel Trap)', type: 'skill', tag: '陷阱武器自帶 · 疊穿刺', sups: ['野性殘暴 I [T1]', '重新佈署 I [T1]'], note: '0 魔力全程疊穿刺。' },
        { name: '急凍陷阱 (Freezing Trap)', type: 'skill', tag: '控場核心', sups: ['冰凍 [T2]', '霜咬 I [T1]', '重新佈署 I [T1]'], note: 'T2 解鎖後 ① 換上冰凍。' },
        { name: '震盪陷阱 (Concussive Trap)', type: 'skill', tag: '碎冰爆發', sups: ['集中範圍 [T1]', '元素武裝 I [T1]', '重新佈署 I [T1]'], note: '第 1 昇華「專業規劃」：+1 次冷卻使用、+30% 冷卻恢復。' },
        { name: '寒霜爆 (Frost Bomb)', type: 'skill', tag: '隨等級升級', sups: ['強力曝曬 [T2]'], note: 'T2 解鎖後串強力曝曬。' },
        { name: '暗影斗篷 (Shroud)', type: 'skill', tag: '武器組 II 匕首 · 潛行', sups: ['隱藏 [T1]'], note: '潛行中冷卻不會轉，趕路記得主動破隱。' },
        { name: '冰霜之捷 (Herald of Ice) / 碎屑回收', type: 'spirit', tag: '常駐 30 精魂', sups: ['增幅光環 I [T1]'], note: '依清圖或冷卻手感擇一。' },
        { name: '風魔舞者 (Wind Dancer)', type: 'spirit', tag: '常駐 30 精魂 · 閃避', sups: ['偷襲'], note: '精魂達 60 時開啟疊高閃避。' },
      ],
    },
    3: {
      spirit: 'Act 3 精魂：<strong>60–90 精魂</strong> → <code>冰霜之捷 (30)</code> + <code>風魔舞者 (30)</code> + <code>鬼魂之舞 (30)</code>（解鎖 <strong>T3 輔助</strong>）',
      items: [
        { name: '飛鏢陷阱 (Dart Traps)', type: 'minion', tag: '第 2 昇華內建 · 自動抽穿刺', sups: ['連鎖 I [T1]', '多重射擊 I [T1]', '割除 [T3]'], note: '危險觸發時發射十字飛鏢，必定中毒；抽取中毒敵人的穿刺才會爆炸。⚠️能否用工匠石加孔待驗證。' },
        { name: '破片陷阱 (Shrapnel Trap)', type: 'skill', tag: '武器自帶 · 跑圖主力', sups: ['野性殘暴 I [T1]', '重新佈署 I [T1]', '冷卻時間恢復 I [T3]'], note: '0 魔力，Lv 36 武器自帶 Lv 10 破片自動變 3 孔。' },
        { name: '急凍陷阱 (Freezing Trap)', type: 'skill', tag: '控場', sups: ['冰凍 [T2]', '霜咬 I [T1]', '深度冰凍 [T1]'], note: '穩定冰凍頭目並抽取穿刺。' },
        { name: '震盪陷阱 (Concussive Trap)', type: 'skill', tag: '碎冰', sups: ['集中範圍 [T1]', '元素武裝 I [T1]', '重新佈署 I [T1]', '連鎖反應 [T3]'], note: '連鎖反應只在潛行引爆打王時插：離開潛行依序觸發每個 +10%，一般跑圖是 25% 更少傷害。' },
        { name: '引爆 (Detonate)', type: 'skill', tag: 'Lv 31 · 潛行打王核心 · 無插槽', sups: ['不需佔用輔助孔（無插槽）'], note: '斗篷進潛行 → 放破片×2–3 → 急凍 → 震盪 → 引爆。潛行中引爆全部算伏擊。' },
        { name: '絕望 (Despair)', type: 'skill', tag: '神秘學 · Lv 31 / 57+ 智', sups: ['增幅光環 I [T1]'], note: '降混沌抗性，銜接第 3 昇華靈體穿刺；隨等級升級。' },
        { name: '暗影斗篷 (Shroud)', type: 'skill', tag: '武器組 II 匕首 · 潛行', sups: ['隱藏 [T1]'], note: '開戰進潛行與閃招。' },
        { name: '冰霜之捷 (Herald of Ice)', type: 'spirit', tag: '常駐 30 精魂', sups: ['增幅光環 I [T1]'], note: '碎冰清圖。' },
        { name: '風魔舞者 (Wind Dancer)', type: 'spirit', tag: '常駐 30 精魂', sups: ['偷襲'], note: '疊層閃避。' },
        { name: '鬼魂之舞 (Ghost Dance)', type: 'spirit', tag: '常駐 30 精魂 · 90 精魂開', sups: ['冷卻時間恢復 I [T3]'], note: '冷卻恢復加快帷幕生成；失去帷幕後每秒依閃避 2% 回護盾。' },
      ],
    },
    4: {
      spirit: 'Act 4 精魂：<strong>90 精魂</strong> → <code>冰霜之捷 (30)</code> + <code>風魔舞者 (30)</code> + <code>鬼魂之舞 (30)</code>（解鎖 <strong>T4 輔助</strong>：多重陷阱 / 效率 II）',
      items: [
        { name: '破片陷阱 (Shrapnel Trap)', type: 'skill', tag: '疊穿刺主力', sups: ['野性殘暴 I [T1]', '重新佈署 I [T1]', '冷卻時間恢復 I [T3]', '多重陷阱 [T4]'], note: '多重陷阱：多丟 1 個但 30% 更少傷害，且每個陷阱都消耗 1 次冷卻使用次數。' },
        { name: '飛鏢陷阱 (Dart Traps)', type: 'minion', tag: '第 2 昇華內建 · 自動抽穿刺', sups: ['連鎖 II [T2]', '割除 [T3]', '彈射 I [T2]'], note: 'Lv 38 起連鎖 II＋割除＋彈射 I。' },
        { name: '急凍陷阱 (Freezing Trap)', type: 'skill', tag: '控場', sups: ['冰凍 [T2]', '深度冰凍 [T1]', '增幅光環 II [T3]'], note: '打王冰凍控場。' },
        { name: '震盪陷阱 (Concussive Trap)', type: 'skill', tag: '碎冰（選用）', sups: ['集中範圍 [T1]', '元素武裝 I [T1]', '冷卻時間恢復 I [T3]'], note: '潛行引爆打王時可換上連鎖反應（離開潛行依序觸發才增傷）。' },
        { name: '引爆 (Detonate)', type: 'skill', tag: '潛行打王核心 · 無插槽', sups: ['不需佔用輔助孔（無插槽）'], note: '從潛行依序引爆全場陷阱。' },
        { name: '絕望 (Despair)', type: 'skill', tag: '神秘學 · 隨等級升級', sups: ['增幅光環 II [T3]'], note: '降混沌抗性，需要 57+ 智慧。' },
        { name: '暗影斗篷 (Shroud)', type: 'skill', tag: '武器組 II 匕首 · 潛行', sups: ['隱藏 [T1]'], note: '進潛行與閃避大招。' },
        { name: '冰霜之捷 (Herald of Ice)', type: 'spirit', tag: '常駐 30 精魂', sups: ['增幅光環 II [T3]'], note: '清圖增幅。' },
        { name: '風魔舞者 (Wind Dancer)', type: 'spirit', tag: '常駐 30 精魂', sups: ['偷襲'], note: '閃避疊層。' },
        { name: '鬼魂之舞 (Ghost Dance)', type: 'spirit', tag: '常駐 30 精魂', sups: ['冷卻時間恢復 I [T3]'], note: '搭配欺詐面具＋光譜守護 EV/ES 雙防。' },
      ],
    },
    5: {
      spirit: 'Act 5+ / 異界：<strong>90–120 精魂</strong> → <code>風魔舞者 (30)</code> + <code>鬼魂之舞 (30)</code> + <code>凋零光環 (30)</code>（+ <code>冰霜之捷</code>）',
      items: [
        { name: '破片陷阱 (Shrapnel Trap)', type: 'skill', tag: '疊穿刺主力 · 0 魔力', sups: ['野性殘暴 II [T2]', '增幅光環 II [T3]', '重新佈署 II [T5]', '分量 [T5]', '多重陷阱 [T4]'], note: '多重陷阱：多丟 1 個但 30% 更少傷害，每個陷阱消耗 1 次冷卻。' },
        { name: '集束陷阱 (Cluster Trap)', type: 'skill', tag: 'Lv 52+ 打王疊穿刺 · 60–107 魔力', sups: ['效率 II [T4]', '集中範圍 [T1]', '冷卻時間恢復 II [T4]', '易怒 I [T2]'], note: '非常耗魔：先串效率 II；跑圖用 0 魔力破片陷阱，集束留給稀有怪與頭目。' },
        { name: '飛鏢陷阱 (Dart Traps)', type: 'minion', tag: '第 2 昇華內建 · 自動抽穿刺', sups: ['連鎖 III', '彈射 II [T4]', '割除 [T3]', '活體閃電 II'], note: '活體閃電 II 需要閃電點傷（觸電陷阱或裝備）。' },
        { name: '急凍陷阱 (Freezing Trap)', type: 'skill', tag: '打王控場', sups: ['冰凍 [T2]', '深度冰凍 [T1]', '增幅光環 II [T3]'], note: '打王冰凍觸發如履薄冰／厚重冰霜。' },
        { name: '引爆 (Detonate)', type: 'skill', tag: '潛行打王 · 無插槽', sups: ['不需佔用輔助孔（無插槽）'], note: '潛行→放破片＋集束＋急凍→引爆。' },
        { name: '絕望 (Despair)', type: 'skill', tag: '神秘學 · 降混抗', sups: ['增強詛咒 [T5]', '增幅光環 II [T3]'], note: '放大靈體穿刺混沌爆炸傷害。' },
        { name: '暗影斗篷 (Shroud)', type: 'skill', tag: '武器組 II 匕首 · 潛行', sups: ['隱藏 [T1]'], note: '可打斷其他技能直接進潛行閃招。' },
        { name: '鬼魂之舞 (Ghost Dance)', type: 'spirit', tag: '常駐 30 精魂', sups: ['冷卻時間恢復 I [T3]'], note: '冷卻恢復加快帷幕生成。' },
        { name: '風魔舞者 (Wind Dancer)', type: 'spirit', tag: '常駐 30 精魂', sups: ['偷襲'], note: '閃避疊層與致盲。' },
        { name: '凋零光環 (Withering Presence)', type: 'spirit', tag: '神秘學 · 選用 30 精魂', sups: ['混沌專精 [T5]'], note: '疊凋零放大靈體穿刺混沌傷。' },
      ],
    },
    6: {
      "spirit": "Endgame 完全體（PoB2 直傷基準：≤5D <strong>7.9k</strong> / 100D <strong>23.5k</strong> / 極限 <strong>51.0k</strong>，未含飛鏢抽穿刺與伏擊爆發）— 確定串法：",
      "items": [
        {
          "name": "集束陷阱 (Cluster Trap)",
          "type": "skill",
          "tag": "主動 · 主力打王 (武器組 I)",
          "sups": [
            "野性殘暴 II",
            "集中範圍",
            "效率 II",
            "分量",
            "達拉的渴望"
          ],
          "note": "100D+ 第 5 孔固定升級達拉的渴望（90% 耗魔大幅緩解集束缺魔）。"
        },
        {
          "name": "破片陷阱 (機械陷阱武器自帶)",
          "type": "skill",
          "tag": "武器自帶 · 0 魔力刷圖疊穿刺",
          "sups": [
            "野性殘暴 II",
            "重新佈署 II",
            "分量",
            "增幅光環 II"
          ],
          "note": "日常刷圖零耗魔疊穿刺，觸發飛鏢陷阱清群。"
        },
        {
          "name": "飛鏢陷阱 (昇華迷宮自帶)",
          "type": "skill",
          "tag": "昇華自帶 · 自動抽穿刺",
          "sups": [
            "連鎖 III",
            "彈射 II",
            "割除",
            "疾速攻擊 II"
          ],
          "note": "固定純物理中毒向，不綁閃電點傷，危險觸發自動連發抽穿刺。"
        },
        {
          "name": "暗影斗篷 (武器組 II 匕首施放)",
          "type": "skill",
          "tag": "副手匕首 · 潛行伏擊觸發器",
          "sups": [
            "冷卻時間恢復 I",
            "延長持續時間 II"
          ],
          "note": "打王進潛行 → 鋪陷阱 → 按引爆全部視為伏擊。"
        },
        {
          "name": "急凍陷阱 ＋ 引爆 ＋ 絕望",
          "type": "skill",
          "tag": "控場＋破隱引爆＋降混抗",
          "sups": [
            "急凍陷阱：冰凍 / 深度冰凍 / 增幅光環 II",
            "不需佔用輔助孔",
            "絕望：增強詛咒 / 詛咒地面 / 延長持續時間 II"
          ],
          "note": "絕望大幅放大明恩的慧心混沌傷與中毒傷害。"
        },
        {
          "name": "常駐 3 精魂光環 (固定 90 精魂)",
          "type": "spirit",
          "tag": "閃避護盾防禦＋凋零",
          "sups": [
            "鬼魂之舞 (30)：冷卻時間恢復 I",
            "風魔舞者 (30)：偷襲",
            "凋零光環 (壓 Lv 8，30)：延長持續時間 II"
          ],
          "note": "配合欺詐面具＋光譜守護撐出高 EV/ES 雙防。"
        }
      ]
    },

  },
  actGear: {
    1: {
      summary: 'Act 1 (ilvl 1–16) 目標：打到前 1–2 顆崇高直接去市集買 <strong>狐毛鎧 (Lv 4 · 滿血 +20% 移速)</strong>，Lv 11 再換 <strong>苦行之履 (+20% 移速、免疫緩速)</strong>。副手帶任意匕首開暗影斗篷。',
      regex: '"陷阱|移動速度|冷卻|藍玉戒指"',
      slots: [
        { slot: '★ 崇高市集優先買 (1–2 崇高)', mods: ['苦行之履 (Wanderlust · 1 崇高)：Lv 11，20% 移速＋免疫緩速', '狐毛鎧 (Foxshade · 1 崇高)：Lv 4，滿血 +20% 移速＋100% 閃避值'] },
        { slot: '主手陷阱 / 副手匕首', mods: ['全部陷阱技能 +1 等級 ＋ 物理傷 / 冷卻恢復', '武器組 II 裝任意匕首（給 暗影斗篷 自動切換）', '藍玉戒指 (冰抗 30%+ 打吉奧諾伯爵)'] },
      ],
    },
    2: {
      summary: 'Act 2 (ilvl 17–32) 目標：花 <strong>1 崇高</strong>去市集買一把 <strong>+2 全部陷阱技能等級</strong> 武器，打賈曼拉前備好 <strong>2 顆黃玉戒指 (電抗 50–75%)</strong>！',
      regex: '"陷阱|移動速度|冷卻|黃玉戒指"',
      slots: [
        { slot: '★ 崇高市集優先買 (1 崇高)', mods: ['+2 全部陷阱技能寶石等級武器 (Lv 19+ · 約 1 崇高 / 1 點金起！)', '優先帶物理傷害或冷卻時間恢復率'] },
        { slot: '防具 / 戒指', mods: ['高 ES 頭盔 (為 Subterfuge Mask 鋪路) ＋ 續穿 狐毛鎧／苦行之履', '黃玉戒指 ×2 (閃電抗性 50–75% 打賈曼拉！)'] },
      ],
    },
    3: {
      summary: 'Act 3 (ilvl 33–45) 目標：補齊 <strong>火＋電抗 60–75%</strong>、<strong>20–25% 移速鞋</strong>，開始找 <strong>日耀項鍊 (+精魂)</strong> 開滿 90 精魂！',
      regex: '"陷阱|移動速度|冷卻|精魂|日耀項鍊|紫晶戒指"',
      slots: [
        { slot: '主手陷阱武器 (Traps)', mods: ['全部陷阱技能 +2 等級', '高陷阱傷害 / 暴擊率', '冷卻時間恢復率'] },
        { slot: '頭盔 (高 ES) & 胸甲 (高 EV)', mods: ['高 ES 頭盔（欺詐面具：每 1 點 ES +1 閃避）', '高閃避胸甲（光譜守護：每 12 點閃避 +1 ES）'] },
        { slot: '項鍊 / 鞋子 / 戒指', mods: ['日耀項鍊 (+精魂與陷阱等級)', '20–25% 移速鞋', '火／電抗 ＋ 紫晶戒指補混抗'] },
      ],
    },
    4: {
      summary: 'Act 4 (ilvl 46–55) 目標：換 <strong>+2~3 陷阱武器</strong>、腰帶找 <strong>冷卻時間恢復率</strong>，準備 Lv 52 轉集束陷阱！',
      regex: '"陷阱|移動速度|冷卻|精魂|日耀項鍊"',
      slots: [
        { slot: '主手陷阱武器 (Traps)', mods: ['全部陷阱技能 +2~3 等級', '冷卻時間恢復率', '高物理／陷阱傷害'] },
        { slot: '頭盔 / 胸甲', mods: ['高 ES 頭盔（或 阿茲里的蔑視）', '高 EV/ES 胸甲（或 鬧鬼）'] },
        { slot: '腰帶 / 項鍊', mods: ['腰帶找冷卻恢復率 ＋ 生命 ＋ 抗性', '項鍊找 +陷阱等級 ＋ 精魂'] },
      ],
    },
    5: {
      summary: 'Act 5+ / 異界終局 (ilvl 56–80+) 目標：<strong>75% 三抗 ＋ 混抗</strong>、<strong>敏 120–145 / 智 135–165</strong>、頂級 +3~5 陷阱武器！',
      regex: '"陷阱|移動速度|冷卻|精魂|日耀項鍊|紫晶戒指"',
      slots: [
        { slot: '主手陷阱武器 (Traps)', mods: ['全部陷阱技能 +3~5 等級', '冷卻時間恢復率', '高陷阱傷害 / 陷阱上限'] },
        { slot: '頭盔 / 胸甲', mods: ['頂級高 ES 頭盔（或 阿茲里的蔑視）', '高 EV+ES 胸甲（光譜守護轉 ES）'] },
        { slot: '鞋子 / 戒指 / 項鍊', mods: ['30–35% 移速鞋（或 阿茲里的金履）', '紫晶戒指 / 明恩的慧心（混抗與混沌傷害）', '日耀項鍊 (+等級＋精魂)'] },
      ],
    },
    6: {
      "summary": "Endgame 三價位裝備與 2–4 珠寶洞（PoB2 實測 EHP：≤5D <strong>11.0k</strong> / 100D <strong>19.0k</strong> / 極限 <strong>27.0k</strong>）— 注意明恩的慧心防禦代價！",
      "regex": "\"陷阱技能|冷卻時間|移動速度|閃避值|紫晶戒指\"",
      "slots": [
        {
          "slot": "🟢 ≤5D 核心（Lv 90 · 2 珠寶洞）",
          "mods": [
            "阿茲里的蔑視 (配欺詐面具)",
            "鬧鬼 + 高 roll 夜惡降臨",
            "奧爾羅斯的決心",
            "+3 機械陷阱 (自帶+1冷卻) / 2 顆 4 詞藍玉 (ES+物傷+暴傷+閃避)"
          ]
        },
        {
          "slot": "🟠 ~100D 核心（Lv 95 · 3 珠寶洞）",
          "mods": [
            "達拉的渴望 (66D 同時降耗魔)",
            "40% 高 roll 明恩的慧心 + 高 roll 獨創 (放大明恩)",
            "力抗黑暗 (4% 額外混沌傷+12 精魂) + 2 顆 4 詞藍玉 (EHP +31%!)",
            "+4 機械陷阱 / 380+ ES 頭 / 1,450+ EV/ES 胸 (生存選配拒絕命運)"
          ]
        },
        {
          "slot": "🟣 上不封頂（Lv 100 · 4 珠寶洞）",
          "mods": [
            "獵首 (425D 刷圖；打王切 30% 獨創)",
            "信仰棱鏡 (+3 集束/飛鏢陷阱)",
            "卡蘭德之觸 複製極品物點暴傷戒",
            "鏡子 +5 機械陷阱 / 2,100+ EV 胸 / 雙詞力抗黑暗"
          ]
        }
      ]
    },

  },
};
