// Passive tree optimizer: changes one branch at a time and lets the real PoB calculation decide (no weights guessed by hand).
//   const best = await optimizeTree(pob, { graph, start, budget: 104, seed: [ids], ws2: [ids], keep: [ids], ban: [ids], weight: 0.5 });
// The pob worker must already hold the gear, gems and config, with its passives removed by { op: 'strip' }.
// Score = ln(DPS) + weight * ln(EHP): a 1% DPS gain and a (1/weight)% EHP gain count the same.
// Hard limits (attribute requirements, resistances…): keys = more outputs to read, adjust = ({ key: value }, nodeSet) => number added to the score.
// Minion builds: full = true and dpsKey = 'FullDPS' score every group marked includeInFullDPS instead of the main skill.

export function treeModel(nodes, startId) {
  const byId = new Map(nodes.map((n) => [n.id, n]));
  const start = startId ?? nodes.find((n) => n.start === 1).id;
  const usable = (id) => { const n = byId.get(id); return n && !n.lock && (n.start == null || id === start); };
  const adj = new Map(nodes.filter((n) => usable(n.id)).map((n) => [n.id, n.e.filter(usable)]));
  for (const [a, l] of adj) for (const b of l) if (!adj.get(b)?.includes(a)) adj.get(b)?.push(a);
  const connected = (set, from = start) => {
    const seen = new Set([from]); const q = [from];
    while (q.length) for (const b of adj.get(q.pop()) || []) if (set.has(b) && !seen.has(b)) { seen.add(b); q.push(b); }
    seen.delete(from); return seen;
  };
  // the nodes that lose their connection when v is removed (v included)
  const dependents = (set, v) => { const s = new Set(set); s.delete(v); const c = connected(s); return [...set].filter((x) => !c.has(x)); };
  // cheapest way from the tree to every node: cost(node) = 1 - bonus(node)
  const paths = (set, bonus, maxLen, ban) => {
    const dist = new Map([[start, 0]]), len = new Map([[start, 0]]), prev = new Map(); const q = [start];
    for (const s of set) { dist.set(s, 0); len.set(s, 0); q.push(s); }
    const done = new Set();
    while (q.length) {
      let bi = 0; for (let i = 1; i < q.length; i++) if (dist.get(q[i]) < dist.get(q[bi])) bi = i;
      const a = q.splice(bi, 1)[0]; if (done.has(a)) continue; done.add(a);
      if (len.get(a) >= maxLen) continue;
      for (const b of adj.get(a) || []) {
        if (set.has(b) || b === start || ban.has(b)) continue;
        const d = dist.get(a) + Math.max(0.05, 1 - (bonus.get(b) || 0));
        if (d < (dist.get(b) ?? Infinity) - 1e-9) { dist.set(b, d); len.set(b, len.get(a) + 1); prev.set(b, a); q.push(b); }
      }
    }
    const out = new Map();
    for (const id of dist.keys()) { if (set.has(id) || id === start) continue; const p = []; let x = id; while (x !== undefined && !set.has(x) && x !== start) { p.push(x); x = prev.get(x); } out.set(id, { path: p, from: x }); }
    return out;
  };
  return { byId, adj, start, connected, dependents, paths };
}

const rnd = (seed) => () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 2 ** 32; };

