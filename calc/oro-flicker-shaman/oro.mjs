// Oro's Sacrifice flicker Shaman: three sample characters (builds/A = Lv 65, B = Lv 92, C = Lv 95) and the boss they are measured against.
//   import { start, read, row } from './oro.mjs'
// The boss: pinnacle boss, 50% elemental resistance, ignited, 2 metres away. The character: full rage, 3 Sacrificial Flames, all three kinds of charges.
// PoB keeps rage and flames fixed. In the game both must build up, see the cases in stages.mjs.
import fs from 'node:fs'; import { startPob } from '../../tools/pob-headless/pob.mjs';
export const start = startPob, SK = 'Infernal Step';
export const CF = { enemyIsBoss: 'Pinnacle', enemyDistance: 20, conditionFullLife: false, conditionLowLife: false, multiplierSacrificialFlame: 3, multiplierRage: 99, useFrenzyCharges: true, useEnduranceCharges: true, usePowerCharges: true, conditionUsedWarcryRecently: true, conditionEnemyIgnited: true, conditionEnemyShocked: false };
export const xmlOf = (k) => fs.readFileSync(new URL(`./builds/${k}.xml`, import.meta.url), 'utf8');
/** text of the item in a slot, as the sample character wears it */
export const textOf = (k, slot) => { const x = xmlOf(k), id = x.match(new RegExp(`<Slot [^>]*itemId="(\\d+)"[^>]*name="${slot}"`))[1]; return x.match(new RegExp(`<Item id="${id}"[^>]*>([\\s\\S]*?)</Item>`))[1].replace(/<ModRange[^>]*\/>/g, '').replace(/&apos;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, '&').split('\n').map((l) => l.trim()).filter(Boolean).join('\n'); };
/** swaps passives in the tree of a build: out of the list, into the list */
export const nodes = (xml, out, into) => xml.replace(/(<Spec [^>]*nodes=")([^"]+)/, (t, a, l) => a + l.split(',').filter((n) => !out.includes(+n)).concat(into.map(String)).join(',')).replace(/<URL>[\s\S]*?<\/URL>/, '');
/** reads one build: config on top of CF, gear = { slot: item text }, sup = supports of Infernal Step */
export async function read(p, xml, { cfg = {}, gear = {}, sup } = {}) {
  await p.ask({ op: 'load', xml }); for (const [slot, item] of Object.entries(gear)) await p.ask({ op: 'equip', slot, item });
  if (sup) await p.ask({ op: 'setgems', skill: SK, supports: sup });
  await p.ask({ op: 'config', config: { ...CF, ...cfg } }); return (await p.ask({ op: 'skill', skill: SK })).output;
}
const n = (v) => Math.round(v);
export const row = (o) => `dps ${n(o.CombinedDPS)} speed ${o.Speed.toFixed(2)} ehp ${n(o.TotalEHP)} life ${n(o.Life)} es ${n(o.EnergyShield)} hit ${['Physical', 'Fire', 'Cold', 'Lightning', 'Chaos'].map((t) => n(o[t + 'MaximumHitTaken'])).join('/')} res ${[o.FireResist, o.ColdResist, o.LightningResist, o.ChaosResist].join('/')}`;
export const pct = (o, b) => `dps ${n(o.CombinedDPS)} (${((o.CombinedDPS / b.CombinedDPS - 1) * 100).toFixed(0)}%) ehp ${n(o.TotalEHP)} (${((o.TotalEHP / b.TotalEHP - 1) * 100).toFixed(0)}%)`;
export const STAGES = [['A', 65], ['B', 92], ['C', 95]];
