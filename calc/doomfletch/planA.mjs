// cumulative upgrade table on the user's character with the final recommendations (three-colour jewels in the three sockets of the new tree)
import fs from 'node:fs'; import { load, out, show, startPob, I, SUP_NOW, SUP_NEW, CR, MY, M, nm, allocTree } from './ev.mjs'; import { TR, LOW, pickAttrs } from './final2.mjs'; import { ALLSTR } from './run5.mjs';
export const W1 = [42750,50635,25971,37691,56453,46782,53698,20916,45012,64462,53150,19880,59390,11472,40270,61373,5988,38459], W2 = JSON.parse(fs.readFileSync('ws2new.json')).slice(0, 18);
export const J3 = { 'Jewel 31683': I.RUBY3, 'Jewel 41263': I.EMER3, 'Jewel 32671': I.SAPP3 };
export const GL = (res = ['+110 to maximum Life', '+33% to Cold Resistance', '+20% to Chaos Resistance']) => I.gloveP(['Adds 14 to 23 Physical Damage to Attacks', ...res], '{enchant}{rune}30% increased Magnitude of Non-Damaging Ailments you inflict');
export const RG = I.ringP('Topaz Ring', '+25% to Lightning Resistance', ['Adds 14 to 21 Physical Damage to Attacks', '+80 to maximum Life', '+28% to Fire Resistance', '+18% to Chaos Resistance']);
if (process.argv[1].endsWith('planA.mjs')) {
  const p = await startPob(); let b, prev; const go = async (n, o, tree) => { await load(p, tree ? { ...o, strip: true, attrs: ALLSTR } : o); let a; if (tree) { await allocTree(p, TR, W2, W1); a = await pickAttrs(p, TR); } const r = await out(p); b ??= r; show(n, r, b); if (prev) console.log('      較上一步 DPS', ['r50', 'r25', 'r0'].map((k) => '+' + ((r[k] / prev[k] - 1) * 100).toFixed(1) + '%').join(' / '), 'EHP', ((r.o.TotalEHP / prev.o.TotalEHP - 1) * 100).toFixed(1) + '%', a ? JSON.stringify({ dex: a.dex, int: a.int, str: a.str, ok: a.ok, D: a.o.Dex + '/' + a.o.ReqDex, I: a.o.Int + '/' + a.o.ReqInt, S: a.o.Str + '/' + a.o.ReqStr }) : ''); prev = r; return r; };
  const bow = I.bow(), y = I.yoke(17), ya = I.yoke(17, 'Combat Prowess');
  await go('現在', {}); await go('1 充能調節換掉兩個', { xmlf: CR }); await go('2 盛怒鍛造 II', { xmlf: CR, sup: SUP_NEW }); await go('3 螺旋之弦 18', { xmlf: CR, sup: SUP_NEW, sv: 18 }); await go('4 符鍛滅世+兩符文', { xmlf: CR, sup: SUP_NEW, sv: 18, gear: { 'Weapon 1': bow } });
  await go('5 磨難之軛', { xmlf: CR, sup: SUP_NEW, sv: 18, gear: { 'Weapon 1': bow, Amulet: y } }); await go('6 塗油 精準果斷', { xmlf: CR, sup: SUP_NEW, sv: 18, gear: { 'Weapon 1': bow, Amulet: ya } });
  await go('7 新天賦(無珠寶)', { xmlf: LOW, sup: SUP_NEW, sv: 18, gear: { 'Weapon 1': bow, Amulet: ya, 'Jewel 31683': null } }, true).catch((e) => console.log(e.message));
  await go('8 三色珠寶', { xmlf: LOW, sup: SUP_NEW, sv: 18, tri: true, gear: { 'Weapon 1': bow, Amulet: ya, ...J3 } }, true);
  await go('9 手套', { xmlf: LOW, sup: SUP_NEW, sv: 18, tri: true, gear: { 'Weapon 1': bow, Amulet: ya, ...J3, Gloves: GL() } }, true);
  await go('10 第二戒指', { xmlf: LOW, sup: SUP_NEW, sv: 18, tri: true, gear: { 'Weapon 1': bow, Amulet: ya, ...J3, Gloves: GL(), 'Ring 2': RG } }, true);
  p.close(); process.exit(0);
}
