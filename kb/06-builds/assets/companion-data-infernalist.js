// Companion Data: 女巫・獄火師召喚軍團 (Infernalist Minion Army)
window.COMPANION_INFERNALIST = {
  buildId: 'infernalist',
  accent: '#fb923c',
  actSkills: {
    1: {
      spirit: 'Act 1 精魂配置：權杖 100 ＋ 迷霧之王 30 ＝ <strong>130 精魂</strong> → 開 <code>憤怒狂靈 (30)</code>，剩餘 100 全招 <code>骷髏縱火者</code>（僅限 <strong>T1 輔助</strong>）',
      items: [
        { name: '骷髏縱火者 (Skeletal Arsonist)', type: 'minion', tag: '神秘學 · 剩餘精魂全招', sups: ['多重射擊 I [T1]', '疾速攻擊 I [T1]', '元素武裝 I [T1]（或 集中範圍）'], note: 'Lv 3 技能寶石立刻刻！基礎 2 孔先插 ①②，打到低階工匠石開 3 孔再補 ③。' },
        { name: '憤怒狂靈 (Raging Spirits)', type: 'spirit', tag: '元素 · 常駐 30 精魂', sups: ['疾速攻擊 I [T1]', '元素武裝 I [T1]'], note: '打完迷霧之王拿 30 精魂立刻切「元素」頁籤刻並開啟！放火牆自動觸發。' },
        { name: '烈焰之牆 (Flame Wall)', type: 'skill', tag: '元素 · 壓 Lv 1–3 省魔', sups: ['堡壘 I [T1]', '效率 I [T1]（或 秘能爆發）'], note: '① 堡壘 I 變圓形火牆最重要；第 2 孔怕缺魔插效率 I，想擴大範圍插秘能爆發。' },
        { name: '骷髏戰士 (權杖內建)', type: 'minion', tag: '0 精魂免費 2 隻', sups: ['肉盾 I [T1]', '臨終恐息 [T1]'], note: '前期免費肉盾幫扛傷，不需要刻寶石。' },
      ],
    },
    2: {
      spirit: 'Act 2 精魂配置：權杖 100–140 ＋ 劇情 30 ＝ <strong>130–170+ 精魂</strong> → <code>憤怒狂靈 (30)</code> ＋ <code>骷髏牧師 (1隻)</code> ＋ 剩餘全招縱火者（解鎖 <strong>T2 輔助</strong>）',
      items: [
        { name: '骷髏縱火者 (Skeletal Arsonist)', type: 'minion', tag: '神秘學 · 主力輸出', sups: ['多重射擊 I [T1]', '疾速攻擊 I [T1]', '元素武裝 I [T1]', '集中範圍 [T1]'], note: '依開孔數由 ①→④ 照順序插；等 Act 3 拿到 T3 再把 豢養狂熱 I 換進前兩順位。' },
        { name: '召喚獄炎獵犬 (第 1 昇華)', type: 'minion', tag: '0 精魂免費坦克', sups: ['肉盾 I [T1]', '元素軍隊 [T1]', '煉獄軍團 I [T2]'], note: '先保牠不死（①②），開第 3 孔再補 ③ 煉獄軍團 I 燒怪！' },
        { name: '憤怒狂靈 (Raging Spirits)', type: 'spirit', tag: '元素 · 常駐 30 精魂', sups: ['煉獄軍團 I [T2]', '元素武裝 I [T1]', '疾速攻擊 I [T1]'], note: '拿到 T2 輔助優先把 ① 煉獄軍團 I 放第一順位，貼臉灼燒傷害大增！' },
        { name: '骷髏牧師 (Skeletal Cleric)', type: 'minion', tag: '神秘學 · 僅招 1 隻', sups: ['肉盾 I [T1]', '臨終恐息 [T1]'], note: '牧師自己活著才能救隊友，先插 ① 肉盾 I。' },
        { name: '劇痛獻祭 (Pain Offering)', type: 'skill', tag: '神秘學 · 打王爆發', sups: ['延長持續時間 I [T1]', '增幅光環 I [T1]'], note: '打王時對免費骷髏戰士施放，全場召喚物大幅增傷提速。' },
        { name: '易燃 (Flammability)', type: 'skill', tag: '元素 · 降火抗詛咒', sups: ['專注詛咒 [T2]', '延長持續時間 I [T1]'], note: 'Lv 7 刻出，① 專注詛咒讓詛咒更快生效。' },
      ],
    },
    3: {
      spirit: 'Act 3 精魂配置：權杖 120–160 ＋ 劇情 60（沼澤女巫+30）＝ <strong>180–220+ 精魂</strong> → 解鎖 <strong>T3 輔助</strong>（豢養狂熱 I / 詛咒地面）',
      items: [
        { name: '骷髏縱火者 (Skeletal Arsonist)', type: 'minion', tag: '優先開 3–4 孔！', sups: ['多重射擊 I [T1]', '豢養狂熱 I [T3]', '疾速攻擊 I [T1]', '元素武裝 I [T1]'], note: '拿到 T3 立刻把 ② 豢養狂熱 I (+30%更多傷) 升上必插順位！有工匠石優先開牠的孔。' },
        { name: '召喚獄炎獵犬 (第 1 昇華)', type: 'minion', tag: '0 精魂前排坦', sups: ['肉盾 I [T1]', '元素軍隊 [T1]', '煉獄軍團 I [T2]'], note: '穩定吸怪＋點燃，等 Act 4 拿 T4 再把火焰曝曬換到第 1 順位。' },
        { name: '憤怒狂靈 (Raging Spirits)', type: 'spirit', tag: '元素 · 常駐 30 精魂', sups: ['豢養狂熱 I [T3]', '煉獄軍團 I [T2]', '元素武裝 I [T1]', '疾速攻擊 I [T1]'], note: '照 ①→④ 開孔順序補上。' },
        { name: '惡魔瑪格思 (第 2 昇華)', type: 'minion', tag: '0 精魂 · 自動施法', sups: ['串入 易燃 / 烈焰之牆', '延長持續時間 I [T1]'], note: '過混沌試煉拿到第 2 昇華後，把想偷懶的法術塞給牠自動循環放！' },
        { name: '易燃 (Flammability)', type: 'skill', tag: '元素 · 降火抗', sups: ['詛咒地面 [T3]', '專注詛咒 [T2]'], note: '① 詛咒地面最優先，怪物踩進去自動持續降火抗。' },
      ],
    },
    4: {
      spirit: 'Act 4 精魂配置：<strong>220–280+ 精魂</strong> → 開啟第二光環 <code>冷酷之宴 (30)</code> 維持 200% 護盾！（解鎖 <strong>T4 輔助</strong>：火焰曝曬）',
      items: [
        { name: '骷髏縱火者 (Skeletal Arsonist)', type: 'minion', tag: '主力輸出', sups: ['多重射擊 I [T1]', '豢養狂熱 I [T3]', '疾速攻擊 I [T1]', '元素武裝 I [T1]'], note: '持續拉高寶石等級（同時加傷害、血量且降低精魂保留！）。' },
        { name: '召喚獄炎獵犬 (Summon Infernal Hound)', type: 'minion', tag: '0 精魂 · 降抗核心', sups: ['火焰曝曬 [T4]', '肉盾 I [T1]', '元素軍隊 [T1]', '臨終恐息 [T1]'], note: '拿到 T4 輔助立刻把 ① 火焰曝曬 放第一順位，咬怪自動幫全隊降火抗！' },
        { name: '冷酷之宴 (Grim Feast)', type: 'spirit', tag: '神秘學 · 常駐 30 精魂', sups: ['不需佔用輔助孔'], note: '走路撿藍球讓能量護盾常駐 200% 溢滿，生存率質變！' },
        { name: '憤怒狂靈 / 骷髏牧師 / 劇痛獻祭 / 易燃', type: 'skill', tag: '維持 Act 3 順位', sups: ['照 ①→④ 依開孔數插滿'], note: '準備進入 Act 5 換裝與 T5 畢業輔助。' },
      ],
    },
    5: {
      spirit: 'Act 5+ / 異界終局：<strong>280–400+ 精魂</strong>（劇情 100 ＋ 權杖 150+ ＋ 橡誓者 50）→ 招 8–14+ 隻縱火者 ＋ <strong>3 隻免費地獄犬</strong>（全 <strong>T5 / II 階畢業輔助</strong>）',
      items: [
        { name: '骷髏縱火者 (Skeletal Arsonist)', type: 'minion', tag: '優先砸完美/高階工匠石', sups: ['多重射擊 II', '豢養狂熱 II', '疾速攻擊 II', '元素武裝 II', '火焰穿透 II（或 火焰專精 [T5]）'], note: '嚴格照 ①→⑤ 順序插：4 連插 ①–③、5 連補 ④、6 連補 ⑤！' },
        { name: '憤怒狂靈 (Raging Spirits)', type: 'spirit', tag: '常駐 30 精魂', sups: ['豢養狂熱 II', '元素武裝 II', '疾速攻擊 II', '煉獄軍團 II/III'], note: '配合消耗軍團 (+2 上限) 爆發極高。' },
        { name: '召喚獄炎獵犬 (3 隻免費)', type: 'minion', tag: '0 精魂前排防線', sups: ['火焰曝曬 [T4]', '肉盾 II', '元素軍隊', '臨終恐息'], note: '第 3 昇華忠誠獸群直接給你 3 隻超硬前排＋全域降火抗。' },
        { name: '劇痛獻祭 (Pain Offering)', type: 'skill', tag: '打王增傷', sups: ['召喚物專精 [T5]', '延長持續時間 II', '增幅光環 II'], note: '① 召喚物專精直接 +1 技能等級，打王增傷最優先！' },
        { name: '易燃 (Flammability)', type: 'skill', tag: '降火抗詛咒', sups: ['增強詛咒 [T5]', '詛咒地面 [T3]', '延長持續時間 II'], note: '① 增強詛咒大幅拉高降抗幅度（可交給惡魔瑪格思自動放）。' },
        { name: '骷髏牧師 (1 隻) & 冷酷之宴 (30 精魂)', type: 'spirit', tag: '雙倍護盾＋秒復活', sups: ['肉盾 II', '臨終恐息', '元素軍隊'], note: '牧師照 ①→③ 順序保命；冷酷之宴不需插輔助。' },
      ],
    },
  },
  actGear: {
    1: {
      summary: 'Act 1 (ilvl 1–16) 目標：先找 <strong>10–15% 移速鞋</strong>、<strong>+1 召喚等級權杖</strong>、<strong>冰冷抗性 30–50%+</strong>（打尾王吉奧諾伯爵用）！',
      regex: '"召喚物技能|精魂|移動速度|雜響權杖|藍玉戒指"',
      slots: [
        { slot: '主手權杖 (Sceptre)', mods: ['全部召喚物技能 +1 等級', '高基礎精魂 (100+ / +10–25% 精魂)', '優先雜響權杖 (免費骷髏戰士)'] },
        { slot: '鞋子 (Boots)', mods: ['10–15% 移動速度 (必買！)', '最大生命 / 能量護盾', '冰冷抗性'] },
        { slot: '戒指 (Rings)', mods: ['藍玉戒指 ×1–2 (冰抗 15–25%)', '最大生命'] },
        { slot: '頭盔 / 胸甲 / 盾牌', mods: ['能量護盾 (ES)', '最大生命', '冰冷抗性（插冰川符文）；有洞裝拆解換工匠石碎片'] },
      ],
    },
    2: {
      summary: 'Act 2 (ilvl 17–32) 目標：打尾王賈曼拉前把<strong>閃電抗性撐到 50–75%</strong>，並開始翻 <strong>+1 召喚等級頭盔</strong> 與 <strong>+1~2 權杖</strong>！',
      regex: '"召喚物技能|精魂|移動速度|雜響權杖|黃玉戒指"',
      slots: [
        { slot: '主手權杖 (Sceptre)', mods: ['全部召喚物技能 +1~2 等級', '精魂 115–145+', '存在範圍內盟友增傷 / 攻速（雜響權杖／徵兆權杖）'] },
        { slot: '頭盔 (Helmet)', mods: ['全部召喚物技能 +1 等級 (Act 2 起可洗出！)', '能量護盾', '閃電 / 火焰抗性'] },
        { slot: '鞋子 (Boots)', mods: ['15–20% 移動速度', '閃電抗性', '最大生命 / ES'] },
        { slot: '戒指 (Rings)', mods: ['黃玉戒指 ×2 (閃電抗性 20–30%，打賈曼拉神裝！)', '最大生命 / 屬性'] },
        { slot: '副手盾牌 / 胸甲', mods: ['高格擋紋章盾（或收傳奇 橡誓者 +50精魂）', '高 ES 胸甲（或 晨曦之擁 +100精魂）；防具優先插風暴符文'] },
      ],
    },
    3: {
      summary: 'Act 3 (ilvl 33–45) 目標：<strong>火＋電抗拉到 60–75%</strong>、換 <strong>20–25% 移速鞋</strong>（躲多里亞尼雷射），開始找 <strong>日耀項鍊 (+精魂)</strong>！',
      regex: '"召喚物技能|精魂|移動速度|雜響權杖|日耀項鍊|紫晶戒指"',
      slots: [
        { slot: '主手權杖 (Sceptre)', mods: ['全部召喚物技能 +2 等級', '精魂 135–170+', '盟友額外火焰傷害 / 增傷 / 攻速（雜響／徵兆／神殿權杖）'] },
        { slot: '頭盔 (Helmet)', mods: ['全部召喚物技能 +1~2 等級', '高能量護盾', '火 / 電抗性'] },
        { slot: '項鍊 (Amulet)', mods: ['日耀項鍊基底 (+10–15 精魂)', '全部召喚物技能 +1 等級', '+20–35 精魂 / 生命 / 抗性'] },
        { slot: '鞋子 (Boots)', mods: ['20–25% 移動速度 (躲雷射必備！)', '火 / 電抗性', '能量護盾 / 生命'] },
        { slot: '戒指 / 手套 / 盾牌', mods: ['火 / 電抗各 25–35%+、紫晶戒指補混抗', '高格擋紋章盾或 橡誓者'] },
      ],
    },
    4: {
      summary: 'Act 4 (ilvl 46–55) 目標：開 <code>冷酷之宴</code> 撐高能量護盾，找 <strong>+2 頭盔</strong>、<strong>+2~3 權杖</strong>、<strong>胸甲／項鍊精魂</strong>！',
      regex: '"召喚物技能|精魂|移動速度|雜響權杖|日耀項鍊|潛能之戒"',
      slots: [
        { slot: '主手權杖 (Sceptre)', mods: ['全部召喚物技能 +2~3 等級', '精魂 150–185+', '盟友增傷 / 攻速 / 額外火傷'] },
        { slot: '頭盔 (Helmet)', mods: ['全部召喚物技能 +2 等級', '高能量護盾 (150–250+)', '元素抗性'] },
        { slot: '胸甲 (Body Armour)', mods: ['高能量護盾 (250–450+)', '+30–45 精魂', '或改穿 鬧鬼 (Ghostwrithe) 搭冷酷之宴撐巨量雙倍護盾'] },
        { slot: '項鍊 (Amulet)', mods: ['全部召喚物技能 +1~2 等級', '+25–45 精魂（日耀項鍊）', '抗性 / 力量或敏捷補需求'] },
        { slot: '鞋子 / 戒指 / 手套', mods: ['25% 移動速度', '開始拉齊 75% 三抗 ＋ 混沌抗性 (0%+)'] },
      ],
    },
    5: {
      summary: 'Act 5+ / 異界終局 (ilvl 56–80+) 目標：<strong>75% 火冰電滿抗 ＋ 混抗 30%+</strong>、<strong>總精魂 280–400+</strong>、衝頂級 +召喚物等級！',
      regex: '"召喚物技能|精魂|移動速度|雜響權杖|徵兆權杖|日耀項鍊|潛能之戒"',
      slots: [
        { slot: '主手權杖 (Sceptre)', mods: ['全部召喚物技能 +3~5 等級 (ilvl 80+ 可洗 +5！)', '高精魂 170–220+', '存在範圍內盟友增傷 / 攻速 / 額外火傷'] },
        { slot: '頭盔 (Helmet)', mods: ['全部召喚物技能 +2 等級', '高能量護盾 (250–400+)', '元素 / 混沌抗性'] },
        { slot: '項鍊 (Amulet)', mods: ['全部召喚物技能 +2~3 等級', '+40–60 精魂 (日耀項鍊)', '項鍊塗油 Self Sacrificing (+40% 召喚保留效用)'] },
        { slot: '胸甲 / 盾牌', mods: ['高 ES 胸甲 (500–800+ ＋ 精魂，或 鬧鬼)', '高格擋 ES 紋章盾（或 橡誓者）'] },
        { slot: '鞋子 / 戒指', mods: ['30–35% 移速鞋（或 烏勒爾之骨 省大量骷髏精魂）', '75% 三抗 ＋ 30–75% 混抗 ＋ 潛能之戒 (多 1 技能孔！)'] },
      ],
    },
  },
};
