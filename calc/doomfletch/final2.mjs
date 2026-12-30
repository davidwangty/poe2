// the recommended build, allocated for real: weapon sets, attributes, all requirements met
import fs from 'node:fs'; import { load, out, show, startPob, I, CR, SUP_NEW, SUP_NOW, G, M, MY, PROF, allocTree, nm, slot } from './ev.mjs'; import { TARGET, ALLSTR } from './run5.mjs'; import { skillOut } from './cycle.mjs';
const FILE = process.env.T || 'N104a.json', RANK = +(process.env.RANK || 0);
export const TR = JSON.parse(fs.readFileSync('search/' + FILE))[RANK].nodes;
export const gemLv = (x, n, l) => x.replace(new RegExp('<Gem [^>]*nameSpec="' + n + '"[^>]*>', 'g'), (g) => g.replace(/ level="\d+"/, ' level="' + l + '"'));
export const LOW = (x) => gemLv(gemLv(gemLv(CR(x), 'Engage', 6), 'Rending Dash', 9), 'Freezing Mark', 14);
export async function pickAttrs(p, main) { // smallest number of Dexterity and Intelligence picks that meets every requirement, the rest Strength
  const L = main.filter((i) => M.byId.get(i).attr); let dex = 0, int = 0, o;
  const set = async () => { const s = {}; L.forEach((id, i) => { s[id] = i < dex ? 2 : i < dex + int ? 3 : 1; }); await p.ask({ op: 'attrs', set: s, brief: true }); o = await p.ask({ op: 'eval', code: 'local b=... local o=b.calcsTab.mainOutput return {Str=o.Str,Dex=o.Dex,Int=o.Int,ReqStr=o.ReqStr,ReqDex=o.ReqDex,ReqInt=o.ReqInt,Life=o.Life,Mana=o.Mana}' }); };
  await set(); while (o.Dex < o.ReqDex && dex < L.length) { dex++; await set(); } while (o.Int < o.ReqInt && dex + int < L.length) { int++; await set(); }
  return { n: L.length, dex, int, str: L.length - dex - int, ok: o.Str >= o.ReqStr && o.Dex >= o.ReqDex && o.Int >= o.ReqInt, o };
}
if (process.argv[1].endsWith('final2.mjs')) {
  const W2 = JSON.parse(fs.readFileSync('ws2new.json')); const p = await startPob(); await load(p, { sup: SUP_NOW }); const b = await out(p); show('現在', b);
  await load(p, { sup: SUP_NEW, sv: 18, xmlf: LOW, strip: true, tri: true, gear: TARGET, attrs: ALLSTR }); await allocTree(p, TR, W2.slice(0, +(process.env.W2N || 24))); console.log(JSON.stringify(await pickAttrs(p, TR))); show('建議(目標裝備)', await out(p), b);
  p.close(); process.exit(0);
}
