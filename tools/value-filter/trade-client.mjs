// Trade2 client that reads the rate-limit headers and always leaves room for the player's own price checks.
import { loadConfig } from '../lib/core.mjs';

const SITE = 'https://www.pathofexile.com/api/trade2/';
const HEADERS = { 'User-Agent': 'poe2-kb-toolkit/1.0', Accept: 'application/json' };
export const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

/** Milliseconds to wait before the next call, from `X-Rate-Limit-Ip` ("5:10:60,…") and `-State` ("1:10:0,…"). */
export function waitFor(limit, state, share = 0.7) {
  if (!limit || !state) return 0;
  const st = state.split(',').map((x) => x.split(':').map(Number));
  let ms = 0;
  limit.split(',').forEach((x, i) => {
    const [max, period] = x.split(':').map(Number);
    const [used, , blocked] = st[i] ?? [0, 0, 0];
    if (blocked > 0) ms = Math.max(ms, blocked * 1000);
    // past the share of a window: slow down to the speed that window allows
    if (used >= Math.floor(max * share)) ms = Math.max(ms, (period / max) * 1000 * (used >= max - 1 ? 3 : 1.2));
  });
  return ms;
}

export class RateLimited extends Error {
  constructor(seconds) { super(`429, retry after ${seconds}s`); this.seconds = seconds; }
}

export class TradeClient {
  constructor({ share = 0.7, league = loadConfig().league, log = () => {}, pace = 0 } = {}) {
    // 30 searches per 300 s is the tightest long window: a steady step never runs into it
    // Cloudflare refuses the address for 10 minutes after about 32 calls, also at 20 s per search (seen 2026-12-28, not in the headers),
    // and that also blocks the player's own price checks: so 45 s per search (27 calls in 10 minutes)
    this.step = { search: Math.max(45000, 10000 / share, pace * 1000), fetch: 1300 };
    Object.assign(this, { share, league: encodeURIComponent(league), log, retry: 10000, next: { search: 0, fetch: 0 }, calls: { search: 0, fetch: 0 }, base: this.step.search, good: 0 });
  }

  /** After a refusal: longer pauses. 20 good searches later one step back, down to the normal pace (without this one refusal slowed a whole night). */
  slower() { this.step.search *= 1.5; this.good = 0; }
  recover() {
    if (this.step.search <= this.base || ++this.good < 20) return;
    this.step.search = Math.max(this.base, this.step.search / 1.5); this.good = 0; this.log(`no refusal for 20 searches: ${Math.round(this.step.search / 1000)} s per search`);
  }

  async call(kind, url, body) {
    const wait = this.next[kind] - Date.now();
    if (wait > 0) await sleep(wait);
    let r;
    for (let i = 0; ; i++) {
      // a broken connection or a server error is tried again after 10, 30 and 90 s; every try counts for the limit
      this.calls[kind]++;
      try { r = await fetch(SITE + url, { method: body ? 'POST' : 'GET', headers: { ...HEADERS, ...(body ? { 'Content-Type': 'application/json' } : {}) }, body: body && JSON.stringify(body), signal: AbortSignal.timeout(20000) }); if (r.status < 500) break; if (i === 3) break; } catch (e) { if (i === 3) throw e; }
      this.log(`${kind}: no answer, try ${i + 2}`); await sleep(this.retry * 3 ** i);
    }
    if (r.status === 429) this.log(`${kind} 429 after ${this.calls.search} searches, ${this.calls.fetch} fetches: ${[...r.headers].filter(([k]) => /rate|retry|^server$|cf-/.test(k)).map((x) => x.join('=')).join(' ')}`);
    if (r.status === 429) throw new RateLimited(+(r.headers.get('retry-after') || 600));
    if (this.calls[kind] === 1) this.log(`${kind} limits ${r.headers.get('x-rate-limit-ip')} state ${r.headers.get('x-rate-limit-ip-state')}`);
    if (r.ok && kind === 'search') this.recover();
    const pause = Math.max(this.step[kind], waitFor(r.headers.get('x-rate-limit-ip'), r.headers.get('x-rate-limit-ip-state'), this.share));
    this.next[kind] = Date.now() + pause;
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
