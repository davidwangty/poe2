# 染疫齊射 / Pestilent Volley

> 來源 https://poe2db.tw/tw/Pestilent_Volley · 擷取 2026-12-21T01:09:50.628Z

**說明:** 向後跳躍並投擲多把飛刀，飛刀會刺入目標或地形並在短暫延遲後引爆。嵌入中毒敵人的飛刀會在同一區域創造毒霧，將該敵人身上效果最強的中毒以壞死劇毒的形式擴散。若毒霧被引爆技能擊中則將會引爆，產生火焰爆炸。

**Description:** Jump back and throw multiple knives, which stick into their target or terrain and explode after a short delay. Knives lodged in a Poisoned enemy create a Gas Cloud in the same area, Spreading the strongest Poison affecting the enemy the knife lodged in as Necrotic Poison. The cloud will explode if hit by a Detonator Skill, creating a fiery blast.

## 繁中內容

```text
SkillGemPestilentVolley "> 
 染疫齊射 
 攻擊 
 投射物 , 範圍效果 , 混沌 , 持續時間 , 遣散 
 階級: 3 
 等級: (3 — 20) 
 消耗: (13 — 68) 魔力 
 攻擊速度: 基礎的 75% 
 攻擊傷害: 基礎的 (24 — 62)% 
 投射物速度: 20 metres per Second 
 需求: 等級 (6 — 90) , (9 — 86) 敏捷 , (9 — 86) 智慧 
 需求: 匕首 
 向後跳躍並投擲多把飛刀，飛刀會刺入目標或地形並在短暫延遲後引爆。嵌入 中毒 敵人的飛刀會在同一區域創造毒霧，將該敵人身上效果最強的 中毒 以 壞死劇毒 的形式 擴散 。若毒霧被 引爆 技能擊中則將會引爆，產生火焰爆炸。
 投射物 
 引爆時間 為 0.6 秒
 發射 6 投射物 
 無法 連鎖 
 雙持時 時，
 投射物 會在兩把武器之間平均分配
 爆炸範圍為 0.6 公尺，若其
嵌入至一名 中毒 目標，則 +1 公尺
 base is projectile [1] 
 cannot poison [1] 
 check for targets between initiator and projectile source [1] 
 dual wielding distribute hand used for each projectiles [1] 
 projectile ballistic angle override [-12] 
 projectile ballistic gravity override [650] 
 projectile uses contact direction [1] 
 projectile uses contact position [1] 
 total projectile spread angle override [45] 
 來自品質的額外效果： 
 發射 +(0 — 2) 投射物 
 若嵌入至一名 中毒 目標，則 +(0 — 0.6) 公尺爆炸範圍 
 隱藏 
 引爆時間 為 0.6 秒
 發射 6 投射物 
 active skill base area of effect radius [6] 
 base is projectile [1] 
 cannot poison [1] 
 check for targets between initiator and projectile source [1] 
 dual wielding distribute hand used for each projectiles [1] 
 is area damage [1] 
 pestilent volley explosion radius + if target poisoned [10] 
 projectile ballistic angle override [-12] 
 projectile ballistic gravity override [650] 
 projectile uses contact direction [1] 
 projectile uses contact position [1] 
 total projectile spread angle override [45] 
 毒霧 
 每秒獲得 20 %更多範圍，至多 80 %
 雲霧持續時間為 8 秒
 使目標身上最大的 中毒 擴散 為 壞死劇毒 至毒霧中的敵人
 active skill base area of effect radius [6] 
 base is projectile [1] 
 check for targets between initiator and projectile source [1] 
 display skill poisons without hit [1] 
 display statset hide usage stats [1] 
 display statset no hit damage [1] 
 dual wielding distribute hand used for each projectiles [1] 
 is area damage [1] 
 pestilent volley explosion radius + if target poisoned [10] 
 projectile ballistic angle override [-12] 
 projectile ballistic gravity override [650] 
 projectile uses contact direction [1] 
 projectile uses contact position [1] 
 total projectile spread angle override [45] 
 毒霧爆炸 
 攻擊傷害: (268 — 898)% 
 將 100 %的 物理 傷害 轉換 為 火焰 傷害
 active skill base area of effect radius [6] 
 base is projectile [1] 
 cannot poison [1] 
 check for targets between initiator and projectile source [1] 
 display statset hide usage stats [1] 
 dual wielding distribute hand used for each projectiles [1] 
 is area damage [1] 
 pestilent volley explosion radius + if target poisoned [10] 
 projectile ballistic angle override [-12] 
 projectile ballistic gravity override [650] 
 projectile uses contact direction [1] 
 projectile uses contact position [1] 
 total projectile spread angle override [45] 
 可以在技能面板管理技能。
 Pestilent Volley
 Show hidden stats 
 Recommended Support Gems /5 
 階級 寶石 
 1 疾速攻擊 I , 瀆神 
 2 癱瘓 , 易怒 I , 進逼地面 
 3 混沌同調 , 審慎 , 毒蛇之霧 
 4 疾速攻擊 II , 長引線 I , 打帶跑 
 5 混沌專精 , 長引線 II , 撤退 III 
 來自 /1
 未切割的技能寶石（等級 3） 
 Level Effect /38 
 等級 Requires 等級 智慧 敏捷 魔力 Base Damage 投射物 毒霧爆炸 
 3 6 9 9 13 24% 24% 268% 
 4 10 13 13 15 26% 26% 294% 
 5 14 17 17 17 28% 28% 319% 
 6 18 20 20 19 31% 31% 346% 
 7 22 24 24 21 33% 33% 373% 
 8 26 28 28 23 35% 35% 400% 
 9 31 32 32 26 36% 36% 425% 
 10 36 37 37 29 38% 38% 452% 
 11 41 41 41 31 40% 40% 481% 
 12 46 46 46 35 42% 42% 513% 
 13 52 51 51 38 44% 44% 548% 
 14 58 57 57 41 47% 47% 586% 
 15 64 62 62 45 49% 49% 627% 
 16 66 64 64 49 51% 51% 672% 
 17 72 70 70 53 54% 54% 721% 
 18 78 75 75 58 57% 57% 775% 
 19 84 80 80 62 59% 59% 834% 
 20 90 86 86 68 62% 62% 898% 
 21 73 65% 65% 968% 
 22 79 69% 69% 1042% 
 23 85 72% 72% 1123% 
 24 91 76% 76% 1210% 
 25 98 80% 80% 1303% 
 26 105 84% 84% 1404% 
 27 113 88% 88% 1513% 
 28 121 92% 92% 1629% 
 29 130 97% 97% 1755% 
 30 139 102% 102% 1891% 
 31 148 107% 107% 2037% 
 32 159 112% 112% 2195% 
 33 169 118% 118% 2364% 
 34 181 124% 124% 2547% 
 35 193 130% 130% 2744% 
 36 206 136% 136% 2956% 
 37 219 143% 143% 3185% 
 38 234 150% 150% 3431% 
 39 249 158% 158% 3696% 
 40 265 166% 166% 3982% 
 關鍵字
 Physical damage , Fire damage , 投射物 , 連鎖 , 中毒 , 獲得相當 , 引爆器 
 Id
 PestilentVolley
 BaseType 
 染疫齊射
 Class 
 技能寶石 
 TargetTypes
 地面
 Type
 攻擊, Hit, 範圍攻擊, 投射物, 玩家投射物, UsableWhileMoving, 混沌, DetonatesAfterTime, 持續時間, CreatesGroundEffect, Limit, 範圍, CreatesGasCloud, AttackInPlace
 ItemType
 Metadata/Items/Gems/SkillGemPestilentVolley
 ActiveSkillsCode
 pestilent_volley
 Version history /1 
 版本 Changes 
 1.0.0 - 全新技能： 染疫齊射 ：
 Supported By /271 
 火焰同調 階級: 1
 輔助任何會 擊中 的技能，使其 獲得 火焰 傷害，但造成更少 冰冷 和 閃電 傷害。
 染疫齊射 
 效率 I 階級: 1
 輔助任何擁有消耗的技能，使其使用所需的消耗減少。無法輔助保留 精魂 的技能。
 染疫齊射 
 效率 II 階級: 4 (物品等級 45)
 輔助任何技能，使其使用消耗減少。無法輔助保留 精魂 的技能。
 染疫齊射 
 擊退 階級: 3 (物品等級 33)
 輔助任何會 擊中 的技能，使其 擊退 目標。
 染疫齊射 
 生命偷取 I 階級: 2 (物品等級 16)
 輔助會 擊中 的 攻擊 ，使其 物理 傷害 偷取 生命。
 染疫齊射 
 生命偷取 II 階級: 3 (物品等級 33)
 輔助會 擊中 的 攻擊 ，使其 物理 傷害 偷取 生命。
 染疫齊射 
 生命偷取 III 階級: 5 (物品等級 55)
 輔助 攻擊 技能，使其 物理 傷害可以 偷取 生命，且此方法獲得的 偷取 不會在滿血時被移除。
 染疫齊射 
 火焰穿透 II 輔助任何會 擊中 敵人的技能，使 擊中 無視敵人的 火焰 抗性。
 染疫齊射 
 流血 I 輔助任何會 擊中 目標的技能，有一定機率造成 流血 。
 染疫齊射 
 流血 II 輔助任何會 擊中 目標的技能，有一定機率造成 流血 。
 染疫齊射 
 流血 III 輔助任何會 擊中 目標的技能，使其造成 流血 。
 染疫齊射 
 流血 IV 輔助任何會 擊中 的技能，使其對 流血 目標造成更多 近戰 物理 傷害，但自身無法造成 流血 。被輔助的技能也會在 擊中 時造成 切割 。
 染疫齊射 
 犧牲 階級: 3 (物品等級 33)
 輔助 攻擊 ，使它們對處於 點燃 狀態的敵人造成額外 火焰 傷害，但使它們自身無法 點燃 敵人。
 染疫齊射 
 野性殘暴 I 階級: 1
 輔助任何造成傷害的技能，犧牲所有其他 傷害類型 提高其 物理 傷害。
 染疫齊射 
 野性殘暴 II 階級: 2 (物品等級 16)
 輔助任何造成傷害的技能，犧牲所有其他 傷害類型 提高其 物理 傷害。
 染疫齊射 
 純粹殘暴 階級: 5 (物品等級 55)
 輔助任何造成傷害的技能，犧牲所有其他 傷害類型 來提升其 物理 傷害。
 染疫齊射 
 活栓 階級: 2 (物品等級 16)
 輔助任何技能，使其的魔力消耗轉換為消耗生命。無法輔助保留 精魂 的技能。
 染疫齊射 
 阿特路伊的出血 輔助任何技能，使其一部分的魔力消耗轉換為消耗生命。被輔助的技能會 獲得 相當於部分生命消耗的額外 物理 傷害。無法輔助保留 精魂 的技能。
 染疫齊射 
 處刑 I 階級: 1
 輔助任何會 擊中 的技能，使其對 貧血 目標造成更多傷害。
 染疫齊射 
 處刑 II 階級: 4 (物品等級 45)
 輔助任何會 擊中 目標的技能，使其對 貧血 目標造成更多傷害。
 染疫齊射 
 處刑 III 階級: 5 (物品等級 55)
 輔助任何會 擊中 目標的技能，使其對 貧血 目標造成更多傷害，且當你在 貧血狀態 時，會造成更多傷害。
 染疫齊射 
 縮短持續時間 I 階級: 1
 輔助任何具持續時間的技能，縮短其持續時間。
 染疫齊射 
 縮短持續時間 II 階級: 3 (物品等級 33)
 輔助任何具持續時間的技能，縮短其持續時間。
 染疫齊射 
 延長持續時間 I 階級: 1
 輔助任何具持續時間的技能，延長其持續時間。
 染疫齊射 
 延長持續時間 II 階級: 3 (物品等級 33)
 輔助任何具持續時間的技能，延長其持續時間。
 染疫齊射 
 點燃 I 階級: 1
 輔助任何會 擊中 目標的技能，使其更容易施加 點燃 並使施加於其的 點燃 造成傷害的速度更加快速。
 染疫齊射 
 點燃 II 階級: 3 (物品等級 33)
 輔助任何會 擊中 目標的技能，使其更容易施加 點燃 並使施加於其的 點燃 造成傷害的速度更加快速。
 染疫齊射 
 點燃 III 階級: 5 (物品等級 55)
 輔助任何會 擊中 目標的技能，使其更容易 點燃 並使造成的 點燃 更快造成傷害。
 染疫齊射 
 燒灼烈焰 I 階級: 2 (物品等級 16)
 輔助任何會 擊中 目標的技能，使 點燃 造成更高的傷害，但降低 擊中 造成的傷害。
 染疫齊射 
 燒灼烈焰 II 階級: 3 (物品等級 33)
 輔助任何會 擊中 目標的技能，使 點燃 造成更高的傷害，但降低 擊中 造成的傷害。
 染疫齊射 
 燒灼烈焰 III 階級: 4 (物品等級 45)
 輔助任何會 擊中 目標的技能，使其造成更多的 點燃 傷害，但更少 擊中 傷害。
 染疫齊射 
 永恆烈焰 I 階級: 1
 輔助任何會 擊中 的技能，使其造成的 點燃 持續時間更長。
 染疫齊射 
 永恆烈焰 II 階級: 3 (物品等級 33)
 輔助任何會 擊中 目標的技能，使其受到的 點燃 持續時間延長。
 染疫齊射 
 煉獄 階級: 4 (物品等級 45)
 輔助任何會 擊中 目標的技能，使其造成 暴擊 時刷新 點燃 效果。
 染疫齊射 
 攻其之弱 階級: 2 (物品等級 16)
 輔助任何會 擊中 的技能，使其對 護甲 遭破壞的目標造成更多傷害，但其本身無法 破壞護甲 。無法輔助會 消耗 護甲破壞 的技能。
 染疫齊射 
 燃燒 階級: 3 (物品等級 33)
 輔助 攻擊 技能。擊殺被受輔助技能 點燃 的敵人時，會在短時間內為你的 攻擊 灌注 火焰 傷害。
 染疫齊射 
 暈眩 I 階級: 2 (物品等級 16)
 輔助任何會 擊中 目標的技能，使其 暈眩 累積更快。
 染疫齊射 
 暈眩 II 階級: 4 (物品等級 45)
 輔助任何會 擊中 目標的技能，使其 暈眩 累積更快。
 染疫齊射 
 無情暈眩 階級: 5 (物品等級 55)
 輔助任何會 擊中 目標的技能，使其 暈眩 累積大幅加快但減少傷害。
 染疫齊射 
 打破忍耐 階級: 2 (物品等級 16)
 輔助任何會 擊中 的技能，使其會根據目標的 強度 在 完全破壞 目標的 護甲 時有機率獲得一顆 耐力球 。
 染疫齊射 
 護甲破壞者 I 階級: 1
 輔助任何技能，加強其 護甲破壞 效果。
 染疫齊射 
 護甲破壞者 II 階級: 3 (物品等級 33)
 輔助任何技能，加強其 護甲破壞 效果。
 染疫齊射 
 盛怒鍛造 I 階級: 4 (物品等級 45)
 輔助任何由自身使用或 觸發 的傷害技能，使其消耗 盛怒 來造成更多傷害。如果你的 盛怒 不足，則無法獲得傷害加成。
 染疫齊射 
 盛怒鍛造 II 階級: 5 (物品等級 55)
 輔助任何由自身使用或 觸發 的傷害技能，使其消耗 盛怒 來造成更多傷害。有一定機率在不消耗 盛怒 下，仍視為已消耗而獲得效益。如果你的 盛怒 不足以消耗，則無法獲得傷害加成。
 染疫齊射 
 護甲爆破 階級: 1
 輔助會 擊中 的 攻擊 和 戰吼 ，使其 完全破壞 目標的 護甲 時觸發 火焰 爆炸。
 染疫齊射 
 護甲內爆 階級: 3 (物品等級 33)
 輔助會造成 擊中 的 攻擊 和 戰吼 。當被輔助的技能 擊中 受到 完全破甲 的敵人時會 觸發 內爆，但會使其本身無法造成 護甲破壞 。無法輔助會 消耗 破甲 的技能。
 染疫齊射 
 火焰曝曬 階級: 4 (物品等級 45)
 輔助任何會 擊中 的技能，使其施加 點燃 時造成 曝曬 。
 染疫齊射 
 深度切割 I 階級: 3 (物品等級 33)
 輔助任何會 擊中 的技能，使其造成更少傷害，但造成更強力的 流血 。
 染疫齊射 
 深度切割 II 階級: 5 (物品等級 55)
 輔助任何會 擊中 目標的技能，使其造成更少傷害，但造成更強效的 流血 。
 染疫齊射 
 破裂累積 階級: 3 (物品等級 33)
 輔助會 擊中 的技能。被輔助的技能 擊中 沉重暈眩 的目標時，會 加劇 其身上的 流血 。
 染疫齊射 
 護甲破壞 II 輔助會 擊中 目標的技能，使 擊中 根據造成 物理傷害 的一部分造成 護甲破壞 。以被輔助的技能 完全破甲 時，你有機率會獲得一顆 耐力球 。
 染疫齊射 
 護甲破壞 III 輔助會 擊中 目標的技能，使 擊中 根據造成 物理傷害 的一部分造成 護甲破壞 。以被輔助的技能 完全破甲 時，你有機率獲得一顆 耐力球 。
 染疫齊射 
 元素武裝 I 階級: 1
 輔助會 擊中 的 攻擊 技能，使其造成更多 元素 傷害。
 染疫齊射 
 元素武裝 II 階級: 2 (物品等級 16)
 輔助 攻擊 ，使其造成更多 元素 傷害。
 染疫齊射 
 元素匯流 階級: 5 (物品等級 55)
 輔助會 擊中 的 攻擊 技能，使其根據 擊中 目標身上的 元素異常狀態 數量造成更多傷害。但被輔助的技能本身無法造成 元素異常狀態 。
 染疫齊射 
 長引線 I 階級: 4 (物品等級 45)
 輔助具有 引爆時間 的技能，使這些技能的 引爆時間 明顯延長、爆炸傷害明顯提高。
 染疫齊射 
 長引線 II 階級: 5 (物品等級 55)
 輔助具有 引爆時間 的技能，使這些技能的 引爆時間 明顯延長、爆炸傷害明顯提高。
 染疫齊射 
 分量 階級: 5 (物品等級 55)
 輔助造成傷害的技能，提高其 擊中 的最大 物理 傷害。
 染疫齊射 
 善的雄心 輔助可發射 投射物 的技能。最初由被輔助的技能生成的 投射物 必定會 穿透 點燃 的目標，但被輔助的技能本身無法施加 點燃 。
 染疫齊射 
 銹蝕尖刺 輔助 擊中 時會造成傷害的技能。當被輔助的技能 釘身 一名目標時，也會 加劇 該目標的 流血 。
 染疫齊射 
 調製 I 階級: 2 (物品等級 16)
 輔助由自身使用且會 擊中 的技能。被輔助的技能會消耗一定百分比的最大生命 藥劑 充能，並根據消耗的生命 藥劑 充能來造成更強力的 流血 效果。
 染疫齊射 
 調製 II 階級: 4 (物品等級 45)
 輔助由自身使用且會 擊中 的技能。被輔助的技能會消耗一定百分比的最大生命 藥劑 充能，並根據消耗的生命 藥劑 充能來造成更強力的 流血 效果。
 染疫齊射 
 持續地面 I 階級: 2 (物品等級 16)
 輔助會生成地面的技能，使生成的地面持續時間大幅延長。
 染疫齊射 
 持續地面 II 階級: 5 (物品等級 55)
 輔助會生成地面的技能，使生成的地面持續時間大幅延長，且只會在其持續時間結束後消失。
 染疫齊射 
 持續地面 III 輔助會生成地面的技能，使生成的地面持續時間大幅延長，同時降低受其影響目標的 冷卻時間恢復率 。被輔助的技能生成的地面只有在其持續時間結束後才會消失。
 染疫齊射 
 違抗 I 階級: 2 (物品等級 16)
 輔助由自身使用、且會 擊中 的 攻擊 技能。 若你被 包圍 ，被輔助的技能的 擊中 傷害很 幸運 。
 染疫齊射 
 違抗 II 階級: 5 (物品等級 55)
 輔助由自身使用的 攻擊 技能。 若你 被包圍 ，被輔助的技能的 擊中 傷害很 幸運 。
 染疫齊射 
 血晶 階級: 2 (物品等級 16)
 輔助由你自身使用、會造成 擊中 的 攻擊 技能。被輔助的技能無法施加 流血 ，且在 擊中 處於 流血 狀態的目標時會 觸發 血晶，發射出充滿鮮血的爆裂 碎片 。
 染疫齊射 
 無畏 輔助任何會 擊中 的技能。未保持靜止不動一段時間，被輔助的技能便無法使用，但你保持靜止的時間越久，其傷害便會逐漸增加。無法輔助具有冷卻時間，或另一種使用 條件 的技能。
 染疫齊射 
 切割 輔助會 擊中 的 攻擊 技能。被輔助的技能 擊中 時也會造成 切割 ，使目標更容易受到 流血 效果。造成 流血 時便會移除目標的所有 切割 效果。
 染疫齊射 
 易怒 I 階級: 2 (物品等級 16)
 輔助在經過一段時間後 引爆 的技能，縮短其 引爆 前的時間。
 染疫齊射 
 易怒 II 階級: 4 (物品等級 45)
 輔助在經過一段時間後 引爆 的技能，大幅縮短其 引爆 前的時間，但使其傷害減少。
 染疫齊射 
 堅忍 I 階級: 3 (物品等級 33)
 輔助由自身使用的 攻擊 技能。被輔助的技能會穩定地獲得更多傷害，直至達到上限。此傷害加成會在你使用閃避翻滾或 快行 技能時重置。
 染疫齊射 
 堅忍 II 階級: 5 (物品等級 55)
 輔助由自身使用的 攻擊 技能。被輔助的技能會穩定地獲得更多傷害，直至達到上限。此傷害加成會在你使用閃避翻滾或 快行 技能時重置。
 染疫齊射 
 堅忍衝擊 I 階級: 1
 輔助任何會 擊中 的技能，使其有機會在造成 沉重暈眩 時獲得一個 耐力球 。 
 染疫齊射 
 堅忍衝擊 II 階級: 4 (物品等級 45)
 輔助任何會 擊中 的技能，使其有機會在造成 沉重暈眩 時獲得一個 耐力球 。 
 染疫齊射 
 索伏的燃焰 輔助會造成 傷害型擊中 的技能，賦予其額外 混沌 傷害，並使 混沌 傷害 貢獻 至 點燃 。
 染疫齊射 
 烏爾尼多的擁抱 輔助會造成 傷害型擊中 的技能，賦予其額外 混沌 傷害，並使 混沌 傷害可以 護甲破壞 。
 染疫齊射 
 烏特雷的出走 輔助擁有等級的技能，若被輔助的技能沒有搭配其他輔助寶石，則賦予其許多額外等級。
 染疫齊射 
 烏特雷的徵兆 輔助可升級的技能，若被輔助的技能恰好搭配一顆其他輔助寶石，則賦予其額外等級。無法輔助無等級的技能。
 染疫齊射 
 烏特雷的占卜術 輔助可升級的技能，若被輔助的技能恰好搭配兩顆其他輔助寶石，則賦予其額外等級。無法輔助無等級的技能。
 染疫齊射 
 阿姆那姆的稅賦 輔助任何會 擊中 目標的技能，使其的 撲殺 一名目標時賦予你一條深淵怪物詞綴。
 染疫齊射 
 澤佛伊的惡名 輔助自身使用的 攻擊 和 戰吼 。被輔助的技能獲得 榮耀 消耗需求，且在你消耗生命施放技能時累積 榮耀 。被輔助的技能造成更多傷害，且顯著
的提升範圍效果。
 染疫齊射 
 壓倒性狂怒 階級: 3 (物品等級 33)
 輔助由你自身使用或 觸發 的傷害與 戰吼 技能。使用被輔助的技能對目標造成 沉重暈眩 時，你的傷害會在短時間內附帶 物理 傷害。
 染疫齊射 
 開放性傷口 階級: 1
 輔助會造成 擊中 的 攻擊 技能。使被該技能施加 流血 的目標，在受該 流血 影響期間增加來自所有來源的承受 物理 傷害。
 染疫齊射 
 開放性傷口 II 階級: 5 (物品等級 55)
 輔助會造成 擊中 的 攻擊 技能。延長該技能所施加的 流血 持續時間，且使被該技能施加 流血 的目標，在受該 流血 影響期間增加來自所有來源的承受 物理 傷害。
 染疫齊射 
 挖鑿 階級: 2 (物品等級 16)
 輔助會 擊中 的 攻擊 ，使其在施加 流血 時從目標身上割下血肉塊。
 染疫齊射 
 瑟薇拉的虔誠 輔助會造成 擊中 的 攻擊 ，從被擊中的敵人身上觸發鮮血新星。
 染疫齊射 
 碎釘破身 階級: 1
 輔助任何會造成 擊中 的技能。當受到被輔助技能 釘身 的目標被 擊中 時，也會 破壞其護甲 。
 染疫齊射 
 壓抑怒火 階級: 5 (物品等級 55)
 輔助 攻擊 ，使其在 消耗 黑暗 時賦予 盛怒 。
 染疫齊射 
 疾速攻擊 I 階級: 1
 輔助 攻擊 ，使 攻擊 加快。
 染疫齊射 
 疾速攻擊 II 階級: 4 (物品等級 45)
 輔助 攻擊 ，使 攻擊 加快。
 染疫齊射 
 多重射擊 I 階級: 1
 輔助 投射物 技能，使其發射額外的 投射物 ，同時降低被輔助的技能的 攻擊 和施法速度，並減少其傷害。
 染疫齊射 
 多重射擊 II 階級: 2 (物品等級 16)
 輔助 投射物 技能，使其發射額外的 投射物 ，同時降低被輔助的技能的 攻擊 和施法速度，並減少其傷害。
 染疫齊射 
 新星投射物 階級: 2 (物品等級 16)
 輔助 投射物 技能，使其以環狀方式發射 投射物 ，但傷害較低。無法輔助從上方降下 投射物 的技能。
 染疫齊射 
 投射物加速 階級: 1
 輔助 投射物 技能，使 投射物 的行進更為快速。
 染疫齊射 
 相位 階級: 4 (物品等級 45)
 輔助 投射物 技能，使該 投射物 移動得更為快速，並使其不會與周遭敵人碰撞。
 染疫齊射 
 強化命中 I 階級: 1
 輔助 攻擊 ，使其增加 命中 值。
 染疫齊射 
 強化命中 II 階級: 3 (物品等級 33)
 輔助會 擊中 的 攻擊 ，使其增加 命中 且必定命中滿血的敵人。
 染疫齊射 
 閃電同調 階級: 1
 輔助任何會 擊中 的技能，使其 獲得 閃電 傷害，但造成更少 冰冷 和 火焰 傷害。
 染疫齊射 
 穿透 I 階級: 1
 輔助 投射物 技能，使其 投射物 會 穿透 一個目標，但穿透後會造成更少傷害。
 染疫齊射 
 穿透 II 階級: 3 (物品等級 33)
 輔助 投射物 技能，使其投射物會 穿透 一個目標。
 染疫齊射 
 穿透 III 階級: 5 (物品等級 55)
 輔助 投射物 技能，使其投射物會 穿透 目標且沒有數量上限，但每次穿透後都會失去傷害。
 染疫齊射 
 奇襲 階級: 2 (物品等級 16)
 輔助任何會 擊中 的技能，使其 擊中 時 致盲 滿血的目標。
 染疫齊射 
 致盲強度 階級: 5 (物品等級 55)
 輔助任何會 擊中 敵人的技能，增加其施加的 致盲 效果。
 染疫齊射 
 連鎖 I 階級: 1
 輔助 投射物 技能和任何其它會 連鎖 的技能，使其造成額外 連鎖 次數。
 染疫齊射 
 連鎖 II 階級: 2 (物品等級 16)
 輔助 投射物 技能和任何其它會 連鎖 的技能，使其造成額外 連鎖 次數。
 染疫齊射 
 連鎖 III 階級: 5 (物品等級 55)
 輔助 投射物 技能和任何其它會 連鎖 的技能，使其造成額外 連鎖 次數。
 染疫齊射 
 分裂 階級: 3 (物品等級 33)
 輔助 投射物 技能，使 投射物 分裂 。
 染疫齊射 
 沉重投射物 I 階級: 1
 輔助 投射物 技能，使 投射物 的行進更為緩慢並造成更多傷害。
 染疫齊射 
 沉重投射物 II 階級: 3 (物品等級 33)
 輔助 投射物 技能，使 投射物 的行進更為緩慢並造成更多傷害。
 染疫齊射 
 感電 階級: 1
 輔助任何會 擊中 目標的技能，使其更容易施加 感電 。
 染疫齊射 
 中毒 I 輔助任何會 擊中 的技能，有一定機率使目標 中毒 。
 染疫齊射 
 中毒 II 輔助任何會 擊中 的技能，有一定機率使目標 中毒 。
 染疫齊射 
 中毒 III 輔助任何會 擊中 的技能，有一定機率使目標 中毒 ，並對 流血 的目標造成更強力的 中毒 。
 染疫齊射 
 癱瘓 階級: 2 (物品等級 16)
 輔助會 擊中 的 攻擊 ，使其 癱瘓 目標。
 染疫齊射 
 持續感電 階級: 2 (物品等級 16)
 輔助任何會 擊中 目標或造成 感電 的技能，使其 感電 的頻率較低，但持續時間更長。
 染疫齊射 
 氣勢 階級: 2 (物品等級 16)
 輔助任何由自身使用的傷害技能，若在使用技能時移動足夠的距離，則技能會造成更多傷害。傳送不會被計入移動的距離。
 染疫齊射 
 近身戰 I 階級: 3 (物品等級 33)
 輔助會 擊中 的 攻擊 ，使其根據目標與你的距離遠近，對目標造成更多傷害。
 染疫齊射 
 近身戰 II 階級: 5 (物品等級 55)
 輔助會 擊中 的 攻擊 ，使其根據目標與你的距離遠近，對目標造成更多傷害。
 染疫齊射 
 超載增幅 階級: 4 (物品等級 45)
 輔助任何會 擊中 目標的技能，提升其 感電 效果但也會反射給你。
 染疫齊射 
 神經超載 階級: 3 (物品等級 33)
 輔助任何會 擊中 的技能。當附近目標 可觸電 時會被標記，以被輔助的技能擊中被標記的目標會對其造成 觸電 。
 染疫齊射 
 衰敗 階級: 1
 輔助任何會 擊中 的技能，造成 中毒 並且會 破壞 目標的 護甲 。無法輔助會 消耗 [ArmourBreak|完全 護甲 破壞的技能。
 染疫齊射 
 爆裂瘟疫 階級: 2 (物品等級 16)
 輔助任何會 擊中 的技能，使其造成 中毒 的目標會隨時間經過累積疫源，並在死亡時引起疫源爆發。無法輔助由 召喚物 使用的技能。
 染疫齊射 
 過剩 I 階級: 1
 輔助那些同時只能擁有 有限 數量效果的技能，增加該 上限 ，但會縮短效果持續時間。僅適用於使用「 上限 」一詞的限制。
 染疫齊射 
 過剩 II 階級: 4 (物品等級 45)
 輔助那些同時只能擁有 有限 數量效果的技能，增加該 上限 ，但會縮短效果持續時間。僅適用於使用「 上限 」一詞的限制。
 染疫齊射 
 過剩 III 輔助同時只能擁有 有限 數量效果的技能，將 上限 增加至兩倍，但使用時會 詛咒 你自己。僅適用於使用「 上限 」一詞的限制。無法輔助 持續 技能。
 染疫齊射 
 電刑 階級: 2 (物品等級 16)
 輔助任何會 擊中 的技能，使被輔助技能造成的 閃電 傷害可以施加 觸電 。
 染疫齊射 
 伊歐涅的雷霆 輔助任何會 擊中 的技能，使被輔助技能造成的 閃電 傷害可以施加 觸電 ，但無法施加 感電 。於 觸電 時被擊殺的目標會爆炸，造成等同於一部分生命的 閃電 傷害。
 染疫齊射 
 封鎖 輔助任何會 擊中 的技能，當目標與你的距離越近，技能造成的 釘身 累積更高。
 染疫齊射 
 機動性 階級: 3 (物品等級 33)
 輔助移動時可使用的技能，讓你在使用時移動得更快。
 染疫齊射 
 釘身 階級: 1
 輔助任何會 擊中 目標的技能，使其 物理 傷害可以 釘身 ，但無法再 暈眩 目標。
 染疫齊射 
 釘身 II 輔助任何會 擊中 目標的技能，使其 物理 傷害可以 釘身 ，但無法再 暈眩 目標，同時賦予對於 受禁錮 目標的 暴擊率 。
 染疫齊射 
 釘身 III 輔助任何會 擊中 目標的技能，使其 物理 傷害可以 釘身 ，但無法再 暈眩 目標。被輔助的技能的 釘身 累積會減少，但 釘身 持續時間大幅延長。
 染疫齊射 
 懸賞 階級: 2 (物品等級 16)
 輔助任何會 擊中 目標的技能，使其擊殺的目標也會賦予 藥劑 和 護符 充能。
 染疫齊射 
 懸賞 II 輔助任何會 擊中 目標的技能，使得擊殺的目標也會賦予更多 藥劑 和 護符 充能。
 染疫齊射 
 魔力恩惠 輔助會 擊中 目標的技能，使其擊殺的目標賦予更多的魔力藥劑充能。
 染疫齊射 
 生命恩惠 輔助會 擊中 目標的技能，使其擊殺的目標賦予更多的生命藥劑充能。
 染疫齊射 
 生命吸取 階級: 1
 輔助任何會 擊中 的技能，在 撲殺 目標時恢復生命。
 染疫齊射 
 魂魄吸取 階級: 3 (物品等級 33)
 輔助任何會 擊中 的技能，在 撲殺 目標時恢復魔力。
 染疫齊射 
 亢奮 階級: 1
 輔助由自身使用或 觸發 的傷害性技能。使用被輔助的技能對目標造成 感電 或 觸電 時，會使你在短時間內以 閃電 灌注自身的傷害。
 染疫齊射 
 遞增之毒 階級: 1
 輔助任何會 擊中 的技能，使其能在目標身上施加額外一層[中毒]，但會縮短 中毒 的持續時間。
 染疫齊射 
 閃電曝曬 階級: 4 (物品等級 45)
 輔助任何會 擊中 的技能，使其施加 感電 時造成 曝曬 。
 染疫齊射 
 致命毒藥 I 階級: 2 (物品等級 16)
 輔助任何會 擊中 的技能，使其造成更少傷害，但造成更強力的 中毒 。
 染疫齊射 
 致命毒藥 II 階級: 4 (物品等級 45)
 輔助任何會 擊中 的技能，使其造成更少傷害，但造成更強效的 中毒 。
 染疫齊射 
 極速苦痛 I 階級: 1
 輔助任何造成傷害的技能，使其造成更多持續傷害，但縮短其持續時間。
 染疫齊射 
 極速苦痛 II 階級: 3 (物品等級 33)
 輔助任何造成傷害的技能，使其造成更多持續傷害，但縮短其持續時間。
 染疫齊射 
 迅疾苦痛 階級: 5 (物品等級 55)
 輔助任何造成傷害的技能，使效果持續時間少於一秒的技能造成更多非 異常狀態 的持續傷害。
 染疫齊射 
 緩速強度 階級: 1
 輔助任何技能，使得施加的 緩速 效果更強。
 染疫齊射 
 撲殺 I 階級: 4 (物品等級 45)
 輔助會 擊中 的 攻擊 技能，使其 撲殺 擊中 的 稀有和傳奇 目標。
 染疫齊射 
 撲殺 II 階級: 5 (物品等級 55)
 輔助會 擊中 的 攻擊 技能，使其 撲殺 擊中 的 稀有和傳奇 目標，並增加其 撲殺 目標的門檻。
 染疫齊射 
 遠程射擊 I 階級: 2 (物品等級 16)
 輔助 攻擊 ，使其在遠處造成更多傷害。
 染疫齊射 
 遠程射擊 II 階級: 3 (物品等級 33)
 輔助 攻擊 ，使其在遠處造成更多傷害。
 染疫齊射 
 破壞姿態 階級: 3 (物品等級 33)
 輔助 攻擊 ，使其對完全 護甲破壞 的目標造成 目眩 。
 染疫齊射 
 彈射 I 階級: 2 (物品等級 16)
 輔助所有會創造 投射物 的技能，讓這些 投射物 在擊中地形時，有機會造成 連鎖 。
 染疫齊射 
 彈射 II 階級: 4 (物品等級 45)
 輔助所有會創造 投射物 的技能，讓這些 投射物 在擊中地形時，有機會造成 連鎖 。
 染疫齊射 
 彈射 III 輔助所有會創造 投射物 的技能，消耗額外的 投射物 ，讓這些 投射物 在擊中地形時造成 連鎖 ，並使其必定 穿透 。
 染疫齊射 
 齊射 階級: 3 (物品等級 33)
 輔助由自身使用、會發射 投射物 的 攻擊 技能，使其隨時間獲得 封印 。使用時會破除 封印 ，使其發射額外 投射物 。被輔助的技能的 投射物 會朝隨機方向發射。無法輔助需要 連擊 、具有冷卻時間或已會獲得 封印 的技能。
 染疫齊射 
 終止 階級: 2 (物品等級 16)
 輔助由自身使用的 攻擊 。每次使用被輔助的技能會提高其 攻擊 速度，但在短時間內過於頻繁使用，便無法使用該技能。 持續 技能則會改為在使用期間週期性的獲得 攻擊 速度。
 染疫齊射 
 電壓 階級: 2 (物品等級 16)
 輔助由自身使用、且會 擊中 的 投射物 攻擊 技能。當你移動時，被輔助的技能會獲得電流充能，直至達到上限。使用時，被輔助的技能會消耗充能，獲得額外 閃電 傷害。
 染疫齊射 
 風暴之鏈 輔助 投射物 技能以及可 連鎖 的技能。當最初 擊中 一名 感電 的目標時，被輔助的技能必定會 連鎖 ，但被輔助的技能本身無法施加 感電 。無法輔助不會 連鎖 的技能。
 染疫齊射 
 疾病 輔助會 擊中 的技能，使被輔助的技能造成 流血 的基礎機率改為套用至 中毒 的基礎機率，並使 中毒 的基礎機率改為套用至 流血 機率。
 染疫齊射 
 過分擴張 輔助由自身使用、且會 擊中 的 攻擊 技能。被輔助的技能的 暴擊 會造成更多傷害，但 暴擊 一名目標會使自己短暫的 目眩 。
 染疫齊射 
 撤退 I 階級: 1
 輔助會生成 投射物 的技能。若你在過去八秒內以 近戰 擊中 ，被輔助技能的 投射物 便會造成更多傷害，但技能自身無法造成 近戰 傷害。
 染疫齊射 
 撤退 II 階級: 3 (物品等級 33)
 輔助會生成 投射物 的技能。若你在過去八秒內以 近戰 擊中 ，被輔助技能的 投射物 便會造成更多傷害，但技能自身無法造成 近戰 傷害。
 染疫齊射 
 撤退 III 階級: 5 (物品等級 55)
 輔助會生成 投射物 的技能。若你 近期 以 近戰 擊中 ，被輔助技能的 投射物 便會造成更多傷害，但技能自身無法造成 近戰 傷害。
 染疫齊射 
 無遠弗屆 輔助會在一定範圍造成傷害的 攻擊 技能。被輔助的技能會大幅增加範圍效果，但對附近目標擁有更少 命中 。
 染疫齊射 
 憐憫 輔助由自身使用或 觸發 、會造成 傷害性擊中 的技能。若你在施加被輔助的技能時有 異常狀態 ，輔助技能便會造成更強的對應 異常狀態 ，同時移除其對你造成的 異常狀態 。
 染疫齊射 
 偷襲 輔助會造成傷害性 擊中 的技能。被輔助的技能對被 致盲 的目標更容易造成 暴擊 ，並會對被 致盲 的目標造成更高的 暴擊 傷害，但本身無法造成 致盲 。
 染疫齊射 
 打帶跑 階級: 4 (物品等級 45)
 輔助由自身使用的 攻擊 技能。被輔助的技能只能在你移動一定距離後使用，但大幅增加 技能速度 。無法輔助具有冷卻時間或已擁有 使用條件 的技能。
 染疫齊射 
 狂亂反擊 階級: 2 (物品等級 16)
 輔助由自身使用或 觸發 、且會 擊中 的 攻擊 技能，使其在 擊中 時 消耗 受招架 減益效果 ，來賦予你一個 狂怒球 。無法輔助原本就會 消耗 受招架 減益效果 的技能。
 染疫齊射 
 穿刺 階級: 4 (物品等級 45)
 輔助會 擊中 的 攻擊 ，使其在 擊中 時造成 穿刺 ，但無法抽取 穿刺 。
 染疫齊射 
 審慎 階級: 3 (物品等級 33)
 輔助可在移動期間使用的技能，使你在使用時移動較慢，但賦予更多傷害作為交換。
 染疫齊射 
 混合劑 輔助任何會 擊中 的技能。由這些 擊中 造成的 流血 對 中毒 目標具有更強的效果，且由被輔助的技能對 流血 目標造成的 中毒 具有更強的效果。
 染疫齊射 
 能量抑制 階級: 2 (物品等級 16)
 輔助由你自己使用或 觸發 的任何技能，若你擁有 能量球 ，則會使其造成更多傷害，但會防止其消耗 能量球 。無法輔助需要 能量球 才能使用的技能。
 染疫齊射 
 凍結怨恨 階級: 2 (物品等級 16)
 輔助會 擊中 的技能，使其在對 冰凍 目標造成 致命一擊 時 觸發 寒冰碎片 。無法輔助由 召喚物 或 圖騰 使用的技能。
 染疫齊射 
 神主的掌握 輔助 投射物 和任何可以 連鎖 的技能，使他們 連鎖 更多次。
 染疫齊射 
 托沃的寧靜 輔助會造成 傷害型擊中 的技能，賦予其額外 混沌 傷害，並使 混沌 傷害 貢獻 至 冰凍累積 。
 染疫齊射 
 萊基亞塔的流動 輔助會造成 傷害型擊中 的技能，使其 擊中 將目標 元素抗性 視為顛倒。
 染疫齊射 
 瑞佛的狂暴 輔助 攻擊 技能，賦予其 攻擊 速度，但犧牲傷害；或是賦予傷害，但犧牲 攻擊 速度，根據其使用的 武器套裝 而定。無法輔助由 召喚物 使用的技能。
 染疫齊射 
 特卡蒂的憤怒 輔助會 擊中 的技能。你的 盛怒 越高，被輔助的技能施加的 中毒 造成傷害的速度越快。
 染疫齊射 
 卡洛翰的決心 輔助由你自身使用、會 擊中 、且不具有 使用條件 的 攻擊 技能。被輔助的技能在累積足夠 連擊 前無法使用，擁有最大 暴擊率 ，且會 分岔暴擊機率 。
 染疫齊射 
 艾爾卡莉之慾 輔助任何可以 擊中 目標的技能，目標身上越多 中毒 效果，使其造成的傷害逐漸提高。
 染疫齊射 
 新星迸裂 階級: 4 (物品等級 45)
 輔助 投射物 技能，使他們以環狀方式發射額外 投射物 ，以降低傷害和新增一個冷卻作為代價。無法輔助從上方降下 投射物 的技能。無法輔助原先已有冷卻時間的技能。
 染疫齊射 
 西里的牽引 輔助 弓 攻擊 技能，使其發射額外的 投射物 ，但減少其 攻擊 與 投射物 速度。
 染疫齊射 
 放大增幅 階級: 2 (物品等級 16)
 輔助任何會 擊中 目標的技能，使其 感電 更加有效。
 染疫齊射 
 肢解 I 階級: 1
 輔助會 擊中 的 攻擊 ，使其在 肢解 目標時從其身上割下血肉塊。
 染疫齊射 
 肢解 II 階級: 3 (物品等級 33)
 輔助會 擊中 的 攻擊 ，使其在 肢解 目標時從其身上割下血肉塊。
 染疫齊射 
 活靶 階級: 3 (物品等級 33)
 輔助任何會造成 擊中 的技能。被輔助技能 釘身 的目標在受到 釘身 期間增加承受的 物理 傷害。
 染疫齊射 
 割除 階級: 3 (物品等級 33)
 輔助會造成 擊中 的 攻擊 。被輔助的技能在 擊中 時會額外抽取一層 穿刺 。
 染疫齊射 
 毒蛇之霧 階級: 3 (物品等級 33)
 輔助會創造 毒霧 的技能，使氣雲中佈滿毒蛇，週期性地撕咬敵人並對其造成傷害與 緩速 。
 染疫齊射 
 冰冷同調 階級: 1
 輔助任何會 擊中 的技能，使其 獲得 冰冷 傷害，但造成更少 火焰 和 閃電 傷害。
 染疫齊射 
 增幅光環 I 階級: 1
 輔助任何有範圍效果的技能，使其範圍擴大。
 染疫齊射 
 增幅光環 II 階級: 3 (物品等級 33)
 輔助任何有範圍效果的技能，使其範圍擴大。
 染疫齊射 
 超暴擊 階級: 3 (物品等級 33)
 輔助任何會 擊中 敵人的技能，使其 暴擊 造成更多傷害，但降低 暴擊 率。
 染疫齊射 
 魔力偷取 階級: 2 (物品等級 16)
 輔助會 擊中 的 攻擊 ，使其 物理 傷害 偷取 魔力。
 染疫齊射 
 歐辛的誓言 輔助會 擊中 敵人的技能，使其 魔力偷取 基於 元素 傷害而不是 物理 傷害。
 染疫齊射 
 混沌同調 階級: 3 (物品等級 33)
 輔助會 擊中 敵人的技能，使其 獲得 混沌 傷害，但消耗更多魔力。
 染疫齊射 
 集中範圍 階級: 1
 輔助任何有範圍效果的技能，使該範圍變得更小，但其造成的任何範圍傷害更高。
 染疫齊射 
 霜咬 I 階級: 1
 輔助由你自身使用或 觸發 的傷害性技能與 戰吼 。使用被輔助技能 冰凍 目標時，會獲得一個短暫以 冰冷 灌注你傷害的 增益 。
 染疫齊射 
 霜咬 II 階級: 3 (物品等級 33)
 輔助由你自身使用或 觸發 的傷害性技能與 戰吼 。使用被輔助技能 冰凍 目標時，會獲得一個短暫以 冰冷 灌注你傷害的 增益 。
 染疫齊射 
 瓦特爾的復仇 輔助由自身使用或 觸發 、且可以 擊中 的 攻擊 和 戰吼 技能。以被輔助的技能 冰凍 一名敵人會短暫的以 冰冷 傷害強化自身和友方，持續一段時間。
 染疫齊射 
 冰凍 階級: 2 (物品等級 16)
 輔助任何會 擊中 的技能，使其能更有效地 冰凍 目標。
 染疫齊射 
 元素專注 階級: 3 (物品等級 33)
 輔助任何會 擊中 目標的技能，使其造成更高的 元素傷害 ，但無法造成 元素異常狀態 。
 染疫齊射 
 燐火 階級: 2 (物品等級 16)
 輔助任何會 擊中 目標的技能，在短暫延遲後將其造成的 點燃 擴散 至附近的目標。
 染疫齊射 
 凋零之觸 階級: 1
 輔助任何會 擊中 的技能，使其有一定機率在 擊中 時為目標施加 凋零 。
 染疫齊射 
 冰霜匯聚 階級: 2 (物品等級 16)
 輔助任何會 擊中 目標的技能，使其在 冰凍 目標周圍創造出數道 冰緩地面 。
 染疫齊射 
 電擊虹吸 輔助任何會 擊中 的技能，使其擊殺 感電 目標時恢復 能量護盾 。
 染疫齊射 
 感電傳導 I 階級: 2 (物品等級 16)
 輔助任何會 擊中 的技能，使你在 感電 一名目標時，有一定機率同時 感電 附近的目標。
 染疫齊射 
 感電傳導II 輔助任何會 擊中 的技能，使你在 感電 一名目標時，有一定機率同時 感電 附近的目標。總是 感電 濕透 的目標。
 染疫齊射 
 深度冰凍 階級: 1
 輔助任何會 擊中 目標的技能，使其造成的 冰凍 持續時間延長。
 染疫齊射 
 精確暴擊 輔助任何會 擊中 目標的技能，使其較常 暴擊 ，但造成更少的 暴擊 傷害。
 染疫齊射 
 霜火 階級: 3 (物品等級 33)
 輔助任何會 擊中 的技能，在 點燃 一名 冰凍 目標時 消耗 所有 冰凍 ，以強化該 點燃 的效果。無法輔助會 消耗 冰凍 或 點燃 的技能。
 染疫齊射 
 烈風暴 階級: 3 (物品等級 33)
 輔助任何會 擊中 目標的技能。受到被輔助的技能 感電 的目標，在承受 點燃 造成的 火焰 傷害時，會承受額外 閃電 傷害。
 染疫齊射 
 刺骨冰霜 I 階級: 3 (物品等級 33)
 輔助任何會 擊中 的技能，使其對 冰凍 的目標造成更多傷害，但消耗其 冰凍 狀態。無法輔助本身就已經會 消耗 冰凍 的技能。
 染疫齊射 
 刺骨冰霜 II 階級: 5 (物品等級 55)
 輔助任何會 擊中 的技能，使其對 冰凍 的目標造成更多傷害但消耗他們的 冰凍 狀態，並改為 冰緩 他們。無法輔助本身就已經會消耗 冰凍 的技能。
 染疫齊射 
 沙漏 階級: 1
 輔助任何由自身使用的傷害技能，使其造成的傷害大幅提升，但冷卻時間延長。無法輔助已具有冷卻時間的技能。
 染疫齊射 
 火熱死寂 階級: 2 (物品等級 16)
 輔助會造成 擊中 的任何技能，使其造成 點燃 的目標在死亡時有機率發生爆炸。
 染疫齊射 
 魔力閃焰 階級: 2 (物品等級 16)
 輔助任何會 擊中 目標的技能，使其 暴擊 觸發魔力閃焰。魔力閃焰會消耗你的魔力並造成 火焰 傷害。
 染疫齊射 
 弱點感知 階級: 1
 輔助任何會 擊中 的技能，使其會對滿血的目標施加 暴擊弱點 。
 染
```

