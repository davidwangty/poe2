// data/rules.json: names exist, quotes are still official text, every check can be read, the generated pages are current, and a small build breaks the right rules.
import { loadRules, KINDS, ATOMS, FUNCTIONS, parseAtom, broken, rulesFor, family } from '../tools/lib/rules.mjs';
import { records } from '../tools/lib/records.mjs'; import { rulePages } from '../tools/lib/gen-rules.mjs'; import { ROOT } from '../tools/lib/core.mjs';
import fs from 'node:fs'; import path from 'node:path';
let errors = 0; const ok = (what, pass) => { if (!pass) { errors++; console.log(`✗ ${what}`); } };
const rules = loadRules(), all = records().filter((r) => r.type !== 'rule'), byName = new Map(); for (const r of all) for (const k of new Set([r.en, family(r.en)])) byName.set(k, [...(byName.get(k) ?? []), r]);
const lf = (t) => t.replace(/\r\n/g, '\n'), flat = (t) => t.replace(/\s+/g, '');
ok('ids are used once', new Set(rules.map((r) => r.id)).size === rules.length);
for (const r of rules) {
  ok(`${r.id}: kind ${r.kind}`, KINDS[r.kind]); ok(`${r.id}: severity ${r.severity}`, ['error', 'warn'].includes(r.severity));
  ok(`${r.id}: a quote or a status says where it comes from`, r.quote || r.status || r.kind === 'spirit');
  for (const en of r.about) ok(`${r.id}: no official thing named "${en}"`, byName.has(en));
  if (r.quote) ok(`${r.id}: "${r.quote}" is no longer in the official text of ${r.about.join(', ')}`, (r.about.length ? r.about.flatMap((en) => byName.get(en) ?? []) : all).some((x) => [...x.lines, ...x.linesEn].some((l) => flat(l).includes(flat(r.quote)))));
  const atoms = [r.check?.when, r.check?.unless, ...(r.check?.any ?? [])].flat().filter(Boolean);
  for (const a of atoms) { const [kind, v] = parseAtom(a); ok(`${r.id}: atom "${a}"`, ATOMS[kind]); if (['gem', 'link', 'level', 'item', 'passive', 'asc'].includes(kind) && !v.startsWith('/')) ok(`${r.id}: the check names "${v}", which does not exist`, byName.has(kind === 'level' ? v.replace(/[<>]-?\d+$/, '') : v)); }
  if (r.check?.fn) ok(`${r.id}: function ${r.check.fn}`, FUNCTIONS[r.check.fn]);
}
for (const [f, text] of rulePages(ROOT)) ok(`${f} is not current: node tools/cli.mjs gen-rules`, lf(fs.readFileSync(path.join(ROOT, f), 'utf8')) === lf(text));
const gem = (name, level = 20) => ({ name, level }), build = (over) => ({ level: 90, ascendancy: '', points: 100, output: {}, config: [], groups: [], items: [], passives: [], ...over }), ids = (b) => broken(b, rules).map((x) => x.rule.id);
const traps = [gem('Dart Traps'), gem('Calculated Traps')];
ok('traps without a detonator are found', ids(build({ groups: [{ name: 'a', gems: traps }] })).includes('calculated-traps-needs-detonator'));
ok('a detonator in another group is enough', !ids(build({ groups: [{ name: 'a', gems: traps }, { name: 'b', gems: [gem('Detonate')] }] })).includes('calculated-traps-needs-detonator'));
ok('Impale beside Dart Traps is found, in another group not', ids(build({ groups: [{ name: 'a', gems: [gem('Dart Traps'), gem('Impale')] }] })).includes('impale-support-blocks-extraction') && !ids(build({ groups: [{ name: 'a', gems: [gem('Dart Traps')] }, { name: 'b', gems: [gem('Impale')] }] })).includes('impale-support-blocks-extraction'));
const curse = (level, gemLevel) => ids(build({ level, groups: [{ name: 'a', gems: [gem('Despair', gemLevel)] }] })).includes('curse-level-cap');
ok('a curse gem of level 16 is too low at level 90, enough at 66; level 18 is always enough', curse(90, 16) && !curse(66, 16) && !curse(90, 18));
ok('rules about what the build uses are listed', rulesFor(build({ groups: [{ name: 'a', gems: traps }] }), rules).some((r) => r.about.includes('Calculated Traps')));
console.log(errors ? `rules: ${errors} failed` : 'rules: PASS'); process.exitCode = errors ? 1 : 0;
