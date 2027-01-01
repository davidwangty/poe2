// what the character loses without one piece, with a bad roll, or when a condition is not met
import { build, off, pct, read, row, start, textOf, wear } from './dm.mjs';
const p = await start(); const rare = (n, b, mods) => `Rarity: RARE\n${n}\n${b}\nImplicits: 0\n${mods.join('\n')}`;
const belt = rare('Plain Belt', 'Mail Belt', ['+80 to maximum Life', '+30% to Fire Resistance', '+30% to Lightning Resistance']), ammy = rare('Plain Amulet', 'Jade Amulet', ['+80 to maximum Life', '+30 to Dexterity', '+40 to maximum Energy Shield', '20% increased Evasion Rating']);
const ALL = { conditionEnemyShocked: true, conditionEnemyChilled: true, conditionEnemyIgnited: true };
for (const [k, lv] of [['A', 65], ['C', 95]]) { const x = build(k), b = await read(p, x), q = textOf(x, 'Weapon 2'), f = textOf(x, 'Flask 1'), d = textOf(x, 'Weapon 1'); console.log(`Lv ${lv}: ${row(b)}`); const t = async (n, y, c) => console.log(`  ${n}: ${pct(await read(p, y, c), b)}`);
  const roll = (a, c) => wear(wear(x, 'Weapon 2', q.replace(/equal to \d+%/, `equal to ${a}%`)), 'Flask 1', f.replace(/\d+% increased Amount Recovered/, `${c}% increased Amount Recovered`));
  await t('life flask empty', wear(x, 'Flask 1', '')); await t('quiver 5%, flask 100%', roll(5, 100)); await t('quiver 7%, flask 125%', roll(7, 125)); await t('quiver 10%, flask 150%', roll(10, 150));
  await t("without Coward's Legacy", wear(x, 'Belt', belt)); await t('without Yoke of Suffering, no ailment', wear(x, 'Amulet', ammy)); const a = await read(p, x, ALL); console.log(`  without Yoke of Suffering, three ailments: ${pct(await read(p, wear(x, 'Amulet', ammy), ALL), a)}`);
  await t('bow without its two sockets', wear(x, 'Weapon 1', d.split('\n').filter((l) => !/\{rune\}|^\s*Rune:/.test(l)).join('\n').replace(/Implicits: \d+/, 'Implicits: 0')));
  for (const s of ['Retreat III', 'Execute III', 'Heightened Charges', 'Rage III']) await t('without ' + s, off(x, s));
  await t('no parry', x, { parryActive: false }); await t('2 frenzy charges', x, { overrideFrenzyCharges: 2 }); await t('no frenzy charge', x, { useFrenzyCharges: false }); await t('no rage', x, { multiplierRage: 0 }); await t('hit in the last 4 seconds', x, { conditionBeenHitRecently: true }); }
p.close();
