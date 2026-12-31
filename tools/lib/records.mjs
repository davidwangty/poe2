// Every fact of the game data in one shape, whatever file it comes from. look.mjs prints it; scripts import it:
//   import { records, exact, near, withText } from './tools/lib/records.mjs';
//   records({ type: 'affix' }).filter((r) => r.tags.includes('boots'))
// A record: { type, id, zh, en, tags, facts, lines, linesEn, raw }
//   facts    short facts that are not effects (level, cost, base type)
//   lines    effect lines as shown to the player, 繁中 where the official text is known, otherwise English; linesEn the English ones
//   raw      the row of the source file, for the fields only that type has (`node tools/dev/look.mjs --shape <type>` lists them)
import fs from 'node:fs';
import path from 'node:path';
import { ROOT } from './core.mjs';
import { passives } from './passives.mjs';

const pair = (lines) => ({ lines: lines.map((l) => l.zh ?? l.en), linesEn: lines.map((l) => l.en) });
const entries = (o) => Object.entries(o ?? {}).map(([k, v]) => `${k} ${v}`);
const slotted = (rows, slot) => ({ lines: rows.flatMap((m) => pair(m.lines).lines.map((l) => `${slot(m)}: ${l}`)), linesEn: rows.flatMap((m) => pair(m.lines).linesEn.map((l) => `${slot(m)}: ${l}`)) });
/** [type, source file, rows of the file → records without type] */
const SOURCES = [
  ['gem', 'data/dict/gems.json', (all) => all.map((g) => ({ id: g.slug, zh: g.zh, en: g.en, tags: [g.kind, g.attr, g.type, ...(g.tags ?? [])], facts: [g.kind, g.attr, `T${g.tier ?? '-'}`, ...entries(g.props), ...(g.needs ?? [])], lines: [g.desc, ...(g.parts ?? []).flatMap((p) => p.stats), ...(g.quality ?? []).map((q) => `品質：${q}`)], linesEn: [], raw: g }))],
  ['unique', 'data/dict/uniques.json', (all) => all.map((u) => ({ id: u.slug, zh: u.zh, en: u.en, tags: [u.kind, u.baseEn, u.baseZh], facts: [`${u.baseZh} (${u.baseEn})`, u.req], lines: [...(u.implicit ?? []), ...(u.mods ?? [])], linesEn: u.modsEn ?? [], raw: u }))],
  ['augment', 'data/dict/crafting.json', (c) => c.augments.map((a) => ({ id: `${a.en}|${a.slot}`, zh: a.zh, en: a.en, tags: [a.type, a.slot], facts: [a.type, a.slot, a.lvl ? `Lv ${a.lvl}` : ''], ...pair(a.lines), raw: a }))],
  ['emotion', 'data/dict/crafting.json', (c) => c.emotions.map((e) => ({ id: e.en, zh: e.zh, en: e.en, tags: e.mods.map((m) => m.jewel), facts: [`tier ${e.tier}`], ...slotted(e.mods, (m) => `${m.jewel} ${m.kind}`), raw: e }))],
  ['essence', 'data/dict/crafting.json', (c) => c.essences.map((e) => ({ id: e.en, zh: e.zh, en: e.en, tags: [e.family, ...e.mods.map((m) => m.slot)], facts: [e.family], ...slotted(e.mods, (m) => `${m.slot} ${m.kind}`), raw: e }))],
  ['alloy', 'data/dict/alloys.json', (all) => all.map((a) => ({ id: a.en, zh: a.zh, en: a.en, tags: a.mods.flatMap((m) => [m.slot, m.slotEn]), facts: [], lines: a.mods.map((m) => `${m.slot}: ${m.lines.join('、')}`), linesEn: a.mods.map((m) => `${m.slotEn}: ${m.linesEn.join(', ')}`), raw: a }))],
  ['affinity', 'data/dict/affinities.json', (all) => all.map((a) => ({ id: a.en, zh: a.zh, en: a.en, tags: [a.tag, a.tier], facts: [a.tier], ...pair(a.lines), raw: a }))],
  ['currency', 'data/dict/currency.json', (all) => all.map((c) => ({ id: c.slug, zh: c.zh, en: c.en, tags: [c.kind], facts: [c.kind, ...entries(c.props)], lines: c.lines ?? [], linesEn: c.linesEn ?? [], raw: c }))],
  ['keyword', 'data/dict/keywords.json', (all) => all.map((k) => ({ id: k.id, zh: k.zh, en: k.en, tags: [], facts: [], lines: [k.text], linesEn: [k.textEn], raw: k }))],
  ['passive', 'data/tree/passives.json', (_, root) => Object.entries(passives(root)).flatMap(([id, n]) => [[id, n], ...Object.entries(n.as ?? {}).map(([who, v]) => [`${id} ${who}`, { ...n, ...v, as: undefined }])]).map(([id, n]) => ({ id, zh: n.zh ?? '', en: n.en ?? '', tags: [n.kind, n.asc].filter(Boolean), facts: [n.kind, n.asc], lines: [...(n.lines ?? []), ...Object.values(n.choices ?? {}).flat()].filter((l) => typeof l === 'string'), linesEn: n.linesEn ?? [], raw: n }))],
  ['atlas', 'data/tree/atlas-nodes.json', (f) => Object.entries(f.nodes).map(([id, n]) => ({ id, zh: n.zh, en: n.en, tags: [], facts: [n.needs], lines: n.stats ?? [], linesEn: n.statsEn ?? [], raw: n }))],
  ['base', 'data/dict/bases.json', (all) => all.map((b) => ({ id: b.en, zh: b.zh ?? '', en: b.en, tags: [b.class, b.sub, ...b.tags], facts: [b.class, b.sub, ...entries(b.req), ...entries(b.stats), b.sockets ? `sockets ${b.sockets}` : ''], ...pair(b.lines), raw: b }))],
  ['affix', 'data/dict/affixes.json', (all) => all.map((m) => ({ id: m.id, zh: '', en: m.en, tags: [m.from, m.kind, ...m.slots, ...m.tags], facts: [m.kind, `Lv ${m.lvl}`, m.slots.join(' ')], ...pair(m.lines), raw: m }))],
  // what decides whether a build works, about the things in `raw.about` (tools/lib/rules.mjs)
  ['rule', 'data/rules.json', (all) => all.map((r) => ({ id: r.id, zh: r.title ?? '', en: '', tags: [r.kind, r.topic, r.severity, ...r.about], facts: [r.kind, r.topic, r.status], lines: [r.fact, r.catch, r.quote], linesEn: [], raw: r }))],
];
export const TYPES = SOURCES.map(([type, file]) => ({ type, file }));

