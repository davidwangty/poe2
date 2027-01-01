// the published codes: every stage without the third weapon set (Path of Building keeps one passive in two sets at most), saved from PoB, loaded again and read
import fs from 'node:fs'; import { read, row, start, xmlToCode, codeToXml } from './dm.mjs';
const p = await start(), dir = new URL('./out/', import.meta.url);
for (const [k, lv] of [['A', 65], ['B', 80], ['C', 95]]) { const file = new URL(`${k}-two.txt`, dir); const xml = codeToXml(fs.readFileSync(file, 'utf8').trim()); const o = await read(p, xml); console.log(`Lv ${lv} published: ${row(o)}`); if (/<Import|accountName|characterHash/i.test(xml)) console.log('  ERR account data in the code'); if (!/<Notes>\s*<\/Notes>|<Notes\/>/.test(xml)) console.log('  ERR notes in the code'); }
p.close();
