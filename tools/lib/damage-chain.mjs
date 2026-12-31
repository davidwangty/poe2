// A build's damage as a chain of stages, each measured in "how many normal hits is this worth".
// Method: kb/04-mechanics/damage-method-1.0.md. Command: tools/dev/chain.mjs. Test: tests/damage-chain.test.mjs.
//
// Spec: { zh, tags: [words of the skill], have: [English names it already uses], enemy: { fire: 0, … }, stages: [ … ], variants: [ { zh, set: { 'stage.key': value } } ] }
// First stage:  { id, zh, types: { physical: 50, … }, inc, incBy: { chaos: 0 }, more: [n], crit: { chance, bonus, incChance, incBonus }, count, decay, speedInc, extra, extraAs }
// Next stages:  { id, zh, from, takes: [types], rate, inc, more: [n], count, seconds, incSeconds, cap: { perSecond (at speedInc 0), limit }, parts: [{ as, rate, feeds }], as, mech, uses }
//   takes  which damage types count (the gate)      parts  separate pieces that add to each other; feeds: false = the next stage does not see it
//   mech   word in item texts that raises this stage   uses   word for "one more time" (extraction)
import fs from 'node:fs'; import path from 'node:path'; import { loadPrices } from './live-prices.mjs';
import { passives } from './passives.mjs';
export const ROOT = path.resolve(import.meta.dirname, '../..');
export const TYPE_ZH = { physical: '物理', fire: '火焰', cold: '冰冷', lightning: '閃電', chaos: '混沌' };
const TYPES = Object.keys(TYPE_ZH); const ELEMENTS = ['fire', 'cold', 'lightning'];
const pct = (n) => 1 + (n || 0) / 100; const prod = (l) => (l || []).reduce((a, n) => a * pct(n), 1); const sum = (o) => Object.values(o).reduce((a, b) => a + b, 0);
export const clone = (o) => JSON.parse(JSON.stringify(o));

/** Strikes that get weaker: the k-th one deals k × decay percent less. */
export function strikes(count = 1, decay = 0) { let s = 0; for (let k = 0; k < count; k++) s += Math.min(1, count - k) * Math.max(0, 1 - (decay * k) / 100); return s; }

export function run(spec) {
  const out = {}, feed = {}; const stages = []; let total = 0;
  for (const s of spec.stages) {
    let o = {}, f = null;
    if (s.types) {
      const c = s.crit; const crit = c ? 1 + (Math.min(100, c.chance) / 100) * (c.bonus / 100) : 1; const k = prod(s.more) * crit * strikes(s.count, s.decay) * (spec.perSecond ? pct(s.speedInc) : 1);
      for (const [t, v] of Object.entries(s.types)) o[t] = v * pct((s.inc || 0) + (s.incBy?.[t] || 0)) * k;
    } else {
      const first = spec.stages[0]; const src = feed[s.from]; if (!src) throw new Error(`stage ${s.id}: unknown source ${s.from}`);
      const seen = s.takes ? s.takes.reduce((a, t) => a + (src[t] || 0), 0) : sum(src); const secs = s.seconds ? s.seconds * pct(s.incSeconds) : 1;
      const kept = s.cap ? Math.min(1, s.cap.limit / (s.cap.perSecond * pct(spec.perSecond ? first.speedInc : 0) * secs)) : 1; const v = seen * ((s.rate ?? 100) / 100) * pct(s.inc) * prod(s.more) * strikes(s.count, s.decay) * secs * kept;
      if (s.parts) { f = {}; for (const p of s.parts) { const x = (v * p.rate) / 100; o[p.as] = (o[p.as] || 0) + x; if (p.feeds !== false) f[p.as] = (f[p.as] || 0) + x; } } else o = { [s.as || s.takes?.[0] || 'physical']: v };
    }
    out[s.id] = o; feed[s.id] = f || o; const dealt = s.deals ? Object.entries(o).reduce((a, [t, v]) => a + v * (1 - (spec.enemy?.[t] || 0) / 100), 0) : 0;
    total += dealt; stages.push({ id: s.id, zh: s.zh, out: o, sum: sum(o), dealt });
  }
  return { stages, total };
}

