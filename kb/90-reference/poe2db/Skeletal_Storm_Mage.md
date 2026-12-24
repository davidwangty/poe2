# 骷髏風暴法師 / Skeletal Storm Mage

> 來源 https://poe2db.tw/tw/Skeletal_Storm_Mage · 擷取 2026-12-24T04:07:19.778Z

**說明:** 啟動以召喚復甦的骷髏風暴法師，可經由號令命其對陣亡的骷髏所在處施放閃電風暴。

**Description:** Activate to summon Reviving Skeletal Storm Mages that can call down a lightning strike on dead Skeletons on Command.

## 繁中內容

```text
SkillGemSkeletalStormMage "> 
 骷髏風暴法師 
 召喚物 
 持續 , 閃電 , 不死族 
 階級: 11 
 等級: (11 — 20) 
 保留: (42 — 39) 精魂 
 需求: 等級 (41 — 90) , (74 — 157) 智慧 
 啟動以召喚 復甦 的骷髏風暴法師，可經由 號令 命其對陣亡的骷髏所在處施放閃電風暴。
 召喚物資訊 
 display minion monster type [2] 
 display statset no hit damage [1] 
 is resummoning minion [1] 
 skeletal graft buff effect magnitude [20] 
 來自品質的額外效果： 
 召喚物 獲得等同於其最大生命 (0 — 20) %的額外最大 能量護盾 
 增加 (0 — 20) %召喚物施法速度 
 命令 
 消耗: (59 — 155) 魔力 
 base deal no damage [1] 
 can perform skill while moving [1] 
 minions do not move to skill target [1] 
 movement speed +% final while performing action [-50] 
 movement speed acceleration +% per second while performing action [160] 
 movement speed while performing action locked duration % [50] 
 skill is command [1] 
 死寂風暴 
 冷卻時間: 5.00 秒 
 施放時間: 2.00 秒 
 暴擊 率: 10.00% 
 閃電落於區域內陣亡的骷髏，在其周圍創造出 感電地面 。
 可以在技能面板管理技能。
 Skeletal Storm Mage
 Show hidden stats Open Video 
 Recommended Support Gems /5 
 階級 寶石 
 1 閃電同調 , 感電 , 精準破壞 
 2 出價 I , 元素穿透 , 放大增幅 
 3 豢養狂熱 I , 召集 , 審慎 
 4 豢養狂熱 II , 超載增幅 , 出價 II 
 5 連鎖 III , 閃電專精 , 主人之令 
 來自 /1
 未切割的技能寶石（等級 11） 
 Level Effect /30 
 等級 Requires 等級 智慧 魔力 Minion Level 
 11 41 74 42 22 
 12 46 82 42 24 
 13 52 92 40 26 
 14 58 103 40 28 
 15 64 113 40 30 
 16 66 116 40 32 
 17 72 126 39 34 
 18 78 137 39 36 
 19 84 147 39 38 
 20 90 157 39 40 
 21 38 42 
 22 38 44 
 23 38 46 
 24 38 48 
 25 38 50 
 26 37 52 
 27 37 54 
 28 37 56 
 29 37 58 
 30 37 60 
 31 36 62 
 32 36 64 
 33 36 66 
 34 36 68 
 35 36 70 
 36 35 72 
 37 35 74 
 38 35 76 
 39 35 78 
 40 35 80 
 關鍵字
 感電 , 指令 
 Id
 SkeletalStormMage
 BaseType 
 骷髏風暴法師
 Class 
 技能寶石 
 TargetTypes
 任何
 Type
 召喚物, 召喚物爆炸, 創造召喚物, CreatesUndeadMinion, CreatesSkeletonMinion, 消耗保留, Persistent, MultipleReservation, 閃電, CommandableMinion
 ItemType
 Metadata/Items/Gems/SkillGemSkeletalStormMage
 ActiveSkillsCode
 summon_skeleton_storm_mage
 Version history /3 
 版本 Changes 
 1.0.0 - 骷髏風暴法師 ：現在擁有增加 20% 召喚物施放速度（原為 30%）。
 - 骷髏風暴法師現在賦予「增加 20% 魔力回復率」（原為「增加 25% 法術傷害」）。
 - 屬於不死怪物類別的召喚物技能新增了不死類型。目前包含：殭屍復甦、靈魂水晶、召喚骷髏縱火者、召喚骷髏巨獸、召喚骷髏牧師、召喚骷髏霜寒法師、召喚骷髏掠奪者、召喚骷髏狙擊手、召喚幽魂、召喚骷髏風暴法師、召喚骷髏戰士和屍術矢。
 0.3.0 - 骷髏風暴法師 ：命令技能「死亡風暴」現在在等級11–20時造成154–551至873–3121閃電傷害（原為128–459至727–2600）。弩箭與感電地面的半徑現在為2公尺（原為1.8）。投射物現在在所有等級下可連鎖2次（原為2–4次）。
 0.2.0 現在「骷髏風暴法師」的連鎖次數會隨寶石等級提升，等級 20 可達 +4 次（先前所有等級皆為 +2 次）。
 Supported By /237 
 火焰同調 階級: 1
 輔助任何會 擊中 的技能，使其 獲得 火焰 傷害，但造成更少 冰冷 和 閃電 傷害。
 骷髏風暴法師召喚物 
 效率 I 階級: 1
 輔助任何擁有消耗的技能，使其使用所需的消耗減少。無法輔助保留 精魂 的技能。
 骷髏風暴法師召喚物 號令：{0} 死寂風暴 
 效率 II 階級: 4 (物品等級 45)
 輔助任何技能，使其使用消耗減少。無法輔助保留 精魂 的技能。
 骷髏風暴法師召喚物 號令：{0} 死寂風暴 
 擊退 階級: 3 (物品等級 33)
 輔助任何會 擊中 的技能，使其 擊退 目標。
 骷髏風暴法師召喚物 
 火焰穿透 II 輔助任何會 擊中 敵人的技能，使 擊中 無視敵人的 火焰 抗性。
 骷髏風暴法師召喚物 
 流血 I 輔助任何會 擊中 目標的技能，有一定機率造成 流血 。
 骷髏風暴法師召喚物 
 流血 II 輔助任何會 擊中 目標的技能，有一定機率造成 流血 。
 骷髏風暴法師召喚物 
 流血 III 輔助任何會 擊中 目標的技能，使其造成 流血 。
 骷髏風暴法師召喚物 
 流血 IV 輔助任何會 擊中 的技能，使其對 流血 目標造成更多 近戰 物理 傷害，但自身無法造成 流血 。被輔助的技能也會在 擊中 時造成 切割 。
 骷髏風暴法師召喚物 
 野性殘暴 I 階級: 1
 輔助任何造成傷害的技能，犧牲所有其他 傷害類型 提高其 物理 傷害。
 骷髏風暴法師召喚物 
 野性殘暴 II 階級: 2 (物品等級 16)
 輔助任何造成傷害的技能，犧牲所有其他 傷害類型 提高其 物理 傷害。
 骷髏風暴法師召喚物 
 純粹殘暴 階級: 5 (物品等級 55)
 輔助任何造成傷害的技能，犧牲所有其他 傷害類型 來提升其 物理 傷害。
 骷髏風暴法師召喚物 
 肉盾 I 階級: 1
 輔助會創造可被傷害之 召喚物 的技能，使其造成和承受更少傷害。
 骷髏風暴法師召喚物 
 肉盾 II 階級: 3 (物品等級 33)
 輔助會創造可被傷害之 召喚物 的技能，使其造成和承受更少傷害。
 骷髏風暴法師召喚物 
 布魯特斯的腦 輔助創造 召喚物 的技能，使那些 召喚物 無法造成或承受傷害。無法輔助創造無法被傷害的 召喚物 的技能。
 骷髏風暴法師召喚物 
 煉獄軍團 I 階級: 2 (物品等級 16)
 輔助創造可被傷害之 召喚物 的技能，使其和附近目標 點燃 。 點燃 的傷害根據被輔助 召喚物 的生命而定。
 骷髏風暴法師召喚物 
 煉獄軍團 II 階級: 5 (物品等級 55)
 輔助創造可被傷害之 召喚物 的技能，使其和附近目標 點燃 。 點燃 的傷害根據被輔助 召喚物 的生命而定。
 骷髏風暴法師召喚物 
 煉獄軍團 III 輔助創造可被傷害之 召喚物 的技能，使其和附近目標 點燃 。 點燃 的傷害根據被輔助 召喚物 的生命而定。
 骷髏風暴法師召喚物 
 活栓 階級: 2 (物品等級 16)
 輔助任何技能，使其的魔力消耗轉換為消耗生命。無法輔助保留 精魂 的技能。
 骷髏風暴法師召喚物 號令：{0} 死寂風暴 
 阿特路伊的出血 輔助任何技能，使其一部分的魔力消耗轉換為消耗生命。被輔助的技能會 獲得 相當於部分生命消耗的額外 物理 傷害。無法輔助保留 精魂 的技能。
 骷髏風暴法師召喚物 號令：{0} 死寂風暴 
 處刑 I 階級: 1
 輔助任何會 擊中 的技能，使其對 貧血 目標造成更多傷害。
 骷髏風暴法師召喚物 
 處刑 II 階級: 4 (物品等級 45)
 輔助任何會 擊中 目標的技能，使其對 貧血 目標造成更多傷害。
 骷髏風暴法師召喚物 
 處刑 III 階級: 5 (物品等級 55)
 輔助任何會 擊中 目標的技能，使其對 貧血 目標造成更多傷害，且當你在 貧血狀態 時，會造成更多傷害。
 骷髏風暴法師召喚物 
 縮短持續時間 I 階級: 1
 輔助任何具持續時間的技能，縮短其持續時間。
 骷髏風暴法師召喚物 死寂風暴 
 縮短持續時間 II 階級: 3 (物品等級 33)
 輔助任何具持續時間的技能，縮短其持續時間。
 骷髏風暴法師召喚物 死寂風暴 
 延長持續時間 I 階級: 1
 輔助任何具持續時間的技能，延長其持續時間。
 骷髏風暴法師召喚物 死寂風暴 
 延長持續時間 II 階級: 3 (物品等級 33)
 輔助任何具持續時間的技能，延長其持續時間。
 骷髏風暴法師召喚物 死寂風暴 
 點燃 I 階級: 1
 輔助任何會 擊中 目標的技能，使其更容易施加 點燃 並使施加於其的 點燃 造成傷害的速度更加快速。
 骷髏風暴法師召喚物 
 點燃 II 階級: 3 (物品等級 33)
 輔助任何會 擊中 目標的技能，使其更容易施加 點燃 並使施加於其的 點燃 造成傷害的速度更加快速。
 骷髏風暴法師召喚物 
 點燃 III 階級: 5 (物品等級 55)
 輔助任何會 擊中 目標的技能，使其更容易 點燃 並使造成的 點燃 更快造成傷害。
 骷髏風暴法師召喚物 
 燒灼烈焰 I 階級: 2 (物品等級 16)
 輔助任何會 擊中 目標的技能，使 點燃 造成更高的傷害，但降低 擊中 造成的傷害。
 骷髏風暴法師召喚物 
 燒灼烈焰 II 階級: 3 (物品等級 33)
 輔助任何會 擊中 目標的技能，使 點燃 造成更高的傷害，但降低 擊中 造成的傷害。
 骷髏風暴法師召喚物 
 燒灼烈焰 III 階級: 4 (物品等級 45)
 輔助任何會 擊中 目標的技能，使其造成更多的 點燃 傷害，但更少 擊中 傷害。
 骷髏風暴法師召喚物 
 永恆烈焰 I 階級: 1
 輔助任何會 擊中 的技能，使其造成的 點燃 持續時間更長。
 骷髏風暴法師召喚物 
 永恆烈焰 II 階級: 3 (物品等級 33)
 輔助任何會 擊中 目標的技能，使其受到的 點燃 持續時間延長。
 骷髏風暴法師召喚物 
 煉獄 階級: 4 (物品等級 45)
 輔助任何會 擊中 目標的技能，使其造成 暴擊 時刷新 點燃 效果。
 骷髏風暴法師召喚物 
 攻其之弱 階級: 2 (物品等級 16)
 輔助任何會 擊中 的技能，使其對 護甲 遭破壞的目標造成更多傷害，但其本身無法 破壞護甲 。無法輔助會 消耗 護甲破壞 的技能。
 骷髏風暴法師召喚物 
 暈眩 I 階級: 2 (物品等級 16)
 輔助任何會 擊中 目標的技能，使其 暈眩 累積更快。
 骷髏風暴法師召喚物 
 暈眩 II 階級: 4 (物品等級 45)
 輔助任何會 擊中 目標的技能，使其 暈眩 累積更快。
 骷髏風暴法師召喚物 
 無情暈眩 階級: 5 (物品等級 55)
 輔助任何會 擊中 目標的技能，使其 暈眩 累積大幅加快但減少傷害。
 骷髏風暴法師召喚物 
 打破忍耐 階級: 2 (物品等級 16)
 輔助任何會 擊中 的技能，使其會根據目標的 強度 在 完全破壞 目標的 護甲 時有機率獲得一顆 耐力球 。
 骷髏風暴法師召喚物 
 護甲破壞者 I 階級: 1
 輔助任何技能，加強其 護甲破壞 效果。
 骷髏風暴法師召喚物 
 護甲破壞者 II 階級: 3 (物品等級 33)
 輔助任何技能，加強其 護甲破壞 效果。
 骷髏風暴法師召喚物 
 盛怒鍛造 I 階級: 4 (物品等級 45)
 輔助任何由自身使用或 觸發 的傷害技能，使其消耗 盛怒 來造成更多傷害。如果你的 盛怒 不足，則無法獲得傷害加成。
 骷髏風暴法師召喚物 
 盛怒鍛造 II 階級: 5 (物品等級 55)
 輔助任何由自身使用或 觸發 的傷害技能，使其消耗 盛怒 來造成更多傷害。有一定機率在不消耗 盛怒 下，仍視為已消耗而獲得效益。如果你的 盛怒 不足以消耗，則無法獲得傷害加成。
 骷髏風暴法師召喚物 
 火焰曝曬 階級: 4 (物品等級 45)
 輔助任何會 擊中 的技能，使其施加 點燃 時造成 曝曬 。
 骷髏風暴法師召喚物 
 深度切割 I 階級: 3 (物品等級 33)
 輔助任何會 擊中 的技能，使其造成更少傷害，但造成更強力的 流血 。
 骷髏風暴法師召喚物 
 深度切割 II 階級: 5 (物品等級 55)
 輔助任何會 擊中 目標的技能，使其造成更少傷害，但造成更強效的 流血 。
 骷髏風暴法師召喚物 
 破裂累積 階級: 3 (物品等級 33)
 輔助會 擊中 的技能。被輔助的技能 擊中 沉重暈眩 的目標時，會 加劇 其身上的 流血 。
 骷髏風暴法師召喚物 
 護甲破壞 II 輔助會 擊中 目標的技能，使 擊中 根據造成 物理傷害 的一部分造成 護甲破壞 。以被輔助的技能 完全破甲 時，你有機率會獲得一顆 耐力球 。
 骷髏風暴法師召喚物 
 護甲破壞 III 輔助會 擊中 目標的技能，使 擊中 根據造成 物理傷害 的一部分造成 護甲破壞 。以被輔助的技能 完全破甲 時，你有機率獲得一顆 耐力球 。
 骷髏風暴法師召喚物 
 分量 階級: 5 (物品等級 55)
 輔助造成傷害的技能，提高其 擊中 的最大 物理 傷害。
 骷髏風暴法師召喚物 
 銹蝕尖刺 輔助 擊中 時會造成傷害的技能。當被輔助的技能 釘身 一名目標時，也會 加劇 該目標的 流血 。
 骷髏風暴法師召喚物 
 調製 I 階級: 2 (物品等級 16)
 輔助由自身使用且會 擊中 的技能。被輔助的技能會消耗一定百分比的最大生命 藥劑 充能，並根據消耗的生命 藥劑 充能來造成更強力的 流血 效果。
 骷髏風暴法師召喚物 
 調製 II 階級: 4 (物品等級 45)
 輔助由自身使用且會 擊中 的技能。被輔助的技能會消耗一定百分比的最大生命 藥劑 充能，並根據消耗的生命 藥劑 充能來造成更強力的 流血 效果。
 骷髏風暴法師召喚物 
 持續地面 I 階級: 2 (物品等級 16)
 輔助會生成地面的技能，使生成的地面持續時間大幅延長。
 骷髏風暴法師召喚物 死寂風暴 
 持續地面 II 階級: 5 (物品等級 55)
 輔助會生成地面的技能，使生成的地面持續時間大幅延長，且只會在其持續時間結束後消失。
 骷髏風暴法師召喚物 死寂風暴 
 持續地面 III 輔助會生成地面的技能，使生成的地面持續時間大幅延長，同時降低受其影響目標的 冷卻時間恢復率 。被輔助的技能生成的地面只有在其持續時間結束後才會消失。
 骷髏風暴法師召喚物 死寂風暴 
 無畏 輔助任何會 擊中 的技能。未保持靜止不動一段時間，被輔助的技能便無法使用，但你保持靜止的時間越久，其傷害便會逐漸增加。無法輔助具有冷卻時間，或另一種使用 條件 的技能。
 骷髏風暴法師召喚物 
 堅忍衝擊 I 階級: 1
 輔助任何會 擊中 的技能，使其有機會在造成 沉重暈眩 時獲得一個 耐力球 。 
 骷髏風暴法師召喚物 
 堅忍衝擊 II 階級: 4 (物品等級 45)
 輔助任何會 擊中 的技能，使其有機會在造成 沉重暈眩 時獲得一個 耐力球 。 
 骷髏風暴法師召喚物 
 索伏的燃焰 輔助會造成 傷害型擊中 的技能，賦予其額外 混沌 傷害，並使 混沌 傷害 貢獻 至 點燃 。
 骷髏風暴法師召喚物 
 烏爾尼多的擁抱 輔助會造成 傷害型擊中 的技能，賦予其額外 混沌 傷害，並使 混沌 傷害可以 護甲破壞 。
 骷髏風暴法師召喚物 
 烏特雷的出走 輔助擁有等級的技能，若被輔助的技能沒有搭配其他輔助寶石，則賦予其許多額外等級。
 骷髏風暴法師召喚物 號令：{0} 死寂風暴 
 烏特雷的徵兆 輔助可升級的技能，若被輔助的技能恰好搭配一顆其他輔助寶石，則賦予其額外等級。無法輔助無等級的技能。
 骷髏風暴法師召喚物 號令：{0} 死寂風暴 
 烏特雷的占卜術 輔助可升級的技能，若被輔助的技能恰好搭配兩顆其他輔助寶石，則賦予其額外等級。無法輔助無等級的技能。
 骷髏風暴法師召喚物 號令：{0} 死寂風暴 
 阿姆那姆的稅賦 輔助任何會 擊中 目標的技能，使其的 撲殺 一名目標時賦予你一條深淵怪物詞綴。
 骷髏風暴法師召喚物 
 壓倒性狂怒 階級: 3 (物品等級 33)
 輔助由你自身使用或 觸發 的傷害與 戰吼 技能。使用被輔助的技能對目標造成 沉重暈眩 時，你的傷害會在短時間內附帶 物理 傷害。
 骷髏風暴法師召喚物 
 碎釘破身 階級: 1
 輔助任何會造成 擊中 的技能。當受到被輔助技能 釘身 的目標被 擊中 時，也會 破壞其護甲 。
 骷髏風暴法師召喚物 
 閃電同調 階級: 1
 輔助任何會 擊中 的技能，使其 獲得 閃電 傷害，但造成更少 冰冷 和 火焰 傷害。
 骷髏風暴法師召喚物 
 奇襲 階級: 2 (物品等級 16)
 輔助任何會 擊中 的技能，使其 擊中 時 致盲 滿血的目標。
 骷髏風暴法師召喚物 
 致盲強度 階級: 5 (物品等級 55)
 輔助任何會 擊中 敵人的技能，增加其施加的 致盲 效果。
 骷髏風暴法師召喚物 
 連鎖 I 階級: 1
 輔助 投射物 技能和任何其它會 連鎖 的技能，使其造成額外 連鎖 次數。
 骷髏風暴法師召喚物 
 連鎖 II 階級: 2 (物品等級 16)
 輔助 投射物 技能和任何其它會 連鎖 的技能，使其造成額外 連鎖 次數。
 骷髏風暴法師召喚物 
 連鎖 III 階級: 5 (物品等級 55)
 輔助 投射物 技能和任何其它會 連鎖 的技能，使其造成額外 連鎖 次數。
 骷髏風暴法師召喚物 
 感電 階級: 1
 輔助任何會 擊中 目標的技能，使其更容易施加 感電 。
 骷髏風暴法師召喚物 
 中毒 I 輔助任何會 擊中 的技能，有一定機率使目標 中毒 。
 骷髏風暴法師召喚物 
 中毒 II 輔助任何會 擊中 的技能，有一定機率使目標 中毒 。
 骷髏風暴法師召喚物 
 中毒 III 輔助任何會 擊中 的技能，有一定機率使目標 中毒 ，並對 流血 的目標造成更強力的 中毒 。
 骷髏風暴法師召喚物 
 持續感電 階級: 2 (物品等級 16)
 輔助任何會 擊中 目標或造成 感電 的技能，使其 感電 的頻率較低，但持續時間更長。
 骷髏風暴法師召喚物 
 氣勢 階級: 2 (物品等級 16)
 輔助任何由自身使用的傷害技能，若在使用技能時移動足夠的距離，則技能會造成更多傷害。傳送不會被計入移動的距離。
 骷髏風暴法師召喚物 
 恢復 I 階級: 2 (物品等級 16)
 輔助由你自身使用、非立即、且擁有冷卻時間的技能，給予其在冷卻時間內的使用次數。
 死寂風暴 
 恢復 II 階級: 4 (物品等級 45)
 輔助由你自身使用、非立即、且擁有冷卻時間的技能，給予其在冷卻時間內的使用次數。
 死寂風暴 
 恢復 III 階級: 5 (物品等級 55)
 輔助會由你自己使用、非即時且具有冷卻時間的技能，賦予該冷卻時間額外的使用次數，並使該技能在使用且進入冷卻時恢復你的生命。
 死寂風暴 
 超載增幅 階級: 4 (物品等級 45)
 輔助任何會 擊中 目標的技能，提升其 感電 效果但也會反射給你。
 骷髏風暴法師召喚物 
 神經超載 階級: 3 (物品等級 33)
 輔助任何會 擊中 的技能。當附近目標 可觸電 時會被標記，以被輔助的技能擊中被標記的目標會對其造成 觸電 。
 骷髏風暴法師召喚物 
 腐蝕 階級: 1
 輔助任何會 擊中 的技能，造成 中毒 並且會 破壞 目標的 護甲 。無法輔助會 消耗 完全 護甲 破壞的技能。
 骷髏風暴法師召喚物 
 爆裂瘟疫 階級: 2 (物品等級 16)
 輔助任何會 擊中 的技能，使其造成 中毒 的目標會隨時間經過累積疫源，並在死亡時引起疫源爆發。無法輔助由 召喚物 使用的技能。
 骷髏風暴法師召喚物 
 電刑 階級: 2 (物品等級 16)
 輔助任何會 擊中 的技能，使被輔助技能造成的 閃電 傷害可以施加 觸電 。
 骷髏風暴法師召喚物 
 伊歐涅的雷霆 輔助任何會 擊中 的技能，使被輔助技能造成的 閃電 傷害可以施加 觸電 ，但無法施加 感電 。於 觸電 時被擊殺的目標會爆炸，造成等同於一部分生命的 閃電 傷害。
 骷髏風暴法師召喚物 
 封鎖 輔助任何會 擊中 的技能，當目標與你的距離越近，技能造成的 釘身 累積更高。
 骷髏風暴法師召喚物 
 機動性 階級: 3 (物品等級 33)
 輔助移動時可使用的技能，讓你在使用時移動得更快。
 號令：{0} 
 釘身 階級: 1
 輔助任何會 擊中 目標的技能，使其 物理 傷害可以 釘身 ，但無法再 暈眩 目標。
 骷髏風暴法師召喚物 
 釘身 II 輔助任何會 擊中 目標的技能，使其 物理 傷害可以 釘身 ，但無法再 暈眩 目標，同時賦予對於 受禁錮 目標的 暴擊率 。
 骷髏風暴法師召喚物 
 釘身 III 輔助任何會 擊中 目標的技能，使其 物理 傷害可以 釘身 ，但無法再 暈眩 目標。被輔助的技能的 釘身 累積會減少，但 釘身 持續時間大幅延長。
 骷髏風暴法師召喚物 
 懸賞 階級: 2 (物品等級 16)
 輔助任何會 擊中 目標的技能，使其擊殺的目標也會賦予 藥劑 和 護符 充能。
 骷髏風暴法師召喚物 
 懸賞 II 輔助任何會 擊中 目標的技能，使得擊殺的目標也會賦予更多 藥劑 和 護符 充能。
 骷髏風暴法師召喚物 
 魔力恩惠 輔助會 擊中 目標的技能，使其擊殺的目標賦予更多的魔力藥劑充能。
 骷髏風暴法師召喚物 
 生命恩惠 輔助會 擊中 目標的技能，使其擊殺的目標賦予更多的生命藥劑充能。
 骷髏風暴法師召喚物 
 生命吸取 階級: 1
 輔助任何會 擊中 的技能，在 撲殺 目標時恢復生命。
 骷髏風暴法師召喚物 
 魂魄吸取 階級: 3 (物品等級 33)
 輔助任何會 擊中 的技能，在 撲殺 目標時恢復魔力。
 骷髏風暴法師召喚物 
 亢奮 階級: 1
 輔助由自身使用或 觸發 的傷害性技能。使用被輔助的技能對目標造成 感電 或 觸電 時，會使你在短時間內以 閃電 灌注自身的傷害。
 骷髏風暴法師召喚物 
 遞增之毒 階級: 1
 輔助任何會 擊中 的技能，使其能在目標身上施加額外一層[中毒]，但會縮短 中毒 的持續時間。
 骷髏風暴法師召喚物 
 閃電曝曬 階級: 4 (物品等級 45)
 輔助任何會 擊中 的技能，使其施加 感電 時造成 曝曬 。
 骷髏風暴法師召喚物 
 致命毒藥 I 階級: 2 (物品等級 16)
 輔助任何會 擊中 的技能，使其造成更少傷害，但造成更強力的 中毒 。
 骷髏風暴法師召喚物 
 致命毒藥 II 階級: 4 (物品等級 45)
 輔助任何會 擊中 的技能，使其造成更少傷害，但造成更強效的 中毒 。
 骷髏風暴法師召喚物 
 極速苦痛 I 階級: 1
 輔助任何造成傷害的技能，使其造成更多持續傷害，但縮短其持續時間。
 骷髏風暴法師召喚物 
 極速苦痛 II 階級: 3 (物品等級 33)
 輔助任何造成傷害的技能，使其造成更多持續傷害，但縮短其持續時間。
 骷髏風暴法師召喚物 
 迅疾苦痛 階級: 5 (物品等級 55)
 輔助任何造成傷害的技能，使效果持續時間少於一秒的技能造成更多非 異常狀態 的持續傷害。
 骷髏風暴法師召喚物 
 緩速強度 階級: 1
 輔助任何技能，使得施加的 緩速 效果更強。
 骷髏風暴法師召喚物 死寂風暴 
 冷卻時間恢復 I 階級: 3 (物品等級 33)
 輔助具冷卻時間的技能，增加其 冷卻時間恢復率 速度。無法輔助由 召喚物 使用的技能。
 死寂風暴 
 冷卻時間恢復 II 階級: 4 (物品等級 45)
 輔助具冷卻時間的技能，增加其 冷卻時間恢復率 速度。無法輔助由 召喚物 使用的技能。
 死寂風暴 
 風暴之鏈 輔助 投射物 技能以及可 連鎖 的技能。當最初 擊中 一名 感電 的目標時，被輔助的技能必定會 連鎖 ，但被輔助的技能本身無法施加 感電 。無法輔助不會 連鎖 的技能。
 骷髏風暴法師召喚物 
 疾病 輔助會 擊中 的技能，使被輔助的技能造成 流血 的基礎機率改為套用至 中毒 的基礎機率，並使 中毒 的基礎機率改為套用至 流血 機率。
 骷髏風暴法師召喚物 
 憐憫 輔助由自身使用或 觸發 、會造成 傷害性擊中 的技能。若你在施加被輔助的技能時有 異常狀態 ，輔助技能便會造成更強的對應 異常狀態 ，同時移除其對你造成的 異常狀態 。
 骷髏風暴法師召喚物 
 偷襲 輔助會造成傷害性 擊中 的技能。被輔助的技能對被 致盲 的目標更容易造成 暴擊 ，並會對被 致盲 的目標造成更高的 暴擊 傷害，但本身無法造成 致盲 。
 骷髏風暴法師召喚物 
 審慎 階級: 3 (物品等級 33)
 輔助可在移動期間使用的技能，使你在使用時移動較慢，但賦予更多傷害作為交換。
 號令：{0} 
 混合劑 輔助任何會 擊中 的技能。由這些 擊中 造成的 流血 對 中毒 目標具有更強的效果，且由被輔助的技能對 流血 目標造成的 中毒 具有更強的效果。
 骷髏風暴法師召喚物 
 能量抑制 階級: 2 (物品等級 16)
 輔助由你自己使用或 觸發 的任何技能，若你擁有 能量球 ，則會使其造成更多傷害，但會防止其消耗 能量球 。無法輔助需要 能量球 才能使用的技能。
 骷髏風暴法師召喚物 死寂風暴 
 凍結怨恨 階級: 2 (物品等級 16)
 輔助會 擊中 的技能，使其在對 冰凍 目標造成 致命一擊 時 觸發 寒冰碎片 。無法輔助由 召喚物 或 圖騰 使用的技能。
 骷髏風暴法師召喚物 
 神主的掌握 輔助 投射物 和任何可以 連鎖 的技能，使他們 連鎖 更多次。
 骷髏風暴法師召喚物 
 托沃的寧靜 輔助會造成 傷害型擊中 的技能，賦予其額外 混沌 傷害，並使 混沌 傷害 貢獻 至 冰凍累積 。
 骷髏風暴法師召喚物 
 萊基亞塔的流動 輔助會造成 傷害型擊中 的技能，使其 擊中 將目標 元素抗性 視為顛倒。
 骷髏風暴法師召喚物 
 阿茲里的不耐 輔助由自身使用、且具有冷卻時間的技能，大幅增加其 冷卻時間恢復率 速度，但使用時會使你失去生命、魔力和能量護盾。無法輔助 主要 、 持續 、或是由 召喚物 使用的技能。
 死寂風暴 
 特卡蒂的憤怒 輔助會 擊中 的技能。你的 盛怒 越高，被輔助的技能施加的 中毒 造成傷害的速度越快。
 骷髏風暴法師召喚物 
 艾爾卡莉之慾 輔助任何可以 擊中 目標的技能，目標身上越多 中毒 效果，使其造成的傷害逐漸提高。
 骷髏風暴法師召喚物 
 放大增幅 階級: 2 (物品等級 16)
 輔助任何會 擊中 目標的技能，使其 感電 更加有效。
 骷髏風暴法師召喚物 
 活靶 階級: 3 (物品等級 33)
 輔助任何會造成 擊中 的技能。被輔助技能 釘身 的目標在受到 釘身 期間增加承受的 物理 傷害。
 骷髏風暴法師召喚物 
 冰冷同調 階級: 1
 輔助任何會 擊中 的技能，使其 獲得 冰冷 傷害，但造成更少 火焰 和 閃電 傷害。
 骷髏風暴法師召喚物 
 增幅光環 I 階級: 1
 輔助任何有範圍效果的技能，使其範圍擴大。
 骷髏風暴法師召喚物 死寂風暴 
 增幅光環 II 階級: 3 (物品等級 33)
 輔助任何有範圍效果的技能，使其範圍擴大。
 骷髏風暴法師召喚物 死寂風暴 
 超暴擊 階級: 3 (物品等級 33)
 輔助任何會 擊中 敵人的技能，使其 暴擊 造成更多傷害，但降低 暴擊 率。
 骷髏風暴法師召喚物 
 歐辛的誓言 輔助任何會 擊中 敵人的技能，使其 魔力偷取 基於 元素 傷害而不是 物理 傷害。
 骷髏風暴法師召喚物 
 混沌同調 階級: 3 (物品等級 33)
 輔助會 擊中 敵人的技能，使其 獲得 混沌 傷害，但消耗更多魔力。
 骷髏風暴法師召喚物 
 疾速施法 I 階級: 1
 輔助 法術 ，使其施法速度加快。
 骷髏風暴法師召喚物 死寂風暴 
 疾速施法 II 階級: 4 (物品等級 45)
 輔助 法術 ，使其施放得更快。
 骷髏風暴法師召喚物 死寂風暴 
 變形疾速施法 階級: 5 (物品等級 55)
 輔助 法術 ，使你過去8秒每施展一個不同 法術 ，使其施放得更快。
 骷髏風暴法師召喚物 死寂風暴 
 集中範圍 階級: 1
 輔助任何有範圍效果的技能，使該範圍變得更小，但其造成的任何範圍傷害更高。
 骷髏風暴法師召喚物 死寂風暴 
 元素軍隊 階級: 1
 輔助會創造 召喚物 的技能，提高這些 召喚物 的元素 抗性 。
 骷髏風暴法師召喚物 
 霜咬 I 階級: 1
 輔助由你自身使用或 觸發 的傷害性技能與 戰吼 。使用被輔助技能 冰凍 目標時，會獲得一個短暫以 冰冷 灌注你傷害的 增益 。
 骷髏風暴法師召喚物 
 霜咬 II 階級: 3 (物品等級 33)
 輔助由你自身使用或 觸發 的傷害性技能與 戰吼 。使用被輔助技能 冰凍 目標時，會獲得一個短暫以 冰冷 灌注你傷害的 增益 。
 骷髏風暴法師召喚物 
 冰凍 階級: 2 (物品等級 16)
 輔助任何會 擊中 的技能，使其能更有效地 冰凍 目標。
 骷髏風暴法師召喚物 
 精準破壞 階級: 1
 輔助 擊中 目標的 法術 ，提升其傷害，但無法造成 暴擊 。
 骷髏風暴法師召喚物 
 元素專注 階級: 3 (物品等級 33)
 輔助任何會 擊中 目標的技能，使其造成更高的 元素傷害 ，但無法造成 元素異常狀態 。
 骷髏風暴法師召喚物 
 燐火 階級: 2 (物品等級 16)
 輔助任何會 擊中 目標的技能，在短暫延遲後將其造成的 點燃 擴散 至附近的目標。
 骷髏風暴法師召喚物 
 秘能波動 階級: 1
 輔助你自己施放的 法術 ，追蹤你施放法術所消耗的魔力。消耗足夠的魔力時，會獲得魔力回復和施法速度爆發。
 骷髏風暴法師召喚物 死寂風暴 
 凋零之觸 階級: 1
 輔助任何會 擊中 的技能，使其有一定機率在 擊中 時為目標施加 凋零 。
 骷髏風暴法師召喚物 
 擴展 階級: 5 (物品等級 55)
 輔助由你自身施放的 法術 ，使其隨時間獲得 封印 。施放時會破除 封印 ，增加效果範圍。無法輔助 引導 技能、具有冷卻時間的技能，或已會獲得 封印 的技能。
 骷髏風暴法師召喚物 
 豢養狂熱 I 階級: 3 (物品等級 33)
 輔助會創造可被傷害之 召喚物 的技能，使其造成和承受更多傷害。
 骷髏風暴法師召喚物 
 豢養狂熱 II 階級: 4 (物品等級 45)
 輔助會創造可被傷害之 召喚物 的技能，使其造成和承受更多傷害。
 骷髏風暴法師召喚物 
 冰霜匯聚 階級: 2 (物品等級 16)
 輔助任何會 擊中 目標的技能，使其在 冰凍 目標周圍創造出數道 冰緩地面 。
 骷髏風暴法師召喚物 
 電擊虹吸 輔助任何會 擊中 的技能，使其擊殺 感電 目標時恢復 能量護盾 。
 骷髏風暴法師召喚物 
 感電傳導 I 階級: 2 (物品等級 16)
 輔助任何會 擊中 的技能，使你在 感電 一名目標時，有一定機率同時 感電 附近的目標。
 骷髏風暴法師召喚物 
 感電傳導II 輔助任何會 擊中 的技能，使你在 感電 一名目標時，有一定機率同時 感電 附近的目標。總是 感電 濕透 的目標。
 骷髏風暴法師召喚物 
 深度冰凍 階級: 1
 輔助任何會 擊中 目標的技能，使其造成的 冰凍 持續時間延長。
 骷髏風暴法師召喚物 
 精髓收割 階級: 3 (物品等級 33)
 輔助生成 復甦 的 持續 召喚物 的技能。當那些 召喚物 陣亡時，你會 補償 最大魔力一定百分比的魔力。
 骷髏風暴法師召喚物 
 精確暴擊 輔助任何會 擊中 目標的技能，使其較常 暴擊 ，但造成更少的 暴擊 傷害。
 骷髏風暴法師召喚物 
 霜火 階級: 3 (物品等級 33)
 輔助任何會 擊中 的技能，在 點燃 一名 冰凍 目標時 消耗 所有 冰凍 ，以強化該 點燃 的效果。無法輔助會 消耗 冰凍 或 點燃 的技能。
 骷髏風暴法師召喚物 
 烈風暴 階級: 3 (物品等級 33)
 輔助任何會 擊中 目標的技能。受到被輔助的技能 感電 的目標，在承受 點燃 造成的 火焰 傷害時，會承受額外 閃電 傷害。
 骷髏風暴法師召喚物 
 刺骨冰霜 I 階級: 3 (物品等級 33)
 輔助任何會 擊中 的技能，使其對 冰凍 的目標造成更多傷害，但消耗其 冰凍 狀態。無法輔助本身就已經會 消耗 冰凍 的技能。
 骷髏風暴法師召喚物 
 刺骨冰霜 II 階級: 5 (物品等級 55)
 輔助任何會 擊中 的技能，使其對 冰凍 的目標造成更多傷害但消耗他們的 冰凍 狀態，並改為 冰緩 他們。無法輔助本身就已經會消耗 冰凍 的技能。
 骷髏風暴法師召喚物 
 元素解放 階級: 3 (物品等級 33)
 輔助任何會 擊中 的 法術 ，使其擊中時 消耗 元素異常狀態 並觸發元素解放。無法輔助由 召喚物 使用、或是本身就已經會 消耗 元素異常狀態 的技能。
 骷髏風暴法師召喚物 
 沙漏 階級: 1
 輔助任何由自身使用的傷害技能，使其造成的傷害大幅提升，但冷卻時間延長。無法輔助已具有冷卻時間的技能。
 骷髏風暴法師召喚物 
 火熱死寂 階級: 2 (物品等級 16)
 輔助會造成 擊中 的任何技能，使其造成 點燃 的目標在死亡時有機率發生爆炸。
 骷髏風暴法師召喚物 
 魔力閃焰 階級: 2 (物品等級 16)
 輔助任何會 擊中 目標的技能，使其 暴擊 觸發魔力閃焰。魔力閃焰會消耗你的魔力並造成 火焰 傷害。
 骷髏風暴法師召喚物 
 弱點感知 階級: 1
 輔助任何會 擊中 的技能，使其會對滿血的目標施加 暴擊弱點 。
 骷髏風暴法師召喚物 
 復仇之靈 階級: 2 (物品等級 16)
 輔助會創造可被傷害之 召喚物 的技能，使其 貧血 時劇烈的爆炸。
 骷髏風暴法師召喚物 
 召喚物契約 I 階級: 1
 輔助由自身使用的傷害技能，使用時自你的 召喚物 汲取生命來強化技能傷害。只有在擁有生命值足夠、可以承受該汲取量的 召喚物 時才會生效。
 骷髏風暴法師召喚物 
 召喚物契約 II 階級: 4 (物品等級 45)
 輔助由自身使用的傷害技能，使用時自你的 召喚物 汲取生命來強化技能傷害。只有在擁有生命值足夠、可以承受該汲取量的 召喚物 時才會生效。
 骷髏風暴法師召喚物 
 臨終恐息 階級: 1
 輔助會創造 復甦 召喚物 的技能，使這些 召喚物 在承受致命傷害時仍可持續戰鬥，並在短暫延遲後死亡。
 骷髏風暴法師召喚物 
 特克羅德的復仇 輔助創造出 持續 召喚物 的技能，使這些 召喚物 在承受致命傷害時仍可持續戰鬥，並在一小段時間後死亡。進入此狀態時，被輔助的技能的 召喚物 獲得 噬魂者 及瞬間加速。
 骷髏風暴法師召喚物 
 冰冷曝曬 階級: 4 (物品等級 45)
 輔助任何會 擊中 的技能，使其施加 冰凍 時造成 曝曬 。
 骷髏風暴法師召喚物 
 閃電專精 階級: 5 (物品等級 55)
 輔助 閃電 技能，使其獲得一等額外等級。不能輔助沒有等級的技能。
 骷髏風暴法師召喚物 死寂風暴 
 召喚物專精 階級: 5 (物品等級 55)
 輔助 召喚物 技能，使其獲得一等額外等級。不能輔助沒有等級的技能。
 骷髏風暴法師召喚物 
 獻祭羔羊 I 階級: 1
 輔助會創造 召喚物 的技能，讓能夠以 召喚物 為目標的技能在情況允許時優先以被輔助的技能的 召喚物 而不是其他 召喚物 為目標。
 骷髏風暴法師召喚物 
 獻祭羔羊 II 階級: 3 (物品等級 33)
 輔助能創造 召喚物 的技能，讓能夠以 召喚物 為目標的技能在情況允許時優先以被輔助的技能的 召喚物 而不是其他 召喚物 為目標，並使其總是視為可引爆。
 骷髏風暴法師召喚物 
 強力曝曬 階級: 2 (物品等級 16)
 輔助會對目標造成 曝曬 的技能，提高該施加 曝曬 的效果。
 骷髏風暴法師召喚物 死寂風暴 
 細思施法 階級: 2 (物品等級 16)
 輔助會 擊中 目標和由自身施放的 法術 技能，犧牲施法速度來提高傷害。
 骷髏風暴法師召喚物 死寂風暴 
 崛起風暴 階級: 2 (物品等級 16)
 輔助會造成傷害的技能，使其在過去8秒內根據使用的每一種不同 元素 類型的技能，提高被輔助的技能所造成的 元素傷害 。不能輔助 召喚物 技能。
 骷髏風暴法師召喚物 
 提取 階級: 3 (物品等級 33)
 輔助會造成 傷害性擊中 的 法術 技能。使用被輔助的 法術 時會令你 犧牲 一部分生命，以獲得額外的 混沌 傷害。
 骷髏風暴法師召喚物 
 廣闊區域 階級: 1
 輔助所有由自身使用的技能，使它的效果範圍大幅增加，但是冷卻時間延長。
 骷髏風暴法師召喚物 
 切除 輔助所有由自身使用的技能，使造成 暴擊 的機率大幅增加，但是冷卻時間延長。
 骷髏風暴法師召喚物 
 咒怨 輔助所有由自身使用的技能，使造成 異常狀態 的機率大幅增加，但是冷卻時間延長。
 骷髏風暴法師召喚物 
 極盛 I 階級: 1
 輔助 法術 技能。你的魔力高於最大魔力的 90% 時使用，被輔助的技能會造成更多傷害。無法輔助由 召喚物 使用的技能。
 骷髏風暴法師召喚物 
 極盛 II 階級: 3 (物品等級 33)
 輔助 法術 技能。 使用時若你的魔力高於最大魔力的 90%，被輔助的技能會造成更多傷害。無法輔助由 召喚物 使用的技能。
 骷髏風暴法師召喚物 
 出價 I 階級: 2 (物品等級 16)
 輔助 召喚物 技能。被輔助的 召喚物 造成更多傷害，且 號令 技能的 冷卻時間恢復率 增加。
 骷髏風暴法師召喚物 號令：{0} 
 出價 II 階級: 4 (物品等級 45)
 輔助 召喚物 技能。被輔助的 召喚物 造成更多傷害，且 號令 技能的 冷卻時間恢復率 增加。
 骷髏風暴法師召喚物 號令：{0} 
 主人之令 階級: 5 (物品等級 55)
 輔助 召喚物 技能。被輔助的 召喚物 對 號令 技能的 冷卻時間恢復率 大幅增加。
 骷髏風暴法師召喚物 號令：{0} 
 誡命 輔助帶有 號令 技能的 召喚物 。被輔助的 召喚物 使用的 號令 技能有大幅提高的冷卻恢復速度，但非 號令 技能不會造成傷害。
 骷髏風暴法師召喚物 
 骨片 階級: 2 (物品等級 16)
 骷髏風暴法師召喚物 
 精神錯亂 階級: 4 (物品等級 45)
 輔助由自身使用、可造成傷害的技能。被輔助的技能會獲得一個等同於其魔力消耗的 能量護盾 消耗，並且造成更多非 異常狀態 的持續傷害。
 骷髏風暴法師召喚物 死寂風暴 
 瀆神 階級: 1
 輔助由自身的技能。被輔助的技能在使用時會消耗一具 屍體 ，以造成更多 混沌 傷害。
 骷髏風暴法師召喚物 號令：{0} 死寂風暴 
 全境瀆神 階級: 5 (物品等級 55)
 輔助由自身的技能。被輔助的技能在使用時會消耗一具 屍體 ，以造成更多 混沌 傷害。
 骷髏風暴法師召喚物 號令：{0} 死寂風暴 
 冰淞 階級: 3 (物品等級 33)
 輔助由自身使用且會 擊中 目標的技能。當你摧毀 冰晶 時，被輔助的技能會 獲得 等同於其傷害一定百分比的 冰冷 傷害。
 骷髏風暴法師召喚物 
 激怒 階級: 2 (物品等級 16)
 輔助 擊中 目標時可造成傷害的技能，使被輔助的技能的所有傷害 獲得 來源改為被視為 獲得 額外 冰冷 傷害。
 骷髏風暴法師召喚物 
 發狂召喚物 階級: 4 (物品等級 45)
 輔助會召喚 復甦 召喚物 的 召喚物 技能。被輔助的 召喚物 若 近期 被 復甦 ，造成的傷害則會大幅提高。
 骷髏風暴法師召喚物 
 死凍邊緣 階級: 4 (物品等級 45)
 輔助召喚 復甦 召喚物 的 召喚物 技能。被輔助且最近曾 復甦 的 召喚物 會受到死亡冰寒之力的強化。
 骷髏風暴法師召喚物 
 死亡行進 階級: 2 (物品等級 16)
 輔助會召喚 復甦 召喚物 的技能。被輔助的 召喚物 在死亡時，會為附近的 友方 召喚物 恢復生命，並為這些 召喚物 移除 異常狀態 。
 骷髏風暴法師召喚物 
 仙饌蜜酒 I 階級: 2 (物品等級 16)
 輔助由自身使用且會 擊中 的技能。被輔助的技能會消耗一定百分比的最大魔力 藥劑 充能，且每消耗一點魔力 藥劑 充能，便會 獲得 一定傷害百分比的額外 閃電 傷害。
 骷髏風暴法師召喚物 
 仙饌蜜酒 II 階級: 3 (物品等級 33)
 輔助由自身使用且會 擊中 的技能。被輔助的技能會消耗一定百分比的最大魔力 藥劑 充能，且每消耗一點魔力 藥劑 充能，便會 獲得 一定傷害百分比的額外 閃電 傷害。
 骷髏風暴法師召喚物 
 易爆 輔助由自身使用、且會 擊中 的技能。被輔助的技能 暴擊 時會賦予 易爆 。
 骷髏風暴法師召喚物 
 召集 階級: 3 (物品等級 33)
 輔助會召喚 不死族 召喚物 的技能。被輔助的 不死族 召喚物 會根據你已召喚的每一不同種類的 復甦 召喚物 而造成更多傷害。
 骷髏風暴法師召喚物 
 巨大召喚物 階級: 4 (物品等級 45)
 輔助會召喚 持續 召喚物 的技能。被輔助的 召喚物 更加龐大、具有更多生命，且會造成更多傷害，但消耗的 精魂 大幅增加。
 骷髏風暴法師召喚物 
 宣洩 已禁用，什麼都不會做。
 骷髏風暴法師召喚物 號令：{0} 死寂風暴 
 靜電震盪 階級: 3 (物品等級 33)
 輔助會 擊中 的技能。以被輔助的技能 擊中 一名目標並使其 感電 或 觸電 時會 觸發 靜電震盪，使該目標成為 閃電 傷害的來源，向周朝目標持續發射脈衝。
 骷髏風暴法師召喚物 
 進逼地面 階級: 2 (物品等級 16)
 輔助能創造地表的技能，讓那些地面隨時間經過而擴大，直至達到大小限制。
 骷髏風暴法師召喚物 死寂風暴 
 活體閃電 I 階級: 2 (物品等級 16)
 輔助會 擊中 的技能。當這些技能以 擊中 造成 閃電 傷害時，會 觸發 活體閃電以召喚數道活體閃電，並多次使用 對應 的活體電光技能。目標不會直接與這些閃電交戰，且可以穿過它們。無法輔助由 召喚物 使用的技能。
 骷髏風暴法師召喚物 
 活體閃電 II 階級: 4 (物品等級 45)
 輔助會 擊中 的技能。當這些技能以 擊中 造成 閃電 傷害時，會 觸發 活體閃電以召喚數道活體閃電，並多次使用 對應 的活體電光技能。目標不會直接與這些閃電交戰，且可以穿過它們。無法輔助由 召喚物 使用的技能。
 骷髏風暴法師召喚物 
 磁化電極 階級: 3 (物品等級 33)
 輔助會 擊中 的技能。當被輔助的技能 擊中 一名位於其他 被感電 或 觸電 目標周圍的目標時，會觸發電極裂隙，將周遭目標不斷吸入， 阻礙 他們並每隔一段時間造成 閃電 傷害。
 骷髏風暴法師召喚物 
 艾許的光芒 輔助會造成 傷害型擊中 的技能，賦予其額外 混沌 傷害，並使 混沌 傷害 貢獻 至 感電 。
 骷髏風暴法師召喚物 
 阿茲里的呼喚 [DNT-UNUSED] Supports Spells you use yourself which Hit targets. On Critical Hit with Supported Spells , Trigger Atziri's Storm at the location of the nearest target.
 骷髏風暴法師召喚物 死寂風暴 
 柯戈的繩索 輔助 可命令的召喚物 ，使你與被輔助的 召喚物 在你 號令 他們時獲得 不潔之力 。
 骷髏風暴法師召喚物 號令：{0} 
 瓦拉什塔的祝福 輔助任何可以造成傷害的技能，使其根據過去幾秒內所使用的不同 號令 技能數量造成更多傷害。無法輔助由 召喚物 使用的技能。
 骷髏風暴法師召喚物 
 仲裁者的燃灼 輔助 火焰 法術 技能。以被輔助的技能 點燃 時，有一定機率獲得 元素統治者 。
 骷髏風暴法師召喚物 
 殺戮渴望 I 階級: 1
 輔助由你自身使用且會造成 擊中 的任何技能。使用被輔助的技能 撲殺 被 感電 或 觸電 的目標時，在短時間內賦予你 閃電 傷害。
 骷髏風暴法師召喚物 
 殺戮渴望II 階級: 3 (物品等級 33)
 輔助由你自身使用且會造成 擊中 的任何技能。使用被輔助的技能 撲殺 被 感電 或 觸電 的目標時，在短時間內賦予你 閃電 傷害與提高 感電 機率。
 骷髏風暴法師召喚物 
 雷鳴湍流 階級: 1
 輔助會 擊中 的技能。以被輔助的技能 感電 或 觸電 一名目標時會 觸發 雷鳴湍流，向周遭 濕透 的目標發射 連鎖 閃電 投射物 。
 骷髏風暴法師召喚物 
 易碎鎧甲 階級: 3 (物品等級 33)
 輔助任何會 擊中 的技能。以受輔助技能 冰凍 目標會使其承受的 物理 傷害造成 護甲破壞 。以被輔助技能 完全破壞護甲 同時也會增加其承受來自 擊中 的 冰冷 傷害。
 骷髏風暴法師召喚物 
 實用魔法 階級: 3 (物品等級 33)
 輔助會 擊中 的技能。以被輔助的技能 沉重暈眩 目標時會在持續時間造成更多 法術 傷害。
 骷髏風暴法師召喚物 
 實用魔法 II 輔助會 擊中 的技能。以被輔助的技能 沉重暈眩 目標時會在持續時間造成更多 法術 傷害。
 骷髏風暴法師召喚物 
 燃焰暴擊 階級: 4 (物品等級 45)
 輔助自身使用且會 擊中 目標的技能。以被輔助的技能 暴擊 時會在一段時間內以 火焰 傷害強化你的所有 攻擊 。
 骷髏風暴法師召喚物 
 震盪法術 階級: 4 (物品等級 45)
 輔助會 擊中 目標的 法術 。被輔助的技能以 物理 傷害 暴擊 目標時會施加 目眩 。
 骷髏風暴法師召喚物 
 元素穿透 輔助任何會 擊中 的技能，使這些 擊中 穿透 目標的 元素 抗性。
 骷髏風暴法師召喚物 
 釘身 階級: 2 (物品等級 16)
 輔助任何會 擊中 目標的技能，使其施加的 釘身 持續更久。
 骷髏風暴法師召喚物 
 緩行 階級: 3 (物品等級 33)
 輔助由你自身使用的技能，使周遭目標在使用技能時被略為 緩速 。
 骷髏風暴法師召喚物 號令：{0} 死寂風暴 
 觸電延長 階級: 3 (物品等級 33)
 輔助會造成 擊中 的任何技能，使其施加的 觸電 持續時間更長，並對目標施加 電斥 疊層，以提高其受到的 閃電傷害 。
 骷髏風暴法師召喚物 
 瑟薇拉的怨恨 輔助任何會 擊中 的技能，使其 消耗 目標身上的 冰凍 狀態以施加 腐化之血 。無法輔助本身已會 消耗 冰凍 的技能。
 骷髏風暴法師召喚物 
 禁忌祭者
```