const cache = new Map();
/** All records, or only those of one type (or a list of types). */
export function records({ type, root = ROOT } = {}) {
  const want = type ? [type].flat() : TYPES.map((t) => t.type), wrong = want.find((t) => !TYPES.some((x) => x.type === t));
  if (wrong) throw new Error(`no record type "${wrong}"; there are: ${TYPES.map((t) => t.type).join(', ')}`);
  return SOURCES.filter(([t]) => want.includes(t)).flatMap(([t, file, make]) => {
    const key = `${root}|${t}`;
    if (!cache.has(key)) cache.set(key, make(JSON.parse(fs.readFileSync(path.join(root, file), 'utf8')), root).map((r) => ({ type: t, ...r, tags: [...new Set(r.tags.filter(Boolean))], facts: r.facts.filter(Boolean), lines: r.lines.filter(Boolean) })));
    return cache.get(key);
  });
}

export const fold = (s) => String(s ?? '').toLowerCase().replace(/[’‘]/g, "'").replace(/\s+/g, ' ').trim();
/** Records with exactly this name (繁中 or English) or id. */
export const exact = (list, q) => { const f = fold(q); return list.filter((r) => f && (fold(r.zh) === f || fold(r.en) === f || fold(r.id) === f)); };

// "The Pandemonius" = "Pandemonius", "Multishot II" = "Multishot"
const core = (s) => fold(s).replace(/^the /, '').replace(/ (i|ii|iii|iv|v)$/, '').replace(/[ivx]+$/, (m) => (/[\u4e00-\u9fff]/.test(s) ? '' : m)).trim();
function distance(a, b, max) {
  if (Math.abs(a.length - b.length) > max) return max + 1;
  let row = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const next = [i];
    for (let j = 1; j <= b.length; j++) next[j] = Math.min(row[j] + 1, next[j - 1] + 1, row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    row = next;
  }
  return row[b.length];
}
/** The records a name that is not exact can mean, best kind of match only: same name but for "The" or the numeral, then part of a name, then all words, then a typing mistake. */
export function near(list, q) {
  const f = fold(q), c = core(q), words = f.split(/[\s,()（）]+/).filter(Boolean); if (!f) return [];
  const names = (r) => [r.zh, r.en].filter(Boolean).map(fold);
  const steps = [
    (r) => [r.zh, r.en].some((n) => n && core(n) === c),
    (r) => names(r).some((n) => n.includes(f)),
    (r) => words.length > 1 && words.every((w) => names(r).some((n) => n.includes(w))),
    (r) => f.length > 5 && names(r).some((n) => distance(n, f, 2) <= 2),
  ];
  for (const step of steps) { const found = list.filter(step); if (found.length) return found.sort((a, b) => (a.en || a.zh).length - (b.en || b.zh).length); }
  return [];
}

/** Records whose effect lines, facts or tags hold every one of these words (繁中 or English), with the lines that match. */
export function withText(list, text, tags = []) {
  const words = fold(text).split(' ').filter(Boolean), want = tags.map(fold);
  return list.flatMap((r) => {
    if (!want.every((t) => r.tags.some((x) => fold(x) === t))) return [];
    const at = r.lines.map((l, i) => [l, r.linesEn.length === r.lines.length ? r.linesEn[i] : '']).filter(([a, b]) => words.every((w) => fold(a).includes(w)) || words.every((w) => fold(b).includes(w))).map(([l]) => l);
    if (!at.length && r.linesEn.length !== r.lines.length) at.push(...r.linesEn.filter((l) => words.every((w) => fold(l).includes(w))));
    return at.length ? [{ ...r, at: [...new Set(at)] }] : [];
  });
}
