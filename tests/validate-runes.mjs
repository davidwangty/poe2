// Limited runes (「限 1」 on kb/04-mechanics/runes-and-soul-cores-1.0.md): no PoB code of ours may hold one twice.
// One weapon that sits in both weapon sets (same slot number, same item text) counts once.
import fs from 'node:fs'; import path from 'node:path'; import { decodeCode } from '../tools/lib/pob.mjs';
const R = path.resolve(import.meta.dirname, '..'); let errors = 0, n = 0;
const limited = new Set(fs.readFileSync(path.join(R, 'kb/04-mechanics/runes-and-soul-cores-1.0.md'), 'utf8').split('\n').filter((l) => /^\|.*限 1/.test(l)).map((l) => l.match(/\(([^)]+)\)/)?.[1]).filter(Boolean));
export function doubled(xml, lim = limited) {
  const items = new Map([...xml.matchAll(/<Item id="(\d+)"[^>]*>([\s\S]*?)<\/Item>/g)].map((m) => [m[1], m[2].trim()])), seen = new Set(), used = {};
  const set = xml.match(/<ItemSet [\s\S]*?<\/ItemSet>/)?.[0] ?? '';
  for (const [s] of set.matchAll(/<Slot [^>]*>/g)) {
    const id = s.match(/itemId="(\d+)"/)?.[1], slot = s.match(/name="([^"]*)"/)?.[1], text = items.get(id); if (!text) continue;
    const key = slot.replace(' Swap', '') + '\n' + text; if (/^Weapon/.test(slot) && seen.has(key)) continue; seen.add(key);
    for (const m of text.matchAll(/^\s*Rune: (.+)$/gm)) { const r = m[1].trim().replace(/&apos;|&#39;/g, "'"); if (lim.has(r)) (used[r] ??= []).push(slot); }
  }
  return Object.entries(used).filter(([, v]) => v.length > 1);
}
const T = (a, b, sb = 'Weapon 2') => `<Item id="1">A\nRune: X</Item><Item id="2">${a === b ? 'A' : 'B'}\nRune: ${b}</Item><ItemSet id="1"><Slot name="Weapon 1" itemId="1"/><Slot name="${sb}" itemId="2"/></ItemSet>`, L = new Set(['X']);
for (const [what, pass] of [['two swords with the same limited rune fail', doubled(T('X', 'X'), L).length === 1], ['different runes pass', doubled(T('X', 'Y'), L).length === 0], ['one weapon in both sets passes', doubled(T('X', 'X', 'Weapon 1 Swap'), L).length === 0], ['the rune page lists limited runes', limited.size > 100 && limited.has("Fenumus' Rune of Agony")]]) if (!pass) { errors++; console.log('✗ ' + what); }
for (const d of ['kb/06-builds', 'kb/06-builds/research']) for (const f of fs.readdirSync(path.join(R, d))) {
  if (!f.endsWith('.md')) continue; const t = fs.readFileSync(path.join(R, d, f), 'utf8');
  for (const m of t.matchAll(/eN[a-zA-Z0-9_\-]{800,}={0,2}/g)) { let xml; try { xml = decodeCode(m[0]); } catch { continue; } n++; const line = t.slice(0, m.index).split('\n').length;
    for (const [r, v] of doubled(xml)) { errors++; console.log(`✗ ${d}/${f}:${line} ${r} is limited to 1 but sits in ${v.join(' and ')}`); } }
}
console.log(errors ? `FAIL runes (${errors} errors)` : `PASS runes: ${n} PoB codes, ${limited.size} limited runes`); process.exit(errors ? 1 : 0);
