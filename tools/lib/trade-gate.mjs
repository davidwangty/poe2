// One budget per internet address for the trade site, shared by all our scripts and by the player's own price checks.
// The site counts per address, so a script that takes the whole budget locks the player out of the in-game price check.
// What counts (seen in our logs, 2026-12-28 to 2027-01-03):
//   about 32 calls in 10 minutes, searches and fetches together: then Cloudflare refuses the address for 10 minutes. 26 always passed.
//   the site's own headers: 5 searches in 10 s, 15 in 60 s, 30 in 300 s, 300 in 6 hours (then locked for one hour)
import fs from 'node:fs'; import path from 'node:path'; import { spawnSync } from 'node:child_process';
import { ROOT } from './core.mjs';

export const TRADE_DIR = path.join(ROOT, 'data/.cache/trade');
const MIN = 60e3, HOUR = 60 * MIN, sleep = (ms) => new Promise((r) => setTimeout(r, ms));

/** calls: searches and fetches in 10 minutes. searches: in 6 hours, the player's own ones included. */
export const BUDGET = { free: { calls: 26, searches: 280 }, play: { calls: 10, searches: 200 } };
const BATCH = 0.7; // a long list leaves the rest to a short question
const STEPS = { search: [[10e3, 3], [60e3, 10], [300e3, 21]], fetch: [[4e3, 3], [12e3, 8], [300e3, 35]] }; // [window, most calls of this kind in it]
const GAP = 1500; // between any two calls

/** ms until the next call is allowed, and why. s: the saved state of one address. Pure, see tests/trade-gate.test.mjs */
export function waitTime(s, { kind, now, playing = false, batch = false }) {
  if (s.blockedUntil > now) return { ms: s.blockedUntil - now + 5000, why: 'refused by the site' };
  const b = BUDGET[playing || now - (s.othersAt ?? 0) < 10 * MIN ? 'play' : 'free'], part = batch ? BATCH : 1;
  // for an hour after a refusal: a third less
  const calls = Math.floor(b.calls * part * (now - (s.refusedAt ?? 0) < HOUR ? 2 / 3 : 1));
  const full = (list, period, max, why) => { const inside = list.filter((c) => now - c.t < period); return inside.length < max ? { ms: 0 } : { ms: inside[inside.length - max].t + period - now, why }; };
  const same = s.calls.filter((c) => c.k === kind), last = s.calls.at(-1);
  const all = [last ? { ms: last.t + GAP - now, why: 'gap' } : { ms: 0 }, full(s.calls, 10 * MIN, calls, `${calls} calls in 10 minutes`), ...STEPS[kind].map(([p, m]) => full(same, p, m, `${m} in ${p / 1000} s`))];
  if (kind === 'search') all.push(full(same, 6 * HOUR, Math.max(1, Math.floor(b.searches * (batch ? 0.9 : 1)) - (s.extra ?? 0)), 'searches in 6 hours'));
  return all.reduce((a, x) => (x.ms > a.ms ? x : a), { ms: 0 });
}

/** What an answer of the site tells: a refusal, and searches that were not ours (the player's). Pure. */
export function learn(s, { kind, now, status, headers }) {
  if (status === 429) { s.blockedUntil = now + (+(headers.get('retry-after') || 600)) * 1000; s.refusedAt = now; }
  const limit = headers.get('x-rate-limit-ip')?.split(',').map((x) => +x.split(':')[1]), state = headers.get('x-rate-limit-ip-state')?.split(',').map((x) => +x.split(':')[0]);
  if (kind !== 'search' || !limit || !state) return s;
  for (const [i, period] of limit.entries()) {
    const ours = s.calls.filter((c) => c.k === 'search' && now - c.t < period * 1000).length, others = Math.max(0, state[i] - ours);
    if (period === 300 && others > 0) s.othersAt = now;
    if (period === 21600) s.extra = others;
  }
  return s;
}

