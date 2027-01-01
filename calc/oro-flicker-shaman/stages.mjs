// the three stages of the guide: against the boss, in a map, and what each missing condition costs
import { pct, read, row, STAGES, start, xmlOf } from './oro.mjs';
// a worn charm takes 40 spirit away (Sacred Flow). The text has no effect line, so PoB counts only the lost slot
const CHARM = 'Rarity: NORMAL\nStone Charm\nImplicits: 0';
const p = await start(); const CASES = { '1 flame': { multiplierSacrificialFlame: 1 }, '2 flames': { multiplierSacrificialFlame: 2 }, 'rage 0': { multiplierRage: 0 }, 'rage 30': { multiplierRage: 30 }, 'boss shocked': { conditionEnemyShocked: true }, 'boss within 1 metre': { enemyDistance: 10 }, '1 flame, rage 0, no charges': { multiplierSacrificialFlame: 1, multiplierRage: 0, useFrenzyCharges: false, useEnduranceCharges: false, usePowerCharges: false } };
for (const [k, lv] of STAGES) { const x = xmlOf(k), b = await read(p, x); console.log(`Lv ${lv} boss: ${row(b)}`); console.log(`Lv ${lv} map: ${row(await read(p, x, { cfg: { enemyIsBoss: 'None' } }))}`);
  for (const [n, cfg] of Object.entries(CASES)) console.log(`  ${n}: ${pct(await read(p, x, { cfg }), b)}`);
  console.log(`Lv ${lv} with a Ruby Charm worn and not running: ${row(await read(p, x, { gear: { 'Charm 1': CHARM } }))}`); }
p.close();
