// How many bases pass the value filter, as white, magic and rare, per tier: node tools/value-filter/count.mjs [--share 0.1] [--min 1,2,3,5]
// Counts kinds of bases with a known price, not drops. Items: T15 map, unidentified, not corrupted, no extra sockets.
import { parse, firstMatch } from '../dev/filter-sim.mjs';
import { buildFilter } from './build.mjs';
import { inputs } from './update.mjs';
import { classOf } from './validate.mjs';
import { key, steps } from './survey.mjs';
import { JEWELLERY } from './lib.mjs';

export function count(all, { share, min } = {}) {
  const u = all.config.unidentified; const m = min ?? null;
  const config = { ...all.config, unidentified: { ...u, shareOfWhite: share ?? u.shareOfWhite, minExalted: m ? { jewellery: m, large: m } : u.minExalted } };
  const blocks = parse(buildFilter({ ...all, config }).text);
  const priced = all.bases.filter((b) => all.prices[key(b.name, steps(b)[0][0])]?.est != null);
  const show = (b, Rarity, ItemLevel, t) => firstMatch(blocks, { AreaLevel: 80, StackSize: 1, Quality: 0, Sockets: 0, Corrupted: false, Mirrored: false, Identified: false, Class: classOf(b.class), BaseType: b.name, Rarity, ItemLevel, ...(t > 1 ? { UnidentifiedItemTier: t } : {}) })?.show ?? true;
  const groups = { jewellery: priced.filter((b) => JEWELLERY.includes(b.class)), large: priced.filter((b) => !JEWELLERY.includes(b.class)) };
  return Object.fromEntries(Object.entries(groups).map(([g, l]) => [g, { of: l.length, ...Object.fromEntries([82, 81, 80].map((lv) => [lv, { white: l.filter((b) => show(b, 'Normal', lv)).length, magic: [1, 2, 3, 4, 5].map((t) => l.filter((b) => show(b, 'Magic', lv, t)).length), rare: [1, 2, 3, 4, 5].map((t) => l.filter((b) => show(b, 'Rare', lv, t)).length) }])) }]));
}

if (process.argv[1]?.endsWith('count.mjs')) {
  const arg = (n) => { const i = process.argv.indexOf(n); return i < 0 ? undefined : process.argv[i + 1]; };
  const all = inputs(); const mins = (arg('--min') ?? '').split(',').filter(Boolean).map(Number);
  for (const min of mins.length ? mins : [undefined]) {
    const r = count(all, { share: arg('--share') && +arg('--share'), min }); console.log(`minimum ${min ?? JSON.stringify(all.config.unidentified.minExalted)} ex`);
    for (const [g, x] of Object.entries(r)) for (const lv of [82, 81, 80]) console.log(`  ${g} ${lv}: of ${x.of} | white ${x[lv].white} | magic T1-5 ${x[lv].magic.join(' ')} | rare T1-5 ${x[lv].rare.join(' ')}`);
  }
}
