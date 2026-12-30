// helpers for the plan on the user's real tree
import fs from 'node:fs'; import { HELP } from './helpers.mjs'; import { userSeed } from './sa.mjs'; const S = '.';
import { EVX } from './evalx.mjs';
export const PLAN = HELP + EVX + `
-- direct change of the tree: t = { [mode] = { rem = {...}, add = {...} } }
function TREEEDIT(t) for mode, x in pairs(t) do for _, id in ipairs(x.rem or {}) do local n = build.spec.nodes[id]; assert(n and n.alloc, "not allocated " .. id); n.alloc = false; n.allocMode = nil; build.spec.allocNodes[id] = nil end end
  for mode, x in pairs(t) do for _, id in ipairs(x.add or {}) do local n = build.spec.nodes[id]; assert(n and not n.alloc, "already allocated " .. id); n.alloc = true; n.allocMode = mode; build.spec.allocNodes[id] = n; if n.isAttribute then build.spec:SwitchAttributeNode(id, 1) end end end; build.spec:BuildAllDependsAndPaths() end
function TREELIST() local r = {}; for id, n in pairs(build.spec.allocNodes) do if not n.ascendancyName and n.type ~= "ClassStart" and not n.isQuestReward then r[#r+1] = { id = id, m = n.allocMode or 0, a = n.isAttribute and n.dn or nil } end end return r end
local function att() local o = build.calcsTab.mainOutput; return o.Str, o.Dex, o.Int end
-- keeps Dex at the requirement and the highest attribute high: converts travel nodes, prefers to keep what the user has
function FITATTR(dexMin) REFRESH(); local d, s = {}, {}; for id, n in pairs(build.spec.allocNodes) do if n.isAttribute then if n.dn == "Dexterity" then d[#d+1] = id else s[#s+1] = id; if n.dn ~= "Strength" then build.spec:SwitchAttributeNode(id, 1) end end end end; table.sort(d); table.sort(s); local toS, toD = 0, 0
  REFRESH(); local _, x = att(); while x < dexMin and #s > 0 do build.spec:SwitchAttributeNode(table.remove(s), 2); toD = toD + 1; build.spec:BuildAllDependsAndPaths(); REFRESH(); _, x = att() end
  while #d > 0 do local id = table.remove(d); build.spec:SwitchAttributeNode(id, 1); build.spec:BuildAllDependsAndPaths(); REFRESH(); _, x = att(); if x < dexMin then build.spec:SwitchAttributeNode(id, 2); build.spec:BuildAllDependsAndPaths(); REFRESH(); break end; toS = toS + 1 end; return toS, toD end
function COLOURS() local m = build.calcsTab.mainEnv.modDB.multipliers; return (m.RedSupportGems or 0) .. "/" .. (m.GreenSupportGems or 0) .. "/" .. (m.BlueSupportGems or 0) end
`;
export const treeEdit = (file, i) => { const lab = JSON.parse(fs.readFileSync(`${S}/${file}`, 'utf8'))[i].lab; const u = new Map(userSeed()), t = new Map(lab); const e = { 0: { rem: [], add: [] }, 1: { rem: [], add: [] }, 2: { rem: [], add: [] } }; for (const [id, m] of u) if (t.get(id) !== m) e[m].rem.push(id); for (const [id, m] of t) if (u.get(id) !== m) e[m].add.push(id); return e; };
export const editLua = (e) => `TREEEDIT({ ${Object.entries(e).map(([m, x]) => `[${m}] = { rem = {${x.rem.join(',')}}, add = {${x.add.join(',')}} }`).join(', ')} })`;