/** Same spec with changes: { 'store.inc': 157, 'extract.parts.1.feeds': false }. */
export function withSet(spec, set) {
  const s = clone(spec);
  for (const [k, v] of Object.entries(set)) { const [id, ...p] = k.split('.'); let o = id === 'enemy' ? (s.enemy ??= {}) : s.stages.find((x) => x.id === id); if (!o) throw new Error(`no stage ${id}`); while (p.length > 1) o = o[p.shift()] ??= {}; o[p[0]] = v; }
  return s;
}

/** One change on one stage. v: inc | incType | more | crit | critBonus | extra | count | seconds | limit | speed | pen */
export function apply(spec, e) {
  const s = spec.stages.find((x) => x.id === e.stage); const n = e.n;
  if (e.v === 'inc') s.inc = (s.inc || 0) + n;
  else if (e.v === 'incType') for (const t of e.types) (s.incBy ??= {})[t] = (s.incBy[t] || 0) + n;
  else if (e.v === 'more') (s.more ??= []).push(n);
  else if (e.v === 'count') s.count = (s.count ?? 1) + n;
  else if (e.v === 'seconds') s.incSeconds = (s.incSeconds || 0) + n;
  else if (e.v === 'limit') s.cap.limit += n;
  else if (e.v === 'speed') s.speedInc = (s.speedInc || 0) + n;
  else if (e.v === 'crit' && s.crit) { const a = s.crit.incChance || 0; s.crit.chance = e.flat ? s.crit.chance + n * pct(a) : (s.crit.chance * pct(a + n)) / pct(a); if (!e.flat) s.crit.incChance = a + n; }
  else if (e.v === 'critBonus' && s.crit) { const a = s.crit.incBonus || 0; s.crit.bonus = e.flat ? s.crit.bonus + n * pct(a) : (s.crit.bonus * pct(a + n)) / pct(a); if (!e.flat) s.crit.incBonus = a + n; }
  else if (e.v === 'extra') { const base = e.of ? s.types[e.of] || 0 : sum(s.types) / pct(s.extra); const t = s.extraAs || e.as; s.types[t] = (s.types[t] || 0) + (base * n) / 100; if (!e.of) s.extra = (s.extra || 0) + n; }
  else if (e.v === 'noBonus') { if (s.crit) s.crit.bonus = 0; }
  else if (e.v === 'drop') for (const t of e.types) s.types[t] = 0;
  else if (e.v === 'pen') for (const t of e.types) if (spec.enemy?.[t] > 0) spec.enemy[t] = Math.max(0, spec.enemy[t] - n);
  return spec;
}
export function gain(spec, effects) { const s = clone(spec); for (const e of effects) apply(s, e); return (run(s).total / run(spec).total - 1) * 100; }

/** What one more step of everything is worth, best first. */
export function marginals(spec) {
  const r = []; const add = (zh, e) => { const g = gain(spec, [e]); if (Math.abs(g) > 0.005) r.push({ zh, gain: g }); };
  for (const s of spec.stages) {
    const m = s.mech || s.zh; add(s.types ? '增加傷害 +10%' : `增加${m}幅度 +10%`, { stage: s.id, v: 'inc', n: 10 });
    if (s.types) { if (s.crit) { add('暴擊率 +1%（基礎）', { stage: s.id, v: 'crit', n: 1, flat: true }); add('增加暴擊率 +10%', { stage: s.id, v: 'crit', n: 10 }); add('增加暴擊傷害加成 +10%', { stage: s.id, v: 'critBonus', n: 10 }); } for (const t of s.extraAs ? [s.extraAs] : TYPES) add(`額外${TYPE_ZH[t]}傷害 +10%`, { stage: s.id, v: 'extra', as: t, n: 10 }); if (spec.perSecond) add('增加攻擊速度 +10%', { stage: s.id, v: 'speed', n: 10 }); }
    if (s.uses || s.count > 1) add(`${s.uses || '次數'} +1 次`, { stage: s.id, v: 'count', n: 1 });
    if (s.seconds) add(`${m}持續時間 +10%`, { stage: s.id, v: 'seconds', n: 10 }); if (s.cap) add(`${m}上限 +1 層`, { stage: s.id, v: 'limit', n: 1 });
  }
  return r.sort((a, b) => b.gain - a.gain);
}

