// Checks every web page: links, anchors, images, official names, outdated terms, prices, and that the .html files match their .md source.
// Run: node tests/validate-site.mjs        Fix most problems with: node tools/cli.mjs build-site
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildSite, HAND_MADE } from '../tools/lib/site.mjs';
import { checkNames, norm } from '../tools/lib/names.mjs';
import { checkPrices } from '../tools/lib/live-prices.mjs';
import { renderAtlas } from '../tools/lib/render-atlas-tree.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (p) => fs.readFileSync(path.join(ROOT, p), 'utf8').replace(/\r\n/g, '\n');
const errors = []; const warns = [];

const { files, pages, missing, problems, names } = buildSite(ROOT, { write: false });
errors.push(...problems, ...missing.map((x) => `選單裡有、但檔案不存在：${x}`));

// 1. generated files are up to date
for (const [f, html] of files) if (!HAND_MADE.has(f)) {
  if (!fs.existsSync(path.join(ROOT, f))) errors.push(`${f}: 還沒產生，執行 node tools/cli.mjs build-site`);
  else if (read(f) !== html.replace(/\r\n/g, '\n')) errors.push(`${f}: 和 .md 不同步，執行 node tools/cli.mjs build-site`);
}

// every section heading can be found with the site search
const search = files.get('assets/search-index.js');
for (const p of pages) for (const m of (files.get(p.out) ?? '').matchAll(/<h[23] id="([^"]+)"/g)) if (!search.includes(JSON.stringify(`${p.out}#${m[1]}`))) errors.push(`${p.out}: 標題 #${m[1]} 不在搜尋索引裡（tools/lib/site.mjs）`);

// 2. official names, outdated terms, unsupported claims
const allow = new Set(JSON.parse(read('tests/guide-terms-allowlist.json')).terms.map((t) => norm(typeof t === 'string' ? t : t.en)));
const old = JSON.parse(read('tests/outdated-terms.json')).terms.map((t) => ({ ...t, re: new RegExp(t.re) }));
for (const p of pages) {
  const md = read(p.src);
  for (const n of checkNames(md, names, allow)) errors.push(`${p.src}: ${n.zh} (${n.en}) ${n.why === 'en' ? '找不到這個英文名' : `官方中文是「${n.official}」`}`);
  if (/\/research\/|\/prices-/.test(p.src)) continue; // research notes may quote old names; the price list shows everything on the exchange
  md.split('\n').forEach((l, i, lines) => { if (/^<!--p:/.test(l) && !lines[i - 1]?.trim()) errors.push(`${p.src}:${i + 1}: 段落不能用價格標記 <!--p:…--> 開頭，前面先放文字`); });
  md.split('\n').forEach((l, i) => { for (const t of old) if (t.re.test(l) && !(t.unless && new RegExp(t.unless).test(l))) errors.push(`${p.src}:${i + 1}: 「${l.match(t.re)[0]}」→ ${t.use}`); });
}

// 3. price marks
const pr = checkPrices(ROOT);
for (const u of pr.unknown) errors.push(`價格標記找不到物品：${u}`);
if (pr.stale) errors.push(`${pr.stale} 個價格不是最新快照，執行 node tools/cli.mjs refresh-prices`);
if (pr.ageDays > 5) warns.push(`價格快照是 ${pr.date}，已經 ${pr.ageDays} 天，建議執行 node tools/cli.mjs economy`);

// 4. Atlas pictures and lists come from tools/lib/atlas-specs.mjs
for (const f of renderAtlas({ write: false }).stale) errors.push(`${f}: 和 atlas-specs.mjs 不同步，執行 node tools/cli.mjs render-atlas`);

// 5. pages still written by hand: local links and images must exist
for (const f of HAND_MADE) {
  if (!fs.existsSync(path.join(ROOT, f))) { errors.push(`${f}: 檔案不存在`); continue; }
  const html = read(f).replace(/<!--[\s\S]*?-->/g, '').replace(/<script(?![^>]*src=)[\s\S]*?<\/script>/g, '');
  for (const m of html.matchAll(/(?:href|src)="([^"#?]+)[^"]*"/g)) {
    if (/^(https?:|mailto:|data:|javascript:)/.test(m[1])) continue;
    const to = path.posix.normalize(path.posix.join(path.posix.dirname(f), decodeURI(m[1])));
    if (!fs.existsSync(path.join(ROOT, to))) errors.push(`${f}: 連結目標不存在 ${m[1]}`); else if (/\.md$/.test(to)) errors.push(`${f}: 網頁連到 .md 檔 ${m[1]}`);
  }
}

// 6. DESIGN.md: hard corners
const MAX_RADIUS_PX = 3;
for (const css of ['assets/site.css', 'kb/06-builds/assets/build-companion.css', 'kb/06-builds/assets/poe2-theme.css']) read(css).split('\n').forEach((l, i) => {
  for (const m of l.matchAll(/border(?:-(?:top|bottom)-(?:left|right))?-radius:\s*([^;}]+)/g)) if (m[1].replace('!important', '').trim().split(/[\s/]+/).some((v) => !(v === '0' || (/^[\d.]+px$/.test(v) && parseFloat(v) <= MAX_RADIUS_PX)))) errors.push(`${css}:${i + 1}: 圓角 ${m[1].trim()} 太大，改用 0–${MAX_RADIUS_PX}px（DESIGN.md）`);
});

for (const w of warns) console.log('⚠ ' + w);
for (const e of errors) console.log('✗ ' + e);
console.log(`${pages.length} pages, ${pr.tokens} prices: ${errors.length} errors, ${warns.length} warnings`);
process.exitCode = errors.length ? 1 : 0;
