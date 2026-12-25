# 裂地戰吼 / Seismic Cry

> 來源 https://poe2db.tw/tw/Seismic_Cry · 擷取 2026-12-25T02:28:54.018Z

**說明:** 發出一聲傷害性戰吼，擊退附近敵人，並對可暈眩的敵人造成沉重暈眩。若敵人遭沉重暈眩，或擊中正處於沉重暈眩的敵人，此技能會賦能後續重擊，使其釋放一次額外的餘震。消耗耐力球可略過此技能的冷卻時間。

**Description:** Perform a damaging Warcry, Knocking Back nearby enemies and Heavy Stunning enemies that are Primed for Stun. If an enemy is Heavy Stunned or a currently Heavy Stunned enemy is Hit, this Skill Empowers subsequent Slams to perform an additional Aftershock. This Skill's cooldown can be bypassed by expending an Endurance Charge.

## 繁中內容

```text
SkillGemSeismicCry "> 
 裂地戰吼 
 戰吼 
 範圍效果 , 物理 , 新星 
 階級: 11 
 等級: (11 — 20) 
 消耗: (49 — 85) 魔力 
 冷卻時間: 8.00 秒 
 使用時間: 0.80 秒 
 需求: 等級 (41 — 90) , (74 — 157) 力量 
 發出一聲傷害性 戰吼 ， 擊退 附近敵人，並對 可暈眩 的敵人造成 沉重暈眩 。若敵人遭 沉重暈眩 ，或 擊中 正處於 沉重暈眩 的敵人，此技能會 賦能 後續 重擊 ，使其釋放一次額外的 餘震 。消耗 耐力球 可略過此技能的冷卻時間。
 造成 (60 — 223) 至 (90 — 335) 物理 傷害
 擊退 敵人
 戰吼範圍為 4 公尺
 每 10 個範圍內的敵人 強度 會 賦能 1次
 重擊 ，計算上限為 50 強度 
 active skill show crush range [1] 
 can perform skill while moving [1] 
 cannot cancel skill before contact point [1] 
 crushing blow [1] 
 display skill deals secondary damage [1] 
 is area damage [1] 
 movement speed +% final while performing action [-70] 
 movement speed acceleration +% per second while performing action [160] 
 movement speed while performing action locked duration % [50] 
 seismic cry slam skill additional aftershocks [1] 
 warcry minimum benefit if monster power present [1] 
 來自品質的額外效果： 
 賦能 攻擊 餘震 造成 (0 — 10) %更多傷害
 獲得 等同於 (0 — 20) % 物理 傷害的 火焰 傷害 
 可以在技能面板管理技能。
 Seismic Cry
 Show hidden stats Open Video 
 Recommended Support Gems /5 
 階級 寶石 
 1 猛擊吶喊 , 孜孜不倦 
 2 活栓 , 暈眩 I , 憤怒戰吼 
 3 汙染戰吼 I , 冷卻時間恢復 I , 星空投影 
 4 激怒戰吼 I , 暈眩 II , 冷卻時間恢復 II 
 5 致盲強度 , 激怒戰吼 II , 汙染戰吼 II 
 來自 /1
 未切割的技能寶石（等級 11） 
 Level Effect /30 
 等級 Requires 等級 力量 魔力 造成 7 至 10 物理 傷害 
 11 41 74 49 60, 90 
 12 46 82 52 70, 105 
 13 52 92 56 82, 123 
 14 58 103 60 95, 142 
 15 64 113 64 110, 165 
 16 66 116 68 127, 191 
 17 72 126 72 146, 220 
 18 78 137 76 169, 253 
 19 84 147 80 194, 291 
 20 90 157 85 223, 335 
 21 90 256, 385 
 22 94 294, 442 
 23 99 338, 507 
 24 104 388, 583 
 25 110 446, 669 
 26 115 513, 769 
 27 120 589, 884 
 28 126 678, 1017 
 29 132 780, 1170 
 30 138 898, 1348 
 31 144 1036, 1553 
 32 151 1195, 1792 
 33 157 1380, 2069 
 34 164 1595, 2392 
 35 171 1845, 2768 
 36 178 2138, 3206 
 37 185 2479, 3718 
 38 193 2878, 4318 
 39 201 3347, 5020 
 40 208 3896, 5844 
 關鍵字
 Hit , Stun , Slam , Warcry , Aftershock , Empower , 沉重暈眩 
 Id
 SeismicCry
 BaseType 
 裂地戰吼
 Class 
 技能寶石 
 TargetTypes
 任何
 Type
 戰吼, 範圍, Hit, ConsumesCharges, SkillConsumesEnduranceChargesOnUse, 冷卻, 物理, EmpowersOtherSkill, UsableWhileMoving, 新星
 ItemType
 Metadata/Items/Gems/SkillGemSeismicCry
 ActiveSkillsCode
 seismic_cry
 Version history /4 
 版本 Changes 
 1.0.0 - 修正了裂地戰吼在特定情況下，一次使用可能消耗兩次冷卻的問題。
 0.5.1 * 「裂地戰吼」、「鍛造之錘」、「盾牆」：現在會正常顯示它們所提供的品質效果。
 0.3.0 - 裂地戰吼 ：冷卻時間不再在未強化攻擊時重置。現在會對「可暈眩」的敵人施加沉重暈眩，並且在擊中已沉重暈眩的目標或對目標造成沉重暈眩時同時強化攻擊。現在在範圍內每10怪物強度賦予一次強化重擊（原為1次，並可消耗耐力球額外強化）。不再具有200%增加擊退距離、400%更多暈眩累積，或擊中無視怪物物理傷害減免。現在允許你消耗1顆耐力球以繞過冷卻，而非消耗耐力球以強化額外攻擊。品質現在提供強化攻擊的餘震造成0–10%更多傷害（原為0–40%增加戰吼速度）。
 0.2.0 「裂地戰吼」不再提供戰吼速度加成。
 修正裂地戰吼與其他延遲冷卻技能搭配恢復時，可能會消耗兩次冷卻次數的錯誤。
 Supported By /199 
 火焰同調 階級: 1
 輔助任何會 擊中 的技能，使其 獲得 火焰 傷害，但造成更少 冰冷 和 閃電 傷害。
 裂地戰吼 
 效率 I 階級: 1
 輔助任何擁有消耗的技能，使其使用所需的消耗減少。無法輔助保留 精魂 的技能。
 裂地戰吼 
 效率 II 階級: 4 (物品等級 45)
 輔助任何技能，使其使用消耗減少。無法輔助保留 精魂 的技能。
 裂地戰吼 
 擊退 階級: 3 (物品等級 33)
 輔助任何會 擊中 的技能，使其 擊退 目標。
 裂地戰吼 
 火焰穿透 II 輔助任何會 擊中 敵人的技能，使 擊中 無視敵人的 火焰 抗性。
 裂地戰吼 
 流血 I 輔助任何會 擊中 目標的技能，有一定機率造成 流血 。
 裂地戰吼 
 流血 II 輔助任何會 擊中 目標的技能，有一定機率造成 流血 。
 裂地戰吼 
 流血 III 輔助任何會 擊中 目標的技能，使其造成 流血 。
 裂地戰吼 
 流血 IV 輔助任何會 擊中 的技能，使其對 流血 目標造成更多 近戰 物理 傷害，但自身無法造成 流血 。被輔助的技能也會在 擊中 時造成 切割 。
 裂地戰吼 
 野性殘暴 I 階級: 1
 輔助任何造成傷害的技能，犧牲所有其他 傷害類型 提高其 物理 傷害。
 裂地戰吼 
 野性殘暴 II 階級: 2 (物品等級 16)
 輔助任何造成傷害的技能，犧牲所有其他 傷害類型 提高其 物理 傷害。
 裂地戰吼 
 純粹殘暴 階級: 5 (物品等級 55)
 輔助任何造成傷害的技能，犧牲所有其他 傷害類型 來提升其 物理 傷害。
 裂地戰吼 
 活栓 階級: 2 (物品等級 16)
 輔助任何技能，使其的魔力消耗轉換為消耗生命。無法輔助保留 精魂 的技能。
 裂地戰吼 
 阿特路伊的出血 輔助任何技能，使其一部分的魔力消耗轉換為消耗生命。被輔助的技能會 獲得 相當於部分生命消耗的額外 物理 傷害。無法輔助保留 精魂 的技能。
 裂地戰吼 
 處刑 I 階級: 1
 輔助任何會 擊中 的技能，使其對 貧血 目標造成更多傷害。
 裂地戰吼 
 處刑 II 階級: 4 (物品等級 45)
 輔助任何會 擊中 目標的技能，使其對 貧血 目標造成更多傷害。
 裂地戰吼 
 處刑 III 階級: 5 (物品等級 55)
 輔助任何會 擊中 目標的技能，使其對 貧血 目標造成更多傷害，且當你在 貧血狀態 時，會造成更多傷害。
 裂地戰吼 
 點燃 I 階級: 1
 輔助任何會 擊中 目標的技能，使其更容易施加 點燃 並使施加於其的 點燃 造成傷害的速度更加快速。
 裂地戰吼 
 點燃 II 階級: 3 (物品等級 33)
 輔助任何會 擊中 目標的技能，使其更容易施加 點燃 並使施加於其的 點燃 造成傷害的速度更加快速。
 裂地戰吼 
 點燃 III 階級: 5 (物品等級 55)
 輔助任何會 擊中 目標的技能，使其更容易 點燃 並使造成的 點燃 更快造成傷害。
 裂地戰吼 
 燒灼烈焰 I 階級: 2 (物品等級 16)
 輔助任何會 擊中 目標的技能，使 點燃 造成更高的傷害，但降低 擊中 造成的傷害。
 裂地戰吼 
 燒灼烈焰 II 階級: 3 (物品等級 33)
 輔助任何會 擊中 目標的技能，使 點燃 造成更高的傷害，但降低 擊中 造成的傷害。
 裂地戰吼 
 燒灼烈焰 III 階級: 4 (物品等級 45)
 輔助任何會 擊中 目標的技能，使其造成更多的 點燃 傷害，但更少 擊中 傷害。
 裂地戰吼 
 永恆烈焰 I 階級: 1
 輔助任何會 擊中 的技能，使其造成的 點燃 持續時間更長。
 裂地戰吼 
 永恆烈焰 II 階級: 3 (物品等級 33)
 輔助任何會 擊中 目標的技能，使其受到的 點燃 持續時間延長。
 裂地戰吼 
 煉獄 階級: 4 (物品等級 45)
 輔助任何會 擊中 目標的技能，使其造成 暴擊 時刷新 點燃 效果。
 裂地戰吼 
 攻其之弱 階級: 2 (物品等級 16)
 輔助任何會 擊中 的技能，使其對 護甲 遭破壞的目標造成更多傷害，但其本身無法 破壞護甲 。無法輔助會 消耗 護甲破壞 的技能。
 裂地戰吼 
 激怒戰吼 I 階級: 4 (物品等級 45)
 輔助 戰吼 ，使其消耗 盛怒 來略過平常的冷卻時間。
 裂地戰吼 
 激怒戰吼 II 階級: 5 (物品等級 55)
 輔助 戰吼 ，使其消耗 盛怒 來略過平常的冷卻時間。
 裂地戰吼 
 暈眩 I 階級: 2 (物品等級 16)
 輔助任何會 擊中 目標的技能，使其 暈眩 累積更快。
 裂地戰吼 
 暈眩 II 階級: 4 (物品等級 45)
 輔助任何會 擊中 目標的技能，使其 暈眩 累積更快。
 裂地戰吼 
 無情暈眩 階級: 5 (物品等級 55)
 輔助任何會 擊中 目標的技能，使其 暈眩 累積大幅加快但減少傷害。
 裂地戰吼 
 打破忍耐 階級: 2 (物品等級 16)
 輔助任何會 擊中 的技能，使其會根據目標的 強度 在 完全破壞 目標的 護甲 時有機率獲得一顆 耐力球 。
 裂地戰吼 
 憤怒戰吼 階級: 2 (物品等級 16)
 輔助 戰吼 技能，使用時會根據納入計算的怪物 強度 賦予你 盛怒 。
 裂地戰吼 
 護甲破壞者 I 階級: 1
 輔助任何技能，加強其 護甲破壞 效果。
 裂地戰吼 
 護甲破壞者 II 階級: 3 (物品等級 33)
 輔助任何技能，加強其 護甲破壞 效果。
 裂地戰吼 
 盛怒鍛造 I 階級: 4 (物品等級 45)
 輔助任何由自身使用或 觸發 的傷害技能，使其消耗 盛怒 來造成更多傷害。如果你的 盛怒 不足，則無法獲得傷害加成。
 裂地戰吼 
 盛怒鍛造 II 階級: 5 (物品等級 55)
 輔助任何由自身使用或 觸發 的傷害技能，使其消耗 盛怒 來造成更多傷害。有一定機率在不消耗 盛怒 下，仍視為已消耗而獲得效益。如果你的 盛怒 不足以消耗，則無法獲得傷害加成。
 裂地戰吼 
 護甲爆破 階級: 1
 輔助會 擊中 的 攻擊 和 戰吼 ，使其 完全破壞 目標的 護甲 時觸發 火焰 爆炸。
 裂地戰吼 
 護甲內爆 階級: 3 (物品等級 33)
 輔助會造成 擊中 的 攻擊 和 戰吼 。當被輔助的技能 擊中 受到 完全破甲 的敵人時會 觸發 內爆，但會使其本身無法造成 護甲破壞 。無法輔助會 消耗 破甲 的技能。
 裂地戰吼 
 火焰曝曬 階級: 4 (物品等級 45)
 輔助任何會 擊中 的技能，使其施加 點燃 時造成 曝曬 。
 裂地戰吼 
 深度切割 I 階級: 3 (物品等級 33)
 輔助任何會 擊中 的技能，使其造成更少傷害，但造成更強力的 流血 。
 裂地戰吼 
 深度切割 II 階級: 5 (物品等級 55)
 輔助任何會 擊中 目標的技能，使其造成更少傷害，但造成更強效的 流血 。
 裂地戰吼 
 汙染戰吼 I 階級: 3 (物品等級 33)
 輔助 戰吼 ，使其 觸發 腐化戰吼，對其效果範圍內的目標施加 腐化之血 。
 裂地戰吼 
 汙染戰吼 II 階級: 5 (物品等級 55)
 輔助 戰吼 ，使其 觸發 腐化戰吼，對其效果範圍內的目標施加 腐化之血 。
 裂地戰吼 
 帕科特的協議 輔助 戰吼 ，使其以你的生命為代價， 觸發 扭曲契約，對其效果範圍內的目標施加 腐化之血 。
 裂地戰吼 
 破裂累積 階級: 3 (物品等級 33)
 輔助會 擊中 的技能。被輔助的技能 擊中 沉重暈眩 的目標時，會 加劇 其身上的 流血 。
 裂地戰吼 
 護甲破壞 II 輔助會 擊中 目標的技能，使 擊中 根據造成 物理傷害 的一部分造成 護甲破壞 。以被輔助的技能 完全破甲 時，你有機率會獲得一顆 耐力球 。
 裂地戰吼 
 護甲破壞 III 輔助會 擊中 目標的技能，使 擊中 根據造成 物理傷害 的一部分造成 護甲破壞 。以被輔助的技能 完全破甲 時，你有機率獲得一顆 耐力球 。
 裂地戰吼 
 分量 階級: 5 (物品等級 55)
 輔助造成傷害的技能，提高其 擊中 的最大 物理 傷害。
 裂地戰吼 
 猛擊吶喊 階級: 1
 輔助 戰吼 技能。被輔助的技能會 消耗 完全破甲 來觸發對範圍內目標的 物理 傷害爆炸，但這些爆炸本身無法造成 破甲 。
 裂地戰吼 
 銹蝕尖刺 輔助 擊中 時會造成傷害的技能。當被輔助的技能 釘身 一名目標時，也會 加劇 該目標的 流血 。
 裂地戰吼 
 調製 I 階級: 2 (物品等級 16)
 輔助由自身使用且會 擊中 的技能。被輔助的技能會消耗一定百分比的最大生命 藥劑 充能，並根據消耗的生命 藥劑 充能來造成更強力的 流血 效果。
 裂地戰吼 
 調製 II 階級: 4 (物品等級 45)
 輔助由自身使用且會 擊中 的技能。被輔助的技能會消耗一定百分比的最大生命 藥劑 充能，並根據消耗的生命 藥劑 充能來造成更強力的 流血 效果。
 裂地戰吼 
 無畏 輔助任何會 擊中 的技能。未保持靜止不動一段時間，被輔助的技能便無法使用，但你保持靜止的時間越久，其傷害便會逐漸增加。無法輔助具有冷卻時間，或另一種使用 條件 的技能。
 裂地戰吼 
 孜孜不倦 階級: 1
 輔助可以 賦能 其他技能特定次數的技能。受被輔助的技能 賦能 的 攻擊 有機會在使用時不會降低被輔助的技能的 賦能 值。
 裂地戰吼 
 堅忍衝擊 I 階級: 1
 輔助任何會 擊中 的技能，使其有機會在造成 沉重暈眩 時獲得一個 耐力球 。 
 裂地戰吼 
 堅忍衝擊 II 階級: 4 (物品等級 45)
 輔助任何會 擊中 的技能，使其有機會在造成 沉重暈眩 時獲得一個 耐力球 。 
 裂地戰吼 
 索伏的燃焰 輔助會造成 傷害型擊中 的技能，賦予其額外 混沌 傷害，並使 混沌 傷害 貢獻 至 點燃 。
 裂地戰吼 
 烏爾尼多的擁抱 輔助會造成 傷害型擊中 的技能，賦予其額外 混沌 傷害，並使 混沌 傷害可以 護甲破壞 。
 裂地戰吼 
 烏特雷的出走 輔助擁有等級的技能，若被輔助的技能沒有搭配其他輔助寶石，則賦予其許多額外等級。
 裂地戰吼 
 烏特雷的徵兆 輔助可升級的技能，若被輔助的技能恰好搭配一顆其他輔助寶石，則賦予其額外等級。無法輔助無等級的技能。
 裂地戰吼 
 烏特雷的占卜術 輔助可升級的技能，若被輔助的技能恰好搭配兩顆其他輔助寶石，則賦予其額外等級。無法輔助無等級的技能。
 裂地戰吼 
 阿姆那姆的稅賦 輔助任何會 擊中 目標的技能，使其的 撲殺 一名目標時賦予你一條深淵怪物詞綴。
 裂地戰吼 
 暴露戰吼 階級: 4 (物品等級 45)
 輔助 戰吼 。被輔助的技能 擊中 時施加 曝曬 。
 裂地戰吼 
 澤佛伊的惡名 輔助自身使用的 攻擊 和 戰吼 。被輔助的技能獲得 榮耀 消耗需求，且在你消耗生命施放技能時累積 榮耀 。被輔助的技能造成更多傷害，且顯著
的提升範圍效果。
 裂地戰吼 
 迴響戰吼 階級: 4 (物品等級 45)
 輔助 戰吼 。被輔助的技能會 迴響 兩次，並隨著次數擴大範圍，但降低效果且需求你在再次使用之前移動一段距離。
 裂地戰吼 
 壓倒性狂怒 階級: 3 (物品等級 33)
 輔助由你自身使用或 觸發 的傷害與 戰吼 技能。使用被輔助的技能對目標造成 沉重暈眩 時，你的傷害會在短時間內附帶 物理 傷害。
 裂地戰吼 
 碎釘破身 階級: 1
 輔助任何會造成 擊中 的技能。當受到被輔助技能 釘身 的目標被 擊中 時，也會 破壞其護甲 。
 裂地戰吼 
 煉獄強化 階級: 1
 輔助會 賦能 自身以外技能的技能。由被輔助技能 賦能 的 近戰 攻擊 在造成 致命一擊 擊殺目標時會使其燃燒。
 裂地戰吼 
 閃電同調 階級: 1
 輔助任何會 擊中 的技能，使其 獲得 閃電 傷害，但造成更少 冰冷 和 火焰 傷害。
 裂地戰吼 
 奇襲 階級: 2 (物品等級 16)
 輔助任何會 擊中 的技能，使其 擊中 時 致盲 滿血的目標。
 裂地戰吼 
 致盲強度 階級: 5 (物品等級 55)
 輔助任何會 擊中 敵人的技能，增加其施加的 致盲 效果。
 裂地戰吼 
 感電 階級: 1
 輔助任何會 擊中 目標的技能，使其更容易施加 感電 。
 裂地戰吼 
 中毒 I 輔助任何會 擊中 的技能，有一定機率使目標 中毒 。
 裂地戰吼 
 中毒 II 輔助任何會 擊中 的技能，有一定機率使目標 中毒 。
 裂地戰吼 
 中毒 III 輔助任何會 擊中 的技能，有一定機率使目標 中毒 ，並對 流血 的目標造成更強力的 中毒 。
 裂地戰吼 
 持續感電 階級: 2 (物品等級 16)
 輔助任何會 擊中 目標或造成 感電 的技能，使其 感電 的頻率較低，但持續時間更長。
 裂地戰吼 
 氣勢 階級: 2 (物品等級 16)
 輔助任何由自身使用的傷害技能，若在使用技能時移動足夠的距離，則技能會造成更多傷害。傳送不會被計入移動的距離。
 裂地戰吼 
 恢復 I 階級: 2 (物品等級 16)
 輔助由你自身使用、非立即、且擁有冷卻時間的技能，給予其在冷卻時間內的使用次數。
 裂地戰吼 
 恢復 II 階級: 4 (物品等級 45)
 輔助由你自身使用、非立即、且擁有冷卻時間的技能，給予其在冷卻時間內的使用次數。
 裂地戰吼 
 恢復 III 階級: 5 (物品等級 55)
 輔助會由你自己使用、非即時且具有冷卻時間的技能，賦予該冷卻時間額外的使用次數，並使該技能在使用且進入冷卻時恢復你的生命。
 裂地戰吼 
 超載增幅 階級: 4 (物品等級 45)
 輔助任何會 擊中 目標的技能，提升其 感電 效果但也會反射給你。
 裂地戰吼 
 神經超載 階級: 3 (物品等級 33)
 輔助任何會 擊中 的技能。當附近目標 可觸電 時會被標記，以被輔助的技能擊中被標記的目標會對其造成 觸電 。
 裂地戰吼 
 腐蝕 階級: 1
 輔助任何會 擊中 的技能，造成 中毒 並且會 破壞 目標的 護甲 。無法輔助會 消耗 完全 護甲 破壞的技能。
 裂地戰吼 
 爆裂瘟疫 階級: 2 (物品等級 16)
 輔助任何會 擊中 的技能，使其造成 中毒 的目標會隨時間經過累積疫源，並在死亡時引起疫源爆發。無法輔助由 召喚物 使用的技能。
 裂地戰吼 
 電刑 階級: 2 (物品等級 16)
 輔助任何會 擊中 的技能，使被輔助技能造成的 閃電 傷害可以施加 觸電 。
 裂地戰吼 
 伊歐涅的雷霆 輔助任何會 擊中 的技能，使被輔助技能造成的 閃電 傷害可以施加 觸電 ，但無法施加 感電 。於 觸電 時被擊殺的目標會爆炸，造成等同於一部分生命的 閃電 傷害。
 裂地戰吼 
 封鎖 輔助任何會 擊中 的技能，當目標與你的距離越近，技能造成的 釘身 累積更高。
 裂地戰吼 
 機動性 階級: 3 (物品等級 33)
 輔助移動時可使用的技能，讓你在使用時移動得更快。
 裂地戰吼 
 釘身 階級: 1
 輔助任何會 擊中 目標的技能，使其 物理 傷害可以 釘身 ，但無法再 暈眩 目標。
 裂地戰吼 
 釘身 II 輔助任何會 擊中 目標的技能，使其 物理 傷害可以 釘身 ，但無法再 暈眩 目標，同時賦予對於 受禁錮 目標的 暴擊率 。
 裂地戰吼 
 釘身 III 輔助任何會 擊中 目標的技能，使其 物理 傷害可以 釘身 ，但無法再 暈眩 目標。被輔助的技能的 釘身 累積會減少，但 釘身 持續時間大幅延長。
 裂地戰吼 
 懸賞 階級: 2 (物品等級 16)
 輔助任何會 擊中 目標的技能，使其擊殺的目標也會賦予 藥劑 和 護符 充能。
 裂地戰吼 
 懸賞 II 輔助任何會 擊中 目標的技能，使得擊殺的目標也會賦予更多 藥劑 和 護符 充能。
 裂地戰吼 
 魔力恩惠 輔助會 擊中 目標的技能，使其擊殺的目標賦予更多的魔力藥劑充能。
 裂地戰吼 
 生命恩惠 輔助會 擊中 目標的技能，使其擊殺的目標賦予更多的生命藥劑充能。
 裂地戰吼 
 生命吸取 階級: 1
 輔助任何會 擊中 的技能，在 撲殺 目標時恢復生命。
 裂地戰吼 
 魂魄吸取 階級: 3 (物品等級 33)
 輔助任何會 擊中 的技能，在 撲殺 目標時恢復魔力。
 裂地戰吼 
 亢奮 階級: 1
 輔助由自身使用或 觸發 的傷害性技能。使用被輔助的技能對目標造成 感電 或 觸電 時，會使你在短時間內以 閃電 灌注自身的傷害。
 裂地戰吼 
 遞增之毒 階級: 1
 輔助任何會 擊中 的技能，使其能在目標身上施加額外一層[中毒]，但會縮短 中毒 的持續時間。
 裂地戰吼 
 殺人意圖 輔助可 賦能 本身以外技能的技能，使 賦能 的技能能 撲殺 目標。
 裂地戰吼 
 閃電曝曬 階級: 4 (物品等級 45)
 輔助任何會 擊中 的技能，使其施加 感電 時造成 曝曬 。
 裂地戰吼 
 致命毒藥 I 階級: 2 (物品等級 16)
 輔助任何會 擊中 的技能，使其造成更少傷害，但造成更強力的 中毒 。
 裂地戰吼 
 致命毒藥 II 階級: 4 (物品等級 45)
 輔助任何會 擊中 的技能，使其造成更少傷害，但造成更強效的 中毒 。
 裂地戰吼 
 極速苦痛 I 階級: 1
 輔助任何造成傷害的技能，使其造成更多持續傷害，但縮短其持續時間。
 裂地戰吼 
 極速苦痛 II 階級: 3 (物品等級 33)
 輔助任何造成傷害的技能，使其造成更多持續傷害，但縮短其持續時間。
 裂地戰吼 
 迅疾苦痛 階級: 5 (物品等級 55)
 輔助任何造成傷害的技能，使效果持續時間少於一秒的技能造成更多非 異常狀態 的持續傷害。
 裂地戰吼 
 緩速強度 階級: 1
 輔助任何技能，使得施加的 緩速 效果更強。
 裂地戰吼 
 冷卻時間恢復 I 階級: 3 (物品等級 33)
 輔助具冷卻時間的技能，增加其 冷卻時間恢復率 速度。無法輔助由 召喚物 使用的技能。
 裂地戰吼 
 冷卻時間恢復 II 階級: 4 (物品等級 45)
 輔助具冷卻時間的技能，增加其 冷卻時間恢復率 速度。無法輔助由 召喚物 使用的技能。
 裂地戰吼 
 疾病 輔助會 擊中 的技能，使被輔助的技能造成 流血 的基礎機率改為套用至 中毒 的基礎機率，並使 中毒 的基礎機率改為套用至 流血 機率。
 裂地戰吼 
 憐憫 輔助由自身使用或 觸發 、會造成 傷害性擊中 的技能。若你在施加被輔助的技能時有 異常狀態 ，輔助技能便會造成更強的對應 異常狀態 ，同時移除其對你造成的 異常狀態 。
 裂地戰吼 
 偷襲 輔助會造成傷害性 擊中 的技能。被輔助的技能對被 致盲 的目標更容易造成 暴擊 ，並會對被 致盲 的目標造成更高的 暴擊 傷害，但本身無法造成 致盲 。
 裂地戰吼 
 能量球增強 階級: 2 (物品等級 16)
 輔助任何 消耗 能量球 的技能，賦予一定機率使該次 消耗 獲得的增益加倍。
 裂地戰吼 
 審慎 階級: 3 (物品等級 33)
 輔助可在移動期間使用的技能，使你在使用時移動較慢，但賦予更多傷害作為交換。
 裂地戰吼 
 混合劑 輔助任何會 擊中 的技能。由這些 擊中 造成的 流血 對 中毒 目標具有更強的效果，且由被輔助的技能對 流血 目標造成的 中毒 具有更強的效果。
 裂地戰吼 
 能量抑制 階級: 2 (物品等級 16)
 輔助由你自己使用或 觸發 的任何技能，若你擁有 能量球 ，則會使其造成更多傷害，但會防止其消耗 能量球 。無法輔助需要 能量球 才能使用的技能。
 裂地戰吼 
 凍結怨恨 階級: 2 (物品等級 16)
 輔助會 擊中 的技能，使其在對 冰凍 目標造成 致命一擊 時 觸發 寒冰碎片 。無法輔助由 召喚物 或 圖騰 使用的技能。
 裂地戰吼 
 托沃的寧靜 輔助會造成 傷害型擊中 的技能，賦予其額外 混沌 傷害，並使 混沌 傷害 貢獻 至 冰凍累積 。
 裂地戰吼 
 萊基亞塔的流動 輔助會造成 傷害型擊中 的技能，使其 擊中 將目標 元素抗性 視為顛倒。
 裂地戰吼 
 阿茲里的不耐 輔助由自身使用、且具有冷卻時間的技能，大幅增加其 冷卻時間恢復率 速度，但使用時會使你失去生命、魔力和能量護盾。無法輔助 主要 、 持續 、或是由 召喚物 使用的技能。
 裂地戰吼 
 特卡蒂的憤怒 輔助會 擊中 的技能。你的 盛怒 越高，被輔助的技能施加的 中毒 造成傷害的速度越快。
 裂地戰吼 
 艾爾卡莉之慾 輔助任何可以 擊中 目標的技能，目標身上越多 中毒 效果，使其造成的傷害逐漸提高。
 裂地戰吼 
 放大增幅 階級: 2 (物品等級 16)
 輔助任何會 擊中 目標的技能，使其 感電 更加有效。
 裂地戰吼 
 活靶 階級: 3 (物品等級 33)
 輔助任何會造成 擊中 的技能。被輔助技能 釘身 的目標在受到 釘身 期間增加承受的 物理 傷害。
 裂地戰吼 
 冰冷同調 階級: 1
 輔助任何會 擊中 的技能，使其 獲得 冰冷 傷害，但造成更少 火焰 和 閃電 傷害。
 裂地戰吼 
 增幅光環 I 階級: 1
 輔助任何有範圍效果的技能，使其範圍擴大。
 裂地戰吼 
 增幅光環 II 階級: 3 (物品等級 33)
 輔助任何有範圍效果的技能，使其範圍擴大。
 裂地戰吼 
 超暴擊 階級: 3 (物品等級 33)
 輔助任何會 擊中 敵人的技能，使其 暴擊 造成更多傷害，但降低 暴擊 率。
 裂地戰吼 
 歐辛的誓言 輔助任何會 擊中 敵人的技能，使其 魔力偷取 基於 元素 傷害而不是 物理 傷害。
 裂地戰吼 
 混沌同調 階級: 3 (物品等級 33)
 輔助會 擊中 敵人的技能，使其 獲得 混沌 傷害，但消耗更多魔力。
 裂地戰吼 
 集中範圍 階級: 1
 輔助任何有範圍效果的技能，使該範圍變得更小，但其造成的任何範圍傷害更高。
 裂地戰吼 
 霜咬 I 階級: 1
 輔助由你自身使用或 觸發 的傷害性技能與 戰吼 。使用被輔助技能 冰凍 目標時，會獲得一個短暫以 冰冷 灌注你傷害的 增益 。
 裂地戰吼 
 霜咬 II 階級: 3 (物品等級 33)
 輔助由你自身使用或 觸發 的傷害性技能與 戰吼 。使用被輔助技能 冰凍 目標時，會獲得一個短暫以 冰冷 灌注你傷害的 增益 。
 裂地戰吼 
 瓦特爾的復仇 輔助由自身使用或 觸發 、且可以 擊中 的 攻擊 和 戰吼 技能。以被輔助的技能 冰凍 一名敵人會短暫的以 冰冷 傷害強化自身和友方，持續一段時間。
 裂地戰吼 
 冰凍 階級: 2 (物品等級 16)
 輔助任何會 擊中 的技能，使其能更有效地 冰凍 目標。
 裂地戰吼 
 元素專注 階級: 3 (物品等級 33)
 輔助任何會 擊中 目標的技能，使其造成更高的 元素傷害 ，但無法造成 元素異常狀態 。
 裂地戰吼 
 燐火 階級: 2 (物品等級 16)
 輔助任何會 擊中 目標的技能，在短暫延遲後將其造成的 點燃 擴散 至附近的目標。
 裂地戰吼 
 凋零之觸 階級: 1
 輔助任何會 擊中 的技能，使其有一定機率在 擊中 時為目標施加 凋零 。
 裂地戰吼 
 冰霜匯聚 階級: 2 (物品等級 16)
 輔助任何會 擊中 目標的技能，使其在 冰凍 目標周圍創造出數道 冰緩地面 。
 裂地戰吼 
 電擊虹吸 輔助任何會 擊中 的技能，使其擊殺 感電 目標時恢復 能量護盾 。
 裂地戰吼 
 感電傳導 I 階級: 2 (物品等級 16)
 輔助任何會 擊中 的技能，使你在 感電 一名目標時，有一定機率同時 感電 附近的目標。
 裂地戰吼 
 感電傳導II 輔助任何會 擊中 的技能，使你在 感電 一名目標時，有一定機率同時 感電 附近的目標。總是 感電 濕透 的目標。
 裂地戰吼 
 深度冰凍 階級: 1
 輔助任何會 擊中 目標的技能，使其造成的 冰凍 持續時間延長。
 裂地戰吼 
 精確暴擊 輔助任何會 擊中 目標的技能，使其較常 暴擊 ，但造成更少的 暴擊 傷害。
 裂地戰吼 
 永恆充能 階級: 1
 輔助使用時消耗 暴擊球、狂怒球或耐力球 的技能，使其有一定機率不消耗 能量球 ，卻能獲得消耗時的增益效果。
 裂地戰吼 
 霜火 階級: 3 (物品等級 33)
 輔助任何會 擊中 的技能，在 點燃 一名 冰凍 目標時 消耗 所有 冰凍 ，以強化該 點燃 的效果。無法輔助會 消耗 冰凍 或 點燃 的技能。
 裂地戰吼 
 烈風暴 階級: 3 (物品等級 33)
 輔助任何會 擊中 目標的技能。受到被輔助的技能 感電 的目標，在承受 點燃 造成的 火焰 傷害時，會承受額外 閃電 傷害。
 裂地戰吼 
 刺骨冰霜 I 階級: 3 (物品等級 33)
 輔助任何會 擊中 的技能，使其對 冰凍 的目標造成更多傷害，但消耗其 冰凍 狀態。無法輔助本身就已經會 消耗 冰凍 的技能。
 裂地戰吼 
 刺骨冰霜 II 階級: 5 (物品等級 55)
 輔助任何會 擊中 的技能，使其對 冰凍 的目標造成更多傷害但消耗他們的 冰凍 狀態，並改為 冰緩 他們。無法輔助本身就已經會消耗 冰凍 的技能。
 裂地戰吼 
 火熱死寂 階級: 2 (物品等級 16)
 輔助會造成 擊中 的任何技能，使其造成 點燃 的目標在死亡時有機率發生爆炸。
 裂地戰吼 
 魔力閃焰 階級: 2 (物品等級 16)
 輔助任何會 擊中 目標的技能，使其 暴擊 觸發魔力閃焰。魔力閃焰會消耗你的魔力並造成 火焰 傷害。
 裂地戰吼 
 弱點感知 階級: 1
 輔助任何會 擊中 的技能，使其會對滿血的目標施加 暴擊弱點 。
 裂地戰吼 
 召喚物契約 I 階級: 1
 輔助由自身使用的傷害技能，使用時自你的 召喚物 汲取生命來強化技能傷害。只有在擁有生命值足夠、可以承受該汲取量的 召喚物 時才會生效。
 裂地戰吼 
 召喚物契約 II 階級: 4 (物品等級 45)
 輔助由自身使用的傷害技能，使用時自你的 召喚物 汲取生命來強化技能傷害。只有在擁有生命值足夠、可以承受該汲取量的 召喚物 時才會生效。
 裂地戰吼 
 冰冷曝曬 階級: 4 (物品等級 45)
 輔助任何會 擊中 的技能，使其施加 冰凍 時造成 曝曬 。
 裂地戰吼 
 物理專精 階級: 5 (物品等級 55)
 輔助 物理 技能，使其獲得一等額外等級。不能輔助沒有等級的技能。
 裂地戰吼 
 強力曝曬 階級: 2 (物品等級 16)
 輔助會對目標造成 曝曬 的技能，提高該施加 曝曬 的效果。
 裂地戰吼 
 崛起風暴 階級: 2 (物品等級 16)
 輔助會造成傷害的技能，使其在過去8秒內根據使用的每一種不同 元素 類型的技能，提高被輔助的技能所造成的 元素傷害 。不能輔助 召喚物 技能。
 裂地戰吼 
 星空投影 階級: 3 (物品等級 33)
 輔助 新星 技能，讓這些技能在使用時，作用於目標位置，而非以你為中心。
 裂地戰吼 
 骨片 階級: 2 (物品等級 16)
 裂地戰吼 
 精神錯亂 階級: 4 (物品等級 45)
 輔助由自身使用、可造成傷害的技能。被輔助的技能會獲得一個等同於其魔力消耗的 能量護盾 消耗，並且造成更多非 異常狀態 的持續傷害。
 裂地戰吼 
 瀆神 階級: 1
 輔助由自身的技能。被輔助的技能在使用時會消耗一具 屍體 ，以造成更多 混沌 傷害。
 裂地戰吼 
 全境瀆神 階級: 5 (物品等級 55)
 輔助由自身的技能。被輔助的技能在使用時會消耗一具 屍體 ，以造成更多 混沌 傷害。
 裂地戰吼 
 冰淞 階級: 3 (物品等級 33)
 輔助由自身使用且會 擊中 目標的技能。當你摧毀 冰晶 時，被輔助的技能會 獲得 等同於其傷害一定百分比的 冰冷 傷害。
 裂地戰吼 
 激怒 階級: 2 (物品等級 16)
 輔助 擊中 目標時可造成傷害的技能，使被輔助的技能的所有傷害 獲得 來源改為被視為 獲得 額外 冰冷 傷害。
 裂地戰吼 
 仙饌蜜酒 I 階級: 2 (物品等級 16)
 輔助由自身使用且會 擊中 的技能。被輔助的技能會消耗一定百分比的最大魔力 藥劑 充能，且每消耗一點魔力 藥劑 充能，便會 獲得 一定傷害百分比的額外 閃電 傷害。
 裂地戰吼 
 仙饌蜜酒 II 階級: 3 (物品等級 33)
 輔助由自身使用且會 擊中 的技能。被輔助的技能會消耗一定百分比的最大魔力 藥劑 充能，且每消耗一點魔力 藥劑 充能，便會 獲得 一定傷害百分比的額外 閃電 傷害。
 裂地戰吼 
 易爆 輔助由自身使用、且會 擊中 的技能。被輔助的技能 暴擊 時會賦予 易爆 。
 裂地戰吼 
 宣洩 已禁用，什麼都不會做。
 裂地戰吼 
 靜電震盪 階級: 3 (物品等級 33)
 輔助會 擊中 的技能。以被輔助的技能 擊中 一名目標並使其 感電 或 觸電 時會 觸發 靜電震盪，使該目標成為 閃電 傷害的來源，向周朝目標持續發射脈衝。
 裂地戰吼 
 活體閃電 I 階級: 2 (物品等級 16)
 輔助會 擊中 的技能。當這些技能以 擊中 造成 閃電 傷害時，會 觸發 活體閃電以召喚數道活體閃電，並多次使用 對應 的活體電光技能。目標不會直接與這些閃電交戰，且可以穿過它們。無法輔助由 召喚物 使用的技能。
 裂地戰吼 
 活體閃電 II 階級: 4 (物品等級 45)
 輔助會 擊中 的技能。當這些技能以 擊中 造成 閃電 傷害時，會 觸發 活體閃電以召喚數道活體閃電，並多次使用 對應 的活體電光技能。目標不會直接與這些閃電交戰，且可以穿過它們。無法輔助由 召喚物 使用的技能。
 裂地戰吼 
 磁化電極 階級: 3 (物品等級 33)
 輔助會 擊中 的技能。當被輔助的技能 擊中 一名位於其他 被感電 或 觸電 目標周圍的目標時，會觸發電極裂隙，將周遭目標不斷吸入， 阻礙 他們並每隔一段時間造成 閃電 傷害。
 裂地戰吼 
 艾許的光芒 輔助會造成 傷害型擊中 的技能，賦予其額外 混沌 傷害，並使 混沌 傷害 貢獻 至 感電 。
 裂地戰吼 
 瓦拉什塔的祝福 輔助任何可以造成傷害的技能，使其根據過去幾秒內所使用的不同 號令 技能數量造成更多傷害。無法輔助由 召喚物 使用的技能。
 裂地戰吼 
 殺戮渴望 I 階級: 1
 輔助由你自身使用且會造成 擊中 的任何技能。使用被輔助的技能 撲殺 被 感電 或 觸電 的目標時，在短時間內賦予你 閃電 傷害。
 裂地戰吼 
 殺戮渴望II 階級: 3 (物品等級 33)
 輔助由你自身使用且會造成 擊中 的任何技能。使用被輔助的技能 撲殺 被 感電 或 觸電 的目標時，在短時間內賦予你 閃電 傷害與提高 感電 機率。
 裂地戰吼 
 雷鳴湍流 階級: 1
 輔助會 擊中 的技能。以被輔助的技能 感電 或 觸電 一名目標時會 觸發 雷鳴湍流，向周遭 濕透 的目標發射 連鎖 閃電 投射物 。
 裂地戰吼 
 易碎鎧甲 階級: 3 (物品等級 33)
 輔助任何會 擊中 的技能。以受輔助技能 冰凍 目標會使其承受的 物理 傷害造成 護甲破壞 。以被輔助技能 完全破壞護甲 同時也會增加其承受來自 擊中 的 冰冷 傷害。
 裂地戰吼 
 實用魔法 階級: 3 (物品等級 33)
 輔助會 擊中 的技能。以被輔助的技能 沉重暈眩 目標時會在持續時間造成更多 法術 傷害。
 裂地戰吼 
 實用魔法 II 輔助會 擊中 的技能。以被輔助的技能 沉重暈眩 目標時會在持續時間造成更多 法術 傷害。
 裂地戰吼 
 燃焰暴擊 階級: 4 (物品等級 45)
 輔助自身使用且會 擊中 目標的技能。以被輔助的技能 暴擊 時會在一段時間內以 火焰 傷害強化你的所有 攻擊 。
 裂地戰吼 
 元素穿透 輔助任何會 擊中 的技能，使這些 擊中 穿透 目標的 元素 抗性。
 裂地戰吼 
 釘身 階級: 2 (物品等級 16)
 輔助任何會 擊中 目標的技能，使其施加的 釘身 持續更久。
 裂地戰吼 
 緩行 階級: 3 (物品等級 33)
 輔助由你自身使用的技能，使周遭目標在使用技能時被略為 緩速 。
 裂地戰吼 
 觸電延長 階級: 3 (物品等級 33)
 輔助會造成 擊中 的任何技能，使其施加的 觸電 持續時間更長，並對目標施加 電斥 疊層，以提高其受到的 閃電傷害 。
 裂地戰吼 
 瑟薇拉的怨恨 輔助任何會 擊中 的技能，使其 消耗 目標身上的 冰凍 狀態以施加 腐化之血 。無法輔助本身已會 消耗 冰凍 的技能。
 裂地戰吼 
 禁忌祭者的再現 裂地戰吼 
 十七號原型機 輔助任何由你自身使用、且會 擊中 目標的非 引導 技能，使其根據 盛怒 獲得 暴擊 機率，但會在你 暴擊 時消耗所有 盛怒 。
 裂地戰吼 
 烏特雷的儀式 輔助具有冷卻時間的技能，使其使用時獲得 滿溢聖杯 。被輔助的技能在你的生命藥劑效果期間造成更多傷害，並在你的魔力藥劑效果期間獲得更高的魔力消耗 效用 。
 裂地戰吼 
 弗倫的餘波 輔助 戰吼 ，使其摧毀 冰晶 與 寒冰碎片 。被輔助的技能若摧毀足夠的 冰晶 與 寒冰碎片 ，便會 賦能 額外 攻擊 次數。
 裂地戰吼 
 烏特雷的星座 輔助由自身使用、具有冷卻時間的非即時技能，為其額外賦予兩次冷卻用量，並根據你最近使用過的不同冷卻時間技能數量獲得更多傷害。
 裂地戰吼 
 沃拉娜的圍攻 輔助 擊中 目標且具有範圍效果的技能，擴大其影響範圍，並使其對 孤立 目標造成更多 擊中 傷害。
 裂地戰吼 
 莫里根的洞察 輔助任何會 擊中 的技能，使其造成更多傷害，並在消耗目標身上的 冰凍 時觸發自然交換。無法輔助會 消耗 冰凍 的技能。
 裂地戰吼 
 符文提取 輔助任何會造成傷害的技能。以被輔助的技能擊殺目標時，有機率掉落一個 維里西姆灌注 痕跡 。
 裂地戰吼 
 淨化烈焰 輔助任何會 擊中 目標的技能，使施加的 點燃 造成更多傷害，但技能會增加 符文保護 消耗。
 裂地戰吼 
 奧爾羅斯的信念 輔助可 賦能 特定數量其他技能的技能，使其套用至更多次技能使用。
 裂地戰吼 
 商城物品 /2 
 戰吼．狼嚎 
 戰吼外觀 , 動物 
 Cost: 120 
 將技能「戰吼」的特效替換為狼嚎。
 戰吼．絢麗眾星 
 戰吼外觀 , 絢麗眾星 
 Cost: 135 
 將技能「戰吼」的特效替換為絢麗眾星。
 裂地戰吼 怪物 /1 
 名稱 傷害% 生命% Spectre 
 嗜血者．勞克 175 140 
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
SkillGemSeismicCry "> 
 Seismic Cry 
 Warcry 
 AoE , Physical , Nova 
 Tier: 11 
 Level: (11 — 20) 
 Cost: (49 — 85) Mana 
 Cooldown Time: 8.00 s 
 Use Time: 0.80 sec 
 Requires: Level (41 — 90) , (74 — 157) Str 
 Perform a damaging Warcry , Knocking Back nearby enemies and Heavy Stunning enemies that are Primed for Stun . If an enemy is Heavy Stunned or a currently Heavy Stunned enemy is Hit , this Skill Empowers subsequent Slams to perform an additional Aftershock . This Skill's cooldown can be bypassed by expending an Endurance Charge .
 Deals (60 — 223) to (90 — 335) Physical Damage
 Knocks Back Enemies
 Warcry radius is 4 metres
 Empowers one Slam per 10 enemy Power in
range, counting up to 50 Power 
 active skill show crush range [1] 
 can perform skill while moving [1] 
 cannot cancel skill before contact point [1] 
 crushing blow [1] 
 display skill deals secondary damage [1] 
 is area damage [1] 
 movement speed +% final while performing action [-70] 
 movement speed acceleration +% per second while performing action [160] 
 movement speed while performing action locked duration % [50] 
 seismic cry slam skill additional aftershocks [1] 
 warcry minimum benefit if monster power present [1] 
 Additional Effects From Quality: 
 Empowered Attack Aftershocks deal (0 — 10) % more damage
 Gains (0 — 20) % of Physical damage as Fire damage 
 Skills can be managed in the Skills Panel.
 Show hidden stats Open Video 
 Recommended Support Gems /5 
 Tier Gems 
 1 Battershout , Tireless 
 2 Lifetap , Stun I , Raging Cry 
 3 Corrupting Cry I , Cooldown Recovery I , Astral Projection 
 4 Enraged Warcry I , Stun II , Cooldown Recovery II 
 5 Blinding Potency , Enraged Warcry II , Corrupting Cry II 
 From /1
 Uncut Skill Gem (Level 11) 
 Level Effect /30 
 Level Requires Level Str Mana Deals 7 to 10 Physical Damage 
 11 41 74 49 60, 90 
 12 46 82 52 70, 105 
 13 52 92 56 82, 123 
 14 58 103 60 95, 142 
 15 64 113 64 110, 165 
 16 66 116 68 127, 191 
 17 72 126 72 146, 220 
 18 78 137 76 169, 253 
 19 84 147 80 194, 291 
 20 90 157 85 223, 335 
 21 90 256, 385 
 22 94 294, 442 
 23 99 338, 507 
 24 104 388, 583 
 25 110 446, 669 
 26 115 513, 769 
 27 120 589, 884 
 28 126 678, 1017 
 29 132 780, 1170 
 30 138 898, 1348 
 31 144 1036, 1553 
 32 151 1195, 1792 
 33 157 1380, 2069 
 34 164 1595, 2392 
 35 171 1845, 2768 
 36 178 2138, 3206 
 37 185 2479, 3718 
 38 193 2878, 4318 
 39 201 3347, 5020 
 40 208 3896, 5844 
 Acronym
 Hit , Stun , Slam , Warcry , Aftershock , Empower , Heavy Stun 
 Id
 SeismicCry
 BaseType 
 Seismic Cry
 Class 
 Skill Gems 
 TargetTypes
 Any
 Type
 Warcry, Area, Hit, ConsumesCharges, SkillConsumesEnduranceChargesOnUse, Cooldown, Physical, EmpowersOtherSkill, UsableWhileMoving, Nova
 ItemType
 Metadata/Items/Gems/SkillGemSeismicCry
 ActiveSkillsCode
 seismic_cry
 Version history /4 
 Version Changes 
 1.0.0 - Fixed a bug where Seismic Cry could use its cooldown twice for one skill use in specific circumstances.
 0.5.1 * Seismic Cry, Forge Hammer, and Shield Wall now display the Quality benefits they provide.
 0.3.0 - Seismic Cry: Cooldown is no longer reset if it doesn't empower attacks. Now Heavy Stuns Enemies that are Primed for Stun, and Empowers Attacks if it Heavy Stuns a target as well as if it Hits a Heavily Stunned target. Now Empowers one Slam per 10 monster power in radius (previously one, plus one per Endurance Charge consumed). No longer has 200% increased knockback distance, 400% more Stun buildup, or Hits ignore Enemy Monster Physical Damage Reduction. Now allows you to expend an endurance charge to bypass the cooldown, rather than consuming endurance charges to empower additional attacks. Quality now provides Empowered Attack Aftershocks deal 0-10% more Damage (previously 0-40% increased Warcry speed).
 0.2.0 - Seismic Cry no longer has increased Warcry Speed.
 - Fixed a bug where Seismic Cry, and other delayed cooldown skills, could consume two Cooldown charges when supported by Second Wind.
 Supported By /199 
 Fire Attunement Tier: 1
 Supports any Skill that Hits , causing it to Gain Fire damage but deal less Cold and Lightning damage.
 Seismic Cry 
 Efficiency I Tier: 1
 Supports any Skill with a cost, making it cost less to use. Cannot Support Skills which reserve Spirit .
 Seismic Cry 
 Efficiency II Tier: 4 (Item Level 45)
 Supports any Skill with a cost, making it cost less to use. Cannot Support Skills which reserve Spirit .
 Seismic Cry 
 Knockback Tier: 3 (Item Level 33)
 Supports any Skill that Hits , causing it to Knock Back targets.
 Seismic Cry 
 Fire Penetration II Supports any Skill that Hits , making those Hits ignore the target's Fire resistance.
 Seismic Cry 
 Bleed I Supports any Skill that Hits , giving it a chance to inflict Bleeding .
 Seismic Cry 
 Bleed II Supports any Skill that Hits , giving it a chance to inflict Bleeding .
 Seismic Cry 
 Bleed III Supports any Skill that Hits , causing it to inflict Bleeding .
 Seismic Cry 
 Bleed IV Supports any Skill that Hits , causing it to deal more Melee Physical damage to Bleeding targets, but be unable to inflict Bleeding itself. Supported Skills also inflict Incision on Hit .
 Seismic Cry 
 Brutality I Tier: 1
 Supports any Skill that deals damage, boosting its Physical damage at the expense of all other Damage Types .
 Seismic Cry 
 Brutality II Tier: 2 (Item Level 16)
 Supports any Skill that deals damage, boosting its Physical damage at the expense of all other Damage Types .
 Seismic Cry 
 Pure Brutality Tier: 5 (Item Level 55)
 Supports any Skill that deals damage, boosting its Physical damage at the expense of all other Damage Types .
 Seismic Cry 
 Lifetap Tier: 2 (Item Level 16)
 Supports any Skill, turning its Mana cost into a Life cost. Cannot Support Skills which reserve Spirit .
 Seismic Cry 
 Atalui's Bloodletting Supports any Skill, turning a portion of its Mana cost into a Life cost. Supported Skills also Gain a portion of their Life cost as extra Physical damage. Cannot Support Skills which reserve Spirit .
 Seismic Cry 
 Execute I Tier: 1
 Supports any Skill that Hits , causing it to deal more damage against targets on Low Life .
 Seismic Cry 
 Execute II Tier: 4 (Item Level 45)
 Supports any Skill that Hits , causing it to deal more damage against targets on Low Life .
 Seismic Cry 
 Execute III Tier: 5 (Item Level 55)
 Supports any Skill that Hits , causing it to deal more damage against targets on Low Life , as well as dealing more damage while you are on Low Life .
 Seismic Cry 
 Ignite I Tier: 1
 Supports any Skill that Hits , making it more likely to Ignite and causing inflicted Ignites to deal their damage more quickly.
 Seismic Cry 
 Ignite II Tier: 3 (Item Level 33)
 Supports any Skill that Hits , making it more likely to Ignite and causing inflicted Ignites to deal their damage more quickly.
 Seismic Cry 
 Ignite III Tier: 5 (Item Level 55)
 Supports any Skill that Hits , making it more likely to Ignite and causing inflicted Ignites to deal their damage more quickly.
 Seismic Cry 
 Searing Flame I Tier: 2 (Item Level 16)
 Supports any Skill that Hits , causing inflicted Ignites to deal more damage but its Hits to deal less damage.
 Seismic Cry 
 Searing Flame II Tier: 3 (Item Level 33)
 Supports any Skill that Hits , causing inflicted Ignites to deal more damage but its Hits to deal less damage.
 Seismic Cry 
 Searing Flame III Tier: 4 (Item Level 45)
 Supports any Skill that Hits , causing inflicted Ignites to deal more damage but its Hits to deal less damage.
 Seismic Cry 
 Eternal Flame I Tier: 1
 Supports any Skill that Hits , causing its Ignites to last longer.
 Seismic Cry 
 Eternal Flame II Tier: 3 (Item Level 33)
 Supports any Skill that Hits , causing its Ignites to last longer.
 Seismic Cry 
 Inferno Tier: 4 (Item Level 45)
 Supports any Skill that Hits , causing it to refresh Ignites on Critical Hit .
 Seismic Cry 
 Exploit Weakness Tier: 2 (Item Level 16)
 Supports any Skill that Hits , causing it to deal more damage against targets with Broken Armour but preventing it from Breaking Armour itself. Cannot Support Skills that Consume Broken Armour .
 Seismic Cry 
 Enraged Warcry I Tier: 4 (Item Level 45)
 Supports Warcries , causing them to spend Rage to bypass their Cooldown.
 Seismic Cry 
 Enraged Warcry II Tier: 5 (Item Level 55)
 Supports Warcries , causing them to spend Rage to bypass their Cooldown.
 Seismic Cry 
 Stun I Tier: 2 (Item Level 16)
 Supports any Skill that Hits , causing it to build up Stun more quickly.
 Seismic Cry 
 Stun II Tier: 4 (Item Level 45)
 Supports any Skill that Hits , causing it to build up Stun more quickly.
 Seismic Cry 
 Relentless Stun Tier: 5 (Item Level 55)
 Supports any Skill that Hits , causing it to build up Stun significantly more quickly, at the cost of damage.
 Seismic Cry 
 Break Endurance Tier: 2 (Item Level 16)
 Supports Skills that Hit , causing the Skill to have a chance based on the target's Power to grant an Endurance Charge when Fully Breaking target Armour .
 Seismic Cry 
 Raging Cry Tier: 2 (Item Level 16)
 Supports Warcry Skills, causing them to grant you Rage on use depending on counted monster Power .
 Seismic Cry 
 Armour Demolisher I Tier: 1
 Supports any Skill that Hits , causing Armour Break it inflicts to be stronger.
 Seismic Cry 
 Armour Demolisher II Tier: 3 (Item Level 33)
 Supports any Skill that Hits , causing Armour Break it inflicts to be stronger.
 Seismic Cry 
 Rageforged I Tier: 4 (Item Level 45)
 Supports any damaging Skill that you use or Trigger yourself, causing it to spend Rage to deal more damage. If you don't have enough Rage to spend, the damage bonus will not apply.
 Seismic Cry 
 Rageforged II Tier: 5 (Item Level 55)
 Supports any damaging Skill that you use or Trigger yourself, causing it to spend Rage to deal more damage, with a chance to skip spending Rage while still benefitting as though it had. If you don't have enough Rage to spend, the damage bonus will not apply.
 Seismic Cry 
 Armour Explosion Tier: 1
 Supports Attacks and Warcries that Hit , causing them to Trigger a Fiery Explosion when they Fully Break an enemy's Armour .
 Seismic Cry 
 Armour Implosion Tier: 3 (Item Level 33)
 Supports Attacks and Warcries that Hit , causing them to Trigger an Implosion when they Hit an enemy with Fully Broken Armour but preventing it from Breaking Armour itself. Cannot Support Skills that Consume Broken Armour .
 Seismic Cry 
 Fire Exposure Tier: 4 (Item Level 45)
 Supports any Skill that Hits , causing it to inflict Exposure when it inflicts Ignite 
 Seismic Cry 
 Deep Cuts I Tier: 3 (Item Level 33)
 Supports any Skill that Hits , causing it to deal less damage but inflict more potent Bleeding .
 Seismic Cry 
 Deep Cuts II Tier: 5 (Item Level 55)
 Supports any Skill that Hits , causing it to deal less damage but inflict more potent Bleeding .
 Seismic Cry 
 Corrupting Cry I Tier: 3 (Item Level 33)
 Supports Warcries , Triggering Corrupted Cry to inflict Corrupted Blood on targets in their area of effect.
 Seismic Cry 
 Corrupting Cry II Tier: 5 (Item Level 55)
 Supports Warcries , Triggering Corrupted Cry to inflict Corrupted Blood on targets in their area of effect.
 Seismic Cry 
 Paquate's Pact Supports Warcries , Triggering Twisted Pact to inflict Corrupted Blood on targets in their area of effect, at the cost of your Life.
 Seismic Cry 
 Compound Fracture Tier: 3 (Item Level 33)
 Supports Skills that Hit . Supported Skills Aggravate Bleeding on Hitting Heavily Stunned targets.
 Seismic Cry 
 Armour Break II Supports Skills that Hit , causing those Hits to Break Armour based on a portion of Physical damage dealt. On Fully Breaking Armour with Supported Skills, you have a chance to gain an Endurance Charge .
 Seismic Cry 
 Armour Break III Supports Skills that Hit , causing those Hits to Break Armour based on a portion of Physical damage dealt. On Fully Breaking Armour with Supported Skills, you have a chance to gain an Endurance Charge .
 Seismic Cry 
 Heft Tier: 5 (Item Level 55)
 Supports Skills which deal damage, increasing the maximum Physical damage of their Hits .
 Seismic Cry 
 Battershout Tier: 1
 Supports Warcry Skills. Supported Skills Consume Fully Broken Armour to trigger Physical damage explosions on targets within their range but cannot themselves Break Armour . 
 Seismic Cry 
 Rusted Spikes Supports Skills which deal damage with Hits . When Supported Skills Pin a target, they also Aggravate Bleeding on that target.
 Seismic Cry 
 Concoct I Tier: 2 (Item Level 16)
 Supports Skills you use yourself which Hit . Supported Skills consume a percentage of your maximum Life Flask charges, inflicting more powerful Bleeding based on Life Flask charges consumed.
 Seismic Cry 
 Concoct II Tier: 4 (Item Level 45)
 Supports Skills you use yourself which Hit . Supported Skills consume a percentage of your maximum Life Flask charges, inflicting more powerful Bleeding based on Life Flask charges consumed.
 Seismic Cry 
 Dauntless Supports any Skill that Hits . Supported Skills cannot be used unless you have been stationary for a certain duration, but deal increasingly more damage the longer you are stationary. Cannot Support Skills which have a Cooldown or an existing Usage Condition .
 Seismic Cry 
 Tireless Tier: 1
 Supports Skills that can Empower a specific number of other Skills. Attacks Empowered by Supported Skills have a chance not to lower the Empowerment count of Supported Skills when they are used.
 Seismic Cry 
 Enduring Impact I Tier: 1
 Supports any Skill that Hits , giving it a chance to grant an Endurance Charge when causing a Heavy Stun . 
 Seismic Cry 
 Enduring Impact II Tier: 4 (Item Level 45)
 Supports any Skill that Hits , giving it a chance to grant an Endurance Charge when causing a Heavy Stun . 
 Seismic Cry 
 Xoph's Pyre Supports Skills that Hit , granting extra Chaos damage and causing Chaos damage to Contribute to Ignite .
 Seismic Cry 
 Uul-Netol's Embrace Supports Skills that Hit , granting extra Chaos damage and causing Chaos damage to Break Armour .
 Seismic Cry 
 Uhtred's Exodus Supports Skills which have levels, granting them many additional levels as long as no other Support Gems are Supporting the Skill.
 Seismic Cry 
 Uhtred's Omen Supports Skills which have levels, granting them many additional levels as long as exactly one other Support Gem is Supporting the Skill.
 Seismic Cry 
 Uhtred's Augury Supports Skills which have levels, granting them many additional levels as long as exactly two other Support Gems are Supporting the Skill.
 Seismic Cry 
 Amanamu's Tithe Supports any Skill that Hits , granting an Abyssal Monster Modifier when it Culls a target.
 Seismic Cry 
 Exposing Cry Tier: 4 (Item Level 45)
 Supports Warcries , causing them to apply Exposure on Hit .
 Seismic Cry 
 Zerphi's Infamy Supports Attacks and Warcries you use yourself. Supported Skills gain a Glory requirement, and build Glory when you spend Life on Skills. Supported Skills deal more damage and have significantly
 increased area of effect.
 Seismic Cry 
 Echoing Cry Tier: 4 (Item Level 45)
 Supports Warcries . Supported Skills Echo twice, and their area grows larger each time, but are less effective and require you to have travelled a certain distance before use.
 Seismic Cry 
 Overpowering Fury Tier: 3 (Item Level 33)
 Supports damaging Skills and Warcries you use or Trigger yourself. Heavily Stunning a target with Supported Skills infuses your damage with Physical damage for a short time.
 Seismic Cry 
 Breaking Pin Tier: 1
 Supports any Skill that Hits , causing targets Pinned by Supported Skills to also have their Armour Broken when Hit .
 Seismic Cry 
 Infernal Empowerment Tier: 1
 Supports Skills that can Empower Skills other than themselves. Melee Attacks Empowered by Supported Skills will cause targets to Combust when Killed .
 Seismic Cry 
 Lightning Attunement Tier: 1
 Supports any Skill that Hits , causing it to Gain Lightning damage but deal less Cold and Fire damage.
 Seismic Cry 
 Surprise Attack Tier: 2 (Item Level 16)
 Supports any Skill that Hits , causing it to Blind on Hit against targets on full life.
 Seismic Cry 
 Blinding Potency Tier: 5 (Item Level 55)
 Supports any Skill that Hits , causing Blind it inflicts to have increased effect.
 Seismic Cry 
 Shock Tier: 1
 Supports any Skill that Hits , making it more likely to Shock .
 Seismic Cry 
 Poison I Supports any Skill that Hits , giving it a chance to Poison targets.
 Seismic Cry 
 Poison II Supports any Skill that Hits , giving it a chance to Poison targets.
 Seismic Cry 
 Poison III Supports any Skill that Hits , giving it a chance to Poison targets and causing it to inflict more powerful Poisons against Bleeding targets.
 Seismic Cry 
 Lasting Shock Tier: 2 (Item Level 16)
 Supports any Skill that Hits or inflicts Shock , causing its Shocks to be inflicted less often but last longer.
 Seismic Cry 
 Momentum Tier: 2 (Item Level 16)
 Supports any damaging Skill that you use yourself, causing it to deal more damage if you move a sufficient distance while using the Skill. Teleportation does not count towards the distance travelled.
 Seismic Cry 
 Second Wind I Tier: 2 (Item Level 16)
 Supports non-instant Skills you use yourself which have a Cooldown, giving them extra uses of that Cooldown.
 Seismic Cry 
 Second Wind II Tier: 4 (Item Level 45)
 Supports non-instant Skills you use yourself which have a Cooldown, giving them extra uses of that Cooldown.
 Seismic Cry 
 Second Wind III Tier: 5 (Item Level 55)
 Supports non-instant Skills you use yourself which have a Cooldown, giving them extra uses of that Cooldown and causing them to recover your Life when a Skill is used and goes on Cooldown. 
 Seismic Cry 
 Overamplification Tier: 4 (Item Level 45)
 Supports any Skill that Hits , making its Shocks more effective but reflecting them back to you as well.
 Seismic Cry 
 Neural Overload Tier: 3 (Item Level 33)
 Supports any Skill that Hits . Nearby targets are marked when they are Primed for Electrocution , and hitting a marked target with a Supported Skill will Electrocute them.
 Seismic Cry 
 Corrosion Tier: 1
 Supports any Skill that Hits , causing Poison it applies to also Break target Armour . Cannot Support Skills that Consume Fully Broken Armour .
 Seismic Cry 
 Bursting Plague Tier: 2 (Item Level 16)
 Supports any Skill that Hits , causing enemies it Poisons to gain Plague over time and explode in a Plague Burst on death. Cannot Support Skills used by Minions .
 Seismic Cry 
 Electrocute Tier: 2 (Item Level 16)
 Supports any Skill that Hits , causing its Lightning damage to Electrocute targets.
 Seismic Cry 
 Eonyr's Thunder Supports any Skill that Hits , causing its Lightning damage to Electrocute targets but preventing it from inflicting Shock . Targets slain while Electrocuted by Supported Skills explode, dealing a percentage of their maximum Life as Lightning damage.
 Seismic Cry 
 Lockdown Supports any Skill that Hits , causing any Pin buildup it inflicts to be stronger the closer the target is to you.
 Seismic Cry 
 Mobility Tier: 3 (Item Level 33)
 Supports Skills that can be used while moving, allowing you to move faster while using them.
 Seismic Cry 
 Pin Tier: 1
 Supports any Skill that Hits , allowing its Physical damage to Pin targets but making it unable to Stun .
 Seismic Cry 
 Pin II Supports any Skill that Hits , allowing its Physical damage to Pin targets but making it unable to Stun , as well as granting Critical Hit Chance against Immobilised targets.
 Seismic Cry 
 Pin III Supports any Skill that Hits , allowing its Physical damage to Pin targets but making it unable to Stun . Pin buildup caused by Supported Skill is lessened, but Pin duration is significantly longer.
 Seismic Cry 
 Bounty Tier: 2 (Item Level 16)
 Supports any Skill that Hits , causing enemies it kills to grant Flask and Charm charges.
 Seismic Cry 
 Bounty II Supports any Skill that Hits , causing enemies it kills 
```
