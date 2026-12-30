// marginal value of every cheap upgrade on the user's current character, against three resistance profiles
import { startPob, CFG, me, fmt } from './lib.mjs'; import * as I from './items.mjs'; import { add, off, nosup } from './persist.mjs';
export const CONS = { ...CFG, conditionBeenHitRecently: false, conditionMoving: false };
const res = (f, c, l) => ({ enemyFireResist: f, enemyColdResist: c, enemyLightningResist: l });
export const PROF = { 'PoB 頭目 50%': res(null, null, null), '灰燼 45/-15/0': res(45, -15, 0), '神聖 -15/0/45': res(-15, 0, 45), '0% 地圖怪': res(0, 0, 0) };
const xml = me(); const items = new Map([...xml.matchAll(/<Item [^>]*id="(\d+)"[^>]*>([\s\S]*?)<\/Item>/g)].map((m) => [m[1], m[2].replace(/&apos;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, '&').replace(/<[^>]*>/g, '').trim()]));
const set = xml.match(/<ItemSet [\s\S]*?<\/ItemSet>/)?.[0] || xml; export const slot = {};
for (const s of set.matchAll(/<Slot [^>]*>/g)) { const id = s[0].match(/itemId="(\d+)"/)?.[1]; const nm = s[0].match(/ name="([^"]*)"/)?.[1]; if (items.get(id)) slot[nm] = items.get(id); }
export const plus = (n, ...to) => ({ slot: n, item: slot[n] + '\n' + to.join('\n') });
if (process.argv[1].endsWith('bench1.mjs')) {
  const p = await startPob(); const b0 = await p.ask({ op: 'load', xml, skill: 'Spiral Volley', config: CONS }); console.log('base', fmt(b0.output));
  const nb = (r, l) => ({ slot: 'Weapon 1', item: I.bow('Composite Bow', r, l) }); const rf = (r, l) => ({ slot: 'Weapon 1', item: I.bow('Runeforged Composite Bow', r, l) });
  const cases = {
    '弓 塔普塔特': [nb(['Soul Core of Topotante'], [I.TOP])], '弓 費爾羅': [nb(["Farrul's Rune of the Hunt"], [I.FAR])], '弓 塔普+費爾羅': [nb(['Soul Core of Topotante', "Farrul's Rune of the Hunt"], [I.TOP, I.FAR])],
    '弓 斯卡沃 5% 三元素': [nb(['x'], [I.SAQ])], '弓 斯卡沃+費爾羅': [nb(['x', 'y'], [I.SAQ, I.FAR])], '弓 +15 精魂': [nb(['x'], ['+15 to Spirit'])],
    '弓 8% 技能速度': [nb(['x'], ['8% increased Skill Speed'])],
    '符鍛空孔': [rf([], [])], '符鍛 塔普+費爾羅': [rf(['a', 'b'], [I.TOP, I.FAR])], '符鍛 斯卡沃+費爾羅': [rf(['a', 'b'], [I.SAQ, I.FAR])],
    '手套 煥彩合金 12% 穿透': [plus('Gloves', 'Damage Penetrates 12% Elemental Resistances')], '戒1 迅捷 8%': [plus('Ring 1', '8% increased Attack Speed')], '戒1+2 迅捷': [plus('Ring 1', '8% increased Attack Speed'), plus('Ring 2', '8% increased Attack Speed')],
    '磨難之軛 17%': [{ slot: 'Amulet', item: I.yoke(17) }], '手套 巨狼之爪': [plus('Gloves', 'Adds 5 to 12 Physical Damage to Attacks')],
    '里歐波德': [{ slot: 'Gloves', item: I.leopold() }],
    '便宜戒2': [{ slot: 'Ring 2', item: I.ringP() }], '便宜手套': [{ slot: 'Gloves', item: I.gloveP() }],
  };
  const out = {}; for (const [n, r] of Object.entries(PROF)) { await p.ask({ op: 'config', config: r, brief: true }); const g = await p.ask({ op: 'gear', cases: Object.entries(cases).map(([k, s]) => ({ key: k, swaps: s })) }); out[n] = [Math.round(g.base.TotalDPS / 1e3)]; for (const c of g.list) out[c.key] = [...(out[c.key] || []), c.err ? c.err.slice(0, 40) : ((c.output.TotalDPS / g.base.TotalDPS - 1) * 100).toFixed(1), ...(n.startsWith('PoB') ? ['EHP ' + ((c.output.TotalEHP / g.base.TotalEHP - 1) * 100).toFixed(0)] : [])]; }
  console.log('profile base DPS(k):', Object.keys(PROF).map((n) => n + ' ' + out[n]).join(' | ')); for (const k of Object.keys(cases)) console.log(k.padEnd(24), out[k].map((x) => String(x).padStart(8)).join(' '));
  p.close(); process.exit(0);
}
