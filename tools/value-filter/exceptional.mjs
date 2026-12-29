// Is a white item with an extra socket, or with more than 20% quality, worth the minimum whatever its base is?
// One question per item class: the cheapest offers of the class show what the worst base is worth. Asked again once a week.
//   node tools/value-filter/exceptional.mjs [--share 0.7] [--minutes 15] [--pace 65]
import path from 'node:path';
import { STATE, read, save, toExalted, estimate, economyNow } from './lib.mjs';
import { TradeClient, RateLimited } from './trade-client.mjs';

export const EXCEPTIONAL = path.join(STATE, 'exceptional.json');
/** filter class -> [Trade2 category, sockets that are one more than normal] (the numbers are NeverSink's) */
export const CLASSES = {
  'Body Armours': ['armour.chest', 3], Bows: ['weapon.bow', 3], Crossbows: ['weapon.crossbow', 3], Quarterstaves: ['weapon.warstaff', 3], Staves: ['weapon.staff', 3], Talismans: ['weapon.talisman', 3], Traps: ['weapon.trap', 3], 'Two Hand Maces': ['weapon.twomace', 3], 'Two Hand Swords': ['weapon.twosword', 3],
  Boots: ['armour.boots', 2], Gloves: ['armour.gloves', 2], Helmets: ['armour.helmet', 2], Bucklers: ['armour.buckler', 2], 'Crest Shields': ['armour.crestshield', 2], Targes: ['armour.targe', 2], 'Tower Shields': ['armour.towershield', 2], Foci: ['armour.focus', 2],
  Daggers: ['weapon.dagger', 2], 'One Hand Maces': ['weapon.onemace', 2], 'One Hand Swords': ['weapon.onesword', 2], Sceptres: ['weapon.sceptre', 2], Spears: ['weapon.spear', 2], Wands: ['weapon.wand', 2],
};

export async function exceptional({ share = 0.7, maxAgeH = 7 * 24, minutes = 15, pace = 0, log = console.log } = {}) {
  const ex = toExalted(economyNow()); const out = read(EXCEPTIONAL, {}); const client = new TradeClient({ share, log, pace }); const end = Date.now() + minutes * 60e3;
  try {
    for (const [cls, [category, sockets]] of Object.entries(CLASSES)) for (const [kind, ask] of [['sockets', { sockets }], ['quality', { quality: 21 }]]) {
      const k = `${cls}|${kind}`; if (out[k] && Date.now() - Date.parse(out[k].at) < maxAgeH * 36e5) continue;
      if (Date.now() > end) return out;
      const r = await client.whites({ category, ilvl: 79, ...ask, n: 10 });
      // quality is the point here, so the 20% cap of the estimate must not drop the rows
      out[k] = { ...estimate(r.rows.map((x) => ({ ...x, q: 0 })), ex), total: r.total, bases: [...new Set(r.rows.map((x) => x.base))].slice(0, 5), at: new Date().toISOString() }; save(EXCEPTIONAL, out);
    }
  } catch (e) { if (!(e instanceof RateLimited)) throw e; log(`Trade2 limit reached (${e.seconds}s), the rest next time`); }
  return out;
}
if (process.argv[1]?.endsWith('exceptional.mjs')) { const arg = (n, d) => { const i = process.argv.indexOf(n); return i < 0 ? d : +process.argv[i + 1]; }; const r = await exceptional({ share: arg('--share', 0.7), minutes: arg('--minutes', 15), pace: arg('--pace', 0) }); for (const [k, v] of Object.entries(r)) console.log(k.padEnd(28), String(v.est).padStart(8), `sellers ${v.sellers} floor ${v.floor} age ${v.ageH}h total ${v.total}`); }
