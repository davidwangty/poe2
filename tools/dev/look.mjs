// The game data on one command. A name gives the official text, level needs, tier, anoint and price; a name that is not exact gives what it can mean.
//   node tools/dev/look.mjs "Multishot II" 武裝力量 "Holy Longsword" 曝曬 [--full]
//   node tools/dev/look.mjs --text "移動速度" --type affix --tag boots        records whose effect holds these words
//   node tools/dev/look.mjs 48198                                            a passive by id, with its neighbours
//   node tools/dev/look.mjs "Fireball" --levels 1,20,25 [--quality 20]       effect lines per gem level (needs the local PoB copy)
//   node tools/dev/look.mjs --shape [type]                                   the fields of a record type, for a script
import fs from 'node:fs';
import path from 'node:path';
import { ROOT } from '../lib/core.mjs';
import { records, exact, near, withText, fold, TYPES } from '../lib/records.mjs';
import { loadNames } from '../lib/names.mjs';
import { titleOf, family } from '../lib/rules.mjs';

const opts = { full: false }, names = [], argv = process.argv.slice(2);
for (let i = 0; i < argv.length; i++) {
  const a = argv[i];
  if (a === '--full') opts.full = true;
  else if (a === '--shape') opts.shape = argv[i + 1] && !argv[i + 1].startsWith('--') ? argv[++i] : 'all';
  else if (a === '--levels') opts.levels = /^\d+(,\d+)*$/.test(argv[i + 1] ?? '') ? argv[++i].split(',').map(Number) : [1, 10, 20, 21];
  else if (['--text', '--type', '--tag', '--quality'].includes(a) && argv[i + 1]) opts[a.slice(2)] = argv[++i];
  else if (a.startsWith('--')) { console.error(`unknown option ${a}; there are: --full --text <words> --type <t,…> --tag <t,…> --levels [1,20] --quality <n> --shape [type]`); process.exit(1); }
  else names.push(a);
}
const LIMIT = opts.full ? 6000 : 460;
const cut = (s, n = LIMIT) => { s = String(s).replace(/\s*\n\s*/g, ' / '); return s.length > n ? s.slice(0, n) + '…' : s; };

const eco = (() => { try { return JSON.parse(fs.readFileSync(path.join(ROOT, 'data/economy/conquerors-of-wraeclast/latest.json'), 'utf8')); } catch { return null; } })();
const rows = Object.values(eco?.types ?? {}).flatMap((t) => Object.values(t.items ?? t.lines ?? t));
const exalted = (en) => { const x = rows.find((r) => (r.en || r.name) === en); return x ? x.value * eco.rates.exalted : null; };
const price = (v) => (v == null ? '' : v >= eco.rates.exalted * 0.8 ? ` [${(v / eco.rates.exalted).toFixed(2)} div]` : ` [${v.toFixed(v < 10 ? 2 : 0)} ex]`);

let all;
try { all = records(opts.type ? { type: opts.type.split(',') } : {}); } catch (e) { console.error(e.message); process.exit(1); }
const title = (r) => (r.type === 'rule' ? titleOf(r.raw) : '') || [r.zh, r.en && `(${r.en})`].filter(Boolean).join(' ') || '(no name)';

