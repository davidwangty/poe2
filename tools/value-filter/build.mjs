// Value filter = price rules (this file) on top of NeverSink's strictest filter. Pure function: no network, no files.
// The first matching rule wins in the game, so the order of the parts below is the priority.
import { parseBlocks, quoted, unidentifiedValue, priceKnown, rowValue } from './lib.mjs';
import { steps, key, KEEP_LOOKING } from './survey.mjs';
import { CLASSES } from './exceptional.mjs';
import { unitRates } from '../lib/economy.mjs';

// SS and AA look like S and A, they only have a sound of their own (config.sounds)
export const TIERS = ['SS', 'S', 'AA', 'A', 'B', 'C', 'D']; const LOW = TIERS.at(-1);
// Looks (agreed 2026-12-28): background = value, border = sure or possible value, text = rarity, minimap shape = kind.
const TEXT = { Normal: '255 255 255', Magic: '175 190 255', Rare: '255 255 119', Unique: '255 175 110', currency: '240 225 180', gem: '80 240 220' };
const SURE = '255 255 255', MAYBE = '0 255 255', KEPT = '130 130 130';
// short names are hard to click: these kinds always get the largest text and at least the middle icon
const COIN = ['currency', 'rune', 'gem', 'map'];
const SHAPE = { currency: 'Circle', rune: 'Square', gem: 'Triangle', unique: 'Star', map: 'Hexagon', tablet: 'Hexagon', base: 'Diamond', craft: 'Cross' };
const CATEGORY = { Runes: 'rune', SoulCores: 'rune', Idols: 'rune', Forgemarks: 'rune', UncutGems: 'gem', LineageSupportGems: 'gem', Fragments: 'map', PrecursorTablets: 'tablet' };
const LOOK = {
  S: { back: '158 0 0', font: 45, icon: 0, colour: 'Red', beam: 'Red' },
  A: { back: '130 58 0', font: 45, icon: 0, colour: 'Orange', beam: 'Orange' },
  JACKPOT: { back: '110 20 140', font: 45, icon: 0, colour: 'Purple', beam: 'Purple' },
  B: { back: '84 64 0', font: 43, icon: 1, colour: 'Yellow', beam: 'Yellow' },
  C: { back: '46 32 14', font: 42, icon: 1, colour: 'White' },
  D: { back: '18 18 22', font: 40, icon: 2, colour: 'White' },
  KEEP: { back: '10 10 10', font: 40 },
};
LOOK.SS = LOOK.S; LOOK.AA = LOOK.A;
/** Only the dear steps play a sound. The game's own sound is the reserve: it plays when the sound file is missing. */
const sound = (s) => (s ? [`PlayAlertSound ${s.reserve}`, `CustomAlertSoundOptional "${s.file}" ${s.volume}`] : []);
/** NeverSink's part keeps its colours, but not its sounds: below the first sound step nothing calls */
const mute = (text) => text.split('\n').filter((l) => !/^\s*PlayAlertSound\b/.test(l)).join('\n');
/** kind = "currency", "base:Magic", …; maybe = the price is only possible, the item must be identified first */
const style = (tier, kind, maybe, s) => {
  const l = LOOK[tier]; const [cat, rarity] = kind.split(':'); const coin = COIN.includes(cat);
  const text = TEXT[rarity ?? (cat === 'gem' ? 'gem' : cat === 'unique' ? 'Unique' : coin ? 'currency' : 'Normal')];
  return [`SetFontSize ${coin && tier !== 'KEEP' ? 45 : l.font}`, `SetTextColor ${text} 255`, `SetBorderColor ${tier === 'KEEP' ? KEPT : maybe ? MAYBE : SURE} 255`, `SetBackgroundColor ${l.back} 255`,
    ...sound(s), ...(l.beam ? [`PlayEffect ${l.beam}`] : []), ...(l.colour ? [`MinimapIcon ${coin ? Math.min(l.icon, 1) : l.icon} ${l.colour} ${SHAPE[cat]}`] : [])];
};

/** "10 divine" -> exalted */
const limit = (s, div) => { const [n, u] = s.split(' '); return u === 'divine' ? +n * div : +n; };

