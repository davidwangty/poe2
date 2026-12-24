# 多重陷阱 / Multitrap

> 來源 https://poe2db.tw/tw/Multitrap · 擷取 2026-12-24T04:05:45.776Z

**說明:** 輔助陷阱技能，使其額外投擲陷阱，但冷卻使用次數少 1 次。若技能沒有冷卻使用次數，可能導致該技能無法使用。

**Description:** Supports Trap Skills, making them throw additional Traps but have one less Cooldown use. This can cause the Skill to become unusable if it has no Cooldown uses.

## 繁中內容

```text
SupportGemMultitrap "> 
 多重陷阱 
 輔助 
 陷阱 
 階級: 4 (物品等級 45) 
 類別 : 多重陷阱 
 消耗加成: 150% 
 輔助需求 ： +5 敏捷 
 輔助 陷阱 技能，使其額外投擲 陷阱 ，但冷卻使用次數少 1 次。若技能沒有冷卻使用次數，可能導致該技能無法使用。
 被輔助的技能造成 20 %更少傷害
 被輔助的技能擁有 -1 冷卻使用次數
 被輔助的技能會投擲 2 個額外 陷阱 
 將此寶石放入技能面板中的輔助寶石插槽，以將其效果套用至該技能。你無法在一個技能中同時插入多個同一類別的輔助寶石。
 Multitrap
 Show hidden stats 
 技能寶石 /3 
 階級 寶石 
 1 急凍陷阱 
 3 震盪陷阱 
 13 集束陷阱 
 來自 /1
 未切割的輔助寶石（等級 4） 
 Level Effect /1 
 關鍵字
 冷卻 
 Id
 MultiTrapSupport
 BaseType 
 多重陷阱
 Class 
 輔助寶石 
 ItemType
 Metadata/Items/Gems/SupportGemMultitrap
 Version history /2 
 版本 Changes 
 1.0.1 * 一次投擲多個陷阱現在只會消耗單一冷卻時間，而非每投擲一個陷阱就消耗一次冷卻。陷阱現在會像多重投射物一樣呈弧形投擲，而非聚集在一起，且落點之間會有較大的最小距離。這些改動旨在讓陷阱流派能更有效地提升清圖速度，同時避免多重陷阱成為過於強勢的單體傷害增幅。「 編織者陷阱 」不受此改動影響——它仍會消耗每個陷阱技能的冷卻時間，且陷阱依然會聚集在一起投擲。
 * 多重陷阱輔助：現在會賦予 +2 投擲陷阱數量（原為 +1），以及 20% 更少傷害（原為 30% 更少）。它現在還會賦予 -1 冷卻次數，若受輔助技能沒有可用的冷卻次數，這可能會導致該技能無法使用。
 1.0.0 - 全新輔助： 多重陷阱 。
 Supported Gem /9 
 破片陷阱 投擲一個 陷阱 ，當 觸發 時會噴射出金屬碎片，對附近的敵人造成傷害並 穿刺 。
 劇毒陷阱 投擲一個 觸發 時會噴出 毒性 氣體的 陷阱 。毒霧會於被 引爆 技能擊中時引爆，造成猛烈的火焰爆炸。
 火焰陷阱 投擲一個 陷阱 ，當 觸發 時會造成 火焰 傷害，且特別擅長對目標施加 點燃 。
 震盪陷阱 投擲一個 觸發 時會釋放一道強力衝擊波的 陷阱 ，造成顯著的 沉重暈眩 累積。被 擊中 的 冰凍 目標其冰霜外殼會碎裂並引爆；被 點燃 的目標會釋放出在碰撞時爆炸，並將 點燃 擴散 為 點燃地面 的 投射物 ；且範圍內的任何毒霧都會擴張。
 急凍陷阱 投擲一個 陷阱 ，在 觸發 時釋放一道冰寒衝擊波，緊接著引發一連串小型爆炸，具有極高機率 冰凍 目標。從目標身上 抽取穿刺 會 觸發 寒冰碎片 。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 觸電陷阱 投擲一個 陷阱 ，當 觸發 時會釋放一道電擊爆發， 觸電 被爆發波及的目標。被 擊中 之目標身上的任何 穿刺 皆會變為 觸電穿刺 ，使其在被 抽出 時造成額外 閃電 傷害並造成 觸電 。
 空無陷阱 投擲一個在 觸發 時會撕裂空間裂隙的 陷阱 ，造成混沌傷害並對每個 擊中 的目標 觸發 黑暗之握。
 空無陷阱
 空無陷阱
 黑暗抓握
 集束陷阱 投擲一個在 觸發 時會發射大量小型炸彈 投射物 的 陷阱 。炸彈會在延遲後或被 引爆 時爆炸。陷阱與炸彈在爆炸時皆會以破片 穿刺 敵人。
 編織者陷阱 一次投擲所有插槽中的 陷阱 ，並消耗其冷卻時間。在啟動時立即 觸發 的 陷阱 ，會依照其鑲嵌的順序從左至右依序觸發。若某個鑲嵌的技能沒有可用的冷卻次數，或此技能投擲的 陷阱 數量多於鑲嵌的技能數量，則會依序投擲下一個 陷阱 。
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
SupportGemMultitrap "> 
 Multitrap 
 Support 
 Trap 
 Tier: 4 (Item Level 45) 
 Category : Multitrap 
 Cost Multiplier: 150% 
 Support Requirements : +5 Dex 
 Supports Trap Skills, making them throw additional Traps but have one less Cooldown use. This can cause the Skill to become unusable if it has no Cooldown uses.
 Supported Skills deal 20 % less Damage
 Supported Skills have -1 Cooldown use
 Supported Skills throw 2 additional Traps 
 Place into a Skill's Support Gem socket in the Skills Panel to apply its effects to that Skill. You cannot have multiple Support Gems of the same Category socketed within one Skill.
 Show hidden stats 
 Skill Gems /3 
 Tier Gems 
 1 Freezing Trap 
 3 Concussive Trap 
 13 Cluster Trap 
 From /1
 Uncut Support Gem (Level 4) 
 Level Effect /1 
 Acronym
 Cooldown 
 Id
 MultiTrapSupport
 BaseType 
 Multitrap
 Class 
 Support Gems 
 ItemType
 Metadata/Items/Gems/SupportGemMultitrap
 Version history /2 
 Version Changes 
 1.0.1 * Multitrap Support now grants +2 traps thrown (previously +1), and 20% less damage (previously 30%). It now also grants -1 to cooldown count, which can cause supported skills to be unusable if they have no cooldowns available.
 1.0.0 - New Support: Multitrap .
 Supported Gem /9 
 Shrapnel Trap Throw a Trap that sprays shards of metal when Triggered , damaging and Impaling nearby enemies.
 Poison Trap Throw a Trap that spews Poisonous gas when Triggered . The cloud will explode if hit by a Detonator Skill, creating a fiery blast.
 Fire Trap Throw a Trap that deals Fire damage when Triggered and is particularly effective at Igniting targets.
 Concussive Trap Throw a Trap that emits a forceful blast wave when Triggered , causing significant Heavy Stun buildup. Frozen targets Hit have their icy coating shattered into an explosion, Ignited targets release Projectiles that explode and Spread the Ignite as Ignited Ground on impact, and any gas clouds in the area are expanded.
 Freezing Trap Throw a Trap that emits an icy burst followed by a series of smaller explosions when Triggered , with very high potential to Freeze targets. Extracting Impale from a target Triggers Ice Fragments .
 Freezing Trap
 Freezing Trap
 Ice Fragments
 Electrocution Trap Throw a Trap that discharges a blast of electricity when Triggered , Electrocuting targets caught in the blast. Any Impale on targets Hit is Electrified , causing it to deal extra Lightning damage and also Electrocute when Extracted .
 Null Trap Throws a Trap that rips a hole in space when Triggered , dealing chaos damage and Triggering Grasp of Darkness on each target Hit .
 Null Trap
 Null Trap
 Grasp of Darkness
 Cluster Trap Throw a Trap that fires a mass of small bomb Projectiles when Triggered . The bombs explode after a delay, or when Detonated . Both the Trap and the bombs Impale enemies with shrapnel when they explode.
 Weaver's Trap Throws all Socketed Traps at once, expending their cooldowns. Traps that Trigger immediately on arming do so in the order they are Socketed, from left to right. If a Socketed Skill has no Cooldowns available or this Skill throws more Traps than the number of Socketed Skills, the next Trap in order is thrown.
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
