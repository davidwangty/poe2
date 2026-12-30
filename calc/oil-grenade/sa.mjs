// Simulated annealing over the passive tree (main + two weapon sets) on the per-node contributions measured in PoB. The results are then re-measured in PoB.
import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads'; import fs from 'node:fs'; import { fileURLToPath } from 'node:url';
const S = '.';
export function loadModel(file, o = {}) {
  const { base, nodes, m } = JSON.parse(fs.readFileSync(S + '/' + file, 'utf8')); const g = JSON.parse(fs.readFileSync(S + '/graph.json', 'utf8'));
  const start = g.nodes.find((n) => n.start === 1); const ids = nodes.map((n) => n.id).filter((id) => !nodes.find((x) => x.id === id).multi); const idx = new Map(ids.map((id, i) => [id, i])); const N = ids.length;
  const info = new Map(nodes.map((n) => [n.id, n])); const gl = new Map(g.nodes.map((n) => [n.id, n]));
  const adj = ids.map((id) => [...new Set([...(info.get(id).l || []), ...((gl.get(id) || {}).e || [])])].filter((x) => idx.has(x)).map((x) => idx.get(x)));
  for (let a = 0; a < N; a++) for (const b of adj[a]) if (!adj[b].includes(a)) adj[b].push(a);
  const s0 = start.e.filter((x) => idx.has(x)).map((x) => idx.get(x));
  const K = ['Fi', 'mag', 'rate', 'Fo', 'le', 'ho', 'ehp', 'phys', 'icd', 'area', 'life']; const V = Object.fromEntries(K.map((k) => [k, new Float64Array(N)])); const attr = new Uint8Array(N), sock = new Uint8Array(N), lock = new Uint8Array(N);
  const b = { Fi: base.I.F, n: base.I.n, mag: base.I.mag, rate: base.rate, Fo: base.O.F, le: Math.log(base.I.eff), ho: Math.log(base.O.hiteff / base.I.hiteff), ehp: Math.log(base.def.TotalEHP), phys: Math.log(base.def.PhysicalMaximumHitTaken), icd: 1 / base.O.cd, area: 0, life: base.def.Life };
  ids.forEach((id, i) => { const n = info.get(id), x = m[id]; attr[i] = n.attr; sock[i] = n.t === 'Socket' ? 1 : 0; if ((gl.get(id) || {}).lock) lock[i] = 1; if (n.t === 'Keystone' && !(o.keystones || []).includes(id)) lock[i] = 1; if ((o.ban || []).includes(id)) lock[i] = 1;
    if (x && !x.err) { V.Fi[i] = x.Fi - b.Fi; V.mag[i] = x.mag - b.mag; V.rate[i] = x.rate - b.rate; V.Fo[i] = x.Fo - b.Fo; V.le[i] = Math.log(x.effi) - b.le; V.ho[i] = Math.log(x.he) - b.ho; V.ehp[i] = Math.log(x.d.TotalEHP) - b.ehp; V.phys[i] = Math.log(x.d.PhysicalMaximumHitTaken) - b.phys; V.icd[i] = 1 / x.cd - b.icd; V.life[i] = x.d.Life - b.life; }
    if (o.condOil != null && /against (Rare|Ignited|Burning|Enemies affected|Bleeding)/.test(n.s || '')) V.Fo[i] *= o.condOil;
    if (id === 64326) V.dc = i;
    const s = n.s || ''; for (const l of s.split(' | ')) { const mm = l.match(/^(\d+)% increased (Grenade )?Area of Effect( for Attacks)?$/); if (mm) V.area[i] += +mm[1]; const e = l.match(/^(\d+)% increased Area of Effect for Attacks per Enemy you've Ignited.*up to (\d+)%/); if (e) V.area[i] += +e[2]; } });
  V.acf = new Float64Array(N); V.aci = new Float64Array(N); V.ns = -1; if (o.acc) { const ac = JSON.parse(fs.readFileSync(S + '/acc.json', 'utf8')); b.acc = ac.base.a; ids.forEach((id, i) => { const n = info.get(id); if (attr[i]) return; if (id === 40292) { V.ns = i; return; } const m = (n.s || '').match(/(\d+)% increased Accuracy Rating(?! while| against| at)/); if (m) V.aci[i] = +m[1] / 100; else if (ac.d[id]) V.acf[i] = ac.d[id]; }); }
  if (o.addLe) for (const [id, v] of Object.entries(o.addLe)) if (idx.has(+id)) V.le[idx.get(+id)] += v;
  if (o.jewel) for (let i = 0; i < N; i++) if (sock[i]) for (const k of Object.keys(o.jewel)) V[k][i] = o.jewel[k];
  return { N, ids, idx, adj, s0, V, attr, sock, lock, b, info, K };
}
export function scorer(M, o) {
  const { V, b, attr } = M; const wB = o.wB ?? 0.3, wd = o.wd ?? 0.5, heat = o.heat ?? true;
  // sums: set I (main + ws1) for the shot, set II (main + ws2) for the oil
  return (z) => {
    const mag = b.mag + z.mag, rate = b.rate + z.rate, danger = heat && z.danger ? 1.15 : 1; const Fi = (b.Fi + z.Fi) * b.n * danger, Fo = 1.5 * (b.Fo + z.Fo); const h = heat ? 2 : 1, le = b.le + z.le + b.ho + z.ho; const k = 0.6 * h * mag * rate;
    let lh = 0; if (b.acc) { const a = o.accMult * (b.acc + (o.accFlat || 0) + z.acf + (z.nimble ? 11 + (o.strGear || 0) + 5.15 * Math.max(0, z.nattr - (o.dexNodes || 0)) : 0)) * (1 + z.aci); lh = (o.wh ?? 0.8) * Math.log(Math.min(1, 1.25 * a / (a + 352.5))); }
    const A = Math.log(k * (Fi + Fo)) + le + lh, B = Math.log(k * Fi + Fo) + le + lh; const cd = 1 / (b.icd + z.icd);
    let p = 0; if (z.nattr < o.needAttr) p += 0.03 * (o.needAttr - z.nattr); if (cd > o.maxCd) p += 0.6 * (cd - o.maxCd); if (z.area < o.minArea) p += 0.006 * (o.minArea - z.area); if (z.life < (o.minLife ?? -1e9)) p += 0.0005 * (o.minLife - z.life);
    p += (o.chg || 0) * z.nw; if (o.maxNew != null && z.nw > o.maxNew) p += 0.05 * (z.nw - o.maxNew);
    return { A, B, cd, ehp: b.ehp + z.ehp, phys: b.phys + z.phys, J: (1 - wB) * A + wB * B + wd * (0.5 * (b.ehp + z.ehp) + 0.5 * (b.phys + z.phys)) - p };
  };
}
export function anneal(M, o, seed, ms) {
  let r = seed >>> 0 || 1; const rnd = () => { r ^= r << 13; r >>>= 0; r ^= r >>> 17; r ^= r << 5; r >>>= 0; return r / 4294967296; };
  const { N, adj, s0, V, attr, lock } = M; const score = scorer(M, o); const B = o.budget; // [main, ws1, ws2]
  const keep = new Set((o.keep || []).map((x) => M.idx.get(x)));
  const ul = new Int8Array(N).fill(-1); for (const [id, l] of o.user || o.seed) if (M.idx.has(id)) ul[M.idx.get(id)] = l;
  let lab = new Int8Array(N).fill(-1); for (const [id, l] of o.seed) if (M.idx.has(id)) lab[M.idx.get(id)] = l;
  const sums = (L) => { const z = { Fi: 0, mag: 0, rate: 0, Fo: 0, le: 0, ho: 0, ehp: 0, phys: 0, icd: 0, area: 0, life: 0, nattr: 0, nw: 0, danger: false, acf: 0, aci: 0, nimble: false, c: [0, 0, 0] }; for (let i = 0; i < N; i++) if (L[i] >= 0) add(z, i, L[i], 1); return z; };
  const add = (z, i, l, s) => { z.c[l] += s; if (ul[i] !== l) z.nw += s; if (l !== 2) { z.Fi += s * V.Fi[i]; z.mag += s * V.mag[i]; z.rate += s * V.rate[i]; z.le += s * V.le[i]; if (i === V.dc) z.danger = s > 0; z.acf += s * V.acf[i]; z.aci += s * V.aci[i]; if (i === V.ns) z.nimble = s > 0; } if (l !== 1) { z.Fo += s * V.Fo[i]; z.ho += s * V.ho[i]; z.icd += s * V.icd[i]; z.area += s * V.area[i]; } if (l === 0) { z.ehp += s * V.ehp[i]; z.phys += s * V.phys[i]; z.life += s * V.life[i]; if (attr[i]) z.nattr += s; } };
  const seen = new Int32Array(N); let stamp = 0; const q = new Int32Array(N);
  const prune = (L) => { // drops nodes that are not connected
    for (const pass of [0, 1, 2]) { stamp++; let h = 0, t = 0; if (pass === 0) { for (const s of s0) if (L[s] === 0) { seen[s] = stamp; q[t++] = s; } while (h < t) { const a = q[h++]; for (const x of adj[a]) if (L[x] === 0 && seen[x] !== stamp) { seen[x] = stamp; q[t++] = x; } } for (let i = 0; i < N; i++) if (L[i] === 0 && seen[i] !== stamp) L[i] = -1; }
      else { for (let i = 0; i < N; i++) if (L[i] === pass) { let ok = s0.includes(i); if (!ok) for (const x of adj[i]) if (L[x] === 0) { ok = true; break; } if (ok) { seen[i] = stamp; q[t++] = i; } } while (h < t) { const a = q[h++]; for (const x of adj[a]) if (L[x] === pass && seen[x] !== stamp) { seen[x] = stamp; q[t++] = x; } } for (let i = 0; i < N; i++) if (L[i] === pass && seen[i] !== stamp) L[i] = -1; } } };
  // a node is removable when nothing else hangs on it (all labels)
  const cutLeaves = (L, z, l) => { let best = -1, bl = Infinity; for (let i = 0; i < N; i++) { if (L[i] !== l || keep.has(i)) continue; // leaf test: at most one neighbour that depends on it
      const nb = adj[i].filter((x) => L[x] >= 0 && (L[x] === l || (l === 0) || L[x] === 0)); let leaf = false; if (l === 0 && nb.some((x) => L[x] !== 0)) { leaf = nb.filter((x) => L[x] !== 0).every((x) => adj[x].some((y) => y !== i && (L[y] === 0 || L[y] === L[x]) && conn(L, y, i))); if (!leaf) continue; }
      const same = nb.filter((x) => L[x] === 0 || L[x] === l); if (same.length <= 1 && !(l === 0 && s0.includes(i) && same.length > 0)) leaf = true; else leaf = loopSafe(L, i, l); if (!leaf) continue;
      add(z, i, l, -1); const j = score(z).J; add(z, i, l, 1); if (l === 0 && V.dc === i) z.danger = true; if (V.ns === i) z.nimble = true; const loss = -j + (rnd() * 0.0015); if (loss < bl) { bl = loss; best = i; } } return best; };
  const conn = (L, y, without) => L[y] === 0; // main neighbours stay connected, checked again by prune
  const loopSafe = (L, i, l) => { stamp++; const nb = adj[i].filter((x) => L[x] === l || L[x] === 0); // is every neighbour still connected to the start without i?
    let h = 0, t = 0; if (l === 0) { for (const s of s0) if (s !== i && L[s] === 0) { seen[s] = stamp; q[t++] = s; } while (h < t) { const a = q[h++]; for (const x of adj[a]) if (x !== i && L[x] === 0 && seen[x] !== stamp) { seen[x] = stamp; q[t++] = x; } } return nb.every((x) => seen[x] === stamp); }
    for (const x of nb) if (L[x] === l && !adj[x].some((y) => y !== i && L[y] === 0)) { // must reach main another way
      stamp++; h = 0; t = 0; q[t++] = x; seen[x] = stamp; let ok = false; while (h < t && !ok) { const a = q[h++]; for (const y of adj[a]) { if (y === i || seen[y] === stamp) continue; if (L[y] === 0) { ok = true; break; } if (L[y] === l) { seen[y] = stamp; q[t++] = y; } } } if (!ok) return false; } return true; };
  const dist = new Int32Array(N), prev = new Int32Array(N), prize = new Float64Array(N); const val = [new Float64Array(N), new Float64Array(N), new Float64Array(N)];
  const refreshVal = (z) => { const j0 = score(z).J; for (const l of [0, 1, 2]) for (let i = 0; i < N; i++) { if (lock[i]) { val[l][i] = -1; continue; } const d = z.danger, ns = z.nimble; add(z, i, l, 1); val[l][i] = score(z).J - j0; add(z, i, l, -1); z.danger = d; z.nimble = ns; } };
  const grow = (L, z, l, maxLen) => { // BFS from the tree, best prize among shortest paths, one softened extra step for value
    stamp++; let h = 0, t = 0; if (l === 0) for (const s of s0) if (L[s] < 0 && !lock[s]) { seen[s] = stamp; dist[s] = 1; prev[s] = -1; prize[s] = val[l][s]; q[t++] = s; }
    for (let i = 0; i < N; i++) if (L[i] === 0 || (l > 0 && L[i] === l)) for (const x of adj[i]) if (L[x] < 0 && !lock[x] && seen[x] !== stamp) { seen[x] = stamp; dist[x] = 1; prev[x] = -1; prize[x] = val[l][x]; q[t++] = x; }
    while (h < t) { const a = q[h++]; if (dist[a] >= maxLen) continue; for (const x of adj[a]) { if (L[x] >= 0 || lock[x]) continue; if (seen[x] !== stamp) { seen[x] = stamp; dist[x] = dist[a] + 1; prev[x] = a; prize[x] = prize[a] + val[l][x]; q[t++] = x; } else if (dist[x] === dist[a] + 1 && prize[a] + val[l][x] > prize[x] + 1e-12) { prev[x] = a; prize[x] = prize[a] + val[l][x]; } } }
    let best = -1, bs = -Infinity; const tries = 3 + Math.floor(rnd() * 25); for (let k = 0; k < tries && t; k++) { const x = q[Math.floor(rnd() * t)]; const sc = prize[x] / dist[x] + rnd() * 0.004; if (sc > bs) { bs = sc; best = x; } } return best; };
  prune(lab); let z = sums(lab); for (const l of [0, 1, 2]) while (z.c[l] > B[l]) { const i = cutLeaves(lab, z, l); if (i < 0) break; add(z, i, l, -1); lab[i] = -1; }
  let cur = score(z).J, best = cur, bestL = lab.slice(); const t0 = Date.now(); let it = 0, T = 0.03; refreshVal(z);
  while (true) { if (it % 20 === 0) { const f = (Date.now() - t0) / ms; if (f >= 1) break; const cyc = (f * (o.cycles ?? 3)) % 1; T = 0.03 * Math.pow(0.0004 / 0.03, cyc); if (it % 200 === 0) refreshVal(z); } it++;
    const L = lab.slice(); const u = rnd(); const l = u < 0.62 ? 0 : u < 0.81 ? 1 : 2;
    // sometimes cut a whole branch first
    if (rnd() < 0.35) { const c = []; for (let i = 0; i < N; i++) if (L[i] === l && !keep.has(i)) c.push(i); if (c.length) { const before = c.length; const v = c[Math.floor(rnd() * c.length)]; const old = L.slice(); L[v] = -1; prune(L); let n = 0; for (let i = 0; i < N; i++) if (old[i] >= 0 && L[i] < 0) n++; if (n > 14 || [...keep].some((x) => L[x] < 0)) L.set(old); } }
    let z2 = sums(L); let guard = 0;
    do { const x = grow(L, z2, l, 4 + Math.floor(rnd() * 8)); if (x < 0) break; let y = x; while (y >= 0) { L[y] = l; add(z2, y, l, 1); y = prev[y]; } } while (z2.c[l] < B[l] && guard++ < 12);
    let ok = true; for (const k of [0, 1, 2]) while (z2.c[k] > B[k]) { const i = cutLeaves(L, z2, k); if (i < 0) { ok = false; break; } add(z2, i, k, -1); L[i] = -1; }
    if (!ok) continue; z2 = sums(L); const j = score(z2).J; if (j > cur || rnd() < Math.exp((j - cur) / T)) { lab = L; z = z2; cur = j; if (j > best + 1e-9) { const chk = L.slice(); prune(chk); let same = true; for (let i = 0; i < N; i++) if (chk[i] !== L[i]) { same = false; break; } if (same) { best = j; bestL = L.slice(); } else { lab = chk; z = sums(chk); cur = score(z).J; } } } }
  const zz = sums(bestL); return { J: best, it, lab: [...bestL].map((l, i) => [M.ids[i], l]).filter((x) => x[1] >= 0), sc: score(zz), c: zz.c, nattr: zz.nattr, area: zz.area, nw: zz.nw };
}
if (!isMainThread) { const { file, load, o, seed, ms } = workerData; parentPort.postMessage(anneal(loadModel(file, load), o, seed, ms)); }
export const runSA = (file, load, o, ms, seeds) => Promise.all(seeds.map((seed) => new Promise((res, rej) => { const w = new Worker(fileURLToPath(import.meta.url), { workerData: { file, load, o, seed, ms } }); w.on('message', res); w.on('error', rej); })));
export const userSeed = () => JSON.parse(fs.readFileSync(S + '/alloc.json', 'utf8')).filter((x) => !x.q && !x.asc && x.t !== 'ClassStart').map((x) => [x.id, x.m]);
