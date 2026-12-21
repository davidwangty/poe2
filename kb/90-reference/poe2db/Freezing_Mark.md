# 冰凍印記 / Freezing Mark

> 來源 https://poe2db.tw/tw/Freezing_Mark · 擷取 2026-12-21T17:18:02.776Z

**說明:** 對一個目標施加印記，使其更容易被冰凍。當帶有印記的目標被冰凍時，印記會啟動並獲得一個給予額外冰冷傷害的增益效果。當你有增益效果時，對其他目標施加印記會移除該增益效果。

**Description:** Mark a target, making them more susceptible to being Frozen. When the Marked target is Frozen, the Mark Activates, granting you a Buff which gives extra Cold damage and Consuming the Mark. Marking another target while you have the Buff will remove the Buff.

## 繁中內容

```text
SkillGemFreezingMark "> 
 冰凍印記 
 印記 
 增益效果 , 冰冷 , 持續時間 
 階級: 7 
 等級: (7 — 20) 
 消耗: (33 — 79) 魔力 
 冷卻時間: 0.50 秒 
 需求: 等級 (22 — 90) , (24 — 86) 敏捷 , (24 — 86) 智慧 
 對一個目標施加 印記 ，使其更容易被 冰凍 。當帶有 印記 的目標被 冰凍 時，印記會 啟動 並獲得一個給予額外 冰冷 傷害的 增益效果 。當你有 增益效果 時，對其他目標施加 印記 會移除該 增益效果 。
 限制 1 個 標記 的目標
 擊中 帶有印記 的敵人時，造成 (28 — 35) %更多的 冰凍 累積
 有 印記 且 可冰凍 的敵人會在
 擊中 時被 冰凍 
 印記 持續時間為 8 秒
 增益效果 賦予 獲得 等同於 30 %傷害的 冰冷 傷害
 增益效果 持續時間為 10 秒
 base deal no damage [1] 
 can perform skill while moving [1] 
 movement speed +% final while performing action [-70] 
 movement speed acceleration +% per second while performing action [160] 
 movement speed while performing action locked duration % [50] 
 來自品質的額外效果： 
 擊中 帶有印記 的敵人時，造成 +(0 — 20) %更多的 冰凍 累積
 增益效果 賦予 獲得 等同於 (0 — 10) %傷害的 冰冷 傷害 
 可以在技能面板管理技能。
 Freezing Mark
 Show hidden stats Open Video 
 Recommended Support Gems /5 
 階級 寶石 
 1 效率 I , 延長持續時間 I , 汲取印記 I 
 2 死亡標記 I 
 3 延長持續時間 II , 冷卻時間恢復 I , 永恆印記 
 4 效率 II , 冷卻時間恢復 II , 汲取印記 II 
 5 冰冷專精 , 蓄電印記 
 來自 /1
 未切割的技能寶石（等級 7） 
 Level Effect /34 
 等級 Requires 等級 智慧 敏捷 魔力 擊中 帶有印記 的敵人時，造成 25 %更多的 冰凍 累積 
 7 22 24 24 33 28, 1 
 8 26 28 28 36 29, 1 
 9 31 32 32 39 29, 1 
 10 36 37 37 42 30, 1 
 11 41 41 41 46 30, 1 
 12 46 46 46 49 31, 1 
 13 52 51 51 52 31, 1 
 14 58 57 57 56 32, 1 
 15 64 62 62 59 32, 1 
 16 66 64 64 63 33, 1 
 17 72 70 70 67 33, 1 
 18 78 75 75 71 34, 1 
 19 84 80 80 75 34, 1 
 20 90 86 86 79 35, 1 
 21 83 35, 1 
 22 88 36, 1 
 23 92 36, 1 
 24 97 37, 1 
 25 102 37, 1 
 26 107 38, 1 
 27 112 38, 1 
 28 117 39, 1 
 29 123 39, 1 
 30 128 40, 1 
 31 134 40, 1 
 32 140 41, 1 
 33 146 41, 1 
 34 152 42, 1 
 35 159 42, 1 
 36 166 43, 1 
 37 172 43, 1 
 38 179 44, 1 
 39 187 44, 1 
 40 194 45, 1 
 關鍵字
 Hit , Cold damage , 增益 , 印記 , Freeze , 獲得相當 , 擊中 , 限制 
 Id
 FreezingMark
 BaseType 
 冰凍印記
 Class 
 技能寶石 
 TargetTypes
 地面, , 敵人
 Type
 圖騰技能, 法術可重複, 可觸發, 持續時間, UsableWhileMoving, Mark, 冰冷, Limit, UsableWhileMounted, 冷卻, 增益
 BuffIcon
 ItemType
 Metadata/Items/Gem/SkillGemFreezingMark
 ActiveSkillsCode
 freezing_mark
 Version history /3 
 版本 Changes 
 1.0.0 - 冰凍印記 ：現在增益效果賦予「獲得相當於傷害 10% 的額外冰冷傷害」（原為減少 50% 魔力消耗）。
 0.4.0 * 「 冰凍印記 」不再造成爆炸。現在改為在冰凍被印記的目標時，獲得一個增益效果，使你在持續時間內獲得額外冰冷傷害，或直到你重新標記其他目標為止。
 0.3.0c * 修正了以下技能未能隨著範圍傷害加成而正確成長的問題：毒素植栽、熔岩屏障、旋風之槍（僅旋風部分）、冰凍印記、電流印記以及鮮血獵犬印記。
 Supported By /35 
 效率 I 階級: 1
 輔助任何擁有消耗的技能，使其使用所需的消耗減少。無法輔助保留 精魂 的技能。
 冰凍印記 
 效率 II 階級: 4 (物品等級 45)
 輔助任何技能，使其使用消耗減少。無法輔助保留 精魂 的技能。
 冰凍印記 
 活栓 階級: 2 (物品等級 16)
 輔助任何技能，使其的魔力消耗轉換為消耗生命。無法輔助保留 精魂 的技能。
 冰凍印記 
 阿特路伊的出血 輔助任何技能，使其一部分的魔力消耗轉換為消耗生命。被輔助的技能會 獲得 相當於部分生命消耗的額外 物理 傷害。無法輔助保留 精魂 的技能。
 冰凍印記 
 縮短持續時間 I 階級: 1
 輔助任何具持續時間的技能，縮短其持續時間。
 冰凍印記 
 縮短持續時間 II 階級: 3 (物品等級 33)
 輔助任何具持續時間的技能，縮短其持續時間。
 冰凍印記 
 延長持續時間 I 階級: 1
 輔助任何具持續時間的技能，延長其持續時間。
 冰凍印記 
 延長持續時間 II 階級: 3 (物品等級 33)
 輔助任何具持續時間的技能，延長其持續時間。
 冰凍印記 
 死亡標記 I 階級: 2 (物品等級 16)
 輔助 印記 技能。增強施加於被輔助 印記 影響之目標身上的 護甲破裂 效果。
 冰凍印記 
 死亡標記 II 階級: 4 (物品等級 45)
 輔助 印記 技能。增強施加於被輔助 印記 影響之目標身上的 護甲破裂 效果。
 冰凍印記 
 烏特雷的出走 輔助擁有等級的技能，若被輔助的技能沒有搭配其他輔助寶石，則賦予其許多額外等級。
 冰凍印記 
 烏特雷的徵兆 輔助可升級的技能，若被輔助的技能恰好搭配一顆其他輔助寶石，則賦予其額外等級。無法輔助無等級的技能。
 冰凍印記 
 烏特雷的占卜術 輔助可升級的技能，若被輔助的技能恰好搭配兩顆其他輔助寶石，則賦予其額外等級。無法輔助無等級的技能。
 冰凍印記 
 恢復 I 階級: 2 (物品等級 16)
 輔助由你自身使用、非立即、且擁有冷卻時間的技能，給予其在冷卻時間內的使用次數。
 冰凍印記 
 恢復 II 階級: 4 (物品等級 45)
 輔助由你自身使用、非立即、且擁有冷卻時間的技能，給予其在冷卻時間內的使用次數。
 冰凍印記 
 恢復 III 階級: 5 (物品等級 55)
 輔助會由你自己使用、非即時且具有冷卻時間的技能，賦予該冷卻時間額外的使用次數，並使該技能在使用且進入冷卻時恢復你的生命。
 冰凍印記 
 過剩 I 階級: 1
 輔助那些同時只能擁有 有限 數量效果的技能，增加該 上限 ，但會縮短效果持續時間。僅適用於使用「 上限 」一詞的限制。
 冰凍印記 
 過剩 II 階級: 4 (物品等級 45)
 輔助那些同時只能擁有 有限 數量效果的技能，增加該 上限 ，但會縮短效果持續時間。僅適用於使用「 上限 」一詞的限制。
 冰凍印記 
 過剩 III 輔助同時只能擁有 有限 數量效果的技能，將 上限 增加至兩倍，但使用時會 詛咒 你自己。僅適用於使用「 上限 」一詞的限制。無法輔助 持續 技能。
 冰凍印記 
 機動性 階級: 3 (物品等級 33)
 輔助移動時可使用的技能，讓你在使用時移動得更快。
 冰凍印記 
 冷卻時間恢復 I 階級: 3 (物品等級 33)
 輔助具冷卻時間的技能，增加其 冷卻時間恢復率 速度。無法輔助由 召喚物 使用的技能。
 冰凍印記 
 冷卻時間恢復 II 階級: 4 (物品等級 45)
 輔助具冷卻時間的技能，增加其 冷卻時間恢復率 速度。無法輔助由 召喚物 使用的技能。
 冰凍印記 
 審慎 階級: 3 (物品等級 33)
 輔助可在移動期間使用的技能，使你在使用時移動較慢，但賦予更多傷害作為交換。
 冰凍印記 
 阿茲里的不耐 輔助由自身使用、且具有冷卻時間的技能，大幅增加其 冷卻時間恢復率 速度，但使用時會使你失去生命、魔力和能量護盾。無法輔助 主要 、 持續 、或是由 召喚物 使用的技能。
 冰凍印記 
 蓄電印記 階級: 5 (物品等級 55)
 輔助 印記 技能，使其 啟動 時 觸發 蓄電印記。 蓄電印記會在目標位置創造 感電地面 。
 冰凍印記 
 冰冷專精 階級: 5 (物品等級 55)
 輔助 冰冷 技能，使其獲得一等額外等級。不能輔助沒有等級的技能。
 冰凍印記 
 瀆神 階級: 1
 輔助由自身的技能。被輔助的技能在使用時會消耗一具 屍體 ，以造成更多 混沌 傷害。
 冰凍印記 
 全境瀆神 階級: 5 (物品等級 55)
 輔助由自身的技能。被輔助的技能在使用時會消耗一具 屍體 ，以造成更多 混沌 傷害。
 冰凍印記 
 宣洩 已禁用，什麼都不會做。
 冰凍印記 
 汲取印記 I 階級: 1
 輔助 印記 技能，使你的 攻擊 擊中 被該技能標記的目標時偷取 魔力 。
 冰凍印記 
 汲取印記 II 階級: 4 (物品等級 45)
 輔助 印記 技能，使你的 攻擊 擊中 被該技能標記的目標時偷取 生命 和 魔力 。
 冰凍印記 
 永恆印記 階級: 3 (物品等級 33)
 輔助 印記 技能，使其在 啟動 時不會被 消耗 。
 冰凍印記 
 緩行 階級: 3 (物品等級 33)
 輔助由你自身使用的技能，使周遭目標在使用技能時被略為 緩速 。
 冰凍印記 
 烏特雷的儀式 輔助具有冷卻時間的技能，使其使用時獲得 滿溢聖杯 。被輔助的技能在你的生命藥劑效果期間造成更多傷害，並在你的魔力藥劑效果期間獲得更高的魔力消耗 效用 。
 冰凍印記 
 烏特雷的星座 輔助由自身使用、具有冷卻時間的非即時技能，為其額外賦予兩次冷卻用量，並根據你最近使用過的不同冷卻時間技能數量獲得更多傷害。
 冰凍印記 
 商城物品 /1 
 冰凍印記．譫妄 
 冰凍印記外觀 , 譫妄異域 
 Cost: 75 
 將技能「冰凍印記」的特效替換為譫妄。
 冰凍印記 
 freezing_mark
 hit_damage_freeze_multiplier_+%_final_on_self_from_freezing_mark
 Freezing Mark
 IsSkillBuff
 1
 BuffGroupsID
 29
 IsBuffDefinition
 1
 BuffMergeModesID
 14
 Buff Related /1 
 tbl code mod 
 MarkTypes FreezingMark 
 Code hit damage freeze multiplier +% final on self from freezing mark IsPublic 0 IsLocal 0 IsWeaponLocal 0 IsProxied 1 IsParty 0 IsVirtual 0 IsScalable 1 StatSemantics 1 
 冰凍印記 
 獲得額外的 冰冷 傷害
 non_skill_base_all_damage_%_to_gain_as_cold
 Freezing Mark
 BuffGroupsID
 29
 IsBuffDefinition
 1
 BuffMergeModesID
 3
 Code non skill base all damage % to gain as cold IsPublic 0 IsLocal 0 IsWeaponLocal 0 IsProxied 1 IsParty 0 IsVirtual 0 IsScalable 1 StatSemantics 1 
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
SkillGemFreezingMark "> 
 Freezing Mark 
 Mark 
 Buff , Cold , Duration 
 Tier: 7 
 Level: (7 — 20) 
 Cost: (33 — 79) Mana 
 Cooldown Time: 0.50 s 
 Requires: Level (22 — 90) , (24 — 86) Dex , (24 — 86) Int 
 Mark a target, making them more susceptible to being Frozen . When the Marked target is Frozen , the Mark Activates , granting you a Buff which gives extra Cold damage and Consuming the Mark . Marking another target while you have the Buff will remove the Buff .
 Limit 1 Marked targets
 Hits against Marked enemy cause (28 — 35) % more Freeze buildup
 Marked enemy becomes Frozen when
 Hit while Primed for Freeze 
 Mark duration is 8 seconds
 Buff grants 30 % of damage Gained as Cold damage
 Buff duration is 10 seconds
 base deal no damage [1] 
 can perform skill while moving [1] 
 movement speed +% final while performing action [-70] 
 movement speed acceleration +% per second while performing action [160] 
 movement speed while performing action locked duration % [50] 
 Additional Effects From Quality: 
 Hits against Marked enemy cause +(0 — 20) % more Freeze buildup
 Buff grants (0 — 10) % of damage Gained as Cold damage 
 Skills can be managed in the Skills Panel.
 Show hidden stats Open Video 
 Recommended Support Gems /5 
 Tier Gems 
 1 Efficiency I , Prolonged Duration I , Mark of Siphoning I 
 2 Mark for Death I 
 3 Prolonged Duration II , Cooldown Recovery I , Eternal Mark 
 4 Efficiency II , Cooldown Recovery II , Mark of Siphoning II 
 5 Cold Mastery , Charged Mark 
 From /1
 Uncut Skill Gem (Level 7) 
 Level Effect /34 
 Level Requires Level Int Dex Mana Hits against Marked enemy cause 25 % more Freeze buildup 
 7 22 24 24 33 28, 1 
 8 26 28 28 36 29, 1 
 9 31 32 32 39 29, 1 
 10 36 37 37 42 30, 1 
 11 41 41 41 46 30, 1 
 12 46 46 46 49 31, 1 
 13 52 51 51 52 31, 1 
 14 58 57 57 56 32, 1 
 15 64 62 62 59 32, 1 
 16 66 64 64 63 33, 1 
 17 72 70 70 67 33, 1 
 18 78 75 75 71 34, 1 
 19 84 80 80 75 34, 1 
 20 90 86 86 79 35, 1 
 21 83 35, 1 
 22 88 36, 1 
 23 92 36, 1 
 24 97 37, 1 
 25 102 37, 1 
 26 107 38, 1 
 27 112 38, 1 
 28 117 39, 1 
 29 123 39, 1 
 30 128 40, 1 
 31 134 40, 1 
 32 140 41, 1 
 33 146 41, 1 
 34 152 42, 1 
 35 159 42, 1 
 36 166 43, 1 
 37 172 43, 1 
 38 179 44, 1 
 39 187 44, 1 
 40 194 45, 1 
 Acronym
 Hit , Cold damage , Buff , Mark , Freeze , Gain , Hits , Limit 
 Id
 FreezingMark
 BaseType 
 Freezing Mark
 Class 
 Skill Gems 
 TargetTypes
 Ground, , Enemy
 Type
 Totemable, Multicastable, Triggerable, Duration, UsableWhileMoving, Mark, Cold, Limit, UsableWhileMounted, Cooldown, Buff
 BuffIcon
 ItemType
 Metadata/Items/Gem/SkillGemFreezingMark
 ActiveSkillsCode
 freezing_mark
 Version history /3 
 Version Changes 
 1.0.0 - Freezing Mark : Now has Buff grants +10% of damage Gained as Cold damage (previously 50% reduced mana cost).
 0.4.0 - Freezing Mark: No longer causes an explosion. Instead, Freezing the marked target grants a Buff that grants damage extra as Cold damage for a duration, or until you mark another target.
 0.3.0c * Fixed a bug where the following skills were not scaling with modifiers to area damage: Toxic Growth, Magma Barrier, Whirlwind Lance (whirlwind only), Freezing Mark, Voltaic Mark, and Bloodhound's Mark.
 Supported By /35 
 Efficiency I Tier: 1
 Supports any Skill with a cost, making it cost less to use. Cannot Support Skills which reserve Spirit .
 Freezing Mark 
 Efficiency II Tier: 4 (Item Level 45)
 Supports any Skill with a cost, making it cost less to use. Cannot Support Skills which reserve Spirit .
 Freezing Mark 
 Lifetap Tier: 2 (Item Level 16)
 Supports any Skill, turning its Mana cost into a Life cost. Cannot Support Skills which reserve Spirit .
 Freezing Mark 
 Atalui's Bloodletting Supports any Skill, turning a portion of its Mana cost into a Life cost. Supported Skills also Gain a portion of their Life cost as extra Physical damage. Cannot Support Skills which reserve Spirit .
 Freezing Mark 
 Compressed Duration I Tier: 1
 Supports any Skill with a duration, making that duration shorter.
 Freezing Mark 
 Compressed Duration II Tier: 3 (Item Level 33)
 Supports any Skill with a duration, making that duration shorter.
 Freezing Mark 
 Prolonged Duration I Tier: 1
 Supports any Skill with a duration, making that duration longer.
 Freezing Mark 
 Prolonged Duration II Tier: 3 (Item Level 33)
 Supports any Skill with a duration, making that duration longer.
 Freezing Mark 
 Mark for Death I Tier: 2 (Item Level 16)
 Supports Mark Skills. Armour Break applied to targets affected by Supported Marks is more effective.
 Freezing Mark 
 Mark for Death II Tier: 4 (Item Level 45)
 Supports Mark Skills. Armour Break applied to targets affected by Supported Marks is more effective.
 Freezing Mark 
 Uhtred's Exodus Supports Skills which have levels, granting them many additional levels as long as no other Support Gems are Supporting the Skill.
 Freezing Mark 
 Uhtred's Omen Supports Skills which have levels, granting them many additional levels as long as exactly one other Support Gem is Supporting the Skill.
 Freezing Mark 
 Uhtred's Augury Supports Skills which have levels, granting them many additional levels as long as exactly two other Support Gems are Supporting the Skill.
 Freezing Mark 
 Second Wind I Tier: 2 (Item Level 16)
 Supports non-instant Skills you use yourself which have a Cooldown, giving them extra uses of that Cooldown.
 Freezing Mark 
 Second Wind II Tier: 4 (Item Level 45)
 Supports non-instant Skills you use yourself which have a Cooldown, giving them extra uses of that Cooldown.
 Freezing Mark 
 Second Wind III Tier: 5 (Item Level 55)
 Supports non-instant Skills you use yourself which have a Cooldown, giving them extra uses of that Cooldown and causing them to recover your Life when a Skill is used and goes on Cooldown. 
 Freezing Mark 
 Overabundance I Tier: 1
 Supports Skills which have a Limit , increasing that Limit at the cost of their duration..
 Freezing Mark 
 Overabundance II Tier: 4 (Item Level 45)
 Supports Skills which have a Limit , increasing that Limit at the cost of their duration..
 Freezing Mark 
 Overabundance III Supports Skills which have a Limit , doubling that Limit but Cursing yourself on use. Cannot Support Persistent Skills.
 Freezing Mark 
 Mobility Tier: 3 (Item Level 33)
 Supports Skills that can be used while moving, allowing you to move faster while using them.
 Freezing Mark 
 Cooldown Recovery I Tier: 3 (Item Level 33)
 Supports Skills with Cooldowns, increasing the rate at which those Cooldowns Recover . Cannot Support the Skills of Minions .
 Freezing Mark 
 Cooldown Recovery II Tier: 4 (Item Level 45)
 Supports Skills with Cooldowns, increasing the rate at which those Cooldowns Recover . Cannot Support the Skills of Minions .
 Freezing Mark 
 Deliberation Tier: 3 (Item Level 33)
 Supports Skills that can be used while moving, causing you to move slower while using them, but granting more damage in exchange.
 Freezing Mark 
 Atziri's Impatience Supports Skills you use yourself that have Cooldowns, dramatically increasing the rate at which those Cooldowns Recover , but causing you to lose Life, Mana, and Energy Shield when they are used. Cannot Support Meta Skills or Persistent Skills, or Skills used by Minions .
 Freezing Mark 
 Charged Mark Tier: 5 (Item Level 55)
 Supports Mark Skills, causing them to Trigger Charged Mark when they are Activated . Charged Mark creates Shocked Ground at the target's location.
 Freezing Mark 
 Cold Mastery Tier: 5 (Item Level 55)
 Supports Cold Skills, granting them an additional level. Cannot Support Skills which do not have levels.
 Freezing Mark 
 Profanity Tier: 1
 Supports Skills you use yourself. Supported Skills consume a Corpse on use, dealing more Chaos damage if they do.
 Freezing Mark 
 Pervasive Profanity Tier: 5 (Item Level 55)
 Supports Skills you use yourself. Supported Skills consume a Corpse on use, dealing more Chaos damage if they do.
 Freezing Mark 
 Catharsis Disabled, does nothing.
 Freezing Mark 
 Mark of Siphoning I Tier: 1
 Supports Mark Skills, causing targets they Mark to Leech Mana to you when you Hit them with Attacks .
 Freezing Mark 
 Mark of Siphoning II Tier: 4 (Item Level 45)
 Supports Mark Skills, causing targets they Mark to Leech Life and Mana to you when you Hit them with Attacks .
 Freezing Mark 
 Eternal Mark Tier: 3 (Item Level 33)
 Supports Mark Skills, causing them to not be Consumed the first time they are Activated .
 Freezing Mark 
 Reprieve Tier: 3 (Item Level 33)
 Supports Skills you use yourself, causing nearby targets to be briefly Slowed on Skill use.
 Freezing Mark 
 Uhtred's Rite Supports Skills with Cooldowns, causing them to grant Overflowing Chalice when used. Supported Skills deal more damage during the effect of your Life Flask and have increased Mana Cost Efficiency during the effect of your Mana Flask.
 Freezing Mark 
 Uhtred's Constellation Supports non-instant Skills you use yourself which have a Cooldown, granting them two additional Cooldown uses and more damage per different Skill with a Cooldown you have used recently.
 Freezing Mark 
 Microtransactions /1 
 Delirium Freezing Mark Effect 
 Freezing Mark Skin , Delirium 
 Cost: 75 
 Your Freezing Mark becomes a Delirium Effect.
 Freezing Mark 
 freezing_mark
 hit_damage_freeze_multiplier_+%_final_on_self_from_freezing_mark
 IsSkillBuff
 1
 BuffGroupsID
 29
 IsBuffDefinition
 1
 BuffMergeModesID
 14
 Buff Related /1 
 tbl code mod 
 MarkTypes FreezingMark 
 Code hit damage freeze multiplier +% final on self from freezing mark IsPublic 0 IsLocal 0 IsWeaponLocal 0 IsProxied 1 IsParty 0 IsVirtual 0 IsScalable 1 StatSemantics 1 
 Freezing Mark 
 Gaining extra damage as Cold damage.
 non_skill_base_all_damage_%_to_gain_as_cold
 BuffGroupsID
 29
 IsBuffDefinition
 1
 BuffMergeModesID
 3
 Code non skill base all damage % to gain as cold IsPublic 0 IsLocal 0 IsWeaponLocal 0 IsProxied 1 IsParty 0 IsVirtual 0 IsScalable 1 StatSemantics 1 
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
 Disclaimers 
 Patreon 
 Community
 /u/chuanhsing 
 Copyright &copy; 2014-2026 PoE2DB.
```
