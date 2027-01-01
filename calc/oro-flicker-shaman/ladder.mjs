// the order to buy, all at Lv 92: every line keeps what the lines above it bought
import { nodes, read, row, start, textOf, xmlOf } from './oro.mjs';
const p = await start(); const B = xmlOf('B'), MAJI = nodes(B, [28022, 62523], [33824, 42253]), RK = ["Rakiata's Flow", 'Ancestral Call II', 'Rageforged II', 'Elemental Armament II', 'Concentrated Area'];
const g = {}, of = (k, ...s) => Object.fromEntries(s.map((q) => [q, textOf(k, q)]));
const line = async (n, x, o) => { console.log(`${n}: ${row(await read(p, x, o))}`); console.log(`  map: dps ${Math.round((await read(p, x, { ...o, cfg: { enemyIsBoss: 'None' } })).CombinedDPS)}`); };
await line('stage B complete', B, {});
Object.assign(g, of('C', 'Weapon 2')); await line('Threaded Light 12%', B, { gear: { ...g } });
await line("Rakiata's Flow, Wisdom of the Maji", MAJI, { sup: RK, gear: { ...g } });
Object.assign(g, of('C', 'Amulet')); await line('amulet +3', MAJI, { sup: RK, gear: { ...g } });
Object.assign(g, of('C', 'Gloves', 'Ring 1')); await line('gloves with attack speed, ring with fire resistance', MAJI, { sup: RK, gear: { ...g } });
Object.assign(g, { Helmet: textOf('C', 'Helmet').replace('Rune: Greater Desert Rune', "Rune: Tzamoto's Soul Core of Ferocity").replace('+18% to Fire Resistance', '+4 to Maximum Rage') }); await line("Tzamoto's Soul Core of Ferocity", MAJI, { sup: RK, gear: { ...g } });
Object.assign(g, { 'Jewel 19598': "Rarity: UNIQUE\nHeart of the Well\nDiamond\nImplicits: 0\nGain 12% of Damage as Extra Fire Damage\nGain 12% of Damage as Extra Lightning Damage\n6% increased Stun Threshold\n5% increased Skill Effect Duration" }); await line('Heart of the Well, fire 12 and lightning 12', MAJI, { sup: RK, gear: { ...g } });
Object.assign(g, { Amulet: g.Amulet.replace('Chakra of Thought', 'Mystical Rage') }); await line('anoint Mystical Rage', MAJI, { sup: RK, gear: { ...g } });
p.close();