// ---------- item texts → changes ----------
const N = String.raw`[+]?(?:\(([\d.]+)\s*[—–-]\s*([\d.]+)\)|([\d.]+))`; const num = (m, i = 1) => (m[i] != null ? (+m[i] + +m[i + 1]) / 2 : +m[i + 2]);
const OTHERS = /敵人會?獲得|引爆造成|召喚物|友方|盟友|夥伴|圖騰|荊棘|格擋|承受|受到|偷取|補償|反射|標記的敵人對|敵人造成的|異常狀態|持續傷害/; const BOSS = /對?(稀有(和|或)傳奇)(敵人)?/g; const COND = /若|當|期間|近期|低於|時(?=[，會增造有所]|$)|達到上限|對(?!稀有).{0,14}(敵人|目標)|每|存在範圍|消耗|處於|滿/;
// Words that tie a line to one kind of skill or weapon. The spec's tags say which of them the build has.
const ONLY = ['法術', '祈願', '近戰', '投射物', '陷阱', '圖騰', '擲彈', '伏擊', '戰吼', '箭矢', '弩箭', '植物', '重擊', '雙手', '錘', '劍', '長矛', '匕首', '弓', '細杖', '魔符', '法杖'];
const FILL = /被?輔助的?技能|你的|全域|造成|武器|擊中|技能|直接|[的與和、及，]|對[^，]*?(敵人|目標)/g;
const typesOf = (w) => (w === '元素' ? ELEMENTS : TYPES.filter((t) => TYPE_ZH[t] === w));

