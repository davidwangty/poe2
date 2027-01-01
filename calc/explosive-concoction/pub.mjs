// the published codes: every stage saved from PoB, loaded again and read. Writes out/codes.json and prints the line of the codes page
import fs from 'node:fs'; import { build, read, row, startPob, xmlToCode } from './ec.mjs';
const S = [45, 65, 80, 97], out = {};
await Promise.all(S.map(async (s) => { const p = await startPob(); const e = await build(p, s), a = await read(p); let xml = (await p.ask({ op: 'xml' })).xml; xml = xml.replace(/<Notes>[\s\S]*?<\/Notes>|<Notes\/>/, '<Notes></Notes>');
  const code = xmlToCode(xml); const o = (await p.ask({ op: 'load', xml })).output; out[s] = { code, life: o.Life, es: o.EnergyShield, ehp: o.TotalEHP, evade: o.EvadeChance ?? o.MeleeEvadeChance, dps: o.TotalDPS, error: e };
  console.log(`Lv ${s}: built  ${row(a)}\n       loaded life ${o.Life} ES ${o.EnergyShield} EHP ${Math.round(o.TotalEHP)} phys ${Math.round(o.PhysicalMaximumHitTaken)} dps ${Math.round(o.TotalDPS)} evade ${o.EvadeChance ?? o.MeleeEvadeChance} code ${code.length}${e.length ? ` ERR ${e}` : ''}`); p.close(); }));
fs.writeFileSync(new URL('./out/codes.json', import.meta.url), JSON.stringify(out));
