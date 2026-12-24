# 疫源收割者 / Plague Harvester

> 來源 https://poe2db.tw/tw/Plague_Harvester · 擷取 2026-12-24T05:22:55.281Z

## 繁中內容

```text
疫源收割者 
 野獸
 地區: 莫頓挖石場 , 無畏隊的軌跡 , 無畏隊 , 高地神塔庇護所 
 以 125 % 物理 攻擊 傷害 偷取 生命
 Plague Harvester
 PlagueBringer " data-category="MonsterVarieties"> Spectre Area 莫頓挖石場 , 無畏隊的軌跡 , 無畏隊 , 高地神塔庇護所 Tags beast , fast_movement , insect , melee , physical_affinity , Slice1HMetal_onhit_audio , very_fast_movement Packs 無畏隊的軌跡 , 莫頓挖石場 : 疫源收割者 , 疫源蟲群 
 無畏隊 : 疫源收割者 
 高地神塔庇護所 : 疫源收割者 , 受汙染屍體 
 疫源收割者 
 生命
 200%
 抗性
 -15 % 
 0% 
 0% 
 0% 
 傷害
 200%
 命中
 100%
 暴擊 Chance
 5%
 暴擊傷害加成 
 +30%
 Attack Distance
 6 ~ 12
 攻擊時間
 1.755 Second
 Damage Spread
 ±20%
 經驗值
 200%
 Model Size
 100%
 Type
 PlagueBringer
 Metadata
 PlagueBringer 
 保留
 84
 抗性
 -30 % 
 0% 
 0% 
 0% 
 保留
 42.3%
 抗性
 -30 % 
 0% 
 0% 
 0% 
 下列的數值並未包含地圖加成、怪物Buff加成、祭壇加成、輿圖天賦加成。
 等級
 65
 生命
 13,110 
 護甲值 
 2,023 
 閃避值 
 663 
 傷害
 425 
 法術傷害
 425 
 命中
 2,228 
 攻擊時間
 1.755 
 經驗值
 48,988 
 召喚物生命
 12,564 
 召喚物傷害
 1,658 
 召喚物護甲
 2,023 
 下列的數值為技能基礎數值，並未包含地圖加成、怪物Buff加成、祭壇加成、輿圖天賦加成、怪物本身傷害加成(例: 釋界 150% 加成)，怪物稀有度加成(例: 傳奇 +70% 更多 , 傳奇攻擊 33% 更少 )。
 MASExtraAttackDistance6
 攻擊, Hit, 範圍攻擊, 技能可幻影射手, 投射物, Strike, 近戰, 玩家投射物, AttackInPlace
 基礎攻擊
 Base Damage: 340 — 510 
 暴擊 率: 5% 
 攻擊時間: 1.755 秒 
 action attack or cast time uses animation length [1] 
 attack maximum action distance + [6] 
 projectile uses contact position [1] 
 skill can fire wand projectiles [1] 
 use scaled contact offset [1] 
 MeleeAtAnimationSpeedComboTEMP2
 攻擊, Hit, 範圍攻擊, 技能可幻影射手, 投射物, Strike, 近戰, 玩家投射物, AttackInPlace
 基礎攻擊
 Base Damage: 340 — 510 
 暴擊 率: 5% 
 攻擊時間: 1.755 秒 
 action attack or cast time uses animation length [1] 
 monster penalty against minions damage +% final vs player minions [100] 
 projectile uses contact position [1] 
 skill can fire wand projectiles [1] 
 use scaled contact offset [1] 
 DTTPlagueBringerDash
 法術, 位移, AttackInPlace
 施放時間: 1 秒 
 冷卻時間: 12 秒 
 action attack or cast time uses animation length [1] 
 leap slam minimum distance [50] 
 walk emerge extra distance [5] 
 Show AI Script Object Type
 version 2
extends "Metadata/Monsters/Monster"
Transitionable
{
}
Stats
{
 set_base_heavy_stun_duration_ms = 2400
}
Actor
{
 basic_action = "ChangeToStance1"
}
StateMachine
{
 define_shared_state = "in_sky;"
}
Positioned
{
 collision_hull_type = "projectile" 
} 
 Show Path of Building Spectre.lua -- src\Data\Spectres.lua
minions["Metadata/Monsters/PlagueBringer/PlagueBringer"] = {
 fireResist = 0,
 coldResist = 0,
 lightningResist = 0,
 chaosResist = 0,
 name = "Plague Harvester",
 life = 2,
 damage = 2,
 damageSpread = 0.2,
 attackTime = 1.755,
 attackRange = 12,
 accuracy = 1,
 skillList = {
 "MeleeAtAnimationSpeedComboTEMP2",
 "MASExtraAttackDistance6",
 "DTTPlagueBringerDash",
 },
 modList = {
 },
}
-- src\Data\Skills\spectre.lua
skills["MeleeAtAnimationSpeedComboTEMP2"] = {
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
 "monster_penalty_against_minions_damage_+%_final_vs_player_minions",
 "skill_can_fire_arrows",
 "skill_can_fire_wand_projectiles",
 "action_attack_or_cast_time_uses_animation_length",
 "projectile_uses_contact_position",
 "use_scaled_contact_offset",
 },
 levels = {
 [1] = {100, levelRequirement = 1, statInterpolation = {}, cost = { }, },
 },
}
-- src\Data\Skills\spectre.lua
skills["MASExtraAttackDistance6"] = {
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
 "attack_maximum_action_distance_+",
 "skill_can_fire_arrows",
 "skill_can_fire_wand_projectiles",
 "action_attack_or_cast_time_uses_animation_length",
 "projectile_uses_contact_position",
 "use_scaled_contact_offset",
 },
 levels = {
 [1] = {6, levelRequirement = 1, statInterpolation = {}, cost = { }, },
 },
}
-- src\Data\Skills\spectre.lua
skills["DTTPlagueBringerDash"] = {
 name = "DTTPlagueBringerDash",
 hidden = true,
 color = 4,
 baseEffectiveness = 0,
 incrementalEffectiveness = 0,
 skillTypes = {
 [SkillType.Spell] = true,
 [SkillType.Movement] = true,
 [SkillType.AttackInPlace] = true,
 },
 statDescriptionScope = "skill_stat_descriptions",
 castTime = 1,
 baseFlags = {
 spell = true,
 },
 baseMods = {
 },
 qualityStats = {
 },
 stats = {
 "walk_emerge_extra_distance",
 "leap_slam_minimum_distance",
 "action_attack_or_cast_time_uses_animation_length",
 },
 levels = {
 [1] = {5, 50, levelRequirement = 1, statInterpolation = {}, cost = { }, },
 },
}
 以 125 % 物理 攻擊 傷害 偷取 生命 
 Family LifeLeech Domains 怪物 (3) GenerationType 傳奇 (3) Stats base life leech from physical attack damage permyriad 12500 — 12500 Global 
 Craft Tags resource 生命 物理 攻擊 
 Stats.item_drop_slots
 1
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
 3
 Stats.max_frenzy_charges
 3
 Stats.max_power_charges
 3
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
 2400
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
 ObjectMagicProperties.stat_description_list
 Metadata/StatDescriptions/monster_stat_descriptions.csd
 Positioned.blocking
 true
 Positioned.team
 0
 Positioned.serialise_collidable
 true
 Positioned.collision_hull_type
 projectile
 BaseEvents.server_only
 true
 Actor.basic_action
 Move, MoveForced, MoveToFormation, Flee, StrafeLeft, StrafeRight, StrafeRandom, Advance, DoNothing, MonsterPickup, MinionInteraction, ChangeToStance1
 Actor.slow_animations_go_to_idle
 false
 StateMachine.define_shared_state
 in_sky;
 疫源收割者 
 野獸
 以 125 % 物理 攻擊 傷害 偷取 生命
 Plague Harvester
 PlagueBringerStrongbox " data-category="MonsterVarieties"> Spectre Tags beast , fast_movement , insect , melee , physical_affinity , Slice1HMetal_onhit_audio , very_fast_movement Packs 疫源收割者 , 疫源蟲群 
 生命
 200%
 抗性
 -15 % 
 0% 
 0% 
 0% 
 傷害
 200%
 命中
 100%
 暴擊 Chance
 5%
 暴擊傷害加成 
 +30%
 Attack Distance
 6 ~ 12
 攻擊時間
 1.755 Second
 Damage Spread
 ±20%
 經驗值
 200%
 Model Size
 100%
 Type
 PlagueBringer
 Metadata
 PlagueBringerStrongbox 
 保留
 84
 抗性
 -30 % 
 0% 
 0% 
 0% 
 保留
 42.3%
 抗性
 -30 % 
 0% 
 0% 
 0% 
 下列的數值並未包含地圖加成、怪物Buff加成、祭壇加成、輿圖天賦加成。
 等級
 68
 生命
 16,514 
 護甲值 
 2,413 
 閃避值 
 708 
 傷害
 466 
 法術傷害
 466 
 命中
 2,502 
 攻擊時間
 1.755 
 經驗值
 57,268 
 召喚物生命
 13,860 
 召喚物傷害
 1,938 
 召喚物護甲
 2,413 
 下列的數值為技能基礎數值，並未包含地圖加成、怪物Buff加成、祭壇加成、輿圖天賦加成、怪物本身傷害加成(例: 釋界 150% 加成)，怪物稀有度加成(例: 傳奇 +70% 更多 , 傳奇攻擊 33% 更少 )。
 MASExtraAttackDistance6
 攻擊, Hit, 範圍攻擊, 技能可幻影射手, 投射物, Strike, 近戰, 玩家投射物, AttackInPlace
 基礎攻擊
 Base Damage: 373 — 559 
 暴擊 率: 5% 
 攻擊時間: 1.755 秒 
 action attack or cast time uses animation length [1] 
 attack maximum action distance + [6] 
 projectile uses contact position [1] 
 skill can fire wand projectiles [1] 
 use scaled contact offset [1] 
 MeleeAtAnimationSpeedComboTEMP2
 攻擊, Hit, 範圍攻擊, 技能可幻影射手, 投射物, Strike, 近戰, 玩家投射物, AttackInPlace
 基礎攻擊
 Base Damage: 373 — 559 
 暴擊 率: 5% 
 攻擊時間: 1.755 秒 
 action attack or cast time uses animation length [1] 
 monster penalty against minions damage +% final vs player minions [100] 
 projectile uses contact position [1] 
 skill can fire wand projectiles [1] 
 use scaled contact offset [1] 
 DTTPlagueBringerDash
 法術, 位移, AttackInPlace
 施放時間: 1 秒 
 冷卻時間: 12 秒 
 action attack or cast time uses animation length [1] 
 leap slam minimum distance [50] 
 walk emerge extra distance [5] 
 Show AI Script Object Type
 version 2
extends "Metadata/Monsters/Monster"
Transitionable
{
}
Stats
{
 set_base_heavy_stun_duration_ms = 2400
}
Actor
{
 basic_action = "ChangeToStance1"
}
StateMachine
{
 define_shared_state = "in_sky;"
}
Positioned
{
 collision_hull_type = "projectile" 
} 
 Show Path of Building Spectre.lua -- src\Data\Spectres.lua
minions["Metadata/Monsters/PlagueBringer/PlagueBringerStrongbox"] = {
 fireResist = 0,
 coldResist = 0,
 lightningResist = 0,
 chaosResist = 0,
 name = "Plague Harvester",
 life = 2,
 damage = 2,
 damageSpread = 0.2,
 attackTime = 1.755,
 attackRange = 12,
 accuracy = 1,
 skillList = {
 "MeleeAtAnimationSpeedComboTEMP2",
 "MASExtraAttackDistance6",
 "DTTPlagueBringerDash",
 },
 modList = {
 },
}
-- src\Data\Skills\spectre.lua
skills["MeleeAtAnimationSpeedComboTEMP2"] = {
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
 "monster_penalty_against_minions_damage_+%_final_vs_player_minions",
 "skill_can_fire_arrows",
 "skill_can_fire_wand_projectiles",
 "action_attack_or_cast_time_uses_animation_length",
 "projectile_uses_contact_position",
 "use_scaled_contact_offset",
 },
 levels = {
 [1] = {100, levelRequirement = 1, statInterpolation = {}, cost = { }, },
 },
}
-- src\Data\Skills\spectre.lua
skills["MASExtraAttackDistance6"] = {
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
 "attack_maximum_action_distance_+",
 "skill_can_fire_arrows",
 "skill_can_fire_wand_projectiles",
 "action_attack_or_cast_time_uses_animation_length",
 "projectile_uses_contact_position",
 "use_scaled_contact_offset",
 },
 levels = {
 [1] = {6, levelRequirement = 1, statInterpolation = {}, cost = { }, },
 },
}
-- src\Data\Skills\spectre.lua
skills["DTTPlagueBringerDash"] = {
 name = "DTTPlagueBringerDash",
 hidden = true,
 color = 4,
 baseEffectiveness = 0,
 incrementalEffectiveness = 0,
 skillTypes = {
 [SkillType.Spell] = true,
 [SkillType.Movement] = true,
 [SkillType.AttackInPlace] = true,
 },
 statDescriptionScope = "skill_stat_descriptions",
 castTime = 1,
 baseFlags = {
 spell = true,
 },
 baseMods = {
 },
 qualityStats = {
 },
 stats = {
 "walk_emerge_extra_distance",
 "leap_slam_minimum_distance",
 "action_attack_or_cast_time_uses_animation_length",
 },
 levels = {
 [1] = {5, 50, levelRequirement = 1, statInterpolation = {}, cost = { }, },
 },
}
 以 125 % 物理 攻擊 傷害 偷取 生命 
 Family LifeLeech Domains 怪物 (3) GenerationType 傳奇 (3) Stats base life leech from physical attack damage permyriad 12500 — 12500 Global 
 Craft Tags resource 生命 物理 攻擊 
 疫源收割者 
 野獸
 地區: 莫頓挖石場 , 無畏隊的軌跡 , 無畏隊 , 高地神塔庇護所 
 以 125 % 物理 攻擊 傷害 偷取 生命
 Plague Harvester
 PlagueBringerEmerge " data-category="MonsterVarieties"> Spectre Spectre Override Metadata/Monsters/PlagueBringer/PlagueBringer Area 莫頓挖石場 , 無畏隊的軌跡 , 無畏隊 , 高地神塔庇護所 Tags beast , cannot_be_monolith , fast_movement , insect , melee , physical_affinity , Slice1HMetal_onhit_audio , very_fast_movement Packs 無畏隊 : 疫源收割者 
 生命
 200%
 抗性
 -15 % 
 0% 
 0% 
 0% 
 傷害
 200%
 命中
 100%
 暴擊 Chance
 5%
 暴擊傷害加成 
 +30%
 Attack Distance
 6 ~ 12
 攻擊時間
 1.755 Second
 Damage Spread
 ±20%
 經驗值
 200%
 Model Size
 100%
 Type
 PlagueBringer
 Metadata
 PlagueBringerEmerge 
 保留
 84
 抗性
 -30 % 
 0% 
 0% 
 0% 
 保留
 42.3%
 抗性
 -30 % 
 0% 
 0% 
 0% 
 下列的數值並未包含地圖加成、怪物Buff加成、祭壇加成、輿圖天賦加成。
 等級
 65
 生命
 13,110 
 護甲值 
 2,023 
 閃避值 
 663 
 傷害
 425 
 法術傷害
 425 
 命中
 2,228 
 攻擊時間
 1.755 
 經驗值
 48,988 
 召喚物生命
 12,564 
 召喚物傷害
 1,658 
 召喚物護甲
 2,023 
 下列的數值為技能基礎數值，並未包含地圖加成、怪物Buff加成、祭壇加成、輿圖天賦加成、怪物本身傷害加成(例: 釋界 150% 加成)，怪物稀有度加成(例: 傳奇 +70% 更多 , 傳奇攻擊 33% 更少 )。
 MASExtraAttackDistance6
 攻擊, Hit, 範圍攻擊, 技能可幻影射手, 投射物, Strike, 近戰, 玩家投射物, AttackInPlace
 基礎攻擊
 Base Damage: 340 — 510 
 暴擊 率: 5% 
 攻擊時間: 1.755 秒 
 action attack or cast time uses animation length [1] 
 attack maximum action distance + [6] 
 projectile uses contact position [1] 
 skill can fire wand projectiles [1] 
 use scaled contact offset [1] 
 MeleeAtAnimationSpeedComboTEMP2
 攻擊, Hit, 範圍攻擊, 技能可幻影射手, 投射物, Strike, 近戰, 玩家投射物, AttackInPlace
 基礎攻擊
 Base Damage: 340 — 510 
 暴擊 率: 5% 
 攻擊時間: 1.755 秒 
 action attack or cast time uses animation length [1] 
 monster penalty against minions damage +% final vs player minions [100] 
 projectile uses contact position [1] 
 skill can fire wand projectiles [1] 
 use scaled contact offset [1] 
 DTTPlagueBringerDash
 法術, 位移, AttackInPlace
 施放時間: 1 秒 
 冷卻時間: 12 秒 
 action attack or cast time uses animation length [1] 
 leap slam minimum distance [50] 
 walk emerge extra distance [5] 
 Show AI Script Object Type
 version 2
extends "Metadata/Monsters/Monster"
Transitionable
{
}
Stats
{
 set_base_heavy_stun_duration_ms = 2400
}
Actor
{
 basic_action = "ChangeToStance1"
}
StateMachine
{
 define_shared_state = "in_sky;"
}
Positioned
{
 collision_hull_type = "projectile" 
} 
 Show Path of Building Spectre.lua -- src\Data\Spectres.lua
minions["Metadata/Monsters/PlagueBringer/PlagueBringerEmerge"] = {
 fireResist = 0,
 coldResist = 0,
 lightningResist = 0,
 chaosResist = 0,
 name = "Plague Harvester",
 life = 2,
 damage = 2,
 damageSpread = 0.2,
 attackTime = 1.755,
 attackRange = 12,
 accuracy = 1,
 skillList = {
 "MeleeAtAnimationSpeedComboTEMP2",
 "MASExtraAttackDistance6",
 "DTTPlagueBringerDash",
 },
 modList = {
 },
}
-- src\Data\Skills\spectre.lua
skills["MeleeAtAnimationSpeedComboTEMP2"] = {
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
 "monster_penalty_against_minions_damage_+%_final_vs_player_minions",
 "skill_can_fire_arrows",
 "skill_can_fire_wand_projectiles",
 "action_attack_or_cast_time_uses_animation_length",
 "projectile_uses_contact_position",
 "use_scaled_contact_offset",
 },
 levels = {
 [1] = {100, levelRequirement = 1, statInterpolation = {}, cost = { }, },
 },
}
-- src\Data\Skills\spectre.lua
skills["MASExtraAttackDistance6"] = {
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
 "attack_maximum_action_distance_+",
 "skill_can_fire_arrows",
 "skill_can_fire_wand_projectiles",
 "action_attack_or_cast_time_uses_animation_length",
 "projectile_uses_contact_position",
 "use_scaled_contact_offset",
 },
 levels = {
 [1] = {6, levelRequirement = 1, statInterpolation = {}, cost = { }, },
 },
}
-- src\Data\Skills\spectre.lua
skills["DTTPlagueBringerDash"] = {
 name = "DTTPlagueBringerDash",
 hidden = true,
 color = 4,
 baseEffectiveness = 0,
 incrementalEffectiveness = 0,
 skillTypes = {
 [SkillType.Spell] = true,
 [SkillType.Movement] = true,
 [SkillType.AttackInPlace] = true,
 },
 statDescriptionScope = "skill_stat_descriptions",
 castTime = 1,
 baseFlags = {
 spell = true,
 },
 baseMods = {
 },
 qualityStats = {
 },
 stats = {
 "walk_emerge_extra_distance",
 "leap_slam_minimum_distance",
 "action_attack_or_cast_time_uses_animation_length",
 },
 levels = {
 [1] = {5, 50, levelRequirement = 1, statInterpolation = {}, cost = { }, },
 },
}
 以 125 % 物理 攻擊 傷害 偷取 生命 
 Family LifeLeech Domains 怪物 (3) GenerationType 傳奇 (3) Stats base life leech from physical attack damage permyriad 12500 — 12500 Global 
 Craft Tags resource 生命 物理 攻擊 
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
Plague Harvester 
 Beast
 Area: Mawdun Quarry , The Dreadnought's Wake , Dreadnought , The Ziggurat Refuge 
 Leech 125 % of Physical Attack Damage as Life
 PlagueBringer " data-category="MonsterVarieties"> Spectre Area Mawdun Quarry , The Dreadnought's Wake , Dreadnought , The Ziggurat Refuge Tags beast , fast_movement , insect , melee , physical_affinity , Slice1HMetal_onhit_audio , very_fast_movement Packs The Dreadnought's Wake , Mawdun Quarry : Plague Harvester , Plague Swarm 
 Dreadnought : Plague Harvester , Plague Harvester 
 The Ziggurat Refuge : Plague Harvester , Corrupted Corpse , Corrupted Corpse , Corrupted Corpse , Corrupted Corpse 
 Plague Harvester 
 Life
 200%
 Resistance
 -15 % 
 0% 
 0% 
 0% 
 Damage
 200%
 Accuracy
 100%
 Critical Hits Chance
 5%
 Critical Damage Bonus 
 +30%
 Attack Distance
 6 ~ 12
 Attack Time
 1.755 Second
 Damage Spread
 ±20%
 Experience
 200%
 Model Size
 100%
 Type
 PlagueBringer
 Metadata
 PlagueBringer 
 Reservation
 84
 Resistance
 -30 % 
 0% 
 0% 
 0% 
 Reservation
 42.3%
 Resistance
 -30 % 
 0% 
 0% 
 0% 
 The following values do not include map affix bonuses, monster buff bonuses, altar bonuses, atlas skill bonuses.
 Level
 65
 Life
 13,110 
 Armour
 2,023 
 Evasion Rating
 663 
 Damage
 425 
 Spell Damage
 425 
 Accuracy
 2,228 
 Attack Time
 1.755 
 Experience
 48,988 
 Minion Life
 12,564 
 Minion Damage
 1,658 
 Minion Armour
 2,023 
 The following values are skill base values and do not include map affix bonuses, monster buff bonuses, altar bonuses, atlas skill bonuses, monster base damage(ex: The Maven 150% multiplier), monster rarity bonuses (ex: unique 70% more , unique attack 33% less ).
 MASExtraAttackDistance6
 Attack, Hit, RangedAttack, MirageArcherCanUse, Projectile, Strike, Melee, ProjectilesFromUser, AttackInPlace
 Basic Attack
 Base Damage: 340 — 510 
 Critical Hit Chance: 5% 
 Attack Time: 1.755 sec 
 action attack or cast time uses animation length [1] 
 attack maximum action distance + [6] 
 projectile uses contact position [1] 
 skill can fire wand projectiles [1] 
 use scaled contact offset [1] 
 MeleeAtAnimationSpeedComboTEMP2
 Attack, Hit, RangedAttack, MirageArcherCanUse, Projectile, Strike, Melee, ProjectilesFromUser, AttackInPlace
 Basic Attack
 Base Damage: 340 — 510 
 Critical Hit Chance: 5% 
 Attack Time: 1.755 sec 
 action attack or cast time uses animation length [1] 
 monster penalty against minions damage +% final vs player minions [100] 
 projectile uses contact position [1] 
 skill can fire wand projectiles [1] 
 use scaled contact offset [1] 
 DTTPlagueBringerDash
 Spell, Movement, AttackInPlace
 Cast Time: 1 sec 
 Cooldown Time: 12 sec 
 action attack or cast time uses animation length [1] 
 leap slam minimum distance [50] 
 walk emerge extra distance [5] 
 Show AI Script Object Type
 version 2
extends "Metadata/Monsters/Monster"
Transitionable
{
}
Stats
{
 set_base_heavy_stun_duration_ms = 2400
}
Actor
{
 basic_action = "ChangeToStance1"
}
StateMachine
{
 define_shared_state = "in_sky;"
}
Positioned
{
 collision_hull_type = "projectile" 
} 
 Show Path of Building Spectre.lua -- src\Data\Spectres.lua
minions["Metadata/Monsters/PlagueBringer/PlagueBringer"] = {
 fireResist = 0,
 coldResist = 0,
 lightningResist = 0,
 chaosResist = 0,
 name = "Plague Harvester",
 life = 2,
 damage = 2,
 damageSpread = 0.2,
 attackTime = 1.755,
 attackRange = 12,
 accuracy = 1,
 skillList = {
 "MeleeAtAnimationSpeedComboTEMP2",
 "MASExtraAttackDistance6",
 "DTTPlagueBringerDash",
 },
 modList = {
 },
}
-- src\Data\Skills\spectre.lua
skills["MeleeAtAnimationSpeedComboTEMP2"] = {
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
 "monster_penalty_against_minions_damage_+%_final_vs_player_minions",
 "skill_can_fire_arrows",
 "skill_can_fire_wand_projectiles",
 "action_attack_or_cast_time_uses_animation_length",
 "projectile_uses_contact_position",
 "use_scaled_contact_offset",
 },
 levels = {
 [1] = {100, levelRequirement = 1, statInterpolation = {}, cost = { }, },
 },
}
-- src\Data\Skills\spectre.lua
skills["MASExtraAttackDistance6"] = {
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
 "attack_maximum_action_distance_+",
 "skill_can_fire_arrows",
 "skill_can_fire_wand_projectiles",
 "action_attack_or_cast_time_uses_animation_length",
 "projectile_uses_contact_position",
 "use_scaled_contact_offset",
 },
 levels = {
 [1] = {6, levelRequirement = 1, statInterpolation = {}, cost = { }, },
 },
}
-- src\Data\Skills\spectre.lua
skills["DTTPlagueBringerDash"] = {
 name = "DTTPlagueBringerDash",
 hidden = true,
 color = 4,
 baseEffectiveness = 0,
 incrementalEffectiveness = 0,
 skillTypes = {
 [SkillType.Spell] = true,
 [SkillType.Movement] = true,
 [SkillType.AttackInPlace] = true,
 },
 statDescriptionScope = "skill_stat_descriptions",
 castTime = 1,
 baseFlags = {
 spell = true,
 },
 baseMods = {
 },
 qualityStats = {
 },
 stats = {
 "walk_emerge_extra_distance",
 "leap_slam_minimum_distance",
 "action_attack_or_cast_time_uses_animation_length",
 },
 levels = {
 [1] = {5, 50, levelRequirement = 1, statInterpolation = {}, cost = { }, },
 },
}
 Leech 125 % of Physical Attack Damage as Life 
 Family LifeLeech Domains Monster (3) GenerationType Unique (3) Stats base life leech from physical attack damage permyriad 12500 — 12500 Global 
 Craft Tags resource Life Physical Attack 
 Stats.item_drop_slots
 1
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
 3
 Stats.max_frenzy_charges
 3
 Stats.max_power_charges
 3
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
 2400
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
 ObjectMagicProperties.stat_description_list
 Metadata/StatDescriptions/monster_stat_descriptions.csd
 Positioned.blocking
 true
 Positioned.team
 0
 Positioned.serialise_collidable
 true
 Positioned.collision_hull_type
 projectile
 BaseEvents.server_only
 true
 Actor.basic_action
 Move, MoveForced, MoveToFormation, Flee, StrafeLeft, StrafeRight, StrafeRandom, Advance, DoNothing, MonsterPickup, MinionInteraction, ChangeToStance1
 Actor.slow_animations_go_to_idle
 false
 StateMachine.define_shared_state
 in_sky;
 Plague Harvester 
 Beast
 Leech 125 % of Physical Attack Damage as Life
 PlagueBringerStrongbox " data-category="MonsterVarieties"> Spectre Tags beast , fast_movement , insect , melee , physical_affinity , Slice1HMetal_onhit_audio , very_fast_movement Packs Plague Harvester , Plague Swarm 
 Life
 200%
 Resistance
 -15 % 
 0% 
 0% 
 0% 
 Damage
 200%
 Accuracy
 100%
 Critical Hits Chance
 5%
 Critical Damage Bonus 
 +30%
 Attack Distance
 6 ~ 12
 Attack Time
 1.755 Second
 Damage Spread
 ±20%
 Experience
 200%
 Model Size
 100%
 Type
 PlagueBringer
 Metadata
 PlagueBringerStrongbox 
 Reservation
 84
 Resistance
 -30 % 
 0% 
 0% 
 0% 
 Reservation
 42.3%
 Resistance
 -30 % 
 0% 
 0% 
 0% 
 The following values do not include map affix bonuses, monster buff bonuses, altar bonuses, atlas skill bonuses.
 Level
 68
 Life
 16,514 
 Armour
 2,413 
 Evasion Rating
 708 
 Damage
 466 
 Spell Damage
 466 
 Accuracy
 2,502 
 Attack Time
 1.755 
 Experience
 57,268 
 Minion Life
 13,860 
 Minion Damage
 1,938 
 Minion Armour
 2,413 
 The following values are skill base values and do not include map affix bonuses, monster buff bonuses, altar bonuses, atlas skill bonuses, monster base damage(ex: The Maven 150% multiplier), monster rarity bonuses (ex: unique 70% more , unique attack 33% less ).
 MASExtraAttackDistance6
 Attack, Hit, RangedAttack, MirageArcherCanUse, Projectile, Strike, Melee, ProjectilesFromUser, AttackInPlace
 Basic Attack
 Base Damage: 373 — 559 
 Critical Hit Chance: 5% 
 Attack Time: 1.755 sec 
 action attack or cast time uses animation length [1] 
 attack maximum action distance + [6] 
 projectile uses contact position [1] 
 skill can fire wand projectiles [1] 
 use scaled contact offset [1] 
 MeleeAtAnimationSpeedComboTEMP2
 Attack, Hit, RangedAttack, MirageArcherCanUse, Projectile, Strike, Melee, ProjectilesFromUser, AttackInPlace
 Basic Attack
 Base Damage: 373 — 559 
 Critical Hit Chance: 5% 
 Attack Time: 1.755 sec 
 action attack or cast time uses animation length [1] 
 monster penalty against minions damage +% final vs player minions [100] 
 projectile uses contact position [1] 
 skill can fire wand projectiles [1] 
 use scaled contact offset [1] 
 DTTPlagueBringerDash
 Spell, Movement, AttackInPlace
 Cast Time: 1 sec 
 Cooldown Time: 12 sec 
 action attack or cast time uses animation length [1] 
 leap slam minimum distance [50] 
 walk emerge extra distance [5] 
 Show AI Script Object Type
 version 2
extends "Metadata/Monsters/Monster"
Transitionable
{
}
Stats
{
 set_base_heavy_stun_duration_ms = 2400
}
Actor
{
 basic_action = "ChangeToStance1"
}
StateMachine
{
 define_shared_state = "in_sky;"
}
Positioned
{
 collision_hull_type = "projectile" 
} 
 Show Path of Building Spectre.lua -- src\Data\Spectres.lua
minions["Metadata/Monsters/PlagueBringer/PlagueBringerStrongbox"] = {
 fireResist = 0,
 coldResist = 0,
 lightningResist = 0,
 chaosResist = 0,
 name = "Plague Harvester",
 life = 2,
 damage = 2,
 damageSpread = 0.2,
 attackTime = 1.755,
 attackRange = 12,
 accuracy = 1,
 skillList = {
 "MeleeAtAnimationSpeedComboTEMP2",
 "MASExtraAttackDistance6",
 "DTTPlagueBringerDash",
 },
 modList = {
 },
}
-- src\Data\Skills\spectre.lua
skills["MeleeAtAnimationSpeedComboTEMP2"] = {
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
 "monster_penalty_against_minions_damage_+%_final_vs_player_minions",
 "skill_can_fire_arrows",
 "skill_can_fire_wand_projectiles",
 "action_attack_or_cast_time_uses_animation_length",
 "projectile_uses_contact_position",
 "use_scaled_contact_offset",
 },
 levels = {
 [1] = {100, levelRequirement = 1, statInterpolation = {}, cost = { }, },
 },
}
-- src\Data\Skills\spectre.lua
skills["MASExtraAttackDistance6"] = {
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
 "attack_maximum_action_distance_+",
 "skill_can_fire_arrows",
 "skill_can_fire_wand_projectiles",
 "action_attack_or_cast_time_uses_animation_length",
 "projectile_uses_contact_position",
 "use_scaled_contact_offset",
 },
 levels = {
 [1] = {6, levelRequirement = 1, statInterpolation = {}, cost = { }, },
 },
}
-- src\Data\Skills\spectre.lua
skills["DTTPlagueBringerDash"] = {
 name = "DTTPlagueBringerDash",
 hidden = true,
 color = 4,
 baseEffectiveness = 0,
 incrementalEffectiveness = 0,
 skillTypes = {
 [SkillType.Spell] = true,
 [SkillType.Movement] = true,
 [SkillType.AttackInPlace] = true,
 },
 statDescriptionScope = "skill_stat_descriptions",
 castTime = 1,
 baseFlags = {
 spell = true,
 },
 baseMods = {
 },
 qualityStats = {
 },
 stats = {
 "walk_emerge_extra_distance",
 "leap_slam_minimum_distance",
 "action_attack_or_cast_time_uses_animation_length",
 },
 levels = {
 [1] = {5, 50, levelRequirement = 1, statInterpolation = {}, cost = { }, },
 },
}
 Leech 125 % of Physical Attack Damage as Life 
 Family LifeLeech Domains Monster (3) GenerationType Unique (3) Stats base life leech from physical attack damage permyriad 12500 — 12500 Global 
 Craft Tags resource Life Physical Attack 
 Plague Harvester 
 Beast
 Area: Mawdun Quarry , The Dreadnought's Wake , Dreadnought , The Ziggurat Refuge 
 Leech 125 % of Physical Attack Damage as Life
 PlagueBringerEmerge " data-category="MonsterVarieties"> Spectre Spectre Override Metadata/Monsters/PlagueBringer/PlagueBringer Area Mawdun Quarry , The Dreadnought's Wake , Dreadnought , The Ziggurat Refuge Tags beast , cannot_be_monolith , fast_movement , insect , melee , physical_affinity , Slice1HMetal_onhit_audio , very_fast_movement Packs Dreadnought : Plague Harvester 
 Life
 200%
 Resistance
 -15 % 
 0% 
 0% 
 0% 
 Damage
 200%
 Accuracy
 100%
 Critical Hits Chance
 5%
 Critical Damage Bonus 
 +30%
 Attack Distance
 6 ~ 12
 Attack Time
 1.755 Second
 Damage Spread
 ±20%
 Experience
 200%
 Model Size
 100%
 Type
 PlagueBringer
 Metadata
 PlagueBringerEmerge 
 Reservation
 84
 Resistance
 -30 % 
 0% 
 0% 
 0% 
 Reservation
 42.3%
 Resistance
 -30 % 
 0% 
 0% 
 0% 
 The following values do not include map affix bonuses, monster buff bonuses, altar bonuses, atlas skill bonuses.
 Level
 65
 Life
 13,110 
 Armour
 2,023 
 Evasion Rating
 663 
 Damage
 425 
 Spell Damage
 425 
 Accuracy
 2,228 
 Attack Time
 1.755 
 Experience
 48,988 
 Minion Life
 12,564 
 Minion Damage
 1,658 
 Minion Armour
 2,023 
 The following values are skill base values and do not include map affix bonuses, monster buff bonuses, altar bonuses, atlas skill bonuses, monster base damage(ex: The Maven 150% multiplier), monster rarity bonuses (ex: unique 70% more , unique attack 33% less ).
 MASExtraAttackDistance6
 Attack, Hit, RangedAttack, MirageArcherCanUse, Projectile, Strike, Melee, ProjectilesFromUser, AttackInPlace
 Basic Attack
 Base Damage: 340 — 510 
 Critical Hit Chance: 5% 
 Attack Time: 1.755 sec 
 action attack or cast time uses animation length [1] 
 attack maximum action distance + [6] 
 projectile uses contact position [1] 
 skill can fire wand projectiles [1] 
 use scaled contact offset [1] 
 MeleeAtAnimationSpeedComboTEMP2
 Attack, Hit, RangedAttack, MirageArcherCanUse, Projectile, Strike, Melee, ProjectilesFromUser, AttackInPlace
 Basic Attack
 Base Damage: 340 — 510 
 Critical Hit Chance: 5% 
 Attack Time: 1.755 sec 
 action attack or cast time uses animation length [1] 
 monster penalty against minions damage +% final vs player minions [100] 
 projectile uses contact position [1] 
 skill can fire wand projectiles [1] 
 use scaled contact offset [1] 
 DTTPlagueBringerDash
 Spell, Movement, AttackInPlace
 Cast Time: 1 sec 
 Cooldown Time: 12 sec 
 action attack or cast time uses animation length [1] 
 leap slam minimum distance [50] 
 walk emerge extra distance [5] 
 Show AI Script Object Type
 version 2
extends "Metadata/Monsters/Monster"
Transitionable
{
}
Stats
{
 set_base_heavy_stun_duration_ms = 2400
}
Actor
{
 basic_action = "ChangeToStance1"
}
StateMachine
{
 define_shared_state = "in_sky;"
}
Positioned
{
 collision_hull_type = "projectile" 
} 
 Show Path of Building Spectre.lua -- src\Data\Spectres.lua
minions["Metadata/Monsters/PlagueBringer/PlagueBringerEmerge"] = {
 fireResist = 0,
 coldResist = 0,
 lightningResist = 0,
 chaosResist = 0,
 name = "Plague Harvester",
 life = 2,
 damage = 2,
 damageSpread = 0.2,
 attackTime = 1.755,
 attackRange = 12,
 accuracy = 1,
 skillList = {
 "MeleeAtAnimationSpeedComboTEMP2",
 "MASExtraAttackDistance6",
 "DTTPlagueBringerDash",
 },
 modList = {
 },
}
-- src\Data\Skills\spectre.lua
skills["MeleeAtAnimationSpeedComboTEMP2"] = {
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
 "monster_penalty_against_minions_damage_+%_final_vs_player_minions",
 "skill_can_fire_arrows",
 "skill_can_fire_wand_projectiles",
 "action_attack_or_cast_time_uses_animation_length",
 "projectile_uses_contact_position",
 "use_scaled_contact_offset",
 },
 levels = {
 [1] = {100, levelRequirement = 1, statInterpolation = {}, cost = { }, },
 },
}
-- src\Data\Skills\spectre.lua
skills["MASExtraAttackDistance6"] = {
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
 "attack_maximum_action_distance_+",
 "skill_can_fire_arrows",
 "skill_can_fire_wand_projectiles",
 "action_attack_or_cast_time_uses_animation_length",
 "projectile_uses_contact_position",
 "use_scaled_contact_offset",
 },
 levels = {
 [1] = {6, levelRequirement = 1, statInterpolation = {}, cost = { }
```
