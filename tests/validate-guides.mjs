// Automated PoE2 1.0 Build Guide, Passive Tree, Support Tier & Vendor Regex Validator
// Run: node tests/validate-guides.mjs
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const ROOT = process.cwd();
const graph = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/tree/graph.json'), 'utf8'));
const OFFICIAL_STARTS = new Set(['WITCH', 'RANGER', 'TEMPLAR', 'SIX', 'MARAUDER', 'DUELIST']);
const BANNED_REGEX_NOISE = ['能量護盾', '元素抗性', '品質', '插槽'];
const BANNED_TYPO_BASES = ['震響權杖', '太陽項鍊', '無鑲嵌戒', '藍寶石戒指'];

const OFFENSE_RE = /傷害|攻速|施法速度|技能速度|移動速度|冷卻|範圍|中毒|穿刺|陷阱|精魂|召喚物增加|威嚇|癱瘓|暴擊|額外/;
const PURE_DEFENSE_RE = /最大能量護盾|護盾|護甲|閃避|格擋|抗性|門檻/;
const IMPALE_EXTRACT_RE = /抽取.*穿刺|持久劇痛|拷問快感/;

const BUILDS = [
  { slug: 'infernalist', html: 'kb/06-builds/infernalist-minion-army-1.0.html', treeVar: 'INFERNALIST_TREE_DATA', compVar: 'COMPANION_INFERNALIST' },
  { slug: 'infiltrator', html: 'kb/06-builds/infiltrator-trap-1.0.html', treeVar: 'INFILTRATOR_TREE_DATA', compVar: 'COMPANION_INFILTRATOR' },
  { slug: 'pathfinder', html: 'kb/06-builds/poisonburst-arrow-pathfinder-1.0.html', treeVar: 'PATHFINDER_TREE_DATA', compVar: 'COMPANION_PATHFINDER' },
  { slug: 'shaman', html: 'kb/06-builds/shaman-spirit-minion-army-1.0.html', treeVar: 'SHAMAN_TREE_DATA', compVar: 'COMPANION_SHAMAN' },
];

let totalErrs = 0;

function loadBrowserJs(relPath, varName) {
  const code = fs.readFileSync(path.join(ROOT, relPath), 'utf8');
  const ctx = { window: {} };
  vm.runInNewContext(code, ctx);
  return ctx.window[varName];
}

for (const b of BUILDS) {
  const errs = [];
  const treePath = `kb/06-builds/assets/${b.slug}-tree-data.js`;
  const compPath = `kb/06-builds/assets/companion-data-${b.slug}.js`;

  // 1. HTML asset integrity check
  const html = fs.readFileSync(path.join(ROOT, b.html), 'utf8');
  for (const m of html.matchAll(/(?:src|href)="(assets\/[^"]+)"/g)) {
    const assetFull = path.join(ROOT, 'kb/06-builds', m[1]);
    if (!fs.existsSync(assetFull)) errs.push(`Missing HTML asset: ${m[1]}`);
  }
  for (const typo of BANNED_TYPO_BASES) {
    if (html.includes(typo)) errs.push(`HTML contains non-official base name typo: "${typo}"`);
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
      if (gn && gn.k === 0 && /Mastery$/i.test(gn.n || '')) {
        errs.push(`Allocated path routes through unallocatable Mastery center emblem: ${n.id} (${gn.n})!`);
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
    // Check unlit bgNodes have names
    const emptyBg = (tree.bgNodes || []).filter((n) => !n.n).length;
    if (emptyBg > 0) errs.push(`${emptyBg} unallocated bgNodes are missing hover names!`);
  }

  // 3. Companion skills (Support Tier vs Act) & Vendor Regex checks
  const comp = loadBrowserJs(compPath, b.compVar);
  if (!comp) {
    errs.push(`Failed to load ${b.compVar} from ${compPath}`);
  } else {
    for (const [actStr, data] of Object.entries(comp.actSkills || {})) {
      const act = Number(actStr);
      for (const item of data.items || []) {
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

  console.log(`[${b.slug}] ${errs.length === 0 ? 'PASS (0 errors)' : errs.length + ' ERRORS:'}`);
  for (const e of errs) console.log(`  ✗ ${e}`);
  totalErrs += errs.length;
}

process.exit(totalErrs ? 1 : 0);
