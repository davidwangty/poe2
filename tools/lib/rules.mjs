// The mechanics and rules of the game that decide whether a build works: data/rules.json, one rule per line.
// Guides are checked against them (tests/validate-guides.mjs), characters too (tools/dev/health.mjs), and the tables of
// kb/04-mechanics/support-constraints-1.0.md are written from them (tools/lib/gen-rules.mjs). Edit the JSON, nothing else.
//   id, kind       kind: a key of KINDS
//   about          official English names of what the rule is about; title when it is about no single thing
//   fact, catch    what is true; what goes wrong when you do not know it. In an idea: the direction to think in; its price
//   quote          a whole official line of an `about` record; without one, status says where the fact comes from
//   status         official | pob | measured | players | open (nobody knows yet)
//   severity       error: it does not work · warn: it works, at a price · an idea has none, it is never a fault
//   page           kb page#heading with the explanation
//   spirit         [II, I] spirit cost of the two tiers
//   guide          what a guide that uses the support must write: mention (one of these words somewhere), context (regex on the same line),
//                  sameAct (skill in the same act of the companion), notOn (skills it does not work with); for a skill: sameLine, forbid (regex)
//   check          when a character breaks the rule, or when an idea is worth a thought (without a check: when the build uses one of `about`): { when: [atoms], unless: [atoms] }, { any: [[atoms], …] } or { fn: name of a FUNCTION }
import path from 'node:path';
import { ROOT, readJson } from './core.mjs';
import { records, exact } from './records.mjs';
import { passives } from './passives.mjs';
import { POINTS_MAX } from './weapon-sets.mjs';

export const KINDS = { needs: '要配別的東西才有用', cost: '會關掉某些效果', spirit: '會多占精魂', only: '只能插在某些技能', skill: '技能本身的限制', gear: '裝備的限制', law: '遊戲機制', pob: 'PoB 算不準的地方', open: '還沒有答案', idea: '配裝時可以想的方向' };
export const loadRules = (root = ROOT) => readJson(path.join(root, 'data/rules.json'));

/** Name without its tier. */
export const family = (en) => en.replace(/ (I|II|III|IV|V)$/, '');
const things = (root) => records({ root }).filter((r) => r.type !== 'rule' && r.type !== 'affix');
/** Official names of what the rule is about, [{ zh, en }]. */
export const namesOf = (rule, root = ROOT) => rule.about.map((en) => ({ en, zh: exact(things(root), en).find((r) => r.en === en && r.zh)?.zh ?? '' }));
export const titleOf = (rule, root = ROOT) => rule.title ?? namesOf(rule, root).map((n) => `${n.zh} (${n.en})`).join('、');
export const textOf = (rule, root = ROOT) => `${titleOf(rule, root)}：${[rule.fact, rule.catch].filter(Boolean).join('。')}`;

/** The name to look for in a guide: a support counts in every tier, except where only one tier costs spirit. */
export const guideName = (rule, root = ROOT) => { const [n] = namesOf(rule, root); return rule.kind === 'spirit' ? n : { en: family(n.en), zh: family(n.zh) }; };

