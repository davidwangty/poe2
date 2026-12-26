# 人形 / [DNT-UNUSED] Dog Trader

> 來源 https://poe2db.tw/tw/DNT-UNUSED_Dog_Trader · 擷取 2026-12-26T17:25:00.206Z

## 繁中內容

```text
 [DNT-UNUSED] Dog Trader 
 人形
 地區: 煉獄 , 瓦爾村莊 , 貨物 
 DogTrader_ " data-category="MonsterVarieties"> Spectre Area 煉獄 , 瓦爾村莊 , 貨物 Tags Arrow_onhit_audio , human , humanoid , immobile , not_int , not_str , red_blood 生命
 100%
 閃避
 +100%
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
 6 ~ 150
 攻擊時間
 5.595 Second
 Damage Spread
 ±20%
 經驗值
 100%
 Model Size
 100%
 Type
 DogTrader
 Metadata
 DogTrader_ 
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
 下列的數值並未包含地圖加成、怪物Buff加成、祭壇加成、輿圖天賦加成。
 等級
 65
 生命
 6,555 
 護甲值 
 2,023 
 閃避值 
 1,326 
 傷害
 212 
 法術傷害
 212 
 命中
 2,228 
 攻擊時間
 5.595 
 經驗值
 24,494 
 召喚物生命
 6,282 
 召喚物傷害
 829 
 召喚物護甲
 2,023 
 下列的數值為技能基礎數值，並未包含地圖加成、怪物Buff加成、祭壇加成、輿圖天賦加成、怪物本身傷害加成(例: 釋界 150% 加成)，怪物稀有度加成(例: 傳奇 +70% 更多 , 傳奇攻擊 33% 更少 )。
 MeleeAtAnimationSpeed
 攻擊, Hit, 範圍攻擊, 技能可幻影射手, 投射物, Strike, 近戰, 玩家投射物, AttackInPlace
 基礎攻擊
 Base Damage: 170 — 255 
 暴擊 率: 5% 
 攻擊時間: 5.595 秒 
 action attack or cast time uses animation length [1] 
 projectile uses contact position [1] 
 skill can fire wand projectiles [1] 
 use scaled contact offset [1] 
 Show AI Script Object Type
 version 2
extends "Metadata/Monsters/Monster"
Actor
{
 main_hand_unarmed_type = "Bow"
 slow_animations_go_to_idle = false
 basic_action = "ChangeToStance1"
 basic_action = "ChangeToStance2"
}
BaseEvents
{
 on_construction_complete = "globals.guardnpc = this;"
}
Positioned
{
 team = 1
 force_placement = true
}
Stats
{
 set_cannot_die = 1
 set_monster_no_additional_player_scaling = 1
 set_cannot_be_chained_from = 1
 untargetable_by_monster_ai = 1 
 projectile_uses_contact_position = 1
}
StateMachine {}
NPC {}
Transitionable
{
 num_states = 2
}
Animated
{
 animated_object = "Metadata/NPC/Four_Act1/DogTrader.ao"
}
 Show Path of Building Spectre.lua -- src\Data\Spectres.lua
minions["Metadata/Monsters/NPC/DogTrader_"] = {
 fireResist = 0,
 coldResist = 0,
 lightningResist = 0,
 chaosResist = 0,
 name = "[DNT-UNUSED] Dog Trader",
 life = 1,
 damage = 1,
 damageSpread = 0.2,
 attackTime = 5.595,
 attackRange = 150,
 accuracy = 1,
 weaponType1 = "Bow",
 skillList = {
 "MeleeAtAnimationSpeed",
 },
 modList = {
 },
}
-- src\Data\Skills\spectre.lua
skills["MeleeAtAnimationSpeed"] = {
 name = "Basic Attack",
 hidden = true,
 color = 4,
 baseEffectiveness = 0,
 incrementalEffectiveness = 0,
 skillTypes = {
 [SkillType.Attack] = true,
 [SkillType.Hit] = true,
 [SkillType.RangedAttack] = true,
 [SkillType.MirageArcherCanUse] = true,
 [SkillType.Projectile] = true,
 [SkillType.Strike] = true,
 [SkillType.Melee] = true,
 [SkillType.ProjectilesFromUser] = true,
 [SkillType.AttackInPlace] = true,
 },
 statDescriptionScope = "skill_stat_descriptions",
 castTime = 1,
 baseFlags = {
 attack = true,
 melee = true,
 projectile = true,
 },
 baseMods = {
 },
 qualityStats = {
 },
 stats = {
 "skill_can_fire_arrows",
 "skill_can_fire_wand_projectiles",
 "action_attack_or_cast_time_uses_animation_length",
 "projectile_uses_contact_position",
 "use_scaled_contact_offset",
 },
 levels = {
 [1] = {levelRequirement = 1, statInterpolation = {}, cost = { }, },
 },
}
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
 [DNT-UNUSED] Dog Trader 
 Humanoid
 Area: Inferno , Vaal Village , Freight 
 DogTrader_ " data-category="MonsterVarieties"> Spectre Area Inferno , Vaal Village , Freight Tags Arrow_onhit_audio , human , humanoid , immobile , not_int , not_str , red_blood Life
 100%
 Evasion
 +100%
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
 6 ~ 150
 Attack Time
 5.595 Second
 Damage Spread
 ±20%
 Experience
 100%
 Model Size
 100%
 Type
 DogTrader
 Metadata
 DogTrader_ 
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
 The following values do not include map affix bonuses, monster buff bonuses, altar bonuses, atlas skill bonuses.
 Level
 65
 Life
 6,555 
 Armour
 2,023 
 Evasion Rating
 1,326 
 Damage
 212 
 Spell Damage
 212 
 Accuracy
 2,228 
 Attack Time
 5.595 
 Experience
 24,494 
 Minion Life
 6,282 
 Minion Damage
 829 
 Minion Armour
 2,023 
 The following values are skill base values and do not include map affix bonuses, monster buff bonuses, altar bonuses, atlas skill bonuses, monster base damage(ex: The Maven 150% multiplier), monster rarity bonuses (ex: unique 70% more , unique attack 33% less ).
 MeleeAtAnimationSpeed
 Attack, Hit, RangedAttack, MirageArcherCanUse, Projectile, Strike, Melee, ProjectilesFromUser, AttackInPlace
 Basic Attack
 Base Damage: 170 — 255 
 Critical Hit Chance: 5% 
 Attack Time: 5.595 sec 
 action attack or cast time uses animation length [1] 
 projectile uses contact position [1] 
 skill can fire wand projectiles [1] 
 use scaled contact offset [1] 
 Show AI Script Object Type
 version 2
extends "Metadata/Monsters/Monster"
Actor
{
 main_hand_unarmed_type = "Bow"
 slow_animations_go_to_idle = false
 basic_action = "ChangeToStance1"
 basic_action = "ChangeToStance2"
}
BaseEvents
{
 on_construction_complete = "globals.guardnpc = this;"
}
Positioned
{
 team = 1
 force_placement = true
}
Stats
{
 set_cannot_die = 1
 set_monster_no_additional_player_scaling = 1
 set_cannot_be_chained_from = 1
 untargetable_by_monster_ai = 1 
 projectile_uses_contact_position = 1
}
StateMachine {}
NPC {}
Transitionable
{
 num_states = 2
}
Animated
{
 animated_object = "Metadata/NPC/Four_Act1/DogTrader.ao"
}
 Show Path of Building Spectre.lua -- src\Data\Spectres.lua
minions["Metadata/Monsters/NPC/DogTrader_"] = {
 fireResist = 0,
 coldResist = 0,
 lightningResist = 0,
 chaosResist = 0,
 name = "[DNT-UNUSED] Dog Trader",
 life = 1,
 damage = 1,
 damageSpread = 0.2,
 attackTime = 5.595,
 attackRange = 150,
 accuracy = 1,
 weaponType1 = "Bow",
 skillList = {
 "MeleeAtAnimationSpeed",
 },
 modList = {
 },
}
-- src\Data\Skills\spectre.lua
skills["MeleeAtAnimationSpeed"] = {
 name = "Basic Attack",
 hidden = true,
 color = 4,
 baseEffectiveness = 0,
 incrementalEffectiveness = 0,
 skillTypes = {
 [SkillType.Attack] = true,
 [SkillType.Hit] = true,
 [SkillType.RangedAttack] = true,
 [SkillType.MirageArcherCanUse] = true,
 [SkillType.Projectile] = true,
 [SkillType.Strike] = true,
 [SkillType.Melee] = true,
 [SkillType.ProjectilesFromUser] = true,
 [SkillType.AttackInPlace] = true,
 },
 statDescriptionScope = "skill_stat_descriptions",
 castTime = 1,
 baseFlags = {
 attack = true,
 melee = true,
 projectile = true,
 },
 baseMods = {
 },
 qualityStats = {
 },
 stats = {
 "skill_can_fire_arrows",
 "skill_can_fire_wand_projectiles",
 "action_attack_or_cast_time_uses_animation_length",
 "projectile_uses_contact_position",
 "use_scaled_contact_offset",
 },
 levels = {
 [1] = {levelRequirement = 1, statInterpolation = {}, cost = { }, },
 },
}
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
