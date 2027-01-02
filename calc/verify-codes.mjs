// Loads every published PoB code in Path of Building and compares life, energy shield and effective life with the numbers printed next to it.
// A code with a spectre army must also hold every spectre that fits: the Spirit that is left is not enough for one more, and the count is the one on the page.
//   node calc/verify-codes.mjs [part of a guide title] [--page=<another copy of the codes page>]
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url'; import { startPool, codeToXml } from '../tools/pob-headless/pob.mjs';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), ARGS = process.argv.slice(2), want = ARGS.find((a) => !a.startsWith('--')) || '', PAGE = ARGS.find((a) => a.startsWith('--page='))?.slice(7) || path.join(ROOT, 'kb/06-builds/pob-codes-1.0.md'); const n = (s) => +String(s).replace(/[^\d.]/g, '');
const list = []; for (const s of fs.readFileSync(PAGE, 'utf8').replace(/\r\n/g, '\n').split(/^## /m).slice(1)) { const title = s.split('\n')[0].trim(); if (!title.includes(want)) continue;
  const rows = [...s.matchAll(/^\| ([^|]+) \| [^|]+ \| ([\d,]+)／([\d,]+) \| ([\d,]+) \|(?:[^|\n]*\| (\d+) 隻 \|)?/gm)].map((m) => ({ stage: m[1], life: n(m[2]), es: n(m[3]), ehp: n(m[4]), spectres: m[5] && +m[5] }));
  for (const m of s.matchAll(/(?:^### (.+)$|<!-- details: 代碼：(.+?) -->)(?:(?!^### |<!-- details: 代碼：)[\s\S])*?```text[^\n]*\n(\S+)\n```/gm)) { const stage = m[1] || m[2], b = (re) => { const x = m[0].match(re); return x && n(x[1]); };
    list.push({ title, stage, code: m[3], want: rows.find((r) => r.stage === stage) || { life: b(/生命 \*\*([\d,]+)/), es: b(/能量護盾 \*\*([\d,]+)/), ehp: b(/總 EHP \*\*([\d,]+)/) } }); } }
const pool = await startPool(Math.min(8, list.length)); let fail = 0;
// the spectre gem of a code with a given number of spectres; null for codes without one
const SPECTRE = /<Gem [^>]*nameSpec="Spectre: [^>]*>/, countOf = (gem) => +gem.match(/\bcount="(\d+)"/)[1];
const res = await pool.run(list, async (p, c) => { const xml = codeToXml(c.code), load = async (x) => (await p.ask({ op: 'load', xml: x, brief: true })).output, o = await load(xml), gem = xml.match(SPECTRE)?.[0]; if (!gem) return o;
  const k = countOf(gem), more = await load(xml.replace(gem, gem.replace(/\bcount="\d+"/, `count="${k + 1}"`))); return { ...o, spectres: k, left: o.SpiritUnreserved, one: o.SpiritUnreserved - more.SpiritUnreserved }; }); pool.close();
let last = ''; res.forEach((o, i) => { const c = list[i]; if (c.title !== last) console.log((last = c.title)); if (o.error) { fail++; return console.log(`  ✗ ${c.stage}: ${o.error}`); }
  const cells = [['life', o.Life], ['es', o.EnergyShield], ['ehp', o.TotalEHP]].filter(([k]) => c.want[k]).map(([k, v]) => { const ok = Math.abs(v - c.want[k]) <= Math.max(1, c.want[k] * 0.005); return [ok, `${k} ${Math.round(v)}${ok ? '' : ` (page: ${c.want[k]})`}`]; }); if (o.spectres) { const page = c.want.spectres, full = o.left >= 0 && o.left < o.one, same = !page || page === o.spectres; cells.push([full && same, `${o.spectres} spectres, ${o.left} Spirit left${full ? '' : o.left < 0 ? ' (too many)' : ` (one more costs ${o.one}, so ${Math.floor(o.left / o.one)} more fit)`}${same ? '' : ` (page: ${page})`}`]); }
  if (!c.want.ehp) cells.push([false, 'no effective life next to this code, nothing compared']); const ok = cells.every((x) => x[0]); if (!ok) fail++;
  console.log(`  ${ok ? '✓' : '✗'} ${c.stage.slice(0, 34)} · ${cells.map((x) => x[1]).join(' · ')} · PoB ${(o.CombinedDPS / 1e4).toFixed(0)}萬/s · res ${o.FireResist}/${o.ColdResist}/${o.LightningResist}/${o.ChaosResist}`); });
console.log(`${list.length - fail} of ${list.length} codes give the published numbers`); process.exit(fail ? 1 : 0);
