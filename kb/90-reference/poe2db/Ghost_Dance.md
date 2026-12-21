# 鬼魂之舞 / Ghost Dance

> 來源 https://poe2db.tw/tw/Ghost_Dance · 擷取 2026-12-21T17:18:18.523Z

**說明:** 啟動時，使你週期性地獲得幽魂屍布。當你擁有幽魂屍布又受到擊中時，會立刻消耗一層幽魂屍布，並根據你的閃避值恢復能量護盾。

**Description:** While active, causes you to periodically gain Ghost Shrouds. If you are Hit while you have a Ghost Shroud, it is immediately consumed to recover Energy Shield based on your Evasion.

## 繁中內容

```text
SkillGemGhostDance "> 
 鬼魂之舞 
 增益效果 
 持續 
 階級: 4 
 等級: (4 — 20) 
 保留: 30 精魂 
 需求: 等級 (10 — 90) , (13 — 86) 敏捷 , (13 — 86) 智慧 
 啟動時，使你週期性地獲得幽魂屍布。當你擁有幽魂屍布又受到 擊中 時，會立刻消耗一層幽魂屍布，並根據你的 閃避值 恢復 能量護盾 。
 每 (11.7 — 10.1) 秒獲得一層幽魂屍布
 影響冷卻時間恢復率的詞綴同時會施加至
幽魂屍布的獲得頻率
 最多 3 個幽魂屍布
 若你 近期 損失過一層幽魂屍布，當你被 擊中 時損失一層幽魂屍布
並每秒回復等同於你 2 % 閃避值 的 能量護盾 
 base deal no damage [1] 
 quality display ghost dance is gem [1] 
 來自品質的額外效果： 
 增加 (0 — 20) % 保留 效用 
 最多 (0 — 1) 個幽魂屍布 
 可以在技能面板管理技能。
 Ghost Dance
 Show hidden stats 
 Recommended Support Gems /4 
 階級 寶石 
 1 精準 I , 清晰 I 
 2 藥草學 I , 秘術 I , 極惡打擊 I 
 3 冷卻時間恢復 I , 滿腔熱血 , 不屈之心 
 4 精準 II , 冷卻時間恢復 II , 秘術 II 
 來自 /2
 悼亡護身符 · 未切割的精魂寶石（等級 4） 
 Level Effect /37 
 等級 Requires 等級 智慧 敏捷 每 12 秒獲得一層幽魂屍布 
 4 10 13 13 11.7 
 5 14 17 17 11.6 
 6 18 20 20 11.5 
 7 22 24 24 11.4 
 8 26 28 28 11.3 
 9 31 32 32 11.2 
 10 36 37 37 11.1 
 11 41 41 41 11 
 12 46 46 46 10.9 
 13 52 51 51 10.8 
 14 58 57 57 10.7 
 15 64 62 62 10.6 
 16 66 64 64 10.5 
 17 72 70 70 10.4 
 18 78 75 75 10.3 
 19 84 80 80 10.2 
 20 90 86 86 10.1 
 21 10 
 22 9.9 
 23 9.8 
 24 9.7 
 25 9.6 
 26 9.5 
 27 9.4 
 28 9.3 
 29 9.2 
 30 9.1 
 31 9 
 32 8.9 
 33 8.8 
 34 8.7 
 35 8.6 
 36 8.5 
 37 8.4 
 38 8.3 
 39 8.2 
 40 8.1 
 關鍵字
 冷卻 , Hit , 恢復 , 閃避 , 近期 , 詞綴 , 獲得相當 , 能量 
 Id
 GhostDance
 BaseType 
 鬼魂之舞
 Class 
 技能寶石 
 TargetTypes
 任何
 Type
 消耗保留, OngoingSkill, Persistent, 增益, AffectedByCooldownRate
 ItemType
 Metadata/Items/Gems/SkillGemGhostDance
 ActiveSkillsCode
 ghost_dance
 Version history /4 
 版本 Changes 
 0.5.0 * 「 鬼魂之舞 」：獲得幽魂屍布之間的間隔時間不再被視為持續時間。它現在擁有「冷卻時間回復率修正也適用於幽魂屍布獲得頻率」。它現在還擁有「被擊中時，失去一個幽魂屍布」，以及「若你最近失去過幽魂屍布，則每秒回復等同於你閃避值 2% 的能量護盾」。現在在寶石等級 4-20 時每 11.7-10.1 秒獲得一層幽魂屍布(原為 7.6-6.1秒)。
 0.4.0 * 「 鬼魂之舞 」現在在所有技能等級皆具有最多3層幽魂屍布（原為等級1–20為3–5層）。獲得幽魂屍布的間隔現在在技能等級4–20時為7.6–6.1秒（原為3.85–3.05秒）。品質現在改為提供增加0–20%保留效率。
 0.1.1e * 修正部份情況下，鬼魂之舞技能擊中時不會失去疊層，且切換武器後不會獲得疊層的錯誤。
 0.1.1 * 修正當玩家不再達到精魂需求時，鬼魂之舞會維持啟動的錯誤。
 Supported By /38 
 活力 I 階級: 1
 輔助 持續 的 增益效果 技能，使你在該技能啟動期間，可以獲得更多的生命回復。
 鬼魂之舞 
 活力 II 階級: 4 (物品等級 45)
 輔助 持續 增益效果 的技能，使你在該技能啟動期間，可以獲得更多的生命回復。
 鬼魂之舞 
 藥草學 I 階級: 2 (物品等級 16)
 輔助 持續 的 增益效果 技能，使你在該技能啟動期間，可以從 藥劑 獲得更多的生命恢復。
 鬼魂之舞 
 藥草學 II 階級: 4 (物品等級 45)
 輔助 持續 增益效果 的技能，使你在該技能啟動期間，可以從 藥劑 獲得更多的生命恢復。
 鬼魂之舞 
 食人 I 階級: 3 (物品等級 33)
 輔助 持續 的 增益效果 技能，使你在該技能啟動期間，可以透過擊殺目標恢復生命。
 鬼魂之舞 
 食人 II 階級: 4 (物品等級 45)
 輔助 持續 增益效果 的技能，使你在該技能啟動期間，可以透過擊殺目標恢復生命。
 鬼魂之舞 
 荊棘之皮 I 階級: 2 (物品等級 16)
 輔助 持續 增益效果 技能，使你在被輔助的技能啟動期間造成的 荊棘 傷害增加。
 鬼魂之舞 
 荊棘之皮 II 階級: 4 (物品等級 45)
 輔助 持續 增益效果 技能，使你在被輔助的技能啟動期間造成的 荊棘 傷害增加。
 鬼魂之舞 
 極惡打擊 I 階級: 2 (物品等級 16)
 輔助 持續 增益效果 技能，使你在被輔助的技能啟動期間，於 貧血 時造成的 攻擊 傷害增加。
 鬼魂之舞 
 極惡打擊 II 階級: 4 (物品等級 45)
 輔助 持續 增益效果 技能，使你在被輔助的技能啟動期間，於 貧血 時造成的 攻擊 傷害增加。
 鬼魂之舞 
 冷靜 階級: 3 (物品等級 33)
 輔助 持續 增益效果 技能，使被輔助的技能啟動期間施加在你身上的 點燃 持續時間縮短。
 鬼魂之舞 
 烏特雷的出走 輔助擁有等級的技能，若被輔助的技能沒有搭配其他輔助寶石，則賦予其許多額外等級。
 鬼魂之舞 
 烏特雷的徵兆 輔助可升級的技能，若被輔助的技能恰好搭配一顆其他輔助寶石，則賦予其額外等級。無法輔助無等級的技能。
 鬼魂之舞 
 烏特雷的占卜術 輔助可升級的技能，若被輔助的技能恰好搭配兩顆其他輔助寶石，則賦予其額外等級。無法輔助無等級的技能。
 鬼魂之舞 
 恢復 I 階級: 2 (物品等級 16)
 輔助由你自身使用、非立即、且擁有冷卻時間的技能，給予其在冷卻時間內的使用次數。
 鬼魂之舞 
 恢復 II 階級: 4 (物品等級 45)
 輔助由你自身使用、非立即、且擁有冷卻時間的技能，給予其在冷卻時間內的使用次數。
 鬼魂之舞 
 恢復 III 階級: 5 (物品等級 55)
 輔助會由你自己使用、非即時且具有冷卻時間的技能，賦予該冷卻時間額外的使用次數，並使該技能在使用且進入冷卻時恢復你的生命。
 鬼魂之舞 
 精準 I 階級: 1
 輔助 持續 的 增益效果 技能，使你在該技能啟動期間，可以獲得更多的 命中 值。
 鬼魂之舞 
 精準 II 階級: 4 (物品等級 45)
 輔助 持續 的 增益效果 技能，使你在該技能啟動期間，可以獲得更多的 命中 值。
 鬼魂之舞 
 冷卻時間恢復 I 階級: 3 (物品等級 33)
 輔助具冷卻時間的技能，增加其 冷卻時間恢復率 速度。無法輔助由 召喚物 使用的技能。
 鬼魂之舞 
 冷卻時間恢復 II 階級: 4 (物品等級 45)
 輔助具冷卻時間的技能，增加其 冷卻時間恢復率 速度。無法輔助由 召喚物 使用的技能。
 鬼魂之舞 
 滿腔熱血 階級: 3 (物品等級 33)
 輔助 持續 增益效果 技能，使被輔助的技能啟動期間施加在你身上的 冰凍 持續時間縮短。
 鬼魂之舞 
 清晰 I 階級: 1
 輔助 持續 的 增益效果 技能，使你在該技能啟動期間，可以獲得更多的魔力回復。
 鬼魂之舞 
 清晰 II 階級: 4 (物品等級 45)
 輔助 持續 的 增益效果 技能，使你在該技能啟動期間，可以獲得更多的魔力回復。
 鬼魂之舞 
 秘術 I 階級: 2 (物品等級 16)
 輔助 持續 增益效果 技能，使你在被輔助的技能啟動期間，於 能量護盾 全滿時增加造成的 法術 傷害。
 鬼魂之舞 
 秘術 II 階級: 4 (物品等級 45)
 輔助 持續 增益效果 技能，使你在被輔助的技能啟動期間，於 能量護盾 全滿時增加造成的 法術 傷害。
 鬼魂之舞 
 湧升流 I 輔助 持續 增益效果 技能，使你在被輔助的技能啟動期間，於魔力未滿時你的 召喚物 造成的傷害增加。
 鬼魂之舞 
 湧升流 II 輔助 持續 增益效果 技能，使你在被輔助的技能啟動期間，於魔力未滿時你的 召喚物 造成的傷害增加。
 鬼魂之舞 
 不屈之心 階級: 3 (物品等級 33)
 輔助 持續 增益效果 技能，使被輔助的技能啟動期間施加在你身上的 感電 持續時間縮短。
 鬼魂之舞 
 阿茲里的共融 輔助 常駐 技能，使其 保留 生命而非 精魂 。無法輔助會創造 召喚物 的技能。
 鬼魂之舞 
 魔能氣場 階級: 5 (物品等級 55)
 輔助 持續 增益效果 技能，使進入 貧魔 狀態時，在短時間內即使魔力不足，也不會阻止你施放 法術 或 觸發 。
 鬼魂之舞 
 魁儡大師 I 階級: 2 (物品等級 16)
 輔助 持續 增益效果 技能，使你的 召喚物 在被輔助技能啟用期間 復甦 時，有機率獲得一層 魁儡大師 。
 鬼魂之舞 
 魁儡大師 II 階級: 4 (物品等級 45)
 輔助 持續 增益效果 技能，使你的 召喚物 在被輔助技能啟用期間 復甦 時，有機率獲得一層 魁儡大師 。
 鬼魂之舞 
 她的宣告 輔助 持續 的 增益效果 技能，使進入你 存在範圍 的目標在該技能啟動期間成為 被威嚇 狀態。
 鬼魂之舞 
 神使之心 輔助 持續 的 增益效果 技能，使目標有機率以你的 抗性 為 90% 計算其 擊中傷害 ，該技能啟動期間生效。
 鬼魂之舞 
 仲裁者的延伸 輔助 持續 的 增益效果 技能，使你在該技能啟動期間定期為你 存在範圍 內的友方賦予 守護 。
 鬼魂之舞 
 烏特雷的星座 輔助由自身使用、具有冷卻時間的非即時技能，為其額外賦予兩次冷卻用量，並根據你最近使用過的不同冷卻時間技能數量獲得更多傷害。
 鬼魂之舞 
 治癒符文 輔助 持續 的 增益效果 技能，使你失去 符文保護 並根據失去的 符文保護 量治療附近的友方。治療量會在生命未滿的友方之間均分。
 鬼魂之舞 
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
SkillGemGhostDance "> 
 Ghost Dance 
 Buff 
 Persistent 
 Tier: 4 
 Level: (4 — 20) 
 Reservation: 30 Spirit 
 Requires: Level (10 — 90) , (13 — 86) Dex , (13 — 86) Int 
 While active, causes you to periodically gain Ghost Shrouds. If you are Hit while you have a Ghost Shroud, it is immediately consumed to recover Energy Shield based on your Evasion .
 Gain a Ghost Shroud every (11.7 — 10.1) seconds
 Modifiers to Cooldown Recovery Rate also apply to
Ghost Shroud gain frequency
 Maximum 3 Ghost Shrouds
 When Hit , lose a Ghost Shroud 
Regenerate Energy Shield equal to 2 % of your Evasion Rating per second if you have lost a Ghost Shroud Recently 
 base deal no damage [1] 
 quality display ghost dance is gem [1] 
 Additional Effects From Quality: 
 (0 — 20) % increased Reservation Efficiency 
 Maximum (0 — 1) Ghost Shrouds 
 Skills can be managed in the Skills Panel.
 Show hidden stats 
 Recommended Support Gems /4 
 Tier Gems 
 1 Precision I , Clarity I 
 2 Herbalism I , Mysticism I , Direstrike I 
 3 Cooldown Recovery I , Warm Blooded , Strong Hearted 
 4 Precision II , Cooldown Recovery II , Mysticism II 
 From /2
 Lament Amulet · Uncut Spirit Gem (Level 4) 
 Level Effect /37 
 Level Requires Level Int Dex Gain a Ghost Shroud every 12 seconds 
 4 10 13 13 11.7 
 5 14 17 17 11.6 
 6 18 20 20 11.5 
 7 22 24 24 11.4 
 8 26 28 28 11.3 
 9 31 32 32 11.2 
 10 36 37 37 11.1 
 11 41 41 41 11 
 12 46 46 46 10.9 
 13 52 51 51 10.8 
 14 58 57 57 10.7 
 15 64 62 62 10.6 
 16 66 64 64 10.5 
 17 72 70 70 10.4 
 18 78 75 75 10.3 
 19 84 80 80 10.2 
 20 90 86 86 10.1 
 21 10 
 22 9.9 
 23 9.8 
 24 9.7 
 25 9.6 
 26 9.5 
 27 9.4 
 28 9.3 
 29 9.2 
 30 9.1 
 31 9 
 32 8.9 
 33 8.8 
 34 8.7 
 35 8.6 
 36 8.5 
 37 8.4 
 38 8.3 
 39 8.2 
 40 8.1 
 Acronym
 Cooldown , Hit , Recovery , Evasion , Recently , Modifiers , Gain , Energy 
 Id
 GhostDance
 BaseType 
 Ghost Dance
 Class 
 Skill Gems 
 TargetTypes
 Any
 Type
 HasReservation, OngoingSkill, Persistent, Buff, AffectedByCooldownRate
 ItemType
 Metadata/Items/Gems/SkillGemGhostDance
 ActiveSkillsCode
 ghost_dance
 Version history /5 
 Version Changes 
 0.5.0 * Ghost Dance : The interval between gaining Ghost Shrouds is no longer a duration. It now has "Modifiers to Cooldown Recovery Rate also apply to Ghost Shroud gain frequency". It also now has "When Hit, lose a Ghost Shroud", and "Regenerate Energy Shield equal to 2% of your Evasion Rating per second if you have lost a Ghost Shroud Recently". Now Gains a Ghost Shroud every 11.7-10.1 seconds at Gem levels 4-20 (previously 7.6-6.1)
 0.4.0 - Ghost Dance: Now has Maximum 3 Ghost Shrouds at all gem levels (previously 3-5 at gem levels 1-20). Duration between gaining Ghost Shrouds is now 7.6-6.1 seconds (previously 3.85-3.05) at Gem levels 4-20. Quality now instead provides 0-20% increased Reservation Efficiency.
 0.2.0 - Fixed an issue where Ghost Dance Quality was incorrect.
 - Fixed a bug where Ghost Dance did not display the maximum number of Ghost Shrouds you could have on the gem.
 0.1.1e * Fixed a bug with the Ghost Dance Skill not losing stacks on hit and not gaining stacks after weapon swapping in some cases.
 0.1.1 * Fixed a bug where Ghost Dance would remain active when the player no longer met the spirit requirements.
 Supported By /38 
 Vitality I Tier: 1
 Supports Persistent Buff Skills, causing you to gain Life Regeneration while the Skill is active.
 Ghost Dance 
 Vitality II Tier: 4 (Item Level 45)
 Supports Persistent Buff Skills, causing you to gain Life Regeneration while the Skill is active.
 Ghost Dance 
 Herbalism I Tier: 2 (Item Level 16)
 Supports Persistent Buff Skills, causing you to gain increased Life recovery from Flasks while the Skill is active.
 Ghost Dance 
 Herbalism II Tier: 4 (Item Level 45)
 Supports Persistent Buff Skills, causing you to gain increased Life recovery from Flasks while the Skill is active.
 Ghost Dance 
 Cannibalism I Tier: 3 (Item Level 33)
 Supports Persistent Buff Skills, causing you to recover Life on kill while the Skill is active.
 Ghost Dance 
 Cannibalism II Tier: 4 (Item Level 45)
 Supports Persistent Buff Skills, causing you to recover Life on kill while the Skill is active.
 Ghost Dance 
 Thornskin I Tier: 2 (Item Level 16)
 Supports Persistent Buff Skills, causing you to deal increased Thorns damage while the Supported Skill is active.
 Ghost Dance 
 Thornskin II Tier: 4 (Item Level 45)
 Supports Persistent Buff Skills, causing you to deal increased Thorns damage while the Supported Skill is active.
 Ghost Dance 
 Direstrike I Tier: 2 (Item Level 16)
 Supports Persistent Buff Skills, causing you to deal increased Attack damage while on Low Life while the Supported Skill is active.
 Ghost Dance 
 Direstrike II Tier: 4 (Item Level 45)
 Supports Persistent Buff Skills, causing you to deal increased Attack damage while on Low Life while the Supported Skill is active.
 Ghost Dance 
 Cool Headed Tier: 3 (Item Level 33)
 Supports Persistent Buff Skills, causing Ignite applied to you to last for a shorter duration while the Supported Skill is active.
 Ghost Dance 
 Uhtred's Exodus Supports Skills which have levels, granting them many additional levels as long as no other Support Gems are Supporting the Skill.
 Ghost Dance 
 Uhtred's Omen Supports Skills which have levels, granting them many additional levels as long as exactly one other Support Gem is Supporting the Skill.
 Ghost Dance 
 Uhtred's Augury Supports Skills which have levels, granting them many additional levels as long as exactly two other Support Gems are Supporting the Skill.
 Ghost Dance 
 Second Wind I Tier: 2 (Item Level 16)
 Supports non-instant Skills you use yourself which have a Cooldown, giving them extra uses of that Cooldown.
 Ghost Dance 
 Second Wind II Tier: 4 (Item Level 45)
 Supports non-instant Skills you use yourself which have a Cooldown, giving them extra uses of that Cooldown.
 Ghost Dance 
 Second Wind III Tier: 5 (Item Level 55)
 Supports non-instant Skills you use yourself which have a Cooldown, giving them extra uses of that Cooldown and causing them to recover your Life when a Skill is used and goes on Cooldown. 
 Ghost Dance 
 Precision I Tier: 1
 Supports Persistent Buff Skills, causing you to gain increased Accuracy while the Skill is active.
 Ghost Dance 
 Precision II Tier: 4 (Item Level 45)
 Supports Persistent Buff Skills, causing you to gain increased Accuracy while the Skill is active.
 Ghost Dance 
 Cooldown Recovery I Tier: 3 (Item Level 33)
 Supports Skills with Cooldowns, increasing the rate at which those Cooldowns Recover . Cannot Support the Skills of Minions .
 Ghost Dance 
 Cooldown Recovery II Tier: 4 (Item Level 45)
 Supports Skills with Cooldowns, increasing the rate at which those Cooldowns Recover . Cannot Support the Skills of Minions .
 Ghost Dance 
 Warm Blooded Tier: 3 (Item Level 33)
 Supports Persistent Buff Skills, causing Freeze applied to you to last for a shorter duration while the Supported Skill is active.
 Ghost Dance 
 Clarity I Tier: 1
 Supports Persistent Buff Skills, causing you to gain increased Mana Regeneration while the Skill is active.
 Ghost Dance 
 Clarity II Tier: 4 (Item Level 45)
 Supports Persistent Buff Skills, causing you to gain increased Mana Regeneration while the Skill is active.
 Ghost Dance 
 Mysticism I Tier: 2 (Item Level 16)
 Supports Persistent Buff Skills, causing you to deal more Spell damage while on full Energy Shield while the Supported Skill is active.
 Ghost Dance 
 Mysticism II Tier: 4 (Item Level 45)
 Supports Persistent Buff Skills, causing you to deal more Spell damage while on full Energy Shield while the Supported Skill is active.
 Ghost Dance 
 Upwelling I Supports Persistent Buff Skills, causing your Minions to deal increased damage while you are not on full Mana while the Supported Skill is active.
 Ghost Dance 
 Upwelling II Supports Persistent Buff Skills, causing your Minions to deal increased damage while you are not on full Mana while the Supported Skill is active.
 Ghost Dance 
 Strong Hearted Tier: 3 (Item Level 33)
 Supports Persistent Buff Skills, causing Shock applied to you to last for a shorter duration while the Supported Skill is active.
 Ghost Dance 
 Atziri's Communion Supports Persistent Skills, making them Reserve Life instead of Spirit . Cannot Support Skills which create Minions .
 Ghost Dance 
 Atmospheric Mana Tier: 5 (Item Level 55)
 Supports Persistent Buff Skills, causing reaching Low Mana to cause insufficient Mana to not prevent your Spell casts or Triggers for a short duration.
 Ghost Dance 
 Puppet Master I Tier: 2 (Item Level 16)
 Supports Persistent Buff Skills, granting you a chance to gain a Puppet Master stack when one of your Minions is Revived while the Supported Skill is active.
 Ghost Dance 
 Puppet Master II Tier: 4 (Item Level 45)
 Supports Persistent Buff Skills, granting you a chance to gain a Puppet Master stack when one of your Minions is Revived while the Supported Skill is active.
 Ghost Dance 
 Her Declaration Supports Persistent Buff Skills, causing targets that enter your Presence to become Intimidated while the Skill is active.
 Ghost Dance 
 Seraph's Heart Supports Persistent Buff Skills, providing a chance for targets to calculate their Hits as though your Resistances were 90% while the Skill is active.
 Ghost Dance 
 Arbiter's Reach Supports Persistent Buff Skills, causing you periodically grant Guard to allies in your Presence while the Skill is active.
 Ghost Dance 
 Uhtred's Constellation Supports non-instant Skills you use yourself which have a Cooldown, granting them two additional Cooldown uses and more damage per different Skill with a Cooldown you have used recently.
 Ghost Dance 
 Healing Runes Supports Persistent Buff Skills, causing you to lose Runic Ward and heal nearby allies based on the Ward lost. Healing done is split between allies who are not on full Life.
 Ghost Dance 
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
