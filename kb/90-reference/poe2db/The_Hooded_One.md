# 黑衣幽魂 / The Hooded One

> 來源 https://poe2db.tw/tw/The_Hooded_One · 擷取 2026-12-23T23:52:16.394Z

## 繁中內容

```text
黑衣幽魂 
 人形
 The Hooded One
 HoodedMentorSingingCavernsSummon " data-category="MonsterVarieties"> Spectre Tags human , humanoid , not_str , red_blood , Stab1HMetal_onhit_audio , very_slow_movement 生命
 120%
 Energy Shield From Life
 25%
 閃避
 +50%
 抗性
 0% 
 0% 
 0% 
 0% 
 傷害
 56%
 命中
 500%
 暴擊 Chance
 5%
 暴擊傷害加成 
 +30%
 Attack Distance
 4 ~ 10
 攻擊時間
 1.17 Second
 Damage Spread
 ±20%
 經驗值
 100%
 Model Size
 100%
 Type
 HoodedMentorSingingCavernsSummon
 Metadata
 HoodedMentorSingingCavernsSummon 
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
 68
 生命
 9,908 
 護甲值 
 2,413 
 閃避值 
 1,062 
 能量護盾 
 2,477 
 傷害
 131 
 法術傷害
 131 
 命中
 7,506 
 攻擊時間
 1.17 
 經驗值
 28,634 
 召喚物生命
 8,316 
 Minion Energy Shield
 2,079 
 召喚物傷害
 543 
 召喚物護甲
 2,413 
 下列的數值為技能基礎數值，並未包含地圖加成、怪物Buff加成、祭壇加成、輿圖天賦加成、怪物本身傷害加成(例: 釋界 150% 加成)，怪物稀有度加成(例: 傳奇 +70% 更多 , 傳奇攻擊 33% 更少 )。
 MeleeAtAnimationSpeedUnique
 攻擊, Hit, 範圍攻擊, 技能可幻影射手, 投射物, Strike, 近戰, 玩家投射物, AttackInPlace
 基礎攻擊
 Base Damage: 104 — 157 
 暴擊 率: 5% 
 攻擊時間: 1.17 秒 
 action attack or cast time uses animation length [1] 
 monster penalty against minions damage +% final vs player minions [100] 
 projectile uses contact position [1] 
 skill can fire wand projectiles [1] 
 use scaled contact offset [1] 
 WalkEmergeNPCExplorer
 walk emerge distance [150] 
 DoLiterallyNothing
 ???
 Show AI Script Object Type
 version 2
extends "Metadata/Monsters/NPC/NPCMonsterBase"
Animated
{
 animated_object = "Metadata/NPC/Four_Act1/hoodedmentor.ao"
 serialise_animation_progress = true
}
Positioned {}
Transitionable {}
Actor
{
 basic_action = "Emerge"
}
StateMachine
{
 define_shared_state =
 "
 spawned;
 leave1;
 leave2;
 leave3;
 "
 per_player_quest_flag_state_leave1_1 = "Act4HoodedMentorSummonFirstPieceConvoSeen"
 per_player_quest_flag_state_leave2_1 = "Act4HoodedMentorSummonSecondPieceConvoSeen"
 per_player_quest_flag_state_leave3_1 = "Act4HoodedMentorSummonThirdPieceConvoSeen"
 per_player_quest_flag_state_spawned_4 = "Act4SirenHoodedMentorSeenBefore"
}
MinimapIcon
{
 force_temporary = true
}
Functions
{
} 
 Show Path of Building Spectre.lua -- src\Data\Spectres.lua
minions["Metadata/NPC/Four_Act4/HoodedMentorSingingCavernsSummon"] = {
 fireResist = 0,
 coldResist = 0,
 lightningResist = 0,
 chaosResist = 0,
 name = "The Hooded One",
 life = 1.2,
 energyShield = 0.25,
 damage = 0.56,
 damageSpread = 0.2,
 attackTime = 1.17,
 attackRange = 10,
 accuracy = 5,
 skillList = {
 "MeleeAtAnimationSpeedUnique",
 "WalkEmergeNPCExplorer",
 "DoLiterallyNothing",
 },
 modList = {
 },
}
-- src\Data\Skills\spectre.lua
skills["MeleeAtAnimationSpeedUnique"] = {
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
skills["WalkEmergeNPCExplorer"] = {
 name = "WalkEmergeNPCExplorer",
 hidden = true,
 color = 4,
 baseEffectiveness = 0,
 incrementalEffectiveness = 0,
 skillTypes = {
 },
 statDescriptionScope = "skill_stat_descriptions",
 castTime = 1,
 baseFlags = {
 },
 baseMods = {
 },
 qualityStats = {
 },
 stats = {
 "walk_emerge_distance",
 },
 levels = {
 [1] = {150, levelRequirement = 1, statInterpolation = {}, cost = { }, },
 },
}
-- src\Data\Skills\spectre.lua
skills["DoLiterallyNothing"] = {
 name = "???",
 hidden = true,
 color = 4,
 baseEffectiveness = 0,
 incrementalEffectiveness = 0,
 skillTypes = {
 },
 statDescriptionScope = "skill_stat_descriptions",
 castTime = 1,
 baseFlags = {
 },
 baseMods = {
 },
 qualityStats = {
 },
 stats = {
 },
 levels = {
 [1] = {levelRequirement = 1, statInterpolation = {}, cost = { }, },
 },
}
 黑衣幽魂 
 人形
 The Hooded One
 HoodedMentorVolcanicWarrensSummon " data-category="MonsterVarieties"> Spectre Tags human , humanoid , not_str , red_blood , Stab1HMetal_onhit_audio , very_slow_movement 生命
 120%
 Energy Shield From Life
 25%
 閃避
 +50%
 抗性
 0% 
 0% 
 0% 
 0% 
 傷害
 56%
 命中
 500%
 暴擊 Chance
 5%
 暴擊傷害加成 
 +30%
 Attack Distance
 4 ~ 10
 攻擊時間
 1.17 Second
 Damage Spread
 ±20%
 經驗值
 100%
 Model Size
 100%
 Type
 HoodedMentorVolcanicWarrensSummon
 Metadata
 HoodedMentorVolcanicWarrensSummon 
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
 68
 生命
 9,908 
 護甲值 
 2,413 
 閃避值 
 1,062 
 能量護盾 
 2,477 
 傷害
 131 
 法術傷害
 131 
 命中
 7,506 
 攻擊時間
 1.17 
 經驗值
 28,634 
 召喚物生命
 8,316 
 Minion Energy Shield
 2,079 
 召喚物傷害
 543 
 召喚物護甲
 2,413 
 下列的數值為技能基礎數值，並未包含地圖加成、怪物Buff加成、祭壇加成、輿圖天賦加成、怪物本身傷害加成(例: 釋界 150% 加成)，怪物稀有度加成(例: 傳奇 +70% 更多 , 傳奇攻擊 33% 更少 )。
 MeleeAtAnimationSpeedUnique
 攻擊, Hit, 範圍攻擊, 技能可幻影射手, 投射物, Strike, 近戰, 玩家投射物, AttackInPlace
 基礎攻擊
 Base Damage: 104 — 157 
 暴擊 率: 5% 
 攻擊時間: 1.17 秒 
 action attack or cast time uses animation length [1] 
 monster penalty against minions damage +% final vs player minions [100] 
 projectile uses contact position [1] 
 skill can fire wand projectiles [1] 
 use scaled contact offset [1] 
 WalkEmergeNPCExplorer
 walk emerge distance [150] 
 DoLiterallyNothing
 ???
 Show AI Script Object Type
 Show Path of Building Spectre.lua -- src\Data\Spectres.lua
minions["Metadata/NPC/Four_Act4/HoodedMentorVolcanicWarrensSummon"] = {
 fireResist = 0,
 coldResist = 0,
 lightningResist = 0,
 chaosResist = 0,
 name = "The Hooded One",
 life = 1.2,
 energyShield = 0.25,
 damage = 0.56,
 damageSpread = 0.2,
 attackTime = 1.17,
 attackRange = 10,
 accuracy = 5,
 skillList = {
 "MeleeAtAnimationSpeedUnique",
 "WalkEmergeNPCExplorer",
 "DoLiterallyNothing",
 },
 modList = {
 },
}
-- src\Data\Skills\spectre.lua
skills["MeleeAtAnimationSpeedUnique"] = {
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
skills["WalkEmergeNPCExplorer"] = {
 name = "WalkEmergeNPCExplorer",
 hidden = true,
 color = 4,
 baseEffectiveness = 0,
 incrementalEffectiveness = 0,
 skillTypes = {
 },
 statDescriptionScope = "skill_stat_descriptions",
 castTime = 1,
 baseFlags = {
 },
 baseMods = {
 },
 qualityStats = {
 },
 stats = {
 "walk_emerge_distance",
 },
 levels = {
 [1] = {150, levelRequirement = 1, statInterpolation = {}, cost = { }, },
 },
}
-- src\Data\Skills\spectre.lua
skills["DoLiterallyNothing"] = {
 name = "???",
 hidden = true,
 color = 4,
 baseEffectiveness = 0,
 incrementalEffectiveness = 0,
 skillTypes = {
 },
 statDescriptionScope = "skill_stat_descriptions",
 castTime = 1,
 baseFlags = {
 },
 baseMods = {
 },
 qualityStats = {
 },
 stats = {
 },
 levels = {
 [1] = {levelRequirement = 1, statInterpolation = {}, cost = { }, },
 },
}
 黑衣幽魂 
 人形
 The Hooded One
 HoodedMentorShrikeIslandSummon " data-category="MonsterVarieties"> Spectre Tags human , humanoid , not_str , red_blood , Stab1HMetal_onhit_audio , very_slow_movement 生命
 120%
 Energy Shield From Life
 25%
 閃避
 +50%
 抗性
 0% 
 0% 
 0% 
 0% 
 傷害
 56%
 命中
 500%
 暴擊 Chance
 5%
 暴擊傷害加成 
 +30%
 Attack Distance
 4 ~ 10
 攻擊時間
 1.17 Second
 Damage Spread
 ±20%
 經驗值
 100%
 Model Size
 100%
 Type
 HoodedMentorShrikeIslandSummon
 Metadata
 HoodedMentorShrikeIslandSummon 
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
 68
 生命
 9,908 
 護甲值 
 2,413 
 閃避值 
 1,062 
 能量護盾 
 2,477 
 傷害
 131 
 法術傷害
 131 
 命中
 7,506 
 攻擊時間
 1.17 
 經驗值
 28,634 
 召喚物生命
 8,316 
 Minion Energy Shield
 2,079 
 召喚物傷害
 543 
 召喚物護甲
 2,413 
 下列的數值為技能基礎數值，並未包含地圖加成、怪物Buff加成、祭壇加成、輿圖天賦加成、怪物本身傷害加成(例: 釋界 150% 加成)，怪物稀有度加成(例: 傳奇 +70% 更多 , 傳奇攻擊 33% 更少 )。
 MeleeAtAnimationSpeedUnique
 攻擊, Hit, 範圍攻擊, 技能可幻影射手, 投射物, Strike, 近戰, 玩家投射物, AttackInPlace
 基礎攻擊
 Base Damage: 104 — 157 
 暴擊 率: 5% 
 攻擊時間: 1.17 秒 
 action attack or cast time uses animation length [1] 
 monster penalty against minions damage +% final vs player minions [100] 
 projectile uses contact position [1] 
 skill can fire wand projectiles [1] 
 use scaled contact offset [1] 
 WalkEmergeNPCExplorer
 walk emerge distance [150] 
 DoLiterallyNothing
 ???
 Show AI Script Object Type
 version 2
extends "Metadata/Monsters/NPC/NPCMonsterBase"
Animated
{
 animated_object = "Metadata/NPC/Four_Act1/hoodedmentor.ao"
 serialise_animation_progress = true
}
Positioned {}
Transitionable {}
Actor
{
 basic_action = "Emerge"
}
StateMachine
{
 define_shared_state =
 "
 spawned;
 leave1;
 leave2;
 leave3;
 "
 per_player_quest_flag_state_leave1_1 = "Act4HoodedMentorSummonFirstPieceConvoSeen"
 per_player_quest_flag_state_leave2_1 = "Act4HoodedMentorSummonSecondPieceConvoSeen"
 per_player_quest_flag_state_leave3_1 = "Act4HoodedMentorSummonThirdPieceConvoSeen"
 per_player_quest_flag_state_spawned_4 = "Act4ShrikeIslandHoodedMentorSeenBefore"
}
MinimapIcon
{
 force_temporary = true
}
Functions
{
} 
 Show Path of Building Spectre.lua -- src\Data\Spectres.lua
minions["Metadata/NPC/Four_Act4/HoodedMentorShrikeIslandSummon"] = {
 fireResist = 0,
 coldResist = 0,
 lightningResist = 0,
 chaosResist = 0,
 name = "The Hooded One",
 life = 1.2,
 energyShield = 0.25,
 damage = 0.56,
 damageSpread = 0.2,
 attackTime = 1.17,
 attackRange = 10,
 accuracy = 5,
 skillList = {
 "MeleeAtAnimationSpeedUnique",
 "WalkEmergeNPCExplorer",
 "DoLiterallyNothing",
 },
 modList = {
 },
}
-- src\Data\Skills\spectre.lua
skills["MeleeAtAnimationSpeedUnique"] = {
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
skills["WalkEmergeNPCExplorer"] = {
 name = "WalkEmergeNPCExplorer",
 hidden = true,
 color = 4,
 baseEffectiveness = 0,
 incrementalEffectiveness = 0,
 skillTypes = {
 },
 statDescriptionScope = "skill_stat_descriptions",
 castTime = 1,
 baseFlags = {
 },
 baseMods = {
 },
 qualityStats = {
 },
 stats = {
 "walk_emerge_distance",
 },
 levels = {
 [1] = {150, levelRequirement = 1, statInterpolation = {}, cost = { }, },
 },
}
-- src\Data\Skills\spectre.lua
skills["DoLiterallyNothing"] = {
 name = "???",
 hidden = true,
 color = 4,
 baseEffectiveness = 0,
 incrementalEffectiveness = 0,
 skillTypes = {
 },
 statDescriptionScope = "skill_stat_descriptions",
 castTime = 1,
 baseFlags = {
 },
 baseMods = {
 },
 qualityStats = {
 },
 stats = {
 },
 levels = {
 [1] = {levelRequirement = 1, statInterpolation = {}, cost = { }, },
 },
}
 黑衣幽魂 
 人形
 The Hooded One
 HoodedMentorSolitaryConfinementSummon " data-category="MonsterVarieties"> Spectre Tags human , humanoid , not_str , red_blood , Stab1HMetal_onhit_audio , very_slow_movement 生命
 120%
 Energy Shield From Life
 25%
 閃避
 +50%
 抗性
 0% 
 0% 
 0% 
 0% 
 傷害
 56%
 命中
 500%
 暴擊 Chance
 5%
 暴擊傷害加成 
 +30%
 Attack Distance
 4 ~ 10
 攻擊時間
 1.17 Second
 Damage Spread
 ±20%
 經驗值
 100%
 Model Size
 100%
 Type
 HoodedMentorSolitaryConfinementSummon
 Metadata
 HoodedMentorSolitaryConfinementSummon 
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
 68
 生命
 9,908 
 護甲值 
 2,413 
 閃避值 
 1,062 
 能量護盾 
 2,477 
 傷害
 131 
 法術傷害
 131 
 命中
 7,506 
 攻擊時間
 1.17 
 經驗值
 28,634 
 召喚物生命
 8,316 
 Minion Energy Shield
 2,079 
 召喚物傷害
 543 
 召喚物護甲
 2,413 
 下列的數值為技能基礎數值，並未包含地圖加成、怪物Buff加成、祭壇加成、輿圖天賦加成、怪物本身傷害加成(例: 釋界 150% 加成)，怪物稀有度加成(例: 傳奇 +70% 更多 , 傳奇攻擊 33% 更少 )。
 MeleeAtAnimationSpeedUnique
 攻擊, Hit, 範圍攻擊, 技能可幻影射手, 投射物, Strike, 近戰, 玩家投射物, AttackInPlace
 基礎攻擊
 Base Damage: 104 — 157 
 暴擊 率: 5% 
 攻擊時間: 1.17 秒 
 action attack or cast time uses animation length [1] 
 monster penalty against minions damage +% final vs player minions [100] 
 projectile uses contact position [1] 
 skill can fire wand projectiles [1] 
 use scaled contact offset [1] 
 WalkEmergeNPCExplorer
 walk emerge distance [150] 
 DoLiterallyNothing
 ???
 Show AI Script Object Type
 version 2
extends "Metadata/Monsters/NPC/NPCMonsterBase"
Animated
{
 animated_object = "Metadata/NPC/Four_Act1/hoodedmentor.ao"
 serialise_animation_progress = true
}
Positioned {}
Transitionable {}
Actor
{
 basic_action = "Emerge"
}
StateMachine
{
 define_shared_state =
 "
 spawned;
 leave1;
 leave2;
 leave3;
 "
 per_player_quest_flag_state_leave1_1 = "Act4HoodedMentorSummonFirstPieceConvoSeen"
 per_player_quest_flag_state_leave2_1 = "Act4HoodedMentorSummonSecondPieceConvoSeen"
 per_player_quest_flag_state_leave3_1 = "Act4HoodedMentorSummonThirdPieceConvoSeen"
 per_player_quest_flag_state_spawned_4 = "Act4PrisonerHoodedMentorSeenBefore"
}
MinimapIcon
{
 force_temporary = true
}
Functions
{
} 
 Show Path of Building Spectre.lua -- src\Data\Spectres.lua
minions["Metadata/NPC/Four_Act4/HoodedMentorSolitaryConfinementSummon"] = {
 fireResist = 0,
 coldResist = 0,
 lightningResist = 0,
 chaosResist = 0,
 name = "The Hooded One",
 life = 1.2,
 energyShield = 0.25,
 damage = 0.56,
 damageSpread = 0.2,
 attackTime = 1.17,
 attackRange = 10,
 accuracy = 5,
 skillList = {
 "MeleeAtAnimationSpeedUnique",
 "WalkEmergeNPCExplorer",
 "DoLiterallyNothing",
 },
 modList = {
 },
}
-- src\Data\Skills\spectre.lua
skills["MeleeAtAnimationSpeedUnique"] = {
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
skills["WalkEmergeNPCExplorer"] = {
 name = "WalkEmergeNPCExplorer",
 hidden = true,
 color = 4,
 baseEffectiveness = 0,
 incrementalEffectiveness = 0,
 skillTypes = {
 },
 statDescriptionScope = "skill_stat_descriptions",
 castTime = 1,
 baseFlags = {
 },
 baseMods = {
 },
 qualityStats = {
 },
 stats = {
 "walk_emerge_distance",
 },
 levels = {
 [1] = {150, levelRequirement = 1, statInterpolation = {}, cost = { }, },
 },
}
-- src\Data\Skills\spectre.lua
skills["DoLiterallyNothing"] = {
 name = "???",
 hidden = true,
 color = 4,
 baseEffectiveness = 0,
 incrementalEffectiveness = 0,
 skillTypes = {
 },
 statDescriptionScope = "skill_stat_descriptions",
 castTime = 1,
 baseFlags = {
 },
 baseMods = {
 },
 qualityStats = {
 },
 stats = {
 },
 levels = {
 [1] = {levelRequirement = 1, statInterpolation = {}, cost = { }, },
 },
}
 黑衣幽魂 
 人形
 The Hooded One
 HoodedMentorLumeriusSummon " data-category="MonsterVarieties"> Spectre Tags human , humanoid , not_str , red_blood , Stab1HMetal_onhit_audio , very_slow_movement 生命
 120%
 Energy Shield From Life
 25%
 閃避
 +50%
 抗性
 0% 
 0% 
 0% 
 0% 
 傷害
 56%
 命中
 500%
 暴擊 Chance
 5%
 暴擊傷害加成 
 +30%
 Attack Distance
 4 ~ 10
 攻擊時間
 1.17 Second
 Damage Spread
 ±20%
 經驗值
 100%
 Model Size
 100%
 Type
 HoodedMentorLumeriusSummon
 Metadata
 HoodedMentorLumeriusSummon 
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
 68
 生命
 9,908 
 護甲值 
 2,413 
 閃避值 
 1,062 
 能量護盾 
 2,477 
 傷害
 131 
 法術傷害
 131 
 命中
 7,506 
 攻擊時間
 1.17 
 經驗值
 28,634 
 召喚物生命
 8,316 
 Minion Energy Shield
 2,079 
 召喚物傷害
 543 
 召喚物護甲
 2,413 
 下列的數值為技能基礎數值，並未包含地圖加成、怪物Buff加成、祭壇加成、輿圖天賦加成、怪物本身傷害加成(例: 釋界 150% 加成)，怪物稀有度加成(例: 傳奇 +70% 更多 , 傳奇攻擊 33% 更少 )。
 MeleeAtAnimationSpeedUnique
 攻擊, Hit, 範圍攻擊, 技能可幻影射手, 投射物, Strike, 近戰, 玩家投射物, AttackInPlace
 基礎攻擊
 Base Damage: 104 — 157 
 暴擊 率: 5% 
 攻擊時間: 1.17 秒 
 action attack or cast time uses animation length [1] 
 monster penalty against minions damage +% final vs player minions [100] 
 projectile uses contact position [1] 
 skill can fire wand projectiles [1] 
 use scaled contact offset [1] 
 WalkEmergeNPCExplorer
 walk emerge distance [150] 
 DoLiterallyNothing
 ???
 Show AI Script Object Type
 Show Path of Building Spectre.lua -- src\Data\Spectres.lua
minions["Metadata/NPC/Four_Act5/HoodedMentorLumeriusSummon"] = {
 fireResist = 0,
 coldResist = 0,
 lightningResist = 0,
 chaosResist = 0,
 name = "The Hooded One",
 life = 1.2,
 energyShield = 0.25,
 damage = 0.56,
 damageSpread = 0.2,
 attackTime = 1.17,
 attackRange = 10,
 accuracy = 5,
 skillList = {
 "MeleeAtAnimationSpeedUnique",
 "WalkEmergeNPCExplorer",
 "DoLiterallyNothing",
 },
 modList = {
 },
}
-- src\Data\Skills\spectre.lua
skills["MeleeAtAnimationSpeedUnique"] = {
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
 "pr
```

