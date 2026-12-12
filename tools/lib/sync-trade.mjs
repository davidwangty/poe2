// Sync official GGG Trade2 static data in English (international) and 繁體中文 (pathofexile.tw),
// then merge into bilingual dictionaries keyed by trade IDs.
import path from 'node:path';
import { DATA, http, writeJson, loadConfig } from './core.mjs';

const ENDPOINTS = ['leagues', 'items', 'stats', 'static', 'filters'];

export async function syncTrade() {
  const cfg = loadConfig();
  const raw = { en: {}, zh: {} };
  for (const ep of ENDPOINTS) {
    for (const [lang, site] of [['en', cfg.tradeSite], ['zh', cfg.tradeSiteTw]]) {
      const url = `${site}/api/trade2/data/${ep}`;
      process.stdout.write(`  GET ${url} ... `);
      try {
        raw[lang][ep] = await http(url);
        console.log('ok');
        writeJson(path.join(DATA, 'trade', lang, `${ep}.json`), raw[lang][ep], false);
      } catch (e) {
        console.log('FAILED: ' + e.message);
      }
    }
  }

  // ---- stats: same IDs in both languages -> perfect bilingual mapping
  const stats = [];
  const zhStat = new Map();
  for (const g of raw.zh.stats?.result ?? []) for (const e of g.entries) zhStat.set(e.id, e.text);
  for (const g of raw.en.stats?.result ?? []) {
    for (const e of g.entries) {
      stats.push({ id: e.id, type: g.id, en: e.text, zh: zhStat.get(e.id) ?? null, ...(e.option ? { options: e.option.options?.length } : {}) });
    }
  }
  writeJson(path.join(DATA, 'dict', 'trade-stats.json'), stats);

  // ---- static (currency, runes, essences, fragments, omens...): same IDs
  const statics = [];
  const zhStatic = new Map();
  for (const g of raw.zh.static?.result ?? []) for (const e of g.entries) zhStatic.set(g.id + '|' + e.id, e.text);
  for (const g of raw.en.static?.result ?? []) {
    for (const e of g.entries) {
      statics.push({ id: e.id, group: g.id, en: e.text, zh: zhStatic.get(g.id + '|' + e.id) ?? null, image: e.image ? 'https://web.poecdn.com' + e.image : undefined });
    }
  }
  writeJson(path.join(DATA, 'dict', 'trade-static.json'), statics);

  // ---- leagues
  const leagues = (raw.en.leagues?.result ?? []).map((l, i) => ({ id: l.id, zh: raw.zh.leagues?.result?.[i]?.id ?? null, realm: l.realm }));
  writeJson(path.join(DATA, 'dict', 'leagues.json'), leagues);

  console.log(`  -> ${stats.length} stats, ${statics.length} static items, ${leagues.length} leagues`);
  return { stats: stats.length, statics: statics.length };
}
