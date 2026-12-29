// Live economy from poe.ninja (PoE2 Currency Exchange data) + build meta stats.
import path from 'node:path';
import { DATA, KB, http, writeJson, writeText, readJson, loadConfig, slugLeague, mdTable, today } from './core.mjs';
import { toZh } from './dict.mjs';
import { fmt as fmtPrice, uniqueNames } from './live-prices.mjs';
import { ASC, GUIDES } from './gen-classes.mjs';

const NINJA = 'https://poe.ninja/poe2/api';
// type on poe.ninja -> Chinese group name on the price page
export const TYPE_ZH = {
  Currency: '通貨', Omens: '預兆', Fragments: '碎片與鑰匙', LineageSupportGems: '族裔輔助', UncutGems: '未切割寶石', Runes: '符文', SoulCores: '靈魂核心', Idols: '魔偶', Essences: '精髓', Verisium: '維里西姆', Forgemarks: '熔爐標記',
  Delirium: '譫妄', Breach: '裂痕', Ritual: '祭祀', Expedition: '探險', Abyss: '深淵', Vaal: '瓦爾',
  UniqueWeapons: '傳奇武器', UniqueArmours: '傳奇防具', UniqueAccessories: '傳奇飾品', UniqueJewels: '傳奇珠寶', UniqueFlasks: '傳奇藥劑與護符', UniqueCharms: '傳奇藥劑與護符', UniqueTablets: '碑牌', PrecursorTablets: '碑牌', UniqueSanctumRelics: '傳奇聖物',
};
// listed by players in stash tabs (not on the currency exchange): the price is what similar offers ask for
export const STASH_TYPES = ['UniqueWeapons', 'UniqueArmours', 'UniqueAccessories', 'UniqueJewels', 'UniqueFlasks', 'UniqueCharms', 'UniqueTablets', 'PrecursorTablets', 'UniqueSanctumRelics'];
export const ECON_TYPES = ['Currency', 'Fragments', 'Runes', 'Essences', 'Omens', 'UncutGems', 'LineageSupportGems', 'SoulCores', 'Idols', 'Expedition', 'Ritual', 'Breach', 'Delirium', 'Abyss', 'Verisium', 'Forgemarks', 'Vaal'];

const fmt = (v) => (v == null ? '' : v >= 100 ? v.toFixed(0) : v >= 1 ? v.toFixed(2) : v.toPrecision(3));

// poe.ninja quotes every price in `core.primary` and that currency changes during a league (exalted at launch, divine later).
// `core.rates[x]` = how many x one unit of the primary currency buys, so price-in-x = value * unitRates(s)[x].
export function unitRates(s) {
  const of = (id) => (s.primary === id ? 1 : s.rates?.[id] ?? null);
  const [ex, div, chaos] = ['exalted', 'divine', 'chaos'].map(of);
  if (ex == null) throw new Error(`economy snapshot has no exalted rate (primary=${s.primary}, rates=${JSON.stringify(s.rates)}); prices would be mislabelled`);
  return { ex, div, chaos };
}

/** Prices of every type from poe.ninja; nothing is written. A type that fails is missing from `types` and listed in `failed`. */
export async function fetchEconomy(league = loadConfig().league) {
  const failed = [];
  const all = {};
  let core;
  for (const type of ECON_TYPES) {
    process.stdout.write(`  poe.ninja ${type} ... `);
    try {
      const d = await http(`${NINJA}/economy/exchange/current/overview?league=${encodeURIComponent(league)}&type=${type}`);
      core = core ?? d.core;
      const meta = new Map((d.items ?? []).map((i) => [i.id, i]));
      const rows = (d.lines ?? []).map((l) => {
        const m = meta.get(l.id) ?? {};
        return { id: l.id, en: m.name, zh: toZh(m.name), value: l.primaryValue, volume: l.volumePrimaryValue, change7d: l.sparkline?.totalChange ?? null, image: m.image };
      }).sort((a, b) => (b.value ?? 0) - (a.value ?? 0));
      all[type] = rows;
      console.log(rows.length);
    } catch (e) {
      failed.push(type); console.log('FAILED ' + e.message);
    }
  }
  for (const type of STASH_TYPES) {
    process.stdout.write(`  poe.ninja ${type} ... `);
    try {
      const d = await http(`${NINJA}/economy/stash/current/item/overview?league=${encodeURIComponent(league)}&type=${type}`);
      all[type] = (d.lines ?? []).map((l) => ({ id: l.detailsId, en: l.name, zh: toZh(l.name), base: l.baseType, baseZh: toZh(l.baseType), value: l.primaryValue, listings: l.listingCount, change7d: l.sparkLine?.totalChange ?? null, ...(l.variant ? { variant: l.variant } : {}), ...(l.corrupted ? { corrupted: true } : {}) })).sort((a, b) => (b.value ?? 0) - (a.value ?? 0));
      console.log(all[type].length);
    } catch (e) {
      failed.push(type); console.log('FAILED ' + e.message);
    }
  }
  const snapshot = { league, fetchedAt: new Date().toISOString(), primary: core?.primary, rates: core?.rates, types: uniqueNames(all) };
  return { snapshot, failed };
}

