// real rotation numbers: attack time and mana of Engage and Spiral Volley in the same build
import fs from 'node:fs'; import { load, startPob, I, CR, SUP_NEW, MY, PROF, allocTree, slot } from './ev.mjs'; import { TARGET } from './run5.mjs';
export async function skillOut(p, name) { await p.ask({ op: 'eval', code: `local b=... for i,g in ipairs(b.skillsTab.socketGroupList) do if g.gemList[1] and g.gemList[1].nameSpec==${JSON.stringify(name)} then b.mainSocketGroup=i end end return {}` }); await p.ask({ op: 'config', config: {}, brief: true }); return p.ask({ op: 'eval', code: `local b=... local o=b.calcsTab.mainOutput local r={} for k,v in pairs(o) do if type(v)=="number" then r[k]=v end end return r` }); }
export const engLv = (lv) => (x) => x.replace(/<Gem [^>]*nameSpec="Engage"[^>]*>/g, (g) => g.replace(/ level="\d+"/, ` level="${lv}"`));
if (process.argv[1].endsWith('cycle.mjs')) {
  const T = JSON.parse(fs.readFileSync('search/N104.json'))[0].nodes; const p = await startPob();
  for (const [n, o, tree] of [['現在', {}, null], ['建議裝備+新樹', { sup: SUP_NEW, sv: 18, xmlf: CR, strip: true, tri: true, gear: TARGET, cfg: PROF.r25 }, T], ['同上 無畏突刺 5 級', { sup: SUP_NEW, sv: 18, xmlf: (x) => engLv(5)(CR(x)), strip: true, tri: true, gear: TARGET, cfg: PROF.r25 }, T]]) {
    await load(p, o); if (tree) await allocTree(p, tree); const r = {}; for (const s of ['Spiral Volley', 'Engage', 'Rending Dash', 'Freezing Mark']) { const x = await skillOut(p, s); r[s] = x; console.log(n, s, 'speed', x.Speed?.toFixed(2), 'time', (1 / x.Speed).toFixed(2), 'mana', x.ManaCost, 'cd', x.Cooldown, 'regen', x.ManaRegenRecovery?.toFixed(0), 'mana max', x.Mana, 'dmg', Math.round(x.TotalDPS / x.Speed), 'leech', x.ManaLeechGainRate, 'manaOnHit', x.ManaOnHit); }
    const sv = r['Spiral Volley'], e = r.Engage; for (const k of [2, 3]) { const t = 1 / sv.Speed + k / e.Speed; const m = sv.ManaCost + k * e.ManaCost; console.log(`   戳 ${k} 下+1 發: ${t.toFixed(2)} 秒，每秒 ${Math.round(sv.TotalDPS / sv.Speed / t / 1e3)}k，魔力 ${m} 每輪 = ${Math.round(m / t)}/秒，回復 ${Math.round(sv.ManaRegenRecovery)}/秒，滿魔可撐 ${Math.round(sv.Mana / Math.max(1, m / t - sv.ManaRegenRecovery))} 秒`); }
  }
  p.close(); process.exit(0);
}