/** Changes that one line of official text makes to this spec, or [] when it does nothing that the model knows. */
export function effectsOf(line, spec) {
  const r = []; const first = spec.stages.find((s) => s.types); const cap = line.match(new RegExp(`至多${N}%`)); const cond = COND.test(line.replace(BOSS, '')); const add = (e) => r.push({ ...e, cond }); const val = (m) => (cap && /每/.test(line) ? num(cap) : num(m));
  for (const s of spec.stages) {
    if (!s.mech || !line.includes(s.mech)) { if (!s.uses || !new RegExp(s.uses).test(line)) continue; }
    let m;
    if (s.mech && (m = line.match(new RegExp(`(增加|減少)${N}%([^，；]*)`))) && m[5].includes(s.mech) && /幅度|效果|傷害/.test(m[5]) && !/持續時間|機率/.test(m[5]) && !OTHERS.test(m[5].replace(/異常狀態/, ''))) add({ stage: s.id, v: 'inc', n: (m[1] === '減少' ? -1 : 1) * val([0, ...m.slice(2)]) });
    if (s.mech && (m = line.match(new RegExp(`${N}%(更多|更少)[^，；]*幅度`)))) add({ stage: s.id, v: 'more', n: (m[4] === '更少' ? -1 : 1) * val(m) });
    if (s.mech && s.seconds && (m = line.match(new RegExp(`(增加|減少)${N}%[^，；]*持續時間`)))) add({ stage: s.id, v: 'seconds', n: (m[1] === '減少' ? -1 : 1) * num([0, ...m.slice(2)]) });
    if (s.cap && (m = line.match(new RegExp(`${N}[^，；%]*最大[^，；]*(數量|層)`)))) add({ stage: s.id, v: 'limit', n: num(m) });
    if (s.uses && new RegExp(s.uses).test(line)) { if ((m = line.match(new RegExp(`${N}%滿溢機率`)))) add({ stage: s.id, v: 'count', n: num(m) / 100 }); else if (/額外/.test(line) && !/無法/.test(line) && (m = line.match(new RegExp(`${N}層`)))) add({ stage: s.id, v: 'count', n: num(m) }); }
  }
  if (first && /^你沒有暴擊傷害加成/.test(line)) return [{ stage: first.id, v: 'noBonus', n: 0 }];
  const none = first && line.match(/^(?:你?(?:不能|無法)造成|無)(元素|物理|火焰|冰冷|閃電|混沌)傷害$/); if (none) return [{ stage: first.id, v: 'drop', types: typesOf(none[1]), n: 0 }];
  if (r.length || !first || OTHERS.test(line) || ONLY.some((w) => line.includes(w) && !(spec.tags || []).some((t) => t.includes(w)))) return r;
  const own = (w) => (spec.tags || []).reduce((a, t) => a.replaceAll(t, ''), w.replace(FILL, '')); let m;
  for (m of line.matchAll(new RegExp(`獲得(?:等同於)?(?:(物理|火焰|冰冷|閃電|混沌|元素)?傷害${N}%|${N}%(物理|火焰|冰冷|閃電|混沌|元素)?傷害)的額外(物理|火焰|冰冷|閃電|混沌)傷害`, 'g'))) add({ stage: first.id, v: 'extra', as: typesOf(m[9])[0], of: typesOf(m[1] || m[8])[0], n: m[2] != null || m[4] != null ? num(m, 2) : num(m, 5) });
  if (r.length) return r;
  if ((m = line.match(new RegExp(`傷害穿透${N}%[^，]*?(元素|火焰|冰冷|閃電|混沌)?抗性`)))) add({ stage: first.id, v: 'pen', types: m[4] ? typesOf(m[4]) : ELEMENTS, n: num(m) });
  else if ((m = line.match(new RegExp(`(增加|減少)?${N}%的?([^，]*?)暴擊(率|傷害)`))) && !own(m[5]).trim()) { if (m[1] || /^\+/.test(line)) add({ stage: first.id, v: m[6] === '率' ? 'crit' : 'critBonus', flat: !m[1], n: (m[1] === '減少' ? -1 : 1) * val([0, ...m.slice(2)]) }); }
  else if ((m = line.match(new RegExp(`(增加|減少)${N}%([^，]*?)速度`)))) { if (spec.perSecond && !own(m[5]).trim() && /攻擊|技能/.test(m[5])) add({ stage: first.id, v: 'speed', n: (m[1] === '減少' ? -1 : 1) * val([0, ...m.slice(2)]) }); }
  else if ((m = line.match(new RegExp(`(增加|減少)${N}%([^，]*?)傷害(?!加成)`)))) { const w = own(m[5]).trim(); const n = (m[1] === '減少' ? -1 : 1) * val([0, ...m.slice(2)]); const raw = m[5].match(/物理|火焰|冰冷|閃電|混沌|元素/); if (raw && !w.replace(raw[0], '')) add({ stage: first.id, v: 'incType', types: typesOf(raw[0]), n }); else if (!w) add({ stage: first.id, v: 'inc', n }); }
  else if ((m = line.match(new RegExp(`${N}%(更多|更少)([^，]*?)傷害(?!加成)`)))) { const raw = m[5].match(/物理|火焰|冰冷|閃電|混沌|元素/); const w = own(m[5]).trim().replace(raw?.[0] || '', ''); const share = raw ? typesOf(raw[0]).reduce((a, t) => a + (first.types[t] || 0), 0) / sum(first.types) : 1; if (!w && share) add({ stage: first.id, v: 'more', n: (m[4] === '更少' ? -1 : 1) * val(m) * share }); }
  return r;
}

