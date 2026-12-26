# 戰爭之旗 / War Banner

> 來源 https://poe2db.tw/tw/War_Banner · 擷取 2026-12-26T05:22:13.461Z

**說明:** 啟動時，攻擊敵人會累積榮耀。當你擁有最大榮耀，你就能放置一面帶有光環的激勵鬥旗，在鬥旗持續期間賦予你和附近的友方攻擊傷害、攻擊速度及命中。

**Description:** While active, Attacking enemies builds Glory. When you have maximum Glory, you can place an inspiring Banner for a duration with an Aura that grants you and nearby Allies Attack damage, Attack speed and Accuracy.

## 繁中內容

```text
SkillGemWarBanner "> 
 戰爭之旗 
 鬥旗 
 增益效果 , 持續 , 範圍效果 , 光環 , 持續時間 , 條件 
 階級: 4 
 等級: (4 — 20) 
 保留: 30 精魂 
 需求: 等級 (10 — 90) , (13 — 86) 力量 , (13 — 86) 敏捷 
 啟動時， 攻擊 敵人會累積 榮耀 。當你擁有最大 榮耀 ，你就能放置一面帶有 光環 的激勵 鬥旗 ，在鬥旗持續期間賦予你和附近的 友方 攻擊 傷害、 攻擊 速度及 命中 。
 戰爭之旗 
 base deal no damage [1] 
 display statset hide usage stats [1] 
 來自品質的額外效果： 
 增加 (0 — 10) % 保留 效用 
 (0 — 30) %更多範圍效果 
 戰爭之旗 
 此技能會從傳奇怪物生成 50 %更少 榮耀 
 需要 100 榮耀 才能使用
 此技能會於你以 攻擊 擊中 時生成等同於 100 % 怪物強度 的 榮耀 
 鬥旗 光環 範圍為 (4.5 — 6.1) 公尺
 光環賦予 25 %更多 攻擊 傷害
 光環增加 50 % 命中值 
 光環增加 25 % 攻擊 速度
 鬥旗持續時間為 10 秒
 active skill can generate glory even if an instance of this skill is active [1] 
 base deal no damage [1] 
 can perform skill while moving [1] 
 可以在技能面板管理技能。
 War Banner
 Show hidden stats 
 Recommended Support Gems /5 
 階級 寶石 
 1 延長持續時間 I 
 2 折射 I , 延遲滿足感 
 3 延長持續時間 II , 折射 II 
 4 精準 II , 活力 II 
 5 征服 
 來自 /2
 悼亡護身符 · 未切割的精魂寶石（等級 4） 
 Level Effect /37 
 等級 Requires 等級 力量 敏捷 鬥旗 光環 範圍為 4.5 公尺 
 4 10 13 13 4.5 
 5 14 17 17 4.6 
 6 18 20 20 4.7 
 7 22 24 24 4.8 
 8 26 28 28 4.9 
 9 31 32 32 5 
 10 36 37 37 5.1 
 11 41 41 41 5.2 
 12 46 46 46 5.3 
 13 52 51 51 5.4 
 14 58 57 57 5.5 
 15 64 62 62 5.6 
 16 66 64 64 5.7 
 17 72 70 70 5.8 
 18 78 75 75 5.9 
 19 84 80 80 6 
 20 90 86 86 6.1 
 21 6.2 
 22 6.3 
 23 6.4 
 24 6.5 
 25 6.6 
 26 6.7 
 27 6.8 
 28 6.9 
 29 7 
 30 7.1 
 31 7.2 
 32 7.3 
 33 7.4 
 34 7.5 
 35 7.6 
 36 7.7 
 37 7.8 
 38 7.9 
 39 8 
 40 8.1 
 關鍵字
 Hit , Aura , 榮耀 , 攻擊速度 , 命中 , 鬥旗 
 Id
 WarBanner
 BaseType 
 戰爭之旗
 Class 
 技能寶石 
 TargetTypes
 任何
 Type
 OngoingSkill, 消耗保留, 增益, Persistent, 範圍, 持續時間, 旗
 BuffIcon
 ItemType
 Metadata/Items/Gem/SkillGemWarBanner
 ActiveSkillsCode
 war_banner_reservation
 Version history /2 
 版本 Changes 
 0.5.0 * 「 反抗之旗 」、「 恐懼之旗 」與「 戰爭之旗 」：施放期間不再有移動速度懲罰。旗幟光環的基礎半徑現在為 6 公尺（原為 4.5 公尺）。
 0.3.0 - 戰爭之旗 ：光環現在賦予25%更多攻擊傷害（原為5–6%）、50%增加命中值（原為30%），並且額外賦予25%增加攻擊速度。在寶石等級4–20時持續時間現在為6.6–9.8秒（原為6.15–6.9秒），且離開光環範圍時旗幟不再被移除。品質現在提供0–10%增加的保留效率（原為每點勇氣+0–2%更多光環強度）。
 Supported By /53 
 效率 I 階級: 1
 輔助任何擁有消耗的技能，使其使用所需的消耗減少。無法輔助保留 精魂 的技能。
 戰爭之旗 
 效率 II 階級: 4 (物品等級 45)
 輔助任何技能，使其使用消耗減少。無法輔助保留 精魂 的技能。
 戰爭之旗 
 活栓 階級: 2 (物品等級 16)
 輔助任何技能，使其的魔力消耗轉換為消耗生命。無法輔助保留 精魂 的技能。
 戰爭之旗 
 阿特路伊的出血 輔助任何技能，使其一部分的魔力消耗轉換為消耗生命。被輔助的技能會 獲得 相當於部分生命消耗的額外 物理 傷害。無法輔助保留 精魂 的技能。
 戰爭之旗 
 縮短持續時間 I 階級: 1
 輔助任何具持續時間的技能，縮短其持續時間。
 戰爭之旗 戰爭之旗 
 縮短持續時間 II 階級: 3 (物品等級 33)
 輔助任何具持續時間的技能，縮短其持續時間。
 戰爭之旗 戰爭之旗 
 延長持續時間 I 階級: 1
 輔助任何具持續時間的技能，延長其持續時間。
 戰爭之旗 戰爭之旗 
 延長持續時間 II 階級: 3 (物品等級 33)
 輔助任何具持續時間的技能，延長其持續時間。
 戰爭之旗 戰爭之旗 
 活力 I 階級: 1
 輔助 持續 的 增益效果 技能，使你在該技能啟動期間，可以獲得更多的生命回復。
 戰爭之旗 
 活力 II 階級: 4 (物品等級 45)
 輔助 持續 增益效果 的技能，使你在該技能啟動期間，可以獲得更多的生命回復。
 戰爭之旗 
 藥草學 I 階級: 2 (物品等級 16)
 輔助 持續 的 增益效果 技能，使你在該技能啟動期間，可以從 藥劑 獲得更多的生命恢復。
 戰爭之旗 
 藥草學 II 階級: 4 (物品等級 45)
 輔助 持續 增益效果 的技能，使你在該技能啟動期間，可以從 藥劑 獲得更多的生命恢復。
 戰爭之旗 
 食人 I 階級: 3 (物品等級 33)
 輔助 持續 的 增益效果 技能，使你在該技能啟動期間，可以透過擊殺目標恢復生命。
 戰爭之旗 
 食人 II 階級: 4 (物品等級 45)
 輔助 持續 增益效果 的技能，使你在該技能啟動期間，可以透過擊殺目標恢復生命。
 戰爭之旗 
 荊棘之皮 I 階級: 2 (物品等級 16)
 輔助 持續 增益效果 技能，使你在被輔助的技能啟動期間造成的 荊棘 傷害增加。
 戰爭之旗 
 荊棘之皮 II 階級: 4 (物品等級 45)
 輔助 持續 增益效果 技能，使你在被輔助的技能啟動期間造成的 荊棘 傷害增加。
 戰爭之旗 
 極惡打擊 I 階級: 2 (物品等級 16)
 輔助 持續 增益效果 技能，使你在被輔助的技能啟動期間，於 貧血 時造成的 攻擊 傷害增加。
 戰爭之旗 
 極惡打擊 II 階級: 4 (物品等級 45)
 輔助 持續 增益效果 技能，使你在被輔助的技能啟動期間，於 貧血 時造成的 攻擊 傷害增加。
 戰爭之旗 
 冷靜 階級: 3 (物品等級 33)
 輔助 持續 增益效果 技能，使被輔助的技能啟動期間施加在你身上的 點燃 持續時間縮短。
 戰爭之旗 
 折射 I 階級: 2 (物品等級 16)
 輔助 鬥旗 技能，使受到你放置的 鬥旗 之 光環 影響的人獲得折射護板，這是一種 增益效果 ，會賦予 偏斜值 ，並使 護甲值 部分套用至 元素擊中傷害 。
 戰爭之旗 
 折射 II 階級: 3 (物品等級 33)
 輔助 鬥旗 技能，使受到你放置的 鬥旗 之 光環 影響的人獲得折射護板，這是一種 增益效果 ，會賦予 偏斜值 ，並使 護甲值 部分套用至 元素擊中傷害 。
 戰爭之旗 
 征服 階級: 5 (物品等級 55)
 輔助 鬥旗 技能，使位於你放置的 鬥旗 範圍內的敵人 元素抗性 降低。
 戰爭之旗 
 烏特雷的出走 輔助擁有等級的技能，若被輔助的技能沒有搭配其他輔助寶石，則賦予其許多額外等級。
 戰爭之旗 戰爭之旗 
 烏特雷的徵兆 輔助可升級的技能，若被輔助的技能恰好搭配一顆其他輔助寶石，則賦予其額外等級。無法輔助無等級的技能。
 戰爭之旗 戰爭之旗 
 烏特雷的占卜術 輔助可升級的技能，若被輔助的技能恰好搭配兩顆其他輔助寶石，則賦予其額外等級。無法輔助無等級的技能。
 戰爭之旗 戰爭之旗 
 德瑞索的熱情 輔助 鬥旗 技能，使其使用的 榮耀 需求大量減少
 戰爭之旗 戰爭之旗 
 榮耀屠戮 階級: 1
 輔助可需要 榮耀 的技能，使其在你擊殺目標時產生 榮耀 。
 戰爭之旗 
 機動性 階級: 3 (物品等級 33)
 輔助移動時可使用的技能，讓你在使用時移動得更快。
 戰爭之旗 
 精準 I 階級: 1
 輔助 持續 的 增益效果 技能，使你在該技能啟動期間，可以獲得更多的 命中 值。
 戰爭之旗 
 精準 II 階級: 4 (物品等級 45)
 輔助 持續 的 增益效果 技能，使你在該技能啟動期間，可以獲得更多的 命中 值。
 戰爭之旗 
 滿腔熱血 階級: 3 (物品等級 33)
 輔助 持續 增益效果 技能，使被輔助的技能啟動期間施加在你身上的 冰凍 持續時間縮短。
 戰爭之旗 
 延遲滿足感 階級: 2 (物品等級 16)
 輔助需要達成特定 條件 才能使用的技能。被輔助的技能在達到特定 條件 後可額外使用一次，但達成 條件 的難度將會提高。
 戰爭之旗 
 審慎 階級: 3 (物品等級 33)
 輔助可在移動期間使用的技能，使你在使用時移動較慢，但賦予更多傷害作為交換。
 戰爭之旗 
 增幅光環 I 階級: 1
 輔助任何有範圍效果的技能，使其範圍擴大。
 戰爭之旗 戰爭之旗 
 增幅光環 II 階級: 3 (物品等級 33)
 輔助任何有範圍效果的技能，使其範圍擴大。
 戰爭之旗 戰爭之旗 
 集中範圍 階級: 1
 輔助任何有範圍效果的技能，使該範圍變得更小，但其造成的任何範圍傷害更高。
 戰爭之旗 戰爭之旗 
 清晰 I 階級: 1
 輔助 持續 的 增益效果 技能，使你在該技能啟動期間，可以獲得更多的魔力回復。
 戰爭之旗 
 清晰 II 階級: 4 (物品等級 45)
 輔助 持續 的 增益效果 技能，使你在該技能啟動期間，可以獲得更多的魔力回復。
 戰爭之旗 
 廣闊區域 階級: 1
 輔助所有由自身使用的技能，使它的效果範圍大幅增加，但是冷卻時間延長。
 戰爭之旗 
 秘術 I 階級: 2 (物品等級 16)
 輔助 持續 增益效果 技能，使你在被輔助的技能啟動期間，於 能量護盾 全滿時增加造成的 法術 傷害。
 戰爭之旗 
 秘術 II 階級: 4 (物品等級 45)
 輔助 持續 增益效果 技能，使你在被輔助的技能啟動期間，於 能量護盾 全滿時增加造成的 法術 傷害。
 戰爭之旗 
 湧升流 I 輔助 持續 增益效果 技能，使你在被輔助的技能啟動期間，於魔力未滿時你的 召喚物 造成的傷害增加。
 戰爭之旗 
 湧升流 II 輔助 持續 增益效果 技能，使你在被輔助的技能啟動期間，於魔力未滿時你的 召喚物 造成的傷害增加。
 戰爭之旗 
 不屈之心 階級: 3 (物品等級 33)
 輔助 持續 增益效果 技能，使被輔助的技能啟動期間施加在你身上的 感電 持續時間縮短。
 戰爭之旗 
 阿茲里的共融 輔助 常駐 技能，使其 保留 生命而非 精魂 。無法輔助會創造 召喚物 的技能。
 戰爭之旗 
 魔能氣場 階級: 5 (物品等級 55)
 輔助 持續 增益效果 技能，使進入 貧魔 狀態時，在短時間內即使魔力不足，也不會阻止你施放 法術 或 觸發 。
 戰爭之旗 
 緩行 階級: 3 (物品等級 33)
 輔助由你自身使用的技能，使周遭目標在使用技能時被略為 緩速 。
 戰爭之旗 
 魁儡大師 I 階級: 2 (物品等級 16)
 輔助 持續 增益效果 技能，使你的 召喚物 在被輔助技能啟用期間 復甦 時，有機率獲得一層 魁儡大師 。
 戰爭之旗 
 魁儡大師 II 階級: 4 (物品等級 45)
 輔助 持續 增益效果 技能，使你的 召喚物 在被輔助技能啟用期間 復甦 時，有機率獲得一層 魁儡大師 。
 戰爭之旗 
 她的宣告 輔助 持續 的 增益效果 技能，使進入你 存在範圍 的目標在該技能啟動期間成為 被威嚇 狀態。
 戰爭之旗 
 神使之心 輔助 持續 的 增益效果 技能，使目標有機率以你的 抗性 為 90% 計算其 擊中傷害 ，該技能啟動期間生效。
 戰爭之旗 
 仲裁者的延伸 輔助 持續 的 增益效果 技能，使你在該技能啟動期間定期為你 存在範圍 內的友方賦予 守護 。
 戰爭之旗 
 治癒符文 輔助 持續 的 增益效果 技能，使你失去 符文保護 並根據失去的 符文保護 量治療附近的友方。治療量會在生命未滿的友方之間均分。
 戰爭之旗 
 戰爭之旗 
 你擁有更多攻擊傷害、增加攻擊速度和命中。
 attack_speed_+%
 accuracy_rating_+%
 base_resist_all_elements_%
 life_regeneration_rate_per_minute_%
 armour_%_applies_to_fire_cold_lightning_damage
 base_deflection_rating_%_of_evasion_rating
 attack_damage_+%_final_from_war_banner
 War Banner
 BuffGroupsID
 29
 IsBuffDefinition
 1
 BuffMergeModesID
 3
 Code attack damage +% final from war banner IsPublic 0 IsLocal 0 IsWeaponLocal 0 IsProxied 1 IsParty 0 IsVirtual 0 IsScalable 1 StatSemantics 1 
 Code accuracy rating +% IsPublic 1 IsLocal 0 IsWeaponLocal 0 IsProxied 1 IsParty 0 IsVirtual 0 IsScalable 1 StatSemantics 1 
 Code attack speed +% IsPublic 1 IsLocal 0 IsWeaponLocal 0 IsProxied 1 IsParty 0 IsVirtual 0 IsScalable 1 StatSemantics 1 
 Code base resist all elements % IsPublic 1 IsLocal 0 IsWeaponLocal 0 IsProxied 1 IsParty 0 IsVirtual 0 IsScalable 1 StatSemantics 1 
 Code life regeneration rate per minute % IsPublic 1 IsLocal 0 IsWeaponLocal 0 IsProxied 1 IsParty 0 IsVirtual 0 IsScalable 1 StatSemantics 1 
 Code base deflection rating % of evasion rating IsPublic 0 IsLocal 0 IsWeaponLocal 0 IsProxied 1 IsParty 0 IsVirtual 0 IsScalable 1 StatSemantics 1 
 Code armour % applies to fire cold lightning damage IsPublic 0 IsLocal 0 IsWeaponLocal 0 IsProxied 1 IsParty 0 IsVirtual 0 IsScalable 1 StatSemantics 1 
 戰爭之旗 
 你增加承受物理傷害。
 physical_damage_taken_+%
 War Banner
 BuffGroupsID
 29
 IsBuffDefinition
 1
 BuffMergeModesID
 3
 Code physical damage taken +% IsPublic 1 IsLocal 0 IsWeaponLocal 0 IsProxied 1 IsParty 0 IsVirtual 0 IsScalable 1 StatSemantics 1 
 戰爭之旗 
 你獲得等同於物理傷害的傷害加成、命中值、技能速度以及全元素抗性。
 accuracy_rating_+%
 base_resist_all_elements_%
 non_skill_base_all_damage_%_to_gain_as_physical
 skill_speed_+%
 War Banner
 BuffGroupsID
 29
 IsBuffDefinition
 1
 BuffMergeModesID
 3
 Code non skill base all damage % to gain as physical IsPublic 0 IsLocal 0 IsWeaponLocal 0 IsProxied 1 IsParty 0 IsVirtual 0 IsScalable 1 StatSemantics 1 
 Code accuracy rating +% IsPublic 1 IsLocal 0 IsWeaponLocal 0 IsProxied 1 IsParty 0 IsVirtual 0 IsScalable 1 StatSemantics 1 
 Code skill speed +% IsPublic 0 IsLocal 0 IsWeaponLocal 0 IsProxied 1 IsParty 0 IsVirtual 0 IsScalable 1 StatSemantics 1 
 Code base resist all elements % IsPublic 1 IsLocal 0 IsWeaponLocal 0 IsProxied 1 IsParty 0 IsVirtual 0 IsScalable 1 StatSemantics 1 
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
SkillGemWarBanner "> 
 War Banner 
 Banner 
 Buff , Persistent , AoE , Aura , Duration , Conditional 
 Tier: 4 
 Level: (4 — 20) 
 Reservation: 30 Spirit 
 Requires: Level (10 — 90) , (13 — 86) Str , (13 — 86) Dex 
 While active, Attacking enemies builds Glory . When you have maximum Glory , you can place an inspiring Banner for a duration with an Aura that grants you and nearby Allies Attack damage, Attack speed and Accuracy .
 War Banner 
 base deal no damage [1] 
 display statset hide usage stats [1] 
 Additional Effects From Quality: 
 (0 — 10) % increased Reservation Efficiency 
 (0 — 30) % more Area of Effect 
 War Banner 
 This skill generates 50 % less Glory from Unique Monsters
 Requires 100 Glory to use
 This skill generates 100 % of Monster Power as Glory when you Hit with an Attack 
 Banner Aura radius is (4.5 — 6.1) metres
 Aura grants 25 % more Attack damage
 Aura grants 50 % increased Accuracy Rating 
 Aura grants 25 % increased Attack Speed
 Banner duration is 10 seconds
 active skill can generate glory even if an instance of this skill is active [1] 
 base deal no damage [1] 
 can perform skill while moving [1] 
 Skills can be managed in the Skills Panel.
 Show hidden stats 
 Recommended Support Gems /5 
 Tier Gems 
 1 Prolonged Duration I 
 2 Refraction I , Delayed Gratification 
 3 Prolonged Duration II , Refraction II 
 4 Precision II , Vitality II 
 5 Subjugation 
 From /2
 Lament Amulet · Uncut Spirit Gem (Level 4) 
 Level Effect /37 
 Level Requires Level Str Dex Banner Aura radius is 4.5 metres 
 4 10 13 13 4.5 
 5 14 17 17 4.6 
 6 18 20 20 4.7 
 7 22 24 24 4.8 
 8 26 28 28 4.9 
 9 31 32 32 5 
 10 36 37 37 5.1 
 11 41 41 41 5.2 
 12 46 46 46 5.3 
 13 52 51 51 5.4 
 14 58 57 57 5.5 
 15 64 62 62 5.6 
 16 66 64 64 5.7 
 17 72 70 70 5.8 
 18 78 75 75 5.9 
 19 84 80 80 6 
 20 90 86 86 6.1 
 21 6.2 
 22 6.3 
 23 6.4 
 24 6.5 
 25 6.6 
 26 6.7 
 27 6.8 
 28 6.9 
 29 7 
 30 7.1 
 31 7.2 
 32 7.3 
 33 7.4 
 34 7.5 
 35 7.6 
 36 7.7 
 37 7.8 
 38 7.9 
 39 8 
 40 8.1 
 Acronym
 Hit , Aura , Glory , Attack speed , Accuracy , Banner 
 Id
 WarBanner
 BaseType 
 War Banner
 Class 
 Skill Gems 
 TargetTypes
 Any
 Type
 OngoingSkill, HasReservation, Buff, Persistent, Area, Duration, Banner
 BuffIcon
 ItemType
 Metadata/Items/Gem/SkillGemWarBanner
 ActiveSkillsCode
 war_banner_reservation
 Version history /2 
 Version Changes 
 0.5.0 * Defiance Banner , Dread Banner , and War Banner : No longer have a Movement Speed penalty during use. Now have a Banner Aura base radius of 6 metres (previously 4.5).
 0.3.0 - War Banner: Aura now grants 25% more Attack damage (previously 5-6%), 50% increased Accuracy Rating (previously 30%), and also now grants 25% increased Attack Speed. Now has a duration of 6.6-9.8 seconds at Gem levels 4-20 (previously 6.15-6.9 seconds), and Banner is no longer removed when you leave the Aura. Quality now provides 0-10% increased Reservation Efficiency (previously +0-2% more Aura Magnitudes per Valour).
 Supported By /53 
 Efficiency I Tier: 1
 Supports any Skill with a cost, making it cost less to use. Cannot Support Skills which reserve Spirit .
 War Banner 
 Efficiency II Tier: 4 (Item Level 45)
 Supports any Skill with a cost, making it cost less to use. Cannot Support Skills which reserve Spirit .
 War Banner 
 Lifetap Tier: 2 (Item Level 16)
 Supports any Skill, turning its Mana cost into a Life cost. Cannot Support Skills which reserve Spirit .
 War Banner 
 Atalui's Bloodletting Supports any Skill, turning a portion of its Mana cost into a Life cost. Supported Skills also Gain a portion of their Life cost as extra Physical damage. Cannot Support Skills which reserve Spirit .
 War Banner 
 Compressed Duration I Tier: 1
 Supports any Skill with a duration, making that duration shorter.
 War Banner War Banner 
 Compressed Duration II Tier: 3 (Item Level 33)
 Supports any Skill with a duration, making that duration shorter.
 War Banner War Banner 
 Prolonged Duration I Tier: 1
 Supports any Skill with a duration, making that duration longer.
 War Banner War Banner 
 Prolonged Duration II Tier: 3 (Item Level 33)
 Supports any Skill with a duration, making that duration longer.
 War Banner War Banner 
 Vitality I Tier: 1
 Supports Persistent Buff Skills, causing you to gain Life Regeneration while the Skill is active.
 War Banner 
 Vitality II Tier: 4 (Item Level 45)
 Supports Persistent Buff Skills, causing you to gain Life Regeneration while the Skill is active.
 War Banner 
 Herbalism I Tier: 2 (Item Level 16)
 Supports Persistent Buff Skills, causing you to gain increased Life recovery from Flasks while the Skill is active.
 War Banner 
 Herbalism II Tier: 4 (Item Level 45)
 Supports Persistent Buff Skills, causing you to gain increased Life recovery from Flasks while the Skill is active.
 War Banner 
 Cannibalism I Tier: 3 (Item Level 33)
 Supports Persistent Buff Skills, causing you to recover Life on kill while the Skill is active.
 War Banner 
 Cannibalism II Tier: 4 (Item Level 45)
 Supports Persistent Buff Skills, causing you to recover Life on kill while the Skill is active.
 War Banner 
 Thornskin I Tier: 2 (Item Level 16)
 Supports Persistent Buff Skills, causing you to deal increased Thorns damage while the Supported Skill is active.
 War Banner 
 Thornskin II Tier: 4 (Item Level 45)
 Supports Persistent Buff Skills, causing you to deal increased Thorns damage while the Supported Skill is active.
 War Banner 
 Direstrike I Tier: 2 (Item Level 16)
 Supports Persistent Buff Skills, causing you to deal increased Attack damage while on Low Life while the Supported Skill is active.
 War Banner 
 Direstrike II Tier: 4 (Item Level 45)
 Supports Persistent Buff Skills, causing you to deal increased Attack damage while on Low Life while the Supported Skill is active.
 War Banner 
 Cool Headed Tier: 3 (Item Level 33)
 Supports Persistent Buff Skills, causing Ignite applied to you to last for a shorter duration while the Supported Skill is active.
 War Banner 
 Refraction I Tier: 2 (Item Level 16)
 Supports Banner Skills, causing those affected by Auras of Banners you place to gain Refractive Plating, a Buff which grants Deflection Rating and causes Armour to partially apply to Elemental Hit damage .
 War Banner 
 Refraction II Tier: 3 (Item Level 33)
 Supports Banner Skills, causing those affected by Auras of Banners you place to gain Refractive Plating, a Buff which grants Deflection Rating and causes Armour to partially apply to Elemental Hit damage .
 War Banner 
 Subjugation Tier: 5 (Item Level 55)
 Supports Banner Skills, causing enemies within the area of Banners you place to have lowered Elemental Resistances .
 War Banner 
 Uhtred's Exodus Supports Skills which have levels, granting them many additional levels as long as no other Support Gems are Supporting the Skill.
 War Banner War Banner 
 Uhtred's Omen Supports Skills which have levels, granting them many additional levels as long as exactly one other Support Gem is Supporting the Skill.
 War Banner War Banner 
 Uhtred's Augury Supports Skills which have levels, granting them many additional levels as long as exactly two other Support Gems are Supporting the Skill.
 War Banner War Banner 
 Daresso's Passion Supports Banner Skills, causing them to require significantly less Glory to use.
 War Banner War Banner 
 Glorious Carnage Tier: 1
 Supports Skills which can require Glory , causing them to generate Glory when you kill a target.
 War Banner 
 Mobility Tier: 3 (Item Level 33)
 Supports Skills that can be used while moving, allowing you to move faster while using them.
 War Banner 
 Precision I Tier: 1
 Supports Persistent Buff Skills, causing you to gain increased Accuracy while the Skill is active.
 War Banner 
 Precision II Tier: 4 (Item Level 45)
 Supports Persistent Buff Skills, causing you to gain increased Accuracy while the Skill is active.
 War Banner 
 Warm Blooded Tier: 3 (Item Level 33)
 Supports Persistent Buff Skills, causing Freeze applied to you to last for a shorter duration while the Supported Skill is active.
 War Banner 
 Delayed Gratification Tier: 2 (Item Level 16)
 Supports Skills with a Usage Condition . Supported Skills can be used an additional time after their Condition has been met, but meeting that Condition is harder.
 War Banner 
 Deliberation Tier: 3 (Item Level 33)
 Supports Skills that can be used while moving, causing you to move slower while using them, but granting more damage in exchange.
 War Banner 
 Magnified Area I Tier: 1
 Supports any Skill with an area of effect, making it larger.
 War Banner War Banner 
 Magnified Area II Tier: 3 (Item Level 33)
 Supports any Skill with an area of effect, making it larger.
 War Banner War Banner 
 Concentrated Area Tier: 1
 Supports any Skill with an area of effect, causing that area to be smaller but any area damage it deals to be higher.
 War Banner War Banner 
 Clarity I Tier: 1
 Supports Persistent Buff Skills, causing you to gain increased Mana Regeneration while the Skill is active.
 War Banner 
 Clarity II Tier: 4 (Item Level 45)
 Supports Persistent Buff Skills, causing you to gain increased Mana Regeneration while the Skill is active.
 War Banner 
 Expanse Tier: 1
 Supports any Skill that you use yourself, granting it significantly larger area of effect but causing it to gain a long Cooldown. Cannot Support Skills which already have a Cooldown.
 War Banner 
 Mysticism I Tier: 2 (Item Level 16)
 Supports Persistent Buff Skills, causing you to deal more Spell damage while on full Energy Shield while the Supported Skill is active.
 War Banner 
 Mysticism II Tier: 4 (Item Level 45)
 Supports Persistent Buff Skills, causing you to deal more Spell damage while on full Energy Shield while the Supported Skill is active.
 War Banner 
 Upwelling I Supports Persistent Buff Skills, causing your Minions to deal increased damage while you are not on full Mana while the Supported Skill is active.
 War Banner 
 Upwelling II Supports Persistent Buff Skills, causing your Minions to deal increased damage while you are not on full Mana while the Supported Skill is active.
 War Banner 
 Strong Hearted Tier: 3 (Item Level 33)
 Supports Persistent Buff Skills, causing Shock applied to you to last for a shorter duration while the Supported Skill is active.
 War Banner 
 Atziri's Communion Supports Persistent Skills, making them Reserve Life instead of Spirit . Cannot Support Skills which create Minions .
 War Banner 
 Atmospheric Mana Tier: 5 (Item Level 55)
 Supports Persistent Buff Skills, causing reaching Low Mana to cause insufficient Mana to not prevent your Spell casts or Triggers for a short duration.
 War Banner 
 Reprieve Tier: 3 (Item Level 33)
 Supports Skills you use yourself, causing nearby targets to be briefly Slowed on Skill use.
 War Banner 
 Puppet Master I Tier: 2 (Item Level 16)
 Supports Persistent Buff Skills, granting you a chance to gain a Puppet Master stack when one of your Minions is Revived while the Supported Skill is active.
 War Banner 
 Puppet Master II Tier: 4 (Item Level 45)
 Supports Persistent Buff Skills, granting you a chance to gain a Puppet Master stack when one of your Minions is Revived while the Supported Skill is active.
 War Banner 
 Her Declaration Supports Persistent Buff Skills, causing targets that enter your Presence to become Intimidated while the Skill is active.
 War Banner 
 Seraph's Heart Supports Persistent Buff Skills, providing a chance for targets to calculate their Hits as though your Resistances were 90% while the Skill is active.
 War Banner 
 Arbiter's Reach Supports Persistent Buff Skills, causing you periodically grant Guard to allies in your Presence while the Skill is active.
 War Banner 
 Healing Runes Supports Persistent Buff Skills, causing you to lose Runic Ward and heal nearby allies based on the Ward lost. Healing done is split between allies who are not on full Life.
 War Banner 
 War Banner 
 You have more Attack Damage, increased Attack Speed and increased Accuracy.
 attack_speed_+%
 accuracy_rating_+%
 base_resist_all_elements_%
 life_regeneration_rate_per_minute_%
 armour_%_applies_to_fire_cold_lightning_damage
 base_deflection_rating_%_of_evasion_rating
 attack_damage_+%_final_from_war_banner
 BuffGroupsID
 29
 IsBuffDefinition
 1
 BuffMergeModesID
 3
 Code attack damage +% final from war banner IsPublic 0 IsLocal 0 IsWeaponLocal 0 IsProxied 1 IsParty 0 IsVirtual 0 IsScalable 1 StatSemantics 1 
 Code accuracy rating +% IsPublic 1 IsLocal 0 IsWeaponLocal 0 IsProxied 1 IsParty 0 IsVirtual 0 IsScalable 1 StatSemantics 1 
 Code attack speed +% IsPublic 1 IsLocal 0 IsWeaponLocal 0 IsProxied 1 IsParty 0 IsVirtual 0 IsScalable 1 StatSemantics 1 
 Code base resist all elements % IsPublic 1 IsLocal 0 IsWeaponLocal 0 IsProxied 1 IsParty 0 IsVirtual 0 IsScalable 1 StatSemantics 1 
 Code life regeneration rate per minute % IsPublic 1 IsLocal 0 IsWeaponLocal 0 IsProxied 1 IsParty 0 IsVirtual 0 IsScalable 1 StatSemantics 1 
 Code base deflection rating % of evasion rating IsPublic 0 IsLocal 0 IsWeaponLocal 0 IsProxied 1 IsParty 0 IsVirtual 0 IsScalable 1 StatSemantics 1 
 Code armour % applies to fire cold lightning damage IsPublic 0 IsLocal 0 IsWeaponLocal 0 IsProxied 1 IsParty 0 IsVirtual 0 IsScalable 1 StatSemantics 1 
 War Banner 
 Physical damage you take is increased.
 physical_damage_taken_+%
 BuffGroupsID
 29
 IsBuffDefinition
 1
 BuffMergeModesID
 3
 Code physical damage taken +% IsPublic 1 IsLocal 0 IsWeaponLocal 0 IsProxied 1 IsParty 0 IsVirtual 0 IsScalable 1 StatSemantics 1 
 War Banner 
 You gain Damage as Physical Damage, Accuracy Rating, Skill Speed and Resistance to all Elements
 accuracy_rating_+%
 base_resist_all_elements_%
 non_skill_base_all_damage_%_to_gain_as_physical
 skill_speed_+%
 BuffGroupsID
 29
 IsBuffDefinition
 1
 BuffMergeModesID
 3
 Code non skill base all damage % to gain as physical IsPublic 0 IsLocal 0 IsWeaponLocal 0 IsProxied 1 IsParty 0 IsVirtual 0 IsScalable 1 StatSemantics 1 
 Code accuracy rating +% IsPublic 1 IsLocal 0 IsWeaponLocal 0 IsProxied 1 IsParty 0 IsVirtual 0 IsScalable 1 StatSemantics 1 
 Code skill speed +% IsPublic 0 IsLocal 0 IsWeaponLocal 0 IsProxied 1 IsParty 0 IsVirtual 0 IsScalable 1 StatSemantics 1 
 Code base resist all elements % IsPublic 1 IsLocal 0 IsWeaponLocal 0 IsProxied 1 IsParty 0 IsVirtual 0 IsScalable 1 StatSemantics 1 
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
