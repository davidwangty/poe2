// Daily update: prices, price movers, new patch notes and the farm ranking -> data/daily/ and kb/07-economy/daily-1.0.md
// node tools/dev/daily.mjs [--no-sync]     Prints a short report. Advice text for the page: data/daily/notes.md (written by hand).
import fs from 'node:fs'; import path from 'node:path'; import { spawnSync } from 'node:child_process';
const R = path.resolve(import.meta.dirname, '../..'), at = (...p) => path.join(R, ...p);
const OUT = at('data/daily'), HIST = at('data/economy/conquerors-of-wraeclast/history'), PAGE = at('kb/07-economy/daily-1.0.md');
const json = (f, d) => fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8')) : d;
const problems = [];

if (!process.argv.includes('--no-sync')) {
  const r = spawnSync(process.execPath, ['tools/cli.mjs', 'economy'], { cwd: R, encoding: 'utf8', timeout: 100000 });
  if (r.status !== 0) problems.push('economy sync failed: ' + String(r.stderr || r.error).slice(0, 200));
}

// --- prices -------------------------------------------------------------------------------------
const days = fs.readdirSync(HIST).filter((f) => f.endsWith('.json')).sort(); const snap = (f) => json(path.join(HIST, f));
const today = days.at(-1).slice(0, 10), ago = (n) => new Date(Date.parse(today) - n * 864e5).toISOString().slice(0, 10);
const prevF = days.filter((d) => d.slice(0, 10) < today).at(-1), weekF = days.filter((d) => d.slice(0, 10) <= ago(6)).at(-1) || days[0];
const now = snap(today + '.json'), prev = snap(prevF), week = snap(weekF);
const index = (s) => new Map(Object.entries(s.types).flatMap(([t, l]) => l.map((x) => [t + '|' + (x.id || x.en) + '|' + (x.variant || ''), { ...x, t }])));
const N = index(now), P = index(prev), W = index(week), ex = now.rates.exalted;
const money = (v, rate = ex) => v >= 1 ? `${+v.toFixed(v < 10 ? 2 : 1)} 神聖` : `${+(v * rate).toFixed(1)} 崇高`;
const pct = (a, b) => a > 0 ? `${b >= a ? '+' : ''}${Math.round((b / a - 1) * 100)}%` : '－';
const rows = [...N].filter(([k, x]) => P.get(k)?.value > 0 && !x.t.startsWith('Unique') && (x.volume || 0) >= 300 && x.value * ex >= 8)
  .map(([k, x]) => ({ ...x, was: P.get(k).value, wk: W.get(k)?.value, r: x.value / P.get(k).value - 1 })).sort((a, b) => b.r - a.r);
const line = (x) => `| ${x.zh || x.en} | ${money(x.was, prev.rates.exalted)} | ${money(x.value)} | ${pct(x.was, x.value)} |`;
const watch = json(path.join(OUT, 'watch.json'), []);
const tracked = watch.map((zh) => { const k = [...N].find(([, x]) => x.zh === zh)?.[0]; if (!k) { problems.push('watch: no price for ' + zh); return null; } const x = N.get(k); return { ...x, was: P.get(k)?.value || 0, wk: W.get(k)?.value || 0 }; }).filter(Boolean);

