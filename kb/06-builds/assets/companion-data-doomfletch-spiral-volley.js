// Companion Data: 暗影刺客・滅世螺旋弓潛伏者 (Doomfletch Spiral Volley Infiltrator 1.0) — 輿圖洗點版
// Act 5 = 洗點當下／T1–T15，Act 6 = T16／Lv 95+。來源見 research/doomfletch-spiral-volley-sources.md
window.COMPANION_DOOMFLETCH_SV = {
  buildId: 'doomfletch-spiral-volley',
  accent: '#38bdf8',
  actSkills: {
    5: {
      spirit: '洗點當下精魂：<code>卡爾葛之痕 (Remnants of Kalguur)</code> 由昇華 <strong>目標：卡迪根的熔爐</strong> 選為「無保留」技能；另開 <code>風魔舞者 (Wind Dancer · 30)</code>＋<code>灰燼之捷 (Herald of Ash · 30)</code>；精魂夠時加 <code>三相 (Trinity · 100)</code>。能量護盾約 0，不要帶 鬼魂之舞。<code>卡迪根的巨作</code> 由 宏偉劫盜 賦予、<code>替死鬼</code> 由 完美犯罪 賦予。',
      items: [
        { name: '螺旋之弦 (Spiral Volley)', type: 'skill', tag: '武器組 I · 滅世＋致命抽取 · 主力', sups: ['元素武裝 II [T2]', '近身戰 II [T5]', '撤退 III [T5]', '能量球增強 [T2]', '沉重投射物 II [T3]'], note: 'PoB 實算最高的 5 輔助（比 poe.ninja 原角色多 32%）。撤退 III 需要「近期以近戰擊中」，由無畏突刺達成；代價是被輔助技能 -100% 更多近戰傷害（螺旋之弦是弓，不受影響）。' },
        { name: '無畏突刺 (Engage)', type: 'skill', tag: '武器組 II · 雙綠獠牙 · 產狂怒球', sups: ['充能滿盈 II [T5]', '疾速攻擊 II [T4]', '盛怒 III [T5]'], note: '副手綠獠牙讓突刺施加受招架，主手綠獠牙讓所有擊中都算消耗受招架 → 每次擊中拿 1 顆狂怒球。先祖怒嚎 II 對此技能無效（寶石寫明無法被先祖強化）。' },
        { name: '風切突刺 (Rending Dash)', type: 'skill', tag: '武器組 II · 位移＋擊殺給狂怒球', sups: ['烏特雷的儀式', '冷卻時間恢復 II [T4]', '充能滿盈 II [T5]'], note: '擊殺普通／魔法怪給 1 顆、稀有 2 顆、傳奇 3 顆狂怒球；冷卻 4.1–4.9 秒。烏特雷的儀式：冷卻每 1 秒給 1 秒滿溢聖杯（藥劑充能），撐住致命抽取的彈藥。' },
        { name: '冰凍印記 (Freezing Mark)', type: 'skill', tag: '打王前置 · 冰凍後給額外冰傷', sups: ['延長持續時間 II [T3]', '汲取印記 II [T4]'], note: '印記目標被冰凍時啟動，給你額外冰冷傷害增益；打王先上印記再疊球。' },
        { name: '卡爾葛之痕＋風魔舞者＋鬼魂之舞', type: 'spirit', tag: '常駐精魂', sups: ['清晰 II [T4]', '活力 II [T4]', '食人 II [T4]'], note: '輔助插在卡爾葛之痕上；風魔舞者被擊中時觸發疾風之力擊退。' },
      ],
    },
    6: {
      spirit: 'T16／Lv 95+：精魂足夠時可補 <code>充能調節 (Charge Regulation)</code>（5/8 參考角色有開）。精魂數字依裝備而定，開不起來就先不開。',
      items: [
        { name: '螺旋之弦 (Spiral Volley)', type: 'skill', tag: '5 輔助 · 同 T1–T15', sups: ['元素武裝 II [T2]', '近身戰 II [T5]', '撤退 III [T5]', '能量球增強 [T2]', '沉重投射物 II [T3]'], note: '一個技能最多 5 個輔助。處刑 II 只對貧血目標有效，PoB 預設設定下沒有增加傷害。' },
        { name: '無畏突刺 (Engage)', type: 'skill', tag: '雙綠獠牙 · 產狂怒球', sups: ['充能滿盈 II [T5]', '疾速攻擊 II [T4]', '盛怒 III [T5]', '增幅光環 II [T3]'], note: '盛怒 III：未滿盛怒時增加 10% 攻擊速度。' },
        { name: '箭雨 (Rain of Arrows)', type: 'skill', tag: '選用 · 打王鋪地', sups: ['元素武裝 II [T2]', '集中範圍 [T1]'], note: '2/8 參考角色有帶；消耗 1 顆狂怒球多射箭，會和螺旋之弦搶球，打王才用。' },
        { name: '風魔舞者 (Wind Dancer)', type: 'spirit', tag: '30 精魂', sups: ['增幅光環 II [T3]', '冷卻時間恢復 II [T4]'], note: '被擊中消耗層數觸發疾風之力。' },
      ],
    },
  },
  actGear: {
    5: {
      summary: '洗點當下（你已有 滅世＋1 把綠獠牙）：補齊 <strong>第 2 把綠獠牙、致命抽取、契機、腰閥、烏特雷的儀式</strong>，合計約 0.4D。致命抽取佔 67% 傷害，優先找「藥劑充能獲取」。',
      regex: '"攻擊附加|最大生命|移動速度|攻擊速度"',
      slots: [
        { slot: '★ 必買 5 件', mods: ['烏特雷的儀式 血脈輔助（插風切突刺）≈0.08D', '綠獠牙 聖域之劍 ×1（湊成雙持）≈10 ex', '致命抽取 聖禮箭袋（找 10% 恢復量 roll）≈3c', '契機 終極生命藥劑（找 140%+ 增加恢復量）≈5 ex–8c', '腰閥 重革腰帶（讓 2 欄都能放生命藥劑）≈1 ex'] },
        { slot: '稀有裝', mods: ['戒指／手套找「攻擊附加物理傷害」：滅世把物理傷害各轉一份火冰電額外傷害', '鞋子 30% 移速＋生命＋抗性；胸甲高閃避（昇華的符文保護吃胸甲閃避）'] },
      ],
    },
    6: {
      summary: 'T16／Lv 95+：預算 0.3–1D 內可補 <strong>磨難之軛</strong>（≈7c）與 <strong>烏特雷的聖杯</strong>（≈6c）；斧頭之隕、蒼白君主的號令等高價件超出 1D。',
      regex: '"攻擊附加|最大生命|移動速度|精魂"',
      slots: [
        { slot: '🟢 1D 內升級', mods: ['磨難之軛 血石項鍊（你施加的每一種元素異常使敵人承受傷害增加 15–20%）', '烏特雷的聖杯 卓越魔力藥劑（3/8 參考角色）', '珠寶洞 ①② 插 4 詞稀有珠寶'] },
        { slot: '🟣 有錢再買', mods: ['斧頭之隕（≈80c）', '蒼白君主的號令（≈7D）', '瑞佛的狂暴 輔助（≈40D）', '務實主義 胸甲'] },
      ],
    },
  },
};
