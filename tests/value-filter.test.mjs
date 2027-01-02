// The checker of the value filter must notice a broken filter. node tests/value-filter.test.mjs
import fs from 'node:fs'; import path from 'node:path';
import { STATE } from '../tools/value-filter/lib.mjs';
import { inputs } from '../tools/value-filter/update.mjs';
import { buildFilter } from '../tools/value-filter/build.mjs';
import { validate } from '../tools/value-filter/validate.mjs';
import { TradeClient } from '../tools/value-filter/trade-client.mjs';
import { queue, listingLine, recalc } from '../tools/value-filter/survey.mjs';
import { estimate } from '../tools/value-filter/lib.mjs';
import { parse, shown, firstMatch } from '../tools/dev/filter-sim.mjs';
import { parseBlocks } from '../tools/value-filter/lib.mjs';
import { unitRates } from '../tools/lib/economy.mjs';

if (!fs.existsSync(path.join(STATE, 'neversink.filter'))) { console.log('skipped: run tools/value-filter/update.mjs once'); process.exit(0); }
const all = inputs(); let bad = 0; const ok = (name, pass, info = '') => { console.log(`${pass ? '✓' : '✗'} ${name}${info ? ` — ${info}` : ''}`); if (!pass) bad++; };
// fixed base prices, so that the test does not depend on what the survey knows today
const min = all.config.bases.minExalted; // Lunar is just under the white minimum, Lapis just on it
const age = { ageH: 1, sellers: 9, floor: 1, at: '2026-12-28T00:00:00Z' };
all.prices = { 'Amethyst Ring|82': { ...age, est: 400 }, 'Amethyst Ring|81': { ...age, est: 25 }, 'Amethyst Ring|79': { ...age, est: 0.5 }, 'Utility Belt|82': { ...age, est: 0.4 }, 'Heavy Belt|82': { ...age, est: 1.5, ageH: 40 }, 'Solar Amulet|82': { ...age, est: 5 }, 'Solar Amulet|81': { ...age, est: 9 }, 'Solar Amulet|79': { ...age, est: 2, low: 2 }, 'Lunar Amulet|82': { ...age, est: min, low: min - 1 }, 'Lapis Amulet|82': { ...age, est: min, low: min } };
const good = buildFilter(all).text; const run = (text, extra = {}) => validate({ ...all, text, ...extra });
const r0 = run(good); ok('the real filter has no errors', r0.errors.length === 0, r0.errors.slice(0, 3).join(' | '));
const broken = (name, text, re, extra) => { if (text === good && !extra) return ok(name, false, 'the test did not change the filter'); const r = run(text, extra); const e = r.errors.find((x) => re.test(x)); ok(`notices: ${name}`, !!e, e?.slice(0, 110) ?? `${r.errors.length} errors, none fits`); };
const drop = (label) => good.replace(new RegExp(`(Show|Hide) # \\[V\\] ${label}\\n(\\t.*\\n)+`), '');
const flip = (label) => good.replace(`Show # [V] ${label}`, `Hide # [V] ${label}`);
// 1 and 2 exalted are only the lowest prices people type in: such a base stays hidden, however new the offers are
const white = (BaseType, ItemLevel) => shown(parse(good), { BaseType, Class: 'Amulets', Rarity: 'Normal', ItemLevel, AreaLevel: 80 });
ok('a white base that everybody offers for 2 exalted is hidden, a dearer item level is shown', !white('Solar Amulet', 79) && white('Solar Amulet', 81));
ok(`a white base with 3 offers under ${min} exalted is hidden, whatever the median says`, !white('Lunar Amulet', 82) && white('Lapis Amulet', 82));
// unidentified gear has its own minimum for the white price: a higher one for white bases must not hide it
{ const two = { ...all, prices: { ...all.prices, 'Lunar Amulet|82': { ...age, est: 10, low: 4 } }, config: { ...all.config, bases: { ...all.config.bases, minExalted: 5 }, unidentified: { ...all.config.unidentified, whiteMinExalted: 3 } } }; const t = buildFilter(two).text; const b = parse(t);
  const at = (Rarity, extra) => shown(b, { BaseType: 'Lunar Amulet', Class: 'Amulets', Rarity, ItemLevel: 82, AreaLevel: 80, ...extra });
  ok('white hidden at 4 of 5 exalted, the same base unidentified still shown', !at('Normal', {}) && at('Magic', { Identified: false, UnidentifiedItemTier: 5 }) && !validate({ ...two, text: t }).errors.length); }
