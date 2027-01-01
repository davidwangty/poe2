// Doomfletch Master at Arms: three sample characters (builds/A = Lv 65, B = Lv 80, C = Lv 95) and the boss they are measured against.
//   import { start, build, read, row } from './dm.mjs'
// The boss: pinnacle boss, 25% elemental resistance, parried, hit by Engage a moment ago, 3 frenzy charges, 20 rage, no ailment.
// The third weapon set is in the files too: PoB keeps one passive in one set only, so the nodes that sets I and III share count for the bow.
import fs from 'node:fs'; import { startPob, xmlToCode, codeToXml } from '../../tools/pob-headless/pob.mjs';
export { xmlToCode, codeToXml }; export const SK = 'Spiral Volley'; export const start = startPob;
export const CF = { enemyIsBoss: 'Pinnacle', enemyFireResist: 25, enemyColdResist: 25, enemyLightningResist: 25, conditionFullLife: false, parryActive: true, usePowerCharges: false, useFrenzyCharges: true, conditionHitMeleeRecently: true, conditionEnemyShocked: false, conditionEnemyChilled: false, conditionEnemyIgnited: false, conditionEnemyElectrocuted: false, conditionEnemyBlinded: false, conditionBeenHitRecently: false, conditionMoving: false, enemyDistance: 25, multiplierRage: 20 };
const esc = (s) => s.replace(/&/g, '&amp;').replace(/'/g, '&apos;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
/** puts an item (PoB text) in a slot; '' empties it */
export function wear(xml, slot, text) { const s = new RegExp(`(<Slot [^>]*?)itemId="(\\d+)"([^>]*?name="${slot}"[^>]*>)|(<Slot [^>]*?name="${slot}"[^>]*?)itemId="(\\d+)"([^>]*>)`), m = xml.match(s); if (!m) throw Error('no slot ' + slot); const id = m[2] ?? m[5]; if (!text) return xml.replace(s, (t) => t.replace(/itemId="\d+"/, 'itemId="0"')); return xml.replace(new RegExp(`(<Item [^>]*?id="${id}"[^>]*>)[\\s\\S]*?(</Item>)`), (t, a, b) => `${a}\n${esc(text)}\n${b}`); }
export const textOf = (xml, slot) => { const m = xml.match(new RegExp(`<Slot [^>]*?itemId="(\\d+)"[^>]*?name="${slot}"`)) ?? xml.match(new RegExp(`<Slot [^>]*?name="${slot}"[^>]*?itemId="(\\d+)"`)); return xml.match(new RegExp(`<Item [^>]*?id="${m[1]}"[^>]*>([\\s\\S]*?)(?:<ModRange|</Item>)`))[1].trim().replace(/&apos;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, '&'); };
export const off = (xml, support) => { const n = xml.replace(new RegExp(`(<Gem [^>]*?)enabled="true"([^>]*?nameSpec="${esc(support)}")`), '$1enabled="false"$2'); if (n === xml) throw Error('no support ' + support); return n; };
export const build = (k) => fs.readFileSync(new URL(`./builds/${k}.xml`, import.meta.url), 'utf8');
export const LUA = 'local b=... local o=b.calcsTab.mainOutput local r={} for k,v in pairs(o) do if type(v)=="number" and v==v and v<1e300 then r[k]=v end end return r';
export async function read(p, xml, cfg = {}) { await p.ask({ op: 'load', xml, skill: SK, config: { ...CF, ...cfg } }); await p.ask({ op: 'skill', skill: SK }); const o = await p.ask({ op: 'eval', code: LUA }); return o.result ?? o; }
const k = (x) => x >= 1e6 ? (x / 1e6).toFixed(2) + 'M' : Math.round(x / 1e3) + 'k';
export const row = (o) => `${k(o.TotalDPS)} dps · ${k(o.AverageDamage)} a volley · EHP ${Math.round(o.TotalEHP)} · life ${o.Life} + shield ${o.EnergyShield} · physical ${Math.round(o.PhysicalMaximumHitTaken)} · elemental ${Math.round(Math.min(o.FireMaximumHitTaken, o.ColdMaximumHitTaken, o.LightningMaximumHitTaken))} · chaos ${Math.round(o.ChaosMaximumHitTaken)}`;
export const pct = (o, b) => `damage ${((o.TotalDPS / b.TotalDPS - 1) * 100).toFixed(0)}%, EHP ${((o.TotalEHP / b.TotalEHP - 1) * 100).toFixed(0)}%`;
