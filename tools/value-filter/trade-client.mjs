// Trade2 client. When a call may go out is decided in tools/lib/trade-gate.mjs, which always leaves room for the player's own price checks.
import { loadConfig } from '../lib/core.mjs'; import { Gate, RateLimited } from '../lib/trade-gate.mjs'; import { relayFetch } from '../lib/trade-relay.mjs';

const SITE = 'https://www.pathofexile.com/api/trade2/';
const HEADERS = { 'User-Agent': 'poe2-kb-toolkit/1.0', Accept: 'application/json' };
export { RateLimited };
export const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

export class TradeClient {
  /**
   * All clients share one budget per address (tools/lib/trade-gate.mjs), so several scripts can run at once and the player keeps a part.
   * batch: a long list, leaves room for a short question. pace: at least so many seconds between two searches. relay: name of another computer (trade-relay.mjs).
   */
  constructor({ league = loadConfig().league, log = () => {}, pace = 0, batch = false, relay = null, gate } = {}) {
    Object.assign(this, { league: encodeURIComponent(league), log, pace: pace * 1000, retry: 10000, last: 0, calls: { search: 0, fetch: 0 }, batch }); this.use(relay, gate);
  }
  use(relay, gate) { Object.assign(this, { relay, gate: gate ?? new Gate({ address: relay ? 'relay' : 'pc', batch: this.batch, log: this.log }), send: relay ? relayFetch(relay) : (...a) => fetch(...a) }); }

  async call(kind, url, body) {
    if (kind === 'search') { const wait = this.last + this.pace - Date.now(); if (wait > 0) await sleep(wait); this.last = Date.now(); }
    let r;
    for (let i = 0; ; i++) {
      // a broken connection or a server error is tried again after 10, 30 and 90 s; every try counts for the limit
      await this.gate.enter(kind); this.calls[kind]++;
      try { r = await this.send(SITE + url, { method: body ? 'POST' : 'GET', headers: { ...HEADERS, ...(body ? { 'Content-Type': 'application/json' } : {}) }, body: body && JSON.stringify(body), signal: AbortSignal.timeout(20000) }); if (r.status < 500 || i === 3) break; } catch (e) { if (this.relay) { this.log(`the relay does not answer (${e.message}), go on from this computer`); this.use(null); i = -1; continue; } if (i === 3) throw e; }
      this.log(`${kind}: no answer, try ${i + 2}`); await sleep(this.retry * 3 ** i);
    }
    await this.gate.after(kind, r);
    if (r.status === 429) { this.log(`${kind} 429 after ${this.calls.search} searches, ${this.calls.fetch} fetches: ${[...r.headers].filter(([k]) => /rate|retry|^server$|cf-/.test(k)).map((x) => x.join('=')).join(' ')}`); throw new RateLimited(+(r.headers.get('retry-after') || 600)); }
    if (!r.ok) throw new Error(`${kind} ${r.status} ${(await r.text()).slice(0, 160)}`);
    return r.json();
  }

  /** White, uncorrupted, instant-buyout listings of one base (or class), cheapest first. */
  async whites({ type, category, ilvl, ilvlMax, rarity = 'normal', quality, sockets, identified, tier, n = 10 }) {
    const filters = { type_filters: { filters: { rarity: { option: rarity }, ilvl: { min: ilvl, ...(ilvlMax ? { max: ilvlMax } : {}) }, ...(category ? { category: { option: category } } : {}), ...(quality ? { quality: { min: quality } } : {}) } }, misc_filters: { filters: { corrupted: { option: 'false' }, ...(identified === undefined ? {} : { identified: { option: String(identified) } }), ...(tier ? { unidentified_tier: { min: tier, max: tier } } : {}) } } };
    if (sockets) filters.equipment_filters = { filters: { rune_sockets: { min: sockets } } };
    const s = await this.call('search', `search/poe2/${this.league}`, { query: { status: { option: 'securable' }, ...(type ? { type } : {}), stats: [{ type: 'and', filters: [] }], filters }, sort: { price: 'asc' } });
    const rows = [];
    for (let i = 0; i < Math.min(n, s.result?.length ?? 0); i += 10) {
      const g = await this.call('fetch', `fetch/${s.result.slice(i, i + 10).join(',')}?query=${s.id}&realm=poe2`);
      for (const x of g.result ?? []) {
        if (!x?.item) continue;
        const q = (x.item.properties ?? []).find((p) => /Quality/.test(p.name))?.values?.[0]?.[0] ?? '0';
        rows.push({ id: x.id, base: x.item.baseType, amount: x.listing?.price?.amount, currency: x.listing?.price?.currency, q: +q.replace(/\D/g, ''), s: (x.item.sockets ?? []).length, i: x.item.ilvl, w: x.item.w, h: x.item.h, seller: x.listing?.account?.name, ageH: x.listing?.indexed ? +((Date.now() - Date.parse(x.listing.indexed)) / 36e5).toFixed(1) : null });
      }
    }
    return { total: s.total ?? 0, rows };
  }
}
