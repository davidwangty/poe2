// Writes the tables of data/rules.json into the pages: between `<!-- rules: <kind> -->` and `<!-- /rules -->` of the page about supports,
// and the whole of kb/04-mechanics/rules-1.0.md. node tools/cli.mjs gen-rules; build-site runs it first.
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, writePage, pageDate } from './core.mjs';
import { slugify } from './markdown.mjs';
import { loadRules, titleOf } from './rules.mjs';

export const SUPPORT_PAGE = 'kb/04-mechanics/support-constraints-1.0.md', RULES_PAGE = 'kb/04-mechanics/rules-1.0.md';
const cell = (s) => String(s).replace(/\|/g, '\\|');
const table = (head, rows) => [head, head.map(() => '---'), ...rows].map((r) => `| ${r.map(cell).join(' | ')} |`).join('\n');
const sentence = (...parts) => parts.filter(Boolean).join('。');
const COLUMNS = {
  needs: ['輔助', '條件', '沒做到會怎樣'], cost: ['輔助', '得到', '失去'], only: ['輔助', '能插', '不能插'],
  spirit: ['輔助', 'II 階', 'I 階', '效果（II／I）'], skill: ['技能', '容易弄錯的地方'], gear: ['裝備', '容易弄錯的地方'],
};
const headings = (md) => { const used = new Set(); return new Map([...md.matchAll(/^#{1,4} +(.+?) *$/gm)].map(([, h]) => [slugify(h, used), h.replace(/\*\*/g, '')])); };

export function rulePages(root = ROOT) {
  const rules = loadRules(root), read = (p) => fs.readFileSync(path.join(root, p), 'utf8').replace(/\r\n/g, '\n');
  const link = (r, from) => { if (!r.page || r.page.startsWith(from)) return ''; const [file, slug] = r.page.split('#'); const name = headings(read(file)).get(slug); if (!name) throw new Error(`data/rules.json ${r.id}: no heading #${slug} in ${file}`); return `[${name}](${path.posix.relative('kb/04-mechanics', file)}#${slug})`; };
  const row = (r) => {
    const more = link(r, SUPPORT_PAGE), end = (s) => (more ? `${s}${/[。）]$/.test(s) ? '' : '。'}${more}` : s);
    if (r.kind === 'spirit') return [titleOf(r, root), ...r.spirit, r.fact];
    return COLUMNS[r.kind].length === 2 ? [titleOf(r, root), end(sentence(r.fact, r.catch))] : [titleOf(r, root), r.fact, end(r.catch)];
  };
  const supports = read(SUPPORT_PAGE).replace(/(<!-- rules: (\w+) -->\n)[\s\S]*?(<!-- \/rules -->)/g, (_, open, kind, close) => `${open}\n${table(COLUMNS[kind], rules.filter((r) => r.kind === kind && (kind !== 'spirit' || r.spirit)).map(row))}\n\n${close}`);
  const law = rules.filter((r) => r.topic), topics = [...new Set(law.map((r) => r.topic))];
  const all = `<!-- meta: updated=${pageDate()}; version=1.0.1; time=10 分鐘; for=寫攻略或檢查自己角色，想快速對一遍規則的人 -->
<!-- 由 node tools/cli.mjs gen-rules 產生，請改 data/rules.json -->

# 機制與規則總表

一列一條規則。先看左邊有沒有你在用的東西，再看「不知道會怎樣」。輔助、技能和裝備自己的限制在 [輔助寶石的隱藏條件](support-constraints-1.0.md)，還沒有答案的在 [還不確定的事](in-game-tests-1.0.md)。

> [!KEY] 有角色檔時不用自己對
> \`node tools/dev/health.mjs <角色>\` 會把違反的規則列出來。

${topics.map((t) => `## ${t}\n\n${table(['講什麼', '規則', '不知道會怎樣', '詳細'], law.filter((r) => r.topic === t).map((r) => [titleOf(r, root) + (r.kind === 'pob' ? '〔PoB〕' : ''), r.fact, r.catch || '—', link(r, RULES_PAGE) || '—']))}`).join('\n\n')}

## 資料來源

〔PoB〕代表 Path of Building 算不準或不會提醒的地方。其他規則的官方原文在 [機制提示字](https://poe2db.tw/tw/Keywords) 和各寶石的 PoE2DB 頁面，算式和實測寫在「詳細」的那一頁。
`;
  return new Map([[SUPPORT_PAGE, supports], [RULES_PAGE, all]]);
}

export function genRules(root = ROOT) {
  return [...rulePages(root)].filter(([p, text]) => writePage(path.join(root, p), text)).map(([p]) => p);
}
