// Companion Data: 德魯伊・狂徒薩滿海量精魂召喚大軍 (Shaman Spirit Minion Army)
window.COMPANION_SHAMAN = {
  buildId: 'shaman',
  accent: '#2dd4bf',
  actSkills: {
    1: {
      spirit: 'Act 1 精魂配置：權杖 100 ＋ 迷霧之王 30 ＝ <strong>130 精魂</strong> → 開 <code>憤怒狂靈 (30 · 全程保留!)</code>，剩餘全招 <code>骷髏縱火者</code>（僅限 <strong>T1 輔助</strong>）',
      items: [
        { name: '骷髏縱火者 (Skeletal Arsonist) / 狙擊手', type: 'minion', tag: '神秘學 · Lv 6（Lv 1 先用狙擊手）', sups: ['多重射擊 I [T1]', '疾速攻擊 I [T1]', '元素武裝 I [T1]'], note: '切「神秘學」頁籤刻；Lv 6 轉縱火者，剩餘精魂全招。' },
        { name: '憤怒狂靈 (Raging Spirits)', type: 'spirit', tag: '元素 · Lv 10 · 30 精魂 · 全程保留', sups: ['疾速攻擊 I [T1]', '元素武裝 I [T1]'], note: '拿迷霧之王 30 精魂立刻開，一路用到終局絕不拿掉。' },
        { name: '火山 (Volcano)', type: 'skill', tag: '德魯伊原生 · 觸發狂靈＋鼓舞領導', sups: ['效率 I [T1]'], note: '壓 Lv 1–5 親手連點（勿變身）秒招 10 隻狂靈＋觸發鼓舞領導 (+30% 召傷)。' },
        { name: '寒霜爆 (Frost Bomb)', type: 'skill', tag: '元素 · Lv 1 · 全元素曝曬', sups: ['增幅光環 I [T1]'], note: '上 20–50% 全元素曝曬（隨等級升級）。' },
        { name: '屍術矢 (Unearth)', type: 'minion', tag: '神秘學 · 暫時骨蠍海', sups: ['疾速攻擊 I [T1]'], note: '怪倒地放屍術矢叫暫時骨蠍往前壓制。' },
        { name: '骷髏戰士 (權杖內建)', type: 'minion', tag: '0 精魂免費 2 隻前排肉盾', sups: ['肉盾 I [T1]', '臨終恐息 [T1]'], note: '雜響權杖免費附帶，坦怪兼當祭品。' },
      ],
    },
    2: {
      spirit: 'Act 2 質變！解「泰坦之谷・遠古誓言」拿 +1 護符欄 ＋ 第 1 昇華 <strong>Sacred Flow</strong>（拔光護符 <strong>+120~160 精魂</strong>）→ 開 <code>憤怒狂靈 (30)</code> ＋ <code>恢復期 (30)</code>',
      items: [
        { name: '骷髏縱火者 (Skeletal Arsonist)', type: 'minion', tag: '海量精魂狂招 5–7 隻', sups: ['多重射擊 I [T1]', '元素武裝 II [T2]', '疾速攻擊 I [T1]', '集中範圍 [T1]'], note: '清空腰帶護符吃滿 Sacred Flow，T2 直接換上元素武裝 II。' },
        { name: '憤怒狂靈 (Raging Spirits)', type: 'spirit', tag: '元素 · 30 精魂 · 全程不拿掉', sups: ['煉獄軍團 I [T2]', '元素武裝 II [T2]', '疾速攻擊 I [T1]'], note: '配火山持續觸發。' },
        { name: '恢復期 (Convalescence)', type: 'spirit', tag: '神秘學 · 30 精魂 · 強制 ES 充能', sups: ['不需佔用輔助孔（雙武器組皆勾）'], note: '護盾被打穿一鍵強制不斷充能。' },
        { name: '火山 (Volcano)', type: 'skill', tag: '觸發狂靈＋鼓舞領導', sups: ['效率 I [T1]'], note: '壓等連點（勿變身）秒招狂靈並維持鼓舞領導。' },
        { name: '劇痛獻祭 (Pain Offering)', type: 'skill', tag: '神秘學 · Lv 14 · 打王爆發', sups: ['延長持續時間 I [T1]', '增幅光環 I [T1]'], note: '插免費骷髏戰士讓全軍大幅增傷。' },
        { name: '元素要害 (Elemental Weakness)', type: 'skill', tag: '元素 · Lv 22 · 全元素降抗', sups: ['專注詛咒 [T2]'], note: '1.0 全元素降抗詛咒。' },
        { name: '寒霜爆 (Frost Bomb)', type: 'skill', tag: '元素 · 全元素曝曬', sups: ['強力曝曬 [T2]'], note: 'T2 解鎖後補強力曝曬。' },
        { name: '屍術矢 (Unearth) & 骷髏戰士', type: 'minion', tag: '骨蠍海＋免費祭品', sups: ['肉盾 I [T1]', '臨終恐息 [T1]'], note: '戰士供劇痛獻祭使用，屍術矢補前排。' },
      ],
    },
    3: {
      spirit: 'Act 3 精魂配置：Sacred Flow ＋ 權杖 ＋ 劇情 60 ＝ <strong>320+ 精魂</strong>！<code>憤怒狂靈 (30)</code> + <code>恢復期 (30)</code> + <code>緊急時刻 (Lv 26 · 30)</code>（解鎖 <strong>T3：豢養狂熱 I / 召集</strong>）',
      items: [
        { name: '骷髏縱火者 (或 Act 3 尾轉瓦爾衛士幽魂)', type: 'minion', tag: '優先開 4 孔', sups: ['多重射擊 I [T1]', '豢養狂熱 I [T3]', '召集 [T3]', '元素武裝 II [T2]'], note: 'T3 必插豢養狂熱 I ＋ 召集（+7% 更多傷/種）。' },
        { name: '憤怒狂靈 (Raging Spirits)', type: 'spirit', tag: '元素 · 30 精魂 · 全程不拿掉', sups: ['豢養狂熱 I [T3]', '煉獄軍團 I [T2]', '元素武裝 II [T2]', '疾速攻擊 I [T1]'], note: '搭配火山穩定出滿狂靈。' },
        { name: '恢復期 (Convalescence)', type: 'spirit', tag: '神秘學 · 常駐 30 精魂', sups: ['不需佔用輔助孔'], note: '一鍵強制 ES 充能保命。' },
        { name: '緊急時刻 (Time of Need)', type: 'spirit', tag: 'Lv 26 · 30 精魂 · 定時回血解異常', sups: ['延長持續時間 I [T1]'], note: '38 力 / 17 智；定時回血＋自動解流血／異常，彌補拔光護符的缺口。' },
        { name: '火山 (Volcano)', type: 'skill', tag: '觸發狂靈＋鼓舞領導', sups: ['效率 I [T1]'], note: '連點壓等火山自動生狂靈。' },
        { name: '劇痛獻祭 (Pain Offering)', type: 'skill', tag: '神秘學 · 打王增傷', sups: ['延長持續時間 I [T1]', '增幅光環 II [T3]'], note: '打王插免費骷髏戰士。' },
        { name: '元素要害 (Elemental Weakness)', type: 'skill', tag: '元素 · 降全元素抗性', sups: ['詛咒地面 [T3]', '專注詛咒 [T2]'], note: '打王與菁英降抗。' },
        { name: '寒霜爆 (Frost Bomb)', type: 'skill', tag: '元素 · 全元素曝曬', sups: ['強力曝曬 [T2]'], note: '等 Act 4 拿到第 2 昇華「季節循環」自動曝曬後可拔掉省按鍵。' },
        { name: '屍術矢 & 骷髏戰士', type: 'minion', tag: '骨蠍海＋免費祭品', sups: ['肉盾 I [T1]', '臨終恐息 [T1]'], note: '湊召集種數＋提供獻祭目標。' },
      ],
    },
    4: {
      spirit: 'Act 4 精魂配置：<strong>380–450+ 精魂</strong> → <code>瀆神 (60)</code> + <code>憤怒狂靈 (30)</code> + <code>恢復期 (30)</code> + <code>緊急時刻 (30)</code>，加入 <code>風暴法師 (Lv 41)</code>（Lv 52 解鎖 <code>骷髏牧師</code>）',
      items: [
        { name: '骷髏縱火者 (或瓦爾衛士幽魂)', type: 'minion', tag: '主力輸出軍團', sups: ['多重射擊 I [T1]', '豢養狂熱 II [T4]', '召集 [T3]', '元素武裝 II [T2]'], note: '海量精魂讓召喚軍團人數遠超一般職業。' },
        { name: '骷髏風暴法師 (Skeletal Storm Mage)', type: 'minion', tag: '神秘學 · Lv 41 · 2 隻感電', sups: ['閃電同調 [T1]', '出價 I [T2]', '疾速施法 I [T1]'], note: 'Lv 41 解鎖，自動幫全隊上感電增傷。' },
        { name: '骷髏牧師 (Skeletal Cleric)', type: 'minion', tag: '神秘學 · Lv 52 解鎖 · 1–2 隻', sups: ['肉盾 I [T1]', '臨終恐息 [T1]'], note: 'Lv 52（技能寶石 Lv 13 · 92 智）解鎖後先減 1 隻縱火者騰出 21 精魂再按 + 招。' },
        { name: '憤怒狂靈 (Raging Spirits)', type: 'spirit', tag: '元素 · 30 精魂', sups: ['豢養狂熱 II [T4]', '煉獄軍團 I [T2]', '元素武裝 II [T2]', '疾速攻擊 I [T1]'], note: '配火山持續召喚。' },
        { name: '瀆神 (Blasphemy)', type: 'spirit', tag: '神秘學 · 60 精魂 · 自動降抗光環', sups: ['元素要害', '增幅光環 II [T3]'], note: '搭配第 2 昇華季節循環自動曝曬，走路自動降抗。' },
        { name: '恢復期 (Convalescence)', type: 'spirit', tag: '神秘學 · 30 精魂', sups: ['不需佔用輔助孔'], note: '強制 ES 充能保命。' },
        { name: '緊急時刻 (Time of Need)', type: 'spirit', tag: '30 精魂 · 定時回血解異常', sups: ['延長持續時間 I [T1]'], note: '常駐解流血與異常。' },
        { name: '火山 (Volcano)', type: 'skill', tag: '觸發狂靈＋鼓舞領導', sups: ['效率 I [T1]'], note: '壓等連點觸發狂靈。' },
        { name: '劇痛獻祭 & 骷髏戰士', type: 'skill', tag: '打王增傷＋免費祭品', sups: ['延長持續時間 I [T1]', '肉盾 I [T1]'], note: '打王插戰士爆發。' },
      ],
    },
    5: {
      spirit: 'Act 5+ / 異界終局：<strong>450–600+ 海量精魂</strong> → 縱火者/幽魂大軍 ＋ <code>風暴法師</code> ＋ <code>牧師</code> ＋ 選配 <code>召喚惡狼 (60 · 忠誠分傷 10%)</code> ＋ 4 大常駐精魂光環',
      items: [
        { name: '骷髏縱火者 (或瓦爾衛士幽魂)', type: 'minion', tag: '5–6 連畢業主力', sups: ['多重射擊 II', '豢養狂熱 II [T4]', '召集 [T3]', '元素武裝 II [T2]', '火焰穿透 II（或 火焰專精 [T5]）'], note: '依 ①→⑤ 順序插滿。' },
        { name: '憤怒狂靈 (Raging Spirits)', type: 'spirit', tag: '元素 · 30 精魂', sups: ['豢養狂熱 II [T4]', '元素武裝 II [T2]', '疾速攻擊 II', '煉獄軍團 II/III'], note: '搭消耗軍團 (+2 上限) 12 隻狂靈。' },
        { name: '骷髏風暴法師 (2 隻)', type: 'minion', tag: '神秘學 · 感電增傷', sups: ['閃電同調 [T1]', '出價 I [T2]', '疾速施法 II'], note: '自動維持高額感電。' },
        { name: '骷髏牧師 (1–2 隻)', type: 'minion', tag: '神秘學 · 補血復活', sups: ['肉盾 II', '臨終恐息 [T1]', '元素軍隊'], note: '維持軍團血量與拉復活。' },
        { name: '召喚惡狼 (Wolf Pack)', type: 'minion', tag: '選配 60 精魂 · 減傷副坦', sups: ['忠誠 [T2]', '肉盾 II', '元素軍隊'], note: '串忠誠幫本體分擔 10% 擊中傷。' },
        { name: '瀆神 (Blasphemy)', type: 'spirit', tag: '神秘學 · 60–120 精魂 · 自動詛咒', sups: ['元素要害', '增強詛咒 [T5]', '增幅光環 II'], note: '精魂夠可再串時空鎖鏈變雙自動詛咒光環。' },
        { name: '恢復期 (30) & 緊急時刻 (30)', type: 'spirit', tag: '雙防禦精魂', sups: ['延長持續時間 II'], note: '強制 ES 充能＋定時回血解異常。' },
        { name: '劇痛獻祭 (Pain Offering)', type: 'skill', tag: '神秘學 · 打王增傷', sups: ['召喚物專精 [T5]', '延長持續時間 II', '增幅光環 II'], note: '打王插免費骷髏戰士。' },
        { name: '火山 & 骷髏戰士', type: 'skill', tag: '觸發狂靈＋免費祭品', sups: ['效率 I [T1]', '肉盾 II'], note: '壓等火山維持狂靈與鼓舞領導。' },
      ],
    },
    6: {
      "spirit": "Endgame 完全體（PoB2 實測：≤5D <strong>28.5k</strong> / 100D <strong>56.0k</strong> / 極限 <strong>137.5k</strong> DPS · 精魂 432→616→673）— 全部確定串法：",
      "items": [
        {
          "name": "骷髏縱火者 (Skeletal Arsonist)",
          "type": "minion",
          "tag": "主動 · 10 / 14 / 18 隻主力",
          "sups": [
            "多重射擊 II",
            "疾速攻擊 II",
            "豢養狂熱 II",
            "元素武裝 II",
            "達拉的渴望"
          ],
          "note": "100D+ 第 5 孔固定換達拉的渴望；極限配 +3 信仰棱鏡達 Lv 35 × 18 隻。"
        },
        {
          "name": "骷髏戰士 (雜響權杖自帶)",
          "type": "minion",
          "tag": "0 精魂 · 2 隻免費祭品",
          "sups": [
            "肉盾 II",
            "臨終恐息",
            "元素軍隊"
          ],
          "note": "免費前排卡位＋劇痛獻祭固定祭品。"
        },
        {
          "name": "骷髏風暴法師 (固定 2 隻)",
          "type": "minion",
          "tag": "自動感電增傷",
          "sups": [
            "閃電同調",
            "連鎖 III",
            "疾速施法 II",
            "元素武裝 II"
          ],
          "note": "穩定常駐高額感電。"
        },
        {
          "name": "骷髏牧師 (固定 1 隻)",
          "type": "minion",
          "tag": "補血＋快速復活",
          "sups": [
            "臨終恐息",
            "肉盾 II",
            "元素軍隊"
          ],
          "note": "維持軍團血線。"
        },
        {
          "name": "憤怒狂靈 (Raging Spirits)",
          "type": "spirit",
          "tag": "常駐 30 精魂",
          "sups": [
            "豢養狂熱 II",
            "疾速攻擊 II",
            "元素武裝 II",
            "煉獄軍團 II"
          ],
          "note": "由壓 Lv 3 烈焰之牆（堡壘 II + 秘能爆發 + 延長持續時間 II）觸發。"
        },
        {
          "name": "瀆神 (Blasphemy · 固定 60 精魂)",
          "type": "spirit",
          "tag": "自動降抗光環",
          "sups": [
            "元素要害",
            "增幅光環 II",
            "增強詛咒"
          ],
          "note": "固定單詛咒省 60 精魂多招 2 隻縱火者。"
        },
        {
          "name": "緊急時刻 ＋ 冷酷之宴 ＋ 恢復期",
          "type": "spirit",
          "tag": "解異常＋復活＋救盾 (90 精魂)",
          "sups": [
            "緊急時刻 (30)：冷卻時間恢復 I（抵銷空護符欄）",
            "不需佔用輔助孔",
            "恢復期 (30)：冷卻時間恢復 I"
          ],
          "note": "空護符欄必開緊急時刻解異常，配破冰者天賦防凍。"
        }
      ]
    },

  },
  actGear: {
    1: {
      summary: 'Act 1 (ilvl 1–16) 目標：打到第 1–2 顆崇高直接去市集買 <strong>晨曦之擁 (+100 精魂 · 1崇高)</strong> ＋ <strong>苦行之履 (20% 移速免緩 · 1崇高)</strong>！商店找 <code>雜響權杖</code> 與 <code>藍玉戒指</code>。',
      regex: '"召喚物技能|精魂|移動速度|雜響權杖|藍玉戒指"',
      slots: [
        { slot: '★ 崇高市集優先買 (1–2 崇高)', mods: ['晨曦之擁 (Enfolding Dawn · 1 崇高)：Lv1 直接 +100 精魂＋全抗！', '苦行之履 (Wanderlust · 1 崇高)：Lv1 拿 20% 移速＋免緩速！'] },
        { slot: '主手權杖 / 戒指', mods: ['全部召喚物技能 +1 等級 ＋ 雜響權杖 (免費骷髏戰士)', '藍玉戒指 ×1–2 (冰抗 30%+ 打吉奧諾伯爵)'] },
      ],
    },
    2: {
      summary: 'Act 2 (ilvl 17–32) 目標：清空護符吃滿 <code>Sacred Flow</code>！花 <strong>1–2 崇高</strong>買 <strong>+2 召喚權杖／頭盔</strong>（預算夠 4–5 崇高可雙持 <strong>壕溝之音</strong>＋權杖），備 2 顆黃玉戒打賈曼拉！',
      regex: '"召喚物技能|精魂|移動速度|雜響權杖|黃玉戒指|護符欄位"',
      slots: [
        { slot: '★ 崇高市集優先買 (2–5 崇高)', mods: ['+2 全部召喚物技能等級權杖 (1–2 崇高)', '+1~2 召喚等級頭盔 (1–2 崇高)', '選配：壕溝之音 (Trenchtimbre · 4–5 崇高) 主手單手錘再 +1~2 等級！'] },
        { slot: '腰帶 / 戒指 / 盾牌', mods: ['找多護符欄位腰帶並清空 (每格 +40 精魂！)', '黃玉戒指 ×2 (閃電抗性 50–75%)', '高格擋紋章盾或 1 崇高 橡誓者 (高格擋＋混抗＋回血)'] },
      ],
    },
    3: {
      summary: 'Act 3 (ilvl 33–45) 目標：Lv 44 一到花 <strong>2–4 崇高</strong>必買 <strong>寶石之源 (Bijouborne · 4空護符欄 = +160 精魂！)</strong>，補齊火電抗 60–75% 與日耀項鍊！',
      regex: '"召喚物技能|精魂|移動速度|雜響權杖|日耀項鍊|紫晶戒指|護符欄位"',
      slots: [
        { slot: '★ 崇高市集必買神腰 (2–4 崇高)', mods: ['寶石之源 (Bijouborne · Lv 44)：必挑「基底 2 護符欄」版本 → 總計 4 空欄直接白賺 +160 精魂！'] },
        { slot: '主手權杖 / 項鍊 / 頭盔', mods: ['全部召喚物技能 +2 等級 ＋ 精魂 135–170+', '日耀項鍊 (+精魂與 +1 召喚等級)', '+1~2 召喚等級頭盔'] },
        { slot: '鞋子 / 戒指', mods: ['續穿 苦行之履 或換 20–25% 移速鞋', '火／電抗 ＋ 紫晶戒指補混抗'] },
      ],
    },
    4: {
      summary: 'Act 4 (ilvl 46–55) 目標：精魂已破 400+，若覺得開始痛花 <strong>1–2 崇高</strong>把 <code>晨曦之擁</code> 換成 <strong>鬧鬼 (Ghostwrithe · 35% 生命轉 ES＋混抗)</strong>，同步找 +2~3 權杖！',
      regex: '"召喚物技能|精魂|移動速度|雜響權杖|日耀項鍊|潛能之戒"',
      slots: [
        { slot: '★ 崇高防禦升級 (1–2 崇高)', mods: ['鬧鬼 (Ghostwrithe)：+100 ES ＋ 30% 混抗 ＋ 35% 最大生命轉 ES，配冷酷之宴硬成鋼板！', '橡誓者 (Oaksworn · 1 崇高)：高格擋＋20% 混抗＋50% 生命回復率'] },
        { slot: '權杖 / 頭盔', mods: ['權杖 +2~3 召喚等級 ＋ 150–185+ 精魂', '頭盔 +2 召喚等級 ＋ 高 ES'] },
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
    6: {
      "summary": "Endgame 三價位裝備與 2–4 珠寶洞（PoB2 實測 EHP：≤5D <strong>10.4k</strong> / 100D <strong>19.0k</strong> / 極限 <strong>22.6k</strong>）— 注意腰帶空護符欄精魂取捨！",
      "regex": "\"召喚物技能|精魂|護符欄位|移動速度|雜響權杖\"",
      "slots": [
        {
          "slot": "🟢 ≤5D 核心（Lv 90 · 2 珠寶洞）",
          "mods": [
            "4 空欄寶石之源 (+160 精魂)",
            "烏勒爾之骨 + 史瓦林 (幸運格擋)",
            "奧爾羅斯的決心 + 鬧鬼",
            "+3 雜響權杖 / 潛能之戒 / 2 顆藍玉 (ES+召傷+召速)"
          ]
        },
        {
          "slot": "🟠 ~100D 核心（Lv 95 · 3 珠寶洞）",
          "mods": [
            "元素的庇護 (2–10D 稀缺先搶!)",
            "達拉的渴望 (66D)",
            "3 護符欄高 roll 獨創 (+120 精魂+雙戒放大) + 賭神芬多",
            "力抗黑暗 (精魂拉至 616) + 2 顆 4 詞格擋藍玉",
            "+4 權杖 / 520+ ES 精魂胸 (或不敗亡者)"
          ]
        },
        {
          "slot": "🟣 上不封頂（Lv 100 · 4 珠寶洞）",
          "mods": [
            "信仰棱鏡 (+3 骷髏縱火者)",
            "卡蘭德之觸 配 3 欄 30% 獨創複製滿精魂賭神芬多",
            "鏡子 +5 權杖 / 780+ ES 精魂胸 / 雙詞力抗黑暗 (673 精魂)"
          ]
        }
      ]
    },

  },
};