## English

```text
SkillGemPestilentVolley "> 
 Pestilent Volley 
 Attack 
 Projectile , AoE , Chaos , Duration , Payoff 
 Tier: 3 
 Level: (3 — 20) 
 Cost: (13 — 68) Mana 
 Attack Speed: 75% of base 
 Attack Damage: (24 — 62)% of base 
 Projectile Speed: 20 metres per Second 
 Requires: Level (6 — 90) , (9 — 86) Dex , (9 — 86) Int 
 Requires: Daggers 
 Jump back and throw multiple knives, which stick into their target or terrain and explode after a short delay. Knives lodged in a Poisoned enemy create a Gas Cloud in the same area, Spreading the strongest Poison affecting the enemy the knife lodged in as Necrotic Poison . The cloud will explode if hit by a Detonator Skill, creating a fiery blast.
 Projectiles 
 Detonation Time is 0.6 seconds
 Fires 6 Projectiles 
 Cannot Chain 
 Projectiles are distributed between your
weapons while Dual Wielding 
 Explosion radius is 0.6 metres, +1 metre if
lodged in a Poisoned target
 base is projectile [1] 
 cannot poison [1] 
 check for targets between initiator and projectile source [1] 
 dual wielding distribute hand used for each projectiles [1] 
 projectile ballistic angle override [-12] 
 projectile ballistic gravity override [650] 
 projectile uses contact direction [1] 
 projectile uses contact position [1] 
 total projectile spread angle override [45] 
 Additional Effects From Quality: 
 Fires +(0 — 2) Projectiles 
 +(0 — 0.6) metres to explosion radius when lodged in a Poisoned target 
 Hidden 
 Detonation Time is 0.6 seconds
 Fires 6 Projectiles 
 active skill base area of effect radius [6] 
 base is projectile [1] 
 cannot poison [1] 
 check for targets between initiator and projectile source [1] 
 dual wielding distribute hand used for each projectiles [1] 
 is area damage [1] 
 pestilent volley explosion radius + if target poisoned [10] 
 projectile ballistic angle override [-12] 
 projectile ballistic gravity override [650] 
 projectile uses contact direction [1] 
 projectile uses contact position [1] 
 total projectile spread angle override [45] 
 Gas Cloud 
 Gains 20 % more Radius per second, up to a maximum of 80 %
 Cloud duration is 8 seconds
 Spreads strongest Poison on target to enemies in the cloud as Necrotic Poison 
 active skill base area of effect radius [6] 
 base is projectile [1] 
 check for targets between initiator and projectile source [1] 
 display skill poisons without hit [1] 
 display statset hide usage stats [1] 
 display statset no hit damage [1] 
 dual wielding distribute hand used for each projectiles [1] 
 is area damage [1] 
 pestilent volley explosion radius + if target poisoned [10] 
 projectile ballistic angle override [-12] 
 projectile ballistic gravity override [650] 
 projectile uses contact direction [1] 
 projectile uses contact position [1] 
 total projectile spread angle override [45] 
 Gas Explosion 
 Attack Damage: (268 — 898)% 
 Converts 100 % of Physical damage to Fire damage
 active skill base area of effect radius [6] 
 base is projectile [1] 
 cannot poison [1] 
 check for targets between initiator and projectile source [1] 
 display statset hide usage stats [1] 
 dual wielding distribute hand used for each projectiles [1] 
 is area damage [1] 
 pestilent volley explosion radius + if target poisoned [10] 
 projectile ballistic angle override [-12] 
 projectile ballistic gravity override [650] 
 projectile uses contact direction [1] 
 projectile uses contact position [1] 
 total projectile spread angle override [45] 
 Skills can be managed in the Skills Panel.
 Show hidden stats 
 Recommended Support Gems /5 
 Tier Gems 
 1 Rapid Attacks I , Profanity 
 2 Maim , Short Fuse I , Encroaching Ground 
 3 Chaos Attunement , Deliberation , Cloud Of Vipers 
 4 Rapid Attacks II , Long Fuse I , Hit and Run 
 5 Chaos Mastery , Long Fuse II , Retreat III 
 From /1
 Uncut Skill Gem (Level 3) 
 Level Effect /38 
 Level Requires Level Int Dex Mana Base Damage Projectiles Gas Explosion 
 3 6 9 9 13 24% 24% 268% 
 4 10 13 13 15 26% 26% 294% 
 5 14 17 17 17 28% 28% 319% 
 6 18 20 20 19 31% 31% 346% 
 7 22 24 24 21 33% 33% 373% 
 8 26 28 28 23 35% 35% 400% 
 9 31 32 32 26 36% 36% 425% 
 10 36 37 37 29 38% 38% 452% 
 11 41 41 41 31 40% 40% 481% 
 12 46 46 46 35 42% 42% 513% 
 13 52 51 51 38 44% 44% 548% 
 14 58 57 57 41 47% 47% 586% 
 15 64 62 62 45 49% 49% 627% 
 16 66 64 64 49 51% 51% 672% 
 17 72 70 70 53 54% 54% 721% 
 18 78 75 75 58 57% 57% 775% 
 19 84 80 80 62 59% 59% 834% 
 20 90 86 86 68 62% 62% 898% 
 21 73 65% 65% 968% 
 22 79 69% 69% 1042% 
 23 85 72% 72% 1123% 
 24 91 76% 76% 1210% 
 25 98 80% 80% 1303% 
 26 105 84% 84% 1404% 
 27 113 88% 88% 1513% 
 28 121 92% 92% 1629% 
 29 130 97% 97% 1755% 
 30 139 102% 102% 1891% 
 31 148 107% 107% 2037% 
 32 159 112% 112% 2195% 
 33 169 118% 118% 2364% 
 34 181 124% 124% 2547% 
 35 193 130% 130% 2744% 
 36 206 136% 136% 2956% 
 37 219 143% 143% 3185% 
 38 234 150% 150% 3431% 
 39 249 158% 158% 3696% 
 40 265 166% 166% 3982% 
 Acronym
 Physical damage , Fire damage , Projectile , Chain , Poison , Gain , Detonator 
 Id
 PestilentVolley
 BaseType 
 Pestilent Volley
 Class 
 Skill Gems 
 TargetTypes
 Ground
 Type
 Attack, Hit, RangedAttack, Projectile, ProjectilesFromUser, UsableWhileMoving, Chaos, DetonatesAfterTime, Duration, CreatesGroundEffect, Limit, Area, CreatesGasCloud, AttackInPlace
 ItemType
 Metadata/Items/Gems/SkillGemPestilentVolley
 ActiveSkillsCode
 pestilent_volley
 Version history /1 
 Version Changes 
 1.0.0 - New Skill: Pestilent Volley .
 Supported By /271 
 Fire Attunement Tier: 1
 Supports any Skill that Hits , causing it to Gain Fire damage but deal less Cold and Lightning damage.
 Pestilent Volley 
 Efficiency I Tier: 1
 Supports any Skill with a cost, making it cost less to use. Cannot Support Skills which reserve Spirit .
 Pestilent Volley 
 Efficiency II Tier: 4 (Item Level 45)
 Supports any Skill with a cost, making it cost less to use. Cannot Support Skills which reserve Spirit .
 Pestilent Volley 
 Knockback Tier: 3 (Item Level 33)
 Supports any Skill that Hits , causing it to Knock Back targets.
 Pestilent Volley 
 Life Leech I Tier: 2 (Item Level 16)
 Supports Attacks that Hit , causing their Physical damage to Leech Life.
 Pestilent Volley 
 Life Leech II Tier: 3 (Item Level 33)
 Supports Attacks that Hit , causing their Physical damage to Leech Life.
 Pestilent Volley 
 Life Leech III Tier: 5 (Item Level 55)
 Supports Attacks that Hit , causing their Physical damage to Leech Life and preventing Leech gained this way from being removed at full Life.
 Pestilent Volley 
 Fire Penetration II Supports any Skill that Hits , making those Hits ignore the target's Fire resistance.
 Pestilent Volley 
 Bleed I Supports any Skill that Hits , giving it a chance to inflict Bleeding .
 Pestilent Volley 
 Bleed II Supports any Skill that Hits , giving it a chance to inflict Bleeding .
 Pestilent Volley 
 Bleed III Supports any Skill that Hits , causing it to inflict Bleeding .
 Pestilent Volley 
 Bleed IV Supports any Skill that Hits , causing it to deal more Melee Physical damage to Bleeding targets, but be unable to inflict Bleeding itself. Supported Skills also inflict Incision on Hit .
 Pestilent Volley 
 Immolate Tier: 3 (Item Level 33)
 Supports Attacks , granting them extra Fire Damage against Ignited enemies but making them unable to Ignite enemies themselves.
 Pestilent Volley 
 Brutality I Tier: 1
 Supports any Skill that deals damage, boosting its Physical damage at the expense of all other Damage Types .
 Pestilent Volley 
 Brutality II Tier: 2 (Item Level 16)
 Supports any Skill that deals damage, boosting its Physical damage at the expense of all other Damage Types .
 Pestilent Volley 
 Pure Brutality Tier: 5 (Item Level 55)
 Supports any Skill that deals damage, boosting its Physical damage at the expense of all other Damage Types .
 Pestilent Volley 
 Lifetap Tier: 2 (Item Level 16)
 Supports any Skill, turning its Mana cost into a Life cost. Cannot Support Skills which reserve Spirit .
 Pestilent Volley 
 Atalui's Bloodletting Supports any Skill, turning a portion of its Mana cost into a Life cost. Supported Skills also Gain a portion of their Life cost as extra Physical damage. Cannot Support Skills which reserve Spirit .
 Pestilent Volley 
 Execute I Tier: 1
 Supports any Skill that Hits , causing it to deal more damage against targets on Low Life .
 Pestilent Volley 
 Execute II Tier: 4 (Item Level 45)
 Supports any Skill that Hits , causing it to deal more damage against targets on Low Life .
 Pestilent Volley 
 Execute III Tier: 5 (Item Level 55)
 Supports any Skill that Hits , causing it to deal more damage against targets on Low Life , as well as dealing more damage while you are on Low Life .
 Pestilent Volley 
 Compressed Duration I Tier: 1
 Supports any Skill with a duration, making that duration shorter.
 Pestilent Volley 
 Compressed Duration II Tier: 3 (Item Level 33)
 Supports any Skill with a duration, making that duration shorter.
 Pestilent Volley 
 Prolonged Duration I Tier: 1
 Supports any Skill with a duration, making that duration longer.
 Pestilent Volley 
 Prolonged Duration II Tier: 3 (Item Level 33)
 Supports any Skill with a duration, making that duration longer.
 Pestilent Volley 
 Ignite I Tier: 1
 Supports any Skill that Hits , making it more likely to Ignite and causing inflicted Ignites to deal their damage more quickly.
 Pestilent Volley 
 Ignite II Tier: 3 (Item Level 33)
 Supports any Skill that Hits , making it more likely to Ignite and causing inflicted Ignites to deal their damage more quickly.
 Pestilent Volley 
 Ignite III Tier: 5 (Item Level 55)
 Supports any Skill that Hits , making it more likely to Ignite and causing inflicted Ignites to deal their damage more quickly.
 Pestilent Volley 
 Searing Flame I Tier: 2 (Item Level 16)
 Supports any Skill that Hits , causing inflicted Ignites to deal more damage but its Hits to deal less damage.
 Pestilent Volley 
 Searing Flame II Tier: 3 (Item Level 33)
 Supports any Skill that Hits , causing inflicted Ignites to deal more damage but its Hits to deal less damage.
 Pestilent Volley 
 Searing Flame III Tier: 4 (Item Level 45)
 Supports any Skill that Hits , causing inflicted Ignites to deal more damage but its Hits to deal less damage.
 Pestilent Volley 
 Eternal Flame I Tier: 1
 Supports any Skill that Hits , causing its Ignites to last longer.
 Pestilent Volley 
 Eternal Flame II Tier: 3 (Item Level 33)
 Supports any Skill that Hits , causing its Ignites to last longer.
 Pestilent Volley 
 Inferno Tier: 4 (Item Level 45)
 Supports any Skill that Hits , causing it to refresh Ignites on Critical Hit .
 Pestilent Volley 
 Exploit Weakness Tier: 2 (Item Level 16)
 Supports any Skill that Hits , causing it to deal more damage against targets with Broken Armour but preventing it from Breaking Armour itself. Cannot Support Skills that Consume Broken Armour .
 Pestilent Volley 
 Combustion Tier: 3 (Item Level 33)
 Supports Attacks Skills. Killing an enemy Ignited by Supported Skills imbues your Attacks with Fire damage for a short time.
 Pestilent Volley 
 Stun I Tier: 2 (Item Level 16)
 Supports any Skill that Hits , causing it to build up Stun more quickly.
 Pestilent Volley 
 Stun II Tier: 4 (Item Level 45)
 Supports any Skill that Hits , causing it to build up Stun more quickly.
 Pestilent Volley 
 Relentless Stun Tier: 5 (Item Level 55)
 Supports any Skill that Hits , causing it to build up Stun significantly more quickly, at the cost of damage.
 Pestilent Volley 
 Break Endurance Tier: 2 (Item Level 16)
 Supports Skills that Hit , causing the Skill to have a chance based on the target's Power to grant an Endurance Charge when Fully Breaking target Armour .
 Pestilent Volley 
 Armour Demolisher I Tier: 1
 Supports any Skill that Hits , causing Armour Break it inflicts to be stronger.
 Pestilent Volley 
 Armour Demolisher II Tier: 3 (Item Level 33)
 Supports any Skill that Hits , causing Armour Break it inflicts to be stronger.
 Pestilent Volley 
 Rageforged I Tier: 4 (Item Level 45)
 Supports any damaging Skill that you use or Trigger yourself, causing it to spend Rage to deal more damage. If you don't have enough Rage to spend, the damage bonus will not apply.
 Pestilent Volley 
 Rageforged II Tier: 5 (Item Level 55)
 Supports any damaging Skill that you use or Trigger yourself, causing it to spend Rage to deal more damage, with a chance to skip spending Rage while still benefitting as though it had. If you don't have enough Rage to spend, the damage bonus will not apply.
 Pestilent Volley 
 Armour Explosion Tier: 1
 Supports Attacks and Warcries that Hit , causing them to Trigger a Fiery Explosion when they Fully Break an enemy's Armour .
 Pestilent Volley 
 Armour Implosion Tier: 3 (Item Level 33)
 Supports Attacks and Warcries that Hit , causing them to Trigger an Implosion when they Hit an enemy with Fully Broken Armour but preventing it from Breaking Armour itself. Cannot Support Skills that Consume Broken Armour .
 Pestilent Volley 
 Fire Exposure Tier: 4 (Item Level 45)
 Supports any Skill that Hits , causing it to inflict Exposure when it inflicts Ignite 
 Pestilent Volley 
 Deep Cuts I Tier: 3 (Item Level 33)
 Supports any Skill that Hits , causing it to deal less damage but inflict more potent Bleeding .
 Pestilent Volley 
 Deep Cuts II Tier: 5 (Item Level 55)
 Supports any Skill that Hits , causing it to deal less damage but inflict more potent Bleeding .
 Pestilent Volley 
 Compound Fracture Tier: 3 (Item Level 33)
 Supports Skills that Hit . Supported Skills Aggravate Bleeding on Hitting Heavily Stunned targets.
 Pestilent Volley 
 Armour Break II Supports Skills that Hit , causing those Hits to Break Armour based on a portion of Physical damage dealt. On Fully Breaking Armour with Supported Skills, you have a chance to gain an Endurance Charge .
 Pestilent Volley 
 Armour Break III Supports Skills that Hit , causing those Hits to Break Armour based on a portion of Physical damage dealt. On Fully Breaking Armour with Supported Skills, you have a chance to gain an Endurance Charge .
 Pestilent Volley 
 Elemental Armament I Tier: 1
 Supports Attacks that Hit , causing them to deal more Elemental damage.
 Pestilent Volley 
 Elemental Armament II Tier: 2 (Item Level 16)
 Supports Attacks that Hit , causing them to deal more Elemental damage.
 Pestilent Volley 
 Elemental Confluence Tier: 5 (Item Level 55)
 Supports Attacks that Hit , causing them to deal more Elemental damage and to deal more damage for each Elemental Ailment on targets they Hit . Supported Skills cannot themselves inflict Elemental Ailments .
 Pestilent Volley 
 Long Fuse I Tier: 4 (Item Level 45)
 Supports Skills which have a Detonation Time , causing those Skills to have much higher Detonation Time and detonation damage.
 Pestilent Volley 
 Long Fuse II Tier: 5 (Item Level 55)
 Supports Skills which have a Detonation Time , causing those Skills to have much higher Detonation Time and detonation damage.
 Pestilent Volley 
 Heft Tier: 5 (Item Level 55)
 Supports Skills which deal damage, increasing the maximum Physical damage of their Hits .
 Pestilent Volley 
 Innocence's Ambition Supports Projectiles Skills. Initial Projectiles created by Supported Skills will always Pierce Ignited targets, but Supported Skills cannot inflict Ignite themselves.
 Pestilent Volley 
 Rusted Spikes Supports Skills which deal damage with Hits . When Supported Skills Pin a target, they also Aggravate Bleeding on that target.
 Pestilent Volley 
 Concoct I Tier: 2 (Item Level 16)
 Supports Skills you use yourself which Hit . Supported Skills consume a percentage of your maximum Life Flask charges, inflicting more powerful Bleeding based on Life Flask charges consumed.
 Pestilent Volley 
 Concoct II Tier: 4 (Item Level 45)
 Supports Skills you use yourself which Hit . Supported Skills consume a percentage of your maximum Life Flask charges, inflicting more powerful Bleeding based on Life Flask charges consumed.
 Pestilent Volley 
 Persistent Ground I Tier: 2 (Item Level 16)
 Supports Skills which create Ground Surfaces, causing created Surfaces to last much longer.
 Pestilent Volley 
 Persistent Ground II Tier: 5 (Item Level 55)
 Supports Skills which create Ground Surfaces, causing created Surfaces to last much longer and only end when their duration expires.
 Pestilent Volley 
 Persistent Ground III Supports Skills which create Ground Surfaces, causing created Surfaces to last much longer and lowering the Cooldown Recovery Speed of enemies standing on them. Ground Surfaces from Supported Skills only end when their duration expires.
 Pestilent Volley 
 Defy I Tier: 2 (Item Level 16)
 Supports Attacks you use yourself that Hit . Hit damage from Supported Skills is Lucky if you are Surrounded .
 Pestilent Volley 
 Defy II Tier: 5 (Item Level 55)
 Supports Attacks you use yourself that Hit . Hit damage from Supported Skills is Lucky if you are Surrounded .
 Pestilent Volley 
 Haemocrystals Tier: 2 (Item Level 16)
 Supports Attacks you use yourself that Hit . Supported Skills cannot inflict Bleeding and Trigger Haemocrystals on Hitting a Bleeding target, to launch explosive blood-filled Fragments .
 Pestilent Volley 
 Dauntless Supports any Skill that Hits . Supported Skills cannot be used unless you have been stationary for a certain duration, but deal increasingly more damage the longer you are stationary. Cannot Support Skills which have a Cooldown or an existing Usage Condition .
 Pestilent Volley 
 Incision Supports Attacks that Hit . Supported Skills inflict Incision on Hit , which causes targets to be increasingly more likely to be inflicted with Bleeding . All Incision is removed from a target on inflicting it with Bleeding .
 Pestilent Volley 
 Short Fuse I Tier: 2 (Item Level 16)
 Supports Skills which Detonate after a delay, shortening the time before Detonation . 
 Pestilent Volley 
 Short Fuse II Tier: 4 (Item Level 45)
 Supports Skills which Detonate after a delay, massively shortening the time before Detonation at the cost of damage.
 Pestilent Volley 
 Stoicism I Tier: 3 (Item Level 33)
 Supports Attacks you use yourself that Hit . Supported Skills steadily gain more damage, up to a cap. This damage bonus is reset if you Dodge Roll or use a Travel Skill.
 Pestilent Volley 
 Stoicism II Tier: 5 (Item Level 55)
 Supports Attacks you use yourself that Hit . Supported Skills steadily gain more damage, up to a cap. This damage bonus is reset if you Dodge Roll or use a Travel Skill.
 Pestilent Volley 
 Enduring Impact I Tier: 1
 Supports any Skill that Hits , giving it a chance to grant an Endurance Charge when causing a Heavy Stun . 
 Pestilent Volley 
 Enduring Impact II Tier: 4 (Item Level 45)
 Supports any Skill that Hits , giving it a chance to grant an Endurance Charge when causing a Heavy Stun . 
 Pestilent Volley 
 Xoph's Pyre Supports Skills that Hit , granting extra Chaos damage and causing Chaos damage to Contribute to Ignite .
 Pestilent Volley 
 Uul-Netol's Embrace Supports Skills that Hit , granting extra Chaos damage and causing Chaos damage to Break Armour .
 Pestilent Volley 
 Uhtred's Exodus Supports Skills which have levels, granting them many additional levels as long as no other Support Gems are Supporting the Skill.
 Pestilent Volley 
 Uhtred's Omen Supports Skills which have levels, granting them many additional levels as long as exactly one other Support Gem is Supporting the Skill.
 Pestilent Volley 
 Uhtred's Augury Supports Skills which have levels, granting them many additional levels as long as exactly two other Support Gems are Supporting the Skill.
 Pestilent Volley 
 Amanamu's Tithe Supports any Skill that Hits , granting an Abyssal Monster Modifier when it Culls a target.
 Pestilent Volley 
 Zerphi's Infamy Supports Attacks and Warcries you use yourself. Supported Skills gain a Glory requirement, and build Glory when you spend Life on Skills. Supported Skills deal more damage and have significantly
```