export async function optimizeTree(pob, o) {
  const m = treeModel(o.graph, o.start), w = o.weight ?? 0.5, ban = new Set(o.ban || []), keep = new Set(o.keep || []), ws2 = o.ws2 || [];
  const maxLen = o.maxLen ?? 8, log = o.log || (() => {}), rand = rnd(o.rand ?? 1);
  // minSockets: the build needs that many jewel sockets from the list (e.g. for a set of jewels that only work together)
  const penalty = (s) => { if (!o.minSockets) return 0; const have = o.sockets.filter((x) => s.has(x)).length; return Math.max(0, o.minSockets - have) * (o.socketValue ?? 0.12); };
  const keys = [o.dpsKey || 'TotalDPS', 'TotalEHP', ...(o.keys || [])];
  const cache = new Map(); let evals = 0;
  const key = (s) => [...s].sort((a, b) => a - b).join(',');
  const evalMany = async (sets) => {
    const miss = []; const ids = sets.map(key);
    ids.forEach((k, i) => { if (!cache.has(k)) { cache.set(k, null); miss.push([k, sets[i]]); } });
    for (let i = 0; i < miss.length; i += 200) {
      const part = miss.slice(i, i + 200);
      const r = await pob.ask({ op: 'trees', trees: part.map(([, s]) => ({ main: [...s], ws2 })), keys, full: o.full });
      r.list.forEach((x, j) => cache.set(part[j][0], x)); evals += part.length;
    }
    return ids.map((k, i) => { const v = cache.get(k), [d, e] = v; const extra = o.adjust ? o.adjust(Object.fromEntries(keys.map((x, j) => [x, v[j]])), sets[i]) : 0; return { dps: d, ehp: e, s: Math.log(Math.max(d, 1)) + w * Math.log(Math.max(e, 1)) - penalty(sets[i]) + extra }; });
  };
  const one = async (s) => (await evalMany([s]))[0];
  const minus = (s, l) => { const r = new Set(s); for (const x of l) r.delete(x); return r; };
  const plus = (s, l) => new Set([...s, ...l]);
  // seed: only the connected part counts
  let S = m.connected(new Set([...(o.seed || []), ...keep]));
  for (const k of keep) if (!S.has(k)) { const p = m.paths(S, new Map(), 60, new Set()).get(k); if (!p) throw new Error('cannot reach ' + k); S = plus(S, p.path); }
  let cur = await one(S);
  let best = S.size <= o.budget ? { S, ...cur } : { S: null, s: -Infinity }; // a seed over the budget never counts as a result
  const removable = (s) => { const l = []; for (const v of s) { const d = m.dependents(s, v); if (d.some((x) => keep.has(x)) || d.length > (o.maxCut ?? 16)) continue; l.push({ v, d }); } return l; };
  const bonus = new Map();
  const kicks = o.kicks ?? 3; let kick = 0; const tabu = new Map();
  const until = o.seconds ? Date.now() + o.seconds * 1000 : Infinity;
  for (let it = 0; it < (o.maxIter ?? 200) && (Date.now() < until || !best.S); it++) { // seconds: stop early and return the best tree so far
    const rem = removable(S); const rv = await evalMany(rem.map((r) => minus(S, r.d)));
    rem.forEach((r, i) => { r.loss = cur.s - rv[i].s; });
    if (S.size > o.budget) { // over budget: drop the branch that costs least per point
      const r = rem.filter((x) => x.d.length <= S.size - o.budget + 3).sort((a, b) => a.loss / a.d.length - b.loss / b.d.length)[0] || rem.sort((a, b) => a.loss / a.d.length - b.loss / b.d.length)[0];
      S = minus(S, r.d); cur = await one(S); continue;
    }
    const free = o.budget - S.size;
    // value of single nodes near the tree, used only to pick the better of two equally long paths
    const near = [...m.paths(S, new Map(), maxLen, ban).keys()].filter((id) => !m.byId.get(id).attr);
    const nv = await evalMany(near.map((id) => plus(S, [id])));
    const perPoint = Math.max(0.002, rem.map((r) => r.loss / r.d.length).sort((a, b) => a - b)[Math.floor(rem.length / 4)] || 0.005);
    near.forEach((id, i) => bonus.set(id, Math.min(0.9, (nv[i].s - cur.s) / perPoint * 0.5)));
    const tab = new Set([...ban, ...[...tabu].filter(([, u]) => u > it).map(([x]) => x)]);
    const P = m.paths(S, bonus, maxLen, tab);
    const adds = [...P].filter(([id]) => !m.byId.get(id).attr).map(([id, p]) => ({ id, ...p }));
    const av = await evalMany(adds.map((a) => plus(S, a.path)));
    adds.forEach((a, i) => { a.gain = av[i].s - cur.s; });
    const cands = [];
    const good = adds.filter((a) => a.gain > 1e-4);
    for (const a of good) {
      if (a.path.length <= free) cands.push({ est: free > 6 ? a.gain / a.path.length : a.gain, set: () => plus(S, a.path) });
    }
    if (!cands.length || free <= 6) {
      const cheap = rem.sort((x, y) => x.loss / x.d.length - y.loss / y.d.length).slice(0, 60);
      for (const a of good) for (let i = 0; i < cheap.length; i++) {
        const r = cheap[i]; if (r.d.includes(a.from)) continue;
        if (r.d.length + free >= a.path.length) { if (a.gain > r.loss - 0.02) cands.push({ est: a.gain - r.loss, set: () => plus(minus(S, r.d), a.path) }); continue; }
        for (let j = i + 1; j < Math.min(cheap.length, 30); j++) {
          const q = cheap[j]; if (q.d.includes(a.from) || q.d.some((x) => r.d.includes(x)) || r.d.length + q.d.length + free < a.path.length) continue;
          if (a.gain > r.loss + q.loss - 0.01) cands.push({ est: a.gain - r.loss - q.loss, set: () => plus(minus(S, [...r.d, ...q.d]), a.path) });
        }
      }
    }
    cands.sort((a, b) => b.est - a.est);
    const sets = cands.slice(0, 60).map((c) => m.connected(c.set())).filter((s) => s.size <= o.budget && [...keep].every((k) => s.has(k)));
    const cv = await evalMany(sets);
    let bi = -1; cv.forEach((c, i) => { if (c.s > cur.s + 1e-4 && (bi < 0 || (free > 6 ? cands[i].est > cands[bi].est : c.s > cv[bi].s))) bi = i; });
    if (bi >= 0) { S = sets[bi]; cur = cv[bi]; if (cur.s > best.s && S.size <= o.budget) best = { S, ...cur }; continue; }
    if (S.size <= o.budget && cur.s > best.s) best = { S, ...cur };
    log(`  local optimum ${Math.round(cur.dps)} / ${Math.round(cur.ehp)} (score ${cur.s.toFixed(4)}, best ${best.s.toFixed(4)}, ${evals} evals)`);
    if (kick++ >= kicks) break;
    // kick: cut random branches (about 12-24 points) and block them for a while, then refill
    S = best.S ?? S; let cut = 0; const target = 12 + Math.floor(rand() * 13); tabu.clear();
    while (cut < target) { const l = removable(S).filter((r) => r.d.length >= 2 && r.d.length <= 14); if (!l.length) break; const r = l[Math.floor(rand() * l.length)]; for (const x of r.d) if (rand() < 0.6) tabu.set(x, it + 12); S = minus(S, r.d); cut += r.d.length; }
    cur = await one(S);
  }
  if (!best.S || best.S.size > o.budget || m.connected(best.S).size !== best.S.size) throw new Error('no valid tree found within the budget');
  return { nodes: [...best.S], dps: best.dps, ehp: best.ehp, score: best.s, evals };
}
