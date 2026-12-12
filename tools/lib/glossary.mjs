// Generate bilingual glossary markdown files (繁中 <-> English) from synced dictionaries.
import path from 'node:path';
import { DATA, KB, readJson, writeText, mdTable, today } from './core.mjs';

const byCatName = (a, b) => (a.category ?? '').localeCompare(b.category ?? '') || (a.en ?? '').localeCompare(b.en ?? '');

export function writeGlossaries() {
  const items = readJson(path.join(DATA, 'dict', 'items.json'), []).filter((i) => i.en && i.zh);
  const statics = readJson(path.join(DATA, 'dict', 'trade-static.json'), []);
  const p2 = readJson(path.join(DATA, 'dict', 'poe2db-index.json'), {});
  const dir = path.join(KB, '08-glossary');
  const header = (t) => `# ${t}\n\n> 自動產生 by \`npm run sync:db\` · ${today()} · 國際服交易站請用英文名稱搜尋，或用 \`npm run trade -- <繁中名稱>\`\n\n`;

  const uniques = items.filter((i) => i.ns === 'UNIQUE').sort((a, b) => a.en.localeCompare(b.en));
  writeText(path.join(dir, 'uniques.md'), header(`傳奇物品對照 Unique Items (${uniques.length})`) +
    mdTable(['繁中', 'English', '基底 Base'], uniques.map((u) => [u.zh, u.en, u.base ?? ''])) + '\n');

  const gems = items.filter((i) => i.ns === 'GEM').sort(byCatName);
  writeText(path.join(dir, 'gems.md'), header(`技能寶石對照 Gems (${gems.length})`) +
    mdTable(['繁中', 'English', '分類 Category'], gems.map((g) => [g.zh, g.en, g.category ?? ''])) + '\n');

  const bases = items.filter((i) => i.ns === 'ITEM').sort(byCatName);
  writeText(path.join(dir, 'base-items.md'), header(`基底物品對照 Base Items (${bases.length})`) +
    mdTable(['繁中', 'English', '分類 Category'], bases.map((g) => [g.zh, g.en, g.category ?? ''])) + '\n');

  const groups = [...new Set(statics.map((s) => s.group))];
  let md = header(`通貨與可交易物品對照 Currency & Stackables (${statics.length})`);
  for (const g of groups) {
    const rows = statics.filter((s) => s.group === g);
    md += `## ${g}\n\n` + mdTable(['繁中', 'English', 'trade id'], rows.map((r) => [r.zh, r.en, r.id])) + '\n\n';
  }
  writeText(path.join(dir, 'currency.md'), md);

  if (Object.keys(p2).length) {
    let m = header('PoE2DB 索引 (技能 / 輔助 / 精魂 / 血統輔助 / 昇華)');
    for (const [k, rows] of Object.entries(p2)) {
      m += `## ${k} (${rows.length})\n\n` + mdTable(['繁中', 'English', 'PoE2DB'], rows.map((r) => [r.zh, r.en, r.url])) + '\n\n';
    }
    writeText(path.join(dir, 'poe2db-index.md'), m);
  }
  console.log(`  -> glossaries: ${uniques.length} uniques, ${gems.length} gems, ${bases.length} bases, ${statics.length} currency`);
}
