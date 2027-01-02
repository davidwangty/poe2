// Price questions for the trade site, as fast as the shared budget allows (tools/lib/trade-gate.mjs), from this computer and the relay at once.
//   node tools/dev/price.mjs <jobs.json> [--out answers.jsonl] [--again 24] [--here]
//     jobs: [{ key, q: <Trade2 query without status>, n: listings to read, count: true = only how many there are }]
//     n: 5 (default): two questions share one call for their listings, 3 calls for both. n: 10: 4 calls for both, a safer price when one seller has many listings. count: 1 call each
//     every answer is saved at once; start the same command again to go on. --again 24: ask again what is older than 24 hours. --here: without the relay
//   node tools/dev/price.mjs --status     what is left of the budget now
import fs from 'node:fs';
import { TradeClient, RateLimited } from '../value-filter/trade-client.mjs'; import { toExalted, economyNow } from '../value-filter/lib.mjs';
import { Gate, gameRuns } from '../lib/trade-gate.mjs'; import { relayHost } from '../lib/trade-relay.mjs';

const args = process.argv.slice(2), opt = (n) => { const i = args.indexOf(n); return i < 0 ? undefined : args[i + 1]; }, t = () => new Date().toLocaleTimeString('sv-SE'), log = (x) => console.log(t(), x);
if (args.includes('--status')) {
  console.log(`game: ${gameRuns() ? 'open' : 'closed'} · relay: ${relayHost() ? 'answers' : 'no answer'}`);
  for (const a of ['pc', 'relay']) { const s = new Gate({ address: a }).status(); console.log(`${a}: ${s.calls}/${s.maxCalls} calls in 10 minutes, ${s.searches}/${s.maxSearches} searches in 6 hours, next search ${s.wait ? `in ${s.wait} s (${s.why})` : 'now'}`); }
  process.exit(0);
}
const file = args[0]; if (!file || !fs.existsSync(file)) { console.error('node tools/dev/price.mjs <jobs.json> | --status'); process.exit(2); }

const out = opt('--out') ?? file.replace(/\.json$/, '') + '.answers.jsonl', since = opt('--again') ? Date.now() - opt('--again') * 36e5 : 0;
const answers = new Map(fs.existsSync(out) ? fs.readFileSync(out, 'utf8').split('\n').filter(Boolean).map((l) => JSON.parse(l)).filter((a) => Date.parse(a.at) >= since).map((a) => [a.key, a]) : []);
const jobs = JSON.parse(fs.readFileSync(file, 'utf8')), todo = jobs.filter((j) => !answers.has(j.key)), ex = toExalted(economyNow()), div = ex(1, 'divine'); let failed = 0;

const txt = (m) => (typeof m === 'string' ? m : m?.description ?? '').replace(/\[([^\]|]*\|)?([^\]]*)\]/g, '$2');
const row = (x) => { const p = x.listing?.price, it = x.item; return { id: x.id, ex: ex(p?.amount, p?.currency), price: p && `${p.amount} ${p.currency}`, account: x.listing?.account?.name, listed: x.listing?.indexed, name: it.name, base: it.baseType, ilvl: it.ilvl, corrupted: !!it.corrupted, sockets: it.sockets?.length ?? 0, props: (it.properties ?? []).map((q) => `${txt(q.name)} ${q.values?.map((v) => v[0]).join('/')}`), req: (it.requirements ?? []).map((q) => `${txt(q.name)} ${q.values?.[0]?.[0]}`), ...Object.fromEntries(['rune', 'enchant', 'implicit', 'explicit', 'fractured', 'desecrated', 'crafted'].map((k) => [k, (it[k + 'Mods'] ?? []).map(txt)])) }; };
const money = (v) => (v == null ? '-' : v >= div ? `${(v / div).toFixed(2)} div` : `${Math.round(v * 10) / 10} ex`);
/** One line for a person: the cheapest of each seller, so one seller with ten listings does not make the price. */
const line = (a) => { const s = [...new Map([...a.rows].filter((r) => r.ex != null).sort((x, y) => y.ex - x.ex).map((r) => [r.account, r.ex])).values()].sort((x, y) => x - y); return `${a.key}: total ${a.total}${a.rows.length ? `, 1st ${money(s[0])}, 3rd ${money(s[2])}, last ${money(s.at(-1))}, ${s.length} sellers` : ''}`; };

/** The listings of several questions come in one call (10 at most). */
const read = async (c, group) => {
  const ids = group.flatMap((g) => g.ids), rows = new Map(); for (let i = 0; i < ids.length; i += 10) for (const x of (await c.call('fetch', `fetch/${ids.slice(i, i + 10).join(',')}?query=${group[0].s.id}&realm=poe2`)).result ?? []) if (x?.item) rows.set(x.id, row(x));
  for (const g of group) { const a = { key: g.job.key, at: new Date().toISOString(), query: g.query, total: g.s.total ?? 0, searchId: g.s.id, rows: g.ids.map((id) => rows.get(id)).filter(Boolean) }; fs.appendFileSync(out, JSON.stringify(a) + '\n'); answers.set(a.key, a); log(`${c.relay ? 'relay ' : ''}${line(a)}`); }
};
const work = async (c) => {
  let group = [], refused = 0;
  for (;;) {
    try {
      const size = group.reduce((a, g) => a + g.ids.length, 0), n = todo[0]?.count ? 0 : todo[0]?.n ?? 5;
      if (group.length && (!todo.length || size + n > 10)) { await read(c, group); group = []; continue; }
      const job = todo.shift(); if (!job) return;
      const query = { status: { option: 'securable' }, ...job.q };
      try { const s = await c.call('search', `search/poe2/${c.league}`, { query, sort: { price: 'asc' } }); group.push({ job, query, s, ids: job.count ? [] : (s.result ?? []).slice(0, job.n ?? 5) }); } catch (e) { if (e instanceof RateLimited) todo.unshift(job); throw e; }
      if (group.at(-1).ids.length === 0) await read(c, [group.pop()]);
    } catch (e) {
      if (!(e instanceof RateLimited)) { log(`✗ ${e.message}`); failed++; group = []; if (failed > 3) return; continue; }
      if (e.seconds > 900 || ++refused > 2) { log(`${c.relay ? 'relay' : 'pc'} stops: ${e.message}`); todo.unshift(...group.map((g) => g.job)); return; }
    }
  }
};

const relay = args.includes('--here') ? null : relayHost(), batch = todo.length > 13, clients = [];
if (relay) clients.push(new TradeClient({ relay, log, batch: false }));
if (!relay || !gameRuns()) clients.push(new TradeClient({ log, batch })); // with the relay awake and the game open, this computer asks nothing
log(`${todo.length} questions, ${jobs.length - todo.length} answered before, from ${clients.map((c) => (c.relay ? 'the relay' : 'this computer')).join(' and ')}${gameRuns() ? ', the game is open' : ''}`);
const t0 = Date.now(); await Promise.all(clients.map(work));
log(`end: ${jobs.filter((j) => answers.has(j.key)).length} of ${jobs.length} answered in ${Math.round((Date.now() - t0) / 1000)} s, ${clients.reduce((a, c) => a + c.calls.search + c.calls.fetch, 0)} calls → ${out}`);
process.exit(failed || todo.length ? 1 : 0);
