#!/usr/bin/env node
// PoE2 KB toolkit CLI — 流亡黯道2 知識庫工具
import path from 'node:path';
import { parseArgs, loadConfig, writeText, KB, mdTable } from './lib/core.mjs';

const HELP = `
PoE2 KB Toolkit  (league: ${loadConfig().league})

用法 Usage:  npm run cli -- <command> [args]
   or:       node tools/cli.mjs <command> [args]

資料同步 Sync (需要網路):
  sync-all                 Sync everything below + economy + meta
  sync-trade               GGG Trade2 data EN + 繁中 (stats/items/static/leagues)
  sync-db                  繁中<->EN item/gem dictionary (Exiled-Exchange-2) + PoE2DB gem/ascendancy index
  sync-terms [Page ...]    Official 繁中<->EN names of quests, maps, bosses and mechanics (PoE2DB link pairs) -> data/dict/terms.json
  sync-tree                Official passive tree export (classes, keystones, notables) and the Chinese text of every node
  economy [--league L]     poe.ninja currency-exchange prices -> data/economy + kb/07-economy
  meta [--league L]        poe.ninja class/ascendancy popularity -> kb/06-builds
  sync-keywords            Official explanations of every game term (PoE2DB Keywords) -> data/dict/keywords.json
  sync-cards [gems|uniques|currency]
                           Official 繁中 cards of all gems (~25 min the first time), unique items and currencies (PoE2DB) -> data/dict
  sync-alloys              Verisium alloy modifiers per item slot (PoE2DB) -> data/dict/alloys.json
  sync-atlas               Atlas trees with area level and unlock condition per node (PoE2DB, ~8 min) -> data/tree/atlas-*.json

網頁 Web pages (離線):
  build-site               Build every .html page from its .md source (also runs refresh-prices, gen-crafting, gen-keywords and render-atlas)
  render-atlas             Atlas pictures and lists from tools/lib/atlas-specs.mjs -> kb/05-endgame
  refresh-prices           Rewrite <!--p:名稱-->…<!--/p--> price marks in kb/**/*.md from the latest snapshot
  gen-keywords             Regenerate the mechanics dictionary and the term cards (assets/terms.js)
  gen-gems                 Regenerate the skill gem and support gem pages from data/dict/gems.json
  gen-rules                Regenerate the page of all rules and the tables of the page about supports from data/rules.json
  gen-affinities           Regenerate the affinity page (Pale Sovereign's Demand) from data/dict/affinities.json
  gen-crafting             Regenerate the rune / soul core and alloy / emotion / essence tables

查詢 Query (離線, uses synced data):
  search <text>            Search 繁中/English across items, gems, currency, stats
  price <text>             Price lookup from latest economy snapshot
  stat <text>              Find Trade2 stat IDs by 繁中 or English text
  passive <text>           Search keystones / notables / ascendancy nodes

工具 Tools:
  trade [name] [--stat "最大生命>=80"]... [--max-price N] [--live]
                           Build an international Trade2 search from 繁中 input; --live fetches cheapest listings
  pob-import <pobb.in url | code> [--name slug]
                           Decode a PoB2 build, translate to 繁中, save to kb/06-builds/imported
  web-fetch <slug> [slug...] Save PoE2DB pages (繁中+EN text) to kb/90-reference/poe2db/<slug>.md
  gen-classes              Regenerate kb/02-classes from the synced passive tree
  regen-trees [slug]   Regenerate interactive tree data + SVG for build(s) from tools/lib/build-specs.mjs
  render-tree --class <C> --targets "Notable1,Notable2" --out <file.svg> [--title "..."]
                           Render a real 1.0 passive tree route SVG image from official coordinates
  build-filter             Download latest NeverSink PoE2 1.0 base filters & inject Pathfinder overlays
`;

