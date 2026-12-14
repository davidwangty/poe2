// Companion Data: 暗影刺客・潛伏者破片穿刺飛鏢陷阱 (Infiltrator Trap)
window.COMPANION_INFILTRATOR = {
  buildId: 'infiltrator',
  accent: '#c084fc',
  actSkills: {
    1: {
      spirit: 'Act 1 精魂配置：迷霧之王 <strong>30 精魂</strong> → 開 <code>冰霜之捷 (30)</code> 碎冰連鎖核爆！（僅限 <strong>T1 輔助</strong>）',
      items: [
        { name: '震盪陷阱 (Concussive Trap)', type: 'skill', tag: '碎冰核爆主力', sups: ['集中範圍 [T1]（刷圖換 增幅光環 I）', '重新佈署 I [T1]', '野性殘暴 I [T1]（元素武改 元素武裝 I）'], note: '基礎 2 孔先插 ①②，丟完急凍陷阱立刻補這招碎冰炸光！' },
        { name: '急凍陷阱 (Freezing Trap)', type: 'skill', tag: '控場凍結起手', sups: ['冰冷同調 [T1]', '深度冰凍 [T1]', '元素武裝 I [T1]'], note: '①② 凍結時間與冰傷拉滿，連章節王都動彈不得。' },
        { name: '破片陷阱 (Shrapnel Trap)', type: 'skill', tag: '武器自帶 · 疊穿刺', sups: ['野性殘暴 I [T1]', '集中範圍 [T1]'], note: '標籤為範圍／危險，不吃投射物輔助。' },
        { name: '冰霜之捷 (Herald of Ice)', type: 'spirit', tag: '常駐 30 精魂', sups: ['增幅光環 I [T1]', '元素武裝 I [T1]'], note: 'Act 1 拿到 30 精魂立刻開啟，搭配急凍陷阱清屏超爽！' },
      ],
    },
    2: {
      spirit: 'Act 2 精魂配置：<strong>30–60 精魂</strong> → <code>冰霜之捷 (30)</code> ＋ 補 <code>風魔舞者 (30)</code>（解鎖 <strong>T2 輔助</strong>：冰凍）',
      items: [
        { name: '震盪陷阱 (Concussive Trap)', type: 'skill', tag: '主力碎冰爆發', sups: ['集中範圍 [T1]', '重新佈署 I [T1]', '野性殘暴 I [T1]'], note: '過絲克瑪試煉拿第 1 昇華「專業規劃」(+1 冷卻次數 / +30% 冷卻恢復) 手感質變！' },
        { name: '急凍陷阱 (Freezing Trap)', type: 'skill', tag: '控場核心', sups: ['冰凍 [T2]', '深度冰凍 [T1]', '冰冷同調 [T1]'], note: '拿到 T2 輔助立刻把 ① 冰凍 (+50% 更多冰凍累積) 升上第一順位！' },
        { name: '暗影斗篷 (Shroud)', type: 'skill', tag: '副手匕首 · 武器組 II', sups: ['前期免佔輔助孔'], note: '在 G 面板限定武器組 II（拿匕首），按一下自動秒切進隱身躲王大招！' },
        { name: '冰霜之捷 / 風魔舞者', type: 'spirit', tag: '30 + 30 精魂', sups: ['增幅光環 I [T1]', '元素武裝 I [T1]'], note: '補上風魔舞者大幅拉高閃避值。' },
      ],
    },
    3: {
      spirit: 'Act 3 精魂配置：<strong>60–90 精魂</strong> → <code>冰霜之捷 (30)</code> + <code>風魔舞者 (30)</code> + <code>鬼魂之舞 (30)</code>（解鎖 <strong>T3 輔助</strong>：冷卻時間恢復 I / 連鎖反應）',
      items: [
        { name: '飛鏢陷阱 (第 2 昇華內建)', type: 'minion', tag: '自動觸發 · 免放快捷列', sups: ['連鎖 I [T1]', '多重射擊 I [T1]', '投射物加速'], note: '拿第 2 昇華後每爆一顆陷阱自動全螢幕彈跳飛鏢！①② 必插連鎖＋多重射擊。' },
        { name: '破片陷阱 (Shrapnel Trap)', type: 'skill', tag: '穿刺主力', sups: ['冷卻時間恢復 I [T3]', '重新佈署 I [T1]', '野性殘暴 I [T1]', '集中範圍 [T1]'], note: '拿到 T3 優先插 ① 冷卻時間恢復 I！' },
        { name: '震盪陷阱 (Concussive Trap)', type: 'skill', tag: '清圖碎冰', sups: ['連鎖反應 [T3]', '重新佈署 I [T1]', '集中範圍 [T1]'], note: '補上 T3 連鎖反應清圖加速。' },
        { name: '急凍陷阱 (Freezing Trap)', type: 'skill', tag: '控場', sups: ['冰凍 [T2]', '深度冰凍 [T1]'], note: '穩穩控場打王。' },
      ],
    },
    4: {
      spirit: 'Act 4 精魂配置：<strong>90 精魂</strong> → <code>冰霜之捷</code> + <code>風魔舞者</code> + <code>鬼魂之舞</code>（解鎖 <strong>T4 輔助</strong>：多重陷阱 / 穿刺 / 精心設陷）',
      items: [
        { name: '破片陷阱 (Shrapnel Trap)', type: 'skill', tag: '優先開 4–5 孔！', sups: ['多重陷阱 [T4]', '穿刺 [T4]', '冷卻時間恢復 I [T3]', '野性殘暴 I [T1]', '精心設陷 [T4]'], note: 'T4 解鎖核心質變！①② 必換多重陷阱＋穿刺，打王疊層翻倍！' },
        { name: '飛鏢陷阱 (昇華內建)', type: 'minion', tag: '自動抽穿刺', sups: ['連鎖 I [T1]', '多重射擊 I [T1]', '凋零之觸'], note: '自動把破片疊的穿刺全抽爆。' },
        { name: '絕望 (Despair)', type: 'skill', tag: '神秘學頁籤 · 降混抗', sups: ['增幅光環 I [T1]', '詛咒地面 [T3]'], note: '準備銜接第 3 昇華靈體穿刺混沌爆炸，壓等省智即可！' },
      ],
    },
    5: {
      spirit: 'Act 5+ / 異界終局：<strong>90–120 精魂</strong> → <code>風魔舞者 (30)</code> + <code>鬼魂之舞 (30)</code> + <code>凋零光環 (30)</code>（+ <code>冰霜之捷</code>）',
      items: [
        { name: '集束陷阱 (Cluster Trap · Lv 52+)', type: 'skill', tag: '異界全圖清屏引擎', sups: ['多重陷阱 [T4]', '連鎖反應 [T3]', '冷卻時間恢復 II', '增幅光環 II', '重新佈署 II'], note: 'Lv 52 解鎖！一次灑多顆子陷阱狂觸發飛鏢，清圖天花板！' },
        { name: '破片陷阱 (Shrapnel Trap)', type: 'skill', tag: '20+ 層靈體穿刺秒王', sups: ['多重陷阱 [T4]', '穿刺 [T4]', '野性殘暴 II', '精心設陷 [T4]', '冷卻時間恢復 II'], note: '搭配第 3 昇華「馬雷葛蘿的工作坊」抽爆靈體穿刺瞬間融王！' },
        { name: '飛鏢陷阱 (昇華內建)', type: 'minion', tag: '自動抽穿刺', sups: ['連鎖 II/III', '多重射擊 II', '凋零之觸', '投射物加速'], note: '全螢幕自動連鎖抽穿刺。' },
        { name: '凋零光環 / 鬼魂之舞 / 風魔舞者', type: 'spirit', tag: '30 × 3 常駐光環', sups: ['鬼魂串 快速前進', '風魔串 偷襲 (受擊致盲)'], note: 'EV/ES 雙修＋符文保護極難暴斃。' },
      ],
    },
  },
  actGear: {
    1: {
      summary: 'Act 1 (ilvl 1–16) 目標：打到前 1–2 顆崇高直接去市集買 <strong>苦行之履 (+20% 移速免緩 · 1崇高)</strong> ＋ <strong>狐毛鎧 (+20% 移速 · 1崇高)</strong>，Lv 1 直接 +40% 移速灑陷阱！副手帶任意匕首開暗影斗篷。',
      regex: '"陷阱|移動速度|冷卻|藍玉戒指"',
      slots: [
        { slot: '★ 崇高市集優先買 (1–2 崇高)', mods: ['苦行之履 (Wanderlust · 1 崇高)：Lv1 拿 20% 移速＋免緩速！', '狐毛鎧 (Foxshade · 1 崇高)：滿血 +20% 移速＋100% 閃避！'] },
        { slot: '主手陷阱 / 副手匕首', mods: ['全部陷阱技能 +1 等級 ＋ 物理傷 / 冷卻恢復', '武器組 II 裝任意匕首（給 暗影斗篷 自動切換）', '藍玉戒指 (冰抗 30%+ 打吉奧諾伯爵)'] },
      ],
    },
    2: {
      summary: 'Act 2 (ilvl 17–32) 目標：花 <strong>1 崇高</strong>去市集買一把 <strong>+2 全部陷阱技能等級</strong> 武器（傷害直接翻倍！），打賈曼拉前備好 <strong>2 顆黃玉戒指 (電抗 50–75%)</strong>！',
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
        { slot: '頭盔 (高 ES) & 胸甲 (高 EV)', mods: ['純 ES 頭盔（吃詭計面具轉雙倍閃避！）', '高閃避胸甲（吃幽靈結界轉 ES！）'] },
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
        { slot: '頭盔 / 胸甲', mods: ['頂級高 ES 頭盔（或 阿茲里的蔑視）', '高 EV+ES 胸甲（吃滿 4 昇華卡迪根的熔爐巨量符文保護！）'] },
        { slot: '鞋子 / 戒指 / 項鍊', mods: ['30–35% 移速鞋（或 阿茲里的金履）', '紫晶戒指 / 明恩的慧心（極致混沌爆破）', '日耀項鍊 (+等級＋精魂)'] },
      ],
    },
  },
};
