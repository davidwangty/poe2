# 震盪陷阱 / Concussive Trap

> 來源 https://poe2db.tw/tw/Concussive_Trap · 擷取 2026-12-15T05:00:33.704Z

**說明:** 投擲一個觸發時會釋放一道強力的衝擊波的陷阱，造成顯著的重擊眩暈累積。被擊中的冰凍目標其冰霜外殼會碎裂並引爆；被點燃的目標會釋放一道將點燃擴散為點燃地面的扇形餘燼；並使範圍內的毒霧擴張。

**Description:** Throw a Trap that emits a forceful blast wave when Triggered, causing significant Heavy Stun buildup. Frozen targets Hit have their icy coating shattered into an explosion, Ignited targets release a cone of embers that Spread the Ignite as Ignited Ground, and any gas clouds in the area are expanded.

## 繁中內容

```text
SkillGemConcussiveTrap "> 
 震盪陷阱 
 攻擊 
 觸發 , 陷阱 , 範圍效果 , 持續時間 , 遣散 , 危險 , 疾風 
 階級: 3 
 等級: (3 — 20) 
 消耗: (11 — 57) 魔力 
 冷卻時間: 6.00 秒 (3 Times) 
 需求: 等級 (6 — 90) , (9 — 86) 敏捷 , (9 — 86) 智慧 
 需求: 陷阱 
 投擲一個 觸發 時會釋放一道強力的衝擊波的 陷阱 ，造成顯著的 重擊眩暈 累積。被 擊中 的 冰凍 目標其冰霜外殼會碎裂並引爆；被 點燃 的目標會釋放一道將 點燃 擴散 為 點燃地面 的扇形餘燼；並使範圍內的毒霧擴張。
 投擲 
 base deal no damage [1] 
 base skill show average damage instead of dps [1] 
 can perform skill while moving [1] 
 is hazard [1] 
 movement speed +% final while performing action [-70] 
 movement speed acceleration +% per second while performing action [160] 
 movement speed while performing action locked duration % [50] 
 來自品質的額外效果： 
 +(0 — 1) 冷卻使用次數 
 震波 
 攻擊傷害: 基礎的 (85 — 254)% 
 500 %更多 暈眩 累積
 擊退 敵人
 震波範圍為 3.2 公尺
 擊中 時 消耗 冰凍 以觸發一陣冰霜爆炸
 擊中 時 消耗 點燃 以觸發一陣餘燼爆破
 範圍內的毒霧獲得 50 %更多範圍效果
 base knockback speed +% [300] 
 base skill show average damage instead of dps [1] 
 concussive trap gas cloud ms to total expansion [1000] 
 display statset hide usage stats [1] 
 generic knockback +% final at max distance [-90] 
 generic knockback +% final at min distance [0] 
 generic knockback distance limit [25] 
 is area damage [1] 
 never freeze [1] 
 never ignite [1] 
 來自品質的額外效果： 
 增加 (0 — 20) %範圍效果
 寒冰爆破 
 攻擊傷害: (303 — 1217)% 
 將 100 %的 物理 傷害 轉換 為 冰冷 傷害
 爆炸範圍為 2 公尺
 base knockback speed +% [300] 
 base skill show average damage instead of dps [1] 
 display statset hide usage stats [1] 
 is area damage [1] 
 never freeze [1] 
 never ignite [1] 
 skill specific stat description mode [1] 
 來自品質的額外效果： 
 增加 (0 — 20) %範圍效果
 餘燼 
 攻擊傷害: (97 — 290)% 
 將 100 %的 物理 傷害 轉換 為 火焰 傷害
 點燃地面 範圍為 1.5 公尺
 點燃地面 持續時間為 4 秒
 base knockback speed +% [300] 
 base skill show average damage instead of dps [1] 
 display statset hide usage stats [1] 
 is area damage [1] 
 never freeze [1] 
 skill specific stat description mode [1] 
 來自品質的額外效果： 
 增加 (0 — 20) %範圍效果
 可以在技能面板管理技能。
 Concussive Trap
 Show hidden stats 
 Recommended Support Gems /5 
 階級 寶石 
 1 增幅光環 I , 衝擊震波 , 重新佈署 I 
 2 恢復 I , 暈眩 I , 灼炎扇舞 I 
 3 增幅光環 II , 冷卻時間恢復 I , 連鎖反應 
 4 冷卻時間恢復 II , 灼炎扇舞II , 多重陷阱 
 5 純粹殘暴 , 重新佈署 II , 探測機獸 
 來自 /1
 未切割的技能寶石（等級 3） 
 Level Effect /38 
 等級 Requires 等級 智慧 敏捷 魔力 震波 寒冰爆破 餘燼 
 3 6 9 9 11 85% 303% 97% 
 4 10 13 13 12 93% 332% 106% 
 5 14 17 17 14 100% 362% 115% 
 6 18 20 20 16 108% 393% 124% 
 7 22 24 24 18 116% 426% 133% 
 8 26 28 28 20 124% 459% 142% 
 9 31 32 32 22 131% 491% 150% 
 10 36 37 37 24 138% 526% 158% 
 11 41 41 41 26 146% 566% 167% 
 12 46 46 46 29 155% 610% 177% 
 13 52 51 51 32 164% 659% 188% 
 14 58 57 57 35 174% 714% 199% 
 15 64 62 62 38 185% 775% 212% 
 16 66 64 64 41 197% 844% 225% 
 17 72 70 70 45 209% 921% 239% 
 18 78 75 75 49 223% 1008% 255% 
 19 84 80 80 53 238% 1106% 272% 
 20 90 86 86 57 254% 1217% 290% 
 21 61 270% 1339% 309% 
 22 66 288% 1473% 330% 
 23 71 308% 1620% 352% 
 24 77 328% 1782% 375% 
 25 82 350% 1960% 400% 
 26 89 373% 2156% 427% 
 27 95 398% 2372% 455% 
 28 102 425% 2609% 485% 
 29 109 453% 2870% 518% 
 30 117 483% 3157% 552% 
 31 125 515% 3473% 589% 
 32 134 550% 3820% 628% 
 33 143 586% 4202% 670% 
 34 152 625% 4622% 715% 
 35 163 667% 5084% 762% 
 36 173 712% 5593% 813% 
 37 185 759% 6152% 867% 
 38 197 809% 6768% 925% 
 39 209 863% 7444% 987% 
 40 223 921% 8189% 1052% 
 關鍵字
 Hit , Stun , 觸發 , Physical damage , Fire damage , Cold damage , 點燃 , Freeze , 感電 , 消耗 , 沉重暈眩 
 Id
 ConcussiveTrap
 BaseType 
 震盪陷阱
 Class 
 技能寶石 
 TargetTypes
 地面, 敵人, 
 Type
 ThrowsTrap, Hazard, 攻擊, 持續時間, TriggersOtherSkill, Limit, 冷卻
 ItemType
 Metadata/Items/Gems/SkillGemConcussiveTrap
 ActiveSkillsCode
 concussive_trap_throw
 Version history /1 
 版本 Changes 
 1.0.0 - 全新技能： 震盪陷阱 ：
 Supported By /220 
 火焰同調 階級: 1
 輔助任何會 擊中 的技能，使其 獲得 火焰 傷害，但造成更少 冰冷 和 閃電 傷害。
 震盪陷阱
 震盪陷阱
 效率 I 階級: 1
 輔助任何擁有消耗的技能，使其使用所需的消耗減少。無法輔助保留 精魂 的技能。
 效率 II 階級: 4 (物品等級 45)
 輔助任何技能，使其使用消耗減少。無法輔助保留 精魂 的技能。
 擊退 階級: 3 (物品等級 33)
 輔助任何會 擊中 的技能，使其 擊退 目標。
 震盪陷阱
 震盪陷阱
 生命偷取 I 階級: 2 (物品等級 16)
 輔助會 擊中 的 攻擊 ，使其 物理 傷害 偷取 生命。
 震盪陷阱
 震盪陷阱
 生命偷取 II 階級: 3 (物品等級 33)
 輔助會 擊中 的 攻擊 ，使其 物理 傷害 偷取 生命。
 震盪陷阱
 震盪陷阱
 生命偷取 III 階級: 5 (物品等級 55)
 輔助 攻擊 技能，使其 物理 傷害可以 偷取 生命，且此方法獲得的 偷取 不會在滿血時被移除。
 震盪陷阱
 震盪陷阱
 火焰穿透 II 輔助任何會 擊中 敵人的技能，使 擊中 無視敵人的 火焰 抗性。
 震盪陷阱
 震盪陷阱
 流血 I 輔助任何會 擊中 目標的技能，有一定機率造成 流血 。
 震盪陷阱
 震盪陷阱
 流血 II 輔助任何會 擊中 目標的技能，有一定機率造成 流血 。
 震盪陷阱
 震盪陷阱
 流血 III 輔助任何會 擊中 目標的技能，使其造成 流血 。
 震盪陷阱
 震盪陷阱
 流血 IV 輔助任何會 擊中 的技能，使其對 流血 目標造成更多 近戰 物理 傷害，但自身無法造成 流血 。被輔助的技能也會在 擊中 時造成 切割 。
 震盪陷阱
 震盪陷阱
 犧牲 階級: 3 (物品等級 33)
 輔助 攻擊 ，使它們對處於 點燃 狀態的敵人造成額外 火焰 傷害，但使它們自身無法 點燃 敵人。
 野性殘暴 I 階級: 1
 輔助任何造成傷害的技能，犧牲所有其他 傷害類型 提高其 物理 傷害。
 震盪陷阱
 震盪陷阱
 野性殘暴 II 階級: 2 (物品等級 16)
 輔助任何造成傷害的技能，犧牲所有其他 傷害類型 提高其 物理 傷害。
 震盪陷阱
 震盪陷阱
 純粹殘暴 階級: 5 (物品等級 55)
 輔助任何造成傷害的技能，犧牲所有其他 傷害類型 來提升其 物理 傷害。
 震盪陷阱
 震盪陷阱
 活栓 階級: 2 (物品等級 16)
 輔助任何技能，使其的魔力消耗轉換為消耗生命。無法輔助保留 精魂 的技能。
 阿特路伊的出血 輔助任何技能，使其一部分的魔力消耗轉換為消耗生命。被輔助的技能會 獲得 相當於部分生命消耗的額外 物理 傷害。無法輔助保留 精魂 的技能。
 處刑 I 階級: 1
 輔助任何會 擊中 的技能，使其對 貧血 目標造成更多傷害。
 震盪陷阱
 震盪陷阱
 處刑 II 階級: 4 (物品等級 45)
 輔助任何會 擊中 目標的技能，使其對 貧血 目標造成更多傷害。
 震盪陷阱
 震盪陷阱
 處刑 III 階級: 5 (物品等級 55)
 輔助任何會 擊中 目標的技能，使其對 貧血 目標造成更多傷害，且當你在 貧血狀態 時，會造成更多傷害。
 震盪陷阱
 震盪陷阱
 縮短持續時間 I 階級: 1
 輔助任何具持續時間的技能，縮短其持續時間。
 縮短持續時間 II 階級: 3 (物品等級 33)
 輔助任何具持續時間的技能，縮短其持續時間。
 延長持續時間 I 階級: 1
 輔助任何具持續時間的技能，延長其持續時間。
 延長持續時間 II 階級: 3 (物品等級 33)
 輔助任何具持續時間的技能，延長其持續時間。
 衝擊震波 階級: 1
 輔助會 擊中 的 近戰 打擊 和 疾風 攻擊 ，使其對一名目標造成 重度暈眩 時，創造出一道傷害性的 餘震 。
 震盪陷阱
 震盪陷阱
 點燃 I 階級: 1
 輔助任何會 擊中 目標的技能，使其更容易施加 點燃 並使施加於其的 點燃 造成傷害的速度更加快速。
 震盪陷阱
 震盪陷阱
 點燃 II 階級: 3 (物品等級 33)
 輔助任何會 擊中 目標的技能，使其更容易施加 點燃 並使施加於其的 點燃 造成傷害的速度更加快速。
 震盪陷阱
 震盪陷阱
 點燃 III 階級: 5 (物品等級 55)
 輔助任何會 擊中 目標的技能，使其更容易 點燃 並使造成的 點燃 更快造成傷害。
 震盪陷阱
 震盪陷阱
 燒灼烈焰 I 階級: 2 (物品等級 16)
 輔助任何會 擊中 目標的技能，使 點燃 造成更高的傷害，但降低 擊中 造成的傷害。
 震盪陷阱
 震盪陷阱
 燒灼烈焰 II 階級: 3 (物品等級 33)
 輔助任何會 擊中 目標的技能，使 點燃 造成更高的傷害，但降低 擊中 造成的傷害。
 震盪陷阱
 震盪陷阱
 燒灼烈焰 III 階級: 4 (物品等級 45)
 輔助任何會 擊中 目標的技能，使其造成更多的 點燃 傷害，但更少 擊中 傷害。
 震盪陷阱
 震盪陷阱
 永恆烈焰 I 階級: 1
 輔助任何會 擊中 的技能，使其造成的 點燃 持續時間更長。
 震盪陷阱
 震盪陷阱
 永恆烈焰 II 階級: 3 (物品等級 33)
 輔助任何會 擊中 目標的技能，使其受到的 點燃 持續時間延長。
 震盪陷阱
 震盪陷阱
 煉獄 階級: 4 (物品等級 45)
 輔助任何會 擊中 目標的技能，使其造成 暴擊 時刷新 點燃 效果。
 震盪陷阱
 震盪陷阱
 攻其之弱 階級: 2 (物品等級 16)
 輔助任何會 擊中 的技能，使其對 護甲 遭破壞的目標造成更多傷害，但其本身無法 破壞護甲 。無法輔助會 消耗 護甲破壞 的技能。
 震盪陷阱
 震盪陷阱
 燃燒 階級: 3 (物品等級 33)
 輔助 攻擊 技能。擊殺被受輔助技能 點燃 的敵人時，會在短時間內為你的 攻擊 灌注 火焰 傷害。
 暈眩 I 階級: 2 (物品等級 16)
 輔助任何會 擊中 目標的技能，使其 暈眩 累積更快。
 震盪陷阱
 震盪陷阱
 暈眩 II 階級: 4 (物品等級 45)
 輔助任何會 擊中 目標的技能，使其 暈眩 累積更快。
 震盪陷阱
 震盪陷阱
 無情暈眩 階級: 5 (物品等級 55)
 輔助任何會 擊中 目標的技能，使其 暈眩 累積大幅加快但減少傷害。
 震盪陷阱
 震盪陷阱
 打破忍耐 階級: 2 (物品等級 16)
 輔助任何會 擊中 的技能，使其會根據目標的 強度 在 完全破壞 目標的 護甲 時有機率獲得一顆 耐力球 。
 震盪陷阱
 震盪陷阱
 護甲破壞者 I 階級: 1
 輔助任何技能，加強其 護甲破壞 效果。
 震盪陷阱
 震盪陷阱
 護甲破壞者 II 階級: 3 (物品等級 33)
 輔助任何技能，加強其 護甲破壞 效果。
 震盪陷阱
 震盪陷阱
 盛怒鍛造 I 階級: 4 (物品等級 45)
 輔助任何由自身使用或 觸發 的傷害技能，使其消耗 盛怒 來造成更多傷害。如果你的 盛怒 不足，則無法獲得傷害加成。
 震盪陷阱
 震盪陷阱
 盛怒鍛造 II 階級: 5 (物品等級 55)
 輔助任何由自身使用或 觸發 的傷害技能，使其消耗 盛怒 來造成更多傷害。有一定機率在不消耗 盛怒 下，仍視為已消耗而獲得效益。如果你的 盛怒 不足以消耗，則無法獲得傷害加成。
 震盪陷阱
 震盪陷阱
 護甲爆破 階級: 1
 輔助會 擊中 的 攻擊 和 戰吼 ，使其 完全破壞 目標的 護甲 時觸發 火焰 爆炸。
 震盪陷阱
 震盪陷阱
 護甲內爆 階級: 3 (物品等級 33)
 輔助會造成 擊中 的 攻擊 和 戰吼 。當被輔助的技能 擊中 受到 完全破甲 的敵人時會 觸發 內爆，但會使其本身無法造成 護甲破壞 。無法輔助會 消耗 破甲 的技能。
 震盪陷阱
 震盪陷阱
 火焰曝曬 階級: 4 (物品等級 45)
 輔助任何會 擊中 的技能，使其施加 點燃 時造成 曝曬 。
 震盪陷阱
 震盪陷阱
 深度切割 I 階級: 3 (物品等級 33)
 輔助任何會 擊中 的技能，使其造成更少傷害，但造成更強力的 流血 。
 震盪陷阱
 震盪陷阱
 深度切割 II 階級: 5 (物品等級 55)
 輔助任何會 擊中 目標的技能，使其造成更少傷害，但造成更強效的 流血 。
 震盪陷阱
 震盪陷阱
 破裂累積 階級: 3 (物品等級 33)
 輔助會 擊中 的技能。被輔助的技能 擊中 沉重暈眩 的目標時，會 加劇 其身上的 流血 。
 震盪陷阱
 震盪陷阱
 護甲破壞 II 輔助會 擊中 目標的技能，使 擊中 根據造成 物理傷害 的一部分造成 護甲破壞 。以被輔助的技能 完全破甲 時，你有機率會獲得一顆 耐力球 。
 震盪陷阱
 震盪陷阱
 護甲破壞 III 輔助會 擊中 目標的技能，使 擊中 根據造成 物理傷害 的一部分造成 護甲破壞 。以被輔助的技能 完全破甲 時，你有機率獲得一顆 耐力球 。
 震盪陷阱
 震盪陷阱
 元素武裝 I 階級: 1
 輔助會 擊中 的 攻擊 技能，使其造成更多 元素 傷害。
 震盪陷阱
 震盪陷阱
 元素武裝 II 階級: 2 (物品等級 16)
 輔助 攻擊 ，使其造成更多 元素 傷害。
 震盪陷阱
 震盪陷阱
 元素匯流 階級: 5 (物品等級 55)
 輔助會 擊中 的 攻擊 技能，使其根據 擊中 目標身上的 元素異常狀態 數量造成更多傷害。但被輔助的技能本身無法造成 元素異常狀態 。
 震盪陷阱
 震盪陷阱
 分量 階級: 5 (物品等級 55)
 輔助造成傷害的技能，提高其 擊中 的最大 物理 傷害。
 震盪陷阱
 震盪陷阱
 銹蝕尖刺 輔助 擊中 時會造成傷害的技能。當被輔助的技能 釘身 一名目標時，也會 加劇 該目標的 流血 。
 震盪陷阱
 震盪陷阱
 持續地面 I 階級: 2 (物品等級 16)
 輔助會生成地面的技能，使生成的地面持續時間大幅延長。
 震盪陷阱
 震盪陷阱
 持續地面 II 階級: 5 (物品等級 55)
 輔助會生成地面的技能，使生成的地面持續時間大幅延長，且只會在其持續時間結束後消失。
 震盪陷阱
 震盪陷阱
 持續地面 III 輔助會生成地面的技能，使生成的地面持續時間大幅延長，同時降低受其影響目標的 冷卻時間恢復率 。被輔助的技能生成的地面只有在其持續時間結束後才會消失。
 震盪陷阱
 震盪陷阱
 違抗 II 階級: 5 (物品等級 55)
 輔助由自身使用的 攻擊 技能。 若你 被包圍 ，被輔助的技能的 擊中 傷害很 幸運 。
 震盪陷阱
 震盪陷阱
 切割 輔助會 擊中 的 攻擊 技能。被輔助的技能 擊中 時也會造成 切割 ，使目標更容易受到 流血 效果。造成 流血 時便會移除目標的所有 切割 效果。
 震盪陷阱
 震盪陷阱
 堅忍衝擊 I 階級: 1
 輔助任何會 擊中 的技能，使其有機會在造成 沉重暈眩 時獲得一個 耐力球 。 
 震盪陷阱
 震盪陷阱
 堅忍衝擊 II 階級: 4 (物品等級 45)
 輔助任何會 擊中 的技能，使其有機會在造成 沉重暈眩 時獲得一個 耐力球 。 
 震盪陷阱
 震盪陷阱
 索伏的燃焰 輔助會造成 傷害型擊中 的技能，賦予其額外 混沌 傷害，並使 混沌 傷害 貢獻 至 點燃 。
 震盪陷阱
 震盪陷阱
 烏爾尼多的擁抱 輔助會造成 傷害型擊中 的技能，賦予其額外 混沌 傷害，並使 混沌 傷害可以 護甲破壞 。
 震盪陷阱
 震盪陷阱
 烏特雷的出走 輔助擁有等級的技能，若被輔助的技能沒有搭配其他輔助寶石，則賦予其許多額外等級。
 烏特雷的徵兆 輔助可升級的技能，若被輔助的技能恰好搭配一顆其他輔助寶石，則賦予其額外等級。無法輔助無等級的技能。
 烏特雷的占卜術 輔助可升級的技能，若被輔助的技能恰好搭配兩顆其他輔助寶石，則賦予其額外等級。無法輔助無等級的技能。
 阿姆那姆的稅賦 輔助任何會 擊中 目標的技能，使其的 撲殺 一名目標時賦予你一條深淵怪物詞綴。
 震盪陷阱
 震盪陷阱
 灼炎扇舞 I 階級: 2 (物品等級 16)
 輔助會 擊中 的 疾風 技能。被輔助的技能 擊中 被 點燃 的目標時會在其身後 觸發 一個錐形的火焰爆炸。
 震盪陷阱
 震盪陷阱
 灼炎扇舞II 階級: 4 (物品等級 45)
 輔助會 擊中 的 疾風 技能。被輔助的技能 擊中 點燃 的目標時會在它們身後 觸發 一陣錐形的火焰爆炸，並將原先目標的 點燃 擴散 至被爆炸擊中的其餘目標。
 震盪陷阱
 震盪陷阱
 澤佛伊的惡名 輔助自身使用的 攻擊 和 戰吼 。被輔助的技能獲得 榮耀 消耗需求，且在你消耗生命施放技能時累積 榮耀 。被輔助的技能造成更多傷害，且顯著
的提升範圍效果。
 震盪陷阱
 震盪陷阱
 壓倒性狂怒 階級: 3 (物品等級 33)
 輔助由你自身使用或 觸發 的傷害與 戰吼 技能。使用被輔助的技能對目標造成 沉重暈眩 時，你的傷害會在短時間內附帶 物理 傷害。
 震盪陷阱
 震盪陷阱
 開放性傷口 階級: 1
 輔助會造成 擊中 的 攻擊 技能。使被該技能施加 流血 的目標，在受該 流血 影響期間增加來自所有來源的承受 物理 傷害。
 震盪陷阱
 震盪陷阱
 開放性傷口 II 階級: 5 (物品等級 55)
 輔助會造成 擊中 的 攻擊 技能。延長該技能所施加的 流血 持續時間，且使被該技能施加 流血 的目標，在受該 流血 影響期間增加來自所有來源的承受 物理 傷害。
 震盪陷阱
 震盪陷阱
 瑟薇拉的虔誠 輔助會造成 擊中 的 攻擊 ，從被擊中的敵人身上觸發鮮血新星。
 震盪陷阱
 震盪陷阱
 碎釘破身 階級: 1
 輔助任何會造成 擊中 的技能。當受到被輔助技能 釘身 的目標被 擊中 時，也會 破壞其護甲 。
 震盪陷阱
 震盪陷阱
 壓抑怒火 階級: 5 (物品等級 55)
 輔助 攻擊 ，使其在 消耗 黑暗 時賦予 盛怒 。
 疾速攻擊 I 階級: 1
 輔助 攻擊 ，使 攻擊 加快。
 疾速攻擊 II 階級: 4 (物品等級 45)
 輔助 攻擊 ，使 攻擊 加快。
 強化命中 I 階級: 1
 輔助 攻擊 ，使其增加 命中 值。
 震盪陷阱
 震盪陷阱
 強化命中 II 階級: 3 (物品等級 33)
 輔助會 擊中 的 攻擊 ，使其增加 命中 且必定命中滿血的敵人。
 震盪陷阱
 震盪陷阱
 閃電同調 階級: 1
 輔助任何會 擊中 的技能，使其 獲得 閃電 傷害，但造成更少 冰冷 和 火焰 傷害。
 震盪陷阱
 震盪陷阱
 奇襲 階級: 2 (物品等級 16)
 輔助任何會 擊中 的技能，使其 擊中 時 致盲 滿血的目標。
 震盪陷阱
 震盪陷阱
 致盲強度 階級: 5 (物品等級 55)
 輔助任何會 擊中 敵人的技能，增加其施加的 致盲 效果。
 震盪陷阱
 震盪陷阱
 感電 階級: 1
 輔助任何會 擊中 目標的技能，使其更容易施加 感電 。
 震盪陷阱
 震盪陷阱
 中毒 I 輔助任何會 擊中 的技能，有一定機率使目標 中毒 。
 震盪陷阱
 震盪陷阱
 中毒 II 輔助任何會 擊中 的技能，有一定機率使目標 中毒 。
 震盪陷阱
 震盪陷阱
 中毒 III 輔助任何會 擊中 的技能，有一定機率使目標 中毒 ，並對 流血 的目標造成更強力的 中毒 。
 震盪陷阱
 震盪陷阱
 癱瘓 階級: 2 (物品等級 16)
 輔助會 擊中 的 攻擊 ，使其 癱瘓 目標。
 震盪陷阱
 震盪陷阱
 持續感電 階級: 2 (物品等級 16)
 輔助任何會 擊中 目標或造成 感電 的技能，使其 感電 的頻率較低，但持續時間更長。
 震盪陷阱
 震盪陷阱
 近身戰 I 階級: 3 (物品等級 33)
 輔助會 擊中 的 攻擊 ，使其根據目標與你的距離遠近，對目標造成更多傷害。
 震盪陷阱
 震盪陷阱
 近身戰 II 階級: 5 (物品等級 55)
 輔助會 擊中 的 攻擊 ，使其根據目標與你的距離遠近，對目標造成更多傷害。
 震盪陷阱
 震盪陷阱
 恢復 I 階級: 2 (物品等級 16)
 輔助由你自身使用、非立即、且擁有冷卻時間的技能，給予其在冷卻時間內的使用次數。
 震盪陷阱
 震盪陷阱
 恢復 II 階級: 4 (物品等級 45)
 輔助由你自身使用、非立即、且擁有冷卻時間的技能，給予其在冷卻時間內的使用次數。
 震盪陷阱
 震盪陷阱
 恢復 III 階級: 5 (物品等級 55)
 輔助會由你自己使用、非即時且具有冷卻時間的技能，賦予該冷卻時間額外的使用次數，並使該技能在使用且進入冷卻時恢復你的生命。
 震盪陷阱
 震盪陷阱
 超載增幅 階級: 4 (物品等級 45)
 輔助任何會 擊中 目標的技能，提升其 感電 效果但也會反射給你。
 震盪陷阱
 震盪陷阱
 神經超載 階級: 3 (物品等級 33)
 輔助任何會 擊中 的技能。當附近目標 可觸電 時會被標記，以被輔助的技能擊中被標記的目標會對其造成 觸電 。
 震盪陷阱
 震盪陷阱
 衰敗 階級: 1
 輔助任何會 擊中 的技能，造成 中毒 並且會 破壞 目標的 護甲 。無法輔助會 消耗 [ArmourBreak|完全 護甲 破壞的技能。
 震盪陷阱
 震盪陷阱
 爆裂瘟疫 階級: 2 (物品等級 16)
 輔助任何會 擊中 的技能，使其造成 中毒 的目標會隨時間經過累積疫源，並在死亡時引起疫源爆發。無法輔助由 召喚物 使用的技能。
 震盪陷阱
 震盪陷阱
 過剩 I 階級: 1
 輔助那些同時只能擁有 有限 數量效果的技能，增加該 上限 ，但會縮短效果持續時間。僅適用於使用「 上限 」一詞的限制。
 震盪陷阱
 震盪陷阱
 過剩 II 階級: 4 (物品等級 45)
 輔助那些同時只能擁有 有限 數量效果的技能，增加該 上限 ，但會縮短效果持續時間。僅適用於使用「 上限 」一詞的限制。
 震盪陷阱
 震盪陷阱
 過剩 III 輔助同時只能擁有 有限 數量效果的技能，將 上限 增加至兩倍，但使用時會 詛咒 你自己。僅適用於使用「 上限 」一詞的限制。無法輔助 持續 技能。
 震盪陷阱
 震盪陷阱
 電刑 階級: 2 (物品等級 16)
 輔助任何會 擊中 的技能，使被輔助技能造成的 閃電 傷害可以施加 觸電 。
 震盪陷阱
 震盪陷阱
 伊歐涅的雷霆 輔助任何會 擊中 的技能，使被輔助技能造成的 閃電 傷害可以施加 觸電 ，但無法施加 感電 。於 觸電 時被擊殺的目標會爆炸，造成等同於一部分生命的 閃電 傷害。
 震盪陷阱
 震盪陷阱
 封鎖 輔助任何會 擊中 的技能，當目標與你的距離越近，技能造成的 釘身 累積更高。
 震盪陷阱
 震盪陷阱
 釘身 階級: 1
 輔助任何會 擊中 目標的技能，使其 物理 傷害可以 釘身 ，但無法再 暈眩 目標。
 震盪陷阱
 震盪陷阱
 釘身 II 輔助任何會 擊中 目標的技能，使其 物理 傷害可以 釘身 ，但無法再 暈眩 目標，同時賦予對於 受禁錮 目標的 暴擊率 。
 震盪陷阱
 震盪陷阱
 釘身 III 輔助任何會 擊中 目標的技能，使其 物理 傷害可以 釘身 ，但無法再 暈眩 目標。被輔助的技能的 釘身 累積會減少，但 釘身 持續時間大幅延長。
 震盪陷阱
 震盪陷阱
 懸賞 階級: 2 (物品等級 16)
 輔助任何會 擊中 目標的技能，使其擊殺的目標也會賦予 藥劑 和 護符 充能。
 震盪陷阱
 震盪陷阱
 懸賞 II 輔助任何會 擊中 目標的技能，使得擊殺的目標也會賦予更多 藥劑 和 護符 充能。
 震盪陷阱
 震盪陷阱
 魔力恩惠 輔助會 擊中 目標的技能，使其擊殺的目標賦予更多的魔力藥劑充能。
 震盪陷阱
 震盪陷阱
 生命恩惠 輔助會 擊中 目標的技能，使其擊殺的目標賦予更多的生命藥劑充能。
 震盪陷阱
 震盪陷阱
 生命吸取 階級: 1
 輔助任何會 擊中 的技能，在 撲殺 目標時恢復生命。
 震盪陷阱
 震盪陷阱
 魂魄吸取 階級: 3 (物品等級 33)
 輔助任何會 擊中 的技能，在 撲殺 目標時恢復魔力。
 震盪陷阱
 震盪陷阱
 亢奮 階級: 1
 輔助由自身使用或 觸發 的傷害性技能。使用被輔助的技能對目標造成 感電 或 觸電 時，會使你在短時間內以 閃電 灌注自身的傷害。
 震盪陷阱
 震盪陷阱
 遞增之毒 階級: 1
 輔助任何會 擊中 的技能，使其能在目標身上施加額外一層[中毒]，但會縮短 中毒 的持續時間。
 震盪陷阱
 震盪陷阱
 閃電曝曬 階級: 4 (物品等級 45)
 輔助任何會 擊中 的技能，使其施加 感電 時造成 曝曬 。
 震盪陷阱
 震盪陷阱
 致命毒藥 I 階級: 2 (物品等級 16)
 輔助任何會 擊中 的技能，使其造成更少傷害，但造成更強力的 中毒 。
 震盪陷阱
 震盪陷阱
 致命毒藥 II 階級: 4 (物品等級 45)
 輔助任何會 擊中 的技能，使其造成更少傷害，但造成更強效的 中毒 。
 震盪陷阱
 震盪陷阱
 極速苦痛 I 階級: 1
 輔助任何造成傷害的技能，使其造成更多持續傷害，但縮短其持續時間。
 震盪陷阱
 震盪陷阱
 極速苦痛 II 階級: 3 (物品等級 33)
 輔助任何造成傷害的技能，使其造成更多持續傷害，但縮短其持續時間。
 震盪陷阱
 震盪陷阱
 迅疾苦痛 階級: 5 (物品等級 55)
 輔助任何造成傷害的技能，使效果持續時間少於一秒的技能造成更多非 異常狀態 的持續傷害。
 震盪陷阱
 震盪陷阱
 緩速強度 階級: 1
 輔助任何技能，使得施加的 緩速 效果更強。
 撲殺 I 階級: 4 (物品等級 45)
 輔助會 擊中 的 攻擊 技能，使其 撲殺 擊中 的 稀有和傳奇 目標。
 震盪陷阱
 震盪陷阱
 撲殺 II 階級: 5 (物品等級 55)
 輔助會 擊中 的 攻擊 技能，使其 撲殺 擊中 的 稀有和傳奇 目標，並增加其 撲殺 目標的門檻。
 震盪陷阱
 震盪陷阱
 遠程射擊 I 階級: 2 (物品等級 16)
 輔助 攻擊 ，使其在遠處造成更多傷害。
 震盪陷阱
 震盪陷阱
 遠程射擊 II 階級: 3 (物品等級 33)
 輔助 攻擊 ，使其在遠處造成更多傷害。
 震盪陷阱
 震盪陷阱
 破壞姿態 階級: 3 (物品等級 33)
 輔助 攻擊 ，使其對完全 護甲破壞 的目標造成 目眩 。
 震盪陷阱
 震盪陷阱
 冷卻時間恢復 I 階級: 3 (物品等級 33)
 輔助具冷卻時間的技能，增加其 冷卻時間恢復率 速度。無法輔助由 召喚物 使用的技能。
 震盪陷阱
 震盪陷阱
 冷卻時間恢復 II 階級: 4 (物品等級 45)
 輔助具冷卻時間的技能，增加其 冷卻時間恢復率 速度。無法輔助由 召喚物 使用的技能。
 震盪陷阱
 震盪陷阱
 終止 階級: 2 (物品等級 16)
 輔助由自身使用的 攻擊 。每次使用被輔助的技能會提高其 攻擊 速度，但在短時間內過於頻繁使用，便無法使用該技能。 持續 技能則會改為在使用期間週期性的獲得 攻擊 速度。
 震盪陷阱
 震盪陷阱
 疾病 輔助會 擊中 的技能，使被輔助的技能造成 流血 的基礎機率改為套用至 中毒 的基礎機率，並使 中毒 的基礎機率改為套用至 流血 機率。
 震盪陷阱
 震盪陷阱
 無遠弗屆 輔助會在一定範圍造成傷害的 攻擊 技能。被輔助的技能會大幅增加範圍效果，但對附近目標擁有更少 命中 。
 震盪陷阱
 震盪陷阱
 憐憫 輔助由自身使用或 觸發 、會造成 傷害性擊中 的技能。若你在施加被輔助的技能時有 異常狀態 ，輔助技能便會造成更強的對應 異常狀態 ，同時移除其對你造成的 異常狀態 。
 震盪陷阱
 震盪陷阱
 偷襲 輔助會造成傷害性 擊中 的技能。被輔助的技能對被 致盲 的目標更容易造成 暴擊 ，並會對被 致盲 的目標造成更高的 暴擊 傷害，但本身無法造成 致盲 。
 震盪陷阱
 震盪陷阱
 狂亂反擊 階級: 2 (物品等級 16)
 輔助由自身使用或 觸發 、且會 擊中 的 攻擊 技能，使其在 擊中 時 消耗 受招架 減益效果 ，來賦予你一個 狂怒球 。無法輔助原本就會 消耗 受招架 減益效果 的技能。
 震盪陷阱
 震盪陷阱
 重新佈署 I 階級: 1
 輔助會產生 危險 的技能。被輔助的技能產生的 危險 有機會在觸發後重新佈署一小段時間。
 震盪陷阱
 震盪陷阱
 重新佈署 II 階級: 5 (物品等級 55)
 輔助會產生 危險 的技能。被輔助的技能產生的 危險 有機會在觸發後重新佈署一小段時間。
 震盪陷阱
 震盪陷阱
 延遲反應 階級: 4 (物品等級 45)
 輔助會產生 危險 的技能，使這些 危險 只會在創造後立即觸發，或在持續時間結束時觸發。產生的 危險 持續時間大幅縮短，且會造成更多傷害。
 穿刺 階級: 4 (物品等級 45)
 輔助會 擊中 的 攻擊 ，使其在 擊中 時造成 穿刺 ，但無法抽取 穿刺 。
 震盪陷阱
 震盪陷阱
 混合劑 輔助任何會 擊中 的技能。由這些 擊中 造成的 流血 對 中毒 目標具有更強的效果，且由被輔助的技能對 流血 目標造成的 中毒 具有更強的效果。
 震盪陷阱
 震盪陷阱
 能量抑制 階級: 2 (物品等級 16)
 輔助由你自己使用或 觸發 的任何技能，若你擁有 能量球 ，則會使其造成更多傷害，但會防止其消耗 能量球 。無法輔助需要 能量球 才能使用的技能。
 凍結怨恨 階級: 2 (物品等級 16)
 輔助會 擊中 的技能，使其在對 冰凍 目標造成 致命一擊 時 觸發 寒冰碎片 。無法輔助由 召喚物 或 圖騰 使用的技能。
 震盪陷阱
 震盪陷阱
 托沃的寧靜 輔助會造成 傷害型擊中 的技能，賦予其額外 混沌 傷害，並使 混沌 傷害 貢獻 至 冰凍累積 。
 震盪陷阱
 震盪陷阱
 萊基亞塔的流動 輔助會造成 傷害型擊中 的技能，使其 擊中 將目標 元素抗性 視為顛倒。
 震盪陷阱
 震盪陷阱
 瑞佛的狂暴 輔助 攻擊 技能，賦予其 攻擊 速度，但犧牲傷害；或是賦予傷害，但犧牲 攻擊 速度，根據其使用的 武器套裝 而定。無法輔助由 召喚物 使用的技能。
 阿茲里的不耐 輔助由自身使用、且具有冷卻時間的技能，大幅增加其 冷卻時間恢復率 速度，但使用時會使你失去生命、魔力和能量護盾。無法輔助 主要 、 持續 、或是由 召喚物 使用的技能。
 震盪陷阱
 震盪陷阱
 特卡蒂的憤怒 輔助會 擊中 的技能。你的 盛怒 越高，被輔助的技能施加的 中毒 造成傷害的速度越快。
 震盪陷阱
 震盪陷阱
 艾爾卡莉之慾 輔助任何可以 擊中 目標的技能，目標身上越多 中毒 效果，使其造成的傷害逐漸提高。
 震盪陷阱
 震盪陷阱
 危險抑制 階級: 4 (物品等級 45)
 輔助會創造 危險 的技能，使該 危險 無法在創造之初的3秒內被觸發。
 震盪陷阱
 震盪陷阱
 放大增幅 階級: 2 (物品等級 16)
 輔助任何會 擊中 目標的技能，使其 感電 更加有效。
 震盪陷阱
 震盪陷阱
 活靶 階級: 3 (物品等級 33)
 輔助任何會造成 擊中 的技能。被輔助技能 釘身 的目標在受到 釘身 期間增加承受的 物理 傷害。
 震盪陷阱
 震盪陷阱
 割除 階級: 3 (物品等級 33)
 輔助會造成 擊中 的 攻擊 。被輔助的技能在 擊中 時會額外抽取一層 穿刺 。
 震盪陷阱
 震盪陷阱
 多重陷阱 階級: 4 (物品等級 45)
 輔助 陷阱 技能，使其額外投擲一枚 陷阱 ，但造成的傷害較少。每投擲一枚 陷阱 都會消耗一次冷卻使用次數。
 震盪陷阱
 震盪陷阱
 連鎖反應 階級: 3 (物品等級 33)
 輔助 陷阱 技能，使你在 伏擊 時，依序 觸發 的每個 陷阱 都會使其造成更多傷害。
 冰冷同調 階級: 1
 輔助任何會 擊中 的技能，使其 獲得 冰冷 傷害，但造成更少 火焰 和 閃電 傷害。
 震盪陷阱
 震盪陷阱
 增幅光環 I 階級: 1
 輔助任何有範圍效果的技能，使其範圍擴大。
 震盪陷阱
 震盪陷阱
 增幅光環 II 階級: 3 (物品等級 33)
 輔助任何有範圍效果的技能，使其範圍擴大。
 震盪陷阱
 震盪陷阱
 超暴擊 階級: 3 (物品等級 33)
 輔助任何會 擊中 敵人的技能，使其 暴擊 造成更多傷害，但降低 暴擊 率。
 震盪陷阱
 震盪陷阱
 魔力偷取 階級: 2 (物品等級 16)
 輔助會 擊中 的 攻擊 ，使其 物理 傷害 偷取 魔力。
 震盪陷阱
 震盪陷阱
 歐辛的誓言 輔助會 擊中 敵人的技能，使其 魔力偷取 基於 元素 傷害而不是 物理 傷害。
 震盪陷阱
 震盪陷阱
 混沌同調 階級: 3 (物品等級 33)
 輔助會 擊中 敵人的技能，使其 獲得 混沌 傷害，但消耗更多魔力。
 震盪陷阱
 震盪陷阱
 集中範圍 階級: 1
 輔助任何有範圍效果的技能，使該範圍變得更小，但其造成的任何範圍傷害更高。
 震盪陷阱
 震盪陷阱
 霜咬 I 階級: 1
 輔助由你自身使用或 觸發 的傷害性技能與 戰吼 。使用被輔助技能 冰凍 目標時，會獲得一個短暫以 冰冷 灌注你傷害的 增益 。
 震盪陷阱
 震盪陷阱
 霜咬 II 階級: 3 (物品等級 33)
 輔助由你自身使用或 觸發 的傷害性技能與 戰吼 。使用被輔助技能 冰凍 目標時，會獲得一個短暫以 冰冷 灌注你傷害的 增益 。
 震盪陷阱
 震盪陷阱
 瓦特爾的復仇 輔助由自身使用或 觸發 、且可以 擊中 的 攻擊 和 戰吼 技能。以被輔助的技能 冰凍 一名敵人會短暫的以 冰冷 傷害強化自身和友方，持續一段時間。
 震盪陷阱
 震盪陷阱
 冰凍 階級: 2 (物品等級 16)
 輔助任何會 擊中 的技能，使其能更有效地 冰凍 目標。
 震盪陷阱
 震盪陷阱
 元素專注 階級: 3 (物品等級 33)
 輔助任何會 擊中 目標的技能，使其造成更高的 元素傷害 ，但無法造成 元素異常狀態 。
 震盪陷阱
 震盪陷阱
 燐火 階級: 2 (物品等級 16)
 輔助任何會 擊中 目標的技能，在短暫延遲後將其造成的 點燃 擴散 至附近的目標。
 震盪陷阱
 震盪陷阱
 凋零之觸 階級: 1
 輔助任何會 擊中 的技能，使其有一定機率在 擊中 時為目標施加 凋零 。
 震盪陷阱
 震盪陷阱
 冰霜匯聚 階級: 2 (物品等級 16)
 輔助任何會 擊中 目標的技能，使其在 冰凍 目標周圍創造出數道 冰緩地面 。
 震盪陷阱
 震盪陷阱
 電擊虹吸 輔助任何會 擊中 的技能，使其擊殺 感電 目標時恢復 能量護盾 。
 震盪陷阱
 震盪陷阱
 感電傳導 I 階級: 2 (物品等級 16)
 輔助任何會 擊中 的技能，使你在 感電 一名目標時，有一定機率同時 感電 附近的目標。
 震盪陷阱
 震盪陷阱
 感電傳導II 輔助任何會 擊中 的技能，使你在 感電 一名目標時，有一定機率同時 感電 附近的目標。總是 感電 濕透 的目標。
 震盪陷阱
 震盪陷阱
 深度冰凍 階級: 1
 輔助任何會 擊中 目標的技能，使其造成的 冰凍 持續時間延長。
 震盪陷阱
 震盪陷阱
 精確暴擊 輔助任何會 擊中 目標的技能，使其較常 暴擊 ，但造成更少的 暴擊 傷害。
 震盪陷阱
 震盪陷阱
 烈風暴 階級: 3 (物品等級 33)
 輔助任何會 擊中 目標的技能。受到被輔助的技能 感電 的目標，在承受 點燃 造成的 火焰 傷害時，會承受額外 閃電 傷害。
 震盪陷阱
 震盪陷阱
 火熱死寂 階級: 2 (物品等級 16)
 輔助會造成 擊中 的任何技能，使其造成 點燃 的目標在死亡時有機率發生爆炸。
 震盪陷阱
 震盪陷阱
 弱點感知 階級: 1
 輔助任何會 擊中 的技能，使其會對滿血的目標施加 暴擊弱點 。
 震盪陷阱
 震盪陷阱
 冰冷曝曬 階級: 4 (物品等級 45)
 輔助任何會 擊中 的技能，使其施加 冰凍 時造成 曝曬 。
 震盪陷阱
 震盪陷阱
 強力曝曬 階級: 2 (物品等級 16)
 輔助會對目標造成 曝曬 的技能，提高該施加 曝曬 的效果。
 崛起風暴 階級: 2 (物品等級 16)
 輔助會造成傷害的技能，使其在過去8秒內根據使用的每一種不同 元素 類型的技能，提高被輔助的技能所造成的 元素傷害 。不能輔助 召喚物 技能。
 震盪陷阱
 震盪陷阱
 僥倖 階級: 3 (物品等級 33)
 輔助會 觸發 其他技能的技能。由被輔助的技能所 觸發 的技能，在被 觸發 時的消耗和傷害會隨機提高或降低，且在 觸發 時會恢復隨機比例的消耗。
 震盪陷阱
 震盪陷阱
 薩雷許的折磨 輔助會 觸發 其他技能的技能。由被輔助的技能所 觸發 的技能，在被 觸發 時的傷害、效果範圍及 投射物 速度會隨機提高或降低，且在 觸發 時會恢復隨機比例的消耗量。
 震盪陷阱
 震盪陷阱
 骨片 階級: 2 (物品等級 16)
 震盪陷阱
 震盪陷阱
 精神錯亂 階級: 4 (物品等級 45)
 輔助由自身使用、可造成傷害的技能。被輔助的技能會獲得一個等同於其魔力消耗的 能量護盾 消耗，並且造成更多非 異常狀態 的持續傷害。
 震盪陷阱
 震盪陷阱
 瀆神 階級: 1
 輔助由自身的技能。被輔助的技能在使用時會消耗一具 屍體 ，以造成更多 混沌 傷害。
 震盪陷阱
 震盪陷阱
 全境瀆神 階級: 5 (物品等級 55)
 輔助由自身的技能。被輔助的技能在使用時會消耗一具 屍體 ，以造成更多 混沌 傷害。
 震盪陷阱
 震盪陷阱
 激怒 階級: 2 (物品等級 16)
 輔助 擊中 目標時可造成傷害的技能，使被輔助的技能的所有傷害 獲得 來源改為被視為 獲得 額外 冰冷 傷害。
 震盪陷阱
 震盪陷阱
 宣洩 已禁用，什麼都不會做。
 震盪陷阱
 震盪陷阱
 靜電震盪 階級: 3 (物品等級 33)
 輔助會 擊中 的技能。以被輔助的技能 擊中 一名目標並使其 感電 或 觸電 時會 觸發 靜電震盪，使該目標成為 閃電 傷害的來源，向周朝目標持續發射脈衝。
 震盪陷阱
 震盪陷阱
 接地棒 階級: 3 (物品等級 33)
 輔助造成 擊中 的 攻擊 。當你以被輔助的技能 感電 敵人時，會對其施加接地棒 減益效果 。以 連鎖 的 閃電 束 擊中 受到接地棒影響的敵人時會 觸發 閃電爆裂。當敵人不再處於 感電 狀態時，接地棒效果會被移除。
 進逼地面 階級: 2 (物品等級 16)
 輔助能創造地表的技能，讓那些地面隨時間經過而擴大，直至達到大小限制。
 震盪陷阱
 震盪陷阱
 活體閃電 I 階級: 2 (物品等級 16)
 輔助會 擊中 的技能。當這些技能以 擊中 造成 閃電 傷害時，會 觸發 活體閃電以召喚數道活體閃電，並多次使用 對應 的活體電光技能。目標不會直接與這些閃電交戰，且可以穿過它們。無法輔助由 召喚物 使用的技能。
 震盪陷阱
 震盪陷阱
 活體閃電 II 階級: 4 (物品等級 45)
 輔助會 擊中 的技能。當這些技能以 擊中 造成 閃電 傷害時，會 觸發 活體閃電以召喚數道活體閃電，並多次使用 對應 的活體電光技能。目標不會直接與這些閃電交戰，且可以穿過它們。無法輔助由 召喚物 使用的技能。
 震盪陷阱
 震盪陷阱
 磁化電極 階級: 3 (物品等級 33)
 輔助會 擊中 的技能。當被輔助的技能 擊中 一名位於其他 被感電 或 觸電 目標周圍的目標時，會觸發電極裂隙，將周遭目標不斷吸入， 阻礙 他們並每隔一段時間造成 閃電 傷害。
 震盪陷阱
 震盪陷阱
 艾許的光芒 輔助會造成 傷害型擊中 的技能，賦予其額外 混沌 傷害，並使 混沌 傷害 貢獻 至 感電 。
 震盪陷阱
 震盪陷阱
 瓦拉什塔的祝福 輔助任何可以造成傷害的技能，使其根據過去幾秒內所使用的不同 號令 技能數量造成更多傷害。無法輔助由 召喚物 使用的技能。
 震盪陷阱
 震盪陷阱
 雷鳴湍流 階級: 1
 輔助會 擊中 的技能。以被輔助的技能 感電 或 觸電 一名目標時會 觸發 雷鳴湍流，向周遭 濕透 的目標發射 連鎖 閃電 投射物 。
 震盪陷阱
 震盪陷阱
 易碎鎧甲 階級: 3 (物品等級 33)
 輔助任何會 擊中 的技能。以受輔助技能 冰凍 目標會使其承受的 物理 傷害造成 護甲破壞 。以被輔助技能 完全破壞護甲 同時也會增加其承受來自 擊中 的 冰冷 傷害。
 震盪陷阱
 震盪陷阱
 實用魔法 階級: 3 (物品等級 33)
 輔助會 擊中 的技能。以被輔助的技能 沉重暈眩 目標時會在持續時間造成更多 法術 傷害。
 震盪陷阱
 震盪陷阱
 實用魔法 II 輔助會 擊中 的技能。以被輔助的技能 沉重暈眩 目標時會在持續時間造成更多 法術 傷害。
 震盪陷阱
 震盪陷阱
 元素穿透 輔助任何會 擊中 的技能，使這些 擊中 穿透 目標的 元素 抗性。
 震盪陷阱
 震盪陷阱
 釘身 階級: 2 (物品等級 16)
 輔助任何會 擊中 目標的技能，使其施加的 釘身 持續更久。
 震盪陷阱
 震盪陷阱
 緩行 階級: 3 (物品等級 33)
 輔助由你自身使用的技能，使周遭目標在使用技能時被略為 緩速 。
 震盪陷阱
 震盪陷阱
 觸電延長 階級: 3 (物品等級 33)
 輔助會造成 擊中 的任何技能，使其施加的 觸電 持續時間更長，並對目標施加 電斥 疊層，以提高其受到的 閃電傷害 。
 震盪陷阱
 震盪陷阱
 禁忌祭者的再現 震盪陷阱
 震盪陷阱
 精心設陷 階級: 4 (物品等級 45)
 輔助 陷阱 技能，使其在敵人靠近時不會被 觸發 ，改為可由 引爆 技能引爆，並造成更多傷害。
 探測機獸 階級: 5 (物品等級 55)
 輔助 陷阱 技能，附加機械腿使 陷阱 能夠衝向敵人。
 烏特雷的儀式 輔助具有冷卻時間的技能，使其使用時獲得 滿溢聖杯 。被輔助的技能在你的生命藥劑效果期間造成更多傷害，並在你的魔力藥劑效果期間獲得更高的魔力消耗 效用 。
 震盪陷阱
 震盪陷阱
 烏特雷的星座 輔助由自身使用、具有冷卻時間的非即時技能，為其額外賦予兩次冷卻用量，並根據你最近使用過的不同冷卻時間技能數量獲得更多傷害。
 震盪陷阱
 震盪陷阱
 沃拉娜的圍攻 輔助 擊中 目標且具有範圍效果的技能，擴大其影響範圍，並使其對 孤立 目標造成更多 擊中 傷害。
 震盪陷阱
 震盪陷阱
 震盪符文 輔助會 擊中 的 攻擊 ，使其在 沉重暈眩 時從目標位置處釋放一道符文震波。震波會消耗 符文保護 ，且不會在你沒有足夠 符文保護 時 觸發 。
 震盪陷阱
 震盪陷阱
 符文灌注 輔助你使用或自行 觸發 的 攻擊 ，使其消耗 符文保護 來使用，但會根據其 符文保護 消耗量造成額外 物理 傷害。不能輔助 引導 技能、 持續 技能或沒有消耗的技能。
 符文提取 輔助任何會造成傷害的技能。以被輔助的技能擊殺目標時，有機率掉落一個 維里西姆灌注 痕跡 。
 震盪陷阱
 震盪陷阱
 淨化烈焰 輔助任何會 擊中 目標的技能，使施加的 點燃 造成更多傷害，但技能會增加 符文保護 消耗。
 震盪陷阱
 震盪陷阱
 奧爾羅斯的傲慢 輔助由你自身使用或 觸發 、且會 擊中 的 攻擊 ，使其消耗 符文保護 來使用，但會根據其 符文保護 消耗量造成額外 物理 和 冰冷 傷害，並使 物理 傷害 貢獻 至 冰凍累積 。不能輔助 引導 技能、 持續 技能或沒
```

