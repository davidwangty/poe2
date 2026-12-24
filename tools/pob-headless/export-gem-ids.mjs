// Gem names -> game ids (data/dict/gem-ids.json) for the in-game Build Planner files. Reads the PoB data installed by setup.mjs.
// Run after updating PoB: node tools/pob-headless/export-gem-ids.mjs
import fs from 'node:fs';
import path from 'node:path';
import { DATA, writeJson } from '../lib/core.mjs';

const lua = fs.readFileSync(path.join(DATA, '.cache/pob-headless/repo/src/Data/Gems.lua'), 'utf8');
const out = {};
for (const m of lua.matchAll(/\n\t\["[^"]+"\] = \{\r?\n([\s\S]*?)\n\t\},/g)) {
  const name = m[1].match(/^\t\tname = "([^"]+)"/m)?.[1], id = m[1].match(/^\t\tgameId = "([^"]+)"/m)?.[1];
  if (name && id && !out[name]) out[name] = id;
}
out['Bind Spectre'] ??= 'Metadata/Items/Gems/SkillGemBindSpectre'; // PoB only knows the gem after a spectre is bound; id from poe2db.tw/tw/Bind_Spectre
writeJson(path.join(DATA, 'dict/gem-ids.json'), Object.fromEntries(Object.entries(out).sort(([a], [b]) => a.localeCompare(b))));
console.log(Object.keys(out).length + ' gems');