/** One record in one line. Augments with the same name differ by slot and are printed together. */
function show(r, group = [r]) {
  if (r.type === 'augment') return `augment ${title(r)}${price(exalted(r.en))} ${cut(group.map((a) => `${a.raw.slot}: ${a.lines.join('、')}${a.raw.lvl ? ` (Lv ${a.raw.lvl})` : ''}`).join(' ◆ '))}`;
  if (r.type === 'passive') {
    const n = r.raw, sum = (n.recipe ?? []).reduce((a, b) => a + (exalted(b) || 0), 0);
    return `passive ${r.id} ${title(r)} ${r.facts.join(' ')}: ${cut(r.lines.join(' / '))}${n.recipe?.length ? ` | anoint ${n.recipe.join(' + ')}${price(sum)}` : ''}`;
  }
  if (r.type === 'rule') return `rule ${r.id} [${r.facts.join('；')}] ${title(r)}：${cut([r.raw.fact, r.raw.catch].filter(Boolean).join('。'))}${opts.full && r.raw.quote ? ` ◆ 原文：${cut(r.raw.quote)}` : ''}${r.raw.page ? ` → ${r.raw.page}` : ''}`;
  const english = opts.full && r.linesEn.length ? ` ◆ EN: ${r.linesEn.join(' / ')}` : '';
  return `${r.type} ${title(r)}${price(exalted(r.en))} ${cut([r.facts.join('；'), r.lines.join(' / ')].filter(Boolean).join(' ◆ ') + english)}`;
}
function lines(found, max) {
  const out = [], seen = new Set();
  for (const r of found) {
    const key = r.type === 'augment' ? `augment|${r.en}` : `${r.type}|${r.id}`; if (seen.has(key)) continue; seen.add(key);
    if (out.length === max) { out.push(`+${found.length - max} more, --full shows them`); break; }
    out.push(show(r, found.filter((x) => x.type === r.type && x.en === r.en)));
  }
  return out;
}
const neighbours = (r) => { const of = new Map(records({ type: 'passive' }).map((x) => [x.id, x])); return (r.raw.links ?? []).map((id) => `${id} ${of.get(String(id))?.zh || of.get(String(id))?.en || ''} ${cut(of.get(String(id))?.lines.join(' / ') ?? '', 60)}`); };

function answer(q) {
  const hit = exact(all, q);
  if (hit.length) {
    // a rune is in the currency list too; there only its bonded lines are new
    const crafted = new Set(hit.filter((r) => ['augment', 'emotion', 'essence', 'alloy', 'affinity'].includes(r.type)).map((r) => r.en));
    const out = lines(opts.full ? hit : hit.filter((r) => r.type !== 'currency' || !crafted.has(r.en)), opts.full ? 40 : 6);
    if (/^\d+$/.test(q)) for (const r of hit.filter((x) => x.type === 'passive')) out.push(...neighbours(r).map((x) => `  next to ${x}`));
    const names = new Set(hit.flatMap((r) => [r.en, family(r.en)])); out.push(...lines(all.filter((r) => r.type === 'rule' && !hit.includes(r) && r.raw.about.some((en) => names.has(en) || names.has(family(en)))), 12));
    return out;
  }
  const close = near(all.filter((r) => r.type !== 'affix'), q), kinds = new Set(close.map((r) => `${r.type}|${r.en}`));
  if (close.length && kinds.size <= 3) return [`≈ no exact name, the nearest:`, ...lines(close, 4)];
  if (close.length) return [`?? ${[...new Map(close.map((r) => [`${r.type}|${r.en}`, r])).values()].slice(0, 10).map((r) => `${r.type} ${title(r)}`).join('；')}${kinds.size > 10 ? `；+${kinds.size - 10} more` : ''}`];
  if (opts.type) return [`?? nothing in ${opts.type} is called this; without --type the other kinds are searched too`];
  const known = [...loadNames(ROOT).values()].filter((e) => fold(e.en).includes(fold(q)) || [...e.zh].some((z) => z.includes(q))).slice(0, 7);
  return [known.length ? `?? only a name, no data: ${known.map((e) => `${[...e.zh].join('/')} (${e.en})`).join('；')}` : '?? no official name contains this'];
}