const read = (f) => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', f), 'utf8')); const list = (x) => (Array.isArray(x) ? x : Object.values(x));
// A line that starts with a bullet belongs to the line above it, so it keeps that line as its condition.
const split = (l) => { let head = ''; return l.filter((x) => typeof x === 'string').flatMap((x) => x.split('\n')).map((x) => x.trim()).filter(Boolean).map((x) => { if (x.startsWith('•')) return `${head} ${x}`; head = /[:：]$/.test(x) ? `當${x}` : ''; return x; }); };
const LOCAL = /^(增加[^%]*%(物理|元素|混沌)?傷害$|附加.*傷害$|\+[^%]*%暴擊率$|增加[^%]*%(攻擊速度|暴擊率)$)/;
/** Everything a build can be made of: { zh, en, kind, slot, lines, needs, price (exalted, or null) }. */
// fight settings: by name, else the one made for this skill, else a plain pinnacle boss. Returns { name, zh, config, xml } with the build's own settings dropped where the fight says so
export function fightOf(xml, skill, name) {
  const all = read('build-logic/fights.json'); const key = name && name !== 'none' ? name : name ? null : Object.keys(all).find((k) => skill && all[k].skill === skill); if (key && !all[key]) throw new Error(`no fight ${key}: ${Object.keys(all).filter((k) => k !== '_doc').join(', ')}`);
  const f = key ? all[key] : { zh: '巔峰頭目，其他照存檔裡的設定', config: { enemyIsBoss: 'Pinnacle' } }; return { name: key || 'none', zh: f.zh, config: f.config, xml: f.replace ? xml.replace(/<Input [^>]*\/>/g, '') : xml };
}

export function loadParts() {
  let p; try { p = loadPrices(ROOT); } catch { p = { ex: () => null, perDiv: 1 }; } const r = [];
  for (const g of list(read('dict/gems.json'))) r.push({ zh: g.zh, en: g.en, kind: g.kind === 'lineage' ? 'support' : g.kind, slot: g.kind === 'lineage' ? '血脈輔助' : g.kind === 'support' ? '輔助' : g.kind === 'spirit' ? '精魂技能' : '技能', desc: g.desc || '', needs: (g.needs || []).join(' '), lines: split([...(g.parts || []).flatMap((x) => x.stats || []), ...(g.kind === 'skill' || g.kind === 'spirit' ? [g.desc] : [])]), price: g.kind === 'lineage' ? p.ex(g.en) : null, tags: g.tags || [] });
  for (const u of list(read('dict/uniques.json'))) if (!/碑牌|聖物/.test(u.kind)) r.push({ zh: u.zh, en: u.en, kind: 'unique', slot: u.kind, lines: split([...(u.implicit || []), ...(u.mods || [])]), price: p.ex(u.en), needs: '' });
  for (const [id, n] of Object.entries(passives())) if (n.kind === 'notable' || n.kind === 'keystone') r.push({ id, zh: n.zh, en: n.en, kind: 'passive', slot: n.asc ? `昇華 ${n.asc}` : n.kind === 'keystone' ? '天賦核心' : '天賦', asc: n.asc || null, lines: split(n.lines), needs: '', price: n.recipe?.length ? n.recipe.reduce((a, b) => (a == null || p.ex(b) == null ? null : a + p.ex(b)), 0) : null });
  const seen = new Set(); for (const a of read('dict/crafting.json').augments) { const k = `${a.en} ${a.slot}`; if (seen.has(k)) continue; seen.add(k); r.push({ zh: a.zh, en: a.en, kind: 'rune', slot: a.slot, lines: split((a.lines || []).map((l) => l.zh)), needs: '', price: p.ex(a.en) }); }
  return { parts: r, perDiv: p.perDiv, date: p.date };
}

