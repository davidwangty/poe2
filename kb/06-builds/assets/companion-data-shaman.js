// Companion Data: 德魯伊・狂徒薩滿海量精魂召喚大軍 (Shaman Spirit Minion Army)
window.COMPANION_SHAMAN = {
  buildId: 'shaman',
  accent: '#2dd4bf',
  actSkills: {
    1: {
      spirit: 'Act 1 精魂配置：權杖 100 ＋ 迷霧之王 30 ＝ <strong>130 精魂</strong> → 開 <code>憤怒狂靈 (30)</code>，剩餘全招 <code>骷髏縱火者</code>（僅限 <strong>T1 輔助</strong>）',
      items: [
        { name: '骷髏縱火者 (Skeletal Arsonist)', type: 'minion', tag: '切「神秘學」頁籤刻！', sups: ['多重射擊 I [T1]', '疾速攻擊 I [T1]', '元素武裝 I [T1]'], note: '德魯伊記得把寶石介面切到「神秘學 (Occult)」才能刻骷髏！' },
        { name: '憤怒狂靈 (Raging Spirits)', type: 'spirit', tag: '元素頁籤 · 30 精魂', sups: ['疾速攻擊 I [T1]', '元素武裝 I [T1]'], note: '拿迷霧之王 30 精魂立刻開！' },
        { name: '烈焰之牆 (Flame Wall)', type: 'skill', tag: '元素頁籤 · 壓 Lv 1–3', sups: ['堡壘 I [T1]', '效率 I [T1]'], note: '圓形火牆同時增傷與觸發狂靈。' },
        { name: '骷髏戰士 (權杖內建)', type: 'minion', tag: '0 精魂免費 2 隻', sups: ['肉盾 I [T1]', '臨終恐息 [T1]'], note: '前期免費肉盾。' },
      ],
    },
    2: {
      spirit: 'Act 2 質變！第 1 昇華 <strong>Sacred Flow</strong>（每格空護符欄 <strong>+40 精魂</strong>，3 格空欄直接白賺 <strong>+120 免費精魂！</strong>）總精魂瞬間飆破 <strong>250+</strong>！',
      items: [
        { name: '骷髏縱火者 (Skeletal Arsonist)', type: 'minion', tag: '海量精魂狂招 6–8 隻！', sups: ['多重射擊 I [T1]', '疾速攻擊 I [T1]', '元素武裝 I [T1]', '集中範圍 [T1]'], note: '記得把腰帶護符欄清空吃滿 Sacred Flow +120 精魂，直接碾壓第二章！' },
        { name: '憤怒狂靈 (Raging Spirits)', type: 'spirit', tag: '元素 · 30 精魂', sups: ['煉獄軍團 I [T2]', '元素武裝 I [T1]', '疾速攻擊 I [T1]'], note: '解鎖 T2 優先把 ① 煉獄軍團 I 放第一順位！' },
        { name: '骷髏牧師 (Skeletal Cleric)', type: 'minion', tag: '神秘學 · 招 1–2 隻', sups: ['肉盾 I [T1]', '臨終恐息 [T1]'], note: '保護龐大召喚軍團。' },
        { name: '劇痛獻祭 & 易燃', type: 'skill', tag: '打王增傷組合', sups: ['獻祭串 延長持續時間 I [T1]', '易燃串 專注詛咒 [T2]'], note: '打賈曼拉爆發必備。' },
      ],
    },
    3: {
      spirit: 'Act 3 精魂配置：Sacred Flow (+120) ＋ 權杖 (140+) ＋ 劇情 60 ＝ <strong>320+ 精魂</strong>！解鎖 <strong>T3 輔助</strong>（豢養狂熱 I / 詛咒地面）',
      items: [
        { name: '骷髏縱火者 (Skeletal Arsonist)', type: 'minion', tag: '優先開 4 孔！', sups: ['多重射擊 I [T1]', '豢養狂熱 I [T3]', '疾速攻擊 I [T1]', '元素武裝 I [T1]'], note: '拿到 T3 立刻把 ② 豢養狂熱 I 放進必插前兩孔！' },
        { name: '憤怒狂靈 (Raging Spirits)', type: 'spirit', tag: '30 精魂', sups: ['豢養狂熱 I [T3]', '煉獄軍團 I [T2]', '元素武裝 I [T1]', '疾速攻擊 I [T1]'], note: '照 ①→④ 依開孔數補滿。' },
        { name: '易燃 (Flammability)', type: 'skill', tag: '降火抗', sups: ['詛咒地面 [T3]', '專注詛咒 [T2]'], note: '搭配第 2 昇華「元素適應」超硬站樁。' },
      ],
    },
    4: {
      spirit: 'Act 4 精魂配置：<strong>350–420+ 精魂</strong> → 開 <code>冷酷之宴 (30)</code> ＋ 補 1–2 隻 <code>骷髏巨獸 / 風暴法師</code> 或全灌縱火者！',
      items: [
        { name: '骷髏縱火者 (Skeletal Arsonist)', type: 'minion', tag: '主力輸出軍團', sups: ['多重射擊 I [T1]', '豢養狂熱 I [T3]', '疾速攻擊 I [T1]', '元素武裝 I [T1]'], note: '海量精魂讓你的召喚軍團人數遠超一般職業！' },
        { name: '冷酷之宴 (Grim Feast)', type: 'spirit', tag: '神秘學 · 30 精魂', sups: ['不需佔用輔助孔'], note: '常駐 200% 雙倍能量護盾！' },
        { name: '骷髏風暴法師 (感電輔助 · 1 隻)', type: 'minion', tag: '選用增傷', sups: ['火焰曝曬 [T4]（或 感電輔助）'], note: '利用薩滿超多精魂帶 1 隻輔助感電／曝曬。' },
      ],
    },
    5: {
      spirit: 'Act 5+ / 異界終局：<strong>420–550+ 海量精魂</strong> → 12–18+ 隻縱火者軍團 ＋ 薩滿昇華 <strong>Reactive Growth + Avatar of Evolution</strong>（雙倍元素適應減傷）硬到不可思議！',
      items: [
        { name: '骷髏縱火者 (Skeletal Arsonist)', type: 'minion', tag: '5–6 連畢業主力', sups: ['多重射擊 II', '豢養狂熱 II', '疾速攻擊 II', '元素武裝 II', '火焰穿透 II（或 火焰專精 [T5]）'], note: '嚴格照 ①→⑤ 順序插滿！' },
        { name: '憤怒狂靈 (Raging Spirits)', type: 'spirit', tag: '30 精魂', sups: ['豢養狂熱 II', '元素武裝 II', '疾速攻擊 II', '煉獄軍團 II/III'], note: '搭消耗軍團 (+2 上限) 追王狂咬。' },
        { name: '劇痛獻祭 & 易燃', type: 'skill', tag: '打王增傷', sups: ['獻祭：①召喚物專精 [T5] ②延長持續時間 II', '易燃：①增強詛咒 [T5] ②詛咒地面 [T3]'], note: '終局頭目降抗與增傷全滿。' },
      ],
    },
  },
  actGear: {
    1: {
      summary: 'Act 1 (ilvl 1–16) 目標：找 <strong>+1 召喚等級權杖 (`雜響權杖`)</strong>、<strong>10–15% 移速鞋</strong>、<strong>藍玉戒指</strong>（冰抗打吉奧諾伯爵）！',
      regex: '"召喚物技能|精魂|移動速度|雜響權杖|藍玉戒指"',
      slots: [
        { slot: '主手權杖 (Sceptre)', mods: ['全部召喚物技能 +1 等級', '高精魂 (100+)', '優先雜響權杖 (免費骷髏戰士)'] },
        { slot: '鞋子 / 戒指', mods: ['10–15% 移動速度', '藍玉戒指 ×1–2 (冰抗 30%+)', '最大生命 / ES'] },
      ],
    },
    2: {
      summary: 'Act 2 (ilvl 17–32) 目標：<strong>記得把腰帶護符欄全部清空</strong>吃滿第 1 昇華 <code>Sacred Flow</code> (+120 免費精魂)！備好 <strong>2 顆黃玉戒指</strong>打賈曼拉！',
      regex: '"召喚物技能|精魂|移動速度|雜響權杖|黃玉戒指|護符欄位"',
      slots: [
        { slot: '腰帶 (Belt) ★薩滿關鍵', mods: ['找「+1 / +2 護符欄位」的腰帶（越多空護符欄 ＝ 越多 +40 免費精魂！）', '生命 ＋ 閃電抗性'] },
        { slot: '權杖 / 頭盔', mods: ['權杖 +1~2 召喚等級 ＋ 高精魂', '頭盔開始翻 +1 召喚物技能等級'] },
        { slot: '鞋子 / 戒指 / 盾牌', mods: ['15–20% 移速鞋', '黃玉戒指 ×2 (閃電抗性 50–75%)', '高格擋紋章盾或 橡誓者 (+50精魂)'] },
      ],
    },
    3: {
      summary: 'Act 3 (ilvl 33–45) 目標：找 <strong>3 護符欄腰帶 (空著拿 +120 精魂！)</strong>、<strong>20–25% 移速鞋</strong>、<strong>日耀項鍊</strong>、<strong>火電抗 60–75%</strong>！',
      regex: '"召喚物技能|精魂|移動速度|雜響權杖|日耀項鍊|紫晶戒指|護符欄位"',
      slots: [
        { slot: '主手權杖 (Sceptre)', mods: ['全部召喚物技能 +2 等級', '精魂 135–170+', '盟友增傷 / 攻速 / 額外火傷'] },
        { slot: '腰帶 / 項鍊 / 頭盔', mods: ['3 格空護符欄腰帶 (白賺 +120 精魂！)', '日耀項鍊 (+精魂與 +1 召喚等級)', '+1~2 召喚等級頭盔'] },
        { slot: '鞋子 / 戒指', mods: ['20–25% 移速鞋', '火／電抗 ＋ 紫晶戒指補混抗'] },
      ],
    },
    4: {
      summary: 'Act 4 (ilvl 46–55) 目標：換 <strong>+2 頭盔</strong>、<strong>+2~3 權杖</strong>，胸甲找高 ES ＋ 精魂（或 <code>鬧鬼</code>）！',
      regex: '"召喚物技能|精魂|移動速度|雜響權杖|日耀項鍊|潛能之戒"',
      slots: [
        { slot: '權杖 / 頭盔', mods: ['權杖 +2~3 召喚等級 ＋ 150–185+ 精魂', '頭盔 +2 召喚等級 ＋ 高 ES'] },
        { slot: '胸甲 / 盾牌', mods: ['高 ES 胸甲 (+精魂) 或 鬧鬼', '高格擋紋章盾或 橡誓者 (+50精魂)'] },
        { slot: '項鍊 / 鞋子', mods: ['日耀項鍊 (+1~2 召喚等級 ＋ 精魂)', '25% 移動速度 ＋ 補齊 75% 三抗'] },
      ],
    },
    5: {
      summary: 'Act 5+ / 異界終局 (ilvl 56–80+) 目標：<strong>420–550+ 海量精魂</strong>、<strong>75% 三抗＋混抗</strong>、薩滿雙倍元素適應減傷站樁刷穿 T15+！',
      regex: '"召喚物技能|精魂|移動速度|雜響權杖|徵兆權杖|日耀項鍊|潛能之戒"',
      slots: [
        { slot: '主手權杖 (Sceptre)', mods: ['全部召喚物技能 +3~5 等級', '高精魂 170–220+', '盟友增傷 / 攻速 / 額外火傷'] },
        { slot: '頭盔 / 項鍊 / 腰帶', mods: ['+2 召喚等級高 ES 頭盔', '日耀項鍊 (+2~3 召喚等級 ＋ 精魂，塗油 Self Sacrificing)', '3 空護符欄腰帶 (常駐 +120 精魂！)'] },
        { slot: '胸甲 / 鞋子 / 戒指', mods: ['高 ES/護甲胸甲 或 鬧鬼', '30–35% 移速鞋 或 烏勒爾之骨', '75% 三抗 ＋ 30%+ 混抗 ＋ 潛能之戒'] },
      ],
    },
  },
};
