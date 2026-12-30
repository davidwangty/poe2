// Boss fight of the poison Blade Vortex: Viper's Bite impales and turns regular poisons into necrotic ones, Blade Vortex extracts impales into blades, blades poison.
// c = { vb: attacks/s, vbImp: impales per attack, conv: 'A' | 'B', limit, serp: { n, dps }, ex: extractions/s, k: impales per extraction, xs: chance of one more, H: hits per blade, rate: hits/s per blade, maxBlades,
//       pb: dps of ONE base blade poison (no 500 %, no impale bonus), enh: 6, addl: 1 (+100 % per additional impale), dur, durS, man: { n, rate, summon, life, ward }, rep: impales/s, maxImp, ward: { max, regen }, hitB: damage of a blade hit, life, start: channel start s, end: channel end s, x: start channelling at this many impales, stop: stop below this many, minVb }
export function sim(c, T = 30, dt = 0.01) {
  let t = 0; const maxImp = c.maxImp ?? 20; let imp = c.imp0 ?? 0; const blades = []; let reg = [], nec = []; const mans = []; let ward = c.ward?.max ?? 1e9; let fest = []; const fr = { imp: 0, man: 0, rep: 0 };
  let mode = 'vb', next = 0, vbCount = 0, total = 0, kill = null, sumN = 0, blN = 0, bitesT = 0, chanT = 0, extr = 0, nBl = 0, nSum = 0, waste = 0, uses = 5, cd = 0, peak = 0; const log = [];
  const addImp = (n) => { if (n < 0) { const k = Math.min(imp, -n); imp -= k; if (k > 0 && (reg.length || nec.length)) for (let i = 0; i < Math.round(k); i++) fest.push(t + 8); if (fest.length > 20) fest = fest.slice(-20); return; } const a = Math.min(n, maxImp - imp); imp += a; waste += n - a; };
  const summon = () => { if (!c.man || uses < 1 || ward < c.man.ward || mans.length >= c.man.n) return; uses--; ward -= c.man.ward; mans.push({ end: t + c.man.life, next: t + 1 / c.man.rate }); nSum++; };
  const mark = {}; for (; t < T; t += dt) { if (c.marks) for (const m of c.marks) if (mark[m] == null && t >= m) mark[m] = total;
    if (c.ward) ward = Math.min(c.ward.max, ward + c.ward.regen * dt); cd += dt; if (cd >= (c.man?.summon ?? 0.5)) { cd = 0; uses = Math.min(5, uses + 1); }
    for (let i = mans.length - 1; i >= 0; i--) { const m = mans[i]; if (t >= m.end) { mans.splice(i, 1); continue; } if (t >= m.next) { m.next += 1 / c.man.rate; fr.man += c.man.hit ?? 1; if (fr.man >= 1) { fr.man--; addImp(1); } } }
    if (c.rep) { fr.rep += c.rep * dt; if (fr.rep >= 1) { fr.rep--; addImp(1); } }
    // player
    if (t >= next) { if (mode === 'vb') { vbCount++; bitesT++; // strike: impales, converts, serpent
        addImp(c.vbImp); summon(); if (reg.length) { reg.sort((a, b) => b.d - a.d); const take = c.conv === 'A' ? reg.length : Math.min(reg.length, c.limit); for (const p of reg.splice(0, take)) nec.push({ d: p.d, end: t + c.dur }); }
        for (let i = 0; i < (c.serp?.n || 0); i++) nec.push({ d: c.serp.dps, end: t + c.durS + 0.2 });
        if ((imp >= c.x || vbCount >= (c.maxVb ?? 99)) && vbCount >= (c.minVb ?? 1) && imp >= c.k) { mode = 'bv'; next = t + 1 / c.vb + (c.start ?? 0.25); vbCount = 0; } else next = t + 1 / c.vb; }
      else { // one extraction
        chanT++; if (imp >= 1) { const want = c.k + (c.xs || 0) * 1; const k = Math.min(imp, want); imp -= k; extr += k; const poisoned = reg.length || nec.length; if (blades.length < (c.maxBlades ?? 50)) { blades.push({ left: c.H, k, enh: poisoned ? c.enh : 1, next: t + 0.4 }); nBl++; } if (poisoned) for (let i = 0; i < Math.round(k); i++) { fest.push(t + 8); } if (fest.length > 20) fest = fest.slice(-20); summon(); }
        if (imp < (c.stop ?? 1) || (c.maxCh && chanT >= c.maxCh)) { mode = 'vb'; next = t + 1 / c.ex + (c.end ?? 0.2); chanT = 0; } else next = t + 1 / c.ex; } }
    // blades
    for (let i = blades.length - 1; i >= 0; i--) { const b = blades[i]; if (t >= b.next) { b.next += 1 / c.rate; b.left--; const mult = 1 + (b.k - 1) * c.addl; total += (c.hitB || 0) * mult; if (Math.random() < (c.pc ?? 1)) reg.push({ d: c.pb * b.enh * mult, end: t + c.dur }); if (b.left <= 0) blades.splice(i, 1); } }
    // poisons
    fest = fest.filter((e) => e > t); const fm = 1 + 0.02 * Math.min(20, fest.length); reg = reg.filter((p) => p.end > t); nec = nec.filter((p) => p.end > t); let d = 0; for (const p of nec) d += p.d; if (reg.length <= c.limit) for (const p of reg) d += p.d; else { reg.sort((a, b) => b.d - a.d); for (let i = 0; i < c.limit; i++) d += reg[i].d; }
    d *= fm; total += d * dt; peak = Math.max(peak, d); sumN += nec.length * dt; blN += blades.length * dt; if (c.life && kill == null && total >= c.life) kill = t; if (c.trace && Math.abs(t * 2 - Math.round(t * 2)) < dt) log.push([t.toFixed(1), Math.round(d / 1e4), nec.length, reg.length, blades.length, Math.floor(imp), mans.length, Math.round(ward)]);
  }
  return { dps: total / T, kill, nec: sumN / T, blades: blN / T, bites: bitesT / T, extr: extr / T, newBlades: nBl / T, waste, peak, summons: nSum / T, log, mark: mark, total };
}
// best switching points for a fight
export function best(c, T = 30, key = (r) => r.dps) { let b = null; for (const x of [3, 6, 9, 12, 15, 18, 20, 22]) for (const stop of [1, 3, 6]) for (const maxCh of [2, 4, 8, 14, 99]) for (const maxVb of [1, 2, 3, 5, 99]) { if (x <= stop) continue; const r = sim({ ...c, x, stop, maxCh, maxVb }, T, 0.02); const v = key(r); if (!b || v > b.v) b = { v, r, x, stop, maxCh, maxVb }; } return b; }
