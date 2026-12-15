# 風魔舞者 / Wind Dancer

> 來源 https://poe2db.tw/tw/Wind_Dancer · 擷取 2026-12-15T08:39:50.652Z

**說明:** 啟動時，週期性地賦予多層增益效果，每層增益效果使你獲得更多閃避值。在此增益效果期間遭敵人擊中時會消耗所有層數以觸發疾風之力，對周圍敵人造成傷害並將其擊退。

**Description:** While active, periodically grants stages of a buff that gives you more Evasion per stage. Being Hit by an Enemy while you have this buff consumes all stages to Trigger Gale Force, damaging and Knocking Back enemies around you.

## 繁中內容

```text
SkillGemWindDancer "> 
 風魔舞者 
 增益效果 
 攻擊 , 持續 , 觸發 , 範圍效果 , 獲得疊層 
 階級: 4 
 等級: (4 — 20) 
 保留: 30 精魂 
 需求: 等級 (10 — 90) , (21 — 157) 敏捷 
 需求: 任何 軍用武器 
 啟動時，週期性地賦予多層增益效果，每層增益效果使你獲得更多 閃避值 。在此增益效果期間遭敵人 擊中 時會消耗所有層數以 觸發 疾風之力，對周圍敵人造成傷害並將其 擊退 。
 增益效果 
 最大疊層@ 3 
 疊層獲得間隔@ (1.44 — 1.12) 
 每層有 10 %更多 閃避值 
被敵人 擊中 時失去所有疊層， 觸發 颶風之力
 base deal no damage [1] 
 颶風之力 
 冷卻時間: 0.25 秒 
 攻擊傷害: 基礎的 (27 — 82)% 
 擊退 敵人
 爆炸範圍為 1.6 公尺
 每失去一層，有 100 %更多效果範圍
 每失去一層，有 50 %更多傷害
 每失去一層，有 25 %更多 擊退 距離
 attack is not melee override [1] 
 chance to trigger wind dancer on taken hit % [100] 
 is area damage [1] 
 triggerable in any set [1] 
 visual hit effect physical is wind [1] 
 來自品質的額外效果： 
 爆炸範圍增加 +(0 — 0.4) 公尺
 每失去一層，有 (0 — 40) %更多傷害 
 可以在技能面板管理技能。
 Wind Dancer
 Show hidden stats 
 Recommended Support Gems /5 
 階級 寶石 
 1 釘身 
 2 奇襲 , 癱瘓 
 3 食人 I 
 4 食人 II , 穿刺 
 5 生命偷取 III , 致盲強度 
 來自 /2
 悼亡護身符 · 未切割的精魂寶石（等級 4） 
 Level Effect /37 
 等級 Requires 等級 敏捷 TriggeredWindDancerPlayer 疊層獲得間隔@ 1.5 
 4 10 21 27% 1.44 
 5 14 28 29% 1.42 
 6 18 35 31% 1.4 
 7 22 41 34% 1.38 
 8 26 48 36% 1.36 
 9 31 57 39% 1.34 
 10 36 65 41% 1.32 
 11 41 74 44% 1.3 
 12 46 82 47% 1.28 
 13 52 92 50% 1.26 
 14 58 103 53% 1.24 
 15 64 113 57% 1.22 
 16 66 116 61% 1.2 
 17 72 126 66% 1.18 
 18 78 137 70% 1.16 
 19 84 147 76% 1.14 
 20 90 157 82% 1.12 
 21 88% 1.1 
 22 95% 1.08 
 23 102% 1.06 
 24 110% 1.04 
 25 118% 1.02 
 26 128% 1 
 27 138% 0.98 
 28 148% 0.96 
 29 160% 0.94 
 30 172% 0.92 
 31 185% 0.91 
 32 200% 0.9 
 33 215% 0.89 
 34 232% 0.88 
 35 249% 0.87 
 36 269% 0.86 
 37 290% 0.85 
 38 312% 0.84 
 39 336% 0.83 
 40 362% 0.82 
 關鍵字
 擊退輔助 , Hit , 觸發 , 閃避 , 獲得相當 
 Id
 WindDancer
 BaseType 
 風魔舞者
 Class 
 技能寶石 
 TargetTypes
 地面
 Type
 增益, 消耗保留, OngoingSkill, Persistent, GainsStages, AttackInPlace
 ItemType
 Metadata/Items/Gem/SkillGemWindDancer
 ActiveSkillsCode
 wind_dancer
 Version history /3 
 版本 Changes 
 1.0.0 - 風魔舞者 ：現在每層階段擁有 40% 更多傷害（原為 50%）。
 - 風魔舞者 ：無論你裝備的武器類型為何，颶風之力觸發的攻擊不再造成近戰傷害。
 0.4.0 * 「 風魔舞者 」狂風之力現在在技能等級4–20時造成27%–82%攻擊傷害（原為53%–163%）。
 - 修正了一個錯誤：「風魔舞者」的新星不會隨著範圍傷害的詞綴進行加成。
 0.2.0 現在「風魔舞者」在所有寶石等級下每層會賦予 10% 更多閃避值（原為在寶石等級 4-20 下 15-19%），且在寶石等級 4-20 下每 1.44 至 1.12 秒獲得一個疊層（原為 1.5 至 1.3 秒）。現在「颶風之力」在寶石等級 4-20 下會造成 53-163% 攻擊傷害（原為 40-125%），且現在會使用你主手武器的暴擊率，而不是具有 5% 的基礎暴擊率。現在「風魔舞者」的疊層在被敵人擊中時會消耗，而不是在受到近戰攻擊時。當你被擊中時，「風魔舞者」的疊層獲取計時器不再會被中斷。現在品質會提供 +0 至 0.4 公尺爆炸範圍（原為 +0-1 最大疊層）。
 修正在將武器切換至沒有啟動「風魔舞者」的武器套裝後，「風魔舞者」的疊層依然會保留的錯誤。
 修正由「風魔舞者」觸發的「颶風之力」技能的一部分能力沒有顯示的錯誤。
 Supported By /214 
 火焰同調 階級: 1
 輔助任何會 擊中 的技能，使其 獲得 火焰 傷害，但造成更少 冰冷 和 閃電 傷害。
 風魔舞者
 颶風之力
 效率 I 階級: 1
 輔助任何擁有消耗的技能，使其使用所需的消耗減少。無法輔助保留 精魂 的技能。
 風魔舞者
 颶風之力
 效率 II 階級: 4 (物品等級 45)
 輔助任何技能，使其使用消耗減少。無法輔助保留 精魂 的技能。
 風魔舞者
 颶風之力
 擊退 階級: 3 (物品等級 33)
 輔助任何會 擊中 的技能，使其 擊退 目標。
 風魔舞者
 颶風之力
 生命偷取 I 階級: 2 (物品等級 16)
 輔助會 擊中 的 攻擊 ，使其 物理 傷害 偷取 生命。
 風魔舞者
 颶風之力
 生命偷取 II 階級: 3 (物品等級 33)
 輔助會 擊中 的 攻擊 ，使其 物理 傷害 偷取 生命。
 風魔舞者
 颶風之力
 生命偷取 III 階級: 5 (物品等級 55)
 輔助 攻擊 技能，使其 物理 傷害可以 偷取 生命，且此方法獲得的 偷取 不會在滿血時被移除。
 風魔舞者
 颶風之力
 火焰穿透 II 輔助任何會 擊中 敵人的技能，使 擊中 無視敵人的 火焰 抗性。
 風魔舞者
 颶風之力
 流血 I 輔助任何會 擊中 目標的技能，有一定機率造成 流血 。
 風魔舞者
 颶風之力
 流血 II 輔助任何會 擊中 目標的技能，有一定機率造成 流血 。
 風魔舞者
 颶風之力
 流血 III 輔助任何會 擊中 目標的技能，使其造成 流血 。
 風魔舞者
 颶風之力
 流血 IV 輔助任何會 擊中 的技能，使其對 流血 目標造成更多 近戰 物理 傷害，但自身無法造成 流血 。被輔助的技能也會在 擊中 時造成 切割 。
 風魔舞者
 颶風之力
 犧牲 階級: 3 (物品等級 33)
 輔助 攻擊 ，使它們對處於 點燃 狀態的敵人造成額外 火焰 傷害，但使它們自身無法 點燃 敵人。
 風魔舞者
 颶風之力
 野性殘暴 I 階級: 1
 輔助任何造成傷害的技能，犧牲所有其他 傷害類型 提高其 物理 傷害。
 風魔舞者
 颶風之力
 野性殘暴 II 階級: 2 (物品等級 16)
 輔助任何造成傷害的技能，犧牲所有其他 傷害類型 提高其 物理 傷害。
 風魔舞者
 颶風之力
 純粹殘暴 階級: 5 (物品等級 55)
 輔助任何造成傷害的技能，犧牲所有其他 傷害類型 來提升其 物理 傷害。
 風魔舞者
 颶風之力
 活栓 階級: 2 (物品等級 16)
 輔助任何技能，使其的魔力消耗轉換為消耗生命。無法輔助保留 精魂 的技能。
 風魔舞者
 颶風之力
 阿特路伊的出血 輔助任何技能，使其一部分的魔力消耗轉換為消耗生命。被輔助的技能會 獲得 相當於部分生命消耗的額外 物理 傷害。無法輔助保留 精魂 的技能。
 風魔舞者
 颶風之力
 處刑 I 階級: 1
 輔助任何會 擊中 的技能，使其對 貧血 目標造成更多傷害。
 風魔舞者
 颶風之力
 處刑 II 階級: 4 (物品等級 45)
 輔助任何會 擊中 目標的技能，使其對 貧血 目標造成更多傷害。
 風魔舞者
 颶風之力
 處刑 III 階級: 5 (物品等級 55)
 輔助任何會 擊中 目標的技能，使其對 貧血 目標造成更多傷害，且當你在 貧血狀態 時，會造成更多傷害。
 風魔舞者
 颶風之力
 點燃 I 階級: 1
 輔助任何會 擊中 目標的技能，使其更容易施加 點燃 並使施加於其的 點燃 造成傷害的速度更加快速。
 風魔舞者
 颶風之力
 點燃 II 階級: 3 (物品等級 33)
 輔助任何會 擊中 目標的技能，使其更容易施加 點燃 並使施加於其的 點燃 造成傷害的速度更加快速。
 風魔舞者
 颶風之力
 點燃 III 階級: 5 (物品等級 55)
 輔助任何會 擊中 目標的技能，使其更容易 點燃 並使造成的 點燃 更快造成傷害。
 風魔舞者
 颶風之力
 燒灼烈焰 I 階級: 2 (物品等級 16)
 輔助任何會 擊中 目標的技能，使 點燃 造成更高的傷害，但降低 擊中 造成的傷害。
 風魔舞者
 颶風之力
 燒灼烈焰 II 階級: 3 (物品等級 33)
 輔助任何會 擊中 目標的技能，使 點燃 造成更高的傷害，但降低 擊中 造成的傷害。
 風魔舞者
 颶風之力
 燒灼烈焰 III 階級: 4 (物品等級 45)
 輔助任何會 擊中 目標的技能，使其造成更多的 點燃 傷害，但更少 擊中 傷害。
 風魔舞者
 颶風之力
 永恆烈焰 I 階級: 1
 輔助任何會 擊中 的技能，使其造成的 點燃 持續時間更長。
 風魔舞者
 颶風之力
 永恆烈焰 II 階級: 3 (物品等級 33)
 輔助任何會 擊中 目標的技能，使其受到的 點燃 持續時間延長。
 風魔舞者
 颶風之力
 煉獄 階級: 4 (物品等級 45)
 輔助任何會 擊中 目標的技能，使其造成 暴擊 時刷新 點燃 效果。
 風魔舞者
 颶風之力
 攻其之弱 階級: 2 (物品等級 16)
 輔助任何會 擊中 的技能，使其對 護甲 遭破壞的目標造成更多傷害，但其本身無法 破壞護甲 。無法輔助會 消耗 護甲破壞 的技能。
 風魔舞者
 颶風之力
 燃燒 階級: 3 (物品等級 33)
 輔助 攻擊 技能。擊殺被受輔助技能 點燃 的敵人時，會在短時間內為你的 攻擊 灌注 火焰 傷害。
 風魔舞者
 颶風之力
 暈眩 I 階級: 2 (物品等級 16)
 輔助任何會 擊中 目標的技能，使其 暈眩 累積更快。
 風魔舞者
 颶風之力
 暈眩 II 階級: 4 (物品等級 45)
 輔助任何會 擊中 目標的技能，使其 暈眩 累積更快。
 風魔舞者
 颶風之力
 無情暈眩 階級: 5 (物品等級 55)
 輔助任何會 擊中 目標的技能，使其 暈眩 累積大幅加快但減少傷害。
 風魔舞者
 颶風之力
 打破忍耐 階級: 2 (物品等級 16)
 輔助任何會 擊中 的技能，使其會根據目標的 強度 在 完全破壞 目標的 護甲 時有機率獲得一顆 耐力球 。
 風魔舞者
 颶風之力
 護甲破壞者 I 階級: 1
 輔助任何技能，加強其 護甲破壞 效果。
 風魔舞者
 颶風之力
 護甲破壞者 II 階級: 3 (物品等級 33)
 輔助任何技能，加強其 護甲破壞 效果。
 風魔舞者
 颶風之力
 盛怒鍛造 I 階級: 4 (物品等級 45)
 輔助任何由自身使用或 觸發 的傷害技能，使其消耗 盛怒 來造成更多傷害。如果你的 盛怒 不足，則無法獲得傷害加成。
 風魔舞者
 颶風之力
 盛怒鍛造 II 階級: 5 (物品等級 55)
 輔助任何由自身使用或 觸發 的傷害技能，使其消耗 盛怒 來造成更多傷害。有一定機率在不消耗 盛怒 下，仍視為已消耗而獲得效益。如果你的 盛怒 不足以消耗，則無法獲得傷害加成。
 風魔舞者
 颶風之力
 護甲爆破 階級: 1
 輔助會 擊中 的 攻擊 和 戰吼 ，使其 完全破壞 目標的 護甲 時觸發 火焰 爆炸。
 風魔舞者
 颶風之力
 護甲內爆 階級: 3 (物品等級 33)
 輔助會造成 擊中 的 攻擊 和 戰吼 。當被輔助的技能 擊中 受到 完全破甲 的敵人時會 觸發 內爆，但會使其本身無法造成 護甲破壞 。無法輔助會 消耗 破甲 的技能。
 風魔舞者
 颶風之力
 火焰曝曬 階級: 4 (物品等級 45)
 輔助任何會 擊中 的技能，使其施加 點燃 時造成 曝曬 。
 風魔舞者
 颶風之力
 深度切割 I 階級: 3 (物品等級 33)
 輔助任何會 擊中 的技能，使其造成更少傷害，但造成更強力的 流血 。
 風魔舞者
 颶風之力
 深度切割 II 階級: 5 (物品等級 55)
 輔助任何會 擊中 目標的技能，使其造成更少傷害，但造成更強效的 流血 。
 風魔舞者
 颶風之力
 活力 I 階級: 1
 輔助 持續 的 增益效果 技能，使你在該技能啟動期間，可以獲得更多的生命回復。
 風魔舞者
 颶風之力
 活力 II 階級: 4 (物品等級 45)
 輔助 持續 增益效果 的技能，使你在該技能啟動期間，可以獲得更多的生命回復。
 風魔舞者
 颶風之力
 藥草學 I 階級: 2 (物品等級 16)
 輔助 持續 的 增益效果 技能，使你在該技能啟動期間，可以從 藥劑 獲得更多的生命恢復。
 風魔舞者
 颶風之力
 藥草學 II 階級: 4 (物品等級 45)
 輔助 持續 增益效果 的技能，使你在該技能啟動期間，可以從 藥劑 獲得更多的生命恢復。
 風魔舞者
 颶風之力
 食人 I 階級: 3 (物品等級 33)
 輔助 持續 的 增益效果 技能，使你在該技能啟動期間，可以透過擊殺目標恢復生命。
 風魔舞者
 颶風之力
 食人 II 階級: 4 (物品等級 45)
 輔助 持續 增益效果 的技能，使你在該技能啟動期間，可以透過擊殺目標恢復生命。
 風魔舞者
 颶風之力
 破裂累積 階級: 3 (物品等級 33)
 輔助會 擊中 的技能。被輔助的技能 擊中 沉重暈眩 的目標時，會 加劇 其身上的 流血 。
 風魔舞者
 颶風之力
 護甲破壞 II 輔助會 擊中 目標的技能，使 擊中 根據造成 物理傷害 的一部分造成 護甲破壞 。以被輔助的技能 完全破甲 時，你有機率會獲得一顆 耐力球 。
 風魔舞者
 颶風之力
 護甲破壞 III 輔助會 擊中 目標的技能，使 擊中 根據造成 物理傷害 的一部分造成 護甲破壞 。以被輔助的技能 完全破甲 時，你有機率獲得一顆 耐力球 。
 風魔舞者
 颶風之力
 元素武裝 I 階級: 1
 輔助會 擊中 的 攻擊 技能，使其造成更多 元素 傷害。
 風魔舞者
 颶風之力
 元素武裝 II 階級: 2 (物品等級 16)
 輔助 攻擊 ，使其造成更多 元素 傷害。
 風魔舞者
 颶風之力
 元素匯流 階級: 5 (物品等級 55)
 輔助會 擊中 的 攻擊 技能，使其根據 擊中 目標身上的 元素異常狀態 數量造成更多傷害。但被輔助的技能本身無法造成 元素異常狀態 。
 風魔舞者
 颶風之力
 分量 階級: 5 (物品等級 55)
 輔助造成傷害的技能，提高其 擊中 的最大 物理 傷害。
 風魔舞者
 颶風之力
 銹蝕尖刺 輔助 擊中 時會造成傷害的技能。當被輔助的技能 釘身 一名目標時，也會 加劇 該目標的 流血 。
 風魔舞者
 颶風之力
 荊棘之皮 I 階級: 2 (物品等級 16)
 輔助 持續 增益效果 技能，使你在被輔助的技能啟動期間造成的 荊棘 傷害增加。
 風魔舞者
 颶風之力
 荊棘之皮 II 階級: 4 (物品等級 45)
 輔助 持續 增益效果 技能，使你在被輔助的技能啟動期間造成的 荊棘 傷害增加。
 風魔舞者
 颶風之力
 極惡打擊 I 階級: 2 (物品等級 16)
 輔助 持續 增益效果 技能，使你在被輔助的技能啟動期間，於 貧血 時造成的 攻擊 傷害增加。
 風魔舞者
 颶風之力
 極惡打擊 II 階級: 4 (物品等級 45)
 輔助 持續 增益效果 技能，使你在被輔助的技能啟動期間，於 貧血 時造成的 攻擊 傷害增加。
 風魔舞者
 颶風之力
 冷靜 階級: 3 (物品等級 33)
 輔助 持續 增益效果 技能，使被輔助的技能啟動期間施加在你身上的 點燃 持續時間縮短。
 風魔舞者
 颶風之力
 切割 輔助會 擊中 的 攻擊 技能。被輔助的技能 擊中 時也會造成 切割 ，使目標更容易受到 流血 效果。造成 流血 時便會移除目標的所有 切割 效果。
 風魔舞者
 颶風之力
 堅忍衝擊 I 階級: 1
 輔助任何會 擊中 的技能，使其有機會在造成 沉重暈眩 時獲得一個 耐力球 。 
 風魔舞者
 颶風之力
 堅忍衝擊 II 階級: 4 (物品等級 45)
 輔助任何會 擊中 的技能，使其有機會在造成 沉重暈眩 時獲得一個 耐力球 。 
 風魔舞者
 颶風之力
 索伏的燃焰 輔助會造成 傷害型擊中 的技能，賦予其額外 混沌 傷害，並使 混沌 傷害 貢獻 至 點燃 。
 風魔舞者
 颶風之力
 烏爾尼多的擁抱 輔助會造成 傷害型擊中 的技能，賦予其額外 混沌 傷害，並使 混沌 傷害可以 護甲破壞 。
 風魔舞者
 颶風之力
 烏特雷的出走 輔助擁有等級的技能，若被輔助的技能沒有搭配其他輔助寶石，則賦予其許多額外等級。
 烏特雷的徵兆 輔助可升級的技能，若被輔助的技能恰好搭配一顆其他輔助寶石，則賦予其額外等級。無法輔助無等級的技能。
 烏特雷的占卜術 輔助可升級的技能，若被輔助的技能恰好搭配兩顆其他輔助寶石，則賦予其額外等級。無法輔助無等級的技能。
 阿姆那姆的稅賦 輔助任何會 擊中 目標的技能，使其的 撲殺 一名目標時賦予你一條深淵怪物詞綴。
 風魔舞者
 颶風之力
 壓倒性狂怒 階級: 3 (物品等級 33)
 輔助由你自身使用或 觸發 的傷害與 戰吼 技能。使用被輔助的技能對目標造成 沉重暈眩 時，你的傷害會在短時間內附帶 物理 傷害。
 風魔舞者
 颶風之力
 開放性傷口 階級: 1
 輔助會造成 擊中 的 攻擊 技能。使被該技能施加 流血 的目標，在受該 流血 影響期間增加來自所有來源的承受 物理 傷害。
 風魔舞者
 颶風之力
 開放性傷口 II 階級: 5 (物品等級 55)
 輔助會造成 擊中 的 攻擊 技能。延長該技能所施加的 流血 持續時間，且使被該技能施加 流血 的目標，在受該 流血 影響期間增加來自所有來源的承受 物理 傷害。
 風魔舞者
 颶風之力
 瑟薇拉的虔誠 輔助會造成 擊中 的 攻擊 ，從被擊中的敵人身上觸發鮮血新星。
 風魔舞者
 颶風之力
 碎釘破身 階級: 1
 輔助任何會造成 擊中 的技能。當受到被輔助技能 釘身 的目標被 擊中 時，也會 破壞其護甲 。
 風魔舞者
 颶風之力
 壓抑怒火 階級: 5 (物品等級 55)
 輔助 攻擊 ，使其在 消耗 黑暗 時賦予 盛怒 。
 風魔舞者
 颶風之力
 強化命中 I 階級: 1
 輔助 攻擊 ，使其增加 命中 值。
 風魔舞者
 颶風之力
 強化命中 II 階級: 3 (物品等級 33)
 輔助會 擊中 的 攻擊 ，使其增加 命中 且必定命中滿血的敵人。
 風魔舞者
 颶風之力
 閃電同調 階級: 1
 輔助任何會 擊中 的技能，使其 獲得 閃電 傷害，但造成更少 冰冷 和 火焰 傷害。
 風魔舞者
 颶風之力
 奇襲 階級: 2 (物品等級 16)
 輔助任何會 擊中 的技能，使其 擊中 時 致盲 滿血的目標。
 風魔舞者
 颶風之力
 致盲強度 階級: 5 (物品等級 55)
 輔助任何會 擊中 敵人的技能，增加其施加的 致盲 效果。
 風魔舞者
 颶風之力
 感電 階級: 1
 輔助任何會 擊中 目標的技能，使其更容易施加 感電 。
 風魔舞者
 颶風之力
 中毒 I 輔助任何會 擊中 的技能，有一定機率使目標 中毒 。
 風魔舞者
 颶風之力
 中毒 II 輔助任何會 擊中 的技能，有一定機率使目標 中毒 。
 風魔舞者
 颶風之力
 中毒 III 輔助任何會 擊中 的技能，有一定機率使目標 中毒 ，並對 流血 的目標造成更強力的 中毒 。
 風魔舞者
 颶風之力
 癱瘓 階級: 2 (物品等級 16)
 輔助會 擊中 的 攻擊 ，使其 癱瘓 目標。
 風魔舞者
 颶風之力
 持續感電 階級: 2 (物品等級 16)
 輔助任何會 擊中 目標或造成 感電 的技能，使其 感電 的頻率較低，但持續時間更長。
 風魔舞者
 颶風之力
 近身戰 I 階級: 3 (物品等級 33)
 輔助會 擊中 的 攻擊 ，使其根據目標與你的距離遠近，對目標造成更多傷害。
 風魔舞者
 颶風之力
 近身戰 II 階級: 5 (物品等級 55)
 輔助會 擊中 的 攻擊 ，使其根據目標與你的距離遠近，對目標造成更多傷害。
 風魔舞者
 颶風之力
 超載增幅 階級: 4 (物品等級 45)
 輔助任何會 擊中 目標的技能，提升其 感電 效果但也會反射給你。
 風魔舞者
 颶風之力
 神經超載 階級: 3 (物品等級 33)
 輔助任何會 擊中 的技能。當附近目標 可觸電 時會被標記，以被輔助的技能擊中被標記的目標會對其造成 觸電 。
 風魔舞者
 颶風之力
 衰敗 階級: 1
 輔助任何會 擊中 的技能，造成 中毒 並且會 破壞 目標的 護甲 。無法輔助會 消耗 [ArmourBreak|完全 護甲 破壞的技能。
 風魔舞者
 颶風之力
 爆裂瘟疫 階級: 2 (物品等級 16)
 輔助任何會 擊中 的技能，使其造成 中毒 的目標會隨時間經過累積疫源，並在死亡時引起疫源爆發。無法輔助由 召喚物 使用的技能。
 風魔舞者
 颶風之力
 電刑 階級: 2 (物品等級 16)
 輔助任何會 擊中 的技能，使被輔助技能造成的 閃電 傷害可以施加 觸電 。
 風魔舞者
 颶風之力
 伊歐涅的雷霆 輔助任何會 擊中 的技能，使被輔助技能造成的 閃電 傷害可以施加 觸電 ，但無法施加 感電 。於 觸電 時被擊殺的目標會爆炸，造成等同於一部分生命的 閃電 傷害。
 風魔舞者
 颶風之力
 封鎖 輔助任何會 擊中 的技能，當目標與你的距離越近，技能造成的 釘身 累積更高。
 風魔舞者
 颶風之力
 釘身 階級: 1
 輔助任何會 擊中 目標的技能，使其 物理 傷害可以 釘身 ，但無法再 暈眩 目標。
 風魔舞者
 颶風之力
 釘身 II 輔助任何會 擊中 目標的技能，使其 物理 傷害可以 釘身 ，但無法再 暈眩 目標，同時賦予對於 受禁錮 目標的 暴擊率 。
 風魔舞者
 颶風之力
 釘身 III 輔助任何會 擊中 目標的技能，使其 物理 傷害可以 釘身 ，但無法再 暈眩 目標。被輔助的技能的 釘身 累積會減少，但 釘身 持續時間大幅延長。
 風魔舞者
 颶風之力
 懸賞 階級: 2 (物品等級 16)
 輔助任何會 擊中 目標的技能，使其擊殺的目標也會賦予 藥劑 和 護符 充能。
 風魔舞者
 颶風之力
 懸賞 II 輔助任何會 擊中 目標的技能，使得擊殺的目標也會賦予更多 藥劑 和 護符 充能。
 風魔舞者
 颶風之力
 魔力恩惠 輔助會 擊中 目標的技能，使其擊殺的目標賦予更多的魔力藥劑充能。
 風魔舞者
 颶風之力
 生命恩惠 輔助會 擊中 目標的技能，使其擊殺的目標賦予更多的生命藥劑充能。
 風魔舞者
 颶風之力
 生命吸取 階級: 1
 輔助任何會 擊中 的技能，在 撲殺 目標時恢復生命。
 風魔舞者
 颶風之力
 魂魄吸取 階級: 3 (物品等級 33)
 輔助任何會 擊中 的技能，在 撲殺 目標時恢復魔力。
 風魔舞者
 颶風之力
 亢奮 階級: 1
 輔助由自身使用或 觸發 的傷害性技能。使用被輔助的技能對目標造成 感電 或 觸電 時，會使你在短時間內以 閃電 灌注自身的傷害。
 風魔舞者
 颶風之力
 遞增之毒 階級: 1
 輔助任何會 擊中 的技能，使其能在目標身上施加額外一層[中毒]，但會縮短 中毒 的持續時間。
 風魔舞者
 颶風之力
 閃電曝曬 階級: 4 (物品等級 45)
 輔助任何會 擊中 的技能，使其施加 感電 時造成 曝曬 。
 風魔舞者
 颶風之力
 致命毒藥 I 階級: 2 (物品等級 16)
 輔助任何會 擊中 的技能，使其造成更少傷害，但造成更強力的 中毒 。
 風魔舞者
 颶風之力
 致命毒藥 II 階級: 4 (物品等級 45)
 輔助任何會 擊中 的技能，使其造成更少傷害，但造成更強效的 中毒 。
 風魔舞者
 颶風之力
 極速苦痛 I 階級: 1
 輔助任何造成傷害的技能，使其造成更多持續傷害，但縮短其持續時間。
 風魔舞者
 颶風之力
 極速苦痛 II 階級: 3 (物品等級 33)
 輔助任何造成傷害的技能，使其造成更多持續傷害，但縮短其持續時間。
 風魔舞者
 颶風之力
 迅疾苦痛 階級: 5 (物品等級 55)
 輔助任何造成傷害的技能，使效果持續時間少於一秒的技能造成更多非 異常狀態 的持續傷害。
 風魔舞者
 颶風之力
 緩速強度 階級: 1
 輔助任何技能，使得施加的 緩速 效果更強。
 風魔舞者
 颶風之力
 精準 I 階級: 1
 輔助 持續 的 增益效果 技能，使你在該技能啟動期間，可以獲得更多的 命中 值。
 風魔舞者
 颶風之力
 精準 II 階級: 4 (物品等級 45)
 輔助 持續 的 增益效果 技能，使你在該技能啟動期間，可以獲得更多的 命中 值。
 風魔舞者
 颶風之力
 撲殺 I 階級: 4 (物品等級 45)
 輔助會 擊中 的 攻擊 技能，使其 撲殺 擊中 的 稀有和傳奇 目標。
 風魔舞者
 颶風之力
 撲殺 II 階級: 5 (物品等級 55)
 輔助會 擊中 的 攻擊 技能，使其 撲殺 擊中 的 稀有和傳奇 目標，並增加其 撲殺 目標的門檻。
 風魔舞者
 颶風之力
 遠程射擊 I 階級: 2 (物品等級 16)
 輔助 攻擊 ，使其在遠處造成更多傷害。
 風魔舞者
 颶風之力
 遠程射擊 II 階級: 3 (物品等級 33)
 輔助 攻擊 ，使其在遠處造成更多傷害。
 風魔舞者
 颶風之力
 破壞姿態 階級: 3 (物品等級 33)
 輔助 攻擊 ，使其對完全 護甲破壞 的目標造成 目眩 。
 風魔舞者
 颶風之力
 冷卻時間恢復 I 階級: 3 (物品等級 33)
 輔助具冷卻時間的技能，增加其 冷卻時間恢復率 速度。無法輔助由 召喚物 使用的技能。
 風魔舞者
 颶風之力
 冷卻時間恢復 II 階級: 4 (物品等級 45)
 輔助具冷卻時間的技能，增加其 冷卻時間恢復率 速度。無法輔助由 召喚物 使用的技能。
 風魔舞者
 颶風之力
 疾病 輔助會 擊中 的技能，使被輔助的技能造成 流血 的基礎機率改為套用至 中毒 的基礎機率，並使 中毒 的基礎機率改為套用至 流血 機率。
 風魔舞者
 颶風之力
 無遠弗屆 輔助會在一定範圍造成傷害的 攻擊 技能。被輔助的技能會大幅增加範圍效果，但對附近目標擁有更少 命中 。
 風魔舞者
 颶風之力
 憐憫 輔助由自身使用或 觸發 、會造成 傷害性擊中 的技能。若你在施加被輔助的技能時有 異常狀態 ，輔助技能便會造成更強的對應 異常狀態 ，同時移除其對你造成的 異常狀態 。
 風魔舞者
 颶風之力
 偷襲 輔助會造成傷害性 擊中 的技能。被輔助的技能對被 致盲 的目標更容易造成 暴擊 ，並會對被 致盲 的目標造成更高的 暴擊 傷害，但本身無法造成 致盲 。
 風魔舞者
 颶風之力
 滿腔熱血 階級: 3 (物品等級 33)
 輔助 持續 增益效果 技能，使被輔助的技能啟動期間施加在你身上的 冰凍 持續時間縮短。
 風魔舞者
 颶風之力
 狂亂反擊 階級: 2 (物品等級 16)
 輔助由自身使用或 觸發 、且會 擊中 的 攻擊 技能，使其在 擊中 時 消耗 受招架 減益效果 ，來賦予你一個 狂怒球 。無法輔助原本就會 消耗 受招架 減益效果 的技能。
 風魔舞者
 颶風之力
 穿刺 階級: 4 (物品等級 45)
 輔助會 擊中 的 攻擊 ，使其在 擊中 時造成 穿刺 ，但無法抽取 穿刺 。
 風魔舞者
 颶風之力
 混合劑 輔助任何會 擊中 的技能。由這些 擊中 造成的 流血 對 中毒 目標具有更強的效果，且由被輔助的技能對 流血 目標造成的 中毒 具有更強的效果。
 風魔舞者
 颶風之力
 能量抑制 階級: 2 (物品等級 16)
 輔助由你自己使用或 觸發 的任何技能，若你擁有 能量球 ，則會使其造成更多傷害，但會防止其消耗 能量球 。無法輔助需要 能量球 才能使用的技能。
 風魔舞者
 颶風之力
 凍結怨恨 階級: 2 (物品等級 16)
 輔助會 擊中 的技能，使其在對 冰凍 目標造成 致命一擊 時 觸發 寒冰碎片 。無法輔助由 召喚物 或 圖騰 使用的技能。
 風魔舞者
 颶風之力
 托沃的寧靜 輔助會造成 傷害型擊中 的技能，賦予其額外 混沌 傷害，並使 混沌 傷害 貢獻 至 冰凍累積 。
 風魔舞者
 颶風之力
 萊基亞塔的流動 輔助會造成 傷害型擊中 的技能，使其 擊中 將目標 元素抗性 視為顛倒。
 風魔舞者
 颶風之力
 特卡蒂的憤怒 輔助會 擊中 的技能。你的 盛怒 越高，被輔助的技能施加的 中毒 造成傷害的速度越快。
 風魔舞者
 颶風之力
 艾爾卡莉之慾 輔助任何可以 擊中 目標的技能，目標身上越多 中毒 效果，使其造成的傷害逐漸提高。
 風魔舞者
 颶風之力
 放大增幅 階級: 2 (物品等級 16)
 輔助任何會 擊中 目標的技能，使其 感電 更加有效。
 風魔舞者
 颶風之力
 活靶 階級: 3 (物品等級 33)
 輔助任何會造成 擊中 的技能。被輔助技能 釘身 的目標在受到 釘身 期間增加承受的 物理 傷害。
 風魔舞者
 颶風之力
 割除 階級: 3 (物品等級 33)
 輔助會造成 擊中 的 攻擊 。被輔助的技能在 擊中 時會額外抽取一層 穿刺 。
 風魔舞者
 颶風之力
 冰冷同調 階級: 1
 輔助任何會 擊中 的技能，使其 獲得 冰冷 傷害，但造成更少 火焰 和 閃電 傷害。
 風魔舞者
 颶風之力
 增幅光環 I 階級: 1
 輔助任何有範圍效果的技能，使其範圍擴大。
 風魔舞者
 颶風之力
 增幅光環 II 階級: 3 (物品等級 33)
 輔助任何有範圍效果的技能，使其範圍擴大。
 風魔舞者
 颶風之力
 超暴擊 階級: 3 (物品等級 33)
 輔助任何會 擊中 敵人的技能，使其 暴擊 造成更多傷害，但降低 暴擊 率。
 風魔舞者
 颶風之力
 魔力偷取 階級: 2 (物品等級 16)
 輔助會 擊中 的 攻擊 ，使其 物理 傷害 偷取 魔力。
 風魔舞者
 颶風之力
 歐辛的誓言 輔助會 擊中 敵人的技能，使其 魔力偷取 基於 元素 傷害而不是 物理 傷害。
 風魔舞者
 颶風之力
 混沌同調 階級: 3 (物品等級 33)
 輔助會 擊中 敵人的技能，使其 獲得 混沌 傷害，但消耗更多魔力。
 風魔舞者
 颶風之力
 集中範圍 階級: 1
 輔助任何有範圍效果的技能，使該範圍變得更小，但其造成的任何範圍傷害更高。
 風魔舞者
 颶風之力
 霜咬 I 階級: 1
 輔助由你自身使用或 觸發 的傷害性技能與 戰吼 。使用被輔助技能 冰凍 目標時，會獲得一個短暫以 冰冷 灌注你傷害的 增益 。
 風魔舞者
 颶風之力
 霜咬 II 階級: 3 (物品等級 33)
 輔助由你自身使用或 觸發 的傷害性技能與 戰吼 。使用被輔助技能 冰凍 目標時，會獲得一個短暫以 冰冷 灌注你傷害的 增益 。
 風魔舞者
 颶風之力
 瓦特爾的復仇 輔助由自身使用或 觸發 、且可以 擊中 的 攻擊 和 戰吼 技能。以被輔助的技能 冰凍 一名敵人會短暫的以 冰冷 傷害強化自身和友方，持續一段時間。
 風魔舞者
 颶風之力
 冰凍 階級: 2 (物品等級 16)
 輔助任何會 擊中 的技能，使其能更有效地 冰凍 目標。
 風魔舞者
 颶風之力
 元素專注 階級: 3 (物品等級 33)
 輔助任何會 擊中 目標的技能，使其造成更高的 元素傷害 ，但無法造成 元素異常狀態 。
 風魔舞者
 颶風之力
 燐火 階級: 2 (物品等級 16)
 輔助任何會 擊中 目標的技能，在短暫延遲後將其造成的 點燃 擴散 至附近的目標。
 風魔舞者
 颶風之力
 凋零之觸 階級: 1
 輔助任何會 擊中 的技能，使其有一定機率在 擊中 時為目標施加 凋零 。
 風魔舞者
 颶風之力
 冰霜匯聚 階級: 2 (物品等級 16)
 輔助任何會 擊中 目標的技能，使其在 冰凍 目標周圍創造出數道 冰緩地面 。
 風魔舞者
 颶風之力
 電擊虹吸 輔助任何會 擊中 的技能，使其擊殺 感電 目標時恢復 能量護盾 。
 風魔舞者
 颶風之力
 感電傳導 I 階級: 2 (物品等級 16)
 輔助任何會 擊中 的技能，使你在 感電 一名目標時，有一定機率同時 感電 附近的目標。
 風魔舞者
 颶風之力
 感電傳導II 輔助任何會 擊中 的技能，使你在 感電 一名目標時，有一定機率同時 感電 附近的目標。總是 感電 濕透 的目標。
 風魔舞者
 颶風之力
 深度冰凍 階級: 1
 輔助任何會 擊中 目標的技能，使其造成的 冰凍 持續時間延長。
 風魔舞者
 颶風之力
 精確暴擊 輔助任何會 擊中 目標的技能，使其較常 暴擊 ，但造成更少的 暴擊 傷害。
 風魔舞者
 颶風之力
 霜火 階級: 3 (物品等級 33)
 輔助任何會 擊中 的技能，在 點燃 一名 冰凍 目標時 消耗 所有 冰凍 ，以強化該 點燃 的效果。無法輔助會 消耗 冰凍 或 點燃 的技能。
 風魔舞者
 颶風之力
 烈風暴 階級: 3 (物品等級 33)
 輔助任何會 擊中 目標的技能。受到被輔助的技能 感電 的目標，在承受 點燃 造成的 火焰 傷害時，會承受額外 閃電 傷害。
 風魔舞者
 颶風之力
 刺骨冰霜 I 階級: 3 (物品等級 33)
 輔助任何會 擊中 的技能，使其對 冰凍 的目標造成更多傷害，但消耗其 冰凍 狀態。無法輔助本身就已經會 消耗 冰凍 的技能。
 風魔舞者
 颶風之力
 刺骨冰霜 II 階級: 5 (物品等級 55)
 輔助任何會 擊中 的技能，使其對 冰凍 的目標造成更多傷害但消耗他們的 冰凍 狀態，並改為 冰緩 他們。無法輔助本身就已經會消耗 冰凍 的技能。
 風魔舞者
 颶風之力
 火熱死寂 階級: 2 (物品等級 16)
 輔助會造成 擊中 的任何技能，使其造成 點燃 的目標在死亡時有機率發生爆炸。
 風魔舞者
 颶風之力
 弱點感知 階級: 1
 輔助任何會 擊中 的技能，使其會對滿血的目標施加 暴擊弱點 。
 風魔舞者
 颶風之力
 冰冷曝曬 階級: 4 (物品等級 45)
 輔助任何會 擊中 的技能，使其施加 冰凍 時造成 曝曬 。
 風魔舞者
 颶風之力
 清晰 I 階級: 1
 輔助 持續 的 增益效果 技能，使你在該技能啟動期間，可以獲得更多的魔力回復。
 風魔舞者
 颶風之力
 清晰 II 階級: 4 (物品等級 45)
 輔助 持續 的 增益效果 技能，使你在該技能啟動期間，可以獲得更多的魔力回復。
 風魔舞者
 颶風之力
 強力曝曬 階級: 2 (物品等級 16)
 輔助會對目標造成 曝曬 的技能，提高該施加 曝曬 的效果。
 風魔舞者
 颶風之力
 崛起風暴 階級: 2 (物品等級 16)
 輔助會造成傷害的技能，使其在過去8秒內根據使用的每一種不同 元素 類型的技能，提高被輔助的技能所造成的 元素傷害 。不能輔助 召喚物 技能。
 風魔舞者
 颶風之力
 骨片 階級: 2 (物品等級 16)
 風魔舞者
 颶風之力
 激怒 階級: 2 (物品等級 16)
 輔助 擊中 目標時可造成傷害的技能，使被輔助的技能的所有傷害 獲得 來源改為被視為 獲得 額外 冰冷 傷害。
 風魔舞者
 颶風之力
 秘術 I 階級: 2 (物品等級 16)
 輔助 持續 增益效果 技能，使你在被輔助的技能啟動期間，於 能量護盾 全滿時增加造成的 法術 傷害。
 風魔舞者
 颶風之力
 秘術 II 階級: 4 (物品等級 45)
 輔助 持續 增益效果 技能，使你在被輔助的技能啟動期間，於 能量護盾 全滿時增加造成的 法術 傷害。
 風魔舞者
 颶風之力
 湧升流 I 輔助 持續 增益效果 技能，使你在被輔助的技能啟動期間，於魔力未滿時你的 召喚物 造成的傷害增加。
 風魔舞者
 颶風之力
 湧升流 II 輔助 持續 增益效果 技能，使你在被輔助的技能啟動期間，於魔力未滿時你的 召喚物 造成的傷害增加。
 風魔舞者
 颶風之力
 不屈之心 階級: 3 (物品等級 33)
 輔助 持續 增益效果 技能，使被輔助的技能啟動期間施加在你身上的 感電 持續時間縮短。
 風魔舞者
 颶風之力
 靜電震盪 階級: 3 (物品等級 33)
 輔助會 擊中 的技能。以被輔助的技能 擊中 一名目標並使其 感電 或 觸電 時會 觸發 靜電震盪，使該目標成為 閃電 傷害的來源，向周朝目標持續發射脈衝。
 風魔舞者
 颶風之力
 接地棒 階級: 3 (物品等級 33)
 輔助造成 擊中 的 攻擊 。當你以被輔助的技能 感電 敵人時，會對其施加接地棒 減益效果 。以 連鎖 的 閃電 束 擊中 受到接地棒影響的敵人時會 觸發 閃電爆裂。當敵人不再處於 感電 狀態時，接地棒效果會被移除。
 風魔舞者
 颶風之力
 活體閃電 I 階級: 2 (物品等級 16)
 輔助會 擊中 的技能。當這些技能以 擊中 造成 閃電 傷害時，會 觸發 活體閃電以召喚數道活體閃電，並多次使用 對應 的活體電光技能。目標不會直接與這些閃電交戰，且可以穿過它們。無法輔助由 召喚物 使用的技能。
 風魔舞者
 颶風之力
 活體閃電 II 階級: 4 (物品等級 45)
 輔助會 擊中 的技能。當這些技能以 擊中 造成 閃電 傷害時，會 觸發 活體閃電以召喚數道活體閃電，並多次使用 對應 的活體電光技能。目標不會直接與這些閃電交戰，且可以穿過它們。無法輔助由 召喚物 使用的技能。
 風魔舞者
 颶風之力
 磁化電極 階級: 3 (物品等級 33)
 輔助會 擊中 的技能。當被輔助的技能 擊中 一名位於其他 被感電 或 觸電 目標周圍的目標時，會觸發電極裂隙，將周遭目標不斷吸入， 阻礙 他們並每隔一段時間造成 閃電 傷害。
 風魔舞者
 颶風之力
 艾許的光芒 輔助會造成 傷害型擊中 的技能，賦予其額外 混沌 傷害，並使 混沌 傷害 貢獻 至 感電 。
 風魔舞者
 颶風之力
 阿茲里的共融 輔助 常駐 技能，使其 保留 生命而非 精魂 。無法輔助會創造 召喚物 的技能。
 風魔舞者
 颶風之力
 瓦拉什塔的祝福 輔助任何可以造成傷害的技能，使其根據過去幾秒內所使用的不同 號令 技能數量造成更多傷害。無法輔助由 召喚物 使用的技能。
 風魔舞者
 颶風之力
 雷鳴湍流 階級: 1
 輔助會 擊中 的技能。以被輔助的技能 感電 或 觸電 一名目標時會 觸發 雷鳴湍流，向周遭 濕透 的目標發射 連鎖 閃電 投射物 。
 風魔舞者
 颶風之力
 易碎鎧甲 階級: 3 (物品等級 33)
 輔助任何會 擊中 的技能。以受輔助技能 冰凍 目標會使其承受的 物理 傷害造成 護甲破壞 。以被輔助技能 完全破壞護甲 同時也會增加其承受來自 擊中 的 冰冷 傷害。
 風魔舞者
 颶風之力
 實用魔法 階級: 3 (物品等級 33)
 輔助會 擊中 的技能。以被輔助的技能 沉重暈眩 目標時會在持續時間造成更多 法術 傷害。
 風魔舞者
 颶風之力
 實用魔法 II 輔助會 擊中 的技能。以被輔助的技能 沉重暈眩 目標時會在持續時間造成更多 法術 傷害。
 風魔舞者
 颶風之力
 元素穿透 輔助任何會 擊中 的技能，使這些 擊中 穿透 目標的 元素 抗性。
 風魔舞者
 颶風之力
 魔能氣場 階級: 5 (物品等級 55)
 輔助 持續 增益效果 技能，使進入 貧魔 狀態時，在短時間內即使魔力不足，也不會阻止你施放 法術 或 觸發 。
 風魔舞者
 颶風之力
 釘身 階級: 2 (物品等級 16)
 輔助任何會 擊中 目標的技能，使其施加的 釘身 持續更久。
 風魔舞者
 颶風之力
 魁儡大師 I 階級: 2 (物品等級 16)
 輔助 持續 增益效果 技能，使你的 召喚物 在被輔助技能啟用期間 復甦 時，有機率獲得一層 魁儡大師 。
 風魔舞者
 颶風之力
 魁儡大師 II 階級: 4 (物品等級 45)
 輔助 持續 增益效果 技能，使你的 召喚物 在被輔助技能啟用期間 復甦 時，有機率獲得一層 魁儡大師 。
 風魔舞者
 颶風之力
 觸電延長 階級: 3 (物品等級 33)
 輔助會造成 擊中 的任何技能，使其施加的 觸電 持續時間更長，並對目標施加 電斥 疊層，以提高其受到的 閃電傷害 。
 風魔舞者
 颶風之力
 瑟薇拉的怨恨 輔助任何會 擊中 的技能，使其 消耗 目標身上的 冰凍 狀態以施加 腐化之血 。無法輔助本身已會 消耗 冰凍 的技能。
 風魔舞者
 颶風之力
 禁忌祭者的再現 風魔舞者
 颶風之力
 她的宣告 輔助 持續 的 增益效果 技能，使進入你 存在範圍 的目標在該技能啟動期間成為 被威嚇 狀態。
 風魔舞者
 颶風之力
 神使之心 輔助 持續 的 增益效果 技能，使目標有機率以你的 抗性 為 90% 計算其 擊中傷害 ，該技能啟動期間生效。
 風魔舞者
 颶風之力
 烏特雷的儀式 輔助具有冷卻時間的技能，使其使用時獲得 滿溢聖杯 。被輔助的技能在你的生命藥劑效果期間造成更多傷害，並在你的魔力藥劑效果期間獲得更高的魔力消耗 效用 。
 風魔舞者
 颶風之力
 仲裁者的延伸 輔助 持續 的 增益效果 技能，使你在該技能啟動期間定期為你 存在範圍 內的友方賦予 守護 。
 風魔舞者
 颶風之力
 沃拉娜的圍攻 輔助 擊中 目標且具有範圍效果的技能，擴大其影響範圍，並使其對 孤立 目標造成更多 擊中 傷害。
 風魔舞者
 颶風之力
 莫里根的洞察 輔助任何會 擊中 的技能，使其造成更多傷害，並在消耗目標身上的 冰凍 時觸發自然交換。無法輔助會 消耗 冰凍 的技能。
 風魔舞者
 颶風之力
 震盪符文 輔助會 擊中 的 攻擊 ，使其在 沉重暈眩 時從目標位置處釋放一道符文震波。震波會消耗 符文保護 ，且不會在你沒有足夠 符文保護 時 觸發 。
 風魔舞者
 颶風之力
 符文灌注 輔助你使用或自行 觸發 的 攻擊 ，使其消耗 符文保護 來使用，但會根據其 符文保護 消耗量造成額外 物理 傷害。不能輔助 引導 技能、 持續 技能或沒有消耗的技能。
 風魔舞者
 颶風之力
 符文提取 輔助任何會造成傷害的技能。以被輔助的技能擊殺目標時，有機率掉落一個 維里西姆灌注 痕跡 。
 風魔舞者
 颶風之力
 淨化烈焰 輔助任何會 擊中 目標的技能，使施加的 點燃 造成更多傷害，但技能會增加 符文保護 消耗。
 風魔舞者
 颶風之力
 治癒符文 輔助 持續 的 增益效果 技能，使你失去 符文保護 並根據失去的 符文保護 量治療附近的友方。治療量會在生命未滿的友方之間均分。
 風魔舞者
 颶風之力
 奧爾羅斯的傲慢 輔助由你自身使用或 觸發 、且會 擊中 的 攻擊 ，使其消耗 符文保護 來使用，但會根據其 符文保護 消耗量造成額外 物理 和 冰冷 傷害，並使 物理 傷害 貢獻 至 冰凍累積 。不能輔助 引導 技能、 持續 技能或沒有消耗的技能。
 風魔舞者
 颶風之力
 商城物品 /2 
 隱藏特效效果 
 物品外觀 , 其它 
 Cost: 40 
 移除玩家極地裝甲、暴風之盾、鮮血狂怒、熔岩護盾、迷蹤、石化之血、光環、病疫之難、凋零之步、詛咒和捷光環的視覺特效。
 風魔舞者．絢爛極光 
 風魔舞者外觀 , 絢爛極光 
 Cost: 55 
 將技能「風魔舞者」的特效替換為絢爛極光。
 風魔舞者 
 wind_dancer_tracker
 Wind Dancer
 IsInvisible
 1
 IsShowCount
 1
 BuffGroupsID
 29
 IsBuffDefinition
 1
 BuffMergeModesID
 2
 風魔舞者 
 在被擊中前你有更多 閃避值 
 wind_dancer_total_evasion_rating_+%_final
 Wind Dancer
 IsShowCount
 1
 BuffGroupsID
 29
 IsBuffDefinition
 1
 BuffMergeModesID
 1
 Code wind dancer total evasion rating +% final IsPublic 0 IsLocal 0 IsWeaponLocal 0 IsProxied IsParty 0 IsVirtual 0 IsScalable 1 StatSemantics 1 
 風魔舞者 
 wind_dancer_reservation
 Wind Dancer
 IsInvisible
 1
 IsSkillBuff
 1
 IsShowCount
 1
 BuffGroupsID
 29
 IsBuffDefinition
 1
 BuffMergeModesID
 2
 風魔舞者 
 Brutal Restraint : Balbala 
 在你強勢時迎敵，弱勢時避敵；
隨著暴風襲擊。
 Wind Dancer
 風魔舞者 Attr /9 
 名稱 Value 
 Source 永恆珠寶 
 Source Brutal Restraint 
 Code maraketh_keystone_1 
 Icon Art/2DArt/SkillIcons/passives/WindDancer.png 
 名稱 風魔舞者 
 Type 關鍵天賦 
 Weight 100 
 Stats dummy_stat_display_nothing Min: 0 Max: 0 
 Flavour Invite the enemy when you are strong, evade them when you are weak;
strike with the coming of the storm. 
 Alternate Passive /2 
 Faction 關鍵天賦 
 Kalguuran
 Vorana: 黑暗血鐮訓練 市集/Trade 
 Medved: 循環教義 市集/Trade 
 Olroth: 騎士信條 市集/Trade 
 深淵
 Amanamu: 血肉獻祭 市集/Trade 
 Kulemak: 忠誠獻祭 市集/Trade 
 Kurgal: 心靈獻祭 市集/Trade 
 Tecrod: 鮮血獻
```

