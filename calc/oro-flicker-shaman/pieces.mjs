// what the character loses without one piece, and the supports for the boss and for maps
import { nodes, pct, read, STAGES, start, textOf, xmlOf } from './oro.mjs';
const p = await start(); const rare = (n, b, r, mods) => `Rarity: RARE\n${n}\n${b}\nSockets: S\nRune: ${r[0]}\nImplicits: 1\n{enchant}{rune}${r[1]}\n${mods.join('\n')}`;
const L = ['Greater Storm Rune', '+18% to Lightning Resistance'], C = ['Greater Glacial Rune', '+18% to Cold Resistance'], F = ['Greater Desert Rune', '+18% to Fire Resistance'];
const focus = rare('Orb', 'Woven Focus', L, ['+60 to maximum Energy Shield']), hat = rare('Hood', 'Vermeil Circlet', C, ['+60 to maximum Energy Shield', '+12 to all Attributes']), coat = rare('Coat', 'Silk Robe', F, ['+40 to maximum Energy Shield', '+40% to Fire Resistance']);
for (const [k, lv] of STAGES) { const x = xmlOf(k), b = await read(p, x); console.log(`Lv ${lv}`); const t = async (n, o) => console.log(`  ${n}: ${pct(await read(p, x, o), b)}`);
  await t('without Crown of Eyes', { gear: { Helmet: hat } }); await t('without Threaded Light', { gear: { 'Weapon 2': focus } }); await t('without Cloak of Flame', { gear: { 'Body Armour': coat } });
  const noGem = (g) => x.replace(/<Skill [\s\S]*?<\/Skill>/g, (m) => m.includes(`nameSpec="${g}"`) ? '' : m);
  console.log(`  granted skill at level 13: ${pct(await read(p, x.replace(/Level \d+ Infernal Step/, 'Level 13 Infernal Step')), b)}`);
  for (const g of ['Charge Regulation', ...(k === 'A' ? [] : ['Berserk'])]) console.log(`  without ${g}: ${pct(await read(p, noGem(g)), b)}`);
  if (k !== 'C') console.log(`  without Turning of the Seasons: ${pct(await read(p, nodes(x, [28022, 62523], [])), b)}`);
  if (k !== 'A') for (const n of ['none', 'Mystical Rage', 'Flare']) await t(`anoint ${n} instead of Chakra of Thought`, { gear: { Amulet: n === 'none' ? textOf(k, 'Amulet').replace(/\n[^\n]*Allocates[^\n]*/, '').replace('Implicits: 1', 'Implicits: 0') : textOf(k, 'Amulet').replace('Chakra of Thought', n) } });
  if (k !== 'A') for (const s of ['Gloves', 'Amulet']) await t(`${s} without melee levels`, { gear: { [s]: textOf(k, s).split('\n').filter((l) => !/Level of all Melee/.test(l)).join('\n') } }); }
const RF = 'Rageforged II', EA = 'Elemental Armament II', CA = 'Concentrated Area', CC = 'Close Combat II', FP = 'Fire Penetration II', RA = 'Rapid Attacks II', MA = 'Magnified Area II', AC = 'Ancestral Call II', RK = "Rakiata's Flow";
for (const [k, sets] of [['A', [[RF, EA, CA, CC, RA], [RF, EA, MA, CC, RA]]], ['B', [[FP, RF, EA, CA, CC], [RA, RF, EA, CA, CC], [RA, RF, EA, MA, CC]]], ['C', [[RK, AC, RF, EA, CA], [RA, RF, EA, CA, CC], [RA, RF, EA, MA, CC]]]]) for (const sup of sets) { const x = xmlOf(k), o = await read(p, x, { sup }), m = await read(p, x, { sup, cfg: { enemyIsBoss: 'None' } }); console.log(`${k} ${sup.join(' + ')}: boss ${Math.round(o.CombinedDPS)} map ${Math.round(m.CombinedDPS)}`); }
p.close();
