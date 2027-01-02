// Runs the calculation of one or more guides again and compares it with the stored result in calc/<guide>/out/.
//   node calc/run.mjs                 all guides, two at a time (about 5 minutes)
//   node calc/run.mjs trap shaman     only these
//   node calc/run.mjs trap --save     keep the new result as the stored one
import fs from 'node:fs'; import path from 'node:path'; import { spawn } from 'node:child_process'; import { fileURLToPath } from 'node:url';
const HERE = path.dirname(fileURLToPath(import.meta.url)), RUNS = JSON.parse(fs.readFileSync(path.join(HERE, 'runs.json'), 'utf8'));
const args = process.argv.slice(2), save = args.includes('--save'), pick = args.filter((a) => !a.startsWith('--')); const bad = pick.filter((g) => !RUNS[g]);
if (bad.length) { console.error(`unknown: ${bad.join(' ')}\nguides: ${Object.keys(RUNS).join(' ')}`); process.exit(2); }
if (!fs.existsSync(path.join(HERE, '../data/.cache/pob-headless/repo'))) { console.error('Path of Building is not installed yet: node tools/pob-headless/setup.mjs'); process.exit(2); }
const num = /-?\d+(?:\.\d+)?/g; // same text and every number within 0.5% (or 1 unit of the last digit); line order is free, workers finish in any order
const same = (a, b) => { if (a === b) return true; if (a.replace(num, '#') !== b.replace(num, '#')) return false; const y = b.match(num) || []; return (a.match(num) || []).every((x, i) => { const step = 1.01 * 10 ** -(x.split('.')[1]?.length || 0); return Math.abs(x - y[i]) <= Math.max(step, Math.abs(x) * 0.005); }); };
const exec = (dir, run) => new Promise((ok) => { const env = { ...process.env }, rest = []; for (const a of run) /^[A-Z]+=/.test(a) ? (env[a.split('=')[0]] = a.split('=')[1]) : rest.push(a); const [f, ...a] = rest; const p = spawn(process.execPath, [f + '.mjs', ...a], { cwd: dir, env }); let out = '', err = ''; p.stdout.on('data', (d) => (out += d)); p.stderr.on('data', (d) => (err += d)); p.on('close', (code) => ok({ code, out, err, name: [f, ...a.map((x) => x.replace('.json', ''))].join('_').replace(/,/g, '-') })); });
let fail = 0; const todo = pick.length ? pick : Object.keys(RUNS);
const guide = async (g) => { const dir = path.join(HERE, g); for (const run of RUNS[g]) { const t = Date.now(), r = await exec(dir, run), file = path.join(dir, 'out', r.name + '.txt'); const lines = (s) => s.split(/\r?\n/).map((l) => l.trimEnd()).filter(Boolean); const now = lines(r.out), old = fs.existsSync(file) ? lines(fs.readFileSync(file, 'utf8')) : []; const left = [...old], diff = [];
  for (const l of now) { const i = left.findIndex((o) => same(o, l)); if (i < 0) diff.push(l); else left.splice(i, 1); }
  const good = !r.code && !diff.length && !left.length; if (!good) fail++; console.log(`${good ? '✓' : '✗'} ${g} ${r.name} · ${now.length ? `${now.length} lines` : "input for the next step"} · ${((Date.now() - t) / 1000).toFixed(0)} s${good ? '' : ` · ${r.code ? 'ERROR' : `${diff.length} lines differ`}`}`);
  if (r.code) console.log(r.err.split('\n').slice(0, 6).join('\n')); else if (!good) { for (const l of left.slice(0, 5)) console.log('   stored ' + l.slice(0, 170)); for (const l of diff.slice(0, 5)) console.log('   now    ' + l.slice(0, 170)); }
  if (save && !r.code) fs.writeFileSync(file, r.out); } };
await Promise.all([0, 1].map(async () => { while (todo.length) await guide(todo.shift()); })); console.log(fail ? `${fail} run(s) differ` : 'everything is the same as the stored result'); process.exit(fail ? 1 : 0);
