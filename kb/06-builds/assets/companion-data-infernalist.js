// Companion Data: 女巫・獄火師召喚軍團 (Infernalist Minion Army)
window.COMPANION_INFERNALIST = {
  buildId: 'infernalist',
  accent: '#fb923c',
  actSkills: {
    1: {
      spirit: 'Act 1 精魂配置：權杖 100 ＋ 迷霧之王 30 ＝ <strong>130 精魂</strong> → 開 <code>憤怒狂靈 (30 · 全程保留!)</code>，剩餘 100 全招 <code>骷髏縱火者</code>（僅限 <strong>T1 輔助</strong>）',
      items: [
        { name: '骷髏縱火者 (Skeletal Arsonist)', type: 'minion', tag: '神秘學 · Lv 6 · 剩餘精魂全招', sups: ['多重射擊 I [T1]', '疾速攻擊 I [T1]', '元素武裝 I [T1]（或 集中範圍）'], note: 'Lv 3 技能寶石立刻刻！基礎 2 孔先插 ①②，第 1 顆低階工匠石優先給它開 3 孔。' },
        { name: '憤怒狂靈 (Raging Spirits)', type: 'spirit', tag: '元素 · Lv 10 · 常駐 30 精魂', sups: ['疾速攻擊 I [T1]', '元素武裝 I [T1]'], note: '打完迷霧之王拿 30 精魂立刻開！放烈焰之牆自動觸發，一路用到終局不拿掉。' },
        { name: '烈焰之牆 (Flame Wall)', type: 'skill', tag: '元素 · 觸發狂靈＋火傷穿牆', sups: ['堡壘 I [T1]', '效率 I [T1]'], note: '壓在 Lv 1–3 省魔，觸發憤怒狂靈並讓縱火者火彈穿牆增傷。' },
        { name: '寒霜爆 (Frost Bomb)', type: 'skill', tag: '元素 · Lv 1 · 全元素曝曬', sups: ['增幅光環 I [T1]'], note: '打王降全元素抗性＋抑制回血（寶石等級需隨角色升級）。' },
        { name: '屍術矢 (Unearth)', type: 'minion', tag: '神秘學 · 暫時骨蠍人海', sups: ['疾速攻擊 I [T1]'], note: '怪倒地就放屍術矢叫暫時骨蠍往前壓制。' },
        { name: '骷髏戰士 (權杖內建)', type: 'minion', tag: '0 精魂免費 2 隻前排肉盾', sups: ['肉盾 I [T1]', '臨終恐息 [T1]'], note: '雜響權杖免費附帶，坦怪並作為後續劇痛獻祭的祭品。' },
      ],
    },
    2: {
      spirit: 'Act 2 精魂配置：權杖 100–140 ＋ 劇情 30 ＝ <strong>130–170+ 精魂</strong> → <code>憤怒狂靈 (30 · 全程保留!)</code> ＋ 剩餘全招縱火者（解鎖 <strong>T2 輔助</strong>：元素武裝 II / 強力曝曬 / 煉獄軍團 I）',
      items: [
        { name: '骷髏縱火者 (Skeletal Arsonist)', type: 'minion', tag: '神秘學 · 主力輸出', sups: ['多重射擊 I [T1]', '元素武裝 II [T2]', '疾速攻擊 I [T1]', '集中範圍 [T1]'], note: 'T2 直接換上元素武裝 II！等 Act 3 拿到 T3 再補豢養狂熱 I 與召集。' },
        { name: '召喚獄炎獵犬 (第 1 昇華)', type: 'minion', tag: '0 精魂前排坦克＋點燃光環', sups: ['肉盾 I [T1]', '元素軍隊 [T1]', '煉獄軍團 I [T2]', '臨終恐息 [T1]'], note: '前排坦怪＋點燃光環（注意：忠誠輔助僅限盟友類技能，無法插在獄炎獵犬上）。' },
        { name: '憤怒狂靈 (Raging Spirits)', type: 'spirit', tag: '元素 · 常駐 30 精魂 · 全程保留', sups: ['煉獄軍團 I [T2]', '元素武裝 II [T2]', '疾速攻擊 I [T1]'], note: '拿到 T2 優先把 ① 煉獄軍團 I 放第一順位，貼臉灼燒傷害大增。' },
        { name: '烈焰之牆 (Flame Wall)', type: 'skill', tag: '元素 · 觸發狂靈（壓 Lv 1–3）', sups: ['堡壘 I [T1]', '效率 I [T1]'], note: '持續觸發憤怒狂靈與鼓舞領導 (+30% 召傷)。' },
        { name: '寒霜爆 (Frost Bomb)', type: 'skill', tag: '元素 · 全元素曝曬', sups: ['強力曝曬 [T2]'], note: 'T2 解鎖後補強力曝曬，打王大幅降抗。' },
        { name: '劇痛獻祭 (Pain Offering)', type: 'skill', tag: '神秘學 · Lv 14 · 打王爆發', sups: ['延長持續時間 I [T1]', '增幅光環 I [T1]'], note: '插免費骷髏戰士讓全場召喚物大幅增傷＋加速。' },
        { name: '元素要害 (Elemental Weakness)', type: 'skill', tag: '元素 · Lv 22 · 全元素降抗詛咒', sups: ['專注詛咒 [T2]'], note: '1.0 已將單元素詛咒合併為全元素降抗「元素要害」。' },
        { name: '屍術矢 (Unearth) & 骷髏戰士', type: 'minion', tag: '骨蠍海＋免費祭品', sups: ['肉盾 I [T1]', '臨終恐息 [T1]'], note: '戰士供劇痛獻祭使用，屍術矢補前排人海。' },
      ],
    },
    3: {
      spirit: 'Act 3 精魂配置：權杖 120–160 ＋ 劇情 60（沼澤女巫+30）＝ <strong>180–220+ 精魂</strong> → 解鎖 <strong>T3 輔助</strong>（豢養狂熱 I / 召集 Muster / 詛咒地面）',
      items: [
        { name: '骷髏縱火者 (Skeletal Arsonist)', type: 'minion', tag: '優先開 4 孔', sups: ['多重射擊 I [T1]', '豢養狂熱 I [T3]', '召集 [T3]', '元素武裝 II [T2]'], note: 'T3 雙核心：豢養狂熱 I ＋ 召集（每種不同不死召喚物 +7% 更多傷）。' },
        { name: '召喚獄炎獵犬 (第 1 昇華)', type: 'minion', tag: '0 精魂前排坦克＋點燃光環', sups: ['肉盾 I [T1]', '元素軍隊 [T1]', '煉獄軍團 I [T2]', '臨終恐息 [T1]'], note: '穩定吸怪＋灼燒點燃，Act 4 拿 T4 再補火焰曝曬。' },
        { name: '憤怒狂靈 (Raging Spirits)', type: 'spirit', tag: '元素 · 常駐 30 精魂 · 全程保留', sups: ['豢養狂熱 I [T3]', '煉獄軍團 I [T2]', '元素武裝 II [T2]', '疾速攻擊 I [T1]'], note: '搭配壓等烈焰之牆持續召喚。' },
        { name: '惡魔瑪格思 (第 2 昇華)', type: 'minion', tag: '0 精魂 · 自動施法（注意魔耗）', sups: ['延長持續時間 I [T1]'], note: '可塞壓等烈焰之牆 (Lv 1–3) 或寒霜爆；瑪格思施法扣玩家魔力，勿塞高耗魔無 CD 詛咒。' },
        { name: '烈焰之牆 (Flame Wall)', type: 'skill', tag: '元素 · 觸發狂靈（壓等）', sups: ['堡壘 I [T1]', '效率 I [T1]'], note: '手放或交給惡魔瑪格思自動放。' },
        { name: '寒霜爆 (Frost Bomb)', type: 'skill', tag: '元素 · 全元素曝曬', sups: ['強力曝曬 [T2]'], note: '隨等級升級維持曝曬效果。' },
        { name: '劇痛獻祭 (Pain Offering)', type: 'skill', tag: '神秘學 · 打王增傷', sups: ['延長持續時間 I [T1]', '增幅光環 II [T3]'], note: '打王插免費骷髏戰士。' },
        { name: '元素要害 (Elemental Weakness)', type: 'skill', tag: '元素 · 全元素降抗詛咒', sups: ['詛咒地面 [T3]', '專注詛咒 [T2]'], note: '① 詛咒地面最優先，怪物踩進去持續降全元素抗性。' },
        { name: '骷髏戰士 (權杖內建)', type: 'minion', tag: '0 精魂免費祭品＋湊召集種數', sups: ['肉盾 I [T1]', '臨終恐息 [T1]'], note: '免費前排＋給劇痛獻祭與召集增傷。' },
      ],
    },
    4: {
      spirit: 'Act 4 精魂配置：<strong>220–280+ 精魂</strong> → 開啟防禦精魂 <code>恢復期 (Convalescence · 30)</code> 強制護盾充能！（解鎖 <strong>T4 輔助</strong>：火焰曝曬 / 豢養狂熱 II）',
      items: [
        { name: '骷髏縱火者 (Skeletal Arsonist)', type: 'minion', tag: '主力輸出（或轉幽魂瓦爾衛兵）', sups: ['多重射擊 I [T1]', '豢養狂熱 II [T4]', '召集 [T3]', '元素武裝 II [T2]'], note: 'Act 3 尾起也可用束縛幽魂抓「瓦爾衛兵」或一路玩縱火者。' },
        { name: '召喚獄炎獵犬 (Summon Infernal Hound)', type: 'minion', tag: '0 精魂 · 坦克＋自動降火抗', sups: ['肉盾 I [T1]', '火焰曝曬 [T4]', '元素軍隊 [T1]', '臨終恐息 [T1]'], note: '肉盾＋元素軍隊扛傷，火焰曝曬 [T4] 自動幫全隊降火抗。' },
        { name: '憤怒狂靈 (Raging Spirits)', type: 'spirit', tag: '元素 · 常駐 30 精魂', sups: ['豢養狂熱 II [T4]', '煉獄軍團 I [T2]', '元素武裝 II [T2]', '疾速攻擊 I [T1]'], note: '常駐 30 精魂一路保留。' },
        { name: '恢復期 (Convalescence)', type: 'spirit', tag: '神秘學 · 30 精魂 · 強制 ES 充能', sups: ['不需佔用輔助孔（雙武器組皆勾啟用）'], note: '1.0 護盾救急核心，按鍵啟動 3 秒不被打斷的強制 ES 充能。' },
        { name: '骷髏牧師 (Skeletal Cleric)', type: 'minion', tag: '神秘學 · Lv 52 解鎖 · 1–2 隻', sups: ['肉盾 I [T1]', '臨終恐息 [T1]'], note: 'Lv 52（技能寶石 Lv 13 · 92 智）解鎖後分配 1–2 隻補血＋拉復活。' },
        { name: '惡魔瑪格思 (第 2 昇華)', type: 'minion', tag: '0 精魂 · 自動施法', sups: ['延長持續時間 I [T1]'], note: '自動放壓等烈焰之牆／寒霜爆。' },
        { name: '劇痛獻祭 (Pain Offering)', type: 'skill', tag: '神秘學 · 打王爆發', sups: ['延長持續時間 I [T1]', '增幅光環 II [T3]'], note: '打王插免費骷髏戰士。' },
        { name: '元素要害 (Elemental Weakness)', type: 'skill', tag: '元素 · 降全元素抗性', sups: ['詛咒地面 [T3]', '專注詛咒 [T2]'], note: '打王與菁英降抗。' },
        { name: '烈焰之牆 & 寒霜爆 & 骷髏戰士', type: 'skill', tag: '觸發＋曝曬＋祭品', sups: ['堡壘 I [T1]', '強力曝曬 [T2]', '肉盾 I [T1]'], note: '火牆壓等觸發狂靈，戰士供獻祭與湊召集種數。' },
      ],
    },
    5: {
      spirit: 'Act 5+ / 異界終局：<strong>280–400+ 精魂</strong> → 8–14+ 隻縱火者（或幽魂）＋ <strong>3 隻免費地獄犬</strong> ＋ <code>恢復期 (30)</code> ＋ <code>憤怒狂靈 (30)</code>',
      items: [
        { name: '骷髏縱火者 (Skeletal Arsonist)', type: 'minion', tag: '5–6 連畢業主力', sups: ['多重射擊 II', '豢養狂熱 II [T4]', '召集 [T3]', '元素武裝 II [T2]', '火焰穿透 II（或 火焰專精 [T5]）'], note: '優先砸高階／完美工匠石，依 ①→⑤ 順序插滿。' },
        { name: '憤怒狂靈 (Raging Spirits)', type: 'spirit', tag: '元素 · 常駐 30 精魂', sups: ['豢養狂熱 II [T4]', '元素武裝 II [T2]', '疾速攻擊 II', '煉獄軍團 II/III'], note: '配合消耗軍團 (+2 上限) 12 隻狂靈爆發極高。' },
        { name: '召喚獄炎獵犬 (3 隻免費)', type: 'minion', tag: '0 精魂前排＋全域降火抗', sups: ['肉盾 II', '元素軍隊', '火焰曝曬 [T4]', '臨終恐息 [T1]'], note: '第 3 昇華忠誠獸群給 3 隻免費前排＋火焰曝曬降火抗。' },
        { name: '骷髏牧師 (Skeletal Cleric)', type: 'minion', tag: '神秘學 · 1–2 隻補血復活', sups: ['肉盾 II', '臨終恐息 [T1]', '元素軍隊'], note: '維持軍團血線與快速復活。' },
        { name: '恢復期 (Convalescence)', type: 'spirit', tag: '神秘學 · 常駐 30 精魂', sups: ['不需佔用輔助孔'], note: 'ES 被打穿立刻按鍵強制不斷充能。' },
        { name: '惡魔瑪格思 (第 2 昇華)', type: 'minion', tag: '0 精魂 · 自動施法', sups: ['延長持續時間 II'], note: '串壓等烈焰之牆／寒霜爆自動循環施放。' },
        { name: '劇痛獻祭 (Pain Offering)', type: 'skill', tag: '神秘學 · 打王增傷', sups: ['召喚物專精 [T5]', '延長持續時間 II', '增幅光環 II'], note: '打王插免費骷髏戰士。' },
        { name: '元素要害 (Elemental Weakness)', type: 'skill', tag: '元素 · 降全元素抗性', sups: ['增強詛咒 [T5]', '詛咒地面 [T3]', '延長持續時間 II'], note: '搭配火焰曝曬／寒霜爆最大化打王傷害。' },
        { name: '烈焰之牆 & 骷髏戰士', type: 'skill', tag: '觸發狂靈＋免費祭品', sups: ['堡壘 I [T1]', '肉盾 II', '臨終恐息 [T1]'], note: '維持狂靈與召集種數加成。' },
      ],
    },
    6: {
      "spirit": "Endgame 完全體（PoB2 實測：≤5D <strong>23.4k</strong> / 100D <strong>47.2k</strong> / 極限 <strong>121.7k</strong> DPS · 精魂 295→460→527）— 全部昇華與權杖自帶技能確定串法：",
      "items": [
        {
          "name": "骷髏縱火者 (Skeletal Arsonist)",
          "type": "minion",
          "tag": "主動 · 8 / 11 / 14 隻主力",
          "sups": [
            "多重射擊 II",
            "疾速攻擊 II",
            "豢養狂熱 II",
            "元素武裝 II",
            "達拉的渴望"
          ],
          "note": "100D+ 第 5 孔固定升級達拉的渴望 (+1等/+5%品/90%保留)；極限配 +3 信仰棱鏡達 Lv 35。"
        },
        {
          "name": "召喚獄炎獵犬 (昇華自帶)",
          "type": "minion",
          "tag": "0 精魂 · 3 隻分傷 20%",
          "sups": [
            "肉盾 II",
            "元素軍隊",
            "火焰曝曬",
            "臨終恐息"
          ],
          "note": "昇華固定免費 3 隻，常駐前排坦怪＋自動火焰曝曬降火抗。"
        },
        {
          "name": "惡魔瑪格思 (昇華自帶)",
          "type": "minion",
          "tag": "0 精魂 · 自動降抗詛咒機",
          "sups": [
            "元素要害",
            "增強詛咒",
            "詛咒地面",
            "延長持續時間 II"
          ],
          "note": "固定由惡魔自動常駐施放元素要害降火抗，玩家免手動按詛咒。"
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
          "note": "權杖免費附帶，專職前排卡位＋劇痛獻祭固定祭品。"
        },
        {
          "name": "骷髏風暴法師 (100D+ 分配 2 隻)",
          "type": "minion",
          "tag": "自動感電增傷",
          "sups": [
            "閃電同調",
            "連鎖 III",
            "疾速施法 II",
            "元素武裝 II"
          ],
          "note": "精魂達 460+ 後固定開 2 隻掛高額感電。"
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
          "note": "維持全軍團血線與復活。"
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
          "note": "由壓 Lv 3 烈焰之牆（堡壘 II + 秘能爆發 + 延長持續時間 II）自動召喚。"
        },
        {
          "name": "劇痛獻祭 ＋ 冷酷之宴 ＋ 恢復期",
          "type": "spirit",
          "tag": "爆發＋復活＋救盾",
          "sups": [
            "劇痛獻祭：延長持續時間 II / 增幅光環 II / 召喚物專精",
            "不需佔用輔助孔",
            "恢復期 (30)：冷卻時間恢復 I"
          ],
          "note": "打王對免費骷髏戰士插劇痛獻祭；ES 被打穿按恢復期強制充能。"
        }
      ]
    },

  },
  actGear: {
    1: {
      summary: 'Act 1 (ilvl 1–16) 目標：打到前 1–2 顆崇高直接去市集買 <strong>晨曦之擁 (+100 精魂 · 1崇高)</strong> ＋ <strong>苦行之履 (20% 移速免緩 · 1崇高)</strong>！商店找 <code>雜響權杖</code> 與 <code>藍玉戒指</code>。',
      regex: '"召喚物技能|精魂|移動速度|雜響權杖|藍玉戒指"',
      slots: [
        { slot: '★ 崇高市集優先買 (1–2 崇高)', mods: ['晨曦之擁 (Enfolding Dawn · 1 崇高)：Lv1 直接 +100 精魂＋全抗！', '苦行之履 (Wanderlust · 1 崇高)：Lv1 拿 20% 移速＋免緩速！'] },
        { slot: '主手權杖 (Sceptre)', mods: ['全部召喚物技能 +1 等級', '高基礎精魂 (100+ / +10–25% 精魂)', '優先雜響權杖 (免費骷髏戰士)'] },
        { slot: '戒指 / 防具', mods: ['藍玉戒指 ×1–2 (冰抗 30–50%+ 打吉奧諾伯爵)', '最大生命 / ES（插冰川符文）'] },
      ],
    },
    2: {
      summary: 'Act 2 (ilvl 17–32) 目標：花 <strong>1–2 崇高</strong>買 <strong>+2 召喚權杖／頭盔</strong>（預算夠 4–5 崇高可雙持 <strong>壕溝之音</strong>＋權杖），打賈曼拉前備好 <strong>2 顆黃玉戒 (電抗 50–75%)</strong>！',
      regex: '"召喚物技能|精魂|移動速度|雜響權杖|黃玉戒指"',
      slots: [
        { slot: '★ 崇高市集優先買 (2–5 崇高)', mods: ['+2 全部召喚物技能等級權杖 (1–2 崇高)', '+1~2 召喚等級頭盔 (1–2 崇高)', '選配：壕溝之音 (Trenchtimbre · 4–5 崇高) 主手單手錘再 +1~2 等級！'] },
        { slot: '戒指 (Rings)', mods: ['黃玉戒指 ×2 (閃電抗性 20–30%，打賈曼拉神裝！)', '最大生命 / 屬性'] },
        { slot: '副手盾牌 / 胸甲', mods: ['高格擋紋章盾（或 1 崇高 橡誓者 拿高格擋＋混抗＋回血）', '續穿 晨曦之擁 (+100 精魂)；防具優先插風暴符文'] },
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
    6: {
      "summary": "Endgame 三價位裝備與 2–4 珠寶洞（PoB2 實測 EHP：≤5D <strong>14.9k</strong> / 100D <strong>22.8k</strong> / 極限 <strong>26.3k</strong>）— 有神聖優先搶稀缺傳奇與血脈輔助，金裝晚點補！",
      "regex": "\"召喚物技能|精魂|移動速度|雜響權杖|日耀項鍊\"",
      "slots": [
        {
          "slot": "🟢 ≤5D 核心（Lv 90 · 2 珠寶洞）",
          "mods": [
            "烏勒爾之骨 (25–30% 保留)",
            "史瓦林 (幸運格擋)",
            "奧爾羅斯的決心 + 鬧鬼",
            "+3 雜響權杖 / +2 ES 頭 / 2 顆藍玉 (ES+召傷+召速)"
          ]
        },
        {
          "slot": "🟠 ~100D 核心（Lv 95 · 3 珠寶洞）",
          "mods": [
            "元素的庇護 (2–10D 稀缺先搶!)",
            "達拉的渴望 (66D)",
            "高 roll 獨創 + 賭神芬多",
            "力抗黑暗 (+12 精魂+召傷) + 2 顆 4 詞格擋藍玉",
            "+4 權杖 / 520+ ES 精魂胸 (或不敗亡者)"
          ]
        },
        {
          "slot": "🟣 上不封頂（Lv 100 · 4 珠寶洞）",
          "mods": [
            "信仰棱鏡 (+3 骷髏縱火者)",
            "卡蘭德之觸 複製滿精魂賭神芬多",
            "獵首 (刷圖替換腰帶)",
            "鏡子 +5 權杖 / 780+ ES 精魂胸 / 雙詞力抗黑暗"
          ]
        }
      ]
    },

  },
};
