// the upgrade order at Lv 80, each step on top of the one before. Start: the points and gems of the Lv 80 character with the cheap armour of the Lv 65 one
import { build, pct, read, row, start, textOf, wear } from './dm.mjs';
const A = build('A'), B = build('B'), C = build('C'), RARES = ['Helmet', 'Body Armour', 'Gloves', 'Boots', 'Ring 1', 'Ring 2'], p = await start();
const bare = (t) => t.split('\n').filter((l) => !/\{rune\}|^\s*Rune:/.test(l)).join('\n').replace(/Implicits: \d+/, 'Implicits: 0'), anoint = (t, n) => n ? t.replace(/Allocates [A-Za-z ]+/, `Allocates ${n}`) : t.split('\n').filter((l) => !/Allocates/.test(l)).join('\n').replace(/Implicits: (\d+)/, (m, n2) => `Implicits: ${n2 - 1}`);
const ammy = textOf(B, 'Amulet'); let x = B, last; for (const s of RARES) x = wear(x, s, textOf(A, s)); x = wear(wear(x, 'Weapon 1', bare(textOf(B, 'Weapon 1'))), 'Amulet', anoint(ammy, ''));
const step = async (n) => { const o = await read(p, x); console.log(`${n}: ${last ? pct(o, last) + ' · ' : ''}${row(o)}`); last = o; };
await step('0 cheap armour, bow without runes'); x = wear(x, 'Weapon 1', textOf(B, 'Weapon 1')); await step('1 two runes in the bow'); x = wear(x, 'Amulet', ammy); await step('2 anoint Agile Succession');
for (const s of RARES) x = wear(x, s, textOf(B, s)); await step('3 better armour and rings'); x = wear(x, 'Weapon 1', textOf(C, 'Weapon 1')); await step('4 runeforged bow'); x = wear(x, 'Amulet', anoint(ammy, 'Fervour')); await step('5 anoint Fervour');
last = null; x = C; await step('Lv 95'); x = wear(C, 'Amulet', anoint(textOf(C, 'Amulet'), 'Fervour')); await step('Lv 95 with Fervour');
const well = x.replace(/Jewel Two\s+Ruby[\s\S]*?<\/Item>/, 'Heart of the Well\nDiamond\nLevelReq: 0\nImplicits: 0\nGain 9% of Damage as Extra Cold Damage\n2% increased Attack Speed\n4% increased chance to inflict Ailments\n21% increased Exposure Effect\n</Item>').replace('Rarity: RARE\nHeart', 'Rarity: UNIQUE\nHeart'); if (well === x) throw Error('no second jewel'); x = well; await step('Heart of the Well instead of the second jewel');
p.close();
