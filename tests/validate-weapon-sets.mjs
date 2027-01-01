// Weapon set passive points: the rules themselves, and every guide tree with weapon sets. Rules: docs/passive-point-rules.md
import fs from 'node:fs'; import path from 'node:path';
import { applySteps, checkTree, count, given, levelFor, wayTo } from '../tools/lib/weapon-sets.mjs'; import { routeTargets } from '../tools/lib/tree-route.mjs'; import { findStartId } from '../tools/lib/render-tree.mjs'; import { BUILDS } from '../tools/lib/build-specs.mjs';
import { treeGraph } from '../tools/lib/passives.mjs';
const R = path.resolve(import.meta.dirname, '..'); let errors = 0, n = 0; const ok = (what, pass, got) => { n++; if (!pass) { errors++; console.log(`✗ ${what}${got ? ': ' + got : ''}`); } };
// S - a - b - c        a, b shared; x (set I) hangs on b; y (set II) hangs on b; k keystone behind b; j jewel socket behind x
const N = (e, k = 0, n = 'Damage') => ({ x: 0, y: 0, k, n, e });
const g = { S: N(['a'], 3), a: N(['S', 'b']), b: N(['a', 'c', 'x', 'y', 'k']), c: N(['b']), x: N(['b', 'x2', 'j']), x2: N(['x', 'y2']), y: N(['b', 'y2']), y2: N(['y', 'x2', 'z']), z: N(['y2'], 1), k: N(['b', 'k2'], 2), k2: N(['k']), j: N(['x', 'j2'], 4), j2: N(['j']) };
const base = new Map([['S', 0], ['a', 0], ['b', 0], ['x', 1], ['y', 2]]), step = (mode, ...add) => applySteps(g, 'S', base, [{ mode, add }]).errs, e0 = (l) => l.length === 0;
ok('a correct tree passes', e0(checkTree(g, 'S', base)), checkTree(g, 'S', base)[0]);
ok('set I continues from a shared node', e0(step(1, 'c'))); ok('set II continues from a shared node', e0(step(2, 'c'))); ok('shared continues from a shared node', e0(step(0, 'c')));
ok('set I continues from its own line', e0(step(1, 'x2'))); ok('set II continues from its own line', e0(step(2, 'y2', 'z')));
ok('set I must not continue from the set II line', step(1, 'y2').length === 1); ok('set II must not continue from the set I line', step(2, 'x2').length === 1);
ok('shared must not continue from a weapon set line', step(0, 'y2').length === 1 && step(0, 'x2').length === 1);
ok('no weapon set point on a keystone or jewel socket', step(1, 'k').length > 0 && step(1, 'j').length > 0); ok('a shared keystone is fine', e0(step(0, 'k')));
ok('a jewel socket behind a weapon set line is not reachable', step(0, 'j').length === 1 && wayTo(g, 'S', base, 'j', 0) === null);
ok('the way never uses the other line', wayTo(g, 'S', base, 'z', 0) === null && wayTo(g, 'S', base, 'z', 2)?.path.join() === 'y2,z' && wayTo(g, 'S', base, 'z', 1)?.path.join() === 'x2,y2,z');
ok('a refund must not cut off a line', applySteps(g, 'S', base, [{ remove: ['b'] }]).errs.length === 1 && e0(applySteps(g, 'S', base, [{ remove: ['x'] }]).errs));
ok('a tree with a set I node behind a set II node fails', checkTree(g, 'S', new Map([...base, ['y2', 1]])).length === 1);
const locked = { ...g, b: N(['a', 'c', 'x', 'y', 'k', 'o', 't']), o: { ...N(['b']), l: ['oracle'] }, t: { ...N(['b']), l: ['c'] } }, take = (add, owned) => applySteps(locked, 'S', base, [{ mode: 0, add }], { owned }).errs;
ok('a locked node is refused', take(['o']).length === 1 && take(['t']).length === 1 && /locked in the game until/.test(take(['o'])[0]) && wayTo(locked, 'S', base, 'o', 0) === null);
ok('a node is open when its key is taken: an ascendancy node, or a point earlier in the plan', e0(take(['o'], new Set(['oracle']))) && wayTo(locked, 'S', base, 'o', 0, new Set(['oracle']))?.path.join() === 'o' && e0(take(['c', 't'])));
// a second class start (Path of the Sorceress): w hangs only on the start 54447
const two = { ...g, 54447: N(['w'], 3), w: N(['54447']) }, far = new Map([...base, ['w', 0]]);
ok('a node behind the second class start needs that start', checkTree(two, 'S', far).length === 1 && e0(checkTree(two, ['S', '54447'], far)));
ok('only the second class start gives extra points', given('S') === 0 && given(['S', '54447']) === 5);
const c = count(g, 'S', base); ok('the larger weapon set counts', c.total === 3 && levelFor(116) === 93, JSON.stringify(c));
const big = { S: N(['p0'], 3) }; for (let i = 0; i < 28; i++) big['p' + i] = N([i ? 'p' + (i - 1) : 'S']); const m = (k) => new Map([['S', 0], ...Array.from({ length: k }, (_, i) => ['p' + i, 1])]);
ok('27 points in one weapon set are possible, 28 are not', e0(checkTree(big, 'S', m(27))) && checkTree(big, 'S', m(28)).some((e) => /the most/.test(e)));
ok('more points than the level can give fail', e0(checkTree(g, 'S', base, { level: 1 })) && checkTree(big, 'S', new Map([...m(27)].map(([i]) => [i, 0]).concat([['p27', 0]])), { level: 1 }).length === 0 && checkTree({ ...big, q: N(['p27']) }, 'S', new Map([['S', 0], ...Object.keys(big).slice(1).map((i) => [i, 0]), ['q', 0]]), { level: 1 }).length === 1);

