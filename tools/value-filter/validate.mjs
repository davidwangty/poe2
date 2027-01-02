// Checks a value filter by dropping every priced item through the WHOLE file, the way the game reads it.
// It works out the expected result from the prices again and does not use the lists of build.mjs.
//   node tools/value-filter/validate.mjs <file.filter>
import fs from 'node:fs';
import path from 'node:path';
import { read, DIR, unidentifiedValue, priceKnown, parseBlocks, rowValue } from './lib.mjs';
import { steps, key, KEEP_LOOKING } from './survey.mjs';
import { CLASSES } from './exceptional.mjs';
import { unitRates } from '../lib/economy.mjs';
import { parse, firstMatch } from '../dev/filter-sim.mjs';

const NUM = /^(==|=|>=|<=|>|<)?\s*\d+$/; const BOOL = /^(True|False)$/; const NAMES = /^(==\s*)?("[^"]+"\s*)+$/;
const COLOR = /^(\d{1,3})( \d{1,3}){2,3}$/;
const SYNTAX = {
  Rarity: /^((==|>=|<=|>|<)\s*)?(Normal|Magic|Rare|Unique)( (Normal|Magic|Rare|Unique))*$/, StackSize: NUM, ItemLevel: NUM, UnidentifiedItemTier: NUM, GemLevel: NUM, AreaLevel: NUM, WaystoneTier: NUM, Quality: NUM, Sockets: NUM,
  Corrupted: BOOL, Mirrored: BOOL, Identified: BOOL, BaseType: NAMES, Class: NAMES, HasExplicitMod: /^(>=\d+ )?("[^"]+"\s*)+$/,
  SetFontSize: /^(1[89]|[23]\d|4[0-5])$/, SetTextColor: COLOR, SetBorderColor: COLOR, SetBackgroundColor: COLOR, PlayAlertSound: /^([1-9]|1[0-6]) ([12]?\d?\d|300)$/, CustomAlertSoundOptional: /^"[\w-]+\.(mp3|wav|ogg)" ([12]?\d?\d|300)$/,
  PlayEffect: /^(Red|Green|Blue|Brown|White|Yellow|Cyan|Grey|Orange|Pink|Purple)( Temp)?$/, MinimapIcon: /^[012] (Red|Green|Blue|Brown|White|Yellow|Cyan|Grey|Orange|Pink|Purple) (Circle|Diamond|Hexagon|Square|Star|Triangle|Cross|Moon|Raindrop|Kite|Pentagon|UpsideDownHouse)$/,
};
const CLASS = { Runes: 'Augment', SoulCores: 'Augment', Idols: 'Augment', Omens: 'Omen', Ritual: 'Omen', LineageSupportGems: 'Support Gems', PrecursorTablets: 'Tablet', UncutGems: 'Uncut Gem' };
const RANK = { SS: 7, S: 6, AA: 5, A: 4, JACKPOT: 4, B: 3, C: 2, D: 1, KEEP: 0 };
const WHITE = '255 255 255', CYAN = '0 255 255', GREY = '130 130 130'; const INK = { Normal: WHITE, Magic: '175 190 255', Rare: '255 255 119', Unique: '255 175 110' };
const light = (c) => { const [r, g, b] = c.map((v) => ((v /= 255) <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
const contrast = (a, b) => { const [x, y] = [light(a), light(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
const T15 = { AreaLevel: 80, ItemLevel: 80, StackSize: 1, Quality: 0, Sockets: 0, Corrupted: false, Mirrored: false, Identified: false };

export function validate({ text, economy, prices, bases, config, neversink, exceptional = {} }) {
  const errors = []; const warnings = []; const below = new Map(); const n = { items: 0, uniques: 0, bases: 0 };
  const fail = (s) => errors.push(s);
  const rate = unitRates(economy); const ex = rowValue(economy); const div = rate.ex / rate.div;
  const [mine, rest] = text.split('[BASE FILTER]');

  // 1. syntax of the generated part, and the NeverSink part must be the original file, byte for byte
  if (!rest?.includes(neversink.replace(/^[ \t]*PlayAlertSound [^\n]*\n/gm, ''))) fail('the NeverSink part is not the original file without its sounds');
  if (/^\s*(PlayAlertSound|CustomAlertSound)/m.test(rest ?? '')) fail('the NeverSink part still plays a sound');
  const inNs = new Set(neversink.split(/\r?\n/).filter((l) => /^#?\s*BaseType ==/.test(l)).flatMap((l) => [...l.matchAll(/"([^"]+)"/g)].map((m) => m[1])));
  mine.split('\n').forEach((l, i) => {
    if (!l.trim() || l.startsWith('#')) return;
    if (/^(Show|Hide) # \[V\] /.test(l)) return;
    const m = l.match(/^\t(\w+) (.+)$/);
    if (!m || !SYNTAX[m[1]]) return fail(`line ${i + 1}: unknown line "${l.trim().slice(0, 60)}"`);
    if (!SYNTAX[m[1]].test(m[2])) fail(`line ${i + 1}: bad value "${l.trim().slice(0, 80)}"`);
    if (m[1] === 'BaseType' && m[2].startsWith('==')) for (const q of m[2].matchAll(/"([^"]+)"/g)) if (!inNs.has(q[1])) fail(`line ${i + 1}: "${q[1]}" is not a name NeverSink uses, the game could reject the file`);
  });

  // 2. the parser drops the comments behind Show/Hide, so the label comes from the text
  const heads = text.split(/\r?\n/).filter((l) => /^(Show|Hide)\b/.test(l)); const blocks = parse(text);
  if (heads.length !== blocks.length) fail(`${heads.length} blocks in the text, ${blocks.length} parsed`);
  blocks.forEach((b, i) => { b.label = heads[i].match(/\[V\] (.*)$/)?.[1] ?? null; const m = b.label?.match(/ (JACKPOT )?(SS|S|AA|A|B|C|D|KEEP)( stack \d+)?$/); b.step = m?.[2] ?? null; b.tier = m?.[1] ? 'JACKPOT' : b.step; b.tone = { SS: 'S', AA: 'A' }[b.tier] ?? b.tier; });
  const drop = (it) => { const b = firstMatch(blocks, { ...T15, ...it }); return { show: b ? b.show : true, tier: b?.tier ?? null, step: b?.step ?? null, mine: !!b?.label, label: b?.label ?? 'NeverSink', look: b?.look }; };
  // the looks: text must be readable, a higher value is never smaller, every value has its own background
  parseBlocks(text).forEach((p, i) => { if (blocks[i]) blocks[i].look = Object.fromEntries(p.lines.filter((l) => /^(Set|Minimap)/.test(l)).map((l) => [l.split(' ')[0], l.split(' ').slice(1)])); });
  parseBlocks(text).forEach((p, i) => { if (blocks[i]) blocks[i].sound = p.lines.filter((l) => /AlertSound/.test(l)); });
  const rgb = (l, k) => (l?.[k] ?? []).slice(0, 3).join(' '); const backs = new Map(); const fonts = {};
  for (const b of blocks.filter((x) => x.label && x.show)) {
    if (!b.tier || !["SetTextColor", "SetBackgroundColor", "SetBorderColor", "SetFontSize"].every((k) => b.look?.[k])) { fail(`${b.label}: no value step or no colours`); continue; }
    const c = contrast(b.look.SetTextColor.slice(0, 3).map(Number), b.look.SetBackgroundColor.slice(0, 3).map(Number)); if (c < 4.5) fail(`${b.label}: text is hard to read, contrast ${c.toFixed(1)}`);
    const back = rgb(b.look, 'SetBackgroundColor'); if ((backs.get(back) ?? b.tone) !== b.tone) fail(`${b.label}: same background as ${backs.get(back)}`); backs.set(back, b.tone);
    // a sound from 5 divine on, the right one for the value, and silence below
    const s = ['SS', 'S', 'AA'].includes(b.step) ? config.sounds[b.step] : null; const plays = b.sound.join(' | ');
    if (!s && plays) fail(`${b.label}: worth less than 5 divine but plays a sound`);
    if (s && !(b.sound.length === 2 && plays.includes('PlayAlertSound ') && plays.includes(`CustomAlertSoundOptional "${s.file}" `))) fail(`${b.label}: does not play ${s.file}`);
    (fonts[b.tone] ??= []).push(+b.look.SetFontSize[0]);
  }
  const down = ['S', 'A', 'B', 'C', 'D', 'KEEP'].filter((t) => fonts[t]); down.forEach((t, i) => { if (i && Math.min(...fonts[t]) > Math.min(...fonts[down[i - 1]])) fail(`value ${t} has larger text than ${down[i - 1]}`); });
  const looks = (r, name, { border, ink, font }) => { if (!r.mine || !r.show) return; if (border && rgb(r.look, 'SetBorderColor') !== border) fail(`${name}: border ${rgb(r.look, 'SetBorderColor')}, expected ${border}`); if (ink && rgb(r.look, 'SetTextColor') !== ink) fail(`${name}: text colour does not fit the rarity`); if (font && !(+r.look?.SetFontSize?.[0] >= font)) fail(`${name}: text size ${r.look?.SetFontSize?.[0]}, expected ${font}`); };
  const LIMIT = { SS: 100 * div, S: 10 * div, AA: 5 * div, A: div, B: 20, C: 5, D: config.minExalted };
  const want = (v) => (v >= LIMIT.SS ? 7 : v >= LIMIT.S ? 6 : v >= LIMIT.AA ? 5 : v >= LIMIT.A ? 4 : v >= LIMIT.B ? 3 : v >= LIMIT.C ? 2 : v >= LIMIT.D ? 1 : 0);

  // 3. every item with a price on poe.ninja, single and in stacks
  const seen = new Set();
  for (const [type, rows] of Object.entries(economy.types)) {
    if (/^Unique/.test(type)) continue;
    for (const x of rows) {
      if (x.value == null || !x.en || x.en === 'Verisium' || (type !== 'PrecursorTablets' && seen.has(x.en))) continue; seen.add(x.en);
      const v = ex(x); const gem = x.en.match(/^(Uncut \w+ Gem) \(Level (\d+)\)$/);
      const it = { Class: CLASS[type] ?? 'Stackable Currency', Rarity: x.variant ?? 'Normal', BaseType: gem ? gem[1] : x.en, ...(gem ? { GemLevel: +gem[2] } : {}) };
      const thin = (x.volume != null && x.volume < config.lowVolumeDivine) || (type === 'PrecursorTablets' && x.listings < 10);
      const r = drop(it); n.items++;
      if (v >= config.minExalted && !r.show) fail(`${x.en} ${v.toFixed(1)} ex is hidden (${r.label})`);
      if (r.mine && v >= config.minExalted && !thin && RANK[r.tier] !== want(v)) fail(`${x.en} ${v.toFixed(1)} ex has colour ${r.tier}`);
      looks(r, x.en, type === 'PrecursorTablets' ? { border: WHITE, ink: INK[x.variant] } : { border: v >= config.minExalted ? WHITE : GREY, font: v >= config.minExalted ? 45 : 40 });
      if (r.mine && thin && RANK[r.tier] > 1) fail(`${x.en}: hardly traded, but colour ${r.tier}`);
      if (!r.mine) warnings.push(`${x.zh ?? x.en} (${x.en}) ${v.toFixed(1)} ex：由 NeverSink 決定，${r.show ? '會顯示' : '隱藏'}`);
      if (v < config.minExalted && r.show) below.set(x.en, { zh: x.zh ?? x.en, en: x.en, ex: v, why: config.keep[x.en] ?? r.label });
      if (gem || type === 'PrecursorTablets' || thin) continue;
      for (const k of [2, 3, 5, 10, 20]) { const s = drop({ ...it, StackSize: k }); if (Math.ceil(config.minExalted / v) <= Math.min(k, 20) && !s.show) fail(`${k} x ${x.en} = ${(k * v).toFixed(1)} ex is hidden`); if (s.mine && RANK[s.tier] > want(k * v)) fail(`${k} x ${x.en} = ${(k * v).toFixed(1)} ex has colour ${s.tier}`); }
    }
  }

  // 4. uniques: by base, the best one that can drop decides
  const by = new Map();
  for (const [type, rows] of Object.entries(economy.types)) if (/^Unique/.test(type)) for (const x of rows) if (x.base && x.value != null && !x.corrupted && !/^Rune(forged|mastered) /.test(x.base)) by.set(x.base, [...(by.get(x.base) ?? []), x]);
  for (const [base, l] of by) {
    const r = drop({ BaseType: base, Rarity: 'Unique' }); n.uniques++;
    const top = Math.max(...l.map(ex)); const free = Math.max(0, ...l.filter((x) => !config.notRandomDrops[x.en]).map(ex));
    if (top >= config.minExalted && !r.show) fail(`unique ${base} (${top.toFixed(0)} ex) is hidden (${r.label})`);
    looks(r, `unique ${base}`, { border: l.length > 1 ? CYAN : WHITE, ink: INK.Unique });
    if (top < config.minExalted && r.show) fail(`unique ${base} (${top.toFixed(2)} ex) is shown (${r.label})`);
    if (r.tier === 'JACKPOT' ? want(free) < 4 || RANK[r.step] !== want(free) : r.mine && r.show && free >= config.minExalted && RANK[r.tier] !== want(free)) fail(`unique ${base} ${free.toFixed(0)} ex has colour ${r.tier}`);
  }

  // whatever the prices say: one Exalted Orb is worth 1 exalted
  if (config.minExalted <= 1 && !drop({ BaseType: 'Exalted Orb', Class: 'Stackable Currency', Rarity: 'Normal', ItemLevel: 80, AreaLevel: 80, StackSize: 1 }).show) fail('one Exalted Orb is hidden');

  // 5. white bases at every item level that a T15 map can drop
  const cfg = config.bases; const white = { 82: 0, 81: 0, 80: 0, 79: 0, 78: 0 }; const extra = new Set();
  for (const b of bases) for (const lv of [78, 79, 80, 81, 82, 83]) {
    const st = steps(b).map(([label, min]) => ({ min, p: prices[key(b.name, label)] })); const good = (p) => p?.est != null && (p.low ?? p.est) >= cfg.minExalted;
    let v = 0; let vUnid = 0; for (const { min, p } of st) if (lv >= min && p?.est != null) { if (good(p)) v = Math.max(v, p.est); if ((p.low ?? p.est) >= config.unidentified.whiteMinExalted) vUnid = Math.max(vUnid, p.est); }
    const r = drop({ BaseType: b.name, Class: classOf(b.class), Rarity: 'Normal', ItemLevel: lv, AreaLevel: 80 }); n.bases++;
    if (v && !r.show) fail(`white ${b.name} item level ${lv}, ${v} ex is hidden (${r.label})`);
    looks(r, `white ${b.name} item level ${lv}`, { border: WHITE, ink: INK.Normal });
    if (v && r.label.startsWith('base') && RANK[r.tier] !== want(v)) fail(`white ${b.name} item level ${lv}, ${v} ex has colour ${r.tier}`);
    // a price below the minimum at this level or at a higher one: a lower level can never be worth more. Under the lowest level that was asked, a good price there says nothing
    const cheap = ({ p }) => p?.est != null && !good(p); const known = st.some((x) => x.min >= lv && cheap(x)) || (st.some(({ min }) => lv >= min) && cheap(st.find(({ min }) => lv >= min)));
    // only the crafting rule may show a cheap base; a price rule of our own must have a price behind it
    if (!v && r.show && (r.mine ? r.label.startsWith('base') : known)) fail(`white ${b.name} item level ${lv} is worth less than the minimum but shown (${r.label})`);
    if (!v && r.show && lv >= 79) extra.add(`${b.zh ?? b.name} ${lv}+（${r.mine ? '洗裝底' : 'NeverSink'}）`);
    if (r.show && lv in white) white[lv]++;
    // the same base as an unidentified magic or rare item
    for (const Rarity of ['Magic', 'Rare']) for (const tier of [1, 2, 3, 4, 5]) {
      const w = unidentifiedValue(vUnid, b.class, tier, config.unidentified, Rarity); const from = classOf(b.class) === 'One Hand Maces' && lv >= 81 && config.craft.mace81FromTier?.[Rarity]; const i = steps(b).findIndex(([, min]) => lv >= min);
      const sure = steps(b).every((_, j) => (i >= 0 && j > i) || priceKnown(steps(b), j, (l) => prices[key(b.name, l)], KEEP_LOOKING)); if (!w && !sure && !from) continue;
      const q = drop({ BaseType: b.name, Class: classOf(b.class), Rarity, ItemLevel: lv, AreaLevel: 80, Identified: false, ...(tier > 1 ? { UnidentifiedItemTier: tier } : {}) }); n.unid = (n.unid ?? 0) + 1;
      looks(q, `${Rarity} ${b.name} item level ${lv} tier ${tier}`, { border: CYAN, ink: INK[Rarity] });
      if (from && !w) { if (q.show !== (tier >= from)) fail(`${Rarity} one-hand mace ${b.name} item level ${lv} tier ${tier} is ${q.show ? 'shown' : 'hidden'}, the rule starts at tier ${from} (${q.label})`); }
      else if (!w) { if (q.show) fail(`${Rarity} ${b.name} item level ${lv} tier ${tier} is below the minimum but shown (${q.label})`); }
      else if (!q.show) fail(`${Rarity} ${b.name} item level ${lv} tier ${tier}, about ${w.toFixed(1)} ex is hidden (${q.label})`);
      else if (q.label.startsWith('unid') && RANK[q.tier] !== want(w)) fail(`${Rarity} ${b.name} item level ${lv} tier ${tier}, about ${w.toFixed(1)} ex has colour ${q.tier}`);
    }
  }

  // extra sockets and quality, by class; the base name is one that no other rule knows
  for (const [cls, [, sockets]] of Object.entries(CLASSES)) for (const [kind, it] of [['sockets', { Sockets: sockets }], ['quality', { Quality: 25 }]]) {
    const e = exceptional[`${cls}|${kind}`]; if (e?.est == null) continue;
    const r = drop({ BaseType: '-', Class: cls, Rarity: 'Normal', ItemLevel: 80, ...it });
    if (r.show !== (e.low ?? e.est) >= cfg.minExalted) fail(`white ${cls} with extra ${kind}, ${e.est} ex is ${r.show ? 'shown' : 'hidden'}`);
  }

  // 6. fixed points
  const must = [['Divine Orb', { BaseType: 'Divine Orb', Class: 'Stackable Currency' }], ['Mirror of Kalandra', { BaseType: 'Mirror of Kalandra', Class: 'Stackable Currency' }], ['gold', { BaseType: 'Gold', Class: 'Stackable Currency', StackSize: config.goldMinStack }], ['+4 mace', { BaseType: 'Flanged Mace', Class: 'One Hand Maces', Rarity: 'Rare', ItemLevel: 81, Identified: true, mods: ['of War'] }],
    ...[15, 16].map((t) => [`waystone T${t}`, { BaseType: `Waystone (Tier ${t})`, Class: 'Waystones', WaystoneTier: t, Rarity: 'Rare' }])];
  for (const [name, it] of must) if (!drop({ Rarity: 'Normal', ...it }).show) fail(`${name} is hidden`);
  // waystones with a price in config.json: shown in every rarity with the colour of their price, the next tier stays as it was
  for (const [t, v] of Object.entries(config.waystones?.exalted ?? {})) for (const Rarity of ['Normal', 'Magic', 'Rare']) { const r = drop({ BaseType: `Waystone (Tier ${t})`, Class: 'Waystones', WaystoneTier: +t, Rarity }); if (r.show !== want(v) > 0 || (r.show && RANK[r.tier] !== want(v))) fail(`${Rarity} waystone tier ${t}, ${v} ex is ${r.show ? `shown with colour ${r.tier}` : 'hidden'}`); }
  const mustNot = [['Scroll of Wisdom', { BaseType: 'Scroll of Wisdom', Class: 'Stackable Currency' }], ['gold 100', { BaseType: 'Gold', Class: 'Stackable Currency', StackSize: 100 }], ['waystone T10', { BaseType: 'Waystone (Tier 10)', Class: 'Waystones', WaystoneTier: 10 }]];
  for (const [name, it] of mustNot) if (drop({ Rarity: 'Normal', ...it }).show) warnings.push(`${name} 會顯示`);
  return { errors, warnings, below: [...below.values()].sort((a, b) => b.ex - a.ex), counts: { ...n, blocks: blocks.length }, white, extra: [...extra] };
}
export const classOf = (c) => ({ Ring: 'Rings', Amulet: 'Amulets', Belt: 'Belts', Quiver: 'Quivers', Staff: 'Staves', Focus: 'Foci', Helmet: 'Helmets', 'Body Armour': 'Body Armours', Gloves: 'Gloves', Boots: 'Boots', Shield: 'Shields', Quarterstaff: 'Quarterstaves', Jewel: 'Jewels', Charm: 'Charms' })[c] ?? `${c}s`;

if (process.argv[1]?.endsWith('validate.mjs')) {
  const { inputs } = await import('./update.mjs'); const text = fs.readFileSync(path.resolve(process.argv[2]), 'utf8');
  const r = validate({ text, ...inputs() });
  console.log(JSON.stringify({ counts: r.counts, white: r.white }), `\nerrors ${r.errors.length}\n${r.errors.slice(0, 30).join('\n')}`); process.exit(r.errors.length ? 1 : 0);
}