## English

```text
The Hooded One 
 Humanoid
 HoodedMentorSingingCavernsSummon " data-category="MonsterVarieties"> Spectre Tags human , humanoid , not_str , red_blood , Stab1HMetal_onhit_audio , very_slow_movement Life
 120%
 Energy Shield From Life
 25%
 Evasion
 +50%
 Resistance
 0% 
 0% 
 0% 
 0% 
 Damage
 56%
 Accuracy
 500%
 Critical Hits Chance
 5%
 Critical Damage Bonus 
 +30%
 Attack Distance
 4 ~ 10
 Attack Time
 1.17 Second
 Damage Spread
 ±20%
 Experience
 100%
 Model Size
 100%
 Type
 HoodedMentorSingingCavernsSummon
 Metadata
 HoodedMentorSingingCavernsSummon 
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
 68
 Life
 9,908 
 Armour
 2,413 
 Evasion Rating
 1,062 
 Energy Shield
 2,477 
 Damage
 131 
 Spell Damage
 131 
 Accuracy
 7,506 
 Attack Time
 1.17 
 Experience
 28,634 
 Minion Life
 8,316 
 Minion Energy Shield
 2,079 
 Minion Damage
 543 
 Minion Armour
 2,413 
 The following values are skill base values and do not include map affix bonuses, monster buff bonuses, altar bonuses, atlas skill bonuses, monster base damage(ex: The Maven 150% multiplier), monster rarity bonuses (ex: unique 70% more , unique attack 33% less ).
 MeleeAtAnimationSpeedUnique
 Attack, Hit, RangedAttack, MirageArcherCanUse, Projectile, Strike, Melee, ProjectilesFromUser, AttackInPlace
 Basic Attack
 Base Damage: 104 — 157 
 Critical Hit Chance: 5% 
 Attack Time: 1.17 sec 
 action attack or cast time uses animation length [1] 
 monster penalty against minions damage +% final vs player minions [100] 
 projectile uses contact position [1] 
 skill can fire wand projectiles [1] 
 use scaled contact offset [1] 
 WalkEmergeNPCExplorer
 walk emerge distance [150] 
 DoLiterallyNothing
 ???
 Show AI Script Object Type
 version 2
extends "Metadata/Monsters/NPC/NPCMonsterBase"
Animated
{
 animated_object = "Metadata/NPC/Four_Act1/hoodedmentor.ao"
 serialise_animation_progress = true
}
Positioned {}
Transitionable {}
Actor
{
 basic_action = "Emerge"
}
StateMachine
{
 define_shared_state =
 "
 spawned;
 leave1;
 leave2;
 leave3;
 "
 per_player_quest_flag_state_leave1_1 = "Act4HoodedMentorSummonFirstPieceConvoSeen"
 per_player_quest_flag_state_leave2_1 = "Act4HoodedMentorSummonSecondPieceConvoSeen"
 per_player_quest_flag_state_leave3_1 = "Act4HoodedMentorSummonThirdPieceConvoSeen"
 per_player_quest_flag_state_spawned_4 = "Act4SirenHoodedMentorSeenBefore"
}
MinimapIcon
{
 force_temporary = true
}
Functions
{
} 
 Show Path of Building Spectre.lua -- src\Data\Spectres.lua
minions["Metadata/NPC/Four_Act4/HoodedMentorSingingCavernsSummon"] = {
 fireResist = 0,
 coldResist = 0,
 lightningResist = 0,
 chaosResist = 0,
 name = "The Hooded One",
 life = 1.2,
 energyShield = 0.25,
 damage = 0.56,
 damageSpread = 0.2,
 attackTime = 1.17,
 attackRange = 10,
 accuracy = 5,
 skillList = {
 "MeleeAtAnimationSpeedUnique",
 "WalkEmergeNPCExplorer",
 "DoLiterallyNothing",
 },
 modList = {
 },
}
-- src\Data\Skills\spectre.lua
skills["MeleeAtAnimationSpeedUnique"] = {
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
skills["WalkEmergeNPCExplorer"] = {
 name = "WalkEmergeNPCExplorer",
 hidden = true,
 color = 4,
 baseEffectiveness = 0,
 incrementalEffectiveness = 0,
 skillTypes = {
 },
 statDescriptionScope = "skill_stat_descriptions",
 castTime = 1,
 baseFlags = {
 },
 baseMods = {
 },
 qualityStats = {
 },
 stats = {
 "walk_emerge_distance",
 },
 levels = {
 [1] = {150, levelRequirement = 1, statInterpolation = {}, cost = { }, },
 },
}
-- src\Data\Skills\spectre.lua
skills["DoLiterallyNothing"] = {
 name = "???",
 hidden = true,
 color = 4,
 baseEffectiveness = 0,
 incrementalEffectiveness = 0,
 skillTypes = {
 },
 statDescriptionScope = "skill_stat_descriptions",
 castTime = 1,
 baseFlags = {
 },
 baseMods = {
 },
 qualityStats = {
 },
 stats = {
 },
 levels = {
 [1] = {levelRequirement = 1, statInterpolation = {}, cost = { }, },
 },
}
 The Hooded One 
 Humanoid
 HoodedMentorVolcanicWarrensSummon " data-category="MonsterVarieties"> Spectre Tags human , humanoid , not_str , red_blood , Stab1HMetal_onhit_audio , very_slow_movement Life
 120%
 Energy Shield From Life
 25%
 Evasion
 +50%
 Resistance
 0% 
 0% 
 0% 
 0% 
 Damage
 56%
 Accuracy
 500%
 Critical Hits Chance
 5%
 Critical Damage Bonus 
 +30%
 Attack Distance
 4 ~ 10
 Attack Time
 1.17 Second
 Damage Spread
 ±20%
 Experience
 100%
 Model Size
 100%
 Type
 HoodedMentorVolcanicWarrensSummon
 Metadata
 HoodedMentorVolcanicWarrensSummon 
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
 68
 Life
 9,908 
 Armour
 2,413 
 Evasion Rating
 1,062 
 Energy Shield
 2,477 
 Damage
 131 
 Spell Damage
 131 
 Accuracy
 7,506 
 Attack Time
 1.17 
 Experience
 28,634 
 Minion Life
 8,316 
 Minion Energy Shield
 2,079 
 Minion Damage
 543 
 Minion Armour
 2,413 
 The following values are skill base values and do not include map affix bonuses, monster buff bonuses, altar bonuses, atlas skill bonuses, monster base damage(ex: The Maven 150% multiplier), monster rarity bonuses (ex: unique 70% more , unique attack 33% less ).
 MeleeAtAnimationSpeedUnique
 Attack, Hit, RangedAttack, MirageArcherCanUse, Projectile, Strike, Melee, ProjectilesFromUser, AttackInPlace
 Basic Attack
 Base Damage: 104 — 157 
 Critical Hit Chance: 5% 
 Attack Time: 1.17 sec 
 action attack or cast time uses animation length [1] 
 monster penalty against minions damage +% final vs player minions [100] 
 projectile uses contact position [1] 
 skill can fire wand projectiles [1] 
 use scaled contact offset [1] 
 WalkEmergeNPCExplorer
 walk emerge distance [150] 
 DoLiterallyNothing
 ???
 Show AI Script Object Type
 Show Path of Building Spectre.lua -- src\Data\Spectres.lua
minions["Metadata/NPC/Four_Act4/HoodedMentorVolcanicWarrensSummon"] = {
 fireResist = 0,
 coldResist = 0,
 lightningResist = 0,
 chaosResist = 0,
 name = "The Hooded One",
 life = 1.2,
 energyShield = 0.25,
 damage = 0.56,
 damageSpread = 0.2,
 attackTime = 1.17,
 attackRange = 10,
 accuracy = 5,
 skillList = {
 "MeleeAtAnimationSpeedUnique",
 "WalkEmergeNPCExplorer",
 "DoLiterallyNothing",
 },
 modList = {
 },
}
-- src\Data\Skills\spectre.lua
skills["MeleeAtAnimationSpeedUnique"] = {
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
skills["WalkEmergeNPCExplorer"] = {
 name = "WalkEmergeNPCExplorer",
 hidden = true,
 color = 4,
 baseEffectiveness = 0,
 incrementalEffectiveness = 0,
 skillTypes = {
 },
 statDescriptionScope = "skill_stat_descriptions",
 castTime = 1,
 baseFlags = {
 },
 baseMods = {
 },
 qualityStats = {
 },
 stats = {
 "walk_emerge_distance",
 },
 levels = {
 [1] = {150, levelRequirement = 1, statInterpolation = {}, cost = { }, },
 },
}
-- src\Data\Skills\spectre.lua
skills["DoLiterallyNothing"] = {
 name = "???",
 hidden = true,
 color = 4,
 baseEffectiveness = 0,
 incrementalEffectiveness = 0,
 skillTypes = {
 },
 statDescriptionScope = "skill_stat_descriptions",
 castTime = 1,
 baseFlags = {
 },
 baseMods = {
 },
 qualityStats = {
 },
 stats = {
 },
 levels = {
 [1] = {levelRequirement = 1, statInterpolation = {}, cost = { }, },
 },
}
 The Hooded One 
 Humanoid
 HoodedMentorShrikeIslandSummon " data-category="MonsterVarieties"> Spectre Tags human , humanoid , not_str , red_blood , Stab1HMetal_onhit_audio , very_slow_movement Life
 120%
 Energy Shield From Life
 25%
 Evasion
 +50%
 Resistance
 0% 
 0% 
 0% 
 0% 
 Damage
 56%
 Accuracy
 500%
 Critical Hits Chance
 5%
 Critical Damage Bonus 
 +30%
 Attack Distance
 4 ~ 10
 Attack Time
 1.17 Second
 Damage Spread
 ±20%
 Experience
 100%
 Model Size
 100%
 Type
 HoodedMentorShrikeIslandSummon
 Metadata
 HoodedMentorShrikeIslandSummon 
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
 68
 Life
 9,908 
 Armour
 2,413 
 Evasion Rating
 1,062 
 Energy Shield
 2,477 
 Damage
 131 
 Spell Damage
 131 
 Accuracy
 7,506 
 Attack Time
 1.17 
 Experience
 28,634 
 Minion Life
 8,316 
 Minion Energy Shield
 2,079 
 Minion Damage
 543 
 Minion Armour
 2,413 
 The following values are skill base values and do not include map affix bonuses, monster buff bonuses, altar bonuses, atlas skill bonuses, monster base damage(ex: The Maven 150% multiplier), monster rarity bonuses (ex: unique 70% more , unique attack 33% less ).
 MeleeAtAnimationSpeedUnique
 Attack, Hit, RangedAttack, MirageArcherCanUse, Projectile, Strike, Melee, ProjectilesFromUser, AttackInPlace
 Basic Attack
 Base Damage: 104 — 157 
 Critical Hit Chance: 5% 
 Attack Time: 1.17 sec 
 action attack or cast time uses animation length [1] 
 monster penalty against minions damage +% final vs player minions [100] 
 projectile uses contact position [1] 
 skill can fire wand projectiles [1] 
 use scaled contact offset [1] 
 WalkEmergeNPCExplorer
 walk emerge distance [150] 
 DoLiterallyNothing
 ???
 Show AI Script Object Type
 version 2
extends "Metadata/Monsters/NPC/NPCMonsterBase"
Animated
{
 animated_object = "Metadata/NPC/Four_Act1/hoodedmentor.ao"
 serialise_animation_progress = true
}
Positioned {}
Transitionable {}
Actor
{
 basic_action = "Emerge"
}
StateMachine
{
 define_shared_state =
 "
 spawned;
 leave1;
 leave2;
 leave3;
 "
 per_player_quest_flag_state_leave1_1 = "Act4HoodedMentorSummonFirstPieceConvoSeen"
 per_player_quest_flag_state_leave2_1 = "Act4HoodedMentorSummonSecondPieceConvoSeen"
 per_player_quest_flag_state_leave3_1 = "Act4HoodedMentorSummonThirdPieceConvoSeen"
 per_player_quest_flag_state_spawned_4 = "Act4ShrikeIslandHoodedMentorSeenBefore"
}
MinimapIcon
{
 force_temporary = true
}
Functions
{
} 
 Show Path of Building Spectre.lua -- src\Data\Spectres.lua
minions["Metadata/NPC/Four_Act4/HoodedMentorShrikeIslandSummon"] = {
 fireResist = 0,
 coldResist = 0,
 lightningResist = 0,
 chaosResist = 0,
 name = "The Hooded One",
 life = 1.2,
 energyShield = 0.25,
 damage = 0.56,
 damageSpread = 0.2,
 attackTime = 1.17,
 attackRange = 10,
 accuracy = 5,
 skillList = {
 "MeleeAtAnimationSpeedUnique",
 "WalkEmergeNPCExplorer",
 "DoLiterallyNothing",
 },
 modList = {
 },
}
-- src\Data\Skills\spectre.lua
skills["MeleeAtAnimationSpeedUnique"] = {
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
skills["WalkEmergeNPCExplorer"] = {
 name = "WalkEmergeNPCExplorer",
 hidden = true,
 color = 4,
 baseEffectiveness = 0,
 incrementalEffectiveness = 0,
 skillTypes = {
 },
 statDescriptionScope = "skill_stat_descriptions",
 castTime = 1,
 baseFlags = {
 },
 baseMods = {
 },
 qualityStats = {
 },
 stats = {
 "walk_emerge_distance",
 },
 levels = {
 [1] = {150, levelRequirement = 1, statInterpolation = {}, cost = { }, },
 },
}
-- src\Data\Skills\spectre.lua
skills["DoLiterallyNothing"] = {
 name = "???",
 hidden = true,
 color = 4,
 baseEffectiveness = 0,
 incrementalEffectiveness = 0,
 skillTypes = {
 },
 statDescriptionScope = "skill_stat_descriptions",
 castTime = 1,
 baseFlags = {
 },
 baseMods = {
 },
 qualityStats = {
 },
 stats = {
 },
 levels = {
 [1] = {levelRequirement = 1, statInterpolation = {}, cost = { }, },
 },
}
 The Hooded One 
 Humanoid
 HoodedMentorSolitaryConfinementSummon " data-category="MonsterVarieties"> Spectre Tags human , humanoid , not_str , red_blood , Stab1HMetal_onhit_audio , very_slow_movement Life
 120%
 Energy Shield From Life
 25%
 Evasion
 +50%
 Resistance
 0% 
 0% 
 0% 
 0% 
 Damage
 56%
 Accuracy
 500%
 Critical Hits Chance
 5%
 Critical Damage Bonus 
 +30%
 Attack Distance
 4 ~ 10
 Attack Time
 1.17 Second
 Damage Spread
 ±20%
 Experience
 100%
 Model Size
 100%
 Type
 HoodedMentorSolitaryConfinementSummon
 Metadata
 HoodedMentorSolitaryConfinementSummon 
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
 68
 Life
 9,908 
 Armour
 2,413 
 Evasion Rating
 1,062 
 Energy Shield
 2,477 
 Damage
 131 
 Spell Damage
 131 
 Accuracy
 7,506 
 Attack Time
 1.17 
 Experience
 28,634 
 Minion Life
 8,316 
 Minion Energy Shield
 2,079 
 Minion Damage
 543 
 Minion Armour
 2,413 
 The following values are skill base values and do not include map affix bonuses, monster buff bonuses, altar bonuses, atlas skill bonuses, monster base damage(ex: The Maven 150% multiplier), monster rarity bonuses (ex: unique 70% more , unique attack 33% less ).
 MeleeAtAnimationSpeedUnique
 Attack, Hit, RangedAttack, MirageArcherCanUse, Projectile, Strike, Melee, ProjectilesFromUser, AttackInPlace
 Basic Attack
 Base Damage: 104 — 157 
 Critical Hit Chance: 5% 
 Attack Time: 1.17 sec 
 action attack or cast time uses animation length [1] 
 monster penalty against minions damage +% final vs player minions [100] 
 projectile uses contact position [1] 
 skill can fire wand projectiles [1] 
 use scaled contact offset [1] 
 WalkEmergeNPCExplorer
 walk emerge distance [150] 
 DoLiterallyNothing
 ???
 Show AI Script Object Type
 version 2
extends "Metadata/Monsters/NPC/NPCMonsterBase"
Animated
{
 animated_object = "Metadata/NPC/Four_Act1/hoodedmentor.ao"
 serialise_animation_progress = true
}
Positioned {}
Transitionable {}
Actor
{
 basic_action = "Emerge"
}
StateMachine
{
 define_shared_state =
 "
 spawned;
 leave1;
 leave2;
 leave3;
 "
 per_player_quest_flag_state_leave1_1 = "Act4HoodedMentorSummonFirstPieceConvoSeen"
 per_player_quest_flag_state_leave2_1 = "Act4HoodedMentorSummonSecondPieceConvoSeen"
 per_player_quest_flag_state_leave3_1 = "Act4HoodedMentorSummonThirdPieceConvoSeen"
 per_player_quest_flag_state_spawned_4 = "Act4PrisonerHoodedMentorSeenBefore"
}
MinimapIcon
{
 force_temporary = true
}
Functions
{
} 
 Show Path of Building Spectre.lua -- src\Data\Spectres.lua
minions["Metadata/NPC/Four_Act4/HoodedMentorSolitaryConfinementSummon"] = {
 fireResist = 0,
 coldResist = 0,
 lightningResist = 0,
 chaosResist = 0,
 name = "The Hooded One",
 life = 1.2,
 energyShield = 0.25,
 damage = 0.56,
 damageSpread = 0.2,
 attackTime = 1.17,
 attackRange = 10,
 accuracy = 5,
 skillList = {
 "MeleeAtAnimationSpeedUnique",
 "WalkEmergeNPCExplorer",
 "DoLiterallyNothing",
 },
 modList = {
 },
}
-- src\Data\Skills\spectre.lua
skills["MeleeAtAnimationSpeedUnique"] = {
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
skills["WalkEmergeNPCExplorer"] = {
 name = "WalkEmergeNPCExplorer",
 hidden = true,
 color = 4,
 baseEffectiveness = 0,
 incrementalEffectiveness = 0,
 skillTypes = {
 },
 statDescriptionScope = "skill_stat_descriptions",
 castTime = 1,
 baseFlags = {
 },
 baseMods = {
 },
 qualityStats = {
 },
 stats = {
 "walk_emerge_distance",
 },
 levels = {
 [1] = {150, levelRequirement = 1, statInterpolation = {}, cost = { }, },
 },
}
-- src\Data\Skills\spectre.lua
skills["DoLiterallyNothing"] = {
 name = "???",
 hidden = true,
 color = 4,
 baseEffectiveness = 0,
 incrementalEffectiveness = 0,
 skillTypes = {
 },
 statDescriptionScope = "skill_stat_descriptions",
 castTime = 1,
 baseFlags = {
 },
 baseMods = {
 },
 qualityStats = {
 },
 stats = {
 },
 levels = {
 [1] = {levelRequirement = 1, statInterpolation = {}, cost = { }, },
 },
}
 The Hooded One 
 Humanoid
 HoodedMentorLumeriusSummon " data-category="MonsterVarieties"> Spectre Tags human , humanoid , not_str , red_blood , Stab1HMetal_onhit_audio , very_slow_movement Life
 120%
 Energy Shield From Life
 25%
 Evasion
 +50%
 Resistance
 0% 
 0% 
 0% 
 0% 
 Damage
 56%
 Accuracy
 500%
 Critical Hits Chance
 5%
 Critical Damage Bonus 
 +30%
 Attack Distance
 4 ~ 10
 Attack Time
 1.17 Second
 Damage Spread
 ±20%
 Experience
 100%
 Model Size
 100%
 Type
 HoodedMentorLumeriusSummon
 Metadata
 HoodedMentorLumeriusSummon 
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
 The following values do not include map affix bonuses, monster buff bonuses, altar bonuses, atlas skill b
```
