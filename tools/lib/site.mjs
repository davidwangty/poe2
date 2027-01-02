// Builds the web pages from Markdown. The .md file is the only source; the .html next to it is generated.
// Run: node tools/cli.mjs build-site      Check: node tests/validate-site.mjs
import fs from 'node:fs';
import path from 'node:path';
import { render, inline, esc, plain } from './markdown.mjs';
import { loadNames, markNames, markTerms, DICT } from './names.mjs';
import { keywordList } from './gen-keywords.mjs';
import { cardScripts, cardIndex } from './cards.mjs';
import { loadPrices } from './live-prices.mjs';

const REPO = 'https://github.com/davidwangty/poe2/blob/main/';
const M = 'kb/05-endgame/'; const B = 'kb/06-builds/'; const E = 'kb/07-economy/'; const K = 'kb/04-mechanics/';

// Order here = order in the menu and of the previous/next links.
export const NAV = [
  { id: 'campaign', title: '戰役 第 1–6 章', pages: [
    ['kb/03-campaign/acts-1-to-6-checklist.md', '戰役檢查清單（永久獎勵）'],
  ] },
  { id: 'maps', title: '輿圖階段', pages: [
    [M + 'mapping-roadmap-1.0.md', '路線圖：T1 到頂級頭目'],
    [M + 'waystones-and-tablets-1.0.md', '換界石與碑牌'],
    [M + 'atlas-and-waystones.md', '輿圖天賦樹'],
    [M + 'league-mechanics-1.0.md', '地圖機制手冊'],
    [M + 'delirium-guide-1.0.md', '譫妄與塗油'],
    [M + 'conquerors-league-1.0.md', '征服者聯盟：城堡與部隊'],
    [M + 'pinnacle-bosses-1.0.md', '城塞與頂級頭目'],
    [M + 'ascendancy-trials-1.0.md', '第 3、4 次昇華'],
  ] },
  { id: 'gear', title: '裝備與製作', pages: [
    [M + 'loot-and-selling-1.0.md', '撿什麼、賣什麼'],
    [M + 'endgame-crafting-1.0.md', '輿圖期製作'],
    [M + 'runeforging-jewels-charms-1.0.md', '合金、符鍛、珠寶、塗油'],
    [K + 'runes-and-soul-cores-1.0.md', '符文與靈魂核心對照表'],
    [K + 'emotions-and-essences-1.0.md', '合金、情感、精髓對照表'],
    [E + 'endgame-uniques-buying-guide-1.0.md', '終局傳奇選購'],
    [M + 'affinity-jewel-1.0.md', '親和一覽（蒼白君主的號令）'],
  ] },
  { id: 'builds', title: '流派攻略', pages: [
    [B + 'README.md', '流派總覽'],
    [B + 'doomfletch-spiral-volley-infiltrator-1.0.md', '滅世螺旋弓 潛伏者（你的角色）'],
    [B + 'doomfletch-master-at-arms-1.0.md', '滅世螺旋弓 萬兵之主'],
    [B + 'oil-grenade-ignite-gemling-1.0.md', '燃油點燃 古靈軍團'],
    [B + 'eviscerate-assassin-1.0.md', '剔骨 刺客'],
    [B + 'poison-spiral-assassin-1.0.md', '毒螺旋弓 刺客'],
    [B + 'eviscerate-acolyte-1.0.md', '剔骨 夏烏拉侍僧'],
    [B + 'gas-arrow-vortex-infiltrator-1.0.md', '毒氣箭漩渦 潛伏者'],
    [B + 'gas-arrow-shield-infiltrator-1.0.md', '毒氣箭護盾 潛伏者'],
    [B + 'infiltrator-trap-1.0.md', '陷阱 潛伏者'],
    [B + 'poisonburst-arrow-pathfinder-1.0.md', '毒爆箭 追獵者'],
    [B + 'acidic-concoction-pathfinder-1.0.md', '飛刃風暴 追獵者'],
    [B + 'explosive-concoction-pathfinder-1.0.md', '爆裂物護盾 追獵者'],
    [B + 'infernalist-minion-army-1.0.md', '召喚軍團 獄火師'],
    [B + 'shaman-spirit-minion-army-1.0.md', '召喚軍團 薩滿'],
    [B + 'oro-flicker-shaman-1.0.md', '歐羅火閃打 薩滿'],
    [B + 'pob-codes-1.0.md', 'PoB2 代碼'],
    [B + 'meta-conquerors-of-wraeclast.md', '職業人氣'],
  ] },
  { id: 'rules', title: '機制與規則', pages: [
    [K + 'core-mechanics-and-crafting.md', '核心規則'],
    [K + 'how-builds-work-1.0.md', '流派運作細節'],
    [K + 'damage-method-1.0.md', '傷害怎麼算：一條倍率鏈'],
    [K + 'recovery-1.0.md', '回血和回魔'],
    [K + 'in-game-tests-1.0.md', '還不確定的事：自己測'],
    [K + 'keywords-1.0.md', '機制字典（官方提示字）'],
    [K + 'gems-skills-1.0.md', '技能寶石：在哪切、幾級能用'],
    [K + 'gems-supports-1.0.md', '輔助寶石一覽'],
    [K + 'support-constraints-1.0.md', '輔助寶石的隱藏條件'],
    [K + 'rules-1.0.md', '機制與規則總表'],
    ['kb/01-patch-1.0/conquerors-of-wraeclast.md', '1.0 改版重點'],
    ['kb/01-patch-1.0/patch-notes-1.0.x.md', '1.0 之後的更新'],
    ['kb/02-classes/README.md', '職業與昇華'],
  ] },
  { id: 'trade', title: '交易與工具', pages: [
    [E + 'trade-guide-1.0.md', '國際服交易'],
    [E + 'daily-1.0.md', '每日快報：漲跌和刷法'],
    [E + 'prices-conquerors-of-wraeclast.md', '通貨與傳奇價格'],
    [E + 'plugins-and-tools-1.0.md', '工具與擴充套件'],
    ['filters/README.md', '物品過濾器'],
  ] },
];
// Built, but reached through another page instead of the menu.
export const EXTRA = [
  ['kb/02-classes/', 'kb/02-classes/README.md'],
  [B + 'research/', B + 'README.md'],
  [M + 'research/', M + 'atlas-and-waystones.md'],
  ['kb/09-characters/', 'kb/home.md'], // pages for one character: reached by their link only
];
// Stage links in the top bar.
const STAGES = [['kb/03-campaign/acts-1-to-6-checklist.html', '戰役'], [M + 'mapping-roadmap-1.0.html', '輿圖路線'], [M + 'pinnacle-bosses-1.0.html', '頂級頭目'], [B + 'doomfletch-spiral-volley-infiltrator-1.0.html', '我的流派'], [M + 'loot-and-selling-1.0.html', '撿寶與賣錢']];
const HOME = 'kb/home.md';
// Pages whose .html is still written by hand (not generated yet).
export const HAND_MADE = new Set([]);

