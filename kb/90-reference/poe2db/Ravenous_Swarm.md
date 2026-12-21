# 貪婪蟲群 / Ravenous Swarm

> 來源 https://poe2db.tw/tw/Ravenous_Swarm · 擷取 2026-12-21T01:09:47.075Z

**說明:** 啟動期間且存在敵人時，會從你的體內湧出蟲群追擊附近敵人。蟲群為無法做為目標的召喚物，會攻擊敵人，使其中毒並破壞其護甲。

**Description:** While active and enemies are present, swarms of insects emerge from your body to pursue nearby enemies. The swarms are untargetable Minions that Attack enemies poisoning them and Breaking their Armour.

## 繁中內容

```text
SkillGemRavenousSwarm "> 
 貪婪蟲群 
 增益效果 
 召喚物 , 持續 , 物理 , 混沌 , 持續時間 
 階級: 4 
 等級: (4 — 20) 
 保留: 30 精魂 
 需求: 等級 (10 — 90) , (21 — 157) 智慧 
 啟動期間且存在敵人時，會從你的體內湧出蟲群追擊附近敵人。蟲群為無法做為目標的 召喚物 ，會 攻擊 敵人，使其 中毒 並 破壞 其 護甲 。
 蟲群 攻擊 你周圍 4 公尺內的敵人
 每 0.5 秒生成一個新的蟲群
 影響冷卻時間恢復率的詞綴會同時套用至
蟲群的生成頻率
 召喚 (3 — 5) 群集
 display statset no hit damage [1] 
 來自品質的額外效果： 
 +(0 — 1) 公尺蟲群 攻擊 範圍
 每 (0 — -2) 秒生成一個新的蟲群 
 可以在技能面板管理技能。
 Ravenous Swarm
 Show hidden stats 
 Recommended Support Gems /5 
 階級 寶石 
 1 衰敗 , 遞增之毒 , 護甲破壞者 I 
 2 癱瘓 , 打破忍耐 , 致命毒藥 I 
 3 護甲破壞者 II , 極速苦痛 II , 割除 
 4 疾速攻擊 II , 致命毒藥 II , 撲殺 I 
 5 盛怒 III , 混沌專精 , 撲殺 II 
 來自 /2
 悼亡護身符 · 未切割的精魂寶石（等級 4） 
 Level Effect /37 
 等級 Requires 等級 智慧 召喚 3 群集 Minion Level 
 4 10 21 3 8 
 5 14 28 3 10 
 6 18 35 3 12 
 7 22 41 3 14 
 8 26 48 3 16 
 9 31 57 4 18 
 10 36 65 4 20 
 11 41 74 4 22 
 12 46 82 4 24 
 13 52 92 4 26 
 14 58 103 4 28 
 15 64 113 4 30 
 16 66 116 4 32 
 17 72 126 5 34 
 18 78 137 5 36 
 19 84 147 5 38 
 20 90 157 5 40 
 21 5 42 
 22 5 44 
 23 5 46 
 24 5 48 
 25 6 50 
 26 6 52 
 27 6 54 
 28 6 56 
 29 6 58 
 30 6 60 
 31 6 62 
 32 6 64 
 33 7 66 
 34 7 68 
 35 7 70 
 36 7 72 
 37 7 74 
 38 7 76 
 39 7 78 
 40 7 80 
 關鍵字
 冷卻 , Minion , 恢復 , 護甲值 , 詞綴 , 護甲值破壞 
 Id
 RavenousSwarm
 BaseType 
 貪婪蟲群
 Class 
 技能寶石 
 TargetTypes
 任何
 Type
 增益, 消耗保留, OngoingSkill, Persistent, Limit, 持續時間, 召喚物, 創造召喚物, 物理, 混沌, AttackInPlace, AffectedByCooldownRate, ReserveInAllSets
 ItemType
 Metadata/Items/Gem/SkillGemRavenousSwarm
 ActiveSkillsCode
 ravenous_swarm
 Version history /5 
 版本 Changes 
 1.0.0B * 修正了若你的武器帶有「+寶石等級」來源，會導致「貪婪蟲群」停止攻擊的問題。
 1.0.0 - 貪婪蟲群 ：蟲群現在的攻擊速度加快 40%，且不再於持續時間結束後消失。
 0.5.0 * 「 貪婪蟲群 」：現在擁有「冷卻時間回復率修正也適用於蟲群生成頻率」。
 0.4.0 - 修正了一個錯誤：「貪婪蟲群」未正確顯示可用的蟲群上限。
 0.3.0 - 新增智慧持續增益寶石——貪婪蜂群：啟動時，若自身周圍存在敵人，將會從身上召喚追擊敵人的貪婪蟲群。這些蟲群為無法被指定的召喚物，且會週期性的攻擊並使蟲群範圍內的敵人中毒。
 Supported By /317 
 火焰同調 階級: 1
 輔助任何會 擊中 的技能，使其 獲得 火焰 傷害，但造成更少 冰冷 和 閃電 傷害。
 貪婪蟲群 
 效率 I 階級: 1
 輔助任何擁有消耗的技能，使其使用所需的消耗減少。無法輔助保留 精魂 的技能。
 貪婪蟲群 
 效率 II 階級: 4 (物品等級 45)
 輔助任何技能，使其使用消耗減少。無法輔助保留 精魂 的技能。
 貪婪蟲群 
 擊退 階級: 3 (物品等級 33)
 輔助任何會 擊中 的技能，使其 擊退 目標。
 貪婪蟲群 
 生命偷取 I 階級: 2 (物品等級 16)
 輔助會 擊中 的 攻擊 ，使其 物理 傷害 偷取 生命。
 貪婪蟲群 
 生命偷取 II 階級: 3 (物品等級 33)
 輔助會 擊中 的 攻擊 ，使其 物理 傷害 偷取 生命。
 貪婪蟲群 
 生命偷取 III 階級: 5 (物品等級 55)
 輔助 攻擊 技能，使其 物理 傷害可以 偷取 生命，且此方法獲得的 偷取 不會在滿血時被移除。
 貪婪蟲群 
 沉重揮擊 階級: 4 (物品等級 45)
 輔助 近戰 攻擊 技能，增強其 物理 傷害，但犧牲 攻擊 速度。
 貪婪蟲群 
 嗜血 輔助會 擊中 的 近戰 攻擊 技能，使其對 流血 的目標造成更多傷害，但技能不再能夠造成 流血 。
 貪婪蟲群 
 火焰穿透 II 輔助任何會 擊中 敵人的技能，使 擊中 無視敵人的 火焰 抗性。
 貪婪蟲群 
 流血 I 輔助任何會 擊中 目標的技能，有一定機率造成 流血 。
 貪婪蟲群 
 流血 II 輔助任何會 擊中 目標的技能，有一定機率造成 流血 。
 貪婪蟲群 
 流血 III 輔助任何會 擊中 目標的技能，使其造成 流血 。
 貪婪蟲群 
 流血 IV 輔助任何會 擊中 的技能，使其對 流血 目標造成更多 近戰 物理 傷害，但自身無法造成 流血 。被輔助的技能也會在 擊中 時造成 切割 。
 貪婪蟲群 
 犧牲 階級: 3 (物品等級 33)
 輔助 攻擊 ，使它們對處於 點燃 狀態的敵人造成額外 火焰 傷害，但使它們自身無法 點燃 敵人。
 貪婪蟲群 
 野性殘暴 I 階級: 1
 輔助任何造成傷害的技能，犧牲所有其他 傷害類型 提高其 物理 傷害。
 貪婪蟲群 
 野性殘暴 II 階級: 2 (物品等級 16)
 輔助任何造成傷害的技能，犧牲所有其他 傷害類型 提高其 物理 傷害。
 貪婪蟲群 
 純粹殘暴 階級: 5 (物品等級 55)
 輔助任何造成傷害的技能，犧牲所有其他 傷害類型 來提升其 物理 傷害。
 貪婪蟲群 
 盛怒 I 階級: 1
 輔助 近戰 攻擊 ，使其在 擊中 時賦予 盛怒 。
 貪婪蟲群 
 盛怒 II 階級: 4 (物品等級 45)
 輔助 近戰 攻擊 ，使其在 擊中 時賦予 盛怒 。
 貪婪蟲群 
 盛怒 III 階級: 5 (物品等級 55)
 輔助 近戰 攻擊 ，使其在 擊中 時賦予 盛怒 。當使用者未達最大 盛怒 時，被輔助的技能會大幅提高 攻擊 速度。
 貪婪蟲群 
 肉盾 I 階級: 1
 輔助會創造可被傷害之 召喚物 的技能，使其造成和承受更少傷害。
 貪婪蟲群 
 肉盾 II 階級: 3 (物品等級 33)
 輔助會創造可被傷害之 召喚物 的技能，使其造成和承受更少傷害。
 貪婪蟲群 
 布魯特斯的腦 輔助創造 召喚物 的技能，使那些 召喚物 無法造成或承受傷害。無法輔助創造無法被傷害的 召喚物 的技能。
 貪婪蟲群 
 煉獄軍團 I 階級: 2 (物品等級 16)
 輔助創造可被傷害之 召喚物 的技能，使其和附近目標 點燃 。 點燃 的傷害根據被輔助 召喚物 的生命而定。
 貪婪蟲群 
 煉獄軍團 II 階級: 5 (物品等級 55)
 輔助創造可被傷害之 召喚物 的技能，使其和附近目標 點燃 。 點燃 的傷害根據被輔助 召喚物 的生命而定。
 貪婪蟲群 
 煉獄軍團 III 輔助創造可被傷害之 召喚物 的技能，使其和附近目標 點燃 。 點燃 的傷害根據被輔助 召喚物 的生命而定。
 貪婪蟲群 
 活栓 階級: 2 (物品等級 16)
 輔助任何技能，使其的魔力消耗轉換為消耗生命。無法輔助保留 精魂 的技能。
 貪婪蟲群 
 阿特路伊的出血 輔助任何技能，使其一部分的魔力消耗轉換為消耗生命。被輔助的技能會 獲得 相當於部分生命消耗的額外 物理 傷害。無法輔助保留 精魂 的技能。
 貪婪蟲群 
 處刑 I 階級: 1
 輔助任何會 擊中 的技能，使其對 貧血 目標造成更多傷害。
 貪婪蟲群 
 處刑 II 階級: 4 (物品等級 45)
 輔助任何會 擊中 目標的技能，使其對 貧血 目標造成更多傷害。
 貪婪蟲群 
 處刑 III 階級: 5 (物品等級 55)
 輔助任何會 擊中 目標的技能，使其對 貧血 目標造成更多傷害，且當你在 貧血狀態 時，會造成更多傷害。
 貪婪蟲群 
 縮短持續時間 I 階級: 1
 輔助任何具持續時間的技能，縮短其持續時間。
 貪婪蟲群 
 縮短持續時間 II 階級: 3 (物品等級 33)
 輔助任何具持續時間的技能，縮短其持續時間。
 貪婪蟲群 
 延長持續時間 I 階級: 1
 輔助任何具持續時間的技能，延長其持續時間。
 貪婪蟲群 
 延長持續時間 II 階級: 3 (物品等級 33)
 輔助任何具持續時間的技能，延長其持續時間。
 貪婪蟲群 
 點燃 I 階級: 1
 輔助任何會 擊中 目標的技能，使其更容易施加 點燃 並使施加於其的 點燃 造成傷害的速度更加快速。
 貪婪蟲群 
 點燃 II 階級: 3 (物品等級 33)
 輔助任何會 擊中 目標的技能，使其更容易施加 點燃 並使施加於其的 點燃 造成傷害的速度更加快速。
 貪婪蟲群 
 點燃 III 階級: 5 (物品等級 55)
 輔助任何會 擊中 目標的技能，使其更容易 點燃 並使造成的 點燃 更快造成傷害。
 貪婪蟲群 
 燒灼烈焰 I 階級: 2 (物品等級 16)
 輔助任何會 擊中 目標的技能，使 點燃 造成更高的傷害，但降低 擊中 造成的傷害。
 貪婪蟲群 
 燒灼烈焰 II 階級: 3 (物品等級 33)
 輔助任何會 擊中 目標的技能，使 點燃 造成更高的傷害，但降低 擊中 造成的傷害。
 貪婪蟲群 
 燒灼烈焰 III 階級: 4 (物品等級 45)
 輔助任何會 擊中 目標的技能，使其造成更多的 點燃 傷害，但更少 擊中 傷害。
 貪婪蟲群 
 永恆烈焰 I 階級: 1
 輔助任何會 擊中 的技能，使其造成的 點燃 持續時間更長。
 貪婪蟲群 
 永恆烈焰 II 階級: 3 (物品等級 33)
 輔助任何會 擊中 目標的技能，使其受到的 點燃 持續時間延長。
 貪婪蟲群 
 煉獄 階級: 4 (物品等級 45)
 輔助任何會 擊中 目標的技能，使其造成 暴擊 時刷新 點燃 效果。
 貪婪蟲群 
 攻其之弱 階級: 2 (物品等級 16)
 輔助任何會 擊中 的技能，使其對 護甲 遭破壞的目標造成更多傷害，但其本身無法 破壞護甲 。無法輔助會 消耗 護甲破壞 的技能。
 貪婪蟲群 
 燃燒 階級: 3 (物品等級 33)
 輔助 攻擊 技能。擊殺被受輔助技能 點燃 的敵人時，會在短時間內為你的 攻擊 灌注 火焰 傷害。
 貪婪蟲群 
 暈眩 I 階級: 2 (物品等級 16)
 輔助任何會 擊中 目標的技能，使其 暈眩 累積更快。
 貪婪蟲群 
 暈眩 II 階級: 4 (物品等級 45)
 輔助任何會 擊中 目標的技能，使其 暈眩 累積更快。
 貪婪蟲群 
 無情暈眩 階級: 5 (物品等級 55)
 輔助任何會 擊中 目標的技能，使其 暈眩 累積大幅加快但減少傷害。
 貪婪蟲群 
 打破忍耐 階級: 2 (物品等級 16)
 輔助任何會 擊中 的技能，使其會根據目標的 強度 在 完全破壞 目標的 護甲 時有機率獲得一顆 耐力球 。
 貪婪蟲群 
 護甲破壞者 I 階級: 1
 輔助任何技能，加強其 護甲破壞 效果。
 貪婪蟲群 
 護甲破壞者 II 階級: 3 (物品等級 33)
 輔助任何技能，加強其 護甲破壞 效果。
 貪婪蟲群 
 盛怒鍛造 I 階級: 4 (物品等級 45)
 輔助任何由自身使用或 觸發 的傷害技能，使其消耗 盛怒 來造成更多傷害。如果你的 盛怒 不足，則無法獲得傷害加成。
 貪婪蟲群 
 盛怒鍛造 II 階級: 5 (物品等級 55)
 輔助任何由自身使用或 觸發 的傷害技能，使其消耗 盛怒 來造成更多傷害。有一定機率在不消耗 盛怒 下，仍視為已消耗而獲得效益。如果你的 盛怒 不足以消耗，則無法獲得傷害加成。
 貪婪蟲群 
 護甲爆破 階級: 1
 輔助會 擊中 的 攻擊 和 戰吼 ，使其 完全破壞 目標的 護甲 時觸發 火焰 爆炸。
 貪婪蟲群 
 護甲內爆 階級: 3 (物品等級 33)
 輔助會造成 擊中 的 攻擊 和 戰吼 。當被輔助的技能 擊中 受到 完全破甲 的敵人時會 觸發 內爆，但會使其本身無法造成 護甲破壞 。無法輔助會 消耗 破甲 的技能。
 貪婪蟲群 
 火焰曝曬 階級: 4 (物品等級 45)
 輔助任何會 擊中 的技能，使其施加 點燃 時造成 曝曬 。
 貪婪蟲群 
 深度切割 I 階級: 3 (物品等級 33)
 輔助任何會 擊中 的技能，使其造成更少傷害，但造成更強力的 流血 。
 貪婪蟲群 
 深度切割 II 階級: 5 (物品等級 55)
 輔助任何會 擊中 目標的技能，使其造成更少傷害，但造成更強效的 流血 。
 貪婪蟲群 
 活力 I 階級: 1
 輔助 持續 的 增益效果 技能，使你在該技能啟動期間，可以獲得更多的生命回復。
 貪婪蟲群 
 活力 II 階級: 4 (物品等級 45)
 輔助 持續 增益效果 的技能，使你在該技能啟動期間，可以獲得更多的生命回復。
 貪婪蟲群 
 藥草學 I 階級: 2 (物品等級 16)
 輔助 持續 的 增益效果 技能，使你在該技能啟動期間，可以從 藥劑 獲得更多的生命恢復。
 貪婪蟲群 
 藥草學 II 階級: 4 (物品等級 45)
 輔助 持續 增益效果 的技能，使你在該技能啟動期間，可以從 藥劑 獲得更多的生命恢復。
 貪婪蟲群 
 食人 I 階級: 3 (物品等級 33)
 輔助 持續 的 增益效果 技能，使你在該技能啟動期間，可以透過擊殺目標恢復生命。
 貪婪蟲群 
 食人 II 階級: 4 (物品等級 45)
 輔助 持續 增益效果 的技能，使你在該技能啟動期間，可以透過擊殺目標恢復生命。
 貪婪蟲群 
 破裂累積 階級: 3 (物品等級 33)
 輔助會 擊中 的技能。被輔助的技能 擊中 沉重暈眩 的目標時，會 加劇 其身上的 流血 。
 貪婪蟲群 
 護甲破壞 II 輔助會 擊中 目標的技能，使 擊中 根據造成 物理傷害 的一部分造成 護甲破壞 。以被輔助的技能 完全破甲 時，你有機率會獲得一顆 耐力球 。
 貪婪蟲群 
 護甲破壞 III 輔助會 擊中 目標的技能，使 擊中 根據造成 物理傷害 的一部分造成 護甲破壞 。以被輔助的技能 完全破甲 時，你有機率獲得一顆 耐力球 。
 貪婪蟲群 
 元素武裝 I 階級: 1
 輔助會 擊中 的 攻擊 技能，使其造成更多 元素 傷害。
 貪婪蟲群 
 元素武裝 II 階級: 2 (物品等級 16)
 輔助 攻擊 ，使其造成更多 元素 傷害。
 貪婪蟲群 
 元素匯流 階級: 5 (物品等級 55)
 輔助會 擊中 的 攻擊 技能，使其根據 擊中 目標身上的 元素異常狀態 數量造成更多傷害。但被輔助的技能本身無法造成 元素異常狀態 。
 貪婪蟲群 
 分量 階級: 5 (物品等級 55)
 輔助造成傷害的技能，提高其 擊中 的最大 物理 傷害。
 貪婪蟲群 
 報復 I 階級: 2 (物品等級 16)
 輔助由自身使用、且會 擊中 的 近戰 攻擊 技能。當你累積越高的 沉重暈眩 值，被輔助的技能便會獲得越高的傷害。
 貪婪蟲群 
 報復 II 階級: 4 (物品等級 45)
 輔助由自身使用、且會 擊中 的 近戰 攻擊 技能。當你累積越高的 沉重暈眩 值，被輔助的技能便會獲得越高的傷害且造成更多 暈眩 累積。
 貪婪蟲群 
 銹蝕尖刺 輔助 擊中 時會造成傷害的技能。當被輔助的技能 釘身 一名目標時，也會 加劇 該目標的 流血 。
 貪婪蟲群 
 調製 I 階級: 2 (物品等級 16)
 輔助由自身使用且會 擊中 的技能。被輔助的技能會消耗一定百分比的最大生命 藥劑 充能，並根據消耗的生命 藥劑 充能來造成更強力的 流血 效果。
 貪婪蟲群 
 調製 II 階級: 4 (物品等級 45)
 輔助由自身使用且會 擊中 的技能。被輔助的技能會消耗一定百分比的最大生命 藥劑 充能，並根據消耗的生命 藥劑 充能來造成更強力的 流血 效果。
 貪婪蟲群 
 交鋒 階級: 3 (物品等級 33)
 輔助會 擊中 的 近戰 攻擊 技能。當你的生命百分比比擊中的目標還低時，被輔助的技能會造成更多傷害。反之，造成的傷害則會降低。
 貪婪蟲群 
 違抗 I 階級: 2 (物品等級 16)
 輔助由自身使用、且會 擊中 的 攻擊 技能。 若你被 包圍 ，被輔助的技能的 擊中 傷害很 幸運 。
 貪婪蟲群 
 違抗 II 階級: 5 (物品等級 55)
 輔助由自身使用的 攻擊 技能。 若你 被包圍 ，被輔助的技能的 擊中 傷害很 幸運 。
 貪婪蟲群 
 血晶 階級: 2 (物品等級 16)
 輔助由你自身使用、會造成 擊中 的 攻擊 技能。被輔助的技能無法施加 流血 ，且在 擊中 處於 流血 狀態的目標時會 觸發 血晶，發射出充滿鮮血的爆裂 碎片 。
 貪婪蟲群 
 打擊練習 輔助會 擊中 的 近戰 攻擊 技能。當你越接近 沉重暈眩 狀態，被輔助的技能使目標 暈眩 的能力越強。
 貪婪蟲群 
 無畏 輔助任何會 擊中 的技能。未保持靜止不動一段時間，被輔助的技能便無法使用，但你保持靜止的時間越久，其傷害便會逐漸增加。無法輔助具有冷卻時間，或另一種使用 條件 的技能。
 貪婪蟲群 
 驟羽爆發 階級: 3 (物品等級 33)
 輔助會造成 擊中 的 近戰 攻擊 技能。被輔助的技能會觸發驟羽爆發，對被擊中目標周圍區域造成相當於你 荊棘 傷害的傷害。驟羽爆發僅能在你進行 荊棘反擊 傷害後的 擊中 時觸發。無法輔助 召喚物 使用的技能。
 貪婪蟲群 
 荊棘之皮 I 階級: 2 (物品等級 16)
 輔助 持續 增益效果 技能，使你在被輔助的技能啟動期間造成的 荊棘 傷害增加。
 貪婪蟲群 
 荊棘之皮 II 階級: 4 (物品等級 45)
 輔助 持續 增益效果 技能，使你在被輔助的技能啟動期間造成的 荊棘 傷害增加。
 貪婪蟲群 
 極惡打擊 I 階級: 2 (物品等級 16)
 輔助 持續 增益效果 技能，使你在被輔助的技能啟動期間，於 貧血 時造成的 攻擊 傷害增加。
 貪婪蟲群 
 極惡打擊 II 階級: 4 (物品等級 45)
 輔助 持續 增益效果 技能，使你在被輔助的技能啟動期間，於 貧血 時造成的 攻擊 傷害增加。
 貪婪蟲群 
 冷靜 階級: 3 (物品等級 33)
 輔助 持續 增益效果 技能，使被輔助的技能啟動期間施加在你身上的 點燃 持續時間縮短。
 貪婪蟲群 
 撕毀 階級: 3 (物品等級 33)
 輔助由自身使用或 觸發 、且會 擊中 的 近戰 攻擊 技能。被輔助的技能對 流血 目標造成 最後一擊 時，會產生一個鮮血 痕跡 。拾起鮮血 痕跡 後會在短時間內提高你的生命回復率。
 貪婪蟲群 
 撕裂 階級: 3 (物品等級 33)
 輔助由自身使用或 觸發 、且會 擊中 的 近戰 攻擊 技能。被輔助的技能對 流血 目標造成 最後一擊 而觸發擊殺效果時，有機會發生兩次。
 貪婪蟲群 
 邊緣 I 階級: 1
 輔助會 擊中 的 近戰 攻擊 技能，被輔助的技能會使 沉重暈眩 累積得更快，但其本身無法造成 沉重暈眩 。
 貪婪蟲群 
 邊緣 II 階級: 3 (物品等級 33)
 輔助 近戰 攻擊 技能，被輔助的技能會使 沉重暈眩 累積得更快，但其本身無法 沉重暈眩 。
 貪婪蟲群 
 切割 輔助會 擊中 的 攻擊 技能。被輔助的技能 擊中 時也會造成 切割 ，使目標更容易受到 流血 效果。造成 流血 時便會移除目標的所有 切割 效果。
 貪婪蟲群 
 堅忍 I 階級: 3 (物品等級 33)
 輔助由自身使用的 攻擊 技能。被輔助的技能會穩定地獲得更多傷害，直至達到上限。此傷害加成會在你使用閃避翻滾或 快行 技能時重置。
 貪婪蟲群 
 堅忍 II 階級: 5 (物品等級 55)
 輔助由自身使用的 攻擊 技能。被輔助的技能會穩定地獲得更多傷害，直至達到上限。此傷害加成會在你使用閃避翻滾或 快行 技能時重置。
 貪婪蟲群 
 堅忍衝擊 I 階級: 1
 輔助任何會 擊中 的技能，使其有機會在造成 沉重暈眩 時獲得一個 耐力球 。 
 貪婪蟲群 
 堅忍衝擊 II 階級: 4 (物品等級 45)
 輔助任何會 擊中 的技能，使其有機會在造成 沉重暈眩 時獲得一個 耐力球 。 
 貪婪蟲群 
 索伏的燃焰 輔助會造成 傷害型擊中 的技能，賦予其額外 混沌 傷害，並使 混沌 傷害 貢獻 至 點燃 。
 貪婪蟲群 
 烏爾尼多的擁抱 輔助會造成 傷害型擊中 的技能，賦予其額外 混沌 傷害，並使 混沌 傷害可以 護甲破壞 。
 貪婪蟲群 
 烏特雷的出走 輔助擁有等級的技能，若被輔助的技能沒有搭配其他輔助寶石，則賦予其許多額外等級。
 貪婪蟲群 
 烏特雷的徵兆 輔助可升級的技能，若被輔助的技能恰好搭配一顆其他輔助寶石，則賦予其額外等級。無法輔助無等級的技能。
 貪婪蟲群 
 烏特雷的占卜術 輔助可升級的技能，若被輔助的技能恰好搭配兩顆其他輔助寶石，則賦予其額外等級。無法輔助無等級的技能。
 貪婪蟲群 
 阿姆那姆的稅賦 輔助任何會 擊中 目標的技能，使其的 撲殺 一名目標時賦予你一條深淵怪物詞綴。
 貪婪蟲群 
 澤佛伊的惡名 輔助自身使用的 攻擊 和 戰吼 。被輔助的技能獲得 榮耀 消耗需求，且在你消耗生命施放技能時累積 榮耀 。被輔助的技能造成更多傷害，且顯著
的提升範圍效果。
 貪婪蟲群 
 梅吉諾德的驕傲 輔助由你自身使用的 近戰 攻擊 技能，使其獲得 榮耀 需求，並在 攻擊 敵人時累積 榮耀 。被輔助的技能會造成更多傷害，並對處於 完全破甲 狀態的目標施加 破碎護甲 。無法輔助已有 榮耀 需求的技能。
 貪婪蟲群 
 弗倫的必然 輔助 近戰 攻擊 技能。當你以其他 近戰 攻擊 成功 打擊 目標時，被輔助的技能獲得 連擊 。使用被輔助的技能時即消耗其 連擊 ，使用時擁有的 連擊 數越多，範圍效果就越大。無法輔助已能獲得 連擊 、或由 召喚物 使用的技能。
 貪婪蟲群 
 壓倒性狂怒 階級: 3 (物品等級 33)
 輔助由你自身使用或 觸發 的傷害與 戰吼 技能。使用被輔助的技能對目標造成 沉重暈眩 時，你的傷害會在短時間內附帶 物理 傷害。
 貪婪蟲群 
 開放性傷口 階級: 1
 輔助會造成 擊中 的 攻擊 技能。使被該技能施加 流血 的目標，在受該 流血 影響期間增加來自所有來源的承受 物理 傷害。
 貪婪蟲群 
 開放性傷口 II 階級: 5 (物品等級 55)
 輔助會造成 擊中 的 攻擊 技能。延長該技能所施加的 流血 持續時間，且使被該技能施加 流血 的目標，在受該 流血 影響期間增加來自所有來源的承受 物理 傷害。
 貪婪蟲群 
 渴血 階級: 2 (物品等級 16)
 輔助會造成 擊中 的 近戰 攻擊 ，使其在 擊中 處於 流血 狀態的目標時產生 盛怒 。
 貪婪蟲群 
 挖鑿 階級: 2 (物品等級 16)
 輔助會 擊中 的 攻擊 ，使其在施加 流血 時從目標身上割下血肉塊。
 貪婪蟲群 
 瑟薇拉的虔誠 輔助會造成 擊中 的 攻擊 ，從被擊中的敵人身上觸發鮮血新星。
 貪婪蟲群 
 碎釘破身 階級: 1
 輔助任何會造成 擊中 的技能。當受到被輔助技能 釘身 的目標被 擊中 時，也會 破壞其護甲 。
 貪婪蟲群 
 壓抑怒火 階級: 5 (物品等級 55)
 輔助 攻擊 ，使其在 消耗 黑暗 時賦予 盛怒 。
 貪婪蟲群 
 疾速攻擊 I 階級: 1
 輔助 攻擊 ，使 攻擊 加快。
 貪婪蟲群 
 疾速攻擊 II 階級: 4 (物品等級 45)
 輔助 攻擊 ，使 攻擊 加快。
 貪婪蟲群 
 強化命中 I 階級: 1
 輔助 攻擊 ，使其增加 命中 值。
 貪婪蟲群 
 強化命中 II 階級: 3 (物品等級 33)
 輔助會 擊中 的 攻擊 ，使其增加 命中 且必定命中滿血的敵人。
 貪婪蟲群 
 閃電同調 階級: 1
 輔助任何會 擊中 的技能，使其 獲得 閃電 傷害，但造成更少 冰冷 和 火焰 傷害。
 貪婪蟲群 
 奇襲 階級: 2 (物品等級 16)
 輔助任何會 擊中 的技能，使其 擊中 時 致盲 滿血的目標。
 貪婪蟲群 
 致盲強度 階級: 5 (物品等級 55)
 輔助任何會 擊中 敵人的技能，增加其施加的 致盲 效果。
 貪婪蟲群 
 感電 階級: 1
 輔助任何會 擊中 目標的技能，使其更容易施加 感電 。
 貪婪蟲群 
 中毒 I 輔助任何會 擊中 的技能，有一定機率使目標 中毒 。
 貪婪蟲群 
 中毒 II 輔助任何會 擊中 的技能，有一定機率使目標 中毒 。
 貪婪蟲群 
 中毒 III 輔助任何會 擊中 的技能，有一定機率使目標 中毒 ，並對 流血 的目標造成更強力的 中毒 。
 貪婪蟲群 
 癱瘓 階級: 2 (物品等級 16)
 輔助會 擊中 的 攻擊 ，使其 癱瘓 目標。
 貪婪蟲群 
 持續感電 階級: 2 (物品等級 16)
 輔助任何會 擊中 目標或造成 感電 的技能，使其 感電 的頻率較低，但持續時間更長。
 貪婪蟲群 
 氣勢 階級: 2 (物品等級 16)
 輔助任何由自身使用的傷害技能，若在使用技能時移動足夠的距離，則技能會造成更多傷害。傳送不會被計入移動的距離。
 貪婪蟲群 
 近身戰 I 階級: 3 (物品等級 33)
 輔助會 擊中 的 攻擊 ，使其根據目標與你的距離遠近，對目標造成更多傷害。
 貪婪蟲群 
 近身戰 II 階級: 5 (物品等級 55)
 輔助會 擊中 的 攻擊 ，使其根據目標與你的距離遠近，對目標造成更多傷害。
 貪婪蟲群 
 恢復 I 階級: 2 (物品等級 16)
 輔助由你自身使用、非立即、且擁有冷卻時間的技能，給予其在冷卻時間內的使用次數。
 貪婪蟲群 
 恢復 II 階級: 4 (物品等級 45)
 輔助由你自身使用、非立即、且擁有冷卻時間的技能，給予其在冷卻時間內的使用次數。
 貪婪蟲群 
 恢復 III 階級: 5 (物品等級 55)
 輔助會由你自己使用、非即時且具有冷卻時間的技能，賦予該冷卻時間額外的使用次數，並使該技能在使用且進入冷卻時恢復你的生命。
 貪婪蟲群 
 超載增幅 階級: 4 (物品等級 45)
 輔助任何會 擊中 目標的技能，提升其 感電 效果但也會反射給你。
 貪婪蟲群 
 神經超載 階級: 3 (物品等級 33)
 輔助任何會 擊中 的技能。當附近目標 可觸電 時會被標記，以被輔助的技能擊中被標記的目標會對其造成 觸電 。
 貪婪蟲群 
 衰敗 階級: 1
 輔助任何會 擊中 的技能，造成 中毒 並且會 破壞 目標的 護甲 。無法輔助會 消耗 [ArmourBreak|完全 護甲 破壞的技能。
 貪婪蟲群 
 爆裂瘟疫 階級: 2 (物品等級 16)
 輔助任何會 擊中 的技能，使其造成 中毒 的目標會隨時間經過累積疫源，並在死亡時引起疫源爆發。無法輔助由 召喚物 使用的技能。
 貪婪蟲群 
 過剩 I 階級: 1
 輔助那些同時只能擁有 有限 數量效果的技能，增加該 上限 ，但會縮短效果持續時間。僅適用於使用「 上限 」一詞的限制。
 貪婪蟲群 
 過剩 II 階級: 4 (物品等級 45)
 輔助那些同時只能擁有 有限 數量效果的技能，增加該 上限 ，但會縮短效果持續時間。僅適用於使用「 上限 」一詞的限制。
 貪婪蟲群 
 過剩 III 輔助同時只能擁有 有限 數量效果的技能，將 上限 增加至兩倍，但使用時會 詛咒 你自己。僅適用於使用「 上限 」一詞的限制。無法輔助 持續 技能。
 貪婪蟲群 
 電刑 階級: 2 (物品等級 16)
 輔助任何會 擊中 的技能，使被輔助技能造成的 閃電 傷害可以施加 觸電 。
 貪婪蟲群 
 伊歐涅的雷霆 輔助任何會 擊中 的技能，使被輔助技能造成的 閃電 傷害可以施加 觸電 ，但無法施加 感電 。於 觸電 時被擊殺的目標會爆炸，造成等同於一部分生命的 閃電 傷害。
 貪婪蟲群 
 封鎖 輔助任何會 擊中 的技能，當目標與你的距離越近，技能造成的 釘身 累積更高。
 貪婪蟲群 
 釘身 階級: 1
 輔助任何會 擊中 目標的技能，使其 物理 傷害可以 釘身 ，但無法再 暈眩 目標。
 貪婪蟲群 
 釘身 II 輔助任何會 擊中 目標的技能，使其 物理 傷害可以 釘身 ，但無法再 暈眩 目標，同時賦予對於 受禁錮 目標的 暴擊率 。
 貪婪蟲群 
 釘身 III 輔助任何會 擊中 目標的技能，使其 物理 傷害可以 釘身 ，但無法再 暈眩 目標。被輔助的技能的 釘身 累積會減少，但 釘身 持續時間大幅延長。
 貪婪蟲群 
 懸賞 階級: 2 (物品等級 16)
 輔助任何會 擊中 目標的技能，使其擊殺的目標也會賦予 藥劑 和 護符 充能。
 貪婪蟲群 
 懸賞 II 輔助任何會 擊中 目標的技能，使得擊殺的目標也會賦予更多 藥劑 和 護符 充能。
 貪婪蟲群 
 魔力恩惠 輔助會 擊中 目標的技能，使其擊殺的目標賦予更多的魔力藥劑充能。
 貪婪蟲群 
 生命恩惠 輔助會 擊中 目標的技能，使其擊殺的目標賦予更多的生命藥劑充能。
 貪婪蟲群 
 生命吸取 階級: 1
 輔助任何會 擊中 的技能，在 撲殺 目標時恢復生命。
 貪婪蟲群 
 魂魄吸取 階級: 3 (物品等級 33)
 輔助任何會 擊中 的技能，在 撲殺 目標時恢復魔力。
 貪婪蟲群 
 亢奮 階級: 1
 輔助由自身使用或 觸發 的傷害性技能。使用被輔助的技能對目標造成 感電 或 觸電 時，會使你在短時間內以 閃電 灌注自身的傷害。
 貪婪蟲群 
 遞增之毒 階級: 1
 輔助任何會 擊中 的技能，使其能在目標身上施加額外一層[中毒]，但會縮短 中毒 的持續時間。
 貪婪蟲群 
 閃電曝曬 階級: 4 (物品等級 45)
 輔助任何會 擊中 的技能，使其施加 感電 時造成 曝曬 。
 貪婪蟲群 
 致命毒藥 I 階級: 2 (物品等級 16)
 輔助任何會 擊中 的技能，使其造成更少傷害，但造成更強力的 中毒 。
 貪婪蟲群 
 致命毒藥 II 階級: 4 (物品等級 45)
 輔助任何會 擊中 的技能，使其造成更少傷害，但造成更強效的 中毒 。
 貪婪蟲群 
 極速苦痛 I 階級: 1
 輔助任何造成傷害的技能，使其造成更多持續傷害，但縮短其持續時間。
 貪婪蟲群 
 極速苦痛 II 階級: 3 (物品等級 33)
 輔助任何造成傷害的技能，使其造成更多持續傷害，但縮短其持續時間。
 貪婪蟲群 
 迅疾苦痛 階級: 5 (物品等級 55)
 輔助任何造成傷害的技能，使效果持續時間少於一秒的技能造成更多非 異常狀態 的持續傷害。
 貪婪蟲群 
 連擊終結 I 階級: 1
 輔助由自身使用的 近戰 攻擊 。在累積足夠的 連擊 之前，被輔助的技能無法使用，但可提高造成的傷害。無法輔助已經具有 連擊 的技能。
 貪婪蟲群 
 連擊終結 II 階級: 3 (物品等級 33)
 輔助由自身使用的 近戰 攻擊 。在累積足夠的 連擊 之前，被輔助的技能無法使用，但可大幅提高造成的傷害。無法輔助已經具有 連擊 的技能。
 貪婪蟲群 
 緩速強度 階級: 1
 輔助任何技能，使得施加的 緩速 效果更強。
 貪婪蟲群 
 精準 I 階級: 1
 輔助 持續 的 增益效果 技能，使你在該技能啟動期間，可以獲得更多的 命中 值。
 貪婪蟲群 
 精準 II 階級: 4 (物品等級 45)
 輔助 持續 的 增益效果 技能，使你在該技能啟動期間，可以獲得更多的 命中 值。
 貪婪蟲群 
 撲殺 I 階級: 4 (物品等級 45)
 輔助會 擊中 的 攻擊 技能，使其 撲殺 擊中 的 稀有和傳奇 目標。
 貪婪蟲群 
 撲殺 II 階級: 5 (物品等級 55)
 輔助會 擊中 的 攻擊 技能，使其 撲殺 擊中 的 稀有和傳奇 目標，並增加其 撲殺 目標的門檻。
 貪婪蟲群 
 遠程射擊 I 階級: 2 (物品等級 16)
 輔助 攻擊 ，使其在遠處造成更多傷害。
 貪婪蟲群 
 遠程射擊 II 階級: 3 (物品等級 33)
 輔助 攻擊 ，使其在遠處造成更多傷害。
 貪婪蟲群 
 破壞姿態 階級: 3 (物品等級 33)
 輔助 攻擊 ，使其對完全 護甲破壞 的目標造成 目眩 。
 貪婪蟲群 
 冷卻時間恢復 I 階級: 3 (物品等級 33)
 輔助具冷卻時間的技能，增加其 冷卻時間恢復率 速度。無法輔助由 召喚物 使用的技能。
 貪婪蟲群 
 冷卻時間恢復 II 階級: 4 (物品等級 45)
 輔助具冷卻時間的技能，增加其 冷卻時間恢復率 速度。無法輔助由 召喚物 使用的技能。
 貪婪蟲群 
 頂點 I 階級: 3 (物品等級 33)
 輔助 近戰 攻擊 技能。當你以其他 近戰 攻擊 成功 打擊 目標時，被輔助的技能會獲得 連擊 。被輔助的技能使用時會重置其 連擊 ，並根據使用時擁有的 連擊 越高，造成更多傷害。無法輔助已會獲得 連擊 、或是由 召喚物 使用的技能。
 貪婪蟲群 
 頂點 II 階級: 5 (物品等級 55)
 輔助 近戰 攻擊 技能。當你以其他 近戰 攻擊 成功 打擊 目標時，被輔助的技能會獲得 連擊 。被輔助的技能使用時會重置其 連擊 ，並根據使用時擁有的 連擊 越高，造成更多傷害。無法輔助已會獲得 連擊 、或是由 召喚物 使用的技能。
 貪婪蟲群 
 終止 階級: 2 (物品等級 16)
 輔助由自身使用的 攻擊 。每次使用被輔助的技能會提高其 攻擊 速度，但在短時間內過於頻繁使用，便無法使用該技能。 持續 技能則會改為在使用期間週期性的獲得 攻擊 速度。
 貪婪蟲群 
 疾病 輔助會 擊中 的技能，使被輔助的技能造成 流血 的基礎機率改為套用至 中毒 的基礎機率，並使 中毒 的基礎機率改為套用至 流血 機率。
 貪婪蟲群 
 過分擴張 輔助由自身使用、且會 擊中 的 攻擊 技能。被輔助的技能的 暴擊 會造成更多傷害，但 暴擊 一名目標會使自己短暫的 目眩 。
 貪婪蟲群 
 追擊 I 階級: 1
 輔助 近戰 攻擊 。若你在過去八秒內以 投射物 攻擊 擊中 ，被輔助的技能造成的 近戰 傷害便會提高，但自身不會造成 投射物 傷害。
 貪婪蟲群 
 追擊 II 階級: 3 (物品等級 33)
 輔助 近戰 攻擊 。若你在過去八秒內以 投射物 攻擊 擊中 ，被輔助的技能造成的 近戰 傷害便會提高，但自身不會造成 投射物 傷害。
 貪婪蟲群 
 追擊 III 階級: 5 (物品等級 55)
 輔助 近戰 攻擊 。若你在過去兩秒內以 投射物 攻擊 擊中 ，被輔助的技能造成的 近戰 傷害便會提高，但自身不會造成 投射物 傷害。
 貪婪蟲群 
 無遠弗屆 輔助會在一定範圍造成傷害的 攻擊 技能。被輔助的技能會大幅增加範圍效果，但對附近目標擁有更少 命中 。
 貪婪蟲群 
 憐憫 輔助由自身使用或 觸發 、會造成 傷害性擊中 的技能。若你在施加被輔助的技能時有 異常狀態 ，輔助技能便會造成更強的對應 異常狀態 ，同時移除其對你造成的 異常狀態 。
 貪婪蟲群 
 偷襲 輔助會造成傷害性 擊中 的技能。被輔助的技能對被 致盲 的目標更容易造成 暴擊 ，並會對被 致盲 的目標造成更高的 暴擊 傷害，但本身無法造成 致盲 。
 貪婪蟲群 
 打帶跑 階級: 4 (物品等級 45)
 輔助由自身使用的 攻擊 技能。被輔助的技能只能在你移動一定距離後使用，但大幅增加 技能速度 。無法輔助具有冷卻時間或已擁有 使用條件 的技能。
 貪婪蟲群 
 滿腔熱血 階級: 3 (物品等級 33)
 輔助 持續 增益效果 技能，使被輔助的技能啟動期間施加在你身上的 冰凍 持續時間縮短。
 貪婪蟲群 
 貫穿打擊 階級: 3 (物品等級 33)
 輔助會 擊中 的 近戰 攻擊 技能。被輔助的技能 擊退 目標時會施加 易攻目標 ，使他們被下一個 投射物 攻擊 擊中 時，受到更多傷害。
 貪婪蟲群 
 狂亂反擊 階級: 2 (物品等級 16)
 輔助由自身使用或 觸發 、且會 擊中 的 攻擊 技能，使其在 擊中 時 消耗 受招架 減益效果 ，來賦予你一個 狂怒球 。無法輔助原本就會 消耗 受招架 減益效果 的技能。
 貪婪蟲群 
 穿刺 階級: 4 (物品等級 45)
 輔助會 擊中 的 攻擊 ，使其在 擊中 時造成 穿刺 ，但無法抽取 穿刺 。
 貪婪蟲群 
 混合劑 輔助任何會 擊中 的技能。由這些 擊中 造成的 流血 對 中毒 目標具有更強的效果，且由被輔助的技能對 流血 目標造成的 中毒 具有更強的效果。
 貪婪蟲群 
 能量抑制 階級: 2 (物品等級 16)
 輔助由你自己使用或 觸發 的任何技能，若你擁有 能量球 ，則會使其造成更多傷害，但會防止其消耗 能量球 。無法輔助需要 能量球 才能使用的技能。
 貪婪蟲群 
 凍結怨恨 階級: 2 (物品等級 16)
 輔助會 擊中 的技能，使其在對 冰凍 目標造成 致命一擊 時 觸發 寒冰碎片 。無法輔助由 召喚物 或 圖騰 使用的技能。
 貪婪蟲群 
 托沃的寧靜 輔助會造成 傷害型擊中 的技能，賦予其額外 混沌 傷害，並使 混沌 傷害 貢獻 至 冰凍累積 。
 貪婪蟲群 
 萊基亞塔的流動 輔助會造成 傷害型擊中 的技能，使其 擊中 將目標 元素抗性 視為顛倒。
 貪婪蟲群 
 瑞佛的狂暴 輔助 攻擊 技能，賦予其 攻擊 速度，但犧牲傷害；或是賦予傷害，但犧牲 攻擊 速度，根據其使用的 武器套裝 而定。無法輔助由 召喚物 使用的技能。
 貪婪蟲群 
 特卡蒂的憤怒 輔助會 擊中 的技能。你的 盛怒 越高，被輔助的技能施加的 中毒 造成傷害的速度越快。
 貪婪蟲群 
 卡洛翰的決心 輔助由你自身使用、會 擊中 、且不具有 使用條件 的 攻擊 技能。被輔助的技能在累積足夠 連擊 前無法使用，擁有最大 暴擊率 ，且會 分岔暴擊機率 。
 貪婪蟲群 
 艾爾卡莉之慾 輔助任何可以 擊中 目標的技能，目標身上越多 中毒 效果，使其造成的傷害逐漸提高。
 貪婪蟲群 
 利刃打磨 階級: 2 (物品等級 16)
 輔助透過 刀刃 武器造成、且會 擊中 的 近戰 攻擊 。當被輔助的技能 肢解 一名目標時，你會獲得使你造成額外 物理 傷害的 增益效果 。
 貪婪蟲群 
 鮮血掠奪 階級: 4 (物品等級 45)
 輔助會 擊中 的 近戰 攻擊 ，使你在擊殺一名 流血 目標時獲得 血浸 ，但會使其無法施加 流血 。
 貪婪蟲群 
 疾風刀刃 階級: 5 (物品等級 55)
 輔助透過 刀刃 武器造成、且會 擊中 的 近戰 攻擊 ，使他們 擊中 時施加 疾風刀刃 。
 貪婪蟲群 
 破土刀刃 階級: 1
 輔助由你自身使用且會 擊中 的 近戰 攻擊 ，使其在 擊中 時 觸發 埋藏之刃。無法輔助會 觸發 埋藏之刃的技能。
 貪婪蟲群 
 放大增幅 階級: 2 (物品等級 16)
 輔助任何會 擊中 目標的技能，使其 感電 更加有效。
 貪婪蟲群 
 肢解 I 階級: 1
 輔助會 擊中 的 攻擊 ，使其在 肢解 目標時從其身上割下血肉塊。
 貪婪蟲群 
 肢解 II 階級: 3 (物品等級 33)
 輔助會 擊中 的 攻擊 ，使其在 肢解 目標時從其身上割下血肉塊。
 貪婪蟲群 
 活靶 階級: 3 (物品等級 33)
 輔助任何會造成 擊中 的技能。被輔助技能 釘身 的目標在受到 釘身 期間增加承受的 物理 傷害。
 貪婪蟲群 
 割除 階級: 3 (物品等級 33)
 輔助會造成 擊中 的 攻擊 。被輔助的技能在 擊中 時會額外抽取一層 穿刺 。
 貪婪蟲群 
 咒言 階級: 5 (物品等級 55)
 輔助 近戰 攻擊 ，使其消耗 黑暗 以視為在 潛行 狀態下進行 攻擊 。
 貪婪蟲群 
 沙與死 階級: 4 (物品等級 45)
 輔助會 擊中 敵人的 近戰 技能。使用被輔助技能的 擊中 擊殺 處於 致盲 狀態的敵人時，賦予 沙埋 。
 貪婪蟲群 
 冰冷同調 階級: 1
 輔助任何會 擊中 的技能，使其 獲得 冰冷 傷害，但造成更少 火焰 和 閃電 傷害。
 貪婪蟲群 
 增幅光環 I 階級: 1
 輔助任何有範圍效果的技能，使其範圍擴大。
 貪婪蟲群 
 增幅光環 II 階級: 3 (物品等級 33)
 輔助任何有範圍效果的技能，使其範圍擴大。
 貪婪蟲群 
 超暴擊 階級: 3 (物品等級 33)
 輔助任何會 擊中 敵人的技能，使其 暴擊 造成更多傷害，但降低 暴擊 率。
 貪婪蟲群 
 魔力偷取 階級: 2 (物品等級 16)
 輔助會 擊中 的 攻擊 ，使其 物理 傷害 偷取 魔力。
 貪婪蟲群 
 歐辛的誓言 輔助會 擊中 敵人的技能，使其 魔力偷取 基於 元素 傷害而不是 物理 傷害。
 貪婪蟲群 
 混沌同調 階級: 3 (物品等級 33)
 輔助會 擊中 敵人的技能，使其 獲得 混沌 傷害，但消耗更多魔力。
 貪婪蟲群 
 集中範圍 階級: 1
 輔助任何有範圍效果的技能，使該範圍變得更小，但其造成的任何範圍傷害更高。
 貪婪蟲群 
 元素軍隊 階級: 1
 輔助會創造 召喚物 的技能，提高這些 召喚物 的元素 抗性 。
 貪婪蟲群 
 霜咬 I 階級: 1
 輔助由你自身使用或 觸發 的傷害性技能與 戰吼 。使用被輔助技能 冰凍 目標時，會獲得一個短暫以 冰冷 灌注你傷害的 增益 。
 貪婪蟲群 
 霜咬 II 階級: 3 (物品等級 33)
 輔助由你自身使用或 觸發 的傷害性技能與 戰吼 。使用被輔助技能 冰凍 目標時，會獲得一個短暫以 冰冷 灌注你傷害的 增益 。
 貪婪蟲群 
 瓦特爾的復仇 輔助由自身使用或 觸發 、且可以 擊中 的 攻擊 和 戰吼 技能。以被輔助的技能 冰凍 一名敵人會短暫的以 冰冷 傷害強化自身和友方，持續一段時間。
 貪婪蟲群 
 冰凍 階級: 2 (物品等級 16)
 輔助任何會 擊中 的技能，使其能更有效地 冰凍 目標。
 貪婪蟲群 
 元素專注 階級: 3 (物品等級 33)
 輔助任何會 擊中 目標的技能，使其造成更高的 元素傷害 ，但無法造成 元素異常狀態 。
 貪婪蟲群 
 燐火 階級: 2 (物品等級 16)
 輔助任何會 擊中 目標的技能，在短暫延遲後將其造成的 點燃 擴散 至附近的目標。
 貪婪蟲群 
 凋零之觸 階級: 1
 輔助任何會 擊中 的技能，使其有一定機率在 擊中 時為目標施加 凋零 。
 貪婪蟲群 
 豢養狂熱 I 階級: 3 (物品等級 33)
 輔助會創造可被傷害之 召喚物 的技能，使其造成和承受更多傷害。
 貪婪蟲群 
 豢養狂熱 II 階級: 4 (物品等級 45)
 輔助會創造可被傷害之 召喚物 的技能，使其造成和承受更多傷害。
 貪婪蟲群 
 冰霜匯聚 階級: 2 (物品等級 16)
 輔助任何會 擊中 目標的技能，使其在 冰凍 目標周圍創造出數道 冰緩地面 。
 貪婪蟲群 
 電擊虹吸 輔助任何會 擊中 的技能，使其擊殺 感電 目標時恢復 能量護盾 。
 貪婪蟲群 
 感電傳導 I 階級: 2 (物品等級 16)
 輔助任何會 擊中 的技能，使你在 感電 一名目標時，有一定機率同時 感電 附近的目標。
 貪婪蟲群 
 感電傳導II 輔助任何會 擊中 的技能，使你在 感電 一名目標時，有一定機率同時 感電 附近的目標。總是 感電 濕透 的目標。
 貪婪蟲群 
 深度冰凍 階級: 1
 輔助任何會 擊中 目標的技能，使其造成的 冰凍 持續時間延長。
 貪婪蟲群 
 精確暴擊 輔助任何會 擊中 目標的技能，使其較常 暴擊 ，但造成更少的 暴擊 傷害。
 貪婪蟲群 
 霜火 階級: 3 (物品等級 33)
 輔助任何會 擊中 的技能，在 點燃 一名 冰凍 目標時 消耗 所有 冰凍 ，以強化該 點燃 的效果。無法輔助會 消耗 冰凍 或 點燃 的技能。
 貪婪蟲群 
 烈風暴 階級: 3 (物品等級 33)
 輔助任何會 擊中 目標的技能。受到被輔助的技能 感電 的目標，在承受 點燃 造成的 火焰 傷害時，會承受額外 閃電 傷害。
 貪婪蟲群 
 刺骨冰霜 I 階級: 3 (物品等級 33)
 輔助任何會 擊中 的技能，使其對 冰凍 的目標造成更多傷害，但消耗其 冰凍 狀態。無法輔助本身就已經會 消耗 冰凍 的技能。
 貪婪蟲群 
 刺骨冰霜 II 階級: 5 (物品等級 55)
 輔助任何會 擊中 的技能，使其對 冰凍 的目標造成更多傷害但消耗他們的 冰凍 狀態，並改為 冰緩 他們。無法輔助本身就已經會消耗 冰凍 的技能。
 貪婪蟲群 
 沙漏 階級: 1
 輔助任何由自身使用的傷害技能，使其造成的傷害大幅提升，但冷卻時間延長。無法輔助已具有冷卻時間的技能。
 貪婪蟲群 
 火熱死寂 階級: 2 (物品等級 16)
 輔助會造成 擊中 的任何技能，使其造成 點燃 的目標在死亡時有機率發生爆炸。
 貪婪蟲群 
 魔力閃焰 階級: 2 (物品等級 16)
 輔助任何會 擊中 目標的技能，使其 暴擊 觸發魔力閃焰。魔力閃焰會消耗你的魔力並造成 火焰 傷害。
 貪婪蟲群 
 弱點感知 階級: 1
 輔助任何會 擊中 的技能，使其會對滿血的目標施加 暴擊弱點 。
 貪婪蟲群 
 復仇之靈 階級: 2 (物品等級 16)
 輔助會創造可被傷害之 召喚物 的技能，使其 貧血 時劇烈的爆炸。
 貪婪蟲群 
 召喚物契約 I 階級: 1
 輔助由自身使用的傷害技能，使用時自你的 召喚物 汲取生命來強化技能傷害。只有在擁有生命值足夠、可以承受該汲取量的 召喚物 時才會生效。
 貪婪蟲群 
 召喚物契約 II 階級: 4 (物品等級 45)
 輔助由自身使用的傷害技能，使用時自你的 召喚物 汲取生命來強化技能傷害。只有在擁有生命值足夠、可以承受該汲取量的 召喚物 時才會生效。
 貪婪蟲群 
 臨終恐息 階級: 1
 輔助會創造 復甦 召喚物 的技能，使這些 召喚物 在承受致命傷害時仍可持續戰鬥，並在短暫延遲後死亡。
 貪婪蟲群 
 特克羅德的復仇 輔助創造出 持續 召喚物 的技能，使這些 召喚物 在承受致命傷害時仍可持續戰鬥，並在一小段時間後死亡。進入此狀態時，被輔助的技能的 召喚物 獲得 噬魂者 及瞬間加速。
 貪婪蟲群 
 冰冷曝曬 階級: 4 (物品等級 45)
 輔助任何會 擊中 的技能，使其施加 冰凍 時造成 曝曬 。
 貪婪蟲群 
 混沌專精 階級: 5 (物品等級 55)
 輔助 混沌 技能，使其獲得一等額外等級。不能輔助沒有等級的技能。
 貪婪蟲群 
 物理專精 階級: 5 (物品等級 55)
 輔
```

