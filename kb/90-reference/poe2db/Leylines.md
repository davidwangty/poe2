# 地脈 / Leylines

> 來源 https://poe2db.tw/tw/Leylines · 擷取 2026-12-24T04:05:32.313Z

**說明:** 啟動時，定期在你附近顯現強烈符文能量的區域。站在其上會給予你強大的傷害加成，但會持續消耗你的符文保護。符文保護耗盡時，能量將會暫時消散。

**Description:** While active, areas of intense runic energy are revealed to you. Standing over them grants you a powerful damage boost but constantly drains your Runic Ward. Running out of Runic Ward causes the energy to temporarily dissipate.

## 繁中內容

```text
SkillGemLeylines "> 
 地脈 
 增益效果 
 持續 , 範圍效果 
 等級: (1 — 20) 
 保留: 30 精魂 
 需求: 等級 (1 — 90) 
 啟動時，定期在你附近顯現強烈符文能量的區域。站在其上會給予你強大的傷害加成，但會持續消耗你的 符文保護 。 符文保護 耗盡時，能量將會暫時消散。
 位於靈脈上時造成 (10 — 29) %更多傷害
 當你位於地脈上時每秒失去 (3.43 — 93.03) 符文保護 
位於地脈上時無法恢復 符文保護 
 地脈半徑為 1.6 公尺
 地脈會於消散後 8 秒重新顯現
 base deal no damage [1] 
 display statset hide usage stats [1] 
 skill leylines density per myriad [60] 
 skill leylines minimum distance between leyline ground units [20] 
 skill leylines reveal radius [150] 
 來自品質的額外效果： 
 位於靈脈上時造成 (0 — 10) %更多傷害
 (0 — 20) %更多範圍效果 
 可以在技能面板管理技能。
 Leylines
 Show hidden stats 
 Recommended Support Gems /5 
 階級 寶石 
 1 增幅光環 I , 清晰 I , 活力 I 
 2 藥草學 I 
 3 增幅光環 II , 滿腔熱血 , 不屈之心 
 4 清晰 II , 活力 II 
 5 魔能氣場 
 Level Effect /40 
 等級 Requires 等級 當你位於地脈上時每秒失去 3.43 符文保護 
位於地脈上時無法恢復 符文保護 位於靈脈上時造成 10 %更多傷害 
 1 0 3.43 10 
 2 3 5.7 11 
 3 6 8.78 12 
 4 10 12.05 13 
 5 14 15.55 14 
 6 18 19.25 15 
 7 22 23.15 16 
 8 26 27.28 17 
 9 31 31.6 18 
 10 36 36.15 19 
 11 41 40.88 20 
 12 46 45.85 21 
 13 52 51.02 22 
 14 58 56.38 23 
 15 64 61.97 24 
 16 66 67.77 25 
 17 72 73.77 26 
 18 78 79.98 27 
 19 84 86.4 28 
 20 90 93.03 29 
 21 99.88 30 
 22 106.93 31 
 23 114.18 32 
 24 121.65 33 
 25 129.33 34 
 26 137.23 35 
 27 145.32 36 
 28 153.63 37 
 29 162.15 38 
 30 170.87 39 
 31 179.8 40 
 32 188.95 41 
 33 198.3 42 
 34 207.87 43 
 35 217.65 44 
 36 227.63 45 
 37 237.82 46 
 38 248.22 47 
 39 258.83 48 
 40 269.65 49 
 Id
 Leylines
 BaseType 
 地脈
 Class 
 技能寶石 
 TargetTypes
 任何
 Type
 OngoingSkill, 消耗保留, 增益, Persistent, AttackInPlace, 範圍
 ItemType
 Metadata/Items/Gems/SkillGemLeylines
 ActiveSkillsCode
 leylines
 Version history /3 
 版本 Changes 
 1.0.0 - 現在賦予「注能靈脈」技能，讓你看見地面上強大的地脈，站在上面可獲得暴擊球。
 - 地脈 ：現在擁有 20% 更多範圍效果（原為 +1 公尺半徑）。
 - 地脈 ：在寶石等級 1–20 級時，身處地脈上現在賦予造成 10–29% 更多傷害（原僅限法術傷害）。
 0.5.0 * 新增21 種卡爾葛技能，可透過遺物製作：意志轉換、意志斷片、苦澀衰亡、傳導符文、活體引爆、永恆行軍、爆炸轉化、往昔碎片、霜火新星、恐怖之柱、空無披甲、地脈、維里西姆強化、駁斥、卡爾葛遺物、推斥波動、符文緩衝、三曲爆發、維里西姆顯化與伏打電盾。
 0.4.0 - 「地脈法器」現在提供66點能量護盾（原為58）。
 Supported By /35 
 活力 I 階級: 1
 輔助 持續 的 增益效果 技能，使你在該技能啟動期間，可以獲得更多的生命回復。
 地脈 
 活力 II 階級: 4 (物品等級 45)
 輔助 持續 增益效果 的技能，使你在該技能啟動期間，可以獲得更多的生命回復。
 地脈 
 藥草學 I 階級: 2 (物品等級 16)
 輔助 持續 的 增益效果 技能，使你在該技能啟動期間，可以從 藥劑 獲得更多的生命恢復。
 地脈 
 藥草學 II 階級: 4 (物品等級 45)
 輔助 持續 增益效果 的技能，使你在該技能啟動期間，可以從 藥劑 獲得更多的生命恢復。
 地脈 
 食人 I 階級: 3 (物品等級 33)
 輔助 持續 的 增益效果 技能，使你在該技能啟動期間，可以透過擊殺目標恢復生命。
 地脈 
 食人 II 階級: 4 (物品等級 45)
 輔助 持續 增益效果 的技能，使你在該技能啟動期間，可以透過擊殺目標恢復生命。
 地脈 
 荊棘之皮 I 階級: 2 (物品等級 16)
 輔助 持續 增益效果 技能，使你在被輔助的技能啟動期間造成的 荊棘 傷害增加。
 地脈 
 荊棘之皮 II 階級: 4 (物品等級 45)
 輔助 持續 增益效果 技能，使你在被輔助的技能啟動期間造成的 荊棘 傷害增加。
 地脈 
 極惡打擊 I 階級: 2 (物品等級 16)
 輔助 持續 增益效果 技能，使你在被輔助的技能啟動期間，於 貧血 時造成的 攻擊 傷害增加。
 地脈 
 極惡打擊 II 階級: 4 (物品等級 45)
 輔助 持續 增益效果 技能，使你在被輔助的技能啟動期間，於 貧血 時造成的 攻擊 傷害增加。
 地脈 
 冷靜 階級: 3 (物品等級 33)
 輔助 持續 增益效果 技能，使被輔助的技能啟動期間施加在你身上的 點燃 持續時間縮短。
 地脈 
 烏特雷的出走 輔助擁有等級的技能，若被輔助的技能沒有搭配其他輔助寶石，則賦予其許多額外等級。
 地脈 
 烏特雷的徵兆 輔助可升級的技能，若被輔助的技能恰好搭配一顆其他輔助寶石，則賦予其額外等級。無法輔助無等級的技能。
 地脈 
 烏特雷的占卜術 輔助可升級的技能，若被輔助的技能恰好搭配兩顆其他輔助寶石，則賦予其額外等級。無法輔助無等級的技能。
 地脈 
 精準 I 階級: 1
 輔助 持續 的 增益效果 技能，使你在該技能啟動期間，可以獲得更多的 命中 值。
 地脈 
 精準 II 階級: 4 (物品等級 45)
 輔助 持續 的 增益效果 技能，使你在該技能啟動期間，可以獲得更多的 命中 值。
 地脈 
 滿腔熱血 階級: 3 (物品等級 33)
 輔助 持續 增益效果 技能，使被輔助的技能啟動期間施加在你身上的 冰凍 持續時間縮短。
 地脈 
 增幅光環 I 階級: 1
 輔助任何有範圍效果的技能，使其範圍擴大。
 地脈 
 增幅光環 II 階級: 3 (物品等級 33)
 輔助任何有範圍效果的技能，使其範圍擴大。
 地脈 
 集中範圍 階級: 1
 輔助任何有範圍效果的技能，使該範圍變得更小，但其造成的任何範圍傷害更高。
 地脈 
 清晰 I 階級: 1
 輔助 持續 的 增益效果 技能，使你在該技能啟動期間，可以獲得更多的魔力回復。
 地脈 
 清晰 II 階級: 4 (物品等級 45)
 輔助 持續 的 增益效果 技能，使你在該技能啟動期間，可以獲得更多的魔力回復。
 地脈 
 秘術 I 階級: 2 (物品等級 16)
 輔助 持續 增益效果 技能，使你在被輔助的技能啟動期間，於 能量護盾 全滿時增加造成的 法術 傷害。
 地脈 
 秘術 II 階級: 4 (物品等級 45)
 輔助 持續 增益效果 技能，使你在被輔助的技能啟動期間，於 能量護盾 全滿時增加造成的 法術 傷害。
 地脈 
 湧升流 I 輔助 持續 增益效果 技能，使你在被輔助的技能啟動期間，於魔力未滿時你的 召喚物 造成的傷害增加。
 地脈 
 湧升流 II 輔助 持續 增益效果 技能，使你在被輔助的技能啟動期間，於魔力未滿時你的 召喚物 造成的傷害增加。
 地脈 
 不屈之心 階級: 3 (物品等級 33)
 輔助 持續 增益效果 技能，使被輔助的技能啟動期間施加在你身上的 感電 持續時間縮短。
 地脈 
 阿茲里的共融 輔助 常駐 技能，使其 保留 生命而非 精魂 。無法輔助會創造 召喚物 的技能。
 地脈 
 魔能氣場 階級: 5 (物品等級 55)
 輔助 持續 增益效果 技能，使進入 貧魔 狀態時，在短時間內即使魔力不足，也不會阻止你施放 法術 或 觸發 。
 地脈 
 魁儡大師 I 階級: 2 (物品等級 16)
 輔助 持續 增益效果 技能，使你的 召喚物 在被輔助技能啟用期間 復甦 時，有機率獲得一層 魁儡大師 。
 地脈 
 魁儡大師 II 階級: 4 (物品等級 45)
 輔助 持續 增益效果 技能，使你的 召喚物 在被輔助技能啟用期間 復甦 時，有機率獲得一層 魁儡大師 。
 地脈 
 她的宣告 輔助 持續 的 增益效果 技能，使進入你 存在範圍 的目標在該技能啟動期間成為 被威嚇 狀態。
 地脈 
 神使之心 輔助 持續 的 增益效果 技能，使目標有機率以你的 抗性 為 90% 計算其 擊中傷害 ，該技能啟動期間生效。
 地脈 
 仲裁者的延伸 輔助 持續 的 增益效果 技能，使你在該技能啟動期間定期為你 存在範圍 內的友方賦予 守護 。
 地脈 
 治癒符文 輔助 持續 的 增益效果 技能，使你失去 符文保護 並根據失去的 符文保護 量治療附近的友方。治療量會在生命未滿的友方之間均分。
 地脈 
 SkillGemAscendancyLeylines "> 
 地脈 
 增益效果 
 持續 , 範圍效果 
 等級: (1 — 20) 
 保留: 30 精魂 
 需求: 等級 (1 — 90) 
 啟動時，定期在你附近顯現強烈符文能量的區域。站在其上會給予你強大的傷害加成，但會持續消耗你的 符文保護 。 符文保護 耗盡時，能量將會暫時消散。
 位於靈脈上時造成 (10 — 29) %更多傷害
 當你位於地脈上時每秒失去 (3.43 — 93.03) 符文保護 
位於地脈上時無法恢復 符文保護 
 地脈半徑為 1.6 公尺
 地脈會於消散後 8 秒重新顯現
 base deal no damage [1] 
 display statset hide usage stats [1] 
 skill desired amount override [1] 
 skill is infilitrator stolen kalguuran skill [1] 
 skill leylines density per myriad [60] 
 skill leylines minimum distance between leyline ground units [20] 
 skill leylines reveal radius [150] 
 來自品質的額外效果： 
 位於靈脈上時造成 (0 — 10) %更多傷害
 (0 — 20) %更多範圍效果 
 可以在技能面板管理技能。
 Leylines
 Show hidden stats 
 Recommended Support Gems /5 
 階級 寶石 
 1 增幅光環 I , 清晰 I , 活力 I 
 2 藥草學 I 
 3 增幅光環 II , 滿腔熱血 , 不屈之心 
 4 清晰 II , 活力 II 
 5 魔能氣場 
 來自 /1
 目標：卡迪根的熔爐 
 Level Effect /40 
 等級 Requires 等級 當你位於地脈上時每秒失去 3.43 符文保護 
位於地脈上時無法恢復 符文保護 位於靈脈上時造成 10 %更多傷害 
 1 0 3.43 10 
 2 3 5.7 11 
 3 6 8.78 12 
 4 10 12.05 13 
 5 14 15.55 14 
 6 18 19.25 15 
 7 22 23.15 16 
 8 26 27.28 17 
 9 31 31.6 18 
 10 36 36.15 19 
 11 41 40.88 20 
 12 46 45.85 21 
 13 52 51.02 22 
 14 58 56.38 23 
 15 64 61.97 24 
 16 66 67.77 25 
 17 72 73.77 26 
 18 78 79.98 27 
 19 84 86.4 28 
 20 90 93.03 29 
 21 99.88 30 
 22 106.93 31 
 23 114.18 32 
 24 121.65 33 
 25 129.33 34 
 26 137.23 35 
 27 145.32 36 
 28 153.63 37 
 29 162.15 38 
 30 170.87 39 
 31 179.8 40 
 32 188.95 41 
 33 198.3 42 
 34 207.87 43 
 35 217.65 44 
 36 227.63 45 
 37 237.82 46 
 38 248.22 47 
 39 258.83 48 
 40 269.65 49 
 Id
 AscendancyLeylines
 BaseType 
 地脈
 Class 
 技能寶石 
 TargetTypes
 任何
 Type
 OngoingSkill, 消耗保留, 增益, Persistent, AttackInPlace, 範圍
 ItemType
 Metadata/Items/Gem/SkillGemAscendancyLeylines
 ActiveSkillsCode
 leylines
 Version history /3 
 版本 Changes 
 1.0.0 - 現在賦予「注能靈脈」技能，讓你看見地面上強大的地脈，站在上面可獲得暴擊球。
 - 地脈 ：現在擁有 20% 更多範圍效果（原為 +1 公尺半徑）。
 - 地脈 ：在寶石等級 1–20 級時，身處地脈上現在賦予造成 10–29% 更多傷害（原僅限法術傷害）。
 0.5.0 * 新增21 種卡爾葛技能，可透過遺物製作：意志轉換、意志斷片、苦澀衰亡、傳導符文、活體引爆、永恆行軍、爆炸轉化、往昔碎片、霜火新星、恐怖之柱、空無披甲、地脈、維里西姆強化、駁斥、卡爾葛遺物、推斥波動、符文緩衝、三曲爆發、維里西姆顯化與伏打電盾。
 0.4.0 - 「地脈法器」現在提供66點能量護盾（原為58）。
 Supported By /35 
 活力 I 階級: 1
 輔助 持續 的 增益效果 技能，使你在該技能啟動期間，可以獲得更多的生命回復。
 地脈 
 活力 II 階級: 4 (物品等級 45)
 輔助 持續 增益效果 的技能，使你在該技能啟動期間，可以獲得更多的生命回復。
 地脈 
 藥草學 I 階級: 2 (物品等級 16)
 輔助 持續 的 增益效果 技能，使你在該技能啟動期間，可以從 藥劑 獲得更多的生命恢復。
 地脈 
 藥草學 II 階級: 4 (物品等級 45)
 輔助 持續 增益效果 的技能，使你在該技能啟動期間，可以從 藥劑 獲得更多的生命恢復。
 地脈 
 食人 I 階級: 3 (物品等級 33)
 輔助 持續 的 增益效果 技能，使你在該技能啟動期間，可以透過擊殺目標恢復生命。
 地脈 
 食人 II 階級: 4 (物品等級 45)
 輔助 持續 增益效果 的技能，使你在該技能啟動期間，可以透過擊殺目標恢復生命。
 地脈 
 荊棘之皮 I 階級: 2 (物品等級 16)
 輔助 持續 增益效果 技能，使你在被輔助的技能啟動期間造成的 荊棘 傷害增加。
 地脈 
 荊棘之皮 II 階級: 4 (物品等級 45)
 輔助 持續 增益效果 技能，使你在被輔助的技能啟動期間造成的 荊棘 傷害增加。
 地脈 
 極惡打擊 I 階級: 2 (物品等級 16)
 輔助 持續 增益效果 技能，使你在被輔助的技能啟動期間，於 貧血 時造成的 攻擊 傷害增加。
 地脈 
 極惡打擊 II 階級: 4 (物品等級 45)
 輔助 持續 增益效果 技能，使你在被輔助的技能啟動期間，於 貧血 時造成的 攻擊 傷害增加。
 地脈 
 冷靜 階級: 3 (物品等級 33)
 輔助 持續 增益效果 技能，使被輔助的技能啟動期間施加在你身上的 點燃 持續時間縮短。
 地脈 
 烏特雷的出走 輔助擁有等級的技能，若被輔助的技能沒有搭配其他輔助寶石，則賦予其許多額外等級。
 地脈 
 烏特雷的徵兆 輔助可升級的技能，若被輔助的技能恰好搭配一顆其他輔助寶石，則賦予其額外等級。無法輔助無等級的技能。
 地脈 
 烏特雷的占卜術 輔助可升級的技能，若被輔助的技能恰好搭配兩顆其他輔助寶石，則賦予其額外等級。無法輔助無等級的技能。
 地脈 
 精準 I 階級: 1
 輔助 持續 的 增益效果 技能，使你在該技能啟動期間，可以獲得更多的 命中 值。
 地脈 
 精準 II 階級: 4 (物品等級 45)
 輔助 持續 的 增益效果 技能，使你在該技能啟動期間，可以獲得更多的 命中 值。
 地脈 
 滿腔熱血 階級: 3 (物品等級 33)
 輔助 持續 增益效果 技能，使被輔助的技能啟動期間施加在你身上的 冰凍 持續時間縮短。
 地脈 
 增幅光環 I 階級: 1
 輔助任何有範圍效果的技能，使其範圍擴大。
 地脈 
 增幅光環 II 階級: 3 (物品等級 33)
 輔助任何有範圍效果的技能，使其範圍擴大。
 地脈 
 集中範圍 階級: 1
 輔助任何有範圍效果的技能，使該範圍變得更小，但其造成的任何範圍傷害更高。
 地脈 
 清晰 I 階級: 1
 輔助 持續 的 增益效果 技能，使你在該技能啟動期間，可以獲得更多的魔力回復。
 地脈 
 清晰 II 階級: 4 (物品等級 45)
 輔助 持續 的 增益效果 技能，使你在該技能啟動期間，可以獲得更多的魔力回復。
 地脈 
 秘術 I 階級: 2 (物品等級 16)
 輔助 持續 增益效果 技能，使你在被輔助的技能啟動期間，於 能量護盾 全滿時增加造成的 法術 傷害。
 地脈 
 秘術 II 階級: 4 (物品等級 45)
 輔助 持續 增益效果 技能，使你在被輔助的技能啟動期間，於 能量護盾 全滿時增加造成的 法術 傷害。
 地脈 
 湧升流 I 輔助 持續 增益效果 技能，使你在被輔助的技能啟動期間，於魔力未滿時你的 召喚物 造成的傷害增加。
 地脈 
 湧升流 II 輔助 持續 增益效果 技能，使你在被輔助的技能啟動期間，於魔力未滿時你的 召喚物 造成的傷害增加。
 地脈 
 不屈之心 階級: 3 (物品等級 33)
 輔助 持續 增益效果 技能，使被輔助的技能啟動期間施加在你身上的 感電 持續時間縮短。
 地脈 
 阿茲里的共融 輔助 常駐 技能，使其 保留 生命而非 精魂 。無法輔助會創造 召喚物 的技能。
 地脈 
 魔能氣場 階級: 5 (物品等級 55)
 輔助 持續 增益效果 技能，使進入 貧魔 狀態時，在短時間內即使魔力不足，也不會阻止你施放 法術 或 觸發 。
 地脈 
 魁儡大師 I 階級: 2 (物品等級 16)
 輔助 持續 增益效果 技能，使你的 召喚物 在被輔助技能啟用期間 復甦 時，有機率獲得一層 魁儡大師 。
 地脈 
 魁儡大師 II 階級: 4 (物品等級 45)
 輔助 持續 增益效果 技能，使你的 召喚物 在被輔助技能啟用期間 復甦 時，有機率獲得一層 魁儡大師 。
 地脈 
 她的宣告 輔助 持續 的 增益效果 技能，使進入你 存在範圍 的目標在該技能啟動期間成為 被威嚇 狀態。
 地脈 
 神使之心 輔助 持續 的 增益效果 技能，使目標有機率以你的 抗性 為 90% 計算其 擊中傷害 ，該技能啟動期間生效。
 地脈 
 仲裁者的延伸 輔助 持續 的 增益效果 技能，使你在該技能啟動期間定期為你 存在範圍 內的友方賦予 守護 。
 地脈 
 治癒符文 輔助 持續 的 增益效果 技能，使你失去 符文保護 並根據失去的 符文保護 量治療附近的友方。治療量會在生命未滿的友方之間均分。
 地脈 
 符形組合 /2 
 地脈 (Level 20) Lv70+ 
 地脈 Lv65-74 
 Edit 
 Wikis Content is available under CC BY-NC-SA 3.0 unless otherwise noted.
 Sites
 poedb.tw 
 tlidb.com 
 poe2db.tw 
 paldb.cc 
 News
 GGG Tracker 
 Concurrent Players 
 About Site
 Privacy 
 Patreon 
 Community
 編年史 Discord 
 /u/chuanhsing 
 Copyright &copy; 2014-2026 流亡2編年史.
```

