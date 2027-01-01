// Automated PoE2 1.0 Build Guide, Passive Tree, Support Tier & Vendor Regex Validator
// Run: node tests/validate-guides.mjs
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { BUILDS as SPECS } from '../tools/lib/build-specs.mjs';
import { NAV } from '../tools/lib/site.mjs';
import { GUIDES as CLASS_PAGE_GUIDES } from '../tools/lib/gen-classes.mjs';
import { passives, treeGraph, versionsOf } from '../tools/lib/passives.mjs';
import { loadRules, guideName, textOf } from '../tools/lib/rules.mjs';

const ROOT = process.cwd();
const graph = treeGraph();
const OFFICIAL_STARTS = new Set(['WITCH', 'RANGER', 'TEMPLAR', 'SIX', 'MARAUDER', 'DUELIST']);
const BANNED_REGEX_NOISE = ['能量護盾', '元素抗性', '品質', '插槽'];
const BANNED_TYPO_BASES = ['震響權杖', '太陽項鍊', '無鑲嵌戒', '藍寶石戒指'];

const OFFENSE_RE = /傷害|攻速|施法速度|技能速度|移動速度|冷卻|範圍|中毒|穿刺|陷阱|精魂|召喚物增加|威嚇|癱瘓|暴擊|額外/;
const PURE_DEFENSE_RE = /最大能量護盾|護盾|護甲|閃避|格擋|抗性|門檻/;
const IMPALE_EXTRACT_RE = /持久劇痛|拷問快感/;

