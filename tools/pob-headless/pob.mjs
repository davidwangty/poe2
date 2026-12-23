// Node client for the headless Path of Building worker (see worker.lua). Usage:
//   import { startPob, startPool } from './pob-headless/pob.mjs';
//   const pob = await startPob(); const r = await pob.ask({ op: 'load', path, skill: 'Spiral Volley' }); pob.close();
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
export const POB_DIR = path.resolve(HERE, '../../data/.cache/pob-headless');
const EXE = path.join(POB_DIR, 'runtime', 'luajit.exe');
const SRC = path.join(POB_DIR, 'repo', 'src');

export async function startPob() {
  if (!fs.existsSync(EXE) || !fs.existsSync(SRC)) throw new Error('Headless PoB is not installed. Run: node tools/pob-headless/setup.mjs');
  const cp = spawn(EXE, [path.join(HERE, 'worker.lua')], { cwd: SRC, stdio: ['pipe', 'pipe', 'pipe'] });
  let buf = '', err = '', id = 0;
  const waiting = new Map();
  let ready; const readyP = new Promise((r, j) => { ready = r; cp.on('exit', (c) => { j(new Error(`PoB worker exited (${c})\n${err.slice(-2000)}`)); for (const w of waiting.values()) w.reject(new Error(`PoB worker exited (${c})\n${err.slice(-2000)}`)); }); });
  cp.stderr.on('data', (d) => { err += d; });
  cp.stdout.setEncoding('utf8');
  cp.stdout.on('data', (d) => {
    buf += d;
    for (let i; (i = buf.indexOf('\n')) >= 0;) {
      const line = buf.slice(0, i).trim(); buf = buf.slice(i + 1);
      if (!line.startsWith('@@')) continue;
      const m = JSON.parse(line.slice(2));
      if (m.ready) { ready(); continue; }
      const w = waiting.get(m.id); waiting.delete(m.id);
      if (m.error) w?.reject(new Error(m.error)); else w?.resolve(m);
    }
  });
  await readyP;
  return {
    ask: (req) => new Promise((resolve, reject) => { const n = ++id; waiting.set(n, { resolve, reject }); cp.stdin.write(JSON.stringify({ ...req, id: n }) + '\n'); }),
    close: () => { cp.removeAllListeners('exit'); cp.stdin.end(); cp.kill(); },
  };
}

// N workers; run(jobs, fn) hands each job to a free worker as fn(pob, job)
export async function startPool(n = 8) {
  const workers = await Promise.all(Array.from({ length: n }, () => startPob()));
  return {
    workers,
    async run(jobs, fn) { const out = new Array(jobs.length); let next = 0; await Promise.all(workers.map(async (w) => { while (next < jobs.length) { const i = next++; try { out[i] = await fn(w, jobs[i], i); } catch (e) { out[i] = { error: e.message }; } } })); return out; },
    close() { workers.forEach((w) => w.close()); },
  };
}

export const codeToXml = (code) => zlib.inflateSync(Buffer.from(code.trim().replace(/-/g, '+').replace(/_/g, '/'), 'base64')).toString('utf8');
export const xmlToCode = (xml) => zlib.deflateSync(Buffer.from(xml, 'utf8'), { level: 9 }).toString('base64').replace(/\+/g, '-').replace(/\//g, '_');