const RUNE_SLOT = { 匕首: 'dagger', 長矛: 'spear', 弓: 'bow', 十字弓: 'crossbow', 單手錘: 'one hand mace', 雙手錘: 'two hand mace', 細杖: 'quarterstaff', 長杖: 'staff', 法杖: 'wand', 權杖: 'sceptre', 單手劍: 'one hand sword', 雙手劍: 'two hand sword', 魔符: 'talisman' };
const COST = /無法|不能|沒有|需要|更少|減少|失去|承受|消耗|不會/;
const FORMS = ['近戰', '投射物', '法術', '召喚物', '陷阱', '圖騰', '擲彈', '引導', '戰吼', '標記', '詛咒', '光環', '重擊', '奉獻', '鬥旗', '弩箭', '箭矢', '護甲值'];
/** Parts ranked by what they do to the total: gain = lines that always work, upTo = with the best single condition, unread = lines the model does not know. */
export function rankParts(spec, parts, { kind, max, asc, weapon, perDiv = 1 } = {}) {
  const WEAPONS = /法杖|雙手劍|細杖|魔符|十字弓|法器|圓盾|箭袋|長矛|長杖|匕首|單手劍|輕盾|雙手錘|單手錘|塔盾|紋章盾|權杖|弓|sword|mace|axe|claw|flail|spear|bow|staff|dagger|wand|sceptre|talisman|caster/i; const r = [];
  for (const p of parts) {
    if (p.kind === 'rune' && weapon && WEAPONS.test(p.slot) && !weapon.split(',').some((w) => RUNE_SLOT[w] === p.slot)) continue; if (spec.have?.includes(p.en)) continue;
    const isWeapon = ((p.kind === 'rune' && /^weapon$/.test(p.slot)) || p.kind === 'unique' || p.kind === 'rune') && WEAPONS.test(p.slot) && !/盾|箭袋|法器/.test(p.slot);
    if (kind && p.kind !== kind) continue; if (p.kind === 'skill' || p.kind === 'spirit') continue; if (p.asc && p.asc !== asc) continue; if (weapon && p.kind === 'unique' && WEAPONS.test(p.slot) && !weapon.split(',').includes(p.slot)) continue;
    if (max != null && p.price != null && p.price > max * perDiv) continue; if (p.kind === 'support' && FORMS.some((w) => p.desc.split('。')[0].includes(w) && !(spec.tags || []).includes(w))) continue;
    // Damage and speed on a weapon change its own base: only PoB knows that. A support helps only with its 被輔助 lines.
    const lines = [...new Set(p.lines)].filter((l) => !(isWeapon && LOCAL.test(l)) && !(p.kind === 'support' && !/被?輔助/.test(l)));
    const read = lines.map((l) => ({ l, e: effectsOf(l, spec) })).filter((x) => x.e.length); if (!read.length) continue;
    const sure = read.filter((x) => !x.e.some((y) => y.cond)).flatMap((x) => x.e); const g = gain(spec, sure);
    const best = read.filter((x) => x.e.some((y) => y.cond)).map((x) => ({ l: x.l, g: gain(spec, [...sure, ...x.e]) })).sort((x, y) => y.g - x.g)[0];
    if (Math.abs(g) < 0.05 && !(best && Math.abs(best.g) >= 0.05)) continue;
    r.push({ ...p, gain: g, upTo: best && best.g > g ? best.g : null, when: best?.l, text: read.filter((x) => !x.e.some((y) => y.cond)).map((x) => x.l).join('；'), isWeapon, cost: lines.filter((l) => COST.test(l) && !read.some((x) => x.l === l && x.e.every((y) => y.n > 0))), unread: lines.length - read.length });
  }
  return r.sort((a, b) => (b.upTo ?? b.gain) - (a.upTo ?? a.gain));
}

