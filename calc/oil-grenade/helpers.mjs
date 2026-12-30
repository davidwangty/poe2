// shared Lua helpers on top of model.mjs
export const HELP = `
function ALLOC(rem, add, mode) for _, id in ipairs(rem) do local n = build.spec.nodes[id]; if n and n.alloc then build.spec:DeallocNode(n) end end; build.spec:BuildAllDependsAndPaths(); for _, id in ipairs(add) do local n = build.spec.nodes[id]; if n and not n.alloc then build.spec.allocMode = mode or 0; build.spec:AllocNode(n) end end; build.spec.allocMode = 0; build.spec:BuildAllDependsAndPaths() end
function CHOOSE(id, eff) build.spec:SwitchVariantNode(id, eff); build.spec:BuildAllDependsAndPaths() end
function ATTR(ids, i) for _, id in ipairs(ids) do build.spec:SwitchAttributeNode(id, i) end; build.spec:BuildAllDependsAndPaths() end
function COUNT() local a, b, c, d, w1, w2 = build.spec:CountAllocNodes(); return { used = a, asc = b, sockets = d, w1 = w1, w2 = w2 } end
function BASEGEMS(skill) return build.skillsTab.socketGroupList[GIDX(skill)].gemList[1] end
function QUAL(slot, q) local it = build.itemsTab.items[build.itemsTab.slots[slot].selItemId]; it.quality = q; it:BuildAndParseRaw() end
`;
export const pct = (x, y) => (100 * (x / y - 1)).toFixed(1).replace(/^(?!-)/, '+') + '%';
export const f0 = (x) => x == null ? '-' : Math.round(x).toLocaleString('en-US');
// run a list of named cases (Lua that edits a freshly loaded build), each evaluated with and without Heat
export async function runCases(pool, prepFn, cases, luaFn) {
  const names = Object.keys(cases);
  const out = await pool.run(names, async (w, n) => { await prepFn(w); await luaFn(w, 'local build = build or ...; ' + '_G.build = build; return {}'); await luaFn(w, '_G.build = build\n' + HELP + '\nreturn {}'); const r = await luaFn(w, cases[n] + '\nREFRESH(); local a = EVAL(); local h = EVAL(nil, { heat = true }); return { a = a, h = h, c = COUNT() }'); return r; });
  return Object.fromEntries(names.map((n, i) => [n, out[i]]));
}
export const row = (n, r, b) => r.error ? `${n.padEnd(46)} ERROR ${String(r.error).slice(0, 200)}` : `${n.padEnd(46)} A ${pct(r.a.A, b.a.A)} Heat ${pct(r.h.A, b.h.A)} n1 ${pct(r.a.A1, b.a.A1)} B ${pct(r.a.B, b.a.B)} | EHP ${f0(r.a.def.TotalEHP)} ${pct(r.a.def.TotalEHP, b.a.def.TotalEHP)} Life ${f0(r.a.def.Life)} phys ${f0(r.a.def.PhysicalMaximumHitTaken)} arm ${f0(r.a.def.Armour)} chaos ${r.a.def.ChaosResist} | cd ${r.a.O?.cd?.toFixed(2)} r ${r.a.O?.radius} mana ${r.a.O?.mana}/${r.a.I?.mana} | Str ${r.a.def.Str}/${r.a.def.ReqStr} Dex ${r.a.def.Dex}/${r.a.def.ReqDex} Int ${r.a.def.Int}/${r.a.def.ReqInt} Sp ${r.a.def.SpiritUnreserved}/${r.a.def.Spirit} pts ${r.c.used}/${r.c.asc}`;