export async function syncEconomy(league = loadConfig().league) {
  const slug = slugLeague(league);
  const { snapshot } = await fetchEconomy(league);
  writeJson(path.join(DATA, 'economy', slug, 'latest.json'), snapshot);
  writeJson(path.join(DATA, 'economy', slug, 'history', `${today()}.json`), snapshot, false);
  writeEconomyMd(snapshot);
  return snapshot;
}

const VARIANT = { Normal: '普通', Magic: '魔法', Rare: '稀有' };
/** The part of the name that tells two offers of one item apart: 普通 / 魔法 / 稀有 tablets, 符鍛 bases, the jewel type. */
export const variantOf = (r) => (r.variant ? VARIANT[r.variant] ?? r.variant : /^Rune(forged|mastered) /.test(r.base ?? '') ? r.baseZh ?? r.base : '');

/** kb/07-economy/prices-<league>.md from the saved snapshot. */
export function writePricePage(league = loadConfig().league) { const s = readJson(path.join(DATA, 'economy', slugLeague(league), 'latest.json')); uniqueNames(s.types); writeEconomyMd(s); }

function writeEconomyMd(s) {
  const u = unitRates(s); const money = (r) => fmtPrice(r.value * u.ex, u.ex / u.div); const pct = (v) => (v == null ? '' : `${v > 0 ? '+' : ''}${v.toFixed(0)}%`);
  const many = new Map(); for (const t of STASH_TYPES) for (const r of s.types[t] ?? []) many.set(r.en, (many.get(r.en) ?? 0) + 1);
  const name = (r) => { const v = variantOf(r) || (many.get(r.en) > 1 ? r.baseZh ?? r.base : ''); return `${r.zh ? `${r.zh} (${r.en})` : r.en}${v ? `<br><small>${v}</small>` : ''}`; };
  const rows = Object.entries(s.types).flatMap(([t, l]) => l.filter((r) => r.value != null).map((r) => ({ ...r, stash: STASH_TYPES.includes(t), cat: TYPE_ZH[t] ?? t, ex: r.value * u.ex })));
  const shown = rows.filter((r) => !r.stash || r.ex >= 1); const cats = [...new Set(Object.values(TYPE_ZH))].filter((c) => shown.some((r) => r.cat === c));
  // busy items only: a handful of offers can move a price by hundreds of percent
  const busy = rows.filter((r) => r.change7d != null && r.ex >= 10 && (r.stash ? r.listings >= 300 && r.listings < 10000 : r.volume * u.div >= 300));
  const move = (l) => l.map((r) => `| ${name(r)} | ${money(r)} | ${pct(r.change7d)} |`).join('\n');
  const at = new Date(s.fetchedAt).toLocaleString('sv-SE', { timeZone: 'Asia/Taipei', dateStyle: 'short', timeStyle: 'short' });
  const md = `<!-- 由 node tools/cli.mjs economy 產生，請勿手改 -->
<!-- meta: updated=${at.slice(0, 10)}; time=查詢用; for=想知道一件東西大概值多少的人 -->
<!-- terms: off -->

# 通貨與傳奇價格

poe.ninja 在 **${at}** 的行情。價格每小時都在變，賣之前再用市集確認一次。

<!-- cards -->
- **1 神聖石**<br>${Math.round(u.ex / u.div)} 崇高石
- **1 混沌石**<br>${fmt(u.ex / u.chaos)} 崇高石
- **看不到的東西**<br>稀有裝備沒有行情，用市集找同樣的詞綴來比

> [!NOTE] 傳奇和碑牌的數字怎麼看
> 這是「掛出來的價格」，不是成交價。好的數值會貴很多，所以只能當參考。在賣的不到 20 件時，價格很不準。

## 這 7 天的漲跌

只列有很多人買賣、而且值 10 崇高以上的東西。

<!-- cols -->
<!-- col -->
### 漲最多

<!-- compact -->
| 名稱 | 現在 | 7 天 |
| --- | ---: | ---: |
${move([...busy].sort((x, y) => y.change7d - x.change7d).slice(0, 10))}

<!-- col -->
### 跌最多

<!-- compact -->
| 名稱 | 現在 | 7 天 |
| --- | ---: | ---: |
${move([...busy].sort((x, y) => x.change7d - y.change7d).slice(0, 10))}
<!-- /cols -->

## 全部價格

打字找名稱，或點一個分類。價格下面的小字，是有幾件在賣，或交易所一天的成交量。1 崇高以下的傳奇沒有列出。

<!-- filter: ${cats.join('|')} -->
| 名稱 | 價格 | 7 天 | 分類 |
| --- | ---: | ---: | --- |
${shown.sort((x, y) => cats.indexOf(x.cat) - cats.indexOf(y.cat) || y.ex - x.ex).map((r) => `| ${name(r)} | ${money(r)}<br><small>${r.stash ? `${r.listings >= 10000 ? '一萬件以上' : r.listings.toLocaleString('en-US') + ' 件'}在賣` : r.volume == null ? '' : `成交 ${fmtPrice(r.volume * u.ex, u.ex / u.div)}`}</small> | ${pct(r.change7d)} | ${r.cat} |`).join('\n')}

## 資料來源

[poe.ninja](https://poe.ninja/poe2/economy/conquerorsofwraeclast)。通貨類是交易所的成交價，傳奇和碑牌是玩家倉庫的掛單。更新方法：\`node tools/cli.mjs economy\`。
`;
  writeText(path.join(KB, '07-economy', `prices-${slugLeague(s.league)}.md`), md);
}

