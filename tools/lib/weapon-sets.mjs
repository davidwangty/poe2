// Rules of the weapon set passive points, used by the guide validator, tools/dev/route.mjs and the tests. Text version: docs/passive-point-rules.md
// mode of an allocated node: 0 = shared (both weapon sets), 1 = weapon set I only, 2 = weapon set II only, 3 = taken in both sets separately (guide trees)
export const SET_LIMIT = 24; // from the campaign (12 books of 2)
export const SET_MAX = 27; // with the endgame rewards: 2 from Doryani's book, 1 from Olroth (kb/03-campaign/acts-1-to-6-checklist.md)
export const POINTS_MAX = 28; // the same plus the passive point of the Halls of the Chosen: points that do not come from levels
export const LINE = ['共用', '第一組', '第二組', '兩組各一點'];
export const isGlobal = (n) => n?.k === 2 || n?.k === 4; // keystones and jewel sockets are always shared
export const canUse = (mode, m) => m === 0 || (mode > 0 && (m === mode || m === 3)); // may a point of kind `mode` continue from a node of kind `m`?
const closed = (n) => !n || n.k === 3 || n.k === 5;

const cache = new WeakMap();
export function links(graph) {
  if (cache.has(graph)) return cache.get(graph);
  const m = {}; for (const i in graph) for (const e of graph[i].e ?? []) { (m[i] ??= new Set()).add(String(e)); (m[e] ??= new Set()).add(i); }
  cache.set(graph, m); return m;
}
// ascendancy passives of the Pathfinder that open a second class start ("可以從…的起點配置天賦") and give 4 passive points, 5 with the small passive in front of them: passive id → id of that start
export const SECOND_START = { 12795: '54447', 57253: '47175' };
export const given = (startId) => 5 * (starts(startId).length - 1); // points that the second start gives
const starts = (startId) => [].concat(startId).map(String); // startId = one id, or the class start first and then the second one
// ids that hang on a class start for points of this kind
export function line(graph, startId, modes, mode) {
  const L = links(graph), seen = new Set(starts(startId)), q = [...seen];
  while (q.length) for (const b of L[q.pop()] ?? []) if (!seen.has(b) && modes.has(b) && canUse(mode, modes.get(b))) { seen.add(b); q.push(b); }
  return seen;
}
/** The passive tree of a PoB file: class, level, taken nodes and the weapon set of each. */
export function readTree(xml, graph) {
  const active = +(xml.match(/<Tree [^>]*activeSpec="(\d+)"/)?.[1] ?? 1), spec = [...xml.matchAll(/<Spec [\s\S]*?<\/Spec>/g)][active - 1]?.[0] ?? '';
  const ids = (re) => (spec.match(re)?.[1] ?? '').split(',').filter(Boolean), owned = new Set(ids(/<Spec [^>]*\bnodes="([^"]*)"/)), modes = new Map([...owned].filter((i) => graph[i]).map((i) => [i, 0]));
  for (const k of [1, 2]) for (const i of ids(new RegExp(`<WeaponSet${k}[^>]*\\bnodes="([^"]*)"`))) if (graph[i]) modes.set(i, k);
  const first = [...modes.keys()].find((i) => graph[i].k === 3), second = Object.keys(SECOND_START).filter((i) => owned.has(i)).map((i) => SECOND_START[i]);
  return { cls: xml.match(/<Build [^>]*className="([^"]*)"/)?.[1], level: +(xml.match(/<Build [^>]*\blevel="(\d+)"/)?.[1] ?? 0), spec, ids, owned, modes, startId: first && second.length ? [first, ...second] : first };
}
export function count(graph, startId, modes) {
  const c = [0, 0, 0], from = starts(startId); for (const [id, m] of modes) { if (from.includes(id) || !graph[id]) continue; if (m === 3) { c[1]++; c[2]++; } else c[m]++; }
  return { shared: c[0], set1: c[1], set2: c[2], total: c[0] + Math.max(c[1], c[2]) };
}
// level at which this many points are there without any endgame reward
export const levelFor = (total) => Math.max(1, total - SET_LIMIT + 1);