## English

```text
SkillGemLeylines "> 
 Leylines 
 Buff 
 Persistent , AoE 
 Level: (1 — 20) 
 Reservation: 30 Spirit 
 Requires: Level (1 — 90) 
 While active, areas of intense runic energy are revealed to you. Standing over them grants you a powerful damage boost but constantly drains your Runic Ward . Running out of Runic Ward causes the energy to temporarily dissipate.
 Deal (10 — 29) % more damage while on a Leyline
 Lose (3.43 — 93.03) Runic Ward per second while on a Leyline
Cannot Recover Runic Ward while on a Leyline
 Leyline radius is 1.6 metres
 Leylines reappear 8 seconds after dissipating
 base deal no damage [1] 
 display statset hide usage stats [1] 
 skill leylines density per myriad [60] 
 skill leylines minimum distance between leyline ground units [20] 
 skill leylines reveal radius [150] 
 Additional Effects From Quality: 
 Deal (0 — 10) % more damage while on a Leyline
 (0 — 20) % more Area of Effect 
 Skills can be managed in the Skills Panel.
 Show hidden stats 
 Recommended Support Gems /5 
 Tier Gems 
 1 Magnified Area I , Clarity I , Vitality I 
 2 Herbalism I 
 3 Magnified Area II , Warm Blooded , Strong Hearted 
 4 Clarity II , Vitality II 
 5 Atmospheric Mana 
 Level Effect /40 
 Level Requires Level Lose 3.43 Runic Ward per second while on a Leyline
Cannot Recover Runic Ward while on a Leyline Deal 10 % more damage while on a Leyline 
 1 0 3.43 10 
 2 3 5.7 11 
 3 6 8.78 12 
 4 10 12.05 13 
 5 14 15.55 14 
 6 18 19.25 15 
 7 22 23.15 16 
 8 26 27.28 17 
 9 31 31.6 18 
 10 36 36.15 19 
 11 41 40.88 20 
 12 46 45.85 21 
 13 52 51.02 22 
 14 58 56.38 23 
 15 64 61.97 24 
 16 66 67.77 25 
 17 72 73.77 26 
 18 78 79.98 27 
 19 84 86.4 28 
 20 90 93.03 29 
 21 99.88 30 
 22 106.93 31 
 23 114.18 32 
 24 121.65 33 
 25 129.33 34 
 26 137.23 35 
 27 145.32 36 
 28 153.63 37 
 29 162.15 38 
 30 170.87 39 
 31 179.8 40 
 32 188.95 41 
 33 198.3 42 
 34 207.87 43 
 35 217.65 44 
 36 227.63 45 
 37 237.82 46 
 38 248.22 47 
 39 258.83 48 
 40 269.65 49 
 Id
 Leylines
 BaseType 
 Leylines
 Class 
 Skill Gems 
 TargetTypes
 Any
 Type
 OngoingSkill, HasReservation, Buff, Persistent, AttackInPlace, Area
 ItemType
 Metadata/Items/Gems/SkillGemLeylines
 ActiveSkillsCode
 leylines
 Version history /2 
 Version Changes 
 1.0.0 - Now grants Power Leylines Skill, which allow you to see powerful leylines on the ground which grant you power charges for standing on them
 - Leylines : Now has 20% more Area of Effect (previously +1m to Radius).
 - Leylines : Now grants Deal 10-29% more Damage while on a Leyline at gem levels 1-20 (previously just Spell Damage).
 0.5.0 * Added 21 Kalguuran Skills that can be crafted from Remnants: Animus Exchange, Animus Splinters, Bitter Dead, Conductive Runes, Detonate Living, Eternal March, Explosive Transmutation, Fragments of the Past, Frostflame Nova, Grim Pillars, Hollow Shell, Leylines, Powered by Verisium, Refutation, Remnants of Kalguur, Repulsion, Runic Reprieve, Skyfall, Triskelion Cascade, Verisium Manifestations, and Voltaic Barrier.
 * Added 21 Kalguuran Skills that can be crafted from Remnants: Animus Exchange, Animus Splinters, Bitter Dead, Conductive Runes, Detonate Living, Eternal March, Explosive Transmutation, Fragments of the Past, Frostflame Nova, Grim Pillars, Hollow Shell, Leylines, Powered by Verisium, Rain of Blades, Refutation, Remnants of Kalguur, Repulsion, Runic Reprieve, Skyfall, Triskelion Cascade, Verisium Manifestations, Voltaic Barrier, and Wardbound Minions.
 Supported By /35 
 Vitality I Tier: 1
 Supports Persistent Buff Skills, causing you to gain Life Regeneration while the Skill is active.
 Leylines 
 Vitality II Tier: 4 (Item Level 45)
 Supports Persistent Buff Skills, causing you to gain Life Regeneration while the Skill is active.
 Leylines 
 Herbalism I Tier: 2 (Item Level 16)
 Supports Persistent Buff Skills, causing you to gain increased Life recovery from Flasks while the Skill is active.
 Leylines 
 Herbalism II Tier: 4 (Item Level 45)
 Supports Persistent Buff Skills, causing you to gain increased Life recovery from Flasks while the Skill is active.
 Leylines 
 Cannibalism I Tier: 3 (Item Level 33)
 Supports Persistent Buff Skills, causing you to recover Life on kill while the Skill is active.
 Leylines 
 Cannibalism II Tier: 4 (Item Level 45)
 Supports Persistent Buff Skills, causing you to recover Life on kill while the Skill is active.
 Leylines 
 Thornskin I Tier: 2 (Item Level 16)
 Supports Persistent Buff Skills, causing you to deal increased Thorns damage while the Supported Skill is active.
 Leylines 
 Thornskin II Tier: 4 (Item Level 45)
 Supports Persistent Buff Skills, causing you to deal increased Thorns damage while the Supported Skill is active.
 Leylines 
 Direstrike I Tier: 2 (Item Level 16)
 Supports Persistent Buff Skills, causing you to deal increased Attack damage while on Low Life while the Supported Skill is active.
 Leylines 
 Direstrike II Tier: 4 (Item Level 45)
 Supports Persistent Buff Skills, causing you to deal increased Attack damage while on Low Life while the Supported Skill is active.
 Leylines 
 Cool Headed Tier: 3 (Item Level 33)
 Supports Persistent Buff Skills, causing Ignite applied to you to last for a shorter duration while the Supported Skill is active.
 Leylines 
 Uhtred's Exodus Supports Skills which have levels, granting them many additional levels as long as no other Support Gems are Supporting the Skill.
 Leylines 
 Uhtred's Omen Supports Skills which have levels, granting them many additional levels as long as exactly one other Support Gem is Supporting the Skill.
 Leylines 
 Uhtred's Augury Supports Skills which have levels, granting them many additional levels as long as exactly two other Support Gems are Supporting the Skill.
 Leylines 
 Precision I Tier: 1
 Supports Persistent Buff Skills, causing you to gain increased Accuracy while the Skill is active.
 Leylines 
 Precision II Tier: 4 (Item Level 45)
 Supports Persistent Buff Skills, causing you to gain increased Accuracy while the Skill is active.
 Leylines 
 Warm Blooded Tier: 3 (Item Level 33)
 Supports Persistent Buff Skills, causing Freeze applied to you to last for a shorter duration while the Supported Skill is active.
 Leylines 
 Magnified Area I Tier: 1
 Supports any Skill with an area of effect, making it larger.
 Leylines 
 Magnified Area II Tier: 3 (Item Level 33)
 Supports any Skill with an area of effect, making it larger.
 Leylines 
 Concentrated Area Tier: 1
 Supports any Skill with an area of effect, causing that area to be smaller but any area damage it deals to be higher.
 Leylines 
 Clarity I Tier: 1
 Supports Persistent Buff Skills, causing you to gain increased Mana Regeneration while the Skill is active.
 Leylines 
 Clarity II Tier: 4 (Item Level 45)
 Supports Persistent Buff Skills, causing you to gain increased Mana Regeneration while the Skill is active.
 Leylines 
 Mysticism I Tier: 2 (Item Level 16)
 Supports Persistent Buff Skills, causing you to deal more Spell damage while on full Energy Shield while the Supported Skill is active.
 Leylines 
 Mysticism II Tier: 4 (Item Level 45)
 Supports Persistent Buff Skills, causing you to deal more Spell damage while on full Energy Shield while the Supported Skill is active.
 Leylines 
 Upwelling I Supports Persistent Buff Skills, causing your Minions to deal increased damage while you are not on full Mana while the Supported Skill is active.
 Leylines 
 Upwelling II Supports Persistent Buff Skills, causing your Minions to deal increased damage while you are not on full Mana while the Supported Skill is active.
 Leylines 
 Strong Hearted Tier: 3 (Item Level 33)
 Supports Persistent Buff Skills, causing Shock applied to you to last for a shorter duration while the Supported Skill is active.
 Leylines 
 Atziri's Communion Supports Persistent Skills, making them Reserve Life instead of Spirit . Cannot Support Skills which create Minions .
 Leylines 
 Atmospheric Mana Tier: 5 (Item Level 55)
 Supports Persistent Buff Skills, causing reaching Low Mana to cause insufficient Mana to not prevent your Spell casts or Triggers for a short duration.
 Leylines 
 Puppet Master I Tier: 2 (Item Level 16)
 Supports Persistent Buff Skills, granting you a chance to gain a Puppet Master stack when one of your Minions is Revived while the Supported Skill is active.
 Leylines 
 Puppet Master II Tier: 4 (Item Level 45)
 Supports Persistent Buff Skills, granting you a chance to gain a Puppet Master stack when one of your Minions is Revived while the Supported Skill is active.
 Leylines 
 Her Declaration Supports Persistent Buff Skills, causing targets that enter your Presence to become Intimidated while the Skill is active.
 Leylines 
 Seraph's Heart Supports Persistent Buff Skills, providing a chance for targets to calculate their Hits as though your Resistances were 90% while the Skill is active.
 Leylines 
 Arbiter's Reach Supports Persistent Buff Skills, causing you periodically grant Guard to allies in your Presence while the Skill is active.
 Leylines 
 Healing Runes Supports Persistent Buff Skills, causing you to lose Runic Ward and heal nearby allies based on the Ward lost. Healing done is split between allies who are not on full Life.
 Leylines 
 SkillGemAscendancyLeylines "> 
 Leylines 
 Buff 
 Persistent , AoE 
 Level: (1 — 20) 
 Reservation: 30 Spirit 
 Requires: Level (1 — 90) 
 While active, areas of intense runic energy are revealed to you. Standing over them grants you a powerful damage boost but constantly drains your Runic Ward . Running out of Runic Ward causes the energy to temporarily dissipate.
 Deal (10 — 29) % more damage while on a Leyline
 Lose (3.43 — 93.03) Runic Ward per second while on a Leyline
Cannot Recover Runic Ward while on a Leyline
 Leyline radius is 1.6 metres
 Leylines reappear 8 seconds after dissipating
 base deal no damage [1] 
 display statset hide usage stats [1] 
 skill desired amount override [1] 
 skill is infilitrator stolen kalguuran skill [1] 
 skill leylines density per myriad [60] 
 skill leylines minimum distance between leyline ground units [20] 
 skill leylines reveal radius [150] 
 Additional Effects From Quality: 
 Deal (0 — 10) % more damage while on a Leyline
 (0 — 20) % more Area of Effect 
 Skills can be managed in the Skills Panel.
 Show hidden stats 
 Recommended Support Gems /5 
 Tier Gems 
 1 Magnified Area I , Clarity I , Vitality I 
 2 Herbalism I 
 3 Magnified Area II , Warm Blooded , Strong Hearted 
 4 Clarity II , Vitality II 
 5 Atmospheric Mana 
 From /1
 Target: Cadigan's Forge 
 Level Effect /40 
 Level Requires Level Lose 3.43 Runic Ward per second while on a Leyline
Cannot Recover Runic Ward while on a Leyline Deal 10 % more damage while on a Leyline 
 1 0 3.43 10 
 2 3 5.7 11 
 3 6 8.78 12 
 4 10 12.05 13 
 5 14 15.55 14 
 6 18 19.25 15 
 7 22 23.15 16 
 8 26 27.28 17 
 9 31 31.6 18 
 10 36 36.15 19 
 11 41 40.88 20 
 12 46 45.85 21 
 13 52 51.02 22 
 14 58 56.38 23 
 15 64 61.97 24 
 16 66 67.77 25 
 17 72 73.77 26 
 18 78 79.98 27 
 19 84 86.4 28 
 20 90 93.03 29 
 21 99.88 30 
 22 106.93 31 
 23 114.18 32 
 24 121.65 33 
 25 129.33 34 
 26 137.23 35 
 27 145.32 36 
 28 153.63 37 
 29 162.15 38 
 30 170.87 39 
 31 179.8 40 
 32 188.95 41 
 33 198.3 42 
 34 207.87 43 
 35 217.65 44 
 36 227.63 45 
 37 237.82 46 
 38 248.22 47 
 39 258.83 48 
 40 269.65 49 
 Id
 AscendancyLeylines
 BaseType 
 Leylines
 Class 
 Skill Gems 
 TargetTypes
 Any
 Type
 OngoingSkill, HasReservation, Buff, Persistent, AttackInPlace, Area
 ItemType
 Metadata/Items/Gem/SkillGemAscendancyLeylines
 ActiveSkillsCode
 leylines
 Version history /2 
 Version Changes 
 1.0.0 - Now grants Power Leylines Skill, which allow you to see powerful leylines on the ground which grant you power charges for standing on them
 - Leylines : Now has 20% more Area of Effect (previously +1m to Radius).
 - Leylines : Now grants Deal 10-29% more Damage while on a Leyline at gem levels 1-20 (previously just Spell Damage).
 0.5.0 * Added 21 Kalguuran Skills that can be crafted from Remnants: Animus Exchange, Animus Splinters, Bitter Dead, Conductive Runes, Detonate Living, Eternal March, Explosive Transmutation, Fragments of the Past, Frostflame Nova, Grim Pillars, Hollow Shell, Leylines, Powered by Verisium, Refutation, Remnants of Kalguur, Repulsion, Runic Reprieve, Skyfall, Triskelion Cascade, Verisium Manifestations, and Voltaic Barrier.
 * Added 21 Kalguuran Skills that can be crafted from Remnants: Animus Exchange, Animus Splinters, Bitter Dead, Conductive Runes, Detonate Living, Eternal March, Explosive Transmutation, Fragments of the Past, Frostflame Nova, Grim Pillars, Hollow Shell, Leylines, Powered by Verisium, Rain of Blades, Refutation, Remnants of Kalguur, Repulsion, Runic Reprieve, Skyfall, Triskelion Cascade, Verisium Manifestations, Voltaic Barrier, and Wardbound Minions.
 Supported By /35 
 Vitality I Tier: 1
 Supports Persistent Buff Skills, causing you to gain Life Regeneration while the Skill is active.
 Leylines 
 Vitality II Tier: 4 (Item Level 45)
 Supports Persistent Buff Skills, causing you to gain Life Regeneration while the Skill is active.
 Leylines 
 Herbalism I Tier: 2 (Item Level 16)
 Supports Persistent Buff Skills, causing you to gain increased Life recovery from Flasks while the Skill is active.
 Leylines 
 Herbalism II Tier: 4 (Item Level 45)
 Supports Persistent Buff Skills, causing you to gain increased Life recovery from Flasks while the Skill is active.
 Leylines 
 Cannibalism I Tier: 3 (Item Level 33)
 Supports Persistent Buff Skills, causing you to recover Life on kill while the Skill is active.
 Leylines 
 Cannibalism II Tier: 4 (Item Level 45)
 Supports Persistent Buff Skills, causing you to recover Life on kill while the Skill is active.
 Leylines 
 Thornskin I Tier: 2 (Item Level 16)
 Supports Persistent Buff Skills, causing you to deal increased Thorns damage while the Supported Skill is active.
 Leylines 
 Thornskin II Tier: 4 (Item Level 45)
 Supports Persistent Buff Skills, causing you to deal increased Thorns damage while the Supported Skill is active.
 Leylines 
 Direstrike I Tier: 2 (Item Level 16)
 Supports Persistent Buff Skills, causing you to deal increased Attack damage while on Low Life while the Supported Skill is active.
 Leylines 
 Direstrike II Tier: 4 (Item Level 45)
 Supports Persistent Buff Skills, causing you to deal increased Attack damage while on Low Life while the Supported Skill is active.
 Leylines 
 Cool Headed Tier: 3 (Item Level 33)
 Supports Persistent Buff Skills, causing Ignite applied to you to last for a shorter duration while the Supported Skill is active.
 Leylines 
 Uhtred's Exodus Supports Skills which have levels, granting them many additional levels as long as no other Support Gems are Supporting the Skill.
 Leylines 
 Uhtred's Omen Supports Skills which have levels, granting them many additional levels as long as exactly one other Support Gem is Supporting the Skill.
 Leylines 
 Uhtred's Augury Supports Skills which have levels, granting them many additional levels as long as exactly two other Support Gems are Supporting the Skill.
 Leylines 
 Precision I Tier: 1
 Supports Persistent Buff Skills, causing you to gain increased Accuracy while the Skill is active.
 Leylines 
 Precision II Tier: 4 (Item Level 45)
 Supports Persistent Buff Skills, causing you to gain increased Accuracy while the Skill is active.
 Leylines 
 Warm Blooded Tier: 3 (Item Level 33)
 Supports Persistent Buff Skills, causing Freeze applied to you to last for a shorter duration while the Supported Skill is active.
 Leylines 
 Magnified Area I Tier: 1
 Supports any Skill with an area of effect, making it larger.
 Leylines 
 Magnified Area II Tier: 3 (Item Level 33)
 Supports any Skill with an area of effect, making it larger.
 Leylines 
 Concentrated Area Tier: 1
 Supports any Skill with an area of effect, causing that area to be smaller but any area damage it deals to be higher.
 Leylines 
 Clarity I Tier: 1
 Supports Persistent Buff Skills, causing you to gain increased Mana Regeneration while the Skill is active.
 Leylines 
 Clarity II Tier: 4 (Item Level 45)
 Supports Persistent Buff Skills, causing you to gain increased Mana Regeneration while the Skill is active.
 Leylines 
 Mysticism I Tier: 2 (Item Level 16)
 Supports Persistent Buff Skills, causing you to deal more Spell damage while on full Energy Shield while the Supported Skill is active.
 Leylines 
 Mysticism II Tier: 4 (Item Level 45)
 Supports Persistent Buff Skills, causing you to deal more Spell damage while on full Energy Shield while the Supported Skill is active.
 Leylines 
 Upwelling I Supports Persistent Buff Skills, causing your Minions to deal increased damage while you are not on full Mana while the Supported Skill is active.
 Leylines 
 Upwelling II Supports Persistent Buff Skills, causing your Minions to deal increased damage while you are not on full Mana while the Supported Skill is active.
 Leylines 
 Strong Hearted Tier: 3 (Item Level 33)
 Supports Persistent Buff Skills, causing Shock applied to you to last for a shorter duration while the Supported Skill is active.
 Leylines 
 Atziri's Communion Supports Persistent Skills, making them Reserve Life instead of Spirit . Cannot Support Skills which create Minions .
 Leylines 
 Atmospheric Mana Tier: 5 (Item Level 55)
 Supports Persistent Buff Skills, causing reaching Low Mana to cause insufficient Mana to not prevent your Spell casts or Triggers for a short duration.
 Leylines 
 Puppet Master I Tier: 2 (Item Level 16)
 Supports Persistent Buff Skills, granting you a chance to gain a Puppet Master stack when one of your Minions is Revived while the Supported Skill is active.
 Leylines 
 Puppet Master II Tier: 4 (Item Level 45)
 Supports Persistent Buff Skills, granting you a chance to gain a Puppet Master stack when one of your Minions is Revived while the Supported Skill is active.
 Leylines 
 Her Declaration Supports Persistent Buff Skills, causing targets that enter your Presence to become Intimidated while the Skill is active.
 Leylines 
 Seraph's Heart Supports Persistent Buff Skills, providing a chance for targets to calculate their Hits as though your Resistances were 90% while the Skill is active.
 Leylines 
 Arbiter's Reach Supports Persistent Buff Skills, causing you periodically grant Guard to allies in your Presence while the Skill is active.
 Leylines 
 Healing Runes Supports Persistent Buff Skills, causing you to lose Runic Ward and heal nearby allies based on the Ward lost. Healing done is split between allies who are not on full Life.
 Leylines 
 Runeshape Combinations /2 
 Leylines (Level 20) Lv70+ 
 Leylines Lv65-74 
 Edit 
 Wikis Content is available under CC BY-NC-SA 3.0 unless otherwise noted.
 Sites
 poedb.tw 
 tlidb.com 
 poe2db.tw 
 paldb.cc 
 News
 GGG Tracker 
 Concurrent Players 
 About Site
 Privacy 
 Disclaimers 
 Patreon 
 Community
 /u/chuanhsing 
 Copyright &copy; 2014-2026 PoE2DB.
```
