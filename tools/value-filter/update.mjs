// Daily update of the value filter: prices -> filter -> check -> game folder. Double-click update-filter.cmd or:
//   node tools/value-filter/update.mjs [--minutes 25] [--no-survey] [--offline] [--dry]
// Nothing that is in git changes. A filter that fails the check is never installed; the old one stays.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { http, loadConfig } from '../lib/core.mjs';
import { fetchEconomy, unitRates } from '../lib/economy.mjs';
import { DIR, STATE, ECONOMY, read, save, economyNow } from './lib.mjs';
import { PRICES, survey } from './survey.mjs';
import { EXCEPTIONAL, exceptional } from './exceptional.mjs';
import { buildFilter, TIERS } from './build.mjs';
import { validate } from './validate.mjs';

const NEVERSINK = path.join(STATE, 'neversink.filter'); const VERSION = path.join(STATE, 'neversink.json');
const REPO = 'https://api.github.com/repos/NeverSinkDev/NeverSink-Filter-for-PoE2/contents';
export const inputs = () => ({ economy: economyNow(), prices: read(PRICES, {}), exceptional: read(EXCEPTIONAL, {}), bases: read(path.join(DIR, 'bases.json')).bases, config: read(path.join(DIR, 'config.json')), neversink: fs.readFileSync(NEVERSINK, 'utf8') });
const TIER = { SS: '紅（100 神聖以上）', S: '紅', AA: '橘棕（5 神聖以上）', A: '橘棕', B: '暗金', C: '深棕', D: '近黑', '-': '不顯示' };

async function updateNeverSink(log) {
  const file = (await http(REPO)).find((f) => /UBER-PLUS-STRICT\.filter$/i.test(f.name));
  if (!file) throw new Error('UBER-PLUS-STRICT not found in the NeverSink repository');
  if (read(VERSION, {}).sha === file.sha && fs.existsSync(NEVERSINK)) return log('NeverSink：沒有新版');
  const text = await http(file.download_url, { as: 'text' });
  if (text.length < 100e3 || !text.includes('$type->uniques')) throw new Error('the NeverSink file looks incomplete');
  fs.mkdirSync(STATE, { recursive: true }); fs.writeFileSync(NEVERSINK, text); save(VERSION, { sha: file.sha, name: file.name, at: new Date().toISOString() });
  log(`NeverSink：已更新到 ${text.match(/VERSION:\s*(\S+)/)?.[1] ?? file.sha.slice(0, 7)}`);
}

async function updateEconomy(log) {
  await http('https://poe.ninja/poe2/api/economy/exchange/current/overview?league=' + encodeURIComponent(loadConfig().league) + '&type=Currency', { retries: 1 }); // no answer: stop here instead of after 35 types
  const old = economyNow(); const print = console.log; const write = process.stdout.write;
  console.log = () => {}; process.stdout.write = () => true; // one line per type is too much here
  let r; try { r = await fetchEconomy(loadConfig().league); } finally { console.log = print; process.stdout.write = write; }
  if (!r.snapshot.rates) throw new Error('poe.ninja did not answer');
  unitRates(r.snapshot);
  // a type without an answer, or with far fewer rows than last time, keeps the old prices (same currency only)
  const bad = Object.keys(old.types).filter((t) => (r.snapshot.types[t]?.length ?? 0) < old.types[t].length * 0.5);
  if (bad.length && old.primary !== r.snapshot.primary) throw new Error(`poe.ninja: ${bad.join(', ')} missing and the price currency changed`);
  for (const t of bad) r.snapshot.types[t] = old.types[t];
  save(ECONOMY, r.snapshot);
  log(`poe.ninja：${Object.values(r.snapshot.types).flat().length} 個價格${bad.length ? `，${bad.join('、')} 沒有回應，用舊價格` : ''}`);
}

/** Documents can be moved (OneDrive), so config.json may name the folder. */
export function gameFolder(config) {
  const list = [config.gameFolder, path.join(os.homedir(), 'Documents', 'My Games', 'Path of Exile 2'), path.join(process.env.OneDrive ?? os.homedir(), 'Documents', 'My Games', 'Path of Exile 2')].filter(Boolean);
  const dir = list.find((d) => fs.existsSync(d)); if (!dir) throw new Error(`game folder not found: ${list.join(' | ')}`); return dir;
}

