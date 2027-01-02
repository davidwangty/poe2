// Build official Trade2 searches from 繁體中文 or English input, for the international server.
import zlib from 'node:zlib';
import { loadConfig } from './core.mjs'; import { TradeClient } from '../value-filter/trade-client.mjs';
import { findItem, findStat, hasCJK, toZh } from './dict.mjs';

/**
 * @param {string} name  item name (unique name / base type / currency) in zh or en, may be empty
 * @param {string[]} statSpecs  e.g. ["最大生命", "火焰抗性>=30", "+# to maximum Life>=80"]
 */
export function buildQuery(name, statSpecs = [], opts = {}) {
  const query = { status: { option: opts.status ?? 'securable' }, stats: [{ type: 'and', filters: [] }] };
  const notes = [];
  if (name) {
    const hits = findItem(name);
    const pick = hits.find((h) => h.ns === 'UNIQUE') ?? hits[0];
    if (!pick) throw new Error(`找不到物品 / item not found: ${name}`);
    if (pick.ns === 'UNIQUE') { query.name = pick.en; if (pick.base) query.type = pick.base; }
    else query.type = pick.en;
    notes.push(`物品 Item: ${pick.zh} (${pick.en})${pick.base ? ' — 基底 ' + (toZh(pick.base) ?? '') + ' ' + pick.base : ''}`);
  }
  for (const spec of statSpecs) {
    const m = spec.match(/^(.*?)(?:\s*(>=|<=|=)\s*(-?\d+(?:\.\d+)?))?$/);
    const text = m[1].trim();
    const cands = findStat(text, { type: opts.statType });
    if (!cands.length) { notes.push(`⚠ 找不到詞綴 stat not found: ${text}`); continue; }
    const s = cands[0];
    const value = {};
    if (m[2] === '>=' || m[2] === '=') value.min = Number(m[3]);
    if (m[2] === '<=' || m[2] === '=') value.max = Number(m[3]);
    query.stats[0].filters.push({ id: s.id, value, disabled: false });
    notes.push(`詞綴 Stat: [${s.type}] ${s.zh ?? ''} | ${s.en} ${m[2] ? m[2] + m[3] : ''}  (${s.id})`);
  }
  if (opts.minPrice || opts.maxPrice) {
    query.filters = { trade_filters: { filters: { price: { ...(opts.minPrice ? { min: +opts.minPrice } : {}), ...(opts.maxPrice ? { max: +opts.maxPrice } : {}), option: opts.currency ?? 'exalted' } } } };
  }
  return { body: { query, sort: { price: 'asc' } }, notes };
}

export function tradeUrl(body, league = loadConfig().league, site = loadConfig().tradeSite) {
  return `${site}/trade2/search/poe2/${encodeURIComponent(league)}?q=${encodeURIComponent(JSON.stringify(body))}`;
}

/** The same search on pathofexile2.com/trade, the PoE2 site since 1.0. It ignores ?q= and takes the query gzipped in the path. */
export function newTradeUrl(body, league = loadConfig().league) {
  return `https://pathofexile2.com/trade/search/poe2/${encodeURIComponent(league)}/${zlib.gzipSync(JSON.stringify(body.query)).toString('base64url')}`;
}

/** Run the search live against the official API and fetch the cheapest listings. */
export async function liveSearch(body, league = loadConfig().league, limit = 10) {
  const site = loadConfig().tradeSite;
  const client = new TradeClient({ league, log: (x) => console.error(x) }); const res = await client.call('search', `search/poe2/${client.league}`, body);
  const ids = (res.result ?? []).slice(0, limit);
  const listings = [];
  for (let i = 0; i < ids.length; i += 10) {
    const f = await client.call('fetch', `fetch/${ids.slice(i, i + 10).join(',')}?query=${res.id}&realm=poe2`);
    for (const r of f.result ?? []) {
      listings.push({
        name: [r.item?.name, r.item?.typeLine].filter(Boolean).join(' '),
        ilvl: r.item?.ilvl,
        price: r.listing?.price ? `${r.listing.price.amount} ${r.listing.price.currency}` : '(no price)',
        seller: r.listing?.account?.lastCharacterName ?? r.listing?.account?.name,
        mods: [...(r.item?.implicitMods ?? []), ...(r.item?.explicitMods ?? [])]
          .map((m) => (typeof m === 'string' ? m : m?.description ?? m?.text ?? m?.name ?? ''))
          .map((m) => m.replace(/\[([^|\]]+)\|([^\]]+)\]/g, '$2').replace(/\[([^\]]+)\]/g, '$1'))
          .filter(Boolean)
          .slice(0, 8),
        whisper: r.listing?.whisper,
      });
    }
  }
  return { id: res.id, total: res.total, url: `${site}/trade2/search/poe2/${encodeURIComponent(league)}/${res.id}`, listings };
}

export { hasCJK };
