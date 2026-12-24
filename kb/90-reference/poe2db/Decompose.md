# 分解 / Decompose

> 來源 https://poe2db.tw/tw/Decompose · 擷取 2026-12-24T04:03:38.045Z

**說明:** 消耗一具屍體以創造出一片可燃毒霧，對其中的敵人施加壞死劇毒。引爆技能會引爆毒霧，造成猛烈的火焰爆炸。

**Description:** Consume a Corpse to create a cloud of flammable gas that inflicts Necrotic Poison on enemies within it. Detonator Skills will explode the gas cloud, creating a fiery blast.

## 繁中內容

```text
SkillGemCorpseCloud "> 
 分解 
 法術 
 範圍效果 , 火焰 , 混沌 , 持續時間 
 等級: (1 — 20) 
 消耗: 0 魔力 
 施放時間: 0.80 秒 
 需求: 等級 (1 — 90) , (4 — 157) 智慧 
 消耗一具 屍體 以創造出一片可燃毒霧，對其中的敵人施加 壞死劇毒 。 引爆 技能會引爆毒霧，造成猛烈的火焰爆炸。
 毒霧 
 對目標施加視同對其造成等同於 10 % 屍體 最大生命的 混沌 傷害的[GasPoison|氣態劇毒]
 每秒獲得 +20 %更多範圍，至多 +80 %
 雲霧範圍為 1.6 公尺
 雲霧持續時間為 4 秒
 can perform skill while moving [1] 
 explosion delay ms [400] 
 is area damage [1] 
 movement speed +% final while performing action [-70] 
 movement speed acceleration +% per second while performing action [160] 
 movement speed while performing action locked duration % [50] 
 spread contagion base radius when using corpse [28] 
 來自品質的額外效果： 
 雲霧持續時間為 (0 — 1) 秒
 base secondary skill effect duration [0,1000] 
 爆炸 
 暴擊 率: 8.00% 
 造成 (9 — 398) 至 (14 — 598) 火焰 傷害
 active skill base area of effect radius [16] 
 base skill effect duration [4000] 
 can perform skill while moving [1] 
 explosion delay ms [400] 
 is area damage [1] 
 movement speed +% final while performing action [-70] 
 movement speed acceleration +% per second while performing action [160] 
 movement speed while performing action locked duration % [50] 
 quality display base skill effect duration is gem [1] 
 spread contagion base radius when using corpse [28] 
 可以在技能面板管理技能。
 Decompose
 Show hidden stats 
 Recommended Support Gems /5 
 階級 寶石 
 1 凋零之觸 , 延長持續時間 I , 腐蝕 
 2 爆裂瘟疫 , 懸賞 , 持續地面 I , 進逼地面 
 3 延長持續時間 II 
 4 致命毒藥 II 
 5 混沌專精 , 持續地面 II 
 來自 /1
 刺鼻法杖 
 Level Effect /40 
 等級 Requires 等級 智慧 造成 9 至 14 火焰 傷害 
 1 0 4 9, 14 
 2 3 9 13, 19 
 3 6 14 18, 27 
 4 10 21 24, 36 
 5 14 28 31, 46 
 6 18 35 39, 59 
 7 22 41 49, 73 
 8 26 48 60, 91 
 9 31 57 73, 110 
 10 36 65 89, 133 
 11 41 74 107, 161 
 12 46 82 125, 188 
 13 52 92 146, 219 
 14 58 103 170, 254 
 15 64 113 196, 295 
 16 66 116 227, 340 
 17 72 126 262, 392 
 18 78 137 301, 452 
 19 84 147 347, 520 
 20 90 157 398, 598 
 21 458, 687 
 22 526, 789 
 23 604, 906 
 24 694, 1040 
 25 797, 1195 
 26 916, 1373 
 27 1052, 1579 
 28 1210, 1816 
 29 1393, 2090 
 30 1604, 2407 
 31 1849, 2774 
 32 2133, 3200 
 33 2464, 3695 
 34 2848, 4271 
 35 3295, 4943 
 36 3817, 5725 
 37 4427, 6640 
 38 5140, 7710 
 39 5976, 8964 
 40 6957, 10435 
 關鍵字
 Chaos damage , 中毒 , 消耗 , 獲得相當 , 生命 , 引爆器 
 Id
 CorpseCloud
 BaseType 
 分解
 Class 
 技能寶石 
 TargetTypes
 屍體
 Type
 法術, Hit, 範圍, 圖騰技能, 範圍法術, 混沌, UsableWhileMoving, 持續時間, CreatesGroundEffect, Limit, TargetsDestructibleCorpses, 火焰, 可觸發, CreatesGasCloud
 ItemType
 Metadata/Items/Gems/SkillGemCorpseCloud
 ActiveSkillsCode
 corpse_cloud
 Version history /4 
 版本 Changes 
 1.0.0 - 原本擁有 0 魔力消耗的固有觸發技能與輔助，現在改為沒有消耗。先前這會使額外消耗的來源（魔力、生命消耗、盛怒）套用到這些觸發技能上。受此改動影響的技能與輔助如下：飛速生長、護甲爆破、猛擊吶喊、鮮血爆炸、骨片爆炸、荊棘猛擊、爆燃銘文、爆發沼地蟾蜍、蒺藜、催化解放、蓄電印記輔助、汙染戰吼、雷鳴湍流、雷殞、隕坑衝擊、寒冰蔓延、黑暗業報、致死決意、分解、磁化電極、元素解放、元素波動、夜殞之擁、強化電球、灼炎扇舞、火熱死寂、燃炎回收、火炎之柱、堅韌之吼、破碎仿身、颶風之力、冷酷復活、恐怖燃焰、血晶、冰雹、寒冰碎片、鋼鐵守護、活體閃電、魔力閃焰、隕石、熔火噴濺、病疫之難、疫源爆發、劇毒孢子、瀆神衰敗、驟羽爆發、神翼懲降、憎惡碎綻、飛掠之石、午夜飛掠、星裔猛襲、星墜、靜電震盪、召喚惡狼、塔赫亞的復仇、扭曲契約、瓦拉庫的衝鋒、火山迸發和熔火步伐。
 0.3.0c * 修正了triggered_living_lightning輔助在輔助「毒氣擲彈」、「毒氣箭矢」、和「分解」等技能產生的劇毒雲霧時未能正確運作。
 0.3.0 - 以下作為法杖與長杖固有技能的技能，從等級11開始造成的傷害大約提高12%：骨之爆破、混沌弩箭、分解、火彈、冰凍裂片、雷彈、力量抽取與日耀球。
 0.2.0 現在由傳奇鞋子屍骨之靴提供的「分解」技能會讓毒雲視為對敵人造成最多等於屍體最大生命的 10-19.5% 混沌傷害來套用中毒（先前為 30-39.5%）。
 現在「毒氣箭矢」、「毒氣擲彈」和「分解」具有 6 個劇毒雲霧上限。
 現在「毒氣箭矢」、「毒氣擲彈」和「分解」產生的毒霧，每秒獲得 +20% 半徑，最多 +80%（先前為 +50%，最多 +200%）。
 Supported By /208 
 火焰同調 階級: 1
 輔助任何會 擊中 的技能，使其 獲得 火焰 傷害，但造成更少 冰冷 和 閃電 傷害。
 分解 
 效率 I 階級: 1
 輔助任何擁有消耗的技能，使其使用所需的消耗減少。無法輔助保留 精魂 的技能。
 分解 
 效率 II 階級: 4 (物品等級 45)
 輔助任何技能，使其使用消耗減少。無法輔助保留 精魂 的技能。
 分解 
 擊退 階級: 3 (物品等級 33)
 輔助任何會 擊中 的技能，使其 擊退 目標。
 分解 
 火焰穿透 II 輔助任何會 擊中 敵人的技能，使 擊中 無視敵人的 火焰 抗性。
 分解 
 流血 I 輔助任何會 擊中 目標的技能，有一定機率造成 流血 。
 分解 
 流血 II 輔助任何會 擊中 目標的技能，有一定機率造成 流血 。
 分解 
 流血 III 輔助任何會 擊中 目標的技能，使其造成 流血 。
 分解 
 流血 IV 輔助任何會 擊中 的技能，使其對 流血 目標造成更多 近戰 物理 傷害，但自身無法造成 流血 。被輔助的技能也會在 擊中 時造成 切割 。
 分解 
 野性殘暴 I 階級: 1
 輔助任何造成傷害的技能，犧牲所有其他 傷害類型 提高其 物理 傷害。
 分解 
 野性殘暴 II 階級: 2 (物品等級 16)
 輔助任何造成傷害的技能，犧牲所有其他 傷害類型 提高其 物理 傷害。
 分解 
 純粹殘暴 階級: 5 (物品等級 55)
 輔助任何造成傷害的技能，犧牲所有其他 傷害類型 來提升其 物理 傷害。
 分解 
 活栓 階級: 2 (物品等級 16)
 輔助任何技能，使其的魔力消耗轉換為消耗生命。無法輔助保留 精魂 的技能。
 分解 
 阿特路伊的出血 輔助任何技能，使其一部分的魔力消耗轉換為消耗生命。被輔助的技能會 獲得 相當於部分生命消耗的額外 物理 傷害。無法輔助保留 精魂 的技能。
 分解 
 處刑 I 階級: 1
 輔助任何會 擊中 的技能，使其對 貧血 目標造成更多傷害。
 分解 
 處刑 II 階級: 4 (物品等級 45)
 輔助任何會 擊中 目標的技能，使其對 貧血 目標造成更多傷害。
 分解 
 處刑 III 階級: 5 (物品等級 55)
 輔助任何會 擊中 目標的技能，使其對 貧血 目標造成更多傷害，且當你在 貧血狀態 時，會造成更多傷害。
 分解 
 縮短持續時間 I 階級: 1
 輔助任何具持續時間的技能，縮短其持續時間。
 分解 
 縮短持續時間 II 階級: 3 (物品等級 33)
 輔助任何具持續時間的技能，縮短其持續時間。
 分解 
 延長持續時間 I 階級: 1
 輔助任何具持續時間的技能，延長其持續時間。
 分解 
 延長持續時間 II 階級: 3 (物品等級 33)
 輔助任何具持續時間的技能，延長其持續時間。
 分解 
 點燃 I 階級: 1
 輔助任何會 擊中 目標的技能，使其更容易施加 點燃 並使施加於其的 點燃 造成傷害的速度更加快速。
 分解 
 點燃 II 階級: 3 (物品等級 33)
 輔助任何會 擊中 目標的技能，使其更容易施加 點燃 並使施加於其的 點燃 造成傷害的速度更加快速。
 分解 
 點燃 III 階級: 5 (物品等級 55)
 輔助任何會 擊中 目標的技能，使其更容易 點燃 並使造成的 點燃 更快造成傷害。
 分解 
 燒灼烈焰 I 階級: 2 (物品等級 16)
 輔助任何會 擊中 目標的技能，使 點燃 造成更高的傷害，但降低 擊中 造成的傷害。
 分解 
 燒灼烈焰 II 階級: 3 (物品等級 33)
 輔助任何會 擊中 目標的技能，使 點燃 造成更高的傷害，但降低 擊中 造成的傷害。
 分解 
 燒灼烈焰 III 階級: 4 (物品等級 45)
 輔助任何會 擊中 目標的技能，使其造成更多的 點燃 傷害，但更少 擊中 傷害。
 分解 
 永恆烈焰 I 階級: 1
 輔助任何會 擊中 的技能，使其造成的 點燃 持續時間更長。
 分解 
 永恆烈焰 II 階級: 3 (物品等級 33)
 輔助任何會 擊中 目標的技能，使其受到的 點燃 持續時間延長。
 分解 
 煉獄 階級: 4 (物品等級 45)
 輔助任何會 擊中 目標的技能，使其造成 暴擊 時刷新 點燃 效果。
 分解 
 攻其之弱 階級: 2 (物品等級 16)
 輔助任何會 擊中 的技能，使其對 護甲 遭破壞的目標造成更多傷害，但其本身無法 破壞護甲 。無法輔助會 消耗 護甲破壞 的技能。
 分解 
 暈眩 I 階級: 2 (物品等級 16)
 輔助任何會 擊中 目標的技能，使其 暈眩 累積更快。
 分解 
 暈眩 II 階級: 4 (物品等級 45)
 輔助任何會 擊中 目標的技能，使其 暈眩 累積更快。
 分解 
 無情暈眩 階級: 5 (物品等級 55)
 輔助任何會 擊中 目標的技能，使其 暈眩 累積大幅加快但減少傷害。
 分解 
 打破忍耐 階級: 2 (物品等級 16)
 輔助任何會 擊中 的技能，使其會根據目標的 強度 在 完全破壞 目標的 護甲 時有機率獲得一顆 耐力球 。
 分解 
 護甲破壞者 I 階級: 1
 輔助任何技能，加強其 護甲破壞 效果。
 分解 
 護甲破壞者 II 階級: 3 (物品等級 33)
 輔助任何技能，加強其 護甲破壞 效果。
 分解 
 盛怒鍛造 I 階級: 4 (物品等級 45)
 輔助任何由自身使用或 觸發 的傷害技能，使其消耗 盛怒 來造成更多傷害。如果你的 盛怒 不足，則無法獲得傷害加成。
 分解 
 盛怒鍛造 II 階級: 5 (物品等級 55)
 輔助任何由自身使用或 觸發 的傷害技能，使其消耗 盛怒 來造成更多傷害。有一定機率在不消耗 盛怒 下，仍視為已消耗而獲得效益。如果你的 盛怒 不足以消耗，則無法獲得傷害加成。
 分解 
 火焰曝曬 階級: 4 (物品等級 45)
 輔助任何會 擊中 的技能，使其施加 點燃 時造成 曝曬 。
 分解 
 深度切割 I 階級: 3 (物品等級 33)
 輔助任何會 擊中 的技能，使其造成更少傷害，但造成更強力的 流血 。
 分解 
 深度切割 II 階級: 5 (物品等級 55)
 輔助任何會 擊中 目標的技能，使其造成更少傷害，但造成更強效的 流血 。
 分解 
 破裂累積 階級: 3 (物品等級 33)
 輔助會 擊中 的技能。被輔助的技能 擊中 沉重暈眩 的目標時，會 加劇 其身上的 流血 。
 分解 
 護甲破壞 II 輔助會 擊中 目標的技能，使 擊中 根據造成 物理傷害 的一部分造成 護甲破壞 。以被輔助的技能 完全破甲 時，你有機率會獲得一顆 耐力球 。
 分解 
 護甲破壞 III 輔助會 擊中 目標的技能，使 擊中 根據造成 物理傷害 的一部分造成 護甲破壞 。以被輔助的技能 完全破甲 時，你有機率獲得一顆 耐力球 。
 分解 
 分量 階級: 5 (物品等級 55)
 輔助造成傷害的技能，提高其 擊中 的最大 物理 傷害。
 分解 
 銹蝕尖刺 輔助 擊中 時會造成傷害的技能。當被輔助的技能 釘身 一名目標時，也會 加劇 該目標的 流血 。
 分解 
 調製 I 階級: 2 (物品等級 16)
 輔助由自身使用且會 擊中 的技能。被輔助的技能會消耗一定百分比的最大生命 藥劑 充能，並根據消耗的生命 藥劑 充能來造成更強力的 流血 效果。
 分解 
 調製 II 階級: 4 (物品等級 45)
 輔助由自身使用且會 擊中 的技能。被輔助的技能會消耗一定百分比的最大生命 藥劑 充能，並根據消耗的生命 藥劑 充能來造成更強力的 流血 效果。
 分解 
 持續地面 I 階級: 2 (物品等級 16)
 輔助會生成地面的技能，使生成的地面持續時間大幅延長。
 分解 
 持續地面 II 階級: 5 (物品等級 55)
 輔助會生成地面的技能，使生成的地面持續時間大幅延長，且只會在其持續時間結束後消失。
 分解 
 持續地面 III 輔助會生成地面的技能，使生成的地面持續時間大幅延長，同時降低受其影響目標的 冷卻時間恢復率 。被輔助的技能生成的地面只有在其持續時間結束後才會消失。
 分解 
 無畏 輔助任何會 擊中 的技能。未保持靜止不動一段時間，被輔助的技能便無法使用，但你保持靜止的時間越久，其傷害便會逐漸增加。無法輔助具有冷卻時間，或另一種使用 條件 的技能。
 分解 
 堅忍衝擊 I 階級: 1
 輔助任何會 擊中 的技能，使其有機會在造成 沉重暈眩 時獲得一個 耐力球 。 
 分解 
 堅忍衝擊 II 階級: 4 (物品等級 45)
 輔助任何會 擊中 的技能，使其有機會在造成 沉重暈眩 時獲得一個 耐力球 。 
 分解 
 索伏的燃焰 輔助會造成 傷害型擊中 的技能，賦予其額外 混沌 傷害，並使 混沌 傷害 貢獻 至 點燃 。
 分解 
 烏爾尼多的擁抱 輔助會造成 傷害型擊中 的技能，賦予其額外 混沌 傷害，並使 混沌 傷害可以 護甲破壞 。
 分解 
 烏特雷的出走 輔助擁有等級的技能，若被輔助的技能沒有搭配其他輔助寶石，則賦予其許多額外等級。
 分解 
 烏特雷的徵兆 輔助可升級的技能，若被輔助的技能恰好搭配一顆其他輔助寶石，則賦予其額外等級。無法輔助無等級的技能。
 分解 
 烏特雷的占卜術 輔助可升級的技能，若被輔助的技能恰好搭配兩顆其他輔助寶石，則賦予其額外等級。無法輔助無等級的技能。
 分解 
 阿姆那姆的稅賦 輔助任何會 擊中 目標的技能，使其的 撲殺 一名目標時賦予你一條深淵怪物詞綴。
 分解 
 壓倒性狂怒 階級: 3 (物品等級 33)
 輔助由你自身使用或 觸發 的傷害與 戰吼 技能。使用被輔助的技能對目標造成 沉重暈眩 時，你的傷害會在短時間內附帶 物理 傷害。
 分解 
 拿瑪乎之火 輔助由你自身使用的 火焰 法術 ，使其若允許，則會消耗一顆 耐力球 以受到 先祖強化 。
 分解 
 先祖煉獄 階級: 4 (物品等級 45)
 輔助你親自使用的 火焰 法術技能 ，每隔幾秒會受到 先祖強化 。
 分解 
 碎釘破身 階級: 1
 輔助任何會造成 擊中 的技能。當受到被輔助技能 釘身 的目標被 擊中 時，也會 破壞其護甲 。
 分解 
 閃電同調 階級: 1
 輔助任何會 擊中 的技能，使其 獲得 閃電 傷害，但造成更少 冰冷 和 火焰 傷害。
 分解 
 奇襲 階級: 2 (物品等級 16)
 輔助任何會 擊中 的技能，使其 擊中 時 致盲 滿血的目標。
 分解 
 致盲強度 階級: 5 (物品等級 55)
 輔助任何會 擊中 敵人的技能，增加其施加的 致盲 效果。
 分解 
 感電 階級: 1
 輔助任何會 擊中 目標的技能，使其更容易施加 感電 。
 分解 
 中毒 I 輔助任何會 擊中 的技能，有一定機率使目標 中毒 。
 分解 
 中毒 II 輔助任何會 擊中 的技能，有一定機率使目標 中毒 。
 分解 
 中毒 III 輔助任何會 擊中 的技能，有一定機率使目標 中毒 ，並對 流血 的目標造成更強力的 中毒 。
 分解 
 持續感電 階級: 2 (物品等級 16)
 輔助任何會 擊中 目標或造成 感電 的技能，使其 感電 的頻率較低，但持續時間更長。
 分解 
 氣勢 階級: 2 (物品等級 16)
 輔助任何由自身使用的傷害技能，若在使用技能時移動足夠的距離，則技能會造成更多傷害。傳送不會被計入移動的距離。
 分解 
 超載增幅 階級: 4 (物品等級 45)
 輔助任何會 擊中 目標的技能，提升其 感電 效果但也會反射給你。
 分解 
 神經超載 階級: 3 (物品等級 33)
 輔助任何會 擊中 的技能。當附近目標 可觸電 時會被標記，以被輔助的技能擊中被標記的目標會對其造成 觸電 。
 分解 
 腐蝕 階級: 1
 輔助任何會 擊中 的技能，造成 中毒 並且會 破壞 目標的 護甲 。無法輔助會 消耗 完全 護甲 破壞的技能。
 分解 
 爆裂瘟疫 階級: 2 (物品等級 16)
 輔助任何會 擊中 的技能，使其造成 中毒 的目標會隨時間經過累積疫源，並在死亡時引起疫源爆發。無法輔助由 召喚物 使用的技能。
 分解 
 過剩 I 階級: 1
 輔助那些同時只能擁有 有限 數量效果的技能，增加該 上限 ，但會縮短效果持續時間。僅適用於使用「 上限 」一詞的限制。
 分解 
 過剩 II 階級: 4 (物品等級 45)
 輔助那些同時只能擁有 有限 數量效果的技能，增加該 上限 ，但會縮短效果持續時間。僅適用於使用「 上限 」一詞的限制。
 分解 
 過剩 III 輔助同時只能擁有 有限 數量效果的技能，將 上限 增加至兩倍，但使用時會 詛咒 你自己。僅適用於使用「 上限 」一詞的限制。無法輔助 持續 技能。
 分解 
 電刑 階級: 2 (物品等級 16)
 輔助任何會 擊中 的技能，使被輔助技能造成的 閃電 傷害可以施加 觸電 。
 分解 
 伊歐涅的雷霆 輔助任何會 擊中 的技能，使被輔助技能造成的 閃電 傷害可以施加 觸電 ，但無法施加 感電 。於 觸電 時被擊殺的目標會爆炸，造成等同於一部分生命的 閃電 傷害。
 分解 
 封鎖 輔助任何會 擊中 的技能，當目標與你的距離越近，技能造成的 釘身 累積更高。
 分解 
 機動性 階級: 3 (物品等級 33)
 輔助移動時可使用的技能，讓你在使用時移動得更快。
 分解 
 釘身 階級: 1
 輔助任何會 擊中 目標的技能，使其 物理 傷害可以 釘身 ，但無法再 暈眩 目標。
 分解 
 釘身 II 輔助任何會 擊中 目標的技能，使其 物理 傷害可以 釘身 ，但無法再 暈眩 目標，同時賦予對於 受禁錮 目標的 暴擊率 。
 分解 
 釘身 III 輔助任何會 擊中 目標的技能，使其 物理 傷害可以 釘身 ，但無法再 暈眩 目標。被輔助的技能的 釘身 累積會減少，但 釘身 持續時間大幅延長。
 分解 
 懸賞 階級: 2 (物品等級 16)
 輔助任何會 擊中 目標的技能，使其擊殺的目標也會賦予 藥劑 和 護符 充能。
 分解 
 懸賞 II 輔助任何會 擊中 目標的技能，使得擊殺的目標也會賦予更多 藥劑 和 護符 充能。
 分解 
 魔力恩惠 輔助會 擊中 目標的技能，使其擊殺的目標賦予更多的魔力藥劑充能。
 分解 
 生命恩惠 輔助會 擊中 目標的技能，使其擊殺的目標賦予更多的生命藥劑充能。
 分解 
 生命吸取 階級: 1
 輔助任何會 擊中 的技能，在 撲殺 目標時恢復生命。
 分解 
 魂魄吸取 階級: 3 (物品等級 33)
 輔助任何會 擊中 的技能，在 撲殺 目標時恢復魔力。
 分解 
 亢奮 階級: 1
 輔助由自身使用或 觸發 的傷害性技能。使用被輔助的技能對目標造成 感電 或 觸電 時，會使你在短時間內以 閃電 灌注自身的傷害。
 分解 
 遞增之毒 階級: 1
 輔助任何會 擊中 的技能，使其能在目標身上施加額外一層[中毒]，但會縮短 中毒 的持續時間。
 分解 
 閃電曝曬 階級: 4 (物品等級 45)
 輔助任何會 擊中 的技能，使其施加 感電 時造成 曝曬 。
 分解 
 致命毒藥 I 階級: 2 (物品等級 16)
 輔助任何會 擊中 的技能，使其造成更少傷害，但造成更強力的 中毒 。
 分解 
 致命毒藥 II 階級: 4 (物品等級 45)
 輔助任何會 擊中 的技能，使其造成更少傷害，但造成更強效的 中毒 。
 分解 
 極速苦痛 I 階級: 1
 輔助任何造成傷害的技能，使其造成更多持續傷害，但縮短其持續時間。
 分解 
 極速苦痛 II 階級: 3 (物品等級 33)
 輔助任何造成傷害的技能，使其造成更多持續傷害，但縮短其持續時間。
 分解 
 迅疾苦痛 階級: 5 (物品等級 55)
 輔助任何造成傷害的技能，使效果持續時間少於一秒的技能造成更多非 異常狀態 的持續傷害。
 分解 
 緩速強度 階級: 1
 輔助任何技能，使得施加的 緩速 效果更強。
 分解 
 疾病 輔助會 擊中 的技能，使被輔助的技能造成 流血 的基礎機率改為套用至 中毒 的基礎機率，並使 中毒 的基礎機率改為套用至 流血 機率。
 分解 
 憐憫 輔助由自身使用或 觸發 、會造成 傷害性擊中 的技能。若你在施加被輔助的技能時有 異常狀態 ，輔助技能便會造成更強的對應 異常狀態 ，同時移除其對你造成的 異常狀態 。
 分解 
 偷襲 輔助會造成傷害性 擊中 的技能。被輔助的技能對被 致盲 的目標更容易造成 暴擊 ，並會對被 致盲 的目標造成更高的 暴擊 傷害，但本身無法造成 致盲 。
 分解 
 審慎 階級: 3 (物品等級 33)
 輔助可在移動期間使用的技能，使你在使用時移動較慢，但賦予更多傷害作為交換。
 分解 
 混合劑 輔助任何會 擊中 的技能。由這些 擊中 造成的 流血 對 中毒 目標具有更強的效果，且由被輔助的技能對 流血 目標造成的 中毒 具有更強的效果。
 分解 
 能量抑制 階級: 2 (物品等級 16)
 輔助由你自己使用或 觸發 的任何技能，若你擁有 能量球 ，則會使其造成更多傷害，但會防止其消耗 能量球 。無法輔助需要 能量球 才能使用的技能。
 分解 
 凍結怨恨 階級: 2 (物品等級 16)
 輔助會 擊中 的技能，使其在對 冰凍 目標造成 致命一擊 時 觸發 寒冰碎片 。無法輔助由 召喚物 或 圖騰 使用的技能。
 分解 
 托沃的寧靜 輔助會造成 傷害型擊中 的技能，賦予其額外 混沌 傷害，並使 混沌 傷害 貢獻 至 冰凍累積 。
 分解 
 萊基亞塔的流動 輔助會造成 傷害型擊中 的技能，使其 擊中 將目標 元素抗性 視為顛倒。
 分解 
 特卡蒂的憤怒 輔助會 擊中 的技能。你的 盛怒 越高，被輔助的技能施加的 中毒 造成傷害的速度越快。
 分解 
 艾爾卡莉之慾 輔助任何可以 擊中 目標的技能，目標身上越多 中毒 效果，使其造成的傷害逐漸提高。
 分解 
 放大增幅 階級: 2 (物品等級 16)
 輔助任何會 擊中 目標的技能，使其 感電 更加有效。
 分解 
 活靶 階級: 3 (物品等級 33)
 輔助任何會造成 擊中 的技能。被輔助技能 釘身 的目標在受到 釘身 期間增加承受的 物理 傷害。
 分解 
 毒蛇之霧 階級: 3 (物品等級 33)
 輔助會創造 毒霧 的技能，使氣雲中佈滿毒蛇，週期性地撕咬敵人並對其造成傷害與 緩速 。
 分解 
 毒性殘留 階級: 3 (物品等級 33)
 輔助能產生 毒 霧的技能，使其為你或你的 友方 所發射且穿過毒霧的 投射物 附上一層 中毒 塗層。帶有塗層的 投射物 在 擊中 時會造成 中毒 。
 分解 
 冰冷同調 階級: 1
 輔助任何會 擊中 的技能，使其 獲得 冰冷 傷害，但造成更少 火焰 和 閃電 傷害。
 分解 
 增幅光環 I 階級: 1
 輔助任何有範圍效果的技能，使其範圍擴大。
 分解 
 增幅光環 II 階級: 3 (物品等級 33)
 輔助任何有範圍效果的技能，使其範圍擴大。
 分解 
 超暴擊 階級: 3 (物品等級 33)
 輔助任何會 擊中 敵人的技能，使其 暴擊 造成更多傷害，但降低 暴擊 率。
 分解 
 歐辛的誓言 輔助任何會 擊中 敵人的技能，使其 魔力偷取 基於 元素 傷害而不是 物理 傷害。
 分解 
 混沌同調 階級: 3 (物品等級 33)
 輔助會 擊中 敵人的技能，使其 獲得 混沌 傷害，但消耗更多魔力。
 分解 
 疾速施法 I 階級: 1
 輔助 法術 ，使其施法速度加快。
 分解 
 疾速施法 II 階級: 4 (物品等級 45)
 輔助 法術 ，使其施放得更快。
 分解 
 變形疾速施法 階級: 5 (物品等級 55)
 輔助 法術 ，使你過去8秒每施展一個不同 法術 ，使其施放得更快。
 分解 
 集中範圍 階級: 1
 輔助任何有範圍效果的技能，使該範圍變得更小，但其造成的任何範圍傷害更高。
 分解 
 霜咬 I 階級: 1
 輔助由你自身使用或 觸發 的傷害性技能與 戰吼 。使用被輔助技能 冰凍 目標時，會獲得一個短暫以 冰冷 灌注你傷害的 增益 。
 分解 
 霜咬 II 階級: 3 (物品等級 33)
 輔助由你自身使用或 觸發 的傷害性技能與 戰吼 。使用被輔助技能 冰凍 目標時，會獲得一個短暫以 冰冷 灌注你傷害的 增益 。
 分解 
 冰凍 階級: 2 (物品等級 16)
 輔助任何會 擊中 的技能，使其能更有效地 冰凍 目標。
 分解 
 精準破壞 階級: 1
 輔助 擊中 目標的 法術 ，提升其傷害，但無法造成 暴擊 。
 分解 
 元素專注 階級: 3 (物品等級 33)
 輔助任何會 擊中 目標的技能，使其造成更高的 元素傷害 ，但無法造成 元素異常狀態 。
 分解 
 燐火 階級: 2 (物品等級 16)
 輔助任何會 擊中 目標的技能，在短暫延遲後將其造成的 點燃 擴散 至附近的目標。
 分解 
 秘能波動 階級: 1
 輔助你自己施放的 法術 ，追蹤你施放法術所消耗的魔力。消耗足夠的魔力時，會獲得魔力回復和施法速度爆發。
 分解 
 凋零之觸 階級: 1
 輔助任何會 擊中 的技能，使其有一定機率在 擊中 時為目標施加 凋零 。
 分解 
 擴展 階級: 5 (物品等級 55)
 輔助由你自身施放的 法術 ，使其隨時間獲得 封印 。施放時會破除 封印 ，增加效果範圍。無法輔助 引導 技能、具有冷卻時間的技能，或已會獲得 封印 的技能。
 分解 
 冰霜匯聚 階級: 2 (物品等級 16)
 輔助任何會 擊中 目標的技能，使其在 冰凍 目標周圍創造出數道 冰緩地面 。
 分解 
 電擊虹吸 輔助任何會 擊中 的技能，使其擊殺 感電 目標時恢復 能量護盾 。
 分解 
 感電傳導 I 階級: 2 (物品等級 16)
 輔助任何會 擊中 的技能，使你在 感電 一名目標時，有一定機率同時 感電 附近的目標。
 分解 
 感電傳導II 輔助任何會 擊中 的技能，使你在 感電 一名目標時，有一定機率同時 感電 附近的目標。總是 感電 濕透 的目標。
 分解 
 深度冰凍 階級: 1
 輔助任何會 擊中 目標的技能，使其造成的 冰凍 持續時間延長。
 分解 
 精確暴擊 輔助任何會 擊中 目標的技能，使其較常 暴擊 ，但造成更少的 暴擊 傷害。
 分解 
 霜火 階級: 3 (物品等級 33)
 輔助任何會 擊中 的技能，在 點燃 一名 冰凍 目標時 消耗 所有 冰凍 ，以強化該 點燃 的效果。無法輔助會 消耗 冰凍 或 點燃 的技能。
 分解 
 烈風暴 階級: 3 (物品等級 33)
 輔助任何會 擊中 目標的技能。受到被輔助的技能 感電 的目標，在承受 點燃 造成的 火焰 傷害時，會承受額外 閃電 傷害。
 分解 
 刺骨冰霜 I 階級: 3 (物品等級 33)
 輔助任何會 擊中 的技能，使其對 冰凍 的目標造成更多傷害，但消耗其 冰凍 狀態。無法輔助本身就已經會 消耗 冰凍 的技能。
 分解 
 刺骨冰霜 II 階級: 5 (物品等級 55)
 輔助任何會 擊中 的技能，使其對 冰凍 的目標造成更多傷害但消耗他們的 冰凍 狀態，並改為 冰緩 他們。無法輔助本身就已經會消耗 冰凍 的技能。
 分解 
 元素解放 階級: 3 (物品等級 33)
 輔助任何會 擊中 的 法術 ，使其擊中時 消耗 元素異常狀態 並觸發元素解放。無法輔助由 召喚物 使用、或是本身就已經會 消耗 元素異常狀態 的技能。
 分解 
 沙漏 階級: 1
 輔助任何由自身使用的傷害技能，使其造成的傷害大幅提升，但冷卻時間延長。無法輔助已具有冷卻時間的技能。
 分解 
 火熱死寂 階級: 2 (物品等級 16)
 輔助會造成 擊中 的任何技能，使其造成 點燃 的目標在死亡時有機率發生爆炸。
 分解 
 魔力閃焰 階級: 2 (物品等級 16)
 輔助任何會 擊中 目標的技能，使其 暴擊 觸發魔力閃焰。魔力閃焰會消耗你的魔力並造成 火焰 傷害。
 分解 
 弱點感知 階級: 1
 輔助任何會 擊中 的技能，使其會對滿血的目標施加 暴擊弱點 。
 分解 
 屍體保存 階級: 3 (物品等級 33)
 輔助消耗 屍體 的技能，使其有一定機率在生效時不摧毀 屍體 。
 分解 
 召喚物契約 I 階級: 1
 輔助由自身使用的傷害技能，使用時自你的 召喚物 汲取生命來強化技能傷害。只有在擁有生命值足夠、可以承受該汲取量的 召喚物 時才會生效。
 分解 
 召喚物契約 II 階級: 4 (物品等級 45)
 輔助由自身使用的傷害技能，使用時自你的 召喚物 汲取生命來強化技能傷害。只有在擁有生命值足夠、可以承受該汲取量的 召喚物 時才會生效。
 分解 
 冰冷曝曬 階級: 4 (物品等級 45)
 輔助任何會 擊中 的技能，使其施加 冰凍 時造成 曝曬 。
 分解 
 火焰專精 階級: 5 (物品等級 55)
 輔助 火焰 技能，使其獲得一等額外等級。不能輔助沒有等級的技能。
 分解 
 混沌專精 階級: 5 (物品等級 55)
 輔助 混沌 技能，使其獲得一等額外等級。不能輔助沒有等級的技能。
 分解 
 強力曝曬 階級: 2 (物品等級 16)
 輔助會對目標造成 曝曬 的技能，提高該施加 曝曬 的效果。
 分解 
 細思施法 階級: 2 (物品等級 16)
 輔助會 擊中 目標和由自身施放的 法術 技能，犧牲施法速度來提高傷害。
 分解 
 崛起風暴 階級: 2 (物品等級 16)
 輔助會造成傷害的技能，使其在過去8秒內根據使用的每一種不同 元素 類型的技能，提高被輔助的技能所造成的 元素傷害 。不能輔助 召喚物 技能。
 分解 
 提取 階級: 3 (物品等級 33)
 輔助會造成 傷害性擊中 的 法術 技能。使用被輔助的 法術 時會令你 犧牲 一部分生命，以獲得額外的 混沌 傷害。
 分解 
 廣闊區域 階級: 1
 輔助所有由自身使用的技能，使它的效果範圍大幅增加，但是冷卻時間延長。
 分解 
 切除 輔助所有由自身使用的技能，使造成 暴擊 的機率大幅增加，但是冷卻時間延長。
 分解 
 咒怨 輔助所有由自身使用的技能，使造成 異常狀態 的機率大幅增加，但是冷卻時間延長。
 分解 
 極盛 I 階級: 1
 輔助 法術 技能。你的魔力高於最大魔力的 90% 時使用，被輔助的技能會造成更多傷害。無法輔助由 召喚物 使用的技能。
 分解 
 極盛 II 階級: 3 (物品等級 33)
 輔助 法術 技能。 使用時若你的魔力高於最大魔力的 90%，被輔助的技能會造成更多傷害。無法輔助由 召喚物 使用的技能。
 分解 
 骨片 階級: 2 (物品等級 16)
 分解 
 精神錯亂 階級: 4 (物品等級 45)
 輔助由自身使用、可造成傷害的技能。被輔助的技能會獲得一個等同於其魔力消耗的 能量護盾 消耗，並且造成更多非 異常狀態 的持續傷害。
 分解 
 瀆神 階級: 1
 輔助由自身的技能。被輔助的技能在使用時會消耗一具 屍體 ，以造成更多 混沌 傷害。
 分解 
 全境瀆神 階級: 5 (物品等級 55)
 輔助由自身的技能。被輔助的技能在使用時會消耗一具 屍體 ，以造成更多 混沌 傷害。
 分解 
 冰淞 階級: 3 (物品等級 33)
 輔助由自身使用且會 擊中 目標的技能。當你摧毀 冰晶 時，被輔助的技能會 獲得 等同於其傷害一定百分比的 冰冷 傷害。
 分解 
 激怒 階級: 2 (物品等級 16)
 輔助 擊中 目標時可造成傷害的技能，使被輔助的技能的所有傷害 獲得 來源改為被視為 獲得 額外 冰冷 傷害。
 分解 
 仙饌蜜酒 I 階級: 2 (物品等級 16)
 輔助由自身使用且會 擊中 的技能。被輔助的技能會消耗一定百分比的最大魔力 藥劑 充能，且每消耗一點魔力 藥劑 充能，便會 獲得 一定傷害百分比的額外 閃電 傷害。
 分解 
 仙饌蜜酒 II 階級: 3 (物品等級 33)
 輔助由自身使用且會 擊中 的技能。被輔助的技能會消耗一定百分比的最大魔力 藥劑 充能，且每消耗一點魔力 藥劑 充能，便會 獲得 一定傷害百分比的額外 閃電 傷害。
 分解 
 易爆 輔助由自身使用、且會 擊中 的技能。被輔助的技能 暴擊 時會賦予 易爆 。
 分解 
 宣洩 已禁用，什麼都不會做。
 分解 
 靜電震盪 階級: 3 (物品等級 33)
 輔助會 擊中 的技能。以被輔助的技能 擊中 一名目標並使其 感電 或 觸電 時會 觸發 靜電震盪，使該目標成為 閃電 傷害的來源，向周朝目標持續發射脈衝。
 分解 
 進逼地面 階級: 2 (物品等級 16)
 輔助能創造地表的技能，讓那些地面隨時間經過而擴大，直至達到大小限制。
 分解 
 活體閃電 I 階級: 2 (物品等級 16)
 輔助會 擊中 的技能。當這些技能以 擊中 造成 閃電 傷害時，會 觸發 活體閃電以召喚數道活體閃電，並多次使用 對應 的活體電光技能。目標不會直接與這些閃電交戰，且可以穿過它們。無法輔助由 召喚物 使用的技能。
 分解 
 活體閃電 II 階級: 4 (物品等級 45)
 輔助會 擊中 的技能。當這些技能以 擊中 造成 閃電 傷害時，會 觸發 活體閃電以召喚數道活體閃電，並多次使用 對應 的活體電光技能。目標不會直接與這些閃電交戰，且可以穿過它們。無法輔助由 召喚物 使用的技能。
 分解 
 磁化電極 階級: 3 (物品等級 33)
 輔助會 擊中 的技能。當被輔助的技能 擊中 一名位於其他 被感電 或 觸電 目標周圍的目標時，會觸發電極裂隙，將周遭目標不斷吸入， 阻礙 他們並每隔一段時間造成 閃電 傷害。
 分解 
 艾許的光芒 輔助會造成 傷害型擊中 的技能，賦予其額外 混沌 傷害，並使 混沌 傷害 貢獻 至 感電 。
 分解 
 阿茲里的呼喚 [DNT-UNUSED] Supports Spells you use yourself which Hit targets. On Critical Hit with Supported Spells , Trigger Atziri's Storm at the location of the nearest target.
 分解 
 瓦拉什塔的祝福 輔助任何可以造成傷害的技能，使其根據過去幾秒內所使用的不同 號令 技能數量造成更多傷害。無法輔助由 召喚物 使用的技能。
 分解 
 仲裁者的燃灼 輔助 火焰 法術 技能。以被輔助的技能 點燃 時，有一定機率獲得 元素統治者 。
 分解 
 殺戮渴望 I 階級: 1
 輔助由你自身使用且會造成 擊中 的任何技能。使用被輔助的技能 撲殺 被 感電 或 觸電 的目標時，在短時間內賦予你 閃電 傷害。
 分解 
 殺戮渴望II 階級: 3 (物品等級 33)
 輔助由你自身使用且會造成 擊中 的任何技能。使用被輔助的技能 撲殺 被 感電 或 觸電 的目標時，在短時間內賦予你 閃電 傷害與提高 感電 機率。
 分解 
 雷鳴湍流 階級: 1
 輔助會 擊中 的技能。以被輔助的技能 感電 或 觸電 一名目標時會 觸發 雷鳴湍流，向周遭 濕透 的目標發射 連鎖 閃電 投射物 。
 分解 
 峽谷 階級: 2 (物品等級 16)
 輔助會消耗 屍體 的技能。以被輔助的技能消耗 屍體 時會回復 藥劑 充能。
 分解 
 易碎鎧甲 階級: 3 (物品等級 33)
 輔助任何會 擊中 的技能。以受輔助技能 冰凍 目標會使其承受的 物理 傷害造成 護甲破壞 。以被輔助技能 完全破壞護甲 同時也會增加其承受來自 擊中 的 冰冷 傷害。
 分解 
 實用魔法 階級: 3 (物品等級 33)
 輔助會 擊中 的技能。以被輔助的技能 沉重暈眩 目標時會在持續時間造成更多 法術 傷害。
 分解 
 實用魔法 II 輔助會 擊中 的技能。以被輔助的技能 沉重暈眩 目標時會在持續時間造成更多 法術 傷害。
 分解 
 燃焰暴擊 階級: 4 (物品等級 45)
 輔助自身使用且會 擊中 目標的技能。以被輔助的技能 暴擊 時會在一段時間內以 火焰 傷害強化你的所有 攻擊 。
 分解 
 震盪法術 階級: 4 (物品等級 45)
 輔助會 擊中 目標的 法術 。被輔助的技能以 物理 傷害 暴擊 目標時會施加 目眩 。
 分解 
 元素穿透 輔助任何會 擊中 的技能，使這些 擊中 穿透 目標的 元素 抗性。
 分解 
 釘身 階級: 2 (物品等級 16)
 輔助任何會 擊中 目標的技能，使其施加的 釘身 持續更久。
 分解 
 緩行 階級: 3 (物品等級 33)
 輔助由你自身使用的技能，使周遭目標在使用技能時被略為 緩速 。
 分解 
 觸電延長 階級: 3 (物品等級 33)
 輔助會造成 擊中 的任何技能，使其施加的 觸電 持續時間更長，並對目標施加 電斥 疊層，以提高其受到的 閃電傷害 。
 分解 
 瑟薇拉的怨恨 輔助任何會 擊中 的技能，使其 消耗 目標身上的 冰凍 狀態以施加 腐化之血 。無法輔助本身已會 消耗 冰凍 的技能。
 分解 
 禁忌祭者的再現 分解 
 十七號原型機 輔助任何由你自身使用、且會 擊中 目標的非 引導 技能，使其根據 盛怒 獲得 暴擊 機率，但會在你 暴擊 時消耗所有 盛怒 。
 分解 
 欺詐者的碎片 輔助你所施放的非立即 法術 。被輔助的 法術 會觸發破碎仿身，創造一個會在你擁有足夠數量時施放該 法術 的破碎複製體。
 分解 
 沃拉娜的圍攻 輔助 擊中 目標且具有範圍效果的技能，擴大其影響範圍，並使其對 孤立 目標造成更多 擊中 傷害。
 分解 
 莫里根的洞察 輔助任何會 擊中 的技能，使其造成更多傷害，並在消耗目標身上的 冰凍 時觸發自然交換。無法輔助會 消耗 冰凍 的技能。
 分解 
 符文提取 輔助任何會造成傷害的技能。以被輔助的技能擊殺目標時，有機率掉落一個 維里西姆灌注 痕跡 。
 分解 
 淨化烈焰 輔助任何會 擊中 目標的技能，使施加的 點燃 造成更多傷害，但技能會增加 符文保護 消耗。
 分解 
 索拉萊的憎恨 輔助任何由你自身施放且可造成 擊中 的法術。被輔助技能無法造成 點燃 ，且會在 擊中 時 消耗 點燃 以創造索拉萊烈陽，擴散被 消耗 的 點燃 並追隨敵人。無法輔助已經會 消耗 點燃 的技能，或由 召喚物 使用的技能。
 分解 
 SkillGemCorpsewadeCorpseCloud "> 
 分解 
 法術 
 觸發 , 範圍效果 , 火焰 , 混沌 , 持續時間 
 等級: (1 — 20) 
 施放時間: 0.80 秒 
 需求: 等級 (1 — 90) 
 消耗一具 屍體 以創造出一片可燃毒霧，對其中的敵人施加 壞死劇毒 。 引爆 技能會引爆毒霧，造成猛烈的火焰爆炸。
 毒霧 
 對目標施加視同對其造成等同於 10 % 屍體 最大生命的 混沌 傷害的[GasPoison|氣態劇毒]
 每秒獲得 +20 %更多範圍，至多 +80 %
 雲霧範圍為 1.6 公尺
 雲霧持續時間為 4 秒
 can perform skill while moving [1] 
 explosion delay ms [400] 
 ground caustic art variation [1] 
 is area damage [1] 
 movement speed +% final while performing action [-70] 
 movement speed acceleration +% per second while performing action [160] 
 movement speed while performing action locked duration % [50] 
 spread contagion base radius when using corpse [28] 
 trigger on X units travelled [12] 
 爆炸 
 造成 (9 — 398) 至 (14 — 598) 火焰 傷害
 active skill base area of effect radius [16] 
 base skill effect duration [4000] 
 can perform skill while moving [1] 
 explosion delay ms [400] 
 ground caustic art variation [1] 
 is area damage [1] 
 movement speed +% final while performing action [-70] 
 movement speed acceleration +% per second while performing action [160] 
 movement speed while performing action locked duration % [50] 
 quality display base skill effect duration is gem [1] 
 spread contagion base radius when using corpse [28] 
 trigger on X units travelled [12] 
 可以在技能面板管理技能。
 Decompose
 Show hidden stats 
 Recommended Support Gems /5 
 階級 寶石 
 1 凋零之觸 , 延長持續時間 I , 腐蝕 
 2 爆裂瘟疫 , 懸賞 , 持續地面 I , 進逼地面 
 3 延長持續時間 II , 毒蛇之霧 
 4 致命毒藥 II 
 5 混沌專精 , 持續地面 II 
 來自 /7
 屍骨之靴 · Boots_str 鮮血標記 · Boots_dex 鮮血標記 · Boots_int 鮮血標記 · Boots_str_dex 鮮血標記 · Boots_str_int 鮮血標記 · Boots_dex_int 鮮血標記 
 Level Effect /40 
 等級 Requires 等級 造成 9 至 14 火焰 傷害 
 1 0 9, 14 
 2 3 13, 19 
 3 6 18, 27 
 4 10 24, 36 
 5 14 31, 46 
 6 18 39, 59 
 7 22 49, 73 
 8 26 60, 91 
 9 31 73, 110 
 10 36 89, 133 
 11 41 107, 161 
 12 46 125, 188 
 13 52 146, 219 
 14 58 170, 254 
 15 64 196, 295 
 16 66 227, 340 
 17 72 262, 392 
 18 78 301, 452 
 19 84 347, 520 
 20 90 398, 598 
 21 458, 687 
 22 526, 789 
 23 604, 906 
 24 694, 1040 
 25 797, 1195 
 26 916, 1373 
 27 1052, 1579 
 28 1210, 1816 
 29 1393, 2090 
 30 1604, 2407 
 31 1849, 2774 
 32 2133, 3200 
 33 2464, 3695 
 34 2848, 4271 
 35 3295, 4943 
 36 3817, 5725 
 37 4427, 6640 
 38 5140, 7710 
 39 5976, 8964 
 40 6957, 10435 
 關鍵字
 Chaos damage , 中毒 , 消耗 , 獲得相當 , 生命 , 引爆器 
 Id
 Co
```