ok('notices: a white base shown for 1 exalted', run(buildFilter({ ...all, config: { ...all.config, bases: { ...all.config.bases, minExalted: 1 } } }).text).errors.some((e) => /Solar Amulet item level 79.*less than the minimum but shown/.test(e)));
// NeverSink shows these two belts at every item level (Orb of Chance); 78 was never asked, so only a low price at 79 may call that an error
const belt = (est) => run(buildFilter({ ...all, prices: { ...all.prices, ...Object.fromEntries([82, 81, 79].map((l) => ['Utility Belt|' + l, { ...age, est }])) } }).text.replace(/Hide # \[V\] base below minimum/g, 'Show # [V] base below minimum'), { prices: { ...all.prices, ...Object.fromEntries([82, 81, 79].map((l) => ['Utility Belt|' + l, { ...age, est }])) } }).errors.filter((e) => /Utility Belt item level 78 is worth less/.test(e)).length;
ok('a dear belt may show under the lowest item level asked, a cheap one may not', belt(24) === 0 && belt(0.5) === 1, `${belt(24)} and ${belt(0.5)} errors`);
{ // white items with an extra socket follow the same minimum as other white bases: 2 exalted is a price people type in
  const low = { ...all, exceptional: { 'Quarterstaves|sockets': { ...age, est: 2, low: 2 }, 'Gloves|sockets': { ...age, est: 40, low: 35 } } }; const t = buildFilter(low).text;
  ok('a white item with an extra socket needs the white minimum', /Hide # \[V\] white Quarterstaves extra sockets below minimum/.test(t) && /Show # \[V\] white Gloves extra sockets B/.test(t) && !validate({ ...low, text: t }).errors.length);
  ok('notices: an extra socket for 2 exalted is shown', validate({ ...low, text: t.replace('Hide # [V] white Quarterstaves', 'Show # [V] white Quarterstaves') }).errors.some((e) => /white Quarterstaves with extra sockets, 2 ex is shown/.test(e)));
}
broken('a hidden currency tier', good.replace(/Show # \[V\] currency S\n/g, 'Hide # [V] currency S\n'), /is hidden \(currency S\)/);
broken('a hidden unique tier', flip('unique several JACKPOT'), /unique .* is hidden/);
broken('a white base rule that is hidden', flip('base 82 A'), /white Amethyst Ring item level 82, 400 ex is hidden/);
broken('a missing rule for magic and rare items on a dear base', good.replace(/Show # \[V\] unid /g, 'Hide # [V] unid '), /^(Magic|Rare) .* is hidden/);
broken('a hidden mace rule', flip('mace 81 Magic C'), /one-hand mace .* tier 2 is hidden/);
broken('a missing hide rule for maces of a low tier', good.replace('Hide # [V] mace 81 low tier', 'Show # [V] mace 81 low tier'), /one-hand mace .* tier 1 is shown/);
broken('a missing hide rule for cheap magic and rare items', good.replace(/Hide # \[V\] unid any/g, 'Show # [V] unid any'), /below the minimum but shown/);
broken('a missing hide rule for cheap bases', drop('base below minimum'), /worth less than the minimum but shown/);
broken('a misspelled base name', good.replace('"Divine Orb"', '"Divine Orbb"'), /not a name NeverSink uses/);
broken('an unknown keyword', good.replace('\tSetFontSize 45', '\tSetFontsize 45'), /unknown line/);
broken('a colour outside the format', good.replace('\tSetBackgroundColor 158 0 0 255', '\tSetBackgroundColor 158 0'), /bad value/);
const inRule = (label, from, to) => good.replace(new RegExp(`(Show # \\[V\\] ${label}\\n(?:\\t.*\\n)*?)\\t${from} .*`), `$1\t${to}`);
broken('text that is hard to read', inRule('currency S', 'SetTextColor', 'SetTextColor 136 40 40 255'), /currency S: text is hard to read/);
{ // poe.ninja rounds: an Exalted Orb that comes out at 0.99 exalted still shows, and the check does not trust the price
  const eco = structuredClone(all.economy); const orb = eco.types.Currency.find((x) => x.id === 'exalted'); orb.value = 0.99 / unitRates(eco).ex; const low = { ...all, economy: eco }; const t = buildFilter(low).text;
  ok('a rounded price does not hide one Exalted Orb', shown(parse(t), { BaseType: 'Exalted Orb', Class: 'Stackable Currency', Rarity: 'Normal', ItemLevel: 80, AreaLevel: 80, StackSize: 1 }) && !validate({ ...low, text: t }).errors.length);
  const noOrb = good.replace('Show # [V] currency D\n', 'Hide # [V] currency D\n'); ok('notices: one Exalted Orb is hidden', validate({ ...all, text: noOrb }).errors.some((e) => /one Exalted Orb is hidden/.test(e)));
}
broken('small text on the Exalted Orb', inRule('currency D', 'SetFontSize', 'SetFontSize 38'), /Exalted Orb: text size 38/);
broken('an unidentified item with the border of a sure price', inRule('unid 82 Magic tier 5 .', 'SetBorderColor', 'SetBorderColor 255 255 255 255'), /^Magic .* border 255 255 255/);
broken('a unique base with several uniques and a white border', inRule('unique several JACKPOT SS', 'SetBorderColor', 'SetBorderColor 255 255 255 255'), /^unique .* border 255 255 255/);
broken('a rare item with the text colour of a magic one', inRule('unid 82 Rare tier 5 .', 'SetTextColor', 'SetTextColor 175 190 255 255'), /text colour does not fit/);
broken('two values with the same background', inRule('currency D', 'SetBackgroundColor', 'SetBackgroundColor 46 32 14 255'), /same background as/);
broken('a changed NeverSink part', good.replace('$type->uniques', '$type->unique'), /not the original file/);
broken('prices that moved since the build', good, /colour|hidden/, { economy: { ...all.economy, types: { ...all.economy.types, Currency: all.economy.types.Currency.map((x) => ({ ...x, value: x.value * 30 })) } } });
broken('a cheap unique that is shown', good.replace('Hide # [V] unique below minimum', 'Show # [V] unique below minimum'), /unique .* is shown/);
// sounds: from 5 divine on, one sound per step, nothing below
const plays = (text, it) => { const b = parse(text); return parseBlocks(text)[b.indexOf(firstMatch(b, { ...it, AreaLevel: 80 }))].lines.filter((l) => /AlertSound/.test(l)).join(' ').match(/"(.*)"|$/)[1] ?? null; };
const oneDiv = unitRates(all.economy).ex / unitRates(all.economy).div; const worth = (d) => ({ ...age, est: d * oneDiv });
const dear = buildFilter({ ...all, prices: { 'Amethyst Ring|82': worth(101), 'Amethyst Ring|81': worth(10.1), 'Amethyst Ring|79': worth(5.1), 'Solar Amulet|82': worth(4.9) } }).text;
const heard = [['Amethyst Ring', 'Rings', 82], ['Amethyst Ring', 'Rings', 81], ['Amethyst Ring', 'Rings', 79], ['Solar Amulet', 'Amulets', 82]].map(([BaseType, Class, ItemLevel]) => plays(dear, { BaseType, Class, ItemLevel, Rarity: 'Normal' }));
ok('101, 10.1 and 5.1 divine play their own sound, 4.9 divine is silent', JSON.stringify(heard) === JSON.stringify([all.config.sounds.SS.file, all.config.sounds.S.file, all.config.sounds.AA.file, null]), heard.join(', '));
broken('a sound on a cheap step', inRule('currency C', 'SetFontSize', 'SetFontSize 45\n\tPlayAlertSound 2 300'), /currency C: worth less than 5 divine but plays a sound/);
broken('a dear step without its sound file', inRule('currency S', 'CustomAlertSoundOptional', 'SetFontSize 45'), /currency S: does not play/);
broken('a sound left in the NeverSink part', good + '\nShow\n\tPlayAlertSound 3 300\n', /still plays a sound/);
// the estimate: price fixers and repeated sellers do not decide
const row = (amount, seller, q = 0) => ({ amount, currency: 'exalted', seller, q, ageH: 2 }); const ex = (a) => a;
ok('estimate drops the 2 cheapest and repeated sellers', estimate([row(1, 'a'), row(1, 'a'), row(2, 'b'), row(20, 'c'), row(22, 'd'), row(24, 'e'), row(26, 'f')], ex).est === 23);
ok('the lowest price that counts is the third cheapest', estimate([1, 1, 1, 1, 2, 2, 2, 2, 2, 2].map((a, i) => row(a, i)), ex).low === 1 && estimate([1, 1, 2, 2, 2, 2].map((a, i) => row(a, i)), ex).low === 2);
ok('estimate needs 5 sellers', estimate([row(5, 'a'), row(5, 'b'), row(5, 'c'), row(5, 'd')], ex).est === null);
const at = (h) => new Date(Date.now() - h * 36e5).toISOString(); const B = ['new', 'cheap', 'old', 'rich', 'fresh', 'cheapOld'].map((name) => ({ name, max: 82 }));
const order = queue(B, { 'cheap|82': { est: 0.3, at: at(30) }, 'old|82': { est: 5, at: at(40) }, 'rich|82': { est: 50, at: at(25) }, 'fresh|82': { est: 5, at: at(2) }, 'cheapOld|82': { est: 0.3, at: at(200) } }).map((b) => b.name).join(' ');
ok('daily order: new, oldest, expensive bases earlier, worthless ones weekly', order === 'new cheapOld rich old fresh', order);
// the stored listings give the same price again, without the seller names
const seen = ['a', 'a', 'b', 'c', 'd', 'e', 'f'].map((s, i) => row([1, 1, 2, 20, 22, 24, 26][i], s)); const line = listingLine('X|82', { total: 7, rows: seen }, at(0));
ok('stored listings give the same estimate', recalc({ 'X|82': { est: 1, at: at(5) }, 'Y|82': { est: 9, at: at(5) } }, [line], ex)['X|82'].est === 23 && !line.includes('"a"'));
// a broken connection must not end the survey (this happened on the first long run)
const real = globalThis.fetch; let n = 0;
globalThis.fetch = async () => { if (++n < 3) throw new TypeError('fetch failed'); return new Response('{"ok":1}', { status: 200 }); };
const c = new TradeClient({ league: 'x' }); c.retry = 5; ok('a broken connection is tried again', (await c.call('search', 'x', {})).ok === 1 && n === 3); globalThis.fetch = real;
// one refusal must not slow the rest of the run
globalThis.fetch = async () => new Response('{"ok":1}', { status: 200 });
const p = new TradeClient({ league: 'x' }); p.base = p.step.search = 2; p.slower(); p.slower(); const slow = p.step.search; const pace = [];
for (let i = 0; i < 45; i++) { await p.call('search', 'x', {}); pace.push(p.step.search); } globalThis.fetch = real;
ok('after a refusal the pace is slower, then normal again, never faster', slow === 4.5 && pace[18] === 4.5 && pace[19] === 3 && pace[39] === 2 && pace[44] === 2);
ok('--pace can only make the survey slower', new TradeClient({ league: 'x', pace: 65 }).step.search === 65000 && new TradeClient({ league: 'x', pace: 10, share: 0.8 }).step.search === 45000);
console.log(bad ? `${bad} failed` : 'all passed'); process.exit(bad ? 1 : 0);