export function priceLookup(q, league = loadConfig().league) {
  const s = readJson(path.join(DATA, 'economy', slugLeague(league), 'latest.json')); uniqueNames(s.types);
  const n = q.toLowerCase();
  const u = unitRates(s);
  const hits = [];
  for (const [type, rows] of Object.entries(s.types)) for (const r of rows) {
    if ((r.en ?? '').toLowerCase().includes(n) || (r.zh ?? '').includes(q)) hits.push({ type, ...r, ex: r.value == null ? null : r.value * u.ex, div: r.value == null || !u.div ? null : r.value * u.div });
  }
  return { fetchedAt: s.fetchedAt, divInEx: u.div ? u.ex / u.div : null, hits };
}

export async function syncMeta(league = loadConfig().league) {
  const d = await http(`${NINJA}/data/build-index-state`);
  const lg = d.leagueBuilds?.find((l) => l.leagueName === league) ?? d.leagueBuilds?.[0];
  writeJson(path.join(DATA, 'meta', `${slugLeague(lg.leagueName)}-builds.json`), lg);
  const classes = readJson(path.join(DATA, 'tree', 'classes.json')); const list = [...(lg.statistics ?? [])].sort((x, y) => y.percentage - x.percentage); const date = today();
  const rows = list.map((s, i) => {
    const cls = classes.find((c) => c.ascendancies.some((x) => x.name === s.class)), zh = ASC[s.class] ?? toZh(s.class) ?? s.class; const label = `${zh} (${s.class})`;
    const page = cls ? `[${label}](../02-classes/${cls.name.toLowerCase()}.md#${`${zh}-${s.class}`.toLowerCase().replace(/ /g, '-')})` : label;
    return [i + 1, page, s.percentage.toFixed(1) + '%', s.trend > 0 ? '變多 ↑' : s.trend < 0 ? '變少 ↓' : '一樣', (GUIDES[s.class] ?? []).map(([f, n]) => `[${n}](${f})`).join('、') || '—'];
  });
  const low = list.at(-1)?.percentage.toFixed(1); const top3 = list.slice(0, 3); const sum3 = Math.round(top3.reduce((s, x) => s + x.percentage, 0));
  const md = `<!-- 由 node tools/cli.mjs meta 產生，請改 tools/lib/economy.mjs -->
<!-- meta: updated=${date}; version=1.0.1; time=1 分鐘; for=還沒決定昇華，或想知道大家在玩什麼的人 -->

# 職業人氣：大家在玩什麼

poe.ninja 收集了 ${lg.total.toLocaleString('en-US')} 個 ${lg.leagueName} 聯盟的角色。這是人最多的 ${list.length} 個昇華。

> [!KEY] 三個重點
> 1. **前三名佔了 ${sum3}%：** ${top3.map((s) => ASC[s.class] ?? s.class).join('、')}。
> 2. **人多不等於最強。** 人多代表容易上手、攻略多，或剛好有便宜的強裝。
> 3. **沒上榜的昇華，每個都不到 ${low}%。** 不是不能玩，只是比較少人可以參考。

${mdTable(['名次', '昇華', '佔比', '最近', '我們的攻略'], rows)}

點昇華的名字，可以看它每個大點的效果。所有昇華在[職業與昇華](../02-classes/README.md)。

## 怎麼看別人的配置

1. 打開 [poe.ninja 的角色排行](https://poe.ninja/poe2/builds/${lg.leagueUrl})。
2. 篩選你的昇華和主要技能。
3. 看每顆輔助、每件傳奇後面的百分比，那是多少人在用。**超過一半的人都用，通常就是必要的。**
4. 點一個等級和你接近的角色，看他的裝備和天賦。

> [!WARNING] 不要直接照抄第一名
> 排行最前面的角色，裝備很貴。同樣的天賦配上普通裝備，血常常不夠。先照攻略的升級順序，再慢慢往他們的配置靠。
`;
  writeText(path.join(KB, '06-builds', `meta-${slugLeague(lg.leagueName)}.md`), md);
  return lg;
}
