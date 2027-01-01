// the three stages of the guide: against the boss, in a map, and what each ailment on the boss adds
import { build, pct, read, row, start } from './dm.mjs';
const p = await start(); const S = { conditionEnemyShocked: true }, H = { conditionEnemyChilled: true }, I = { conditionEnemyIgnited: true };
for (const [k, lv] of [['A', 65], ['B', 80], ['C', 95]]) { const x = build(k), b = await read(p, x); console.log(`Lv ${lv} boss: ${row(b)}`); console.log(`Lv ${lv} map: ${row(await read(p, x, { enemyIsBoss: 'None' }))}`); for (const [n, c] of [['shock', S], ['chill', H], ['ignite', I], ['all three', { ...S, ...H, ...I }]]) console.log(`  ${n}: ${pct(await read(p, x, c), b)}`); }
p.close();
