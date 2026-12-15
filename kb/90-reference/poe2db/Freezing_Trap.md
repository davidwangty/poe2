# 急凍陷阱 / Freezing Trap

> 來源 https://poe2db.tw/tw/Freezing_Trap · 擷取 2026-12-15T05:00:36.170Z

**說明:** 投擲一個陷阱，在觸發時釋放一道冰寒衝擊波，緊接著引發一連串小型爆炸，具有極高機率冰凍目標。從目標身上抽取穿刺會觸發寒冰碎片。

**Description:** Throw a Trap that emits an icy burst followed by a series of smaller explosions when Triggered, with very high potential to Freeze targets. Extracting Impale from a target Triggers Ice Fragments.

## 繁中內容

```text
SkillGemFreezingTrap "> 
 急凍陷阱 
 攻擊 
 觸發 , 陷阱 , 投射物 , 範圍效果 , 冰冷 , 危險 , 碎片 
 階級: 1 
 等級: (1 — 20) 
 消耗: (7 — 47) 魔力 
 冷卻時間: 6.00 秒 (2 Times) 
 需求: 等級 (1 — 90) , (4 — 86) 敏捷 , (4 — 86) 智慧 
 需求: 陷阱 
 投擲一個 陷阱 ，在 觸發 時釋放一道冰寒衝擊波，緊接著引發一連串小型爆炸，具有極高機率 冰凍 目標。從目標身上 抽取穿刺 會 觸發 寒冰碎片 。
 投擲 
 base deal no damage [1] 
 can perform skill while moving [1] 
 is hazard [1] 
 movement speed +% final while performing action [-70] 
 movement speed acceleration +% per second while performing action [160] 
 movement speed while performing action locked duration % [50] 
 主要爆炸 
 攻擊傷害: 基礎的 (50 — 181)% 
 將 100 %的 物理 傷害 轉換 為 冰冷 傷害
 300 %更多 冰凍 累積
 擊中 時額外 抽取 1 層 穿刺 
 爆炸範圍為 2 公尺
 創造 (6 — 8) 個小型爆炸
 display statset hide usage stats [1] 
 freezing trap secondary explosion interval ms [150] 
 is area damage [1] 
 來自品質的額外效果： 
 創造 +(0 — 2) 個小型爆炸
 +(0 — 0.3) 公尺爆炸範圍 
 小爆炸 
 攻擊傷害: (10 — 31)% 
 將 100 %的 物理 傷害 轉換 為 冰冷 傷害
 300 %更多 冰凍 累積
 爆炸範圍為 1 公尺
 base skill show average damage instead of dps [1] 
 display statset hide usage stats [1] 
 freezing trap secondary explosion interval ms [150] 
 is area damage [1] 
 來自品質的額外效果： 
 +(0 — 0.3) 公尺爆炸範圍 
 寒冰碎片 
 攻擊傷害: 基礎的 (45 — 140)% 
 投射物速度: 3.2 metres per Second 
 發射投射物，在短暫延遲後引爆，於範圍內造成 攻擊 冰霜 傷害。
 引爆時間 為 2.5 秒
 將 100 %的 物理 傷害 轉換 為 冰冷 傷害
 發射 +1 投射物 
 60 %更多 投射物 速度
 爆炸範圍為 1.8 公尺
 ballistic projectiles always bounce [1] 
 base is projectile [1] 
 display statset hide usage stats [1] 
 is area damage [1] 
 projectiles can shotgun [1] 
 secondary skill triggered by primary skill of gem [1] 
 skill fragment firing cone angle [100] 
 skill fragment max firing distance [30] 
 skill fragment min firing distance [1] 
 triggerable in any set [1] 
 可以在技能面板管理技能。
 Freezing Trap
 Show hidden stats 
 Recommended Support Gems /5 
 階級 寶石 
 1 霜咬 I , 元素武裝 I , 重新佈署 I 
 2 冰凍 , 冰霜匯聚 , 元素武裝 II 
 3 冷卻時間恢復 I , 易碎鎧甲 , 割除 
 4 冰冷曝曬 , 冷卻時間恢復 II , 多重陷阱 
 5 元素匯流 , 重新佈署 II , 探測機獸 
 來自 /1
 未切割的技能寶石（等級 1） 
 Level Effect /40 
 等級 Requires 等級 智慧 敏捷 魔力 主要爆炸 小爆炸 IceFragmentsFreezingTrapPlayer 創造 6 個小型爆炸 
 1 0 4 4 7 50% 10% 45% 6 
 2 3 7 7 8 55% 11% 49% 6 
 3 6 9 9 9 61% 12% 54% 6 
 4 10 13 13 10 66% 13% 59% 6 
 5 14 17 17 11 72% 14% 64% 6 
 6 18 20 20 13 77% 15% 69% 6 
 7 22 24 24 14 83% 16% 74% 6 
 8 26 28 28 16 88% 17% 78% 6 
 9 31 32 32 18 93% 18% 82% 7 
 10 36 37 37 20 99% 19% 86% 7 
 11 41 41 41 22 105% 20% 90% 7 
 12 46 46 46 24 111% 21% 95% 7 
 13 52 51 51 26 117% 22% 100% 7 
 14 58 57 57 29 125% 23% 105% 7 
 15 64 62 62 31 132% 24% 110% 7 
 16 66 64 64 34 141% 26% 115% 7 
 17 72 70 70 37 150% 27% 121% 8 
 18 78 75 75 40 159% 28% 127% 8 
 19 84 80 80 43 170% 30% 134% 8 
 20 90 86 86 47 181% 31% 140% 8 
 21 51 193% 33% 147% 8 
 22 55 206% 34% 155% 8 
 23 59 220% 36% 162% 8 
 24 63 234% 38% 171% 8 
 25 68 250% 40% 179% 9 
 26 73 267% 42% 188% 9 
 27 79 284% 44% 197% 9 
 28 84 303% 46% 207% 9 
 29 90 324% 48% 218% 9 
 30 97 345% 51% 229% 9 
 31 103 368% 53% 240% 9 
 32 110 393% 56% 252% 9 
 33 118 419% 59% 265% 10 
 34 126 447% 62% 278% 10 
 35 134 476% 65% 292% 10 
 36 143 508% 68% 306% 10 
 37 153 542% 71% 322% 10 
 38 163 578% 75% 338% 10 
 39 173 617% 79% 355% 10 
 40 185 658% 83% 372% 10 
 關鍵字
 Hit , 觸發 , Physical damage , Cold damage , 投射物 , 投射物速度 , Freeze 
 Id
 FreezingTrap
 BaseType 
 急凍陷阱
 Class 
 技能寶石 
 TargetTypes
 地面, 敵人, 
 Type
 ThrowsTrap, Hazard, 攻擊, TriggersOtherSkill, 冰冷, Limit, 冷卻
 ItemType
 Metadata/Items/Gems/SkillGemFreezingTrap
 ActiveSkillsCode
 freezing_trap_throw
 Version history /1 
 版本 Changes 
 1.0.0 - 全新技能： 急凍陷阱 ：
 Supported By /235 
 火焰同調 階級: 1
 輔助任何會 擊中 的技能，使其 獲得 火焰 傷害，但造成更少 冰冷 和 閃電 傷害。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 效率 I 階級: 1
 輔助任何擁有消耗的技能，使其使用所需的消耗減少。無法輔助保留 精魂 的技能。
 效率 II 階級: 4 (物品等級 45)
 輔助任何技能，使其使用消耗減少。無法輔助保留 精魂 的技能。
 擊退 階級: 3 (物品等級 33)
 輔助任何會 擊中 的技能，使其 擊退 目標。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 生命偷取 I 階級: 2 (物品等級 16)
 輔助會 擊中 的 攻擊 ，使其 物理 傷害 偷取 生命。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 生命偷取 II 階級: 3 (物品等級 33)
 輔助會 擊中 的 攻擊 ，使其 物理 傷害 偷取 生命。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 生命偷取 III 階級: 5 (物品等級 55)
 輔助 攻擊 技能，使其 物理 傷害可以 偷取 生命，且此方法獲得的 偷取 不會在滿血時被移除。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 火焰穿透 II 輔助任何會 擊中 敵人的技能，使 擊中 無視敵人的 火焰 抗性。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 流血 I 輔助任何會 擊中 目標的技能，有一定機率造成 流血 。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 流血 II 輔助任何會 擊中 目標的技能，有一定機率造成 流血 。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 流血 III 輔助任何會 擊中 目標的技能，使其造成 流血 。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 流血 IV 輔助任何會 擊中 的技能，使其對 流血 目標造成更多 近戰 物理 傷害，但自身無法造成 流血 。被輔助的技能也會在 擊中 時造成 切割 。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 犧牲 階級: 3 (物品等級 33)
 輔助 攻擊 ，使它們對處於 點燃 狀態的敵人造成額外 火焰 傷害，但使它們自身無法 點燃 敵人。
 野性殘暴 I 階級: 1
 輔助任何造成傷害的技能，犧牲所有其他 傷害類型 提高其 物理 傷害。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 野性殘暴 II 階級: 2 (物品等級 16)
 輔助任何造成傷害的技能，犧牲所有其他 傷害類型 提高其 物理 傷害。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 純粹殘暴 階級: 5 (物品等級 55)
 輔助任何造成傷害的技能，犧牲所有其他 傷害類型 來提升其 物理 傷害。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 活栓 階級: 2 (物品等級 16)
 輔助任何技能，使其的魔力消耗轉換為消耗生命。無法輔助保留 精魂 的技能。
 阿特路伊的出血 輔助任何技能，使其一部分的魔力消耗轉換為消耗生命。被輔助的技能會 獲得 相當於部分生命消耗的額外 物理 傷害。無法輔助保留 精魂 的技能。
 處刑 I 階級: 1
 輔助任何會 擊中 的技能，使其對 貧血 目標造成更多傷害。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 處刑 II 階級: 4 (物品等級 45)
 輔助任何會 擊中 目標的技能，使其對 貧血 目標造成更多傷害。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 處刑 III 階級: 5 (物品等級 55)
 輔助任何會 擊中 目標的技能，使其對 貧血 目標造成更多傷害，且當你在 貧血狀態 時，會造成更多傷害。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 點燃 I 階級: 1
 輔助任何會 擊中 目標的技能，使其更容易施加 點燃 並使施加於其的 點燃 造成傷害的速度更加快速。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 點燃 II 階級: 3 (物品等級 33)
 輔助任何會 擊中 目標的技能，使其更容易施加 點燃 並使施加於其的 點燃 造成傷害的速度更加快速。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 點燃 III 階級: 5 (物品等級 55)
 輔助任何會 擊中 目標的技能，使其更容易 點燃 並使造成的 點燃 更快造成傷害。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 燒灼烈焰 I 階級: 2 (物品等級 16)
 輔助任何會 擊中 目標的技能，使 點燃 造成更高的傷害，但降低 擊中 造成的傷害。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 燒灼烈焰 II 階級: 3 (物品等級 33)
 輔助任何會 擊中 目標的技能，使 點燃 造成更高的傷害，但降低 擊中 造成的傷害。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 燒灼烈焰 III 階級: 4 (物品等級 45)
 輔助任何會 擊中 目標的技能，使其造成更多的 點燃 傷害，但更少 擊中 傷害。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 永恆烈焰 I 階級: 1
 輔助任何會 擊中 的技能，使其造成的 點燃 持續時間更長。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 永恆烈焰 II 階級: 3 (物品等級 33)
 輔助任何會 擊中 目標的技能，使其受到的 點燃 持續時間延長。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 煉獄 階級: 4 (物品等級 45)
 輔助任何會 擊中 目標的技能，使其造成 暴擊 時刷新 點燃 效果。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 攻其之弱 階級: 2 (物品等級 16)
 輔助任何會 擊中 的技能，使其對 護甲 遭破壞的目標造成更多傷害，但其本身無法 破壞護甲 。無法輔助會 消耗 護甲破壞 的技能。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 燃燒 階級: 3 (物品等級 33)
 輔助 攻擊 技能。擊殺被受輔助技能 點燃 的敵人時，會在短時間內為你的 攻擊 灌注 火焰 傷害。
 暈眩 I 階級: 2 (物品等級 16)
 輔助任何會 擊中 目標的技能，使其 暈眩 累積更快。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 暈眩 II 階級: 4 (物品等級 45)
 輔助任何會 擊中 目標的技能，使其 暈眩 累積更快。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 無情暈眩 階級: 5 (物品等級 55)
 輔助任何會 擊中 目標的技能，使其 暈眩 累積大幅加快但減少傷害。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 打破忍耐 階級: 2 (物品等級 16)
 輔助任何會 擊中 的技能，使其會根據目標的 強度 在 完全破壞 目標的 護甲 時有機率獲得一顆 耐力球 。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 護甲破壞者 I 階級: 1
 輔助任何技能，加強其 護甲破壞 效果。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 護甲破壞者 II 階級: 3 (物品等級 33)
 輔助任何技能，加強其 護甲破壞 效果。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 盛怒鍛造 I 階級: 4 (物品等級 45)
 輔助任何由自身使用或 觸發 的傷害技能，使其消耗 盛怒 來造成更多傷害。如果你的 盛怒 不足，則無法獲得傷害加成。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 盛怒鍛造 II 階級: 5 (物品等級 55)
 輔助任何由自身使用或 觸發 的傷害技能，使其消耗 盛怒 來造成更多傷害。有一定機率在不消耗 盛怒 下，仍視為已消耗而獲得效益。如果你的 盛怒 不足以消耗，則無法獲得傷害加成。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 護甲爆破 階級: 1
 輔助會 擊中 的 攻擊 和 戰吼 ，使其 完全破壞 目標的 護甲 時觸發 火焰 爆炸。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 護甲內爆 階級: 3 (物品等級 33)
 輔助會造成 擊中 的 攻擊 和 戰吼 。當被輔助的技能 擊中 受到 完全破甲 的敵人時會 觸發 內爆，但會使其本身無法造成 護甲破壞 。無法輔助會 消耗 破甲 的技能。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 火焰曝曬 階級: 4 (物品等級 45)
 輔助任何會 擊中 的技能，使其施加 點燃 時造成 曝曬 。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 深度切割 I 階級: 3 (物品等級 33)
 輔助任何會 擊中 的技能，使其造成更少傷害，但造成更強力的 流血 。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 深度切割 II 階級: 5 (物品等級 55)
 輔助任何會 擊中 目標的技能，使其造成更少傷害，但造成更強效的 流血 。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 破裂累積 階級: 3 (物品等級 33)
 輔助會 擊中 的技能。被輔助的技能 擊中 沉重暈眩 的目標時，會 加劇 其身上的 流血 。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 護甲破壞 II 輔助會 擊中 目標的技能，使 擊中 根據造成 物理傷害 的一部分造成 護甲破壞 。以被輔助的技能 完全破甲 時，你有機率會獲得一顆 耐力球 。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 護甲破壞 III 輔助會 擊中 目標的技能，使 擊中 根據造成 物理傷害 的一部分造成 護甲破壞 。以被輔助的技能 完全破甲 時，你有機率獲得一顆 耐力球 。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 元素武裝 I 階級: 1
 輔助會 擊中 的 攻擊 技能，使其造成更多 元素 傷害。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 元素武裝 II 階級: 2 (物品等級 16)
 輔助 攻擊 ，使其造成更多 元素 傷害。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 元素匯流 階級: 5 (物品等級 55)
 輔助會 擊中 的 攻擊 技能，使其根據 擊中 目標身上的 元素異常狀態 數量造成更多傷害。但被輔助的技能本身無法造成 元素異常狀態 。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 長引線 I 階級: 4 (物品等級 45)
 輔助具有 引爆時間 的技能，使這些技能的 引爆時間 明顯延長、爆炸傷害明顯提高。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 長引線 II 階級: 5 (物品等級 55)
 輔助具有 引爆時間 的技能，使這些技能的 引爆時間 明顯延長、爆炸傷害明顯提高。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 分量 階級: 5 (物品等級 55)
 輔助造成傷害的技能，提高其 擊中 的最大 物理 傷害。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 銹蝕尖刺 輔助 擊中 時會造成傷害的技能。當被輔助的技能 釘身 一名目標時，也會 加劇 該目標的 流血 。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 違抗 II 階級: 5 (物品等級 55)
 輔助由自身使用的 攻擊 技能。 若你 被包圍 ，被輔助的技能的 擊中 傷害很 幸運 。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 切割 輔助會 擊中 的 攻擊 技能。被輔助的技能 擊中 時也會造成 切割 ，使目標更容易受到 流血 效果。造成 流血 時便會移除目標的所有 切割 效果。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 易怒 I 階級: 2 (物品等級 16)
 輔助在經過一段時間後 引爆 的技能，縮短其 引爆 前的時間。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 易怒 II 階級: 4 (物品等級 45)
 輔助在經過一段時間後 引爆 的技能，大幅縮短其 引爆 前的時間，但使其傷害減少。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 堅忍衝擊 I 階級: 1
 輔助任何會 擊中 的技能，使其有機會在造成 沉重暈眩 時獲得一個 耐力球 。 
 急凍陷阱
 急凍陷阱
 寒冰碎片
 堅忍衝擊 II 階級: 4 (物品等級 45)
 輔助任何會 擊中 的技能，使其有機會在造成 沉重暈眩 時獲得一個 耐力球 。 
 急凍陷阱
 急凍陷阱
 寒冰碎片
 索伏的燃焰 輔助會造成 傷害型擊中 的技能，賦予其額外 混沌 傷害，並使 混沌 傷害 貢獻 至 點燃 。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 烏爾尼多的擁抱 輔助會造成 傷害型擊中 的技能，賦予其額外 混沌 傷害，並使 混沌 傷害可以 護甲破壞 。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 烏特雷的出走 輔助擁有等級的技能，若被輔助的技能沒有搭配其他輔助寶石，則賦予其許多額外等級。
 烏特雷的徵兆 輔助可升級的技能，若被輔助的技能恰好搭配一顆其他輔助寶石，則賦予其額外等級。無法輔助無等級的技能。
 烏特雷的占卜術 輔助可升級的技能，若被輔助的技能恰好搭配兩顆其他輔助寶石，則賦予其額外等級。無法輔助無等級的技能。
 阿姆那姆的稅賦 輔助任何會 擊中 目標的技能，使其的 撲殺 一名目標時賦予你一條深淵怪物詞綴。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 澤佛伊的惡名 輔助自身使用的 攻擊 和 戰吼 。被輔助的技能獲得 榮耀 消耗需求，且在你消耗生命施放技能時累積 榮耀 。被輔助的技能造成更多傷害，且顯著
的提升範圍效果。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 壓倒性狂怒 階級: 3 (物品等級 33)
 輔助由你自身使用或 觸發 的傷害與 戰吼 技能。使用被輔助的技能對目標造成 沉重暈眩 時，你的傷害會在短時間內附帶 物理 傷害。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 開放性傷口 階級: 1
 輔助會造成 擊中 的 攻擊 技能。使被該技能施加 流血 的目標，在受該 流血 影響期間增加來自所有來源的承受 物理 傷害。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 開放性傷口 II 階級: 5 (物品等級 55)
 輔助會造成 擊中 的 攻擊 技能。延長該技能所施加的 流血 持續時間，且使被該技能施加 流血 的目標，在受該 流血 影響期間增加來自所有來源的承受 物理 傷害。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 瑟薇拉的虔誠 輔助會造成 擊中 的 攻擊 ，從被擊中的敵人身上觸發鮮血新星。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 碎釘破身 階級: 1
 輔助任何會造成 擊中 的技能。當受到被輔助技能 釘身 的目標被 擊中 時，也會 破壞其護甲 。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 壓抑怒火 階級: 5 (物品等級 55)
 輔助 攻擊 ，使其在 消耗 黑暗 時賦予 盛怒 。
 疾速攻擊 I 階級: 1
 輔助 攻擊 ，使 攻擊 加快。
 疾速攻擊 II 階級: 4 (物品等級 45)
 輔助 攻擊 ，使 攻擊 加快。
 多重射擊 I 階級: 1
 輔助 投射物 技能，使其發射額外的 投射物 ，同時降低被輔助的技能的 攻擊 和施法速度，並減少其傷害。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 多重射擊 II 階級: 2 (物品等級 16)
 輔助 投射物 技能，使其發射額外的 投射物 ，同時降低被輔助的技能的 攻擊 和施法速度，並減少其傷害。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 新星投射物 階級: 2 (物品等級 16)
 輔助 投射物 技能，使其以環狀方式發射 投射物 ，但傷害較低。無法輔助從上方降下 投射物 的技能。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 投射物加速 階級: 1
 輔助 投射物 技能，使 投射物 的行進更為快速。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 相位 階級: 4 (物品等級 45)
 輔助 投射物 技能，使該 投射物 移動得更為快速，並使其不會與周遭敵人碰撞。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 強化命中 I 階級: 1
 輔助 攻擊 ，使其增加 命中 值。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 強化命中 II 階級: 3 (物品等級 33)
 輔助會 擊中 的 攻擊 ，使其增加 命中 且必定命中滿血的敵人。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 閃電同調 階級: 1
 輔助任何會 擊中 的技能，使其 獲得 閃電 傷害，但造成更少 冰冷 和 火焰 傷害。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 奇襲 階級: 2 (物品等級 16)
 輔助任何會 擊中 的技能，使其 擊中 時 致盲 滿血的目標。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 致盲強度 階級: 5 (物品等級 55)
 輔助任何會 擊中 敵人的技能，增加其施加的 致盲 效果。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 沉重投射物 I 階級: 1
 輔助 投射物 技能，使 投射物 的行進更為緩慢並造成更多傷害。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 沉重投射物 II 階級: 3 (物品等級 33)
 輔助 投射物 技能，使 投射物 的行進更為緩慢並造成更多傷害。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 感電 階級: 1
 輔助任何會 擊中 目標的技能，使其更容易施加 感電 。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 中毒 I 輔助任何會 擊中 的技能，有一定機率使目標 中毒 。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 中毒 II 輔助任何會 擊中 的技能，有一定機率使目標 中毒 。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 中毒 III 輔助任何會 擊中 的技能，有一定機率使目標 中毒 ，並對 流血 的目標造成更強力的 中毒 。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 癱瘓 階級: 2 (物品等級 16)
 輔助會 擊中 的 攻擊 ，使其 癱瘓 目標。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 持續感電 階級: 2 (物品等級 16)
 輔助任何會 擊中 目標或造成 感電 的技能，使其 感電 的頻率較低，但持續時間更長。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 近身戰 I 階級: 3 (物品等級 33)
 輔助會 擊中 的 攻擊 ，使其根據目標與你的距離遠近，對目標造成更多傷害。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 近身戰 II 階級: 5 (物品等級 55)
 輔助會 擊中 的 攻擊 ，使其根據目標與你的距離遠近，對目標造成更多傷害。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 恢復 I 階級: 2 (物品等級 16)
 輔助由你自身使用、非立即、且擁有冷卻時間的技能，給予其在冷卻時間內的使用次數。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 恢復 II 階級: 4 (物品等級 45)
 輔助由你自身使用、非立即、且擁有冷卻時間的技能，給予其在冷卻時間內的使用次數。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 恢復 III 階級: 5 (物品等級 55)
 輔助會由你自己使用、非即時且具有冷卻時間的技能，賦予該冷卻時間額外的使用次數，並使該技能在使用且進入冷卻時恢復你的生命。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 超載增幅 階級: 4 (物品等級 45)
 輔助任何會 擊中 目標的技能，提升其 感電 效果但也會反射給你。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 神經超載 階級: 3 (物品等級 33)
 輔助任何會 擊中 的技能。當附近目標 可觸電 時會被標記，以被輔助的技能擊中被標記的目標會對其造成 觸電 。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 衰敗 階級: 1
 輔助任何會 擊中 的技能，造成 中毒 並且會 破壞 目標的 護甲 。無法輔助會 消耗 [ArmourBreak|完全 護甲 破壞的技能。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 爆裂瘟疫 階級: 2 (物品等級 16)
 輔助任何會 擊中 的技能，使其造成 中毒 的目標會隨時間經過累積疫源，並在死亡時引起疫源爆發。無法輔助由 召喚物 使用的技能。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 過剩 I 階級: 1
 輔助那些同時只能擁有 有限 數量效果的技能，增加該 上限 ，但會縮短效果持續時間。僅適用於使用「 上限 」一詞的限制。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 過剩 II 階級: 4 (物品等級 45)
 輔助那些同時只能擁有 有限 數量效果的技能，增加該 上限 ，但會縮短效果持續時間。僅適用於使用「 上限 」一詞的限制。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 過剩 III 輔助同時只能擁有 有限 數量效果的技能，將 上限 增加至兩倍，但使用時會 詛咒 你自己。僅適用於使用「 上限 」一詞的限制。無法輔助 持續 技能。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 電刑 階級: 2 (物品等級 16)
 輔助任何會 擊中 的技能，使被輔助技能造成的 閃電 傷害可以施加 觸電 。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 伊歐涅的雷霆 輔助任何會 擊中 的技能，使被輔助技能造成的 閃電 傷害可以施加 觸電 ，但無法施加 感電 。於 觸電 時被擊殺的目標會爆炸，造成等同於一部分生命的 閃電 傷害。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 封鎖 輔助任何會 擊中 的技能，當目標與你的距離越近，技能造成的 釘身 累積更高。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 釘身 階級: 1
 輔助任何會 擊中 目標的技能，使其 物理 傷害可以 釘身 ，但無法再 暈眩 目標。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 釘身 II 輔助任何會 擊中 目標的技能，使其 物理 傷害可以 釘身 ，但無法再 暈眩 目標，同時賦予對於 受禁錮 目標的 暴擊率 。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 釘身 III 輔助任何會 擊中 目標的技能，使其 物理 傷害可以 釘身 ，但無法再 暈眩 目標。被輔助的技能的 釘身 累積會減少，但 釘身 持續時間大幅延長。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 懸賞 階級: 2 (物品等級 16)
 輔助任何會 擊中 目標的技能，使其擊殺的目標也會賦予 藥劑 和 護符 充能。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 懸賞 II 輔助任何會 擊中 目標的技能，使得擊殺的目標也會賦予更多 藥劑 和 護符 充能。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 魔力恩惠 輔助會 擊中 目標的技能，使其擊殺的目標賦予更多的魔力藥劑充能。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 生命恩惠 輔助會 擊中 目標的技能，使其擊殺的目標賦予更多的生命藥劑充能。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 生命吸取 階級: 1
 輔助任何會 擊中 的技能，在 撲殺 目標時恢復生命。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 魂魄吸取 階級: 3 (物品等級 33)
 輔助任何會 擊中 的技能，在 撲殺 目標時恢復魔力。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 亢奮 階級: 1
 輔助由自身使用或 觸發 的傷害性技能。使用被輔助的技能對目標造成 感電 或 觸電 時，會使你在短時間內以 閃電 灌注自身的傷害。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 遞增之毒 階級: 1
 輔助任何會 擊中 的技能，使其能在目標身上施加額外一層[中毒]，但會縮短 中毒 的持續時間。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 閃電曝曬 階級: 4 (物品等級 45)
 輔助任何會 擊中 的技能，使其施加 感電 時造成 曝曬 。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 致命毒藥 I 階級: 2 (物品等級 16)
 輔助任何會 擊中 的技能，使其造成更少傷害，但造成更強力的 中毒 。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 致命毒藥 II 階級: 4 (物品等級 45)
 輔助任何會 擊中 的技能，使其造成更少傷害，但造成更強效的 中毒 。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 極速苦痛 I 階級: 1
 輔助任何造成傷害的技能，使其造成更多持續傷害，但縮短其持續時間。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 極速苦痛 II 階級: 3 (物品等級 33)
 輔助任何造成傷害的技能，使其造成更多持續傷害，但縮短其持續時間。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 迅疾苦痛 階級: 5 (物品等級 55)
 輔助任何造成傷害的技能，使效果持續時間少於一秒的技能造成更多非 異常狀態 的持續傷害。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 緩速強度 階級: 1
 輔助任何技能，使得施加的 緩速 效果更強。
 撲殺 I 階級: 4 (物品等級 45)
 輔助會 擊中 的 攻擊 技能，使其 撲殺 擊中 的 稀有和傳奇 目標。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 撲殺 II 階級: 5 (物品等級 55)
 輔助會 擊中 的 攻擊 技能，使其 撲殺 擊中 的 稀有和傳奇 目標，並增加其 撲殺 目標的門檻。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 遠程射擊 I 階級: 2 (物品等級 16)
 輔助 攻擊 ，使其在遠處造成更多傷害。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 遠程射擊 II 階級: 3 (物品等級 33)
 輔助 攻擊 ，使其在遠處造成更多傷害。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 破壞姿態 階級: 3 (物品等級 33)
 輔助 攻擊 ，使其對完全 護甲破壞 的目標造成 目眩 。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 冷卻時間恢復 I 階級: 3 (物品等級 33)
 輔助具冷卻時間的技能，增加其 冷卻時間恢復率 速度。無法輔助由 召喚物 使用的技能。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 冷卻時間恢復 II 階級: 4 (物品等級 45)
 輔助具冷卻時間的技能，增加其 冷卻時間恢復率 速度。無法輔助由 召喚物 使用的技能。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 彈射 I 階級: 2 (物品等級 16)
 輔助所有會創造 投射物 的技能，讓這些 投射物 在擊中地形時，有機會造成 連鎖 。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 彈射 II 階級: 4 (物品等級 45)
 輔助所有會創造 投射物 的技能，讓這些 投射物 在擊中地形時，有機會造成 連鎖 。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 彈射 III 輔助所有會創造 投射物 的技能，消耗額外的 投射物 ，讓這些 投射物 在擊中地形時造成 連鎖 ，並使其必定 穿透 。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 終止 階級: 2 (物品等級 16)
 輔助由自身使用的 攻擊 。每次使用被輔助的技能會提高其 攻擊 速度，但在短時間內過於頻繁使用，便無法使用該技能。 持續 技能則會改為在使用期間週期性的獲得 攻擊 速度。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 疾病 輔助會 擊中 的技能，使被輔助的技能造成 流血 的基礎機率改為套用至 中毒 的基礎機率，並使 中毒 的基礎機率改為套用至 流血 機率。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 撤退 I 階級: 1
 輔助會生成 投射物 的技能。若你在過去八秒內以 近戰 擊中 ，被輔助技能的 投射物 便會造成更多傷害，但技能自身無法造成 近戰 傷害。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 撤退 II 階級: 3 (物品等級 33)
 輔助會生成 投射物 的技能。若你在過去八秒內以 近戰 擊中 ，被輔助技能的 投射物 便會造成更多傷害，但技能自身無法造成 近戰 傷害。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 撤退 III 階級: 5 (物品等級 55)
 輔助會生成 投射物 的技能。若你 近期 以 近戰 擊中 ，被輔助技能的 投射物 便會造成更多傷害，但技能自身無法造成 近戰 傷害。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 無遠弗屆 輔助會在一定範圍造成傷害的 攻擊 技能。被輔助的技能會大幅增加範圍效果，但對附近目標擁有更少 命中 。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 憐憫 輔助由自身使用或 觸發 、會造成 傷害性擊中 的技能。若你在施加被輔助的技能時有 異常狀態 ，輔助技能便會造成更強的對應 異常狀態 ，同時移除其對你造成的 異常狀態 。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 偷襲 輔助會造成傷害性 擊中 的技能。被輔助的技能對被 致盲 的目標更容易造成 暴擊 ，並會對被 致盲 的目標造成更高的 暴擊 傷害，但本身無法造成 致盲 。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 狂亂反擊 階級: 2 (物品等級 16)
 輔助由自身使用或 觸發 、且會 擊中 的 攻擊 技能，使其在 擊中 時 消耗 受招架 減益效果 ，來賦予你一個 狂怒球 。無法輔助原本就會 消耗 受招架 減益效果 的技能。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 重新佈署 I 階級: 1
 輔助會產生 危險 的技能。被輔助的技能產生的 危險 有機會在觸發後重新佈署一小段時間。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 重新佈署 II 階級: 5 (物品等級 55)
 輔助會產生 危險 的技能。被輔助的技能產生的 危險 有機會在觸發後重新佈署一小段時間。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 延遲反應 階級: 4 (物品等級 45)
 輔助會產生 危險 的技能，使這些 危險 只會在創造後立即觸發，或在持續時間結束時觸發。產生的 危險 持續時間大幅縮短，且會造成更多傷害。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 穿刺 階級: 4 (物品等級 45)
 輔助會 擊中 的 攻擊 ，使其在 擊中 時造成 穿刺 ，但無法抽取 穿刺 。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 混合劑 輔助任何會 擊中 的技能。由這些 擊中 造成的 流血 對 中毒 目標具有更強的效果，且由被輔助的技能對 流血 目標造成的 中毒 具有更強的效果。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 能量抑制 階級: 2 (物品等級 16)
 輔助由你自己使用或 觸發 的任何技能，若你擁有 能量球 ，則會使其造成更多傷害，但會防止其消耗 能量球 。無法輔助需要 能量球 才能使用的技能。
 凍結怨恨 階級: 2 (物品等級 16)
 輔助會 擊中 的技能，使其在對 冰凍 目標造成 致命一擊 時 觸發 寒冰碎片 。無法輔助由 召喚物 或 圖騰 使用的技能。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 托沃的寧靜 輔助會造成 傷害型擊中 的技能，賦予其額外 混沌 傷害，並使 混沌 傷害 貢獻 至 冰凍累積 。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 萊基亞塔的流動 輔助會造成 傷害型擊中 的技能，使其 擊中 將目標 元素抗性 視為顛倒。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 瑞佛的狂暴 輔助 攻擊 技能，賦予其 攻擊 速度，但犧牲傷害；或是賦予傷害，但犧牲 攻擊 速度，根據其使用的 武器套裝 而定。無法輔助由 召喚物 使用的技能。
 阿茲里的不耐 輔助由自身使用、且具有冷卻時間的技能，大幅增加其 冷卻時間恢復率 速度，但使用時會使你失去生命、魔力和能量護盾。無法輔助 主要 、 持續 、或是由 召喚物 使用的技能。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 特卡蒂的憤怒 輔助會 擊中 的技能。你的 盛怒 越高，被輔助的技能施加的 中毒 造成傷害的速度越快。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 艾爾卡莉之慾 輔助任何可以 擊中 目標的技能，目標身上越多 中毒 效果，使其造成的傷害逐漸提高。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 危險抑制 階級: 4 (物品等級 45)
 輔助會創造 危險 的技能，使該 危險 無法在創造之初的3秒內被觸發。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 新星迸裂 階級: 4 (物品等級 45)
 輔助 投射物 技能，使他們以環狀方式發射額外 投射物 ，以降低傷害和新增一個冷卻作為代價。無法輔助從上方降下 投射物 的技能。無法輔助原先已有冷卻時間的技能。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 西里的牽引 輔助 弓 攻擊 技能，使其發射額外的 投射物 ，但減少其 攻擊 與 投射物 速度。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 放大增幅 階級: 2 (物品等級 16)
 輔助任何會 擊中 目標的技能，使其 感電 更加有效。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 活靶 階級: 3 (物品等級 33)
 輔助任何會造成 擊中 的技能。被輔助技能 釘身 的目標在受到 釘身 期間增加承受的 物理 傷害。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 割除 階級: 3 (物品等級 33)
 輔助會造成 擊中 的 攻擊 。被輔助的技能在 擊中 時會額外抽取一層 穿刺 。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 多重陷阱 階級: 4 (物品等級 45)
 輔助 陷阱 技能，使其額外投擲一枚 陷阱 ，但造成的傷害較少。每投擲一枚 陷阱 都會消耗一次冷卻使用次數。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 連鎖反應 階級: 3 (物品等級 33)
 輔助 陷阱 技能，使你在 伏擊 時，依序 觸發 的每個 陷阱 都會使其造成更多傷害。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 冰冷同調 階級: 1
 輔助任何會 擊中 的技能，使其 獲得 冰冷 傷害，但造成更少 火焰 和 閃電 傷害。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 增幅光環 I 階級: 1
 輔助任何有範圍效果的技能，使其範圍擴大。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 增幅光環 II 階級: 3 (物品等級 33)
 輔助任何有範圍效果的技能，使其範圍擴大。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 超暴擊 階級: 3 (物品等級 33)
 輔助任何會 擊中 敵人的技能，使其 暴擊 造成更多傷害，但降低 暴擊 率。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 魔力偷取 階級: 2 (物品等級 16)
 輔助會 擊中 的 攻擊 ，使其 物理 傷害 偷取 魔力。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 歐辛的誓言 輔助會 擊中 敵人的技能，使其 魔力偷取 基於 元素 傷害而不是 物理 傷害。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 混沌同調 階級: 3 (物品等級 33)
 輔助會 擊中 敵人的技能，使其 獲得 混沌 傷害，但消耗更多魔力。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 集中範圍 階級: 1
 輔助任何有範圍效果的技能，使該範圍變得更小，但其造成的任何範圍傷害更高。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 霜咬 I 階級: 1
 輔助由你自身使用或 觸發 的傷害性技能與 戰吼 。使用被輔助技能 冰凍 目標時，會獲得一個短暫以 冰冷 灌注你傷害的 增益 。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 霜咬 II 階級: 3 (物品等級 33)
 輔助由你自身使用或 觸發 的傷害性技能與 戰吼 。使用被輔助技能 冰凍 目標時，會獲得一個短暫以 冰冷 灌注你傷害的 增益 。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 瓦特爾的復仇 輔助由自身使用或 觸發 、且可以 擊中 的 攻擊 和 戰吼 技能。以被輔助的技能 冰凍 一名敵人會短暫的以 冰冷 傷害強化自身和友方，持續一段時間。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 冰凍 階級: 2 (物品等級 16)
 輔助任何會 擊中 的技能，使其能更有效地 冰凍 目標。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 元素專注 階級: 3 (物品等級 33)
 輔助任何會 擊中 目標的技能，使其造成更高的 元素傷害 ，但無法造成 元素異常狀態 。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 燐火 階級: 2 (物品等級 16)
 輔助任何會 擊中 目標的技能，在短暫延遲後將其造成的 點燃 擴散 至附近的目標。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 凋零之觸 階級: 1
 輔助任何會 擊中 的技能，使其有一定機率在 擊中 時為目標施加 凋零 。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 冰霜匯聚 階級: 2 (物品等級 16)
 輔助任何會 擊中 目標的技能，使其在 冰凍 目標周圍創造出數道 冰緩地面 。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 電擊虹吸 輔助任何會 擊中 的技能，使其擊殺 感電 目標時恢復 能量護盾 。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 感電傳導 I 階級: 2 (物品等級 16)
 輔助任何會 擊中 的技能，使你在 感電 一名目標時，有一定機率同時 感電 附近的目標。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 感電傳導II 輔助任何會 擊中 的技能，使你在 感電 一名目標時，有一定機率同時 感電 附近的目標。總是 感電 濕透 的目標。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 深度冰凍 階級: 1
 輔助任何會 擊中 目標的技能，使其造成的 冰凍 持續時間延長。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 精確暴擊 輔助任何會 擊中 目標的技能，使其較常 暴擊 ，但造成更少的 暴擊 傷害。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 霜火 階級: 3 (物品等級 33)
 輔助任何會 擊中 的技能，在 點燃 一名 冰凍 目標時 消耗 所有 冰凍 ，以強化該 點燃 的效果。無法輔助會 消耗 冰凍 或 點燃 的技能。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 烈風暴 階級: 3 (物品等級 33)
 輔助任何會 擊中 目標的技能。受到被輔助的技能 感電 的目標，在承受 點燃 造成的 火焰 傷害時，會承受額外 閃電 傷害。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 刺骨冰霜 I 階級: 3 (物品等級 33)
 輔助任何會 擊中 的技能，使其對 冰凍 的目標造成更多傷害，但消耗其 冰凍 狀態。無法輔助本身就已經會 消耗 冰凍 的技能。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 刺骨冰霜 II 階級: 5 (物品等級 55)
 輔助任何會 擊中 的技能，使其對 冰凍 的目標造成更多傷害但消耗他們的 冰凍 狀態，並改為 冰緩 他們。無法輔助本身就已經會消耗 冰凍 的技能。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 火熱死寂 階級: 2 (物品等級 16)
 輔助會造成 擊中 的任何技能，使其造成 點燃 的目標在死亡時有機率發生爆炸。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 弱點感知 階級: 1
 輔助任何會 擊中 的技能，使其會對滿血的目標施加 暴擊弱點 。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 冰冷曝曬 階級: 4 (物品等級 45)
 輔助任何會 擊中 的技能，使其施加 冰凍 時造成 曝曬 。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 冰冷專精 階級: 5 (物品等級 55)
 輔助 冰冷 技能，使其獲得一等額外等級。不能輔助沒有等級的技能。
 強力曝曬 階級: 2 (物品等級 16)
 輔助會對目標造成 曝曬 的技能，提高該施加 曝曬 的效果。
 崛起風暴 階級: 2 (物品等級 16)
 輔助會造成傷害的技能，使其在過去8秒內根據使用的每一種不同 元素 類型的技能，提高被輔助的技能所造成的 元素傷害 。不能輔助 召喚物 技能。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 僥倖 階級: 3 (物品等級 33)
 輔助會 觸發 其他技能的技能。由被輔助的技能所 觸發 的技能，在被 觸發 時的消耗和傷害會隨機提高或降低，且在 觸發 時會恢復隨機比例的消耗。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 薩雷許的折磨 輔助會 觸發 其他技能的技能。由被輔助的技能所 觸發 的技能，在被 觸發 時的傷害、效果範圍及 投射物 速度會隨機提高或降低，且在 觸發 時會恢復隨機比例的消耗量。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 骨片 階級: 2 (物品等級 16)
 急凍陷阱
 急凍陷阱
 寒冰碎片
 精神錯亂 階級: 4 (物品等級 45)
 輔助由自身使用、可造成傷害的技能。被輔助的技能會獲得一個等同於其魔力消耗的 能量護盾 消耗，並且造成更多非 異常狀態 的持續傷害。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 瀆神 階級: 1
 輔助由自身的技能。被輔助的技能在使用時會消耗一具 屍體 ，以造成更多 混沌 傷害。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 全境瀆神 階級: 5 (物品等級 55)
 輔助由自身的技能。被輔助的技能在使用時會消耗一具 屍體 ，以造成更多 混沌 傷害。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 激怒 階級: 2 (物品等級 16)
 輔助 擊中 目標時可造成傷害的技能，使被輔助的技能的所有傷害 獲得 來源改為被視為 獲得 額外 冰冷 傷害。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 宣洩 已禁用，什麼都不會做。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 博弈射擊 階級: 3 (物品等級 33)
 輔助發射 投射物 、非以地面為目標的技能。來自被輔助的技能的 投射物 會隨機 分裂 、 連鎖 或 穿透 。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 靜電震盪 階級: 3 (物品等級 33)
 輔助會 擊中 的技能。以被
```

