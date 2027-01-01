// Shared build-aware weighted routing used by BOTH the static SVG (render-tree.mjs)
// and the interactive tree data (export-interactive-tree.mjs), so the two can never disagree.
export const isUnallocatableMastery = (n) => !n || n.k === 5;
// nodes that open only after others are taken (l = all the ids it needs), e.g. the 197 nodes of the Oracle's The Unseen Path
export const isLocked = (graph, id, have) => (graph[id]?.l ?? []).some((x) => !have.has(x));

// Weighted Dijkstra from ANY allocated node to targetId:
// synergistic small passives (cost 0.72) < +Attribute (1.0) < travel through notables (1.15) < dead off-build smalls (1.38).
export function weightedPathFromSet(graph, allocated, targetId, synergyRe, ovMap) {
  if (allocated.has(targetId)) return [targetId];
  const dist = new Map();
  const prev = new Map();
  const pq = [];
  for (const id of allocated) {
    dist.set(id, 0);
    prev.set(id, null);
    pq.push({ id, d: 0 });
  }
  const nodeCost = (id) => {
    if (id === targetId) return 0.5;
    const n = graph[id];
    const ov = ovMap?.[id];
    const text = `${ov?.en || n?.n || ''} ${(ov?.linesEn || []).join(' ')}`;
    if (/^Attribute$/i.test(n?.n || '')) return 1.0;
    if (n?.k >= 1) return 1.15;
    if (synergyRe && synergyRe.test(text)) return 0.72;
    return 1.38;
  };
  while (pq.length) {
    let bi = 0;
    for (let i = 1; i < pq.length; i++) if (pq[i].d < pq[bi].d) bi = i;
    const { id: cur, d: curD } = pq.splice(bi, 1)[0];
    if (curD > dist.get(cur)) continue;
    if (cur === targetId) {
      const res = [];
      let p = targetId;
      while (p !== null) { res.push(p); p = prev.get(p); }
      return res.reverse();
    }
    for (const nb of graph[cur]?.e ?? []) {
      if (isUnallocatableMastery(graph[nb]) || isLocked(graph, nb, allocated)) continue;
      const nd = curD + nodeCost(nb);
      if (nd < (dist.get(nb) ?? Infinity)) {
        dist.set(nb, nd);
        prev.set(nb, cur);
        pq.push({ id: nb, d: nd });
      }
    }
  }
  return null;
}

// Ordered routing with optional weapon-set targets (PoE2 weapon set passive points).
// t.ws = 1 | 2 routes from (main ∪ that weapon set) and allocates new nodes into that set only;
// t.ws unset = main tree. A node allocated in both weapon sets costs 1 point in each (scope 3).
// t.nodes = exact node ids for this target in the order they are taken (from the headless PoB optimizer): no routing, every node must touch one that is already allocated.
// A class start in t.nodes is the second start of the Pathfinder (Path of the Sorceress / Warrior, SECOND_START in weapon-sets.mjs): it costs no point and later nodes may hang on it.
// Builds without ws targets produce exactly the same result as plain sequential weightedPathFromSet.
export function routeTargets(graph, startId, targets, synergyRe, ovMap) {
  const main = new Set([startId]);
  const wsSet = { 1: new Set(), 2: new Set() };
  const scope = new Map([[startId, 0]]);
  const starts = [startId];
  const order = []; // { id, t, step, start? } — first allocation of each node, in routing order; a second class start costs no point, so it does not raise the step
  let step = 0;
  const edges = []; // { a, b, t, step }
  const seenEdges = new Set();
  let points = 0;
  for (const t of targets) {
    const ws = t.ws === 1 || t.ws === 2 ? t.ws : 0;
    const from = ws ? new Set([...main, ...wsSet[ws]]) : main;
    if (t.nodes) {
      for (const id of t.nodes.map(String)) {
        if (from.has(id)) continue;
        if (graph[id]?.k === 3) { main.add(id); from.add(id); scope.set(id, 0); starts.push(id); order.push({ id, t, step, start: true }); continue; }
        if (isLocked(graph, id, from)) throw new Error(`${t.name || t.id}: node ${id} (${graph[id]?.n}) is closed until ${graph[id].l.join(' and ')} is taken`);
        const a = (graph[id]?.e ?? []).find((x) => from.has(x)) ?? Object.keys(graph).find((x) => from.has(x) && graph[x].e.includes(id));
        if (!a) throw new Error(`${t.name || t.id}: node ${id} (${graph[id]?.n}) does not touch the tree yet`);
        (ws ? wsSet[ws] : main).add(id); from.add(id); points++;
        if (!scope.has(id)) { scope.set(id, ws); order.push({ id, t, step: ++step }); } else scope.set(id, 3);
        const ek = `${a < id ? `${a}|${id}` : `${id}|${a}`}|${ws}`;
        if (!seenEdges.has(ek)) { seenEdges.add(ek); edges.push({ a, b: id, t, ws, step }); }
      }
      continue;
    }
    const p = weightedPathFromSet(graph, from, t.id, synergyRe, ovMap);
    if (!p) { console.warn(`  ⚠ unreachable notable: ${t.name || t.id}`); continue; }
    for (let i = 0; i < p.length; i++) {
      const id = p[i];
      if (!from.has(id)) {
        (ws ? wsSet[ws] : main).add(id);
        points++;
        if (!scope.has(id)) { scope.set(id, ws); order.push({ id, t, step: ++step }); }
        else scope.set(id, 3);
      }
      if (i > 0) {
        const a = p[i - 1], b = p[i];
        const ek = `${a < b ? `${a}|${b}` : `${b}|${a}`}|${ws}`;
        if (!seenEdges.has(ek)) { seenEdges.add(ek); edges.push({ a, b, t, ws, step }); }
      }
    }
  }
  // where each node really hangs: 0 = main tree (also when a weapon set took it first), 1 | 2 = that set only, 3 = in both sets separately
  const modes = new Map([...scope.keys()].map((id) => [id, main.has(id) ? 0 : wsSet[1].has(id) && wsSet[2].has(id) ? 3 : wsSet[1].has(id) ? 1 : 2]));
  return { order, edges, scope, modes, points, starts, wsPoints: { main: main.size - starts.length, ws1: wsSet[1].size, ws2: wsSet[2].size } };
}
