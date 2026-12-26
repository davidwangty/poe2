// Side panel data for the Doomfletch / Spiral Volley / Infiltrator guide, Lv 82 → 96, patch 1.0.1.
// act 5 = Lv 82 (now, refund batches A and B), act 6 = Lv 81–100. Numbers: kb/06-builds/research/doomfletch-spiral-volley-sources.md
window.COMPANION_DOOMFLETCH_SV = {
  buildId: 'doomfletch-spiral-volley',
  title: '速查',
  stages: [
    { label: '現在（Lv 82）', short: '現在', act: 5, pts: 77 },
    { label: '洗點 A', short: '洗點 A', act: 5, pts: 93 },
    { label: '洗點 B', short: '洗點 B', act: 5, pts: 122 },
    { label: 'Lv 81–100', short: 'Lv 81–100', act: 6, pts: 145 },
  ],
  actSkills: {
    5: {
      spirit: '精魂 100：<code>充能調節 (Charge Regulation)</code> 30 ＋ <code>風魔舞者 (Wind Dancer)</code> 30 ＋ <code>卡爾葛之痕 (Remnants of Kalguur)</code> 的輔助 40。清地圖插 食人 II（30）＋清晰 I（10），打王插 清晰 II（20）＋活力 I（20）。',
      items: [
        { name: '螺旋之弦 (Spiral Volley)', type: 'skill', tag: '武器組 I：滅世 · 18 級 · 滿狂怒球才放', sups: ['元素武裝 II [T2]', '能量球增強 [T2]', '撤退 III [T5]', '沉重投射物 II [T3]'], note: '撤退 III 的條件是近期以近戰擊中，先戳 無畏突刺 就會成立。沉重投射物 II 站多遠都有效，箭會飛慢 30%。' },
        { name: '無畏突刺 (Engage)', type: 'skill', tag: '武器組 II：雙綠獠牙 · 6 級就好', sups: ['充能滿盈 II [T5]', '盛怒 III [T5]', '先祖怒嚎 II [T5]', '疾速攻擊 II [T4]'], note: '兩把劍各打一下，戳 1–2 下就滿狂怒球。先祖怒嚎 II 每 3 秒讓一次突刺多打兩輪。6 級一下 27 魔力。' },
        { name: '風切突刺 (Rending Dash)', type: 'skill', tag: '武器組 II · 位移 · 14 級', sups: ['冷卻時間恢復 II [T4]', '充能滿盈 II [T5]', '生命吸取 [T1]', '懸賞 [T2]'], note: '擊殺普通或魔法怪給 1 顆狂怒球，稀有 2 顆，傳奇 3 顆。撲殺一隻，4 秒內回 12% 生命。' },
        { name: '冰凍印記 (Freezing Mark)', type: 'skill', tag: '打王先上，8 秒一次 · 9 級就好', sups: ['延長持續時間 II [T3]', '汲取印記 II [T4]'], note: '9 級一次 65 魔力，16 級要 105。洗點後 病痛印記 讓被印記的敵人多受 10% 傷害。' },
        { name: '替死鬼 (Scapegoat)', type: 'spirit', tag: '昇華 完美犯罪 給的，不用精魂', sups: ['冷卻時間恢復 II [T4]', '頑強幽影 II [T5]', '延長持續時間 II [T3]'], note: '被打中就生一個幽影，最多 3 個、各 6 秒，敵人會去打它。前 18 名玩家裡 16 人有插輔助。' },
        { name: '風魔舞者 (Wind Dancer)', type: 'spirit', tag: '30 精魂', sups: ['增幅光環 II [T3]', '奇襲 [T2]'], note: '每層 10% 更多閃避，最多 3 層。被打中時全部失去，並擊退周圍敵人。' },
      ],
    },
    6: {
      spirit: '精魂同上。胸甲或項鍊換到有精魂的之後，再補 活力 II 或 灰燼之捷 (Herald of Ash) 30。',
      items: [
        { name: '螺旋之弦 (Spiral Volley)', type: 'skill', tag: '19 級：Lv 84、147 敏捷 · 20 級：Lv 90、157 敏捷', sups: ['元素武裝 II [T2]', '能量球增強 [T2]', '撤退 III [T5]', '沉重投射物 II [T3]'], note: '18 → 20 級傷害多 10%，每發魔力 66 → 80。' },
        { name: '無畏突刺 (Engage)', type: 'skill', tag: '維持 6 級', sups: ['充能滿盈 II [T5]', '盛怒 III [T5]', '先祖怒嚎 II [T5]', '疾速攻擊 II [T4]'], note: '等級只影響它自己的傷害。' },
        { name: '冰凍印記 (Freezing Mark)', type: 'skill', tag: '打王全程維持', sups: ['延長持續時間 II [T3]', '汲取印記 II [T4]'], note: '高貴之狼 讓你對被印記敵人的冰緩、感電、點燃更強。' },
      ],
    },
  },
  actGear: {
    5: {
      summary: '照這個順序買，全部約 215–240 崇高。弓最後才換。連結在本文的「裝備」一節。',
      regex: '',
      slots: [
        { slot: '生命藥劑', mods: ['終極生命藥劑 (Ultimate Life Flask)：恢復量 55% 以上、充能獲取 39% 以上，約 1 崇高'] },
        { slot: '手套', mods: ['攻擊附加物理 14 以上、生命 80 以上、冰冷抗性 30% 以上、混沌抗性 15% 以上', '同價優先挑：每個被擊殺的敵人，獲得 40 以上生命', '保留 高階暴風符文（閃電抗性 18%）'] },
        { slot: '第二戒指', mods: ['攻擊附加物理 14 以上、生命 60 以上、火焰抗性 25% 以上、敏捷 15 以上', '更好：每個被擊殺的敵人，獲得 30 以上生命'] },
        { slot: '胸甲', mods: ['其中一顆 高階鍛鐵符文 換成 高階暴風符文'] },
        { slot: '項鍊', mods: ['磨難之軛 (Yoke of Suffering)：17% 以上，一定要未汙染才能塗油', '塗油 精準果斷：稀釋的液態憤怒＋稀釋的液態貪婪＋液態忌妒'] },
        { slot: '三色珠寶（三顆都到手才洗點）', mods: ['紅寶石：擊中時虛弱敵人', '綠寶石：擊中時致盲敵人', '藍寶石：擊中時施加元素曝曬'] },
        { slot: '弓（最後）', mods: ['符鍛 滅世 (Doomfletch)：元素額外傷害 100% 以上、品質 20% 以上，汙染的也可以', '插 塔普塔特靈魂核心 ＋ 費爾羅的狩獵符文'] },
      ],
    },
    6: {
      summary: '有多的錢再買。',
      regex: '',
      slots: [
        { slot: '第 4 個珠寶插槽', mods: ['傷害綠寶石：攻擊速度＋投射物傷害'] },
        { slot: '鞋子', mods: ['移動速度 30%、生命 80 以上、閃電抗性 25% 以上、混沌抗性 15% 以上'] },
        { slot: '胸甲符文', mods: ['另一顆 高階鍛鐵符文 換 巨狼意志符文：單次能承受的傷害多 7%'] },
      ],
    },
  },
};