/** Affixes of one family are the tiers of one line: first and last tier, or all with --full. */
function search() {
  const found = withText(all, opts.text ?? '', opts.tag ? opts.tag.split(',') : []), out = [], done = new Set();
  for (const r of found) {
    const m = r.raw;
    if (r.type === 'affix') {
      const same = (x) => x.type === 'affix' && x.raw.from === m.from && x.raw.group === m.group && x.raw.kind === m.kind && x.raw.slots.join() === m.slots.join() && x.at.length === r.at.length && x.at.every((l, i) => l.replace(/[\d.()+-]+/g, '#') === r.at[i].replace(/[\d.()+-]+/g, '#'));
      if (done.has(r)) continue; const tiers = found.filter(same); tiers.forEach((x) => done.add(x));
      const shown = opts.full || tiers.length < 3 ? tiers : [tiers[0], tiers.at(-1)];
      out.push(`affix ${m.from} ${m.kind} ${m.group} [${m.slots.join(' ') || 'special'}] ${tiers.length} tier${tiers.length > 1 ? 's' : ''}: ${shown.map((x) => `Lv ${x.raw.lvl} ${x.lines.join('、')}`).join(' → ')}`);
    } else if (r.type === 'passive') {
      if (done.has(r)) continue; const same = found.filter((x) => x.type === 'passive' && x.en === r.en && x.at.join() === r.at.join()); same.forEach((x) => done.add(x));
      out.push(`passive ${same.slice(0, 3).map((x) => x.id).join(', ')}${same.length > 3 ? ` … ${same.length} nodes` : ''} ${title(r)} ${r.raw.kind}${r.raw.asc ? ` ${r.raw.asc}` : ''} ${cut(r.at.join(' / '), opts.full ? LIMIT : 200)}`);
    } else if (r.type === 'augment') out.push(`augment ${title(r)}${price(exalted(r.en))} ${m.slot}: ${cut(r.at.join(' / '), 200)}`);
    else out.push(`${r.type} ${title(r)}${price(exalted(r.en))} ${cut(r.at.join(' / '), opts.full ? LIMIT : 200)}`);
  }
  const shown = []; let bytes = 0;
  for (const l of out) { bytes += Buffer.byteLength(l) + 1; if (!opts.full && bytes > 5400) break; shown.push(l); }
  console.log(shown.join('\n') || `no record holds "${opts.text}"${opts.tag ? ` with tag ${opts.tag}` : ''}`);
  if (shown.length < out.length) console.log(`+${out.length - shown.length} more (${Object.entries(Object.groupBy(found, (r) => r.type)).map(([t, x]) => `${t} ${x.length}`).join(', ')}): narrow it with --type, --tag or more words, or --full`);
}

function shape() {
  const type = opts.shape === 'all' ? null : opts.shape;
  if (type && !TYPES.some((t) => t.type === type)) { console.error(`no type "${type}"; there are: ${TYPES.map((t) => t.type).join(', ')}`); process.exit(1); }
  if (!type) { for (const t of TYPES) { const r = records({ type: t.type }); console.log(`${t.type.padEnd(9)} ${String(r.length).padStart(5)}  ${t.file}  e.g. ${title(r.find((x) => x.zh && x.lines.length) ?? r[0])}`); } console.log(`every record: { type, id, zh, en, tags, facts, lines, linesEn, raw }\nimport { records, exact, near, withText } from './tools/lib/records.mjs';   records({ type: 'gem' })`); return; }
  const list = records({ type }), fields = new Map();
  for (const r of list) for (const [k, v] of Object.entries(r.raw)) if (v !== undefined) { const f = fields.get(k) ?? { n: 0, v }; f.n++; fields.set(k, f); }
  for (const [k, f] of fields) console.log(`raw.${k.padEnd(12)} ${f.n}/${list.length}  ${cut(JSON.stringify(f.v), 150)}`);
  const tags = Object.entries(Object.groupBy(list.flatMap((r) => r.tags), (t) => t)).sort((a, b) => b[1].length - a[1].length);
  console.log(`tags (${tags.length}): ${tags.slice(0, 45).map(([t, x]) => `${t} ${x.length}`).join(', ')}`);
}

