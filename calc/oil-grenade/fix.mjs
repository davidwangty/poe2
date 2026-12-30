import fs from 'node:fs'; import { rolledValues, S } from './lib.mjs';
// weapon in both sets; Oil Grenade -> set 2 only; Incendiary Shot and Rapid Shot -> set 1 only
export function fixSets(xml, { oil = 2 } = {}) {
  xml = xml.replace(/<Slot itemId="0" itemPbURL="" name="Weapon 1 Swap"\/>/, '<Slot itemId="13" itemPbURL="" name="Weapon 1 Swap"/>');
  return xml.replace(/<Skill ([^>]*)>(\s*<Gem [^>]*nameSpec="([^"]+)")/g, (m, a, b, n) => {
    const set = (s1, s2) => `<Skill ${a.replace(/set1="[^"]*"/, `set1="${s1}"`).replace(/set2="[^"]*"/, `set2="${s2}"`)}>${b}`;
    if (n === 'Oil Grenade') return oil === 2 ? set(false, true) : set(true, false);
    if (n === 'Incendiary Shot' || n === 'Rapid Shot') return set(true, false);
    return m;
  });
}
export const userXml = (o) => fixSets(rolledValues(fs.readFileSync(S + '/build1.xml', 'utf8')), o);