## English

```text
SkillGemConcussiveTrap "> 
 Concussive Trap 
 Attack 
 Trigger , Trap , AoE , Duration , Payoff , Hazard , Wind 
 Tier: 3 
 Level: (3 — 20) 
 Cost: (11 — 57) Mana 
 Cooldown Time: 6.00 s (3 Times) 
 Requires: Level (6 — 90) , (9 — 86) Dex , (9 — 86) Int 
 Requires: Traps 
 Throw a Trap that emits a forceful blast wave when Triggered , causing significant Heavy Stun buildup. Frozen targets Hit have their icy coating shattered into an explosion, Ignited targets release a cone of embers that Spread the Ignite as Ignited Ground , and any gas clouds in the area are expanded.
 Throw 
 base deal no damage [1] 
 base skill show average damage instead of dps [1] 
 can perform skill while moving [1] 
 is hazard [1] 
 movement speed +% final while performing action [-70] 
 movement speed acceleration +% per second while performing action [160] 
 movement speed while performing action locked duration % [50] 
 Additional Effects From Quality: 
 +(0 — 1) Cooldown uses 
 Shockwave 
 Attack Damage: (85 — 254)% of base 
 500 % more Stun buildup
 Knocks Back Enemies
 Shockwave radius is 3.2 metres
 Consumes Freeze on Hit to cause an icy blast
 Consumes Ignite on Hit to create a burst of embers
 Gas clouds in area gain 50 % more area of effect
 base knockback speed +% [300] 
 base skill show average damage instead of dps [1] 
 concussive trap gas cloud ms to total expansion [1000] 
 display statset hide usage stats [1] 
 generic knockback +% final at max distance [-90] 
 generic knockback +% final at min distance [0] 
 generic knockback distance limit [25] 
 is area damage [1] 
 never freeze [1] 
 never ignite [1] 
 Additional Effects From Quality: 
 (0 — 20) % increased Area of Effect
 Icy Blast 
 Attack Damage: (303 — 1217)% 
 Converts 100 % of Physical damage to Cold damage
 Blast radius is 2 metres
 base knockback speed +% [300] 
 base skill show average damage instead of dps [1] 
 display statset hide usage stats [1] 
 is area damage [1] 
 never freeze [1] 
 never ignite [1] 
 skill specific stat description mode [1] 
 Additional Effects From Quality: 
 (0 — 20) % increased Area of Effect
 Embers 
 Attack Damage: (97 — 290)% 
 Converts 100 % of Physical damage to Fire damage
 Ignited Ground radius is 1.5 metres
 Ignited Ground duration is 4 seconds
 base knockback speed +% [300] 
 base skill show average damage instead of dps [1] 
 display statset hide usage stats [1] 
 is area damage [1] 
 never freeze [1] 
 skill specific stat description mode [1] 
 Additional Effects From Quality: 
 (0 — 20) % increased Area of Effect
 Skills can be managed in the Skills Panel.
 Show hidden stats 
 Recommended Support Gems /5 
 Tier Gems 
 1 Magnified Area I , Impact Shockwave , Rearm I 
 2 Second Wind I , Stun I , Fan The Flames I 
 3 Magnified Area II , Cooldown Recovery I , Chain Reaction 
 4 Cooldown Recovery II , Fan The Flames II , Multitrap 
 5 Pure Brutality , Rearm II , Skitterbots 
 From /1
 Uncut Skill Gem (Level 3) 
 Level Effect /38 
 Level Requires Level Int Dex Mana Shockwave Icy Blast Embers 
 3 6 9 9 11 85% 303% 97% 
 4 10 13 13 12 93% 332% 106% 
 5 14 17 17 14 100% 362% 115% 
 6 18 20 20 16 108% 393% 124% 
 7 22 24 24 18 116% 426% 133% 
 8 26 28 28 20 124% 459% 142% 
 9 31 32 32 22 131% 491% 150% 
 10 36 37 37 24 138% 526% 158% 
 11 41 41 41 26 146% 566% 167% 
 12 46 46 46 29 155% 610% 177% 
 13 52 51 51 32 164% 659% 188% 
 14 58 57 57 35 174% 714% 199% 
 15 64 62 62 38 185% 775% 212% 
 16 66 64 64 41 197% 844% 225% 
 17 72 70 70 45 209% 921% 239% 
 18 78 75 75 49 223% 1008% 255% 
 19 84 80 80 53 238% 1106% 272% 
 20 90 86 86 57 254% 1217% 290% 
 21 61 270% 1339% 309% 
 22 66 288% 1473% 330% 
 23 71 308% 1620% 352% 
 24 77 328% 1782% 375% 
 25 82 350% 1960% 400% 
 26 89 373% 2156% 427% 
 27 95 398% 2372% 455% 
 28 102 425% 2609% 485% 
 29 109 453% 2870% 518% 
 30 117 483% 3157% 552% 
 31 125 515% 3473% 589% 
 32 134 550% 3820% 628% 
 33 143 586% 4202% 670% 
 34 152 625% 4622% 715% 
 35 163 667% 5084% 762% 
 36 173 712% 5593% 813% 
 37 185 759% 6152% 867% 
 38 197 809% 6768% 925% 
 39 209 863% 7444% 987% 
 40 223 921% 8189% 1052% 
 Acronym
 Hit , Stun , Trigger , Physical damage , Fire damage , Cold damage , Ignite , Freeze , Shock , Consume , Heavy Stun 
 Id
 ConcussiveTrap
 BaseType 
 Concussive Trap
 Class 
 Skill Gems 
 TargetTypes
 Ground, Enemy, 
 Type
 ThrowsTrap, Hazard, Attack, Duration, TriggersOtherSkill, Limit, Cooldown
 ItemType
 Metadata/Items/Gems/SkillGemConcussiveTrap
 ActiveSkillsCode
 concussive_trap_throw
 Version history /1 
 Version Changes 
 1.0.0 - New Skill: Concussive Trap .
 Supported By /220 
 Fire Attunement Tier: 1
 Supports any Skill that Hits , causing it to Gain Fire damage but deal less Cold and Lightning damage.
 Concussive Trap
 Concussive Trap
 Efficiency I Tier: 1
 Supports any Skill with a cost, making it cost less to use. Cannot Support Skills which reserve Spirit .
 Efficiency II Tier: 4 (Item Level 45)
 Supports any Skill with a cost, making it cost less to use. Cannot Support Skills which reserve Spirit .
 Knockback Tier: 3 (Item Level 33)
 Supports any Skill that Hits , causing it to Knock Back targets.
 Concussive Trap
 Concussive Trap
 Life Leech I Tier: 2 (Item Level 16)
 Supports Attacks that Hit , causing their Physical damage to Leech Life.
 Concussive Trap
 Concussive Trap
 Life Leech II Tier: 3 (Item Level 33)
 Supports Attacks that Hit , causing their Physical damage to Leech Life.
 Concussive Trap
 Concussive Trap
 Life Leech III Tier: 5 (Item Level 55)
 Supports Attacks that Hit , causing their Physical damage to Leech Life and preventing Leech gained this way from being removed at full Life.
 Concussive Trap
 Concussive Trap
 Fire Penetration II Supports any Skill that Hits , making those Hits ignore the target's Fire resistance.
 Concussive Trap
 Concussive Trap
 Bleed I Supports any Skill that Hits , giving it a chance to inflict Bleeding .
 Concussive Trap
 Concussive Trap
 Bleed II Supports any Skill that Hits , giving it a chance to inflict Bleeding .
 Concussive Trap
 Concussive Trap
 Bleed III Supports any Skill that Hits , causing it to inflict Bleeding .
 Concussive Trap
 Concussive Trap
 Bleed IV Supports any Skill that Hits , causing it to deal more Melee Physical damage to Bleeding targets, but be unable to inflict Bleeding itself. Supported Skills also inflict Incision on Hit .
 Concussive Trap
 Concussive Trap
 Immolate Tier: 3 (Item Level 33)
 Supports Attacks , granting them extra Fire Damage against Ignited enemies but making them unable to Ignite enemies themselves.
 Brutality I Tier: 1
 Supports any Skill that deals damage, boosting its Physical damage at the expense of all other Damage Types .
 Concussive Trap
 Concussive Trap
 Brutality II Tier: 2 (Item Level 16)
 Supports any Skill that deals damage, boosting its Physical damage at the expense of all other Damage Types .
 Concussive Trap
 Concussive Trap
 Pure Brutality Tier: 5 (Item Level 55)
 Supports any Skill that deals damage, boosting its Physical damage at the expense of all other Damage Types .
 Concussive Trap
 Concussive Trap
 Lifetap Tier: 2 (Item Level 16)
 Supports any Skill, turning its Mana cost into a Life cost. Cannot Support Skills which reserve Spirit .
 Atalui's Bloodletting Supports any Skill, turning a portion of its Mana cost into a Life cost. Supported Skills also Gain a portion of their Life cost as extra Physical damage. Cannot Support Skills which reserve Spirit .
 Execute I Tier: 1
 Supports any Skill that Hits , causing it to deal more damage against targets on Low Life .
 Concussive Trap
 Concussive Trap
 Execute II Tier: 4 (Item Level 45)
 Supports any Skill that Hits , causing it to deal more damage against targets on Low Life .
 Concussive Trap
 Concussive Trap
 Execute III Tier: 5 (Item Level 55)
 Supports any Skill that Hits , causing it to deal more damage against targets on Low Life , as well as dealing more damage while you are on Low Life .
 Concussive Trap
 Concussive Trap
 Compressed Duration I Tier: 1
 Supports any Skill with a duration, making that duration shorter.
 Compressed Duration II Tier: 3 (Item Level 33)
 Supports any Skill with a duration, making that duration shorter.
 Prolonged Duration I Tier: 1
 Supports any Skill with a duration, making that duration longer.
 Prolonged Duration II Tier: 3 (Item Level 33)
 Supports any Skill with a duration, making that duration longer.
 Impact Shockwave Tier: 1
 Supports Melee Strikes and Wind Attacks that Hit , causing them to create a damaging Aftershock when they Heavy Stun a target.
 Concussive Trap
 Concussive Trap
 Ignite I Tier: 1
 Supports any Skill that Hits , making it more likely to Ignite and causing inflicted Ignites to deal their damage more quickly.
 Concussive Trap
 Concussive Trap
 Ignite II Tier: 3 (Item Level 33)
 Supports any Skill that Hits , making it more likely to Ignite and causing inflicted Ignites to deal their damage more quickly.
 Concussive Trap
 Concussive Trap
 Ignite III Tier: 5 (Item Level 55)
 Supports any Skill that Hits , making it more likely to Ignite and causing inflicted Ignites to deal their damage more quickly.
 Concussive Trap
 Concussive Trap
 Searing Flame I Tier: 2 (Item Level 16)
 Supports any Skill that Hits , causing inflicted Ignites to deal more damage but its Hits to deal less damage.
 Concussive Trap
 Concussive Trap
 Searing Flame II Tier: 3 (Item Level 33)
 Supports any Skill that Hits , causing inflicted Ignites to deal more damage but its Hits to deal less damage.
 Concussive Trap
 Concussive Trap
 Searing Flame III Tier: 4 (Item Level 45)
 Supports any Skill that Hits , causing inflicted Ignites to deal more damage but its Hits to deal less damage.
 Concussive Trap
 Concussive Trap
 Eternal Flame I Tier: 1
 Supports any Skill that Hits , causing its Ignites to last longer.
 Concussive Trap
 Concussive Trap
 Eternal Flame II Tier: 3 (Item Level 33)
 Supports any Skill that Hits , causing its Ignites to last longer.
 Concussive Trap
 Concussive Trap
 Inferno Tier: 4 (Item Level 45)
 Supports any Skill that Hits , causing it to refresh Ignites on Critical Hit .
 Concussive Trap
 Concussive Trap
 Exploit Weakness Tier: 2 (Item Level 16)
 Supports any Skill that Hits , causing it to deal more damage against targets with Broken Armour but preventing it from Breaking Armour itself. Cannot Support Skills that Consume Broken Armour .
 Concussive Trap
 Concussive Trap
 Combustion Tier: 3 (Item Level 33)
 Supports Attacks Skills. Killing an enemy Ignited by Supported Skills imbues your Attacks with Fire damage for a short time.
 Stun I Tier: 2 (Item Level 16)
 Supports any Skill that Hits , causing it to build up Stun more quickly.
 Concussive Trap
 Concussive Trap
 Stun II Tier: 4 (Item Level 45)
 Supports any Skill that Hits , causing it to build up Stun more quickly.
 Concussive Trap
 Concussive Trap
 Relentless Stun Tier: 5 (Item Level 55)
 Supports any Skill that Hits , causing it to build up Stun significantly more quickly, at the cost of damage.
 Concussive Trap
 Concussive Trap
 Break Endurance Tier: 2 (Item Level 16)
 Supports Skills that Hit , causing the Skill to have a chance based on the target's Power to grant an Endurance Charge when Fully Breaking target Armour .
 Concussive Trap
 Concussive Trap
 Armour Demolisher I Tier: 1
 Supports any Skill that Hits , causing Armour Break it inflicts to be stronger.
 Concussive Trap
 Concussive Trap
 Armour Demolisher II Tier: 3 (Item Level 33)
 Supports any Skill that Hits , causing Armour Break it inflicts to be stronger.
 Concussive Trap
 Concussive Trap
 Rageforged I Tier: 4 (Item Level 45)
 Supports any damaging Skill that you use or Trigger yourself, causing it to spend Rage to deal more damage. If you don't have enough Rage to spend, the damage bonus will not apply.
 Concussive Trap
 Concussive Trap
 Rageforged II Tier: 5 (Item Level 55)
 Supports any damaging Skill that you use or Trigger yourself, causing it to spend Rage to deal more damage, with a chance to skip spending Rage while still benefitting as though it had. If you don't have enough Rage to spend, the damage bonus will not apply.
 Concussive Trap
 Concussive Trap
 Armour Explosion Tier: 1
 Supports Attacks and Warcries that Hit , causing them to Trigger a Fiery Explosion when they Fully Break an enemy's Armour .
 Concussive Trap
 Concussive Trap
 Armour Implosion Tier: 3 (Item Level 33)
 Supports Attacks and Warcries that Hit , causing them to Trigger an Implosion when they Hit an enemy with Fully Broken Armour but preventing it from Breaking Armour itself. Cannot Support Skills that Consume Broken Armour .
 Concussive Trap
 Concussive Trap
 Fire Exposure Tier: 4 (Item Level 45)
 Supports any Skill that Hits , causing it to inflict Exposure when it inflicts Ignite 
 Concussive Trap
 Concussive Trap
 Deep Cuts I Tier: 3 (Item Level 33)
 Supports any Skill that Hits , causing it to deal less damage but inflict more potent Bleeding .
 Concussive Trap
 Concussive Trap
 Deep Cuts II Tier: 5 (Item Level 55)
 Supports any Skill that Hits , causing it to deal less damage but inflict more potent Bleeding .
 Concussive Trap
 Concussive Trap
 Compound Fracture Tier: 3 (Item Level 33)
 Supports Skills that Hit . Supported Skills Aggravate Bleeding on Hitting Heavily Stunned targets.
 Concussive Trap
 Concussive Trap
 Armour Break II Supports Skills that Hit , causing those Hits to Break Armour based on a portion of Physical damage dealt. On Fully Breaking Armour with Supported Skills, you have a chance to gain an Endurance Charge .
 Concussive Trap
 Concussive Trap
 Armour Break III Supports Skills that Hit , causing those Hits to Break Armour based on a portion of Physical damage dealt. On Fully Breaking Armour with Supported Skills, you have a chance to gain an Endurance Charge .
 Concussive Trap
 Concussive Trap
 Elemental Armament I Tier: 1
 Supports Attacks that Hit , causing them to deal more Elemental damage.
 Concussive Trap
 Concussive Trap
 Elemental Armament II Tier: 2 (Item Level 16)
 Supports Attacks that Hit , causing them to deal more Elemental damage.
 Concussive Trap
 Concussive Trap
 Elemental Confluence Tier: 5 (Item Level 55)
 Supports Attacks that Hit , causing them to deal more Elemental damage and to deal more damage for each Elemental Ailment on targets they Hit . Supported Skills cannot themselves inflict Elemental Ailments .
 Concussive Trap
 Concussive Trap
 Heft Tier: 5 (Item Level 55)
 Supports Skills which deal damage, increasing the maximum Physical damage of their Hits .
 Concussive Trap
 Concussive Trap
 Rusted Spikes Supports Skills which deal damage with Hits . When Supported Skills Pin a target, they also Aggravate Bleeding on that target.
 Concussive Trap
 Concussive Trap
 Persistent Ground I Tier: 2 (Item Level 16)
 Supports Skills which create Ground Surfaces, causing created Surfaces to last much longer.
 Concussive Trap
 Concussive Trap
 Persistent Ground II Tier: 5 (Item Level 55)
 Supports Skills which create Ground Surfaces, causing created Surfaces to last much longer and only end when their duration expires.
 Concussive Trap
 Concussive Trap
 Persistent Ground III Supports Skills which create Ground Surfaces, causing created Surfaces to last much longer and lowering the Cooldown Recovery Speed of enemies standing on them. Ground Surfaces from Supported Skills only end when their duration expires.
 Concussive Trap
 Concussive Trap
 Defy II Tier: 5 (Item Level 55)
 Supports Attacks you use yourself that Hit . Hit damage from Supported Skills is Lucky if you are Surrounded .
 Concussive Trap
 Concussive Trap
 Incision Supports Attacks that Hit . Supported Skills inflict Incision on Hit , which causes targets to be increasingly more likely to be inflicted with Bleeding . All Incision is removed from a target on inflicting it with Bleeding .
 Concussive Trap
 Concussive Trap
 Enduring Impact I Tier: 1
 Supports any Skill that Hits , giving it a chance to grant an Endurance Charge when causing a Heavy Stun . 
 Concussive Trap
 Concussive Trap
 Enduring Impact II Tier: 4 (Item Level 45)
 Supports any Skill that Hits , giving it a chance to grant an Endurance Charge when causing a Heavy Stun . 
 Concussive Trap
 Concussive Trap
 Xoph's Pyre Supports Skills that Hit , granting extra Chaos damage and causing Chaos damage to Contribute to Ignite .
 Concussive Trap
 Concussive Trap
 Uul-Netol's Embrace Supports Skills that Hit , granting extra Chaos damage and causing Chaos damage to Break Armour .
 Concussive Trap
 Concussive Trap
 Uhtred's Exodus Supports Skills which have levels, granting them many additional levels as long as no other Support Gems are Supporting the Skill.
 Uhtred's Omen Supports Skills which have levels, granting them many additional levels as long as exactly one other Support Gem is Supporting the Skill.
 Uhtred's Augury Supports Skills which have levels, granting them many additional levels as long as exactly two other Support Gems are Supporting the Skill.
 Amanamu's Tithe Supports any Skill that Hits , granting an Abyssal Monster Modifier when it Culls a target.
 Concussive Trap
 Concussive Trap
 Fan The Flames I Tier: 2 (Item Level 16)
 Supports Wind Skills which Hit . Hits with Supported Skills against Ignited targets Trigger a fiery explosion, dealing damage to that target and targets in a cone behind them.
 Concussive Trap
 Concussive Trap
 Fan The Flames II Tier: 4 (Item Level 45)
 Supports Wind Skills which Hit . Hits with Supported Skills against Ignited targets Trigger a fiery explosion, dealing damage to that target and targets in a cone behind them. The explosion Spreads the initial target's Ignite to other targets Hit .
 Concussive Trap
 Concussive Trap
 Zerphi's Infamy Supports Attacks and Warcries you use yourself. Supported Skills gain a Glory requirement, and build Glory when you spend Life on Skills. Supported Skills deal more damage and have significantly
 increased area of effect.
 Concussive Trap
 Concussive Trap
 Overpowering Fury Tier: 3 (Item Level 33)
 Supports damaging Skills and Warcries you use or Trigger yourself. Heavily Stunning a target with Supported Skills infuses your damage with Physical damage for a short time.
 Concussive Trap
 Concussive Trap
 Open Wound Tier: 1
 Supports Attacks that Hit , causing targets to take increased Physical damage from all sources while inflicted with Bleeding from those skills.
 Concussive Trap
 Concussive Trap
 Open Wound II Tier: 5 (Item Level 55)
 Supports Attacks that Hit , increasing the duration of Bleeding they inflict and making targets take increased Physical damage from all sources for as long as that Bleeding lasts.
 Concussive Trap
 Concussive Trap
 Sevira's Devotion Supports Attacks that Hit , triggering Blood Nova from the struck enemy.
 Concussive Trap
 Concussive Trap
 Breaking Pin Tier: 1
 Supports any Skill that Hits , causing targets Pinned by Supported Skills to also have their Armour Broken when Hit .
 Concussive Trap
 Concussive Trap
 Inner Rage Tier: 5 (Item Level 55)
 Supports Attacks , causing them to grant Rage when Consuming Darkness .
 Rapid Attacks I Tier: 1
 Supports Attacks , causing them to Attack faster.
 Rapid Attacks II Tier: 4 (Item Level 45)
 Supports Attacks , causing them to Attack faster.
 Heightened Accuracy I Tier: 1
 Supports Attacks that Hit , causing them to gain Accuracy .
 Concussive Trap
 Concussive Trap
 Heightened Accuracy II Tier: 3 (Item Level 33)
 Supports Attacks that Hit , causing them to gain Accuracy , and never miss against targets on full Life.
 Concussive Trap
 Concussive Trap
 Lightning Attunement Tier: 1
 Supports any Skill that Hits , causing it to Gain Lightning damage but deal less Cold and Fire damage.
 Concussive Trap
 Concussive Trap
 Surprise Attack Tier: 2 (Item Level 16)
 Supports any Skill that Hits , causing it to Blind on Hit against targets on full life.
 Concussive Trap
 Concussive Trap
 Blinding Potency Tier: 5 (Item Level 55)
 Supports any Skill that
```