/** The site or our own budget says no for longer than it makes sense to wait. */
export class RateLimited extends Error {
  constructor(seconds, why = '429') { super(`${why}, retry after ${seconds}s`); this.seconds = seconds; }
}

let seen = { at: 0, on: false };
/** Is Path of Exile open on this computer? Asked at most every 30 s. */
export function gameRuns() {
  if (process.platform !== 'win32') return false;
  if (Date.now() - seen.at > 30e3) seen = { at: Date.now(), on: /"PathOfExile/i.test(spawnSync('tasklist', ['/FI', 'IMAGENAME eq PathOfExile*', '/FO', 'CSV', '/NH'], { encoding: 'latin1', windowsHide: true }).stdout ?? '') };
  return seen.on;
}

/** address: 'pc', or the name of a relay (its own address: nobody plays there). */
export class Gate {
  constructor({ address = 'pc', batch = false, log = () => {}, dir = TRADE_DIR, patience = 15 * MIN, game = address === 'pc' ? gameRuns : () => false } = {}) {
    fs.mkdirSync(dir, { recursive: true });
    Object.assign(this, { address, batch, log, patience, game, file: path.join(dir, `budget-${address}.json`), lock: path.join(dir, `budget-${address}.lock`) });
  }
  read() { try { return JSON.parse(fs.readFileSync(this.file, 'utf8')); } catch { return { calls: [] }; } }
  /** Change the saved state while no other script does. A lock older than 20 s belongs to a script that was stopped. */
  async change(fn) {
    for (;;) {
      try { fs.mkdirSync(this.lock); break; } catch (e) { if (e.code !== 'EEXIST' && e.code !== 'EPERM') throw e; try { if (Date.now() - fs.statSync(this.lock).mtimeMs > 20e3) fs.rmdirSync(this.lock); } catch { /* the other script was faster */ } await sleep(40); }
    }
    try { const s = this.read(), now = Date.now(); s.calls = s.calls.filter((c) => now - c.t < 6 * HOUR); const r = fn(s, now); fs.writeFileSync(this.file + '.tmp', JSON.stringify(s)); fs.renameSync(this.file + '.tmp', this.file); return r; } finally { fs.rmdirSync(this.lock); }
  }
  /** Waits until this call fits in the budget, and counts it. Looks again every 15 s: the player may have closed the game. */
  async enter(kind) {
    let said = '';
    for (;;) {
      const playing = this.game(); const w = await this.change((s, now) => { const x = waitTime(s, { kind, now, playing, batch: this.batch }); if (x.ms <= 0) s.calls.push({ t: now, k: kind }); return x; });
      if (w.ms <= 0) return;
      if (w.ms > this.patience) throw new RateLimited(Math.ceil(w.ms / 1000), w.why);
      if (w.ms > 20e3 && w.why !== said) { said = w.why; this.log(`${this.address}: wait ${Math.round(w.ms / 1000)} s (${w.why}${playing ? ', the game is open' : ''})`); }
      await sleep(Math.min(w.ms + 20, 15e3));
    }
  }
  after(kind, r) { return this.change((s, now) => { learn(s, { kind, now, status: r.status, headers: r.headers }); }); }
  /** For a person: what is left now. */
  status() {
    const s = this.read(), now = Date.now(), playing = this.game(), mode = playing ? 'play' : now - (s.othersAt ?? 0) < 10 * MIN ? 'play' : 'free', b = BUDGET[mode];
    return { address: this.address, mode, calls: s.calls.filter((c) => now - c.t < 10 * MIN).length, maxCalls: b.calls, searches: s.calls.filter((c) => c.k === 'search' && now - c.t < 6 * HOUR).length + (s.extra ?? 0), maxSearches: b.searches, wait: Math.max(0, Math.round(waitTime(s, { kind: 'search', now, playing }).ms / 1000)), why: waitTime(s, { kind: 'search', now, playing }).why };
  }
}
