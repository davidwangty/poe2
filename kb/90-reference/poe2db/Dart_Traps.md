# 飛鏢陷阱 / Dart Traps

> 來源 https://poe2db.tw/tw/Dart_Traps · 擷取 2026-12-24T04:03:30.554Z

**說明:** 此技能會在你的危險被啟動時觸發，並朝十字方向發射可造成癱瘓與中毒的飛鏢。

**Description:** This skill is Triggered when your Hazards are activated, and fires Maiming and Poisoning darts in a cross pattern.

## 繁中內容

```text
SkillGemAscendancyDartTraps "> 
 飛鏢陷阱 
 攻擊 
 觸發 , 投射物 
 等級: (1 — 20) 
 冷卻時間: 0.30 秒 (6 Times) 
 攻擊傷害: 基礎的 (40 — 116)% 
 投射物速度: 20 metres per Second 
 需求: 等級 (1 — 90) 
 此技能會在你的 危險 被啟動時 觸發 ，並朝十字方向發射可造成 癱瘓 與 中毒 的飛鏢。
 擊中 時施加 中毒 
 擊中 時 癱瘓 
 以環形方式發射 4 個 投射物 
 base is projectile [1] 
 display statset hide usage stats [1] 
 projectile uses contact position [1] 
 projectiles not offset [1] 
 projectiles travel at fixed height [1] 
 skill is release darts [1] 
 skill is triggered when your hazard triggers [1] 
 triggerable in any set [1] 
 來自品質的額外效果： 
 增加 (0 — 20) %癱瘓效果
 可以在技能面板管理技能。
 Dart Traps
 Show hidden stats 
 Recommended Support Gems /5 
 階級 寶石 
 1 多重射擊 I , 連鎖 I , 野性殘暴 I 
 2 連鎖 II , 野性殘暴 II , 彈射 I 
 3 冷卻時間恢復 I , 撤退 II , 割除 
 4 撲殺 I , 冷卻時間恢復 II , 彈射 II 
 5 純粹殘暴 , 分量 , 撤退 III 
 來自 /1
 目標：帝王試煉迷宮 
 Level Effect /40 
 等級 Requires 等級 Base Damage ReleaseDartsPlayer 
 1 0 40% 40% 
 2 3 44% 44% 
 3 6 48% 48% 
 4 10 53% 53% 
 5 14 57% 57% 
 6 18 61% 61% 
 7 22 65% 65% 
 8 26 69% 69% 
 9 31 72% 72% 
 10 36 75% 75% 
 11 41 79% 79% 
 12 46 82% 82% 
 13 52 86% 86% 
 14 58 90% 90% 
 15 64 94% 94% 
 16 66 98% 98% 
 17 72 102% 102% 
 18 78 107% 107% 
 19 84 111% 111% 
 20 90 116% 116% 
 21 121% 121% 
 22 126% 126% 
 23 131% 131% 
 24 137% 137% 
 25 143% 143% 
 26 149% 149% 
 27 155% 155% 
 28 161% 161% 
 29 168% 168% 
 30 175% 175% 
 31 182% 182% 
 32 190% 190% 
 33 198% 198% 
 34 206% 206% 
 35 215% 215% 
 36 224% 224% 
 37 234% 234% 
 38 243% 243% 
 39 254% 254% 
 40 264% 264% 
 關鍵字
 Hit , 觸發 , 投射物 , 癱瘓輔助 , 中毒 , 擊中 , Hazard 
 Id
 AscendancyReleaseDarts
 BaseType 
 飛鏢陷阱
 Class 
 技能寶石 
 TargetTypes
 地面
 Type
 攻擊, Hit, 投射物, 可觸發, 被觸發, InbuiltTrigger, 冷卻, AttackInPlace, NoAttackOrCastTime
 ItemType
 Metadata/Items/Gems/SkillGemAscendancyDartTraps
 ActiveSkillsCode
 release_darts
 Supported By /206 
 火焰同調 階級: 1
 輔助任何會 擊中 的技能，使其 獲得 火焰 傷害，但造成更少 冰冷 和 閃電 傷害。
 飛鏢陷阱 
 效率 I 階級: 1
 輔助任何擁有消耗的技能，使其使用所需的消耗減少。無法輔助保留 精魂 的技能。
 飛鏢陷阱 
 效率 II 階級: 4 (物品等級 45)
 輔助任何技能，使其使用消耗減少。無法輔助保留 精魂 的技能。
 飛鏢陷阱 
 擊退 階級: 3 (物品等級 33)
 輔助任何會 擊中 的技能，使其 擊退 目標。
 飛鏢陷阱 
 生命偷取 I 階級: 2 (物品等級 16)
 輔助會 擊中 的 攻擊 ，使其 物理 傷害 偷取 生命。
 飛鏢陷阱 
 生命偷取 II 階級: 3 (物品等級 33)
 輔助會 擊中 的 攻擊 ，使其 物理 傷害 偷取 生命。
 飛鏢陷阱 
 生命偷取 III 階級: 5 (物品等級 55)
 輔助 攻擊 技能，使其 物理 傷害可以 偷取 生命，且此方法獲得的 偷取 不會在滿血時被移除。
 飛鏢陷阱 
 火焰穿透 II 輔助任何會 擊中 敵人的技能，使 擊中 無視敵人的 火焰 抗性。
 飛鏢陷阱 
 流血 I 輔助任何會 擊中 目標的技能，有一定機率造成 流血 。
 飛鏢陷阱 
 流血 II 輔助任何會 擊中 目標的技能，有一定機率造成 流血 。
 飛鏢陷阱 
 流血 III 輔助任何會 擊中 目標的技能，使其造成 流血 。
 飛鏢陷阱 
 流血 IV 輔助任何會 擊中 的技能，使其對 流血 目標造成更多 近戰 物理 傷害，但自身無法造成 流血 。被輔助的技能也會在 擊中 時造成 切割 。
 飛鏢陷阱 
 犧牲 階級: 3 (物品等級 33)
 輔助 攻擊 ，使它們對處於 點燃 狀態的敵人造成額外 火焰 傷害，但使它們自身無法 點燃 敵人。
 飛鏢陷阱 
 野性殘暴 I 階級: 1
 輔助任何造成傷害的技能，犧牲所有其他 傷害類型 提高其 物理 傷害。
 飛鏢陷阱 
 野性殘暴 II 階級: 2 (物品等級 16)
 輔助任何造成傷害的技能，犧牲所有其他 傷害類型 提高其 物理 傷害。
 飛鏢陷阱 
 純粹殘暴 階級: 5 (物品等級 55)
 輔助任何造成傷害的技能，犧牲所有其他 傷害類型 來提升其 物理 傷害。
 飛鏢陷阱 
 活栓 階級: 2 (物品等級 16)
 輔助任何技能，使其的魔力消耗轉換為消耗生命。無法輔助保留 精魂 的技能。
 飛鏢陷阱 
 阿特路伊的出血 輔助任何技能，使其一部分的魔力消耗轉換為消耗生命。被輔助的技能會 獲得 相當於部分生命消耗的額外 物理 傷害。無法輔助保留 精魂 的技能。
 飛鏢陷阱 
 處刑 I 階級: 1
 輔助任何會 擊中 的技能，使其對 貧血 目標造成更多傷害。
 飛鏢陷阱 
 處刑 II 階級: 4 (物品等級 45)
 輔助任何會 擊中 目標的技能，使其對 貧血 目標造成更多傷害。
 飛鏢陷阱 
 處刑 III 階級: 5 (物品等級 55)
 輔助任何會 擊中 目標的技能，使其對 貧血 目標造成更多傷害，且當你在 貧血狀態 時，會造成更多傷害。
 飛鏢陷阱 
 點燃 I 階級: 1
 輔助任何會 擊中 目標的技能，使其更容易施加 點燃 並使施加於其的 點燃 造成傷害的速度更加快速。
 飛鏢陷阱 
 點燃 II 階級: 3 (物品等級 33)
 輔助任何會 擊中 目標的技能，使其更容易施加 點燃 並使施加於其的 點燃 造成傷害的速度更加快速。
 飛鏢陷阱 
 點燃 III 階級: 5 (物品等級 55)
 輔助任何會 擊中 目標的技能，使其更容易 點燃 並使造成的 點燃 更快造成傷害。
 飛鏢陷阱 
 燒灼烈焰 I 階級: 2 (物品等級 16)
 輔助任何會 擊中 目標的技能，使 點燃 造成更高的傷害，但降低 擊中 造成的傷害。
 飛鏢陷阱 
 燒灼烈焰 II 階級: 3 (物品等級 33)
 輔助任何會 擊中 目標的技能，使 點燃 造成更高的傷害，但降低 擊中 造成的傷害。
 飛鏢陷阱 
 燒灼烈焰 III 階級: 4 (物品等級 45)
 輔助任何會 擊中 目標的技能，使其造成更多的 點燃 傷害，但更少 擊中 傷害。
 飛鏢陷阱 
 永恆烈焰 I 階級: 1
 輔助任何會 擊中 的技能，使其造成的 點燃 持續時間更長。
 飛鏢陷阱 
 永恆烈焰 II 階級: 3 (物品等級 33)
 輔助任何會 擊中 目標的技能，使其受到的 點燃 持續時間延長。
 飛鏢陷阱 
 煉獄 階級: 4 (物品等級 45)
 輔助任何會 擊中 目標的技能，使其造成 暴擊 時刷新 點燃 效果。
 飛鏢陷阱 
 攻其之弱 階級: 2 (物品等級 16)
 輔助任何會 擊中 的技能，使其對 護甲 遭破壞的目標造成更多傷害，但其本身無法 破壞護甲 。無法輔助會 消耗 護甲破壞 的技能。
 飛鏢陷阱 
 燃燒 階級: 3 (物品等級 33)
 輔助 攻擊 技能。擊殺被受輔助技能 點燃 的敵人時，會在短時間內為你的 攻擊 灌注 火焰 傷害。
 飛鏢陷阱 
 暈眩 I 階級: 2 (物品等級 16)
 輔助任何會 擊中 目標的技能，使其 暈眩 累積更快。
 飛鏢陷阱 
 暈眩 II 階級: 4 (物品等級 45)
 輔助任何會 擊中 目標的技能，使其 暈眩 累積更快。
 飛鏢陷阱 
 無情暈眩 階級: 5 (物品等級 55)
 輔助任何會 擊中 目標的技能，使其 暈眩 累積大幅加快但減少傷害。
 飛鏢陷阱 
 打破忍耐 階級: 2 (物品等級 16)
 輔助任何會 擊中 的技能，使其會根據目標的 強度 在 完全破壞 目標的 護甲 時有機率獲得一顆 耐力球 。
 飛鏢陷阱 
 護甲破壞者 I 階級: 1
 輔助任何技能，加強其 護甲破壞 效果。
 飛鏢陷阱 
 護甲破壞者 II 階級: 3 (物品等級 33)
 輔助任何技能，加強其 護甲破壞 效果。
 飛鏢陷阱 
 盛怒鍛造 I 階級: 4 (物品等級 45)
 輔助任何由自身使用或 觸發 的傷害技能，使其消耗 盛怒 來造成更多傷害。如果你的 盛怒 不足，則無法獲得傷害加成。
 飛鏢陷阱 
 盛怒鍛造 II 階級: 5 (物品等級 55)
 輔助任何由自身使用或 觸發 的傷害技能，使其消耗 盛怒 來造成更多傷害。有一定機率在不消耗 盛怒 下，仍視為已消耗而獲得效益。如果你的 盛怒 不足以消耗，則無法獲得傷害加成。
 飛鏢陷阱 
 護甲爆破 階級: 1
 輔助會 擊中 的 攻擊 和 戰吼 ，使其 完全破壞 目標的 護甲 時觸發 火焰 爆炸。
 飛鏢陷阱 
 護甲內爆 階級: 3 (物品等級 33)
 輔助會造成 擊中 的 攻擊 和 戰吼 。當被輔助的技能 擊中 受到 完全破甲 的敵人時會 觸發 內爆，但會使其本身無法造成 護甲破壞 。無法輔助會 消耗 破甲 的技能。
 飛鏢陷阱 
 火焰曝曬 階級: 4 (物品等級 45)
 輔助任何會 擊中 的技能，使其施加 點燃 時造成 曝曬 。
 飛鏢陷阱 
 深度切割 I 階級: 3 (物品等級 33)
 輔助任何會 擊中 的技能，使其造成更少傷害，但造成更強力的 流血 。
 飛鏢陷阱 
 深度切割 II 階級: 5 (物品等級 55)
 輔助任何會 擊中 目標的技能，使其造成更少傷害，但造成更強效的 流血 。
 飛鏢陷阱 
 破裂累積 階級: 3 (物品等級 33)
 輔助會 擊中 的技能。被輔助的技能 擊中 沉重暈眩 的目標時，會 加劇 其身上的 流血 。
 飛鏢陷阱 
 護甲破壞 II 輔助會 擊中 目標的技能，使 擊中 根據造成 物理傷害 的一部分造成 護甲破壞 。以被輔助的技能 完全破甲 時，你有機率會獲得一顆 耐力球 。
 飛鏢陷阱 
 護甲破壞 III 輔助會 擊中 目標的技能，使 擊中 根據造成 物理傷害 的一部分造成 護甲破壞 。以被輔助的技能 完全破甲 時，你有機率獲得一顆 耐力球 。
 飛鏢陷阱 
 元素武裝 I 階級: 1
 輔助會 擊中 的 攻擊 技能，使其造成更多 元素 傷害。
 飛鏢陷阱 
 元素武裝 II 階級: 2 (物品等級 16)
 輔助 攻擊 ，使其造成更多 元素 傷害。
 飛鏢陷阱 
 元素匯流 階級: 5 (物品等級 55)
 輔助會 擊中 的 攻擊 技能，使其根據 擊中 目標身上的 元素異常狀態 數量造成更多傷害。但被輔助的技能本身無法造成 元素異常狀態 。
 飛鏢陷阱 
 分量 階級: 5 (物品等級 55)
 輔助造成傷害的技能，提高其 擊中 的最大 物理 傷害。
 飛鏢陷阱 
 善的雄心 輔助可發射 投射物 的技能。最初由被輔助的技能生成的 投射物 必定會 穿透 點燃 的目標，但被輔助的技能本身無法施加 點燃 。
 飛鏢陷阱 
 銹蝕尖刺 輔助 擊中 時會造成傷害的技能。當被輔助的技能 釘身 一名目標時，也會 加劇 該目標的 流血 。
 飛鏢陷阱 
 切割 輔助會 擊中 的 攻擊 技能。被輔助的技能 擊中 時也會造成 切割 ，使目標更容易受到 流血 效果。造成 流血 時便會移除目標的所有 切割 效果。
 飛鏢陷阱 
 堅忍衝擊 I 階級: 1
 輔助任何會 擊中 的技能，使其有機會在造成 沉重暈眩 時獲得一個 耐力球 。 
 飛鏢陷阱 
 堅忍衝擊 II 階級: 4 (物品等級 45)
 輔助任何會 擊中 的技能，使其有機會在造成 沉重暈眩 時獲得一個 耐力球 。 
 飛鏢陷阱 
 索伏的燃焰 輔助會造成 傷害型擊中 的技能，賦予其額外 混沌 傷害，並使 混沌 傷害 貢獻 至 點燃 。
 飛鏢陷阱 
 烏爾尼多的擁抱 輔助會造成 傷害型擊中 的技能，賦予其額外 混沌 傷害，並使 混沌 傷害可以 護甲破壞 。
 飛鏢陷阱 
 烏特雷的出走 輔助擁有等級的技能，若被輔助的技能沒有搭配其他輔助寶石，則賦予其許多額外等級。
 飛鏢陷阱 
 烏特雷的徵兆 輔助可升級的技能，若被輔助的技能恰好搭配一顆其他輔助寶石，則賦予其額外等級。無法輔助無等級的技能。
 飛鏢陷阱 
 烏特雷的占卜術 輔助可升級的技能，若被輔助的技能恰好搭配兩顆其他輔助寶石，則賦予其額外等級。無法輔助無等級的技能。
 飛鏢陷阱 
 阿姆那姆的稅賦 輔助任何會 擊中 目標的技能，使其的 撲殺 一名目標時賦予你一條深淵怪物詞綴。
 飛鏢陷阱 
 壓倒性狂怒 階級: 3 (物品等級 33)
 輔助由你自身使用或 觸發 的傷害與 戰吼 技能。使用被輔助的技能對目標造成 沉重暈眩 時，你的傷害會在短時間內附帶 物理 傷害。
 飛鏢陷阱 
 開放性傷口 階級: 1
 輔助會造成 擊中 的 攻擊 技能。使被該技能施加 流血 的目標，在受該 流血 影響期間增加來自所有來源的承受 物理 傷害。
 飛鏢陷阱 
 開放性傷口 II 階級: 5 (物品等級 55)
 輔助會造成 擊中 的 攻擊 技能。延長該技能所施加的 流血 持續時間，且使被該技能施加 流血 的目標，在受該 流血 影響期間增加來自所有來源的承受 物理 傷害。
 飛鏢陷阱 
 瑟薇拉的虔誠 輔助會造成 擊中 的 攻擊 ，從被擊中的敵人身上觸發鮮血新星。
 飛鏢陷阱 
 碎釘破身 階級: 1
 輔助任何會造成 擊中 的技能。當受到被輔助技能 釘身 的目標被 擊中 時，也會 破壞其護甲 。
 飛鏢陷阱 
 壓抑怒火 階級: 5 (物品等級 55)
 輔助 攻擊 ，使其在 消耗 黑暗 時賦予 盛怒 。
 飛鏢陷阱 
 多重射擊 I 階級: 1
 輔助 投射物 技能，使其發射額外的 投射物 ，同時降低被輔助的技能的 攻擊 和施法速度，並減少其傷害。
 飛鏢陷阱 
 多重射擊 II 階級: 2 (物品等級 16)
 輔助 投射物 技能，使其發射額外的 投射物 ，同時降低被輔助的技能的 攻擊 和施法速度，並減少其傷害。
 飛鏢陷阱 
 新星投射物 階級: 2 (物品等級 16)
 輔助 投射物 技能，使其以環狀方式發射 投射物 ，但傷害較低。無法輔助從上方降下 投射物 的技能。
 飛鏢陷阱 
 投射物加速 階級: 1
 輔助 投射物 技能，使 投射物 的行進更為快速。
 飛鏢陷阱 
 相位 階級: 4 (物品等級 45)
 輔助 投射物 技能，使該 投射物 移動得更為快速，並使其不會與周遭敵人碰撞。
 飛鏢陷阱 
 強化命中 I 階級: 1
 輔助 攻擊 ，使其增加 命中 值。
 飛鏢陷阱 
 強化命中 II 階級: 3 (物品等級 33)
 輔助會 擊中 的 攻擊 ，使其增加 命中 且必定命中滿血的敵人。
 飛鏢陷阱 
 閃電同調 階級: 1
 輔助任何會 擊中 的技能，使其 獲得 閃電 傷害，但造成更少 冰冷 和 火焰 傷害。
 飛鏢陷阱 
 穿透 I 階級: 1
 輔助 投射物 技能，使其 投射物 會 穿透 一個目標，但穿透後會造成更少傷害。
 飛鏢陷阱 
 穿透 II 階級: 3 (物品等級 33)
 輔助 投射物 技能，使其投射物會 穿透 一個目標。
 飛鏢陷阱 
 穿透 III 階級: 5 (物品等級 55)
 輔助 投射物 技能，使其投射物會 穿透 目標且沒有數量上限，但每次穿透後都會失去傷害。
 飛鏢陷阱 
 奇襲 階級: 2 (物品等級 16)
 輔助任何會 擊中 的技能，使其 擊中 時 致盲 滿血的目標。
 飛鏢陷阱 
 致盲強度 階級: 5 (物品等級 55)
 輔助任何會 擊中 敵人的技能，增加其施加的 致盲 效果。
 飛鏢陷阱 
 連鎖 I 階級: 1
 輔助 投射物 技能和任何其它會 連鎖 的技能，使其造成額外 連鎖 次數。
 飛鏢陷阱 
 連鎖 II 階級: 2 (物品等級 16)
 輔助 投射物 技能和任何其它會 連鎖 的技能，使其造成額外 連鎖 次數。
 飛鏢陷阱 
 連鎖 III 階級: 5 (物品等級 55)
 輔助 投射物 技能和任何其它會 連鎖 的技能，使其造成額外 連鎖 次數。
 飛鏢陷阱 
 分裂 階級: 3 (物品等級 33)
 輔助 投射物 技能，使 投射物 分裂 。
 飛鏢陷阱 
 沉重投射物 I 階級: 1
 輔助 投射物 技能，使 投射物 的行進更為緩慢並造成更多傷害。
 飛鏢陷阱 
 沉重投射物 II 階級: 3 (物品等級 33)
 輔助 投射物 技能，使 投射物 的行進更為緩慢並造成更多傷害。
 飛鏢陷阱 
 感電 階級: 1
 輔助任何會 擊中 目標的技能，使其更容易施加 感電 。
 飛鏢陷阱 
 中毒 I 輔助任何會 擊中 的技能，有一定機率使目標 中毒 。
 飛鏢陷阱 
 中毒 II 輔助任何會 擊中 的技能，有一定機率使目標 中毒 。
 飛鏢陷阱 
 中毒 III 輔助任何會 擊中 的技能，有一定機率使目標 中毒 ，並對 流血 的目標造成更強力的 中毒 。
 飛鏢陷阱 
 癱瘓 階級: 2 (物品等級 16)
 輔助會 擊中 的 攻擊 ，使其 癱瘓 目標。
 飛鏢陷阱 
 持續感電 階級: 2 (物品等級 16)
 輔助任何會 擊中 目標或造成 感電 的技能，使其 感電 的頻率較低，但持續時間更長。
 飛鏢陷阱 
 近身戰 I 階級: 3 (物品等級 33)
 輔助會 擊中 的 攻擊 ，使其根據目標與你的距離遠近，對目標造成更多傷害。
 飛鏢陷阱 
 近身戰 II 階級: 5 (物品等級 55)
 輔助會 擊中 的 攻擊 ，使其根據目標與你的距離遠近，對目標造成更多傷害。
 飛鏢陷阱 
 超載增幅 階級: 4 (物品等級 45)
 輔助任何會 擊中 目標的技能，提升其 感電 效果但也會反射給你。
 飛鏢陷阱 
 神經超載 階級: 3 (物品等級 33)
 輔助任何會 擊中 的技能。當附近目標 可觸電 時會被標記，以被輔助的技能擊中被標記的目標會對其造成 觸電 。
 飛鏢陷阱 
 腐蝕 階級: 1
 輔助任何會 擊中 的技能，造成 中毒 並且會 破壞 目標的 護甲 。無法輔助會 消耗 完全 護甲 破壞的技能。
 飛鏢陷阱 
 爆裂瘟疫 階級: 2 (物品等級 16)
 輔助任何會 擊中 的技能，使其造成 中毒 的目標會隨時間經過累積疫源，並在死亡時引起疫源爆發。無法輔助由 召喚物 使用的技能。
 飛鏢陷阱 
 電刑 階級: 2 (物品等級 16)
 輔助任何會 擊中 的技能，使被輔助技能造成的 閃電 傷害可以施加 觸電 。
 飛鏢陷阱 
 伊歐涅的雷霆 輔助任何會 擊中 的技能，使被輔助技能造成的 閃電 傷害可以施加 觸電 ，但無法施加 感電 。於 觸電 時被擊殺的目標會爆炸，造成等同於一部分生命的 閃電 傷害。
 飛鏢陷阱 
 封鎖 輔助任何會 擊中 的技能，當目標與你的距離越近，技能造成的 釘身 累積更高。
 飛鏢陷阱 
 釘身 階級: 1
 輔助任何會 擊中 目標的技能，使其 物理 傷害可以 釘身 ，但無法再 暈眩 目標。
 飛鏢陷阱 
 釘身 II 輔助任何會 擊中 目標的技能，使其 物理 傷害可以 釘身 ，但無法再 暈眩 目標，同時賦予對於 受禁錮 目標的 暴擊率 。
 飛鏢陷阱 
 釘身 III 輔助任何會 擊中 目標的技能，使其 物理 傷害可以 釘身 ，但無法再 暈眩 目標。被輔助的技能的 釘身 累積會減少，但 釘身 持續時間大幅延長。
 飛鏢陷阱 
 懸賞 階級: 2 (物品等級 16)
 輔助任何會 擊中 目標的技能，使其擊殺的目標也會賦予 藥劑 和 護符 充能。
 飛鏢陷阱 
 懸賞 II 輔助任何會 擊中 目標的技能，使得擊殺的目標也會賦予更多 藥劑 和 護符 充能。
 飛鏢陷阱 
 魔力恩惠 輔助會 擊中 目標的技能，使其擊殺的目標賦予更多的魔力藥劑充能。
 飛鏢陷阱 
 生命恩惠 輔助會 擊中 目標的技能，使其擊殺的目標賦予更多的生命藥劑充能。
 飛鏢陷阱 
 生命吸取 階級: 1
 輔助任何會 擊中 的技能，在 撲殺 目標時恢復生命。
 飛鏢陷阱 
 魂魄吸取 階級: 3 (物品等級 33)
 輔助任何會 擊中 的技能，在 撲殺 目標時恢復魔力。
 飛鏢陷阱 
 亢奮 階級: 1
 輔助由自身使用或 觸發 的傷害性技能。使用被輔助的技能對目標造成 感電 或 觸電 時，會使你在短時間內以 閃電 灌注自身的傷害。
 飛鏢陷阱 
 遞增之毒 階級: 1
 輔助任何會 擊中 的技能，使其能在目標身上施加額外一層[中毒]，但會縮短 中毒 的持續時間。
 飛鏢陷阱 
 閃電曝曬 階級: 4 (物品等級 45)
 輔助任何會 擊中 的技能，使其施加 感電 時造成 曝曬 。
 飛鏢陷阱 
 致命毒藥 I 階級: 2 (物品等級 16)
 輔助任何會 擊中 的技能，使其造成更少傷害，但造成更強力的 中毒 。
 飛鏢陷阱 
 致命毒藥 II 階級: 4 (物品等級 45)
 輔助任何會 擊中 的技能，使其造成更少傷害，但造成更強效的 中毒 。
 飛鏢陷阱 
 極速苦痛 I 階級: 1
 輔助任何造成傷害的技能，使其造成更多持續傷害，但縮短其持續時間。
 飛鏢陷阱 
 極速苦痛 II 階級: 3 (物品等級 33)
 輔助任何造成傷害的技能，使其造成更多持續傷害，但縮短其持續時間。
 飛鏢陷阱 
 迅疾苦痛 階級: 5 (物品等級 55)
 輔助任何造成傷害的技能，使效果持續時間少於一秒的技能造成更多非 異常狀態 的持續傷害。
 飛鏢陷阱 
 緩速強度 階級: 1
 輔助任何技能，使得施加的 緩速 效果更強。
 飛鏢陷阱 
 撲殺 I 階級: 4 (物品等級 45)
 輔助會 擊中 的 攻擊 技能，使其 撲殺 擊中 的 稀有和傳奇 目標。
 飛鏢陷阱 
 撲殺 II 階級: 5 (物品等級 55)
 輔助會 擊中 的 攻擊 技能，使其 撲殺 擊中 的 稀有和傳奇 目標，並增加其 撲殺 目標的門檻。
 飛鏢陷阱 
 遠程射擊 I 階級: 2 (物品等級 16)
 輔助 攻擊 ，使其在遠處造成更多傷害。
 飛鏢陷阱 
 遠程射擊 II 階級: 3 (物品等級 33)
 輔助 攻擊 ，使其在遠處造成更多傷害。
 飛鏢陷阱 
 破壞姿態 階級: 3 (物品等級 33)
 輔助 攻擊 ，使其對完全 護甲破壞 的目標造成 目眩 。
 飛鏢陷阱 
 冷卻時間恢復 I 階級: 3 (物品等級 33)
 輔助具冷卻時間的技能，增加其 冷卻時間恢復率 速度。無法輔助由 召喚物 使用的技能。
 飛鏢陷阱 
 冷卻時間恢復 II 階級: 4 (物品等級 45)
 輔助具冷卻時間的技能，增加其 冷卻時間恢復率 速度。無法輔助由 召喚物 使用的技能。
 飛鏢陷阱 
 彈射 I 階級: 2 (物品等級 16)
 輔助所有會創造 投射物 的技能，讓這些 投射物 在擊中地形時，有機會造成 連鎖 。
 飛鏢陷阱 
 彈射 II 階級: 4 (物品等級 45)
 輔助所有會創造 投射物 的技能，讓這些 投射物 在擊中地形時，有機會造成 連鎖 。
 飛鏢陷阱 
 彈射 III 輔助所有會創造 投射物 的技能，消耗額外的 投射物 ，讓這些 投射物 在擊中地形時造成 連鎖 ，並使其必定 穿透 。
 飛鏢陷阱 
 風暴之鏈 輔助 投射物 技能以及可 連鎖 的技能。當最初 擊中 一名 感電 的目標時，被輔助的技能必定會 連鎖 ，但被輔助的技能本身無法施加 感電 。無法輔助不會 連鎖 的技能。
 飛鏢陷阱 
 疾病 輔助會 擊中 的技能，使被輔助的技能造成 流血 的基礎機率改為套用至 中毒 的基礎機率，並使 中毒 的基礎機率改為套用至 流血 機率。
 飛鏢陷阱 
 撤退 I 階級: 1
 輔助會生成 投射物 的技能。若你在過去八秒內以 近戰 擊中 ，被輔助技能的 投射物 便會造成更多傷害，但技能自身無法造成 近戰 傷害。
 飛鏢陷阱 
 撤退 II 階級: 3 (物品等級 33)
 輔助會生成 投射物 的技能。若你在過去八秒內以 近戰 擊中 ，被輔助技能的 投射物 便會造成更多傷害，但技能自身無法造成 近戰 傷害。
 飛鏢陷阱 
 撤退 III 階級: 5 (物品等級 55)
 輔助會生成 投射物 的技能。若你 近期 以 近戰 擊中 ，被輔助技能的 投射物 便會造成更多傷害，但技能自身無法造成 近戰 傷害。
 飛鏢陷阱 
 憐憫 輔助由自身使用或 觸發 、會造成 傷害性擊中 的技能。若你在施加被輔助的技能時有 異常狀態 ，輔助技能便會造成更強的對應 異常狀態 ，同時移除其對你造成的 異常狀態 。
 飛鏢陷阱 
 偷襲 輔助會造成傷害性 擊中 的技能。被輔助的技能對被 致盲 的目標更容易造成 暴擊 ，並會對被 致盲 的目標造成更高的 暴擊 傷害，但本身無法造成 致盲 。
 飛鏢陷阱 
 狂亂反擊 階級: 2 (物品等級 16)
 輔助由自身使用或 觸發 、且會 擊中 的 攻擊 技能，使其在 擊中 時 消耗 受招架 減益效果 ，來賦予你一個 狂怒球 。無法輔助原本就會 消耗 受招架 減益效果 的技能。
 飛鏢陷阱 
 穿刺 階級: 4 (物品等級 45)
 輔助會 擊中 的 攻擊 ，使其在 擊中 時造成 穿刺 ，但無法抽取 穿刺 。
 飛鏢陷阱 
 混合劑 輔助任何會 擊中 的技能。由這些 擊中 造成的 流血 對 中毒 目標具有更強的效果，且由被輔助的技能對 流血 目標造成的 中毒 具有更強的效果。
 飛鏢陷阱 
 能量抑制 階級: 2 (物品等級 16)
 輔助由你自己使用或 觸發 的任何技能，若你擁有 能量球 ，則會使其造成更多傷害，但會防止其消耗 能量球 。無法輔助需要 能量球 才能使用的技能。
 飛鏢陷阱 
 凍結怨恨 階級: 2 (物品等級 16)
 輔助會 擊中 的技能，使其在對 冰凍 目標造成 致命一擊 時 觸發 寒冰碎片 。無法輔助由 召喚物 或 圖騰 使用的技能。
 飛鏢陷阱 
 神主的掌握 輔助 投射物 和任何可以 連鎖 的技能，使他們 連鎖 更多次。
 飛鏢陷阱 
 托沃的寧靜 輔助會造成 傷害型擊中 的技能，賦予其額外 混沌 傷害，並使 混沌 傷害 貢獻 至 冰凍累積 。
 飛鏢陷阱 
 萊基亞塔的流動 輔助會造成 傷害型擊中 的技能，使其 擊中 將目標 元素抗性 視為顛倒。
 飛鏢陷阱 
 特卡蒂的憤怒 輔助會 擊中 的技能。你的 盛怒 越高，被輔助的技能施加的 中毒 造成傷害的速度越快。
 飛鏢陷阱 
 艾爾卡莉之慾 輔助任何可以 擊中 目標的技能，目標身上越多 中毒 效果，使其造成的傷害逐漸提高。
 飛鏢陷阱 
 西里的牽引 輔助 弓 攻擊 技能，使其發射額外的 投射物 ，但減少其 攻擊 與 投射物 速度。
 飛鏢陷阱 
 放大增幅 階級: 2 (物品等級 16)
 輔助任何會 擊中 目標的技能，使其 感電 更加有效。
 飛鏢陷阱 
 活靶 階級: 3 (物品等級 33)
 輔助任何會造成 擊中 的技能。被輔助技能 釘身 的目標在受到 釘身 期間增加承受的 物理 傷害。
 飛鏢陷阱 
 割除 階級: 3 (物品等級 33)
 輔助會造成 擊中 的 攻擊 。被輔助的技能在 擊中 時會額外抽取一層 穿刺 。
 飛鏢陷阱 
 冰冷同調 階級: 1
 輔助任何會 擊中 的技能，使其 獲得 冰冷 傷害，但造成更少 火焰 和 閃電 傷害。
 飛鏢陷阱 
 超暴擊 階級: 3 (物品等級 33)
 輔助任何會 擊中 敵人的技能，使其 暴擊 造成更多傷害，但降低 暴擊 率。
 飛鏢陷阱 
 魔力偷取 階級: 2 (物品等級 16)
 輔助會 擊中 的 攻擊 ，使其 物理 傷害 偷取 魔力。
 飛鏢陷阱 
 歐辛的誓言 輔助任何會 擊中 敵人的技能，使其 魔力偷取 基於 元素 傷害而不是 物理 傷害。
 飛鏢陷阱 
 混沌同調 階級: 3 (物品等級 33)
 輔助會 擊中 敵人的技能，使其 獲得 混沌 傷害，但消耗更多魔力。
 飛鏢陷阱 
 霜咬 I 階級: 1
 輔助由你自身使用或 觸發 的傷害性技能與 戰吼 。使用被輔助技能 冰凍 目標時，會獲得一個短暫以 冰冷 灌注你傷害的 增益 。
 飛鏢陷阱 
 霜咬 II 階級: 3 (物品等級 33)
 輔助由你自身使用或 觸發 的傷害性技能與 戰吼 。使用被輔助技能 冰凍 目標時，會獲得一個短暫以 冰冷 灌注你傷害的 增益 。
 飛鏢陷阱 
 瓦特爾的復仇 輔助由自身使用或 觸發 、且可以 擊中 的 攻擊 和 戰吼 技能。以被輔助的技能 冰凍 一名敵人會短暫的以 冰冷 傷害強化自身和友方，持續一段時間。
 飛鏢陷阱 
 冰凍 階級: 2 (物品等級 16)
 輔助任何會 擊中 的技能，使其能更有效地 冰凍 目標。
 飛鏢陷阱 
 元素專注 階級: 3 (物品等級 33)
 輔助任何會 擊中 目標的技能，使其造成更高的 元素傷害 ，但無法造成 元素異常狀態 。
 飛鏢陷阱 
 燐火 階級: 2 (物品等級 16)
 輔助任何會 擊中 目標的技能，在短暫延遲後將其造成的 點燃 擴散 至附近的目標。
 飛鏢陷阱 
 凋零之觸 階級: 1
 輔助任何會 擊中 的技能，使其有一定機率在 擊中 時為目標施加 凋零 。
 飛鏢陷阱 
 冰霜匯聚 階級: 2 (物品等級 16)
 輔助任何會 擊中 目標的技能，使其在 冰凍 目標周圍創造出數道 冰緩地面 。
 飛鏢陷阱 
 電擊虹吸 輔助任何會 擊中 的技能，使其擊殺 感電 目標時恢復 能量護盾 。
 飛鏢陷阱 
 感電傳導 I 階級: 2 (物品等級 16)
 輔助任何會 擊中 的技能，使你在 感電 一名目標時，有一定機率同時 感電 附近的目標。
 飛鏢陷阱 
 感電傳導II 輔助任何會 擊中 的技能，使你在 感電 一名目標時，有一定機率同時 感電 附近的目標。總是 感電 濕透 的目標。
 飛鏢陷阱 
 深度冰凍 階級: 1
 輔助任何會 擊中 目標的技能，使其造成的 冰凍 持續時間延長。
 飛鏢陷阱 
 精確暴擊 輔助任何會 擊中 目標的技能，使其較常 暴擊 ，但造成更少的 暴擊 傷害。
 飛鏢陷阱 
 霜火 階級: 3 (物品等級 33)
 輔助任何會 擊中 的技能，在 點燃 一名 冰凍 目標時 消耗 所有 冰凍 ，以強化該 點燃 的效果。無法輔助會 消耗 冰凍 或 點燃 的技能。
 飛鏢陷阱 
 烈風暴 階級: 3 (物品等級 33)
 輔助任何會 擊中 目標的技能。受到被輔助的技能 感電 的目標，在承受 點燃 造成的 火焰 傷害時，會承受額外 閃電 傷害。
 飛鏢陷阱 
 刺骨冰霜 I 階級: 3 (物品等級 33)
 輔助任何會 擊中 的技能，使其對 冰凍 的目標造成更多傷害，但消耗其 冰凍 狀態。無法輔助本身就已經會 消耗 冰凍 的技能。
 飛鏢陷阱 
 刺骨冰霜 II 階級: 5 (物品等級 55)
 輔助任何會 擊中 的技能，使其對 冰凍 的目標造成更多傷害但消耗他們的 冰凍 狀態，並改為 冰緩 他們。無法輔助本身就已經會消耗 冰凍 的技能。
 飛鏢陷阱 
 火熱死寂 階級: 2 (物品等級 16)
 輔助會造成 擊中 的任何技能，使其造成 點燃 的目標在死亡時有機率發生爆炸。
 飛鏢陷阱 
 弱點感知 階級: 1
 輔助任何會 擊中 的技能，使其會對滿血的目標施加 暴擊弱點 。
 飛鏢陷阱 
 冰冷曝曬 階級: 4 (物品等級 45)
 輔助任何會 擊中 的技能，使其施加 冰凍 時造成 曝曬 。
 飛鏢陷阱 
 強力曝曬 階級: 2 (物品等級 16)
 輔助會對目標造成 曝曬 的技能，提高該施加 曝曬 的效果。
 飛鏢陷阱 
 崛起風暴 階級: 2 (物品等級 16)
 輔助會造成傷害的技能，使其在過去8秒內根據使用的每一種不同 元素 類型的技能，提高被輔助的技能所造成的 元素傷害 。不能輔助 召喚物 技能。
 飛鏢陷阱 
 骨片 階級: 2 (物品等級 16)
 飛鏢陷阱 
 罪的哀嘆 輔助可發射 投射物 的技能。當最初的 投射物 擊中 冰凍 的目標時，被輔助的技能的 投射物 必定會 分裂 ，但被輔助的技能本身不會累積 冰凍 。
 飛鏢陷阱 
 激怒 階級: 2 (物品等級 16)
 輔助 擊中 目標時可造成傷害的技能，使被輔助的技能的所有傷害 獲得 來源改為被視為 獲得 額外 冰冷 傷害。
 飛鏢陷阱 
 博弈射擊 階級: 3 (物品等級 33)
 輔助發射 投射物 、非以地面為目標的技能。來自被輔助的技能的 投射物 會隨機 分裂 、 連鎖 或 穿透 。
 飛鏢陷阱 
 靜電震盪 階級: 3 (物品等級 33)
 輔助會 擊中 的技能。以被輔助的技能 擊中 一名目標並使其 感電 或 觸電 時會 觸發 靜電震盪，使該目標成為 閃電 傷害的來源，向周朝目標持續發射脈衝。
 飛鏢陷阱 
 接地棒 階級: 3 (物品等級 33)
 輔助造成 擊中 的 攻擊 。當你以被輔助的技能 感電 敵人時，會對其施加接地棒 減益效果 。以 連鎖 的 閃電 束 擊中 受到接地棒影響的敵人時會 觸發 閃電爆裂。當敵人不再處於 感電 狀態時，接地棒效果會被移除。
 飛鏢陷阱 
 活體閃電 I 階級: 2 (物品等級 16)
 輔助會 擊中 的技能。當這些技能以 擊中 造成 閃電 傷害時，會 觸發 活體閃電以召喚數道活體閃電，並多次使用 對應 的活體電光技能。目標不會直接與這些閃電交戰，且可以穿過它們。無法輔助由 召喚物 使用的技能。
 飛鏢陷阱 
 活體閃電 II 階級: 4 (物品等級 45)
 輔助會 擊中 的技能。當這些技能以 擊中 造成 閃電 傷害時，會 觸發 活體閃電以召喚數道活體閃電，並多次使用 對應 的活體電光技能。目標不會直接與這些閃電交戰，且可以穿過它們。無法輔助由 召喚物 使用的技能。
 飛鏢陷阱 
 磁化電極 階級: 3 (物品等級 33)
 輔助會 擊中 的技能。當被輔助的技能 擊中 一名位於其他 被感電 或 觸電 目標周圍的目標時，會觸發電極裂隙，將周遭目標不斷吸入， 阻礙 他們並每隔一段時間造成 閃電 傷害。
 飛鏢陷阱 
 艾許的光芒 輔助會造成 傷害型擊中 的技能，賦予其額外 混沌 傷害，並使 混沌 傷害 貢獻 至 感電 。
 飛鏢陷阱 
 瓦拉什塔的祝福 輔助任何可以造成傷害的技能，使其根據過去幾秒內所使用的不同 號令 技能數量造成更多傷害。無法輔助由 召喚物 使用的技能。
 飛鏢陷阱 
 雷鳴湍流 階級: 1
 輔助會 擊中 的技能。以被輔助的技能 感電 或 觸電 一名目標時會 觸發 雷鳴湍流，向周遭 濕透 的目標發射 連鎖 閃電 投射物 。
 飛鏢陷阱 
 易碎鎧甲 階級: 3 (物品等級 33)
 輔助任何會 擊中 的技能。以受輔助技能 冰凍 目標會使其承受的 物理 傷害造成 護甲破壞 。以被輔助技能 完全破壞護甲 同時也會增加其承受來自 擊中 的 冰冷 傷害。
 飛鏢陷阱 
 實用魔法 階級: 3 (物品等級 33)
 輔助會 擊中 的技能。以被輔助的技能 沉重暈眩 目標時會在持續時間造成更多 法術 傷害。
 飛鏢陷阱 
 實用魔法 II 輔助會 擊中 的技能。以被輔助的技能 沉重暈眩 目標時會在持續時間造成更多 法術 傷害。
 飛鏢陷阱 
 元素穿透 輔助任何會 擊中 的技能，使這些 擊中 穿透 目標的 元素 抗性。
 飛鏢陷阱 
 釘身 階級: 2 (物品等級 16)
 輔助任何會 擊中 目標的技能，使其施加的 釘身 持續更久。
 飛鏢陷阱 
 觸電延長 階級: 3 (物品等級 33)
 輔助會造成 擊中 的任何技能，使其施加的 觸電 持續時間更長，並對目標施加 電斥 疊層，以提高其受到的 閃電傷害 。
 飛鏢陷阱 
 瑟薇拉的怨恨 輔助任何會 擊中 的技能，使其 消耗 目標身上的 冰凍 狀態以施加 腐化之血 。無法輔助本身已會 消耗 冰凍 的技能。
 飛鏢陷阱 
 禁忌祭者的再現 飛鏢陷阱 
 烏特雷的儀式 輔助具有冷卻時間的技能，使其使用時獲得 滿溢聖杯 。被輔助的技能在你的生命藥劑效果期間造成更多傷害，並在你的魔力藥劑效果期間獲得更高的魔力消耗 效用 。
 飛鏢陷阱 
 莫里根的洞察 輔助任何會 擊中 的技能，使其造成更多傷害，並在消耗目標身上的 冰凍 時觸發自然交換。無法輔助會 消耗 冰凍 的技能。
 飛鏢陷阱 
 震盪符文 輔助會 擊中 的 攻擊 ，使其在 沉重暈眩 時從目標位置處釋放一道符文震波。震波會消耗 符文保護 ，且不會在你沒有足夠 符文保護 時 觸發 。
 飛鏢陷阱 
 符文灌注 輔助你使用或自行 觸發 的 攻擊 ，使其消耗 符文保護 來使用，但會根據其 符文保護 消耗量造成額外 物理 傷害。不能輔助 引導 技能、 持續 技能或沒有消耗的技能。
 飛鏢陷阱 
 符文提取 輔助任何會造成傷害的技能。以被輔助的技能擊殺目標時，有機率掉落一個 維里西姆灌注 痕跡 。
 飛鏢陷阱 
 淨化烈焰 輔助任何會 擊中 目標的技能，使施加的 點燃 造成更多傷害，但技能會增加 符文保護 消耗。
 飛鏢陷阱 
 奧爾羅斯的傲慢 輔助由你自身使用或 觸發 、且會 擊中 的 攻擊 ，使其消耗 符文保護 來使用，但會根據其 符文保護 消耗量造成額外 物理 和 冰冷 傷害，並使 物理 傷害 貢獻 至 冰凍累積 。不能輔助 引導 技能、 持續 技能或沒有消耗的技能。
 飛鏢陷阱 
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
SkillGemAscendancyDartTraps "> 
 Dart Traps 
 Attack 
 Trigger , Projectile 
 Level: (1 — 20) 
 Cooldown Time: 0.30 s (6 Times) 
 Attack Damage: (40 — 116)% of base 
 Projectile Speed: 20 metres per Second 
 Requires: Level (1 — 90) 
 This skill is Triggered when your Hazards are activated, and fires Maiming and Poisoning darts in a cross pattern.
 Hits inflict Poison 
 Maim on Hit 
 Fires 4 Projectiles in a circle
 base is projectile [1] 
 display statset hide usage stats [1] 
 projectile uses contact position [1] 
 projectiles not offset [1] 
 projectiles travel at fixed height [1] 
 skill is release darts [1] 
 skill is triggered when your hazard triggers [1] 
 triggerable in any set [1] 
 Additional Effects From Quality: 
 (0 — 20) % increased Effect of Maim
 Skills can be managed in the Skills Panel.
 Show hidden stats 
 Recommended Support Gems /5 
 Tier Gems 
 1 Multishot I , Chain I , Brutality I 
 2 Chain II , Brutality II , Ricochet I 
 3 Cooldown Recovery I , Retreat II , Excision 
 4 Culling Strike I , Cooldown Recovery II , Ricochet II 
 5 Pure Brutality , Heft , Retreat III 
 From /1
 Target: The Lord's Labyrinth 
 Level Effect /40 
 Level Requires Level Base Damage ReleaseDartsPlayer 
 1 0 40% 40% 
 2 3 44% 44% 
 3 6 48% 48% 
 4 10 53% 53% 
 5 14 57% 57% 
 6 18 61% 61% 
 7 22 65% 65% 
 8 26 69% 69% 
 9 31 72% 72% 
 10 36 75% 75% 
 11 41 79% 79% 
 12 46 82% 82% 
 13 52 86% 86% 
 14 58 90% 90% 
 15 64 94% 94% 
 16 66 98% 98% 
 17 72 102% 102% 
 18 78 107% 107% 
 19 84 111% 111% 
 20 90 116% 116% 
 21 121% 121% 
 22 126% 126% 
 23 131% 131% 
 24 137% 137% 
 25 143% 143% 
 26 149% 149% 
 27 155% 155% 
 28 161% 161% 
 29 168% 168% 
 30 175% 175% 
 31 182% 182% 
 32 190% 190% 
 33 198% 198% 
 34 206% 206% 
 35 215% 215% 
 36 224% 224% 
 37 234% 234% 
 38 243% 243% 
 39 254% 254% 
 40 264% 264% 
 Acronym
 Hit , Trigger , Projectile , Maim , Poison , Hits , Hazard 
 Id
 AscendancyReleaseDarts
 BaseType 
 Dart Traps
 Class 
 Skill Gems 
 TargetTypes
 Ground
 Type
 Attack, Hit, Projectile, Triggerable, Triggered, InbuiltTrigger, Cooldown, AttackInPlace, NoAttackOrCastTime
 ItemType
 Metadata/Items/Gems/SkillGemAscendancyDartTraps
 ActiveSkillsCode
 release_darts
 Supported By /206 
 Fire Attunement Tier: 1
 Supports any Skill that Hits , causing it to Gain Fire damage but deal less Cold and Lightning damage.
 Dart Traps 
 Efficiency I Tier: 1
 Supports any Skill with a cost, making it cost less to use. Cannot Support Skills which reserve Spirit .
 Dart Traps 
 Efficiency II Tier: 4 (Item Level 45)
 Supports any Skill with a cost, making it cost less to use. Cannot Support Skills which reserve Spirit .
 Dart Traps 
 Knockback Tier: 3 (Item Level 33)
 Supports any Skill that Hits , causing it to Knock Back targets.
 Dart Traps 
 Life Leech I Tier: 2 (Item Level 16)
 Supports Attacks that Hit , causing their Physical damage to Leech Life.
 Dart Traps 
 Life Leech II Tier: 3 (Item Level 33)
 Supports Attacks that Hit , causing their Physical damage to Leech Life.
 Dart Traps 
 Life Leech III Tier: 5 (Item Level 55)
 Supports Attacks that Hit , causing their Physical damage to Leech Life and preventing Leech gained this way from being removed at full Life.
 Dart Traps 
 Fire Penetration II Supports any Skill that Hits , making those Hits ignore the target's Fire resistance.
 Dart Traps 
 Bleed I Supports any Skill that Hits , giving it a chance to inflict Bleeding .
 Dart Traps 
 Bleed II Supports any Skill that Hits , giving it a chance to inflict Bleeding .
 Dart Traps 
 Bleed III Supports any Skill that Hits , causing it to inflict Bleeding .
 Dart Traps 
 Bleed IV Supports any Skill that Hits , causing it to deal more Melee Physical damage to Bleeding targets, but be unable to inflict Bleeding itself. Supported Skills also inflict Incision on Hit .
 Dart Traps 
 Immolate Tier: 3 (Item Level 33)
 Supports Attacks , granting them extra Fire Damage against Ignited enemies but making them unable to Ignite enemies themselves.
 Dart Traps 
 Brutality I Tier: 1
 Supports any Skill that deals damage, boosting its Physical damage at the expense of all other Damage Types .
 Dart Traps 
 Brutality II Tier: 2 (Item Level 16)
 Supports any Skill that deals damage, boosting its Physical damage at the expense of all other Damage Types .
 Dart Traps 
 Pure Brutality Tier: 5 (Item Level 55)
 Supports any Skill that deals damage, boosting its Physical damage at the expense of all other Damage Types .
 Dart Traps 
 Lifetap Tier: 2 (Item Level 16)
 Supports any Skill, turning its Mana cost into a Life cost. Cannot Support Skills which reserve Spirit .
 Dart Traps 
 Atalui's Bloodletting Supports any Skill, turning a portion of its Mana cost into a Life cost. Supported Skills also Gain a portion of their Life cost as extra Physical damage. Cannot Support Skills which reserve Spirit .
 Dart Traps 
 Execute I Tier: 1
 Supports any Skill that Hits , causing it to deal more damage against targets on Low Life .
 Dart Traps 
 Execute II Tier: 4 (Item Level 45)
 Supports any Skill that Hits , causing it to deal more damage against targets on Low Life .
 Dart Traps 
 Execute III Tier: 5 (Item Level 55)
 Supports any Skill that Hits , causing it to deal more damage against targets on Low Life , as well as dealing more damage while you are on Low Life .
 Dart Traps 
 Ignite I Tier: 1
 Supports any Skill that Hits , making it more likely to Ignite and causing inflicted Ignites to deal their damage more quickly.
 Dart Traps 
 Ignite II Tier: 3 (Item Level 33)
 Supports any Skill that Hits , making it more likely to Ignite and causing inflicted Ignites to deal their damage more quickly.
 Dart Traps 
 Ignite III Tier: 5 (Item Level 55)
 Supports any Skill that Hits , making it more likely to Ignite and causing inflicted Ignites to deal their damage more quickly.
 Dart Traps 
 Searing Flame I Tier: 2 (Item Level 16)
 Supports any Skill that Hits , causing inflicted Ignites to deal more damage but its Hits to deal less damage.
 Dart Traps 
 Searing Flame II Tier: 3 (Item Level 33)
 Supports any Skill that Hits , causing inflicted Ignites to deal more damage but its Hits to deal less damage.
 Dart Traps 
 Searing Flame III Tier: 4 (Item Level 45)
 Supports any Skill that Hits , causing inflicted Ignites to deal more damage but its Hits to deal less damage.
 Dart Traps 
 Eternal Flame I Tier: 1
 Supports any Skill that Hits , causing its Ignites to last longer.
 Dart Traps 
 Eternal Flame II Tier: 3 (Item Level 33)
 Supports any Skill that Hits , causing its Ignites to last longer.
 Dart Traps 
 Inferno Tier: 4 (Item Level 45)
 Supports any Skill that Hits , causing it to refresh Ignites on Critical Hit .
 Dart Traps 
 Exploit Weakness Tier: 2 (Item Level 16)
 Supports any Skill that Hits , causing it to deal more damage against targets with Broken Armour but preventing it from Breaking Armour itself. Cannot Support Skills that Consume Broken Armour .
 Dart Traps 
 Combustion Tier: 3 (Item Level 33)
 Supports Attacks Skills. Killing an enemy Ignited by Supported Skills imbues your Attacks with Fire damage for a short time.
 Dart Traps 
 Stun I Tier: 2 (Item Level 16)
 Supports any Skill that Hits , causing it to build up Stun more quickly.
 Dart Traps 
 Stun II Tier: 4 (Item Level 45)
 Supports any Skill that Hits , causing it to build up Stun more quickly.
 Dart Traps 
 Relentless Stun Tier: 5 (Item Level 55)
 Supports any Skill that Hits , causing it to build up Stun significantly more quickly, at the cost of damage.
 Dart Traps 
 Break Endurance Tier: 2 (Item Level 16)
 Supports Skills that Hit , causing the Skill to have a chance based on the target's Power to grant an Endurance Charge when Fully Breaking target Armour .
 Dart Traps 
 Armour Demolisher I Tier: 1
 Supports any Skill that Hits , causing Armour Break it inflicts to be stronger.
 Dart Traps 
 Armour Demolisher II Tier: 3 (Item Level 33)
 Supports any Skill that Hits , causing Armour Break it inflicts to be stronger.
 Dart Traps 
 Rageforged I Tier: 4 (Item Level 45)
 Supports any damaging Skill that you use or Trigger yourself, causing it to spend Rage to deal more damage. If you don't have enough Rage to spend, the damage bonus will not apply.
 Dart Traps 
 Rageforged II Tier: 5 (Item Level 55)
 Supports any damaging Skill that you use or Trigger yourself, causing it to spend Rage to deal more damage, with a chance to skip spending Rage while still benefitting as though it had. If you don't have enough Rage to spend, the damage bonus will not apply.
 Dart Traps 
 Armour Explosion Tier: 1
 Supports Attacks and Warcries that Hit , causing them to Trigger a Fiery Explosion when they Fully Break an enemy's Armour .
 Dart Traps 
 Armour Implosion Tier: 3 (Item Level 33)
 Supports Attacks and Warcries that Hit , causing them to Trigger an Implosion when they Hit an enemy with Fully Broken Armour but preventing it from Breaking Armour itself. Cannot Support Skills that Consume Broken Armour .
 Dart Traps 
 Fire Exposure Tier: 4 (Item Level 45)
 Supports any Skill that Hits , causing it to inflict Exposure when it inflicts Ignite 
 Dart Traps 
 Deep Cuts I Tier: 3 (Item Level 33)
 Supports any Skill that Hits , causing it to deal less damage but inflict more potent Bleeding .
 Dart Traps 
 Deep Cuts II Tier: 5 (Item Level 55)
 Supports any Skill that Hits , causing it to deal less damage but inflict more potent Bleeding .
 Dart Traps 
 Compound Fracture Tier: 3 (Item Level 33)
 Supports Skills that Hit . Supported Skills Aggravate Bleeding on Hitting Heavily Stunned targets.
 Dart Traps 
 Armour Break II Supports Skills that Hit , causing those Hits to Break Armour based on a portion of Physical damage dealt. On Fully Breaking Armour with Supported Skills, you have a chance to gain an Endurance Charge .
 Dart Traps 
 Armour Break III Supports Skills that Hit , causing those Hits to Break Armour based on a portion of Physical damage dealt. On Fully Breaking Armour with Supported Skills, you have a chance to gain an Endurance Charge .
 Dart Traps 
 Elemental Armament I Tier: 1
 Supports Attacks that Hit , causing them to deal more Elemental damage.
 Dart Traps 
 Elemental Armament II Tier: 2 (Item Level 16)
 Supports Attacks that Hit , causing them to deal more Elemental damage.
 Dart Traps 
 Elemental Confluence Tier: 5 (Item Level 55)
 Supports Attacks that Hit , causing them to deal more Elemental damage and to deal more damage for each Elemental Ailment on targets they Hit . Supported Skills cannot themselves inflict Elemental Ailments .
 Dart Traps 
 Heft Tier: 5 (Item Level 55)
 Supports Skills which deal damage, increasing the maximum Physical damage of their Hits .
 Dart Traps 
 Innocence's Ambition Supports Projectiles Skills. Initial Projectiles created by Supported Skills will always Pierce Ignited targets, but Supported Skills cannot inflict Ignite themselves.
 Dart Traps 
 Rusted Spikes Supports Skills which deal damage with Hits . When Supported Skills Pin a target, they also Aggravate Bleeding on that target.
 Dart Traps 
 Incision Supports Attacks that Hit . Supported Skills inflict Incision on Hit , which causes targets to be increasingly more likely to be inflicted with Bleeding . All Incision is removed from a target on inflicting it with Bleeding .
 Dart Traps 
 Enduring Impact I Tier: 1
 Supports any Skill that Hits , giving it a chance to grant an Endurance Charge when causing a Heavy Stun . 
 Dart Traps 
 Enduring Impact II Tier: 4 (Item Level 45)
 Supports any Skill that Hits , giving it a chance to grant an Endurance Charge when causing a Heavy Stun . 
 Dart Traps 
 Xoph's Pyre Supports Skills that Hit , granting extra Chaos damage and causing Chaos damage to Contribute to Ignite .
 Dart Traps 
 Uul-Netol's Embrace Supports Skills that Hit , granting extra Chaos damage and causing Chaos damage to Break Armour .
 Dart Traps 
 Uhtred's Exodus Supports Skills which have levels, granting them many additional levels as long as no other Support Gems are Supporting the Skill.
 Dart Traps 
 Uhtred's Omen Supports Skills which have levels, granting them many additional levels as long as exactly one other Support Gem is Supporting the Skill.
 Dart Traps 
 Uhtred's Augury Supports Skills which have levels, granting them many additional levels as long as exactly two other Support Gems are Supporting the Skill.
 Dart Traps 
 Amanamu's Tithe Supports any Skill that Hits , granting an Abyssal Monster Modifier when it Culls a target.
 Dart Traps 
 Overpowering Fury Tier: 3 (Item Level 33)
 Supports damaging Skills and Warcries you use or Trigger yourself. Heavily Stunning a target with Supported Skills infuses your damage with Physical damage for a short time.
 Dart Traps 
 Open Wound Tier: 1
 Supports Attacks that Hit , causing targets to take increased Physical damage from all sources while inflicted with Bleeding from those skills.
 Dart Traps 
 Open Wound II Tier: 5 (Item Level 55)
 Supports Attacks that Hit , increasing the duration of Bleeding they inflict and making targets take increased Physical damage from all sources for as long as that Bleeding lasts.
 Dart Traps 
 Sevira's Devotion Supports Attacks that Hit , triggering Blood Nova from the struck enemy.
 Dart Traps 
 Breaking Pin Tier: 1
 Supports any Skill that Hits , causing targets Pinned by Supported Skills to also have their Armour Broken when Hit .
 Dart Traps 
 Inner Rage Tier: 5 (Item Level 55)
 Supports Attacks , causing them to grant Rage when Consuming Darkness .
 Dart Traps 
 Multishot I Tier: 1
 Supports Projectile Skills, making them fire extra Projectiles . Also lowers Attack and Cast speed of Supported Skills, as well as lessening their damage.
 Dart Traps 
 Multishot II Tier: 2 (Item Level 16)
 Supports Projectile Skills, making them fire extra Projectiles . Also lowers Attack and Cast speed of Supported Skills, as well as lessening their damage.
 Dart Traps 
 Nova Projectiles Tier: 2 (Item Level 16)
 Supports Projectile Skills, making them fire Projectiles in a circle. Does not Support Skills which rain down Projectiles from above.
 Dart Traps 
 Projectile Acceleration Tier: 1
 Supports Projectile Skills, making those Projectiles travel faster.
 Dart Traps 
 Phasing Tier: 4 (Item Level 45)
 Supports Projectile Skills, making those Projectiles travel faster, and causing them to not collide with nearby targets.
 Dart Traps 
 Heightened Accuracy I Tier: 1
 Supports Attacks that Hit , causing them to gain Accuracy .
 Dart Traps 
 Heightened Accuracy II Tier: 3 (Item Level 33)
 Supports Attacks that Hit , causing them to gain Accuracy , and never miss against targets on full Life.
 Dart Traps 
 Lightning Attunement Tier: 1
 Supports any Skill that Hits , causing it to Gain Lightning damage but deal less Cold and Fire damage.
 Dart Traps 
 Pierce I Tier: 1
 Supports Projectile Skills, making their Projectiles Pierce a target but deal less damage after doing so.
 Dart Traps 
 Pierce II Tier: 3 (Item Level 33)
 Supports Projectile Skills, making their Projectiles Pierce a target.
 Dart Traps 
 Pierce III Tier: 5 (Item Level 55)
 Supports Projectile Skills, making their Projectiles Pierce an unlimited number of targets, losing damage as they do so.
 Dart Traps 
 Surprise Attack Tier: 2 (Item Level 16)
 Supports any Skill that Hits , causing it to Blind on Hit against targets on full life.
 Dart Traps 
 Blinding Potency Tier: 5 (Item Level 55)
 Supports any Skill that Hits , causing Blind it inflicts to have increased effect.
 Dart Traps 
 Chain I Tier: 1
 Supports Projectile Skills and any other Skills that Chain , causing them to Chain additional times.
 Dart Traps 
 Chain II Tier: 2 (Item Level 16)
 Supports Projectile Skills and any other Skills that Chain , causing them to Chain additional times.
 Dart Traps 
 Chain III Tier: 5 (Item Level 55)
 Supports Projectile Skills and any other Skills that Chain , causing them to Chain additional times.
 Dart Traps 
 Fork Tier: 3 (Item Level 33)
 Supports Projectile Skills, making their Projectiles Fork .
 Dart Traps 
 Heavy Projectiles I Tier: 1
 Supports Projectile Skills, making those Projectiles travel more slowly but deal more damage.
 Dart Traps 
 Heavy Projectiles II Tier: 3 (Item Level 33)
 Supports Projectile Skills, making those Projectiles travel more slowly but deal more damage.
 Dart Traps 
 Shock Tier: 1
 Supports any Skill that Hits , making it more likely to Shock .
 Dart Traps 
 Poison I Supports any Skill that Hits , giving it a chance to Poison targets.
 Dart Traps 
 Poison II Supports any Skill that Hits , giving it a chance to Poison targets.
 Dart Traps 
 Poison III Supports any Skill that Hits , giving it a chance to Poison targets and causing it to inflict more powerful Poisons against Bleeding targets.
 Dart Traps 
 Maim Tier: 2 (Item Level 16)
 Supports Attacks that Hit , causing them to Maim targets.
 Dart Traps 
 Lasting Shock Tier: 2 (Item Level 16)
 Supports any Skill that Hits or inflicts Shock , causing its Shocks to be inflicted less often but last longer.
 Dart Traps 
 Close Combat I Tier: 3 (Item Level 33)
 Supports Attacks that Hit , causing them to deal more damage to targets based on how close they are to you.
 Dart Traps 
 Close Combat II Tier: 5 (Item Level 55)
 Supports Attacks that Hit , causing them to deal more damage to targets based on how close they are to you.
 Dart Traps 
 Overamplification Tier: 4 (Item Level 45)
 Supports any Skill that Hits , making its Shocks more effective but reflecting them back to you as well.
 Dart Traps 
 Neural Overload Tier: 3 (Item Level 33)
 Supports any Skill that Hits . Nearby targets are marked when they are Primed for Electrocution , and hitting a marked target with a Supported Skill will Electrocute them.
 Dart Traps 
 Corrosion Tier: 1
 Supports any Skill that Hits , causing Poison it applies to also Break target Armour . Cannot Support Skills that Consume Fully Broken Armour .
 Dart Traps 
 Bursting Plague Tier: 2 (Item Level 16)
 Supports any Skill that Hits , causing enemies it Poisons to gain Plague over time and explode in a Plague Burst on death. Cannot Support Skills used by Minions .
 Dart Traps 
 Electrocute Tier: 2 (Item Level 16)
 Supports any Skill that Hits , causing its Lightning damage to Electrocute targets.
 Dart Traps 
 Eonyr's Thunder Supports any Skill that Hits , causing its Lightning damage to Electrocute targets but preventing it from inflicting Shock . Targets slain while Electrocuted by Supported Skills explode, dealing a percentage of their maximum Life as Lightning damage.
 Dart Traps 
 Lockdown Supports any Skill that Hits , causing any Pin buildup it inflicts to be stronger the closer the target is to you.
 Dart Traps 
 Pin Tier: 1
 Supports any Skill that Hits , allowing its Physical damage to Pin targets but making it unable to Stun .
 Dart Traps 
 Pin II Supports any Skill that Hits , allowing its Physical damage to Pin targets but making it unable to Stun , as well as granting Critical Hit Chance against Immobilised targets.
 Dart Traps 
 Pin III Supports any Skill that Hits , allowing its Physical damage to Pin targets but making it unable to Stun . Pin buildup caused by Supported Skill is lessened, but Pin duration is significantly longer.
 Dart Traps 
 Bounty Tier: 2 (Item Level 16)
 Supports any Skill that Hits , causing enemies it kills to grant Flask and Charm charges.
 Dart Traps 
 Bounty II Supports any Skill that Hits , causing enemies it kills to grant more Flask and Charm charges.
 Dart Traps 
 Mana Bounty Supports any Skill that Hits , causing enemies it kills to grant more Mana Flask charges.
 Dart Traps 
 Life Bounty Supports any Skill that Hits , causing enemies it kills to grant more Life Flask charges.
 Dart Traps 
 Life Drain Tier: 1
 Supports any Skill that Hits , causing you to recover Life when it Culls a target.
 Dart Traps 
 Soul Drain Tier: 3 (Item Level 33)
 Supports any Skill that Hits , causing you to recover Mana when it
```