// ---------- one mechanic: which part plays which role ----------
export const ROLES = { gate: '什麼傷害算數', apply: '誰施加', amp: '放大', use: '抽取、引爆、消耗', cap: '上限', payoff: '有它就變強的', recover: '回復', trap: '限制和代價' };
export function roleOf(line, mech) {
  const K = `(?:${mech})`; const has = (s) => new RegExp(s).test(line); if (!has(K)) return null;
  if (has(`(無法|不能|不會)[^，；]*${K}|${K}[^，；]*(無法|不能|不會|免疫)|(減少|更少)[^，；]*${K}|${K}[^，；]*更少`)) return 'trap';
  if (has(`(恢復|回復|獲得)[^，；]*(生命|魔力|能量護盾|保護)`)) return 'recover';
  if (has(`視同|視為|轉換|轉化|改為|也(可以|會)?(造成|施加|貢獻)|貢獻`)) return 'gate';
  if (has(`最大[^，；]*${K}|${K}[^，；]*(上限|最大)`)) return 'cap';
  if (has(`(每有一|每層|每一層)[^，；]*${K}|(對|處於|身上)[^，；]*${K}[^，；]*(敵人|目標|狀態)`) && !has(`${K}[^，；]*幅度`)) return 'payoff';
  if (has(`(抽取|榨取|消耗|引爆|移除|擴散)[^，；]*${K}|${K}[^，；]*(抽取|榨取|消耗|引爆|移除|擴散)`)) return 'use';
  if (has(`(增加|更多|\\+)[^，；]*${K}|${K}[^，；]*(增加|更多|加速)`)) return 'amp';
  return 'apply';
}
export function findRoles(mech, parts, { asc, kind } = {}) {
  const r = {}; for (const p of parts) { if ((p.asc && asc && p.asc !== asc) || (kind && p.kind !== kind)) continue; for (const l of p.lines) { const k = roleOf(l, mech); if (k && !(r[k] ??= []).some((x) => x.en === p.en)) r[k].push({ ...p, text: l }); } }
  return r;
}

