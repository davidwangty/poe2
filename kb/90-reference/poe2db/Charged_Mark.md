# 蓄電印記 / Charged Mark

> 來源 https://poe2db.tw/tw/Charged_Mark · 擷取 2026-12-23T19:43:18.342Z

**說明:** 輔助印記技能，使其啟動時觸發蓄電印記。 蓄電印記會在目標位置創造感電地面。

**Description:** Supports Mark Skills, causing them to Trigger Charged Mark when they are Activated. Charged Mark creates Shocked Ground at the target's location.

## 繁中內容

```text
SupportGemChargedMark "> 
 蓄電印記 
 輔助 
 法術 , 觸發 , 範圍效果 , 印記 , 持續時間 
 階級: 5 (物品等級 55) 
 類別 : 蓄電印記 
 輔助需求 ： +5 敏捷 
 輔助 印記 技能，使其 啟動 時 觸發 蓄電印記。 蓄電印記會在目標位置創造 感電地面 。
 輔助 
 被輔助的 印記 技能 啟動 時會 觸發 蓄能印記
 蓄電印記 
 等級: (1 — 20) 
 此技能會複製插槽內的寶石等級 
 施放時間: 立即 
 感電地面 範圍為 (1.4 — 2.3) 公尺
 創造持續 6 秒的 感電地面 
 triggerable in any set [1] 
 將此寶石放入技能面板中的輔助寶石插槽，以將其效果套用至該技能。你無法在一個技能中同時插入多個同一類別的輔助寶石。
 Charged Mark
 Show hidden stats 
 技能寶石 /2 
 階級 寶石 
 7 狙擊者印記 , 電流印記 , 冰凍印記 
 9 鮮血獵犬印記 
 來自 /1
 未切割的輔助寶石（等級 5） 
 Level Effect /40 
 等級 Requires 等級 敏捷 魔力 CooldownTime 感電地面 範圍為 1.4 公尺 
 1 0 0 100% 0 1.4 
 2 0 1.4 
 3 0 1.5 
 4 0 1.5 
 5 0 1.6 
 6 0 1.6 
 7 0 1.7 
 8 0 1.7 
 9 0 1.8 
 10 0 1.8 
 11 0 1.9 
 12 0 1.9 
 13 0 2 
 14 0 2 
 15 0 2.1 
 16 0 2.1 
 17 0 2.2 
 18 0 2.2 
 19 0 2.3 
 20 0 2.3 
 21 2.4 
 22 2.4 
 23 2.4 
 24 2.5 
 25 2.5 
 26 2.5 
 27 2.6 
 28 2.6 
 29 2.6 
 30 2.7 
 31 2.7 
 32 2.7 
 33 2.8 
 34 2.8 
 35 2.8 
 36 2.9 
 37 2.9 
 38 2.9 
 39 3 
 40 3 
 關鍵字
 觸發 , 印記 , 感電 
 Id
 ChargedMarkSupport
 BaseType 
 蓄電印記
 Class 
 輔助寶石 
 ItemType
 Metadata/Items/Gems/SupportGemChargedMark
 Version history /1 
 版本 Changes 
 1.0.0 - 原本擁有 0 魔力消耗的固有觸發技能與輔助，現在改為沒有消耗。先前這會使額外消耗的來源（魔力、生命消耗、盛怒）套用到這些觸發技能上。受此改動影響的技能與輔助如下：飛速生長、護甲爆破、猛擊吶喊、鮮血爆炸、骨片爆炸、荊棘猛擊、爆燃銘文、爆發沼地蟾蜍、蒺藜、催化解放、蓄電印記輔助、汙染戰吼、雷鳴湍流、雷殞、隕坑衝擊、寒冰蔓延、黑暗業報、致死決意、分解、磁化電極、元素解放、元素波動、夜殞之擁、強化電球、灼炎扇舞、火熱死寂、燃炎回收、火炎之柱、堅韌之吼、破碎仿身、颶風之力、冷酷復活、恐怖燃焰、血晶、冰雹、寒冰碎片、鋼鐵守護、活體閃電、魔力閃焰、隕石、熔火噴濺、病疫之難、疫源爆發、劇毒孢子、瀆神衰敗、驟羽爆發、神翼懲降、憎惡碎綻、飛掠之石、午夜飛掠、星裔猛襲、星墜、靜電震盪、召喚惡狼、塔赫亞的復仇、扭曲契約、瓦拉庫的衝鋒、火山迸發和熔火步伐。
 Supported Gem /6 
 狙擊者印記 對一個目標施加 印記 。該目標承受的下一次 暴擊 會 啟動 該 印記 ， 消耗 它以造成額外傷害並賦予你一個 狂怒球 ，更高 稀有度 的怪物會賦予額外 能量球 。
 電流印記 對一個目標施加 印記 ，使其更容易被 觸電 。當帶有印記的目標 觸電 時，印記會 啟動 ，賦予一個給予額外 閃電傷害 的 增益效果 並 消耗 該 印記 。當你持有該 增益效果 時， 標記 其他敵人會移除 增益效果 。
 鮮血獵犬印記 對一個目標施加 印記 ，使他們 失血 ，並累積 沉重暈眩 。若目標在有 印記 時被 沉重暈眩 、或是承受足量 失血 並遭到擊殺時印記會 啟動 ， 消耗 自身以釋放一次鮮血爆炸。帶有 印記 的目標承受 失血 時， 印記 持續時間不會倒數。
 鮮血獵犬印記
 鮮血爆炸
 猛撲 變形 成 狼人型態 並跳躍至目標地點，對著地範圍內的敵人造成傷害。被 擊中 稀有度 最高的敵人會 觸發 掠食者印記，或是 觸發 任何此技能插槽中的 印記 技能。使用此技能會使你的任何惡狼 召喚物 立即跳躍。
 猛撲
 掠食者印記
 召喚惡狼
 冰凍印記 對一個目標施加 印記 ，使其更容易被 冰凍 。當帶有 印記 的目標被 冰凍 時，印記會 啟動 並獲得一個給予額外 冰冷 傷害的 增益效果 。當你有 增益效果 時，對其他目標施加 印記 會移除該 增益效果 。
 刺客印記 標記 一名目標，使其更容易被 禁錮 。將目標 禁錮 會 啟動 印記 ，施加強效的 暴擊弱點 並 消耗 該 印記 。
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
SupportGemChargedMark "> 
 Charged Mark 
 Support 
 Spell , Trigger , AoE , Mark , Duration 
 Tier: 5 (Item Level 55) 
 Category : Charged Mark 
 Support Requirements : +5 Dex 
 Supports Mark Skills, causing them to Trigger Charged Mark when they are Activated . Charged Mark creates Shocked Ground at the target's location.
 Support 
 Supported Mark Skills Trigger Charged Mark when they are Activated 
 Charged Mark 
 Level: (1 — 20) 
 This Skill will copy the Level of the Gem it is Socketed in 
 Cast Time: Instant 
 Shocked Ground radius is (1.4 — 2.3) metres
 Creates Shocked Ground with a 6 second duration
 triggerable in any set [1] 
 Place into a Skill's Support Gem socket in the Skills Panel to apply its effects to that Skill. You cannot have multiple Support Gems of the same Category socketed within one Skill.
 Show hidden stats 
 Skill Gems /2 
 Tier Gems 
 7 Sniper's Mark , Voltaic Mark , Freezing Mark 
 9 Bloodhound's Mark 
 From /1
 Uncut Support Gem (Level 5) 
 Level Effect /40 
 Level Requires Level Dex Mana CooldownTime Shocked Ground radius is 1.4 metres 
 1 0 0 100% 0 1.4 
 2 0 1.4 
 3 0 1.5 
 4 0 1.5 
 5 0 1.6 
 6 0 1.6 
 7 0 1.7 
 8 0 1.7 
 9 0 1.8 
 10 0 1.8 
 11 0 1.9 
 12 0 1.9 
 13 0 2 
 14 0 2 
 15 0 2.1 
 16 0 2.1 
 17 0 2.2 
 18 0 2.2 
 19 0 2.3 
 20 0 2.3 
 21 2.4 
 22 2.4 
 23 2.4 
 24 2.5 
 25 2.5 
 26 2.5 
 27 2.6 
 28 2.6 
 29 2.6 
 30 2.7 
 31 2.7 
 32 2.7 
 33 2.8 
 34 2.8 
 35 2.8 
 36 2.9 
 37 2.9 
 38 2.9 
 39 3 
 40 3 
 Acronym
 Trigger , Mark , Shock 
 Id
 ChargedMarkSupport
 BaseType 
 Charged Mark
 Class 
 Support Gems 
 ItemType
 Metadata/Items/Gems/SupportGemChargedMark
 Version history /1 
 Version Changes 
 1.0.0 - Inherently Triggered Skills and Supports which had 0 Mana Cost now have no Cost. Previously this caused sources of added costs (Mana, Life cost, Rage) to apply to these Triggered Skills. The following Skills and Supports are affected by this change: Accelerated Growth, Armour Explosion, Battershout, Blood Explosion, Bone Shrapnel Explosion, Brambleslam, Burning Inscription, Bursting Fen Toads, Caltrops, Catalysing Discharge, Charged Mark Support, Corrupted Cry, Coursing Current, Crash Lightning, Crater, Creeping Chill, Dark Consequences, Deadly Resolve, Decompose, Electromagnetism, Elemental Discharge, Elemental Surge, Embrace The Fall, Empowered Sparks, Fan the Flames, Fiery Death, Fiery Reclamation, Flame Pillar, Fortifying Cry, Fragment Self, Gale Force, Grim Resurrection, Grisly Pyre, Haemocrystals, Hailstorm, Ice Fragments, Iron Ward, Living Lightning, Mana Flare, Meteor, Molten Shower, Plague Bearer, Plague Burst, Poison Spores, Profane Decay, Quill Burst, Righteous Descent, Shattering Spite, Skittering Stone, Soaring Midnight, Starborn Onslaught, Starfall, Static Shocks, Summon Wolf, Tawhoa's Vengeance, Twisted Pact, Valako's Charge, Volcanic Eruption, and Volcanic Steps.
 Supported Gem /6 
 Sniper's Mark Mark a target. The next Critical Hit the target receives Activates the Mark , Consuming it to deal extra damage and grant you a Frenzy Charge , with higher Rarity monsters granting additional Charges .
 Voltaic Mark Mark a target, making them more susceptible to being Electrocuted . When the Marked target is Electrocuted , the Mark Activates , granting a Buff which gives extra Lightning damage and Consuming the Mark . Marking another target while you have the Buff will remove the Buff .
 Bloodhound's Mark Mark a target, making them suffer Heavy Stun build up from Blood Loss . The Mark will Activate , Consuming itself to Trigger Blood Explosion, when they are Heavy Stunned , or when they are killed if they suffered enough Blood Loss . The Mark 's duration does not expire while the Marked target is suffering Blood Loss .
 Bloodhound's Mark
 Blood Explosion
 Pounce Shapeshift into a Werewolf and leap to a target location, damaging enemies in an area around where you land. Predator's Mark will be Triggered targeting the highest Rarity enemy Hit , or if a Mark gem is socketed into this Skill, that Mark will be Triggered instead. Using this Skill allows any Wolf Minions you have to leap immediately.
 Pounce
 Predator's Mark
 Summon Wolf
 Freezing Mark Mark a target, making them more susceptible to being Frozen . When the Marked target is Frozen , the Mark Activates , granting you a Buff which gives extra Cold damage and Consuming the Mark . Marking another target while you have the Buff will remove the Buff .
 Assassin's Mark Mark a target, making them more susceptible to being Immobilised . Immobilising the target Activates the Mark , inflicting potent Critical Weakness and Consuming the Mark .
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
