// Shared build-aware weighted routing used by BOTH the static SVG (render-tree.mjs)
// and the interactive tree data (export-interactive-tree.mjs), so the two can never disagree.
export const isUnallocatableMastery = (n) => !n || (n.k === 0 && /Mastery$/i.test(n.n || ''));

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
    const text = `${ov?.name || n?.n || ''} ${(ov?.stats || []).join(' ')}`;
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
      if (isUnallocatableMastery(graph[nb])) continue;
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
