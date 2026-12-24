# 重新佈署 II / Rearm II

> 來源 https://poe2db.tw/tw/Rearm_II · 擷取 2026-12-24T04:06:38.289Z

**說明:** 輔助會產生危險的技能。被輔助的技能產生的危險有機會在觸發後重新佈署一小段時間。

**Description:** Supports Skills which create Hazards. Hazards created by Supported Skills have a chance to be rearmed a short duration after triggering.

## 繁中內容

```text
SupportGemRearmTwo "> 
 重新佈署 II 
 輔助 
 危險 
 階級: 5 (物品等級 55) 
 類別 : 重新佈署 
 消耗加成: 110% 
 輔助需求 ： +5 敏捷 
 輔助會產生 危險 的技能。被輔助的技能產生的 危險 有機會在觸發後重新佈署一小段時間。
 由被輔助技能所創造的 危險 有 35 % 滿溢機率 再次武裝 
 將此寶石放入技能面板中的輔助寶石插槽，以將其效果套用至該技能。你無法在一個技能中同時插入多個同一類別的輔助寶石。
 Rearm II
 Show hidden stats 
 技能寶石 /5 
 階級 寶石 
 1 急凍陷阱 
 3 震盪陷阱 
 5 寒冰碎片 , 長矛之錐 
 9 觸電陷阱 
 13 集束陷阱 
 Family
 重新佈署 I 
 來自 /1
 未切割的輔助寶石（等級 5） 
 Level Effect /1 
 關鍵字
 Hazard , 滿溢機率 
 Id
 RearmSupportTwo
 BaseType 
 重新佈署 II
 Class 
 輔助寶石 
 ItemType
 Metadata/Items/Gem/SupportGemRearmTwo
 Version history /1 
 版本 Changes 
 1.0.0 - 重新佈署 II ：現在賦予「危險在觸發後有 35% 滿溢機率重新武裝」（原為 30% 機率）。
 Supported Gem /19 
 長矛之錐 刺擊地面，使長矛在自身前方大範圍內從地表刺出。這些長矛會持續一段時間，或在接觸敵人時爆炸，造成傷害並使其 癱瘓 。
 骨矛陣 重踏地面，使前方地面竄出一片骨矛。骨矛會持續一段時間，或在敵人接觸時爆炸，造成傷害，並使其受到 癱瘓 與 穿刺 。
 蒺藜之徑 技能作用期間，當你進行閃避翻滾或使用 快行 技能時，會在你的身後一路撒下鐵蒺藜。
 蒺藜之徑
 蒺藜
 真菌領域 在目標地點周圍迅速培育出一片 危險 蘑菇田。蘑菇會持續一段時間，或在敵人觸碰時引爆。爆炸會造成 物理 傷害，並留下一團孢子雲，對進入該區域的敵人造成 物理 持續傷害。
 寒冰碎片 使用寒冰碎片 裝填 你的十字弓 。 其會迅速向地面射出冰冷的弩箭，在擊中處留下一段時間後會武裝的寒冰碎片。在碎片武裝後，當敵人踩到寒冰碎片時會使其爆炸，武裝時間越長則造成更多傷害，直到達最大值。再次使用此技能以重新 裝填 彈匣。
 裝填寒冰碎片
 寒冰碎片
 赤炎利劍．魯兹安 召喚魯兹安，一名聽從你的號令的無敵火之巨靈 召喚物 。魯兹安會在你使用傷害型技能時現身並以巨劍 打擊 敵人，並且在你對他下 號令 時施放破壞性的 火焰 法術 。
 赤炎利劍．魯兹安
 號令：{0} 
 魯兹安的豪賭 號令：{0} 
 魯兹安的陷阱
 傳導符文 消耗 符文保護 以在你正前方的錐形區域內創造數個 危險 符文，這些符文需要一段時間才能武裝。武裝後，當敵人踩上這些符文時會使其啟動並爆炸，造成不基於你 武器 傷害的 攻擊 傷害並施加 觸電 累積。
 傳導符文 消耗 符文保護 以在你正前方的錐形區域內創造數個 危險 符文，這些符文需要一段時間才能武裝。武裝後，當敵人踩上這些符文時會使其啟動並爆炸，造成不基於你 武器 傷害的 攻擊 傷害並施加 觸電 累積。
 夏烏拉之握 召喚 危險 的裂痕之手，當敵人過於靠近時會製造粉碎真空。目標身上每有一個 詛咒 ，粉碎真空便會造成額外 混沌 傷害。
 破片陷阱 投擲一個 陷阱 ，當 觸發 時會噴射出金屬碎片，對附近的敵人造成傷害並 穿刺 。
 破片陷阱
 破片陷阱
 劇毒陷阱 投擲一個 觸發 時會噴出 毒性 氣體的 陷阱 。毒霧會於被 引爆 技能擊中時引爆，造成猛烈的火焰爆炸。
 劇毒陷阱
 劇毒陷阱
 火焰陷阱 投擲一個 陷阱 ，當 觸發 時會造成 火焰 傷害，且特別擅長對目標施加 點燃 。
 火焰陷阱
 火焰陷阱
 震盪陷阱 投擲一個 觸發 時會釋放一道強力衝擊波的 陷阱 ，造成顯著的 沉重暈眩 累積。被 擊中 的 冰凍 目標其冰霜外殼會碎裂並引爆；被 點燃 的目標會釋放出在碰撞時爆炸，並將 點燃 擴散 為 點燃地面 的 投射物 ；且範圍內的任何毒霧都會擴張。
 震盪陷阱
 震盪陷阱
 急凍陷阱 投擲一個 陷阱 ，在 觸發 時釋放一道冰寒衝擊波，緊接著引發一連串小型爆炸，具有極高機率 冰凍 目標。從目標身上 抽取穿刺 會 觸發 寒冰碎片 。
 急凍陷阱
 急凍陷阱
 寒冰碎片
 觸電陷阱 投擲一個 陷阱 ，當 觸發 時會釋放一道電擊爆發， 觸電 被爆發波及的目標。被 擊中 之目標身上的任何 穿刺 皆會變為 觸電穿刺 ，使其在被 抽出 時造成額外 閃電 傷害並造成 觸電 。
 觸電陷阱
 觸電陷阱
 空無陷阱 投擲一個在 觸發 時會撕裂空間裂隙的 陷阱 ，造成混沌傷害並對每個 擊中 的目標 觸發 黑暗之握。
 空無陷阱
 空無陷阱
 黑暗抓握
 集束陷阱 投擲一個在 觸發 時會發射大量小型炸彈 投射物 的 陷阱 。炸彈會在延遲後或被 引爆 時爆炸。陷阱與炸彈在爆炸時皆會以破片 穿刺 敵人。
 集束陷阱
 集束陷阱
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
SupportGemRearmTwo "> 
 Rearm II 
 Support 
 Hazard 
 Tier: 5 (Item Level 55) 
 Category : Rearm 
 Cost Multiplier: 110% 
 Support Requirements : +5 Dex 
 Supports Skills which create Hazards . Hazards created by Supported Skills have a chance to be rearmed a short duration after triggering.
 Hazards created by Supported Skills have 35 % Surpassing Chance to Rearm 
 Place into a Skill's Support Gem socket in the Skills Panel to apply its effects to that Skill. You cannot have multiple Support Gems of the same Category socketed within one Skill.
 Show hidden stats 
 Skill Gems /5 
 Tier Gems 
 1 Freezing Trap 
 3 Concussive Trap 
 5 Ice Shards , Spearfield 
 9 Electrocution Trap 
 13 Cluster Trap 
 Family
 Rearm I 
 From /1
 Uncut Support Gem (Level 5) 
 Level Effect /1 
 Acronym
 Hazard , Surpassing Chance 
 Id
 RearmSupportTwo
 BaseType 
 Rearm II
 Class 
 Support Gems 
 ItemType
 Metadata/Items/Gem/SupportGemRearmTwo
 Version history /1 
 Version Changes 
 1.0.0 - Rearm II :Now grants 35% Surpassing Chance for Hazards to rearm after they are triggered (previously 30% chance).
 Supported Gem /19 
 Spearfield Stab the ground causing multiple spears to burst out of the ground in front of you in a large area. The spears remain for a duration, or explode when enemies touch them, damaging and Maiming them.
 Bonespear Field Stomp the ground causing a field of bone spears to burst out of the ground in front of you. The spears remain for a duration, or explode when enemies touch them, damaging, Maiming and Impaling them.
 Trail of Caltrops While active, scatters caltrops in your wake when you dodge or use a Travel Skill.
 Trail of Caltrops
 Caltrops
 Fungal Terrain Rapidly cultivate a field of Hazardous mushrooms around target location. The mushrooms remain for a duration, or explode when enemies touch them. The explosion deals Physical damage and leaves a spore cloud that deals Physical damage over time to enemies that enter the space.
 Ice Shards Load your Crossbow with a clip of icy bolts that rapidly fire at the ground, leaving a shard of ice at the impact location that arms after a duration. After arming, the ice shards explode when enemies step on them, dealing more damage the longer they have been armed, up to a maximum. Using this Skill again Reloads the clip.
 Load Ice Shards
 Ice Shards
 Ruzhan, the Blazing Sword Summon Ruzhan, an invulnerable Flame Djinn Minion , to do your bidding. Ruzhan emerges to Strike enemies with his greatsword whenever you use a damaging Skill, and casts devastating Fire Spells when Commanded to do so.
 Ruzhan, the Blazing Sword
 Command: {0} 
 Ruzhan's Gambit Command: {0} 
 Ruzhan's Gambit
 Conductive Runes Spend Runic Ward to create a number of Hazardous Runes in a cone in front of you, which arm after a time. After arming, these Runes will activate when enemies step on them, exploding to deal Attack damage that is not based on your Weapon 's damage and apply Electrocution buildup.
 Conductive Runes Spend Runic Ward to create a number of Hazardous Runes in a cone in front of you, which arm after a time. After arming, these Runes will activate when enemies step on them, exploding to deal Attack damage that is not based on your Weapon 's damage and apply Electrocution buildup.
 Chayula's Grasp Call forth Hazardous Breach hands which create crushing vacuums when enemies stray too close. Crushing vacuums deal extra Chaos damage for every Curse inflicted on targets.
 Shrapnel Trap Throw a Trap that sprays shards of metal when Triggered , damaging and Impaling nearby enemies.
 Shrapnel Trap
 Shrapnel Trap
 Poison Trap Throw a Trap that spews Poisonous gas when Triggered . The cloud will explode if hit by a Detonator Skill, creating a fiery blast.
 Poison Trap
 Poison Trap
 Fire Trap Throw a Trap that deals Fire damage when Triggered and is particularly effective at Igniting targets.
 Fire Trap
 Fire Trap
 Concussive Trap Throw a Trap that emits a forceful blast wave when Triggered , causing significant Heavy Stun buildup. Frozen targets Hit have their icy coating shattered into an explosion, Ignited targets release Projectiles that explode and Spread the Ignite as Ignited Ground on impact, and any gas clouds in the area are expanded.
 Concussive Trap
 Concussive Trap
 Freezing Trap Throw a Trap that emits an icy burst followed by a series of smaller explosions when Triggered , with very high potential to Freeze targets. Extracting Impale from a target Triggers Ice Fragments .
 Freezing Trap
 Freezing Trap
 Ice Fragments
 Electrocution Trap Throw a Trap that discharges a blast of electricity when Triggered , Electrocuting targets caught in the blast. Any Impale on targets Hit is Electrified , causing it to deal extra Lightning damage and also Electrocute when Extracted .
 Electrocution Trap
 Electrocution Trap
 Null Trap Throws a Trap that rips a hole in space when Triggered , dealing chaos damage and Triggering Grasp of Darkness on each target Hit .
 Null Trap
 Null Trap
 Grasp of Darkness
 Cluster Trap Throw a Trap that fires a mass of small bomb Projectiles when Triggered . The bombs explode after a delay, or when Detonated . Both the Trap and the bombs Impale enemies with shrapnel when they explode.
 Cluster Trap
 Cluster Trap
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
