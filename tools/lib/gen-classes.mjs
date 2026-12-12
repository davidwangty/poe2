// Generate kb/02-classes/*.md from the official passive tree export + bilingual dictionary.
import path from 'node:path';
import { DATA, KB, readJson, writeText, today } from './core.mjs';
import { toZh, bi } from './dict.mjs';

const ATTR = (c) => `力量 Str ${c.str} / 敏捷 Dex ${c.dex} / 智慧 Int ${c.int}`;

export function genClasses() {
  const classes = readJson(path.join(DATA, 'tree', 'classes.json'));
  const asc = readJson(path.join(DATA, 'tree', 'ascendancy-nodes.json'));
  const out = [];
  let index = `# 職業與昇華 Classes & Ascendancies\n\n> 自動產生 by \`npm run cli -- gen-classes\` · 資料來源: GGG 官方天賦樹匯出 + PoE2DB 繁中 · ${today()}\n> 昇華節點為英文原文（官方資料）；繁中完整描述請看各昇華的 PoE2DB 參考頁 (\`kb/90-reference/poe2db/\`)。\n\n`;
  index += `| 職業 Class | 起始屬性 | 昇華 Ascendancies |\n| --- | --- | --- |\n`;
  for (const c of classes) {
    const ascList = c.ascendancies;
    index += `| ${ascList.length ? `[${bi(c.name)}](${c.name.toLowerCase()}.md)` : bi(c.name)} | ${ATTR(c)} | ${ascList.length ? ascList.map((a) => bi(a.name)).join('、') : '_1.0 尚未開放 Not yet released_'} |\n`;
    if (!ascList.length) continue;
    let md = `# ${bi(c.name)}\n\n- 起始屬性: ${ATTR(c)}\n- PoE2DB: https://poe2db.tw/tw/${c.name}\n\n`;
    md += `> 自動產生 · ${today()} · 下方 \`## 我的筆記\` 區塊可自行編輯（重新產生時請先備份或改到 kb/06-builds）\n\n`;
    for (const a of ascList) {
      const nodes = asc.filter((n) => n.ascendancy === a.name);
      md += `## ${bi(a.name)}\n\n- 繁中詳細: [poe2db 參考](../90-reference/poe2db/${a.name.replace(/ /g, '_')}.md) · https://poe2db.tw/tw/${a.name.replace(/ /g, '_')}\n\n`;
      for (const n of nodes) md += `- **${n.name}**${toZh(n.name) ? ' / ' + toZh(n.name) : ''}: ${n.stats.join(' · ').replace(/\n/g, ' · ')}\n`;
      md += `\n`;
    }
    md += `## 我的筆記 My Notes\n\n- \n`;
    writeText(path.join(KB, '02-classes', `${c.name.toLowerCase()}.md`), md);
    out.push(c.name);
  }
  writeText(path.join(KB, '02-classes', 'README.md'), index);
  return out;
}
