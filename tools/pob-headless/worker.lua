-- Headless Path of Building (PoE2) worker: reads one JSON request per line on stdin, answers one JSON line per request.
-- Started by tools/pob-headless/pob.mjs with cwd = <PoB source>/src and PoB's own LuaJIT runtime, so PoB runs unmodified.
package.path = "./?.lua;../runtime/lua/?.lua;../runtime/lua/?/init.lua;" .. package.path
package.cpath = "../runtime/?.dll;" .. package.cpath
local realPrint = print
print = function() end -- PoB logs to stdout; keep stdout for answers only
ConPrintf = function() end
dofile("HeadlessWrapper.lua")
ConPrintf = function() end
local json = require("dkjson")

local KEYS = { "FullDPS", "TotalDPS", "CombinedDPS", "AverageDamage", "AverageHit", "Speed", "HitChance", "CritChance", "CritMultiplier", "TotalDotDPS", "PoisonDPS", "IgniteDPS", "BleedDPS", "ImpaleDPS", "WithPoisonDPS", "WithIgniteDPS", "WithBleedDPS",
	"TotalEHP", "Life", "EnergyShield", "Mana", "Ward", "Armour", "Evasion", "EvadeChance", "DeflectChance", "EffectiveBlockChance", "PhysicalMaximumHitTaken", "FireMaximumHitTaken", "ColdMaximumHitTaken", "LightningMaximumHitTaken", "ChaosMaximumHitTaken",
	"FireResist", "ColdResist", "LightningResist", "ChaosResist", "FireResistOverCap", "ColdResistOverCap", "LightningResistOverCap", "LifeRegenRecovery", "LifeLeechGainRate", "LifeOnHitRate", "ManaCost", "ManaRegenRecovery", "ManaLeechGainRate",
	"Str", "Dex", "Int", "ReqStr", "ReqDex", "ReqInt", "Spirit", "SpiritUnreserved", "FrenzyChargesMax", "MovementSpeedMod", "EffectiveMovementSpeedMod", "StunThreshold", "ProjectileCount", "AreaOfEffectRadius", "Cooldown", "PhysicalStoredCombinedAvg" }

local function pick(o)
	local r = { }
	for _, k in ipairs(KEYS) do
		local v = o[k]
		if type(v) == "number" and v == v and v ~= math.huge and v ~= -math.huge then r[k] = v end
	end
	if o.Minion then
		r.Minion = { }
		for _, k in ipairs({ "TotalDPS", "CombinedDPS", "AverageHit", "Speed", "Life", "EnergyShield", "TotalEHP", "CritChance", "FireResist", "ColdResist", "LightningResist", "ChaosResist" }) do
			local v = o.Minion[k]
			if type(v) == "number" and v == v and v ~= math.huge then r.Minion[k] = v end
		end
	end
	return r
end

-- One change makes PoB calculate every skill of the build, twice: for the main page and again for the Calcs page, which nobody sees here.
-- So the Calcs page is skipped, the frame is drawn on the empty notes page, and nothing is calculated a second time: 119 -> 70 ms per change.
-- Do not cut the frame down to BuildOutput: item swaps are then wrong, and only sometimes. tests/pob-fast.test.mjs compares with POB_FRAME=1,
-- which does everything as in the window.
local FRAME = os.getenv("POB_FRAME") == "1"
local function refresh()
	build.modFlag = true
	build.buildFlag = true
	local calcs = build.calcsTab.calcs
	local full = calcs.buildOutput
	if not FRAME then
		build.viewMode = "NOTES"
		calcs.buildOutput = function(b, mode, ...) if mode == "CALCS" then return build.calcsTab.mainEnv end return full(b, mode, ...) end
	end
	local ok, err = pcall(function() runCallback("OnFrame"); if FRAME then build.calcsTab:BuildOutput() end end)
	calcs.buildOutput = full
	if not ok then error(err, 0) end
end

local function groupOf(skill)
	local list = build.skillsTab.socketGroupList
	for i, g in ipairs(list) do local a = g.gemList and g.gemList[1]; if a and a.nameSpec == skill then return i end end
	for i, g in ipairs(list) do for _, gem in ipairs(g.gemList or { }) do if gem.nameSpec == skill then return i end end end
end

local function selectSkill(req)
	if req.skill then
		local idx = groupOf(req.skill)
		if not idx then error("no socket group with gem " .. req.skill) end
		build.mainSocketGroup = idx
		local g = build.skillsTab.socketGroupList[idx]
		if req.activeSkill then g.mainActiveSkill = req.activeSkill end
	end