// Verified PoE2 1.0 (PoE2DB) minimum Act unlocks for key skills & spirit gems
const GEM_MIN_ACT = [
  { re: /骷髏牧師|Skeletal Cleric/i, minAct: 4, reason: '1.0 需角色 Lv 52 (技能寶石 Lv 13 · Act 4 尾/Act 5)' },
  { re: /骷髏風暴法師|Skeletal Storm Mage/i, minAct: 4, reason: '1.0 需角色 Lv 41 (技能寶石 Lv 11 · Act 4)' },
  { re: /緊急時刻|Time of Need/i, minAct: 3, reason: '1.0 需角色 Lv 26 (精魂寶石 Lv 8 · Act 3)' },
  { re: /瀆神|Blasphemy/i, minAct: 3, reason: '1.0 需角色 Lv 26 (精魂寶石 Lv 8 · Act 3)' },
  { re: /集束陷阱|Cluster Trap/i, minAct: 5, reason: '1.0 需角色 Lv 52 (技能寶石 Lv 13 · Act 5)' },
  { re: /引爆 \(Detonate|^引爆/i, minAct: 3, reason: '1.0 需角色 Lv 31 (技能寶石 Lv 9 · Act 3)' },
  { re: /絕望|Despair/i, minAct: 3, reason: '1.0 需角色 Lv 31 (技能寶石 Lv 9 · Act 3)' },
];

const OUTDATED_1_0_PATTERNS = [
  { re: /橡誓者[^。\n<]{0,25}\+50\s*精魂/, reason: '1.0 橡誓者已無 +50 精魂（現為高格擋＋混抗＋50% 生命回復率）' },
  { re: /鬧鬼[^。\n<]{0,30}50%\s*(?:最大)?生命轉/, reason: '1.0 鬧鬼為 35% 最大生命轉能量護盾（非 50%）' },
  { re: /冷酷之宴[^。\n<]{0,35}200%\s*(?:雙倍|溢滿)?(?:能量)?護盾/, reason: '1.0 冷酷之宴已重製為收集殘跡群體復活召喚物，護盾救急請改用「恢復期 (Convalescence)」' },
];

const BANNED_MONK_NAMES_ON_SHADOW = ['Flow Like Water', 'Crashing Wave', 'Step Like Mist', 'Essence of the Mountain'];

const BUILDS = [
  { slug: 'infernalist', html: 'kb/06-builds/infernalist-minion-army-1.0.html', treeVar: 'INFERNALIST_TREE_DATA', compVar: 'COMPANION_INFERNALIST', mustKeepInActs: ['憤怒狂靈'] },
  { slug: 'infiltrator', html: 'kb/06-builds/infiltrator-trap-1.0.html', treeVar: 'INFILTRATOR_TREE_DATA', compVar: 'COMPANION_INFILTRATOR', mustKeepInActs: [] },
  { slug: 'gas-arrow-vortex', html: 'kb/06-builds/gas-arrow-vortex-infiltrator-1.0.html', treeVar: 'GAS_ARROW_TREE_DATA', compVar: 'COMPANION_GAS_ARROW', mustKeepInActs: [] },
  { slug: 'gas-arrow-shield', html: 'kb/06-builds/gas-arrow-shield-infiltrator-1.0.html', treeVar: 'GAS_ARROW_SHIELD_TREE_DATA', compVar: 'COMPANION_GAS_ARROW_SHIELD_INFILTRATOR', mustKeepInActs: [] },
  { slug: 'pathfinder', html: 'kb/06-builds/poisonburst-arrow-pathfinder-1.0.html', treeVar: 'PATHFINDER_TREE_DATA', compVar: 'COMPANION_PATHFINDER', mustKeepInActs: [] },
  { slug: 'acidic-concoction', html: 'kb/06-builds/acidic-concoction-pathfinder-1.0.html', treeVar: 'ACIDIC_CONCOCTION_TREE_DATA', compVar: 'COMPANION_ACIDIC', mustKeepInActs: [] },
  { slug: 'explosive-concoction-pathfinder', html: 'kb/06-builds/explosive-concoction-pathfinder-1.0.html', treeVar: 'EXPLOSIVE_CONCOCTION_PATHFINDER_TREE_DATA', compVar: 'COMPANION_EXPLOSIVE_CONCOCTION_PATHFINDER', mustKeepInActs: [] },
  { slug: 'shaman', html: 'kb/06-builds/shaman-spirit-minion-army-1.0.html', treeVar: 'SHAMAN_TREE_DATA', compVar: 'COMPANION_SHAMAN', mustKeepInActs: ['憤怒狂靈'] },
  { slug: 'doomfletch-spiral-volley', html: 'kb/06-builds/doomfletch-spiral-volley-infiltrator-1.0.html', treeVar: 'DOOMFLETCH_SV_TREE_DATA', compVar: 'COMPANION_DOOMFLETCH_SV', mustKeepInActs: [] },
  { slug: 'oil-grenade-ignite', html: 'kb/06-builds/oil-grenade-ignite-gemling-1.0.html', treeVar: 'OIL_GRENADE_TREE_DATA', compVar: 'COMPANION_OIL_GRENADE', mustKeepInActs: [] },
  { slug: 'eviscerate-assassin', html: 'kb/06-builds/eviscerate-assassin-1.0.html', treeVar: 'EVISCERATE_TREE_DATA', compVar: 'COMPANION_EVISCERATE', mustKeepInActs: [] },
  { slug: 'poison-spiral-assassin', html: 'kb/06-builds/poison-spiral-assassin-1.0.html', treeVar: 'POISON_SPIRAL_ASSASSIN_TREE_DATA', compVar: 'COMPANION_POISON_SPIRAL_ASSASSIN', mustKeepInActs: [] },
  { slug: 'eviscerate-acolyte', html: 'kb/06-builds/eviscerate-acolyte-1.0.html', treeVar: 'EVISCERATE_ACOLYTE_TREE_DATA', compVar: 'COMPANION_EVISCERATE_ACOLYTE', mustKeepInActs: [] },
  { slug: 'doomfletch-master-at-arms', html: 'kb/06-builds/doomfletch-master-at-arms-1.0.html', treeVar: 'DOOMFLETCH_MASTER_AT_ARMS_TREE_DATA', compVar: 'COMPANION_DOOMFLETCH_MASTER_AT_ARMS', mustKeepInActs: [] },
  { slug: 'oro-flicker-shaman', html: 'kb/06-builds/oro-flicker-shaman-1.0.html', treeVar: 'ORO_FLICKER_SHAMAN_TREE_DATA', compVar: 'COMPANION_ORO_FLICKER_SHAMAN', mustKeepInActs: [] },
];

// research file kb/06-builds/research/<slug>-sources.md is mandatory; builds below predate the rule (warning only)
const LEGACY_NO_RESEARCH = new Set(['infernalist', 'pathfinder', 'shaman']);

let totalErrs = 0;
let totalWarns = 0;
const readJson = (rel) => JSON.parse(fs.readFileSync(path.join(ROOT, rel), 'utf8'));

// ---------- Official bilingual name dictionary (EN -> Set of official zh-TW) ----------
const EN2ZH = new Map();
const GEM_EN = new Set();
const SUPPORT_ZH = new Set();
const GEM_ZH = new Set();
const addName = (en, zh) => {
  if (!en) return;
  const k = en.toLowerCase().replace(/’/g, "'");
  if (!EN2ZH.has(k)) EN2ZH.set(k, new Set());
  if (zh) EN2ZH.get(k).add(zh);
};
for (const x of readJson('data/dict/items.json')) {
  addName(x.en, x.zh);
  if (x.ns === 'GEM') { GEM_EN.add(x.en.toLowerCase()); GEM_ZH.add(x.zh); }
  if (x.ns === 'GEM' && /Support/i.test(x.category || '')) SUPPORT_ZH.add(x.zh);
}
const DB_IDX = readJson('data/dict/poe2db-index.json');
for (const [cat, arr] of Object.entries(DB_IDX)) for (const x of arr) {
  addName(x.en, x.zh);
  if (['skill', 'support', 'spirit'].includes(cat)) { GEM_EN.add(x.en.toLowerCase()); GEM_ZH.add(x.zh); }
  if (cat === 'support') SUPPORT_ZH.add(x.zh);
}
const NODES = Object.values(passives()), BIG_NODES = NODES.filter((n) => n.kind === 'notable' || n.kind === 'keystone');
const OFFICIAL_STATS = new Map(); // EN notable name (lower) -> stats[]
for (const n of BIG_NODES) { addName(n.en); OFFICIAL_STATS.set(n.en.toLowerCase(), n.linesEn); }
for (const n of NODES.flatMap((x) => Object.values(x.as ?? {}))) { addName(n.en); if (n.kind === 'notable' || !OFFICIAL_STATS.has(n.en.toLowerCase())) OFFICIAL_STATS.set(n.en.toLowerCase(), n.linesEn); }
for (const st of readJson('data/dict/trade-stats.json')) {
  if (st.zh && /^Allocates /.test(st.en || '')) addName(st.en.slice(10), st.zh.replace(/^配置/, '').trim());
}
// PoE2DB fetched pages: "# 繁中 / English" headers are official names
const DB_DIR = path.join(ROOT, 'kb/90-reference/poe2db');
for (const f of fs.existsSync(DB_DIR) ? fs.readdirSync(DB_DIR) : []) {
  const head = fs.readFileSync(path.join(DB_DIR, f), 'utf8').split('\n', 1)[0];
  const m = head.match(/^#\s*(.+?)\s*\/\s*(.+?)\s*$/);
  if (m) addName(m[2], m[1]);
}
const ALLOW = new Set(readJson('tests/guide-terms-allowlist.json').terms.map((t) => t.toLowerCase()));
const RULES = loadRules(ROOT).filter((r) => r.guide).map((r) => ({ ...r, name: guideName(r, ROOT), reason: textOf(r, ROOT) }));
const HYPE_RE = /天花板|無腦|秒王|全螢幕|回滿|神技|神點|瞬間融王|翻倍/g;

const stripHtml = (t) => t.replace(/<script[\s\S]*?<\/script>/g, (m) => m.replace(/<[^>]+>/g, ' ')).replace(/<style[\s\S]*?<\/style>/g, '').replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&#39;|&apos;/g, "'");
const PAIR_RE = /([\u4e00-\u9fff][\u4e00-\u9fff・．·0-9 ]{0,14}?)\s*[（(]\s*`?([A-Z][A-Za-z'’ \-]{2,40}?)`?\s*[)）]/g;

// 4. Every 繁中 (English) pair must use an official English name, and the 繁中 must match the official zh-TW name.
function checkTerms(label, text, errs) {
  const seen = new Set();
  for (const m of text.replace(/\*\*/g, '').matchAll(PAIR_RE)) {
    const zhRaw = m[1].trim();
    const en = m[2].trim().replace(/’/g, "'");
    const key = `${zhRaw}|${en}`;
    if (seen.has(key)) continue;
    seen.add(key);
    const k = en.toLowerCase();
    if (!EN2ZH.has(k)) {
      if (!ALLOW.has(k)) errs.push(`[名稱] ${label}: 「${zhRaw} (${en})」的英文不是官方 1.0 名稱（查無此寶石/物品/天賦）。用 node tools/cli.mjs search 確認正確名稱（輔助寶石要含 I/II/III）；若確定是機制用語才加入 tests/guide-terms-allowlist.json`);
      continue;
    }
    const zs = [...EN2ZH.get(k)];
    if (!zs.length) continue;
    const zhTok = zhRaw.split(/[\s・．·]+/).pop();
    if (!zs.some((z) => z.includes(zhTok) || zhTok.includes(z))) {
      errs.push(`[名稱] ${label}: 「${zhTok} (${en})」的繁中名稱錯誤，官方為「${zs.join(' / ')}」`);
    }
  }
}

// resolve a build-spec target to its displayed official English name (class override aware)
function displayEn(spec, t) {
  const ov = versionsOf(spec.className);
  for (const [id, n] of Object.entries(graph)) {
    if (n.n && n.n.toLowerCase() === t.name.toLowerCase() && ov[id]) return ov[id].en;
  }
  return t.name;
}

function loadBrowserJs(relPath, varName) {
  const code = fs.readFileSync(path.join(ROOT, relPath), 'utf8');
  const ctx = { window: {} };
  vm.runInNewContext(code, ctx);
  return ctx.window[varName];
}

for (const b of BUILDS) {
  const errs = [];
  const warns = [];
  const spec = SPECS.find((x) => x.slug === b.slug);
  const md = fs.readFileSync(path.join(ROOT, spec.md), 'utf8');
  const treePath = `kb/06-builds/assets/${b.slug}-tree-data.js`;
  const compPath = `kb/06-builds/assets/companion-data-${b.slug}.js`;

  // 1. HTML asset integrity check
  const html = fs.readFileSync(path.join(ROOT, b.html), 'utf8');
  for (const m of html.matchAll(/(?:src|href)="(assets\/[^"]+)"/g)) {
    const assetFull = path.join(ROOT, 'kb/06-builds', m[1]);
    if (!fs.existsSync(assetFull)) errs.push(`Missing HTML asset: ${m[1]}`);
  }
  if (/src="data:image\/svg\+xml;base64,/.test(html) || /<section id="tree"[\s\S]{0,400}<svg[\s>]/.test(html)) errs.push(`[同步] HTML 內嵌了 base64 天賦樹圖片，regen-trees 後不會更新；請改成 src="${path.relative('kb/06-builds', spec.svg.out).replace(/\\/g, '/')}"`);
  for (const typo of BANNED_TYPO_BASES) {
    if (html.includes(typo)) errs.push(`HTML contains non-official base name typo: "${typo}"`);
  }
  for (const out of OUTDATED_1_0_PATTERNS) {
    if (out.re.test(html)) errs.push(`HTML contains outdated pre-1.0 unique info: ${out.reason}`);
  }
  // Check all Trade2 links in HTML are valid JSON and default to Instant Buyout ("securable")
  for (const tm of html.matchAll(/https:\/\/www\.pathofexile\.com\/trade2\/search\/poe2\/[^"\s<>]+\?q=([^"\s<>]+)/g)) {
    try {
      const qObj = JSON.parse(decodeURIComponent(tm[1]));
      if (qObj?.query?.status?.option !== 'securable') {
        errs.push(`Trade2 link does not default to Instant Buyout ("securable"): ${qObj?.query?.name || 'stat search'}`);
      }
    } catch {
      errs.push(`Malformed Trade2 URL JSON in HTML!`);
    }
  }

  // 2. Passive tree checks
  const tree = loadBrowserJs(treePath, b.treeVar);
  if (!tree) {
    errs.push(`Failed to load ${b.treeVar} from ${treePath}`);
  } else {
    const startNode = tree.allocNodes.find((n) => n.k === 3);
    const officialStart = startNode && graph[startNode.id]?.n?.toUpperCase();
    if (!officialStart || !OFFICIAL_STARTS.has(officialStart)) {
      errs.push(`Invalid start node ID ${startNode?.id} (${officialStart || 'missing'}) — not an official GGG class start!`);
    }
    // Check no unallocatable PoE1-style Mastery center-emblem nodes in allocated path
    for (const n of tree.allocNodes) {
      const gn = graph[n.id];
      if (gn?.k === 5) {
        errs.push(`Allocated path routes through unallocatable Mastery center emblem: ${n.id} (${gn.n})!`);
      }
      if (gn?.l && !gn.l.every((x) => tree.allocNodes.some((m) => String(m.id) === x))) {
        errs.push(`Allocated node ${n.id} (${gn.n}) stays closed until ${gn.l.join(' and ')} is taken (Oracle's The Unseen Path or another notable)!`);
      }
    }
    // Check Act 1 offense-first & enabler synergy
    for (const n of tree.allocNodes.filter((x) => x.ord > 0)) {
      const text = `${n.n} ${(n.s || []).join(' ')}`;
      if (n.act === 1 && !OFFENSE_RE.test(text) && PURE_DEFENSE_RE.test(text)) {
        errs.push(`Act 1 notable #${n.ord} "${n.n}" is pure defense! Act 1 must prioritize offense/speed/utility.`);
      }
      if (n.act <= 2 && IMPALE_EXTRACT_RE.test(text)) {
        errs.push(`Act ${n.act} notable #${n.ord} "${n.n}" requires Impale extraction enabler (Act 3 Dart Traps)!`);
      }
    }
    // Check monotonic actMaxStep
    let prev = 0;
    for (let act = 1; act <= 5; act++) {
      const v = tree.actMaxStep?.[String(act)] ?? -1;
      if (v < prev) errs.push(`Non-monotonic actMaxStep at Act ${act}: ${v} < ${prev}`);
      prev = v;
    }
    // Check unlit bgNodes have names & Shadow inner ring has zero Monk names
    const emptyBg = (tree.bgNodes || []).filter((n) => !n.n).length;
    if (emptyBg > 0) errs.push(`${emptyBg} unallocated bgNodes are missing hover names!`);
    if (b.slug === 'infiltrator') {
      const allTreeNodes = [...(tree.allocNodes || []), ...(tree.bgNodes || [])];
      for (const bad of BANNED_MONK_NAMES_ON_SHADOW) {
        if (allTreeNodes.some((n) => n.n === bad)) {
          errs.push(`Shadow tree still displays un-overridden Monk inner-ring name: "${bad}"!`);
        }
      }
    }
    // Check every allocated edge is a legal edge of the tree
    for (const e of tree.allocEdges || []) {
      const a = Array.isArray(e) ? e[0] : e.a;
      const bId = Array.isArray(e) ? e[1] : e.b;
      if (!(graph[a]?.e || []).includes(bId) && !(graph[bId]?.e || []).includes(a)) {
        errs.push(`Illegal passive edge ${a} <-> ${bId} not found in the passive tree!`);
      }
    }
  }

  // 3. Companion skills (Support Tier vs Act, Gem Unlock Act, Core Continuity) & Vendor Regex checks
  const comp = loadBrowserJs(compPath, b.compVar);
  if (!comp) {
    errs.push(`Failed to load ${b.compVar} from ${compPath}`);
  } else {
    for (const [actStr, data] of Object.entries(comp.actSkills || {})) {
      const act = Number(actStr);
      const actBlob = `${data.spirit || ''} ${(data.items || []).map((x) => x.name).join(' ')}`;
      for (const keep of b.mustKeepInActs || []) {
        if (!actBlob.includes(keep)) {
          errs.push(`Act ${act} companion omitted core campaign-long skill "${keep}"!`);
        }
      }
      for (const item of data.items || []) {
        for (const rule of GEM_MIN_ACT) {
          if (rule.re.test(item.name) && act < rule.minAct) {
            errs.push(`Act ${act} companion schedules "${item.name}" too early (${rule.reason})!`);
          }
        }
        for (const sup of item.sups || []) {
          for (const tm of sup.matchAll(/\[T(\d)\]/g)) {
            const tier = Number(tm[1]);
            if (tier > act) {
              errs.push(`Act ${act} skill "${item.name}" uses Support "${sup}" (Tier ${tier} > Act ${act})!`);
            }
          }
        }
      }
    }
    for (const [actStr, data] of Object.entries(comp.actGear || {})) {
      const rx = data.regex || '';
      for (const noise of BANNED_REGEX_NOISE) {
        if (rx.includes(noise)) errs.push(`Act ${actStr} Vendor Regex contains noisy generic term: "${noise}"`);
      }
      for (const typo of BANNED_TYPO_BASES) {
        if (rx.includes(typo)) errs.push(`Act ${actStr} Vendor Regex contains non-official base typo: "${typo}"`);
      }
    }
  }

  const htmlText = stripHtml(html);
  const compText = fs.readFileSync(path.join(ROOT, compPath), 'utf8');

  // 4. Official bilingual names
  checkTerms('md', md, errs);
  checkTerms('html', htmlText, errs);
  checkTerms('companion', compText, errs);
  if (comp) {
    for (const [actStr, data] of Object.entries(comp.actSkills || {})) {
      for (const item of data.items || []) {
        for (const sup of item.sups || []) {
          // "火牆串 堡壘 I [T1] + 效率 I [T1]" / "獻祭：①召喚物專精 [T5] ②延長持續時間 II" → individual gem tokens
          for (let tok of sup.split(/\s*[+＋]\s*|[①②③④⑤]/)) {
            tok = tok.replace(/^[^：:]*[：:]/, '').replace(/^\S*串\s*/, '').replace(/\[T\d\]/g, '').replace(/\(.*?\)|（.*?）/g, '').trim();
            if (!tok || /不需|必帶|壓|免插孔|留給|定時|自動|Lv\s*\d|上 ?\d/.test(tok)) continue;
            const alts = tok.split('/').map((x) => x.trim()).filter(Boolean);
            const ok = alts.every((x, i) => SUPPORT_ZH.has(x) || GEM_ZH.has(x) || (i > 0 && /^(I|II|III|IV|V)$/.test(x)));
            if (!ok) errs.push(`[輔助] Act ${actStr}「${item.name}」的「${tok}」不是官方 1.0 寶石名稱（輔助寶石要含 I/II/III；來源字串：${sup}）`);
          }
        }
      }
    }
  }

  // 5. What a guide must write about a support or a skill: the `guide` part of data/rules.json
  // generated pages print the English name without brackets (「引爆 Detonate」), so names are compared without them
  const bare = (s) => s.replace(/[()（）\s]/g, '');
  const docs = [['md', md], ['html', htmlText]];
  for (const { guide: r, name, severity, reason } of RULES.filter((x) => x.kind !== 'skill')) {
    const supRe = new RegExp(`(?<![\\u4e00-\\u9fff])${name.zh}(?![\\u4e00-\\u9fff])|${name.en}(?! [IV])`);
    const push = (msg) => (severity === 'warn' ? warns : errs).push(`[機制] ${msg} — ${reason}`);
    for (const [lab, text] of docs) {
      const lines = text.split('\n').filter((l) => supRe.test(l) && /輔助|連線|串|\||sup|①|②/.test(l));
      if (r.mention && lines.length && !r.mention.some((x) => bare(text).includes(bare(x)))) push(`${lab} 使用了 ${name.zh} 但全文沒有 ${r.mention.join(' / ')}`);
      for (const l of lines) {
        if (r.context && !new RegExp(r.context).test(l)) push(`${lab} 這行用了 ${name.zh} 卻沒寫前提：「${l.trim().slice(0, 70)}…」`);
        for (const sk of r.notOn ?? []) {
          if (l.includes(sk) && new RegExp(`${sk}[^|\\n]{0,80}${name.zh}(?![\\u4e00-\\u9fff])`).test(l)) push(`${lab} 把 ${name.zh} 插在 ${sk} 上`);
        }
      }
    }
    if (comp) for (const [actStr, data] of Object.entries(comp.actSkills || {})) {
      const actSkills = (data.items || []).map((x) => x.name).join(' ');
      for (const item of data.items || []) {
        const uses = (item.sups || []).some((x) => new RegExp(`^(\\S+串\\s*)?${name.zh}(?![\\u4e00-\\u9fff])`).test(x.trim()));
        if (!uses) continue;
        if (r.sameAct && !actSkills.includes(r.sameAct)) push(`companion Act ${actStr}「${item.name}」用 ${name.zh}，但同 Act 沒有「${r.sameAct}」技能`);
        if (r.context && !new RegExp(r.context).test(`${item.tag} ${item.note}`)) push(`companion Act ${actStr}「${item.name}」用 ${name.zh}，tag/note 沒寫前提`);
        if (r.notOn?.some((sk) => item.name.includes(sk))) push(`companion Act ${actStr} 把 ${name.zh} 插在「${item.name}」上`);
      }
    }
  }
  for (const { guide: r, name, reason } of RULES.filter((x) => x.kind === 'skill')) {
    const named = (l) => l.includes(name.zh) || l.includes(name.en);
    if (!named(md)) continue;
    if (r.sameLine && !new RegExp(r.sameLine).test(md.split('\n').filter(named).join('\n'))) errs.push(`[機制] md 提到 ${name.zh} 但沒寫：${reason}`);
    if (r.forbid) for (const [lab, text] of docs) if (new RegExp(r.forbid).test(text)) errs.push(`[機制] ${lab}：${reason}`);
  }

  // 6. Passive text ⇄ build-specs ⇄ SVG ⇄ interactive data (3-way sync)
  if (tree) {
    const svg = fs.readFileSync(path.join(ROOT, spec.svg.out), 'utf8');
    const svgPts = Number((svg.match(/共 (\d+) 點/) || [])[1]);
    if (svgPts !== tree.totalPoints) errs.push(`[同步] SVG 寫共 ${svgPts} 點，但互動天賦資料是 ${tree.totalPoints} 點 → 執行 node tools/cli.mjs regen-trees ${b.slug}`);
    for (const [lab, text] of [['md', md], ['html', htmlText]]) {
      for (const m of text.matchAll(/(?:共\s*\**\s*|\*\*)(\d{2,3})\s*點(?=\**[^\n]{0,40}(?:路線|天賦|編號|核心))/g)) {
        if (Number(m[1]) !== tree.totalPoints) errs.push(`[同步] ${lab} 寫「${m[0]}」，實際路線為 ${tree.totalPoints} 點`);
      }
      for (const t of spec.targets) {
        const en = displayEn(spec, t);
        if (!text.includes(t.zhName)) errs.push(`[同步] ${lab} 天賦段落缺少路線大點「${t.zhName} (${en})」`);
        if (!text.includes(en)) errs.push(`[同步] ${lab} 缺少路線大點英文名「${en}」`);
      }
    }
    // the numbered tables of the passive section use the numbers of the tree picture
    const passiveSection = md.match(/^## 天賦[^\n]*\n[\s\S]*?(?=^## |$(?![\s\S]))/m)?.[0] ?? '';
    const numberedRows = [...passiveSection.matchAll(/^\|\s*\**(\d+)\**\s*\|(.*)$/gm)].map((m) => ({ number: Number(m[1]), text: m[2] }));
    spec.targets.forEach((t, i) => {
      if (!numberedRows.some((row) => row.number === i + 1 && row.text.includes(t.zhName))) errs.push(`[同步]「## 天賦」的表格第 ${i + 1} 列應該是「${t.zhName}」：編號和順序要跟 build-specs.mjs 的路線、天賦圖一樣`);
    });
    // notables named in md that are NOT on the route must be explicitly marked as optional / anoint
    const targetEn = new Set(spec.targets.map((t) => displayEn(spec, t).toLowerCase()).concat(spec.targets.map((t) => t.name.toLowerCase())));
    const notableNames = [...OFFICIAL_STATS.keys()].filter((k) => k.length > 4);
    for (const line of md.split('\n')) {
      for (const m of line.matchAll(/[`*]{1,2}([A-Z][A-Za-z' ]{3,30}?)[`*]{1,2}/g)) {
        const k = m[1].toLowerCase();
        if (!notableNames.includes(k) || targetEn.has(k) || GEM_EN.has(k)) continue;
        if (BIG_NODES.some((n) => n.asc && n.en.toLowerCase() === k)) continue;
        if (!/塗油|Anoint|可選|選用|不點|替代|未列入|路線外/.test(line)) errs.push(`[同步] md 提到天賦「${m[1]}」但它不在路線上；請加入 build-specs.mjs 路線，或在同一行標註「路線外／可選／塗油」`);
      }
    }
    // zhStats may only quote percentages that exist in the official notable stats
    for (const t of spec.targets) {
      const off = (OFFICIAL_STATS.get(displayEn(spec, t).toLowerCase()) || OFFICIAL_STATS.get(t.name.toLowerCase()) || []).join(' ');
      for (const pm of (t.zhStats || []).join(' ').matchAll(/(\d+)%/g)) {
        if (!new RegExp(`(?<!\\d)${pm[1]}%`).test(off)) errs.push(`[數值] build-specs「${t.zhName}」寫 ${pm[1]}%，官方天賦文字沒有這個數字（官方：${off.slice(0, 90)}）`);
      }
      const offZh = EN2ZH.get(displayEn(spec, t).toLowerCase());
      if (offZh && offZh.size && !offZh.has(t.zhName)) errs.push(`[名稱] build-specs「${t.zhName}」不是官方繁中名稱，官方為「${[...offZh].join(' / ')}」`);
    }
  }

  // 7. Dual-region research record
  const research = path.join(ROOT, `kb/06-builds/research/${b.slug}-sources.md`);
  if (!fs.existsSync(research)) {
    (LEGACY_NO_RESEARCH.has(b.slug) ? warns : errs).push(`[研究] 缺少 kb/06-builds/research/${b.slug}-sources.md（國內外來源＋差異表）`);
  } else {
    const r = fs.readFileSync(research, 'utf8');
    const urls = new Set(r.match(/https?:\/\/[^\s)>\]]+/g) || []);
    if (urls.size < 4) errs.push(`[研究] 研究檔只有 ${urls.size} 個來源網址（至少 4 個）`);
    if (!/devilcatpoe|gamerch|gamer\.com\.tw|巴哈/.test(r)) errs.push('[研究] 研究檔缺少繁中來源（惡魔貓／巴哈／Gamerch）');
    if (!/##\s*差異/.test(r)) errs.push('[研究] 研究檔缺少「## 差異」段落（我們的選擇 vs 線上主流＋理由）');
  }

  // 8. Hype words (warning)
  const hype = [...new Set((md.match(HYPE_RE) || []))];
  if (hype.length) warns.push(`[用語] md 含誇大用語：${hype.join('、')}（沒有數字依據請改寫）`);

  console.log(`[${b.slug}] ${errs.length === 0 ? 'PASS (0 errors)' : errs.length + ' ERRORS:'}${warns.length ? ` · ${warns.length} warnings` : ''}`);
  for (const e of errs) console.log(`  ✗ ${e}`);
  for (const w of warns) console.log(`  ⚠ ${w}`);
  totalErrs += errs.length;
  totalWarns += warns.length;
}

const BUILDS_FOLDER_PAGES_THAT_ARE_NOT_GUIDES = new Set(['README.md', 'meta-conquerors-of-wraeclast.md', 'pob-codes-1.0.md']);
const validatedGuides = BUILDS.map((b) => `${path.basename(b.html, '.html')}.md`);
const classPageGuides = Object.values(CLASS_PAGE_GUIDES).flat().map(([file]) => file);
const navPages = NAV.flatMap((group) => group.pages.map(([page]) => page));
const indexPages = ['kb/06-builds/README.md', 'kb/home.md'].map((page) => [page, fs.readFileSync(path.join(ROOT, page), 'utf8')]);
const registryErrs = [];
for (const file of fs.readdirSync(path.join(ROOT, 'kb/06-builds')).filter((f) => f.endsWith('.md') && !BUILDS_FOLDER_PAGES_THAT_ARE_NOT_GUIDES.has(f))) {
  const missingFrom = [
    !validatedGuides.includes(file) && 'tests/validate-guides.mjs BUILDS',
    !classPageGuides.includes(file) && 'tools/lib/gen-classes.mjs GUIDES',
    !navPages.includes(`kb/06-builds/${file}`) && 'tools/lib/site.mjs NAV',
  ].filter(Boolean);
  for (const [page, text] of indexPages) if (!text.includes(file)) registryErrs.push(`[註冊] ${page} 沒有連到 kb/06-builds/${file}，請加一列`);
  const firstLine = fs.readFileSync(path.join(ROOT, 'kb/06-builds', file), 'utf8').split(/\r?\n/)[0];
  if (!/^<!-- meta: updated=[^;]+; version=[^;]+; time=[^;]+; for=.+ -->$/.test(firstLine)) registryErrs.push(`[註冊] kb/06-builds/${file} 第一行要是 <!-- meta: updated=…; version=…; time=…; for=… -->`);
  if (missingFrom.length) registryErrs.push(`[註冊] kb/06-builds/${file} 沒有登記在 ${missingFrom.join('、')}（不是流派攻略的頁面請加進 BUILDS_FOLDER_PAGES_THAT_ARE_NOT_GUIDES）`);
}
console.log(`[registry] ${registryErrs.length === 0 ? 'PASS (0 errors)' : `${registryErrs.length} ERRORS:`}`);
for (const e of registryErrs) console.log(`  ✗ ${e}`);
totalErrs += registryErrs.length;

process.exit(totalErrs ? 1 : 0);
