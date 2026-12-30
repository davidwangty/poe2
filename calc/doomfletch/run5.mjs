// tree search in the final recommended setup: node run5.mjs <budget> <weight> <tag>; env N, LV, SV, KEEP=file:rank, SEEDS=files, PROFILE=r25
import fs from 'node:fs'; import { load, startPool, I, CR, SUP_NEW, G, M, MY, PROF } from './ev.mjs'; import { SOCK, OUT } from './search.mjs'; import { optimizeTree } from '../../tools/pob-headless/optimize.mjs';
const [budget, weight, tag = ''] = process.argv.slice(2); const N = +(process.env.N || 12), LV = +(process.env.LV || 80), SV = +(process.env.SV || 18), prof = PROF[process.env.PROFILE || 'r25'];
export const X = I.emerald(['3% increased Attack Speed', '10% increased Projectile Damage', '10% increased Damage with Bows', '9% increased Attack Damage']);
const J = { 'Jewel 31683': I.RUBY3, 'Jewel 36634': I.EMER3, 'Jewel 15438': I.SAPP3 }; for (const s of [32671, 41263, 38296, 6230]) J['Jewel ' + s] = X;
export const TARGET = { 'Weapon 1': I.bow(), Amulet: I.yoke(17), 'Ring 2': I.ringP(), Gloves: I.gloveP(undefined, '{enchant}{rune}30% increased Magnitude of Non-Damaging Ailments you inflict'), ...J };
// every travel node starts as Strength; the tree must hold enough of them to cover the Dexterity and Intelligence that the gear and gems need
export const ALLSTR = Object.fromEntries(G.filter((n) => n.attr).map((n) => [n.id, 1])); const EX = +(process.env.EXTRA || 0);
export const missing = (v) => Math.ceil(Math.max(0, v.ReqDex - EX - v.Dex) / 5.2) + Math.ceil(Math.max(0, v.ReqInt - v.Int) / 5) - Math.floor((v.Str - v.ReqStr) / 5); export const attrFit = (v) => { const m = missing(v); return m > 0 ? -0.03 * m : 0; };
const gemLv = (x, n, l) => x.replace(new RegExp('<Gem [^>]*nameSpec="' + n + '"[^>]*>', 'g'), (g) => g.replace(/ level="\d+"/, ' level="' + l + '"')); export const XF = (x) => { x = CR(x); for (const [n, l] of (process.env.GEMS || '').split(',').filter(Boolean).map((y) => y.split(':'))) x = gemLv(x, n, l); return x; };
if (process.argv[1].endsWith('run5.mjs')) {
  const top = JSON.parse(fs.readFileSync('toptrees.json')); const ids = new Set(G.map((n) => n.id)); const start = M.start;
  const ban = [...G.filter((n) => /while moving/i.test((n.s || []).join(' ')) && /damage/i.test((n.s || []).join(' '))).map((n) => n.id), 5227, 30456, 17955, 29527];
  const seeds = [{ n: 'user', seed: [...MY.main, ...MY.w1] }, ...Object.entries(top).map(([n, t]) => ({ n, seed: t.nodes.filter((x) => ids.has(x[0]) && x[0] !== start && x[1] !== 2).map((x) => x[0]) }))];
  for (const f of (process.env.SEEDS || '').split(',').filter(Boolean)) for (const r of JSON.parse(fs.readFileSync(OUT + f)).slice(0, 10)) seeds.push({ n: f.slice(0, 6) + ':' + r.n.slice(0, 8), seed: r.nodes });
  let keep = []; if (process.env.KEEP) { const [f, k] = process.env.KEEP.split(':'); keep = JSON.parse(fs.readFileSync(OUT + f))[+k].nodes; }
  const pool = await startPool(N); await Promise.all(pool.workers.map(async (w) => { await load(w, { level: LV, sv: SV, sup: SUP_NEW, xmlf: XF, strip: true, tri: true, gear: TARGET, cfg: prof, attrs: ALLSTR }); }));
  const t0 = Date.now(); let all = [];
  const go = async (jobs, kicks) => { const res = await pool.run(jobs, async (w, j, i) => { const r = await optimizeTree(w, { graph: G, budget: +budget, seed: j.seed.filter((x) => !ban.includes(x)), ws2: MY.w2, ban, keep, weight: +weight, kicks, rand: i * 13 + 7, minSockets: 3, sockets: SOCK, maxCut: 14, keys: ['Str', 'ReqStr', 'Dex', 'ReqDex', 'Int', 'ReqInt'], adjust: attrFit }); console.log(((Date.now() - t0) / 1000).toFixed(0) + 's', j.n.slice(0, 30).padEnd(30), r.nodes.length, Math.round(r.dps / 1e3) + 'k', Math.round(r.ehp), r.score.toFixed(4)); return { n: j.n, ...r }; });
    for (const r of res) if (!r.error && !all.some((x) => x.nodes.length === r.nodes.length && x.nodes.every((y) => r.nodes.includes(y)))) all.push(r); else if (r.error) console.log('ERR', r.error.slice(0, 300)); all.sort((a, b) => b.score - a.score); fs.writeFileSync(OUT + `N-${budget}-${weight}${tag}.json`, JSON.stringify(all.slice(0, 20))); console.log('--- best', all[0].score.toFixed(4), Math.round(all[0].dps), Math.round(all[0].ehp)); };
  const unions = (k, c) => { const l = []; for (let i = 0; i < Math.min(k, all.length); i++) for (let j = i + 1; j < Math.min(k, all.length); j++) l.push({ n: `(${i}+${j})`, seed: [...new Set([...all[i].nodes, ...all[j].nodes])] }); return l.slice(0, c); };
  await go(seeds, 0); await go(unions(7, N * 2), 0); await go(unions(7, N), 1);
  const b = all[0]; console.log('BEST', b.n, b.dps, b.ehp); console.log(b.nodes.map((i) => M.byId.get(i)).filter((n) => n.t !== 'Normal').map((n) => n.n + (n.t === 'Socket' ? ' ' + n.id : '')).join(', ')); pool.close(); process.exit(0);
}