end

-- PoB keeps custom mods in blocks and ignores input.customMods, without a word, as soon as one block has text (every build saved with custom mods).
-- So customMods always goes into the blocks: it REPLACES the whole text. To add lines to what the build has: config = { addMods = "line\nline" }.
local function customBlocks() local tab = build.configTab; return tab, tab.configSets[tab.activeConfigSetId] end
local function ownMods()
	local tab, set = customBlocks(); local out = { }
	for _, b in ipairs(set.customModsList or { }) do if b.enabled ~= false and b.text and #b.text > 0 then out[#out + 1] = b.text end end
	return #out > 0 and table.concat(out, "\n") or tab.input.customMods or ""
end
local function setConfig(cfg)
	local tab, set = customBlocks()
	for k, v in pairs(cfg or { }) do
		if k ~= "customMods" and k ~= "addMods" then if v == json.null then tab.input[k] = nil else tab.input[k] = v end end
	end
	local text = cfg and cfg.customMods; if text == json.null then text = "" end
	if cfg and cfg.addMods then text = (text or ownMods()) .. "\n" .. cfg.addMods end
	if text then tab.input.customMods = text; set.customModsList = { { title = "Default", enabled = true, text = text } } end
	tab:BuildModList()
end

local function nodeInfo(n)
	return { id = n.id, name = n.dn or n.name, type = n.type, x = n.x, y = n.y, stats = n.sd, dist = n.pathDist, alloc = n.alloc and true or false, asc = n.ascendancyName, mode = n.allocMode }
end

local ops = { }

function ops.load(req)
	local xml = req.xml
	if req.path then local f = assert(io.open(req.path, "r")); xml = f:read("*a"); f:close() end
	loadBuildFromXML(xml, req.name or "headless")
	selectSkill(req)
	if req.config then setConfig(req.config) end
	refresh()
	return ops.info(req)
end

