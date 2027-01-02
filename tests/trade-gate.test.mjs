// The shared budget of the trade site: enough room for the player, one budget for all scripts. No network.
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
import { waitTime, learn, Gate, RateLimited, BUDGET } from '../tools/lib/trade-gate.mjs';
let bad = 0; const ok = (name, good, got = '') => { if (!good) { bad++; console.log(`✗ ${name} ${got}`); } };
const MIN = 60e3, T = 1e12, H = (o) => new Headers(o);
/** Plays a list of questions (one search, one fetch) without a clock; gives the time of every call. */
const play = (questions, o = {}, s = { calls: [] }) => { let now = T; const at = []; for (let i = 0; i < questions * 2; i++) { const kind = i % 2 ? 'fetch' : 'search'; for (let w; (w = waitTime(s, { kind, now, ...o }).ms) > 0;) now += w; s.calls.push({ t: now, k: kind }); at.push(now); } return at; };
const most = (at, period) => Math.max(...at.map((t) => at.filter((x) => x >= t && x < t + period).length));

const short = play(13); ok('13 questions are answered in two minutes', short.at(-1) - T <= 2 * MIN, `${(short.at(-1) - T) / 1000} s`);
for (const [name, o, max] of [['free', {}, 26], ['long list', { batch: true }, 18], ['game open', { playing: true }, 10], ['long list, game open', { playing: true, batch: true }, 7]]) { const n = most(play(60, o), 10 * MIN); ok(`${name}: at most ${max} calls in 10 minutes`, n <= max && n >= max - 1, n); }
const long = play(400); const searches = long.filter((_, i) => i % 2 === 0); ok('never more than the site allows', most(searches, 10e3) <= 4 && most(searches, MIN) <= 14 && most(searches, 300e3) <= 29 && most(searches, 360 * MIN) < 300, most(searches, 360 * MIN));
ok('a refusal stops every call until it ends', waitTime({ calls: [], blockedUntil: T + 600e3 }, { kind: 'fetch', now: T }).ms >= 600e3);
ok('after a refusal a third less', most(play(40, {}, { calls: [], refusedAt: T }), 10 * MIN) <= 18);

const head = (five, six) => H({ 'x-rate-limit-ip': '5:10:60,15:60:300,30:300:1800,300:21600:3600', 'x-rate-limit-ip-state': `1:10:0,1:60:0,${five}:300:0,${six}:21600:0` });
const own = learn({ calls: [{ t: T - 1000, k: 'search' }] }, { kind: 'search', now: T, status: 200, headers: head(1, 1) }); ok('our own search is not taken for the player', !own.othersAt && own.extra === 0);
const other = learn({ calls: [{ t: T - 1000, k: 'search' }] }, { kind: 'search', now: T, status: 200, headers: head(3, 190) }); ok('searches that are not ours: the player is there', other.othersAt === T && other.extra === 189);
ok('then the smaller budget holds, and ends 10 minutes later', most(play(20, {}, { ...other, calls: [], extra: 0, othersAt: T + 60 * MIN }), 10 * MIN) <= BUDGET.play.calls && waitTime({ calls: play(6).map((t, i) => ({ t: t - 5 * MIN, k: i % 2 ? 'fetch' : 'search' })), othersAt: T - 11 * MIN }, { kind: 'search', now: T + 5000 }).ms <= 0);
ok('429 is remembered for the time the site names', learn({ calls: [] }, { kind: 'fetch', now: T, status: 429, headers: H({ 'retry-after': '600' }) }).blockedUntil === T + 600e3);

const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'gate-')); const two = [new Gate({ dir, game: () => false }), new Gate({ dir, game: () => false })];
await Promise.all(two.flatMap((g) => [g.enter('fetch'), g.enter('fetch')])); const t = two[0].read().calls.map((c) => c.t).sort((a, b) => a - b); ok('two scripts share one budget and keep the gap', t.length === 4 && t.every((x, i) => !i || x - t[i - 1] >= 1490), t.map((x) => x - t[0]).join(' '));
await two[0].after('search', { status: 429, headers: H({ 'retry-after': '3600' }) }); let said; try { await two[1].enter('search'); } catch (e) { said = e; } ok('a lock of an hour ends the run instead of waiting', said instanceof RateLimited && said.seconds > 3500);
ok('nothing stays locked', !fs.readdirSync(dir).some((f) => f.endsWith('.lock'))); fs.rmSync(dir, { recursive: true });
console.log(bad ? `trade-gate: ${bad} failed` : 'trade-gate: PASS'); process.exit(bad ? 1 : 0);
