// EVAL averaged over the chance to double the projectiles of merging skills (Extravagant and Esoteric Crossbow)
export const EVX = `
if EVAL ~= EVALX then local raw0 = EVAL; EVALX = function(ov, opt) local h = raw0(ov, opt); if opt and opt.n then return h end; local p = tonumber(((RAW("Weapon 1") or ""):match("(%d+)%% chance to double Projectiles of Merging"))); if p then local o2 = {}; for k, v in pairs(opt or {}) do o2[k] = v end; o2.n = 2 * h.n; local d = raw0(ov, o2); h.A = h.A + (d.A - h.A) * p / 100; h.B = h.B + (d.B - h.B) * p / 100; h.dbl = p end; return h end; EVAL = EVALX end
`;