## English

```text
SkillGemSkeletalStormMage "> 
 Skeletal Storm Mage 
 Minion 
 Persistent , Lightning , Undead 
 Tier: 11 
 Level: (11 — 20) 
 Reservation: (42 — 39) Spirit 
 Requires: Level (41 — 90) , (74 — 157) Int 
 Activate to summon Reviving Skeletal Storm Mages that can call down a lightning strike on dead Skeletons on Command .
 Minion Info 
 display minion monster type [2] 
 display statset no hit damage [1] 
 is resummoning minion [1] 
 skeletal graft buff effect magnitude [20] 
 Additional Effects From Quality: 
 Minions gain (0 — 20) % of their maximum Life as Extra maximum Energy Shield 
 (0 — 20) % increased Minion Cast Speed 
 Command 
 Cost: (59 — 155) Mana 
 base deal no damage [1] 
 can perform skill while moving [1] 
 minions do not move to skill target [1] 
 movement speed +% final while performing action [-50] 
 movement speed acceleration +% per second while performing action [160] 
 movement speed while performing action locked duration % [50] 
 skill is command [1] 
 Death Storm 
 Cooldown Time: 5.00 s 
 Cast Time: 2.00 sec 
 Critical Hit Chance: 10.00% 
 Lightning bolts strike all fallen Skeletons in the area, creating Shocked Ground around them.
 Skills can be managed in the Skills Panel.
 Show hidden stats Open Video 
 Recommended Support Gems /5 
 Tier Gems 
 1 Lightning Attunement , Shock , Controlled Destruction 
 2 Bidding I , Elemental Penetration , Amplification 
 3 Feeding Frenzy I , Muster , Deliberation 
 4 Feeding Frenzy II , Overamplification , Bidding II 
 5 Chain III , Lightning Mastery , Master's Will 
 From /1
 Uncut Skill Gem (Level 11) 
 Level Effect /30 
 Level Requires Level Int Mana Minion Level 
 11 41 74 42 22 
 12 46 82 42 24 
 13 52 92 40 26 
 14 58 103 40 28 
 15 64 113 40 30 
 16 66 116 40 32 
 17 72 126 39 34 
 18 78 137 39 36 
 19 84 147 39 38 
 20 90 157 39 40 
 21 38 42 
 22 38 44 
 23 38 46 
 24 38 48 
 25 38 50 
 26 37 52 
 27 37 54 
 28 37 56 
 29 37 58 
 30 37 60 
 31 36 62 
 32 36 64 
 33 36 66 
 34 36 68 
 35 36 70 
 36 35 72 
 37 35 74 
 38 35 76 
 39 35 78 
 40 35 80 
 Acronym
 Shock , Command 
 Id
 SkeletalStormMage
 BaseType 
 Skeletal Storm Mage
 Class 
 Skill Gems 
 TargetTypes
 Any
 Type
 Minion, MinionsCanExplode, CreatesMinion, CreatesUndeadMinion, CreatesSkeletonMinion, HasReservation, Persistent, MultipleReservation, Lightning, CommandableMinion
 ItemType
 Metadata/Items/Gems/SkillGemSkeletalStormMage
 ActiveSkillsCode
 summon_skeleton_storm_mage
 Version history /3 
 Version Changes 
 1.0.0 - Skeletal Storm Mage : Now has 20% Increased Minion Cast Speed (previously 30%).
 - Skeletal Storm Mage s now grant 20% increased Mana Regeneration Rate (previously 25% increased Spell Damage).
 0.3.0 - Skeletal Storm Mage: Command: Death Storm now deals 154-551 to 873-3121 Lightning Damage at Gem levels 11-20 (previously 128-459 to 727-2600). Bolt and Shocked Ground radius is now 2 metres (previously 1.8). Projectiles now Chain 2 times at all Gem levels (previously 2-4).
 0.2.0 - Skeletal Storm Mage chain count now scales up with minion gem level, up to +4 Chains at Gem level 20 (previously +2 at all levels).
 Supported By /237 
 Fire Attunement Tier: 1
 Supports any Skill that Hits , causing it to Gain Fire damage but deal less Cold and Lightning damage.
 Skeletal Storm Mage Minion 
 Efficiency I Tier: 1
 Supports any Skill with a cost, making it cost less to use. Cannot Support Skills which reserve Spirit .
 Skeletal Storm Mage Minion Command: {0} Death Storm 
 Efficiency II Tier: 4 (Item Level 45)
 Supports any Skill with a cost, making it cost less to use. Cannot Support Skills which reserve Spirit .
 Skeletal Storm Mage Minion Command: {0} Death Storm 
 Knockback Tier: 3 (Item Level 33)
 Supports any Skill that Hits , causing it to Knock Back targets.
 Skeletal Storm Mage Minion 
 Fire Penetration II Supports any Skill that Hits , making those Hits ignore the target's Fire resistance.
 Skeletal Storm Mage Minion 
 Bleed I Supports any Skill that Hits , giving it a chance to inflict Bleeding .
 Skeletal Storm Mage Minion 
 Bleed II Supports any Skill that Hits , giving it a chance to inflict Bleeding .
 Skeletal Storm Mage Minion 
 Bleed III Supports any Skill that Hits , causing it to inflict Bleeding .
 Skeletal Storm Mage Minion 
 Bleed IV Supports any Skill that Hits , causing it to deal more Melee Physical damage to Bleeding targets, but be unable to inflict Bleeding itself. Supported Skills also inflict Incision on Hit .
 Skeletal Storm Mage Minion 
 Brutality I Tier: 1
 Supports any Skill that deals damage, boosting its Physical damage at the expense of all other Damage Types .
 Skeletal Storm Mage Minion 
 Brutality II Tier: 2 (Item Level 16)
 Supports any Skill that deals damage, boosting its Physical damage at the expense of all other Damage Types .
 Skeletal Storm Mage Minion 
 Pure Brutality Tier: 5 (Item Level 55)
 Supports any Skill that deals damage, boosting its Physical damage at the expense of all other Damage Types .
 Skeletal Storm Mage Minion 
 Meat Shield I Tier: 1
 Supports Skills which create damageable Minions , making those Minions both take and deal less damage.
 Skeletal Storm Mage Minion 
 Meat Shield II Tier: 3 (Item Level 33)
 Supports Skills which create damageable Minions , making those Minions both take and deal less damage.
 Skeletal Storm Mage Minion 
 Brutus' Brain Supports Skills which create damageable Minions , causing those Minions to be unable to take or deal damage.
 Skeletal Storm Mage Minion 
 Infernal Legion I Tier: 2 (Item Level 16)
 Supports Skills which create damageable Minions , causing them and targets near them to Ignite . The damage of the Ignite is based on the Life of the Supported Minion .
 Skeletal Storm Mage Minion 
 Infernal Legion II Tier: 5 (Item Level 55)
 Supports Skills which create damageable Minions , causing them and targets near them to Ignite . The damage of the Ignite is based on the Life of the Supported Minion .
 Skeletal Storm Mage Minion 
 Infernal Legion III Supports Skills which create damageable Minions , causing them and targets near them to Ignite . The damage of the Ignite is based on the Life of the Supported Minion .
 Skeletal Storm Mage Minion 
 Lifetap Tier: 2 (Item Level 16)
 Supports any Skill, turning its Mana cost into a Life cost. Cannot Support Skills which reserve Spirit .
 Skeletal Storm Mage Minion Command: {0} Death Storm 
 Atalui's Bloodletting Supports any Skill, turning a portion of its Mana cost into a Life cost. Supported Skills also Gain a portion of their Life cost as extra Physical damage. Cannot Support Skills which reserve Spirit .
 Skeletal Storm Mage Minion Command: {0} Death Storm 
 Execute I Tier: 1
 Supports any Skill that Hits , causing it to deal more damage against targets on Low Life .
 Skeletal Storm Mage Minion 
 Execute II Tier: 4 (Item Level 45)
 Supports any Skill that Hits , causing it to deal more damage against targets on Low Life .
 Skeletal Storm Mage Minion 
 Execute III Tier: 5 (Item Level 55)
 Supports any Skill that Hits , causing it to deal more damage against targets on Low Life , as well as dealing more damage while you are on Low Life .
 Skeletal Storm Mage Minion 
 Compressed Duration I Tier: 1
 Supports any Skill with a duration, making that duration shorter.
 Skeletal Storm Mage Minion Death Storm 
 Compressed Duration II Tier: 3 (Item Level 33)
 Supports any Skill with a duration, making that duration shorter.
 Skeletal Storm Mage Minion Death Storm 
 Prolonged Duration I Tier: 1
 Supports any Skill with a duration, making that duration longer.
 Skeletal Storm Mage Minion Death Storm 
 Prolonged Duration II Tier: 3 (Item Level 33)
 Supports any Skill with a duration, making that duration longer.
 Skeletal Storm Mage Minion Death Storm 
 Ignite I Tier: 1
 Supports any Skill that Hits , making it more likely to Ignite and causing inflicted Ignites to deal their damage more quickly.
 Skeletal Storm Mage Minion 
 Ignite II Tier: 3 (Item Level 33)
 Supports any Skill that Hits , making it more likely to Ignite and causing inflicted Ignites to deal their damage more quickly.
 Skeletal Storm Mage Minion 
 Ignite III Tier: 5 (Item Level 55)
 Supports any Skill that Hits , making it more likely to Ignite and causing inflicted Ignites to deal their damage more quickly.
 Skeletal Storm Mage Minion 
 Searing Flame I Tier: 2 (Item Level 16)
 Supports any Skill that Hits , causing inflicted Ignites to deal more damage but its Hits to deal less damage.
 Skeletal Storm Mage Minion 
 Searing Flame II Tier: 3 (Item Level 33)
 Supports any Skill that Hits , causing inflicted Ignites to deal more damage but its Hits to deal less damage.
 Skeletal Storm Mage Minion 
 Searing Flame III Tier: 4 (Item Level 45)
 Supports any Skill that Hits , causing inflicted Ignites to deal more damage but its Hits to deal less damage.
 Skeletal Storm Mage Minion 
 Eternal Flame I Tier: 1
 Supports any Skill that Hits , causing its Ignites to last longer.
 Skeletal Storm Mage Minion 
 Eternal Flame II Tier: 3 (Item Level 33)
 Supports any Skill that Hits , causing its Ignites to last longer.
 Skeletal Storm Mage Minion 
 Inferno Tier: 4 (Item Level 45)
 Supports any Skill that Hits , causing it to refresh Ignites on Critical Hit .
 Skeletal Storm Mage Minion 
 Exploit Weakness Tier: 2 (Item Level 16)
 Supports any Skill that Hits , causing it to deal more damage against targets with Broken Armour but preventing it from Breaking Armour itself. Cannot Support Skills that Consume Broken Armour .
 Skeletal Storm Mage Minion 
 Stun I Tier: 2 (Item Level 16)
 Supports any Skill that Hits , causing it to build up Stun more quickly.
 Skeletal Storm Mage Minion 
 Stun II Tier: 4 (Item Level 45)
 Supports any Skill that Hits , causing it to build up Stun more quickly.
 Skeletal Storm Mage Minion 
 Relentless Stun Tier: 5 (Item Level 55)
 Supports any Skill that Hits , causing it to build up Stun significantly more quickly, at the cost of damage.
 Skeletal Storm Mage Minion 
 Break Endurance Tier: 2 (Item Level 16)
 Supports Skills that Hit , causing the Skill to have a chance based on the target's Power to grant an Endurance Charge when Fully Breaking target Armour .
 Skeletal Storm Mage Minion 
 Armour Demolisher I Tier: 1
 Supports any Skill that Hits , causing Armour Break it inflicts to be stronger.
 Skeletal Storm Mage Minion 
 Armour Demolisher II Tier: 3 (Item Level 33)
 Supports any Skill that Hits , causing Armour Break it inflicts to be stronger.
 Skeletal Storm Mage Minion 
 Rageforged I Tier: 4 (Item Level 45)
 Supports any damaging Skill that you use or Trigger yourself, causing it to spend Rage to deal more damage. If you don't have enough Rage to spend, the damage bonus will not apply.
 Skeletal Storm Mage Minion 
 Rageforged II Tier: 5 (Item Level 55)
 Supports any damaging Skill that you use or Trigger yourself, causing it to spend Rage to deal more damage, with a chance to skip spending Rage while still benefitting as though it had. If you don't have enough Rage to spend, the damage bonus will not apply.
 Skeletal Storm Mage Minion 
 Fire Exposure Tier: 4 (Item Level 45)
 Supports any Skill that Hits , causing it to inflict Exposure when it inflicts Ignite 
 Skeletal Storm Mage Minion 
 Deep Cuts I Tier: 3 (Item Level 33)
 Supports any Skill that Hits , causing it to deal less damage but inflict more potent Bleeding .
 Skeletal Storm Mage Minion 
 Deep Cuts II Tier: 5 (Item Level 55)
 Supports any Skill that Hits , causing it to deal less damage but inflict more potent Bleeding .
 Skeletal Storm Mage Minion 
 Compound Fracture Tier: 3 (Item Level 33)
 Supports Skills that Hit . Supported Skills Aggravate Bleeding on Hitting Heavily Stunned targets.
 Skeletal Storm Mage Minion 
 Armour Break II Supports Skills that Hit , causing those Hits to Break Armour based on a portion of Physical damage dealt. On Fully Breaking Armour with Supported Skills, you have a chance to gain an Endurance Charge .
 Skeletal Storm Mage Minion 
 Armour Break III Supports Skills that Hit , causing those Hits to Break Armour based on a portion of Physical damage dealt. On Fully Breaking Armour with Supported Skills, you have a chance to gain an Endurance Charge .
 Skeletal Storm Mage Minion 
 Heft Tier: 5 (Item Level 55)
 Supports Skills which deal damage, increasing the maximum Physical damage of their Hits .
 Skeletal Storm Mage Minion 
 Rusted Spikes Supports Skills which deal damage with Hits . When Supported Skills Pin a target, they also Aggravate Bleeding on that target.
 Skeletal Storm Mage Minion 
 Concoct I Tier: 2 (Item Level 16)
 Supports Skills you use yourself which Hit . Supported Skills consume a percentage of your maximum Life Flask charges, inflicting more powerful Bleeding based on Life Flask charges consumed.
 Skeletal Storm Mage Minion 
 Concoct II Tier: 4 (Item Level 45)
 Supports Skills you use yourself which Hit . Supported Skills consume a percentage of your maximum Life Flask charges, inflicting more powerful Bleeding based on Life Flask charges consumed.
 Skeletal Storm Mage Minion 
 Persistent Ground I Tier: 2 (Item Level 16)
 Supports Skills which create Ground Surfaces, causing created Surfaces to last much longer.
 Skeletal Storm Mage Minion Death Storm 
 Persistent Ground II Tier: 5 (Item Level 55)
 Supports Skills which create Ground Surfaces, causing created Surfaces to last much longer and only end when their duration expires.
 Skeletal Storm Mage Minion Death Storm 
 Persistent Ground III Supports Skills which create Ground Surfaces, causing created Surfaces to last much longer and lowering the Cooldown Recovery Speed of enemies standing on them. Ground Surfaces from Supported Skills only end when their duration expires.
 Skeletal Storm Mage Minion Death Storm 
 Dauntless Supports any Skill that Hits . Supported Skills cannot be used unless you have been stationary for a certain duration, but deal increasingly more damage the longer you are stationary. Cannot Support Skills which have a Cooldown or an existing Usage Condition .
 Skeletal Storm Mage Minion 
 Enduring Impact I Tier: 1
 Supports any Skill that Hits , giving it a chance to grant an Endurance Charge when causing a Heavy Stun . 
 Skeletal Storm Mage Minion 
 Enduring Impact II Tier: 4 (Item Level 45)
 Supports any Skill that Hits , giving it a chance to grant an Endurance Charge when causing a Heavy Stun . 
 Skeletal Storm Mage Minion 
 Xoph's Pyre Supports Skills that Hit , granting extra Chaos damage and causing Chaos damage to Contribute to Ignite .
 Skeletal Storm Mage Minion 
 Uul-Netol's Embrace Supports Skills that Hit , granting extra Chaos damage and causing Chaos damage to Break Armour .
 Skeletal Storm Mage Minion 
 Uhtred's Exodus Supports Skills which have levels, granting them many additional levels as long as no other Support Gems are Supporting the Skill.
 Skeletal Storm Mage Minion Command: {0} Death Storm 
 Uhtred's Omen Supports Skills which have levels, granting them many additional levels as long as exactly one other Support Gem is Supporting the Skill.
 Skeletal Storm Mage Minion Command: {0} Death Storm 
 Uhtred's Augury Supports Skills which have levels, granting them many additional levels as long as exactly two other Support Gems are Supporting the Skill.
 Skeletal Storm Mage Minion Command: {0} Death Storm 
 Amanamu's Tithe Supports any Skill that Hits , granting an Abyssal Monster Modifier when it Culls a target.
 Skeletal Storm Mage Minion 
 Overpowering Fury Tier: 3 (Item Level 33)
 Supports damaging Skills and Warcries you use or Trigger yourself. Heavily Stunning a target with Supported Skills infuses your damage with Physical damage for a short time.
 Skeletal Storm Mage Minion 
 Breaking Pin Tier: 1
 Supports any Skill that Hits , causing targets Pinned by Supported Skills to also have their Armour Broken when Hit .
 Skeletal Storm Mage Minion 
 Lightning Attunement Tier: 1
 Supports any Skill that Hits , causing it to Gain Lightning damage but deal less Cold and Fire damage.
 Skeletal Storm Mage Minion 
 Surprise Attack Tier: 2 (Item Level 16)
 Supports any Skill that Hits , causing it to Blind on Hit against targets on full life.
 Skeletal Storm Mage Minion 
 Blinding Potency Tier: 5 (Item Level 55)
 Supports any Skill that Hits , causing Blind it inflicts to have increased effect.
 Skeletal Storm Mage Minion 
 Chain I Tier: 1
 Supports Projectile Skills and any other Skills that Chain , causing them to Chain additional times.
 Skeletal Storm Mage Minion 
 Chain II Tier: 2 (Item Level 16)
 Supports Projectile Skills and any other Skills that Chain , causing them to Chain additional times.
 Skeletal Storm Mage Minion 
 Chain III Tier: 5 (Item Level 55)
 Supports Projectile Skills and any other Skills that Chain , causing them to Chain additional times.
 Skeletal Storm Mage Minion 
 Shock Tier: 1
 Supports any Skill that Hits , making it more likely to Shock .
 Skeletal Storm Mage Minion 
 Poison I Supports any Skill that Hits , giving it a chance to Poison targets.
 Skeletal Storm Mage Minion 
 Poison II Supports any Skill that Hits , giving it a chance to Poison targets.
 Skeletal Storm Mage Minion 
 Poison III Supports any Skill that Hits , giving it a chance to Poison targets and causing it to inflict more powerful Poisons against Bleeding targets.
 Skeletal Storm Mage Minion 
 Lasting Shock Tier: 2 (Item Level 16)
 Supports any Skill that Hits or inflicts Shock , causing its Shocks to be inflicted less often but last longer.
 Skeletal Storm Mage Minion 
 Momentum Tier: 2 (Item Level 16)
 Supports any damaging Skill that you use yourself, causing it to deal more damage if you move a sufficient distance while using the Skill. Teleportation does not count towards the distance travelled.
 Skeletal Storm Mage Minion 
 Second Wind I Tier: 2 (Item Level 16)
 Supports non-instant Skills you use yourself which have a Cooldown, giving them extra uses of that Cooldown.
 Death Storm 
 Second Wind II Tier: 4 (Item Level 45)
 Supports non-instant Skills you use yourself which have a Cooldown, giving them extra uses of that Cooldown.
 Death Storm 
 Second Wind III Tier: 5 (Item Level 55)
 Supports non-instant Skills you use yourself which have a Cooldown, giving them extra uses of that Cooldown and causing them to recover your Life when a Skill is used and goes on Cooldown. 
 Death Storm 
 Overamplification Tier: 4 (Item Level 45)
 Supports any Skill that Hits , making its Shocks more effective but reflecting them back to you as well.
 Skeletal Storm Mage Minion 
 Neural Overload Tier: 3 (Item Level 33)
 Supports any Skill that Hits . Nearby targets are marked when they are Primed for Electrocution , and hitting a marked target with a Supported Skill will Electrocute them.
 Skeletal Storm Mage Minion 
 Corrosion Tier: 1
 Supports any Skill that Hits , causing Poison it applies to also Break target Armour . Cannot Support Skills that Consume Fully Broken Armour .
 Skeletal Storm Mage Minion 
 Bursting Plague Tier: 2 (Item Level 16)
 Supports any Skill that Hits , causing enemies it Poisons to gain Plague over time and explode in a Plague Burst on death. Cannot Support Skills used by Minions .
 Skeletal Storm Mage Minion 
 Electrocute Tier: 2 (Item Level 16)
 Supports any Skill that Hits , causing its Lightning damage to Electrocute targets.
 Skeletal Storm Mage Minion 
 Eonyr's Thunder Supports any Skill that Hits , causing its Lightning damage to Electrocute targets but preventing it from inflicting Shock . Targets slain while Electrocuted by Supported Skills explode, dealing a percentage of their maximum Life as Lightning damage.
 Skeletal Storm Mage Minion 
 Lockdown Supports any Skill that Hits , causing any Pin buildup it inflicts to be stronger the closer the target is to you.
 Skeletal Storm Mage Minion 
 Mobility Tier: 3 (Item Level 33)
 Supports Skills that can be used while moving, allowing you to move faster while using them.
 Command: {0} 
 Pin Tier: 1
 Su
```
