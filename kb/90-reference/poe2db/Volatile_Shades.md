# 幽影爆炸 / Volatile Shades

> 來源 https://poe2db.tw/tw/Volatile_Shades · 擷取 2026-12-24T04:09:13.725Z

**說明:** 輔助會創造幽影的技能，使這些幽影在死亡時觸發一陣爆炸。

**Description:** Supports Skills which create Shades, causing them to Trigger an explosion on death.

## 繁中內容

```text
SupportGemVolatileShades "> 
 幽影爆炸 
 輔助 
 攻擊 , 觸發 , 範圍效果 , 物理 
 階級: 1 
 類別 : 幽影爆炸 
 消耗加成: 120% 
 輔助需求 ： +5 智慧 
 輔助會創造 幽影 的技能，使這些 幽影 在死亡時 觸發 一陣爆炸。
 輔助 
 trigger volatile shades explosion on shade death [1] 
 幽影爆炸 
 等級: (1 — 20) 
 此技能會複製插槽內的寶石等級 
 攻擊傷害: 基礎的 (60 — 245)% 
 爆炸範圍為 1.6 公尺
 影響 幽影 傷害的詞綴會同時套用至爆炸傷害
 is area damage [1] 
 skill triggered by support which grants it [1] 
 triggerable in any set [1] 
 將此寶石放入技能面板中的輔助寶石插槽，以將其效果套用至該技能。你無法在一個技能中同時插入多個同一類別的輔助寶石。
 Volatile Shades
 Show hidden stats 
 技能寶石 /3 
 階級 寶石 
 1 暗影斗篷 
 7 潛影撤離 
 9 複影瞬身 
 來自 /1
 未切割的輔助寶石（等級 1） 
 Level Effect /40 
 等級 Requires 等級 智慧 魔力 CooldownTime TriggeredVolatileShadesExplosionPlayer 
 1 0 0 120% 0 60% 
 2 0 66% 
 3 0 73% 
 4 0 80% 
 5 0 87% 
 6 0 94% 
 7 0 102% 
 8 0 109% 
 9 0 116% 
 10 0 123% 
 11 0 131% 
 12 0 140% 
 13 0 149% 
 14 0 160% 
 15 0 171% 
 16 0 183% 
 17 0 197% 
 18 0 211% 
 19 0 227% 
 20 0 245% 
 21 264% 
 22 284% 
 23 306% 
 24 330% 
 25 355% 
 26 383% 
 27 413% 
 28 444% 
 29 479% 
 30 516% 
 31 556% 
 32 599% 
 33 645% 
 34 695% 
 35 748% 
 36 806% 
 37 869% 
 38 936% 
 39 1008% 
 40 1086% 
 關鍵字
 觸發 , 詞綴 , 幽影 
 Id
 VolatileShadesSupport
 BaseType 
 幽影爆炸
 Class 
 輔助寶石 
 ItemType
 Metadata/Items/Gems/SupportGemVolatileShades
 Version history /1 
 版本 Changes 
 1.0.0 - 全新輔助： 幽影爆炸 。
 Supported Gem /12 
 潛影突襲 快速進行三次 打擊 ，其 最終打擊 會創造一個衝刺過敵人的 幽影 ，並使任意其他你的 幽影 傳送至目標處並重複該衝刺。處於 伏擊 狀態時，會衝刺至目標並立即施展 最終打擊 。
 潛影突襲
 幽影衝刺
 虛空幻象 啟動期間，每當你翻滾閃避時便會創造一個短暫存在的 幽影 。以此方式創造的 幽影 擁有 1 點生命，若被敵人 擊中 摧毀則會 觸發 一次爆炸。
 虛空幻象
 暗影幻象 啟動期間，每當你翻滾閃避時便會創造一個短暫存在的 幽影 。以此方式創造的 幽影 擁有 1 點生命，若被敵人 擊中 摧毀則會 觸發 一次爆炸。若你在 衝刺 期間被 擊中 ，也會 觸發 相同的爆炸。
 暗影幻象
 創造幽影
 幽影爆炸
 幽影爆炸
 暗影斗篷 將自己籠罩在陰影中，朝目標方向衝刺並進入 潛行 ，同時在你原先的位置創造一道 幽影 。 幽影 附近的目標會受到微量傷害並被 致盲 ，且 傳奇 怪物會受到更大範圍的 致盲 。此技能可在使用其他技能時使用以中斷它們。
 嗜血潛獵 鎖定你的獵物並逼近取其性命，進入 潛行 狀態並創造一個 幽影 。系統會隨機選擇附近一名敵人作為你的獵物，而附近所有其他敵人則會受到死神之觸影響，縮短其偵測範圍。擊殺你的獵物會治療你，並 觸發 一把浸血匕首在受死神之觸影響的敵人之間 連鎖 彈射。此技能可在使用其他技能期間施放以中斷當前技能。
 嗜血潛獵
 死神匕首
 潛影步伐 啟動期間，將你的翻滾閃避替換為一個短冷卻時間的 法術 ，使你能穿梭暗影，瞬間出現在中距離外的位置，並在原地留下一個 幽影 。
 潛影撤離 向前旋轉，對周圍的目標造成兩次 擊中 。 擊中 處於 沒於影中 狀態的敵人時會 消耗 該 減益 ，顯化一道 幽影 背刺該敵人。
 潛影撤離
 背刺
 替死鬼 當你陷入棘手險境時，誘餌正是甩開追兵的絕佳手段。啟動期間，被 擊中 會 觸發 在你附近創造一個 幽影 。
 替死鬼
 幽影
 夢魘 透過創造 幽影 來累積 榮耀 。當你的 榮耀 達到上限時，喚起不可言說的力量來創造一個新的 幽影 ，隨後將你所有的 幽影 轉化為無敵的夢魘生物。這些魔化幽影會自行採取行動且不再複製你的技能或造成你的傷害，但能自由移動並發動 攻擊 ，直到賦予它們活力的能量耗盡為止。
 夢魘
 幽影鞭笞
 複影瞬身 準備誘使敵人發動攻擊並藉此佔據優勢。下一次當附近的敵人即將 擊中 你時，使該敵人及周圍的所有敵人 沒於影中 ，並在 潛行 狀態下傳送至其身後，同時在原位留下一具 幽影 代為承受該次 擊中 並發動反擊。以此方式迴避傷害會使你累積 沉重暈眩 累積值；若該次 擊中 使你遭受 沉重暈眩 ，則此技能的其他效果皆不會發生。
 複影瞬身
 黑暗抓握
 終章謝幕 當你的 印記 啟動時 觸發 ，產生一陣煙霧爆發，使附近的觀眾陷入 致盲 、賦予你 潛行 ，並在你原本站立的位置留下一道 幽影 。
 步入陰影 你超乎常人的強化反射神經能讓你反制敵人。此技能會在你被 擊中 時自動 觸發 ，使你進入 潛行 狀態、創造一個 幽影 ，並遲鈍周圍敵人的感官，降低他們偵測到你的能力，效果視同受到 致盲 。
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
SupportGemVolatileShades "> 
 Volatile Shades 
 Support 
 Attack , Trigger , AoE , Physical 
 Tier: 1 
 Category : Volatile Shades 
 Cost Multiplier: 120% 
 Support Requirements : +5 Int 
 Supports Skills which create Shades , causing them to Trigger an explosion on death.
 Support 
 trigger volatile shades explosion on shade death [1] 
 Shade Explosion 
 Level: (1 — 20) 
 This Skill will copy the Level of the Gem it is Socketed in 
 Attack Damage: (60 — 245)% of base 
 Explosion radius is 1.6 metres
 Modifiers to Shade damage apply to explosion damage
 is area damage [1] 
 skill triggered by support which grants it [1] 
 triggerable in any set [1] 
 Place into a Skill's Support Gem socket in the Skills Panel to apply its effects to that Skill. You cannot have multiple Support Gems of the same Category socketed within one Skill.
 Show hidden stats 
 Skill Gems /3 
 Tier Gems 
 1 Shroud 
 7 Shadow Extraction 
 9 Duplicity 
 From /1
 Uncut Support Gem (Level 1) 
 Level Effect /40 
 Level Requires Level Int Mana CooldownTime TriggeredVolatileShadesExplosionPlayer 
 1 0 0 120% 0 60% 
 2 0 66% 
 3 0 73% 
 4 0 80% 
 5 0 87% 
 6 0 94% 
 7 0 102% 
 8 0 109% 
 9 0 116% 
 10 0 123% 
 11 0 131% 
 12 0 140% 
 13 0 149% 
 14 0 160% 
 15 0 171% 
 16 0 183% 
 17 0 197% 
 18 0 211% 
 19 0 227% 
 20 0 245% 
 21 264% 
 22 284% 
 23 306% 
 24 330% 
 25 355% 
 26 383% 
 27 413% 
 28 444% 
 29 479% 
 30 516% 
 31 556% 
 32 599% 
 33 645% 
 34 695% 
 35 748% 
 36 806% 
 37 869% 
 38 936% 
 39 1008% 
 40 1086% 
 Acronym
 Trigger , Modifiers , Shade 
 Id
 VolatileShadesSupport
 BaseType 
 Volatile Shades
 Class 
 Support Gems 
 ItemType
 Metadata/Items/Gems/SupportGemVolatileShades
 Version history /1 
 Version Changes 
 1.0.0 - New Support: Volatile Shades .
 Supported Gem /12 
 Shadow Assault Strike rapidly three times, with the Final Strike creating a Shade that dashes through enemies, and causing any other Shades you have to teleport to the target and repeat the dash. When Ambushing , dash to the target and immediately perform the Final Strike .
 Shadow Assault
 Shade Dash
 Void Illusion While active, creates a short-lived Shade whenever you dodge roll. Shades created this way have 1 Life, and Trigger an explosion if destroyed by an enemy Hit .
 Void Illusion
 Shadow Illusion While active, creates a short-lived Shade whenever you dodge roll. Shades created this way have 1 Life, and Trigger an explosion if destroyed by an enemy Hit . The similar explosion is also Triggered if you are Hit while Sprinting .
 Shadow Illusion
 Create Shade
 Shade Explosion
 Sprint Explosion
 Shroud Cloak yourself in shadow, dash in the target direction and enter Stealth , creating a Shade at your previous location. Targets near the Shade take minor damage and are Blinded , and Unique monsters are Blinded in a much larger radius. This Skill can be used while using other Skills to interrupt them.
 Bloodstalker Single out your prey and close in for the kill, entering Stealth and creating a Shade . A random nearby enemy is chosen as your Prey, and all other nearby enemies are Deathtouched, reducing their detection range. Killing your Prey heals you and Triggers a bloodsoaked dagger that Chains between Deathtouched enemies. This Skill can be used while using other Skills to interrupt them.
 Bloodstalker
 Death's Dagger
 Shadowstep While active, replaces your dodge roll with a short-cooldown Spell that allows you to warp through the shadows, instantly reappearing a medium distance away, and leaving a Shade in the space you left.
 Shadow Extraction Spin forward, Hitting targets around you twice. Hitting an enemy that is Engulfed in Darkness Consumes the Debuff , manifesting a Shade that backstabs the enemy.
 Shadow Extraction
 Backstab
 Scapegoat When you're caught in a sticky situation, a decoy is the perfect tool to throw pursuers off the scent. While active, being Hit Triggers the creation of a Shade near you.
 Scapegoat
 Shade
 Nightmare Build Glory by creating Shades . When you have maximum Glory , invoke unspeakable powers to create a new Shade , then transform all of your Shades into invulnerable creatures of nightmare. These demonic shades act on their own and no longer copy your Skills or deal your damage, but can move and Attack freely until the energy animating them expires.
 Nightmare
 Shade Whip
 Duplicity Prepare yourself to bait an attack and take advantage. The next time a nearby enemy would Hit you, Engulf them and all nearby enemies in Darkness, and teleport behind them in Stealth , leaving a Shade in your position to take the Hit instead and retaliate. Avoiding damage in this way causes you to accumulate Heavy Stun buildup, and none of this Skill's other effects will occur if the Hit Heavy Stuns you.
 Duplicity
 Grasp of Darkness
 Curtain Call Triggers when your Marks activate to create a burst of smoke which Blinds nearby audience members, grants you Stealth , and leaves a Shade where you stood.
 Into The Shadows Your supernaturally enhanced reflexes allow you to turn the tables on enemies. This Skill is automatically Triggered when you are Hit , causing you to enter Stealth , create a Shade , and dull the senses of enemies around you, reducing their ability to detect you as if they were Blinded .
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