## English

```text
SkillGemCorpseCloud "> 
 Decompose 
 Spell 
 AoE , Fire , Chaos , Duration 
 Level: (1 — 20) 
 Cost: 0 Mana 
 Cast Time: 0.80 sec 
 Requires: Level (1 — 90) , (4 — 157) Int 
 Consume a Corpse to create a cloud of flammable gas that inflicts Necrotic Poison on enemies within it. Detonator Skills will explode the gas cloud, creating a fiery blast.
 Gas Cloud 
 Inflicts Necrotic Poison on targets within the cloud as though dealing Chaos damage equal to 10 % of Corpse's maximum Life
 Gains +20 % more Radius per second, up to a maximum of +80 %
 Cloud radius is 1.6 metres
 Cloud duration is 4 seconds
 can perform skill while moving [1] 
 explosion delay ms [400] 
 is area damage [1] 
 movement speed +% final while performing action [-70] 
 movement speed acceleration +% per second while performing action [160] 
 movement speed while performing action locked duration % [50] 
 spread contagion base radius when using corpse [28] 
 Additional Effects From Quality: 
 +(0 — 1) second to Cloud duration
 base secondary skill effect duration [0,1000] 
 Explosion 
 Critical Hit Chance: 8.00% 
 Deals (9 — 398) to (14 — 598) Fire Damage
 active skill base area of effect radius [16] 
 base skill effect duration [4000] 
 can perform skill while moving [1] 
 explosion delay ms [400] 
 is area damage [1] 
 movement speed +% final while performing action [-70] 
 movement speed acceleration +% per second while performing action [160] 
 movement speed while performing action locked duration % [50] 
 quality display base skill effect duration is gem [1] 
 spread contagion base radius when using corpse [28] 
 Skills can be managed in the Skills Panel.
 Show hidden stats 
 Recommended Support Gems /5 
 Tier Gems 
 1 Withering Touch , Prolonged Duration I , Corrosion 
 2 Bursting Plague , Bounty , Persistent Ground I , Encroaching Ground 
 3 Prolonged Duration II 
 4 Deadly Poison II 
 5 Chaos Mastery , Persistent Ground II 
 From /1
 Acrid Wand 
 Level Effect /40 
 Level Requires Level Int Deals 9 to 14 Fire Damage 
 1 0 4 9, 14 
 2 3 9 13, 19 
 3 6 14 18, 27 
 4 10 21 24, 36 
 5 14 28 31, 46 
 6 18 35 39, 59 
 7 22 41 49, 73 
 8 26 48 60, 91 
 9 31 57 73, 110 
 10 36 65 89, 133 
 11 41 74 107, 161 
 12 46 82 125, 188 
 13 52 92 146, 219 
 14 58 103 170, 254 
 15 64 113 196, 295 
 16 66 116 227, 340 
 17 72 126 262, 392 
 18 78 137 301, 452 
 19 84 147 347, 520 
 20 90 157 398, 598 
 21 458, 687 
 22 526, 789 
 23 604, 906 
 24 694, 1040 
 25 797, 1195 
 26 916, 1373 
 27 1052, 1579 
 28 1210, 1816 
 29 1393, 2090 
 30 1604, 2407 
 31 1849, 2774 
 32 2133, 3200 
 33 2464, 3695 
 34 2848, 4271 
 35 3295, 4943 
 36 3817, 5725 
 37 4427, 6640 
 38 5140, 7710 
 39 5976, 8964 
 40 6957, 10435 
 Acronym
 Chaos damage , Poison , Consume , Gain , Life , Detonator 
 Id
 CorpseCloud
 BaseType 
 Decompose
 Class 
 Skill Gems 
 TargetTypes
 Corpse
 Type
 Spell, Hit, Area, Totemable, AreaSpell, Chaos, UsableWhileMoving, Duration, CreatesGroundEffect, Limit, TargetsDestructibleCorpses, Fire, Triggerable, CreatesGasCloud
 ItemType
 Metadata/Items/Gems/SkillGemCorpseCloud
 ActiveSkillsCode
 corpse_cloud
 Version history /3 
 Version Changes 
 1.0.0 - Inherently Triggered Skills and Supports which had 0 Mana Cost now have no Cost. Previously this caused sources of added costs (Mana, Life cost, Rage) to apply to these Triggered Skills. The following Skills and Supports are affected by this change: Accelerated Growth, Armour Explosion, Battershout, Blood Explosion, Bone Shrapnel Explosion, Brambleslam, Burning Inscription, Bursting Fen Toads, Caltrops, Catalysing Discharge, Charged Mark Support, Corrupted Cry, Coursing Current, Crash Lightning, Crater, Creeping Chill, Dark Consequences, Deadly Resolve, Decompose, Electromagnetism, Elemental Discharge, Elemental Surge, Embrace The Fall, Empowered Sparks, Fan the Flames, Fiery Death, Fiery Reclamation, Flame Pillar, Fortifying Cry, Fragment Self, Gale Force, Grim Resurrection, Grisly Pyre, Haemocrystals, Hailstorm, Ice Fragments, Iron Ward, Living Lightning, Mana Flare, Meteor, Molten Shower, Plague Bearer, Plague Burst, Poison Spores, Profane Decay, Quill Burst, Righteous Descent, Shattering Spite, Skittering Stone, Soaring Midnight, Starborn Onslaught, Starfall, Static Shocks, Summon Wolf, Tawhoa's Vengeance, Twisted Pact, Valako's Charge, Volcanic Eruption, and Volcanic Steps.
 0.3.0 - The following skills found as inherent skills on Wands and Staves now deal approximately 12% more Damage from skill level 11 onwards: Bone Blast, Chaos Bolt, Decompose, Firebolt, Freezing Shards, Lightning Bolt, Power Siphon, and Solar Orb.
 0.2.0 - Decompose, the Skill granted by the Corpsewade Unique Boots, now causes the Poison Cloud to poison enemies as though dealing Chaos damage equal up to 10-19.5% of Corpse's Maximum Life at Gem levels 1-20 (previously 30-39.5%).
 - Gas Arrow, Gas Grenades and Decompose now have a limit of 6 Poison Clouds.
 - The Poison Cloud on Gas Arrow, Gas Grenade and Decompose now gain 20% more Radius per second, up to a maximum of 80% (all previously 50%, up to a maximum of 200%).
 Supported By /208 
 Fire Attunement Tier: 1
 Supports any Skill that Hits , causing it to Gain Fire damage but deal less Cold and Lightning damage.
 Decompose 
 Efficiency I Tier: 1
 Supports any Skill with a cost, making it cost less to use. Cannot Support Skills which reserve Spirit .
 Decompose 
 Efficiency II Tier: 4 (Item Level 45)
 Supports any Skill with a cost, making it cost less to use. Cannot Support Skills which reserve Spirit .
 Decompose 
 Knockback Tier: 3 (Item Level 33)
 Supports any Skill that Hits , causing it to Knock Back targets.
 Decompose 
 Fire Penetration II Supports any Skill that Hits , making those Hits ignore the target's Fire resistance.
 Decompose 
 Bleed I Supports any Skill that Hits , giving it a chance to inflict Bleeding .
 Decompose 
 Bleed II Supports any Skill that Hits , giving it a chance to inflict Bleeding .
 Decompose 
 Bleed III Supports any Skill that Hits , causing it to inflict Bleeding .
 Decompose 
 Bleed IV Supports any Skill that Hits , causing it to deal more Melee Physical damage to Bleeding targets, but be unable to inflict Bleeding itself. Supported Skills also inflict Incision on Hit .
 Decompose 
 Brutality I Tier: 1
 Supports any Skill that deals damage, boosting its Physical damage at the expense of all other Damage Types .
 Decompose 
 Brutality II Tier: 2 (Item Level 16)
 Supports any Skill that deals damage, boosting its Physical damage at the expense of all other Damage Types .
 Decompose 
 Pure Brutality Tier: 5 (Item Level 55)
 Supports any Skill that deals damage, boosting its Physical damage at the expense of all other Damage Types .
 Decompose 
 Lifetap Tier: 2 (Item Level 16)
 Supports any Skill, turning its Mana cost into a Life cost. Cannot Support Skills which reserve Spirit .
 Decompose 
 Atalui's Bloodletting Supports any Skill, turning a portion of its Mana cost into a Life cost. Supported Skills also Gain a portion of their Life cost as extra Physical damage. Cannot Support Skills which reserve Spirit .
 Decompose 
 Execute I Tier: 1
 Supports any Skill that Hits , causing it to deal more damage against targets on Low Life .
 Decompose 
 Execute II Tier: 4 (Item Level 45)
 Supports any Skill that Hits , causing it to deal more damage against targets on Low Life .
 Decompose 
 Execute III Tier: 5 (Item Level 55)
 Supports any Skill that Hits , causing it to deal more damage against targets on Low Life , as well as dealing more damage while you are on Low Life .
 Decompose 
 Compressed Duration I Tier: 1
 Supports any Skill with a duration, making that duration shorter.
 Decompose 
 Compressed Duration II Tier: 3 (Item Level 33)
 Supports any Skill with a duration, making that duration shorter.
 Decompose 
 Prolonged Duration I Tier: 1
 Supports any Skill with a duration, making that duration longer.
 Decompose 
 Prolonged Duration II Tier: 3 (Item Level 33)
 Supports any Skill with a duration, making that duration longer.
 Decompose 
 Ignite I Tier: 1
 Supports any Skill that Hits , making it more likely to Ignite and causing inflicted Ignites to deal their damage more quickly.
 Decompose 
 Ignite II Tier: 3 (Item Level 33)
 Supports any Skill that Hits , making it more likely to Ignite and causing inflicted Ignites to deal their damage more quickly.
 Decompose 
 Ignite III Tier: 5 (Item Level 55)
 Supports any Skill that Hits , making it more likely to Ignite and causing inflicted Ignites to deal their damage more quickly.
 Decompose 
 Searing Flame I Tier: 2 (Item Level 16)
 Supports any Skill that Hits , causing inflicted Ignites to deal more damage but its Hits to deal less damage.
 Decompose 
 Searing Flame II Tier: 3 (Item Level 33)
 Supports any Skill that Hits , causing inflicted Ignites to deal more damage but its Hits to deal less damage.
 Decompose 
 Searing Flame III Tier: 4 (Item Level 45)
 Supports any Skill that Hits , causing inflicted Ignites to deal more damage but its Hits to deal less damage.
 Decompose 
 Eternal Flame I Tier: 1
 Supports any Skill that Hits , causing its Ignites to last longer.
 Decompose 
 Eternal Flame II Tier: 3 (Item Level 33)
 Supports any Skill that Hits , causing its Ignites to last longer.
 Decompose 
 Inferno Tier: 4 (Item Level 45)
 Supports any Skill that Hits , causing it to refresh Ignites on Critical Hit .
 Decompose 
 Exploit Weakness Tier: 2 (Item Level 16)
 Supports any Skill that Hits , causing it to deal more damage against targets with Broken Armour but preventing it from Breaking Armour itself. Cannot Support Skills that Consume Broken Armour .
 Decompose 
 Stun I Tier: 2 (Item Level 16)
 Supports any Skill that Hits , causing it to build up Stun more quickly.
 Decompose 
 Stun II Tier: 4 (Item Level 45)
 Supports any Skill that Hits , causing it to build up Stun more quickly.
 Decompose 
 Relentless Stun Tier: 5 (Item Level 55)
 Supports any Skill that Hits , causing it to build up Stun significantly more quickly, at the cost of damage.
 Decompose 
 Break Endurance Tier: 2 (Item Level 16)
 Supports Skills that Hit , causing the Skill to have a chance based on the target's Power to grant an Endurance Charge when Fully Breaking target Armour .
 Decompose 
 Armour Demolisher I Tier: 1
 Supports any Skill that Hits , causing Armour Break it inflicts to be stronger.
 Decompose 
 Armour Demolisher II Tier: 3 (Item Level 33)
 Supports any Skill that Hits , causing Armour Break it inflicts to be stronger.
 Decompose 
 Rageforged I Tier: 4 (Item Level 45)
 Supports any damaging Skill that you use or Trigger yourself, causing it to spend Rage to deal more damage. If you don't have enough Rage to spend, the damage bonus will not apply.
 Decompose 
 Rageforged II Tier: 5 (Item Level 55)
 Supports any damaging Skill that you use or Trigger yourself, causing it to spend Rage to deal more damage, with a chance to skip spending Rage while still benefitting as though it had. If you don't have enough Rage to spend, the damage bonus will not apply.
 Decompose 
 Fire Exposure Tier: 4 (Item Level 45)
 Supports any Skill that Hits , causing it to inflict Exposure when it inflicts Ignite 
 Decompose 
 Deep Cuts I Tier: 3 (Item Level 33)
 Supports any Skill that Hits , causing it to deal less damage but inflict more potent Bleeding .
 Decompose 
 Deep Cuts II Tier: 5 (Item Level 55)
 Supports any Skill that Hits , causing it to deal less damage but inflict more potent Bleeding .
 Decompose 
 Compound Fracture Tier: 3 (Item Level 33)
 Supports Skills that Hit . Supported Skills Aggravate Bleeding on Hitting Heavily Stunned targets.
 Decompose 
 Armour Break II Supports Skills that Hit , causing those Hits to Break Armour based on a portion of Physical damage dealt. On Fully Breaking Armour with Supported Skills, you have a chance to gain an Endurance Charge .
 Decompose 
 Armour Break III Supports Skills that Hit , causing those Hits to Break Armour based on a portion of Physical damage dealt. On Fully Breaking Armour with Supported Skills, you have a chance to gain an Endurance Charge .
 Decompose 
 Heft Tier: 5 (Item Level 55)
 Supports Skills which deal damage, increasing the maximum Physical damage of their Hits .
 Decompose 
 Rusted Spikes Supports Skills which deal damage with Hits . When Supported Skills Pin a target, they also Aggravate Bleeding on that target.
 Decompose 
 Concoct I Tier: 2 (Item Level 16)
 Supports Skills you use yourself which Hit . Supported Skills consume a percentage of your maximum Life Flask charges, inflicting more powerful Bleeding based on Life Flask charges consumed.
 Decompose 
 Concoct II Tier: 4 (Item Level 45)
 Supports Skills you use yourself which Hit . Supported Skills consume a percentage of your maximum Life Flask charges, inflicting more powerful Bleeding based on Life Flask charges consumed.
 Decompose 
 Persistent Ground I Tier: 2 (Item Level 16)
 Supports Skills which create Ground Surfaces, causing created Surfaces to last much longer.
 Decompose 
 Persistent Ground II Tier: 5 (Item Level 55)
 Supports Skills which create Ground Surfaces, causing created Surfaces to last much longer and only end when their duration expires.
 Decompose 
 Persistent Ground III Supports Skills which create Ground Surfaces, causing created Surfaces to last much longer and lowering the Cooldown Recovery Speed of enemies standing on them. Ground Surfaces from Supported Skills only end when their duration expires.
 Decompose 
 Dauntless Supports any Skill that Hits . Supported Skills cannot be used unless you have been stationary for a certain duration, but deal increasingly more damage the longer you are stationary. Cannot Support Skills which have a Cooldown or an existing Usage Condition .
 Decompose 
 Enduring Impact I Tier: 1
 Supports any Skill that Hits , giving it a chance to grant an Endurance Charge when causing a Heavy Stun . 
 Decompose 
 Enduring Impact II Tier: 4 (Item Level 45)
 Supports any Skill that Hits , giving it a chance to grant an Endurance Charge when causing a Heavy Stun . 
 Decompose 
 Xoph's Pyre Supports Skills that Hit , granting extra Chaos damage and causing Chaos damage to Contribute to Ignite .
 Decompose 
 Uul-Netol's Embrace Supports Skills that Hit , granting extra Chaos damage and causing Chaos damage to Break Armour .
 Decompose 
 Uhtred's Exodus Supports Skills which have levels, granting them many additional levels as long as no other Support Gems are Supporting the Skill.
 Decompose 
 Uhtred's Omen Supports Skills which have levels, granting them many additional levels as long as exactly one other Support Gem is Supporting the Skill.
 Decompose 
 Uhtred's Augury Supports Skills which have levels, granting them many additional levels as long as exactly two other Support Gems are Supporting the Skill.
 Decompose 
 Amanamu's Tithe Supports any Skill that Hits , granting an Abyssal Monster Modifier when it Culls a target.
 Decompose 
 Overpowering Fury Tier: 3 (Item Level 33)
 Supports damaging Skills and Warcries you use or Trigger yourself. Heavily Stunning a target with Supported Skills infuses your damage with Physical damage for a short time.
 Decompose 
 Ngamahu's Fire Supports Fire Spells you cast yourself, causing them to consume an Endurance Charge if possible to provide a powerful Ancestral Boost .
 Decompose 
 Ancestral Inferno Tier: 4 (Item Level 45)
 Supports Fire Spells you cast yourself, providing a powerful Ancestral Boost every few seconds.
 Decompose 
 Breaking Pin Tier: 1
 Supports any Skill that Hits , causing targets Pinned by Supported Skills to also have their Armour Broken when Hit .
 Decompose 
 Lightning Attunement Tier: 1
 Supports any Skill that Hits , causing it to Gain Lightning damage but deal less Cold and Fire damage.
 Decompose 
 Surprise Attack Tier: 2 (Item Level 16)
 Supports any Skill that Hits , causing it to Blind on Hit against targets on full life.
 Decompose 
 Blinding Potency Tier: 5 (Item Level 55)
 Supports any Skill that Hits , causing Blind it inflicts to have increased effect.
 Decompose 
 Shock Tier: 1
 Supports any Skill that Hits , making it more likely to Shock .
 Decompose 
 Poison I Supports any Skill that Hits , giving it a chance to Poison targets.
 Decompose 
 Poison II Supports any Skill that Hits , giving it a chance to Poison targets.
 Decompose 
 Poison III Supports any Skill that Hits , giving it a chance to Poison targets and causing it to inflict more powerful Poisons against Bleeding targets.
 Decompose 
 Lasting Shock Tier: 2 (Item Level 16)
 Supports any Skill that Hits or inflicts Shock , causing its Shocks to be inflicted less often but last longer.
 Decompose 
 Momentum Tier: 2 (Item Level 16)
 Supports any damaging Skill that you use yourself, causing it to deal more damage if you move a sufficient distance while using the Skill. Teleportation does not count towards the distance travelled.
 Decompose 
 Overamplification Tier: 4 (Item Level 45)
 Supports any Skill that Hits , making its Shocks more effective but reflecting them back to you as well.
 Decompose 
 Neural Overload Tier: 3 (Item Level 33)
 Supports any Skill that Hits . Nearby targets are marked when they are Primed for Electrocution , and hitting a marked target with a Supported Skill will Electrocute them.
 Decompose 
 Corrosion Tier: 1
 Supports any Skill that Hits , causing Poison it applies to also Break target Armour . Cannot Support Skills that Consume Fully Broken Armour .
 Decompose 
 Bursting Plague Tier: 2 (Item Level 16)
 Supports any Skill that Hits , causing enemies it Poisons to gain Plague over time and explode in a Plague Burst on death. Cannot Support Skills used by Minions .
 Decompose 
 Overabundance I Tier: 1
 Supports Skills which have a Limit , increasing that Limit at the cost of their duration..
 Decompose 
 Overabundance II Tier: 4 (Item Level 45)
 Supports Skills which have a Limit , increasing that Limit at the cost of their duration..
 Decompose 
 Overabundance III Supports Skills which have a Limit , doubling that Limit but Cursing yourself on use. Cannot Support Persistent Skills.
 Decompose 
 Electrocute Tier: 2 (Item Level 16)
 Supports any Skill that Hits , causing its Lightning damage to Electrocute targets.
 Decompose 
 Eonyr's Thunder Supports any Skill that Hits , causing its Lightning damage to Electrocute targets but preventing it from inflicting Shock . Targets slain while Electrocuted by Supported Skills explode, dealing a percentage of their maximum Life as Lightning damage.
 Decompose 
 Lockdown Supports any Skill that Hits , causing any Pin buildup it inflicts to be stronger the closer the target is to you.
 Decompose 
 Mobility Tier: 3 (Item Level 33)
 Supports Skills that can be used while moving, allowing you to move faster while using them.
 Decompose 
 Pin Tier: 1
 Supports any Skill that Hits , allowing its Physical damage to Pin targets but making it unable to Stun .
 Decompose 
 Pin II Supports any Skill that Hits , allowing its Physical damage to Pin targets but making it unable to Stun , as well as granting Critical Hit Chance against Immobilised targets.
 Decompose 
 Pin III Supports any Skill that Hits , allowing its Physical damage to Pin targets but making it unable to Stun . Pin buildup caused by Supported Skill is lessened, but Pin duration is significantly longer.
 Decompose 
 Bounty Tier: 2 (Item Level 16)
 Supports any Skill that Hits , causing enemies it kills to grant Flask and Charm charges.
 Decompose 
 Bounty II Supports any Skill that Hits , causing enemies it kills to grant more Flask and Charm charges.
 Decompose 
 Mana Bounty Supports any Skill that Hits , causing enemies it kills to grant more Mana Flask charges.
 Decompose 
 Life Bounty Supports any Skill that Hits , causing enemies it kills to grant more Life Flask charges.
 Decompose 
 Life Drain Tier: 1
 Supports any Skill that Hits , causing you to recover Life when it Culls a target.

```