/** Effect lines per gem level, computed by PoB itself. */
async function levels(q) {
  const list = records({ type: 'gem' }), hits = exact(list, q), gems = hits.length ? hits : near(list, q).slice(0, 2);
  if (!gems.length) return [`?? no gem named ${q}`];
  const { startPob } = await import('../pob-headless/pob.mjs'), pob = await startPob(), out = [];
  for (const g of gems) {
    const code = `
local want, levels, quality, out = ${JSON.stringify(g.en)}, { ${opts.levels.join(', ')} }, ${Number(opts.quality ?? 0)}, {}
local seen = {}
for _, gem in pairs(data.gems) do if gem.name == want and not seen[gem.grantedEffectId] then
  seen[gem.grantedEffectId] = true
  local effects = { gem.grantedEffect }
  for _, e in ipairs(gem.additionalGrantedEffects or {}) do effects[#effects + 1] = e end
  for ei, e in ipairs(effects) do for si, set in ipairs(e.statSets or {}) do for _, lv in ipairs(levels) do
    local at = e.levels[lv]
    if at then
      local stats = calcLib.buildSkillInstanceStats({ level = lv, quality = quality }, e, set)
      local text = {}
      for i, l in ipairs((data.describeStats(stats, set.statDescriptionScope))) do text["" .. i] = l end
      local cost = {}
      for k, v in pairs(at.cost or {}) do cost[k] = v end
      local own = set.levels[lv] or {}
      out[#out + 1] = { skill = e.name, part = set.label, order = ei * 100 + si, level = lv, need = at.levelRequirement, cost = cost, crit = own.critChance or at.critChance, base = own.baseMultiplier or at.baseMultiplier, speed = at.attackSpeedMultiplier, mana = at.manaMultiplier, spirit = at.spiritReservationFlat, cooldown = at.cooldown, text = text }
    end
  end end end
end end
local r = {}
for i, x in ipairs(out) do r["" .. i] = x end
return r`;
    const r = await pob.ask({ op: 'eval', code }), got = Object.values(r.result ?? r.value ?? r).filter((x) => x && typeof x === 'object' && x.level);
    const parts = Object.groupBy(got, (x) => x.order); out.push(`${title(g)}${opts.quality ? ` quality ${opts.quality}` : ''}${got.length ? '' : ': PoB has no level table for it'}`);
    for (const set of Object.values(parts)) {
      const text = (x) => Object.entries(x.text).filter(([k]) => /^\d+$/.test(k)).sort((a, b) => a[0] - b[0]).map(([, v]) => v), same = set.length > 1 ? text(set[0]).filter((l) => set.every((x) => text(x).includes(l))) : [];
      out.push(`  [${[...new Set([set[0].skill, set[0].part].filter(Boolean))].join(' · ')}]${same.length ? ` every level: ${same.join(' / ')}` : ''}`);
      for (const x of set.sort((a, b) => a.level - b.level)) out.push(`  Lv ${x.level}: ${[x.need != null && `needs ${x.need}`, ...Object.entries(x.cost ?? {}).filter(([, v]) => typeof v === 'number').map(([k, v]) => `${k} ${v}`), x.crit && `crit ${x.crit}%`, x.base && `attack damage ${Math.round(x.base * 100)}%`, x.speed && `attack speed ${x.speed}%`, x.mana && `cost multiplier ${x.mana}%`, x.spirit && `spirit ${x.spirit}`, x.cooldown && `cooldown ${x.cooldown}s`].filter(Boolean).join(', ')} | ${text(x).filter((l) => !same.includes(l)).join(' / ')}`);
    }
  }
  pob.close();
  return out;
}

if (opts.shape) shape();
else if (opts.text || (opts.tag && !names.length)) search();
else if (!names.length) { console.error('give a name, or --text, --shape'); process.exit(1); }
else for (const q of names) console.log(`# ${q}\n  ${(opts.levels ? await levels(q) : answer(q)).join('\n  ')}`);
