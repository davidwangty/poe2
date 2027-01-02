// Node client for the headless Path of Building worker (see worker.lua). Usage:
//   import { startPob, startPool } from './pob-headless/pob.mjs';
//   const pob = await startPob(); const r = await pob.ask({ op: 'load', path, skill: 'Spiral Volley' }); pob.close();
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import zlib from 'node:zlib';
import { fileURLToPath } from 'node:url';
import { gameRuns } from '../lib/trade-gate.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
export const POB_DIR = path.resolve(HERE, '../../data/.cache/pob-headless');
const EXE = path.join(POB_DIR, 'runtime', 'luajit.exe');
const SRC = path.join(POB_DIR, 'repo', 'src');

// src: another PoB source tree (e.g. an older version) to compare against; default is the installed one
export async function startPob({ src = SRC } = {}) {
  if (!fs.existsSync(EXE) || !fs.existsSync(src)) throw new Error('Headless PoB is not installed. Run: node tools/pob-headless/setup.mjs');
  const cp = spawn(EXE, [path.join(HERE, process.env.POB_WORKER || 'worker.lua')], { cwd: src, stdio: ['pipe', 'pipe', 'pipe'] });
  try { os.setPriority(cp.pid, os.constants.priority.PRIORITY_BELOW_NORMAL); } catch { /* it ended already: readyP says why */ } // the game and the desktop come first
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
const MAX_WORKERS = 14; // the computer has 16 cores
/** How many of n workers fit: each takes up to 900 MB (measured with the unique ranking), 3 GB stay free (5 GB and 4 workers at most while the game runs). */
export const poolSize = (n, free = os.freemem(), game = gameRuns()) => Math.max(1, Math.min(n, game ? 4 : n, Math.floor((free - (game ? 5 : 3) * 2 ** 30) / (900 * 2 ** 20))));

/** May start fewer than n: split work by pool.workers.length, never by n. */
export async function startPool(n = 8) {
  if (n > MAX_WORKERS) throw new Error(`startPool(${n}): use ${MAX_WORKERS} workers or fewer`);
  const workers = await Promise.all(Array.from({ length: poolSize(n) }, () => startPob()));
  return {
    workers,
    async run(jobs, fn) { const out = new Array(jobs.length); let next = 0; await Promise.all(workers.map(async (w) => { while (next < jobs.length) { const i = next++; try { out[i] = await fn(w, jobs[i], i); } catch (e) { out[i] = { error: e.message }; } } })); return out; },
    close() { workers.forEach((w) => w.close()); },
  };
}

// the builds of the guides in kb/06-builds/pob-codes-1.0.md: { title, code }, the last code of each guide (the finished character)
export function guideBuilds() {
  return fs.readFileSync(path.resolve(HERE, '../../kb/06-builds/pob-codes-1.0.md'), 'utf8').split(/^## /m).slice(1).map((x) => {
    const stages = [...x.replace(/\r/g, '').matchAll(/(?:<!-- details: ([^\n]*?) -->\s*)?```[^\n]*\n([A-Za-z0-9_-]{800,}=*)\n```/g)].map((m) => ({ stage: (m[1] ?? '').replace(/^代碼：/, ''), code: m[2] }));
    return { title: x.split('\n')[0].trim(), code: stages.at(-1)?.code, stages };
  }).filter((x) => x.code);
}

// Some exported items carry "24(16-24)% increased Effect of Small Passive Skills in Radius" (rolled value plus its range). PoB reads that as 2416% and the
// result is far too high, so only the rolled value is kept. PoB's own ranges, "{range:0.5}(16-24)%", have no number in front and stay as they are.
export const rolledValues = (xml) => xml.replace(/(\d+(?:\.\d+)?)\(-?\d+(?:\.\d+)?-{1,2}\d+(?:\.\d+)?\)/g, '$1');
export const codeToXml = (code) => rolledValues(zlib.inflateSync(Buffer.from(code.trim().replace(/-/g, '+').replace(/_/g, '/'), 'base64')).toString('utf8'));
/** A build as PoB XML: from an XML file, a file with a PoB code, or a part of the title of a guide with codes. */
export const readBuild = (what) => {
  if (fs.existsSync(what)) { const raw = fs.readFileSync(what, 'utf8').trim(); return raw.startsWith('<') ? rolledValues(raw) : codeToXml(raw); }
  const all = guideBuilds(), hit = all.find((b) => b.title.includes(what));
  if (!hit) { console.log(`no file and no guide with codes: ${what}\nguides: ${all.map((b) => b.title).join('、')}`); process.exit(1); }
  return codeToXml(hit.code);
};
export const xmlToCode = (xml) => zlib.deflateSync(Buffer.from(xml, 'utf8'), { level: 9 }).toString('base64').replace(/\+/g, '-').replace(/\//g, '_');

// Quest rewards are passive tree nodes since PoB 0.27. Builds saved by older versions lack them, which understates life, resistances and Spirit.
// picks: choice node id -> option name. Defaults follow what most of the top Infiltrators take (see kb/06-builds/research).
export const CAMPAIGN_QUEST_NODES = [46213, 14354, 55625, 34570, 49308, 49123, 17386, 48343, 9654, 22820, 52660, 61963, 64768, 30762, 61559, 7855];
export const LOGBOOK_QUEST_NODES = [7753, 57906, 44745]; // Expedition logbook quests (maps)
const DEFAULT_PICKS = { 22820: 'Kabala Clan Relic', 52660: 'Venom Draught of Stone', 61963: "Kaom's Lesson", 64768: /Life Recovery/, 30762: 'Lightning Tattoo of Tawhoa', 61559: 'Cold Tattoo of Tasalio', 7855: 'Fire Tattoo of Ngamahu' };
let treeNodes;
export function withQuestRewards(xml, { picks = {}, logbooks = false } = {}) {
  treeNodes ??= JSON.parse(fs.readFileSync(path.join(SRC, 'TreeData', '1_0', 'tree.json'), 'utf8')).nodes;
  const want = [...CAMPAIGN_QUEST_NODES, ...(logbooks ? LOGBOOK_QUEST_NODES : [])];
  const chosen = { ...DEFAULT_PICKS, ...picks };
  const overrides = Object.entries(chosen).map(([id, name]) => {
    const o = treeNodes[id].options.find((x) => (name instanceof RegExp ? name.test(x.stats.join(' ')) : x.name === name));
    if (!o) throw new Error(`No quest reward option ${name} on node ${id}`);
    return `<VariantOverride effectId="${o.effectId}" nodeId="${id}"/>`;
  });
  return xml.replace(/(<Spec [^>]*?nodes=")([^"]*)(")/g, (_, a, list, c) => a + [...new Set([...list.split(',').filter(Boolean), ...want.map(String)])].join(',') + c)
    .replace(/<VariantOverride [^>]*nodeId="(\d+)"[^>]*\/>\s*/g, (m, id) => (chosen[id] ? '' : m))
    // PoB leaves <Overrides> out when no attribute node has a pick: add it, or the choice rewards are lost
    .replace(/<Spec [^>]*[^/]>[\s\S]*?<\/Spec>/g, (spec) => {
      const clean = spec.replace(/<Overrides\s*\/>/g, '');
      return clean.includes('<Overrides>') ? clean.replace('<Overrides>', `<Overrides>${overrides.join('')}`) : clean.replace(/<\/Spec>$/, `<Overrides>${overrides.join('')}</Overrides></Spec>`);
    });
}