export function buildFilter({ economy, prices, exceptional = {}, bases, config, neversink }) {
  const rate = unitRates(economy); const toEx = rate.ex; const exOf = rowValue(economy); // ninja value -> exalted
  const div = rate.ex / rate.div; // 1 divine in exalted
  const L = Object.fromEntries(TIERS.map((t) => [t, limit(config.tiers[t], div)]));
  const tierOf = (ex) => TIERS.find((t) => ex >= L[t]) ?? null;
  const blocks = parseBlocks(neversink);
  // the game rejects a filter with an unknown base name: only names that NeverSink's file uses are written
  const known = new Set(neversink.split(/\r?\n/).filter((l) => /^#?\s*BaseType ==/.test(l)).flatMap(quoted));
  const out = []; const report = { tiers: new Map(), kept: [], unknown: [], jackpots: [], stacks: [], bases: [], exceptional: [] };
  const rule = (show, name, tier, kind, conds, maybe = false, step = tier) => { out.push(`${show ? 'Show' : 'Hide'} # [V] ${name}`, ...conds.map((c) => `\t${c}`), ...(show ? style(tier, kind, maybe, config.sounds[step]).map((s) => `\t${s}`) : []), ''); };
  const list = (names) => `BaseType == ${[...new Set(names)].sort().map((n) => `"${n}"`).join(' ')}`;
  const title = (t) => out.push(`#${'='.repeat(78)}`, `# ${t}`, `#${'='.repeat(78)}`, '');
  const group = () => { const m = new Map(); return { add: (k, v) => (m.get(k) ?? m.set(k, []).get(k)).push(v), get: (k) => m.get(k) ?? [], keys: () => [...m.keys()] }; };

  // ---- 1. uniques: the filter sees the base only, so a base counts with the best unique that can drop at random
  title('傳奇（poe.ninja）：同一個底有多種傳奇時，用最貴的那件決定顏色');
  const nsUnique = new Map();
  for (const b of blocks.filter((x) => x.head.includes('$type->uniques'))) for (const n of quoted(b.lines.find((l) => l.startsWith('BaseType')) ?? '')) if (!nsUnique.has(n)) nsUnique.set(n, b.head.match(/\$tier->(\S+)/)[1]);
  const uni = new Map();
  for (const [type, rows] of Object.entries(economy.types)) {
    if (!/^Unique/.test(type)) continue;
    // Runeforged/Runemastered bases are made by players, they never drop
    for (const x of rows) if (x.base && x.value != null && !x.corrupted && !/^Rune(forged|mastered) /.test(x.base)) (uni.get(x.base) ?? uni.set(x.base, []).get(x.base)).push({ name: x.en, zh: x.zh, ex: x.value * toEx, listings: x.listings ?? 0 });
  }
  const u = group();
  for (const [base, all] of uni) {
    if (!known.has(base)) { report.unknown.push(`${base}（傳奇底）`); continue; }
    const random = all.filter((x) => !config.notRandomDrops[x.name]).sort((a, b) => b.ex - a.ex);
    const best = random[0]?.ex ?? 0;
    let t = tierOf(best);
    if (!t && all.some((x) => x.ex >= L[LOW])) t = LOW; // a boss-only prize on a cheap base: visible, but quiet
    if (!t) { u.add('hide', base); continue; }
    const common = [...random].sort((a, b) => b.listings - a.listings)[0];
    const jackpot = best >= L.A && random.length > 1 && tierOf(common.ex) !== t && common.ex < L.A;
    if (jackpot) report.jackpots.push({ base, best: random[0].zh, ex: best, common: common.zh, commonEx: common.ex });
    u.add(`${all.length > 1 ? 'several' : 'one'} ${jackpot ? `JACKPOT ${t}` : t}`, base); // several uniques share the base: which one it is shows after identifying
  }
  for (const t of TIERS) for (const j of ['', 'JACKPOT ']) for (const n of ['one', 'several']) if (u.get(`${n} ${j}${t}`).length) rule(true, `unique ${n} ${j}${t}`, j.trim() || t, 'unique', ['Rarity Unique', list(u.get(`${n} ${j}${t}`))], n === 'several', t);
  if (u.get('hide').length) rule(false, 'unique below minimum', null, null, ['Rarity Unique', 'Corrupted False', list(u.get('hide'))]);

  // ---- 2. everything on the currency exchange, and tablets
  title('通貨、符文、精髓、預兆、寶石、碎片、碑牌（poe.ninja）');
  const g = group(); const seen = new Set();
  const place = (cat, name, ex, { conds = [], quiet = false, stack = true, zh } = {}) => {
    let t = tierOf(ex); if (quiet && t) t = LOW;
    const k = JSON.stringify([cat, conds]);
    if (stack && ex > 0) {
      // a pile is worth its size: 4 x 0.3 exalted passes 1 exalted
      let last = 1;
      for (const up of [...TIERS].reverse()) { const n = Math.ceil(L[up] / ex); if (n > last && n <= 20 && !(quiet && up !== LOW)) { g.add(JSON.stringify([cat, [...conds, `StackSize >= ${n}`], up, n]), name); last = n; if (!t && up === LOW) report.stacks.push({ name: zh, n, ex }); } }
    }
    report.tiers.set(zh, t ?? '-');
    if (t) g.add(JSON.stringify([cat, conds, t, 1]), name);
    else if (config.keep[name]) { g.add(JSON.stringify([cat, conds, 'KEEP', 1]), name); report.kept.push({ name: zh, en: name, ex, why: config.keep[name] }); }
    else g.add(JSON.stringify([cat, conds, 'HIDE', 0]), name);
    return k;
  };
  for (const [type, rows] of Object.entries(economy.types)) {
    if (/^Unique/.test(type)) continue;
    const cat = CATEGORY[type] ?? 'currency';
    for (const x of rows) {
      if (x.value == null || !x.en || x.en === 'Verisium') continue;
      const ex = exOf(x);
      if (type === 'UncutGems') {
        const m = x.en.match(/^(Uncut \w+ Gem) \(Level (\d+)\)$/);
        if (m) place(cat, m[1], ex, { conds: [`GemLevel ${m[2]}`], quiet: x.volume < config.lowVolumeDivine, stack: false, zh: x.zh }); else report.unknown.push(x.en);
        continue;
      }
      if (!known.has(x.en)) { report.unknown.push(`${x.zh} (${x.en}) ${ex.toFixed(1)} ex`); continue; }
      if (type === 'PrecursorTablets') { place(x.variant ? `${cat}:${x.variant}` : cat, x.en, ex, { conds: [`Rarity ${x.variant ?? 'Normal Magic Rare'}`], quiet: x.listings < 10, stack: false, zh: x.zh }); continue; }
      if (seen.has(x.en)) continue; seen.add(x.en);
      place(cat, x.en, ex, { quiet: x.volume != null && x.volume < config.lowVolumeDivine, zh: x.zh, conds: type === 'Fragments' ? ['Rarity Normal Magic Rare'] : [] });
    }
  }
  const order = [...TIERS, 'KEEP', 'HIDE'];
  for (const k of g.keys().map((s) => [s, JSON.parse(s)]).sort(([, a], [, b]) => b[3] - a[3] || order.indexOf(a[2]) - order.indexOf(b[2]))) {
    const [cat, conds, t, n] = k[1];
    const names = list(g.get(k[0]));
    // uncut gems: NeverSink writes them without "==" because the level is a condition of its own
    rule(t !== 'HIDE', `${cat} ${t}${n > 1 ? ` stack ${n}` : ''}`, t, cat, [...conds, conds.some((c) => c.startsWith('GemLevel')) ? names.replace('== ', '') : names]);
  }

  // ---- 3. things without a market price that are used every day
  title('探險與日常：沒有達到最低價，但是保留');
  rule(true, 'verisium KEEP', 'KEEP', 'currency', [`StackSize >= ${config.verisiumMinStack}`, 'BaseType == "Verisium"']);
  rule(true, 'gold KEEP', 'KEEP', 'currency', [`StackSize >= ${config.goldMinStack}`, 'BaseType == "Gold"']);

  // ---- 3b. low waystones with a price typed in by hand: poe.ninja has none, and NeverSink hides everything below tier 15
  for (const [tier, ex] of Object.entries(config.waystones?.exalted ?? {})) { const t = tierOf(ex); if (t) { rule(true, `waystone tier ${tier} ${t}`, t, 'map', [`WaystoneTier >= ${tier}`, `WaystoneTier <= ${tier}`, 'Class == "Waystones"']); report.tiers.set(`換界石（階級 ${tier}）`, t); } }

  // ---- 4. white bases (Trade2 survey)
  title('白裝基底（Trade2 查價）：物品等級越高越貴，所以先比 82，再比 81、79');
  const clean = ['Corrupted False', 'Mirrored False', 'Rarity Normal'];
  const b = group(); const unid = group(); const UT = [5, 4, 3, 2, 1]; const cfg = config.bases;
  const worth = (p, min = cfg.minExalted) => (p?.est != null && (p.low ?? p.est) >= min ? p.est : 0);
  for (const base of bases) {
    if (!known.has(base.name)) { report.unknown.push(`${base.zh}（基底）`); continue; }
    let value = 0; let forUnid = 0; const row = {}; const asked = steps(base).map(([label]) => prices[key(base.name, label)]).filter((p) => p?.est != null);
    for (const [label] of [...steps(base)].reverse()) { // a higher item level can never be worth less
      value = Math.max(value, worth(prices[key(base.name, label)]));
      forUnid = Math.max(forUnid, worth(prices[key(base.name, label)], config.unidentified.whiteMinExalted)); // its own minimum
      const t = tierOf(value); row[label] = value; if (t) b.add(`${label}|${t}`, base.name);
      for (const R of ['Magic', 'Rare']) for (const tier of UT) { const u = tierOf(unidentifiedValue(forUnid, base.class, tier, config.unidentified, R)); if (u) unid.add(`${label}|${R}|${tier}|${u}`, base.name); }
    }
    if (asked.length && !worth(asked.at(-1)) && (asked.length === steps(base).length || !value)) b.add('hide', base.name);
    const st = steps(base); const price = (lb) => prices[key(base.name, lb)]; let low = -1; while (low + 1 < st.length && priceKnown(st, low + 1, price, KEEP_LOOKING)) low++;
    if (low >= 0) unid.add(`hide|${low === st.length - 1 ? 0 : st[low][1]}`, base.name); // 0 = every item level is known
    if (value) report.bases.push({ name: base.name, zh: base.zh, class: base.class, ...row });
  }
  const labels = ['82', '81', '80', '79'];
  const twoSlot = ['"Body Armours"', '"Bows"', '"Crossbows"', '"Quarterstaves"', '"Staves"', '"Talismans"', '"Traps"', '"Two Hand Maces"', '"Two Hand Swords"']; // up to 2 sockets are normal here, 1 on all others
  const baseRules = (ts) => { for (const lv of labels) for (const t of ts) if (b.get(`${lv}|${t}`).length) rule(true, `base ${lv} ${t}`, t, 'base', [...clean, `ItemLevel >= ${lv}`, list(b.get(`${lv}|${t}`))]); };
  baseRules(TIERS);
  // asked on Trade2 and not worth the minimum: also hide what NeverSink would show. Extra sockets and quality above 20 stay with NeverSink.
  if (b.get('hide').length) {
    const plain = [...clean, 'Quality <= 20', list(b.get('hide'))];
    rule(false, 'base below minimum, two sockets', null, null, [...plain, 'Sockets <= 2', `Class == ${twoSlot.join(' ')}`]);
    rule(false, 'base below minimum', null, null, [...plain, 'Sockets <= 1']);
  }

  // extra sockets or quality above 20: NeverSink shows them on every base; hidden where the cheapest offers of the class are below the minimum for white bases
  for (const [cls, [, sockets]] of Object.entries(CLASSES)) for (const kind of ['sockets', 'quality']) {
    const e = exceptional[`${cls}|${kind}`]; if (e?.est == null) continue;
    report.exceptional.push({ cls, kind, sockets, est: e.est, show: worth(e) > 0 });
    const cond = kind === 'sockets' ? [`Sockets >= ${sockets}`, 'Quality <= 20'] : ['Quality >= 21', `Sockets <= ${sockets - 1}`];
    const t = tierOf(worth(e)); const plain = [...clean, 'ItemLevel >= 79', `Class == "${cls}"`, ...cond];
    if (t) rule(true, `white ${cls} extra ${kind} ${t}`, t, 'base', plain); else rule(false, `white ${cls} extra ${kind} below minimum`, null, null, plain);
  }

  // ---- 4b. the same bases as unidentified magic or rare items: value = share of the white price x tier factor, high tiers first
  title('貴底的未鑑定藍裝、金裝：白裝價 x 比例 x 階級倍率');
  for (const lv of labels) for (const R of ['Magic', 'Rare']) for (const tier of UT) for (const t of TIERS) {
    const names = unid.get(`${lv}|${R}|${tier}|${t}`); if (!names.length) continue;
    rule(true, `unid ${lv} ${R} tier ${tier} ${t}`, t, `base:${R}`, ['Corrupted False', 'Mirrored False', 'Identified False', `Rarity ${R}`, `ItemLevel >= ${lv}`, ...(tier > 1 ? [`UnidentifiedItemTier >= ${tier}`] : []), list(names)], true);
  }

  // ---- 5. craft targets
  title('可以自己洗的底，與鑑定後的 +4 近戰技能');
  if (config.craft.plus4Identified) for (const R of ['Magic', 'Rare']) rule(true, `identified +4 melee ${R} A`, 'A', `craft:${R}`, ['Corrupted False', 'Identified True', 'ItemLevel >= 81', `Rarity ${R}`, 'Class == "Daggers" "One Hand Maces" "Spears"', 'HasExplicitMod >=1 "of War"'], true);
  if (config.craft.whiteMace81) rule(true, 'white one-hand mace 81 C', 'C', 'craft', [...clean, 'ItemLevel >= 81', 'Class == "One Hand Maces"']);
  // unidentified one-hand maces that can roll +4 to all melee skills: the white price says nothing about them, the odds per item tier do
  if (config.craft.mace81FromTier) {
    const mace = ['Corrupted False', 'Identified False', 'ItemLevel >= 81', 'Class == "One Hand Maces"'];
    for (const [R, from] of Object.entries(config.craft.mace81FromTier)) rule(true, `mace 81 ${R} C`, 'C', `craft:${R}`, [...mace, `Rarity ${R}`, ...(from > 1 ? [`UnidentifiedItemTier >= ${from}`] : [])], true);
    rule(false, 'mace 81 low tier', null, null, [...mace, 'Mirrored False', 'Rarity Magic Rare', 'Quality <= 20', 'Sockets <= 1']);
  }

  // ---- 6. magic and rare items on priced bases that did not pass above: hidden instead of left to NeverSink. Extra sockets and quality above 20 stay with NeverSink.
  title('有查到價格、但估價不到最低價的未鑑定藍裝、金裝');
  for (const lv of [0, 82, 81, 80, 79]) {
    const names = unid.get(`hide|${lv}`); if (!names.length) continue;
    const plain = ['Corrupted False', 'Mirrored False', 'Identified False', 'Rarity Magic Rare', 'Quality <= 20', ...(lv ? [`ItemLevel >= ${lv}`] : []), list(names)];
    rule(false, `unid ${lv || 'any'} below minimum, two sockets`, null, null, [...plain, 'Sockets <= 2', `Class == ${twoSlot.join(' ')}`]);
    rule(false, `unid ${lv || 'any'} below minimum`, null, null, [...plain, 'Sockets <= 1']);
  }

    const version = neversink.match(/VERSION:\s*(\S+)/)?.[1] ?? '?';
  const head = [`#${'='.repeat(78)}`, `# ${config.name}：只顯示 ${config.minExalted} 崇高以上的掉落物（T15 地圖用）`, `# 價格：poe.ninja ${economy.fetchedAt.slice(0, 16)} UTC，1 神聖 = ${div.toFixed(0)} 崇高；白裝基底：Trade2 查價`, `# 底色＝價值：紅 10 神聖以上 | 橘棕 1–10 神聖 | 暗金 20 崇高–1 神聖 | 深棕 5–20 崇高 | 近黑 1–5 崇高 | 紫 這個底可能是大獎`, `# 外框：白 確定有價 | 青 可能有價，要鑑定 | 灰 不到最低價但保留。文字＝階級顏色`, `# 底層：NeverSink ${version} UBER-PLUS-STRICT。由 tools/value-filter 產生，不要手改`, `#${'='.repeat(78)}`, ''];
  const text = `${[...head, ...out].join('\n')}\n#${'='.repeat(78)}\n# [BASE FILTER] 以下為官方 NeverSink PoE2 1.0 完整底座，只拿掉聲音\n#${'='.repeat(78)}\n${mute(neversink)}`;
  return { text, report, limits: L, version };
}
