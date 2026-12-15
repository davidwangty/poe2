# 觸電陷阱 / Electrocution Trap

> 來源 https://poe2db.tw/tw/Electrocution_Trap · 擷取 2026-12-15T08:39:49.710Z

**說明:** 投擲一個陷阱，當觸發時會釋放一道電擊爆發，觸電被爆發波及的目標。被擊中之目標身上的任何穿刺皆會變為觸電穿刺，使其在被抽出時造成額外閃電傷害並造成觸電。

**Description:** Throw a Trap that discharges a blast of electricity when Triggered, Electrocuting targets caught in the blast. Any Impale on targets Hit is Electrified, causing it to deal extra Lightning damage and also Electrocute when Extracted.

## 繁中內容

```text
SkillGemElectrocutionTrap "> 
 觸電陷阱 
 攻擊 
 觸發 , 陷阱 , 範圍效果 , 閃電 , 危險 
 階級: 9 
 等級: (9 — 20) 
 消耗: (25 — 64) 魔力 
 冷卻時間: 5.00 秒 (2 Times) 
 需求: 等級 (31 — 90) , (32 — 86) 敏捷 , (32 — 86) 智慧 
 需求: 陷阱 
 投擲一個 陷阱 ，當 觸發 時會釋放一道電擊爆發， 觸電 被爆發波及的目標。被 擊中 之目標身上的任何 穿刺 皆會變為 觸電穿刺 ，使其在被 抽出 時造成額外 閃電 傷害並造成 觸電 。
 投擲 
 base deal no damage [1] 
 can perform skill while moving [1] 
 is hazard [1] 
 movement speed +% final while performing action [-70] 
 movement speed acceleration +% per second while performing action [160] 
 movement speed while performing action locked duration % [50] 
 來自品質的額外效果： 
 +(0 — 20) % 滿溢機率 再次武裝 
 觸電陷阱 
 攻擊傷害: 基礎的 (121 — 235)% 
 將 100 %的 物理 傷害 轉換 為 閃電 傷害
 此技能造成的 閃電 傷害會 貢獻 至
 觸電 累積
 150 %更多 觸電 累積
 無法 感電 
 爆炸範圍為 2.4 公尺
 base skill show average damage instead of dps [1] 
 display statset hide usage stats [1] 
 freezing trap number of secondary explosions [5,6] 
 is area damage [1] 
 來自品質的額外效果： 
 (0 — 50) %更多 觸電 累積
 可以在技能面板管理技能。
 Electrocution Trap
 Show hidden stats 
 Recommended Support Gems /5 
 階級 寶石 
 1 亢奮 , 元素武裝 I , 重新佈署 I 
 2 恢復 I , 元素武裝 II , 活體閃電 I 
 3 冷卻時間恢復 I , 靜電震盪 , 接地棒 
 4 恢復 II , 冷卻時間恢復 II , 活體閃電 II 
 5 元素匯流 , 重新佈署 II , 探測機獸 
 來自 /1
 未切割的技能寶石（等級 9） 
 Level Effect /32 
 等級 Requires 等級 智慧 敏捷 魔力 ElectrocutionTrapPlayer 
 9 31 32 32 25 121% 
 10 36 37 37 27 128% 
 11 41 41 41 30 136% 
 12 46 46 46 33 144% 
 13 52 51 51 36 153% 
 14 58 57 57 39 162% 
 15 64 62 62 43 172% 
 16 66 64 64 47 183% 
 17 72 70 70 51 195% 
 18 78 75 75 55 207% 
 19 84 80 80 59 221% 
 20 90 86 86 64 235% 
 21 69 251% 
 22 75 268% 
 23 80 286% 
 24 87 305% 
 25 93 325% 
 26 100 347% 
 27 107 370% 
 28 115 394% 
 29 123 421% 
 30 132 449% 
 31 141 479% 
 32 151 510% 
 33 161 544% 
 34 172 581% 
 35 183 619% 
 36 196 661% 
 37 208 705% 
 38 222 752% 
 39 236 802% 
 40 252 855% 
 關鍵字
 Hit , 觸發 , Physical damage , Lightning damage , 感電 , 觸電 
 Id
 ElectrocutionTrap
 BaseType 
 觸電陷阱
 Class 
 技能寶石 
 TargetTypes
 地面, 敵人, 
 Type
 ThrowsTrap, Hazard, 攻擊, TriggersOtherSkill, 閃電, Limit, 冷卻
 ItemType
 Metadata/Items/Gems/SkillGemElectrocutionTrap
 ActiveSkillsCode
 electrocution_trap_throw
 Version history /1 
 版本 Changes 
 1.0.0 - 全新技能： 觸電陷阱 ：
 Supported By /216 
 火焰同調 階級: 1
 輔助任何會 擊中 的技能，使其 獲得 火焰 傷害，但造成更少 冰冷 和 閃電 傷害。
 觸電陷阱
 觸電陷阱
 效率 I 階級: 1
 輔助任何擁有消耗的技能，使其使用所需的消耗減少。無法輔助保留 精魂 的技能。
 效率 II 階級: 4 (物品等級 45)
 輔助任何技能，使其使用消耗減少。無法輔助保留 精魂 的技能。
 擊退 階級: 3 (物品等級 33)
 輔助任何會 擊中 的技能，使其 擊退 目標。
 觸電陷阱
 觸電陷阱
 生命偷取 I 階級: 2 (物品等級 16)
 輔助會 擊中 的 攻擊 ，使其 物理 傷害 偷取 生命。
 觸電陷阱
 觸電陷阱
 生命偷取 II 階級: 3 (物品等級 33)
 輔助會 擊中 的 攻擊 ，使其 物理 傷害 偷取 生命。
 觸電陷阱
 觸電陷阱
 生命偷取 III 階級: 5 (物品等級 55)
 輔助 攻擊 技能，使其 物理 傷害可以 偷取 生命，且此方法獲得的 偷取 不會在滿血時被移除。
 觸電陷阱
 觸電陷阱
 火焰穿透 II 輔助任何會 擊中 敵人的技能，使 擊中 無視敵人的 火焰 抗性。
 觸電陷阱
 觸電陷阱
 流血 I 輔助任何會 擊中 目標的技能，有一定機率造成 流血 。
 觸電陷阱
 觸電陷阱
 流血 II 輔助任何會 擊中 目標的技能，有一定機率造成 流血 。
 觸電陷阱
 觸電陷阱
 流血 III 輔助任何會 擊中 目標的技能，使其造成 流血 。
 觸電陷阱
 觸電陷阱
 流血 IV 輔助任何會 擊中 的技能，使其對 流血 目標造成更多 近戰 物理 傷害，但自身無法造成 流血 。被輔助的技能也會在 擊中 時造成 切割 。
 觸電陷阱
 觸電陷阱
 犧牲 階級: 3 (物品等級 33)
 輔助 攻擊 ，使它們對處於 點燃 狀態的敵人造成額外 火焰 傷害，但使它們自身無法 點燃 敵人。
 野性殘暴 I 階級: 1
 輔助任何造成傷害的技能，犧牲所有其他 傷害類型 提高其 物理 傷害。
 觸電陷阱
 觸電陷阱
 野性殘暴 II 階級: 2 (物品等級 16)
 輔助任何造成傷害的技能，犧牲所有其他 傷害類型 提高其 物理 傷害。
 觸電陷阱
 觸電陷阱
 純粹殘暴 階級: 5 (物品等級 55)
 輔助任何造成傷害的技能，犧牲所有其他 傷害類型 來提升其 物理 傷害。
 觸電陷阱
 觸電陷阱
 活栓 階級: 2 (物品等級 16)
 輔助任何技能，使其的魔力消耗轉換為消耗生命。無法輔助保留 精魂 的技能。
 阿特路伊的出血 輔助任何技能，使其一部分的魔力消耗轉換為消耗生命。被輔助的技能會 獲得 相當於部分生命消耗的額外 物理 傷害。無法輔助保留 精魂 的技能。
 處刑 I 階級: 1
 輔助任何會 擊中 的技能，使其對 貧血 目標造成更多傷害。
 觸電陷阱
 觸電陷阱
 處刑 II 階級: 4 (物品等級 45)
 輔助任何會 擊中 目標的技能，使其對 貧血 目標造成更多傷害。
 觸電陷阱
 觸電陷阱
 處刑 III 階級: 5 (物品等級 55)
 輔助任何會 擊中 目標的技能，使其對 貧血 目標造成更多傷害，且當你在 貧血狀態 時，會造成更多傷害。
 觸電陷阱
 觸電陷阱
 點燃 I 階級: 1
 輔助任何會 擊中 目標的技能，使其更容易施加 點燃 並使施加於其的 點燃 造成傷害的速度更加快速。
 觸電陷阱
 觸電陷阱
 點燃 II 階級: 3 (物品等級 33)
 輔助任何會 擊中 目標的技能，使其更容易施加 點燃 並使施加於其的 點燃 造成傷害的速度更加快速。
 觸電陷阱
 觸電陷阱
 點燃 III 階級: 5 (物品等級 55)
 輔助任何會 擊中 目標的技能，使其更容易 點燃 並使造成的 點燃 更快造成傷害。
 觸電陷阱
 觸電陷阱
 燒灼烈焰 I 階級: 2 (物品等級 16)
 輔助任何會 擊中 目標的技能，使 點燃 造成更高的傷害，但降低 擊中 造成的傷害。
 觸電陷阱
 觸電陷阱
 燒灼烈焰 II 階級: 3 (物品等級 33)
 輔助任何會 擊中 目標的技能，使 點燃 造成更高的傷害，但降低 擊中 造成的傷害。
 觸電陷阱
 觸電陷阱
 燒灼烈焰 III 階級: 4 (物品等級 45)
 輔助任何會 擊中 目標的技能，使其造成更多的 點燃 傷害，但更少 擊中 傷害。
 觸電陷阱
 觸電陷阱
 永恆烈焰 I 階級: 1
 輔助任何會 擊中 的技能，使其造成的 點燃 持續時間更長。
 觸電陷阱
 觸電陷阱
 永恆烈焰 II 階級: 3 (物品等級 33)
 輔助任何會 擊中 目標的技能，使其受到的 點燃 持續時間延長。
 觸電陷阱
 觸電陷阱
 煉獄 階級: 4 (物品等級 45)
 輔助任何會 擊中 目標的技能，使其造成 暴擊 時刷新 點燃 效果。
 觸電陷阱
 觸電陷阱
 攻其之弱 階級: 2 (物品等級 16)
 輔助任何會 擊中 的技能，使其對 護甲 遭破壞的目標造成更多傷害，但其本身無法 破壞護甲 。無法輔助會 消耗 護甲破壞 的技能。
 觸電陷阱
 觸電陷阱
 燃燒 階級: 3 (物品等級 33)
 輔助 攻擊 技能。擊殺被受輔助技能 點燃 的敵人時，會在短時間內為你的 攻擊 灌注 火焰 傷害。
 暈眩 I 階級: 2 (物品等級 16)
 輔助任何會 擊中 目標的技能，使其 暈眩 累積更快。
 觸電陷阱
 觸電陷阱
 暈眩 II 階級: 4 (物品等級 45)
 輔助任何會 擊中 目標的技能，使其 暈眩 累積更快。
 觸電陷阱
 觸電陷阱
 無情暈眩 階級: 5 (物品等級 55)
 輔助任何會 擊中 目標的技能，使其 暈眩 累積大幅加快但減少傷害。
 觸電陷阱
 觸電陷阱
 打破忍耐 階級: 2 (物品等級 16)
 輔助任何會 擊中 的技能，使其會根據目標的 強度 在 完全破壞 目標的 護甲 時有機率獲得一顆 耐力球 。
 觸電陷阱
 觸電陷阱
 護甲破壞者 I 階級: 1
 輔助任何技能，加強其 護甲破壞 效果。
 觸電陷阱
 觸電陷阱
 護甲破壞者 II 階級: 3 (物品等級 33)
 輔助任何技能，加強其 護甲破壞 效果。
 觸電陷阱
 觸電陷阱
 盛怒鍛造 I 階級: 4 (物品等級 45)
 輔助任何由自身使用或 觸發 的傷害技能，使其消耗 盛怒 來造成更多傷害。如果你的 盛怒 不足，則無法獲得傷害加成。
 觸電陷阱
 觸電陷阱
 盛怒鍛造 II 階級: 5 (物品等級 55)
 輔助任何由自身使用或 觸發 的傷害技能，使其消耗 盛怒 來造成更多傷害。有一定機率在不消耗 盛怒 下，仍視為已消耗而獲得效益。如果你的 盛怒 不足以消耗，則無法獲得傷害加成。
 觸電陷阱
 觸電陷阱
 護甲爆破 階級: 1
 輔助會 擊中 的 攻擊 和 戰吼 ，使其 完全破壞 目標的 護甲 時觸發 火焰 爆炸。
 觸電陷阱
 觸電陷阱
 護甲內爆 階級: 3 (物品等級 33)
 輔助會造成 擊中 的 攻擊 和 戰吼 。當被輔助的技能 擊中 受到 完全破甲 的敵人時會 觸發 內爆，但會使其本身無法造成 護甲破壞 。無法輔助會 消耗 破甲 的技能。
 觸電陷阱
 觸電陷阱
 火焰曝曬 階級: 4 (物品等級 45)
 輔助任何會 擊中 的技能，使其施加 點燃 時造成 曝曬 。
 觸電陷阱
 觸電陷阱
 深度切割 I 階級: 3 (物品等級 33)
 輔助任何會 擊中 的技能，使其造成更少傷害，但造成更強力的 流血 。
 觸電陷阱
 觸電陷阱
 深度切割 II 階級: 5 (物品等級 55)
 輔助任何會 擊中 目標的技能，使其造成更少傷害，但造成更強效的 流血 。
 觸電陷阱
 觸電陷阱
 破裂累積 階級: 3 (物品等級 33)
 輔助會 擊中 的技能。被輔助的技能 擊中 沉重暈眩 的目標時，會 加劇 其身上的 流血 。
 觸電陷阱
 觸電陷阱
 護甲破壞 II 輔助會 擊中 目標的技能，使 擊中 根據造成 物理傷害 的一部分造成 護甲破壞 。以被輔助的技能 完全破甲 時，你有機率會獲得一顆 耐力球 。
 觸電陷阱
 觸電陷阱
 護甲破壞 III 輔助會 擊中 目標的技能，使 擊中 根據造成 物理傷害 的一部分造成 護甲破壞 。以被輔助的技能 完全破甲 時，你有機率獲得一顆 耐力球 。
 觸電陷阱
 觸電陷阱
 元素武裝 I 階級: 1
 輔助會 擊中 的 攻擊 技能，使其造成更多 元素 傷害。
 觸電陷阱
 觸電陷阱
 元素武裝 II 階級: 2 (物品等級 16)
 輔助 攻擊 ，使其造成更多 元素 傷害。
 觸電陷阱
 觸電陷阱
 元素匯流 階級: 5 (物品等級 55)
 輔助會 擊中 的 攻擊 技能，使其根據 擊中 目標身上的 元素異常狀態 數量造成更多傷害。但被輔助的技能本身無法造成 元素異常狀態 。
 觸電陷阱
 觸電陷阱
 分量 階級: 5 (物品等級 55)
 輔助造成傷害的技能，提高其 擊中 的最大 物理 傷害。
 觸電陷阱
 觸電陷阱
 銹蝕尖刺 輔助 擊中 時會造成傷害的技能。當被輔助的技能 釘身 一名目標時，也會 加劇 該目標的 流血 。
 觸電陷阱
 觸電陷阱
 違抗 II 階級: 5 (物品等級 55)
 輔助由自身使用的 攻擊 技能。 若你 被包圍 ，被輔助的技能的 擊中 傷害很 幸運 。
 觸電陷阱
 觸電陷阱
 切割 輔助會 擊中 的 攻擊 技能。被輔助的技能 擊中 時也會造成 切割 ，使目標更容易受到 流血 效果。造成 流血 時便會移除目標的所有 切割 效果。
 觸電陷阱
 觸電陷阱
 堅忍衝擊 I 階級: 1
 輔助任何會 擊中 的技能，使其有機會在造成 沉重暈眩 時獲得一個 耐力球 。 
 觸電陷阱
 觸電陷阱
 堅忍衝擊 II 階級: 4 (物品等級 45)
 輔助任何會 擊中 的技能，使其有機會在造成 沉重暈眩 時獲得一個 耐力球 。 
 觸電陷阱
 觸電陷阱
 索伏的燃焰 輔助會造成 傷害型擊中 的技能，賦予其額外 混沌 傷害，並使 混沌 傷害 貢獻 至 點燃 。
 觸電陷阱
 觸電陷阱
 烏爾尼多的擁抱 輔助會造成 傷害型擊中 的技能，賦予其額外 混沌 傷害，並使 混沌 傷害可以 護甲破壞 。
 觸電陷阱
 觸電陷阱
 烏特雷的出走 輔助擁有等級的技能，若被輔助的技能沒有搭配其他輔助寶石，則賦予其許多額外等級。
 烏特雷的徵兆 輔助可升級的技能，若被輔助的技能恰好搭配一顆其他輔助寶石，則賦予其額外等級。無法輔助無等級的技能。
 烏特雷的占卜術 輔助可升級的技能，若被輔助的技能恰好搭配兩顆其他輔助寶石，則賦予其額外等級。無法輔助無等級的技能。
 阿姆那姆的稅賦 輔助任何會 擊中 目標的技能，使其的 撲殺 一名目標時賦予你一條深淵怪物詞綴。
 觸電陷阱
 觸電陷阱
 澤佛伊的惡名 輔助自身使用的 攻擊 和 戰吼 。被輔助的技能獲得 榮耀 消耗需求，且在你消耗生命施放技能時累積 榮耀 。被輔助的技能造成更多傷害，且顯著
的提升範圍效果。
 觸電陷阱
 觸電陷阱
 壓倒性狂怒 階級: 3 (物品等級 33)
 輔助由你自身使用或 觸發 的傷害與 戰吼 技能。使用被輔助的技能對目標造成 沉重暈眩 時，你的傷害會在短時間內附帶 物理 傷害。
 觸電陷阱
 觸電陷阱
 開放性傷口 階級: 1
 輔助會造成 擊中 的 攻擊 技能。使被該技能施加 流血 的目標，在受該 流血 影響期間增加來自所有來源的承受 物理 傷害。
 觸電陷阱
 觸電陷阱
 開放性傷口 II 階級: 5 (物品等級 55)
 輔助會造成 擊中 的 攻擊 技能。延長該技能所施加的 流血 持續時間，且使被該技能施加 流血 的目標，在受該 流血 影響期間增加來自所有來源的承受 物理 傷害。
 觸電陷阱
 觸電陷阱
 瑟薇拉的虔誠 輔助會造成 擊中 的 攻擊 ，從被擊中的敵人身上觸發鮮血新星。
 觸電陷阱
 觸電陷阱
 碎釘破身 階級: 1
 輔助任何會造成 擊中 的技能。當受到被輔助技能 釘身 的目標被 擊中 時，也會 破壞其護甲 。
 觸電陷阱
 觸電陷阱
 壓抑怒火 階級: 5 (物品等級 55)
 輔助 攻擊 ，使其在 消耗 黑暗 時賦予 盛怒 。
 疾速攻擊 I 階級: 1
 輔助 攻擊 ，使 攻擊 加快。
 疾速攻擊 II 階級: 4 (物品等級 45)
 輔助 攻擊 ，使 攻擊 加快。
 強化命中 I 階級: 1
 輔助 攻擊 ，使其增加 命中 值。
 觸電陷阱
 觸電陷阱
 強化命中 II 階級: 3 (物品等級 33)
 輔助會 擊中 的 攻擊 ，使其增加 命中 且必定命中滿血的敵人。
 觸電陷阱
 觸電陷阱
 閃電同調 階級: 1
 輔助任何會 擊中 的技能，使其 獲得 閃電 傷害，但造成更少 冰冷 和 火焰 傷害。
 觸電陷阱
 觸電陷阱
 奇襲 階級: 2 (物品等級 16)
 輔助任何會 擊中 的技能，使其 擊中 時 致盲 滿血的目標。
 觸電陷阱
 觸電陷阱
 致盲強度 階級: 5 (物品等級 55)
 輔助任何會 擊中 敵人的技能，增加其施加的 致盲 效果。
 觸電陷阱
 觸電陷阱
 感電 階級: 1
 輔助任何會 擊中 目標的技能，使其更容易施加 感電 。
 觸電陷阱
 觸電陷阱
 中毒 I 輔助任何會 擊中 的技能，有一定機率使目標 中毒 。
 觸電陷阱
 觸電陷阱
 中毒 II 輔助任何會 擊中 的技能，有一定機率使目標 中毒 。
 觸電陷阱
 觸電陷阱
 中毒 III 輔助任何會 擊中 的技能，有一定機率使目標 中毒 ，並對 流血 的目標造成更強力的 中毒 。
 觸電陷阱
 觸電陷阱
 癱瘓 階級: 2 (物品等級 16)
 輔助會 擊中 的 攻擊 ，使其 癱瘓 目標。
 觸電陷阱
 觸電陷阱
 持續感電 階級: 2 (物品等級 16)
 輔助任何會 擊中 目標或造成 感電 的技能，使其 感電 的頻率較低，但持續時間更長。
 觸電陷阱
 觸電陷阱
 近身戰 I 階級: 3 (物品等級 33)
 輔助會 擊中 的 攻擊 ，使其根據目標與你的距離遠近，對目標造成更多傷害。
 觸電陷阱
 觸電陷阱
 近身戰 II 階級: 5 (物品等級 55)
 輔助會 擊中 的 攻擊 ，使其根據目標與你的距離遠近，對目標造成更多傷害。
 觸電陷阱
 觸電陷阱
 恢復 I 階級: 2 (物品等級 16)
 輔助由你自身使用、非立即、且擁有冷卻時間的技能，給予其在冷卻時間內的使用次數。
 觸電陷阱
 觸電陷阱
 恢復 II 階級: 4 (物品等級 45)
 輔助由你自身使用、非立即、且擁有冷卻時間的技能，給予其在冷卻時間內的使用次數。
 觸電陷阱
 觸電陷阱
 恢復 III 階級: 5 (物品等級 55)
 輔助會由你自己使用、非即時且具有冷卻時間的技能，賦予該冷卻時間額外的使用次數，並使該技能在使用且進入冷卻時恢復你的生命。
 觸電陷阱
 觸電陷阱
 超載增幅 階級: 4 (物品等級 45)
 輔助任何會 擊中 目標的技能，提升其 感電 效果但也會反射給你。
 觸電陷阱
 觸電陷阱
 神經超載 階級: 3 (物品等級 33)
 輔助任何會 擊中 的技能。當附近目標 可觸電 時會被標記，以被輔助的技能擊中被標記的目標會對其造成 觸電 。
 觸電陷阱
 觸電陷阱
 衰敗 階級: 1
 輔助任何會 擊中 的技能，造成 中毒 並且會 破壞 目標的 護甲 。無法輔助會 消耗 [ArmourBreak|完全 護甲 破壞的技能。
 觸電陷阱
 觸電陷阱
 爆裂瘟疫 階級: 2 (物品等級 16)
 輔助任何會 擊中 的技能，使其造成 中毒 的目標會隨時間經過累積疫源，並在死亡時引起疫源爆發。無法輔助由 召喚物 使用的技能。
 觸電陷阱
 觸電陷阱
 過剩 I 階級: 1
 輔助那些同時只能擁有 有限 數量效果的技能，增加該 上限 ，但會縮短效果持續時間。僅適用於使用「 上限 」一詞的限制。
 觸電陷阱
 觸電陷阱
 過剩 II 階級: 4 (物品等級 45)
 輔助那些同時只能擁有 有限 數量效果的技能，增加該 上限 ，但會縮短效果持續時間。僅適用於使用「 上限 」一詞的限制。
 觸電陷阱
 觸電陷阱
 過剩 III 輔助同時只能擁有 有限 數量效果的技能，將 上限 增加至兩倍，但使用時會 詛咒 你自己。僅適用於使用「 上限 」一詞的限制。無法輔助 持續 技能。
 觸電陷阱
 觸電陷阱
 電刑 階級: 2 (物品等級 16)
 輔助任何會 擊中 的技能，使被輔助技能造成的 閃電 傷害可以施加 觸電 。
 觸電陷阱
 觸電陷阱
 伊歐涅的雷霆 輔助任何會 擊中 的技能，使被輔助技能造成的 閃電 傷害可以施加 觸電 ，但無法施加 感電 。於 觸電 時被擊殺的目標會爆炸，造成等同於一部分生命的 閃電 傷害。
 觸電陷阱
 觸電陷阱
 封鎖 輔助任何會 擊中 的技能，當目標與你的距離越近，技能造成的 釘身 累積更高。
 觸電陷阱
 觸電陷阱
 釘身 階級: 1
 輔助任何會 擊中 目標的技能，使其 物理 傷害可以 釘身 ，但無法再 暈眩 目標。
 觸電陷阱
 觸電陷阱
 釘身 II 輔助任何會 擊中 目標的技能，使其 物理 傷害可以 釘身 ，但無法再 暈眩 目標，同時賦予對於 受禁錮 目標的 暴擊率 。
 觸電陷阱
 觸電陷阱
 釘身 III 輔助任何會 擊中 目標的技能，使其 物理 傷害可以 釘身 ，但無法再 暈眩 目標。被輔助的技能的 釘身 累積會減少，但 釘身 持續時間大幅延長。
 觸電陷阱
 觸電陷阱
 懸賞 階級: 2 (物品等級 16)
 輔助任何會 擊中 目標的技能，使其擊殺的目標也會賦予 藥劑 和 護符 充能。
 觸電陷阱
 觸電陷阱
 懸賞 II 輔助任何會 擊中 目標的技能，使得擊殺的目標也會賦予更多 藥劑 和 護符 充能。
 觸電陷阱
 觸電陷阱
 魔力恩惠 輔助會 擊中 目標的技能，使其擊殺的目標賦予更多的魔力藥劑充能。
 觸電陷阱
 觸電陷阱
 生命恩惠 輔助會 擊中 目標的技能，使其擊殺的目標賦予更多的生命藥劑充能。
 觸電陷阱
 觸電陷阱
 生命吸取 階級: 1
 輔助任何會 擊中 的技能，在 撲殺 目標時恢復生命。
 觸電陷阱
 觸電陷阱
 魂魄吸取 階級: 3 (物品等級 33)
 輔助任何會 擊中 的技能，在 撲殺 目標時恢復魔力。
 觸電陷阱
 觸電陷阱
 亢奮 階級: 1
 輔助由自身使用或 觸發 的傷害性技能。使用被輔助的技能對目標造成 感電 或 觸電 時，會使你在短時間內以 閃電 灌注自身的傷害。
 觸電陷阱
 觸電陷阱
 遞增之毒 階級: 1
 輔助任何會 擊中 的技能，使其能在目標身上施加額外一層[中毒]，但會縮短 中毒 的持續時間。
 觸電陷阱
 觸電陷阱
 閃電曝曬 階級: 4 (物品等級 45)
 輔助任何會 擊中 的技能，使其施加 感電 時造成 曝曬 。
 觸電陷阱
 觸電陷阱
 致命毒藥 I 階級: 2 (物品等級 16)
 輔助任何會 擊中 的技能，使其造成更少傷害，但造成更強力的 中毒 。
 觸電陷阱
 觸電陷阱
 致命毒藥 II 階級: 4 (物品等級 45)
 輔助任何會 擊中 的技能，使其造成更少傷害，但造成更強效的 中毒 。
 觸電陷阱
 觸電陷阱
 極速苦痛 I 階級: 1
 輔助任何造成傷害的技能，使其造成更多持續傷害，但縮短其持續時間。
 觸電陷阱
 觸電陷阱
 極速苦痛 II 階級: 3 (物品等級 33)
 輔助任何造成傷害的技能，使其造成更多持續傷害，但縮短其持續時間。
 觸電陷阱
 觸電陷阱
 迅疾苦痛 階級: 5 (物品等級 55)
 輔助任何造成傷害的技能，使效果持續時間少於一秒的技能造成更多非 異常狀態 的持續傷害。
 觸電陷阱
 觸電陷阱
 緩速強度 階級: 1
 輔助任何技能，使得施加的 緩速 效果更強。
 撲殺 I 階級: 4 (物品等級 45)
 輔助會 擊中 的 攻擊 技能，使其 撲殺 擊中 的 稀有和傳奇 目標。
 觸電陷阱
 觸電陷阱
 撲殺 II 階級: 5 (物品等級 55)
 輔助會 擊中 的 攻擊 技能，使其 撲殺 擊中 的 稀有和傳奇 目標，並增加其 撲殺 目標的門檻。
 觸電陷阱
 觸電陷阱
 遠程射擊 I 階級: 2 (物品等級 16)
 輔助 攻擊 ，使其在遠處造成更多傷害。
 觸電陷阱
 觸電陷阱
 遠程射擊 II 階級: 3 (物品等級 33)
 輔助 攻擊 ，使其在遠處造成更多傷害。
 觸電陷阱
 觸電陷阱
 破壞姿態 階級: 3 (物品等級 33)
 輔助 攻擊 ，使其對完全 護甲破壞 的目標造成 目眩 。
 觸電陷阱
 觸電陷阱
 冷卻時間恢復 I 階級: 3 (物品等級 33)
 輔助具冷卻時間的技能，增加其 冷卻時間恢復率 速度。無法輔助由 召喚物 使用的技能。
 觸電陷阱
 觸電陷阱
 冷卻時間恢復 II 階級: 4 (物品等級 45)
 輔助具冷卻時間的技能，增加其 冷卻時間恢復率 速度。無法輔助由 召喚物 使用的技能。
 觸電陷阱
 觸電陷阱
 終止 階級: 2 (物品等級 16)
 輔助由自身使用的 攻擊 。每次使用被輔助的技能會提高其 攻擊 速度，但在短時間內過於頻繁使用，便無法使用該技能。 持續 技能則會改為在使用期間週期性的獲得 攻擊 速度。
 觸電陷阱
 觸電陷阱
 疾病 輔助會 擊中 的技能，使被輔助的技能造成 流血 的基礎機率改為套用至 中毒 的基礎機率，並使 中毒 的基礎機率改為套用至 流血 機率。
 觸電陷阱
 觸電陷阱
 無遠弗屆 輔助會在一定範圍造成傷害的 攻擊 技能。被輔助的技能會大幅增加範圍效果，但對附近目標擁有更少 命中 。
 觸電陷阱
 觸電陷阱
 憐憫 輔助由自身使用或 觸發 、會造成 傷害性擊中 的技能。若你在施加被輔助的技能時有 異常狀態 ，輔助技能便會造成更強的對應 異常狀態 ，同時移除其對你造成的 異常狀態 。
 觸電陷阱
 觸電陷阱
 偷襲 輔助會造成傷害性 擊中 的技能。被輔助的技能對被 致盲 的目標更容易造成 暴擊 ，並會對被 致盲 的目標造成更高的 暴擊 傷害，但本身無法造成 致盲 。
 觸電陷阱
 觸電陷阱
 狂亂反擊 階級: 2 (物品等級 16)
 輔助由自身使用或 觸發 、且會 擊中 的 攻擊 技能，使其在 擊中 時 消耗 受招架 減益效果 ，來賦予你一個 狂怒球 。無法輔助原本就會 消耗 受招架 減益效果 的技能。
 觸電陷阱
 觸電陷阱
 重新佈署 I 階級: 1
 輔助會產生 危險 的技能。被輔助的技能產生的 危險 有機會在觸發後重新佈署一小段時間。
 觸電陷阱
 觸電陷阱
 重新佈署 II 階級: 5 (物品等級 55)
 輔助會產生 危險 的技能。被輔助的技能產生的 危險 有機會在觸發後重新佈署一小段時間。
 觸電陷阱
 觸電陷阱
 延遲反應 階級: 4 (物品等級 45)
 輔助會產生 危險 的技能，使這些 危險 只會在創造後立即觸發，或在持續時間結束時觸發。產生的 危險 持續時間大幅縮短，且會造成更多傷害。
 穿刺 階級: 4 (物品等級 45)
 輔助會 擊中 的 攻擊 ，使其在 擊中 時造成 穿刺 ，但無法抽取 穿刺 。
 觸電陷阱
 觸電陷阱
 混合劑 輔助任何會 擊中 的技能。由這些 擊中 造成的 流血 對 中毒 目標具有更強的效果，且由被輔助的技能對 流血 目標造成的 中毒 具有更強的效果。
 觸電陷阱
 觸電陷阱
 能量抑制 階級: 2 (物品等級 16)
 輔助由你自己使用或 觸發 的任何技能，若你擁有 能量球 ，則會使其造成更多傷害，但會防止其消耗 能量球 。無法輔助需要 能量球 才能使用的技能。
 凍結怨恨 階級: 2 (物品等級 16)
 輔助會 擊中 的技能，使其在對 冰凍 目標造成 致命一擊 時 觸發 寒冰碎片 。無法輔助由 召喚物 或 圖騰 使用的技能。
 觸電陷阱
 觸電陷阱
 托沃的寧靜 輔助會造成 傷害型擊中 的技能，賦予其額外 混沌 傷害，並使 混沌 傷害 貢獻 至 冰凍累積 。
 觸電陷阱
 觸電陷阱
 萊基亞塔的流動 輔助會造成 傷害型擊中 的技能，使其 擊中 將目標 元素抗性 視為顛倒。
 觸電陷阱
 觸電陷阱
 瑞佛的狂暴 輔助 攻擊 技能，賦予其 攻擊 速度，但犧牲傷害；或是賦予傷害，但犧牲 攻擊 速度，根據其使用的 武器套裝 而定。無法輔助由 召喚物 使用的技能。
 阿茲里的不耐 輔助由自身使用、且具有冷卻時間的技能，大幅增加其 冷卻時間恢復率 速度，但使用時會使你失去生命、魔力和能量護盾。無法輔助 主要 、 持續 、或是由 召喚物 使用的技能。
 觸電陷阱
 觸電陷阱
 特卡蒂的憤怒 輔助會 擊中 的技能。你的 盛怒 越高，被輔助的技能施加的 中毒 造成傷害的速度越快。
 觸電陷阱
 觸電陷阱
 艾爾卡莉之慾 輔助任何可以 擊中 目標的技能，目標身上越多 中毒 效果，使其造成的傷害逐漸提高。
 觸電陷阱
 觸電陷阱
 危險抑制 階級: 4 (物品等級 45)
 輔助會創造 危險 的技能，使該 危險 無法在創造之初的3秒內被觸發。
 觸電陷阱
 觸電陷阱
 放大增幅 階級: 2 (物品等級 16)
 輔助任何會 擊中 目標的技能，使其 感電 更加有效。
 觸電陷阱
 觸電陷阱
 活靶 階級: 3 (物品等級 33)
 輔助任何會造成 擊中 的技能。被輔助技能 釘身 的目標在受到 釘身 期間增加承受的 物理 傷害。
 觸電陷阱
 觸電陷阱
 割除 階級: 3 (物品等級 33)
 輔助會造成 擊中 的 攻擊 。被輔助的技能在 擊中 時會額外抽取一層 穿刺 。
 觸電陷阱
 觸電陷阱
 多重陷阱 階級: 4 (物品等級 45)
 輔助 陷阱 技能，使其額外投擲一枚 陷阱 ，但造成的傷害較少。每投擲一枚 陷阱 都會消耗一次冷卻使用次數。
 觸電陷阱
 觸電陷阱
 連鎖反應 階級: 3 (物品等級 33)
 輔助 陷阱 技能，使你在 伏擊 時，依序 觸發 的每個 陷阱 都會使其造成更多傷害。
 冰冷同調 階級: 1
 輔助任何會 擊中 的技能，使其 獲得 冰冷 傷害，但造成更少 火焰 和 閃電 傷害。
 觸電陷阱
 觸電陷阱
 增幅光環 I 階級: 1
 輔助任何有範圍效果的技能，使其範圍擴大。
 觸電陷阱
 觸電陷阱
 增幅光環 II 階級: 3 (物品等級 33)
 輔助任何有範圍效果的技能，使其範圍擴大。
 觸電陷阱
 觸電陷阱
 超暴擊 階級: 3 (物品等級 33)
 輔助任何會 擊中 敵人的技能，使其 暴擊 造成更多傷害，但降低 暴擊 率。
 觸電陷阱
 觸電陷阱
 魔力偷取 階級: 2 (物品等級 16)
 輔助會 擊中 的 攻擊 ，使其 物理 傷害 偷取 魔力。
 觸電陷阱
 觸電陷阱
 歐辛的誓言 輔助會 擊中 敵人的技能，使其 魔力偷取 基於 元素 傷害而不是 物理 傷害。
 觸電陷阱
 觸電陷阱
 混沌同調 階級: 3 (物品等級 33)
 輔助會 擊中 敵人的技能，使其 獲得 混沌 傷害，但消耗更多魔力。
 觸電陷阱
 觸電陷阱
 集中範圍 階級: 1
 輔助任何有範圍效果的技能，使該範圍變得更小，但其造成的任何範圍傷害更高。
 觸電陷阱
 觸電陷阱
 霜咬 I 階級: 1
 輔助由你自身使用或 觸發 的傷害性技能與 戰吼 。使用被輔助技能 冰凍 目標時，會獲得一個短暫以 冰冷 灌注你傷害的 增益 。
 觸電陷阱
 觸電陷阱
 霜咬 II 階級: 3 (物品等級 33)
 輔助由你自身使用或 觸發 的傷害性技能與 戰吼 。使用被輔助技能 冰凍 目標時，會獲得一個短暫以 冰冷 灌注你傷害的 增益 。
 觸電陷阱
 觸電陷阱
 瓦特爾的復仇 輔助由自身使用或 觸發 、且可以 擊中 的 攻擊 和 戰吼 技能。以被輔助的技能 冰凍 一名敵人會短暫的以 冰冷 傷害強化自身和友方，持續一段時間。
 觸電陷阱
 觸電陷阱
 冰凍 階級: 2 (物品等級 16)
 輔助任何會 擊中 的技能，使其能更有效地 冰凍 目標。
 觸電陷阱
 觸電陷阱
 元素專注 階級: 3 (物品等級 33)
 輔助任何會 擊中 目標的技能，使其造成更高的 元素傷害 ，但無法造成 元素異常狀態 。
 觸電陷阱
 觸電陷阱
 燐火 階級: 2 (物品等級 16)
 輔助任何會 擊中 目標的技能，在短暫延遲後將其造成的 點燃 擴散 至附近的目標。
 觸電陷阱
 觸電陷阱
 凋零之觸 階級: 1
 輔助任何會 擊中 的技能，使其有一定機率在 擊中 時為目標施加 凋零 。
 觸電陷阱
 觸電陷阱
 冰霜匯聚 階級: 2 (物品等級 16)
 輔助任何會 擊中 目標的技能，使其在 冰凍 目標周圍創造出數道 冰緩地面 。
 觸電陷阱
 觸電陷阱
 電擊虹吸 輔助任何會 擊中 的技能，使其擊殺 感電 目標時恢復 能量護盾 。
 觸電陷阱
 觸電陷阱
 感電傳導 I 階級: 2 (物品等級 16)
 輔助任何會 擊中 的技能，使你在 感電 一名目標時，有一定機率同時 感電 附近的目標。
 觸電陷阱
 觸電陷阱
 感電傳導II 輔助任何會 擊中 的技能，使你在 感電 一名目標時，有一定機率同時 感電 附近的目標。總是 感電 濕透 的目標。
 觸電陷阱
 觸電陷阱
 深度冰凍 階級: 1
 輔助任何會 擊中 目標的技能，使其造成的 冰凍 持續時間延長。
 觸電陷阱
 觸電陷阱
 精確暴擊 輔助任何會 擊中 目標的技能，使其較常 暴擊 ，但造成更少的 暴擊 傷害。
 觸電陷阱
 觸電陷阱
 霜火 階級: 3 (物品等級 33)
 輔助任何會 擊中 的技能，在 點燃 一名 冰凍 目標時 消耗 所有 冰凍 ，以強化該 點燃 的效果。無法輔助會 消耗 冰凍 或 點燃 的技能。
 觸電陷阱
 觸電陷阱
 烈風暴 階級: 3 (物品等級 33)
 輔助任何會 擊中 目標的技能。受到被輔助的技能 感電 的目標，在承受 點燃 造成的 火焰 傷害時，會承受額外 閃電 傷害。
 觸電陷阱
 觸電陷阱
 刺骨冰霜 I 階級: 3 (物品等級 33)
 輔助任何會 擊中 的技能，使其對 冰凍 的目標造成更多傷害，但消耗其 冰凍 狀態。無法輔助本身就已經會 消耗 冰凍 的技能。
 觸電陷阱
 觸電陷阱
 刺骨冰霜 II 階級: 5 (物品等級 55)
 輔助任何會 擊中 的技能，使其對 冰凍 的目標造成更多傷害但消耗他們的 冰凍 狀態，並改為 冰緩 他們。無法輔助本身就已經會消耗 冰凍 的技能。
 觸電陷阱
 觸電陷阱
 火熱死寂 階級: 2 (物品等級 16)
 輔助會造成 擊中 的任何技能，使其造成 點燃 的目標在死亡時有機率發生爆炸。
 觸電陷阱
 觸電陷阱
 弱點感知 階級: 1
 輔助任何會 擊中 的技能，使其會對滿血的目標施加 暴擊弱點 。
 觸電陷阱
 觸電陷阱
 冰冷曝曬 階級: 4 (物品等級 45)
 輔助任何會 擊中 的技能，使其施加 冰凍 時造成 曝曬 。
 觸電陷阱
 觸電陷阱
 閃電專精 階級: 5 (物品等級 55)
 輔助 閃電 技能，使其獲得一等額外等級。不能輔助沒有等級的技能。
 強力曝曬 階級: 2 (物品等級 16)
 輔助會對目標造成 曝曬 的技能，提高該施加 曝曬 的效果。
 崛起風暴 階級: 2 (物品等級 16)
 輔助會造成傷害的技能，使其在過去8秒內根據使用的每一種不同 元素 類型的技能，提高被輔助的技能所造成的 元素傷害 。不能輔助 召喚物 技能。
 觸電陷阱
 觸電陷阱
 僥倖 階級: 3 (物品等級 33)
 輔助會 觸發 其他技能的技能。由被輔助的技能所 觸發 的技能，在被 觸發 時的消耗和傷害會隨機提高或降低，且在 觸發 時會恢復隨機比例的消耗。
 觸電陷阱
 觸電陷阱
 薩雷許的折磨 輔助會 觸發 其他技能的技能。由被輔助的技能所 觸發 的技能，在被 觸發 時的傷害、效果範圍及 投射物 速度會隨機提高或降低，且在 觸發 時會恢復隨機比例的消耗量。
 觸電陷阱
 觸電陷阱
 骨片 階級: 2 (物品等級 16)
 觸電陷阱
 觸電陷阱
 精神錯亂 階級: 4 (物品等級 45)
 輔助由自身使用、可造成傷害的技能。被輔助的技能會獲得一個等同於其魔力消耗的 能量護盾 消耗，並且造成更多非 異常狀態 的持續傷害。
 觸電陷阱
 觸電陷阱
 瀆神 階級: 1
 輔助由自身的技能。被輔助的技能在使用時會消耗一具 屍體 ，以造成更多 混沌 傷害。
 觸電陷阱
 觸電陷阱
 全境瀆神 階級: 5 (物品等級 55)
 輔助由自身的技能。被輔助的技能在使用時會消耗一具 屍體 ，以造成更多 混沌 傷害。
 觸電陷阱
 觸電陷阱
 激怒 階級: 2 (物品等級 16)
 輔助 擊中 目標時可造成傷害的技能，使被輔助的技能的所有傷害 獲得 來源改為被視為 獲得 額外 冰冷 傷害。
 觸電陷阱
 觸電陷阱
 宣洩 已禁用，什麼都不會做。
 觸電陷阱
 觸電陷阱
 靜電震盪 階級: 3 (物品等級 33)
 輔助會 擊中 的技能。以被輔助的技能 擊中 一名目標並使其 感電 或 觸電 時會 觸發 靜電震盪，使該目標成為 閃電 傷害的來源，向周朝目標持續發射脈衝。
 觸電陷阱
 觸電陷阱
 接地棒 階級: 3 (物品等級 33)
 輔助造成 擊中 的 攻擊 。當你以被輔助的技能 感電 敵人時，會對其施加接地棒 減益效果 。以 連鎖 的 閃電 束 擊中 受到接地棒影響的敵人時會 觸發 閃電爆裂。當敵人不再處於 感電 狀態時，接地棒效果會被移除。
 活體閃電 I 階級: 2 (物品等級 16)
 輔助會 擊中 的技能。當這些技能以 擊中 造成 閃電 傷害時，會 觸發 活體閃電以召喚數道活體閃電，並多次使用 對應 的活體電光技能。目標不會直接與這些閃電交戰，且可以穿過它們。無法輔助由 召喚物 使用的技能。
 觸電陷阱
 觸電陷阱
 活體閃電 II 階級: 4 (物品等級 45)
 輔助會 擊中 的技能。當這些技能以 擊中 造成 閃電 傷害時，會 觸發 活體閃電以召喚數道活體閃電，並多次使用 對應 的活體電光技能。目標不會直接與這些閃電交戰，且可以穿過它們。無法輔助由 召喚物 使用的技能。
 觸電陷阱
 觸電陷阱
 磁化電極 階級: 3 (物品等級 33)
 輔助會 擊中 的技能。當被輔助的技能 擊中 一名位於其他 被感電 或 觸電 目標周圍的目標時，會觸發電極裂隙，將周遭目標不斷吸入， 阻礙 他們並每隔一段時間造成 閃電 傷害。
 觸電陷阱
 觸電陷阱
 艾許的光芒 輔助會造成 傷害型擊中 的技能，賦予其額外 混沌 傷害，並使 混沌 傷害 貢獻 至 感電 。
 觸電陷阱
 觸電陷阱
 瓦拉什塔的祝福 輔助任何可以造成傷害的技能，使其根據過去幾秒內所使用的不同 號令 技能數量造成更多傷害。無法輔助由 召喚物 使用的技能。
 觸電陷阱
 觸電陷阱
 雷鳴湍流 階級: 1
 輔助會 擊中 的技能。以被輔助的技能 感電 或 觸電 一名目標時會 觸發 雷鳴湍流，向周遭 濕透 的目標發射 連鎖 閃電 投射物 。
 觸電陷阱
 觸電陷阱
 易碎鎧甲 階級: 3 (物品等級 33)
 輔助任何會 擊中 的技能。以受輔助技能 冰凍 目標會使其承受的 物理 傷害造成 護甲破壞 。以被輔助技能 完全破壞護甲 同時也會增加其承受來自 擊中 的 冰冷 傷害。
 觸電陷阱
 觸電陷阱
 實用魔法 階級: 3 (物品等級 33)
 輔助會 擊中 的技能。以被輔助的技能 沉重暈眩 目標時會在持續時間造成更多 法術 傷害。
 觸電陷阱
 觸電陷阱
 實用魔法 II 輔助會 擊中 的技能。以被輔助的技能 沉重暈眩 目標時會在持續時間造成更多 法術 傷害。
 觸電陷阱
 觸電陷阱
 元素穿透 輔助任何會 擊中 的技能，使這些 擊中 穿透 目標的 元素 抗性。
 觸電陷阱
 觸電陷阱
 釘身 階級: 2 (物品等級 16)
 輔助任何會 擊中 目標的技能，使其施加的 釘身 持續更久。
 觸電陷阱
 觸電陷阱
 緩行 階級: 3 (物品等級 33)
 輔助由你自身使用的技能，使周遭目標在使用技能時被略為 緩速 。
 觸電陷阱
 觸電陷阱
 觸電延長 階級: 3 (物品等級 33)
 輔助會造成 擊中 的任何技能，使其施加的 觸電 持續時間更長，並對目標施加 電斥 疊層，以提高其受到的 閃電傷害 。
 觸電陷阱
 觸電陷阱
 瑟薇拉的怨恨 輔助任何會 擊中 的技能，使其 消耗 目標身上的 冰凍 狀態以施加 腐化之血 。無法輔助本身已會 消耗 冰凍 的技能。
 觸電陷阱
 觸電陷阱
 禁忌祭者的再現 觸電陷阱
 觸電陷阱
 精心設陷 階級: 4 (物品等級 45)
 輔助 陷阱 技能，使其在敵人靠近時不會被 觸發 ，改為可由 引爆 技能引爆，並造成更多傷害。
 探測機獸 階級: 5 (物品等級 55)
 輔助 陷阱 技能，附加機械腿使 陷阱 能夠衝向敵人。
 烏特雷的儀式 輔助具有冷卻時間的技能，使其使用時獲得 滿溢聖杯 。被輔助的技能在你的生命藥劑效果期間造成更多傷害，並在你的魔力藥劑效果期間獲得更高的魔力消耗 效用 。
 觸電陷阱
 觸電陷阱
 艾許的威能 輔助 擊中 的 閃電 技能，為其賦予額外一個等級，並使其對 閃電 傷害 只擲出最低或最高值 。無法輔助無等級的技能。
 觸電陷阱
 觸電陷阱
 烏特雷的星座 輔助由自身使用、具有冷卻時間的非即時技能，為其額外賦予兩次冷卻用量，並根據你最近使用過的不同冷卻時間技能數量獲得更多傷害。
 觸電陷阱
 觸電陷阱
 沃拉娜的圍攻 輔助 擊中 目標且具有範圍效果的技能，擴大其影響範圍，並使其對 孤立 目標造成更多 擊中 傷害。
 觸電陷阱
 觸電陷阱
 莫里根的洞察 輔助任何會 擊中 的技能，使其造成更多傷害，並在消耗目標身上的 冰凍 時觸發自然交換。無法輔助會 消耗 冰凍 的技能。
 觸電陷阱
 觸電陷阱
 震盪符文 輔助會 擊中 的 攻擊 ，使其在 沉重暈眩 時從目標位置處釋放一道符文震波。震波會消耗 符文保護 ，且不會在你沒有足夠 符文保護 時 觸發 。
 觸電陷阱
 觸電陷阱
 符文灌注 輔助你使用或自行 觸發 的 攻擊 ，使其消耗 符文保護 來使用，但會根據其 符文保護 消耗量造成額外 物理 傷害。不能輔助 引導 技能、 持續 技能或沒有消耗的技能。
 符文提取 輔助任何會造成傷害的技能。以被輔助的技能擊殺目標時，有機率掉落一個 維里西姆灌注 痕跡 。
 觸電陷阱
 觸電陷阱
 淨化烈焰 輔助任何會 擊中 目標的技能，使施加的 點燃 造成更多傷害，但技能會增加 符文保護 消耗。
 觸電陷阱
 觸電陷阱
 奧爾羅斯的傲慢 輔助由你自身使用或 觸發 、且會 擊中 的 攻擊 ，使其消耗 符文保護 來使用，但會根據其 符文保護 消耗量造成額外 物理 和 冰冷 傷害，並使 物理 傷害 貢獻 至 冰凍累積 。不能輔助 引導 技能、 持續 技能或沒有消耗的技能。
 觸電陷阱
 觸電陷阱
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
SkillGemElectrocutionTrap "> 
 Electrocution Trap 
 Attack 
 Trigger , Trap , AoE , Lightning , Hazard 
 Tier: 9 
 Level: (9 — 20) 
 Cost: (25 — 64) Mana 
 Cooldown Time: 5.00 s (2 Times) 
 Requires: Level (31 — 90) , (32 — 86) Dex , (32 — 86) Int 
 Requires: Traps 
 Throw a Trap that discharges a blast of electricity when Triggered , Electrocuting targets caught in the blast. Any Impale on targets Hit is Electrified , causing it to deal extra Lightning damage and also Electrocute when Extracted .
 Throw 
 base deal no damage [1] 
 can perform skill while moving [1] 
 is hazard [1] 
 movement speed +% final while performing action [-70] 
 movement speed acceleration +% per second while performing action [160] 
 movement speed while performing action locked duration % [50] 
 Additional Effects From Quality: 
 +(0 — 20) % Surpassing Chance to Rearm 
 Electrocution Trap 
 Attack Damage: (121 — 235)% of base 
 Converts 100 % of Physical damage to Lightning damage
 Lightning damage from this skill Contributes to
 Electrocution Buildup
 150 % more Electrocution buildup
 Cannot Shock 
 Blast radius is 2.4 metres
 base skill show average damage instead of dps [1] 
 display statset hide usage stats [1] 
 freezing trap number of secondary explosions [5,6] 
 is area damage [1] 
 Additional Effects From Quality: 
 (0 — 50) % more Electrocution buildup
 Skills can be managed in the Skills Panel.
 Show hidden stats 
 Recommended Support Gems /5 
 Tier Gems 
 1 Innervate , Elemental Armament I , Rearm I 
 2 Second Wind I , Elemental Armament II , Living Lightning I 
 3 Cooldown Recovery I , Static Shocks , Grounding Rod 
 4 Second Wind II , Cooldown Recovery II , Living Lightning II 
 5 Elemental Confluence , Rearm II , Skitterbots 
 From /1
 Uncut Skill Gem (Level 9) 
 Level Effect /32 
 Level Requires Level Int Dex Mana ElectrocutionTrapPlayer 
 9 31 32 32 25 121% 
 10 36 37 37 27 128% 
 11 41 41 41 30 136% 
 12 46 46 46 33 144% 
 13 52 51 51 36 153% 
 14 58 57 57 39 162% 
 15 64 62 62 43 172% 
 16 66 64 64 47 183% 
 17 72 70 70 51 195% 
 18 78 75 75 55 207% 
 19 84 80 80 59 221% 
 20 90 86 86 64 235% 
 21 69 251% 
 22 75 268% 
 23 80 286% 
 24 87 305% 
 25 93 325% 
 26 100 347% 
 27 107 370% 
 28 115 394% 
 29 123 421% 
 30 132 449% 
 31 141 479% 
 32 151 510% 
 33 161 544% 
 34 172 581% 
 35 183 619% 
 36 196 661% 
 37 208 705% 
 38 222 752% 
 39 236 802% 
 40 252 855% 
 Acronym
 Hit , Trigger , Physical damage , Lightning damage , Shock , Electrocution 
 Id
 ElectrocutionTrap
 BaseType 
 Electrocution Trap
 Class 
 Skill Gems 
 TargetTypes
 Ground, Enemy, 
 Type
 ThrowsTrap, Hazard, Attack, TriggersOtherSkill, Lightning, Limit, Cooldown
 ItemType
 Metadata/Items/Gems/SkillGemElectrocutionTrap
 ActiveSkillsCode
 electrocution_trap_throw
 Version history /1 
 Version Changes 
 1.0.0 - New Skill: Electrocution Trap .
 Supported By /216 
 Fire Attunement Tier: 1
 Supports any Skill that Hits , causing it to Gain Fire damage but deal less Cold and Lightning damage.
 Electrocution Trap
 Electrocution Trap
 Efficiency I Tier: 1
 Supports any Skill with a cost, making it cost less to use. Cannot Support Skills which reserve Spirit .
 Efficiency II Tier: 4 (Item Level 45)
 Supports any Skill with a cost, making it cost less to use. Cannot Support Skills which reserve Spirit .
 Knockback Tier: 3 (Item Level 33)
 Supports any Skill that Hits , causing it to Knock Back targets.
 Electrocution Trap
 Electrocution Trap
 Life Leech I Tier: 2 (Item Level 16)
 Supports Attacks that Hit , causing their Physical damage to Leech Life.
 Electrocution Trap
 Electrocution Trap
 Life Leech II Tier: 3 (Item Level 33)
 Supports Attacks that Hit , causing their Physical damage to Leech Life.
 Electrocution Trap
 Electrocution Trap
 Life Leech III Tier: 5 (Item Level 55)
 Supports Attacks that Hit , causing their Physical damage to Leech Life and preventing Leech gained this way from being removed at full Life.
 Electrocution Trap
 Electrocution Trap
 Fire Penetration II Supports any Skill that Hits , making those Hits ignore the target's Fire resistance.
 Electrocution Trap
 Electrocution Trap
 Bleed I Supports any Skill that Hits , giving it a chance to inflict Bleeding .
 Electrocution Trap
 Electrocution Trap
 Bleed II Supports any Skill that Hits , giving it a chance to inflict Bleeding .
 Electrocution Trap
 Electrocution Trap
 Bleed III Supports any Skill that Hits , causing it to inflict Bleeding .
 Electrocution Trap
 Electrocution Trap
 Bleed IV Supports any Skill that Hits , causing it to deal more Melee Physical damage to Bleeding targets, but be unable to inflict Bleeding itself. Supported Skills also inflict Incision on Hit .
 Electrocution Trap
 Electrocution Trap
 Immolate Tier: 3 (Item Level 33)
 Supports Attacks , granting them extra Fire Damage against Ignited enemies but making them unable to Ignite enemies themselves.
 Brutality I Tier: 1
 Supports any Skill that deals damage, boosting its Physical damage at the expense of all other Damage Types .
 Electrocution Trap
 Electrocution Trap
 Brutality II Tier: 2 (Item Level 16)
 Supports any Skill that deals damage, boosting its Physical damage at the expense of all other Damage Types .
 Electrocution Trap
 Electrocution Trap
 Pure Brutality Tier: 5 (Item Level 55)
 Supports any Skill that deals damage, boosting its Physical damage at the expense of all other Damage Types .
 Electrocution Trap
 Electrocution Trap
 Lifetap Tier: 2 (Item Level 16)
 Supports any Skill, turning its Mana cost into a Life cost. Cannot Support Skills which reserve Spirit .
 Atalui's Bloodletting Supports any Skill, turning a portion of its Mana cost into a Life cost. Supported Skills also Gain a portion of their Life cost as extra Physical damage. Cannot Support Skills which reserve Spirit .
 Execute I Tier: 1
 Supports any Skill that Hits , causing it to deal more damage against targets on Low Life .
 Electrocution Trap
 Electrocution Trap
 Execute II Tier: 4 (Item Level 45)
 Supports any Skill that Hits , causing it to deal more damage against targets on Low Life .
 Electrocution Trap
 Electrocution Trap
 Execute III Tier: 5 (Item Level 55)
 Supports any Skill that Hits , causing it to deal more damage against targets on Low Life , as well as dealing more damage while you are on Low Life .
 Electrocution Trap
 Electrocution Trap
 Ignite I Tier: 1
 Supports any Skill that Hits , making it more likely to Ignite and causing inflicted Ignites to deal their damage more quickly.
 Electrocution Trap
 Electrocution Trap
 Ignite II Tier: 3 (Item Level 33)
 Supports any Skill that Hits , making it more likely to Ignite and causing inflicted Ignites to deal their damage more quickly.
 Electrocution Trap
 Electrocution Trap
 Ignite III Tier: 5 (Item Level 55)
 Supports any Skill that Hits , making it more likely to Ignite and causing inflicted Ignites to deal their damage more quickly.
 Electrocution Trap
 Electrocution Trap
 Searing Flame I Tier: 2 (Item Level 16)
 Supports any Skill that Hits , causing inflicted Ignites to deal more damage but its Hits to deal less damage.
 Electrocution Trap
 Electrocution Trap
 Searing Flame II Tier: 3 (Item Level 33)
 Supports any Skill that Hits , causing inflicted Ignites to deal more damage but its Hits to deal less damage.
 Electrocution Trap
 Electrocution Trap
 Searing Flame III Tier: 4 (Item Level 45)
 Supports any Skill that Hits , causing inflicted Ignites to deal more damage but its Hits to deal less damage.
 Electrocution Trap
 Electrocution Trap
 Eternal Flame I Tier: 1
 Supports any Skill that Hits , causing its Ignites to last longer.
 Electrocution Trap
 Electrocution Trap
 Eternal Flame II Tier: 3 (Item Level 33)
 Supports any Skill that Hits , causing its Ignites to last longer.
 Electrocution Trap
 Electrocution Trap
 Inferno Tier: 4 (Item Level 45)
 Supports any Skill that Hits , causing it to refresh Ignites on Critical Hit .
 Electrocution Trap
 Electrocution Trap
 Exploit Weakness Tier: 2 (Item Level 16)
 Supports any Skill that Hits , causing it to deal more damage against targets with Broken Armour but preventing it from Breaking Armour itself. Cannot Support Skills that Consume Broken Armour .
 Electrocution Trap
 Electrocution Trap
 Combustion Tier: 3 (Item Level 33)
 Supports Attacks Skills. Killing an enemy Ignited by Supported Skills imbues your Attacks with Fire damage for a short time.
 Stun I Tier: 2 (Item Level 16)
 Supports any Skill that Hits , causing it to build up Stun more quickly.
 Electrocution Trap
 Electrocution Trap
 Stun II Tier: 4 (Item Level 45)
 Supports any Skill that Hits , causing it to build up Stun more quickly.
 Electrocution Trap
 Electrocution Trap
 Relentless Stun Tier: 5 (Item Level 55)
 Supports any Skill that Hits , causing it to build up Stun significantly more quickly, at the cost of damage.
 Electrocution Trap
 Electrocution Trap
 Break Endurance Tier: 2 (Item Level 16)
 Supports Skills that Hit , causing the Skill to have a chance based on the target's Power to grant an Endurance Charge when Fully Breaking target Armour .
 Electrocution Trap
 Electrocution Trap
 Armour Demolisher I Tier: 1
 Supports any Skill that Hits , causing Armour Break it inflicts to be stronger.
 Electrocution Trap
 Electrocution Trap
 Armour Demolisher II Tier: 3 (Item Level 33)
 Supports any Skill that Hits , causing Armour Break it inflicts to be stronger.
 Electrocution Trap
 Electrocution Trap
 Rageforged I Tier: 4 (Item Level 45)
 Supports any damaging Skill that you use or Trigger yourself, causing it to spend Rage to deal more damage. If you don't have enough Rage to spend, the damage bonus will not apply.
 Electrocution Trap
 Electrocution Trap
 Rageforged II Tier: 5 (Item Level 55)
 Supports any damaging Skill that you use or Trigger yourself, causing it to spend Rage to deal more damage, with a chance to skip spending Rage while still benefitting as though it had. If you don't have enough Rage to spend, the damage bonus will not apply.
 Electrocution Trap
 Electrocution Trap
 Armour Explosion Tier: 1
 Supports Attacks and Warcries that Hit , causing them to Trigger a Fiery Explosion when they Fully Break an enemy's Armour .
 Electrocution Trap
 Electrocution Trap
 Armour Implosion Tier: 3 (Item Level 33)
 Supports Attacks and Warcries that Hit , causing them to Trigger an Implosion when they Hit an enemy with Fully Broken Armour but preventing it from Breaking Armour itself. Cannot Support Skills that Consume Broken Armour .
 Electrocution Trap
 Electrocution Trap
 Fire Exposure Tier: 4 (Item Level 45)
 Supports any Skill that Hits , causing it to inflict Exposure when it inflicts Ignite 
 Electrocution Trap
 Electrocution Trap
 Deep Cuts I Tier: 3 (Item Level 33)
 Supports any Skill that Hits , causing it to deal less damage but inflict more potent Bleeding .
 Electrocution Trap
 Electrocution Trap
 Deep Cuts II Tier: 5 (Item Level 55)
 Supports any Skill that Hits , causing it to deal less damage but inflict more potent Bleeding .
 Electrocution Trap
 Electrocution Trap
 Compound Fracture Tier: 3 (Item Level 33)
 Supports Skills that Hit . Supported Skills Aggravate Bleeding on Hitting Heavily Stunned targets.
 Electrocution Trap
 Electrocution Trap
 Armour Break II Supports Skills that Hit , causing those Hits to Break Armour based on a portion of Physical damage dealt. On Fully Breaking Armour with Supported Skills, you have a chance to gain an Endurance Charge .
 Electrocution Trap
 Electrocution Trap
 Armour Break III Supports Skills that Hit , causing those Hits to Break Armour based on a portion of Physical damage dealt. On Fully Breaking Armour with Supported Skills, you have a chance to gain an Endurance Charge .
 Electrocution Trap
 Electrocution Trap
 Elemental Armament I Tier: 1
 Supports Attacks that Hit , causing them to deal more Elemental damage.
 Electrocution Trap
 Electrocution Trap
 Elemental Armament II Tier: 2 (Item Level 16)
 Supports Attacks that Hit , causing them to deal more Elemental damage.
 Electrocution Trap
 Electrocution Trap
 Elemental Confluence Tier: 5 (Item Level 55)
 Supports Attacks that Hit , causing them to deal more Elemental damage and to deal more damage for each Elemental Ailment on targets they Hit . Supported Skills cannot themselves inflict Elemental Ailments .
 Electrocution Trap
 Electrocution Trap
 Heft Tier: 5 (Item Level 55)
 Supports Skills which deal damage, increasing the maximum Physical damage of their Hits .
 Electrocution Trap
 Electrocution Trap
 Rusted Spikes Supports Skills which deal damage with Hits . When Supported Skills Pin a target, they also Aggravate Bleeding on that target.
 Electrocution Trap
 Electrocution Trap
 Defy II Tier: 5 (Item Level 55)
 Supports Attacks you use yourself that Hit . Hit damage from Supported Skills is Lucky if you are Surrounded .
 Electrocution Trap
 Electrocution Trap
 Incision Supports Attacks that Hit . Supported Skills inflict Incision on Hit , which causes targets to be increasingly more likely to be inflicted with Bleeding . All Incision is removed from a target on inflicting it with Bleeding .
 Electrocution Trap
 Electrocution Trap
 Enduring Impact I Tier: 1
 Supports any Skill that Hits , giving it a chance to grant an Endurance Charge when causing a Heavy Stun . 
 Electrocution Trap
 Electrocution Trap
 Enduring Impact II Tier: 4 (Item Level 45)
 Supports any Skill that Hits , giving it a chance to grant an Endurance Charge when causing a Heavy Stun . 
 Electrocution Trap
 Electrocution Trap
 Xoph's Pyre Supports Skills that Hit , granting extra Chaos damage and causing Chaos damage to Contribute to Ignite .
 Electrocution Trap
 Electrocution Trap
 Uul-Netol's Embrace Supports Skills that Hit , granting extra Chaos damage and causing Chaos damage to Break Armour .
 Electrocution Trap
 Electrocution Trap
 Uhtred's Exodus Supports Skills which have levels, granting them many additional levels as long as no other Support Gems are Supporting the Skill.
 Uhtred's Omen Supports Skills which have levels, granting them many additional levels as long as exactly one other Support Gem is Supporting the Skill.
 Uhtred's Augury Supports Skills which have levels, granting them many additional levels as long as exactly two other Support Gems are Supporting the Skill.
 Amanamu's Tithe Supports any Skill that Hits , granting an Abyssal Monster Modifier when it Culls a target.
 Electrocution Trap
 Electrocution Trap
 Zerphi's Infamy Supports Attacks and Warcries you use yourself. Supported Skills gain a Glory requirement, and build Glory when you spend Life on Skills. Supported Skills deal more damage and have significantly
 increased area of effect.
 Electrocution Trap
 Electrocution Trap
 Overpowering Fury Tier: 3 (Item Level 33)
 Supports damaging Skills and Warcries you use or Trigger yourself. Heavily Stunning a target with Supported Skills infuses your damage with Physical damage for a short time.
 Electrocution Trap
 Electrocution Trap
 Open Wound Tier: 1
 Supports Attacks that Hit , causing targets to take increased Physical damage from all sources while inflicted with Bleeding from those skills.
 Electrocution Trap
 Electrocution Trap
 Open Wound II Tier: 5 (Item Level 55)
 Supports Attacks that Hit , increasing the duration of Bleeding they inflict and making targets take increased Physical damage from all sources for as long as that Bleeding lasts.
 Electrocution Trap
 Electrocution Trap
 Sevira's Devotion Supports Attacks that Hit , triggering Blood Nova from the struck enemy.
 Electrocution Trap
 Electrocution Trap
 Breaking Pin Tier: 1
 Supports any Skill that Hits , causing targets Pinned by Supported Skills to also have their Armour Broken when Hit .
 Electrocution Trap
 Electrocution Trap
 Inner Rage Tier: 5 (Item Level 55)
 Supports Attacks , causing them to grant Rage when Consuming Darkness .
 Rapid Attacks I Tier: 1
 Supports Attacks , causing them to Attack faster.
 Rapid Attacks II Tier: 4 (Item Level 45)
 Supports Attacks , causing them to Attack faster.
 Heightened Accuracy I Tier: 1
 Supports Attacks that Hit , causing them to gain Accuracy .
 Electrocution Trap
 Electrocution Trap
 Heightened Accuracy II Tier: 3 (Item Level 33)
 Supports Attacks that Hit , causing them to gain Accuracy , and never miss against targets on full Life.
 Electrocution Trap
 Electrocution Trap
 Lightning Attunement Tier: 1
 Supports any Skill that Hits , causing it to Gain Lightning damage but deal less Cold and Fire damage.
 Electrocution Trap
 Electrocution Trap
 Surprise Attack Tier: 2 (Item Level 16)
 Supports any Skill that Hits , causing it to Blind on Hit against targets on full life.
 Electrocution Trap
 Electrocution Trap
 Blinding Potency Tier: 5 (Item Level 55)
 Supports any Skill that Hits , causing Blind it inflicts to have increased effect.
 Electrocution Trap
 Electrocution Trap
 Shock Tier: 1
 Supports any Skill that Hits , making it more likely to Shock .
 Electrocution Trap
 Electrocution Trap
 Poison I Supports any Skill that Hits , giving it a chance to Poison targets.
 Electrocution Trap
 Electrocution Trap
 Poison II Supports any Skill that Hits , giving it a chance to Poison targets.
 Electrocution Trap
 Electrocution Trap
 Poison III Supports any Skill that Hits , giving it a chance to Poison targets and causing it to inflict more powerful Poisons against Bleeding targets.
 Electrocution Trap
 Electrocution Trap
 Maim Tier: 2 (Item Level 16)
 Supports Attacks that Hit , causing them to Maim targets.
 Electrocution Trap
 Electrocution Trap
 Lasting Shock Tier: 2 (Item Level 16)
 Supports any Skill that Hits or inflicts Shock , causing its Shocks to be inflicted less often but last longer.
 Electrocution Trap
 Electrocution Trap
 Close Combat I Tier: 3 (Item Level 33)
 Supports Attacks that Hit , causing them to deal more damage to targets based on how close they are to you.
 Electrocution Trap
 Electrocution Trap
 Close Combat II Tier: 5 (Item Level 55)
 Supports Attacks that Hit , causing them to deal more damage to targets based on how close they are to you.
 Electrocution Trap
 Electrocution Trap
 Second Wind I Tier: 2 (Item Level 16)
 Supports non-instant Skills you use yourself which have a Cooldown, giving them extra uses of that Cooldown.
 Electrocution Trap
 Electrocution Trap
 Second Wind II Tier: 4 (Item Level 45)
 Supports non-instant Skills you use yourself which have a Cooldown, giving them extra uses of that Cooldown.
 Electrocution Trap
 Electrocution Trap
 Second Wind III Tier: 5 (Item Level 55)
 Supports non-instant Skills you use yourself which have a Cooldown, giving them extra uses of that Cooldown and causing them to recover your Life when a Skill is used and goes on Cooldown. 
 Electrocution Trap
 Electrocution Trap
 Overamplification Tier: 4 (Item Level 45)
 Supports any Skill that Hits , making its Shocks more effective but reflecting them back to you as well.
 Electrocution Trap
 Electrocution Trap
 Neural Overload Tier: 3 (Item Level 33)
 Supports any Skill that Hits . Nearby targets are marked when they are Primed for Electrocution , and hitting a marked target with a Supported Skill will Electrocute them.
 Electrocution Trap
 Electrocution Trap
 Corrosion Tier: 1
 Supports any Skill that Hits , causing Poison it applies to also Break target Armour . Cannot Support Skills that Consume Fully Broken Armour .
 Electrocution Trap
 Electrocution Trap
 Bursting Plague Tier: 2 (Item Level 16)
 Supports any Skill that Hits , causing enemies it Poisons to gain Plague over time and explode in a Plague Burst on death. Cannot Support Skills used by Minions .
 Electrocution Trap
 Electrocution Trap
 Overabundance I Tier: 1
 Supports Skills which have a Limit , increasing that Limit at the cost of their duration..
 Electrocution Trap
 Electrocution Trap
 Overabundance II Tier: 4 (Item Level 45)
 Supports Skills which have a Limit , increasing that Limit at the cost of their duration..
 Electrocution Tra
```
