import fs from 'node:fs';
export { startPob, startPool, rolledValues, codeToXml, xmlToCode } from '../../tools/pob-headless/pob.mjs';
export const S = '.';
// Lua: MEASURE() -> raw parts of both skills. MEASURE uses the current build state (gear, tree, gems, config).
export const LUA = `
local build = ...
function GROUPOF(name) for i, g in ipairs(build.skillsTab.socketGroupList) do local a = g.gemList and g.gemList[1]; if a and a.nameSpec == name then return i end end end
local function num(v) if type(v) == "number" and v == v and v ~= math.huge and v ~= -math.huge then return v end end
function PARTS(name)
  local i = GROUPOF(name); if not i then return nil end
  build.mainSocketGroup = i; build.modFlag = true; build.buildFlag = true; runCallback("OnFrame"); build.calcsTab:BuildOutput()
  local o, env = build.calcsTab.mainOutput, build.calcsTab.mainEnv
  local s = env.player.mainSkill; local ml = s.skillModList; local M = o.MainHand or o
  local r = { name = s.activeEffect.grantedEffect.name, set = s.activeEffect.srcInstance and nil }
  for _, k in ipairs({ "FireMin", "FireMax", "FireHitAverage", "FireCritAverage", "PhysicalHitAverage", "ColdHitAverage", "LightningHitAverage", "ChaosHitAverage", "PhysicalMin", "PhysicalMax", "LightningMin", "LightningMax", "IgniteChance", "IgniteChanceOnHit", "IgniteDPS", "AverageHit", "AverageDamage", "CritChance", "CritMultiplier", "HitChance", "Speed" }) do r[k] = num(M[k]) or num(o[k]) end
  for _, k in ipairs({ "IgniteMagnitudeEffect", "IgniteDuration", "IgniteEffMult", "IgniteUnmitigatedDamage", "ProjectileCount", "Cooldown", "StoredUses", "AreaOfEffectRadius", "ManaCost", "Life", "Ward", "EnergyShield", "Mana", "Armour", "Evasion", "PhysicalDamageReduction", "TotalEHP", "PhysicalMaximumHitTaken", "FireMaximumHitTaken", "ColdMaximumHitTaken", "LightningMaximumHitTaken", "ChaosMaximumHitTaken", "FireResist", "ColdResist", "LightningResist", "ChaosResist", "FireResistOverCap", "ColdResistOverCap", "LightningResistOverCap", "LifeRegenRecovery", "ManaRegenRecovery", "Spirit", "SpiritUnreserved", "Str", "Dex", "Int", "ReqStr", "ReqDex", "ReqInt", "MovementSpeedMod", "StunThreshold", "LifeUnreserved" }) do r[k] = num(o[k]) end
  local cfg = s.skillCfg
  r.fast = ml:Sum("INC", cfg, "IgniteFaster", "DamagingAilmentsFaster") -- informational
  r.gems = {}; for _, g in ipairs(build.skillsTab.socketGroupList[i].gemList) do r.gems[#r.gems + 1] = g.nameSpec end
  local e = s.activeEffect; r.level = e.level
  return r
end
`;
export async function open(pob, xml, extra = '') { await pob.ask({ op: 'load', xml, name: 'x' }); await pob.ask({ op: 'eval', code: LUA + extra + '\nreturn {}' }); }
export const parts = (pob, name) => pob.ask({ op: 'eval', code: `return PARTS(${JSON.stringify(name)}) or {}` });
