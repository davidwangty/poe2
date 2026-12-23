// Live economy from poe.ninja (PoE2 Currency Exchange data) + build meta stats.
import path from 'node:path';
import { DATA, KB, http, writeJson, writeText, readJson, loadConfig, slugLeague, mdTable, today } from './core.mjs';
import { toZh } from './dict.mjs';

const NINJA = 'https://poe.ninja/poe2/api';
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

export async function syncEconomy(league = loadConfig().league) {
  const slug = slugLeague(league);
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
      console.log('FAILED ' + e.message);
    }
  }
  const snapshot = { league, fetchedAt: new Date().toISOString(), primary: core?.primary, rates: core?.rates, types: all };
  writeJson(path.join(DATA, 'economy', slug, 'latest.json'), snapshot);
  writeJson(path.join(DATA, 'economy', slug, 'history', `${today()}.json`), snapshot, false);
  writeEconomyMd(snapshot);
  return snapshot;
}

function writeEconomyMd(s) {
  const u = unitRates(s);
  const divInEx = u.div ? u.ex / u.div : null;
  const chaosInEx = u.chaos ? u.ex / u.chaos : null;
  let md = `# 經濟行情 Economy — ${s.league}\n\n> 自動產生 by \`npm run economy\` · 資料來源 poe.ninja (Currency Exchange) · 更新時間 ${s.fetchedAt}\n\n`;
  md += `**顯示單位:** 崇高石 Exalted Orb (ex) 與神聖石 Divine Orb (div)。poe.ninja 目前的報價單位是 \`${s.primary}\`，已換算。\n\n`;
  if (divInEx) md += `- 1 神聖石 Divine Orb ≈ **${fmt(divInEx)} ex**\n`;
  if (chaosInEx) md += `- 1 混沌石 Chaos Orb ≈ **${fmt(chaosInEx)} ex**\n`;
  md += `\n`;
  for (const [type, rows] of Object.entries(s.types)) {
    if (!rows.length) continue;
    md += `## ${type}\n\n`;
    md += mdTable(['繁中', 'English', '價值 (ex)', '價值 (div)', '7日變化 %', '成交量 (ex)'],
      rows.slice(0, 40).map((r) => [r.zh ?? '', r.en, fmt(r.value == null ? null : r.value * u.ex), u.div ? fmt(r.value == null ? null : r.value * u.div) : '', r.change7d == null ? '' : r.change7d.toFixed(1), fmt(r.volume == null ? null : r.volume * u.ex)]));
    md += `\n\n`;
  }
  writeText(path.join(KB, '07-economy', `prices-${slugLeague(s.league)}.md`), md);
}

export function priceLookup(q, league = loadConfig().league) {
  const s = readJson(path.join(DATA, 'economy', slugLeague(league), 'latest.json'));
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
  const zhClass = { Warrior: '戰士', Ranger: '遊俠', Huntress: '女獵人', Sorceress: '女術者', Mercenary: '傭兵', Monk: '僧侶', Druid: '德魯伊', Witch: '女巫', Shadow: '暗影刺客', Duelist: '決鬥者', Marauder: '野蠻人', Templar: '聖騎士' };
  const rows = (lg.statistics ?? []).map((s) => [s.class, toZh(s.class) ?? zhClass[s.class] ?? '', s.percentage != null ? s.percentage.toFixed(2) + '%' : '', s.trend ?? '']);
  let md = `# 流派熱門度 Build Meta — ${lg.leagueName}\n\n> 自動產生 by \`npm run cli -- meta\` · 資料來源 poe.ninja builds · 角色樣本 ${lg.total} · ${new Date().toISOString()}\n\n`;
  md += mdTable(['Class / Ascendancy', '繁中', '佔比', '趨勢'], rows) + '\n\n';
  md += `完整流派、技能與裝備統計: https://poe.ninja/poe2/builds/${lg.leagueUrl}\n`;
  writeText(path.join(KB, '06-builds', `meta-${slugLeague(lg.leagueName)}.md`), md);
  return lg;
}