// every broken rule of a finished tree, as text
export function checkTree(graph, startId, modes, { level, name = (id) => `${id} ${graph[id]?.n ?? ''}` } = {}) {
  const errs = [], ok = [0, 1, 2].map((m) => line(graph, startId, modes, m)), all = line(graph, startId, new Map([...modes].map(([i]) => [i, 0])), 0);
  for (const [id, m] of modes) {
    if (!graph[id] || starts(startId).includes(id)) continue;
    if (m && isGlobal(graph[id])) { errs.push(`${name(id)}: a keystone or jewel socket cannot be a point of weapon set ${m}`); continue; }
    const need = m === 3 ? [1, 2] : [m];
    for (const k of need) if (!ok[k].has(id)) errs.push(`${name(id)} [${LINE[m]}]: ${all.has(id) ? `only connected through a line that ${LINE[k]} points cannot use` : 'not connected to the class start'}`);
  }
  const c = count(graph, startId, modes);
  for (const k of [1, 2]) if (c[`set${k}`] > SET_MAX) errs.push(`weapon set ${k} has ${c[`set${k}`]} points, the most there can be is ${SET_MAX}`);
  const most = level - 1 + POINTS_MAX + given(startId);
  if (level && c.total > most) errs.push(`${c.total} points, but level ${level} gives ${most} at most`);
  return errs;
}

// the nodes that must be taken before the game opens this one. owned = allocated nodes that are not in the graph (ascendancy)
const missingKeys = (node, modes, owned) => (node.l ?? []).map(String).filter((x) => !modes.has(x) && !owned?.has(x));

// shortest way to a node for one kind of point: { from, path } or null. from = the allocated node where it starts
export function wayTo(graph, startId, modes, target, mode, owned) {
  target = String(target); if (mode && isGlobal(graph[target])) return null;
  const L = links(graph), from = line(graph, startId, modes, mode), prev = new Map([...from].map((i) => [i, null])); let q = [...from];
  while (q.length) {
    const next = [];
    for (const a of q) for (const b of L[a] ?? []) {
      if (prev.has(b) || modes.has(b) || closed(graph[b]) || (mode && isGlobal(graph[b])) || missingKeys(graph[b], modes, owned).length) continue;
      prev.set(b, a); next.push(b);
      if (b === target) { const path = [b]; let c = a; while (!from.has(c)) { path.unshift(c); c = prev.get(c); } return { from: c, path }; }
    }
    q = next;
  }
  return null;
}

// carries out steps [{ remove: [ids] } | { mode, add: [ids] }] one node at a time, in the order they are clicked
export function applySteps(graph, startId, modes, steps, opt = {}) {
  const now = new Map(modes), errs = [], log = [], L = links(graph), name = opt.name ?? ((id) => `${id} ${graph[id]?.n ?? ''}`);
  for (const s of steps) {
    for (const id of (s.remove ?? []).map(String)) {
      if (!now.has(id)) { errs.push(`refund ${name(id)}: it is not allocated`); continue; }
      const was = now.get(id), before = checkTree(graph, startId, now, { name }); now.delete(id);
      const lost = checkTree(graph, startId, now, { name }).filter((e) => !before.includes(e) && !e.startsWith(name(id)));
      if (lost.length) errs.push(`refund ${name(id)}: cuts off ${lost.length} node(s), first: ${lost[0]}`);
      log.push({ refund: id, mode: was, count: count(graph, startId, now) });
    }
    for (const id of (s.add ?? []).map(String)) {
      const m = isGlobal(graph[id]) ? 0 : s.mode;
      if (now.has(id)) { errs.push(`${name(id)} is already allocated [${LINE[now.get(id)]}]`); continue; }
      if (closed(graph[id])) { errs.push(`${name(id)} cannot be allocated`); continue; }
      const keys = missingKeys(graph[id], now, opt.owned); if (keys.length) { errs.push(`${name(id)} is locked in the game until ${keys.map(name).join(' and ')} is taken`); continue; }
      if (s.mode && isGlobal(graph[id])) errs.push(`${name(id)}: a keystone or jewel socket cannot be a point of weapon set ${s.mode}`);
      const own = line(graph, startId, now, m), near = [...L[id] ?? []].filter((b) => now.has(b)), from = near.find((b) => own.has(b)), blocked = near.filter((b) => !own.has(b));
      if (!from) errs.push(`${name(id)} with a ${LINE[m]} point: ${blocked.length ? `it only touches ${blocked.map((b) => `${name(b)} [${LINE[now.get(b)]}]`).join(', ')}` : 'it touches no allocated node'}`);
      now.set(id, m); const c = count(graph, startId, now); log.push({ add: id, mode: m, from, blocked, count: c });
      for (const k of [1, 2]) if (m === k && c[`set${k}`] > SET_MAX) errs.push(`${name(id)}: weapon set ${k} would have ${c[`set${k}`]} points, the most there can be is ${SET_MAX}`);
    }
  }
  return { modes: now, errs, log };
}