## English

```text
SkillGemRavenousSwarm "> 
 Ravenous Swarm 
 Buff 
 Minion , Persistent , Physical , Chaos , Duration 
 Tier: 4 
 Level: (4 — 20) 
 Reservation: 30 Spirit 
 Requires: Level (10 — 90) , (21 — 157) Int 
 While active and enemies are present, swarms of insects emerge from your body to pursue nearby enemies. The swarms are untargetable Minions that Attack enemies poisoning them and Breaking their Armour .
 Swarms Attack enemies within 4 metre radius of you
 Spawn a new Swarm once every 0.5 seconds
 Modifiers to Cooldown Recovery Rate also apply to
Swarm spawning frequency
 Summons (3 — 5) Swarms
 display statset no hit damage [1] 
 Additional Effects From Quality: 
 +(0 — 1) metres to swarm Attack radius
 Spawn a new Swarm once every (0 — -2) seconds 
 Skills can be managed in the Skills Panel.
 Show hidden stats 
 Recommended Support Gems /5 
 Tier Gems 
 1 Corrosion , Escalating Poison , Armour Demolisher I 
 2 Maim , Break Endurance , Deadly Poison I 
 3 Armour Demolisher II , Swift Affliction II , Excision 
 4 Rapid Attacks II , Deadly Poison II , Culling Strike I 
 5 Rage III , Chaos Mastery , Culling Strike II 
 From /2
 Lament Amulet · Uncut Spirit Gem (Level 4) 
 Level Effect /37 
 Level Requires Level Int Summons 3 Swarms Minion Level 
 4 10 21 3 8 
 5 14 28 3 10 
 6 18 35 3 12 
 7 22 41 3 14 
 8 26 48 3 16 
 9 31 57 4 18 
 10 36 65 4 20 
 11 41 74 4 22 
 12 46 82 4 24 
 13 52 92 4 26 
 14 58 103 4 28 
 15 64 113 4 30 
 16 66 116 4 32 
 17 72 126 5 34 
 18 78 137 5 36 
 19 84 147 5 38 
 20 90 157 5 40 
 21 5 42 
 22 5 44 
 23 5 46 
 24 5 48 
 25 6 50 
 26 6 52 
 27 6 54 
 28 6 56 
 29 6 58 
 30 6 60 
 31 6 62 
 32 6 64 
 33 7 66 
 34 7 68 
 35 7 70 
 36 7 72 
 37 7 74 
 38 7 76 
 39 7 78 
 40 7 80 
 Acronym
 Cooldown , Minion , Recovery , Armour , Modifiers , Break 
 Id
 RavenousSwarm
 BaseType 
 Ravenous Swarm
 Class 
 Skill Gems 
 TargetTypes
 Any
 Type
 Buff, HasReservation, OngoingSkill, Persistent, Limit, Duration, Minion, CreatesMinion, Physical, Chaos, AttackInPlace, AffectedByCooldownRate, ReserveInAllSets
 ItemType
 Metadata/Items/Gem/SkillGemRavenousSwarm
 ActiveSkillsCode
 ravenous_swarm
 Version history /7 
 Version Changes 
 1.0.0C * Fixed a bug where Ravenous Swarms could stack on top of each other.
 1.0.0B * Fixed an issue where Ravenous Swarm would stop attacking if you had a source of +to level of Gems on your Weapon. This is a bug.
 1.0.0 - Ravenous Swarm : Swarms now attack 40% faster, and no longer expire after a Duration.
 - (NEW) Ravenous Swarm: Swarms no longer have a duration. Now simply summons up to (3-5) Swarms at gem levels 4–20.
 - Ravenous Swarm: Swarms now attack 40% faster, and no longer expire after a Duration. Swarm attacks now break 3-127 armour at gem levels 4-20, in addition to inflicting poison.
 0.5.3 * Fixed a bug where Minions created by Ravenous Swarm could be damaged.
 0.5.0 * Ravenous Swarm : Now has "Modifiers to Cooldown Recovery Rate also apply to swarm spawning frequency".
 0.4.0 - Fixed a bug where Ravenous Swarm did not display correct Active Swarm Limit.
 0.3.0 - Added a new Intelligence Persistent Buff Gem — Ravenous Swarm: While active and enemies are nearby, swarms of insects emerge from your body to pursue enemies. The swarms are untargetable Minions that periodically Attack and Poison enemies within the swarm.
 Supported By /317 
 Fire Attunement Tier: 1
 Supports any Skill that Hits , causing it to Gain Fire damage but deal less Cold and Lightning damage.
 Ravenous Swarm 
 Efficiency I Tier: 1
 Supports any Skill with a cost, making it cost less to use. Cannot Support Skills which reserve Spirit .
 Ravenous Swarm 
 Efficiency II Tier: 4 (Item Level 45)
 Supports any Skill with a cost, making it cost less to use. Cannot Support Skills which reserve Spirit .
 Ravenous Swarm 
 Knockback Tier: 3 (Item Level 33)
 Supports any Skill that Hits , causing it to Knock Back targets.
 Ravenous Swarm 
 Life Leech I Tier: 2 (Item Level 16)
 Supports Attacks that Hit , causing their Physical damage to Leech Life.
 Ravenous Swarm 
 Life Leech II Tier: 3 (Item Level 33)
 Supports Attacks that Hit , causing their Physical damage to Leech Life.
 Ravenous Swarm 
 Life Leech III Tier: 5 (Item Level 55)
 Supports Attacks that Hit , causing their Physical damage to Leech Life and preventing Leech gained this way from being removed at full Life.
 Ravenous Swarm 
 Heavy Swing Tier: 4 (Item Level 45)
 Supports Melee Attacks , boosting their Physical damage at the cost of Attack Speed.
 Ravenous Swarm 
 Bloodlust Supports Melee Attacks that Hit , causing them to deal more damage against Bleeding targets, but preventing them from inflicting Bleeding .
 Ravenous Swarm 
 Fire Penetration II Supports any Skill that Hits , making those Hits ignore the target's Fire resistance.
 Ravenous Swarm 
 Bleed I Supports any Skill that Hits , giving it a chance to inflict Bleeding .
 Ravenous Swarm 
 Bleed II Supports any Skill that Hits , giving it a chance to inflict Bleeding .
 Ravenous Swarm 
 Bleed III Supports any Skill that Hits , causing it to inflict Bleeding .
 Ravenous Swarm 
 Bleed IV Supports any Skill that Hits , causing it to deal more Melee Physical damage to Bleeding targets, but be unable to inflict Bleeding itself. Supported Skills also inflict Incision on Hit .
 Ravenous Swarm 
 Immolate Tier: 3 (Item Level 33)
 Supports Attacks , granting them extra Fire Damage against Ignited enemies but making them unable to Ignite enemies themselves.
 Ravenous Swarm 
 Brutality I Tier: 1
 Supports any Skill that deals damage, boosting its Physical damage at the expense of all other Damage Types .
 Ravenous Swarm 
 Brutality II Tier: 2 (Item Level 16)
 Supports any Skill that deals damage, boosting its Physical damage at the expense of all other Damage Types .
 Ravenous Swarm 
 Pure Brutality Tier: 5 (Item Level 55)
 Supports any Skill that deals damage, boosting its Physical damage at the expense of all other Damage Types .
 Ravenous Swarm 
 Rage I Tier: 1
 Supports Melee Attacks that Hit , causing them to grant Rage on Hit .
 Ravenous Swarm 
 Rage II Tier: 4 (Item Level 45)
 Supports Melee Attacks that Hit , causing them to grant Rage on Hit .
 Ravenous Swarm 
 Rage III Tier: 5 (Item Level 55)
 Supports Melee Attacks , causing them to grant Rage on Hit . Supported Skills have signficantly higher Attack speed while the user is not at maximum Rage .
 Ravenous Swarm 
 Meat Shield I Tier: 1
 Supports Skills which create damageable Minions , making those Minions both take and deal less damage.
 Ravenous Swarm 
 Meat Shield II Tier: 3 (Item Level 33)
 Supports Skills which create damageable Minions , making those Minions both take and deal less damage.
 Ravenous Swarm 
 Brutus' Brain Supports Skills which create damageable Minions , causing those Minions to be unable to take or deal damage.
 Ravenous Swarm 
 Infernal Legion I Tier: 2 (Item Level 16)
 Supports Skills which create damageable Minions , causing them and targets near them to Ignite . The damage of the Ignite is based on the Life of the Supported Minion .
 Ravenous Swarm 
 Infernal Legion II Tier: 5 (Item Level 55)
 Supports Skills which create damageable Minions , causing them and targets near them to Ignite . The damage of the Ignite is based on the Life of the Supported Minion .
 Ravenous Swarm 
 Infernal Legion III Supports Skills which create damageable Minions , causing them and targets near them to Ignite . The damage of the Ignite is based on the Life of the Supported Minion .
 Ravenous Swarm 
 Lifetap Tier: 2 (Item Level 16)
 Supports any Skill, turning its Mana cost into a Life cost. Cannot Support Skills which reserve Spirit .
 Ravenous Swarm 
 Atalui's Bloodletting Supports any Skill, turning a portion of its Mana cost into a Life cost. Supported Skills also Gain a portion of their Life cost as extra Physical damage. Cannot Support Skills which reserve Spirit .
 Ravenous Swarm 
 Execute I Tier: 1
 Supports any Skill that Hits , causing it to deal more damage against targets on Low Life .
 Ravenous Swarm 
 Execute II Tier: 4 (Item Level 45)
 Supports any Skill that Hits , causing it to deal more damage against targets on Low Life .
 Ravenous Swarm 
 Execute III Tier: 5 (Item Level 55)
 Supports any Skill that Hits , causing it to deal more damage against targets on Low Life , as well as dealing more damage while you are on Low Life .
 Ravenous Swarm 
 Compressed Duration I Tier: 1
 Supports any Skill with a duration, making that duration shorter.
 Ravenous Swarm 
 Compressed Duration II Tier: 3 (Item Level 33)
 Supports any Skill with a duration, making that duration shorter.
 Ravenous Swarm 
 Prolonged Duration I Tier: 1
 Supports any Skill with a duration, making that duration longer.
 Ravenous Swarm 
 Prolonged Duration II Tier: 3 (Item Level 33)
 Supports any Skill with a duration, making that duration longer.
 Ravenous Swarm 
 Ignite I Tier: 1
 Supports any Skill that Hits , making it more likely to Ignite and causing inflicted Ignites to deal their damage more quickly.
 Ravenous Swarm 
 Ignite II Tier: 3 (Item Level 33)
 Supports any Skill that Hits , making it more likely to Ignite and causing inflicted Ignites to deal their damage more quickly.
 Ravenous Swarm 
 Ignite III Tier: 5 (Item Level 55)
 Supports any Skill that Hits , making it more likely to Ignite and causing inflicted Ignites to deal their damage more quickly.
 Ravenous Swarm 
 Searing Flame I Tier: 2 (Item Level 16)
 Supports any Skill that Hits , causing inflicted Ignites to deal more damage but its Hits to deal less damage.
 Ravenous Swarm 
 Searing Flame II Tier: 3 (Item Level 33)
 Supports any Skill that Hits , causing inflicted Ignites to deal more damage but its Hits to deal less damage.
 Ravenous Swarm 
 Searing Flame III Tier: 4 (Item Level 45)
 Supports any Skill that Hits , causing inflicted Ignites to deal more damage but its Hits to deal less damage.
 Ravenous Swarm 
 Eternal Flame I Tier: 1
 Supports any Skill that Hits , causing its Ignites to last longer.
 Ravenous Swarm 
 Eternal Flame II Tier: 3 (Item Level 33)
 Supports any Skill that Hits , causing its Ignites to last longer.
 Ravenous Swarm 
 Inferno Tier: 4 (Item Level 45)
 Supports any Skill that Hits , causing it to refresh Ignites on Critical Hit .
 Ravenous Swarm 
 Exploit Weakness Tier: 2 (Item Level 16)
 Supports any Skill that Hits , causing it to deal more damage against targets with Broken Armour but preventing it from Breaking Armour itself. Cannot Support Skills that Consume Broken Armour .
 Ravenous Swarm 
 Combustion Tier: 3 (Item Level 33)
 Supports Attacks Skills. Killing an enemy Ignited by Supported Skills imbues your Attacks with Fire damage for a short time.
 Ravenous Swarm 
 Stun I Tier: 2 (Item Level 16)
 Supports any Skill that Hits , causing it to build up Stun more quickly.
 Ravenous Swarm 
 Stun II Tier: 4 (Item Level 45)
 Supports any Skill that Hits , causing it to build up Stun more quickly.
 Ravenous Swarm 
 Relentless Stun Tier: 5 (Item Level 55)
 Supports any Skill that Hits , causing it to build up Stun significantly more quickly, at the cost of damage.
 Ravenous Swarm 
 Break Endurance Tier: 2 (Item Level 16)
 Supports Skills that Hit , causing the Skill to have a chance based on the target's Power to grant an Endurance Charge when Fully Breaking target Armour .
 Ravenous Swarm 
 Armour Demolisher I Tier: 1
 Supports any Skill that Hits , causing Armour Break it inflicts to be stronger.
 Ravenous Swarm 
 Armour Demolisher II Tier: 3 (Item Level 33)
 Supports any Skill that Hits , causing Armour Break it inflicts to be stronger.
 Ravenous Swarm 
 Rageforged I Tier: 4 (Item Level 45)
 Supports any damaging Skill that you use or Trigger yourself, causing it to spend Rage to deal more damage. If you don't have enough Rage to spend, the damage bonus will not apply.
 Ravenous Swarm 
 Rageforged II Tier: 5 (Item Level 55)
 Supports any damaging Skill that you use or Trigger yourself, causing it to spend Rage to deal more damage, with a chance to skip spending Rage while still benefitting as though it had. If you don't have enough Rage to spend, the damage bonus will not apply.
 Ravenous Swarm 
 Armour Explosion Tier: 1
 Supports Attacks and Warcries that Hit , causing them to Trigger a Fiery Explosion when they Fully Break an enemy's Armour .
 Ravenous Swarm 
 Armour Implosion Tier: 3 (Item Level 33)
 Supports Attacks and Warcries that Hit , causing them to Trigger an Implosion when they Hit an enemy with Fully Broken Armour but preventing it from Breaking Armour itself. Cannot Support Skills that Consume Broken Armour .
 Ravenous Swarm 
 Fire Exposure Tier: 4 (Item Level 45)
 Supports any Skill that Hits , causing it to inflict Exposure when it inflicts Ignite 
 Ravenous Swarm 
 Deep Cuts I Tier: 3 (Item Level 33)
 Supports any Skill that Hits , causing it to deal less damage but inflict more potent Bleeding .
 Ravenous Swarm 
 Deep Cuts II Tier: 5 (Item Level 55)
 Supports any Skill that Hits , causing it to deal less damage but inflict more potent Bleeding .
 Ravenous Swarm 
 Vitality I Tier: 1
 Supports Persistent Buff Skills, causing you to gain Life Regeneration while the Skill is active.
 Ravenous Swarm 
 Vitality II Tier: 4 (Item Level 45)
 Supports Persistent Buff Skills, causing you to gain Life Regeneration while the Skill is active.
 Ravenous Swarm 
 Herbalism I Tier: 2 (Item Level 16)
 Supports Persistent Buff Skills, causing you to gain increased Life recovery from Flasks while the Skill is active.
 Ravenous Swarm 
 Herbalism II Tier: 4 (Item Level 45)
 Supports Persistent Buff Skills, causing you to gain increased Life recovery from Flasks while the Skill is active.
 Ravenous Swarm 
 Cannibalism I Tier: 3 (Item Level 33)
 Supports Persistent Buff Skills, causing you to recover Life on kill while the Skill is active.
 Ravenous Swarm 
 Cannibalism II Tier: 4 (Item Level 45)
 Supports Persistent Buff Skills, causing you to recover Life on kill while the Skill is active.
 Ravenous Swarm 
 Compound Fracture Tier: 3 (Item Level 33)
 Supports Skills that Hit . Supported Skills Aggravate Bleeding on Hitting Heavily Stunned targets.
 Ravenous Swarm 
 Armour Break II Supports Skills that Hit , causing those Hits to Break Armour based on a portion of Physical damage dealt. On Fully Breaking Armour with Supported Skills, you have a chance to gain an Endurance Charge .
 Ravenous Swarm 
 Armour Break III Supports Skills that Hit , causing those Hits to Break Armour based on a portion of Physical damage dealt. On Fully Breaking Armour with Supported Skills, you have a chance to gain an Endurance Charge .
 Ravenous Swarm 
 Elemental Armament I Tier: 1
 Supports Attacks that Hit , causing them to deal more Elemental damage.
 Ravenous Swarm 
 Elemental Armament II Tier: 2 (Item Level 16)
 Supports Attacks that Hit , causing them to deal more Elemental damage.
 Ravenous Swarm 
 Elemental Confluence Tier: 5 (Item Level 55)
 Supports Attacks that Hit , causing them to deal more Elemental damage and to deal more damage for each Elemental Ailment on targets they Hit . Supported Skills cannot themselves inflict Elemental Ailments .
 Ravenous Swarm 
 Heft Tier: 5 (Item Level 55)
 Supports Skills which deal damage, increasing the maximum Physical damage of their Hits .
 Ravenous Swarm 
 Retaliate I Tier: 2 (Item Level 16)
 Supports Melee Attack Skills you use yourself that Hit , causing them to deal more damage while you have Heavy Stun buildup.
 Ravenous Swarm 
 Retaliate II Tier: 4 (Item Level 45)
 Supports Melee Attack Skills you use yourself that Hit , causing them to deal more damage and inflict more Stun Buildup while you have Heavy Stun buildup.
 Ravenous Swarm 
 Rusted Spikes Supports Skills which deal damage with Hits . When Supported Skills Pin a target, they also Aggravate Bleeding on that target.
 Ravenous Swarm 
 Concoct I Tier: 2 (Item Level 16)
 Supports Skills you use yourself which Hit . Supported Skills consume a percentage of your maximum Life Flask charges, inflicting more powerful Bleeding based on Life Flask charges consumed.
 Ravenous Swarm 
 Concoct II Tier: 4 (Item Level 45)
 Supports Skills you use yourself which Hit . Supported Skills consume a percentage of your maximum Life Flask charges, inflicting more powerful Bleeding based on Life Flask charges consumed.
 Ravenous Swarm 
 Clash Tier: 3 (Item Level 33)
 Supports Melee Attacks that Hit . Supported Skills deal more damage while you have a lower percentage of your Life remaining than the target struck, but less damage when the reverse is true.
 Ravenous Swarm 
 Defy I Tier: 2 (Item Level 16)
 Supports Attacks you use yourself that Hit . Hit damage from Supported Skills is Lucky if you are Surrounded .
 Ravenous Swarm 
 Defy II Tier: 5 (Item Level 55)
 Supports Attacks you use yourself that Hit . Hit damage from Supported Skills is Lucky if you are Surrounded .
 Ravenous Swarm 
 Haemocrystals Tier: 2 (Item Level 16)
 Supports Attacks you use yourself that Hit . Supported Skills cannot inflict Bleeding and Trigger Haemocrystals on Hitting a Bleeding target, to launch explosive blood-filled Fragments .
 Ravenous Swarm 
 Spar Supports Melee Attacks that Hit . Supported Skills are more capable of Stunning targets the closer you are to being Heavily Stunned .
 Ravenous Swarm 
 Dauntless Supports any Skill that Hits . Supported Skills cannot be used unless you have been stationary for a certain duration, but deal increasingly more damage the longer you are stationary. Cannot Support Skills which have a Cooldown or an existing Usage Condition .
 Ravenous Swarm 
 Quill Burst Tier: 3 (Item Level 33)
 Supports Melee Attack Skills that Hit . Supported Skills trigger Quill Burst, which deals your Thorns damage in an Area around the target struck. Quill Burst can only be triggered on Hit after you've 
 Retaliated with Thorns damage. Cannot Support Skills used by Minions .
 Ravenous Swarm 
 Thornskin I Tier: 2 (Item Level 16)
 Supports Persistent Buff Skills, causing you to deal increased Thorns damage while the Supported Skill is active.
 Ravenous Swarm 
 Thornskin II Tier: 4 (Item Level 45)
 Supports Persistent Buff Skills, causing you to deal increased Thorns damage while the Supported Skill is active.
 Ravenous Swarm 
 Direstrike I Tier: 2 (Item Level 16)
 Supports Persistent Buff Skills, causing you to deal increased Attack damage while on Low Life while the Supported Skill is active.
 Ravenous Swarm 
 Direstrike II Tier: 4 (Item Level 45)
 Supports Persistent Buff Skills, causing you to deal increased Attack damage while on Low Life while the Supported Skill is active.
 Ravenous Swarm 
 Cool Headed Tier: 3 (Item Level 33)
 Supports Persistent Buff Skills, causing Ignite applied to you to last for a shorter duration while the Supported Skill is active.
 Ravenous Swarm 
 Rip Tier: 3 (Item Level 33)
 Supports Melee Attacks you use or Trigger yourself that Hit . Killing Blows with Supported Skills on Bleeding targets create a Blood Remnant , which can be collected to temporarily increase your Life Regeneration rate.
 Ravenous Swarm 
 Tear Tier: 3 (Item Level 33)
 Supports Melee Attacks you use or Trigger yourself that Hit . On-Kill effects caused by Killing Blows with Supported Skills on Bleeding targets have a chance to occur twice.
 Ravenous Swarm 
 Brink I Tier: 1
 Supports Melee Attacks that Hit . Supported Skills build up Heavy Stun more quickly, but cannot themselves Heavy Stun .
 Ravenous Swarm 
 Brink II Tier: 3 (Item Level 33)
 Supports Melee Attacks that Hit . Supported Skills build up Heavy Stun more quickly, but cannot themselves Heavy Stun .
 Ravenous Swarm 
 Incision Supports Attacks that Hit . Supported Skills inflict Incision on Hit , which causes targets to be increasingly more likely to be inflicted with Bleeding . All Incision is removed from a target on inflicting it with Bleeding .
 Ravenous Swarm 
 Stoicism I Tier: 3 (Item Level 33)
 Supports Attacks you use yourself that Hi
```