/** Prices and generated tables first, then all pages. Returns false when a link, image or anchor is broken. */
async function buildPages() {
  const { ROOT } = await import('./lib/core.mjs');
  (await import('./lib/gen-crafting.mjs')).genCrafting(ROOT);
  (await import('./lib/gen-keywords.mjs')).genKeywords(ROOT);
  (await import('./lib/gen-gems.mjs')).genGems(ROOT);
  (await import('./lib/gen-affinities.mjs')).genAffinities(ROOT);
  (await import('./lib/gen-rules.mjs')).genRules(ROOT);
  (await import('./lib/render-atlas-tree.mjs')).renderAtlas();
  (await import('./lib/economy.mjs')).writePricePage();
  const p = (await import('./lib/live-prices.mjs')).refreshPrices(ROOT);
  const r = (await import('./lib/site.mjs')).buildSite(ROOT);
  console.log(`Built ${r.pages.length} pages; ${p.tokens} prices from the ${p.date} snapshot.`);
  for (const x of p.unknown) console.log('  ! 沒有價格: ' + x);
  for (const x of r.missing) console.log('  ! 選單裡有、但檔案不存在: ' + x);
  for (const x of r.problems) console.log('  ! ' + x);
  return !r.problems.length;
}

/** The official texts that open on names in the pages. */
async function syncCards(only = []) {
  const want = (k) => !only.length || only.includes(k);
  if (want('currency')) console.log(`  ${(await (await import('./lib/sync-currency.mjs')).syncCurrency()).items} currencies, omens, runes and tablets`);
  if (want('uniques')) console.log(`  ${(await (await import('./lib/sync-uniques.mjs')).syncUniques()).uniques} unique items`);
  if (want('gems')) { const r = await (await import('./lib/sync-gems.mjs')).syncGems(); console.log(`  ${r.gems} gems${r.bad.length ? `; no card: ${r.bad.join(', ')}` : ''}`); }
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  const [cmd, ...rest] = args._;
  const q = rest.join(' ');
  const league = args.league || loadConfig().league;

  switch (cmd) {
    case 'sync-all': {
      const { syncTrade } = await import('./lib/sync-trade.mjs');
      const { syncItems, syncPoe2db } = await import('./lib/sync-db.mjs');
      const { syncTree } = await import('./lib/sync-tree.mjs');
      console.log('== Trade2 data'); await syncTrade();
      console.log('== Item dictionary'); await syncItems();
      console.log('== PoE2DB index'); await syncPoe2db();
      console.log('== Game terms'); await (await import('./lib/sync-keywords.mjs')).syncKeywords();
      console.log('== Gem, unique and currency cards'); await syncCards();
      console.log('== Passive tree'); await syncTree();
      const { syncEconomy, syncMeta } = await import('./lib/economy.mjs');
      console.log('== Economy'); await syncEconomy(league);
      console.log('== Build meta'); await syncMeta(league).catch((e) => console.log('  meta failed: ' + e.message));
      const { writeGlossaries } = await import('./lib/glossary.mjs');
      console.log('== Glossaries'); writeGlossaries();
      console.log('== Class pages'); (await import('./lib/gen-classes.mjs')).genClasses();
      console.log('== Web pages'); await buildPages();
      console.log('Done.');
      break;
    }
    case 'sync-trade': await (await import('./lib/sync-trade.mjs')).syncTrade(); break;
    case 'sync-db': { const m = await import('./lib/sync-db.mjs'); await m.syncItems(); await m.syncPoe2db(); (await import('./lib/glossary.mjs')).writeGlossaries(); break; }
    case 'sync-tree': await (await import('./lib/sync-tree.mjs')).syncTree(); break;
    case 'glossary': (await import('./lib/glossary.mjs')).writeGlossaries(); break;
    case 'economy': {
      const { syncEconomy, unitRates } = await import('./lib/economy.mjs');
      const u = unitRates(await syncEconomy(league));
      console.log(`Saved. 1 div = ${u.div ? (u.ex / u.div).toFixed(1) : '?'} ex. See kb/07-economy/`);
      await buildPages();
      break;
    }
    case 'meta': { const lg = await (await import('./lib/economy.mjs')).syncMeta(league); console.log(`Saved meta for ${lg.leagueName} (${lg.total} chars).`); break; }
    case 'search': {
      const { searchAll } = await import('./lib/dict.mjs');
      const r = searchAll(q, Number(args.limit) || 30);
      console.log(r.length ? mdTable(['類型', '繁中', 'English', '附註'], r.map((x) => [x.kind, x.zh, x.en, x.extra])) : '沒有結果 No results');
      break;
    }
    case 'price': {
      const { priceLookup } = await import('./lib/economy.mjs');
      const { fetchedAt, divInEx, hits } = priceLookup(q, league);
      console.log(`(snapshot ${fetchedAt}; 1 div = ${divInEx?.toFixed(1) ?? '?'} ex; run "npm run economy" to refresh)`);
      console.log(hits.length ? mdTable(['類別', '繁中', 'English', 'ex', 'div', '7d %'], hits.map((h) => [h.type, h.zh, h.en, h.ex?.toFixed(2), h.div?.toFixed(4), h.change7d?.toFixed(1)])) : '沒有結果 No results (only exchange-tradable items are priced)');
      break;
    }
    case 'stat': {
      const { findStat } = await import('./lib/dict.mjs');
      const r = findStat(q, { type: args.type });
      console.log(mdTable(['type', '繁中', 'English', 'trade id'], r.map((s) => [s.type, s.zh, s.en, s.id])));
      break;
    }
    case 'passive': {
      const { passives } = await import('./lib/passives.mjs');
      const P = passives(), n = q.toLowerCase(), kind = (x) => (x.asc ? 'ascendancy' : x.kind), out = [];
      for (const k of ['keystone', 'ascendancy', 'notable']) for (const x of Object.values(P)) if ((x.kind === 'notable' || x.kind === 'keystone') && kind(x) === k && [x.en, x.zh, ...x.linesEn, ...x.lines].join(' ').toLowerCase().includes(n)) out.push([k, x.asc ?? '', `${x.zh} (${x.en})`, (x.needs ? `[closed until ${x.needs.map((i) => P[i]?.en ?? i).join(' + ')}] ` : '') + x.linesEn.join(' / ')]);
      console.log(mdTable(['kind', 'ascendancy', 'name', 'stats'], out.slice(0, 40)));
      break;
    }
    case 'trade': {
      const { buildQuery, tradeUrl, newTradeUrl, liveSearch } = await import('./lib/trade.mjs');
      const stats = [].concat(args.stat ?? []);
      const allStats = process.argv.slice(2).reduce((a, v, i, arr) => (v === '--stat' && arr[i + 1] ? [...a, arr[i + 1]] : v.startsWith('--stat=') ? [...a, v.slice(7)] : a), []);
      const { body, notes } = buildQuery(q, allStats.length ? allStats : stats, { maxPrice: args['max-price'], minPrice: args['min-price'], currency: args.currency, status: args.status });
      notes.forEach((n) => console.log(n));
      console.log('\n交易網址 Trade URL (International):\n' + tradeUrl(body, league) + '\n新官網 New site:\n' + newTradeUrl(body, league));
      if (args.live) {
        const r = await liveSearch(body, league, Number(args.limit) || 10);
        console.log(`\n共 ${r.total} 筆 listings. ${r.url}`);
        for (const l of r.listings) console.log(`- ${l.price.padEnd(14)} ${l.name} (ilvl ${l.ilvl ?? '-'}) — ${l.seller}\n    ${l.mods.join(' | ')}`);
      }
      break;
    }
    case 'pob-import': {
      const { importBuild } = await import('./lib/pob.mjs');
      const r = await importBuild(rest[0], args.name);
      console.log(r.md);
      console.log(`\nSaved -> kb/06-builds/imported/${r.slug}.md`);
      break;
    }
    case 'gen-classes': { const r = (await import('./lib/gen-classes.mjs')).genClasses(); console.log('Generated: ' + r.join(', ')); break; }
    case 'render-tree': {
      const { renderTreeSvg } = await import('./lib/render-tree.mjs');
      const targets = String(args.targets || '').split(',').map((s) => s.trim()).filter(Boolean).map((s) => {
        const parts = s.split('|').map((x) => x.trim());
        return { name: parts[0], label: parts[1] || parts[0], stage: parts[2] ? Number(parts[2]) : undefined };
      });
      const r = renderTreeSvg({ className: args.class || 'Ranger', targets, outFile: args.out || 'kb/06-builds/assets/tree.svg', title: args.title });
      console.log(`Rendered ${r.outFile} (${r.points} pts, ${r.edges} edges, ${r.targets} targets)`);
      break;
    }
    case 'regen-trees': {
      const { regenTrees } = await import('./lib/regen-trees.mjs');
      for (const line of regenTrees(rest[0])) console.log('Rendered ' + line);
      break;
    }
    case 'build-filter': {
      const { buildFilters } = await import('./lib/build-filter.mjs');
      const res = await buildFilters();
      for (const b of res) console.log(`  Built ${b.out} (base: ${b.base} ${b.version}, ${b.lines} lines)`);
      break;
    }
    case 'sync-atlas': { const r = await (await import('./lib/sync-atlas.mjs')).syncAtlas(); console.log(`Saved ${r.nodes} Atlas nodes to data/tree/atlas-nodes.json${r.missing.length ? '\n  ! no page: ' + r.missing.join('、') : ''}`); break; }
    case 'sync-cards': await syncCards(rest); await buildPages(); break;
    case 'sync-keywords': { const r = await (await import('./lib/sync-keywords.mjs')).syncKeywords(); console.log(`Saved ${r.keywords} official explanations to data/dict/keywords.json (${r.skipped} unfinished ones left out)`); await buildPages(); break; }
    case 'gen-rules': { const { ROOT } = await import('./lib/core.mjs'); console.log(`changed: ${(await import('./lib/gen-rules.mjs')).genRules(ROOT).join(', ') || 'nothing'}`); break; }
    case 'gen-gems': { const { ROOT } = await import('./lib/core.mjs'); const r = (await import('./lib/gen-gems.mjs')).genGems(ROOT); console.log(`${r.gems} gems, ${r.changed} pages changed${r.missing.length ? `; in a cutting tab but without a card: ${r.missing.join(', ')}` : ''}`); break; }
    case 'gen-affinities': { const { ROOT } = await import('./lib/core.mjs'); const r = (await import('./lib/gen-affinities.mjs')).genAffinities(ROOT); console.log(`${r.affinities} affinities, ${r.changed} pages changed`); break; }
    case 'gen-keywords': { const { ROOT } = await import('./lib/core.mjs'); const r = (await import('./lib/gen-keywords.mjs')).genKeywords(ROOT); console.log(`${r.terms} terms, ${r.changed} files changed`); break; }
    case 'sync-alloys': { const r = await (await import('./lib/sync-alloys.mjs')).syncAlloys(league); console.log(`Saved ${r.length} alloys to data/dict/alloys.json`); break; }
    case 'render-atlas': { const r = (await import('./lib/render-atlas-tree.mjs')).renderAtlas(); console.log(r.trees.map((t) => `${t.slug}: ${t.targets} targets, ${t.points} points`).join('\n') + `\n${r.blocks} lists filled${r.stale.length ? ', updated: ' + r.stale.join(', ') : ', nothing changed'}`); break; }
    case 'refresh-prices': { const r = (await import('./lib/live-prices.mjs')).refreshPrices(); console.log(`${r.tokens} prices checked (snapshot ${r.date}), ${r.files} files updated${r.unknown.length ? '\n  ! unknown: ' + r.unknown.join('、') : ''}`); break; }
    case 'gen-crafting': { const r = (await import('./lib/gen-crafting.mjs')).genCrafting(); console.log(`Wrote ${r.augments} augment, ${r.emotions} emotion, ${r.essences} essence rows${r.unknown.length ? '\n  ! no price: ' + r.unknown.join('、') : ''}`); break; }
    case 'build-site': if (!(await buildPages())) process.exitCode = 1; break;
    case 'sync-terms': { const n = await (await import('./lib/sync-terms.mjs')).syncTerms(rest.length ? rest : undefined); console.log(`Saved ${n} official name pairs to data/dict/terms.json`); break; }
    case 'web-fetch': {
      const { fetchPoe2dbPage } = await import('./lib/sync-db.mjs');
      for (const slug of rest) {
      try {
      const p = await fetchPoe2dbPage(slug);
      const md = `# ${p.tw.title} / ${p.us.title}\n\n> 來源 https://poe2db.tw/tw/${slug} · 擷取 ${new Date().toISOString()}\n\n${p.tw.desc ? '**說明:** ' + p.tw.desc + '\n\n' : ''}${p.us.desc ? '**Description:** ' + p.us.desc + '\n\n' : ''}## 繁中內容\n\n\`\`\`text\n${p.tw.text}\n\`\`\`\n\n## English\n\n\`\`\`text\n${p.us.text}\n\`\`\`\n`;
      writeText(path.join(KB, '90-reference', 'poe2db', `${slug}.md`), md);
      console.log(`Saved kb/90-reference/poe2db/${slug}.md  (${p.tw.title} / ${p.us.title})`);
      } catch (e) { console.log(`FAILED ${slug}: ${e.message}`); }
      }
      break;
    }
    default:
      console.log(HELP);
  }
}

main().catch((e) => { console.error('錯誤 Error:', e.message); process.exit(1); });
