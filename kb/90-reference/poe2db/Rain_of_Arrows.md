# 箭雨 / Rain of Arrows

> 來源 https://poe2db.tw/tw/Rain_of_Arrows · 擷取 2026-12-21T17:18:04.005Z

**說明:** 將一道箭雨射向空中，使其從天上落下。消耗你的狂怒球可增加射出的箭矢數量。

**Description:** Fire a hail of arrows into the air, causing them to rain from above. Consumes a Frenzy Charge to fire more arrows.

## 繁中內容

```text
SkillGemRainOfArrows "> 
 箭雨 
 攻擊 
 投射物 , 範圍效果 , 持續性 
 階級: 9 
 等級: (9 — 20) 
 消耗: (40 — 103) 魔力 
 攻擊速度: 基礎的 80% 
 攻擊傷害: 基礎的 (93 — 181)% 
 投射物速度: 32.6 metres per Second 
 需求: 等級 (31 — 90) , (57 — 157) 敏捷 
 需求: 弓 
 將一道箭雨射向空中，使其從天上落下。 消耗 你的 狂怒球 可增加射出的箭矢數量。
 發射 (34 — 39) 支箭矢
 每 0.12 秒只能擊中各個敵人一次
 箭雨範圍為 3.6 公尺
 箭矢衝擊範圍為 0.7 公尺
 最大 1 次箭雨
 每 0.08 秒有一支箭矢著地
 若消耗一顆 狂怒球 ，發射 150 %更多箭矢
 投射物 速度詞綴套用於箭矢落地頻率
 base is projectile [1] 
 can perform skill while moving [1] 
 has modular projectiles enabled [1] 
 is area damage [1] 
 movement speed +% final while performing action [-70] 
 movement speed acceleration +% per second while performing action [160] 
 movement speed while performing action locked duration % [50] 
 rain of arrows target delay ms [1200] 
 來自品質的額外效果： 
 箭矢掉落加快 (0 — 20) %
 造成 (0 — 20) %更多傷害 
 可以在技能面板管理技能。
 Rain of Arrows
 Show hidden stats Open Video 
 Recommended Support Gems /5 
 階級 寶石 
 1 野性殘暴 I , 永恆充能 , 釘身 
 2 野性殘暴 II , 能量球增強 
 3 遠程射擊 II , 聯合 I , 審慎 
 4 聯合 II , 穿刺 
 5 純粹殘暴 , 堅忍 II 
 來自 /1
 未切割的技能寶石（等級 9） 
 Level Effect /32 
 等級 Requires 等級 敏捷 魔力 Base Damage RainOfArrowsPlayer 發射 30 支箭矢 
 9 31 57 40 93% 93% 34, 1, 1 
 10 36 65 44 99% 99% 34, 1, 1 
 11 41 74 48 105% 105% 35, 1, 1 
 12 46 82 53 111% 111% 35, 1, 1 
 13 52 92 58 117% 117% 36, 1, 1 
 14 58 103 63 125% 125% 36, 1, 1 
 15 64 113 69 132% 132% 37, 1, 1 
 16 66 116 75 141% 141% 37, 1, 1 
 17 72 126 81 150% 150% 38, 1, 1 
 18 78 137 88 159% 159% 38, 1, 1 
 19 84 147 95 170% 170% 39, 1, 1 
 20 90 157 103 181% 181% 39, 1, 1 
 21 111 193% 193% 40, 1, 1 
 22 120 206% 206% 40, 1, 1 
 23 129 220% 220% 41, 1, 1 
 24 139 234% 234% 41, 1, 1 
 25 149 250% 250% 42, 1, 1 
 26 161 267% 267% 42, 1, 1 
 27 172 284% 284% 43, 1, 1 
 28 185 303% 303% 43, 1, 1 
 29 198 324% 324% 44, 1, 1 
 30 212 345% 345% 44, 1, 1 
 31 226 368% 368% 45, 1, 1 
 32 242 393% 393% 45, 1, 1 
 33 258 419% 419% 46, 1, 1 
 34 276 447% 447% 46, 1, 1 
 35 294 476% 476% 47, 1, 1 
 36 314 508% 508% 47, 1, 1 
 37 334 542% 542% 48, 1, 1 
 38 356 578% 578% 48, 1, 1 
 39 379 617% 617% 49, 1, 1 
 40 404 658% 658% 49, 1, 1 
 關鍵字
 Hit , 投射物 , 詞綴 , 消耗 
 Id
 RainOfArrows
 BaseType 
 箭雨
 Class 
 技能寶石 
 TargetTypes
 地面, 敵人, 
 Type
 攻擊, Hit, 範圍攻擊, 雨, 範圍, 投射物速度, ProjectileNumber, ConsumesCharges, UsableWhileMoving, SkillConsumesFrenzyChargesOnUse, ProjectileNoCollision, Sustained, Bow, GroundTargetedProjectile, 技能可幻影射手
 ItemType
 Metadata/Items/Gems/SkillGemRainOfArrows
 ActiveSkillsCode
 rain_of_arrows_new
 Version history /5 
 版本 Changes 
 1.0.0 - 箭雨 ：現在消耗狂怒球時會更頻繁地發射箭矢。箭矢落點的鎖定行為也已改善。
 - 修正了幻影投射與幻影銳眼只會使用一次箭雨，之後在剩餘持續時間內不做任何事的問題。現在它們會在前一次使用的所有箭矢落地後再次使用該技能。
 0.5.0 * 修正了部分情況下，提供額外投射物機率的某些數值未能套用至如「箭雨」等以投射物數量決定放置數量的技能的問題。
 0.4.0 * 「 烈炎風暴 」、「 冰風暴 」、「 箭雨 」與「 冰雹彈藥 」的單一目標擊中次數上限現在會顯示於介面中。
 * 「 箭雨 」現在只會消耗1個狂怒球。現在在技能等級9–20時造成93–181%攻擊傷害（原為88–132%）。若消耗狂怒球，現在會額外發射150%更多箭矢（原為100%）。移除「每消耗1個狂怒球發射50%更多箭矢」。
 0.3.0 - 箭雨 ：品質現在提供箭矢下落速度加快0–20%，而非額外發射+0–10支投射物。
 0.2.0 現在「箭雨」的箭矢落地頻率會受投射物速度詞綴影響，代表（舉例來說）增加的投射物速度會使相同數量的箭矢在一段較短的總時間內落地。
 Supported By /236 
 火焰同調 階級: 1
 輔助任何會 擊中 的技能，使其 獲得 火焰 傷害，但造成更少 冰冷 和 閃電 傷害。
 箭雨 
 效率 I 階級: 1
 輔助任何擁有消耗的技能，使其使用所需的消耗減少。無法輔助保留 精魂 的技能。
 箭雨 
 效率 II 階級: 4 (物品等級 45)
 輔助任何技能，使其使用消耗減少。無法輔助保留 精魂 的技能。
 箭雨 
 擊退 階級: 3 (物品等級 33)
 輔助任何會 擊中 的技能，使其 擊退 目標。
 箭雨 
 生命偷取 I 階級: 2 (物品等級 16)
 輔助會 擊中 的 攻擊 ，使其 物理 傷害 偷取 生命。
 箭雨 
 生命偷取 II 階級: 3 (物品等級 33)
 輔助會 擊中 的 攻擊 ，使其 物理 傷害 偷取 生命。
 箭雨 
 生命偷取 III 階級: 5 (物品等級 55)
 輔助 攻擊 技能，使其 物理 傷害可以 偷取 生命，且此方法獲得的 偷取 不會在滿血時被移除。
 箭雨 
 火焰穿透 II 輔助任何會 擊中 敵人的技能，使 擊中 無視敵人的 火焰 抗性。
 箭雨 
 流血 I 輔助任何會 擊中 目標的技能，有一定機率造成 流血 。
 箭雨 
 流血 II 輔助任何會 擊中 目標的技能，有一定機率造成 流血 。
 箭雨 
 流血 III 輔助任何會 擊中 目標的技能，使其造成 流血 。
 箭雨 
 流血 IV 輔助任何會 擊中 的技能，使其對 流血 目標造成更多 近戰 物理 傷害，但自身無法造成 流血 。被輔助的技能也會在 擊中 時造成 切割 。
 箭雨 
 犧牲 階級: 3 (物品等級 33)
 輔助 攻擊 ，使它們對處於 點燃 狀態的敵人造成額外 火焰 傷害，但使它們自身無法 點燃 敵人。
 箭雨 
 野性殘暴 I 階級: 1
 輔助任何造成傷害的技能，犧牲所有其他 傷害類型 提高其 物理 傷害。
 箭雨 
 野性殘暴 II 階級: 2 (物品等級 16)
 輔助任何造成傷害的技能，犧牲所有其他 傷害類型 提高其 物理 傷害。
 箭雨 
 純粹殘暴 階級: 5 (物品等級 55)
 輔助任何造成傷害的技能，犧牲所有其他 傷害類型 來提升其 物理 傷害。
 箭雨 
 活栓 階級: 2 (物品等級 16)
 輔助任何技能，使其的魔力消耗轉換為消耗生命。無法輔助保留 精魂 的技能。
 箭雨 
 阿特路伊的出血 輔助任何技能，使其一部分的魔力消耗轉換為消耗生命。被輔助的技能會 獲得 相當於部分生命消耗的額外 物理 傷害。無法輔助保留 精魂 的技能。
 箭雨 
 處刑 I 階級: 1
 輔助任何會 擊中 的技能，使其對 貧血 目標造成更多傷害。
 箭雨 
 處刑 II 階級: 4 (物品等級 45)
 輔助任何會 擊中 目標的技能，使其對 貧血 目標造成更多傷害。
 箭雨 
 處刑 III 階級: 5 (物品等級 55)
 輔助任何會 擊中 目標的技能，使其對 貧血 目標造成更多傷害，且當你在 貧血狀態 時，會造成更多傷害。
 箭雨 
 點燃 I 階級: 1
 輔助任何會 擊中 目標的技能，使其更容易施加 點燃 並使施加於其的 點燃 造成傷害的速度更加快速。
 箭雨 
 點燃 II 階級: 3 (物品等級 33)
 輔助任何會 擊中 目標的技能，使其更容易施加 點燃 並使施加於其的 點燃 造成傷害的速度更加快速。
 箭雨 
 點燃 III 階級: 5 (物品等級 55)
 輔助任何會 擊中 目標的技能，使其更容易 點燃 並使造成的 點燃 更快造成傷害。
 箭雨 
 燒灼烈焰 I 階級: 2 (物品等級 16)
 輔助任何會 擊中 目標的技能，使 點燃 造成更高的傷害，但降低 擊中 造成的傷害。
 箭雨 
 燒灼烈焰 II 階級: 3 (物品等級 33)
 輔助任何會 擊中 目標的技能，使 點燃 造成更高的傷害，但降低 擊中 造成的傷害。
 箭雨 
 燒灼烈焰 III 階級: 4 (物品等級 45)
 輔助任何會 擊中 目標的技能，使其造成更多的 點燃 傷害，但更少 擊中 傷害。
 箭雨 
 永恆烈焰 I 階級: 1
 輔助任何會 擊中 的技能，使其造成的 點燃 持續時間更長。
 箭雨 
 永恆烈焰 II 階級: 3 (物品等級 33)
 輔助任何會 擊中 目標的技能，使其受到的 點燃 持續時間延長。
 箭雨 
 煉獄 階級: 4 (物品等級 45)
 輔助任何會 擊中 目標的技能，使其造成 暴擊 時刷新 點燃 效果。
 箭雨 
 攻其之弱 階級: 2 (物品等級 16)
 輔助任何會 擊中 的技能，使其對 護甲 遭破壞的目標造成更多傷害，但其本身無法 破壞護甲 。無法輔助會 消耗 護甲破壞 的技能。
 箭雨 
 燃燒 階級: 3 (物品等級 33)
 輔助 攻擊 技能。擊殺被受輔助技能 點燃 的敵人時，會在短時間內為你的 攻擊 灌注 火焰 傷害。
 箭雨 
 暈眩 I 階級: 2 (物品等級 16)
 輔助任何會 擊中 目標的技能，使其 暈眩 累積更快。
 箭雨 
 暈眩 II 階級: 4 (物品等級 45)
 輔助任何會 擊中 目標的技能，使其 暈眩 累積更快。
 箭雨 
 無情暈眩 階級: 5 (物品等級 55)
 輔助任何會 擊中 目標的技能，使其 暈眩 累積大幅加快但減少傷害。
 箭雨 
 打破忍耐 階級: 2 (物品等級 16)
 輔助任何會 擊中 的技能，使其會根據目標的 強度 在 完全破壞 目標的 護甲 時有機率獲得一顆 耐力球 。
 箭雨 
 護甲破壞者 I 階級: 1
 輔助任何技能，加強其 護甲破壞 效果。
 箭雨 
 護甲破壞者 II 階級: 3 (物品等級 33)
 輔助任何技能，加強其 護甲破壞 效果。
 箭雨 
 盛怒鍛造 I 階級: 4 (物品等級 45)
 輔助任何由自身使用或 觸發 的傷害技能，使其消耗 盛怒 來造成更多傷害。如果你的 盛怒 不足，則無法獲得傷害加成。
 箭雨 
 盛怒鍛造 II 階級: 5 (物品等級 55)
 輔助任何由自身使用或 觸發 的傷害技能，使其消耗 盛怒 來造成更多傷害。有一定機率在不消耗 盛怒 下，仍視為已消耗而獲得效益。如果你的 盛怒 不足以消耗，則無法獲得傷害加成。
 箭雨 
 護甲爆破 階級: 1
 輔助會 擊中 的 攻擊 和 戰吼 ，使其 完全破壞 目標的 護甲 時觸發 火焰 爆炸。
 箭雨 
 護甲內爆 階級: 3 (物品等級 33)
 輔助會造成 擊中 的 攻擊 和 戰吼 。當被輔助的技能 擊中 受到 完全破甲 的敵人時會 觸發 內爆，但會使其本身無法造成 護甲破壞 。無法輔助會 消耗 破甲 的技能。
 箭雨 
 火焰曝曬 階級: 4 (物品等級 45)
 輔助任何會 擊中 的技能，使其施加 點燃 時造成 曝曬 。
 箭雨 
 深度切割 I 階級: 3 (物品等級 33)
 輔助任何會 擊中 的技能，使其造成更少傷害，但造成更強力的 流血 。
 箭雨 
 深度切割 II 階級: 5 (物品等級 55)
 輔助任何會 擊中 目標的技能，使其造成更少傷害，但造成更強效的 流血 。
 箭雨 
 破裂累積 階級: 3 (物品等級 33)
 輔助會 擊中 的技能。被輔助的技能 擊中 沉重暈眩 的目標時，會 加劇 其身上的 流血 。
 箭雨 
 護甲破壞 II 輔助會 擊中 目標的技能，使 擊中 根據造成 物理傷害 的一部分造成 護甲破壞 。以被輔助的技能 完全破甲 時，你有機率會獲得一顆 耐力球 。
 箭雨 
 護甲破壞 III 輔助會 擊中 目標的技能，使 擊中 根據造成 物理傷害 的一部分造成 護甲破壞 。以被輔助的技能 完全破甲 時，你有機率獲得一顆 耐力球 。
 箭雨 
 元素武裝 I 階級: 1
 輔助會 擊中 的 攻擊 技能，使其造成更多 元素 傷害。
 箭雨 
 元素武裝 II 階級: 2 (物品等級 16)
 輔助 攻擊 ，使其造成更多 元素 傷害。
 箭雨 
 元素匯流 階級: 5 (物品等級 55)
 輔助會 擊中 的 攻擊 技能，使其根據 擊中 目標身上的 元素異常狀態 數量造成更多傷害。但被輔助的技能本身無法造成 元素異常狀態 。
 箭雨 
 分量 階級: 5 (物品等級 55)
 輔助造成傷害的技能，提高其 擊中 的最大 物理 傷害。
 箭雨 
 銹蝕尖刺 輔助 擊中 時會造成傷害的技能。當被輔助的技能 釘身 一名目標時，也會 加劇 該目標的 流血 。
 箭雨 
 調製 I 階級: 2 (物品等級 16)
 輔助由自身使用且會 擊中 的技能。被輔助的技能會消耗一定百分比的最大生命 藥劑 充能，並根據消耗的生命 藥劑 充能來造成更強力的 流血 效果。
 箭雨 
 調製 II 階級: 4 (物品等級 45)
 輔助由自身使用且會 擊中 的技能。被輔助的技能會消耗一定百分比的最大生命 藥劑 充能，並根據消耗的生命 藥劑 充能來造成更強力的 流血 效果。
 箭雨 
 違抗 I 階級: 2 (物品等級 16)
 輔助由自身使用、且會 擊中 的 攻擊 技能。 若你被 包圍 ，被輔助的技能的 擊中 傷害很 幸運 。
 箭雨 
 違抗 II 階級: 5 (物品等級 55)
 輔助由自身使用的 攻擊 技能。 若你 被包圍 ，被輔助的技能的 擊中 傷害很 幸運 。
 箭雨 
 血晶 階級: 2 (物品等級 16)
 輔助由你自身使用、會造成 擊中 的 攻擊 技能。被輔助的技能無法施加 流血 ，且在 擊中 處於 流血 狀態的目標時會 觸發 血晶，發射出充滿鮮血的爆裂 碎片 。
 箭雨 
 無畏 輔助任何會 擊中 的技能。未保持靜止不動一段時間，被輔助的技能便無法使用，但你保持靜止的時間越久，其傷害便會逐漸增加。無法輔助具有冷卻時間，或另一種使用 條件 的技能。
 箭雨 
 切割 輔助會 擊中 的 攻擊 技能。被輔助的技能 擊中 時也會造成 切割 ，使目標更容易受到 流血 效果。造成 流血 時便會移除目標的所有 切割 效果。
 箭雨 
 堅忍 I 階級: 3 (物品等級 33)
 輔助由自身使用的 攻擊 技能。被輔助的技能會穩定地獲得更多傷害，直至達到上限。此傷害加成會在你使用閃避翻滾或 快行 技能時重置。
 箭雨 
 堅忍 II 階級: 5 (物品等級 55)
 輔助由自身使用的 攻擊 技能。被輔助的技能會穩定地獲得更多傷害，直至達到上限。此傷害加成會在你使用閃避翻滾或 快行 技能時重置。
 箭雨 
 堅忍衝擊 I 階級: 1
 輔助任何會 擊中 的技能，使其有機會在造成 沉重暈眩 時獲得一個 耐力球 。 
 箭雨 
 堅忍衝擊 II 階級: 4 (物品等級 45)
 輔助任何會 擊中 的技能，使其有機會在造成 沉重暈眩 時獲得一個 耐力球 。 
 箭雨 
 索伏的燃焰 輔助會造成 傷害型擊中 的技能，賦予其額外 混沌 傷害，並使 混沌 傷害 貢獻 至 點燃 。
 箭雨 
 烏爾尼多的擁抱 輔助會造成 傷害型擊中 的技能，賦予其額外 混沌 傷害，並使 混沌 傷害可以 護甲破壞 。
 箭雨 
 烏特雷的出走 輔助擁有等級的技能，若被輔助的技能沒有搭配其他輔助寶石，則賦予其許多額外等級。
 箭雨 
 烏特雷的徵兆 輔助可升級的技能，若被輔助的技能恰好搭配一顆其他輔助寶石，則賦予其額外等級。無法輔助無等級的技能。
 箭雨 
 烏特雷的占卜術 輔助可升級的技能，若被輔助的技能恰好搭配兩顆其他輔助寶石，則賦予其額外等級。無法輔助無等級的技能。
 箭雨 
 阿姆那姆的稅賦 輔助任何會 擊中 目標的技能，使其的 撲殺 一名目標時賦予你一條深淵怪物詞綴。
 箭雨 
 澤佛伊的惡名 輔助自身使用的 攻擊 和 戰吼 。被輔助的技能獲得 榮耀 消耗需求，且在你消耗生命施放技能時累積 榮耀 。被輔助的技能造成更多傷害，且顯著
的提升範圍效果。
 箭雨 
 壓倒性狂怒 階級: 3 (物品等級 33)
 輔助由你自身使用或 觸發 的傷害與 戰吼 技能。使用被輔助的技能對目標造成 沉重暈眩 時，你的傷害會在短時間內附帶 物理 傷害。
 箭雨 
 開放性傷口 階級: 1
 輔助會造成 擊中 的 攻擊 技能。使被該技能施加 流血 的目標，在受該 流血 影響期間增加來自所有來源的承受 物理 傷害。
 箭雨 
 開放性傷口 II 階級: 5 (物品等級 55)
 輔助會造成 擊中 的 攻擊 技能。延長該技能所施加的 流血 持續時間，且使被該技能施加 流血 的目標，在受該 流血 影響期間增加來自所有來源的承受 物理 傷害。
 箭雨 
 挖鑿 階級: 2 (物品等級 16)
 輔助會 擊中 的 攻擊 ，使其在施加 流血 時從目標身上割下血肉塊。
 箭雨 
 瑟薇拉的虔誠 輔助會造成 擊中 的 攻擊 ，從被擊中的敵人身上觸發鮮血新星。
 箭雨 
 碎釘破身 階級: 1
 輔助任何會造成 擊中 的技能。當受到被輔助技能 釘身 的目標被 擊中 時，也會 破壞其護甲 。
 箭雨 
 壓抑怒火 階級: 5 (物品等級 55)
 輔助 攻擊 ，使其在 消耗 黑暗 時賦予 盛怒 。
 箭雨 
 疾速攻擊 I 階級: 1
 輔助 攻擊 ，使 攻擊 加快。
 箭雨 
 疾速攻擊 II 階級: 4 (物品等級 45)
 輔助 攻擊 ，使 攻擊 加快。
 箭雨 
 多重射擊 I 階級: 1
 輔助 投射物 技能，使其發射額外的 投射物 ，同時降低被輔助的技能的 攻擊 和施法速度，並減少其傷害。
 箭雨 
 多重射擊 II 階級: 2 (物品等級 16)
 輔助 投射物 技能，使其發射額外的 投射物 ，同時降低被輔助的技能的 攻擊 和施法速度，並減少其傷害。
 箭雨 
 投射物加速 階級: 1
 輔助 投射物 技能，使 投射物 的行進更為快速。
 箭雨 
 相位 階級: 4 (物品等級 45)
 輔助 投射物 技能，使該 投射物 移動得更為快速，並使其不會與周遭敵人碰撞。
 箭雨 
 強化命中 I 階級: 1
 輔助 攻擊 ，使其增加 命中 值。
 箭雨 
 強化命中 II 階級: 3 (物品等級 33)
 輔助會 擊中 的 攻擊 ，使其增加 命中 且必定命中滿血的敵人。
 箭雨 
 閃電同調 階級: 1
 輔助任何會 擊中 的技能，使其 獲得 閃電 傷害，但造成更少 冰冷 和 火焰 傷害。
 箭雨 
 奇襲 階級: 2 (物品等級 16)
 輔助任何會 擊中 的技能，使其 擊中 時 致盲 滿血的目標。
 箭雨 
 致盲強度 階級: 5 (物品等級 55)
 輔助任何會 擊中 敵人的技能，增加其施加的 致盲 效果。
 箭雨 
 沉重投射物 I 階級: 1
 輔助 投射物 技能，使 投射物 的行進更為緩慢並造成更多傷害。
 箭雨 
 沉重投射物 II 階級: 3 (物品等級 33)
 輔助 投射物 技能，使 投射物 的行進更為緩慢並造成更多傷害。
 箭雨 
 感電 階級: 1
 輔助任何會 擊中 目標的技能，使其更容易施加 感電 。
 箭雨 
 中毒 I 輔助任何會 擊中 的技能，有一定機率使目標 中毒 。
 箭雨 
 中毒 II 輔助任何會 擊中 的技能，有一定機率使目標 中毒 。
 箭雨 
 中毒 III 輔助任何會 擊中 的技能，有一定機率使目標 中毒 ，並對 流血 的目標造成更強力的 中毒 。
 箭雨 
 癱瘓 階級: 2 (物品等級 16)
 輔助會 擊中 的 攻擊 ，使其 癱瘓 目標。
 箭雨 
 持續感電 階級: 2 (物品等級 16)
 輔助任何會 擊中 目標或造成 感電 的技能，使其 感電 的頻率較低，但持續時間更長。
 箭雨 
 氣勢 階級: 2 (物品等級 16)
 輔助任何由自身使用的傷害技能，若在使用技能時移動足夠的距離，則技能會造成更多傷害。傳送不會被計入移動的距離。
 箭雨 
 近身戰 I 階級: 3 (物品等級 33)
 輔助會 擊中 的 攻擊 ，使其根據目標與你的距離遠近，對目標造成更多傷害。
 箭雨 
 近身戰 II 階級: 5 (物品等級 55)
 輔助會 擊中 的 攻擊 ，使其根據目標與你的距離遠近，對目標造成更多傷害。
 箭雨 
 超載增幅 階級: 4 (物品等級 45)
 輔助任何會 擊中 目標的技能，提升其 感電 效果但也會反射給你。
 箭雨 
 神經超載 階級: 3 (物品等級 33)
 輔助任何會 擊中 的技能。當附近目標 可觸電 時會被標記，以被輔助的技能擊中被標記的目標會對其造成 觸電 。
 箭雨 
 衰敗 階級: 1
 輔助任何會 擊中 的技能，造成 中毒 並且會 破壞 目標的 護甲 。無法輔助會 消耗 [ArmourBreak|完全 護甲 破壞的技能。
 箭雨 
 爆裂瘟疫 階級: 2 (物品等級 16)
 輔助任何會 擊中 的技能，使其造成 中毒 的目標會隨時間經過累積疫源，並在死亡時引起疫源爆發。無法輔助由 召喚物 使用的技能。
 箭雨 
 電刑 階級: 2 (物品等級 16)
 輔助任何會 擊中 的技能，使被輔助技能造成的 閃電 傷害可以施加 觸電 。
 箭雨 
 伊歐涅的雷霆 輔助任何會 擊中 的技能，使被輔助技能造成的 閃電 傷害可以施加 觸電 ，但無法施加 感電 。於 觸電 時被擊殺的目標會爆炸，造成等同於一部分生命的 閃電 傷害。
 箭雨 
 封鎖 輔助任何會 擊中 的技能，當目標與你的距離越近，技能造成的 釘身 累積更高。
 箭雨 
 機動性 階級: 3 (物品等級 33)
 輔助移動時可使用的技能，讓你在使用時移動得更快。
 箭雨 
 釘身 階級: 1
 輔助任何會 擊中 目標的技能，使其 物理 傷害可以 釘身 ，但無法再 暈眩 目標。
 箭雨 
 釘身 II 輔助任何會 擊中 目標的技能，使其 物理 傷害可以 釘身 ，但無法再 暈眩 目標，同時賦予對於 受禁錮 目標的 暴擊率 。
 箭雨 
 釘身 III 輔助任何會 擊中 目標的技能，使其 物理 傷害可以 釘身 ，但無法再 暈眩 目標。被輔助的技能的 釘身 累積會減少，但 釘身 持續時間大幅延長。
 箭雨 
 懸賞 階級: 2 (物品等級 16)
 輔助任何會 擊中 目標的技能，使其擊殺的目標也會賦予 藥劑 和 護符 充能。
 箭雨 
 懸賞 II 輔助任何會 擊中 目標的技能，使得擊殺的目標也會賦予更多 藥劑 和 護符 充能。
 箭雨 
 魔力恩惠 輔助會 擊中 目標的技能，使其擊殺的目標賦予更多的魔力藥劑充能。
 箭雨 
 生命恩惠 輔助會 擊中 目標的技能，使其擊殺的目標賦予更多的生命藥劑充能。
 箭雨 
 生命吸取 階級: 1
 輔助任何會 擊中 的技能，在 撲殺 目標時恢復生命。
 箭雨 
 魂魄吸取 階級: 3 (物品等級 33)
 輔助任何會 擊中 的技能，在 撲殺 目標時恢復魔力。
 箭雨 
 亢奮 階級: 1
 輔助由自身使用或 觸發 的傷害性技能。使用被輔助的技能對目標造成 感電 或 觸電 時，會使你在短時間內以 閃電 灌注自身的傷害。
 箭雨 
 遞增之毒 階級: 1
 輔助任何會 擊中 的技能，使其能在目標身上施加額外一層[中毒]，但會縮短 中毒 的持續時間。
 箭雨 
 閃電曝曬 階級: 4 (物品等級 45)
 輔助任何會 擊中 的技能，使其施加 感電 時造成 曝曬 。
 箭雨 
 致命毒藥 I 階級: 2 (物品等級 16)
 輔助任何會 擊中 的技能，使其造成更少傷害，但造成更強力的 中毒 。
 箭雨 
 致命毒藥 II 階級: 4 (物品等級 45)
 輔助任何會 擊中 的技能，使其造成更少傷害，但造成更強效的 中毒 。
 箭雨 
 極速苦痛 I 階級: 1
 輔助任何造成傷害的技能，使其造成更多持續傷害，但縮短其持續時間。
 箭雨 
 極速苦痛 II 階級: 3 (物品等級 33)
 輔助任何造成傷害的技能，使其造成更多持續傷害，但縮短其持續時間。
 箭雨 
 迅疾苦痛 階級: 5 (物品等級 55)
 輔助任何造成傷害的技能，使效果持續時間少於一秒的技能造成更多非 異常狀態 的持續傷害。
 箭雨 
 緩速強度 階級: 1
 輔助任何技能，使得施加的 緩速 效果更強。
 箭雨 
 撲殺 I 階級: 4 (物品等級 45)
 輔助會 擊中 的 攻擊 技能，使其 撲殺 擊中 的 稀有和傳奇 目標。
 箭雨 
 撲殺 II 階級: 5 (物品等級 55)
 輔助會 擊中 的 攻擊 技能，使其 撲殺 擊中 的 稀有和傳奇 目標，並增加其 撲殺 目標的門檻。
 箭雨 
 遠程射擊 I 階級: 2 (物品等級 16)
 輔助 攻擊 ，使其在遠處造成更多傷害。
 箭雨 
 遠程射擊 II 階級: 3 (物品等級 33)
 輔助 攻擊 ，使其在遠處造成更多傷害。
 箭雨 
 破壞姿態 階級: 3 (物品等級 33)
 輔助 攻擊 ，使其對完全 護甲破壞 的目標造成 目眩 。
 箭雨 
 終止 階級: 2 (物品等級 16)
 輔助由自身使用的 攻擊 。每次使用被輔助的技能會提高其 攻擊 速度，但在短時間內過於頻繁使用，便無法使用該技能。 持續 技能則會改為在使用期間週期性的獲得 攻擊 速度。
 箭雨 
 聯合 I 階級: 3 (物品等級 33)
 輔助會 擊中 的 弓 攻擊 。被輔助的技能會指示四個方向的其中一個，並會在被輔助的技能之 攻擊 與該方向相符時變換。朝該方向施放的被輔助的技能之 攻擊 會造成更多傷害。無法輔助 引導 技能。
 箭雨 
 聯合 II 階級: 4 (物品等級 45)
 輔助 弓 的 攻擊 。被輔助的技能會指示四個方向的其中一個，並會在被輔助的技能之 攻擊 與該方向相符時變換。朝該方向施放的被輔助的技能之 攻擊 會造成更多傷害。無法輔助 引導 技能。
 箭雨 
 聯合 III 輔助 弓 的 攻擊 。被輔助的技能會指示四個方向的其中一個，並會在被輔助的技能之 攻擊 與該方向相符時變換。朝該方向施放的被輔助的技能之 攻擊 會發射額外 投射物 。無法輔助 引導 技能。
 箭雨 
 充能射擊 I 階級: 3 (物品等級 33)
 輔助會 擊中 的 弓 攻擊 。每以被輔助的技能發出三次射擊，恢復其一部分的魔力消耗，並 獲得 額外 閃電 傷害。
 箭雨 
 充能射擊 II 階級: 5 (物品等級 55)
 輔助 弓 的 攻擊 。每以被輔助的技能發出三次射擊， 獲得 額外 閃電 傷害。
 箭雨 
 疾病 輔助會 擊中 的技能，使被輔助的技能造成 流血 的基礎機率改為套用至 中毒 的基礎機率，並使 中毒 的基礎機率改為套用至 流血 機率。
 箭雨 
 過分擴張 輔助由自身使用、且會 擊中 的 攻擊 技能。被輔助的技能的 暴擊 會造成更多傷害，但 暴擊 一名目標會使自己短暫的 目眩 。
 箭雨 
 無遠弗屆 輔助會在一定範圍造成傷害的 攻擊 技能。被輔助的技能會大幅增加範圍效果，但對附近目標擁有更少 命中 。
 箭雨 
 憐憫 輔助由自身使用或 觸發 、會造成 傷害性擊中 的技能。若你在施加被輔助的技能時有 異常狀態 ，輔助技能便會造成更強的對應 異常狀態 ，同時移除其對你造成的 異常狀態 。
 箭雨 
 偷襲 輔助會造成傷害性 擊中 的技能。被輔助的技能對被 致盲 的目標更容易造成 暴擊 ，並會對被 致盲 的目標造成更高的 暴擊 傷害，但本身無法造成 致盲 。
 箭雨 
 打帶跑 階級: 4 (物品等級 45)
 輔助由自身使用的 攻擊 技能。被輔助的技能只能在你移動一定距離後使用，但大幅增加 技能速度 。無法輔助具有冷卻時間或已擁有 使用條件 的技能。
 箭雨 
 狂亂反擊 階級: 2 (物品等級 16)
 輔助由自身使用或 觸發 、且會 擊中 的 攻擊 技能，使其在 擊中 時 消耗 受招架 減益效果 ，來賦予你一個 狂怒球 。無法輔助原本就會 消耗 受招架 減益效果 的技能。
 箭雨 
 能量球增強 階級: 2 (物品等級 16)
 輔助任何 消耗 能量球 的技能，賦予一定機率使該次 消耗 獲得的增益加倍。
 箭雨 
 穿刺 階級: 4 (物品等級 45)
 輔助會 擊中 的 攻擊 ，使其在 擊中 時造成 穿刺 ，但無法抽取 穿刺 。
 箭雨 
 審慎 階級: 3 (物品等級 33)
 輔助可在移動期間使用的技能，使你在使用時移動較慢，但賦予更多傷害作為交換。
 箭雨 
 混合劑 輔助任何會 擊中 的技能。由這些 擊中 造成的 流血 對 中毒 目標具有更強的效果，且由被輔助的技能對 流血 目標造成的 中毒 具有更強的效果。
 箭雨 
 能量抑制 階級: 2 (物品等級 16)
 輔助由你自己使用或 觸發 的任何技能，若你擁有 能量球 ，則會使其造成更多傷害，但會防止其消耗 能量球 。無法輔助需要 能量球 才能使用的技能。
 箭雨 
 凍結怨恨 階級: 2 (物品等級 16)
 輔助會 擊中 的技能，使其在對 冰凍 目標造成 致命一擊 時 觸發 寒冰碎片 。無法輔助由 召喚物 或 圖騰 使用的技能。
 箭雨 
 托沃的寧靜 輔助會造成 傷害型擊中 的技能，賦予其額外 混沌 傷害，並使 混沌 傷害 貢獻 至 冰凍累積 。
 箭雨 
 萊基亞塔的流動 輔助會造成 傷害型擊中 的技能，使其 擊中 將目標 元素抗性 視為顛倒。
 箭雨 
 瑞佛的狂暴 輔助 攻擊 技能，賦予其 攻擊 速度，但犧牲傷害；或是賦予傷害，但犧牲 攻擊 速度，根據其使用的 武器套裝 而定。無法輔助由 召喚物 使用的技能。
 箭雨 
 特卡蒂的憤怒 輔助會 擊中 的技能。你的 盛怒 越高，被輔助的技能施加的 中毒 造成傷害的速度越快。
 箭雨 
 卡洛翰的決心 輔助由你自身使用、會 擊中 、且不具有 使用條件 的 攻擊 技能。被輔助的技能在累積足夠 連擊 前無法使用，擁有最大 暴擊率 ，且會 分岔暴擊機率 。
 箭雨 
 艾爾卡莉之慾 輔助任何可以 擊中 目標的技能，目標身上越多 中毒 效果，使其造成的傷害逐漸提高。
 箭雨 
 西里的牽引 輔助 弓 攻擊 技能，使其發射額外的 投射物 ，但減少其 攻擊 與 投射物 速度。
 箭雨 
 放大增幅 階級: 2 (物品等級 16)
 輔助任何會 擊中 目標的技能，使其 感電 更加有效。
 箭雨 
 肢解 I 階級: 1
 輔助會 擊中 的 攻擊 ，使其在 肢解 目標時從其身上割下血肉塊。
 箭雨 
 肢解 II 階級: 3 (物品等級 33)
 輔助會 擊中 的 攻擊 ，使其在 肢解 目標時從其身上割下血肉塊。
 箭雨 
 活靶 階級: 3 (物品等級 33)
 輔助任何會造成 擊中 的技能。被輔助技能 釘身 的目標在受到 釘身 期間增加承受的 物理 傷害。
 箭雨 
 割除 階級: 3 (物品等級 33)
 輔助會造成 擊中 的 攻擊 。被輔助的技能在 擊中 時會額外抽取一層 穿刺 。
 箭雨 
 冰冷同調 階級: 1
 輔助任何會 擊中 的技能，使其 獲得 冰冷 傷害，但造成更少 火焰 和 閃電 傷害。
 箭雨 
 增幅光環 I 階級: 1
 輔助任何有範圍效果的技能，使其範圍擴大。
 箭雨 
 增幅光環 II 階級: 3 (物品等級 33)
 輔助任何有範圍效果的技能，使其範圍擴大。
 箭雨 
 超暴擊 階級: 3 (物品等級 33)
 輔助任何會 擊中 敵人的技能，使其 暴擊 造成更多傷害，但降低 暴擊 率。
 箭雨 
 魔力偷取 階級: 2 (物品等級 16)
 輔助會 擊中 的 攻擊 ，使其 物理 傷害 偷取 魔力。
 箭雨 
 歐辛的誓言 輔助會 擊中 敵人的技能，使其 魔力偷取 基於 元素 傷害而不是 物理 傷害。
 箭雨 
 混沌同調 階級: 3 (物品等級 33)
 輔助會 擊中 敵人的技能，使其 獲得 混沌 傷害，但消耗更多魔力。
 箭雨 
 集中範圍 階級: 1
 輔助任何有範圍效果的技能，使該範圍變得更小，但其造成的任何範圍傷害更高。
 箭雨 
 霜咬 I 階級: 1
 輔助由你自身使用或 觸發 的傷害性技能與 戰吼 。使用被輔助技能 冰凍 目標時，會獲得一個短暫以 冰冷 灌注你傷害的 增益 。
 箭雨 
 霜咬 II 階級: 3 (物品等級 33)
 輔助由你自身使用或 觸發 的傷害性技能與 戰吼 。使用被輔助技能 冰凍 目標時，會獲得一個短暫以 冰冷 灌注你傷害的 增益 。
 箭雨 
 瓦特爾的復仇 輔助由自身使用或 觸發 、且可以 擊中 的 攻擊 和 戰吼 技能。以被輔助的技能 冰凍 一名敵人會短暫的以 冰冷 傷害強化自身和友方，持續一段時間。
 箭雨 
 冰凍 階級: 2 (物品等級 16)
 輔助任何會 擊中 的技能，使其能更有效地 冰凍 目標。
 箭雨 
 元素專注 階級: 3 (物品等級 33)
 輔助任何會 擊中 目標的技能，使其造成更高的 元素傷害 ，但無法造成 元素異常狀態 。
 箭雨 
 燐火 階級: 2 (物品等級 16)
 輔助任何會 擊中 目標的技能，在短暫延遲後將其造成的 點燃 擴散 至附近的目標。
 箭雨 
 凋零之觸 階級: 1
 輔助任何會 擊中 的技能，使其有一定機率在 擊中 時為目標施加 凋零 。
 箭雨 
 冰霜匯聚 階級: 2 (物品等級 16)
 輔助任何會 擊中 目標的技能，使其在 冰凍 目標周圍創造出數道 冰緩地面 。
 箭雨 
 電擊虹吸 輔助任何會 擊中 的技能，使其擊殺 感電 目標時恢復 能量護盾 。
 箭雨 
 感電傳導 I 階級: 2 (物品等級 16)
 輔助任何會 擊中 的技能，使你在 感電 一名目標時，有一定機率同時 感電 附近的目標。
 箭雨 
 感電傳導II 輔助任何會 擊中 的技能，使你在 感電 一名目標時，有一定機率同時 感電 附近的目標。總是 感電 濕透 的目標。
 箭雨 
 深度冰凍 階級: 1
 輔助任何會 擊中 目標的技能，使其造成的 冰凍 持續時間延長。
 箭雨 
 精確暴擊 輔助任何會 擊中 目標的技能，使其較常 暴擊 ，但造成更少的 暴擊 傷害。
 箭雨 
 永恆充能 階級: 1
 輔助使用時消耗 暴擊球、狂怒球或耐力球 的技能，使其有一定機率不消耗 能量球 ，卻能獲得消耗時的增益效果。
 箭雨 
 霜火 階級: 3 (物品等級 33)
 輔助任何會 擊中 的技能，在 點燃 一名 冰凍 目標時 消耗 所有 冰凍 ，以強化該 點燃 的效果。無法輔助會 消耗 冰凍 或 點燃 的技能。
 箭雨 
 烈風暴 階級: 3 (物品等級 33)
 輔助任何會 擊中 目標的技能。受到被輔助的技能 感電 的目標，在承受 點燃 造成的 火焰 傷害時，會承受額外 閃電 傷害。
 箭雨 
 刺骨冰霜 I 階級: 3 (物品等級 33)
 輔助任何會 擊中 的技能，使其對 冰凍 的目標造成更多傷害，但消耗其 冰凍 狀態。無法輔助本身就已經會 消耗 冰凍 的技能。
 箭雨 
 刺骨冰霜 II 階級: 5 (物品等級 55)
 輔助任何會 擊中 的技能，使其對 冰凍 的目標造成更多傷害但消耗他們的 冰凍 狀態，並改為 冰緩 他們。無法輔助本身就已經會消耗 冰凍 的技能。
 箭雨 
 沙漏 階級: 1
 輔助任何由自身使用的傷害技能，使其造成的傷害大幅提升，但冷卻時間延長。無法輔助已具有冷卻時間的技能。
 箭雨 
 火熱死寂 階級: 2 (物品等級 16)
 輔助會造成 擊中 的任何技能，使其造成 點燃 的目標在死亡時有機率發生爆炸。
 箭雨 
 魔力閃焰 階級: 2 (物品等級 16)
 輔助任何會 擊中 目標的技能，使其 暴擊 觸發魔力閃焰。魔力閃焰會消耗你的魔力並造成 火焰 傷害。
 箭雨 
 弱點感知 階級: 1
 輔助任何會 擊中 的技能，使其會對滿血的目標施加 暴擊弱點 。
 箭雨 
 召喚物契約 I 階級: 1
 輔助由自身使用的傷害技能，使用時自你的 召喚物 汲取生命來強化技能傷害。只有在擁有生命值足夠、可以承受該汲取量的 召喚物 時才會生效。
 箭雨 
 召喚物契約 II 階級: 4 (物品等級 45)
 輔助由自身使用的傷害技能，使用時自你的 召喚物 汲取生命來強化技能傷害。只有在擁有生命值足夠、可以承受該汲取量的 召喚物 時才會生效。
 箭雨 
 冰冷曝曬 階級: 4 (物品等級 45)
 輔助任何會 擊中 的技能，使其施加 冰凍 時造成 曝曬 。
 箭雨 
 強力曝曬 階級: 2 (物品等級 16)
 輔助會對目標造成 曝曬 的技能，提高該施加 曝曬 的效果。
 箭雨 
 崛起風暴 階級: 2 (物品等級 16)
 輔助會造成傷害的技能，使其在過去8秒內根據使用的每一種不同 元素 類型的技能，提高被輔助的技能所造成的 元素傷害 。不能輔助 召喚物 技能。
 箭雨 
 廣闊區域 階級: 1
 輔助所有由自身使用的技能，使它的效果範圍大幅增加，但是冷卻時間延長。
 箭雨 
 切除 輔助所有由自身使用的技能，使造成 暴擊 的機率大幅增加，但是冷卻時間延長。
 箭雨 
 咒怨 輔助所有由自身使用的技能，使造成 異常狀態 的機率大幅增加，但是冷卻時間延長。
 箭雨 
 骨片 階級: 2 (物品等級 16)
 箭雨 
 精神錯亂 階級: 4 (物品等級 45)
 輔助由自身使用、可造成傷害的技能。被輔助的技能會獲得一個等同於其魔力消耗的 能量護盾 消耗，並且造成更多非 異常狀態 的持續傷害。
 箭雨 
 瀆神 階級: 1
 輔助由自身的技能。被輔助的技能在使用時會消耗一具 屍體 ，以造成更多 混沌 傷害。
 箭雨 
 全境瀆神 階級: 5 (物品等級 55)
 輔助由自身的技能。被輔助的技能在使用時會消耗一具 屍體 ，以造成更多 混沌 傷害。
 箭雨 
 冰淞 階級: 3 (物品等級 33)
 輔助由自身使用且會 擊中 目標的技能。當你摧毀 冰晶 時，被輔助的技能會 獲得 等同於其傷害一定百分比的 冰冷 傷害。
 箭雨 
 激怒 階級: 2 (物品等級 16)
 輔助 擊中 目標時可造成傷害的技能，使被輔助的技能的所有傷害 獲得 來源改為被視為 獲得 額外 冰冷 傷害。
 箭雨 
 仙饌蜜酒 I 階級: 2 (物品等級 16)
 輔助由自身使用且會 擊中 的技能。被輔助的技能會消耗一定百分比的最大魔力 藥劑 充能，且每消耗一點魔力 藥劑 充能，便會 獲得 一定傷害百分比的額外 閃電 傷害。
 箭雨 
 仙饌蜜酒 II 階級: 3 (物品等級 33)
 輔助由自身使用且會 擊中 的技能。被輔助的技能會消耗一定百分比的最大魔力 藥劑 充能，且每消耗一點魔力 藥劑 充能，便會 獲得 一定傷害百分比的額外 閃電 傷害。
 箭雨 
 易爆 輔助由自身使用、且會 擊中 的技能。被輔助的技能 暴擊 時會賦予 易爆 。
 箭雨 
 宣洩 已禁用，什麼都不會做。
 箭雨 
 靜電震盪 階級: 3 (物品等級 33)
 輔助會 擊中 的技能。以被輔助的技能 擊中 一名目標並使其 感電 或 觸電 時會 觸發 靜電震盪，使該目標成為 閃電 傷害的來源，向周朝目標持續發射脈衝。
 箭雨 
 接地棒 階級: 3 (物品等級 33)
 輔助造成 擊中 的 攻擊 。當你以被輔助的技能 感電 敵人時，會對其施加接地棒 減益效果 。以 連鎖 的 閃電 束 擊中 受到接地棒影響的敵人時會 觸發 閃電爆裂。當敵人不再處於 感電 狀態時，接地棒效果會被移除。
 箭雨 
 活體閃電 I 階級: 2 (物品等級 16)
 輔助會 擊中 的技能。當這些技能以 擊中 造成 閃電 傷害時，會 觸發 活體閃電以召喚數道活體閃電，並多次使用 對應 的活體電光技能。目標不會直接與這些閃電交戰，且可以穿過它們。無法輔助由 召喚物 使用的技能。
 箭雨 
 活體閃電 II 階級: 4 (物品等級 45)
 輔助會 擊中 的技能。當這些技能以 擊中 造成 閃電 傷害時，會 觸發 活體閃電以召喚數道活體閃電，並多次使用 對應 的活體電光技能。目標不會直接與這些閃電交戰，且可以穿過它們。無法輔助由 召喚物 使用的技能。
 箭雨 
 磁化電極 階級: 3 (物品等級 33)
 輔助會 擊中 的技能。當被輔助的技能 擊中 一名位於其他 被感電 或 觸電 目標周圍的目標時，會觸發電極裂隙，將周遭目標不斷吸入， 阻礙 他們並每隔一段時間造成 閃電 傷害。
 箭雨 
 艾許的光芒 輔助會造成 傷害型擊中 的技能，賦予其額外 混沌 傷害，並使 混沌 傷害 貢獻 至 感電 。
 箭雨 
 瓦拉什塔的祝福 輔助任何可以造成傷害的技能，使其根據過去幾秒內所使用的不同 號令 技能數量造成更多傷害。無法輔助由 召喚物 使用的技能。
 箭雨 
 殺戮渴望 I 階級: 1
 輔助由你自身使用且會造成 擊中 的任何技能。使用被輔助的技能 撲殺 被 感電 或 觸電 的目標時，在短時間內賦予你 閃電 傷害。
 箭雨 
 殺戮渴望II 階級: 3 (物品等級 33)
 輔助由你自身使用且會造成 擊中 的任何技能。使用被輔助的技能 撲殺 被 感電 或 觸電 的目標時，在短時間內賦予你 閃電 傷害與提高 感電 機率。
 箭雨 
 雷鳴湍流 階級: 1
 輔助會 擊中 的技能。以被輔助的技能 感電 或 觸電 一名目標時會 觸發 雷鳴湍流，向周遭 濕透 的目標發射 連鎖 閃電 投射物 。
 箭雨 
 易碎鎧甲 階級: 3 (物品等級 33)
 輔助任何會 擊中 的技能。以受輔助技能 冰凍 目標會使其承受的 物理 傷害造成 護甲破壞 。以被輔助技能 完全破壞護甲 同時也會增加其承受來自 擊中 的 冰冷 傷害。
 箭雨 
 實用魔法 階級: 3 (物品等級 33)
 輔助會 擊中 的技能。以被輔助的技能 沉重暈眩 目標時會在持續時間造成更多 法術 傷害。
 箭雨 
 實用魔法 II 輔助會 擊中 的技能。以被輔助的技能 沉重暈眩 目標時會在持續時間造成更多 法術 傷害。
 箭雨 
 燃焰暴擊 階級: 4 (物品等級 45)
 輔助自身使用且會 擊中 目標的技能。以被輔助的技能 暴擊 時會在一段時間內以 火焰 傷害強化你的所有 攻擊 。
 箭雨 
 元素穿透 輔助任何會 擊中 的技能，使這些 擊中 穿透 目標的 元素 抗性。
 箭雨 
 釘身 階級: 2 (物品等級 16)
 輔助任何會 擊中 目標的技能，使其施加的 釘身 持續更久。
 箭雨 
 緩行 階級: 3 (物品等級 33)
 輔助由你自身使用的技能，使周遭目標在使用技能時被略為 緩速 。
 箭雨 
 觸電延長 階級: 3 (物品等級 33)
 輔助會造成 擊中 的任何技能，使其施加的 觸電 持續時間更長，並對目標施加 電斥 疊層，以提高其受到的 閃電傷害 。
 箭雨 
 瑟薇拉的怨恨 輔助任何會 擊中 的技能，使其 消耗 目標身上的 冰凍 狀態以施加 腐化之血 。無法輔助本身已會 消耗 冰凍 的技能。
 箭雨 
 禁忌祭者的再現 箭雨 
 十七號原型機 輔助任何由你自身使用、且會 擊中 目標的非 引導 技能，使其根據 盛怒 獲得 暴擊 機率，但會在你 暴擊 時消耗所有 盛怒 。
 箭雨 
 沃拉娜的圍攻 輔助 擊中 目標且具有範圍效果的技能，擴大其影響範圍，並使其對 孤立 目標造成更多 擊中 傷害。
 箭雨 
 莫里根的洞察 輔助任何會 擊中 的技能，使其造成更多傷害，並在消耗目標身上的 冰凍 時觸發自然交換。無法輔助會 消耗 冰凍 的技能。
 箭雨 
 震盪符文 輔助會 擊中 的 攻擊 ，使其在 沉重暈眩 時從目標位置處釋放一道符文震波。震波會消耗 符文保護 ，且不會在你沒有足夠 符文保護 時 觸發 。
 箭雨 
 符文提取 輔助任何會造成傷害的技能。以被輔助的技能擊殺目標時，有機率掉落一個 維里西姆灌注 痕跡 。
 箭雨 
 淨化烈焰 輔助任何會 擊中 目標的技能，使施加的 點燃 造成更多傷害，但技能會增加 符文保護 消耗。
 箭雨 
 商城物品 /3 
 箭雨．碧綠箭陣 
 箭雨外觀 , 綠寶石 
 Cost: 15 
 將技能「箭雨」的特效替換為散發碧綠光芒的箭矢。
 箭雨．絢麗眾星 
 箭雨外觀 , 絢麗眾星 
 Cost: 120 
 將技能「箭雨」的特效替換為絢麗眾星。
 箭雨 怪物 /1 
 名稱 傷害% 生命% Spectre 
 喚起的鋼弩手 135 135 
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
SkillGemRainOfArrows "> 
 Rain of Arrows 
 Attack 
 Projectile , AoE , Sustained 
 Tier: 9 
 Level: (9 — 20) 
 Cost: (40 — 103) Mana 
 Attack Speed: 80% of base 
 Attack Damage: (93 — 181)% of base 
 Projectile Speed: 32.6 metres per Second 
 Requires: Level (31 — 90) , (57 — 157) Dex 
 Requires: Bows 
 Fire a hail of arrows into the air, causing them to rain from above. Consumes a Frenzy Charge to fire more arrows.
 Fires (34 — 39) Arrows
 Can Hit each enemy only once every 0.12 seconds
 Rain radius is 3.6 metres
 Arrow impact radius is 0.7 metres
 Maximum 1 arrow rains
 One arrow lands every 0.08 seconds
 Fires 150 % more Arrows if a Frenzy Charge was consumed
 Modifiers to Projectile speed apply to arrow landing frequency
 base is projectile [1] 
 can perform skill while moving [1] 
 has modular projectiles enabled [1] 
 is area damage [1] 
 movement speed +% final while performing action [-70] 
 movement speed acceleration +% per second while performing action [160] 
 movement speed while performing action locked duration % [50] 
 rain of arrows target delay ms [1200] 
 Additional Effects From Quality: 
 Arrows fall (0 — 20) % faster
 Deals (0 — 20) % more damage 
 Skills can be managed in the Skills Panel.
 Show hidden stats Open Video 
 Recommended Support Gems /5 
 Tier Gems 
 1 Brutality I , Perpetual Charge , Pin 
 2 Brutality II , Heightened Charges 
 3 Longshot II , Alignment I , Deliberation 
 4 Alignment II , Impale 
 5 Pure Brutality , Stoicism II 
 From /1
 Uncut Skill Gem (Level 9) 
 Level Effect /32 
 Level Requires Level Dex Mana Base Damage RainOfArrowsPlayer Fires 30 Arrows 
 9 31 57 40 93% 93% 34, 1, 1 
 10 36 65 44 99% 99% 34, 1, 1 
 11 41 74 48 105% 105% 35, 1, 1 
 12 46 82 53 111% 111% 35, 1, 1 
 13 52 92 58 117% 117% 36, 1, 1 
 14 58 103 63 125% 125% 36, 1, 1 
 15 64 113 69 132% 132% 37, 1, 1 
 16 66 116 75 141% 141% 37, 1, 1 
 17 72 126 81 150% 150% 38, 1, 1 
 18 78 137 88 159% 159% 38, 1, 1 
 19 84 147 95 170% 170% 39, 1, 1 
 20 90 157 103 181% 181% 39, 1, 1 
 21 111 193% 193% 40, 1, 1 
 22 120 206% 206% 40, 1, 1 
 23 129 220% 220% 41, 1, 1 
 24 139 234% 234% 41, 1, 1 
 25 149 250% 250% 42, 1, 1 
 26 161 267% 267% 42, 1, 1 
 27 172 284% 284% 43, 1, 1 
 28 185 303% 303% 43, 1, 1 
 29 198 324% 324% 44, 1, 1 
 30 212 345% 345% 44, 1, 1 
 31 226 368% 368% 45, 1, 1 
 32 242 393% 393% 45, 1, 1 
 33 258 419% 419% 46, 1, 1 
 34 276 447% 447% 46, 1, 1 
 35 294 476% 476% 47, 1, 1 
 36 314 508% 508% 47, 1, 1 
 37 334 542% 542% 48, 1, 1 
 38 356 578% 578% 48, 1, 1 
 39 379 617% 617% 49, 1, 1 
 40 404 658% 658% 49, 1, 1 
 Acronym
 Hit , Projectile , Modifiers , Consume 
 Id
 RainOfArrows
 BaseType 
 Rain of Arrows
 Class 
 Skill Gems 
 TargetTypes
 Ground, Enemy, 
 Type
 Attack, Hit, RangedAttack, Rain, Area, ProjectileSpeed, ProjectileNumber, ConsumesCharges, UsableWhileMoving, SkillConsumesFrenzyChargesOnUse, ProjectileNoCollision, Sustained, Bow, GroundTargetedProjectile, MirageArcherCanUse
 ItemType
 Metadata/Items/Gems/SkillGemRainOfArrows
 ActiveSkillsCode
 rain_of_arrows_new
 Version history /6 
 Version Changes 
 1.0.0 - Rain of Arrows :Now fires Arrows more frequently when consuming a Frenzy Charge. The targeting behaviour has also been improved for where Arrows land.
 - Fixed a bug where Mirage Archer and Mirage Deadeye would only use Rain of Arrows once and then do nothing for their remaining duration. They will now reuse the skill once all arrows from the previous use have landed.
 0.5.0 * Fixed some cases where some stats giving chances for additional projectiles didn't apply to skills like rain of arrows that use the number of projectiles to determine a number of things to place.
 0.4.0 - The per-target hit limits on Firestorm, Icestorm, Rain of Arrows and Hailstorm Rounds are now displayed.
 - Rain of Arrows: Now only Consumes one Frenzy Charge. Now deals 93-181% of Attack Damage (previously 88-132%) at Gem levels 9-20. Now Fires 150% more Arrows if a Frenzy Charge was consumed (previously 100%). Removed Fires 50% more Arrows per Frenzy Charge consumed.
 0.3.0 - Rain of Arrows: Quality now provides Arrows fall 0-20% faster, instead of Fires +0-10 Projectiles.
 0.2.0 - Rain of Arrows' arrow landing frequency is now affected by projectile speed modifiers, meaning that (for example) increased projectile speed causes the same number of arrows to land in a shorter total time.
 0.1.0d * Rain of Arrows and Firestorm now have a hit-rate limit to prevent cases of them absolutely obliterating very large bosses. This will have little to no impact outside of boss fights with very large hitboxes.
 Supported By /236 
 Fire Attunement Tier: 1
 Supports any Skill that Hits , causing it to Gain Fire damage but deal less Cold and Lightning damage.
 Rain of Arrows 
 Efficiency I Tier: 1
 Supports any Skill with a cost, making it cost less to use. Cannot Support Skills which reserve Spirit .
 Rain of Arrows 
 Efficiency II Tier: 4 (Item Level 45)
 Supports any Skill with a cost, making it cost less to use. Cannot Support Skills which reserve Spirit .
 Rain of Arrows 
 Knockback Tier: 3 (Item Level 33)
 Supports any Skill that Hits , causing it to Knock Back targets.
 Rain of Arrows 
 Life Leech I Tier: 2 (Item Level 16)
 Supports Attacks that Hit , causing their Physical damage to Leech Life.
 Rain of Arrows 
 Life Leech II Tier: 3 (Item Level 33)
 Supports Attacks that Hit , causing their Physical damage to Leech Life.
 Rain of Arrows 
 Life Leech III Tier: 5 (Item Level 55)
 Supports Attacks that Hit , causing their Physical damage to Leech Life and preventing Leech gained this way from being removed at full Life.
 Rain of Arrows 
 Fire Penetration II Supports any Skill that Hits , making those Hits ignore the target's Fire resistance.
 Rain of Arrows 
 Bleed I Supports any Skill that Hits , giving it a chance to inflict Bleeding .
 Rain of Arrows 
 Bleed II Supports any Skill that Hits , giving it a chance to inflict Bleeding .
 Rain of Arrows 
 Bleed III Supports any Skill that Hits , causing it to inflict Bleeding .
 Rain of Arrows 
 Bleed IV Supports any Skill that Hits , causing it to deal more Melee Physical damage to Bleeding targets, but be unable to inflict Bleeding itself. Supported Skills also inflict Incision on Hit .
 Rain of Arrows 
 Immolate Tier: 3 (Item Level 33)
 Supports Attacks , granting them extra Fire Damage against Ignited enemies but making them unable to Ignite enemies themselves.
 Rain of Arrows 
 Brutality I Tier: 1
 Supports any Skill that deals damage, boosting its Physical damage at the expense of all other Damage Types .
 Rain of Arrows 
 Brutality II Tier: 2 (Item Level 16)
 Supports any Skill that deals damage, boosting its Physical damage at the expense of all other Damage Types .
 Rain of Arrows 
 Pure Brutality Tier: 5 (Item Level 55)
 Supports any Skill that deals damage, boosting its Physical damage at the expense of all other Damage Types .
 Rain of Arrows 
 Lifetap Tier: 2 (Item Level 16)
 Supports any Skill, turning its Mana cost into a Life cost. Cannot Support Skills which reserve Spirit .
 Rain of Arrows 
 Atalui's Bloodletting Supports any Skill, turning a portion of its Mana cost into a Life cost. Supported Skills also Gain a portion of their Life cost as extra Physical damage. Cannot Support Skills which reserve Spirit .
 Rain of Arrows 
 Execute I Tier: 1
 Supports any Skill that Hits , causing it to deal more damage against targets on Low Life .
 Rain of Arrows 
 Execute II Tier: 4 (Item Level 45)
 Supports any Skill that Hits , causing it to deal more damage against targets on Low Life .
 Rain of Arrows 
 Execute III Tier: 5 (Item Level 55)
 Supports any Skill that Hits , causing it to deal more damage against targets on Low Life , as well as dealing more damage while you are on Low Life .
 Rain of Arrows 
 Ignite I Tier: 1
 Supports any Skill that Hits , making it more likely to Ignite and causing inflicted Ignites to deal their damage more quickly.
 Rain of Arrows 
 Ignite II Tier: 3 (Item Level 33)
 Supports any Skill that Hits , making it more likely to Ignite and causing inflicted Ignites to deal their damage more quickly.
 Rain of Arrows 
 Ignite III Tier: 5 (Item Level 55)
 Supports any Skill that Hits , making it more likely to Ignite and causing inflicted Ignites to deal their damage more quickly.
 Rain of Arrows 
 Searing Flame I Tier: 2 (Item Level 16)
 Supports any Skill that Hits , causing inflicted Ignites to deal more damage but its Hits to deal less damage.
 Rain of Arrows 
 Searing Flame II Tier: 3 (Item Level 33)
 Supports any Skill that Hits , causing inflicted Ignites to deal more damage but its Hits to deal less damage.
 Rain of Arrows 
 Searing Flame III Tier: 4 (Item Level 45)
 Supports any Skill that Hits , causing inflicted Ignites to deal more damage but its Hits to deal less damage.
 Rain of Arrows 
 Eternal Flame I Tier: 1
 Supports any Skill that Hits , causing its Ignites to last longer.
 Rain of Arrows 
 Eternal Flame II Tier: 3 (Item Level 33)
 Supports any Skill that Hits , causing its Ignites to last longer.
 Rain of Arrows 
 Inferno Tier: 4 (Item Level 45)
 Supports any Skill that Hits , causing it to refresh Ignites on Critical Hit .
 Rain of Arrows 
 Exploit Weakness Tier: 2 (Item Level 16)
 Supports any Skill that Hits , causing it to deal more damage against targets with Broken Armour but preventing it from Breaking Armour itself. Cannot Support Skills that Consume Broken Armour .
 Rain of Arrows 
 Combustion Tier: 3 (Item Level 33)
 Supports Attacks Skills. Killing an enemy Ignited by Supported Skills imbues your Attacks with Fire damage for a short time.
 Rain of Arrows 
 Stun I Tier: 2 (Item Level 16)
 Supports any Skill that Hits , causing it to build up Stun more quickly.
 Rain of Arrows 
 Stun II Tier: 4 (Item Level 45)
 Supports any Skill that Hits , causing it to build up Stun more quickly.
 Rain of Arrows 
 Relentless Stun Tier: 5 (Item Level 55)
 Supports any Skill that Hits , causing it to build up Stun significantly more quickly, at the cost of damage.
 Rain of Arrows 
 Break Endurance Tier: 2 (Item Level 16)
 Supports Skills that Hit , causing the Skill to have a chance based on the target's Power to grant an Endurance Charge when Fully Breaking target Armour .
 Rain of Arrows 
 Armour Demolisher I Tier: 1
 Supports any Skill that Hits , causing Armour Break it inflicts to be stronger.
 Rain of Arrows 
 Armour Demolisher II Tier: 3 (Item Level 33)
 Supports any Skill that Hits , causing Armour Break it inflicts to be stronger.
 Rain of Arrows 
 Rageforged I Tier: 4 (Item Level 45)
 Supports any damaging Skill that you use or Trigger yourself, causing it to spend Rage to deal more damage. If you don't have enough Rage to spend, the damage bonus will not apply.
 Rain of Arrows 
 Rageforged II Tier: 5 (Item Level 55)
 Supports any damaging Skill that you use or Trigger yourself, causing it to spend Rage to deal more damage, with a chance to skip spending Rage while still benefitting as though it had. If you don't have enough Rage to spend, the damage bonus will not apply.
 Rain of Arrows 
 Armour Explosion Tier: 1
 Supports Attacks and Warcries that Hit , causing them to Trigger a Fiery Explosion when they Fully Break an enemy's Armour .
 Rain of Arrows 
 Armour Implosion Tier: 3 (Item Level 33)
 Supports Attacks and Warcries that Hit , causing them to Trigger an Implosion when they Hit an enemy with Fully Broken Armour but preventing it from Breaking Armour itself. Cannot Support Skills that Consume Broken Armour .
 Rain of Arrows 
 Fire Exposure Tier: 4 (Item Level 45)
 Supports any Skill that Hits , causing it to inflict Exposure when it inflicts Ignite 
 Rain of Arrows 
 Deep Cuts I Tier: 3 (Item Level 33)
 Supports any Skill that Hits , causing it to deal less damage but inflict more potent Bleeding .
 Rain of Arrows 
 Deep Cuts II Tier: 5 (Item Level 55)
 Supports any Skill that Hits , causing it to deal less damage but inflict more potent Bleeding .
 Rain of Arrows 
 Compound Fracture Tier: 3 (Item Level 33)
 Supports Skills that Hit . Supported Skills Aggravate Bleeding on Hitting Heavily Stunned targets.
 Rain of Arrows 
 Armour Break II Supports Skills that Hit , causing those Hits to Break Armour based on a portion of Physical damage dealt. On Fully Breaking Armour with Supported Skills, you have a chance to gain an Endurance Charge .
 Rain of Arrows 
 Armour Break III Supports Skills that Hit , causing those Hits to Break Armour based on a portion of Physical damage dealt. On Fully Breaking Armour with Supported Skills, you have a chance to gain an Endurance Charge .
 Rain of Arrows 
 Elemental Armament I Tier: 1
 Supports Attacks that Hit , causing them to deal more Elemental damage.
 Rain of Arrows 
 Elemental Armament II Tier: 2 (Item Level 16)
 Supports Attacks that Hit , causing them to deal more Elemental damage.
 Rain of Arrows 
 Elemental Confluence Tier: 5 (Item Level 55)
 Supports Attacks that Hit , causing them to deal more Elemental damage and to deal more damage for each Elemental Ailment on targets they Hit . Supported Skills cannot themselves inflict Elemental Ailments .
 Rain of Arrows 
 Heft Tier: 5 (Item Level 55)
 Supports Skills which deal damage, increasing the maximum Physical damage of their Hits .
 Rain of Arrows 
 Rusted Spikes Supports Skills which deal damage with Hits . When Supported Skills Pin a target, they also Aggravate Bleeding on that target.
 Rain of Arrows 
 Concoct I Tier: 2 (Item Level 16)
 Supports Skills you use yourself which Hit . Supported Skills consume a percentage of your maximum Life Flask charges, inflicting more powerful Bleeding based on Life Flask charges consumed.
 Rain of Arrows 
 Concoct II Tier: 4 (Item Level 45)
 Supports Skills you use yourself which Hit . Supported Skills consume a percentage of your maximum Life Flask charges, inflicting more powerful Bleeding based on Life Flask charges consumed.
 Rain of Arrows 
 Defy I Tier: 2 (Item Level 16)
 Supports Attacks you use yourself that Hit . Hit damage from Supported Skills is Lucky if you are Surrounded .
 Rain of Arrows 
 Defy II Tier: 5 (Item Level 55)
 Supports Attacks you use yourself that Hit . Hit damage from Supported Skills is Lucky if you are Surrounded .
 Rain of Arrows 
 Haemocrystals Tier: 2 (Item Level 16)
 Supports Attacks you use yourself that Hit . Supported Skills cannot inflict Bleeding and Trigger Haemocrystals on Hitting a Bleeding target, to launch explosive blood-filled Fragments .
 Rain of Arrows 
 Dauntless Supports any Skill that Hits . Supported Skills cannot be used unless you have been stationary for a certain duration, but deal increasingly more damage the longer you are stationary. Cannot Support Skills which have a Cooldown or an existing Usage Condition .
 Rain of Arrows 
 Incision Supports Attacks that Hit . Supported Skills inflict Incision on Hit , which causes targets to be increasingly more likely to be inflicted with Bleeding . All Incision is removed from a target on inflicting it with Bleeding .
 Rain of Arrows 
 Stoicism I Tier: 3 (Item Level 33)
 Supports Attacks you use yourself that Hit . Supported Skills steadily gain more damage, up to a cap. This damage bonus is reset if you Dodge Roll or use a Travel Skill.
 Rain of Arrows 
 Stoicism II Tier: 5 (Item Level 55)
 Supports Attacks you use yourself that Hit . Supported Skills steadily gain more damage, up to a cap. This damage bonus is reset if you Dodge Roll or use a Travel Skill.
 Rain of Arrows 
 Enduring Impact I Tier: 1
 Supports any Skill that Hits , giving it a chance to grant an Endurance Charge when causing a Heavy Stun . 
 Rain of Arrows 
 Enduring Impact II Tier: 4 (Item Level 45)
 Supports any Skill that Hits , giving it a chance to grant an Endurance Charge when causing a Heavy Stun . 
 Rain of Arrows 
 Xoph's Pyre Supports Skills that Hit , granting extra Chaos damage and causing Chaos damage to Contribute to Ignite .
 Rain of Arrows 
 Uul-Netol's Embrace Supports Skills that Hit , granting extra Chaos damage and causing Chaos damage to Break Armour .
 Rain of Arrows 
 Uhtred's Exodus Supports Skills which have levels, granting them many additional levels as long as no other Support Gems are Supporting the Skill.
 Rain of Arrows 
 Uhtred's Omen Supports Skills which have levels, granting them many additional levels as long as exactly one other Support Gem is Supporting the Skill.
 Rain of Arrows 
 Uhtred's Augury Supports Skills which have levels, granting them many additional levels as long as exactly two other Support Gems are Supporting the Skill.
 Rain of Arrows 
 Amanamu's Tithe Supports any Skill that Hits , granting an Abyssal Monster Modifier when it Culls a target.
 Rain of Arrows 
 Zerphi's Infamy Supports Attacks and Warcries you use yourself. Supported Skills gain a Glory requirement, and build Glory when you spend Life on Skills. Supported Skills deal more damage and have significantly
 increased area of effect.
 Rain of Arrows 
 Overpowering Fury Tier: 3 (Item Level 33)
 Supports damaging Skills and Warcries you use or Trigger yourself. Heavily Stunning a target with Supported Skills infuses your damage with Physical damage for a short time.
 Rain of Arrows 
 Open Wound Tier: 1
 Supports Attacks that Hit , causing targets to take increased Physical damage from all sources while inflicted with Bleeding from those skills.
 Rain of Arrows 
 Open Wound II Tier: 5 (Item Level 55)
 Supports Attacks that Hit , increasing the duration of Bleeding they inflict and making targets take increased Physical damage from all sources for as long as that Bleeding lasts.
 Rain of Arrows 
 Gouge Tier: 2 (Item Level 16)
 Supports Attacks you use yourself that Hit , causing them to carve Flesh Chunks from targets when inflicting Bleeding .
 Rain of Arrows 
 Sevira's Devotion Supports Attacks that Hit , triggering Blood Nova from the struck enemy.
 Rain of Arrows 
 Breaking Pin Tier: 1
 Supports any Skill that Hits , causing targets Pinned by Supported Skills to also have their Armour Broken when Hit .
 Rain of Arrows 
 Inner Rage Tier: 5 (Item Level 55)
 Supports Attacks , causing them to grant Rage when Consuming Darkness .
 Rain of Arrows 
 Rapid Attacks I Tier: 1
 Supports Attacks , causing them to Attack faster.
 Rain of Arrows 
 Rapid Attacks II Tier: 4 (Item Level 45)
 Supports Attacks , causing them to Attack faster.
 Rain of Arrows 
 Multishot I Tier: 1
 Supports Projectile Skills, making them fire extra Projectiles . Also lowers Attack and Cast speed of Supported Skills, as well as lessening their damage.
 Rain of Arrows 
 Multishot II Tier: 2 (Item Level 16)
 Supports Projectile Skills, making them fire extra Projectiles . Also lowers Attack and Cast speed of Supported Skills, as well as lessening their damage.
 Rain of Arrows 
 Projectile Acceleration Tier: 1
 Supports Projectile Skills, making those Projectiles travel faster.
 Rain of Arrows 
 Phasing Tier: 4 (Item Level 45)
 Supports Projectile Skills, making those Projectiles travel faster, and causing them to not collide with nearby targets.
 Rain of Arrows 
 Heightened Accuracy I Tier: 1
 Supports Attacks that Hit , causing them to gain Accuracy .
 Rain of Arrows 
 Heightened Accuracy II Tier: 3 (Item Level 33)
 Supports Attacks that Hit , causing them to gain Accuracy , and never miss against targets on full Life.
 Rain of Arrows 
 Lightning Attunement Tier: 1
 Supports any Skill that Hits , causing it to Gain Lightning damage but deal less Cold and Fire damage.
 Rain of Arrows 
 Surprise Attack Tier: 2 (Item Level 16)
 Supports any Skill that Hits , causing it to Blind on Hit against targets on full life.
 Rain of Arrows 
 Blinding Potency Tier: 5 (Item Level 55)
 Supports any Skill that Hits , causing Blind it inflicts to have increased effect.
 Rain of Arrows 
 Heavy Projectiles I Tier: 1
 Supports Projectile Skills, making those Projectiles travel more slowly but deal more damage.
 Rain of Arrows 
 Heavy Projectil
```