// --- patch notes and farm ranking ----------------------------------------------------------------
const get = async (u) => { const r = await fetch(u, { headers: { 'user-agent': 'Mozilla/5.0 (compatible; kb-sync)' }, signal: AbortSignal.timeout(25000) }); if (!r.ok) throw new Error(r.status + ' ' + u); return r.text(); };
const ent = (s) => s.replace(/&#x27;|&#39;/g, "'").replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>');
const flat = (h) => ent(h.replace(/<(script|style)[\s\S]*?<\/\1>/g, '').replace(/<[^>]+>/g, '|')).replace(/\s*\|[\s|]*/g, '|');
const patchFile = path.join(OUT, 'patches.json'), patches = json(patchFile, {}); let fresh = [];
try {
  const h = await get('https://poepatchnotes.com/poe2');
  const all = [...h.matchAll(/<tr>\s*<td>([\s\S]*?)<\/td>\s*<td>([\d-]+)<\/td>\s*<td>([^<]+)<\/td>\s*<td><a href="([^"]+)"/g)].map((m) => ({ text: ent(m[1].replace(/<[^>]+>/g, '')).trim(), date: m[2], version: m[3].trim(), url: m[4] }));
  if (!all.length) throw new Error('no rows found on poepatchnotes.com, the page changed');
  const seen = new Set(Object.keys(patches));
  for (const x of all.filter((x) => x.date >= '2026-12-23')) { const p = patches[x.version] ||= { date: x.date, url: x.url, lines: [] }; if (!p.lines.includes(x.text)) p.lines.push(x.text); }
  fresh = Object.keys(patches).filter((v) => !seen.has(v)); fs.writeFileSync(patchFile, JSON.stringify(patches, null, 1) + '\n');
} catch (e) { problems.push('patch notes: ' + e.message); }

const farmFile = path.join(OUT, 'farms.json'), farms = json(farmFile, { names: {}, days: {} });
const zhOf = new Map([...N.values()].map((x) => [x.en, x.zh]));
try {
  const h = await get('https://farmofexile.com/poe2');
  const list = h.split('MuiCardContent-root').slice(1).map((c) => flat(c.replace(/^[^>]*>/, '')).match(/^\|?([^|]+)\|(-?[\d.]+)\|divines\|\/h\|(?:\(([^)]+)\)\|)?([^|]+)\|(?:([^|]+)\|)?Difficulty\|(\d)\|\/5\|Complexity\|(\d)/)).filter(Boolean)
    .map((m) => ({ title: m[1].trim(), perHour: +m[2], trend: m[3] || '', by: m[5] || '', difficulty: +m[6], complexity: +m[7] }));
  if (list.length < 5) throw new Error('only ' + list.length + ' farms read from farmofexile.com, the page changed');
  await Promise.all(list.filter((x) => x.perHour > 0).map(async (x) => { try {
    const t = flat(await get('https://farmofexile.com/poe2/article/' + x.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')));
    const c = t.match(/Cost per (\w+)\|([\d.]+)\|(\w+)\|/), m = t.match(/Main earner\|([^|]+)\|(\d+)% of the value/), n = t.match(/Based on\|(\d+) /);
    if (c) x.cost = [c[1], +c[2], c[3]]; if (m) x.main = [m[1], +m[2]]; if (n) x.sample = +n[1];
  } catch (e) { problems.push(x.title + ': ' + e.message); } }));
  farms.days[today] = list; for (const x of list) if (!farms.names[x.title]) { farms.names[x.title] = ''; problems.push('new farm without a Chinese name (data/daily/farms.json): ' + x.title); }
  fs.writeFileSync(farmFile, JSON.stringify(farms, null, 1) + '\n');
} catch (e) { problems.push('farm ranking: ' + e.message); }

// --- page ----------------------------------------------------------------------------------------
const farmDay = Object.keys(farms.days).sort().at(-1), unit = { map: '張', kill: '次', run: '次' }, coin = { chaos: '混沌石', divines: '神聖石', divine: '神聖石', exalted: '崇高石' };
const farmRows = (farms.days[farmDay] || []).filter((x) => x.perHour >= 5).sort((a, b) => b.perHour - a.perHour)
  .map((x) => `| **${farms.names[x.title] || x.title}** | ${x.perHour} | ${x.sample ? `${x.sample} ${unit[x.cost?.[0]] || '次'}` : '－'}${farms.checked?.[x.title] ? `，${farms.checked[x.title]}` : ''} | ${farms.repeat?.[x.title] || (problems.push('no "repeat" entry (data/daily/farms.json): ' + x.title), '－')} | ${x.cost ? `每${unit[x.cost[0]] || '次'} ${x.cost[1]} ${coin[x.cost[2]] || x.cost[2]}` : '－'} | ${x.difficulty}／${x.complexity} | ${x.main ? `${farms.items?.[x.main[0]] || zhOf.get(x.main[0]) || x.main[0]} ${x.main[1]}%` : '－'} |`);
const T = (h, r) => ['<!-- compact -->', h, h.replace(/[^|]+/g, ' --- '), ...r, ''].join('\n');
const notes = fs.existsSync(path.join(OUT, 'notes.md')) ? fs.readFileSync(path.join(OUT, 'notes.md'), 'utf8').trim() : '';
const chaos = now.rates.chaos, chaos0 = prev.rates.chaos, chaosW = week.rates.chaos;
fs.writeFileSync(PAGE, `<!-- meta: updated=${today}; version=1.0.1; time=3 分鐘; for=想知道今天什麼漲了、刷什麼划算的人 -->

# 每日快報

價格是 ${today} 的 poe.ninja，和 ${prevF.slice(0, 10)}、${weekF.slice(0, 10)} 比。1 神聖石 = ${ex} 崇高石 = ${chaos} 混沌石（${prevF.slice(5, 10)} 是 ${prev.rates.exalted} 和 ${chaos0}，${weekF.slice(5, 10)} 是 ${week.rates.exalted} 和 ${chaosW}）。

${notes}

## 今天刷什麼

${T('| 刷法 | 神聖／時 | 樣本 | 能一直刷 | 成本 | 難／繁 | 主要收入 |', farmRows)}
數字來自 [Farm of Exile](https://farmofexile.com/poe2)（${farmDay}）：拿一位作者的一段實測，換成今天的價格重算。**不是保證收入**，樣本通常很小。「難／繁」是該站給的難度和準備麻煩程度，滿分 5。「能一直刷」是我們照各篇的做法判斷的：✓ 補得到入場券或換界石就能一直打，✗ 要先在輿圖上找到特定地點。

## 出海和常賣的東西

${T('| 物品 | 一週前 | 上次 | 今天 | 變化 |', tracked.map((x) => `| ${x.zh} | ${x.wk ? money(x.wk, week.rates.exalted) : '－'} | ${x.was ? money(x.was, prev.rates.exalted) : '－'} | ${money(x.value)} | ${x.was ? pct(x.was, x.value) : '－'} |`))}
變化是用神聖石算的，和上次比。

## 漲最多

${T('| 物品 | 上次 | 今天 | 變化 |', rows.slice(0, 12).map(line))}
## 跌最多

${T('| 物品 | 上次 | 今天 | 變化 |', rows.slice(-10).reverse().map(line))}
只列成交量夠大的東西，不含傳奇裝備。

## 改版

最新的是 **${Object.keys(patches).sort((a, b) => patches[b].date.localeCompare(patches[a].date) || b.localeCompare(a, 'en', { numeric: true }))[0]}**。內容看 [1.0 之後的更新](../01-patch-1.0/patch-notes-1.0.x.md)。
`);

// --- report --------------------------------------------------------------------------------------
console.log(`${today} vs ${prevF.slice(0, 10)}: 1 div = ${ex} ex (${prev.rates.exalted}), ${chaos} chaos (${chaos0})`);
console.log('UP   ' + rows.slice(0, 7).map((x) => `${x.zh} ${pct(x.was, x.value)}`).join(' · ')); console.log('DOWN ' + rows.slice(-7).reverse().map((x) => `${x.zh} ${pct(x.was, x.value)}`).join(' · '));
console.log('FARM ' + (farms.days[farmDay] || []).slice(0, 8).map((x) => `${(farms.names[x.title] || x.title).slice(0, 14)} ${x.perHour}/h`).join(' · '));
console.log('NEW PATCHES ' + (fresh.length ? fresh.join(', ') : 'none')); for (const v of fresh.slice(0, 3)) for (const l of patches[v].lines.slice(0, 8)) console.log('  ' + v + ': ' + l.slice(0, 150));
console.log(problems.length ? 'PROBLEMS\n  ' + problems.join('\n  ') : 'no problems'); process.exitCode = problems.some((p) => /failed/.test(p)) ? 1 : 0;