// the real trees of the guides
const graph = treeGraph(); let trees = 0;
for (const b of BUILDS) {
  const targets = b.targets; if (!targets.some((t) => t.ws)) continue; trees++;
  const startId = findStartId(graph, b.className), r = routeTargets(graph, startId, targets, b.synergyRe, {}), errs = checkTree(graph, r.starts, r.modes, { level: 100 });
  ok(`${b.slug}: weapon set lines`, !errs.length, `${errs.length} problem(s), first: ${errs[0]}`);
  // a weapon set node that a later target takes as shared (or the other set takes too) needs a refund the reader must be told about
  const said = new Set(targets.flatMap((t) => (t.relines ?? []).map(String))), turned = [...r.scope.keys()].filter((id) => r.scope.get(id) === 3 && r.modes.get(id) === 0);
  ok(`${b.slug}: line changes are declared`, turned.every((id) => said.has(id)) && [...said].every((id) => turned.includes(id)), `changes line: ${turned.join(', ') || 'none'}; relines says: ${[...said].join(', ') || 'none'}`);
}
// the mistake of 2026-12-28: the Evasion cluster of Escape Strategy (5227) touches the tree only at 18923 and 37220; with those in weapon set II nothing else reaches it
const start = findStartId(graph, 'Shadow'), own = new Map([[start, 0], ...wayTo(graph, start, new Map([[start, 0]]), '18923', 0).path.map((i) => [i, i === '18923' ? 2 : 0])]);
ok('Escape Strategy behind a weapon set II node', wayTo(graph, start, own, '5227', 2)?.from === '18923' && wayTo(graph, start, own, '5227', 1)?.path.includes('46402') !== true, JSON.stringify([wayTo(graph, start, own, '5227', 2)?.from, wayTo(graph, start, own, '5227', 1)?.path]));
ok('at least one guide tree with weapon sets was checked', trees > 0);
console.log(errors ? `weapon sets: ${errors} of ${n} checks failed` : `PASS weapon sets: ${n} checks, ${trees} guide tree(s)`); process.exit(errors ? 1 : 0);
