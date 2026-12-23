// Verisium alloys: which guaranteed modifier each one adds to each kind of rare item. Source: PoE2DB item pages (繁中 + English).
// Names come from the economy snapshot, so run `economy` first. Result: data/dict/alloys.json
import path from 'node:path';
import { DATA, http, loadConfig, readJson, slugLeague, writeJson } from './core.mjs';

const text = (html) => html.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<br\s*\/?>/g, '\n').replace(/<\/(div|li|p)>/g, '\n').replace(/<[^>]*>/g, '').replace(/&#39;|&apos;/g, "'").replace(/&amp;/g, '&').replace(/ /g, ' ').replace(/—/g, '-');

/** Lines between the "removes a random modifier" sentence and the usage hint, grouped by the "slot:" labels in front of them. */
function parse(html, start, stop) {
  const t = text(html); const i = t.search(start); if (i < 0) return [];
  const body = t.slice(i).replace(start, ''); const j = body.search(stop); const out = []; let cur = null;
  for (const raw of (j < 0 ? body.slice(0, 900) : body.slice(0, j)).split('\n')) {
    const l = raw.replace(/\s+/g, ' ').trim(); if (!l) continue;
    const m = l.match(/^([^:：()%+\d]{1,60})[:：]\s*(.*)$/);
    if (m) { cur = { slot: m[1].trim(), lines: [] }; out.push(cur); if (m[2]) cur.lines.push(m[2]); } else if (cur) cur.lines.push(l);
  }
  return out.map((x) => ({ slot: x.slot, lines: x.lines.map((l) => l.replace(/\s*\(\s*/g, '(').replace(/\s*\)\s*/g, ')').replace(/(?<=[\u4e00-\u9fff%)]) (?=[\u4e00-\u9fff(])/g, '').replace(/ - /g, '-').trim()) })).filter((x) => x.lines.length);
}

export async function syncAlloys(league = loadConfig().league) {
  const eco = readJson(path.join(DATA, 'economy', slugLeague(league), 'latest.json'));
  const list = (eco.types.Verisium || []).filter((x) => /Alloy$/.test(x.en || x.name || '')); const out = [];
  for (const x of list) {
    const en = x.en || x.name; const slug = encodeURIComponent(en.replace(/'/g, '').replace(/ /g, '_'));
    const [tw, us] = await Promise.all(['tw', 'us'].map((l) => http(`https://poe2db.tw/${l}/${slug}`, { as: 'text', cacheTtlMs: 7 * 864e5 }).catch(() => '')));
    const zh = parse(tw, /移除一條隨機詞綴，且必定為一件\s*稀有\s*物品新增一條詞綴/, /右鍵點擊此物品/);
    const e = parse(us, /Removes a random modifier and augments a\s*Rare\s*item with a new guaranteed modifier/i, /Right click this item/i);
    out.push({ en, zh: x.zh, mods: zh.map((m, i) => ({ slot: m.slot, lines: m.lines, slotEn: e[i]?.slot, linesEn: e[i]?.lines })) });
  }
  writeJson(path.join(DATA, 'dict/alloys.json'), out);
  return out;
}