export async function update({ minutes = 25, doSurvey = true, offline = false, dry = false, log = console.log } = {}) {
  const soft = async (name, f) => { try { await f(); } catch (e) { log(`⚠️ ${name} 更新失敗，用上一次的資料：${e.message.slice(0, 160)}`); } };
  if (!offline) {
    await soft('NeverSink', () => updateNeverSink(log)); await soft('poe.ninja', () => updateEconomy(log));
    if (doSurvey) await soft('白裝查價', async () => { log(`Trade2：查白裝價格，最多 ${minutes} 分鐘 …`); const r = await survey({ minutes, log: () => {} }); log(`Trade2：查了 ${r.done} 種底${r.limited ? '，碰到查詢上限，剩下的下次再查' : ''}`); if (!r.limited) await exceptional({ log: () => {} }); });
  }
  const all = inputs(); const { text, report, limits } = buildFilter(all); const check = validate({ text, ...all });
  const file = `${all.config.name}.filter`; const last = read(path.join(STATE, 'last.json'), {});
  const now = { ...Object.fromEntries(report.tiers), ...Object.fromEntries(report.bases.flatMap((b) => ['82', '81', '80', '79'].filter((l) => b[l]).map((l) => [`${b.zh} ${l}+`, TIERS.find((t) => b[l] >= limits[t])]))) };
  fs.writeFileSync(path.join(STATE, file), text); save(path.join(STATE, 'report.json'), { at: new Date().toISOString(), ...report, tiers: now, check });
  const c = check.counts;
  log(`驗證：${c.items} 種通貨類、${c.uniques} 種傳奇底、${c.bases} 組白裝底，錯誤 ${check.errors.length} 個`);
  if (check.errors.length) { for (const e of check.errors.slice(0, 15)) log(`  ✗ ${e}`); log('沒有安裝，遊戲裡還是舊的過濾器。'); return { ok: false, check, report }; }
  if (dry) { log(`試跑，沒有安裝：${path.join(STATE, file)}`); return { ok: true, check, report }; }
  const to = path.join(gameFolder(all.config), file);
  for (const s of Object.values(all.config.sounds).filter((x) => x.file)) { // the sound files lie beside the filter
    const from = path.join(DIR, '..', '..', s.source); const put = path.join(path.dirname(to), s.file);
    if (fs.existsSync(from)) { if (!fs.existsSync(put) || !fs.readFileSync(put).equals(fs.readFileSync(from))) fs.copyFileSync(from, put); } else if (!fs.existsSync(put)) log(`⚠️ 找不到音效 ${s.source}，會改播遊戲內建的聲音`);
  }
  if (fs.existsSync(to)) fs.copyFileSync(to, path.join(STATE, `${file}.previous`));
  fs.writeFileSync(`${to}.tmp`, text); fs.renameSync(`${to}.tmp`, to); save(path.join(STATE, 'last.json'), now);
  const rank = ['-', ...[...TIERS].reverse()]; const changed = Object.keys(last).length ? [...new Set([...Object.keys(now), ...Object.keys(last)])].map((k) => [k, last[k] ?? '-', now[k] ?? '-']).filter(([, a, b]) => a !== b).sort((x, y) => rank.indexOf(y[2]) - rank.indexOf(x[2])) : [];
  if (changed.length) log(`顏色有變的 ${changed.length} 種：${changed.slice(0, 20).map(([k, a, b]) => `${k} ${TIER[a]}→${TIER[b]}`).join('、')}${changed.length > 20 ? ' …' : ''}`);
  log(`已安裝：${to}\n遊戲開著的話，按 ESC → 選項 → 遊戲 → 物品過濾器，重新選一次這個檔案，才會用新的價格。`);
  return { ok: true, check, report };
}

if (process.argv[1]?.endsWith('update.mjs')) {
  const has = (n) => process.argv.includes(n); const i = process.argv.indexOf('--minutes');
  const lock = path.join(STATE, 'update.lock'); fs.mkdirSync(STATE, { recursive: true });
  const alive = (pid) => { try { process.kill(pid, 0); return true; } catch { return false; } };
  if (fs.existsSync(lock) && alive(+fs.readFileSync(lock, 'utf8'))) { console.log('另一個更新正在跑，這次不執行。'); process.exit(2); }
  fs.writeFileSync(lock, String(process.pid));
  const logFile = path.join(STATE, 'update.log'); const log = (s) => { console.log(s); fs.appendFileSync(logFile, `${new Date().toLocaleString('sv-SE')} ${s}\n`); };
  try { const r = await update({ minutes: i < 0 ? 25 : +process.argv[i + 1], doSurvey: !has('--no-survey'), offline: has('--offline'), dry: has('--dry'), log }); process.exitCode = r.ok ? 0 : 1; } finally { fs.rmSync(lock, { force: true }); }
}
