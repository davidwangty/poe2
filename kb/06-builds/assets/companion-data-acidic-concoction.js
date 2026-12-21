// Companion Data: 遊俠・Ky 酸性靈藥 → 毒 BV 飛刃風暴追獵者 (Acidic Concoction → Poison Blade Vortex Pathfinder 1.0)
window.COMPANION_ACIDIC = {
  buildId: 'acidic-concoction',
  accent: '#10b981',
  actSkills: {
    1: {
      spirit: 'Act 1 精魂配置：打完迷霧之王拿 <strong>30 精魂</strong> → 開 <code>凋零光環 (Withering Presence · 30)</code>。開局先用暗影洗 2 把匕首給遊俠（絕對不要用月之匕首）！（僅用 <strong>T1 輔助</strong>）',
      items: [
        { name: '毒蛇打擊 (Viper Strike)', type: 'skill', tag: '雙匕首 · Lv 1 主力清圖＋打王', sups: ['遞增之毒 [T1]', '集中範圍 [T1]'], note: '先開暗影斗篷潛行（勿直衝怪群）再打毒蛇打擊，觸發伏擊劇毒炸裂！' },
        { name: '虛空匕首 (Ethereal Knives)', type: 'skill', tag: '雙匕首 · 鋪穿刺＋清怪', sups: ['野性殘暴 I [T1]', '撤退 I [T1]'], note: '打王開場潛行連丟 2 次鋪穿刺；Act 2 後可串彈射＋連鎖清圖。' },
        { name: '暗影斗篷 (Shroud)', type: 'skill', tag: '匕首潛行 · 觸發伏擊', sups: ['恢復 I [T1]'], note: 'Act 3 拿到迷惑幽影前，切記不要直接潛行衝進怪堆裡破隱！' },
        { name: '染疫齊射 (Pestilent Volley)', type: 'skill', tag: 'Lv 6 · 毒霧擴散', sups: ['撤退 I [T1]', '增幅光環 I [T1]'], note: '毒蛇打擊上毒後補 1 次染疫齊射擴散壞死劇毒；Act 2 拿到酸性靈藥後替換。' },
        { name: '凋零光環 (Withering Presence)', type: 'spirit', tag: 'Lv 10 精魂 · 30 精魂', sups: ['延長持續時間 I [T1]'], note: '進圈自動疊凋零，大幅拉高打王毒傷。' },
      ],
    },
    2: {
      spirit: 'Act 2 精魂配置：<strong>30 精魂</strong> → 過絲克瑪試煉拿第 1 昇華 <code>釀造靈藥 (Brew Concoction)</code> 解鎖 <strong>酸性靈藥</strong>（武器組 II 空手），並用乳齒象惡地工匠石開 <strong>毒蛇打擊 4 孔</strong>！（解鎖 <strong>T2 輔助</strong>）',
      items: [
        { name: '毒蛇打擊 (Viper Strike)', type: 'skill', tag: '武器組 I 雙匕首 · 主力 4 連', sups: ['遞增之毒 [T1]', '野性殘暴 II [T2]', '致命毒藥 I [T2]'], note: '優先把 Act 2 必掉低階工匠石用在毒蛇打擊上。' },
        { name: '酸性靈藥 (Acidic Concoction)', type: 'skill', tag: '昇華自帶 · 武器組 II 空手轉壞死劇毒', sups: ['多重射擊 I [T1]', '疾速攻擊 I [T1]'], note: '取代染疫齊射！毒蛇打擊疊滿普通毒後丟 1 瓶轉無限疊層壞死劇毒。' },
        { name: '虛空匕首 (Ethereal Knives)', type: 'skill', tag: '鋪穿刺＋清圖', sups: ['野性殘暴 I [T1]', '彈射 I [T1]'], note: '潛行開場先丟 2 發上穿刺。' },
        { name: '詛亡低語 (Whispers of the Damned)', type: 'skill', tag: 'Lv 14 戰吼 · 不破潛行', sups: ['不需輔助'], note: '打王開場在潛行中施放，連結目標混沌傷害＋賦能後續攻擊。' },
        { name: '暗影斗篷 ＋ 凋零光環', type: 'spirit', tag: '潛行＋30 精魂常駐', sups: ['恢復 I [T1]', '延長持續時間 I [T1]'], note: '維持潛行循環與凋零增傷。' },
      ],
    },
    3: {
      spirit: 'Act 3 精魂配置：<strong>60 精魂</strong> → 開 <code>瘟疫之捷 (30)</code> ＋ <code>凋零光環 (30)</code>。第一個 T3 輔助立刻切 <strong>迷惑幽影 (Beguiling Shades)</strong> 給暗影斗篷，手感質變！（解鎖 <strong>T3 輔助</strong>）',
      items: [
        { name: '暗影斗篷 (Shroud)', type: 'skill', tag: '★ Act 3 質變核心', sups: ['恢復 I [T1]', '迷惑幽影 [T3]'], note: '裝上迷惑幽影後可直接安全潛行衝進怪堆不破隱，馬上接毒蛇打擊！' },
        { name: '毒蛇打擊 (Viper Strike)', type: 'skill', tag: '雙匕首 · 主力上毒', sups: ['遞增之毒 [T1]', '混沌同調 [T3]', '致命毒藥 I [T2]'], note: 'Act 3 改串混沌同調補強基礎毒傷。' },
        { name: '虛空匕首 (Ethereal Knives)', type: 'skill', tag: '4 連清圖＋穿刺', sups: ['野性殘暴 II [T2]', '彈射 I [T1]', '審慎 [T3]'], note: '沙掃沼澤必掉工匠石拿來開虛空匕首 4 孔。' },
        { name: '酸性靈藥 (Acidic Concoction)', type: 'skill', tag: '空手武器組 II · 轉壞死劇毒', sups: ['多重射擊 I [T1]', '疾速攻擊 I [T1]'], note: '第 2 昇華點懾人劇毒後，疊層轉換爆發大幅提升。' },
        { name: '瘟疫之捷 ＋ 凋零光環', type: 'spirit', tag: '常駐 60 精魂', sups: ['延長持續時間 I [T1]'], note: 'Lv 26 取得瘟疫之捷，普通毒自動傳染整群怪物。' },
      ],
    },
    4: {
      spirit: 'Act 4 精魂配置：<strong>60–100 精魂</strong> → 恩加卡努必掉高階工匠石開 <strong>毒蛇打擊 5 孔</strong>；記得解 Act 4 藏寶圖任務拿 <strong>維里西姆鐵砧</strong> 為終局符文鑄造做準備！（解鎖 <strong>T4 輔助</strong>）',
      items: [
        { name: '毒蛇打擊 (Viper Strike)', type: 'skill', tag: '雙匕首 · 5 連主力', sups: ['遞增之毒 [T1]', '混沌同調 [T3]', '致命毒藥 I [T2]', '增幅光環 II [T3]'], note: '高階工匠石優先開毒蛇打擊 5 孔。' },
        { name: '酸性靈藥 (Acidic Concoction)', type: 'skill', tag: '空手武器組 II · 4 連', sups: ['多重射擊 I [T1]', '疾速攻擊 I [T1]', '爆裂瘟疫 [T2]'], note: '補上爆裂瘟疫加速清菁英。' },
        { name: '虛空匕首 (Ethereal Knives)', type: 'skill', tag: '4 連穿刺清怪', sups: ['野性殘暴 II [T2]', '彈射 I [T1]', '審慎 [T3]'], note: '開場潛行連放 2 次鋪穿刺。' },
        { name: '詛亡低語 ＋ 暗影斗篷', type: 'skill', tag: '戰吼增傷＋安全潛行', sups: ['迴響戰吼 [T3]', '迷惑幽影 [T3]', '恢復 I [T1]'], note: '詛亡低語串迴響戰吼強化爆發窗口。' },
      ],
    },
    5: {
      spirit: 'Act 5–6 / 剛進異界（轉毒 BV 前過渡）：第 3 昇華拿 <code>耐久靈藥</code>，精魂補 <code>裂碎刺刃</code>＋<code>煉金師恩惠</code>＋<code>日蝕</code>，存通貨湊齊 <strong>轉毒 BV 6 大條件</strong>！',
      items: [
        { name: '毒蛇打擊 (Viper Strike)', type: 'skill', tag: '雙匕首 · 過渡主力 5 連', sups: ['遞增之毒', '混沌同調', '致命毒藥 II [T4]', '增幅光環 II'], note: 'T4 升級致命毒藥 II，刷低階圖存錢買轉 BV 裝。' },
        { name: '酸性靈藥 (Acidic Concoction)', type: 'skill', tag: '空手武器組 II · 轉壞死劇毒', sups: ['多重射擊 I', '疾速攻擊 II [T4]', '爆裂瘟疫'], note: '轉 BV 前繼續負責把普通毒轉成無限壞死劇毒。' },
        { name: '虛空匕首 (Ethereal Knives)', type: 'skill', tag: '連鎖鋪穿刺', sups: ['彈射 II [T4]', '連鎖 III [T5]', '穿刺 [T4]'], note: '出主線後換彈射 II＋連鎖 III＋穿刺，快速鋪滿穿刺。' },
        { name: '暗影斗篷 ＋ 詛亡低語', type: 'skill', tag: '潛行減冷卻＋戰吼', sups: ['迷惑幽影', '恢復 I', '噬亡者', '冷卻時間恢復 II', '迴響戰吼', '憤怒戰吼'], note: '同時常駐瘟疫之捷＋裂碎刺刃＋煉金師恩惠＋日蝕。' },
      ],
    },
    6: {
      spirit: '★ 終局毒 BV 完全體（洗掉釀造靈藥！昇華改 <code>懾人劇毒＋無情追獵＋衝刺突擊＋耐久靈藥</code> · 雙五指短劍＋符文保護體系）— 確定串法：',
      items: [
        { name: '飛刃風暴 (Blade Vortex)', type: 'skill', tag: '武器組 I · 核心 6 連 (20%品質必備)', sups: ['割除', '耐久 II', '致命毒藥 II', '特卡蒂的憤怒', '野性殘暴 II'], note: '抽中毒怪穿刺＝500% 更多中毒幅度＋每層穿刺 +100% 更多傷！配盛怒觸發特卡蒂的憤怒加速跳毒。' },
        { name: '毒蛇噬咬 (Viper\'s Bite)', type: 'skill', tag: '武器組 II · 位移＋轉無限壞死劇毒', sups: ['疾速攻擊 II', '艾爾卡莉之慾', '致命毒藥 II', '野性殘暴 II', '穿刺'], note: 'BV Swap 初期串 盛怒 III＋近身戰 II；BV Step 3/中預算改由暗影斗篷帶盛怒 III，毒蛇噬咬改串艾爾卡莉之慾＋穿刺（或先祖怒嚎 II）。' },
        { name: '瀆神 ＋ 排斥 (Blasphemy + Repulsion)', type: 'spirit', tag: '★ 護衛光環自動上穿刺 (排斥限市集買)', sups: ['排斥', '冷卻時間恢復 II', '穿刺', '增幅光環 II', '撲殺 II'], note: '消耗符文保護自動引爆物理推斥波動並幫周圍敵人上穿刺讓 BV 抽！（前期第 5 孔可用野性殘暴 II）' },
        { name: '維里西姆顯化 ＋ 卡爾葛之痕', type: 'spirit', tag: '護衛雙精魂 (各 30 精魂)', sups: ['疾速攻擊 II', '連鎖 II', '多重射擊 II', '穿刺', '神主的掌握'], note: '顯化負責遠程瘋狂鋪穿刺；卡爾葛之痕串 豐沛痕跡 II＋和諧痕跡 II＋痕跡強度＋精準 I 讓符文保護溢出用不完！' },
        { name: '毒膿 (主手血瓶) ＋ 分解 (鞋子血瓶)', type: 'skill', tag: 'BV Step 3+ 裝備自帶雙觸發 6 連', sups: ['冷卻時間恢復 II', '爆裂瘟疫', '劇毒孢子', '穿刺', '增幅光環 II'], note: '分解鞋子串 致命毒藥 II＋增幅光環 II＋持續地面 II＋毒蛇之霧＋爆裂瘟疫（先符文鑄造再血瓶！）。' },
        { name: '絕望 ＋ 暗影斗篷 ＋ 詛亡低語 ＋ 瘟疫之捷', type: 'spirit', tag: 'BV Step 3+ 完整輔助組', sups: ['阿茲里的魅惑', '德瑞的毀滅', '法術迴響', '擴展', '增強詛咒'], note: '拿到蒼白君主的號令・Moderate Virulence 親和後，卸下貪婪蟲群改開瘟疫之捷（串混沌專精）；暗影斗篷串 恢復 I＋迷惑幽影＋冷卻時間恢復 II＋盛怒 III。' },
      ],
    },
  },
  actGear: {
    1: {
      summary: 'Act 1 目標：暗影洗 <strong>2 把高物傷匕首</strong>（絕對不要用 <strong>月之匕首</strong>，會搞壞中毒！）＋ 移速鞋 ＋ 物理點傷戒指／手套。',
      regex: '"移動速度|物理傷害|近戰技能|攻擊速度|匕首"',
      slots: [
        { slot: '★ 開局洗雙匕首', mods: ['先創暗影撿第 1 把匕首（開背包撿、勿裝備）→ 回存檔點撿第 2 把 → 塞倉庫給遊俠！'] },
        { slot: '武器與防具', mods: ['雙高物傷老嫗小刀 (避開月之匕首)', '15% 移速鞋 / 護甲或甲閃混防裝（主線護甲極強）'] },
      ],
    },
    2: {
      summary: 'Act 2 目標：更新高物傷雙匕首，過試煉拿 <strong>酸性靈藥</strong> 後準備高充能上限魔力藥劑，補 50–75% 閃電抗性。',
      regex: '"移動速度|物理傷害|近戰技能|攻擊速度|最大生命"',
      slots: [
        { slot: '武器 / 飾品', mods: ['更新高物傷簡易匕首 ×2', '項鍊找 +1 全部近戰技能 / 戒指補物理點傷與電抗'] },
        { slot: '藥劑', mods: ['保留充能獲取＋回復量高的生命／魔力藥劑'] },
      ],
    },
    3: {
      summary: 'Act 3 目標：更新 <strong>銘刻小刀 ×2</strong>，補滿火／電抗 60–75%，主線防具持續穿護甲／甲閃撐坦度。',
      regex: '"移動速度|物理傷害|近戰技能|精魂|最大生命"',
      slots: [
        { slot: '武器 / 鞋子', mods: ['高物傷銘刻小刀 ×2', '20% 移速鞋＋高生命抗性防具'] },
        { slot: '寶石關鍵', mods: ['第一個 T3 輔助立刻切 迷惑幽影 裝進暗影斗篷！'] },
      ],
    },
    4: {
      summary: 'Act 4 目標：更新 <strong>黑曜石匕首 ×2</strong>，並務必完成 Act 4 藏寶圖島嶼任務解鎖藏身處 <strong>維里西姆鐵砧／Verisium Anvil</strong>！',
      regex: '"移動速度|物理傷害|近戰技能|精魂|最大生命"',
      slots: [
        { slot: '必解設施', mods: ['藏寶圖任務 → 藏身處裝飾搜 Verisium Anvil 擺出來，為終局 600+ 符文保護做準備！'] },
        { slot: '武器升級', mods: ['高物傷黑曜石匕首 ×2（卡傷就直接花 1–2 崇高去市集買高物傷匕首）'] },
      ],
    },
    5: {
      summary: 'Act 5–6 / 剛進異界（轉毒 BV 前準備）：湊齊 <strong>轉毒 BV 6 大條件</strong> 就能無痛洗昇華起飛！',
      regex: '"五指短劍|光滑外衣|獰笑之面|牢固裹手|捷足輕鞋"',
      slots: [
        { slot: '★ 轉 BV 6 大門檻', mods: ['① 飛刃風暴至少 4 孔＋20%品質', '② 雙 170–180 pDPS 五指短劍（基底多抽 1 層穿刺）', '③ 擊中回血（匕首/手套後綴或崇敬積累符文）', '④ 市集買 排斥 寶石串瀆神＋穿刺', '⑤ 符文鑄造堆 600+ 符文保護', '⑥ 貪婪蟲群＋穿刺自動啟動'] },
        { slot: '過渡傳奇', mods: ['薛朗的背包（血水回 ES）＋ 冰風軌跡（物理點傷＋32% 中毒幅度＋全傷冰緩）'] },
      ],
    },
    6: {
      summary: '★ 終局毒 BV 3 階進階（完全貼齊 Mobalytics BV Swap → Step 2 → Step 3 → Medium Budget）！',
      regex: '"五指短劍|光滑外衣|獰笑之面|牢固裹手|捷足輕鞋|移動速度|精魂"',
      slots: [
        { slot: '🟢 BV Swap 起步 (≤5D)', mods: ['雙 180 pDPS 五指短劍（含擊中回血＋鍛鐵符文）', '冰風軌跡 ＋ 薛朗的背包 ＋ 符文鑄造光滑外衣/法里登面具（600+ 符文保護）', '2 顆中毒／攻速／血藥回復綠寶石（洞 33989、47055）'] },
        { slot: '🟠 BV Step 2–3 (~100D)', mods: ['拒絕命運（必塗油 灌注劇毒 提供凋零 ≈ +50% 更多傷）＋ 瑞斯拉薩之纏（或續穿薛朗的背包求最坦）', '蒼白君主的號令（Moderate Virulence 全域擊中中毒，需裝備帶 1 條異常標籤詞綴啟動）＋ 水井之心（額外混傷＞技持＞毒持＞毒幅）', '主手血瓶五指短劍：科馬凱的血瓶抽 毒膿（絕對避開 Engulf in Darkness，會吃光怒氣廢掉 DPS！）＋ 阿斯垂德的創造；副手插 特盧達納魔偶', '捷足輕鞋：務必先符文鑄造再血瓶抽 分解（反做會觸發 Bug！）＋ 瑟雷的凱旋＋烏爾摩堤消減靈魂核心'] },
        { slot: '🟣 Medium Budget+ (上不封頂)', mods: ['雙孔 ilvl75+ 牢固裹手（預算用亮澤護腕）立刻插 卡特拉的愁悵 ＋ 席里斯魔偶，洗出超高毒幅＋異常幅度＋攻速', '鏡級雙 350–450+ pDPS 五指短劍 ＋ 頂 roll 30% 拒絕命運 ＋ 40% 瑞斯拉薩之纏', '胸甲插雙增援保護符文堆極限符文保護 ＋ 滿 3 珠寶洞頂 roll 綠寶石'] },
      ],
    },
  },
};