function ops.info(req)
	local o = build.calcsTab.mainOutput or { }
	local groups = { }
	for i, g in ipairs(build.skillsTab.socketGroupList) do
		local gems = { }
		for _, gem in ipairs(g.gemList or { }) do gems[#gems + 1] = { name = gem.nameSpec, level = gem.level, quality = gem.quality, enabled = gem.enabled, ok = gem.gemData ~= nil } end
		groups[#groups + 1] = { index = i, slot = g.slot, enabled = g.enabled, gems = gems, includeInFullDPS = g.includeInFullDPS, main = i == build.mainSocketGroup, active = g.mainActiveSkill }
	end
	local used, asc, _, sockets, ws1, ws2 = build.spec:CountAllocNodes()
	local main = used - ws1 - ws2
	return { output = pick(o), groups = req.brief and nil or groups, points = { total = main + math.max(ws1, ws2), main = main, ws1 = ws1, ws2 = ws2, sockets = sockets, asc = asc }, class = build.spec.curClassName, ascendancy = build.spec.curAscendClassName, level = build.characterLevel }
end

function ops.custom() return { mods = ownMods() } end
function ops.config(req) setConfig(req.config); refresh(); return ops.info(req) end
function ops.skill(req) selectSkill(req); refresh(); return ops.info(req) end

-- effect of every reachable unallocated node (whole path) and of removing every allocated notable (with dependants)
function ops.nodes(req)
	local calc, base = build.calcsTab:GetMiscCalculator()
	local maxd, out = req.maxDist or 8, { add = { }, remove = { } }
	local want = { Notable = true, Keystone = true, Socket = req.sockets, Normal = req.small }
	for id, n in pairs(build.spec.nodes) do
		if not n.alloc and n.path and not n.ascendancyName and want[n.type] and (n.pathDist or 1000) <= maxd then
			local set, small = { }, 0
			for _, p in pairs(n.path) do set[p] = true end
			local o = calc({ addNodes = set }, req.full)
			local r = nodeInfo(n); r.output = pick(o); out.add[#out.add + 1] = r
			r.path = { }; for _, p in ipairs(n.path) do r.path[#r.path + 1] = p.id end
			local root = n.pathRoot; r.from = root and root.id; r.line = root and root.allocMode or 0 -- line 1 or 2: only points of that weapon set can take this way
		elseif n.alloc and (n.type == "Notable" or n.type == "Keystone" or (req.small and n.type == "Normal")) then
			local set, c = { }, 0
			for _, p in pairs(n.depends or { n }) do set[p] = true; c = c + 1 end
			local o = calc({ removeNodes = set }, req.full)
			local solo = calc({ removeNodes = { [n] = true } }, req.full)
			local r = nodeInfo(n); r.output = pick(o); r.solo = pick(solo); r.dependants = c; out.remove[#out.remove + 1] = r
		end
	end
	out.base = pick(base)
	return out
end

-- arbitrary what-if: add/remove node ids (no path check), evaluated without changing the build.
-- Items are not supported here on purpose: PoB's item preview drops skills granted by other items (e.g. the parry debuff from Greentusk). Use ops.gear.
function ops.whatif(req)
	local calc, base = build.calcsTab:GetMiscCalculator()
	local res = { base = pick(base), list = { } }
	for i, c in ipairs(req.cases) do
		for k in pairs(c) do if k ~= "key" and k ~= "add" and k ~= "remove" then error("whatif: a case has only key, add and remove (node ids), not '" .. tostring(k) .. "'. For items use ops.gear", 0) end end
		local ov = { }
		if c.add then ov.addNodes = { }; for _, id in ipairs(c.add) do ov.addNodes[assert(build.spec.nodes[id], "no node " .. id)] = true end end
		if c.remove then ov.removeNodes = { }; for _, id in ipairs(c.remove) do ov.removeNodes[assert(build.spec.nodes[id], "no node " .. id)] = true end end
		res.list[i] = { key = c.key, output = pick(calc(ov, req.full)) }
	end
	return res
end

-- What do these lines give? Every case is a list of English mod lines, tried as one extra passive point on PoB's own fast calculator: about 3 ms a case
-- instead of 120 ms for ops.config. cases = { { key, lines = { "10% increased Damage", … } } }; unread = lines that PoB does not know.
-- Not for the base stats of a weapon or armour ("local" lines): use ops.gear for those.
function ops.mods(req)
	local calc, base = build.calcsTab:GetMiscCalculator()
	local res = { base = pick(base), list = { } }
	for i, c in ipairs(req.cases) do
		local list, unread, known = new("ModList"):ModList(), { }, 0
		for _, line in ipairs(c.lines) do
			local mods, extra = modLib.parseMod(line)
			if mods and not extra then known = known + 1; for _, m in ipairs(mods) do list:AddMod(modLib.setSource(m, "Custom")) end else unread[#unread + 1] = line end
		end
		local node = { id = -1, type = "WhatIf", dn = "what if", name = "what if", sd = { }, modList = list, allocMode = 0 }
		res.list[i] = { key = c.key, known = known, unread = #unread > 0 and unread or nil, output = known > 0 and pick(calc({ addNodes = { [node] = true } }, req.full)) or nil }
	end
	return res
end

-- the passive tree as a graph (current class), for route searches
function ops.graph()
	local r = { }
	for id, n in pairs(build.spec.nodes) do
		if not n.ascendancyName and n.type ~= "Mastery" and n.linked and #n.linked > 0 then
			local e = { }
			for _, l in ipairs(n.linked) do if not l.ascendancyName and l.type ~= "Mastery" then e[#e + 1] = l.id end end
			r[#r + 1] = { id = id, n = n.dn or n.name, t = n.type, s = n.sd, e = e, attr = n.isAttribute and true or nil, start = n.type == "ClassStart" and (n.alloc and 1 or 0) or nil, x = math.floor(n.x or 0), y = math.floor(n.y or 0), lock = n.unlockConstraint and true or nil }
		end
	end
	return { nodes = r, class = build.spec.curClassName }
end

-- empties the passive tree but keeps the class start, ascendancy, quest rewards and granted nodes; ops.trees then measures whole trees on the same gear
function ops.strip()
	local spec, removed = build.spec, { }
	for id, n in pairs(spec.allocNodes) do
		if n.type ~= "ClassStart" and n.type ~= "AscendClassStart" and not n.ascendancyName and not n.isQuestReward and not n.isGrantedPassive and n.linked and #n.linked > 0 then removed[#removed + 1] = n end
	end
	local ids = { }
	for _, n in ipairs(removed) do n.alloc = false; n.allocMode = nil; spec.allocNodes[n.id] = nil; ids[#ids + 1] = n.id end
	spec:BuildAllDependsAndPaths(); refresh()
	local res = ops.info(req or { }); res.removed = ids; return res
end

-- choose the attribute of travel nodes: set = { ["nodeId"] = 1 Strength | 2 Dexterity | 3 Intelligence }
function ops.attrs(req)
	for id, i in pairs(req.set) do build.spec:SwitchAttributeNode(tonumber(id), i) end
	build.spec:BuildAllDependsAndPaths(); refresh()
	return ops.info(req)
end

-- measures complete trees without changing the build: tree = { main = { ids }, ws1 = { ids }, ws2 = { ids } }. keys: outputs to return (default DPS and EHP);
-- "Minion.CombinedDPS" reads an output of the minion, full = true also fills FullDPS (all groups marked includeInFullDPS)
function ops.trees(req)
	local calc = build.calcsTab:GetMiscCalculator()
	local keys, res = req.keys or { "TotalDPS", "TotalEHP" }, { }
	for i, t in ipairs(req.trees) do
		local add, was = { }, { }
		for mode, list in pairs({ [0] = t.main or { }, [1] = t.ws1 or { }, [2] = t.ws2 or { } }) do
			for _, id in ipairs(list) do local n = assert(build.spec.nodes[id], "no node " .. id); was[n] = n.allocMode; n.allocMode = mode; add[n] = true end
		end
		local o = calc({ addNodes = add }, req.full)
		local r = { }
		for j, k in ipairs(keys) do local v; local mk = k:match("^Minion%.(.+)$"); if mk then v = o.Minion and o.Minion[mk] else v = o[k] end; r[j] = type(v) == "number" and v == v and v ~= math.huge and v or 0 end
		res[i] = r
		for n in pairs(add) do n.allocMode = was[n] end
	end
	return { list = res }
end

-- try every support gem in one socket of a group (index 2..6); returns the output for each
function ops.supports(req)
	local g = build.skillsTab.socketGroupList[req.group or build.mainSocketGroup]
	local res, names = { }, req.names
	if not names then
		names = { }
		for _, gd in pairs(data.gems) do if gd.grantedEffect and gd.grantedEffect.support and not gd.grantedEffect.hidden then names[#names + 1] = gd.name end end
	end
	local calc, base = build.calcsTab:GetMiscCalculator()
	local slot = req.slot or (#g.gemList + 1)
	local old = g.gemList[slot]
	for _, name in ipairs(names) do
		local gd = data.gems[data.gemForBaseName and data.gemForBaseName[name:lower()] or ""]
		if not gd then for _, d in pairs(data.gems) do if d.name == name then gd = d; break end end end
		if gd then
			g.gemList[slot] = { level = gd.naturalMaxLevel or 1, quality = 0, count = 1, enabled = true, enableGlobal1 = true, enableGlobal2 = true, gemId = gd.id, nameSpec = gd.name, skillId = gd.grantedEffectId, gemData = gd }
			build.skillsTab:ProcessSocketGroup(g)
			local ok, o = pcall(calc, { }, req.full)
			res[#res + 1] = { name = name, output = ok and pick(o) or nil, err = not ok and tostring(o) or nil }
		end
	end
	g.gemList[slot] = old
	build.skillsTab:ProcessSocketGroup(g)
	return { base = pick(base), slot = slot, list = res }
end

-- change the build for real (kept for later requests)
function ops.setgems(req)
	local g = build.skillsTab.socketGroupList[req.group or groupOf(req.skill)]
	for i = #g.gemList, 2, -1 do g.gemList[i] = nil end
	for _, name in ipairs(req.supports) do
		local gd; for _, d in pairs(data.gems) do if d.name == name then gd = d; break end end
		if not gd then error("no gem " .. name) end
		g.gemList[#g.gemList + 1] = { level = gd.naturalMaxLevel or 1, quality = 0, count = 1, enabled = true, enableGlobal1 = true, enableGlobal2 = true, gemId = gd.id, nameSpec = gd.name, skillId = gd.grantedEffectId, gemData = gd }
	end
	build.skillsTab:ProcessSocketGroup(g); refresh(); return ops.info(req)
end

-- mode: 0 shared, 1 weapon set I, 2 weapon set II. Stops when the game would refuse the point: a node on the line of the other weapon set, or a shared point behind a
-- weapon set line (PoB silently turns that line into shared points). Nodes on the way that are not in `add` are an error too, unless connect = true. docs/passive-point-rules.md
function ops.alloc(req)
	local spec, mode, was, named = build.spec, req.mode or 0, { }, { }
	for _, id in ipairs(req.remove or { }) do local n = spec.nodes[id]; if n and n.alloc then spec:DeallocNode(n) end end
	for id, n in pairs(spec.allocNodes) do was[id] = n.allocMode or 0 end
	for _, id in ipairs(req.add or { }) do named[id] = true end
	for _, id in ipairs(req.add or { }) do local n = spec.nodes[id]; if n and not n.alloc then spec.allocMode = mode; spec:AllocNode(n) end end
	spec.allocMode = 0
	local bad = { }
	local function say(n, text) bad[#bad + 1] = n.id .. " " .. tostring(n.dn or n.name) .. " " .. text end
	for id, n in pairs(spec.allocNodes) do
		local m = n.allocMode or 0
		if was[id] and was[id] ~= m then say(n, "was a point of weapon set " .. was[id] .. " and would become " .. m)
		elseif not was[id] and not named[id] and not req.connect then say(n, "is on the way but not in the list") end
	end
	for id in pairs(named) do
		local n = spec.nodes[id]
		if not n then bad[#bad + 1] = id .. " is not in the tree"
		elseif not n.alloc then say(n, "cannot be reached with points of kind " .. mode)
		elseif not was[id] and mode > 0 and not n.ascendancyName and (n.allocMode or 0) ~= mode then say(n, "cannot be a weapon set point") end
	end
	if #bad > 0 then error("alloc: " .. table.concat(bad, "; "), 0) end
	spec:BuildAllDependsAndPaths(); refresh(); return ops.info(req)
end

-- an empty text takes the item off
function ops.equip(req)
	if not req.item or req.item == "" then build.itemsTab.slots[req.slot]:SetSelItemId(0); build.itemsTab:PopulateSlots(); refresh(); return ops.info(req) end
	local it = new("Item"):Item(req.item); it:NormaliseQuality(); it:BuildAndParseRaw()
	build.itemsTab:AddItem(it, true); build.itemsTab.slots[req.slot]:SetSelItemId(it.id); build.itemsTab:PopulateSlots(); refresh(); return ops.info(req)
end

-- really equips every case, measures it, then restores the old gear: ALL slots, because PoB itself takes the off-hand off when a two-handed weapon comes in,
-- and the weapon set boxes of every skill, because PoB changes them for good when a skill cannot use the weapon.
-- The list of skills too: when an item that grants a skill goes, PoB removes that skill and every later one moves up, but the main skill is only a number.
-- So the main skill is remembered as the group itself. mainLost = true when the main skill came from the item that was taken off. case = { key, swaps = { { slot, item } }, supports = { names }, skillLevel }
function ops.gear(req)
	local tab, res = build.itemsTab, { list = { } }
	refresh(); res.base = pick(build.calcsTab.mainOutput)
	local worn = { }
	for name, slot in pairs(tab.slots) do worn[name] = slot.selItemId end
	local skills, sets, order = build.skillsTab, { }, { }
	local group, main = build.mainSocketGroup, build.skillsTab.socketGroupList[build.mainSocketGroup]
	for i, g in ipairs(skills.socketGroupList) do
		order[i] = g; sets[g] = { g.set1, g.set2, g.set3, g.enabled, g.mainActiveSkill, { } }
		for j, gem in ipairs(g.gemList) do sets[g][6][j] = gem end
	end
	local function findMain()
		for i, g in ipairs(skills.socketGroupList) do if g == main then return i end end
	end
	for i, c in ipairs(req.cases) do
		local lost
		local ok, err = pcall(function()
			for _, s in ipairs(c.swaps or { }) do
				local slot = assert(tab.slots[s.slot], "no slot " .. s.slot)
				if s.item then
					local it = new("Item"):Item(s.item); it:NormaliseQuality(); it:BuildAndParseRaw()
					tab:AddItem(it, true); slot:SetSelItemId(it.id)
				else slot:SetSelItemId(0) end
			end
			tab:PopulateSlots(); refresh()
			local now = findMain()
			lost = not now
			if now and now ~= build.mainSocketGroup then build.mainSocketGroup = now; refresh() end
		end)
		res.list[i] = { key = c.key, output = ok and pick(build.calcsTab.mainOutput) or nil, err = not ok and tostring(err) or nil, mainLost = lost or nil }
		if not (req.keep and i == #req.cases) then
			for _ = 1, 2 do -- twice: a slot can refuse an item while another slot is still wrong
				for name, id in pairs(worn) do local slot = tab.slots[name]; if slot and slot.selItemId ~= id then slot:SetSelItemId(id) end end
				tab:PopulateSlots()
			end
			local list = skills.socketGroupList
			for j = #list, 1, -1 do list[j] = nil end
			for j, g in ipairs(order) do
				local v = sets[g]
				list[j] = g; g.set1, g.set2, g.set3, g.enabled, g.mainActiveSkill = v[1], v[2], v[3], v[4], v[5]
				for x = math.max(#g.gemList, #v[6]), 1, -1 do g.gemList[x] = v[6][x] end
				skills:ProcessSocketGroup(g)
			end
			skills.weaponSetValidityCache = nil
			build.mainSocketGroup = group
		end
	end
	refresh()
	return res
end

-- Every unique PoB knows (middle rolls), in every slot it fits, with PoB's own quick comparison: about 4 ms each. The item it replaces is taken off,
-- its anoint and runes move to the new one. raw = item text for ops.gear, which confirms the best ones with a real swap.
-- part / parts: share the list between workers. level: highest item requirement, default the character's level.
function ops.uniques(req)
	local tab, res, names = build.itemsTab, { }, { }
	for name in pairs(main.uniqueDB.list) do names[#names + 1] = name end
	table.sort(names)
	local calc, base = build.calcsTab:GetMiscCalculator()
	for i, name in ipairs(names) do
		local db = main.uniqueDB.list[name]
		if i % (req.parts or 1) == (req.part or 0) and not db.base.flask and not db.base.charm and ((db.requirements or { }).level or 0) <= (req.level or build.characterLevel) then
			for _, slot in ipairs(tab.orderedSlots) do
				local now = tab.items[slot.selItemId]
				local open = not slot.nodeId or build.spec.allocNodes[slot.nodeId]
				if open and not slot.inactive and (now or req.empty) and tab:IsItemValidForSlot(db, slot.slotName) and not (now and now.title == db.title) then
					local ok, o, raw = pcall(function()
						local it = new("Item"):Item(db:BuildRaw(), "UNIQUE"); it:NormaliseQuality(); it:BuildAndParseRaw()
						if not slot.nodeId then tab:CopyAnointsAndAugments(it, true, true, slot.slotName) end
						return calc({ repSlotName = slot.slotName, repItem = it }), it:BuildRaw()
					end)
					res[#res + 1] = { name = db.title or name, base = db.baseName, slot = slot.slotName, old = now and now.name, raw = ok and raw or nil, output = ok and pick(o) or nil, err = not ok and tostring(o) or nil }
				end
			end
		end
	end
	-- the preview loses skills that other items grant: put every worn item back in its own slot, and where the result is not the base, do not trust the preview
	local wrong = { }
	if (req.part or 0) == 0 then
		for _, slot in ipairs(tab.orderedSlots) do
			local now = tab.items[slot.selItemId]
			if now and not now.base.flask and not now.base.charm and not slot.inactive and (not slot.nodeId or build.spec.allocNodes[slot.nodeId]) then
				local ok, o = pcall(calc, { repSlotName = slot.slotName, repItem = now })
				local function far(k) local a, b = ok and o[k] or 0, base[k] or 0; return type(a) == "number" and type(b) == "number" and math.abs(a - b) > 0.001 * math.max(1, math.abs(b)) end
				if far("CombinedDPS") or far("TotalEHP") or far("Life") or far("SpiritUnreserved") then wrong[#wrong + 1] = slot.slotName end
			end
		end
	end
	return { base = pick(base), list = res, wrong = wrong }
end

function ops.items()
	local r = { }
	for name, slot in pairs(build.itemsTab.slots) do local it = build.itemsTab.items[slot.selItemId]; if it then r[#r + 1] = { slot = name, name = it.name, raw = it.raw } end end
	return { items = r }
end

function ops.tree()
	local r = { }
	for id, n in pairs(build.spec.allocNodes) do r[#r + 1] = nodeInfo(n) end
	return { nodes = r }
end

function ops.eval(req) return assert(loadstring(req.code))(build) end
function ops.xml() return { xml = build:SaveDB("code") } end
function ops.version() return { version = launch and launch.versionNumber, tree = latestTreeVersion } end

realPrint("@@" .. json.encode({ ready = true }))
io.stdout:flush()
for line in io.lines() do
	local req = json.decode(line, 1, json.null)
	local t0 = os.clock()
	local ok, res = xpcall(function() return assert(ops[req.op], "unknown op " .. tostring(req.op))(req) end, function(e) return tostring(e) .. "\n" .. debug.traceback() end)
	local ans = ok and res or { error = res }
	ans.id = req.id; ans.ms = math.floor((os.clock() - t0) * 1000)
	realPrint("@@" .. json.encode(ans))
	io.stdout:flush()
end
