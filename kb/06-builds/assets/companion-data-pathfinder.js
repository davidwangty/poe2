// Companion Data: 遊俠・毒爆箭矢追獵者 (Poisonburst Arrow Pathfinder)
window.COMPANION_PATHFINDER = {
  buildId: 'pathfinder',
  accent: '#4ade80',
  actSkills: {
    1: {
      spirit: 'Act 1 精魂配置：迷霧之王 <strong>30 精魂</strong> → 開 <code>瘟疫之捷 (30)</code> 擊殺毒爆連鎖擴散！（僅限 <strong>T1 輔助</strong>）',
      items: [
        { name: '毒爆箭矢 (Poisonburst Arrow)', type: 'skill', tag: '清圖核心箭矢', sups: ['穿透 I [T1]', '疾速攻擊 I [T1]', '致命毒藥 I [T1]（或 爆裂瘟疫）'], note: '基礎 2 孔先插 ①②，一箭貫穿多怪觸發重疊毒爆！' },
        { name: '藤蔓箭矢 (Vine Arrow)', type: 'skill', tag: '打王緩速＋額外毒傷', sups: ['延長持續時間 I [T1]', '增幅光環 I [T1]'], note: '射在頭目腳下，再用毒爆箭矢射藤蔓會觸發額外毒傷！' },
        { name: '瘟疫之捷 (Herald of Plague)', type: 'spirit', tag: '常駐 30 精魂', sups: ['增幅光環 I [T1]'], note: 'Act 1 拿 30 精魂立刻開啟，擊殺中毒怪自動擴散最強毒傷！' },
      ],
    },
    2: {
      spirit: 'Act 2 精魂配置：<strong>30–60 精魂</strong> → <code>瘟疫之捷 (30)</code> ＋ 補 <code>風魔舞者 (30)</code>（解鎖 <strong>T2 輔助</strong>）',
      items: [
        { name: '毒爆箭矢 (Poisonburst Arrow)', type: 'skill', tag: '主力清圖', sups: ['多重射擊 I [T1]', '穿透 I [T1]', '爆裂瘟疫', '疾速攻擊 I [T1]'], note: '拿到第 1 昇華「懾人劇毒」(中毒上限翻倍！) 後，打王速度直接起飛！' },
        { name: '毒素植栽 (Toxic Growth)', type: 'skill', tag: '打王引爆核心', sups: ['集中範圍 [T1]', '致命毒藥 I [T1]', '遞增之毒'], note: '在王腳下種毒莢 → 用毒爆／毒氣箭矢灌滿引爆瞬間疊滿中毒！' },
        { name: '毒氣箭矢 (Gas Arrow)', type: 'skill', tag: '破甲＋持續毒雲', sups: ['衰敗 (Corrosion)', '增幅光環 I [T1]'], note: '串衰敗讓中毒同時破甲，打高甲頭目超有感。' },
      ],
    },
    3: {
      spirit: 'Act 3 精魂配置：<strong>60 精魂</strong> → <code>瘟疫之捷 (30)</code> + <code>風魔舞者 (30)</code>（打王缺傷可暫換 <code>凋零光環</code> 壓 Lv 4！）',
      items: [
        { name: '毒爆箭矢 (Poisonburst Arrow)', type: 'skill', tag: '優先開 4 孔！', sups: ['多重射擊 I [T1]', '爆裂瘟疫', '穿透 I [T1]', '疾速攻擊 I [T1]'], note: '有高階工匠石優先開毒爆箭矢！' },
        { name: '毒素植栽 (Toxic Growth)', type: 'skill', tag: '頭目爆發', sups: ['集中範圍 [T1]', '致命毒藥 I [T1]', '遞增之毒'], note: '搭配藤蔓箭矢＋毒爆箭矢引爆毒莢。' },
        { name: '絕望 (Despair)', type: 'skill', tag: '神秘學頁籤 · 遊俠壓等！', sups: ['專注詛咒 [T2]', '詛咒地面 [T3]'], note: 'Lv 31 起切到「神秘學」頁籤刻印，壓在智慧穿得上的等級降王混抗！' },
      ],
    },
    4: {
      spirit: 'Act 4–5 精魂配置：<strong>90–100 精魂</strong> → <code>瘟疫之捷 (30)</code> + <code>凋零光環 (30 · 壓 Lv 4–8!)</code> + <code>風魔舞者 (30)</code>',
      items: [
        { name: '凋零光環 (Withering Presence)', type: 'spirit', tag: '神秘學頁籤 · 務必壓等！', sups: ['延長持續時間 I [T1]'], note: 'Lv 4 僅需 21 智慧！自動疊 10 層凋零 ＝ +50% 中毒承傷，千萬別升太高卡智慧！' },
        { name: '毒爆箭矢 (Poisonburst Arrow)', type: 'skill', tag: '4–5 連清屏', sups: ['多重射擊 I/II', '爆裂瘟疫', '致命毒藥 II', '疾速攻擊 II', '穿透 II'], note: '搭配第 2 昇華免緩速＋第 3 昇華衝刺免重暈，邊走邊射完全不卡手！' },
        { name: '病疫之難 (Plague Bearer)', type: 'spirit', tag: '選用 30 精魂 · 需拖快捷列', sups: ['增幅光環 I/II'], note: '精魂夠 120 時加開，蓄滿 100% 按一下直接引爆收掉菁英／頭目！' },
      ],
    },
    5: {
      spirit: '異界終局：<strong>100–150 精魂</strong> → <code>瘟疫之捷 (30)</code> + <code>凋零光環 (30)</code> + <code>風魔舞者 / 鬼魂之舞 (30)</code>（+ <code>病疫之難</code>）',
      items: [
        { name: '毒爆箭矢 (Poisonburst Arrow)', type: 'skill', tag: '5–6 連終極清圖', sups: ['多重射擊 II', '爆裂瘟疫', '致命毒藥 II', '疾速攻擊 II', '穿透 II/III（或 分裂）'], note: '嚴格照 ①→⑤ 順序插滿！' },
        { name: '毒素植栽 (Toxic Growth)', type: 'skill', tag: '頭目秒殺核爆', sups: ['集中範圍', '遞增之毒', '致命毒藥 II', '極速苦痛 II', '分量 (Heft)'], note: '打王瞬間疊滿 6–8 層中毒。' },
        { name: '藤蔓箭矢 & 毒氣箭矢', type: 'skill', tag: '緩速破甲輔助', sups: ['藤蔓串 延長持續時間 II + 凋零之觸', '毒氣串 衰敗 + 增幅光環 II'], note: '王腳下雙重減益。' },
      ],
    },
  },
  actGear: {
    1: {
      summary: 'Act 1 (ilvl 1–16) 目標：打到 1–3 顆崇高直接去市集買 <strong>鰥寡之托 (1崇高)</strong> ＋ <strong>狐毛鎧 (+20% 移速 · 1崇高)</strong> ＋ <strong>苦行之履 (+20% 移速免緩 · 1崇高)</strong>，Lv 1 直接 +40% 移速起飛！',
      regex: '"移動速度|物理傷害|投射物技能|雙弦|藍玉戒指"',
      slots: [
        { slot: '★ 崇高市集優先買 (1–3 崇高)', mods: ['鰥寡之托 (Widowhail · 1 崇高)：200–250% 放大箭袋詞綴！', '狐毛鎧 (Foxshade · 1 崇高) ＋ 苦行之履 (Wanderlust · 1 崇高)：直接 +40% 移速＋免緩！'] },
        { slot: '箭袋 / 黃弓備案', mods: ['寬頭箭袋找 物理點傷 ＋ 弓技能傷害 ＋ 攻速（配鰥寡之托傷害翻 3 倍！）', '自刷黃弓打滿 2 孔塞 鐵符文 (+20% 物理傷)'] },
        { slot: '戒指', mods: ['藍玉戒指 (冰抗打吉奧諾伯爵)', '擊殺回復魔力 (神詞綴！)'] },
      ],
    },
    2: {
      summary: 'Act 2 (ilvl 17–32) 目標：Lv 28 可花 <strong>1–2 崇高</strong>買 <strong>瘟疫之指 (全元素傷害都能疊毒！)</strong>，打賈曼拉前備好 <strong>2 顆黃玉戒指 (電抗 50–75%)</strong>！',
      regex: '"移動速度|物理傷害|投射物技能|擊殺.*魔力|雙弦|黃玉戒指"',
      slots: [
        { slot: '★ 崇高市集升級 (1–2 崇高)', mods: ['瘟疫之指 (Plaguefinger · Lv 28 · 1–2 崇高)：火／冰／電點傷全能疊毒！', '高物傷箭袋配 鰥寡之托 或換 +1~2 投射物黃弓'] },
        { slot: '戒指 / 防具', mods: ['擊殺回復魔力 (徹底解魔力！)', '黃玉戒指 ×2 (閃電抗性 50–75% 打賈曼拉！)', '續穿 狐毛鎧 ＋ 苦行之履 保持 40% 移速'] },
      ],
    },
    3: {
      summary: 'Act 3 (ilvl 33–45) 目標：換 <strong>20–25% 移速鞋</strong>、<strong>火＋電抗 60–75%</strong>，戒指或項鍊留 <strong>21+ 智慧</strong> 給壓等 <code>凋零光環</code>！',
      regex: '"移動速度|物理傷害|投射物技能|精魂|雙弦|日耀項鍊"',
      slots: [
        { slot: '弓 (Bow)', mods: ['高物理 DPS（雙弦弓基底超強）', '投射物技能 +2 等級', '攻擊速度'] },
        { slot: '項鍊 / 戒指', mods: ['投射物技能等級 ＋ 精魂 (日耀項鍊)', '補 21+ 智慧開壓等 凋零光環', '火／電抗 ＋ 擊殺回魔'] },
        { slot: '鞋子 / 防具', mods: ['20–25% 移動速度', '純閃避胸甲／頭盔 ＋ 生命 ＋ 抗性'] },
      ],
    },
    4: {
      summary: 'Act 4 (ilvl 46–55) 目標：換高階物理弓（或買便宜神弓 <strong>裂舌 Slivertongue</strong> 直接一路打到 T15！）',
      regex: '"移動速度|物理傷害|投射物技能|精魂|雙子|日耀項鍊"',
      slots: [
        { slot: '弓 (Bow)', mods: ['傳奇 裂舌 (Slivertongue) CP值第一！', '或高物理 DPS ＋ +2~3 投射物等級黃弓'] },
        { slot: '胸甲 / 頭盔 / 鞋子', mods: ['高閃避 (EV) ＋ 生命 ＋ 精魂', '25% 移動速度 ＋ 補滿 75% 三抗'] },
        { slot: '項鍊 / 箭袋', mods: ['箭袋找 +投射物等級 ＋ 弓傷 ＋ 物理點傷', '項鍊找 +投射物等級 ＋ 精魂'] },
      ],
    },
    5: {
      summary: 'Act 5+ / 異界終局 (ilvl 56–80+) 目標：<strong>75% 三抗 ＋ 混抗</strong>、高閃避吃 4 昇華 <code>永續實踐</code>（閃避轉元素減傷！），後期可轉 <strong>瘟疫之指</strong> 元素毒弓！',
      regex: '"移動速度|物理傷害|投射物技能|精魂|雙子|雙弦|日耀項鍊"',
      slots: [
        { slot: '弓 (Bow)', mods: ['頂級高物理雙子弓 / 裂舌（穿 瘟疫之指 後可改高元素總 DPS 弓！）', '投射物技能 +4~5 等級', '額外箭矢 / 攻擊速度'] },
        { slot: '手套 / 戒指', mods: ['傳奇 瘟疫之指 (全元素可疊毒) 或 蝮吻', '高物理點傷 ＋ 生命 ＋ 混抗 ＋ 擊殺回魔'] },
        { slot: '胸甲 / 鞋子 / 項鍊', mods: ['高閃避胸甲 (1,500+ EV ＋ 精魂)', '30–35% 移速鞋', '日耀項鍊 (+投射物等級 ＋ 精魂，塗油 Low Tolerance / Building Toxins)'] },
      ],
    },
  },
};
