// The damage chain (tools/lib/damage-chain.mjs): the numbers of the source video, the rules of the game, and the ranking of items.
import assert from 'node:assert/strict'; import fs from 'node:fs'; import path from 'node:path';
import { run, withSet, gain, marginals, strikes, effectsOf, loadParts, rankParts, findRoles, roleOf } from '../tools/lib/damage-chain.mjs';
const dir = path.resolve(import.meta.dirname, '../data/build-logic'); const read = (n) => JSON.parse(fs.readFileSync(path.join(dir, `${n}.json`), 'utf8')); let n = 0;
const near = (a, b, d = 0.01, m = '') => { n++; assert.ok(Math.abs(a - b) <= d, `${m} ${a} is not ${b}`); }; const ok = (c, m) => { n++; assert.ok(c, m); };
// 1. The worked example of the video: 1.41, 9.3, 21 normal hits.
const wb = read('whirling-blades'); const r = run(wb).stages.map((s) => s.sum / 100); near(r[1], 1.413); near(r[2], 9.326); near(r[3], 21.365);
const v = wb.variants.map((x) => run(withSet(wb, x.set)).stages.map((s) => s.sum / 100)); near(v[0][3], 34.973); near(v[1][3], 11.869); near(v[2][3], 21.365 / 3); near(v[3][1], 0.7065);
// 2. Rules: increased adds, more multiplies, weaker strikes, extra damage of an element meets its resistance.
near(strikes(12, 5), 8.7); near(strikes(2.5, 0), 2.5); const hit = { perSecond: true, tags: ['攻擊', '近戰'], enemy: { fire: 50 }, stages: [{ id: 'hit', zh: 'x', types: { chaos: 100 }, inc: 441, incBy: { chaos: 245 }, crit: { chance: 20, bonus: 200 }, deals: true }] };
near(gain(hit, [{ stage: 'hit', v: 'inc', n: 10 }]), (10 / 786) * 100); near(gain(hit, [{ stage: 'hit', v: 'more', n: 10 }]), 10); near(gain(hit, [{ stage: 'hit', v: 'crit', n: 10 }]), (0.02 * 2 / 1.4) * 100); near(gain(hit, [{ stage: 'hit', v: 'extra', as: 'fire', n: 10 }]), (10 * 5.41 * 0.5 / 786) * 100);
// 3. Full layers: more speed does not raise the poison, more layers do.
const po = read('poison-layers'); const poison = (s) => run(s).stages[1].dealt; near(poison(withSet(po, { 'hit.speedInc': 50 })), poison(po)); near(poison(withSet(po, { 'poison.cap.limit': 16 })) / poison(po), 2);
// 4. Item texts.
const e = (l, s = hit) => effectsOf(l, s).map((x) => `${x.v}${x.n}${x.cond ? '?' : ''}`).join(); ok(e('增加(20—30)%攻擊傷害') === 'inc25', '範圍取中間'); ok(e('增加10%召喚物造成的傷害') === '', '召喚物不算'); ok(e('被包圍時，增加100%攻擊傷害') === 'inc100?', '條件'); ok(e('貧魔時增加75%傷害') === 'inc75?', '條件沒有逗號'); ok(e('擊中對稀有和傳奇增加50%傷害') === 'inc50', '王算傳奇'); ok(e('增加10%法術傷害') === '', '不同類型'); ok(e('增加10%近戰傷害') === 'inc10', '同類型'); ok(e('減少10%攻擊速度') === 'speed-10', '負的'); ok(e('祈願法術增加50%暴擊傷害加成') === '' && e('持雙手武器時增加40%傷害') === '' && e('在你存在範圍內的敵人獲得等同於傷害10%的額外混沌傷害') === '', '別的技能、別的武器、敵人'); ok(e('20%更多傷害', hit) === 'more20', '更多');
ok(e('判定穿刺幅度時會將冰冷傷害視同為物理', wb) === '' && roleOf('判定穿刺幅度時會將冰冷傷害視同為物理', '穿刺') === 'gate', '規則');
// 5. The filter finds the parts that the video names, without being told.
const { parts, perDiv } = loadParts(); const all = Object.values(findRoles('穿刺', parts)).flat().map((p) => p.en); for (const name of ["Winter's Bite", "Belmund's Bane", 'Excision']) ok(all.includes(name), `${name} is missing`); ok(Object.values(findRoles('中毒', parts)).flat().some((p) => p.en === 'Splinter of Lorrata'), 'Splinter of Lorrata is missing');
const rank = rankParts(wb, parts, { asc: 'Infiltrator', weapon: '匕首', perDiv }); ok(rank.length > 50 && rank.find((p) => p.en === 'Excision')?.gain > 25, 'Excision'); ok(!rank.some((p) => p.asc && p.asc !== 'Infiltrator'), 'other ascendancies'); ok(marginals(hit)[0].gain > 0, 'marginals');
// 6. A downside is read too: more critical hits without a critical bonus are a loss.
ok(rankParts(hit, parts, { perDiv }).find((p) => p.en === "Ungil's Harmony")?.gain < 0, "Ungil's Harmony"); ok(!rankParts({ ...hit, have: ['Excision', 'Combo Finisher II'] }, parts, { perDiv }).some((p) => p.en === 'Combo Finisher II'), 'owned parts'); ok(rankParts(hit, parts, { perDiv }).find((p) => p.en === 'Combo Finisher II')?.cost.length > 0, 'cost of Combo Finisher');
console.log(`damage-chain: PASS (${n} checks)`);
