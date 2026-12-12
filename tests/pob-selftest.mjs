// Offline self-test: encode a fake PoB XML, decode/parse it, render markdown.
import zlib from 'node:zlib';
import { decodeCode, parseBuild, buildToMarkdown } from '../tools/lib/pob.mjs';

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<PathOfBuilding2>
<Build level="92" className="Witch" ascendClassName="Infernalist" mainSocketGroup="1">
<PlayerStat stat="Life" value="4200"/><PlayerStat stat="Spirit" value="230"/><PlayerStat stat="FireResist" value="75"/>
</Build>
<Skills><SkillSet id="1"><Skill enabled="true" label="Main" slot="Weapon 1">
<Gem nameSpec="Contagion" level="20" quality="20" enabled="true"/><Gem nameSpec="Raging Spirits" level="20" enabled="true"/>
</Skill></SkillSet></Skills>
<Tree><Spec treeVersion="1_0" nodes="1,2,3"/></Tree>
<Items><Item id="1">
Rarity: UNIQUE
Ab Aeterno
Grand Cuisses
Item Level: 80
+50 to maximum Life
</Item><Slot name="Boots" itemId="1"/></Items>
<Notes>Test build</Notes>
</PathOfBuilding2>`;
const code = zlib.deflateSync(Buffer.from(xml)).toString('base64').replace(/\+/g, '-').replace(/\//g, '_');
const parsed = parseBuild(decodeCode(code));
const md = buildToMarkdown(parsed, 'self-test');
console.log(md);
const ok = parsed.build.ascendancy === 'Infernalist' && parsed.skills[0].gems.length === 2 && parsed.slots[0].name === 'Ab Aeterno' && md.includes('源於永恆');
console.log(ok ? 'POB SELFTEST PASS' : 'POB SELFTEST FAIL');
process.exit(ok ? 0 : 1);
