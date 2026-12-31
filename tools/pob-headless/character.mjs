// One character as plain data: what tools/lib/rules.mjs checks, plus what is missing on it. Needs the headless PoB.
//   const c = await readCharacter(pob, xml)
//   { title fields: class, ascendancy, level; points, output, gain, config, groups, items, passives (shape: tools/lib/rules.mjs);
//     empty: { runes: [slot], jewels: [node id], charms: number }, quests: [node ids of quest rewards that are not in the file], tree: [errors of the weapon set lines] }
import { CAMPAIGN_QUEST_NODES } from './pob.mjs';
import { records } from '../lib/records.mjs';
import { readTree, checkTree } from '../lib/weapon-sets.mjs';
import { treeGraph, passives } from '../lib/passives.mjs';
import { GAINS } from '../lib/rules.mjs';

const bases = () => records({ type: 'base' }).map((b) => b.en).sort((a, b) => b.length - a.length);
const HEAD = /^(Rarity|Quality|Sockets|Rune|LevelReq|Implicits|Item Level|Unique ID|Armour|Evasion|Energy Shield|Ward|Spirit|Charm Slots|Radius|Limited to|Selected Variant|Variant|Crafted|Prefix|Suffix|Catalyst|CatalystQuality|League|Source|Corrupted|Mirrored)\b.*(:|$)/;
/** Name, base, effect lines and empty sockets of an item in the text form of PoB. */
export function readItem({ slot, raw }) {
  const l = raw.split(/\r?\n/).map((x) => x.trim()).filter(Boolean), named = /^Rarity: (UNIQUE|RELIC|RARE)/i.test(l[0]), name = l[1];
  const sockets = (l.find((x) => x.startsWith('Sockets:'))?.match(/\bS\b/g) ?? []).length, runes = l.filter((x) => /^Rune: (?!None)/.test(x)).length;
  return { slot, name, base: named ? l[2] : bases().find((b) => name.includes(b)) ?? name, lines: l.slice(named ? 3 : 2).filter((x) => !HEAD.test(x)).map((x) => x.replace(/^(\{[^}]*\})+/, '')), free: Math.max(0, sockets - runes) };
}
const configOf = (xml) => { const set = xml.match(/<Config [^>]*activeConfigSet="(\d+)"/)?.[1], all = [...xml.matchAll(/<ConfigSet [^>]*id="(\d+)"[\s\S]*?<\/ConfigSet>/g)], part = all.find((m) => m[1] === set)?.[0] ?? xml.match(/<Config[\s\S]*?<\/Config>/)?.[0] ?? '';
  return [...part.matchAll(/<Input ([^>]*?)\/?>/g)].flatMap(([, a]) => { const name = a.match(/name="([^"]*)"/)?.[1], v = a.match(/(?:string|number|boolean)="([^"]*)"/)?.[1] ?? ''; return v.replace(/&#10;/g, '\n').split('\n').map((x) => `${name}: ${x.trim()}`); }); };

/** % more damage per line of GAINS against a pinnacle boss with the resistance PoB gives it (many files write 0, where penetration does nothing).
 *  Nothing for a build whose damage PoB does not know. Leaves the boss switched on in `pob`: call it last. */
async function gainsOf(pob) {
  await pob.ask({ op: 'config', config: { enemyIsBoss: 'Pinnacle', enemyFireResist: null, enemyColdResist: null, enemyLightningResist: null } });
  const { base, list } = await pob.ask({ op: 'mods', cases: Object.entries(GAINS).map(([key, g]) => ({ key, lines: [g.line] })) });
  return base.CombinedDPS > 0 ? Object.fromEntries(list.map((x) => [x.key, (x.output.CombinedDPS / base.CombinedDPS - 1) * 100])) : {};
}

export async function readCharacter(pob, xml) {
  const info = await pob.ask({ op: 'load', xml }), { items } = await pob.ask({ op: 'items' }), { nodes } = await pob.ask({ op: 'tree' });
  const tree = readTree(xml, treeGraph()), zh = passives(), worn = items.map(readItem), filled = new Set(items.map((i) => i.slot));
  return {
    class: info.class, ascendancy: info.ascendancy, level: info.level, points: info.points.total, output: info.output, config: configOf(xml),
    groups: info.groups.filter((g) => g.enabled && g.gems.some((x) => x.enabled)).map((g) => ({ name: g.gems.find((x) => x.enabled)?.name ?? `#${g.index}`, slot: g.slot, gems: g.gems.filter((x) => x.enabled).map((x) => ({ name: x.name, level: x.level, quality: x.quality })) })),
    items: worn, passives: nodes.map((n) => ({ id: n.id, name: n.name, type: n.type, asc: n.asc, lines: n.stats ?? [] })),
    empty: { runes: worn.filter((i) => i.free && !/Swap/.test(i.slot)).map((i) => `${i.slot}${i.free > 1 ? ` ×${i.free}` : ''}`), jewels: nodes.filter((n) => n.type === 'Socket' && !filled.has(`Jewel ${n.id}`)).map((n) => n.id) },
    quests: CAMPAIGN_QUEST_NODES.filter((id) => !tree.owned.has(String(id))),
    gain: await gainsOf(pob),
    tree: checkTree(treeGraph(), tree.startId, tree.modes, { level: info.level, name: (id) => `${zh[id]?.zh ?? id} #${id}` }),
  };
}
