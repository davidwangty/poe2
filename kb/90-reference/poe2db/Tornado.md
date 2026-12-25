# 龍捲風 / Tornado

> 來源 https://poe2db.tw/tw/Tornado · 擷取 2026-12-25T02:29:00.273Z

**說明:** 製造一個在持續時間內吸入敵人並造成物理持續傷害的龍捲風。龍捲風若與友方元素地面重疊則會吸取該地面的減益效果，並對龍捲風內的敵人施加該簡益並造成該元素地面種類的對應額外元素傷害。

**Description:** Create a storm that sucks in enemies and deals Physical damage over time. A Tornado that overlaps an Elemental Ground Surface absorbs that surface's Debuff, applying it to enemies inside the Tornado and causing the Tornado to deal extra damage of that element.

## 繁中內容

```text
SkillGemTornado "> 
 龍捲風 
 法術 
 範圍效果 , 物理 , 閃電 , 冰冷 , 火焰 , 持續時間 , 疾風 , 風暴 
 階級: 11 
 等級: (11 — 20) 
 消耗: (42 — 110) 魔力 
 施放時間: 0.75 秒 
 需求: 等級 (41 — 90) , (41 — 86) 力量 , (41 — 86) 智慧 
 製造一個在持續時間內吸入敵人並造成 物理 持續傷害的龍捲風。龍捲風若與友方 元素地面 重疊則會吸取該地面的 減益效果 ，並對龍捲風內的敵人施加該簡益並造成該元素地面種類的對應額外元素傷害。
 每秒造成 (54.7 — 219.1) 物理 傷害
 法術 傷害同時影響此技能的持續傷害 減益效果 
 龍捲風的半徑為 3 公尺
 每吸收一種 元素傷害 種類
每秒造成 (72.9 — 292.2) 傷害
 龍捲風的持續 8 秒
 龍捲風 上限 為 1 
 can perform skill while moving [1] 
 is area damage [1] 
 movement speed +% final while performing action [-70] 
 movement speed acceleration +% per second while performing action [160] 
 movement speed while performing action locked duration % [50] 
 precise cursor targeting uses contact point height offset [1] 
 tornado failled pull cooldown ms [1000] 
 tornado movement speed +% final [-50] 
 tornado pull interval ms [50] 
 tornado pull strength % [12] 
 tornado pushiness [45] 
 tornado slow % at max range [30] 
 來自品質的額外效果： 
 龍捲風的持續 (0 — 2) 秒
 龍捲風 上限 為 (0 — 1) 
 可以在技能面板管理技能。
 Tornado
 Show hidden stats Open Video 
 Recommended Support Gems /5 
 階級 寶石 
 1 延長持續時間 I , 緩速強度 
 2 活栓 , 細思施法 , 毒辣 
 3 延長持續時間 II , 極速苦痛 II 
 4 效率 II , 疾速施法 II , 推進風暴 
 5 擴展 , 物理專精 , 催化元素 
 來自 /1
 未切割的技能寶石（等級 11） 
 Level Effect /30 
 等級 Requires 等級 力量 智慧 魔力 每秒造成 4.5 物理 傷害 每吸收一種 元素傷害 種類
每秒造成 6.1 傷害 
 11 41 41 41 42 54.7 72.9 
 12 46 46 46 47 64.5 86 
 13 52 51 51 53 75.8 101.1 
 14 58 57 57 59 88.7 118.3 
 15 64 62 62 66 103.6 138.1 
 16 66 64 64 73 120.7 160.9 
 17 72 70 70 81 140.3 187.1 
 18 78 75 75 90 162.9 217.3 
 19 84 80 80 99 189 252 
 20 90 86 86 110 219.1 292.2 
 21 121 253.9 338.6 
 22 134 294.2 392.2 
 23 147 340.8 454.4 
 24 162 394.9 526.5 
 25 178 457.7 610.3 
 26 195 530.7 707.7 
 27 214 615.8 821.1 
 28 234 715 953.4 
 29 256 830.9 1107.9 
 30 281 966.4 1288.5 
 31 307 1125.1 1500.2 
 32 335 1311.3 1748.4 
 33 366 1530 2040.1 
 34 399 1787.4 2383.2 
 35 435 2090.7 2787.5 
 36 474 2448.6 3264.8 
 37 517 2871.7 3829 
 38 562 3372.7 4497 
 39 612 3966.9 5289.3 
 40 666 4672.8 6230.4 
 關鍵字
 Physical damage , 詞綴 , 限制 
 Id
 Tornado
 BaseType 
 龍捲風
 Class 
 技能寶石 
 TargetTypes
 地面, 敵人, 
 Type
 法術, 持續時間, 圖騰技能, 可觸發, DegenOnlySpellDamage, 物理, 範圍, 範圍法術, UsableWhileMoving, DoT, Storm, Wind, Limit, InteractsWithElementalGround, 火焰, 冰冷, 閃電
 BuffIcon
 ItemType
 Metadata/Items/Gems/SkillGemTornado
 ActiveSkillsCode
 tornado
 Version history /10 
 版本 Changes 
 1.0.1 * 修正了一個「 夏烏拉統治者 」的龍捲風，即使你在進入潛行前就已使用統治者技能，仍會打破潛行的問題。
 1.0.0C * 延續 1.0.0b 的變更，「熾熱旋渦」、「龍捲射擊」與「雪峰狂嵐」的龍捲風現在具有「無法複製返回投射物」屬性。
 1.0.0B * 從「燃焰漩渦」或「龍捲射擊」的龍捲風複製而來的返回投射物現在不會造成傷害。未來的重啟更新中將會對此行為做出進一步調整。
 1.0.0 - 現在賦予「風暴施法」技能，會生成閃電龍捲風或冰冷龍捲風，週期性地掃過敵人。
 - 貓頭鷹之魂 ：受貓頭鷹之魂附身的玩家擁有「增加 25% 能量護盾充能率」、「增加 30% 傷害」以及「獲得 20% 傷害的額外冰冷傷害」。玩家也會定期召喚一隻靈體貓頭鷹，召喚出能冰凍與冰緩的冰冷龍捲風。
 - 龍捲風 ：現在擁有 +1 龍捲風數量上限（原為 +2）。
 - 龍捲風 ：現在在所有寶石等級下皆擁有 50% 更多物理傷害。現在擁有火焰、冰冷與閃電標籤。
 0.4.0d * 修正了「龍捲風．深淵」商城道具在吸收感電地面後會永久顯示的問題。
 0.4.0c * 修正了混沌禿鷹．伊薩穆坎會無法停止其龍捲風技能的問題。
 0.4.0 * 以下技能新增「 疾風 」類型：「 旋風 」、「 迴旋斬 」、「 破風爆裂 」、「 翅翼猛襲 」、「 旋風之槍 」、「 勁風蝮蛇之怒 」、「 龍捲風 」、「 龍捲射擊 」、以及由「 撼敵之掌 」創造的投射物。
 0.2.1 * 小幅減少感染祭祀類型的鼠患龍捲風傷害與移動速度。
 0.2.0e * 現在 龍捲射擊 在所有寶石等級下的最大龍捲風持續時間為 15 秒（原為在寶石等級 11-20 下 7-7.9 秒）。
 * 恐懼服侍 的亡靈龍捲風不再能受益於額外投射物詞綴，且現在造成傷害的頻率大幅降低。
 0.1.1 * 調整天空先知．巴拉克的龍捲風的傷害範圍，以更符合視覺效果。現在龍捲風出現時會將你稍微推開，且在首次出現時造成的傷害降低，隨後逐漸增強。
 Supported By /63 
 效率 I 階級: 1
 輔助任何擁有消耗的技能，使其使用所需的消耗減少。無法輔助保留 精魂 的技能。
 龍捲風 
 效率 II 階級: 4 (物品等級 45)
 輔助任何技能，使其使用消耗減少。無法輔助保留 精魂 的技能。
 龍捲風 
 野性殘暴 I 階級: 1
 輔助任何造成傷害的技能，犧牲所有其他 傷害類型 提高其 物理 傷害。
 龍捲風 
 野性殘暴 II 階級: 2 (物品等級 16)
 輔助任何造成傷害的技能，犧牲所有其他 傷害類型 提高其 物理 傷害。
 龍捲風 
 純粹殘暴 階級: 5 (物品等級 55)
 輔助任何造成傷害的技能，犧牲所有其他 傷害類型 來提升其 物理 傷害。
 龍捲風 
 活栓 階級: 2 (物品等級 16)
 輔助任何技能，使其的魔力消耗轉換為消耗生命。無法輔助保留 精魂 的技能。
 龍捲風 
 阿特路伊的出血 輔助任何技能，使其一部分的魔力消耗轉換為消耗生命。被輔助的技能會 獲得 相當於部分生命消耗的額外 物理 傷害。無法輔助保留 精魂 的技能。
 龍捲風 
 縮短持續時間 I 階級: 1
 輔助任何具持續時間的技能，縮短其持續時間。
 龍捲風 
 縮短持續時間 II 階級: 3 (物品等級 33)
 輔助任何具持續時間的技能，縮短其持續時間。
 龍捲風 
 延長持續時間 I 階級: 1
 輔助任何具持續時間的技能，延長其持續時間。
 龍捲風 
 延長持續時間 II 階級: 3 (物品等級 33)
 輔助任何具持續時間的技能，延長其持續時間。
 龍捲風 
 盛怒鍛造 I 階級: 4 (物品等級 45)
 輔助任何由自身使用或 觸發 的傷害技能，使其消耗 盛怒 來造成更多傷害。如果你的 盛怒 不足，則無法獲得傷害加成。
 龍捲風 
 盛怒鍛造 II 階級: 5 (物品等級 55)
 輔助任何由自身使用或 觸發 的傷害技能，使其消耗 盛怒 來造成更多傷害。有一定機率在不消耗 盛怒 下，仍視為已消耗而獲得效益。如果你的 盛怒 不足以消耗，則無法獲得傷害加成。
 龍捲風 
 烏特雷的出走 輔助擁有等級的技能，若被輔助的技能沒有搭配其他輔助寶石，則賦予其許多額外等級。
 龍捲風 
 烏特雷的徵兆 輔助可升級的技能，若被輔助的技能恰好搭配一顆其他輔助寶石，則賦予其額外等級。無法輔助無等級的技能。
 龍捲風 
 烏特雷的占卜術 輔助可升級的技能，若被輔助的技能恰好搭配兩顆其他輔助寶石，則賦予其額外等級。無法輔助無等級的技能。
 龍捲風 
 過剩 I 階級: 1
 輔助那些同時只能擁有 有限 數量效果的技能，增加該 上限 ，但會縮短效果持續時間。僅適用於使用「 上限 」一詞的限制。
 龍捲風 
 過剩 II 階級: 4 (物品等級 45)
 輔助那些同時只能擁有 有限 數量效果的技能，增加該 上限 ，但會縮短效果持續時間。僅適用於使用「 上限 」一詞的限制。
 龍捲風 
 過剩 III 輔助同時只能擁有 有限 數量效果的技能，將 上限 增加至兩倍，但使用時會 詛咒 你自己。僅適用於使用「 上限 」一詞的限制。無法輔助 持續 技能。
 龍捲風 
 機動性 階級: 3 (物品等級 33)
 輔助移動時可使用的技能，讓你在使用時移動得更快。
 龍捲風 
 極速苦痛 I 階級: 1
 輔助任何造成傷害的技能，使其造成更多持續傷害，但縮短其持續時間。
 龍捲風 
 極速苦痛 II 階級: 3 (物品等級 33)
 輔助任何造成傷害的技能，使其造成更多持續傷害，但縮短其持續時間。
 龍捲風 
 迅疾苦痛 階級: 5 (物品等級 55)
 輔助任何造成傷害的技能，使效果持續時間少於一秒的技能造成更多非 異常狀態 的持續傷害。
 龍捲風 
 緩速強度 階級: 1
 輔助任何技能，使得施加的 緩速 效果更強。
 龍捲風 
 審慎 階級: 3 (物品等級 33)
 輔助可在移動期間使用的技能，使你在使用時移動較慢，但賦予更多傷害作為交換。
 龍捲風 
 能量抑制 階級: 2 (物品等級 16)
 輔助由你自己使用或 觸發 的任何技能，若你擁有 能量球 ，則會使其造成更多傷害，但會防止其消耗 能量球 。無法輔助需要 能量球 才能使用的技能。
 龍捲風 
 增幅光環 I 階級: 1
 輔助任何有範圍效果的技能，使其範圍擴大。
 龍捲風 
 增幅光環 II 階級: 3 (物品等級 33)
 輔助任何有範圍效果的技能，使其範圍擴大。
 龍捲風 
 疾速施法 I 階級: 1
 輔助 法術 ，使其施法速度加快。
 龍捲風 
 疾速施法 II 階級: 4 (物品等級 45)
 輔助 法術 ，使其施放得更快。
 龍捲風 
 變形疾速施法 階級: 5 (物品等級 55)
 輔助 法術 ，使你過去8秒每施展一個不同 法術 ，使其施放得更快。
 龍捲風 
 集中範圍 階級: 1
 輔助任何有範圍效果的技能，使該範圍變得更小，但其造成的任何範圍傷害更高。
 龍捲風 
 秘能波動 階級: 1
 輔助你自己施放的 法術 ，追蹤你施放法術所消耗的魔力。消耗足夠的魔力時，會獲得魔力回復和施法速度爆發。
 龍捲風 
 擴展 階級: 5 (物品等級 55)
 輔助由你自身施放的 法術 ，使其隨時間獲得 封印 。施放時會破除 封印 ，增加效果範圍。無法輔助 引導 技能、具有冷卻時間的技能，或已會獲得 封印 的技能。
 龍捲風 
 沙漏 階級: 1
 輔助任何由自身使用的傷害技能，使其造成的傷害大幅提升，但冷卻時間延長。無法輔助已具有冷卻時間的技能。
 龍捲風 
 召喚物契約 I 階級: 1
 輔助由自身使用的傷害技能，使用時自你的 召喚物 汲取生命來強化技能傷害。只有在擁有生命值足夠、可以承受該汲取量的 召喚物 時才會生效。
 龍捲風 
 召喚物契約 II 階級: 4 (物品等級 45)
 輔助由自身使用的傷害技能，使用時自你的 召喚物 汲取生命來強化技能傷害。只有在擁有生命值足夠、可以承受該汲取量的 召喚物 時才會生效。
 龍捲風 
 火焰專精 階級: 5 (物品等級 55)
 輔助 火焰 技能，使其獲得一等額外等級。不能輔助沒有等級的技能。
 龍捲風 
 冰冷專精 階級: 5 (物品等級 55)
 輔助 冰冷 技能，使其獲得一等額外等級。不能輔助沒有等級的技能。
 龍捲風 
 閃電專精 階級: 5 (物品等級 55)
 輔助 閃電 技能，使其獲得一等額外等級。不能輔助沒有等級的技能。
 龍捲風 
 物理專精 階級: 5 (物品等級 55)
 輔助 物理 技能，使其獲得一等額外等級。不能輔助沒有等級的技能。
 龍捲風 
 劇烈苦痛 階級: 2 (物品等級 16)
 輔助會造成非 異常狀態 持續傷害的 法術 ，使其具有較短的持續時間，但對滿血目標施加的 減益效果 會大幅提高造成的持續傷害。
 龍捲風 
 汲取異常狀態 階級: 3 (物品等級 33)
 輔助會造成非 異常狀態 持續傷害的 法術 ，使其在對目標施加持續傷害的 減益效果 時，消耗目標身上的 異常狀態 並大幅提高造成的持續傷害。
 龍捲風 
 強力曝曬 階級: 2 (物品等級 16)
 輔助會對目標造成 曝曬 的技能，提高該施加 曝曬 的效果。
 龍捲風 
 細思施法 階級: 2 (物品等級 16)
 輔助會 擊中 目標和由自身施放的 法術 技能，犧牲施法速度來提高傷害。
 龍捲風 
 廣闊區域 階級: 1
 輔助所有由自身使用的技能，使它的效果範圍大幅增加，但是冷卻時間延長。
 龍捲風 
 極盛 I 階級: 1
 輔助 法術 技能。你的魔力高於最大魔力的 90% 時使用，被輔助的技能會造成更多傷害。無法輔助由 召喚物 使用的技能。
 龍捲風 
 極盛 II 階級: 3 (物品等級 33)
 輔助 法術 技能。 使用時若你的魔力高於最大魔力的 90%，被輔助的技能會造成更多傷害。無法輔助由 召喚物 使用的技能。
 龍捲風 
 精神錯亂 階級: 4 (物品等級 45)
 輔助由自身使用、可造成傷害的技能。被輔助的技能會獲得一個等同於其魔力消耗的 能量護盾 消耗，並且造成更多非 異常狀態 的持續傷害。
 龍捲風 
 瀆神 階級: 1
 輔助由自身的技能。被輔助的技能在使用時會消耗一具 屍體 ，以造成更多 混沌 傷害。
 龍捲風 
 全境瀆神 階級: 5 (物品等級 55)
 輔助由自身的技能。被輔助的技能在使用時會消耗一具 屍體 ，以造成更多 混沌 傷害。
 龍捲風 
 毒辣 階級: 2 (物品等級 16)
 輔助可對目標造成傷害的技能。來自被輔助技能的非 異常狀態 持續傷害會造成更多傷害，並使目標減少生命回復速度。無法輔助由 召喚物 使用的技能。
 龍捲風 
 宣洩 已禁用，什麼都不會做。
 龍捲風 
 阿茲里的呼喚 [DNT-UNUSED] Supports Spells you use yourself which Hit targets. On Critical Hit with Supported Spells , Trigger Atziri's Storm at the location of the nearest target.
 龍捲風 
 瓦拉什塔的祝福 輔助任何可以造成傷害的技能，使其根據過去幾秒內所使用的不同 號令 技能數量造成更多傷害。無法輔助由 召喚物 使用的技能。
 龍捲風 
 魔甘娜的風暴 輔助 風暴 技能，增加其 上限 ，並使其從使用者快速移動至目標位置。無法輔助 觸發 技能。
 龍捲風 
 推進風暴 階級: 4 (物品等級 45)
 輔助 風暴 技能，使其出現在使用者的位置，並朝目標位置移動。
 龍捲風 
 催化元素 階級: 5 (物品等級 55)
 被輔助的技能會被 元素地面 強化， 觸發 與友方強化 元素地面 相同類型的催化解放。
 龍捲風 
 緩行 階級: 3 (物品等級 33)
 輔助由你自身使用的技能，使周遭目標在使用技能時被略為 緩速 。
 龍捲風 
 成長風暴 階級: 4 (物品等級 45)
 輔助 風暴 技能，使其範圍每秒擴大。
 龍捲風 
 倫達之風 輔助 風暴 技能，使其在持續期間內反覆 觸發 烈風，發射造成法術傷害的龍捲風，並從 元素地面表面 獲得額外傷害。
 龍捲風 
 欺詐者的碎片 輔助你所施放的非立即 法術 。被輔助的 法術 會觸發破碎仿身，創造一個會在你擁有足夠數量時施放該 法術 的破碎複製體。
 龍捲風 
 符文提取 輔助任何會造成傷害的技能。以被輔助的技能擊殺目標時，有機率掉落一個 維里西姆灌注 痕跡 。
 龍捲風 
 商城物品 /3 
 龍捲風．鯊龍捲 
 龍捲風外觀 , 動物 
 Cost: 130 
 將技能「龍捲風」的特效替換為鯊龍捲。
 龍捲風．深淵 
 龍捲風外觀 , 深淵 
 Cost: 100 
 將你的龍捲風替換成深淵特效。
 龍捲風．光采聖記 
 龍捲風外觀 , 光采聖記 
 Cost: 100 
 將技能「龍捲風」的特效替換為光采聖記。
 龍捲風 
 由於身處龍捲風中，你正在承受物理持續傷害且移動速度降低。深入龍捲風會被額外施加一層此效果。
 base_movement_velocity_+%
 base_physical_damage_taken_per_minute
 Tornado
 BuffGroupsID
 29
 IsBuffDefinition
 1
 BuffMergeModesID
 1
 Code base physical damage taken per minute IsPublic 0 IsLocal 0 IsWeaponLocal 0 IsProxied 1 IsParty 0 IsVirtual 0 IsScalable 1 StatSemantics 3 
 Code base movement velocity +% IsPublic 1 IsLocal 0 IsWeaponLocal 0 IsProxied 1 IsParty 0 IsVirtual 0 IsScalable 1 StatSemantics 1 
 龍捲風 
 由於身處龍捲風中，你正在承受物理持續傷害且移動速度減少。深入龍捲風會被額外施加一層此效果。
 base_movement_velocity_+%
 base_physical_damage_taken_per_minute
 Tornado
 BuffGroupsID
 29
 IsBuffDefinition
 1
 BuffMergeModesID
 1
 Code base physical damage taken per minute IsPublic 0 IsLocal 0 IsWeaponLocal 0 IsProxied 1 IsParty 0 IsVirtual 0 IsScalable 1 StatSemantics 3 
 Code base movement velocity +% IsPublic 1 IsLocal 0 IsWeaponLocal 0 IsProxied 1 IsParty 0 IsVirtual 0 IsScalable 1 StatSemantics 1 
 龍捲風 
 你正在龍捲風內承受物理持續傷害。
 base_physical_damage_taken_per_minute
 Tornado
 BuffGroupsID
 29
 IsBuffDefinition
 1
 BuffMergeModesID
 1
 Code base physical damage taken per minute IsPublic 0 IsLocal 0 IsWeaponLocal 0 IsProxied 1 IsParty 0 IsVirtual 0 IsScalable 1 StatSemantics 3 
 龍捲風 
 你正在承受持續，且因處於龍捲風內部，你的移動速度降低。當處於龍捲風深處時，會額外疊加一層此效果。
 base_movement_velocity_+%
 base_physical_damage_taken_per_minute
 Tornado
 BuffGroupsID
 29
 IsBuffDefinition
 1
 BuffMergeModesID
 1
 Code base physical damage taken per minute IsPublic 0 IsLocal 0 IsWeaponLocal 0 IsProxied 1 IsParty 0 IsVirtual 0 IsScalable 1 StatSemantics 3 
 Code base movement velocity +% IsPublic 1 IsLocal 0 IsWeaponLocal 0 IsProxied 1 IsParty 0 IsVirtual 0 IsScalable 1 StatSemantics 1 
 龍捲風 
 創造物
 monster no drops or experience [1] 
 Tornado
 Tornado " data-category="MonsterVarieties"> Spectre Tags construct , ghost_armour , is_unarmed , non_attacking , very_slow_movement 生命
 100%
 抗性
 0% 
 0% 
 0% 
 0% 
 傷害
 100%
 命中
 100%
 暴擊 Chance
 5%
 暴擊傷害加成 
 +30%
 Attack Distance
 6 ~ 6
 攻擊時間
 1 Second
 Damage Spread
 ±0%
 經驗值
 100%
 Model Size
 100%
 Type
 Tornado
 Metadata
 Tornado 
 IsSummoned
 Y
 保留
 50
 抗性
 0% 
 0% 
 0% 
 0% 
 保留
 30%
 抗性
 0% 
 0% 
 0% 
 0% 
 Show AI Script Object Type
 version 2
extends "Metadata/Monsters/Monster"
BaseEvents
{
 on_construction_complete = "this.immune_to_hellscape = true;"
}
Animated
{
 animated_object = "Metadata/Monsters/Daemon/Daemon.ao"
}
Positioned
{
 trigger_blocking = true
}
Stats
{
 immune_to_curses = 1
 immune_to_auras_from_other_entities = 1
 set_item_drop_slots = 0
 set_monster_no_drops_or_experience = 1
 set_monster_do_not_fracture = 1
 set_max_frenzy_charges = 0
 set_max_endurance_charges = 0
 set_max_power_charges = 0
 base_cannot_be_stunned = 1
 cannot_be_knocked_back = 1
 set_phase_through_objects = 1
 set_monster_grants_no_flask_charges = 1
 set_base_maximum_life_is_one = 1
 set_cannot_die = 1
 set_hidden_monster_can_have_auras = 1
 set_hide_mini_life_bar = 1
 does_not_count_as_monster = 1
}
Life
{
 corpse_usable = false
 ignore_on_life_changed_stats = true
}
Pathfinding
{
 base_speed = 8
}
DiesAfterTime
{
}
StateMachine
{
 define_shared_state =
 "
 tornado_radius;
 tornado_state;
 tornado_physical;
 tornado_fire;
 tornado_cold;
 tornado_lightning;
 tornado_chaos;
 tornado_main_element;
 "
} 
 Show Path of Building Spectre.lua -- src\Data\Spectres.lua
minions["Metadata/Monsters/Tornado/Tornado"] = {
 fireResist = 0,
 coldResist = 0,
 lightningResist = 0,
 chaosResist = 0,
 name = "Tornado",
 life = 1,
 damage = 1,
 damageSpread = 0,
 attackTime = 1,
 attackRange = 6,
 accuracy = 1,
 skillList = {
 },
 modList = {
 },
}
 monster no drops or experience [1] 
 Family MonsterNoDropsOrExperience Domains 怪物 (3) GenerationType 傳奇 (3) Stats monster no drops or experience 1 — 1 Global — 無法變動的值 
 Stats.item_drop_slots
 0
 Stats.energy_shield_recharge_rate_per_minute_%
 750
 Stats.base_maximum_mana
 200
 Stats.maximum_physical_damage_reduction_%
 75
 Stats.base_maximum_all_resistances_%
 75
 Stats.monster_base_flask_charges_percent_of_monster_power
 50
 Stats.base_critical_hit_damage_bonus
 30
 Stats.max_endurance_charges
 0
 Stats.max_frenzy_charges
 0
 Stats.max_power_charges
 0
 Stats.object_inherent_base_maximum_block_%_from_ot
 50
 Stats.movement_velocity_cap
 128
 Stats.max_azurite_debuff_stacks
 10
 Stats.ignore_skill_weapon_restrictions
 1
 Stats.melee_hit_damage_stun_multiplier_+%_final_from_ot
 33
 Stats.physical_hit_damage_stun_multiplier_+%_final_from_ot
 100
 Stats.scale_melee_range_to_actor_scale
 1
 Stats.use_melee_pattern_range
 1
 Stats.melee_swing_not_scaled_by_area_modifiers
 1
 Stats.actor_scale_+%_limit
 200
 Stats.base_heavy_stun_duration_ms
 2000
 Stats.melee_defer_damage_prediction
 1
 Stats.poise_decay_delay_ms
 8000
 Stats.poise_decay_%_per_second
 5
 Stats.base_block_angle_degrees
 180
 Stats.action_attack_or_cast_time_uses_animation_length
 1
 Stats.slow_potency_+%_final_per_additional_player
 -10
 Stats.check_for_targets_between_initiator_and_projectile_source
 1
 Stats.maximum_life_+%_final_per_additional_player
 50
 Stats.maximum_energy_shield_+%_final_per_additional_player
 50
 Stats.poise_threshold_+%_final_per_additional_player
 50
 Stats.stun_base_duration_override_ms
 500
 Stats.bleeding_moving_damage_%_of_base_override
 200
 Stats.immune_to_curses
 1
 Stats.immune_to_auras_from_other_entities
 1
 Stats.monster_no_drops_or_experience
 1
 Stats.monster_do_not_fracture
 1
 Stats.base_cannot_be_stunned
 1
 Stats.cannot_be_knocked_back
 1
 Stats.phase_through_objects
 1
 Stats.monster_grants_no_flask_charges
 1
 Stats.base_maximum_life_is_one
 1
 Stats.cannot_die
 1
 Stats.hidden_monster_can_have_auras
 1
 Stats.hide_mini_life_bar
 1
 Stats.does_not_count_as_monster
 1
 ObjectMagicProperties.stat_description_list
 Metadata/StatDescriptions/monster_stat_descriptions.csd
 Positioned.blocking
 true
 Positioned.team
 0
 Positioned.serialise_collidable
 true
 Positioned.trigger_blocking
 true
 BaseEvents.server_only
 true
 BaseEvents.on_construction_complete
 this.immune_to_hellscape = true;
 Actor.basic_action
 Move, MoveForced, MoveToFormation, Flee, StrafeLeft, StrafeRight, StrafeRandom, Advance, DoNothing, MonsterPickup, MinionInteraction
 Actor.slow_animations_go_to_idle
 false
 Animated.animated_object
 Metadata/Monsters/Daemon/Daemon.ao
 Life.corpse_usable
 false
 Life.ignore_on_life_changed_stats
 true
 Pathfinding.base_speed
 8
 StateMachine."
 , 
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
SkillGemTornado "> 
 Tornado 
 Spell 
 AoE , Physical , Lightning , Cold , Fire , Duration , Wind , Storm 
 Tier: 11 
 Level: (11 — 20) 
 Cost: (42 — 110) Mana 
 Cast Time: 0.75 sec 
 Requires: Level (41 — 90) , (41 — 86) Str , (41 — 86) Int 
 Create a storm that sucks in enemies and deals Physical damage over time. A Tornado that overlaps an Elemental Ground Surface absorbs that surface's Debuff , applying it to enemies inside the Tornado and causing the Tornado to deal extra damage of that element.
 Deals (54.7 — 219.1) Physical damage per second
 Modifiers to Spell Damage apply to Debuff 's Damage over Time
 Tornado radius is 3 metres
 Deals (72.9 — 292.2) damage per second of each absorbed
 Elemental Damage type
 Tornado duration is 8 seconds
 Limit 1 Tornado
 can perform skill while moving [1] 
 is area damage [1] 
 movement speed +% final while performing action [-70] 
 movement speed acceleration +% per second while performing action [160] 
 movement speed while performing action locked duration % [50] 
 precise cursor targeting uses contact point height offset [1] 
 tornado failled pull cooldown ms [1000] 
 tornado movement speed +% final [-50] 
 tornado pull interval ms [50] 
 tornado pull strength % [12] 
 tornado pushiness [45] 
 tornado slow % at max range [30] 
 Additional Effects From Quality: 
 +(0 — 2) seconds to Tornado duration
 + (0 — 1) to Limit of Tornadoes 
 Skills can be managed in the Skills Panel.
 Show hidden stats Open Video 
 Recommended Support Gems /5 
 Tier Gems 
 1 Prolonged Duration I , Slow Potency 
 2 Lifetap , Considered Casting , Acrimony 
 3 Prolonged Duration II , Swift Affliction II 
 4 Efficiency II , Rapid Casting II , Advancing Storm 
 5 Expand , Physical Mastery , Catalysing Elements 
 From /1
 Uncut Skill Gem (Level 11) 
 Level Effect /30 
 Level Requires Level Str Int Mana Deals 4.5 Physical damage per second Deals 6.1 damage per second of each absorbed
 Elemental Damage type 
 11 41 41 41 42 54.7 72.9 
 12 46 46 46 47 64.5 86 
 13 52 51 51 53 75.8 101.1 
 14 58 57 57 59 88.7 118.3 
 15 64 62 62 66 103.6 138.1 
 16 66 64 64 73 120.7 160.9 
 17 72 70 70 81 140.3 187.1 
 18 78 75 75 90 162.9 217.3 
 19 84 80 80 99 189 252 
 20 90 86 86 110 219.1 292.2 
 21 121 253.9 338.6 
 22 134 294.2 392.2 
 23 147 340.8 454.4 
 24 162 394.9 526.5 
 25 178 457.7 610.3 
 26 195 530.7 707.7 
 27 214 615.8 821.1 
 28 234 715 953.4 
 29 256 830.9 1107.9 
 30 281 966.4 1288.5 
 31 307 1125.1 1500.2 
 32 335 1311.3 1748.4 
 33 366 1530 2040.1 
 34 399 1787.4 2383.2 
 35 435 2090.7 2787.5 
 36 474 2448.6 3264.8 
 37 517 2871.7 3829 
 38 562 3372.7 4497 
 39 612 3966.9 5289.3 
 40 666 4672.8 6230.4 
 Acronym
 Physical damage , Modifiers , Limit 
 Id
 Tornado
 BaseType 
 Tornado
 Class 
 Skill Gems 
 TargetTypes
 Ground, Enemy, 
 Type
 Spell, Duration, Totemable, Triggerable, DegenOnlySpellDamage, Physical, Area, AreaSpell, UsableWhileMoving, DamageOverTime, Storm, Wind, Limit, InteractsWithElementalGround, Fire, Cold, Lightning
 BuffIcon
 ItemType
 Metadata/Items/Gems/SkillGemTornado
 ActiveSkillsCode
 tornado
 Version history /12 
 Version Changes 
 1.0.1 * Fixed a bug where Archon of Chayula tornadoes would break stealth even if you used the Archon skill before entering Stealth.
 1.0.0C * Blazing Vortex , Tornado Shot and Tempest of the Snowy Peaks Tornados now have Returning Projectiles cannot be copied, following the change made in 1.0.0b.
 1.0.0B * Returning Projectiles copied from Blazing Vortex or Tornado Shot Tornados now deal no damage. There will be a further change in a restart patch to adjust this behaviour.
 1.0.0 - Now grants the Storm Caster Skill, which creates a Lightning Tornado or Cold Tornado periodically sweeping through enemies.
 - Spirit Of The Owl : Players possessed by the Spirit Of The Owl have 25% increased Energy Shield Recharge Rate, 30% increased Damage, and Gain 20% of Damage as Extra Cold Damage. Players will also periodically summon a spiritual Owl that conjures a Freezing and Chilling Cold tornado.
 - Tornado : Now has +1 to tornado limit (previously +2).
 - Tornado : Now deals 50% more Physical Damage at all gem levels. Now has Fire, Cold and Lightning tags.
 0.4.0d * Fixed a bug where the Abyssal Tornado Effect Microtransaction would remain visible forever if it has absorbed shocked ground.
 0.4.0c * Fixed a bug where Bahlak, the Sky Seer could fail to deactivate its Tornado skill.
 0.4.0 - Added Wind type to the following Skills: Twister, Whirling Slash, Wind Blast, Wing Blast, Whirlwind Lance, Wind Serpent's Fury, Tornado, Tornado Shot, the Projectiles created by Staggering Palm
 0.2.1 * Rat Tornadoes from the Infested Ritual type have had their damage and move speed reduced slightly.
 0.2.0e * Tornado Shot now has a maximum Tornado duration of 15 seconds at all Gem levels (previously 7-7.9 at Gem levels 11-20).
 * Dread Servant 's undead tornados no longer benefit from additional projectile modifiers, and now deal damage far less frequently.
 0.2.0 - Tornado Shot's splitting effect now also applies to thrown Spears.
 0.1.1 * Adjusted the damaging area of Bahlak, the Sky Seer's Tornadoes to more closely match the visual effects. Tornadoes now push you slightly away when they appear, and now deal less damage when they first appear before ramping up.
 0.1.0e * Tornado Shot 's Damage over Time has been adjusted, it is now slightly higher at Lower Levels, and substantially lower at Higher Levels. The intention of this ability was to propagate your other Bow skills, as opposed to doing an immense amount of damage itself.
 * Fixed a bug where Ballista skills didn't work with Tornadoes created by Tornado Shot.
 Supported By /63 
 Efficiency I Tier: 1
 Supports any Skill with a cost, making it cost less to use. Cannot Support Skills which reserve Spirit .
 Tornado 
 Efficiency II Tier: 4 (Item Level 45)
 Supports any Skill with a cost, making it cost less to use. Cannot Support Skills which reserve Spirit .
 Tornado 
 Brutality I Tier: 1
 Supports any Skill that deals damage, boosting its Physical damage at the expense of all other Damage Types .
 Tornado 
 Brutality II Tier: 2 (Item Level 16)
 Supports any Skill that deals damage, boosting its Physical damage at the expense of all other Damage Types .
 Tornado 
 Pure Brutality Tier: 5 (Item Level 55)
 Supports any Skill that deals damage, boosting its Physical damage at the expense of all other Damage Types .
 Tornado 
 Lifetap Tier: 2 (Item Level 16)
 Supports any Skill, turning its Mana cost into a Life cost. Cannot Support Skills which reserve Spirit .
 Tornado 
 Atalui's Bloodletting Supports any Skill, turning a portion of its Mana cost into a Life cost. Supported Skills also Gain a portion of their Life cost as extra Physical damage. Cannot Support Skills which reserve Spirit .
 Tornado 
 Compressed Duration I Tier: 1
 Supports any Skill with a duration, making that duration shorter.
 Tornado 
 Compressed Duration II Tier: 3 (Item Level 33)
 Supports any Skill with a duration, making that duration shorter.
 Tornado 
 Prolonged Duration I Tier: 1
 Supports any Skill with a duration, making that duration longer.
 Tornado 
 Prolonged Duration II Tier: 3 (Item Level 33)
 Supports any Skill with a duration, making that duration longer.
 Tornado 
 Rageforged I Tier: 4 (Item Level 45)
 Supports any damaging Skill that you use or Trigger yourself, causing it to spend Rage to deal more damage. If you don't have enough Rage to spend, the damage bonus will not apply.
 Tornado 
 Rageforged II Tier: 5 (Item Level 55)
 Supports any damaging Skill that you use or Trigger yourself, causing it to spend Rage to deal more damage, with a chance to skip spending Rage while still benefitting as though it had. If you don't have enough Rage to spend, the damage bonus will not apply.
 Tornado 
 Uhtred's Exodus Supports Skills which have levels, granting them many additional levels as long as no other Support Gems are Supporting the Skill.
 Tornado 
 Uhtred's Omen Supports Skills which have levels, granting them many additional levels as long as exactly one other Support Gem is Supporting the Skill.
 Tornado 
 Uhtred's Augury Supports Skills which have levels, granting them many additional levels as long as exactly two other Support Gems are Supporting the Skill.
 Tornado 
 Overabundance I Tier: 1
 Supports Skills which have a Limit , increasing that Limit at the cost of their duration..
 Tornado 
 Overabundance II Tier: 4 (Item Level 45)
 Supports Skills which have a Limit , increasing that Limit at the cost of their duration..
 Tornado 
 Overabundance III Supports Skills which have a Limit , doubling that Limit but Cursing yourself on use. Cannot Support Persistent Skills.
 Tornado 
 Mobility Tier: 3 (Item Level 33)
 Supports Skills that can be used while moving, allowing you to move faster while using them.
 Tornado 
 Swift Affliction I Tier: 1
 Supports any Skill that deals damage, causing it to deal more damage over time but have a shorter duration.
 Tornado 
 Swift Affliction II Tier: 3 (Item Level 33)
 Supports any Skill that deals damage, causing it to deal more damage over time but have a shorter duration.
 Tornado 
 Acute Affliction Tier: 5 (Item Level 55)
 Supports any Skill that deals damage, causing effects with a duration of one second or less to deal more non- Ailment damage over time.
 Tornado 
 Slow Potency Tier: 1
 Supports any Skill, causing Slows it inflicts to be more powerful.
 Tornado 
 Deliberation Tier: 3 (Item Level 33)
 Supports Skills that can be used while moving, causing you to move slower while using them, but granting more damage in exchange.
 Tornado 
 Charge Inhibitor Tier: 2 (Item Level 16)
 Supports any Skill you use or Trigger yourself, causing it to deal more Damage if you have a Charge but prevents it from consuming Charges . Cannot Support Skills which require Charges to be used.
 Tornado 
 Magnified Area I Tier: 1
 Supports any Skill with an area of effect, making it larger.
 Tornado 
 Magnified Area II Tier: 3 (Item Level 33)
 Supports any Skill with an area of effect, making it larger.
 Tornado 
 Rapid Casting I Tier: 1
 Supports Spells , causing them to cast faster.
 Tornado 
 Rapid Casting II Tier: 4 (Item Level 45)
 Supports Spells , causing them to cast faster.
 Tornado 
 Shifting Rapid Casting Tier: 5 (Item Level 55)
 Supports Spells , causing them to cast faster for each different Spell you've cast in the last eight seconds.
 Tornado 
 Concentrated Area Tier: 1
 Supports any Skill with an area of effect, causing that area to be smaller but any area damage it deals to be higher.
 Tornado 
 Arcane Surge Tier: 1
 Supports Spells you cast yourself, tracking the mana you spend to cast them. Spending enough mana grants a burst of Mana Regeneration and Cast Speed.
 Tornado 
 Expand Tier: 5 (Item Level 55)
 Supports Spells you cast yourself, Sealing them over time. The Seals are broken when cast, increasing area of effect. Cannot Support Channelling Skills or Skills with a Cooldown or which already gain Seals.
 Tornado 
 Hourglass Tier: 1
 Supports any damaging Skill that you use yourself, causing it to deal significantly more damage but gain a long Cooldown. Cannot Support Skills which already have a Cooldown.
 Tornado 
 Minion Pact I Tier: 1
 Supports damaging Skills you use yourself, draining the life from one of your Minions on use in order to boost the Skill's damage. Only takes effect if you have a Minion with enough Life to drain the full amount.
 Tornado 
 Minion Pact II Tier: 4 (Item Level 45)
 Supports damaging Skills you use yourself, draining the life from one of your Minions on use in order to boost the Skill's damage. Only takes effect if you have a Minion with enough Life to drain the full amount.
 Tornado 
 Fire Mastery Tier: 5 (Item Level 55)
 Supports Fire Skills, granting them an additional level. Cannot Support Skills which do not have levels.
 Tornado 
 Cold Mastery Tier: 5 (Item Level 55)
 Supports Cold Skills, granting them an additional level. Cannot Support Skills which do not have levels.
 Tornado 
 Lightning Mastery Tier: 5 (Item Level 55)
 Supports Lightning Skills, granting them an additional level. Cannot Support Skills which do not have levels.
 Tornado 
 Physical Mastery Tier: 5 (Item Level 55)
 Supports Physical Skills, granting them an additional level. Cannot Support Skills which do not have levels.
 Tornado 
 Intense Agony Tier: 2 (Item Level 16)
 Supports Spells that deal non- Ailment damage over time, causing them to have a shorter duration but deal substantially more damage over time with Debuffs inflicted against targets on full Life.
 Tornado 
 Drain Ailments Tier: 3 (Item Level 33)
 Supports Spells that deal non- Ailment damage over time, causing them to consume Ailments on targets it applies damage over time Debuffs to in order to deal substantially more damage over time.
 Tornado 
 Potent Exposure Tier: 2 (Item Level 16)
 Supports Skills which can inflict Exposure on targets, increasing the effect of that Exposure .
 Tornado 
 Considered Casting Tier: 2 (Item Level 16)
 Supports Spell Skills that Hit and you cast yourself, boosting damage at the cost of Cast Speed.
 Tornado 
 Expanse Tier: 1
 Supports any Skill that you use yourself, granting it significantly larger area of effect but causing it to gain a long Cooldown. Cannot Support Skills which already have a Cooldown.
 Tornado 
 Zenith I Tier: 1
 Supports Spell Skills. Supported Skills deal more damage while you are above 90% of your maximum Mana. Cannot Support Skills used by Minions .
 Tornado 
 Zenith II Tier: 3 (Item Level 33)
 Supports Spell Skills. Supported Skills have increased Mana cost Efficiency and deal more damage while you are above 90% of your maximum Mana. Cannot Support Skills used by Minions .
 Tornado 
 Derange Tier: 4 (Item Level 45)
 Supports Skills which you use yourself which can deal damage. Supported Skills gain an Energy Shield cost equal to their Mana cost, while also dealing more non- Ailment damage over time.
 Tornado 
 Profanity Tier: 1
 Supports Skills you use yourself. Supported Skills consume a Corpse on use, dealing more Chaos damage if they do.
 Tornado 
 Pervasive Profanity Tier: 5 (Item Level 55)
 Supports Skills you use yourself. Supported Skills consume a Corpse on use, dealing more Chaos damage if they do.
 Tornado 
 Acrimony Tier: 2 (Item Level 16)
 Supports Skills which deal damage. Non- Ailment damage over time from Supported Skills deals more damage and cause targets to have reduced Life regeneration rate. Cannot Support Skills used by Minions .
 Tornado 
 Catharsis Disabled, does nothing.
 Tornado 
 Atziri's Call [DNT-UNUSED] Supports Spells you use yourself which Hit targets. On Critical Hit with Supported Spells , Trigger Atziri's Storm at the location of the nearest target.
 Tornado 
 Varashta's Blessing Supports any Skill that can deal damage, causing it to deal more damage for each different Command Skill you have used in the past few seconds. Cannot Support Skills used by Minions .
 Tornado 
 Morgana's Tempest Supports Storm Skills, increasing their Limit and causing them to move quickly from the user to the target location. Cannot Support Triggered Skills.
 Tornado 
 Advancing Storm Tier: 4 (Item Level 45)
 Supports Storm Skills, causing them to appear at the user's location and move towards the target location.
 Tornado 
 Catalysing Elements Tier: 5 (Item Level 55)
 Supports Skills which are boosted by Elemental Ground Surfaces , Triggering Catalysing Discharge of the corresponding type when they are boosted by an allied Elemental Ground Surface .
 Tornado 
 Reprieve Tier: 3 (Item Level 33)
 Supports Skills you use yourself, causing nearby targets to be briefly Slowed on Skill use.
 Tornado 
 Growing Storm Tier: 4 (Item Level 45)
 Supports Storm Skills, causing them to increase in area every second.
 Tornado 
 Lundara's Gale Supports Storm Skills, causing them to Trigger Gale repeatedly for their duration, firing twisters that deal spell damage and gain extra damage from Elemental Ground Surfaces .
 Tornado 
 Trickster's Shard Supports non-instant Spells you cast yourself. Supported Spells will Trigger Fragment Self, creating a Fractured Mimic which will cast that Spell if you get enough of them.
 Tornado 
 Runic Extraction Supports any Skill that deals damage. Targets you kill with Supported Skills have a chance to drop a Verisium Infusion Remnant .
 Tornado 
 Microtransactions /3 
 Shark Tornado Effect 
 Tornado Skin , Animal 
 Cost: 130 
 Your Tornado becomes a Shark Effect.
 Abyssal Tornado Effect 
 Tornado Skin , Abyss 
 Cost: 100 
 Your Tornado becomes an Abyssal Effect.
 Radiant Tornado Effect 
 Tornado Skin , Radiant 
 Cost: 100 
 Your Tornado becomes a Radiant Effect.
 Tornado 
 You are taking Physical Damage over time and your Movement Speed is being reduced due to being inside the Tornado. An additional stack of this effect is applied when deep inside the Tornado.
 base_movement_velocity_+%
 base_physical_damage_taken_per_minute
 BuffGroupsID
 29
 IsBuffDefinition
 1
 BuffMergeModesID
 1
 Code base physical damage taken per minute IsPublic 0 IsLocal 0 IsWeaponLocal 0 IsProxied 1 IsParty 0 IsVirtual 0 IsScalable 1 StatSemantics 3 
 Code base movement velocity +% IsPublic 1 IsLocal 0 IsWeaponLocal 0 IsProxied 1 IsParty 0 IsVirtual 0 IsScalable 1 StatSemantics 1 
 Tornado 
 You are taking Physical Damage over time and your Movement Speed is being reduced due to being inside the Tornado. An additional stack of this effect is applied when deep inside the Tornado.
 base_movement_velocity_+%
 base_physical_damage_taken_per_minute
 BuffGroupsID
 29
 IsBuffDefinition
 1
 BuffMergeModesID
 1
 Code base physical damage taken per minute IsPublic 0 IsLocal 0 IsWeaponLocal 0 IsProxied 1 IsParty 0 IsVirtual 0 IsScalable 1 StatSemantics 3 
 Code base movement velocity +% IsPublic 1 IsLocal 0 IsWeaponLocal 0 IsProxied 1 IsParty 0 IsVirtual 0 IsScalable 1 StatSemantics 1 
 Tornado 
 You are taking Physical Damage over time while inside the Tornado
 base_physical_damage_taken_per_minute
 BuffGroupsID
 29
 IsBuffDefinition
 1
 BuffMergeModesID
 1
 Code base physical damage taken per minute IsPublic 0 IsLocal 0 IsWeaponLocal 0 IsProxied 1 IsParty 0 IsVirtual 0 IsScalable 1 StatSemantics 3 
 Tornado 
 You are taking Physical Damage over time and your Movement Speed is being reduced due to being inside the Tornado. An additional stack of this effect is applied when deep inside the Tornado.
 base_movement_velocity_+%
 base_physical_damage_taken_per_minute
 BuffGroupsID
 29
 IsBuffDefinition
 1
 BuffMergeModesID
 1
 Code base physical damage taken per minute IsPublic 0 IsLocal 0 IsWeaponLocal 0 IsProxied 1 IsParty 0 IsVirtual 0 IsScalable 1 StatSemantics 3 
 Code base movement velocity +% IsPublic 1 IsLocal 0 IsWeaponLocal 0 IsProxied 1 IsParty 0 IsVirtual 0 IsScalable 1 StatSemantics 1 
 Tornado 
 Construct
 monster no drops or experience [1] 
 Tornado " data-category="MonsterVarieties"> Spectre Tags construct , ghost_armour , is_unarmed , non_attacking , very_slow_movement Life
 100%
 Resistance
 0% 
 0% 
 0% 
 0% 
 Damage
 100%
 Accuracy
 100%
 Critical Hits Chance
 5%
 Critical Damage Bonus 
 +30%
 Attack Distance
 6 ~ 6
 Attack Time
 1 Second
 Damage Spread
 ±0%
 Experience
 100%
 Model Size
 100%
 Type
 Tornado
 Metadata
 Tornado 
 IsSummoned
 Y
 Reservation
 50
 Resistance
 0% 
 0% 
 0% 
 0% 
 Reservation
 30%
 Resistance
 0% 
 0% 
 0% 
 0% 
 Show AI Script Object Type
 version 2
extends "Metadata/Monsters/Monster"
BaseEvents
{
 on_construction_complete = "this.immune_to_hellscape = true;"
}
Animated
{
 animated_object = "Metadata/Monsters/Daemon/Daemon.ao"
}
Positioned
{
 trigger_blocking = true
}
Stats
{
 immune_to_curses = 1
 immune_to_auras_from_other_entities = 1
 set_item_drop_slots = 0
 set_monster_no_drops_or_experience = 1
 set_monster_do_not_fracture = 1
 set_max_frenzy_charges = 0
 set_max_endurance_charges = 0
 se
```
