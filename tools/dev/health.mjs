// Health check of a character or a published build against data/rules.json: what is broken, what is missing, directions to think in, what to know about everything it uses.
//   node tools/dev/health.mjs <build.xml | file with a PoB code | guide name> [--full]      --full: every rule about the build with its page, and the official limits of all its parts
//   node tools/dev/health.mjs --all [--errors]                                              only the findings (or only what does not work), for every published PoB code
// Exit code 1 when something does not work. Change or add a rule: data/rules.json (fields: tools/lib/rules.mjs).
import fs from 'node:fs';
import { startPob, startPool, guideBuilds, codeToXml, readBuild } from '../pob-headless/pob.mjs';
import { readCharacter } from '../pob-headless/character.mjs';
import { loadRules, broken, ideasFor, rulesFor, titleOf } from '../lib/rules.mjs';
import { records, exact } from '../lib/records.mjs';

const args = process.argv.slice(2), full = args.includes('--full'), what = args.find((a) => !a.startsWith('--'));
if (!what && !args.includes('--all')) { console.log(fs.readFileSync(import.meta.filename, 'utf8').split('\n').filter((l) => l.startsWith('//')).join('\n')); process.exit(1); }
const rules = loadRules(), all = records().filter((r) => r.type !== 'rule'), zh = (en) => exact(all, en).find((r) => r.en === en && r.zh)?.zh, both = (en) => (zh(en) ? `${zh(en)} (${en})` : en);
const SLOT = { Helmet: '頭盔', 'Body Armour': '胸甲', Gloves: '手套', Boots: '鞋子', Amulet: '項鍊', Belt: '腰帶', 'Ring 1': '戒指 1', 'Ring 2': '戒指 2', 'Weapon 1': '武器 1', 'Weapon 2': '武器 2' };
const inChinese = (text) => text.replace(/^([A-Z][^，：]+)(?=，|：|$)/, (n) => zh(n) ?? n);

/** Everything wrong with a character: [{ severity, text }], the worst first. */
export function findings(c) {
  const out = broken(c, rules).map(({ rule, where }) => ({ severity: rule.severity, id: rule.id, text: `${titleOf(rule)}：${[rule.fact, rule.catch].filter(Boolean).join('。')}${where.length ? ` ← ${where.map(inChinese).join('；')}` : ''}` }));
  for (const e of c.tree) out.push({ severity: 'error', id: 'tree', text: `天賦樹：${e}` });
  if (c.empty.runes.length) out.push({ severity: 'warn', id: 'empty-runes', text: `空的符文插槽：${c.empty.runes.map((s) => s.replace(/^[A-Z][A-Za-z]*(?: (?:Armour|\d))?/, (n) => SLOT[n] ?? n)).join('、')}` });
  if (c.empty.jewels.length) out.push({ severity: 'warn', id: 'empty-jewels', text: `點了珠寶插槽但沒放珠寶：${c.empty.jewels.length} 個` });
  if (c.quests.length) out.push({ severity: 'warn', id: 'quests', text: `PoB 檔少了 ${c.quests.length} 個任務獎勵，生命、抗性或精魂會低估。先用 withQuestRewards() 補上再算` });
  return out.sort((a, b) => (a.severity === 'error' ? 0 : 1) - (b.severity === 'error' ? 0 : 1));
}
const print = (list) => { for (const f of list) console.log(`${f.severity === 'error' ? '✗' : '⚠'} ${f.text}`); if (!list.length) console.log('✓ 沒有違反任何規則'); };
/** Official lines that forbid or take away something. */
const LIMIT = /無法|不能|不會|只能|僅能|更少|失去|沒有/;
function limits(c) {
  const names = [...new Set([...c.groups.flatMap((g) => g.gems.map((x) => x.name)), ...c.items.map((i) => i.name), ...c.passives.filter((p) => p.type !== 'Normal' && p.type !== 'Socket').map((p) => p.name)])];
  return names.flatMap((en) => { const l = [...new Set(exact(all, en).filter((r) => r.en === en && r.type !== 'keyword').flatMap((r) => r.lines).filter((x) => LIMIT.test(x)))]; return l.length ? [`${both(en)}：${l.join(' / ')}`] : []; });
}

let bad = 0;
if (args.includes('--all')) {
  const jobs = guideBuilds().flatMap((g) => g.stages.map((s, i) => ({ code: s.code, title: `${g.title}　${s.stage || `代碼 ${i + 1}`}` }))), pool = await startPool(4), onlyErrors = args.includes('--errors');
  try { const res = await pool.run(jobs, async (pob, j) => findings(await readCharacter(pob, codeToXml(j.code)))); jobs.forEach((j, i) => { const l = res[i].filter((f) => !onlyErrors || f.severity === 'error'); bad += res[i].filter((f) => f.severity === 'error').length; if (l.length || !onlyErrors) { console.log(`# ${j.title}`); print(l); } }); console.log(`${jobs.length} 套，${bad} 個不能用的地方`); } finally { pool.close(); }
} else {
  const pob = await startPob();
  try {
    const c = await readCharacter(pob, readBuild(what)), found = findings(c), ids = new Set(found.map((f) => f.id)), about = rulesFor(c, rules).filter((r) => !ids.has(r.id));
    console.log(`${both(c.ascendancy || c.class)} ${c.level} 級，${c.points} 點天賦\n\n## 有問題的地方`); print(found); bad = found.filter((f) => f.severity === 'error').length;
    const ideas = ideasFor(c, rules); if (ideas.length) console.log(`\n## 可以想的方向（${ideas.length}），不是錯誤\n${ideas.map(({ rule: r, where }) => `- ${titleOf(r)}：${r.fact}。代價：${r.catch}${where.length ? ` ← ${where.join('；')}` : ''}${full && r.page ? ` → ${r.page}` : ''}`).join('\n')}`);
    for (const [kinds, title] of [[['needs', 'cost', 'spirit', 'only', 'skill', 'gear', 'law'], '用到的東西要記得'], [['pob'], 'PoB 算不準的地方'], [['open'], '還沒有答案']]) {
      const l = about.filter((r) => kinds.includes(r.kind)); if (l.length) console.log(`\n## ${title}（${l.length}）\n${l.map((r) => `- ${titleOf(r)}：${[r.fact, r.catch].filter(Boolean).join('。')}${full && r.page ? ` → ${r.page}` : ''}`).join('\n')}`);
    }
    const l = limits(c); console.log(`\n## 官方寫明的限制（${l.length}）${full ? `\n${l.map((x) => `- ${x}`).join('\n')}` : '：加 --full 才列出'}`);
  } finally { pob.close(); }
}
process.exitCode = bad ? 1 : 0;
