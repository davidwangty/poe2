// Some passives change with the class (Crashing Wave is Assassinate on a Shadow). A guide, and its pictures, must use the version of its own class.
import fs from 'node:fs'; import path from 'node:path';
import { passives, versionsOf } from '../tools/lib/passives.mjs';
const R = path.resolve(import.meta.dirname, '..'), J = (f) => JSON.parse(fs.readFileSync(path.join(R, f), 'utf8'));
const CLASS = { master: 'Duelist', assassin: 'Shadow', infiltrator: 'Shadow', acolyte: 'Monk', invoker: 'Monk', infernalist: 'Witch', gemling: 'Mercenary', shaman: 'Druid', pathfinder: 'Ranger' };
const zh = passives(), dir = path.join(R, 'kb/06-builds');
// two passives can share a Chinese name (震波), so the English name decides; pictures have only Chinese, there every notable counts
const count = {}; for (const n of Object.values(zh)) if (n.linesEn.length) count[n.en] = (count[n.en] ?? 0) + 1;
const wrongFor = (cls) => { const own = new Set(Object.values(versionsOf(cls)).map((o) => o.zh));
  return Object.entries(versionsOf(cls)).filter(([i, o]) => zh[i]?.zh && o.zh && o.zh !== zh[i].zh && count[zh[i].en] === 1 && zh[i].kind === 'notable' && !own.has(zh[i].zh)).map(([i, o]) => ({ i, bad: zh[i].zh, en: zh[i].en, good: `${o.zh} (${o.en})` })); };
export const scan = (text, cls, svg) => wrongFor(cls).filter((w) => (svg ? new RegExp(`>${w.bad}[<（ (]`).test(text) : text.includes(`${w.bad} (${w.en})`)));
const errors = []; let files = 0;
// self test: the mistake that this check exists for
if (scan('**震波 (Crashing Wave)**', 'Shadow').length !== 1 || scan('<text>震波</text>', 'Shadow', true).length !== 1 || scan('**震波 (Crashing Wave)**', 'Monk').length || scan('**暗殺 (Assassinate)**', 'Shadow').length) errors.push('self test failed');
for (const f of fs.readdirSync(dir).filter((x) => /-1\.0\.md$/.test(x))) {
  const slug = f.replace(/-1\.0\.md$/, ''), cls = CLASS[slug.split('-').find((w) => CLASS[w])] ?? (/minion-army/.test(slug) ? null : undefined);
  if (slug === 'pob-codes') continue; if (!cls) { errors.push(`${f}: no class known, add it to CLASS`); continue; }
  const list = [[f, false], ...fs.readdirSync(path.join(dir, 'assets')).filter((a) => a.startsWith(slug) && a.endsWith('.svg')).map((a) => [`assets/${a}`, true])];
  for (const [p, svg] of list) { files++; for (const w of scan(fs.readFileSync(path.join(dir, p), 'utf8'), cls, svg)) errors.push(`${p}: ${w.bad} (${w.en}) is not the ${cls} version of #${w.i}, use ${w.good}`); }
}
console.log(errors.length ? errors.join('\n') : `PASS class names (${files} files)`); process.exit(errors.length ? 1 : 0);