// ---------- chain from a PoB build ----------
const PROBES = [['增加傷害 +10%', '10% increased Damage', { v: 'inc', n: 10 }], ['更多傷害 +10%', '10% more Damage', { v: 'more', n: 10 }], ['增加暴擊率 +10%', '10% increased Critical Hit Chance', { v: 'crit', n: 10 }], ['增加暴擊傷害加成 +10%', '10% increased Critical Damage Bonus', { v: 'critBonus', n: 10 }], ['增加攻擊速度 +10%', '10% increased Attack Speed', { v: 'speed', n: 10 }], ['額外混沌傷害 +10%', 'Gain 10% of Damage as Extra Chaos Damage', { v: 'extra', as: 'chaos', n: 10 }], ['額外火焰傷害 +10%', 'Gain 10% of Damage as Extra Fire Damage', { v: 'extra', as: 'fire', n: 10 }]];
/** Reads the first stage from a PoB build. verify: also asks PoB for seven real changes, to compare with the chain. */
export async function specFromPob({ xml, file, skill, fight, verify }) {
  const F = fightOf(xml || fs.readFileSync(file, 'utf8'), skill, fight);
  const { startPob } = await import('../pob-headless/pob.mjs'); const pob = await startPob();
  try {
    const info = await pob.ask({ op: 'load', xml: F.xml, skill, config: F.config, brief: true });
    const checks = [];
    const e = await pob.ask({ op: 'eval', code: `local b = ...; local p = b.calcsTab.mainEnv.player; local s = p.mainSkill; local o = p.output; local e = b.calcsTab.mainEnv.enemy; local cfg = s.weapon1Cfg or s.skillCfg; local r = { name = s.activeEffect.grantedEffect.name, inc = {}, more = {}, hit = {}, eff = {}, extra = 0, have = {} }
for n, sl in pairs(b.itemsTab.activeItemSet) do local it = type(sl) == "table" and sl.selItemId and b.itemsTab.items[sl.selItemId]; if it then r.have[#r.have + 1] = it.title or it.name; for _, u in ipairs(it.runes or {}) do r.have[#r.have + 1] = tostring(u) end end end
for _, n in pairs(b.spec.allocNodes) do if n.type ~= "Normal" then r.have[#r.have + 1] = n.dn end end
for _, g in ipairs(b.skillsTab.socketGroupList) do local main = false; for _, x in ipairs(g.gemList or {}) do if x.nameSpec == r.name then main = true end end; if main then for _, x in ipairs(g.gemList) do r.have[#r.have + 1] = x.nameSpec end end end
for _, k in ipairs({ "Damage", "PhysicalDamage", "FireDamage", "ColdDamage", "LightningDamage", "ChaosDamage", "ElementalDamage", "CritChance", "CritMultiplier", "Speed" }) do r.inc[k] = s.skillModList:Sum("INC", cfg, k); r.more[k] = s.skillModList:More(cfg, k) end
for _, h in ipairs({ "MainHand", "OffHand" }) do if type(o[h]) == "table" then for _, t in ipairs({ "Physical", "Fire", "Cold", "Lightning", "Chaos" }) do r.hit[t] = (r.hit[t] or 0) + (o[h][t .. "HitAverage"] or 0) end end end
for _, t in ipairs({ "Physical", "Fire", "Cold", "Lightning", "Chaos" }) do if (r.hit[t] or 0) == 0 then r.hit[t] = o[t .. "HitAverage"] or 0 end; r.extra = r.extra + s.skillModList:Sum("BASE", cfg, "DamageGainAs" .. t); local h = type(o.MainHand) == "table" and o.MainHand or o; local db = b.calcsTab.mainEnv.enemyDB; local res = db:Sum("BASE", nil, t .. "Resist") + ((t == "Fire" or t == "Cold" or t == "Lightning") and db:Sum("BASE", nil, "ElementalResist") or 0); local el = (t == "Fire" or t == "Cold" or t == "Lightning") and "ElementalDamageTaken" or nil; local taken = (1 + db:Sum("INC", cfg, "DamageTaken", t .. "DamageTaken", el) / 100) * db:More(cfg, "DamageTaken", t .. "DamageTaken", el); r.eff[t] = h[t .. "EffMult"] or (1 - math.min(res, 75) / 100) * taken end
local w = type(o.MainHand) == "table" and o.MainHand or o; r.crit = w.CritChance or o.CritChance; r.mult = w.CritMultiplier or o.CritMultiplier; r.dps = o.CombinedDPS; r.speed = o.Speed; return r` });
    if (verify) { const q = await pob.ask({ op: 'mods', cases: PROBES.map(([zh, mod]) => ({ key: zh, lines: [mod] })) }); PROBES.forEach(([zh, , c], i) => checks.push({ zh, c, dps: q.list[i].output.CombinedDPS })); }
    const x = e.result ?? e; const low = Object.fromEntries(TYPES.map((t) => [t, t[0].toUpperCase() + t.slice(1)])); const incBy = {}, types = {};
    for (const t of TYPES) { incBy[t] = (x.inc[`${low[t]}Damage`] || 0) + (ELEMENTS.includes(t) ? x.inc.ElementalDamage || 0 : 0); const v = x.hit[low[t]] || 0; if (v) types[t] = v / (x.eff[low[t]] || 1) / pct(x.inc.Damage + incBy[t]); }
    const base = sum(types); for (const t in types) types[t] = +((types[t] / base) * 100).toFixed(2);
    const gem = list(read('dict/gems.json')).find((g) => g.en === x.name) || {}; const r1 = (n) => +Number(n).toFixed(1);
    return { zh: `${gem.zh || x.name}（PoB）`, tags: [...new Set([gem.type, ...(gem.tags || []), '近戰', '投射物', '法術'].filter((t, i, a) => t && (i < a.length - 3 || (gem.tags || []).includes(t))))], fight: F.zh, perSecond: true, checks, have: x.have, dps: Math.round(x.dps || info.output?.CombinedDPS || 0), enemy: Object.fromEntries(TYPES.map((t) => [t, +((1 - (x.eff[low[t]] ?? 1)) * 100).toFixed(1)]).filter(([, v]) => v)),
      stages: [{ id: 'hit', zh: gem.zh || x.name, types, inc: r1(x.inc.Damage), incBy, extra: r1(x.extra), crit: { chance: r1(x.crit), bonus: r1((x.mult - 1) * 100), incChance: r1(x.inc.CritChance), incBonus: r1(x.inc.CritMultiplier) }, speedInc: r1(x.inc.Speed), deals: true }] };
  } finally { pob.close(); }
}
