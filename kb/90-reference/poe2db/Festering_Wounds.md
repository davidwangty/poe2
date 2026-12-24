# 潰爛傷口 / Festering Wounds

> 來源 https://poe2db.tw/tw/Festering_Wounds · 擷取 2026-12-24T04:04:25.579Z

**說明:** 目標每有一個潰爛傷口，其身上的中毒就具有 2% 更多效果。潰爛傷口最多可疊加 20 次，預設持續 8 秒。

**Description:** Poison has 2% more Effect on targets per Festering Wound they have. Targets can have up to 20 Festering Wounds, each of which lasts for 8 seconds by default.

## 繁中內容

```text
潰爛傷口 
 液態情感 : 苦難 , 恐懼 , 恐懼 
 增加 20 % 中毒 持續時間
 目標身上每有一層 穿刺 ，即增加 1 %你施加的 中毒 幅度 
 Festering Wounds
 ID
 shadow_poison3
 Icon
 PassiveSkillsHash
 41601
 Tags
 isNotable: true isUsed: true 
 Version history /1 
 版本 Changes 
 1.0.0B * 由從已中毒目標身上抽取穿刺而施加的「潰爛傷口」減益，現在會持續 8 秒（原為4秒）。
 FesteringWounds Ref /1 
 潰爛傷口 
目標每有一個潰爛傷口，其身上的 中毒 就具有 2% 更多 效果 。潰爛傷口最多可疊加 20 次，預設持續 8 秒。
 穿刺 
穿刺是 擊中 時施加的 減益效果 ，會儲存穿刺擊中 30% 減免前 的 物理 擊中傷害 作為其 幅度 。
 攻擊 擊中 穿刺目標會抽取穿刺 減益效果 。抽取時，該穿刺儲存的傷害會作為無法被加成的 物理 傷害，添加到該次 擊中 在 減免前 的傷害中。從 中毒 目標身上抽取穿刺還會導致其體內奔流的 毒素 爆發，對目標及 1.5 公尺內的所有其他目標造成等同於 20% 儲存傷害且無法被加成的 物理 傷害，並對所有被 擊中 的目標施加 潰爛傷口 
預設情況下，一個目標身上最多可同時施加 20 層穿刺 減益效果 。每次抽取 擊中 只會抽取單一穿刺，並優先選擇較強者。
能夠施加穿刺的 擊中 無法抽取穿刺。
 潰爛傷口 
 此目標身上的 中毒 擁有更多 效果 。
 poison_effect_on_self_+%_final_from_festering_wounds
 Festering Wounds
 BuffGroupsID
 29
 MaxStacks
 20
 IsBuffDefinition
 1
 BuffMergeModesID
 1
 Code poison effect on self +% final from festering wounds IsPublic 0 IsLocal 0 IsWeaponLocal 0 IsProxied 1 IsParty 0 IsVirtual 0 IsScalable 1 StatSemantics 1 
 塗抹 /1 
 Type 物品 Result 
 Key704 濃縮液態苦難 
 濃縮液態恐懼 
 濃縮液態恐懼 潰爛傷口 
 液態情感 : 苦難 , 恐懼 , 恐懼 
 增加 20 % 中毒 持續時間
 目標身上每有一層 穿刺 ，即增加 1 %你施加的 中毒 幅度 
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
Festering Wounds 
 Liquid Emotions : Suffering , Fear , Fear 
 20 % increased Poison Duration
 1 % increased Magnitude of Poison you inflict per Impale on target
 ID
 shadow_poison3
 Icon
 PassiveSkillsHash
 41601
 Tags
 isNotable: true isUsed: true 
 Version history /2 
 Version Changes 
 1.0.0B * The Festering Wounds debuff inflicted by extracting Impale from Poisoned enemies now lasts 8 seconds (previously 4 seconds).
 1.0.0 - Extracting Impale from a Poisoned target now causes an explosion, dealing unscalable secondary Physical Damage equal to 20% of the Impale's stored damage to the target and all other targets within 1.5 metres and inflicting Festering Wounds on all targets hit. Festering Wounds increases the effect of Poison on the target by 2% for 4 seconds, and can stack up to 20 times.
 FesteringWounds Ref /1 
 Festering Wounds 
 Poison has 2% more Effect on targets per Festering Wound they have. Targets can have up to 20 Festering Wounds, each of which lasts for 8 seconds by default.
 Impale 
Impale is a Debuff inflicted by Hits , which stores 30% of the Pre-mitigation Physical Hit damage of the Impaling hit as its Magnitude .
 Attack Hits against Impaled targets will Extract the Impale Debuff . When this occurs, the Impale's stored damage is added to the Pre-mitigation damage of the Hit as unscalable Physical damage. Extracting Impale from a Poisoned target also causes the Poison coursing through them to erupt, dealing unscalable Physical damage equal to 20% of the stored damage to the target and all other targets within 1.5 metres and inflicting Festering Wounds on all targets Hit .
By default, a maximum of 20 Impale Debuffs can be inflicted on a target at once. Each Extracting Hit Extracts a single Impale, prioritising stronger ones.
 Hits that can inflict Impale cannot Extract Impale.
 Festering Wounds 
 More Effect of Poison on this target.
 poison_effect_on_self_+%_final_from_festering_wounds
 BuffGroupsID
 29
 MaxStacks
 20
 IsBuffDefinition
 1
 BuffMergeModesID
 1
 Code poison effect on self +% final from festering wounds IsPublic 0 IsLocal 0 IsWeaponLocal 0 IsProxied 1 IsParty 0 IsVirtual 0 IsScalable 1 StatSemantics 1 
 Anoint /1 
 Type Items Result 
 Key704 Concentrated Liquid Suffering 
 Concentrated Liquid Fear 
 Concentrated Liquid Fear Festering Wounds 
 Liquid Emotions : Suffering , Fear , Fear 
 20 % increased Poison Duration
 1 % increased Magnitude of Poison you inflict per Impale on target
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
