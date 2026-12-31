// Passive points of a character with weapon sets: checks the tree and every step of a plan, and prints from which node each point is taken.
//   node tools/dev/route.mjs <build.xml | file with a PoB code>                        check the tree
//   node tools/dev/route.mjs <build> --to <id or name> …                               which kind of point reaches it, and the way
//   node tools/dev/route.mjs <build> -25971,50635 1:53941 0:35987 2:38966,61976        a plan: -refund, 0: shared, 1: weapon set I, 2: weapon set II
// Ids or names; a node that is not next to the tree gets the shortest way for that kind of point. Rules: docs/passive-point-rules.md
import fs from 'node:fs'; import path from 'node:path'; import { decodeCode } from '../lib/pob.mjs';
import { LINE, SET_LIMIT, SET_MAX, applySteps, checkTree, count, levelFor, line, links, wayTo } from '../lib/weapon-sets.mjs'; import { passives, treeGraph, versionsOf } from '../lib/passives.mjs';
const [file, ...args] = process.argv.slice(2); if (!file) { console.log(fs.readFileSync(import.meta.filename, 'utf8').split('\n').slice(0, 5).join('\n')); process.exit(1); }
const raw = fs.readFileSync(file, 'utf8').trim(), xml = raw.startsWith('<') ? raw : decodeCode(raw), graph = treeGraph(), zh = passives();
const cls = xml.match(/<Build [^>]*className="([^"]*)"/)?.[1], ov = versionsOf(cls), level = +(xml.match(/<Build [^>]*\blevel="(\d+)"/)?.[1] ?? 0);
const active = +(xml.match(/<Tree [^>]*activeSpec="(\d+)"/)?.[1] ?? 1), spec = [...xml.matchAll(/<Spec [\s\S]*?<\/Spec>/g)][active - 1]?.[0]; if (!spec) { console.log('no passive tree in this file'); process.exit(1); }
const ids = (re) => (spec.match(re)?.[1] ?? '').split(',').filter(Boolean), owned = new Set(ids(/<Spec [^>]*\bnodes="([^"]*)"/)), modes = new Map([...owned].filter((i) => graph[i]).map((i) => [i, 0]));
for (const k of [1, 2]) for (const i of ids(new RegExp(`<WeaponSet${k}[^>]*\\bnodes="([^"]*)"`))) if (graph[i]) modes.set(i, k);
const startId = [...modes.keys()].find((i) => graph[i].k === 3); if (!startId) { console.log('no class start in this tree'); process.exit(1); }
const attr = {}; for (const [k, t] of [['str', '力量'], ['dex', '敏捷'], ['int', '智慧']]) for (const i of ids(new RegExp(`<AttributeOverride[^>]*\\b${k}Nodes="([^"]*)"`))) attr[i] = t;
const en = (id) => ov[id]?.en ?? graph[id]?.n ?? zh[id]?.en ?? '?', name = (id) => (graph[id]?.n === 'Attribute' ? `${attr[id] ?? '任選'}屬性點 #${id}` : `${ov[id]?.zh ?? zh[id]?.zh ?? en(id)} (${en(id)}) #${id}`);
const dir = (a, b) => ['右', '右下', '下', '左下', '左', '左上', '上', '右上'][Math.round((Math.atan2(graph[b].y - graph[a].y, graph[b].x - graph[a].x) / Math.PI) * 4 + 8) % 8];
// nearest big allocated node on a line these points can use: the only kind of landmark that may be named
const landmark = (now, from, mode) => { const ok = line(graph, startId, now, mode), seen = new Set([from]); let q = [from]; for (let d = 0; q.length; d++) { const hit = q.find((i) => [1, 2, 4].includes(graph[i].k)); if (hit) return d ? `那一點在「${name(hit)}」的 ${d} 點外` : ''; q = q.flatMap((a) => [...links(graph)[a]].filter((b) => ok.has(b) && !seen.has(b) && seen.add(b))); } return ''; };
const find = (t, mode, now) => { if (graph[t]) return t; const all = Object.keys(graph).filter((i) => [graph[i].n, ov[i]?.en, ov[i]?.zh, zh[i]?.zh].some((x) => x?.toLowerCase() === t.toLowerCase())), l = all.filter((i) => !now.has(i)); if (!l.length) { console.log(all.length ? `「${t}」已經點了：${all.map((i) => `${i} [${LINE[now.get(i)]}]`).join('、')}` : `天賦樹上沒有「${t}」，正式名稱用 node tools/dev/look.mjs "${t}" --type passive 查`); process.exit(1); } return l.map((i) => [i, wayTo(graph, startId, now, i, mode ?? 0, owned)?.path.length ?? 999]).sort((a, b) => a[1] - b[1])[0][0]; };
let bad = 0; const fail = (l) => { for (const e of l) { console.log('✗ ' + e); bad++; } }, show = (c) => `共用 ${c.shared}、第一組 ${c.set1}/${SET_LIMIT}、第二組 ${c.set2}/${SET_LIMIT}，共 ${c.total} 點，最晚 ${levelFor(c.total)} 級夠用${Math.max(c.set1, c.set2) > SET_LIMIT ? `；⚠ 超過戰役給的 ${SET_LIMIT} 點，要有終局獎勵（每組最多 ${SET_MAX}）` : ''}`;
console.log(`${cls} ${level} 級：${show(count(graph, startId, modes))}，手上應該還有 ${level - 1 + SET_LIMIT - count(graph, startId, modes).total} 點（多里亞尼的書 +2、奧爾羅斯 +1、天選之所 +1 另計）`); fail(checkTree(graph, startId, modes, { level, name }));
if (args[0] === '--to') for (const t of args.slice(1)) for (const m of [0, 1, 2]) { const id = find(t, m, modes), w = wayTo(graph, startId, modes, id, m, owned); console.log(`${m ? ' '.repeat(2) : name(id) + '\n  '}${LINE[m]}：${w ? `${w.path.length} 點，從 ${name(w.from)} [${LINE[modes.get(w.from)]}] 往${dir(w.from, w.path[0])}：${w.path.map(name).join(' → ')}` : '接不到'}`); }
else { let now = modes; for (const a of args) {
  const t = a.match(/^(-|[012]:)(.+)$/); if (!t) throw new Error(`cannot read "${a}"`); const list = t[2].split(',').map((x) => x.trim().replace(/^-/, '')); let step;
  if (t[1] === '-') step = { remove: list.map((x) => (graph[x] ? x : [...now.keys()].find((i) => [graph[i].n, ov[i]?.en, ov[i]?.zh, zh[i]?.zh].includes(x)) ?? x)) };
  else { const mode = +t[1][0], add = [], sim = new Map(now); for (const x of list) { const id = find(x, mode, sim), w = wayTo(graph, startId, sim, id, mode, owned); for (const i of w?.path ?? [id]) if (!sim.has(i)) { add.push(i); sim.set(i, mode); } } step = { mode, add }; }
  const r = applySteps(graph, startId, now, [step], { name, owned });
  for (const l of r.log) console.log(l.refund ? `退 ${name(l.refund)} [${LINE[l.mode]}]` : `點 ${name(l.add)}，用${LINE[l.mode]}點數${l.from ? `，從 ${name(l.from)} [${LINE[now.get(l.from) ?? l.mode]}] 往${dir(l.from, l.add)}${now.has(l.from) && landmark(now, l.from, l.mode)?`（${landmark(now, l.from, l.mode)}）`:''}` : ''}${l.blocked.length ? `；⛔ 不能從 ${l.blocked.map((b) => `${name(b)} [${LINE[r.modes.get(b)]}]`).join('、')} 接` : ''}｜${levelFor(l.count.total)} 級`);
  fail(r.errs); now = r.modes; }
  if (args.length) { console.log('完成後：' + show(count(graph, startId, now))); fail(checkTree(graph, startId, now, { name })); } }
console.log(bad ? `✗ ${bad} 個問題` : '✓ 沒有接錯的點'); process.exit(bad ? 1 : 0);
