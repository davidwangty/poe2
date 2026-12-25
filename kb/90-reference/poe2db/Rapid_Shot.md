# 疾射 / Rapid Shot

> 來源 https://poe2db.tw/tw/Rapid_Shot · 擷取 2026-12-24T16:32:58.246Z

**說明:** 為你的十字弓裝填一個裝有高熱矢的大容量彈匣。發射時會在你的十字弓上累積熱能，其他技能可消耗熱能以獲得額外加成。再次使用此技能會重新裝填彈匣。

**Description:** Load your Crossbow with a large clip of heated bolts. Heat builds up on your Crossbow as you fire them. Other Skills can Consume Heat for extra benefits. Using this Skill again Reloads the clip.

## 繁中內容

```text
SkillGemRapidShot "> 
 疾射 
 攻擊 
 彈藥 , 投射物 , 火焰 
 階級: 5 
 等級: (5 — 20) 
 需求: 等級 (14 — 90) , (17 — 86) 力量 , (17 — 86) 敏捷 
 需求: 十字弓 
 為你的十字弓裝填 一個裝有高熱矢的大容量彈匣。發射時會在你的 十字弓 上累積 熱能 ，其他技能可消耗 熱能 以獲得額外加成。再次使用此技能會 重新裝填 彈匣。
 彈藥 
 每個彈夾會裝填 100 發弩箭
 action allowed queue time override ms [1000] 
 action can be used in aiming stance [1] 
 base deal no damage [1] 
 can be used instantly in any set [1] 
 can perform skill while moving [1] 
 display statset hide usage stats [1] 
 投射物 
 消耗: (1 — 5) 魔力 
 攻擊速度: 基礎的 550% 
 攻擊傷害: 基礎的 (37 — 94)% 
 投射物速度: 32.5 metres per Second 
 發射一連串熱能弩箭。在你發射時， 熱能 會在你的 十字弓 上累積至上限。其他技能可消耗 熱能 來獲得額外效果。
 將 60 %的 物理 傷害 轉換 為 火焰 傷害
 熱能上限 (30 — 45) 
 action do not face target [1] 
 action required target facing angle tolerance degrees [60] 
 action requires aiming stance [1] 
 active skill facing angle turn duration ms [100] 
 active skill override turn duration ms [100] 
 base is projectile [1] 
 base knockback distance [30] 
 can perform skill while moving [1] 
 check for targets between initiator and projectile source [1] 
 crossbow barrage debuff duration ms [300] 
 crossbow barrage recoil per shot [1] 
 crossbow barrage total recoil buff count [8] 
 disable visual hit effect [1] 
 has modular projectiles enabled [1] 
 movement speed +% final while performing action [-70] 
 movement speed acceleration +% per second while performing action [160] 
 precise cursor targeting uses contact point height offset [1] 
 projectile uses contact direction [1] 
 projectile uses contact position [1] 
 projectiles crossbow barrage [1] 
 should use additive aiming animation [1] 
 來自品質的額外效果： 
 熱能上限 (0 — 15) 
 (0 — 20) %更多 攻擊 速度 
 可以在技能面板管理技能。
 Rapid Shot
 Show hidden stats Open Video 
 Recommended Support Gems /5 
 階級 寶石 
 1 火焰同調 , 疾速攻擊 I , 多重射擊 I 
 2 多重射擊 II , 元素武裝 II , 全新彈匣 
 3 犧牲 , 機動性 , 博弈射擊 
 4 煉獄 , 靈活裝填 , 迅敏彈匣 
 5 穿透 III , 記量彈藥保存 , 堅忍 II 
 來自 /1
 未切割的技能寶石（等級 5） 
 Level Effect /36 
 等級 Requires 等級 力量 敏捷 投射物 熱能上限 26 
 5 14 17 17 37% 30, 1 
 6 18 20 20 40% 31, 1 
 7 22 24 24 43% 32, 1 
 8 26 28 28 46% 33, 1 
 9 31 32 32 49% 34, 1 
 10 36 37 37 51% 35, 1 
 11 41 41 41 54% 36, 1 
 12 46 46 46 58% 37, 1 
 13 52 51 51 61% 38, 1 
 14 58 57 57 65% 39, 1 
 15 64 62 62 69% 40, 1 
 16 66 64 64 73% 41, 1 
 17 72 70 70 78% 42, 1 
 18 78 75 75 83% 43, 1 
 19 84 80 80 88% 44, 1 
 20 90 86 86 94% 45, 1 
 21 100% 46, 1 
 22 107% 47, 1 
 23 114% 48, 1 
 24 122% 49, 1 
 25 130% 50, 1 
 26 139% 51, 1 
 27 148% 52, 1 
 28 158% 53, 1 
 29 168% 54, 1 
 30 179% 55, 1 
 31 191% 56, 1 
 32 204% 57, 1 
 33 218% 58, 1 
 34 232% 59, 1 
 35 248% 60, 1 
 36 264% 61, 1 
 37 282% 62, 1 
 38 301% 63, 1 
 39 321% 64, 1 
 40 342% 65, 1 
 關鍵字
 Physical damage , Fire damage , 消耗 
 Id
 RapidShot
 BaseType 
 疾射
 Class 
 技能寶石 
 TargetTypes
 任何, 地面, 
 Type
 CrossbowAmmoSkill, ReservesManually, 攻擊, Hit, UsableWhileMoving, 技能可幻影射手, DoesNotBreakStealth
 ItemType
 Metadata/Items/Gem/SkillGemRapidShot
 ActiveSkillsCode
 rapid_shot_ammo
 Version history /5 
 版本 Changes 
 1.0.1 * 疾射：減少約 50%。
 1.0.0 - 疾射 ：現在擁有 20% 更多攻擊速度（原為 +30 最大熱能上限）。
 - 疾射 ：不再過熱，意即達到最大熱能後仍可持續射擊。
 0.5.1 * 修正了一個關於「幻影射手」在使用「狙擊」、「爆破箭矢」和「疾射」等引導類弓箭技能時鎖定目標錯誤的問題。
 0.5.0 * 修正了一個導致「幻影射手」與「幻影銳眼」在使用「疾射」及類似技能時，無法正確旋轉朝向並跟隨其目標的問題。
 0.3.0 - 疾射 ：不再有發射前延遲或50%降低的裝填速度。現在在所有寶石等級下擁有100最大彈藥（原為50–87），並且在寶石等級5–20時具有30–45最大熱量（原為17–24）。現在在寶石等級5–20時造成37–94%攻擊傷害（原為21–47%）。品質現在賦予+0–15最大熱量（原為+0–5）。熱量不再使疾射獲得火焰傷害。取而代之，達到最大熱量時會使你在10秒內無法使用該技能。現在每次攻擊獲得熱量，而非每0.25秒獲得。熱量現在在4秒未獲得後開始衰減，每秒減少10點。熱量不再使擲彈技能獲得火焰傷害。取而代之，爆炸擲彈與集束擲彈消耗15點熱量以獲得50%火焰傷害，而烈焰射擊消耗30點熱量以獲得50%更多點燃強度。
 Supported By /262 
 火焰同調 階級: 1
 輔助任何會 擊中 的技能，使其 獲得 火焰 傷害，但造成更少 冰冷 和 閃電 傷害。
 裝填疾射 疾射 
 效率 I 階級: 1
 輔助任何擁有消耗的技能，使其使用所需的消耗減少。無法輔助保留 精魂 的技能。
 裝填疾射 疾射 
 效率 II 階級: 4 (物品等級 45)
 輔助任何技能，使其使用消耗減少。無法輔助保留 精魂 的技能。
 裝填疾射 疾射 
 擊退 階級: 3 (物品等級 33)
 輔助任何會 擊中 的技能，使其 擊退 目標。
 裝填疾射 疾射 
 生命偷取 I 階級: 2 (物品等級 16)
 輔助會 擊中 的 攻擊 ，使其 物理 傷害 偷取 生命。
 裝填疾射 疾射 
 生命偷取 II 階級: 3 (物品等級 33)
 輔助會 擊中 的 攻擊 ，使其 物理 傷害 偷取 生命。
 裝填疾射 疾射 
 生命偷取 III 階級: 5 (物品等級 55)
 輔助 攻擊 技能，使其 物理 傷害可以 偷取 生命，且此方法獲得的 偷取 不會在滿血時被移除。
 裝填疾射 疾射 
 火焰穿透 II 輔助任何會 擊中 敵人的技能，使 擊中 無視敵人的 火焰 抗性。
 裝填疾射 疾射 
 流血 I 輔助任何會 擊中 目標的技能，有一定機率造成 流血 。
 裝填疾射 疾射 
 流血 II 輔助任何會 擊中 目標的技能，有一定機率造成 流血 。
 裝填疾射 疾射 
 流血 III 輔助任何會 擊中 目標的技能，使其造成 流血 。
 裝填疾射 疾射 
 流血 IV 輔助任何會 擊中 的技能，使其對 流血 目標造成更多 近戰 物理 傷害，但自身無法造成 流血 。被輔助的技能也會在 擊中 時造成 切割 。
 裝填疾射 疾射 
 犧牲 階級: 3 (物品等級 33)
 輔助 攻擊 ，使它們對處於 點燃 狀態的敵人造成額外 火焰 傷害，但使它們自身無法 點燃 敵人。
 裝填疾射 疾射 
 野性殘暴 I 階級: 1
 輔助任何造成傷害的技能，犧牲所有其他 傷害類型 提高其 物理 傷害。
 裝填疾射 疾射 
 野性殘暴 II 階級: 2 (物品等級 16)
 輔助任何造成傷害的技能，犧牲所有其他 傷害類型 提高其 物理 傷害。
 裝填疾射 疾射 
 純粹殘暴 階級: 5 (物品等級 55)
 輔助任何造成傷害的技能，犧牲所有其他 傷害類型 來提升其 物理 傷害。
 裝填疾射 疾射 
 活栓 階級: 2 (物品等級 16)
 輔助任何技能，使其的魔力消耗轉換為消耗生命。無法輔助保留 精魂 的技能。
 裝填疾射 疾射 
 阿特路伊的出血 輔助任何技能，使其一部分的魔力消耗轉換為消耗生命。被輔助的技能會 獲得 相當於部分生命消耗的額外 物理 傷害。無法輔助保留 精魂 的技能。
 裝填疾射 疾射 
 處刑 I 階級: 1
 輔助任何會 擊中 的技能，使其對 貧血 目標造成更多傷害。
 裝填疾射 疾射 
 處刑 II 階級: 4 (物品等級 45)
 輔助任何會 擊中 目標的技能，使其對 貧血 目標造成更多傷害。
 裝填疾射 疾射 
 處刑 III 階級: 5 (物品等級 55)
 輔助任何會 擊中 目標的技能，使其對 貧血 目標造成更多傷害，且當你在 貧血狀態 時，會造成更多傷害。
 裝填疾射 疾射 
 點燃 I 階級: 1
 輔助任何會 擊中 目標的技能，使其更容易施加 點燃 並使施加於其的 點燃 造成傷害的速度更加快速。
 裝填疾射 疾射 
 點燃 II 階級: 3 (物品等級 33)
 輔助任何會 擊中 目標的技能，使其更容易施加 點燃 並使施加於其的 點燃 造成傷害的速度更加快速。
 裝填疾射 疾射 
 點燃 III 階級: 5 (物品等級 55)
 輔助任何會 擊中 目標的技能，使其更容易 點燃 並使造成的 點燃 更快造成傷害。
 裝填疾射 疾射 
 燒灼烈焰 I 階級: 2 (物品等級 16)
 輔助任何會 擊中 目標的技能，使 點燃 造成更高的傷害，但降低 擊中 造成的傷害。
 裝填疾射 疾射 
 燒灼烈焰 II 階級: 3 (物品等級 33)
 輔助任何會 擊中 目標的技能，使 點燃 造成更高的傷害，但降低 擊中 造成的傷害。
 裝填疾射 疾射 
 燒灼烈焰 III 階級: 4 (物品等級 45)
 輔助任何會 擊中 目標的技能，使其造成更多的 點燃 傷害，但更少 擊中 傷害。
 裝填疾射 疾射 
 永恆烈焰 I 階級: 1
 輔助任何會 擊中 的技能，使其造成的 點燃 持續時間更長。
 裝填疾射 疾射 
 永恆烈焰 II 階級: 3 (物品等級 33)
 輔助任何會 擊中 目標的技能，使其受到的 點燃 持續時間延長。
 裝填疾射 疾射 
 煉獄 階級: 4 (物品等級 45)
 輔助任何會 擊中 目標的技能，使其造成 暴擊 時刷新 點燃 效果。
 裝填疾射 疾射 
 攻其之弱 階級: 2 (物品等級 16)
 輔助任何會 擊中 的技能，使其對 護甲 遭破壞的目標造成更多傷害，但其本身無法 破壞護甲 。無法輔助會 消耗 護甲破壞 的技能。
 裝填疾射 疾射 
 燃燒 階級: 3 (物品等級 33)
 輔助 攻擊 技能。擊殺被受輔助技能 點燃 的敵人時，會在短時間內為你的 攻擊 灌注 火焰 傷害。
 裝填疾射 疾射 
 暈眩 I 階級: 2 (物品等級 16)
 輔助任何會 擊中 目標的技能，使其 暈眩 累積更快。
 裝填疾射 疾射 
 暈眩 II 階級: 4 (物品等級 45)
 輔助任何會 擊中 目標的技能，使其 暈眩 累積更快。
 裝填疾射 疾射 
 無情暈眩 階級: 5 (物品等級 55)
 輔助任何會 擊中 目標的技能，使其 暈眩 累積大幅加快但減少傷害。
 裝填疾射 疾射 
 打破忍耐 階級: 2 (物品等級 16)
 輔助任何會 擊中 的技能，使其會根據目標的 強度 在 完全破壞 目標的 護甲 時有機率獲得一顆 耐力球 。
 裝填疾射 疾射 
 護甲破壞者 I 階級: 1
 輔助任何技能，加強其 護甲破壞 效果。
 裝填疾射 疾射 
 護甲破壞者 II 階級: 3 (物品等級 33)
 輔助任何技能，加強其 護甲破壞 效果。
 裝填疾射 疾射 
 盛怒鍛造 I 階級: 4 (物品等級 45)
 輔助任何由自身使用或 觸發 的傷害技能，使其消耗 盛怒 來造成更多傷害。如果你的 盛怒 不足，則無法獲得傷害加成。
 裝填疾射 疾射 
 盛怒鍛造 II 階級: 5 (物品等級 55)
 輔助任何由自身使用或 觸發 的傷害技能，使其消耗 盛怒 來造成更多傷害。有一定機率在不消耗 盛怒 下，仍視為已消耗而獲得效益。如果你的 盛怒 不足以消耗，則無法獲得傷害加成。
 裝填疾射 疾射 
 護甲爆破 階級: 1
 輔助會 擊中 的 攻擊 和 戰吼 ，使其 完全破壞 目標的 護甲 時觸發 火焰 爆炸。
 裝填疾射 疾射 
 護甲內爆 階級: 3 (物品等級 33)
 輔助會造成 擊中 的 攻擊 和 戰吼 。當被輔助的技能 擊中 受到 完全破甲 的敵人時會 觸發 內爆，但會使其本身無法造成 護甲破壞 。無法輔助會 消耗 破甲 的技能。
 裝填疾射 疾射 
 火焰曝曬 階級: 4 (物品等級 45)
 輔助任何會 擊中 的技能，使其施加 點燃 時造成 曝曬 。
 裝填疾射 疾射 
 深度切割 I 階級: 3 (物品等級 33)
 輔助任何會 擊中 的技能，使其造成更少傷害，但造成更強力的 流血 。
 裝填疾射 疾射 
 深度切割 II 階級: 5 (物品等級 55)
 輔助任何會 擊中 目標的技能，使其造成更少傷害，但造成更強效的 流血 。
 裝填疾射 疾射 
 破裂累積 階級: 3 (物品等級 33)
 輔助會 擊中 的技能。被輔助的技能 擊中 沉重暈眩 的目標時，會 加劇 其身上的 流血 。
 裝填疾射 疾射 
 護甲破壞 II 輔助會 擊中 目標的技能，使 擊中 根據造成 物理傷害 的一部分造成 護甲破壞 。以被輔助的技能 完全破甲 時，你有機率會獲得一顆 耐力球 。
 裝填疾射 疾射 
 護甲破壞 III 輔助會 擊中 目標的技能，使 擊中 根據造成 物理傷害 的一部分造成 護甲破壞 。以被輔助的技能 完全破甲 時，你有機率獲得一顆 耐力球 。
 裝填疾射 疾射 
 元素武裝 I 階級: 1
 輔助會 擊中 的 攻擊 技能，使其造成更多 元素 傷害。
 裝填疾射 疾射 
 元素武裝 II 階級: 2 (物品等級 16)
 輔助 攻擊 ，使其造成更多 元素 傷害。
 裝填疾射 疾射 
 元素匯流 階級: 5 (物品等級 55)
 輔助會 擊中 的 攻擊 技能，使其根據 擊中 目標身上的 元素異常狀態 數量造成更多傷害。但被輔助的技能本身無法造成 元素異常狀態 。
 裝填疾射 疾射 
 雙管 I 階級: 1
 輔助 十字弓 彈藥 技能，使其犧牲 裝填 速度來額外 裝填 一發弩箭。
 裝填疾射 疾射 
 雙管 II 階級: 2 (物品等級 16)
 輔助 十字弓 彈藥 技能，使其犧牲 裝填 速度來額外 裝填 一發弩箭。
 裝填疾射 疾射 
 雙管 III 階級: 5 (物品等級 55)
 輔助 十字弓 彈藥 技能，使其額外 裝填 一發弩箭。
 裝填疾射 疾射 
 自動裝填 輔助 十字弓 彈藥 技能，使其在 沉重暈眩 一名目標時自動 裝填 。
 裝填疾射 疾射 
 全新彈匣 階級: 2 (物品等級 16)
 輔助 十字弓 技能，使過去 8 秒內由該技能 裝填 的每支弩箭造成更多傷害。
 裝填疾射 疾射 
 迅敏彈匣 階級: 4 (物品等級 45)
 輔助 十字弓 技能，使過去 4 秒內由該技能 裝填 的每支弩箭造成更多傷害。
 裝填疾射 疾射 
 分量 階級: 5 (物品等級 55)
 輔助造成傷害的技能，提高其 擊中 的最大 物理 傷害。
 裝填疾射 疾射 
 善的雄心 輔助可發射 投射物 的技能。最初由被輔助的技能生成的 投射物 必定會 穿透 點燃 的目標，但被輔助的技能本身無法施加 點燃 。
 疾射 
 銹蝕尖刺 輔助 擊中 時會造成傷害的技能。當被輔助的技能 釘身 一名目標時，也會 加劇 該目標的 流血 。
 裝填疾射 疾射 
 調製 I 階級: 2 (物品等級 16)
 輔助由自身使用且會 擊中 的技能。被輔助的技能會消耗一定百分比的最大生命 藥劑 充能，並根據消耗的生命 藥劑 充能來造成更強力的 流血 效果。
 裝填疾射 疾射 
 調製 II 階級: 4 (物品等級 45)
 輔助由自身使用且會 擊中 的技能。被輔助的技能會消耗一定百分比的最大生命 藥劑 充能，並根據消耗的生命 藥劑 充能來造成更強力的 流血 效果。
 裝填疾射 疾射 
 違抗 I 階級: 2 (物品等級 16)
 輔助由自身使用、且會 擊中 的 攻擊 技能。 若你被 包圍 ，被輔助的技能的 擊中 傷害很 幸運 。
 裝填疾射 疾射 
 違抗 II 階級: 5 (物品等級 55)
 輔助由自身使用的 攻擊 技能。 若你 被包圍 ，被輔助的技能的 擊中 傷害很 幸運 。
 裝填疾射 疾射 
 血晶 階級: 2 (物品等級 16)
 輔助由你自身使用、會造成 擊中 的 攻擊 技能。被輔助的技能無法施加 流血 ，且在 擊中 處於 流血 狀態的目標時會 觸發 血晶，發射出充滿鮮血的爆裂 碎片 。
 裝填疾射 疾射 
 無畏 輔助任何會 擊中 的技能。未保持靜止不動一段時間，被輔助的技能便無法使用，但你保持靜止的時間越久，其傷害便會逐漸增加。無法輔助具有冷卻時間，或另一種使用 條件 的技能。
 裝填疾射 疾射 
 切割 輔助會 擊中 的 攻擊 技能。被輔助的技能 擊中 時也會造成 切割 ，使目標更容易受到 流血 效果。造成 流血 時便會移除目標的所有 切割 效果。
 裝填疾射 疾射 
 堅忍 I 階級: 3 (物品等級 33)
 輔助由自身使用的 攻擊 技能。被輔助的技能會穩定地獲得更多傷害，直至達到上限。此傷害加成會在你使用閃避翻滾或 快行 技能時重置。
 裝填疾射 疾射 
 堅忍 II 階級: 5 (物品等級 55)
 輔助由自身使用的 攻擊 技能。被輔助的技能會穩定地獲得更多傷害，直至達到上限。此傷害加成會在你使用閃避翻滾或 快行 技能時重置。
 裝填疾射 疾射 
 堅忍衝擊 I 階級: 1
 輔助任何會 擊中 的技能，使其有機會在造成 沉重暈眩 時獲得一個 耐力球 。 
 裝填疾射 疾射 
 堅忍衝擊 II 階級: 4 (物品等級 45)
 輔助任何會 擊中 的技能，使其有機會在造成 沉重暈眩 時獲得一個 耐力球 。 
 裝填疾射 疾射 
 索伏的燃焰 輔助會造成 傷害型擊中 的技能，賦予其額外 混沌 傷害，並使 混沌 傷害 貢獻 至 點燃 。
 裝填疾射 疾射 
 烏爾尼多的擁抱 輔助會造成 傷害型擊中 的技能，賦予其額外 混沌 傷害，並使 混沌 傷害可以 護甲破壞 。
 裝填疾射 疾射 
 烏特雷的出走 輔助擁有等級的技能，若被輔助的技能沒有搭配其他輔助寶石，則賦予其許多額外等級。
 裝填疾射 疾射 
 烏特雷的徵兆 輔助可升級的技能，若被輔助的技能恰好搭配一顆其他輔助寶石，則賦予其額外等級。無法輔助無等級的技能。
 裝填疾射 疾射 
 烏特雷的占卜術 輔助可升級的技能，若被輔助的技能恰好搭配兩顆其他輔助寶石，則賦予其額外等級。無法輔助無等級的技能。
 裝填疾射 疾射 
 阿姆那姆的稅賦 輔助任何會 擊中 目標的技能，使其的 撲殺 一名目標時賦予你一條深淵怪物詞綴。
 裝填疾射 疾射 
 澤佛伊的惡名 輔助自身使用的 攻擊 和 戰吼 。被輔助的技能獲得 榮耀 消耗需求，且在你消耗生命施放技能時累積 榮耀 。被輔助的技能造成更多傷害，且顯著
的提升範圍效果。
 裝填疾射 疾射 
 壓倒性狂怒 階級: 3 (物品等級 33)
 輔助由你自身使用或 觸發 的傷害與 戰吼 技能。使用被輔助的技能對目標造成 沉重暈眩 時，你的傷害會在短時間內附帶 物理 傷害。
 裝填疾射 疾射 
 開放性傷口 階級: 1
 輔助會造成 擊中 的 攻擊 技能。使被該技能施加 流血 的目標，在受該 流血 影響期間增加來自所有來源的承受 物理 傷害。
 裝填疾射 疾射 
 開放性傷口 II 階級: 5 (物品等級 55)
 輔助會造成 擊中 的 攻擊 技能。延長該技能所施加的 流血 持續時間，且使被該技能施加 流血 的目標，在受該 流血 影響期間增加來自所有來源的承受 物理 傷害。
 裝填疾射 疾射 
 挖鑿 階級: 2 (物品等級 16)
 輔助會 擊中 的 攻擊 ，使其在施加 流血 時從目標身上割下血肉塊。
 裝填疾射 疾射 
 瑟薇拉的虔誠 輔助會造成 擊中 的 攻擊 ，從被擊中的敵人身上觸發鮮血新星。
 裝填疾射 疾射 
 碎釘破身 階級: 1
 輔助任何會造成 擊中 的技能。當受到被輔助技能 釘身 的目標被 擊中 時，也會 破壞其護甲 。
 裝填疾射 疾射 
 壓抑怒火 階級: 5 (物品等級 55)
 輔助 攻擊 ，使其在 消耗 黑暗 時賦予 盛怒 。
 裝填疾射 疾射 
 疾速攻擊 I 階級: 1
 輔助 攻擊 ，使 攻擊 加快。
 裝填疾射 疾射 
 疾速攻擊 II 階級: 4 (物品等級 45)
 輔助 攻擊 ，使 攻擊 加快。
 裝填疾射 疾射 
 多重射擊 I 階級: 1
 輔助 投射物 技能，使其發射額外的 投射物 ，同時降低被輔助的技能的 攻擊 和施法速度，並減少其傷害。
 疾射 
 多重射擊 II 階級: 2 (物品等級 16)
 輔助 投射物 技能，使其發射額外的 投射物 ，同時降低被輔助的技能的 攻擊 和施法速度，並減少其傷害。
 疾射 
 新星投射物 階級: 2 (物品等級 16)
 輔助 投射物 技能，使其以環狀方式發射 投射物 ，但傷害較低。無法輔助從上方降下 投射物 的技能。
 疾射 
 投射物加速 階級: 1
 輔助 投射物 技能，使 投射物 的行進更為快速。
 疾射 
 相位 階級: 4 (物品等級 45)
 輔助 投射物 技能，使該 投射物 移動得更為快速，並使其不會與周遭敵人碰撞。
 疾射 
 強化命中 I 階級: 1
 輔助 攻擊 ，使其增加 命中 值。
 裝填疾射 疾射 
 強化命中 II 階級: 3 (物品等級 33)
 輔助會 擊中 的 攻擊 ，使其增加 命中 且必定命中滿血的敵人。
 裝填疾射 疾射 
 閃電同調 階級: 1
 輔助任何會 擊中 的技能，使其 獲得 閃電 傷害，但造成更少 冰冷 和 火焰 傷害。
 裝填疾射 疾射 
 穿透 I 階級: 1
 輔助 投射物 技能，使其 投射物 會 穿透 一個目標，但穿透後會造成更少傷害。
 疾射 
 穿透 II 階級: 3 (物品等級 33)
 輔助 投射物 技能，使其投射物會 穿透 一個目標。
 疾射 
 穿透 III 階級: 5 (物品等級 55)
 輔助 投射物 技能，使其投射物會 穿透 目標且沒有數量上限，但每次穿透後都會失去傷害。
 疾射 
 奇襲 階級: 2 (物品等級 16)
 輔助任何會 擊中 的技能，使其 擊中 時 致盲 滿血的目標。
 裝填疾射 疾射 
 致盲強度 階級: 5 (物品等級 55)
 輔助任何會 擊中 敵人的技能，增加其施加的 致盲 效果。
 裝填疾射 疾射 
 連鎖 I 階級: 1
 輔助 投射物 技能和任何其它會 連鎖 的技能，使其造成額外 連鎖 次數。
 疾射 
 連鎖 II 階級: 2 (物品等級 16)
 輔助 投射物 技能和任何其它會 連鎖 的技能，使其造成額外 連鎖 次數。
 疾射 
 連鎖 III 階級: 5 (物品等級 55)
 輔助 投射物 技能和任何其它會 連鎖 的技能，使其造成額外 連鎖 次數。
 疾射 
 分裂 階級: 3 (物品等級 33)
 輔助 投射物 技能，使 投射物 分裂 。
 疾射 
 沉重投射物 I 階級: 1
 輔助 投射物 技能，使 投射物 的行進更為緩慢並造成更多傷害。
 疾射 
 沉重投射物 II 階級: 3 (物品等級 33)
 輔助 投射物 技能，使 投射物 的行進更為緩慢並造成更多傷害。
 疾射 
 感電 階級: 1
 輔助任何會 擊中 目標的技能，使其更容易施加 感電 。
 裝填疾射 疾射 
 中毒 I 輔助任何會 擊中 的技能，有一定機率使目標 中毒 。
 裝填疾射 疾射 
 中毒 II 輔助任何會 擊中 的技能，有一定機率使目標 中毒 。
 裝填疾射 疾射 
 中毒 III 輔助任何會 擊中 的技能，有一定機率使目標 中毒 ，並對 流血 的目標造成更強力的 中毒 。
 裝填疾射 疾射 
 癱瘓 階級: 2 (物品等級 16)
 輔助會 擊中 的 攻擊 ，使其 癱瘓 目標。
 裝填疾射 疾射 
 持續感電 階級: 2 (物品等級 16)
 輔助任何會 擊中 目標或造成 感電 的技能，使其 感電 的頻率較低，但持續時間更長。
 裝填疾射 疾射 
 氣勢 階級: 2 (物品等級 16)
 輔助任何由自身使用的傷害技能，若在使用技能時移動足夠的距離，則技能會造成更多傷害。傳送不會被計入移動的距離。
 裝填疾射 疾射 
 近身戰 I 階級: 3 (物品等級 33)
 輔助會 擊中 的 攻擊 ，使其根據目標與你的距離遠近，對目標造成更多傷害。
 裝填疾射 疾射 
 近身戰 II 階級: 5 (物品等級 55)
 輔助會 擊中 的 攻擊 ，使其根據目標與你的距離遠近，對目標造成更多傷害。
 裝填疾射 疾射 
 超載增幅 階級: 4 (物品等級 45)
 輔助任何會 擊中 目標的技能，提升其 感電 效果但也會反射給你。
 裝填疾射 疾射 
 神經超載 階級: 3 (物品等級 33)
 輔助任何會 擊中 的技能。當附近目標 可觸電 時會被標記，以被輔助的技能擊中被標記的目標會對其造成 觸電 。
 裝填疾射 疾射 
 腐蝕 階級: 1
 輔助任何會 擊中 的技能，造成 中毒 並且會 破壞 目標的 護甲 。無法輔助會 消耗 完全 護甲 破壞的技能。
 裝填疾射 疾射 
 爆裂瘟疫 階級: 2 (物品等級 16)
 輔助任何會 擊中 的技能，使其造成 中毒 的目標會隨時間經過累積疫源，並在死亡時引起疫源爆發。無法輔助由 召喚物 使用的技能。
 裝填疾射 疾射 
 電刑 階級: 2 (物品等級 16)
 輔助任何會 擊中 的技能，使被輔助技能造成的 閃電 傷害可以施加 觸電 。
 裝填疾射 疾射 
 伊歐涅的雷霆 輔助任何會 擊中 的技能，使被輔助技能造成的 閃電 傷害可以施加 觸電 ，但無法施加 感電 。於 觸電 時被擊殺的目標會爆炸，造成等同於一部分生命的 閃電 傷害。
 裝填疾射 疾射 
 封鎖 輔助任何會 擊中 的技能，當目標與你的距離越近，技能造成的 釘身 累積更高。
 裝填疾射 疾射 
 機動性 階級: 3 (物品等級 33)
 輔助移動時可使用的技能，讓你在使用時移動得更快。
 裝填疾射 疾射 
 釘身 階級: 1
 輔助任何會 擊中 目標的技能，使其 物理 傷害可以 釘身 ，但無法再 暈眩 目標。
 裝填疾射 疾射 
 釘身 II 輔助任何會 擊中 目標的技能，使其 物理 傷害可以 釘身 ，但無法再 暈眩 目標，同時賦予對於 受禁錮 目標的 暴擊率 。
 裝填疾射 疾射 
 釘身 III 輔助任何會 擊中 目標的技能，使其 物理 傷害可以 釘身 ，但無法再 暈眩 目標。被輔助的技能的 釘身 累積會減少，但 釘身 持續時間大幅延長。
 裝填疾射 疾射 
 懸賞 階級: 2 (物品等級 16)
 輔助任何會 擊中 目標的技能，使其擊殺的目標也會賦予 藥劑 和 護符 充能。
 裝填疾射 疾射 
 懸賞 II 輔助任何會 擊中 目標的技能，使得擊殺的目標也會賦予更多 藥劑 和 護符 充能。
 裝填疾射 疾射 
 魔力恩惠 輔助會 擊中 目標的技能，使其擊殺的目標賦予更多的魔力藥劑充能。
 裝填疾射 疾射 
 生命恩惠 輔助會 擊中 目標的技能，使其擊殺的目標賦予更多的生命藥劑充能。
 裝填疾射 疾射 
 生命吸取 階級: 1
 輔助任何會 擊中 的技能，在 撲殺 目標時恢復生命。
 裝填疾射 疾射 
 魂魄吸取 階級: 3 (物品等級 33)
 輔助任何會 擊中 的技能，在 撲殺 目標時恢復魔力。
 裝填疾射 疾射 
 亢奮 階級: 1
 輔助由自身使用或 觸發 的傷害性技能。使用被輔助的技能對目標造成 感電 或 觸電 時，會使你在短時間內以 閃電 灌注自身的傷害。
 裝填疾射 疾射 
 遞增之毒 階級: 1
 輔助任何會 擊中 的技能，使其能在目標身上施加額外一層[中毒]，但會縮短 中毒 的持續時間。
 裝填疾射 疾射 
 閃電曝曬 階級: 4 (物品等級 45)
 輔助任何會 擊中 的技能，使其施加 感電 時造成 曝曬 。
 裝填疾射 疾射 
 致命毒藥 I 階級: 2 (物品等級 16)
 輔助任何會 擊中 的技能，使其造成更少傷害，但造成更強力的 中毒 。
 裝填疾射 疾射 
 致命毒藥 II 階級: 4 (物品等級 45)
 輔助任何會 擊中 的技能，使其造成更少傷害，但造成更強效的 中毒 。
 裝填疾射 疾射 
 極速苦痛 I 階級: 1
 輔助任何造成傷害的技能，使其造成更多持續傷害，但縮短其持續時間。
 裝填疾射 疾射 
 極速苦痛 II 階級: 3 (物品等級 33)
 輔助任何造成傷害的技能，使其造成更多持續傷害，但縮短其持續時間。
 裝填疾射 疾射 
 迅疾苦痛 階級: 5 (物品等級 55)
 輔助任何造成傷害的技能，使效果持續時間少於一秒的技能造成更多非 異常狀態 的持續傷害。
 裝填疾射 疾射 
 緩速強度 階級: 1
 輔助任何技能，使得施加的 緩速 效果更強。
 裝填疾射 疾射 
 撲殺 I 階級: 4 (物品等級 45)
 輔助會 擊中 的 攻擊 技能，使其 撲殺 擊中 的 稀有和傳奇 目標。
 裝填疾射 疾射 
 撲殺 II 階級: 5 (物品等級 55)
 輔助會 擊中 的 攻擊 技能，使其 撲殺 擊中 的 稀有和傳奇 目標，並增加其 撲殺 目標的門檻。
 裝填疾射 疾射 
 遠程射擊 I 階級: 2 (物品等級 16)
 輔助 攻擊 ，使其在遠處造成更多傷害。
 裝填疾射 疾射 
 遠程射擊 II 階級: 3 (物品等級 33)
 輔助 攻擊 ，使其在遠處造成更多傷害。
 裝填疾射 疾射 
 破壞姿態 階級: 3 (物品等級 33)
 輔助 攻擊 ，使其對完全 護甲破壞 的目標造成 目眩 。
 裝填疾射 疾射 
 菈妲的強襲 輔助 十字弓 彈藥 技能，使其裝填多發額外弩箭並 攻擊 得更快。被輔助的技能無法正常重新 裝填 ，而是在你躲避時 裝填 弩箭。
 裝填疾射 疾射 
 彈藥保存 I 階級: 2 (物品等級 16)
 輔助 十字弓 彈藥 技能，在射擊時有機率不消耗弩箭。
 裝填疾射 疾射 
 彈藥保存 II 階級: 4 (物品等級 45)
 輔助 十字弓 彈藥 技能，在射擊時有機率不消耗弩箭。
 裝填疾射 疾射 
 記量彈藥保存 階級: 5 (物品等級 55)
 輔助 十字弓 彈藥 技能，以 裝填 速度為代價，在射擊時有機率不消耗弩箭。
 裝填疾射 疾射 
 亞瓊的獎章 輔助 十字弓 技能，在被輔助的技能造成擊殺時， 裝填 一發弩箭至所有 十字弓 彈藥 技能。
 裝填疾射 疾射 
 靈活裝填 階級: 4 (物品等級 45)
 輔助 十字弓 彈藥 技能，使 裝填 弩箭的速度大幅加快。
 裝填疾射 疾射 
 彈射 I 階級: 2 (物品等級 16)
 輔助所有會創造 投射物 的技能，讓這些 投射物 在擊中地形時，有機會造成 連鎖 。
 疾射 
 彈射 II 階級: 4 (物品等級 45)
 輔助所有會創造 投射物 的技能，讓這些 投射物 在擊中地形時，有機會造成 連鎖 。
 疾射 
 彈射 III 輔助所有會創造 投射物 的技能，消耗額外的 投射物 ，讓這些 投射物 在擊中地形時造成 連鎖 ，並使其必定 穿透 。
 疾射 
 齊射 階級: 3 (物品等級 33)
 輔助由自身使用、會發射 投射物 的 攻擊 技能，使其隨時間獲得 封印 。使用時會破除 封印 ，使其發射額外 投射物 。被輔助的技能的 投射物 會朝隨機方向發射。無法輔助需要 連擊 、具有冷卻時間或已會獲得 封印 的技能。
 疾射 
 終止 階級: 2 (物品等級 16)
 輔助由自身使用的 攻擊 。每次使用被輔助的技能會提高其 攻擊 速度，但在短時間內過於頻繁使用，便無法使用該技能。 持續 技能則會改為在使用期間週期性的獲得 攻擊 速度。
 裝填疾射 疾射 
 電壓 階級: 2 (物品等級 16)
 輔助由自身使用、且會 擊中 的 投射物 攻擊 技能。當你移動時，被輔助的技能會獲得電流充能，直至達到上限。使用時，被輔助的技能會消耗充能，獲得額外 閃電 傷害。
 疾射 
 風暴之鏈 輔助 投射物 技能以及可 連鎖 的技能。當最初 擊中 一名 感電 的目標時，被輔助的技能必定會 連鎖 ，但被輔助的技能本身無法施加 感電 。無法輔助不會 連鎖 的技能。
 疾射 
 疾病 輔助會 擊中 的技能，使被輔助的技能造成 流血 的基礎機率改為套用至 中毒 的基礎機率，並使 中毒 的基礎機率改為套用至 流血 機率。
 裝填疾射 疾射 
 過分擴張 輔助由自身使用、且會 擊中 的 攻擊 技能。被輔助的技能的 暴擊 會造成更多傷害，但 暴擊 一名目標會使自己短暫的 目眩 。
 裝填疾射 疾射 
 撤退 I 階級: 1
 輔助會生成 投射物 的技能。若你在過去八秒內以 近戰 擊中 ，被輔助技能的 投射物 便會造成更多傷害，但技能自身無法造成 近戰 傷害。
 疾射 
 撤退 II 階級: 3 (物品等級 33)
 輔助會生成 投射物 的技能。若你在過去八秒內以 近戰 擊中 ，被輔助技能的 投射物 便會造成更多傷害，但技能自身無法造成 近戰 傷害。
 疾射 
 撤退 III 階級: 5 (物品等級 55)
 輔助會生成 投射物 的技能。若你 近期 以 近戰 擊中 ，被輔助技能的 投射物 便會造成更多傷害，但技能自身無法造成 近戰 傷害。
 疾射 
 憐憫 輔助由自身使用或 觸發 、會造成 傷害性擊中 的技能。若你在施加被輔助的技能時有 異常狀態 ，輔助技能便會造成更強的對應 異常狀態 ，同時移除其對你造成的 異常狀態 。
 裝填疾射 疾射 
 偷襲 輔助會造成傷害性 擊中 的技能。被輔助的技能對被 致盲 的目標更容易造成 暴擊 ，並會對被 致盲 的目標造成更高的 暴擊 傷害，但本身無法造成 致盲 。
 裝填疾射 疾射 
 打帶跑 階級: 4 (物品等級 45)
 輔助由自身使用的 攻擊 技能。被輔助的技能只能在你移動一定距離後使用，但大幅增加 技能速度 。無法輔助具有冷卻時間或已擁有 使用條件 的技能。
 裝填疾射 疾射 
 狂亂反擊 階級: 2 (物品等級 16)
 輔助由自身使用或 觸發 、且會 擊中 的 攻擊 技能，使其在 擊中 時 消耗 受招架 減益效果 ，來賦予你一個 狂怒球 。無法輔助原本就會 消耗 受招架 減益效果 的技能。
 裝填疾射 疾射 
 穿刺 階級: 4 (物品等級 45)
 輔助會 擊中 的 攻擊 ，使其在 擊中 時造成 穿刺 ，但無法抽取 穿刺 。
 裝填疾射 疾射 
 審慎 階級: 3 (物品等級 33)
 輔助可在移動期間使用的技能，使你在使用時移動較慢，但賦予更多傷害作為交換。
 裝填疾射 疾射 
 混合劑 輔助任何會 擊中 的技能。由這些 擊中 造成的 流血 對 中毒 目標具有更強的效果，且由被輔助的技能對 流血 目標造成的 中毒 具有更強的效果。
 裝填疾射 疾射 
 能量抑制 階級: 2 (物品等級 16)
 輔助由你自己使用或 觸發 的任何技能，若你擁有 能量球 ，則會使其造成更多傷害，但會防止其消耗 能量球 。無法輔助需要 能量球 才能使用的技能。
 裝填疾射 疾射 
 凍結怨恨 階級: 2 (物品等級 16)
 輔助會 擊中 的技能，使其在對 冰凍 目標造成 致命一擊 時 觸發 寒冰碎片 。無法輔助由 召喚物 或 圖騰 使用的技能。
 裝填疾射 疾射 
 神主的掌握 輔助 投射物 和任何可以 連鎖 的技能，使他們 連鎖 更多次。
 疾射 
 子彈如流 階級: 3 (物品等級 33)
 輔助 十字弓 彈藥 技能。被輔助的技能 攻擊 速度及弩箭 裝填 數量大幅增加，但造成更少傷害且具有更長的 裝填 時間。
 裝填疾射 疾射 
 托沃的寧靜 輔助會造成 傷害型擊中 的技能，賦予其額外 混沌 傷害，並使 混沌 傷害 貢獻 至 冰凍累積 。
 裝填疾射 疾射 
 萊基亞塔的流動 輔助會造成 傷害型擊中 的技能，使其 擊中 將目標 元素抗性 視為顛倒。
 裝填疾射 疾射 
 瑞佛的狂暴 輔助 攻擊 技能，賦予其 攻擊 速度，但犧牲傷害；或是賦予傷害，但犧牲 攻擊 速度，根據其使用的 武器套裝 而定。無法輔助由 召喚物 使用的技能。
 裝填疾射 疾射 
 特卡蒂的憤怒 輔助會 擊中 的技能。你的 盛怒 越高，被輔助的技能施加的 中毒 造成傷害的速度越快。
 裝填疾射 疾射 
 卡洛翰的決心 輔助由你自身使用、會 擊中 、且不具有 使用條件 的 攻擊 技能。被輔助的技能在累積足夠 連擊 前無法使用，擁有最大 暴擊率 ，且會 分岔暴擊機率 。
 裝填疾射 疾射 
 艾爾卡莉之慾 輔助任何可以 擊中 目標的技能，目標身上越多 中毒 效果，使其造成的傷害逐漸提高。
 裝填疾射 疾射 
 新星迸裂 階級: 4 (物品等級 45)
 輔助 投射物 技能，使他們以環狀方式發射額外 投射物 ，以降低傷害和新增一個冷卻作為代價。無法輔助從上方降下 投射物 的技能。無法輔助原先已有冷卻時間的技能。
 疾射 
 西里的牽引 輔助 弓 攻擊 技能，使其發射額外的 投射物 ，但減少其 攻擊 與 投射物 速度。
 疾射 
 放大增幅 階級: 2 (物品等級 16)
 輔助任何會 擊中 目標的技能，使其 感電 更加有效。
 裝填疾射 疾射 
 肢解 I 階級: 1
 輔助會 擊中 的 攻擊 ，使其在 肢解 目標時從其身上割下血肉塊。
 裝填疾射 疾射 
 肢解 II 階級: 3 (物品等級 33)
 輔助會 擊中 的 攻擊 ，使其在 肢解 目標時從其身上割下血肉塊。
 裝填疾射 疾射 
 活靶 階級: 3 (物品等級 33)
 輔助任何會造成 擊中 的技能。被輔助技能 釘身 的目標在受到 釘身 期間增加承受的 物理 傷害。
 裝填疾射 疾射 
 割除 階級: 3 (物品等級 33)
 輔助會造成 擊中 的 攻擊 。被輔助的技能在 擊中 時會額外抽取一層 穿刺 。
 裝填疾射 疾射 
 冰冷同調 階級: 1
 輔助任何會 擊中 的技能，使其 獲得 冰冷 傷害，但造成更少 火焰 和 閃電 傷害。
 裝填疾射 疾射 
 超暴擊 階級: 3 (物品等級 33)
 輔助任何會 擊中 敵人的技能，使其 暴擊 造成更多傷害，但降低 暴擊 率。
 裝填疾射 疾射 
 魔力偷取 階級: 2 (物品等級 16)
 輔助會 擊中 的 攻擊 ，使其 物理 傷害 偷取 魔力。
 裝填疾射 疾射 
 歐辛的誓言 輔助任何會 擊中 敵人的技能，使其 魔力偷取 基於 元素 傷害而不是 物理 傷害。
 裝填疾射 疾射 
 混沌同調 階級: 3 (物品等級 33)
 輔助會 擊中 敵人的技能，使其 獲得 混沌 傷害，但消耗更多魔力。
 裝填疾射 疾射 
 霜咬 I 階級: 1
 輔助由你自身使用或 觸發 的傷害性技能與 戰吼 。使用被輔助技能 冰凍 目標時，會獲得一個短暫以 冰冷 灌注你傷害的 增益 。
 裝填疾射 疾射 
 霜咬 II 階級: 3 (物品等級 33)
 輔助由你自身使用或 觸發 的傷害性技能與 戰吼 。使用被輔助技能 冰凍 目標時，會獲得一個短暫以 冰冷 灌注你傷害的 增益 。
 裝填疾射 疾射 
 瓦特爾的復仇 輔助由自身使用或 觸發 、且可以 擊中 的 攻擊 和 戰吼 技能。以被輔助的技能 冰凍 一名敵人會短暫的以 冰冷 傷害強化自身和友方，持續一段時間。
 裝填疾射 疾射 
 冰凍 階級: 2 (物品等級 16)
 輔助任何會 擊中 的技能，使其能更有效地 冰凍 目標。
 裝填疾射 疾射 
 元素專注 階級: 3 (物品等級 33)
 輔助任何會 擊中 目標的技能，使其造成更高的 元素傷害 ，但無法造成 元素異常狀態 。
 裝填疾射 疾射 
 燐火 階級: 2 (物品等級 16)
 輔助任何會 擊中 目標的技能，在短暫延遲後將其造成的 點燃 擴散 至附近的目標。
 裝填疾射 疾射 
 凋零之觸 階級: 1
 輔助任何會 擊中 的技能，使其有一定機率在 擊中 時為目標施加 凋零 。
 裝填疾射 疾射 
 冰霜匯聚 階級: 2 (物品等級 16)
 輔助任何會 擊中 目標的技能，使其在 冰凍 目標周圍創造出數道 冰緩地面 。
 裝填疾射 疾射 
 電擊虹吸 輔助任何會 擊中 的技能，使其擊殺 感電 目標時恢復 能量護盾 。
 裝填疾射 疾射 
 感電傳導 I 階級: 2 (物品等級 16)
 輔助任何會 擊中 的技能，使你在 感電 一名目標時，有一定機率同時 感電 附近的目標。
 裝填疾射 疾射 
 感電傳導II 輔助任何會 擊中 的技能，使你在 感電 一名目標時，有一定機率同時 感電 附近的目標。總是 感電 濕透 的目標。
 裝填疾射 疾射 
 深度冰凍 階級: 1
 輔助任何會 擊中 目標的技能，使其造成的 冰凍 持續時間延長。
 裝填疾射 疾射 
 精確暴擊 輔助任何會 擊中 目標的技能，使其較常 暴擊 ，但造成更少的 暴擊 傷害。
 裝填疾射 疾射 
 霜火 階級: 3 (物品等級 33)
 輔助任何會 擊中 的技能，在 點燃 一名 冰凍 目標時 消耗 所有 冰凍 ，以強化該 點燃 的效果。無法輔助會 消耗 冰凍 或 點燃 的技能。
 裝填疾射 疾射 
 烈風暴 階級: 3 (物品等級 33)
 輔助任何會 擊中 目標的技能。受到被輔助的技能 感電 的目標，在承受 點燃 造成的 火焰 傷害時，會承受額外 閃電 傷害。
 裝填疾射 疾射 
 刺骨冰霜 I 階級: 3 (物品等級 33)
 輔助任何會 擊中 的技能，使其對 冰凍 的目標造成更多傷害，但消耗其 冰凍 狀態。無法輔助本身就已經會 消耗 冰凍 的技能。
 裝填疾射 疾射 
 刺骨冰霜 II 階級: 5 (物品等級 55)
 輔助任何會 擊中 的技能，使其對 冰凍 的目標造成更多傷害但消耗他們的 冰凍 狀態，並改為 冰緩 他們。無法輔助本身就已經會消耗 冰凍 的技能。
 裝填疾射 疾射 
 沙漏 階級: 1
 輔助任何由自身使用的傷害技能，使其造成的傷害大幅提升，但冷卻時間延長。無法輔助已具有冷卻時間的技能。
 裝填疾射 疾射 
 火熱死寂 階級: 2 (物品等級 16)
 輔助會造成 擊中 的任何技能，使其造成 點燃 的目標在死亡時有機率發生爆炸。
 裝填疾射 疾射 
 魔力閃焰 階級: 2 (物品等級 16)
 輔助任何會 擊中 目標的技能，使其 暴擊 觸發魔力閃焰。魔力閃焰會消耗你的魔力並造成 火焰 傷害。
 裝填疾射 疾射 
 弱點感知 階級: 1
 輔助任何會 擊中 的技能，使其會對滿血的目標施加 暴擊弱點 。
 裝填疾射 疾射 
 召喚物契約 I 階級: 1
 輔助由自身使用的傷害技能，使用時自你的 召喚物 汲取生命來強化技能傷害。只有在擁有生命值足夠、可以承受該汲取量的 召喚物 時才會生效。
 裝填疾射 疾射 
 召喚物契約 II 階級: 4 (物品等級 45)
 輔助由自身使用的傷害技能，使用時自你的 召喚物 汲取生命來強化技能傷害。只有在擁有生命值足夠、可以承受該汲取量的 召喚物 時才會生效。
 裝填疾射 疾射 
 冰冷曝曬 階級: 4 (物品等級 45)
 輔助任何會 擊中 的技能，使其施加 冰凍 時造成 曝曬 。
 裝填疾射 疾射 
 火焰專精 階級: 5 (物品等級 55)
 輔助 火焰 技能，使其獲得一等額外等級。不能輔助沒有等級的技能。
 疾射 
 強力曝曬 階級: 2 (物品等級 16)
 輔助會對目標造成 曝曬 的技能，提高該施加 曝曬 的效果。
 裝填疾射 疾射 
 崛起風暴 階級: 2 (物品等級 16)
 輔助會造成傷害的技能，使其在過去8秒內根據使用的每一種不同 元素 類型的技能，提高被輔助的技能所造成的 元素傷害 。不能輔助 召喚物 技能。
 裝填疾射 疾射 
 切除 輔助所有由自身使用的技能，使造成 暴擊 的機率大幅增加，但是冷卻時間延長。
 裝填疾射 疾射 
 咒怨 輔助所有由自身使用的技能，使造成 異常狀態 的機率大幅增加，但是冷卻時間延長。
 裝填疾射 疾射 
 骨片 階級: 2 (物品等級 16)
 裝填疾射 疾射 
 精神錯亂 階級: 4 (物品等級 45)
 輔助由自身使用、可造成傷害的技能。被輔助的技能會獲得一個等同於其魔力消耗的 能量護盾 消耗，並且造成更多非 異常狀態 的持續傷害。
 裝填疾射 疾射 
 瀆神 階級: 1
 輔助由自身的技能。被輔助的技能在使用時會消耗一具 屍體 ，以造成更多 混沌 傷害。
 裝填疾射 疾射 
 全境瀆神 階級: 5 (物品等級 55)
 輔助由自身的技能。被輔助的技能在使用時會消耗一具 屍體 ，以造成更多 混沌 傷害。
 裝填疾射 疾射 
 罪的哀嘆 輔助可發射 投射物 
```

