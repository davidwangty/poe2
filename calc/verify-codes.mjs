// Loads every published PoB code in Path of Building and compares life, energy shield and effective life with the numbers printed next to it.
//   node calc/verify-codes.mjs [part of a guide title]
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url'; import { startPool, codeToXml } from '../tools/pob-headless/pob.mjs';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), want = process.argv[2] || ''; const n = (s) => +String(s).replace(/[^\d.]/g, '');
const list = []; for (const s of fs.readFileSync(path.join(ROOT, 'kb/06-builds/pob-codes-1.0.md'), 'utf8').replace(/\r\n/g, '\n').split(/^## /m).slice(1)) { const title = s.split('\n')[0].trim(); if (!title.includes(want)) continue;
  const rows = [...s.matchAll(/^\| ([^|]+) \| [^|]+ \| ([\d,]+)／([\d,]+) \| ([\d,]+) \|/gm)].map((m) => ({ stage: m[1], life: n(m[2]), es: n(m[3]), ehp: n(m[4]) }));
  for (const m of s.matchAll(/(?:^### (.+)$|<!-- details: 代碼：(.+?) -->)(?:(?!^### |<!-- details: 代碼：)[\s\S])*?```text[^\n]*\n(\S+)\n```/gm)) { const stage = m[1] || m[2], b = (re) => { const x = m[0].match(re); return x && n(x[1]); };
    list.push({ title, stage, code: m[3], want: rows.find((r) => r.stage === stage) || { life: b(/生命 \*\*([\d,]+)/), es: b(/能量護盾 \*\*([\d,]+)/), ehp: b(/總 EHP \*\*([\d,]+)/) } }); } }
const pool = await startPool(Math.min(8, list.length)); let fail = 0;
const res = await pool.run(list, async (p, c) => (await p.ask({ op: 'load', xml: codeToXml(c.code), brief: true })).output); pool.close();
let last = ''; res.forEach((o, i) => { const c = list[i]; if (c.title !== last) console.log((last = c.title)); if (o.error) { fail++; return console.log(`  ✗ ${c.stage}: ${o.error}`); }
  const cells = [['life', o.Life], ['es', o.EnergyShield], ['ehp', o.TotalEHP]].filter(([k]) => c.want[k]).map(([k, v]) => { const ok = Math.abs(v - c.want[k]) <= Math.max(1, c.want[k] * 0.005); return [ok, `${k} ${Math.round(v)}${ok ? '' : ` (page: ${c.want[k]})`}`]; }); const ok = cells.length > 0 && cells.every((x) => x[0]); if (!ok) fail++;
  console.log(`  ${ok ? '✓' : '✗'} ${c.stage.slice(0, 34)} · ${cells.map((x) => x[1]).join(' · ')} · PoB ${(o.CombinedDPS / 1e4).toFixed(0)}萬/s · res ${o.FireResist}/${o.ColdResist}/${o.LightningResist}/${o.ChaosResist}`); });
console.log(`${list.length - fail} of ${list.length} codes give the published numbers`); process.exit(fail ? 1 : 0);