## English

```text
SkillGemFreezingTrap "> 
 Freezing Trap 
 Attack 
 Trigger , Trap , Projectile , AoE , Cold , Hazard , Fragment 
 Tier: 1 
 Level: (1 — 20) 
 Cost: (7 — 47) Mana 
 Cooldown Time: 6.00 s (2 Times) 
 Requires: Level (1 — 90) , (4 — 86) Dex , (4 — 86) Int 
 Requires: Traps 
 Throw a Trap that emits an icy burst followed by a series of smaller explosions when Triggered , with very high potential to Freeze targets. Extracting Impale from a target Triggers Ice Fragments .
 Throw 
 base deal no damage [1] 
 can perform skill while moving [1] 
 is hazard [1] 
 movement speed +% final while performing action [-70] 
 movement speed acceleration +% per second while performing action [160] 
 movement speed while performing action locked duration % [50] 
 Primary Explosion 
 Attack Damage: (50 — 181)% of base 
 Converts 100 % of Physical damage to Cold damage
 300 % more Freeze Buildup
 Extracts up to 1 additional Impales on Hit 
 Explosion radius is 2 metres
 Creates (6 — 8) small explosions
 display statset hide usage stats [1] 
 freezing trap secondary explosion interval ms [150] 
 is area damage [1] 
 Additional Effects From Quality: 
 Creates +(0 — 2) small explosions
 +(0 — 0.3) metres to explosion radius 
 Small Explosions 
 Attack Damage: (10 — 31)% 
 Converts 100 % of Physical damage to Cold damage
 300 % more Freeze Buildup
 Explosion radius is 1 metre
 base skill show average damage instead of dps [1] 
 display statset hide usage stats [1] 
 freezing trap secondary explosion interval ms [150] 
 is area damage [1] 
 Additional Effects From Quality: 
 +(0 — 0.3) metres to explosion radius 
 Ice Fragments 
 Attack Damage: (45 — 140)% of base 
 Projectile Speed: 3.2 metres per Second 
 Projectiles which explode to deal Attack Cold Damage in an area after a short delay.
 Detonation Time is 2.5 seconds
 Converts 100 % of Physical damage to Cold damage
 Fires +1 Projectiles 
 60 % more Projectile Speed
 Explosion radius is 1.8 metres
 ballistic projectiles always bounce [1] 
 base is projectile [1] 
 display statset hide usage stats [1] 
 is area damage [1] 
 projectiles can shotgun [1] 
 secondary skill triggered by primary skill of gem [1] 
 skill fragment firing cone angle [100] 
 skill fragment max firing distance [30] 
 skill fragment min firing distance [1] 
 triggerable in any set [1] 
 Skills can be managed in the Skills Panel.
 Show hidden stats 
 Recommended Support Gems /5 
 Tier Gems 
 1 Ice Bite I , Elemental Armament I , Rearm I 
 2 Freeze , Frost Nexus , Elemental Armament II 
 3 Cooldown Recovery I , Brittle Armour , Excision 
 4 Cold Exposure , Cooldown Recovery II , Multitrap 
 5 Elemental Confluence , Rearm II , Skitterbots 
 From /1
 Uncut Skill Gem (Level 1) 
 Level Effect /40 
 Level Requires Level Int Dex Mana Primary Explosion Small Explosions IceFragmentsFreezingTrapPlayer Creates 6 small explosions 
 1 0 4 4 7 50% 10% 45% 6 
 2 3 7 7 8 55% 11% 49% 6 
 3 6 9 9 9 61% 12% 54% 6 
 4 10 13 13 10 66% 13% 59% 6 
 5 14 17 17 11 72% 14% 64% 6 
 6 18 20 20 13 77% 15% 69% 6 
 7 22 24 24 14 83% 16% 74% 6 
 8 26 28 28 16 88% 17% 78% 6 
 9 31 32 32 18 93% 18% 82% 7 
 10 36 37 37 20 99% 19% 86% 7 
 11 41 41 41 22 105% 20% 90% 7 
 12 46 46 46 24 111% 21% 95% 7 
 13 52 51 51 26 117% 22% 100% 7 
 14 58 57 57 29 125% 23% 105% 7 
 15 64 62 62 31 132% 24% 110% 7 
 16 66 64 64 34 141% 26% 115% 7 
 17 72 70 70 37 150% 27% 121% 8 
 18 78 75 75 40 159% 28% 127% 8 
 19 84 80 80 43 170% 30% 134% 8 
 20 90 86 86 47 181% 31% 140% 8 
 21 51 193% 33% 147% 8 
 22 55 206% 34% 155% 8 
 23 59 220% 36% 162% 8 
 24 63 234% 38% 171% 8 
 25 68 250% 40% 179% 9 
 26 73 267% 42% 188% 9 
 27 79 284% 44% 197% 9 
 28 84 303% 46% 207% 9 
 29 90 324% 48% 218% 9 
 30 97 345% 51% 229% 9 
 31 103 368% 53% 240% 9 
 32 110 393% 56% 252% 9 
 33 118 419% 59% 265% 10 
 34 126 447% 62% 278% 10 
 35 134 476% 65% 292% 10 
 36 143 508% 68% 306% 10 
 37 153 542% 71% 322% 10 
 38 163 578% 75% 338% 10 
 39 173 617% 79% 355% 10 
 40 185 658% 83% 372% 10 
 Acronym
 Hit , Trigger , Physical damage , Cold damage , Projectile , Projectile Speed , Freeze 
 Id
 FreezingTrap
 BaseType 
 Freezing Trap
 Class 
 Skill Gems 
 TargetTypes
 Ground, Enemy, 
 Type
 ThrowsTrap, Hazard, Attack, TriggersOtherSkill, Cold, Limit, Cooldown
 ItemType
 Metadata/Items/Gems/SkillGemFreezingTrap
 ActiveSkillsCode
 freezing_trap_throw
 Version history /1 
 Version Changes 
 1.0.0 - New Skill: Freezing Trap .
 Supported By /235 
 Fire Attunement Tier: 1
 Supports any Skill that Hits , causing it to Gain Fire damage but deal less Cold and Lightning damage.
 Freezing Trap
 Freezing Trap
 Ice Fragments
 Efficiency I Tier: 1
 Supports any Skill with a cost, making it cost less to use. Cannot Support Skills which reserve Spirit .
 Efficiency II Tier: 4 (Item Level 45)
 Supports any Skill with a cost, making it cost less to use. Cannot Support Skills which reserve Spirit .
 Knockback Tier: 3 (Item Level 33)
 Supports any Skill that Hits , causing it to Knock Back targets.
 Freezing Trap
 Freezing Trap
 Ice Fragments
 Life Leech I Tier: 2 (Item Level 16)
 Supports Attacks that Hit , causing their Physical damage to Leech Life.
 Freezing Trap
 Freezing Trap
 Ice Fragments
 Life Leech II Tier: 3 (Item Level 33)
 Supports Attacks that Hit , causing their Physical damage to Leech Life.
 Freezing Trap
 Freezing Trap
 Ice Fragments
 Life Leech III Tier: 5 (Item Level 55)
 Supports Attacks that Hit , causing their Physical damage to Leech Life and preventing Leech gained this way from being removed at full Life.
 Freezing Trap
 Freezing Trap
 Ice Fragments
 Fire Penetration II Supports any Skill that Hits , making those Hits ignore the target's Fire resistance.
 Freezing Trap
 Freezing Trap
 Ice Fragments
 Bleed I Supports any Skill that Hits , giving it a chance to inflict Bleeding .
 Freezing Trap
 Freezing Trap
 Ice Fragments
 Bleed II Supports any Skill that Hits , giving it a chance to inflict Bleeding .
 Freezing Trap
 Freezing Trap
 Ice Fragments
 Bleed III Supports any Skill that Hits , causing it to inflict Bleeding .
 Freezing Trap
 Freezing Trap
 Ice Fragments
 Bleed IV Supports any Skill that Hits , causing it to deal more Melee Physical damage to Bleeding targets, but be unable to inflict Bleeding itself. Supported Skills also inflict Incision on Hit .
 Freezing Trap
 Freezing Trap
 Ice Fragments
 Immolate Tier: 3 (Item Level 33)
 Supports Attacks , granting them extra Fire Damage against Ignited enemies but making them unable to Ignite enemies themselves.
 Brutality I Tier: 1
 Supports any Skill that deals damage, boosting its Physical damage at the expense of all other Damage Types .
 Freezing Trap
 Freezing Trap
 Ice Fragments
 Brutality II Tier: 2 (Item Level 16)
 Supports any Skill that deals damage, boosting its Physical damage at the expense of all other Damage Types .
 Freezing Trap
 Freezing Trap
 Ice Fragments
 Pure Brutality Tier: 5 (Item Level 55)
 Supports any Skill that deals damage, boosting its Physical damage at the expense of all other Damage Types .
 Freezing Trap
 Freezing Trap
 Ice Fragments
 Lifetap Tier: 2 (Item Level 16)
 Supports any Skill, turning its Mana cost into a Life cost. Cannot Support Skills which reserve Spirit .
 Atalui's Bloodletting Supports any Skill, turning a portion of its Mana cost into a Life cost. Supported Skills also Gain a portion of their Life cost as extra Physical damage. Cannot Support Skills which reserve Spirit .
 Execute I Tier: 1
 Supports any Skill that Hits , causing it to deal more damage against targets on Low Life .
 Freezing Trap
 Freezing Trap
 Ice Fragments
 Execute II Tier: 4 (Item Level 45)
 Supports any Skill that Hits , causing it to deal more damage against targets on Low Life .
 Freezing Trap
 Freezing Trap
 Ice Fragments
 Execute III Tier: 5 (Item Level 55)
 Supports any Skill that Hits , causing it to deal more damage against targets on Low Life , as well as dealing more damage while you are on Low Life .
 Freezing Trap
 Freezing Trap
 Ice Fragments
 Ignite I Tier: 1
 Supports any Skill that Hits , making it more likely to Ignite and causing inflicted Ignites to deal their damage more quickly.
 Freezing Trap
 Freezing Trap
 Ice Fragments
 Ignite II Tier: 3 (Item Level 33)
 Supports any Skill that Hits , making it more likely to Ignite and causing inflicted Ignites to deal their damage more quickly.
 Freezing Trap
 Freezing Trap
 Ice Fragments
 Ignite III Tier: 5 (Item Level 55)
 Supports any Skill that Hits , making it more likely to Ignite and causing inflicted Ignites to deal their damage more quickly.
 Freezing Trap
 Freezing Trap
 Ice Fragments
 Searing Flame I Tier: 2 (Item Level 16)
 Supports any Skill that Hits , causing inflicted Ignites to deal more damage but its Hits to deal less damage.
 Freezing Trap
 Freezing Trap
 Ice Fragments
 Searing Flame II Tier: 3 (Item Level 33)
 Supports any Skill that Hits , causing inflicted Ignites to deal more damage but its Hits to deal less damage.
 Freezing Trap
 Freezing Trap
 Ice Fragments
 Searing Flame III Tier: 4 (Item Level 45)
 Supports any Skill that Hits , causing inflicted Ignites to deal more damage but its Hits to deal less damage.
 Freezing Trap
 Freezing Trap
 Ice Fragments
 Eternal Flame I Tier: 1
 Supports any Skill that Hits , causing its Ignites to last longer.
 Freezing Trap
 Freezing Trap
 Ice Fragments
 Eternal Flame II Tier: 3 (Item Level 33)
 Supports any Skill that Hits , causing its Ignites to last longer.
 Freezing Trap
 Freezing Trap
 Ice Fragments
 Inferno Tier: 4 (Item Level 45)
 Supports any Skill that Hits , causing it to refresh Ignites on Critical Hit .
 Freezing Trap
 Freezing Trap
 Ice Fragments
 Exploit Weakness Tier: 2 (Item Level 16)
 Supports any Skill that Hits , causing it to deal more damage against targets with Broken Armour but preventing it from Breaking Armour itself. Cannot Support Skills that Consume Broken Armour .
 Freezing Trap
 Freezing Trap
 Ice Fragments
 Combustion Tier: 3 (Item Level 33)
 Supports Attacks Skills. Killing an enemy Ignited by Supported Skills imbues your Attacks with Fire damage for a short time.
 Stun I Tier: 2 (Item Level 16)
 Supports any Skill that Hits , causing it to build up Stun more quickly.
 Freezing Trap
 Freezing Trap
 Ice Fragments
 Stun II Tier: 4 (Item Level 45)
 Supports any Skill that Hits , causing it to build up Stun more quickly.
 Freezing Trap
 Freezing Trap
 Ice Fragments
 Relentless Stun Tier: 5 (Item Level 55)
 Supports any Skill that Hits , causing it to build up Stun significantly more quickly, at the cost of damage.
 Freezing Trap
 Freezing Trap
 Ice Fragments
 Break Endurance Tier: 2 (Item Level 16)
 Supports Skills that Hit , causing the Skill to have a chance based on the target's Power to grant an Endurance Charge when Fully Breaking target Armour .
 Freezing Trap
 Freezing Trap
 Ice Fragments
 Armour Demolisher I Tier: 1
 Supports any Skill that Hits , causing Armour Break it inflicts to be stronger.
 Freezing Trap
 Freezing Trap
 Ice Fragments
 Armour Demolisher II Tier: 3 (Item Level 33)
 Supports any Skill that Hits , causing Armour Break it inflicts to be stronger.
 Freezing Trap
 Freezing Trap
 Ice Fragments
 Rageforged I Tier: 4 (Item Level 45)
 Supports any damaging Skill that you use or Trigger yourself, causing it to spend Rage to deal more damage. If you don't have enough Rage to spend, the damage bonus will not apply.
 Freezing Trap
 Freezing Trap
 Ice Fragments
 Rageforged II Tier: 5 (Item Level 55)
 Supports any damaging Skill that you use or Trigger yourself, causing it to spend Rage to deal more damage, with a chance to skip spending Rage while still benefitting as though it had. If you don't have enough Rage to spend, the damage bonus will not apply.
 Freezing Trap
 Freezing Trap
 Ice Fragments
 Armour Explosion Tier: 1
 Supports Attacks and Warcries that Hit , causing them to Trigger a Fiery Explosion when they Fully Break an enemy's Armour .
 Freezing Trap
 Freezing Trap
 Ice Fragments
 Armour Implosion Tier: 3 (Item Level 33)
 Supports Attacks and Warcries that Hit , causing them to Trigger an Implosion when they Hit an enemy with Fully Broken Armour but preventing it from Breaking Armour itself. Cannot Support Skills that Consume Broken Armour .
 Freezing Trap
 Freezing Trap
 Ice Fragments
 Fire Exposure Tier: 4 (Item Level 45)
 Supports any Skill that Hits , causing it to inflict Exposure when it inflicts Ignite 
 Freezing Trap
 Freezing Trap
 Ice Fragments
 Deep Cuts I Tier: 3 (Item Level 33)
 Supports any Skill that Hits , causing it to deal less damage but inflict more potent Bleeding .
 Freezing Trap
 Freezing Trap
 Ice Fragments
 Deep Cuts II Tier: 5 (Item Level 55)
 Supports any Skill that Hits , causing it to deal less damage but inflict more potent Bleeding .
 Freezing Trap
 Freezing Trap
 Ice Fragments
 Compound Fracture Tier: 3 (Item Level 33)
 Supports Skills that Hit . Supported Skills Aggravate Bleeding on Hitting Heavily Stunned targets.
 Freezing Trap
 Freezing Trap
 Ice Fragments
 Armour Break II Supports Skills that Hit , causing those Hits to Break Armour based on a portion of Physical damage dealt. On Fully Breaking Armour with Supported Skills, you have a chance to gain an Endurance Charge .
 Freezing Trap
 Freezing Trap
 Ice Fragments
 Armour Break III Supports Skills that Hit , causing those Hits to Break Armour based on a portion of Physical damage dealt. On Fully Breaking Armour with Supported Skills, you have a chance to gain an Endurance Charge .
 Freezing Trap
 Freezing Trap
 Ice Fragments
 Elemental Armament I Tier: 1
 Supports Attacks that Hit , causing them to deal more Elemental damage.
 Freezing Trap
 Freezing Trap
 Ice Fragments
 Elemental Armament II Tier: 2 (Item Level 16)
 Supports Attacks that Hit , causing them to deal more Elemental damage.
 Freezing Trap
 Freezing Trap
 Ice Fragments
 Elemental Confluence Tier: 5 (Item Level 55)
 Supports Attacks that Hit , causing them to deal more Elemental damage and to deal more damage for each Elemental Ailment on targets they Hit . Supported Skills cannot themselves inflict Elemental Ailments .
 Freezing Trap
 Freezing Trap
 Ice Fragments
 Long Fuse I Tier: 4 (Item Level 45)
 Supports Skills which have a Detonation Time , causing those Skills to have much higher Detonation Time and detonation damage.
 Freezing Trap
 Freezing Trap
 Ice Fragments
 Long Fuse II Tier: 5 (Item Level 55)
 Supports Skills which have a Detonation Time , causing those Skills to have much higher Detonation Time and detonation damage.
 Freezing Trap
 Freezing Trap
 Ice Fragments
 Heft Tier: 5 (Item Level 55)
 Supports Skills which deal damage, increasing the maximum Physical damage of their Hits .
 Freezing Trap
 Freezing Trap
 Ice Fragments
 Rusted Spikes Supports Skills which deal damage with Hits . When Supported Skills Pin a target, they also Aggravate Bleeding on that target.
 Freezing Trap
 Freezing Trap
 Ice Fragments
 Defy II Tier: 5 (Item Level 55)
 Supports Attacks you use yourself that Hit . Hit damage from Supported Skills is Lucky if you are Surrounded .
 Freezing Trap
 Freezing Trap
 Ice Fragments
 Incision Supports Attacks that Hit . Supported Skills inflict Incision on Hit , which causes targets to be increasingly more likely to be inflicted with Bleeding . All Incision is removed from a target on inflicting it with Bleeding .
 Freezing Trap
 Freezing Trap
 Ice Fragments
 Short Fuse I Tier: 2 (Item Level 16)
 Supports Skills which Detonate after a delay, shortening the time before Detonation . 
 Freezing Trap
 Freezing Trap
 Ice Fragments
 Short Fuse II Tier: 4 (Item Level 45)
 Supports Skills which Detonate after a delay, massively shortening the time before Detonation at the cost of damage.
 Freezing Trap
 Freezing Trap
 Ice Fragments
 Enduring Impact I Tier: 1
 Supports any Skill that Hits , giving it a chance to grant an Endurance Charge when causing a Heavy Stun . 
 Freezing Trap
 Freezing Trap
 Ice Fragments
 Enduring Impact II Tier: 4 (Item Level 45)
 Supports any Skill that Hits , giving it a chance to grant an Endurance Charge when causing a Heavy Stun . 
 Freezing Trap
 Freezing Trap
 Ice Fragments
 Xoph's Pyre Supports Skills that Hit , granting extra Chaos damage and causing Chaos damage to Contribute to Ignite .
 Freezing Trap
 Freezing Trap
 Ice Fragments
 Uul-Netol's Embrace Supports Skills that Hit , granting extra Chaos damage and causing Chaos damage to Break Armour .
 Freezing Trap
 Freezing Trap
 Ice Fragments
 Uhtred's Exodus Supports Skills which have levels, granting them many additional levels as long as no other Support Gems are Supporting the Skill.
 Uhtred's Omen Supports Skills which have levels, granting them many additional levels as long as exactly one other Support Gem is Supporting the Skill.
 Uhtred's Augury Supports Skills which have levels, granting them many additional levels as long as exactly two other Support Gems are Supporting the Skill.
 Amanamu's Tithe Supports any Skill that Hits , granting an Abyssal Monster Modifier when it Culls a target.
 Freezing Trap
 Freezing Trap
 Ice Fragments
 Zerphi's Infamy Supports Attacks and Warcries you use yourself. Supported Skills gain a Glory requirement, and build Glory when you spend Life on Skills. Supported Skills deal more damage and have significantly
 increased area of effect.
 Freezing Trap
 Freezing Trap
 Ice Fragments
 Overpowering Fury Tier: 3 (Item Level 33)
 Supports damaging Skills and Warcries you use or Trigger yourself. Heavily Stunning a target with Supported Skills infuses your damage with Physical damage for a short time.
 Freezing Trap
 Freezing Trap
 Ice Fragments
 Open Wound Tier: 1
 Supports Attacks that Hit , causing targets to take increased Physical damage from all sources while inflicted with Bleeding from those skills.
 Freezing Trap
 Freezing Trap
 Ice Fragments
 Open Wound II Tier: 5 (Item Level 55)
 Supports Attacks that Hit , increasing the duration of Bleeding they inflict and making targets take increased Physical damage from all sources for as long as that Bleeding lasts.
 Freezing Trap
 Freezing Trap
 Ice Fragments
 Sevira's Devotion Supports Attacks that Hit , triggering Blood Nova from the struck enemy.
 Freezing Trap
 Freezing Trap
 Ice Fragments
 Breaking Pin Tier: 1
 Supports any Skill that Hits , causing targets Pinned by Supported Skills to also have their Armour Broken when Hit .
 Freezing Trap
 Freezing Trap
 Ice Fragments
 Inner Rage Tier: 5 (Item Level 55)
 Supports Attacks , causing them to grant Rage when Consuming Darkness .
 Rapid Attacks I Tier: 1
 Supports Attacks , causing them to Attack faster.
 Rapid Attacks II Tier: 4 (Item Level 45)
 Supports Attacks , causing them to Attack faster.
 Multishot I Tier: 1
 Supports Projectile Skills, making them fire extra Projectiles . Also lowers Attack and Cast speed of Supported Skills, as well as lessening their damage.
 Freezing Trap
 Freezing Trap
 Ice Fragments
 Multishot II Tier: 2 (Item Level 16)
 Supports Projectile Skills, making them fire extra Projectiles . Also lowers Attack and Cast speed of Supported Skills, as well as lessening their damage.
 Freezing Trap
 Freezing Trap
 Ice Fragments
 Nova Projectiles Tier: 2 (Item Level 16)
 Supports Projectile Skills, making them fire Projectiles in a circle. Does not Support Skills which rain down Projectiles from above.
 Freezing Trap
 Freezing Trap
 Ice Fragments
 Projectile Acceleration Tier: 1
 Supports Projectile Skills, making those Projectiles travel faster.
 Freezing Trap
 Freezing Trap
 Ice Fragments
 Phasing Tier: 4 (Item Level 45)
 Supports Projectile Skills, making those Projectiles travel faster, and causing them to not collide with nearby targets.
 Freezing Trap
 Freezing Trap
 Ice Fragments
 Heightened Accuracy I Tier: 1
 Supports Attacks that Hit , causing them to gain Accuracy .
 Freezing Trap
 Freezing Trap
 Ice Fragments
 Heightened Accuracy II Tier: 3 (Item Level 33)
 Supports Attacks that Hit , causing them to gain Accuracy , and neve
```
