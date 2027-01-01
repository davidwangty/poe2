// the published codes: every stage saved from PoB, loaded again and read. Writes out/codes.json and prints the line of the codes page
import fs from 'node:fs'; import { build, full, row, startPob, xmlToCode } from './es.mjs';
const S = [65, 80, 97], out = {}, dir = new URL('./out/', import.meta.url); fs.mkdirSync(dir, { recursive: true });
await Promise.all(S.map(async (s) => { const p = await startPob(); const e = await build(p, s), xml = (await p.ask({ op: 'xml' })).xml.replace(/<Notes>[\s\S]*?<\/Notes>|<Notes\/>/, '<Notes></Notes>'), a = await full(p);
  const code = xmlToCode(xml), o = (await p.ask({ op: 'load', xml })).output; out[s] = { code, life: o.Life, es: o.EnergyShield, ehp: o.TotalEHP, evade: o.EvadeChance ?? o.MeleeEvadeChance, dps: o.TotalDPS, error: e };
  console.log(`Lv ${s}: built  ${row(a)}\n       loaded life ${o.Life} ES ${o.EnergyShield} EHP ${Math.round(o.TotalEHP)} phys ${Math.round(o.PhysicalMaximumHitTaken)} dps ${Math.round(o.TotalDPS)} evade ${o.EvadeChance ?? o.MeleeEvadeChance} code ${code.length}${e.length ? ` ERR ${e}` : ''}`); p.close(); }));
fs.writeFileSync(new URL('codes.json', dir), JSON.stringify(out)); process.exit(0);