const outOf = (src) => (src === HOME ? 'index.html' : src.replace(/README\.md$/, 'index.html').replace(/\.md$/, '.html'));

export function sitePages(root) {
  const has = (p) => fs.existsSync(path.join(root, p)); const pages = []; const missing = [];
  if (has(HOME)) pages.push({ src: HOME, group: null, nav: '首頁' });
  for (const g of NAV) for (const [src, nav] of g.pages) if (has(src)) pages.push({ src, nav, group: g }); else missing.push(src);
  for (const [dir, parent] of EXTRA) for (const f of has(dir) ? fs.readdirSync(path.join(root, dir)).sort() : []) {
    const src = dir + f; if (f.endsWith('.md') && !pages.some((p) => p.src === src)) pages.push({ src, nav: null, parent, group: NAV.find((g) => g.pages.some((p) => p[0] === parent)) });
  }
  for (const p of pages) p.out = outOf(p.src);
  return { pages, missing };
}

/** kb/README.md: the same menu as Markdown, for readers on GitHub and for AI agents. */
function kbIndex(root, pages) {
  const line = (p) => { const md = fs.readFileSync(path.join(root, p.src), 'utf8'); const who = md.match(/^<!-- meta:[^>]*\bfor=([^;>]+?)\s*-->/)?.[1]; return `- [${p.nav || md.match(/^#\s+(.+)$/m)[1]}](${path.posix.relative('kb', p.src)})${who ? '：' + who : ''}`; };
  const dir = (d) => fs.readdirSync(path.join(root, d)).filter((f) => f.endsWith('.md')).sort();
  return `<!-- 由 node tools/cli.mjs build-site 產生，請改 tools/lib/site.mjs 的 NAV -->

# PoE2 知識庫目錄

網頁版：<https://davidwangty.github.io/poe2/>。這份目錄和網站選單用同一份資料產生。

${NAV.map((g) => `## ${g.title}\n\n${pages.filter((p) => p.group === g && p.nav).map(line).join('\n')}`).join('\n\n')}

## 職業與研究紀錄

${pages.filter((p) => !p.nav && p.src !== HOME).map(line).join('\n')}

## 中英對照表

這些檔案由同步指令產生，查名稱用 \`node tools/cli.mjs search <名稱>\` 比較快。

${dir('kb/08-glossary').map((f) => `- [${fs.readFileSync(path.join(root, 'kb/08-glossary', f), 'utf8').match(/^#\s+(.+)$/m)[1]}](08-glossary/${f})`).join('\n')}

## 原始資料

- [PoE2DB 參考頁](90-reference/poe2db/)：${dir('kb/90-reference/poe2db').length} 頁技能、任務、頭目與製作的中英原文，寫攻略時的數值依據
`;
}

export function buildSite(root, { write = true } = {}) {
  const names = loadNames(root); const { pages, missing } = sitePages(root); const bySrc = new Map(pages.map((p) => [p.src, p])); const problems = []; const files = new Map(); const index = [];
  const menuOf = new Set(NAV.flatMap((g) => g.pages.map((p) => p[0])));

  for (const p of pages) {
    const md = fs.readFileSync(path.join(root, p.src), 'utf8').replace(/\r\n/g, '\n'); const here = path.posix.dirname(p.src); const up = path.posix.relative(path.posix.dirname(p.out), '.') || '.'; const rootRel = up === '.' ? '' : up + '/'; const rel = (to) => path.posix.relative(path.posix.dirname(p.out), to) || path.posix.basename(to);
    const head = []; const tail = []; let meta = {}; let bodyClass = [];
    const link = (u) => {
      if (/^(https?:|mailto:)/.test(u)) return { href: u, ext: true }; if (u.startsWith('#')) return { href: u };
      const [file, frag] = u.split('#'); const target = path.posix.normalize(path.posix.join(here, decodeURI(file))); const f = frag ? '#' + frag : '';
      const to = bySrc.get(target) || bySrc.get(target.replace(/\/?$/, '/README.md')); if (to) return { href: rel(to.out) + f };
      const db = target.match(/^kb\/90-reference\/poe2db\/(.+)\.md$/); if (db) return { href: `https://poe2db.tw/tw/${encodeURI(db[1])}`, ext: true };
      if (!fs.existsSync(path.join(root, target))) { problems.push(`${p.src}: 連結目標不存在 ${u}`); return { href: u }; }
      if (/\.(svg|png|jpe?g|webp|filter|build|html|css|js)$/.test(target)) return { href: rel(target) + f };
      return { href: REPO + encodeURI(target) + f, ext: true };
    };
    const image = (u) => { if (/^https?:/.test(u)) return u; const t = path.posix.normalize(path.posix.join(here, u)); if (!fs.existsSync(path.join(root, t))) problems.push(`${p.src}: 圖片不存在 ${u}`); return rel(t); };
    const directive = (name, arg) => {
      if (name === 'meta') { meta = { ...meta, ...Object.fromEntries(arg.split(';').map((x) => x.split('=').map((y) => y.trim())).filter((x) => x.length === 2)) }; return ''; }
      if (name === 'companion') { // <!-- companion: data-file | TREE_VAR | COMPANION_VAR | tree-file -->
        const [data, tv, cv, tree] = arg.split('|').map((x) => x.trim()); const a = (f) => { image(path.posix.relative(here, B + 'assets/' + f)); return rel(B + 'assets/' + f); };
        head.push(`<link rel="stylesheet" href="${a('build-companion.css')}">`); tail.push(`<script src="${a(tree)}"></script>`, `<script src="${a(data)}"></script>`, `<script src="${a('build-companion.js')}"></script>`, `<script>initBuildCompanion({ treeData: window.${tv}, companion: window.${cv} });</script>`); return '';
      }
      if (name === 'class') { bodyClass.push(arg); return ''; }
      if (name === 'legend') return '<p class="legend">名稱顏色：<span class="n-skill">主動技能</span><span class="n-support">輔助寶石</span><span class="n-spirit">精魂技能</span><span class="n-unique">傳奇</span><span class="n-notable">天賦</span><span>點名稱可看官方說明</span></p>';
      return ''; // unknown comments are ignored
    };
    const dict = p.out === DICT ? '' : rel(DICT); const text = (s) => markNames(s, names, dict, p.src.startsWith('kb/02-classes/')); let r;
    try { r = render(md, { link, image, directive, text }); } catch (e) { problems.push(`${p.src}: ${e.message}`); continue; }
    const h1 = r.headings.find((h) => h.level === 1); if (!h1) problems.push(`${p.src}: 沒有 H1 標題`);
    const title = h1?.text || p.nav || p.src; p.title = title;
    const lead = plain(md.replace(/<!--[\s\S]*?-->/g, '').split('\n').find((l) => /\S/.test(l) && !/^\s*(#|<|```|\||-{3})/.test(l)) || '').replace(/^>\s*(\[!\w+\])?\s*/, '').slice(0, 150);
    const toc = r.headings.filter((h) => h.level === 2 || h.level === 3); const h2s = toc.filter((h) => h.level === 2).length; const showToc = h2s >= 3 && p.src !== HOME; const short = toc.length > 34 ? toc.filter((h) => h.level === 2) : toc;
    const tocHtml = `<ol>${short.map((h) => `<li class="l${h.level}"><a href="#${h.id}">${esc(h.text.replace(/\s*[（(][A-Za-z][^)）]*[)）]/g, ''))}</a></li>`).join('')}</ol>`;
    const cur = p.nav ? p.src : p.parent;
    const side = NAV.map((g) => { const l = g.pages.filter(([s]) => bySrc.has(s)); return l.length ? `<details${g === p.group ? ' open' : ''}><summary>${g.title}</summary><ul>${l.map(([s, n]) => `<li><a href="${rel(outOf(s))}"${s === cur ? ' aria-current="page"' : ''}>${esc(n)}</a></li>`).join('')}</ul></details>` : ''; }).join('');
    const order = pages.filter((x) => menuOf.has(x.src)); const at = order.findIndex((x) => x.src === p.src); const prev = order[at - 1]; const next = at >= 0 ? order[at + 1] : null;
    const pager = at >= 0 ? `<nav class="pager" aria-label="上一篇與下一篇">${prev ? `<a class="prev" href="${rel(prev.out)}"><small>← 上一篇</small>${esc(prev.nav)}</a>` : ''}${next ? `<a class="next" href="${rel(next.out)}"><small>下一篇 →</small>${esc(next.nav)}</a>` : ''}</nav>` : '';
    const chips = [meta.version && `<li>適用版本 <b>${esc(meta.version)}</b></li>`, meta.updated && `<li>更新 <b>${esc(meta.updated)}</b></li>`, meta.time && `<li>閱讀 <b>${esc(meta.time)}</b></li>`, meta.for && `<li>適合 <b>${esc(meta.for)}</b></li>`].filter(Boolean).join('');
    let body = dict ? markTerms(r.html, names, dict) : r.html; if (chips) body = body.replace(/(<\/h1>)/, `$1\n<ul class="meta">${chips}</ul>`);
    const inlineToc = showToc ? `<details class="toc-inline"><summary>本頁目錄</summary>${tocHtml}</details>` : ''; if (inlineToc) body = body.replace(/(?=<h2 )/, inlineToc + '\n');
    const home = p.src === HOME; const cls = [home && 'home', !showToc && 'no-toc', ...bodyClass].filter(Boolean).join(' ');
    const html = `<!DOCTYPE html>
<!-- 由 ${p.src} 產生。請改 .md，再執行 node tools/cli.mjs build-site -->
<html lang="zh-Hant">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(home ? title : `${title}｜PoE2 法典`)}</title>
<meta name="description" content="${esc(lead)}">
<meta name="theme-color" content="#161412">
<link rel="stylesheet" href="${rel('assets/site.css')}">
${head.join('\n')}
</head>
<body class="${cls}" data-root="${rootRel}" data-page="${esc(p.out.replace(/\.html$/, ''))}">
<a class="skip" href="#main">跳到內文</a>
<header class="top">
${home ? '' : '<button class="btn menu-btn" type="button" data-menu aria-expanded="false" aria-controls="side">目錄</button>'}
<a class="brand" href="${rel('index.html')}">PoE2 法典<small>1.0 征服者聯盟</small></a>
<ul class="stages">${STAGES.filter(([o]) => pages.some((x) => x.out === o)).map(([o, n]) => `<li><a href="${rel(o)}"${o === p.out ? ' aria-current="page"' : ''}>${n}</a></li>`).join('')}</ul>
<div class="top-tools"><div class="search"><input type="search" placeholder="搜尋（按 / 開始）" aria-label="搜尋全站"><div class="hits"></div></div><button class="btn" type="button" data-lang aria-pressed="false">只看中文</button></div>
</header>
<div class="shell">
${home ? '' : `<nav class="side" id="side" aria-label="全站目錄"><ul><li><a href="${rel('index.html')}">首頁</a></li></ul>${side}</nav>`}
<main id="main">
${home ? '' : `<p class="crumb"><a href="${rel('index.html')}">首頁</a>${p.group ? ` ／ ${p.group.title}` : ''}</p>`}
${body}
${r.tasks ? '<p><button class="btn" type="button" data-reset>清除本頁勾選</button></p>' : ''}
${pager}
</main>
${showToc ? `<aside class="toc" aria-label="本頁目錄"><p>本頁目錄</p>${tocHtml}</aside>` : ''}
</div>
<footer class="foot">個人整理的非官方攻略。遊戲名稱、圖示與資料屬於 Grinding Gear Games；數值依 PoE2DB 與 PoB2 查證。</footer>
<script src="${rel('assets/site.js')}"></script>
${tail.join('\n')}
</body>
</html>
`.replace(/\n{2,}/g, '\n');
    files.set(p.out, html); p.headings = r.headings;

    // search index: one entry per section
    if (p.nav || p.parent) {
      let sec = { id: '', head: '', text: [] }; const push = () => { const t = sec.text.join(' ').replace(/\s+/g, ' ').trim(); if (t || sec.head) index.push([p.out + (sec.id ? '#' + sec.id : ''), title, sec.head, t.slice(0, 420)]); };
      let n = 0; let fence = false;
      for (const l of md.replace(/<!--[\s\S]*?-->/g, '').split('\n')) { if (/^\s*```/.test(l)) { fence = !fence; continue; } if (fence) continue; if (p.out === DICT && /^\|/.test(l)) continue; const h = l.match(/^(#{1,4})\s+(.*)$/); if (h) { push(); const H = r.headings[n++]; sec = { id: H?.level === 1 ? '' : H?.id || '', head: H?.level === 1 ? '' : plain(h[2]), text: [] }; } else if (!/^\s*\|?\s*:?-{2,}/.test(l)) sec.text.push(plain(l.replace(/\|/g, ' ').replace(/^\s*([-*+>]|\d+\.)\s*(\[[ xX!A-Z]+\])?/, ''))); }
      push();
    }
  }
  // links between pages must point to headings that exist
  const ids = new Map([...files].map(([f, h]) => [f, new Set([...h.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]))]));
  for (const [f, h] of files) for (const m of h.replace(/<script[\s\S]*?<\/script>/g, '').matchAll(/href="([^":]*)#([^"]+)"/g)) { const t = m[1] ? path.posix.normalize(path.posix.join(path.posix.dirname(f), m[1])) : f; if (ids.has(t) && !ids.get(t).has(decodeURIComponent(m[2]))) problems.push(`${f}: 找不到段落 ${m[1]}#${m[2]}`); }
  files.set('kb/README.md', kbIndex(root, pages));
  for (const k of keywordList(root)) index.push([`${DICT}#kw-${k.id}`, '機制字典', `${k.zh} (${k.en})`, k.text.replace(/\s+/g, ' ').slice(0, 160)]);
  for (const [f, s] of cardScripts(names.cards, loadPrices(root))) files.set(f, s);
  index.push(...cardIndex(names.cards));
  files.set('assets/search-index.js', `window.SITE_INDEX=${JSON.stringify(index)};\n`);
  if (write) for (const [f, h] of files) { if (HAND_MADE.has(f)) continue; const abs = path.join(root, f); if (fs.existsSync(abs) && fs.readFileSync(abs, 'utf8') === h) continue; fs.mkdirSync(path.dirname(abs), { recursive: true }); fs.writeFileSync(abs, h); }
  return { files, pages, missing, problems, names };
}
