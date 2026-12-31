// The shared record library: every type loads, names are found the way people write them, and no 繁中 line says the opposite of the English one.
import { records, exact, near, withText, TYPES } from '../tools/lib/records.mjs';
let errors = 0; const ok = (what, pass) => { if (!pass) { errors++; console.log(`✗ ${what}`); } };
for (const { type } of TYPES) { const l = records({ type }); ok(`${type} has records with a name or id and effect lines`, l.length > 5 && l.every((r) => r.id && Array.isArray(r.tags)) && l.some((r) => r.lines.length)); }
const all = records(), names = (l) => l.map((r) => r.en);
ok('exact: 繁中, English in any case, passive id', exact(all, '火球').length && names(exact(all, 'fireball')).includes('Fireball') && exact(all, '48198').some((r) => r.type === 'passive'));
ok('near: missing "The"', names(near(all, 'Pandemonius')).join() === 'The Pandemonius');
ok('near: missing numeral gives every step of that support and nothing else', names(near(all, 'Multishot')).join() === 'Multishot I,Multishot II');
ok('near: typing mistake', names(near(all, 'Shadewlk')).includes('Shadewalk'));
ok('near: nothing for nonsense', near(all, 'zzqqxx').length === 0);
const boots = withText(records({ type: 'affix' }), 'movement speed', ['boots']);
ok('text + tag: the movement speed tiers of boots, up to level 82', boots.length > 5 && boots.every((r) => r.tags.includes('boots')) && boots.some((r) => r.raw.lvl === 82));
ok('text: 繁中 finds the same records', withText(records({ type: 'affix' }), '移動速度', ['boots']).length >= boots.length);
const AGAINST = [['reduced', 'increased', '增加', '減少'], ['increased', 'reduced', '減少', '增加'], ['less', 'more', '更多', '更少'], ['more', 'less', '更少', '更多']], word = (t, w) => new RegExp(`\\b${w}\\b`, 'i').test(t);
const wrong = all.filter((r) => ['affix', 'base', 'augment', 'emotion', 'essence'].includes(r.type)).flatMap((r) => r.lines.map((zh, i) => [r, zh, r.linesEn[i]])).filter(([, zh, en]) => zh !== en && AGAINST.some(([w, other, bad, good]) => word(en, w) && !word(en, other) && zh.includes(bad) && !zh.includes(good)));
ok(`no line with the opposite direction${wrong.length ? `: ${wrong.slice(0, 3).map(([r, zh, en]) => `${r.id} "${en}" = "${zh}"`).join('; ')}` : ''}`, !wrong.length);
console.log(errors ? `records: ${errors} failed` : 'records: PASS'); process.exitCode = errors ? 1 : 0;
