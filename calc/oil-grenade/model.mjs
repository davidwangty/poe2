// Ignite model for Incendiary Shot + Oil Grenade on top of PoB outputs.
import fs from 'node:fs'; import { startPob, startPool, rolledValues, S } from './lib.mjs'; import { userXml, fixSets } from './fix.mjs';
export { startPob, startPool, rolledValues, S, userXml, fixSets, fs };
export const LUA2 = `
local build = ...
local function gidx(name) for i, g in ipairs(build.skillsTab.socketGroupList) do local a = g.gemList and g.gemList[1]; if a and a.nameSpec == name then return i end end end
GIDX = gidx
function REFRESH() build.modFlag = true; build.buildFlag = true; runCallback("OnFrame"); build.calcsTab:BuildOutput() end
local DEF = { "Life", "Ward", "EnergyShield", "Mana", "Armour", "Evasion", "PhysicalDamageReduction", "EvadeChance", "TotalEHP", "PhysicalMaximumHitTaken", "FireMaximumHitTaken", "ColdMaximumHitTaken", "LightningMaximumHitTaken", "ChaosMaximumHitTaken", "FireResist", "ColdResist", "LightningResist", "ChaosResist", "FireResistOverCap", "ColdResistOverCap", "LightningResistOverCap", "LifeRegenRecovery", "ManaRegenRecovery", "Spirit", "SpiritUnreserved", "Str", "Dex", "Int", "ReqStr", "ReqDex", "ReqInt", "MovementSpeedMod", "StunThreshold", "LifeUnreserved" }
local function num(v) if type(v) == "number" and v == v and v ~= math.huge and v ~= -math.huge then return v end end
local function part(o)
  local m = o.MainHand or o; local c = (num(m.CritChance) or 0) / 100; local cm = num(m.CritMultiplier) or 2
  local r = { fire = ((num(m.FireStoredHitMin) or 0) + (num(m.FireStoredHitMax) or 0)) / 2, fmin = num(m.FireStoredHitMin), fmax = num(m.FireStoredHitMax), hiteff = (num(m.FireStoredHitMin) or 0) > 0 and (num(m.FireMin) or 0) / m.FireStoredHitMin or 1, phys = ((num(m.PhysicalStoredHitMin) or 0) + (num(m.PhysicalStoredHitMax) or 0)) / 2, c = c, cm = cm, n = num(o.ProjectileCount) or 1, mag = num(o.IgniteMagnitudeEffect), dur = num(o.IgniteDuration), eff = num(o.IgniteEffMult) or 1, cd = num(o.Cooldown), uses = num(o.StoredUses), radius = num(o.AreaOfEffectRadius), mana = num(o.ManaCost), hitch = num(m.HitChance) or num(o.HitChance), speed = num(o.Speed), igu = num(o.IgniteUnmitigatedDamage), ch = num(m.IgniteChanceOnHit), cc = num(m.IgniteChanceOnCrit) }
  r.F = r.fire * (1 + c * (cm - 1)); return r
end
-- one evaluation of the current state plus an optional override (addNodes / removeNodes)
function EVAL(ov, opt)
  opt = opt or {}
  local calc = build.calcsTab:GetMiscCalculator()
  local gi, go = gidx("Incendiary Shot"), gidx("Oil Grenade")
  local old = build.mainSocketGroup
  build.mainSocketGroup = gi; local oi = calc(ov or {}, false); local I = part(oi)
  local d = {}; for _, k in ipairs(DEF) do d[k] = num(oi[k]) end
  -- ignite damage per second of one fragment, as PoB calculates it (weighted by crit and ignite chance)
  local pH, pC = (I.ch or 0) * (1 - I.c), (I.cc or 0) * I.c
  local Fw = (pH + pC) > 0 and (I.fire * pH + I.fire * I.cm * pC) / (pH + pC) or I.F
  local per = (I.igu or 0) / (I.dur or 1)
  local K = Fw > 0 and per / Fw or 0 -- 0.2 x magnitude x faster
  local O, d2 = nil, nil
  if go then build.mainSocketGroup = go; local oo = calc(ov or {}, false); O = part(oo); d2 = {}; for _, k in ipairs(DEF) do d2[k] = num(oo[k]) end end
  build.mainSocketGroup = old
  local n = opt.n or I.n
  local heat = opt.heat and 2 or 1
  local danger = 1
  if opt.heat then local nd = build.spec.nodes[64326]; if nd and (nd.alloc and not (ov and ov.removeNodes and ov.removeNodes[nd]) or (ov and ov.addNodes and ov.addNodes[nd])) then danger = 1.15 end end
  local oilF = O and O.F or 0
  local toChaos = build.calcsTab.mainEnv and build.calcsTab.mainEnv.player.modDB:Flag(nil, 'IgniteToChaos')
  local eff = I.eff; if O and I.hiteff > 0 and not toChaos then eff = I.eff * O.hiteff / I.hiteff end -- exposure of the oil comes from the set that throws it
  local base = K * 3 * heat * eff
  local r = { eff = eff, I = I, O = O, def = d, def2 = d2, K = K, rate = I.mag and K / (0.2 * I.mag), n = n,
    A = base * (n * I.F * danger + 1.5 * oilF), A1 = base * (1 * I.F * danger + 1.5 * oilF), B = base * n * I.F * danger + 1.5 * oilF * eff, inc = base * n * I.F * danger, oil = base * 1.5 * oilF }
  return r
end
function SETCFG(cfg) for k, v in pairs(cfg) do if v == "nil" then build.configTab.input[k] = nil else build.configTab.input[k] = v end end; build.configTab:BuildModList(); REFRESH() end
local function gemInst(name)
  local gd; for _, d in pairs(data.gems) do if d.name == name then gd = d; break end end
  if not gd then error("no gem " .. name) end
  return { level = gd.naturalMaxLevel or 1, quality = 0, count = 1, enabled = true, enableGlobal1 = true, enableGlobal2 = true, gemId = gd.id, nameSpec = gd.name, skillId = gd.grantedEffectId, gemData = gd, statSet = { }, statSetCalcs = { } }
end
GEMINST = gemInst
function SUPPORTS(skill, names) local g = build.skillsTab.socketGroupList[gidx(skill)]; for i = #g.gemList, 2, -1 do g.gemList[i] = nil end; for _, n in ipairs(names) do g.gemList[#g.gemList + 1] = gemInst(n) end; build.skillsTab:ProcessSocketGroup(g) end
function GETSUPPORTS(skill) local r = {}; for i, x in ipairs(build.skillsTab.socketGroupList[gidx(skill)].gemList) do if i > 1 then r[#r+1] = x.nameSpec end end return r end
function SKILLLEVEL(skill, lvl, q) local x = build.skillsTab.socketGroupList[gidx(skill)].gemList[1]; if lvl then x.level = lvl end; if q then x.quality = q end; build.skillsTab:ProcessSocketGroup(build.skillsTab.socketGroupList[gidx(skill)]) end
function ADDSKILL(name, lvl, q, sup) local x = gemInst(name); x.level = lvl or x.level; x.quality = q or 0; local g = { label = "", enabled = true, gemList = { x }, mainActiveSkill = 1, mainActiveSkillCalcs = 1, set1 = true, set2 = true, set3 = true }; for _, n in ipairs(sup or {}) do g.gemList[#g.gemList + 1] = gemInst(n) end; table.insert(build.skillsTab.socketGroupList, g); build.skillsTab:ProcessSocketGroup(g); return #build.skillsTab.socketGroupList end
function REMOVESKILL(name) local i = gidx(name); if i then table.remove(build.skillsTab.socketGroupList, i) end end
function EQUIP(slot, raw) local tab = build.itemsTab; if not raw or raw == "" then tab.slots[slot]:SetSelItemId(0) else local it = new("Item"):Item(raw); it:NormaliseQuality(); it:BuildAndParseRaw(); tab:AddItem(it, true); tab.slots[slot]:SetSelItemId(it.id) end; tab:PopulateSlots() end
function RAW(slot) local it = build.itemsTab.items[build.itemsTab.slots[slot].selItemId]; return it and it.raw end
function OILGROUND() local g = build.skillsTab.socketGroupList[gidx("Oil Grenade") or 0]; if g then local x = g.gemList[1]; x.statSet = { OilGrenadePlayer = 2 }; x.statSetCalcs = { OilGrenadePlayer = 2 }; build.skillsTab:ProcessSocketGroup(g) end end
OILGROUND()
return {}
`;
// OILGROUND() selects stat set 2 of Oil Grenade, the Oil Ground part (100% physical to fire): the source of the 150%
export const BOSS = { enemyIsBoss: 'Pinnacle', conditionEnemyFireExposure: true, multiplierWitheredStackCount: 10, conditionUsingFlask: true, enemyDistance: 40, conditionEnemyIgnited: true };
export async function prep(pob, xml, cfg = BOSS) { await pob.ask({ op: 'load', xml, name: 'x' }); await pob.ask({ op: 'eval', code: LUA2 }); if (cfg) await pob.ask({ op: 'config', config: cfg, brief: true }); }
export const lua = (pob, code) => pob.ask({ op: 'eval', code: 'local build = ...\n' + code });
export const ev = (pob, opt = {}) => lua(pob, `REFRESH(); return EVAL(nil, { heat = ${!!opt.heat}, n = ${opt.n ?? 'nil'} })`);
export const f0 = (x) => x == null ? '-' : Math.round(x).toLocaleString('en-US');
export const line = (r) => `A ${f0(r.A)} (n=1 ${f0(r.A1)}) B ${f0(r.B)} | inc ${f0(r.inc)} oil ${f0(r.oil)} | Finc ${f0(r.I.F)} x${r.n} mag ${r.I.mag?.toFixed(3)} rate ${r.rate?.toFixed(2)} eff ${r.eff.toFixed(3)} | Foil ${f0(r.O?.F)} cd ${r.O?.cd?.toFixed(2)} r ${r.O?.radius} | Life ${f0(r.def.Life)} Ward ${f0(r.def.Ward)} EHP ${f0(r.def.TotalEHP)}/${f0(r.def2?.TotalEHP)} phys ${f0(r.def.PhysicalMaximumHitTaken)} ele ${f0(Math.min(r.def.FireMaximumHitTaken, r.def.ColdMaximumHitTaken, r.def.LightningMaximumHitTaken))} chaos ${f0(r.def.ChaosMaximumHitTaken)} arm ${f0(r.def.Armour)} res ${r.def.FireResist}/${r.def.ColdResist}/${r.def.LightningResist}/${r.def.ChaosResist} | Str ${r.def.Str}/${r.def.ReqStr} Dex ${r.def.Dex}/${r.def.ReqDex} Int ${r.def.Int}/${r.def.ReqInt} Sp ${r.def.SpiritUnreserved}/${r.def.Spirit}`;
// oil: weapon set that throws Oil Grenade; Incendiary Shot and Rapid Shot use the other set
export const setFlags = (xml, oil) => xml.replace(/<Skill ([^>]*)>(\s*<Gem [^>]*nameSpec="([^"]+)")/g, (m, a, b, n) => { const set = (x) => `<Skill ${a.replace(/set1="[^"]*"/, `set1="${x === 1}"`).replace(/set2="[^"]*"/, `set2="${x === 2}"`)}>${b}`; return n === 'Oil Grenade' ? set(oil) : n === 'Incendiary Shot' || n === 'Rapid Shot' ? set(3 - oil) : m; });
