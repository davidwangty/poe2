# 灰燼之捷 / Herald of Ash

> 來源 https://poe2db.tw/tw/Herald_of_Ash · 擷取 2026-12-24T04:04:55.846Z

**說明:** 啟動時，以非捷光環攻擊對敵人造成足夠的溢出傷害時會引發爆炸，並根據溢出的傷害對附近的敵人施加點燃。

**Description:** While active, enemies you sufficiently Overkill with non-Herald Attacks will cause an explosion that Ignites nearby enemies based on the Overkill damage dealt.

## 繁中內容

```text
SkillGemHeraldOfAsh "> 
 灰燼之捷 
 攻擊 
 增益效果 , 持續 , 範圍效果 , 火焰 , 捷光環 
 階級: 4 
 等級: (4 — 20) 
 保留: 30 精魂 
 需求: 等級 (10 — 90) , (21 — 157) 力量 
 需求: 任何 軍用武器 
 啟動時，以非 捷光環 攻擊 對敵人造成足夠的 溢出 傷害時會引發爆炸，並根據 溢出 的傷害對附近的敵人施加 點燃 。
 增益效果 
 若溢出傷害至少達到敵人最大生命的 20 %，則 點燃 周圍的敵人
 base deal no damage [1] 
 來自品質的額外效果： 
 增益 增加 (0 — 20) % 火焰 傷害 
 爆炸 
 永遠造成 點燃 
 爆炸範圍為 1.2 公尺
 點燃 視同造成 (33 — 49) %
 溢出 傷害為無法受詞綴加成的 火焰 傷害
 replace main hand unarmed attack stats with nothing type [1] 
 來自品質的額外效果： 
 點燃 視同造成 +(0 — 5) %
 溢出 傷害為無法受詞綴加成的 火焰 傷害
 增益 增加 (0 — 20) % 火焰 傷害 
 可以在技能面板管理技能。
 Herald of Ash
 Show hidden stats 
 Recommended Support Gems /5 
 階級 寶石 
 1 火焰同調 , 永恆烈焰 I , 精準 I 
 2 燒灼烈焰 I , 藥草學 I , 元素武裝 II 
 3 增幅光環 II , 燒灼烈焰 II , 致命先驅 
 4 燒灼烈焰 III , 火焰曝曬 , 精準 II 
 5 近身戰 II , 火焰專精 
 來自 /2
 悼亡護身符 · 未切割的精魂寶石（等級 4） 
 Level Effect /37 
 等級 Requires 等級 力量 點燃 視同造成 30 %
 溢出 傷害為無法受詞綴加成的 火焰 傷害 
 4 10 21 33 
 5 14 28 34 
 6 18 35 35 
 7 22 41 36 
 8 26 48 37 
 9 31 57 38 
 10 36 65 39 
 11 41 74 40 
 12 46 82 41 
 13 52 92 42 
 14 58 103 43 
 15 64 113 44 
 16 66 116 45 
 17 72 126 46 
 18 78 137 47 
 19 84 147 48 
 20 90 157 49 
 21 50 
 22 51 
 23 52 
 24 53 
 25 54 
 26 55 
 27 56 
 28 57 
 29 58 
 30 59 
 31 60 
 32 61 
 33 62 
 34 63 
 35 64 
 36 65 
 37 66 
 38 67 
 39 68 
 40 69 
 關鍵字
 捷光環 , Fire damage , 溢出傷害 , 點燃 , 生命 
 Id
 HeraldOfAsh
 BaseType 
 灰燼之捷
 Class 
 技能寶石 
 TargetTypes
 任何
 Type
 增益, 攻擊, Hit, 消耗保留, 造成燃燒, 範圍, 火焰, 捷光環, OngoingSkill, Persistent, AttackInPlace, UseGlobalStats, NonWeaponAttack
 BuffIcon
 ItemType
 Metadata/Items/Gems/SkillGemHeraldOfAsh
 ActiveSkillsCode
 herald_of_ash
 Version history /2 
 版本 Changes 
 1.0.0 - 灰燼之捷 ：現在於寶石等級 4-20 時，會如同將 30-49% 的溢出傷害作為火焰傷害造成點燃，而非以每秒 17.67-23% 的溢出傷害作為火焰傷害造成點燃。這不影響技能的基本功能，但修正了多個導致其點燃無法正常運作的問題。
 0.2.0 「冰晶」不再如「灰燼之捷」與「踐踏之鞋」的溢出傷害能觸發擊殺效果。
 「灰燼之捷」的爆炸範圍現在為 1.2 公尺（先前為 1 公尺）。
 現在「灰燼之捷」品質提供「+0-5% 的額外溢出傷害貢獻至基礎點燃傷害」，而不是之前的「若溢出傷害至少達到敵人最大生命的 0-2%，則點燃周圍的敵人」這種積極不利的加成。
 Supported By /198 
 火焰同調 階級: 1
 輔助任何會 擊中 的技能，使其 獲得 火焰 傷害，但造成更少 冰冷 和 閃電 傷害。
 灰燼之捷 
 擊退 階級: 3 (物品等級 33)
 輔助任何會 擊中 的技能，使其 擊退 目標。
 灰燼之捷 
 生命偷取 I 階級: 2 (物品等級 16)
 輔助會 擊中 的 攻擊 ，使其 物理 傷害 偷取 生命。
 灰燼之捷 
 生命偷取 II 階級: 3 (物品等級 33)
 輔助會 擊中 的 攻擊 ，使其 物理 傷害 偷取 生命。
 灰燼之捷 
 生命偷取 III 階級: 5 (物品等級 55)
 輔助 攻擊 技能，使其 物理 傷害可以 偷取 生命，且此方法獲得的 偷取 不會在滿血時被移除。
 灰燼之捷 
 火焰穿透 II 輔助任何會 擊中 敵人的技能，使 擊中 無視敵人的 火焰 抗性。
 灰燼之捷 
 流血 I 輔助任何會 擊中 目標的技能，有一定機率造成 流血 。
 灰燼之捷 
 流血 II 輔助任何會 擊中 目標的技能，有一定機率造成 流血 。
 灰燼之捷 
 流血 III 輔助任何會 擊中 目標的技能，使其造成 流血 。
 灰燼之捷 
 流血 IV 輔助任何會 擊中 的技能，使其對 流血 目標造成更多 近戰 物理 傷害，但自身無法造成 流血 。被輔助的技能也會在 擊中 時造成 切割 。
 灰燼之捷 
 犧牲 階級: 3 (物品等級 33)
 輔助 攻擊 ，使它們對處於 點燃 狀態的敵人造成額外 火焰 傷害，但使它們自身無法 點燃 敵人。
 灰燼之捷 
 野性殘暴 I 階級: 1
 輔助任何造成傷害的技能，犧牲所有其他 傷害類型 提高其 物理 傷害。
 灰燼之捷 
 野性殘暴 II 階級: 2 (物品等級 16)
 輔助任何造成傷害的技能，犧牲所有其他 傷害類型 提高其 物理 傷害。
 灰燼之捷 
 純粹殘暴 階級: 5 (物品等級 55)
 輔助任何造成傷害的技能，犧牲所有其他 傷害類型 來提升其 物理 傷害。
 灰燼之捷 
 處刑 I 階級: 1
 輔助任何會 擊中 的技能，使其對 貧血 目標造成更多傷害。
 灰燼之捷 
 處刑 II 階級: 4 (物品等級 45)
 輔助任何會 擊中 目標的技能，使其對 貧血 目標造成更多傷害。
 灰燼之捷 
 處刑 III 階級: 5 (物品等級 55)
 輔助任何會 擊中 目標的技能，使其對 貧血 目標造成更多傷害，且當你在 貧血狀態 時，會造成更多傷害。
 灰燼之捷 
 點燃 I 階級: 1
 輔助任何會 擊中 目標的技能，使其更容易施加 點燃 並使施加於其的 點燃 造成傷害的速度更加快速。
 灰燼之捷 
 點燃 II 階級: 3 (物品等級 33)
 輔助任何會 擊中 目標的技能，使其更容易施加 點燃 並使施加於其的 點燃 造成傷害的速度更加快速。
 灰燼之捷 
 點燃 III 階級: 5 (物品等級 55)
 輔助任何會 擊中 目標的技能，使其更容易 點燃 並使造成的 點燃 更快造成傷害。
 灰燼之捷 
 燒灼烈焰 I 階級: 2 (物品等級 16)
 輔助任何會 擊中 目標的技能，使 點燃 造成更高的傷害，但降低 擊中 造成的傷害。
 灰燼之捷 
 燒灼烈焰 II 階級: 3 (物品等級 33)
 輔助任何會 擊中 目標的技能，使 點燃 造成更高的傷害，但降低 擊中 造成的傷害。
 灰燼之捷 
 燒灼烈焰 III 階級: 4 (物品等級 45)
 輔助任何會 擊中 目標的技能，使其造成更多的 點燃 傷害，但更少 擊中 傷害。
 灰燼之捷 
 永恆烈焰 I 階級: 1
 輔助任何會 擊中 的技能，使其造成的 點燃 持續時間更長。
 灰燼之捷 
 永恆烈焰 II 階級: 3 (物品等級 33)
 輔助任何會 擊中 目標的技能，使其受到的 點燃 持續時間延長。
 灰燼之捷 
 煉獄 階級: 4 (物品等級 45)
 輔助任何會 擊中 目標的技能，使其造成 暴擊 時刷新 點燃 效果。
 灰燼之捷 
 攻其之弱 階級: 2 (物品等級 16)
 輔助任何會 擊中 的技能，使其對 護甲 遭破壞的目標造成更多傷害，但其本身無法 破壞護甲 。無法輔助會 消耗 護甲破壞 的技能。
 灰燼之捷 
 燃燒 階級: 3 (物品等級 33)
 輔助 攻擊 技能。擊殺被受輔助技能 點燃 的敵人時，會在短時間內為你的 攻擊 灌注 火焰 傷害。
 灰燼之捷 
 暈眩 I 階級: 2 (物品等級 16)
 輔助任何會 擊中 目標的技能，使其 暈眩 累積更快。
 灰燼之捷 
 暈眩 II 階級: 4 (物品等級 45)
 輔助任何會 擊中 目標的技能，使其 暈眩 累積更快。
 灰燼之捷 
 無情暈眩 階級: 5 (物品等級 55)
 輔助任何會 擊中 目標的技能，使其 暈眩 累積大幅加快但減少傷害。
 灰燼之捷 
 打破忍耐 階級: 2 (物品等級 16)
 輔助任何會 擊中 的技能，使其會根據目標的 強度 在 完全破壞 目標的 護甲 時有機率獲得一顆 耐力球 。
 灰燼之捷 
 護甲破壞者 I 階級: 1
 輔助任何技能，加強其 護甲破壞 效果。
 灰燼之捷 
 護甲破壞者 II 階級: 3 (物品等級 33)
 輔助任何技能，加強其 護甲破壞 效果。
 灰燼之捷 
 護甲爆破 階級: 1
 輔助會 擊中 的 攻擊 和 戰吼 ，使其 完全破壞 目標的 護甲 時觸發 火焰 爆炸。
 灰燼之捷 
 護甲內爆 階級: 3 (物品等級 33)
 輔助會造成 擊中 的 攻擊 和 戰吼 。當被輔助的技能 擊中 受到 完全破甲 的敵人時會 觸發 內爆，但會使其本身無法造成 護甲破壞 。無法輔助會 消耗 破甲 的技能。
 灰燼之捷 
 火焰曝曬 階級: 4 (物品等級 45)
 輔助任何會 擊中 的技能，使其施加 點燃 時造成 曝曬 。
 灰燼之捷 
 深度切割 I 階級: 3 (物品等級 33)
 輔助任何會 擊中 的技能，使其造成更少傷害，但造成更強力的 流血 。
 灰燼之捷 
 深度切割 II 階級: 5 (物品等級 55)
 輔助任何會 擊中 目標的技能，使其造成更少傷害，但造成更強效的 流血 。
 灰燼之捷 
 活力 I 階級: 1
 輔助 持續 的 增益效果 技能，使你在該技能啟動期間，可以獲得更多的生命回復。
 灰燼之捷 
 活力 II 階級: 4 (物品等級 45)
 輔助 持續 增益效果 的技能，使你在該技能啟動期間，可以獲得更多的生命回復。
 灰燼之捷 
 藥草學 I 階級: 2 (物品等級 16)
 輔助 持續 的 增益效果 技能，使你在該技能啟動期間，可以從 藥劑 獲得更多的生命恢復。
 灰燼之捷 
 藥草學 II 階級: 4 (物品等級 45)
 輔助 持續 增益效果 的技能，使你在該技能啟動期間，可以從 藥劑 獲得更多的生命恢復。
 灰燼之捷 
 食人 I 階級: 3 (物品等級 33)
 輔助 持續 的 增益效果 技能，使你在該技能啟動期間，可以透過擊殺目標恢復生命。
 灰燼之捷 
 食人 II 階級: 4 (物品等級 45)
 輔助 持續 增益效果 的技能，使你在該技能啟動期間，可以透過擊殺目標恢復生命。
 灰燼之捷 
 破裂累積 階級: 3 (物品等級 33)
 輔助會 擊中 的技能。被輔助的技能 擊中 沉重暈眩 的目標時，會 加劇 其身上的 流血 。
 灰燼之捷 
 護甲破壞 II 輔助會 擊中 目標的技能，使 擊中 根據造成 物理傷害 的一部分造成 護甲破壞 。以被輔助的技能 完全破甲 時，你有機率會獲得一顆 耐力球 。
 灰燼之捷 
 護甲破壞 III 輔助會 擊中 目標的技能，使 擊中 根據造成 物理傷害 的一部分造成 護甲破壞 。以被輔助的技能 完全破甲 時，你有機率獲得一顆 耐力球 。
 灰燼之捷 
 元素武裝 I 階級: 1
 輔助會 擊中 的 攻擊 技能，使其造成更多 元素 傷害。
 灰燼之捷 
 元素武裝 II 階級: 2 (物品等級 16)
 輔助 攻擊 ，使其造成更多 元素 傷害。
 灰燼之捷 
 元素匯流 階級: 5 (物品等級 55)
 輔助會 擊中 的 攻擊 技能，使其根據 擊中 目標身上的 元素異常狀態 數量造成更多傷害。但被輔助的技能本身無法造成 元素異常狀態 。
 灰燼之捷 
 分量 階級: 5 (物品等級 55)
 輔助造成傷害的技能，提高其 擊中 的最大 物理 傷害。
 灰燼之捷 
 銹蝕尖刺 輔助 擊中 時會造成傷害的技能。當被輔助的技能 釘身 一名目標時，也會 加劇 該目標的 流血 。
 灰燼之捷 
 荊棘之皮 I 階級: 2 (物品等級 16)
 輔助 持續 增益效果 技能，使你在被輔助的技能啟動期間造成的 荊棘 傷害增加。
 灰燼之捷 
 荊棘之皮 II 階級: 4 (物品等級 45)
 輔助 持續 增益效果 技能，使你在被輔助的技能啟動期間造成的 荊棘 傷害增加。
 灰燼之捷 
 極惡打擊 I 階級: 2 (物品等級 16)
 輔助 持續 增益效果 技能，使你在被輔助的技能啟動期間，於 貧血 時造成的 攻擊 傷害增加。
 灰燼之捷 
 極惡打擊 II 階級: 4 (物品等級 45)
 輔助 持續 增益效果 技能，使你在被輔助的技能啟動期間，於 貧血 時造成的 攻擊 傷害增加。
 灰燼之捷 
 冷靜 階級: 3 (物品等級 33)
 輔助 持續 增益效果 技能，使被輔助的技能啟動期間施加在你身上的 點燃 持續時間縮短。
 灰燼之捷 
 切割 輔助會 擊中 的 攻擊 技能。被輔助的技能 擊中 時也會造成 切割 ，使目標更容易受到 流血 效果。造成 流血 時便會移除目標的所有 切割 效果。
 灰燼之捷 
 堅忍衝擊 I 階級: 1
 輔助任何會 擊中 的技能，使其有機會在造成 沉重暈眩 時獲得一個 耐力球 。 
 灰燼之捷 
 堅忍衝擊 II 階級: 4 (物品等級 45)
 輔助任何會 擊中 的技能，使其有機會在造成 沉重暈眩 時獲得一個 耐力球 。 
 灰燼之捷 
 索伏的燃焰 輔助會造成 傷害型擊中 的技能，賦予其額外 混沌 傷害，並使 混沌 傷害 貢獻 至 點燃 。
 灰燼之捷 
 烏爾尼多的擁抱 輔助會造成 傷害型擊中 的技能，賦予其額外 混沌 傷害，並使 混沌 傷害可以 護甲破壞 。
 灰燼之捷 
 烏特雷的出走 輔助擁有等級的技能，若被輔助的技能沒有搭配其他輔助寶石，則賦予其許多額外等級。
 灰燼之捷 
 烏特雷的徵兆 輔助可升級的技能，若被輔助的技能恰好搭配一顆其他輔助寶石，則賦予其額外等級。無法輔助無等級的技能。
 灰燼之捷 
 烏特雷的占卜術 輔助可升級的技能，若被輔助的技能恰好搭配兩顆其他輔助寶石，則賦予其額外等級。無法輔助無等級的技能。
 灰燼之捷 
 阿姆那姆的稅賦 輔助任何會 擊中 目標的技能，使其的 撲殺 一名目標時賦予你一條深淵怪物詞綴。
 灰燼之捷 
 開放性傷口 階級: 1
 輔助會造成 擊中 的 攻擊 技能。使被該技能施加 流血 的目標，在受該 流血 影響期間增加來自所有來源的承受 物理 傷害。
 灰燼之捷 
 開放性傷口 II 階級: 5 (物品等級 55)
 輔助會造成 擊中 的 攻擊 技能。延長該技能所施加的 流血 持續時間，且使被該技能施加 流血 的目標，在受該 流血 影響期間增加來自所有來源的承受 物理 傷害。
 灰燼之捷 
 瑟薇拉的虔誠 輔助會造成 擊中 的 攻擊 ，從被擊中的敵人身上觸發鮮血新星。
 灰燼之捷 
 碎釘破身 階級: 1
 輔助任何會造成 擊中 的技能。當受到被輔助技能 釘身 的目標被 擊中 時，也會 破壞其護甲 。
 灰燼之捷 
 壓抑怒火 階級: 5 (物品等級 55)
 輔助 攻擊 ，使其在 消耗 黑暗 時賦予 盛怒 。
 灰燼之捷 
 強化命中 I 階級: 1
 輔助 攻擊 ，使其增加 命中 值。
 灰燼之捷 
 強化命中 II 階級: 3 (物品等級 33)
 輔助會 擊中 的 攻擊 ，使其增加 命中 且必定命中滿血的敵人。
 灰燼之捷 
 閃電同調 階級: 1
 輔助任何會 擊中 的技能，使其 獲得 閃電 傷害，但造成更少 冰冷 和 火焰 傷害。
 灰燼之捷 
 奇襲 階級: 2 (物品等級 16)
 輔助任何會 擊中 的技能，使其 擊中 時 致盲 滿血的目標。
 灰燼之捷 
 致盲強度 階級: 5 (物品等級 55)
 輔助任何會 擊中 敵人的技能，增加其施加的 致盲 效果。
 灰燼之捷 
 感電 階級: 1
 輔助任何會 擊中 目標的技能，使其更容易施加 感電 。
 灰燼之捷 
 中毒 I 輔助任何會 擊中 的技能，有一定機率使目標 中毒 。
 灰燼之捷 
 中毒 II 輔助任何會 擊中 的技能，有一定機率使目標 中毒 。
 灰燼之捷 
 中毒 III 輔助任何會 擊中 的技能，有一定機率使目標 中毒 ，並對 流血 的目標造成更強力的 中毒 。
 灰燼之捷 
 癱瘓 階級: 2 (物品等級 16)
 輔助會 擊中 的 攻擊 ，使其 癱瘓 目標。
 灰燼之捷 
 持續感電 階級: 2 (物品等級 16)
 輔助任何會 擊中 目標或造成 感電 的技能，使其 感電 的頻率較低，但持續時間更長。
 灰燼之捷 
 近身戰 I 階級: 3 (物品等級 33)
 輔助會 擊中 的 攻擊 ，使其根據目標與你的距離遠近，對目標造成更多傷害。
 灰燼之捷 
 近身戰 II 階級: 5 (物品等級 55)
 輔助會 擊中 的 攻擊 ，使其根據目標與你的距離遠近，對目標造成更多傷害。
 灰燼之捷 
 超載增幅 階級: 4 (物品等級 45)
 輔助任何會 擊中 目標的技能，提升其 感電 效果但也會反射給你。
 灰燼之捷 
 神經超載 階級: 3 (物品等級 33)
 輔助任何會 擊中 的技能。當附近目標 可觸電 時會被標記，以被輔助的技能擊中被標記的目標會對其造成 觸電 。
 灰燼之捷 
 腐蝕 階級: 1
 輔助任何會 擊中 的技能，造成 中毒 並且會 破壞 目標的 護甲 。無法輔助會 消耗 完全 護甲 破壞的技能。
 灰燼之捷 
 爆裂瘟疫 階級: 2 (物品等級 16)
 輔助任何會 擊中 的技能，使其造成 中毒 的目標會隨時間經過累積疫源，並在死亡時引起疫源爆發。無法輔助由 召喚物 使用的技能。
 灰燼之捷 
 電刑 階級: 2 (物品等級 16)
 輔助任何會 擊中 的技能，使被輔助技能造成的 閃電 傷害可以施加 觸電 。
 灰燼之捷 
 伊歐涅的雷霆 輔助任何會 擊中 的技能，使被輔助技能造成的 閃電 傷害可以施加 觸電 ，但無法施加 感電 。於 觸電 時被擊殺的目標會爆炸，造成等同於一部分生命的 閃電 傷害。
 灰燼之捷 
 致命先驅 階級: 3 (物品等級 33)
 輔助 捷光環 技能，使其造成更多傷害。
 灰燼之捷 
 封鎖 輔助任何會 擊中 的技能，當目標與你的距離越近，技能造成的 釘身 累積更高。
 灰燼之捷 
 釘身 階級: 1
 輔助任何會 擊中 目標的技能，使其 物理 傷害可以 釘身 ，但無法再 暈眩 目標。
 灰燼之捷 
 釘身 II 輔助任何會 擊中 目標的技能，使其 物理 傷害可以 釘身 ，但無法再 暈眩 目標，同時賦予對於 受禁錮 目標的 暴擊率 。
 灰燼之捷 
 釘身 III 輔助任何會 擊中 目標的技能，使其 物理 傷害可以 釘身 ，但無法再 暈眩 目標。被輔助的技能的 釘身 累積會減少，但 釘身 持續時間大幅延長。
 灰燼之捷 
 懸賞 階級: 2 (物品等級 16)
 輔助任何會 擊中 目標的技能，使其擊殺的目標也會賦予 藥劑 和 護符 充能。
 灰燼之捷 
 懸賞 II 輔助任何會 擊中 目標的技能，使得擊殺的目標也會賦予更多 藥劑 和 護符 充能。
 灰燼之捷 
 魔力恩惠 輔助會 擊中 目標的技能，使其擊殺的目標賦予更多的魔力藥劑充能。
 灰燼之捷 
 生命恩惠 輔助會 擊中 目標的技能，使其擊殺的目標賦予更多的生命藥劑充能。
 灰燼之捷 
 生命吸取 階級: 1
 輔助任何會 擊中 的技能，在 撲殺 目標時恢復生命。
 灰燼之捷 
 魂魄吸取 階級: 3 (物品等級 33)
 輔助任何會 擊中 的技能，在 撲殺 目標時恢復魔力。
 灰燼之捷 
 遞增之毒 階級: 1
 輔助任何會 擊中 的技能，使其能在目標身上施加額外一層[中毒]，但會縮短 中毒 的持續時間。
 灰燼之捷 
 閃電曝曬 階級: 4 (物品等級 45)
 輔助任何會 擊中 的技能，使其施加 感電 時造成 曝曬 。
 灰燼之捷 
 致命毒藥 I 階級: 2 (物品等級 16)
 輔助任何會 擊中 的技能，使其造成更少傷害，但造成更強力的 中毒 。
 灰燼之捷 
 致命毒藥 II 階級: 4 (物品等級 45)
 輔助任何會 擊中 的技能，使其造成更少傷害，但造成更強效的 中毒 。
 灰燼之捷 
 極速苦痛 I 階級: 1
 輔助任何造成傷害的技能，使其造成更多持續傷害，但縮短其持續時間。
 灰燼之捷 
 極速苦痛 II 階級: 3 (物品等級 33)
 輔助任何造成傷害的技能，使其造成更多持續傷害，但縮短其持續時間。
 灰燼之捷 
 迅疾苦痛 階級: 5 (物品等級 55)
 輔助任何造成傷害的技能，使效果持續時間少於一秒的技能造成更多非 異常狀態 的持續傷害。
 灰燼之捷 
 緩速強度 階級: 1
 輔助任何技能，使得施加的 緩速 效果更強。
 灰燼之捷 
 精準 I 階級: 1
 輔助 持續 的 增益效果 技能，使你在該技能啟動期間，可以獲得更多的 命中 值。
 灰燼之捷 
 精準 II 階級: 4 (物品等級 45)
 輔助 持續 的 增益效果 技能，使你在該技能啟動期間，可以獲得更多的 命中 值。
 灰燼之捷 
 撲殺 I 階級: 4 (物品等級 45)
 輔助會 擊中 的 攻擊 技能，使其 撲殺 擊中 的 稀有和傳奇 目標。
 灰燼之捷 
 撲殺 II 階級: 5 (物品等級 55)
 輔助會 擊中 的 攻擊 技能，使其 撲殺 擊中 的 稀有和傳奇 目標，並增加其 撲殺 目標的門檻。
 灰燼之捷 
 遠程射擊 I 階級: 2 (物品等級 16)
 輔助 攻擊 ，使其在遠處造成更多傷害。
 灰燼之捷 
 遠程射擊 II 階級: 3 (物品等級 33)
 輔助 攻擊 ，使其在遠處造成更多傷害。
 灰燼之捷 
 破壞姿態 階級: 3 (物品等級 33)
 輔助 攻擊 ，使其對完全 護甲破壞 的目標造成 目眩 。
 灰燼之捷 
 疾病 輔助會 擊中 的技能，使被輔助的技能造成 流血 的基礎機率改為套用至 中毒 的基礎機率，並使 中毒 的基礎機率改為套用至 流血 機率。
 灰燼之捷 
 無遠弗屆 輔助會在一定範圍造成傷害的 攻擊 技能。被輔助的技能會大幅增加範圍效果，但對附近目標擁有更少 命中 。
 灰燼之捷 
 偷襲 輔助會造成傷害性 擊中 的技能。被輔助的技能對被 致盲 的目標更容易造成 暴擊 ，並會對被 致盲 的目標造成更高的 暴擊 傷害，但本身無法造成 致盲 。
 灰燼之捷 
 滿腔熱血 階級: 3 (物品等級 33)
 輔助 持續 增益效果 技能，使被輔助的技能啟動期間施加在你身上的 冰凍 持續時間縮短。
 灰燼之捷 
 穿刺 階級: 4 (物品等級 45)
 輔助會 擊中 的 攻擊 ，使其在 擊中 時造成 穿刺 ，但無法抽取 穿刺 。
 灰燼之捷 
 混合劑 輔助任何會 擊中 的技能。由這些 擊中 造成的 流血 對 中毒 目標具有更強的效果，且由被輔助的技能對 流血 目標造成的 中毒 具有更強的效果。
 灰燼之捷 
 凍結怨恨 階級: 2 (物品等級 16)
 輔助會 擊中 的技能，使其在對 冰凍 目標造成 致命一擊 時 觸發 寒冰碎片 。無法輔助由 召喚物 或 圖騰 使用的技能。
 灰燼之捷 
 托沃的寧靜 輔助會造成 傷害型擊中 的技能，賦予其額外 混沌 傷害，並使 混沌 傷害 貢獻 至 冰凍累積 。
 灰燼之捷 
 萊基亞塔的流動 輔助會造成 傷害型擊中 的技能，使其 擊中 將目標 元素抗性 視為顛倒。
 灰燼之捷 
 瑞佛的狂暴 輔助 攻擊 技能，賦予其 攻擊 速度，但犧牲傷害；或是賦予傷害，但犧牲 攻擊 速度，根據其使用的 武器套裝 而定。無法輔助由 召喚物 使用的技能。
 灰燼之捷 
 特卡蒂的憤怒 輔助會 擊中 的技能。你的 盛怒 越高，被輔助的技能施加的 中毒 造成傷害的速度越快。
 灰燼之捷 
 艾爾卡莉之慾 輔助任何可以 擊中 目標的技能，目標身上越多 中毒 效果，使其造成的傷害逐漸提高。
 灰燼之捷 
 放大增幅 階級: 2 (物品等級 16)
 輔助任何會 擊中 目標的技能，使其 感電 更加有效。
 灰燼之捷 
 活靶 階級: 3 (物品等級 33)
 輔助任何會造成 擊中 的技能。被輔助技能 釘身 的目標在受到 釘身 期間增加承受的 物理 傷害。
 灰燼之捷 
 割除 階級: 3 (物品等級 33)
 輔助會造成 擊中 的 攻擊 。被輔助的技能在 擊中 時會額外抽取一層 穿刺 。
 灰燼之捷 
 冰冷同調 階級: 1
 輔助任何會 擊中 的技能，使其 獲得 冰冷 傷害，但造成更少 火焰 和 閃電 傷害。
 灰燼之捷 
 增幅光環 I 階級: 1
 輔助任何有範圍效果的技能，使其範圍擴大。
 灰燼之捷 
 增幅光環 II 階級: 3 (物品等級 33)
 輔助任何有範圍效果的技能，使其範圍擴大。
 灰燼之捷 
 超暴擊 階級: 3 (物品等級 33)
 輔助任何會 擊中 敵人的技能，使其 暴擊 造成更多傷害，但降低 暴擊 率。
 灰燼之捷 
 魔力偷取 階級: 2 (物品等級 16)
 輔助會 擊中 的 攻擊 ，使其 物理 傷害 偷取 魔力。
 灰燼之捷 
 歐辛的誓言 輔助任何會 擊中 敵人的技能，使其 魔力偷取 基於 元素 傷害而不是 物理 傷害。
 灰燼之捷 
 混沌同調 階級: 3 (物品等級 33)
 輔助會 擊中 敵人的技能，使其 獲得 混沌 傷害，但消耗更多魔力。
 灰燼之捷 
 集中範圍 階級: 1
 輔助任何有範圍效果的技能，使該範圍變得更小，但其造成的任何範圍傷害更高。
 灰燼之捷 
 冰凍 階級: 2 (物品等級 16)
 輔助任何會 擊中 的技能，使其能更有效地 冰凍 目標。
 灰燼之捷 
 元素專注 階級: 3 (物品等級 33)
 輔助任何會 擊中 目標的技能，使其造成更高的 元素傷害 ，但無法造成 元素異常狀態 。
 灰燼之捷 
 燐火 階級: 2 (物品等級 16)
 輔助任何會 擊中 目標的技能，在短暫延遲後將其造成的 點燃 擴散 至附近的目標。
 灰燼之捷 
 凋零之觸 階級: 1
 輔助任何會 擊中 的技能，使其有一定機率在 擊中 時為目標施加 凋零 。
 灰燼之捷 
 冰霜匯聚 階級: 2 (物品等級 16)
 輔助任何會 擊中 目標的技能，使其在 冰凍 目標周圍創造出數道 冰緩地面 。
 灰燼之捷 
 電擊虹吸 輔助任何會 擊中 的技能，使其擊殺 感電 目標時恢復 能量護盾 。
 灰燼之捷 
 感電傳導 I 階級: 2 (物品等級 16)
 輔助任何會 擊中 的技能，使你在 感電 一名目標時，有一定機率同時 感電 附近的目標。
 灰燼之捷 
 感電傳導II 輔助任何會 擊中 的技能，使你在 感電 一名目標時，有一定機率同時 感電 附近的目標。總是 感電 濕透 的目標。
 灰燼之捷 
 深度冰凍 階級: 1
 輔助任何會 擊中 目標的技能，使其造成的 冰凍 持續時間延長。
 灰燼之捷 
 精確暴擊 輔助任何會 擊中 目標的技能，使其較常 暴擊 ，但造成更少的 暴擊 傷害。
 灰燼之捷 
 霜火 階級: 3 (物品等級 33)
 輔助任何會 擊中 的技能，在 點燃 一名 冰凍 目標時 消耗 所有 冰凍 ，以強化該 點燃 的效果。無法輔助會 消耗 冰凍 或 點燃 的技能。
 灰燼之捷 
 烈風暴 階級: 3 (物品等級 33)
 輔助任何會 擊中 目標的技能。受到被輔助的技能 感電 的目標，在承受 點燃 造成的 火焰 傷害時，會承受額外 閃電 傷害。
 灰燼之捷 
 刺骨冰霜 I 階級: 3 (物品等級 33)
 輔助任何會 擊中 的技能，使其對 冰凍 的目標造成更多傷害，但消耗其 冰凍 狀態。無法輔助本身就已經會 消耗 冰凍 的技能。
 灰燼之捷 
 刺骨冰霜 II 階級: 5 (物品等級 55)
 輔助任何會 擊中 的技能，使其對 冰凍 的目標造成更多傷害但消耗他們的 冰凍 狀態，並改為 冰緩 他們。無法輔助本身就已經會消耗 冰凍 的技能。
 灰燼之捷 
 火熱死寂 階級: 2 (物品等級 16)
 輔助會造成 擊中 的任何技能，使其造成 點燃 的目標在死亡時有機率發生爆炸。
 灰燼之捷 
 弱點感知 階級: 1
 輔助任何會 擊中 的技能，使其會對滿血的目標施加 暴擊弱點 。
 灰燼之捷 
 冰冷曝曬 階級: 4 (物品等級 45)
 輔助任何會 擊中 的技能，使其施加 冰凍 時造成 曝曬 。
 灰燼之捷 
 火焰專精 階級: 5 (物品等級 55)
 輔助 火焰 技能，使其獲得一等額外等級。不能輔助沒有等級的技能。
 灰燼之捷 
 清晰 I 階級: 1
 輔助 持續 的 增益效果 技能，使你在該技能啟動期間，可以獲得更多的魔力回復。
 灰燼之捷 
 清晰 II 階級: 4 (物品等級 45)
 輔助 持續 的 增益效果 技能，使你在該技能啟動期間，可以獲得更多的魔力回復。
 灰燼之捷 
 強力曝曬 階級: 2 (物品等級 16)
 輔助會對目標造成 曝曬 的技能，提高該施加 曝曬 的效果。
 灰燼之捷 
 崛起風暴 階級: 2 (物品等級 16)
 輔助會造成傷害的技能，使其在過去8秒內根據使用的每一種不同 元素 類型的技能，提高被輔助的技能所造成的 元素傷害 。不能輔助 召喚物 技能。
 灰燼之捷 
 骨片 階級: 2 (物品等級 16)
 灰燼之捷 
 激怒 階級: 2 (物品等級 16)
 輔助 擊中 目標時可造成傷害的技能，使被輔助的技能的所有傷害 獲得 來源改為被視為 獲得 額外 冰冷 傷害。
 灰燼之捷 
 秘術 I 階級: 2 (物品等級 16)
 輔助 持續 增益效果 技能，使你在被輔助的技能啟動期間，於 能量護盾 全滿時增加造成的 法術 傷害。
 灰燼之捷 
 秘術 II 階級: 4 (物品等級 45)
 輔助 持續 增益效果 技能，使你在被輔助的技能啟動期間，於 能量護盾 全滿時增加造成的 法術 傷害。
 灰燼之捷 
 湧升流 I 輔助 持續 增益效果 技能，使你在被輔助的技能啟動期間，於魔力未滿時你的 召喚物 造成的傷害增加。
 灰燼之捷 
 湧升流 II 輔助 持續 增益效果 技能，使你在被輔助的技能啟動期間，於魔力未滿時你的 召喚物 造成的傷害增加。
 灰燼之捷 
 不屈之心 階級: 3 (物品等級 33)
 輔助 持續 增益效果 技能，使被輔助的技能啟動期間施加在你身上的 感電 持續時間縮短。
 灰燼之捷 
 靜電震盪 階級: 3 (物品等級 33)
 輔助會 擊中 的技能。以被輔助的技能 擊中 一名目標並使其 感電 或 觸電 時會 觸發 靜電震盪，使該目標成為 閃電 傷害的來源，向周朝目標持續發射脈衝。
 灰燼之捷 
 接地棒 階級: 3 (物品等級 33)
 輔助造成 擊中 的 攻擊 。當你以被輔助的技能 感電 敵人時，會對其施加接地棒 減益效果 。以 連鎖 的 閃電 束 擊中 受到接地棒影響的敵人時會 觸發 閃電爆裂。當敵人不再處於 感電 狀態時，接地棒效果會被移除。
 灰燼之捷 
 活體閃電 I 階級: 2 (物品等級 16)
 輔助會 擊中 的技能。當這些技能以 擊中 造成 閃電 傷害時，會 觸發 活體閃電以召喚數道活體閃電，並多次使用 對應 的活體電光技能。目標不會直接與這些閃電交戰，且可以穿過它們。無法輔助由 召喚物 使用的技能。
 灰燼之捷 
 活體閃電 II 階級: 4 (物品等級 45)
 輔助會 擊中 的技能。當這些技能以 擊中 造成 閃電 傷害時，會 觸發 活體閃電以召喚數道活體閃電，並多次使用 對應 的活體電光技能。目標不會直接與這些閃電交戰，且可以穿過它們。無法輔助由 召喚物 使用的技能。
 灰燼之捷 
 磁化電極 階級: 3 (物品等級 33)
 輔助會 擊中 的技能。當被輔助的技能 擊中 一名位於其他 被感電 或 觸電 目標周圍的目標時，會觸發電極裂隙，將周遭目標不斷吸入， 阻礙 他們並每隔一段時間造成 閃電 傷害。
 灰燼之捷 
 艾許的光芒 輔助會造成 傷害型擊中 的技能，賦予其額外 混沌 傷害，並使 混沌 傷害 貢獻 至 感電 。
 灰燼之捷 
 阿茲里的共融 輔助 常駐 技能，使其 保留 生命而非 精魂 。無法輔助會創造 召喚物 的技能。
 灰燼之捷 
 瓦拉什塔的祝福 輔助任何可以造成傷害的技能，使其根據過去幾秒內所使用的不同 號令 技能數量造成更多傷害。無法輔助由 召喚物 使用的技能。
 灰燼之捷 
 雷鳴湍流 階級: 1
 輔助會 擊中 的技能。以被輔助的技能 感電 或 觸電 一名目標時會 觸發 雷鳴湍流，向周遭 濕透 的目標發射 連鎖 閃電 投射物 。
 灰燼之捷 
 易碎鎧甲 階級: 3 (物品等級 33)
 輔助任何會 擊中 的技能。以受輔助技能 冰凍 目標會使其承受的 物理 傷害造成 護甲破壞 。以被輔助技能 完全破壞護甲 同時也會增加其承受來自 擊中 的 冰冷 傷害。
 灰燼之捷 
 實用魔法 階級: 3 (物品等級 33)
 輔助會 擊中 的技能。以被輔助的技能 沉重暈眩 目標時會在持續時間造成更多 法術 傷害。
 灰燼之捷 
 實用魔法 II 輔助會 擊中 的技能。以被輔助的技能 沉重暈眩 目標時會在持續時間造成更多 法術 傷害。
 灰燼之捷 
 元素穿透 輔助任何會 擊中 的技能，使這些 擊中 穿透 目標的 元素 抗性。
 灰燼之捷 
 魔能氣場 階級: 5 (物品等級 55)
 輔助 持續 增益效果 技能，使進入 貧魔 狀態時，在短時間內即使魔力不足，也不會阻止你施放 法術 或 觸發 。
 灰燼之捷 
 釘身 階級: 2 (物品等級 16)
 輔助任何會 擊中 目標的技能，使其施加的 釘身 持續更久。
 灰燼之捷 
 魁儡大師 I 階級: 2 (物品等級 16)
 輔助 持續 增益效果 技能，使你的 召喚物 在被輔助技能啟用期間 復甦 時，有機率獲得一層 魁儡大師 。
 灰燼之捷 
 魁儡大師 II 階級: 4 (物品等級 45)
 輔助 持續 增益效果 技能，使你的 召喚物 在被輔助技能啟用期間 復甦 時，有機率獲得一層 魁儡大師 。
 灰燼之捷 
 觸電延長 階級: 3 (物品等級 33)
 輔助會造成 擊中 的任何技能，使其施加的 觸電 持續時間更長，並對目標施加 電斥 疊層，以提高其受到的 閃電傷害 。
 灰燼之捷 
 瑟薇拉的怨恨 輔助任何會 擊中 的技能，使其 消耗 目標身上的 冰凍 狀態以施加 腐化之血 。無法輔助本身已會 消耗 冰凍 的技能。
 灰燼之捷 
 禁忌祭者的再現 灰燼之捷 
 她的宣告 輔助 持續 的 增益效果 技能，使進入你 存在範圍 的目標在該技能啟動期間成為 被威嚇 狀態。
 灰燼之捷 
 神使之心 輔助 持續 的 增益效果 技能，使目標有機率以你的 抗性 為 90% 計算其 擊中傷害 ，該技能啟動期間生效。
 灰燼之捷 
 仲裁者的延伸 輔助 持續 的 增益效果 技能，使你在該技能啟動期間定期為你 存在範圍 內的友方賦予 守護 。
 灰燼之捷 
 沃拉娜的圍攻 輔助 擊中 目標且具有範圍效果的技能，擴大其影響範圍，並使其對 孤立 目標造成更多 擊中 傷害。
 灰燼之捷 
 莫里根的洞察 輔助任何會 擊中 的技能，使其造成更多傷害，並在消耗目標身上的 冰凍 時觸發自然交換。無法輔助會 消耗 冰凍 的技能。
 灰燼之捷 
 震盪符文 輔助會 擊中 的 攻擊 ，使其在 沉重暈眩 時從目標位置處釋放一道符文震波。震波會消耗 符文保護 ，且不會在你沒有足夠 符文保護 時 觸發 。
 灰燼之捷 
 符文提取 輔助任何會造成傷害的技能。以被輔助的技能擊殺目標時，有機率掉落一個 維里西姆灌注 痕跡 。
 灰燼之捷 
 淨化烈焰 輔助任何會 擊中 目標的技能，使施加的 點燃 造成更多傷害，但技能會增加 符文保護 消耗。
 灰燼之捷 
 治癒符文 輔助 持續 的 增益效果 技能，使你失去 符文保護 並根據失去的 符文保護 量治療附近的友方。治療量會在生命未滿的友方之間均分。
 灰燼之捷 
 UniqueSkillGemHeraldOfAsh "> 
 灰燼之捷 
 攻擊 
 增益效果 , 持續 , 範圍效果 , 火焰 , 捷光環 
 等級: (1 — 20) 
 需求: 等級 (1 — 90) 
 需求: 任何 軍用武器 
 啟動時，以非 捷光環 攻擊 對敵人造成足夠的 溢出 傷害時會引發爆炸，並根據 溢出 的傷害對附近的敵人施加 點燃 。
 增益效果 
 若溢出傷害至少達到敵人最大生命的 20 %，則 點燃 周圍的敵人
 base deal no damage [1] 
 skill desired amount override [1] 
 爆炸 
 永遠造成 點燃 
 爆炸範圍為 1.2 公尺
 點燃 視同造成 (30 — 49) %
 溢出 傷害為無法受詞綴加成的 火焰 傷害
 replace main hand unarmed attack stats with nothing type [1] 
 skill desired amount override [1] 
 可以在技能面板管理技能。
 Herald of Ash
 Show hidden stats 
 Recommended Support Gems /5 
 階級 寶石 
 1 火焰同調 , 永恆烈焰 I , 精準 I 
 2 燒灼烈焰 I , 藥草學 I , 元素武裝 II 
 3 增幅光環 II , 燒灼烈焰 II , 致命先驅 
 4 燒灼烈焰 III , 火焰曝曬 , 精準 II 
 5 近身戰 II , 火焰專精 
 來自 /1
 災難臨頭 
 Level Effect /40 
 等級 Requires 等級 點燃 視同造成 30 %
 溢出 傷害為無法受詞綴加成的 火焰 傷害 
 1 0 30 
 2 3 31 
 3 6 32 
 4 10 33 
 5 14 34 
 6 18 35 
 7 22 36 
 8 26 37 
 9 31 38 
 10 36 39 
 11 41 40 
 12 46 41 
 13 52 42 
 14 58 43 
 15 64 44 
 16 66 45 
 17 72 46 
 18 78 47 
 19 84 48 
 20 90 49 
 21 50 
 22 51 
 23 52 
 24 53 
 25 54 
 26 55 
 27 56 
 28 57 
 29 58 
 30 59 
 31 60 
 32 61 
 33 62 
 34 63 
 35 64 
 36 65 
 37 66 
 38 67 
 39 68 
 40 69 
 關鍵字
 捷光環 , Fire damage , 溢出傷害 , 點燃 , 生命 
 Id
 UniqueHeraldOfAsh
 BaseType 
 灰燼之捷
 Class 
 技能寶石 
 TargetTypes
 任何
 Type
 增益, 攻擊, Hit, 消耗保留, 造成燃燒, 範圍, 火焰, 捷光環, OngoingSkill, Persistent, AttackInPlace, UseGlobalStats, NonWeaponAttack
 BuffIcon
 ItemType
 Metadata/Items/Gems/UniqueSkillGemHeraldOfAsh
 ActiveSkillsCode
 herald_of_ash
 Version history /2 
 版本 Changes 
 1.0.0 - 灰燼之捷 ：現在於寶石等級 4-20 時，會如同將 30-49% 的溢出傷害作為火焰傷害造成點燃，而非以每秒 17.67-23% 的溢出傷害作為火焰傷害造成點燃。這不影響技能的基本功能，但修正了多個導致其點燃無法正常運作的問題。
 0.2.0 「冰晶」不再如「灰燼之捷」與「踐踏之鞋」的溢出傷害能觸發擊殺效果。
 「灰燼之捷」的爆炸範圍現在為 1.2 公尺（先前為 1 公尺）。
 現在「灰燼之捷」品質提供「+0-5% 的額外溢出傷害貢獻至基礎點燃傷害」，而不是之前的「若溢出傷害至少達到敵人最大生命的 0-2%，則點燃周圍的敵人」這種積極不利的加成。
 Supported By /198 
 火焰同調 階級: 1
 輔助任何會 擊中 的技能，使其 獲得 火焰 傷害，但造成更少 冰冷 和 閃電 傷害。
 灰燼之捷 
 擊退 階級: 3 (物品等級 33)
 輔助任何會 擊中 的技能，使其 擊退 目標。
 灰燼之捷 
 生命偷取 I 階級: 2 (物品等級 16)
 輔助會 擊中 的 攻擊 ，使其 物理 傷害 偷取 生命。
 灰燼之捷 
 生命偷取 II 階級: 3 (物品等級 33)
 輔助會 擊中 的 攻擊 ，使其 物理 傷害 偷取 生命。
 灰燼之捷 
 生命偷取 III 階級: 5 (物品等級 55)
 輔助 攻擊 技能，使其 物理 傷害可以 偷取 生命，且此方法獲得的 偷取 不會在滿血時被移除。
 灰燼之捷 
 火焰穿透 II 輔助任何會 擊中 敵人的技能，使 擊中 無視敵人的 火焰 抗性。
 灰燼之捷 
 流血 I 輔助任何會 擊中 目標的技能，有一定機率造成 流血 。
 灰燼之捷 
 流血 II 輔助任何會 擊中 目標的技能，有一定機率造成 流血 。
 灰燼之捷 
 流血 III 輔助任何會 擊中 目標的技能，使其造成 流血 。
 灰燼之捷 
 流血 IV 輔助任何會 擊中 的技能，使其對 流血 目標造成更多 近戰 物理 傷害，但自身無法造成 流血 。被輔助的技能也會在 擊中 時造成 切割 。
 灰燼之捷 
 犧牲 階級: 3 (物品等級 33)
 輔助 攻擊 ，使它們對處於 點燃 狀態的敵人造成額外 火焰 傷害，但使它們自身無法 點燃 敵人。
 灰燼之捷 
 野性殘暴 I 階級: 1
 輔助任何造成傷害的技能，犧牲所有其他 傷害類型 提高其 物理 傷害。
 灰燼之捷 
 野性殘暴 II 階級: 2 (物品等級 16)
 輔助任何造成傷害的技能，犧牲所有其他 傷害類型 提高其 物理 傷害。
 灰燼之捷 
 純粹殘暴 階級: 5 (物品等級 55)
 輔助任何造成傷害的技能，犧牲所有其他 傷害類型 來提升其 物理 傷害。
 灰燼之捷 
 處刑 I 階級: 1
 輔助任何會 擊中 的技能，使其對 貧血 目標造成更多傷害。
 灰燼之捷 
 處刑 II 階級: 4 (物品等級 45)
 輔助任何會 擊中 目標的技能，使其對 貧血 目標造成更多傷害。
 灰燼之捷 
 處刑 III 階級: 5 (物品等級 55)
 輔助任何會 擊中 目標的技能，使其對 貧血 目標造成更多傷害，且當你在 貧血狀態 時，會造成更多傷害。
 灰燼之捷 
 點燃 I 階級: 1
 輔助任何會 擊中 目標的技能，使其更容易施加 點燃 並使施加於其的 點燃 造成傷害的速度更加快速。
 灰燼之捷 
 點燃 II 階級: 3 (物品等級 33)
 輔助任何會 擊中 目標的技能，使其更容易施加 點燃 並使施加於其的 點燃 造成傷害的速度更加快速。
 灰燼之捷 
 點燃 III 階級: 5 (物品等級 55)
 輔助任何會 擊中 目標的技能，使其更容易 點燃 並使造成的 點燃 更快造成傷害。
 灰燼之捷 
 燒灼烈焰 I 階級: 2 (物品等級 16)
 輔助任何會 擊中 目標的技能，使 點燃 造成更高的傷害，但降低 擊中 造成的傷害。
 灰燼之捷 
 燒灼烈焰 II 階級: 3 (物品等級 33)
 輔助任何會 擊中 目標的技能，使 點燃 造成更高的傷害，但降低 擊中 造成的傷害。
 灰燼之捷 
 燒灼烈焰 III 階級: 4 (物品等級 45)
 輔助任何會 擊中 目標的技能，使其造成更多的 點燃 傷害，但更少 擊中 傷害。
 灰燼之捷 
 永恆烈焰 I 階級: 1
 輔助任何會 擊中 的技能，使其造成的 點燃 持續時間更長。
 灰燼之捷 
 永恆烈焰 II 階級: 3 (物品等級 33)
 輔助任何會 擊中 目標的技能，使其受到的 點燃 持續時間延長。
 灰燼之捷 
 煉獄 階級: 4 (物品等級 45)
 輔助任何會 擊中 目標的技能，使其造成 暴擊 時刷新 點燃 效果。
 灰燼之捷 
 攻其之弱 階級: 2 (物品等級 16)
 輔助任何會 擊中 的技能，使其對 護甲 遭破壞的目標造成更多傷害，但其本身無法 破壞護甲 。無法輔助會 消耗 護甲破壞 的技能。
 灰燼之捷 
 燃燒 階級: 3 (物品等級 33)
 輔助 攻擊 技能。擊殺被受輔助技能 點燃 的敵人時，會在短時間內為你的 攻擊 灌注 火焰 傷害。
 灰燼之捷 
 暈眩 I 階級: 2 (物品等級 16)
 輔助任何會 擊中 目標的技能，使其 暈眩 累積更快。
 灰燼之捷 
 暈眩 II 階級: 4 (物品等級 45)
 輔助任何會 擊中 目標的技能，使其 暈眩 累積更快。
 灰燼之捷 
 無情暈眩 階級: 5 (物品等級 55)
 輔助任何會 擊中 目標的技能，使其 暈眩 累積大幅加快但減少傷害。
 灰燼之捷 
 打破忍耐 階級: 2 (物品等級 16)
 輔助任何會 擊中 的技能，使其會根據目標的 強度 在 完全破壞 目標的 護甲 時有機率獲得一顆 耐力球 。
 灰燼之捷 
 護甲破壞者 I 階級: 1
 輔助任何技能，加強其 護甲破壞 效果。
 灰燼之捷 
 護甲破壞者 II 階級: 3 (物品等級 33)
 輔助任何技能，加強其 護甲破壞 效果。
 灰燼之捷 
 護甲爆破 階級: 1
 輔助會 擊中 的 攻擊 和 戰吼 ，使其 完全破壞 目標的 護甲 時觸發 火焰 爆炸。
 灰燼之捷 
 護甲內爆 階級: 3 (物品等級 33)
 輔助會造成 擊中 的 攻擊 和 戰吼 。當被輔助的技能 擊中 受到 完全破甲 的敵人時會 觸發 內爆，但會使其本身無法造成 護甲破壞 。無法輔助會 消耗 破甲 的技能。
 灰燼之捷 
 火焰曝曬 階級: 4 (物品等級 45)
 輔助任何會 擊中 的技能，使其施加 點燃 時造成 曝曬 。
 灰燼之捷 
 深度切割 I 階級: 3 (物品等級 33)
 輔助任何會 擊中 的技能，使其造成更少傷害，但造成更強力的 流血 。
 灰燼之捷 
 深度切割 II 階級: 5 (物品等級 55)
 輔助任何會 擊中 目標的技能，使其造成更少傷害，但造成更強效的 流血 。
 灰燼之捷 
 活力 I 階級: 1
 輔助 持續 的 增益效果 技能，使你在該技能啟動期間，可以獲得更多的生命回復。
 灰燼之捷 
 活力 II 階級: 4 (物品等級 45)
 輔助 持續 增益效果 的技能，使你在該技能啟動期間，可以獲得更多的生命回復。
 灰燼之捷 
```

