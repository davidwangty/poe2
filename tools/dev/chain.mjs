#!/usr/bin/env node
// Damage as a chain: what each step is worth, and which items raise it most. Method: kb/04-mechanics/damage-method-1.0.md
//   node tools/dev/chain.mjs <spec>                         a file name in data/build-logic/: the chain, its variants, what +10% of everything gives
//   node tools/dev/chain.mjs --pob <file.xml> --skill Eviscerate [--verify] [--save <name>]   the same from a PoB build; --verify compares with PoB; --fight <name>
//   … --items [--kind unique|support|passive|rune] [--asc Infiltrator] [--weapon 匕首] [--max <divine>] [--top 12]   items ranked by gain
//   node tools/dev/chain.mjs --mech 中毒 [--asc …] [--kind …]   every part that touches a mechanic, sorted by role
import fs from 'node:fs'; import path from 'node:path';
import { ROOT, TYPE_ZH, ROLES, run, withSet, gain, marginals, loadParts, rankParts, findRoles, specFromPob } from '../lib/damage-chain.mjs'; import { printFit } from '../lib/out.mjs';
const argv = process.argv.slice(2); const opt = {}; const names = [];
for (let i = 0; i < argv.length; i++) { if (!argv[i].startsWith('--')) names.push(argv[i]); else { const k = argv[i].slice(2); opt[k] = argv[i + 1] && !argv[i + 1].startsWith('--') ? argv[++i] : true; } }
const out = []; const f = (n, d = 2) => n.toFixed(d).replace(/\.0+$/, ''); const sign = (n) => `${n >= 0 ? '+' : ''}${f(n, 1)}%`; const cut = (s, n) => (s.length > n ? `${s.slice(0, n)}…` : s);
const dir = path.join(ROOT, 'data/build-logic'); const top = +(opt.top || 12);
const priceOf = (p, per) => (p.price == null ? '' : p.price >= per ? `${f(p.price / per, 1)} div` : `${f(p.price, 1)} ex`);

if (opt.mech) {
  const { parts, perDiv } = loadParts(); const r = findRoles(opt.mech, parts, { asc: opt.asc, kind: opt.kind }); out.push(`「${opt.mech}」：每種角色有誰（${Object.values(r).reduce((a, l) => a + l.length, 0)} 個）`);
  for (const [k, zh] of Object.entries(ROLES)) { if (!r[k]) { out.push(`${zh}：找不到`); continue; } out.push(`${zh}（${r[k].length}）`); for (const p of r[k].slice(0, +(opt.top || 5))) out.push(`  ${p.zh}（${p.slot}${p.price == null ? '' : `，${priceOf(p, perDiv)}`}）${cut(p.text, 46)}`); }
} else if (!names.length && !opt.pob) out.push(`${fs.readFileSync(import.meta.filename, 'utf8').split('\n').filter((l) => l.startsWith('//')).join('\n')}\nspecs: ${fs.readdirSync(dir).filter((n) => n.endsWith('.json')).map((n) => n.replace('.json', '')).join(', ')}`);
else {
  const spec = opt.pob ? await specFromPob({ file: opt.pob, skill: opt.skill, verify: !!opt.verify, fight: opt.fight }) : JSON.parse(fs.readFileSync(path.join(dir, `${names[0]}.json`), 'utf8'));
  if (typeof opt.weapon === 'string') spec.tags = [...(spec.tags || []), ...opt.weapon.split(',')]; const checks = spec.checks || []; delete spec.checks; if (opt.save) fs.writeFileSync(path.join(dir, `${opt.save}.json`), `${JSON.stringify(spec, null, 2)}\n`);
  const base = run(spec); const unit = base.stages[0].sum;
  if (!opt.items) {
    out.push(`${spec.zh}${spec.dps ? `：PoB 每秒 ${spec.dps.toLocaleString('en-US')}` : ''}`, '步驟｜值幾下普通攻擊｜占總傷害｜屬性');
    for (const s of base.stages) out.push(`${s.zh}｜${f(s.sum / unit)}｜${s.dealt ? `${f((s.dealt / base.total) * 100, 0)}%` : '不直接造成傷害'}｜${Object.entries(s.out).filter(([, v]) => v).map(([t, v]) => `${TYPE_ZH[t]} ${f((v / s.sum) * 100, 0)}%`).join('、')}`);
    out.push(`合計 ${f(base.total / unit)}`); const h = spec.stages[0]; const mix = Object.entries(h.types).reduce((a, [t, x]) => a + x * (h.incBy?.[t] || 0), 0) / Object.values(h.types).reduce((a, x) => a + x, 0); if (h.crit) out.push(`增加傷害共 ${f(h.inc + mix, 0)}%；暴擊率 ${f(h.crit.chance, 1)}%；暴擊加成 +${f(h.crit.bonus, 0)}%`);
    for (const v of spec.variants || []) { const t = run(withSet(spec, v.set)); out.push(`如果${v.zh}：合計 ${f(t.total / unit)}（${sign((t.total / base.total - 1) * 100)}）`); }
    if (checks.length) { out.push('', '和 PoB 對照｜鏈｜PoB'); for (const c of checks) out.push(`${c.zh}｜${sign(gain(spec, [{ stage: 'hit', ...c.c }]))}｜${sign((c.dps / spec.dps - 1) * 100)}`); }
    out.push('', '再加一點，總傷害多多少'); for (const m of marginals(spec)) out.push(`${sign(m.gain)}  ${m.zh}`);
  } else {
    const { parts, perDiv, date } = loadParts(); const r = rankParts(spec, parts, { kind: opt.kind, asc: opt.asc, weapon: opt.weapon, max: opt.max == null ? null : +opt.max, perDiv }); const show = (p, g, t) => out.push(`${sign(g)}｜${p.zh}｜${p.slot}｜${priceOf(p, perDiv)}｜${cut(t, 44)}${p.isWeapon ? '｜武器本身另用 PoB 算' : ''}${p.cost.length ? `｜代價：${cut(p.cost[0], 30)}` : ''}`);
    out.push(`${spec.zh}：${r.length} 個物品有用（價格 ${String(date || '').slice(0, 10)}）`, '一直有效的'); for (const p of r.filter((p) => p.gain > 0.05).sort((a, b) => b.gain - a.gain).slice(0, top)) show(p, p.gain, p.text);
    out.push('要條件的（只算最好的一條）'); for (const p of r.filter((p) => p.upTo != null).slice(0, top)) show(p, p.upTo, p.when);
    if (spec.stages[0].inc == null) out.push('注意：第一步沒有填「增加傷害」總和，所以「增加…傷害」的物品排得太前面。用 --pob 讀角色才準。');
    out.push(opt.pob ? `這是估計，沒有扣掉換下來的裝備。精確的排名：node tools/dev/pob.mjs ${opt.pob} uniques supports nodes --skill ${opt.skill}` : '這是第一輪篩選，沒有扣掉換下來的裝備。有了 PoB 檔就改用 tools/dev/pob.mjs，並查 tests/support-constraints.json 的隱藏條件。');
  }
}
printFit(out.join('\n'), `chain-${names[0] || opt.skill || opt.mech || 'help'}${opt.items ? '-items' : ''}`);