// ---- characters ----
// A build: { level, ascendancy, points, output, gain (GAINS), config: [lines], groups: [{ name, gems: [{ name, level }] }], items: [{ slot, name, base, lines }], passives: [{ id, name, asc, lines }] }
// Gems, items and passives that are switched off or not taken are not in it.
const pattern = (v) => { const m = v.match(/^\/(.*)\/$/); return m && new RegExp(m[1], 'i'); };
const sameName = (v) => { const re = pattern(v); return re ? (name) => re.test(name) : (name) => name === v || family(name) === v; };
const gemRecords = new Map();
const gemOf = (name) => { if (!gemRecords.size) for (const g of records({ type: 'gem' })) gemRecords.set(g.en, g); return gemRecords.get(name); };
const isSupport = (name) => ['support', 'lineage'].includes(gemOf(name)?.raw.kind);
const tagged = (group, tag) => group.gems.some((g) => !isSupport(g.name) && gemOf(g.name)?.tags.includes(tag));
const compare = (v, get) => { const [, name, op, n] = v.match(/^(.+?)([<>])(-?\d+)$/); const x = get(name); return x != null && (op === '<' ? x < +n : x > +n); };
const lines = (b) => [...b.items, ...b.passives].flatMap((x) => x.lines);
/** What a check can ask. `link` and `linktag` look at one skill with its supports, the others at the whole character. */
/** What one more line would give this character: readCharacter asks PoB and writes { name: % more damage } to `gain`. */
export const GAINS = { penetration: { zh: '再加 10% 元素穿透', line: 'Damage Penetrates 10% Elemental Resistances' } };
export const ATOMS = {
  gem: (b, v) => b.groups.some((g) => g.gems.some((x) => sameName(v)(x.name))),
  link: (b, v, group) => group.gems.some((x) => sameName(v)(x.name)),
  linktag: (b, v, group) => tagged(group, v),
  tag: (b, v) => b.groups.some((g) => tagged(g, v)),
  level: (b, v, group) => compare(v, (name) => group.gems.find((x) => x.name === name)?.level),
  item: (b, v) => b.items.some((x) => sameName(v)(x.name) || sameName(v)(x.base ?? '')),
  filled: (b, v) => b.items.some((x) => x.slot.startsWith(v)),
  passive: (b, v) => b.passives.some((x) => sameName(v)(x.name)),
  asc: (b, v) => b.ascendancy === v,
  text: (b, v) => lines(b).some((l) => pattern(v).test(l)),
  config: (b, v) => b.config.some((l) => pattern(v).test(l)),
  out: (b, v) => compare(v, (name) => b.output[name]),
  gain: (b, v) => compare(v, (name) => b.gain?.[name]),
  short: (b, v) => b.output[v] < b.output[`Req${v}`],
};
export const parseAtom = (atom) => { const i = atom.indexOf(':'); return [atom.slice(0, i), atom.slice(i + 1)]; };
const holds = (b, atom, group) => { const [kind, v] = parseAtom(atom); return ATOMS[kind](b, v, group); };
const value = (b, atom) => { const [kind, v] = parseAtom(atom); if (kind === 'gain') { const name = v.match(/^[A-Za-z]+/)[0]; return `${GAINS[name].zh}，對頂級頭目傷害多 ${b.gain[name].toFixed(1)}%`; } if (kind === 'out') { const name = v.match(/^[A-Za-z]+/)[0]; return `${{ LifeRegenRecovery: '每秒回復生命' }[name] ?? name} ${Math.round(b.output[name])}`; } return kind === 'short' ? `${v} ${b.output[v]}，要 ${b.output[`Req${v}`]}` : ''; };