## English

```text
SkillGemHeraldOfAsh "> 
 Herald of Ash 
 Attack 
 Buff , Persistent , AoE , Fire , Herald 
 Tier: 4 
 Level: (4 — 20) 
 Reservation: 30 Spirit 
 Requires: Level (10 — 90) , (21 — 157) Str 
 Requires: Any Martial Weapon 
 While active, enemies you sufficiently Overkill with non- Herald Attacks will cause an explosion that Ignites nearby enemies based on the Overkill damage dealt.
 Buff 
 Ignite surrounding enemies if Overkill damage is at least 20 % of enemy's maximum Life
 base deal no damage [1] 
 Additional Effects From Quality: 
 Buff grants (0 — 20) % increased Fire damage 
 Explosion 
 Always Ignites 
 Explosion radius is 1.2 metres
 Ignites as though dealing (33 — 49) % of
 Overkill damage as unscalable Fire damage
 replace main hand unarmed attack stats with nothing type [1] 
 Additional Effects From Quality: 
 Ignites as though dealing +(0 — 5) % of
 Overkill damage as unscalable Fire damage
 Buff grants (0 — 20) % increased Fire damage 
 Skills can be managed in the Skills Panel.
 Show hidden stats 
 Recommended Support Gems /5 
 Tier Gems 
 1 Fire Attunement , Eternal Flame I , Precision I 
 2 Searing Flame I , Herbalism I , Elemental Armament II 
 3 Magnified Area II , Searing Flame II , Deadly Herald 
 4 Searing Flame III , Fire Exposure , Precision II 
 5 Close Combat II , Fire Mastery 
 From /2
 Lament Amulet · Uncut Spirit Gem (Level 4) 
 Level Effect /37 
 Level Requires Level Str Ignites as though dealing 30 % of
 Overkill damage as unscalable Fire damage 
 4 10 21 33 
 5 14 28 34 
 6 18 35 35 
 7 22 41 36 
 8 26 48 37 
 9 31 57 38 
 10 36 65 39 
 11 41 74 40 
 12 46 82 41 
 13 52 92 42 
 14 58 103 43 
 15 64 113 44 
 16 66 116 45 
 17 72 126 46 
 18 78 137 47 
 19 84 147 48 
 20 90 157 49 
 21 50 
 22 51 
 23 52 
 24 53 
 25 54 
 26 55 
 27 56 
 28 57 
 29 58 
 30 59 
 31 60 
 32 61 
 33 62 
 34 63 
 35 64 
 36 65 
 37 66 
 38 67 
 39 68 
 40 69 
 Acronym
 Herald , Fire damage , Overkill damage , Ignite , Life 
 Id
 HeraldOfAsh
 BaseType 
 Herald of Ash
 Class 
 Skill Gems 
 TargetTypes
 Any
 Type
 Buff, Attack, Hit, HasReservation, CausesBurning, Area, Fire, Herald, OngoingSkill, Persistent, AttackInPlace, UseGlobalStats, NonWeaponAttack
 BuffIcon
 ItemType
 Metadata/Items/Gems/SkillGemHeraldOfAsh
 ActiveSkillsCode
 herald_of_ash
 Version history /2 
 Version Changes 
 1.0.0 - Herald of Ash : Now ignites as though dealing 30-49% of overkill Damage as Fire Damage at gem levels 4-20, rather than igniting for 17.67-23% of overkill damage as fire damage per second. This does not affect the basic functionality of the skill, but fixes a number of bugs that caused its ignites to not function properly.
 0.2.0 - Ice crystals can no longer apply on kill effects such as Herald of Ash and Trampletoe's overkill.
 - Herald of Ash's Explosion Radius is now 1.2 metres (previously 1).
 - Herald of Ash quality now provides "An additional +0-5% of Overkill damage contributes to base Ignite Damage", instead of the previous "Ignite surrounding enemies if Overkill damage is at least 0-2% of Enemy's Maximum Life" benefit that was actively detrimental.
 Supported By /198 
 Fire Attunement Tier: 1
 Supports any Skill that Hits , causing it to Gain Fire damage but deal less Cold and Lightning damage.
 Herald of Ash 
 Knockback Tier: 3 (Item Level 33)
 Supports any Skill that Hits , causing it to Knock Back targets.
 Herald of Ash 
 Life Leech I Tier: 2 (Item Level 16)
 Supports Attacks that Hit , causing their Physical damage to Leech Life.
 Herald of Ash 
 Life Leech II Tier: 3 (Item Level 33)
 Supports Attacks that Hit , causing their Physical damage to Leech Life.
 Herald of Ash 
 Life Leech III Tier: 5 (Item Level 55)
 Supports Attacks that Hit , causing their Physical damage to Leech Life and preventing Leech gained this way from being removed at full Life.
 Herald of Ash 
 Fire Penetration II Supports any Skill that Hits , making those Hits ignore the target's Fire resistance.
 Herald of Ash 
 Bleed I Supports any Skill that Hits , giving it a chance to inflict Bleeding .
 Herald of Ash 
 Bleed II Supports any Skill that Hits , giving it a chance to inflict Bleeding .
 Herald of Ash 
 Bleed III Supports any Skill that Hits , causing it to inflict Bleeding .
 Herald of Ash 
 Bleed IV Supports any Skill that Hits , causing it to deal more Melee Physical damage to Bleeding targets, but be unable to inflict Bleeding itself. Supported Skills also inflict Incision on Hit .
 Herald of Ash 
 Immolate Tier: 3 (Item Level 33)
 Supports Attacks , granting them extra Fire Damage against Ignited enemies but making them unable to Ignite enemies themselves.
 Herald of Ash 
 Brutality I Tier: 1
 Supports any Skill that deals damage, boosting its Physical damage at the expense of all other Damage Types .
 Herald of Ash 
 Brutality II Tier: 2 (Item Level 16)
 Supports any Skill that deals damage, boosting its Physical damage at the expense of all other Damage Types .
 Herald of Ash 
 Pure Brutality Tier: 5 (Item Level 55)
 Supports any Skill that deals damage, boosting its Physical damage at the expense of all other Damage Types .
 Herald of Ash 
 Execute I Tier: 1
 Supports any Skill that Hits , causing it to deal more damage against targets on Low Life .
 Herald of Ash 
 Execute II Tier: 4 (Item Level 45)
 Supports any Skill that Hits , causing it to deal more damage against targets on Low Life .
 Herald of Ash 
 Execute III Tier: 5 (Item Level 55)
 Supports any Skill that Hits , causing it to deal more damage against targets on Low Life , as well as dealing more damage while you are on Low Life .
 Herald of Ash 
 Ignite I Tier: 1
 Supports any Skill that Hits , making it more likely to Ignite and causing inflicted Ignites to deal their damage more quickly.
 Herald of Ash 
 Ignite II Tier: 3 (Item Level 33)
 Supports any Skill that Hits , making it more likely to Ignite and causing inflicted Ignites to deal their damage more quickly.
 Herald of Ash 
 Ignite III Tier: 5 (Item Level 55)
 Supports any Skill that Hits , making it more likely to Ignite and causing inflicted Ignites to deal their damage more quickly.
 Herald of Ash 
 Searing Flame I Tier: 2 (Item Level 16)
 Supports any Skill that Hits , causing inflicted Ignites to deal more damage but its Hits to deal less damage.
 Herald of Ash 
 Searing Flame II Tier: 3 (Item Level 33)
 Supports any Skill that Hits , causing inflicted Ignites to deal more damage but its Hits to deal less damage.
 Herald of Ash 
 Searing Flame III Tier: 4 (Item Level 45)
 Supports any Skill that Hits , causing inflicted Ignites to deal more damage but its Hits to deal less damage.
 Herald of Ash 
 Eternal Flame I Tier: 1
 Supports any Skill that Hits , causing its Ignites to last longer.
 Herald of Ash 
 Eternal Flame II Tier: 3 (Item Level 33)
 Supports any Skill that Hits , causing its Ignites to last longer.
 Herald of Ash 
 Inferno Tier: 4 (Item Level 45)
 Supports any Skill that Hits , causing it to refresh Ignites on Critical Hit .
 Herald of Ash 
 Exploit Weakness Tier: 2 (Item Level 16)
 Supports any Skill that Hits , causing it to deal more damage against targets with Broken Armour but preventing it from Breaking Armour itself. Cannot Support Skills that Consume Broken Armour .
 Herald of Ash 
 Combustion Tier: 3 (Item Level 33)
 Supports Attacks Skills. Killing an enemy Ignited by Supported Skills imbues your Attacks with Fire damage for a short time.
 Herald of Ash 
 Stun I Tier: 2 (Item Level 16)
 Supports any Skill that Hits , causing it to build up Stun more quickly.
 Herald of Ash 
 Stun II Tier: 4 (Item Level 45)
 Supports any Skill that Hits , causing it to build up Stun more quickly.
 Herald of Ash 
 Relentless Stun Tier: 5 (Item Level 55)
 Supports any Skill that Hits , causing it to build up Stun significantly more quickly, at the cost of damage.
 Herald of Ash 
 Break Endurance Tier: 2 (Item Level 16)
 Supports Skills that Hit , causing the Skill to have a chance based on the target's Power to grant an Endurance Charge when Fully Breaking target Armour .
 Herald of Ash 
 Armour Demolisher I Tier: 1
 Supports any Skill that Hits , causing Armour Break it inflicts to be stronger.
 Herald of Ash 
 Armour Demolisher II Tier: 3 (Item Level 33)
 Supports any Skill that Hits , causing Armour Break it inflicts to be stronger.
 Herald of Ash 
 Armour Explosion Tier: 1
 Supports Attacks and Warcries that Hit , causing them to Trigger a Fiery Explosion when they Fully Break an enemy's Armour .
 Herald of Ash 
 Armour Implosion Tier: 3 (Item Level 33)
 Supports Attacks and Warcries that Hit , causing them to Trigger an Implosion when they Hit an enemy with Fully Broken Armour but preventing it from Breaking Armour itself. Cannot Support Skills that Consume Broken Armour .
 Herald of Ash 
 Fire Exposure Tier: 4 (Item Level 45)
 Supports any Skill that Hits , causing it to inflict Exposure when it inflicts Ignite 
 Herald of Ash 
 Deep Cuts I Tier: 3 (Item Level 33)
 Supports any Skill that Hits , causing it to deal less damage but inflict more potent Bleeding .
 Herald of Ash 
 Deep Cuts II Tier: 5 (Item Level 55)
 Supports any Skill that Hits , causing it to deal less damage but inflict more potent Bleeding .
 Herald of Ash 
 Vitality I Tier: 1
 Supports Persistent Buff Skills, causing you to gain Life Regeneration while the Skill is active.
 Herald of Ash 
 Vitality II Tier: 4 (Item Level 45)
 Supports Persistent Buff Skills, causing you to gain Life Regeneration while the Skill is active.
 Herald of Ash 
 Herbalism I Tier: 2 (Item Level 16)
 Supports Persistent Buff Skills, causing you to gain increased Life recovery from Flasks while the Skill is active.
 Herald of Ash 
 Herbalism II Tier: 4 (Item Level 45)
 Supports Persistent Buff Skills, causing you to gain increased Life recovery from Flasks while the Skill is active.
 Herald of Ash 
 Cannibalism I Tier: 3 (Item Level 33)
 Supports Persistent Buff Skills, causing you to recover Life on kill while the Skill is active.
 Herald of Ash 
 Cannibalism II Tier: 4 (Item Level 45)
 Supports Persistent Buff Skills, causing you to recover Life on kill while the Skill is active.
 Herald of Ash 
 Compound Fracture Tier: 3 (Item Level 33)
 Supports Skills that Hit . Supported Skills Aggravate Bleeding on Hitting Heavily Stunned targets.
 Herald of Ash 
 Armour Break II Supports Skills that Hit , causing those Hits to Break Armour based on a portion of Physical damage dealt. On Fully Breaking Armour with Supported Skills, you have a chance to gain an Endurance Charge .
 Herald of Ash 
 Armour Break III Supports Skills that Hit , causing those Hits to Break Armour based on a portion of Physical damage dealt. On Fully Breaking Armour with Supported Skills, you have a chance to gain an Endurance Charge .
 Herald of Ash 
 Elemental Armament I Tier: 1
 Supports Attacks that Hit , causing them to deal more Elemental damage.
 Herald of Ash 
 Elemental Armament II Tier: 2 (Item Level 16)
 Supports Attacks that Hit , causing them to deal more Elemental damage.
 Herald of Ash 
 Elemental Confluence Tier: 5 (Item Level 55)
 Supports Attacks that Hit , causing them to deal more Elemental damage and to deal more damage for each Elemental Ailment on targets they Hit . Supported Skills cannot themselves inflict Elemental Ailments .
 Herald of Ash 
 Heft Tier: 5 (Item Level 55)
 Supports Skills which deal damage, increasing the maximum Physical damage of their Hits .
 Herald of Ash 
 Rusted Spikes Supports Skills which deal damage with Hits . When Supported Skills Pin a target, they also Aggravate Bleeding on that target.
 Herald of Ash 
 Thornskin I Tier: 2 (Item Level 16)
 Supports Persistent Buff Skills, causing you to deal increased Thorns damage while the Supported Skill is active.
 Herald of Ash 
 Thornskin II Tier: 4 (Item Level 45)
 Supports Persistent Buff Skills, causing you to deal increased Thorns damage while the Supported Skill is active.
 Herald of Ash 
 Direstrike I Tier: 2 (Item Level 16)
 Supports Persistent Buff Skills, causing you to deal increased Attack damage while on Low Life while the Supported Skill is active.
 Herald of Ash 
 Direstrike II Tier: 4 (Item Level 45)
 Supports Persistent Buff Skills, causing you to deal increased Attack damage while on Low Life while the Supported Skill is active.
 Herald of Ash 
 Cool Headed Tier: 3 (Item Level 33)
 Supports Persistent Buff Skills, causing Ignite applied to you to last for a shorter duration while the Supported Skill is active.
 Herald of Ash 
 Incision Supports Attacks that Hit . Supported Skills inflict Incision on Hit , which causes targets to be increasingly more likely to be inflicted with Bleeding . All Incision is removed from a target on inflicting it with Bleeding .
 Herald of Ash 
 Enduring Impact I Tier: 1
 Supports any Skill that Hits , giving it a chance to grant an Endurance Charge when causing a Heavy Stun . 
 Herald of Ash 
 Enduring Impact II Tier: 4 (Item Level 45)
 Supports any Skill that Hits , giving it a chance to grant an Endurance Charge when causing a Heavy Stun . 
 Herald of Ash 
 Xoph's Pyre Supports Skills that Hit , granting extra Chaos damage and causing Chaos damage to Contribute to Ignite .
 Herald of Ash 
 Uul-Netol's Embrace Supports Skills that Hit , granting extra Chaos damage and causing Chaos damage to Break Armour .
 Herald of Ash 
 Uhtred's Exodus Supports Skills which have levels, granting them many additional levels as long as no other Support Gems are Supporting the Skill.
 Herald of Ash 
 Uhtred's Omen Supports Skills which have levels, granting them many additional levels as long as exactly one other Support Gem is Supporting the Skill.
 Herald of Ash 
 Uhtred's Augury Supports Skills which have levels, granting them many additional levels as long as exactly two other Support Gems are Supporting the Skill.
 Herald of Ash 
 Amanamu's Tithe Supports any Skill that Hits , granting an Abyssal Monster Modifier when it Culls a target.
 Herald of Ash 
 Open Wound Tier: 1
 Supports Attacks that Hit , causing targets to take increased Physical damage from all sources while inflicted with Bleeding from those skills.
 Herald of Ash 
 Open Wound II Tier: 5 (Item Level 55)
 Supports Attacks that Hit , increasing the duration of Bleeding they inflict and making targets take increased Physical damage from all sources for as long as that Bleeding lasts.
 Herald of Ash 
 Sevira's Devotion Supports Attacks that Hit , triggering Blood Nova from the struck enemy.
 Herald of Ash 
 Breaking Pin Tier: 1
 Supports any Skill that Hits , causing targets Pinned by Supported Skills to also have their Armour Broken when Hit .
 Herald of Ash 
 Inner Rage Tier: 5 (Item Level 55)
 Supports Attacks , causing them to grant Rage when Consuming Darkness .
 Herald of Ash 
 Heightened Accuracy I Tier: 1
 Supports Attacks that Hit , causing them to gain Accuracy .
 Herald of Ash 
 Heightened Accuracy II Tier: 3 (Item Level 33)
 Supports Attacks that Hit , causing them to gain Accuracy , and never miss against targets on full Life.
 Herald of Ash 
 Lightning Attunement Tier: 1
 Supports any Skill that Hits , causing it to Gain Lightning damage but deal less Cold and Fire damage.
 Herald of Ash 
 Surprise Attack Tier: 2 (Item Level 16)
 Supports any Skill that Hits , causing it to Blind on Hit against targets on full life.
 Herald of Ash 
 Blinding Potency Tier: 5 (Item Level 55)
 Supports any Skill that Hits , causing Blind it inflicts to have increased effect.
 Herald of Ash 
 Shock Tier: 1
 Supports any Skill that Hits , making it more likely to Shock .
 Herald of Ash 
 Poison I Supports any Skill that Hits , giving it a chance to Poison targets.
 Herald of Ash 
 Poison II Supports any Skill that Hits , giving it a chance to Poison targets.
 Herald of Ash 
 Poison III Supports any Skill that Hits , giving it a chance to Poison targets and causing it to inflict more powerful Poisons against Bleeding targets.
 Herald of Ash 
 Maim Tier: 2 (Item Level 16)
 Supports Attacks that Hit , causing them to Maim targets.
 Herald of Ash 
 Lasting Shock Tier: 2 (Item Level 16)
 Supports any Skill that Hits or inflicts Shock , causing its Shocks to be inflicted less often but last longer.
 Herald of Ash 
 Close Combat I Tier: 3 (Item Level 33)
 Supports Attacks that Hit , causing them to deal more damage to targets based on how close they are to you.
 Herald of Ash 
 Close Combat II Tier: 5 (Item Level 55)
 Supports Attacks that Hit , causing them to deal more damage to targets based on how close they are to you.
 Herald of Ash 
 Overamplification Tier: 4 (Item Level 45)
 Supports any Skill that Hits , making its Shocks more effective but reflecting them back to you as well.
 Herald of Ash 
 Neural Overload Tier: 3 (Item Level 33)
 Supports any Skill that Hits . Nearby targets are marked when they are Primed for Electrocution , and hitting a marked target with a Supported Skill will Electrocute them.
 Herald of Ash 
 Corrosion Tier: 1
 Supports any Skill that Hits , causing Poison it applies to also Break target Armour . Cannot Support Skills that Consume Fully Broken Armour .
 Herald of Ash 
 Bursting Plague Tier: 2 (Item Level 16)
 Supports any Skill that Hits , causing enemies it Poisons to gain Plague over time and explode in a Plague Burst on death. Cannot Support Skills used by Minions .
 Herald of Ash 
 Electrocute Tier: 2 (Item Level 16)
 Supports any Skill that Hits , causing its Lightning damage to Electrocute targets.
 Herald of Ash 
 Eonyr's Thunder Supports any Skill that Hits , causing its Lightning damage to Electrocute targets but preventing it from inflicting Shock . Targets slain while Electrocuted by Supported Skills explode, dealing a percentage of their maximum Life as Lightning damage.
 Herald of Ash 
 Deadly Herald Tier: 3 (Item Level 33)
 Supports Herald Skills, causing them to deal more damage.
 Herald of Ash 
 Lockdown Supports any Skill that Hits , causing any Pin buildup it inflicts to be stronger the closer the target is to you.
 Herald of Ash 
 Pin Tier: 1
 Supports any Skill that Hits , allowing its Physical damage to Pin targets but making it unable to Stun .
 Herald of Ash 
 Pin II Supports any Skill that Hits , allowing its Physical damage to Pin targets but making it unable to Stun , as well as granting Critical Hit Chance against Immobilised targets.
 Herald of Ash 
 Pin III Supports any Skill that Hits , allowing its Physical damage to Pin targets but making it unable to Stun . Pin buildup caused by Supported Skill is lessened, but Pin duration is significantly longer.
 Herald of Ash 
 Bounty Tier: 2 (Item Level 16)
 Supports any Skill that Hits , causing enemies it kills to grant Flask and Charm charges.
 Herald of Ash 
 Bounty II Supports any Skill that Hits , causing enemies it kills to grant more Flask and Charm charges.
 Herald of Ash 
 Mana Bounty Supports any Skill that Hits , causing enemies it kills to grant more Mana Flask charges.
 Herald of Ash 
 Life Bounty Supports any Skill that Hits , causing enemies it kills to grant more Life Flask charges.
 Herald of Ash 
 Life Drain Tier: 1
 Supports any Skill that Hits , causing you to recover Life when it Culls a target.
 Herald of Ash 
 Soul Drain Tier: 3 (Item Level 33)
 Supports any Skill that Hits , causing you to recover Mana when it Culls a target.
 Herald of Ash 
 Escalating Poison Tier: 1
 Supports any Skill that Hits , allowing it to inflict an extra Poison on targets but shortening the duration of those Poisons .
 Herald of Ash 
 Lightning Exposure Tier: 4 (Item Level 45)
 Supports any Skill that Hits , causing it to inflict Exposure when it inflicts Shock .
 Herald of Ash 
 Deadly Poison I Tier: 2 (Item Level 16)
 Supports any Skill that Hits , causing it to deal less damage but inflict more potent Poison .
 Herald of Ash 
 Deadly Poison II Tier: 4 (Item Level 45)
 Supports any Skill that Hits , causing it to deal less damage but inflict more potent Poison .
 Herald of Ash 
 Swift Affliction I T
```
