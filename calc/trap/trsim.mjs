// Impale / extraction simulation for the trap Infiltrator, boss alone, no walls (one dart of a volley can hit it).
// c = { aps, cdr, traps: [{ name, base, uses, impales, stored, hit, extract, prio, extra(sub-hits) }], dart: { hit, extract, cd, uses }, ll: { beams, rate, max, hit } | null, limit, rearm, scrap, stealth }
// stored = damage kept by ONE impale of that trap (already with all magnitude bonuses), hit = mitigated own hit, val = damage per stored point when extracted
export function sim(c, T = 60, seeds = 20) {
  const acc = { total: 0, own: 0, ext: 0, dart: 0, nExt: 0, nImp: 0, waste: 0, casts: {}, trig: 0, kill: [] };
  for (let s = 1; s <= seeds; s++) {
    let seed = s * 7919; const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 2 ** 32; };
    const chance = (p) => Math.floor(p) + (rnd() < p - Math.floor(p) ? 1 : 0);
    let t = 0; const q = []; const push = (at, f) => { let i = q.length; while (i && q[i - 1].at > at) i--; q.splice(i, 0, { at, f }); };
    const imp = []; const max = c.maxImp ?? 20; let dmg = 0; let dead = null; const add = (x, k) => { dmg += x; acc[k] += x; if (c.life && dead == null && dmg >= c.life) dead = t; };
    const extract = (n) => { for (let i = 0; i < n && imp.length; i++) { let b = 0; for (let j = 1; j < imp.length; j++) if (imp[j] > imp[b]) b = j; const v = imp.splice(b, 1)[0]; add(v * c.val, 'ext'); acc.nExt++; } };
    // dart traps: own cooldown
    let dUses = c.dart ? c.dart.uses : 0, dNext = 0; const lls = []; let llUses = 8, llNext = 0;
    const llBeam = (l) => { if (l.left <= 0) return; l.left--; add(c.ll.hit, 'dart'); extract(1 + chance(c.xExtra || 0)); if (l.left > 0) push(t + 1 / c.ll.rate, () => llBeam(l)); else lls.splice(lls.indexOf(l), 1); };
    const dart = () => { if (!c.dart) return; if (t >= dNext) { /* refill */ } while (dUses < c.dart.uses && dNext <= t && dNext > 0) { dUses++; dNext = dUses < c.dart.uses ? dNext + c.dart.cd : 0; } if (dUses <= 0) return; dUses--; if (dNext === 0) dNext = t + c.dart.cd;
      push(t + 0.05, () => { for (let k = 0; k < (c.dart.hits ?? 1); k++) { add(c.dart.hit, 'dart'); extract(c.dart.extract + chance(c.xExtra || 0));
        if (c.ll && lls.length < c.ll.max) { while (llUses < 8 && llNext <= t && llNext > 0) { llUses++; llNext = llUses < 8 ? llNext + 0.2 : 0; } if (llUses > 0) { llUses--; if (llNext === 0) llNext = t + 0.2; const l = { left: c.ll.beams }; lls.push(l); push(t + 1 / c.ll.rate, () => llBeam(l)); } } } }); };
    const active = { n: 0 };
    const trigger = (k, re) => { acc.trig++; add(k.hit, 'own'); if (k.extract) extract(k.extract + chance(c.xExtra || 0)); for (let i = 0; i < k.impales; i++) { acc.nImp++; if (imp.length < max) imp.push(k.stored); else { let w = 0; for (let j = 1; j < imp.length; j++) if (imp[j] < imp[w]) w = j; if (c.replace !== false && imp[w] < k.stored) imp[w] = k.stored; acc.waste++; } }
      for (const b of k.bombs || []) push(t + b.at, () => { add(b.hit, 'own'); for (let i = 0; i < b.impales; i++) { acc.nImp++; if (imp.length < max) imp.push(b.stored); else { let w = 0; for (let j = 1; j < imp.length; j++) if (imp[j] < imp[w]) w = j; if (c.replace !== false && imp[w] < b.stored) imp[w] = b.stored; acc.waste++; } } });
      dart(); if (c.scrap && rnd() < c.scrap) { scraps++; if (scraps >= 4) { scraps -= 4; ord = Math.min(3, ord + 1); } }
      const r = chance(c.rearm + (k.rearm || 0)); if (!re && r > 0) { for (let i = 1; i <= r; i++) push(t + (c.rearmTime ?? 0.4) * i, () => trigger(k, true)); } else if (!re) active.n--; if (re) { active.n = Math.max(0, active.n - 0); } if (!re && r > 0) push(t + (c.rearmTime ?? 0.4) * r + 0.001, () => { active.n--; }); };
    let scraps = 0, ord = 0; let mana = c.mana?.max ?? 1e9, mt = 0; const planOn = () => c.plan && t >= c.plan.start && t < c.plan.start + c.plan.dur; const cdOf = (k) => k.base / (1 + c.cdr + (k.cdr || 0) + (planOn() ? c.plan.cdr : 0)); const st = c.traps.map((k) => ({ k, uses: k.uses, next: 0 }));
    // Shroud: enter stealth (every trap skill gets 1 use back, cooldowns stand still), lay n traps, Detonate them as an ambush
    let shNext = c.sh ? (c.sh.first ?? 0) : Infinity; acc.shroud ??= 0;
    const doShroud = () => { const S = c.sh; if (c.mana) mana -= S.mana + S.detMana; acc.shroud++; const t0 = t + S.t; let tt = t0; for (const x of st) if (x.uses < x.k.uses) { x.uses++; if (x.uses >= x.k.uses) x.next = 0; } const batch = []; let room = c.limit - active.n; const list = [...st]; while (batch.length < S.n && room > 0) { const x = list.find((y) => y.uses > 0 && (!c.mana || mana >= (y.k.cost || 0)) && !(batch.length && batch.at(-1).k === y.k && list.some((z) => z !== y && z.uses > 0 && z.k.name !== 'Shrapnel' && !batch.some((q) => q.k === z.k)))); if (!x) break; x.uses--; if (x.next === 0) x.next = tt + cdOf(x.k); if (c.mana) mana -= x.k.cost || 0; acc.casts[x.k.name] = (acc.casts[x.k.name] || 0) + 1; batch.push({ k: x.k }); active.n++; room--; tt += 1 / (c.aps * (x.k.speed || 1)); }
      const td = Math.max(tt + S.det, tt + (c.fly ?? 0.25) + (c.arm ?? 0.4)); const len = td - t0; for (const x of st) if (x.next > 0) x.next += len; shNext = t + S.cd + len; const amb = 1 + S.amb; batch.forEach((b, i) => push(td + i * 0.1, () => trigger({ ...b.k, hit: b.k.hit * amb, stored: b.k.stored * amb, rearm: (b.k.rearm || 0) + (S.dev?.[i] || 0), bombs: (b.k.bombs || []).map((q) => ({ ...q, hit: q.hit * amb, stored: q.stored * amb })) }))); push(td, act); };
    const act = () => { if (t > T) return; for (const x of st) while (x.uses < x.k.uses && x.next <= t && x.next > 0) { x.uses++; x.next = x.uses < x.k.uses ? x.next + cdOf(x.k) : 0; } if (c.mana) { mana = Math.min(c.mana.max, mana + (t - mt) * c.mana.regen); mt = t; }
      if (c.sh && t >= shNext && (!c.mana || mana >= c.sh.mana + c.sh.detMana) && active.n <= 2 && (c.sh.when ? c.sh.when(st) : true)) return doShroud(); if (active.n < c.limit + (planOn() ? c.plan.lim : 0)) for (const x of st) { let free = false; if (c.mana && mana < (x.k.cost || 0)) continue; if (x.uses <= 0) { if (ord > 0 && x.k.ord !== false) free = true; else continue; } if (free) ord--; else { x.uses--; if (x.next === 0) x.next = t + cdOf(x.k); } if (c.mana) mana -= x.k.cost || 0;
        const n = (x.k.count || 1) + (planOn() ? c.plan.extra : 0); for (let i = 0; i < n; i++) { active.n++; const hits = i === 0 || rnd() < (c.spread ?? 0.5); push(t + (c.fly ?? 0.25) + (c.arm ?? 0.4) + i * 0.05, () => { if (hits) trigger(x.k); else active.n--; }); } acc.casts[x.k.name] = (acc.casts[x.k.name] || 0) + 1; push(t + 1 / (c.aps * (x.k.speed || 1)), act); return; }
      push(t + 0.05, act); };
    push(0, act); let guard = 0; while (q.length && q[0].at <= T && guard++ < 2e5) { const e = q.shift(); t = e.at; e.f(); }
    acc.total += dmg; acc.kill.push(dead);
  }
  const n = seeds; const r = { dps: acc.total / n / T, own: acc.own / n / T, ext: acc.ext / n / T, dart: acc.dart / n / T, shroudPerS: (acc.shroud || 0) / n / T, extPerS: acc.nExt / n / T, impPerS: acc.nImp / n / T, waste: acc.waste / Math.max(1, acc.nImp), trigPerS: acc.trig / n / T, casts: Object.fromEntries(Object.entries(acc.casts).map(([k, v]) => [k, +(v / n / T).toFixed(2)])) };
  if (c.life) { const k = acc.kill.filter((x) => x != null).sort((a, b) => a - b); r.kill = k.length ? k[k.length >> 1] : null; } return r;
}
