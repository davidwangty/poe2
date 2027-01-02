// Sends the trade site's calls from another computer of the user (ssh + curl there, nothing is installed or stored on it), so this address stays free for the game.
// Its name is private and stays out of git: data/.cache/trade/config.json {"relay": "<ssh host>"}
import { spawn, spawnSync } from 'node:child_process'; import fs from 'node:fs'; import path from 'node:path';
import { TRADE_DIR } from './trade-gate.mjs';
const SSH = ['-o', 'BatchMode=yes', '-o', 'ConnectTimeout=5'], q = (s) => '"' + String(s).replace(/\\/g, '\\\\').replace(/"/g, '\\"') + '"';
const DROP = /^(content-encoding|content-length|transfer-encoding|set-cookie)$/i;

/** The relay's name when it is set and answers now, else null. */
export function relayHost() {
  let host; try { host = JSON.parse(fs.readFileSync(path.join(TRADE_DIR, 'config.json'), 'utf8')).relay; } catch { return null; }
  return host && spawnSync('ssh', [...SSH, host, 'true'], { windowsHide: true, timeout: 8000 }).status === 0 ? host : null;
}

/** fetch() that runs on the relay; only for the trade site. */
export const relayFetch = (host) => (url, o = {}) => new Promise((ok, no) => {
  if (!String(url).startsWith('https://www.pathofexile.com/api/trade2/')) return no(new Error('only the trade site goes through the relay'));
  const cfg = [`url = ${q(url)}`, `request = ${q(o.method ?? 'GET')}`, ...Object.entries(o.headers ?? {}).map(([k, v]) => `header = ${q(`${k}: ${v}`)}`), ...(o.body ? [`data-raw = ${q(o.body)}`] : []), 'silent', 'include', 'globoff', 'max-time = 20'].join('\n');
  const p = spawn('ssh', [...SSH, host, 'curl -K -'], { windowsHide: true }), out = [], err = [], stop = setTimeout(() => p.kill(), 35000);
  p.stdout.on('data', (d) => out.push(d)); p.stderr.on('data', (d) => err.push(d)); p.on('error', no);
  p.on('close', (code) => {
    clearTimeout(stop); const s = Buffer.concat(out).toString('utf8'), i = s.indexOf('\r\n\r\n');
    if (code || i < 0) return no(new Error(`relay: curl ended with ${code} ${Buffer.concat(err).toString().slice(0, 120)}`));
    const [first, ...h] = s.slice(0, i).split('\r\n');
    ok(new Response(s.slice(i + 4), { status: +first.split(' ')[1], headers: h.map((x) => [x.slice(0, x.indexOf(':')), x.slice(x.indexOf(':') + 1).trim()]).filter(([k]) => !DROP.test(k)) }));
  });
  p.stdin.end(cfg);
});