/** Checks that count or compare. Each returns one text per place where the rule is broken. */
export const FUNCTIONS = {
  lockedPassives: (b) => { const all = passives(), have = new Set(b.passives.map((p) => String(p.id))); return b.passives.filter((p) => (all[p.id]?.needs ?? []).some((id) => !have.has(String(id)))).map((p) => `${p.name} 少了 ${all[p.id].needs.filter((id) => !have.has(String(id))).map((id) => all[id]?.zh ?? id).join('、')}`); },
  supportCategories: (b) => {
    const out = [], lineage = new Map(), of = (g) => (gemOf(g.name)?.raw.props?.['類別'] ?? '').split(/[,、，]\s*/).filter(Boolean);
    for (const group of b.groups) {
      const seen = new Map();
      for (const g of group.gems.filter((x) => isSupport(x.name))) {
        for (const c of of(g)) { if (seen.has(c)) out.push(`${group.name}：${seen.get(c)} 和 ${g.name} 都是「${c}」`); else seen.set(c, g.name); }
        if (gemOf(g.name).raw.kind === 'lineage') { if (lineage.has(g.name)) out.push(`${g.name} 插了兩顆：${lineage.get(g.name)}、${group.name}`); else lineage.set(g.name, group.name); }
      }
    }
    return out;
  },
  /** `caps`: highest monster level per gem level; from the next gem level on there is no limit. Monsters are taken as high as the character, at most 79 (T15). */
  monsterLevelCap: (b, rule) => b.groups.flatMap((g) => g.gems).filter((x) => rule.about.includes(x.name) && rule.check.caps[x.level - 1] < Math.min(b.level, 79)).map((x) => `${x.name}，${x.level} 級只到 ${rule.check.caps[x.level - 1]} 級的怪物`),
  /** Fires with fewer than two of three kinds of defence. The limits are our own judgement: half of the hits, half of the life. */
  fewDefences: (b) => {
    const n = (k) => b.output[k] ?? 0, kinds = { 閃避或格擋: Math.max(n('EvadeChance'), n('EffectiveBlockChance')) >= 40, 偏斜或護甲: n('DeflectChance') >= 40 || n('Armour') >= 5000, 能量護盾或符文保護: n('EnergyShield') + n('Ward') >= n('Life') / 2 };
    const have = Object.keys(kinds).filter((k) => kinds[k]), miss = Object.keys(kinds).filter((k) => !kinds[k]);
    return have.length < 2 ? [have.length ? `有${have[0]}，沒有${miss.join('、')}` : `${miss.join('、')}都不夠`] : [];
  },
  /** Some ascendancy passives give points themselves ("Grants 4 Passive Skill Points": Pathfinder, Oracle). */
  passivePoints: (b) => { const most = b.level - 1 + POINTS_MAX + b.passives.flatMap((p) => p.lines).reduce((n, l) => n + +(l.match(/^Grants (\d+) Passive Skill Points?$/)?.[1] ?? 0), 0); return b.points > most ? [`點了 ${b.points} 點，${b.level} 等最多 ${most} 點`] : []; },
};

/** Rules whose check matches: [{ rule, where: [text] }]. */
function matching(build, rules) {
  const out = [];
  for (const rule of rules) {
    if (!rule.check) continue;
    const { fn, when, any = [when], unless = [] } = rule.check;
    const where = fn ? FUNCTIONS[fn](build, rule) : any.flatMap((atoms) => {
      const local = [...atoms, ...unless].some((a) => ['link', 'linktag', 'level'].includes(parseAtom(a)[0]));
      return (local ? build.groups : [{ name: '', gems: [] }]).filter((g) => atoms.every((a) => holds(build, a, g)) && !unless.some((a) => holds(build, a, g)))
        .map((g) => [g.name, ...atoms.map((a) => value(build, a))].filter(Boolean).join('，'));
    });
    if (where.length) out.push({ rule, where: [...new Set(where.filter(Boolean))] });
  }
  return out;
}

/** Rules the build breaks. */
export const broken = (build, rules = loadRules()) => matching(build, rules.filter((r) => r.kind !== 'idea'));
/** Ideas worth a thought for this build: [{ rule, where }]. */
export function ideasFor(build, rules = loadRules()) {
  const ideas = rules.filter((r) => r.kind === 'idea');
  return [...matching(build, ideas), ...rulesFor(build, ideas.filter((r) => !r.check)).map((rule) => ({ rule, where: [] }))];
}

/** Rules about something the build uses, broken or not. */
export function rulesFor(build, rules = loadRules()) {
  const used = [...build.groups.flatMap((g) => g.gems.map((x) => x.name)), ...build.items.flatMap((x) => [x.name, x.base ?? '']), ...build.passives.map((x) => x.name)], names = new Set([...used, ...used.map(family)]);
  return rules.filter((r) => r.about.some((en) => names.has(en) || names.has(family(en))));
}
