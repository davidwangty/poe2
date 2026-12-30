// trade listing -> PoB item text
import fs from 'node:fs'; const S = '.';
export const USER_RUNES = { names: ["Farrul's Rune of the Hunt", 'Soul Core of Puhuarte'], lines: ['{enchant}{rune}40% increased Ignite Magnitude', '{enchant}{rune}50% increased Attack Damage against Rare or Unique Enemies'] };
export function rawOf(o, { runes = null, quality = null, anoint = null } = {}) {
  const num = (k) => { const m = (o.req || []).find((x) => x.startsWith(k)); return m ? m.match(/\d+/)?.[0] : null; }; const own = (o.rune || []).map((x) => '{enchant}{rune}' + x); const imp = [...(anoint ? ['{enchant}Allocates ' + anoint] : (o.enchant || []).map((x) => '{enchant}' + x)), ...(runes ? runes.lines : own), ...(o.implicit || [])];
  const ex = [...(o.fractured || []).map((x) => '{fractured}' + x), ...(o.explicit || []), ...(o.desecrated || []), ...(o.crafted || [])];
  return ['Rarity: RARE', o.name || 'New Item', o.baseType || o.base, `Item Level: ${o.ilvl}`, `Quality: ${quality ?? 0}`, ...(o.sockets ? ['Sockets: ' + Array(o.sockets).fill('S').join(' ')] : []), ...(runes ? runes.names.map((x) => 'Rune: ' + x) : []), `LevelReq: ${num('Level') || 1}`, `Implicits: ${imp.length}`, ...imp, ...ex, ...(o.corrupted ? ['Corrupted'] : [])].join('\n');
}
export const load = (n) => JSON.parse(fs.readFileSync(`${S}/trade/${n}.json`, 'utf8')).out;
export const L = (s) => '[==[' + s + ']==]';