## English

```text
SkillGemWindDancer "> 
 Wind Dancer 
 Buff 
 Attack , Persistent , Trigger , AoE , Staged 
 Tier: 4 
 Level: (4 — 20) 
 Reservation: 30 Spirit 
 Requires: Level (10 — 90) , (21 — 157) Dex 
 Requires: Any Martial Weapon 
 While active, periodically grants stages of a buff that gives you more Evasion per stage. Being Hit by an Enemy while you have this buff consumes all stages to Trigger Gale Force, damaging and Knocking Back enemies around you.
 Buff 
 3 maximum stages
 Gain a stage every (1.44 — 1.12) seconds
 10 % more Evasion Rating per stage
Lose all stages when Hit by an Enemy to Trigger Gale Force
 base deal no damage [1] 
 Gale Force 
 Cooldown Time: 0.25 s 
 Attack Damage: (27 — 82)% of base 
 Knocks Back Enemies
 Explosion radius is 1.6 metres
 100 % more area of effect per stage lost
 50 % more damage per stage lost
 25 % more Knockback distance per stage lost
 attack is not melee override [1] 
 chance to trigger wind dancer on taken hit % [100] 
 is area damage [1] 
 triggerable in any set [1] 
 visual hit effect physical is wind [1] 
 Additional Effects From Quality: 
 +(0 — 0.4) metres to explosion radius
 (0 — 40) % more damage per stage lost 
 Skills can be managed in the Skills Panel.
 Show hidden stats 
 Recommended Support Gems /5 
 Tier Gems 
 1 Pin 
 2 Surprise Attack , Maim 
 3 Cannibalism I 
 4 Cannibalism II , Impale 
 5 Life Leech III , Blinding Potency 
 From /2
 Lament Amulet · Uncut Spirit Gem (Level 4) 
 Level Effect /37 
 Level Requires Level Dex TriggeredWindDancerPlayer Gain a stage every 1.5 seconds 
 4 10 21 27% 1.44 
 5 14 28 29% 1.42 
 6 18 35 31% 1.4 
 7 22 41 34% 1.38 
 8 26 48 36% 1.36 
 9 31 57 39% 1.34 
 10 36 65 41% 1.32 
 11 41 74 44% 1.3 
 12 46 82 47% 1.28 
 13 52 92 50% 1.26 
 14 58 103 53% 1.24 
 15 64 113 57% 1.22 
 16 66 116 61% 1.2 
 17 72 126 66% 1.18 
 18 78 137 70% 1.16 
 19 84 147 76% 1.14 
 20 90 157 82% 1.12 
 21 88% 1.1 
 22 95% 1.08 
 23 102% 1.06 
 24 110% 1.04 
 25 118% 1.02 
 26 128% 1 
 27 138% 0.98 
 28 148% 0.96 
 29 160% 0.94 
 30 172% 0.92 
 31 185% 0.91 
 32 200% 0.9 
 33 215% 0.89 
 34 232% 0.88 
 35 249% 0.87 
 36 269% 0.86 
 37 290% 0.85 
 38 312% 0.84 
 39 336% 0.83 
 40 362% 0.82 
 Acronym
 Knockback , Hit , Trigger , Evasion , Gain 
 Id
 WindDancer
 BaseType 
 Wind Dancer
 Class 
 Skill Gems 
 TargetTypes
 Ground
 Type
 Buff, HasReservation, OngoingSkill, Persistent, GainsStages, AttackInPlace
 ItemType
 Metadata/Items/Gem/SkillGemWindDancer
 ActiveSkillsCode
 wind_dancer
 Version history /4 
 Version Changes 
 1.0.0 - Wind Dancer : Now has 40% more damage per Stage (previously 50%).
 - Wind Dancer : the Gale Force triggered attack no longer deals melee damage, regardless of the type of weapon you have equipped.
 0.4.0 - Wind Dancer: Gale Force now deals 27%-82% of Attack Damage at Gem Levels 4-20 (previously 53%-163%).
 - Fixed a bug where Wind Dancer's nova did not scale with modifiers to area damage.
 0.2.0 - Wind Dancer now grants 10% more Evasion Rating per stage at all Gem levels (previously 15-19% at Gem levels 4-20), and gains a Stage every 1.44 to 1.12 seconds at Gem levels 4-20 (previously 1.5 to 1.3 seconds). Gale Force now deals 53-163% of Attack Damage at Gem levels 4-20 (previously 40-125%), and now uses the Critical Hit chance of your main-hand weapon instead of having a baseline 5% Critical Hit chance. Wind Dancer stages are now consumed on being Hit by an Enemy, instead of from a Melee Attack. Wind Dancer's stage gain timer is no longer interrupted when you are hit. Quality now provides +0 to 0.4 metres to Explosion Radius (previously +0-1 to Maximum Stages).
 - Wind Dancer's Gale Force has had the Knockback distance reduced.
 - Fixed a bug where Wind Dancer stages could be kept after weapon swapping to a weapon set that did not have Wind Dancer activated.
 - Fixed a bug where some of the stats on the Gale Force Skill triggered by Wind Dancer were not being displayed.
 - Wind Dancer's Gale Force has had the Knockback distance reduced.
 0.1.0e * Fixed an instance crash with Wind Dancer.
 Supported By /214 
 Fire Attunement Tier: 1
 Supports any Skill that Hits , causing it to Gain Fire damage but deal less Cold and Lightning damage.
 Wind Dancer
 Gale Force
 Efficiency I Tier: 1
 Supports any Skill with a cost, making it cost less to use. Cannot Support Skills which reserve Spirit .
 Wind Dancer
 Gale Force
 Efficiency II Tier: 4 (Item Level 45)
 Supports any Skill with a cost, making it cost less to use. Cannot Support Skills which reserve Spirit .
 Wind Dancer
 Gale Force
 Knockback Tier: 3 (Item Level 33)
 Supports any Skill that Hits , causing it to Knock Back targets.
 Wind Dancer
 Gale Force
 Life Leech I Tier: 2 (Item Level 16)
 Supports Attacks that Hit , causing their Physical damage to Leech Life.
 Wind Dancer
 Gale Force
 Life Leech II Tier: 3 (Item Level 33)
 Supports Attacks that Hit , causing their Physical damage to Leech Life.
 Wind Dancer
 Gale Force
 Life Leech III Tier: 5 (Item Level 55)
 Supports Attacks that Hit , causing their Physical damage to Leech Life and preventing Leech gained this way from being removed at full Life.
 Wind Dancer
 Gale Force
 Fire Penetration II Supports any Skill that Hits , making those Hits ignore the target's Fire resistance.
 Wind Dancer
 Gale Force
 Bleed I Supports any Skill that Hits , giving it a chance to inflict Bleeding .
 Wind Dancer
 Gale Force
 Bleed II Supports any Skill that Hits , giving it a chance to inflict Bleeding .
 Wind Dancer
 Gale Force
 Bleed III Supports any Skill that Hits , causing it to inflict Bleeding .
 Wind Dancer
 Gale Force
 Bleed IV Supports any Skill that Hits , causing it to deal more Melee Physical damage to Bleeding targets, but be unable to inflict Bleeding itself. Supported Skills also inflict Incision on Hit .
 Wind Dancer
 Gale Force
 Immolate Tier: 3 (Item Level 33)
 Supports Attacks , granting them extra Fire Damage against Ignited enemies but making them unable to Ignite enemies themselves.
 Wind Dancer
 Gale Force
 Brutality I Tier: 1
 Supports any Skill that deals damage, boosting its Physical damage at the expense of all other Damage Types .
 Wind Dancer
 Gale Force
 Brutality II Tier: 2 (Item Level 16)
 Supports any Skill that deals damage, boosting its Physical damage at the expense of all other Damage Types .
 Wind Dancer
 Gale Force
 Pure Brutality Tier: 5 (Item Level 55)
 Supports any Skill that deals damage, boosting its Physical damage at the expense of all other Damage Types .
 Wind Dancer
 Gale Force
 Lifetap Tier: 2 (Item Level 16)
 Supports any Skill, turning its Mana cost into a Life cost. Cannot Support Skills which reserve Spirit .
 Wind Dancer
 Gale Force
 Atalui's Bloodletting Supports any Skill, turning a portion of its Mana cost into a Life cost. Supported Skills also Gain a portion of their Life cost as extra Physical damage. Cannot Support Skills which reserve Spirit .
 Wind Dancer
 Gale Force
 Execute I Tier: 1
 Supports any Skill that Hits , causing it to deal more damage against targets on Low Life .
 Wind Dancer
 Gale Force
 Execute II Tier: 4 (Item Level 45)
 Supports any Skill that Hits , causing it to deal more damage against targets on Low Life .
 Wind Dancer
 Gale Force
 Execute III Tier: 5 (Item Level 55)
 Supports any Skill that Hits , causing it to deal more damage against targets on Low Life , as well as dealing more damage while you are on Low Life .
 Wind Dancer
 Gale Force
 Ignite I Tier: 1
 Supports any Skill that Hits , making it more likely to Ignite and causing inflicted Ignites to deal their damage more quickly.
 Wind Dancer
 Gale Force
 Ignite II Tier: 3 (Item Level 33)
 Supports any Skill that Hits , making it more likely to Ignite and causing inflicted Ignites to deal their damage more quickly.
 Wind Dancer
 Gale Force
 Ignite III Tier: 5 (Item Level 55)
 Supports any Skill that Hits , making it more likely to Ignite and causing inflicted Ignites to deal their damage more quickly.
 Wind Dancer
 Gale Force
 Searing Flame I Tier: 2 (Item Level 16)
 Supports any Skill that Hits , causing inflicted Ignites to deal more damage but its Hits to deal less damage.
 Wind Dancer
 Gale Force
 Searing Flame II Tier: 3 (Item Level 33)
 Supports any Skill that Hits , causing inflicted Ignites to deal more damage but its Hits to deal less damage.
 Wind Dancer
 Gale Force
 Searing Flame III Tier: 4 (Item Level 45)
 Supports any Skill that Hits , causing inflicted Ignites to deal more damage but its Hits to deal less damage.
 Wind Dancer
 Gale Force
 Eternal Flame I Tier: 1
 Supports any Skill that Hits , causing its Ignites to last longer.
 Wind Dancer
 Gale Force
 Eternal Flame II Tier: 3 (Item Level 33)
 Supports any Skill that Hits , causing its Ignites to last longer.
 Wind Dancer
 Gale Force
 Inferno Tier: 4 (Item Level 45)
 Supports any Skill that Hits , causing it to refresh Ignites on Critical Hit .
 Wind Dancer
 Gale Force
 Exploit Weakness Tier: 2 (Item Level 16)
 Supports any Skill that Hits , causing it to deal more damage against targets with Broken Armour but preventing it from Breaking Armour itself. Cannot Support Skills that Consume Broken Armour .
 Wind Dancer
 Gale Force
 Combustion Tier: 3 (Item Level 33)
 Supports Attacks Skills. Killing an enemy Ignited by Supported Skills imbues your Attacks with Fire damage for a short time.
 Wind Dancer
 Gale Force
 Stun I Tier: 2 (Item Level 16)
 Supports any Skill that Hits , causing it to build up Stun more quickly.
 Wind Dancer
 Gale Force
 Stun II Tier: 4 (Item Level 45)
 Supports any Skill that Hits , causing it to build up Stun more quickly.
 Wind Dancer
 Gale Force
 Relentless Stun Tier: 5 (Item Level 55)
 Supports any Skill that Hits , causing it to build up Stun significantly more quickly, at the cost of damage.
 Wind Dancer
 Gale Force
 Break Endurance Tier: 2 (Item Level 16)
 Supports Skills that Hit , causing the Skill to have a chance based on the target's Power to grant an Endurance Charge when Fully Breaking target Armour .
 Wind Dancer
 Gale Force
 Armour Demolisher I Tier: 1
 Supports any Skill that Hits , causing Armour Break it inflicts to be stronger.
 Wind Dancer
 Gale Force
 Armour Demolisher II Tier: 3 (Item Level 33)
 Supports any Skill that Hits , causing Armour Break it inflicts to be stronger.
 Wind Dancer
 Gale Force
 Rageforged I Tier: 4 (Item Level 45)
 Supports any damaging Skill that you use or Trigger yourself, causing it to spend Rage to deal more damage. If you don't have enough Rage to spend, the damage bonus will not apply.
 Wind Dancer
 Gale Force
 Rageforged II Tier: 5 (Item Level 55)
 Supports any damaging Skill that you use or Trigger yourself, causing it to spend Rage to deal more damage, with a chance to skip spending Rage while still benefitting as though it had. If you don't have enough Rage to spend, the damage bonus will not apply.
 Wind Dancer
 Gale Force
 Armour Explosion Tier: 1
 Supports Attacks and Warcries that Hit , causing them to Trigger a Fiery Explosion when they Fully Break an enemy's Armour .
 Wind Dancer
 Gale Force
 Armour Implosion Tier: 3 (Item Level 33)
 Supports Attacks and Warcries that Hit , causing them to Trigger an Implosion when they Hit an enemy with Fully Broken Armour but preventing it from Breaking Armour itself. Cannot Support Skills that Consume Broken Armour .
 Wind Dancer
 Gale Force
 Fire Exposure Tier: 4 (Item Level 45)
 Supports any Skill that Hits , causing it to inflict Exposure when it inflicts Ignite 
 Wind Dancer
 Gale Force
 Deep Cuts I Tier: 3 (Item Level 33)
 Supports any Skill that Hits , causing it to deal less damage but inflict more potent Bleeding .
 Wind Dancer
 Gale Force
 Deep Cuts II Tier: 5 (Item Level 55)
 Supports any Skill that Hits , causing it to deal less damage but inflict more potent Bleeding .
 Wind Dancer
 Gale Force
 Vitality I Tier: 1
 Supports Persistent Buff Skills, causing you to gain Life Regeneration while the Skill is active.
 Wind Dancer
 Gale Force
 Vitality II Tier: 4 (Item Level 45)
 Supports Persistent Buff Skills, causing you to gain Life Regeneration while the Skill is active.
 Wind Dancer
 Gale Force
 Herbalism I Tier: 2 (Item Level 16)
 Supports Persistent Buff Skills, causing you to gain increased Life recovery from Flasks while the Skill is active.
 Wind Dancer
 Gale Force
 Herbalism II Tier: 4 (Item Level 45)
 Supports Persistent Buff Skills, causing you to gain increased Life recovery from Flasks while the Skill is active.
 Wind Dancer
 Gale Force
 Cannibalism I Tier: 3 (Item Level 33)
 Supports Persistent Buff Skills, causing you to recover Life on kill while the Skill is active.
 Wind Dancer
 Gale Force
 Cannibalism II Tier: 4 (Item Level 45)
 Supports Persistent Buff Skills, causing you to recover Life on kill while the Skill is active.
 Wind Dancer
 Gale Force
 Compound Fracture Tier: 3 (Item Level 33)
 Supports Skills that Hit . Supported Skills Aggravate Bleeding on Hitting Heavily Stunned targets.
 Wind Dancer
 Gale Force
 Armour Break II Supports Skills that Hit , causing those Hits to Break Armour based on a portion of Physical damage dealt. On Fully Breaking Armour with Supported Skills, you have a chance to gain an Endurance Charge .
 Wind Dancer
 Gale Force
 Armour Break III Supports Skills that Hit , causing those Hits to Break Armour based on a portion of Physical damage dealt. On Fully Breaking Armour with Supported Skills, you have a chance to gain an Endurance Charge .
 Wind Dancer
 Gale Force
 Elemental Armament I Tier: 1
 Supports Attacks that Hit , causing them to deal more Elemental damage.
 Wind Dancer
 Gale Force
 Elemental Armament II Tier: 2 (Item Level 16)
 Supports Attacks that Hit , causing them to deal more Elemental damage.
 Wind Dancer
 Gale Force
 Elemental Confluence Tier: 5 (Item Level 55)
 Supports Attacks that Hit , causing them to deal more Elemental damage and to deal more damage for each Elemental Ailment on targets they Hit . Supported Skills cannot themselves inflict Elemental Ailments .
 Wind Dancer
 Gale Force
 Heft Tier: 5 (Item Level 55)
 Supports Skills which deal damage, increasing the maximum Physical damage of their Hits .
 Wind Dancer
 Gale Force
 Rusted Spikes Supports Skills which deal damage with Hits . When Supported Skills Pin a target, they also Aggravate Bleeding on that target.
 Wind Dancer
 Gale Force
 Thornskin I Tier: 2 (Item Level 16)
 Supports Persistent Buff Skills, causing you to deal increased Thorns damage while the Supported Skill is active.
 Wind Dancer
 Gale Force
 Thornskin II Tier: 4 (Item Level 45)
 Supports Persistent Buff Skills, causing you to deal increased Thorns damage while the Supported Skill is active.
 Wind Dancer
 Gale Force
 Direstrike I Tier: 2 (Item Level 16)
 Supports Persistent Buff Skills, causing you to deal increased Attack damage while on Low Life while the Supported Skill is active.
 Wind Dancer
 Gale Force
 Direstrike II Tier: 4 (Item Level 45)
 Supports Persistent Buff Skills, causing you to deal increased Attack damage while on Low Life while the Supported Skill is active.
 Wind Dancer
 Gale Force
 Cool Headed Tier: 3 (Item Level 33)
 Supports Persistent Buff Skills, causing Ignite applied to you to last for a shorter duration while the Supported Skill is active.
 Wind Dancer
 Gale Force
 Incision Supports Attacks that Hit . Supported Skills inflict Incision on Hit , which causes targets to be increasingly more likely to be inflicted with Bleeding . All Incision is removed from a target on inflicting it with Bleeding .
 Wind Dancer
 Gale Force
 Enduring Impact I Tier: 1
 Supports any Skill that Hits , giving it a chance to grant an Endurance Charge when causing a Heavy Stun . 
 Wind Dancer
 Gale Force
 Enduring Impact II Tier: 4 (Item Level 45)
 Supports any Skill that Hits , giving it a chance to grant an Endurance Charge when causing a Heavy Stun . 
 Wind Dancer
 Gale Force
 Xoph's Pyre Supports Skills that Hit , granting extra Chaos damage and causing Chaos damage to Contribute to Ignite .
 Wind Dancer
 Gale Force
 Uul-Netol's Embrace Supports Skills that Hit , granting extra Chaos damage and causing Chaos damage to Break Armour .
 Wind Dancer
 Gale Force
 Uhtred's Exodus Supports Skills which have levels, granting them many additional levels as long as no other Support Gems are Supporting the Skill.
 Uhtred's Omen Supports Skills which have levels, granting them many additional levels as long as exactly one other Support Gem is Supporting the Skill.
 Uhtred's Augury Supports Skills which have levels, granting them many additional levels as long as exactly two other Support Gems are Supporting the Skill.
 Amanamu's Tithe Supports any Skill that Hits , granting an Abyssal Monster Modifier when it Culls a target.
 Wind Dancer
 Gale Force
 Overpowering Fury Tier: 3 (Item Level 33)
 Supports damaging Skills and Warcries you use or Trigger yourself. Heavily Stunning a target with Supported Skills infuses your damage with Physical damage for a short time.
 Wind Dancer
 Gale Force
 Open Wound Tier: 1
 Supports Attacks that Hit , causing targets to take increased Physical damage from all sources while inflicted with Bleeding from those skills.
 Wind Dancer
 Gale Force
 Open Wound II Tier: 5 (Item Level 55)
 Supports Attacks that Hit , increasing the duration of Bleeding they inflict and making targets take increased Physical damage from all sources for as long as that Bleeding lasts.
 Wind Dancer
 Gale Force
 Sevira's Devotion Supports Attacks that Hit , triggering Blood Nova from the struck enemy.
 Wind Dancer
 Gale Force
 Breaking Pin Tier: 1
 Supports any Skill that Hits , causing targets Pinned by Supported Skills to also have their Armour Broken when Hit .
 Wind Dancer
 Gale Force
 Inner Rage Tier: 5 (Item Level 55)
 Supports Attacks , causing them to grant Rage when Consuming Darkness .
 Wind Dancer
 Gale Force
 Heightened Accuracy I Tier: 1
 Supports Attacks that Hit , causing them to gain Accuracy .
 Wind Dancer
 Gale Force
 Heightened Accuracy II Tier: 3 (Item Level 33)
 Supports Attacks that Hit , causing them to gain Accuracy , and never miss against targets on full Life.
 Wind Dancer
 Gale Force
 Lightning Attunement Tier: 1
 Supports any Skill that Hits , causing it to Gain Lightning damage but deal less Cold and Fire damage.
 Wind Dancer
 Gale Force
 Surprise Attack Tier: 2 (Item Level 16)
 Supports any Skill that Hits , causing it to Blind on Hit against targets on full life.
 Wind Dancer
 Gale Force
 Blinding Potency Tier: 5 (Item Level 55)
 Supports any Skill that Hits , causing Blind it inflicts to have increased effect.
 Wind Dancer
 Gale Force
 Shock Tier: 1
 Supports any Skill that Hits , making it more likely to Shock .
 Wind Dancer
 Gale Force
 Poison I Supports any Skill that Hits , giving it a chance to Poison targets.
 Wind Dancer
 Gale Force
 Poison II Supports any Skill that Hits , giving it a chance to Poison targets.
 Wind Dancer
 Gale Force
 Poison III Supports any Skill that Hits , giving it a chance to Poison targets and causing it to inflict more powerful Poisons against Bleeding targets.
 Wind Dancer
 Gale Force
 Maim Tier: 2 (Item Level 16)
 Supports Attacks that Hit , causing them to Maim targets.
 Wind Dancer
 Gale Force
 Lasting Shock Tier: 2 (Item Level 16)
 Supports any Skill that Hits or inflicts Shock , causing its Shocks to be inflicted less often but last longer.
 Wind Dancer
 Gale Force
 Close Combat I Tier: 3 (Item Level 33)
 Supports Attacks that Hit , causing them to deal more damage to targets based on how close they are to you.
 Wind Dancer
 Gale Force
 Close Combat II Tier: 5 (Item Level 55)
 Supports Attacks that Hit , causing them to deal more damage to targets based on how close they are to you.
 Wind Dancer
 Gale Force
 Overamplification Tier: 4 (Item Level 45)
 Supports any Skill that Hits , making its Shocks more effective but reflecting them back to you as well.
 Wind Dancer
 Gale Force
 Neural Overload Tier: 3 (Item Level 33)
 Supports any Skill that Hits . Nearby t
```