## English

```text
SkillGemRapidShot "> 
 Rapid Shot 
 Attack 
 Ammunition , Projectile , Fire 
 Tier: 5 
 Level: (5 — 20) 
 Requires: Level (14 — 90) , (17 — 86) Str , (17 — 86) Dex 
 Requires: Crossbows 
 Load your Crossbow with a large clip of heated bolts. Heat builds up on your Crossbow as you fire them. Other Skills can Consume Heat for extra benefits. Using this Skill again Reloads the clip.
 Ammunition 
 100 Bolts loaded per clip
 action allowed queue time override ms [1000] 
 action can be used in aiming stance [1] 
 base deal no damage [1] 
 can be used instantly in any set [1] 
 can perform skill while moving [1] 
 display statset hide usage stats [1] 
 Projectile 
 Cost: (1 — 5) Mana 
 Attack Speed: 550% of base 
 Attack Damage: (37 — 94)% of base 
 Projectile Speed: 32.5 metres per Second 
 Fire a stream of heated bolts. Heat builds up on your Crossbow as you fire up to a maximum. Other Skills can Consume Heat for extra benefits.
 Converts 60 % of Physical damage to Fire damage
 Maximum (30 — 45) Heat
 action do not face target [1] 
 action required target facing angle tolerance degrees [60] 
 action requires aiming stance [1] 
 active skill facing angle turn duration ms [100] 
 active skill override turn duration ms [100] 
 base is projectile [1] 
 base knockback distance [30] 
 can perform skill while moving [1] 
 check for targets between initiator and projectile source [1] 
 crossbow barrage debuff duration ms [300] 
 crossbow barrage recoil per shot [1] 
 crossbow barrage total recoil buff count [8] 
 disable visual hit effect [1] 
 has modular projectiles enabled [1] 
 movement speed +% final while performing action [-70] 
 movement speed acceleration +% per second while performing action [160] 
 precise cursor targeting uses contact point height offset [1] 
 projectile uses contact direction [1] 
 projectile uses contact position [1] 
 projectiles crossbow barrage [1] 
 should use additive aiming animation [1] 
 Additional Effects From Quality: 
 +(0 — 15) to Maximum Heat
 (0 — 20) % more Attack Speed 
 Skills can be managed in the Skills Panel.
 Show hidden stats Open Video 
 Recommended Support Gems /5 
 Tier Gems 
 1 Fire Attunement , Rapid Attacks I , Multishot I 
 2 Multishot II , Elemental Armament II , Fresh Clip 
 3 Immolate , Mobility , Gambleshot 
 4 Inferno , Nimble Reload , Rapid Clip 
 5 Pierce III , Measured Ammo Conservation , Stoicism II 
 From /1
 Uncut Skill Gem (Level 5) 
 Level Effect /36 
 Level Requires Level Str Dex Projectile Maximum 26 Heat 
 5 14 17 17 37% 30, 1 
 6 18 20 20 40% 31, 1 
 7 22 24 24 43% 32, 1 
 8 26 28 28 46% 33, 1 
 9 31 32 32 49% 34, 1 
 10 36 37 37 51% 35, 1 
 11 41 41 41 54% 36, 1 
 12 46 46 46 58% 37, 1 
 13 52 51 51 61% 38, 1 
 14 58 57 57 65% 39, 1 
 15 64 62 62 69% 40, 1 
 16 66 64 64 73% 41, 1 
 17 72 70 70 78% 42, 1 
 18 78 75 75 83% 43, 1 
 19 84 80 80 88% 44, 1 
 20 90 86 86 94% 45, 1 
 21 100% 46, 1 
 22 107% 47, 1 
 23 114% 48, 1 
 24 122% 49, 1 
 25 130% 50, 1 
 26 139% 51, 1 
 27 148% 52, 1 
 28 158% 53, 1 
 29 168% 54, 1 
 30 179% 55, 1 
 31 191% 56, 1 
 32 204% 57, 1 
 33 218% 58, 1 
 34 232% 59, 1 
 35 248% 60, 1 
 36 264% 61, 1 
 37 282% 62, 1 
 38 301% 63, 1 
 39 321% 64, 1 
 40 342% 65, 1 
 Acronym
 Physical damage , Fire damage , Consume 
 Id
 RapidShot
 BaseType 
 Rapid Shot
 Class 
 Skill Gems 
 TargetTypes
 Any, Ground, 
 Type
 CrossbowAmmoSkill, ReservesManually, Attack, Hit, UsableWhileMoving, MirageArcherCanUse, DoesNotBreakStealth
 ItemType
 Metadata/Items/Gem/SkillGemRapidShot
 ActiveSkillsCode
 rapid_shot_ammo
 Version history /5 
 Version Changes 
 1.0.1 * Rapid Shot reduced by approximately 50%.
 1.0.0 - Rapid Shot : Now has 20% more Attack Speed (previously +30 to Maximum Heat).
 - Rapid Shot :No longer overheats, meaning you can keep shooting after you reach maximum heat.
 - Rapid Shot: 1 Mana at gem level 1, 10 at gem level 20.
 0.5.1 * Fixed a bug with Mirage Archer targeting when using channelled Bow skills such as Snipe, Detonating Arrow, and Rapid Shot.
 0.5.0 * Fixed an issue that prevented Mirage Archer and Mirage Deadeye from properly rotating to follow their target while using Rapid Shot and similar Skills.
 0.3.0 - Rapid Shot: No longer has a delay before firing bolts, or 50% less reload speed. It now has 100 Maximum Ammunition at all Gem levels (previously 50-87) and 30-45 Maximum Heat at Gem levels 5-20 (previously 17-24). It now deals 37-94% of Attack Damage at Gem levels 5-20 (previously 21-47%). Quality now grants +0-15 Maximum Heat (previously +0-5). Heat no longer grants Rapid Shot Damage gained as Fire. Instead, reaching Maximum Heat prevents you from using the skill for 10 seconds. It now generates Heat once per attack instead of once per 0.25 seconds. Heat now begins decaying after 4 seconds without gaining Heat, at a rate of 10 Heat per second. Heat no longer grants grenade skills damage gained as fire. Instead, Explosive Grenade and Cluster Grenade consume 15 Heat to gain 50% of damage as fire damage, while Incendiary Shot consumes 30 Heat to gain 50% more ignite magnitude.
 Supported By /262 
 Fire Attunement Tier: 1
 Supports any Skill that Hits , causing it to Gain Fire damage but deal less Cold and Lightning damage.
 Load Rapid Shot Rapid Shot 
 Efficiency I Tier: 1
 Supports any Skill with a cost, making it cost less to use. Cannot Support Skills which reserve Spirit .
 Load Rapid Shot Rapid Shot 
 Efficiency II Tier: 4 (Item Level 45)
 Supports any Skill with a cost, making it cost less to use. Cannot Support Skills which reserve Spirit .
 Load Rapid Shot Rapid Shot 
 Knockback Tier: 3 (Item Level 33)
 Supports any Skill that Hits , causing it to Knock Back targets.
 Load Rapid Shot Rapid Shot 
 Life Leech I Tier: 2 (Item Level 16)
 Supports Attacks that Hit , causing their Physical damage to Leech Life.
 Load Rapid Shot Rapid Shot 
 Life Leech II Tier: 3 (Item Level 33)
 Supports Attacks that Hit , causing their Physical damage to Leech Life.
 Load Rapid Shot Rapid Shot 
 Life Leech III Tier: 5 (Item Level 55)
 Supports Attacks that Hit , causing their Physical damage to Leech Life and preventing Leech gained this way from being removed at full Life.
 Load Rapid Shot Rapid Shot 
 Fire Penetration II Supports any Skill that Hits , making those Hits ignore the target's Fire resistance.
 Load Rapid Shot Rapid Shot 
 Bleed I Supports any Skill that Hits , giving it a chance to inflict Bleeding .
 Load Rapid Shot Rapid Shot 
 Bleed II Supports any Skill that Hits , giving it a chance to inflict Bleeding .
 Load Rapid Shot Rapid Shot 
 Bleed III Supports any Skill that Hits , causing it to inflict Bleeding .
 Load Rapid Shot Rapid Shot 
 Bleed IV Supports any Skill that Hits , causing it to deal more Melee Physical damage to Bleeding targets, but be unable to inflict Bleeding itself. Supported Skills also inflict Incision on Hit .
 Load Rapid Shot Rapid Shot 
 Immolate Tier: 3 (Item Level 33)
 Supports Attacks , granting them extra Fire Damage against Ignited enemies but making them unable to Ignite enemies themselves.
 Load Rapid Shot Rapid Shot 
 Brutality I Tier: 1
 Supports any Skill that deals damage, boosting its Physical damage at the expense of all other Damage Types .
 Load Rapid Shot Rapid Shot 
 Brutality II Tier: 2 (Item Level 16)
 Supports any Skill that deals damage, boosting its Physical damage at the expense of all other Damage Types .
 Load Rapid Shot Rapid Shot 
 Pure Brutality Tier: 5 (Item Level 55)
 Supports any Skill that deals damage, boosting its Physical damage at the expense of all other Damage Types .
 Load Rapid Shot Rapid Shot 
 Lifetap Tier: 2 (Item Level 16)
 Supports any Skill, turning its Mana cost into a Life cost. Cannot Support Skills which reserve Spirit .
 Load Rapid Shot Rapid Shot 
 Atalui's Bloodletting Supports any Skill, turning a portion of its Mana cost into a Life cost. Supported Skills also Gain a portion of their Life cost as extra Physical damage. Cannot Support Skills which reserve Spirit .
 Load Rapid Shot Rapid Shot 
 Execute I Tier: 1
 Supports any Skill that Hits , causing it to deal more damage against targets on Low Life .
 Load Rapid Shot Rapid Shot 
 Execute II Tier: 4 (Item Level 45)
 Supports any Skill that Hits , causing it to deal more damage against targets on Low Life .
 Load Rapid Shot Rapid Shot 
 Execute III Tier: 5 (Item Level 55)
 Supports any Skill that Hits , causing it to deal more damage against targets on Low Life , as well as dealing more damage while you are on Low Life .
 Load Rapid Shot Rapid Shot 
 Ignite I Tier: 1
 Supports any Skill that Hits , making it more likely to Ignite and causing inflicted Ignites to deal their damage more quickly.
 Load Rapid Shot Rapid Shot 
 Ignite II Tier: 3 (Item Level 33)
 Supports any Skill that Hits , making it more likely to Ignite and causing inflicted Ignites to deal their damage more quickly.
 Load Rapid Shot Rapid Shot 
 Ignite III Tier: 5 (Item Level 55)
 Supports any Skill that Hits , making it more likely to Ignite and causing inflicted Ignites to deal their damage more quickly.
 Load Rapid Shot Rapid Shot 
 Searing Flame I Tier: 2 (Item Level 16)
 Supports any Skill that Hits , causing inflicted Ignites to deal more damage but its Hits to deal less damage.
 Load Rapid Shot Rapid Shot 
 Searing Flame II Tier: 3 (Item Level 33)
 Supports any Skill that Hits , causing inflicted Ignites to deal more damage but its Hits to deal less damage.
 Load Rapid Shot Rapid Shot 
 Searing Flame III Tier: 4 (Item Level 45)
 Supports any Skill that Hits , causing inflicted Ignites to deal more damage but its Hits to deal less damage.
 Load Rapid Shot Rapid Shot 
 Eternal Flame I Tier: 1
 Supports any Skill that Hits , causing its Ignites to last longer.
 Load Rapid Shot Rapid Shot 
 Eternal Flame II Tier: 3 (Item Level 33)
 Supports any Skill that Hits , causing its Ignites to last longer.
 Load Rapid Shot Rapid Shot 
 Inferno Tier: 4 (Item Level 45)
 Supports any Skill that Hits , causing it to refresh Ignites on Critical Hit .
 Load Rapid Shot Rapid Shot 
 Exploit Weakness Tier: 2 (Item Level 16)
 Supports any Skill that Hits , causing it to deal more damage against targets with Broken Armour but preventing it from Breaking Armour itself. Cannot Support Skills that Consume Broken Armour .
 Load Rapid Shot Rapid Shot 
 Combustion Tier: 3 (Item Level 33)
 Supports Attacks Skills. Killing an enemy Ignited by Supported Skills imbues your Attacks with Fire damage for a short time.
 Load Rapid Shot Rapid Shot 
 Stun I Tier: 2 (Item Level 16)
 Supports any Skill that Hits , causing it to build up Stun more quickly.
 Load Rapid Shot Rapid Shot 
 Stun II Tier: 4 (Item Level 45)
 Supports any Skill that Hits , causing it to build up Stun more quickly.
 Load Rapid Shot Rapid Shot 
 Relentless Stun Tier: 5 (Item Level 55)
 Supports any Skill that Hits , causing it to build up Stun significantly more quickly, at the cost of damage.
 Load Rapid Shot Rapid Shot 
 Break Endurance Tier: 2 (Item Level 16)
 Supports Skills that Hit , causing the Skill to have a chance based on the target's Power to grant an Endurance Charge when Fully Breaking target Armour .
 Load Rapid Shot Rapid Shot 
 Armour Demolisher I Tier: 1
 Supports any Skill that Hits , causing Armour Break it inflicts to be stronger.
 Load Rapid Shot Rapid Shot 
 Armour Demolisher II Tier: 3 (Item Level 33)
 Supports any Skill that Hits , causing Armour Break it inflicts to be stronger.
 Load Rapid Shot Rapid Shot 
 Rageforged I Tier: 4 (Item Level 45)
 Supports any damaging Skill that you use or Trigger yourself, causing it to spend Rage to deal more damage. If you don't have enough Rage to spend, the damage bonus will not apply.
 Load Rapid Shot Rapid Shot 
 Rageforged II Tier: 5 (Item Level 55)
 Supports any damaging Skill that you use or Trigger yourself, causing it to spend Rage to deal more damage, with a chance to skip spending Rage while still benefitting as though it had. If you don't have enough Rage to spend, the damage bonus will not apply.
 Load Rapid Shot Rapid Shot 
 Armour Explosion Tier: 1
 Supports Attacks and Warcries that Hit , causing them to Trigger a Fiery Explosion when they Fully Break an enemy's Armour .
 Load Rapid Shot Rapid Shot 
 Armour Implosion Tier: 3 (Item Level 33)
 Supports Attacks and Warcries that Hit , causing them to Trigger an Implosion when they Hit an enemy with Fully Broken Armour but preventing it from Breaking Armour itself. Cannot Support Skills that Consume Broken Armour .
 Load Rapid Shot Rapid Shot 
 Fire Exposure Tier: 4 (Item Level 45)
 Supports any Skill that Hits , causing it to inflict Exposure when it inflicts Ignite 
 Load Rapid Shot Rapid Shot 
 Deep Cuts I Tier: 3 (Item Level 33)
 Supports any Skill that Hits , causing it to deal less damage but inflict more potent Bleeding .
 Load Rapid Shot Rapid Shot 
 Deep Cuts II Tier: 5 (Item Level 55)
 Supports any Skill that Hits , causing it to deal less damage but inflict more potent Bleeding .
 Load Rapid Shot Rapid Shot 
 Compound Fracture Tier: 3 (Item Level 33)
 Supports Skills that Hit . Supported Skills Aggravate Bleeding on Hitting Heavily Stunned targets.
 Load Rapid Shot Rapid Shot 
 Armour Break II Supports Skills that Hit , causing those Hits to Break Armour based on a portion of Physical damage dealt. On Fully Breaking Armour with Supported Skills, you have a chance to gain an Endurance Charge .
 Load Rapid Shot Rapid Shot 
 Armour Break III Supports Skills that Hit , causing those Hits to Break Armour based on a portion of Physical damage dealt. On Fully Breaking Armour with Supported Skills, you have a chance to gain an Endurance Charge .
 Load Rapid Shot Rapid Shot 
 Elemental Armament I Tier: 1
 Supports Attacks that Hit , causing them to deal more Elemental damage.
 Load Rapid Shot Rapid Shot 
 Elemental Armament II Tier: 2 (Item Level 16)
 Supports Attacks that Hit , causing them to deal more Elemental damage.
 Load Rapid Shot Rapid Shot 
 Elemental Confluence Tier: 5 (Item Level 55)
 Supports Attacks that Hit , causing them to deal more Elemental damage and to deal more damage for each Elemental Ailment on targets they Hit . Supported Skills cannot themselves inflict Elemental Ailments .
 Load Rapid Shot Rapid Shot 
 Double Barrel I Tier: 1
 Supports Crossbow Ammunition Skills, causing them to load an extra bolt at the cost of Reload speed.
 Load Rapid Shot Rapid Shot 
 Double Barrel II Tier: 2 (Item Level 16)
 Supports Crossbow Ammunition Skills, causing them to load an extra bolt at the cost of Reload speed.
 Load Rapid Shot Rapid Shot 
 Double Barrel III Tier: 5 (Item Level 55)
 Supports Crossbow Ammunition Skills, causing them to load an extra bolt.
 Load Rapid Shot Rapid Shot 
 Auto Reload Supports Crossbow Ammunition Skills, causing them to automatically Reload when they Heavy Stun a target.
 Load Rapid Shot Rapid Shot 
 Fresh Clip Tier: 2 (Item Level 16)
 Supports Crossbow Skills, granting them more damage for each bolt Reloaded by that Skill in the last 8 seconds.
 Load Rapid Shot Rapid Shot 
 Rapid Clip Tier: 4 (Item Level 45)
 Supports Crossbow Skills, granting them more damage for each bolt Reloaded by that Skill in the last 4 seconds.
 Load Rapid Shot Rapid Shot 
 Heft Tier: 5 (Item Level 55)
 Supports Skills which deal damage, increasing the maximum Physical damage of their Hits .
 Load Rapid Shot Rapid Shot 
 Innocence's Ambition Supports Projectiles Skills. Initial Projectiles created by Supported Skills will always Pierce Ignited targets, but Supported Skills cannot inflict Ignite themselves.
 Rapid Shot 
 Rusted Spikes Supports Skills which deal damage with Hits . When Supported Skills Pin a target, they also Aggravate Bleeding on that target.
 Load Rapid Shot Rapid Shot 
 Concoct I Tier: 2 (Item Level 16)
 Supports Skills you use yourself which Hit . Supported Skills consume a percentage of your maximum Life Flask charges, inflicting more powerful Bleeding based on Life Flask charges consumed.
 Load Rapid Shot Rapid Shot 
 Concoct II Tier: 4 (Item Level 45)
 Supports Skills you use yourself which Hit . Supported Skills consume a percentage of your maximum Life Flask charges, inflicting more powerful Bleeding based on Life Flask charges consumed.
 Load Rapid Shot Rapid Shot 
 Defy I Tier: 2 (Item Level 16)
 Supports Attacks you use yourself that Hit . Hit damage from Supported Skills is Lucky if you are Surrounded .
 Load Rapid Shot Rapid Shot 
 Defy II Tier: 5 (Item Level 55)
 Supports Attacks you use yourself that Hit . Hit damage from Supported Skills is Lucky if you are Surrounded .
 Load Rapid Shot Rapid Shot 
 Haemocrystals Tier: 2 (Item Level 16)
 Supports Attacks you use yourself that Hit . Supported Skills cannot inflict Bleeding and Trigger Haemocrystals on Hitting a Bleeding target, to launch explosive blood-filled Fragments .
 Load Rapid Shot Rapid Shot 
 Dauntless Supports any Skill that Hits . Supported Skills cannot be used unless you have been stationary for a certain duration, but deal increasingly more damage the longer you are stationary. Cannot Support Skills which have a Cooldown or an existing Usage Condition .
 Load Rapid Shot Rapid Shot 
 Incision Supports Attacks that Hit . Supported Skills inflict Incision on Hit , which causes targets to be increasingly more likely to be inflicted with Bleeding . All Incision is removed from a target on inflicting it with Bleeding .
 Load Rapid Shot Rapid Shot 
 Stoicism I Tier: 3 (Item Level 33)
 Supports Attacks you use yourself that Hit . Supported Skills steadily gain more damage, up to a cap. This damage bonus is reset if you Dodge Roll or use a Travel Skill.
 Load Rapid Shot Rapid Shot 
 Stoicism II Tier: 5 (Item Level 55)
 Supports Attacks you use yourself that Hit . Supported Skills steadily gain more damage, up to a cap. This damage bonus is reset if you Dodge Roll or use a Travel Skill.
 Load Rapid Shot Rapid Shot 
 Enduring Impact I Tier: 1
 Supports any Skill that Hits , giving it a chance to grant an Endurance Charge when causing a Heavy Stun . 
 Load Rapid Shot Rapid Shot 
 Enduring Impact II Tier: 4 (Item Level 45)
 Supports any Skill that Hits , giving it a chance to grant an Endurance Charge when causing a Heavy Stun . 
 Load Rapid Shot Rapid Shot 
 Xoph's Pyre Supports Skills that Hit , granting extra Chaos damage and causing Chaos damage to Contribute to Ignite .
 Load Rapid Shot Rapid Shot 
 Uul-Netol's Embrace Supports Skills that Hit , granting extra Chaos damage and causing Chaos damage to Break Armour .
 Load Rapid Shot Rapid Shot 
 Uhtred's Exodus Supports Skills which have levels, granting them many additional levels as long as no other Support Gems are Supporting the Skill.
 Load Rapid Shot Rapid Shot 
 Uhtred's Omen Supports Skills which have levels, granting them many additional levels as long as exactly one other Support Gem is Supporting the Skill.
 Load Rapid Shot Rapid Shot 
 Uhtred's Augury Supports Skills which have levels, granting them many additional levels as long as exactly two other Support Gems are Supporting the Skill.
 Load Rapid Shot Rapid Shot 
 Amanamu's Tithe Supports any Skill that Hits , granting an Abyssal Monster Modifier when it Culls a target.
 Load Rapid Shot Rapid Shot 
 Zerphi's Infamy Supports Attacks and Warcries you use yourself. Supported Skills gain a Glory requirement, and build Glory when you spend Life on Skills. Supported Skills deal more damage and have significantly
 increased area of effect.
 Load Rapid Shot Rapid Shot 
 Overpowering Fury Tier: 3 (Item Level 33)
 Supports damaging Skills and Warcries you use or Trigger yourself. Heavily Stunning a target with Supported Skills infuses your damage with Physical damage for a short time.
 Load Rapid Shot Rapid Shot 
 Open Wound Tier: 1
 Supports Attacks that Hit , causing targets to take increased Physical damage from all sources while inflicted with Bleeding from those skills.
 Load Rapid Shot Rapid Shot 
 Open Wound II Tier: 5 (Item Level 55)
 Supports A
```
