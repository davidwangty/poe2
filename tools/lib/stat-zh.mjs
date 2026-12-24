// Official English stat line → official zh-TW line, using the Trade2 stat templates (data/dict/trade-stats.json).
// "10% increased Attack Damage" → "增加10%攻擊傷害". Returns null when Trade2 has no such template.
import path from 'node:path';
import { DATA, readJson } from './core.mjs';

const NUM = /[+-]?\d+(?:\.\d+)?/g;
const key = (s) => s.replace(NUM, '#').replace(/\+/g, '').replace(/\s+/g, ' ').trim().toLowerCase();
let table;
function load() {
  table = new Map();
  for (const s of readJson(path.join(DATA, 'dict', 'trade-stats.json'))) if (s.en && s.zh && !table.has(key(s.en))) table.set(key(s.en), s.zh);
}
// tree wording that Trade2 has only with the opposite word or in a slightly different form; every zh text checked on PoE2DB
const SWAP = [[/\breduced\b/i, 'increased', /增加/, '減少'], [/\bless\b/i, 'more', /更多/, '更少']];

// passive-only lines; wording copied from the PoE2DB zh-TW page of the notable in the comment. {1} {2} = numbers in English order
const EXTRA = Object.entries({
  '#% increased Parry Hit Area of Effect': '增加{1}%招架擊中的範圍效果', // Reverberating Parry
  '#% increased Evasion Rating if you have Hit an Enemy Recently': '若你近期擊中過一名敵人，增加{1}%閃避', // Agile Succession
  '#% increased Frenzy Charge Duration': '增加{1}%狂怒球持續時間',
  'Enemies Blinded by you have #% reduced Critical Hit Chance': '被你致盲的敵人減少{1}%暴擊率', // Frantic Swings
  '#% increased Damage with Hits against Blinded Enemies': '增加{1}%對被致盲敵人的擊中傷害', // Disorientation
  "#% increased Damage if you've consumed a Frenzy Charge in the past # seconds": '若你在過去{2}秒內消耗了一顆狂怒球，增加{1}%傷害', // Frenetic
  "#% increased Skill Speed if you've consumed a Frenzy Charge in the past # seconds": '若你在過去{2}秒內消耗了一顆狂怒球，增加{1}%技能速度', // Combat Prowess
  '#% increased Attack Damage while on Full Life': '滿血時增加{1}%攻擊傷害', // Killer Instinct
  '#% increased Attack Damage while on Low Life': '貧血時增加{1}%攻擊傷害', // Killer Instinct
}).map(([en, zh]) => [key(en), zh]);

export function statZh(line) {
  if (!table) load();
  const nums = (line.match(NUM) || []);
  const own = EXTRA.find(([k]) => k === key(line));
  if (own) return own[1].replace(/\{(\d)\}/g, (_, i) => nums[i - 1]);
  const fill = (zh) => { let i = 0; return zh.replace(/[+-]?#/g, (m) => { const n = nums[i++] ?? '#'; return m === '#' && /^\+/.test(n) && !/^\+/.test(zh) ? n : n; }); };
  let zh = table.get(key(line));
  if (!zh) for (const [re, to, zre, zto] of SWAP) if (re.test(line)) { const t = table.get(key(line.replace(re, to))); if (t && zre.test(t)) zh = t.replace(zre, zto); }
  return zh && (zh.match(/#/g) || []).length === nums.length ? fill(zh) : null;
}
/** every line in zh where an official template exists, otherwise the official English text */
export const statsZh = (lines) => lines.flatMap((l) => String(l).split('\n')).map((l) => statZh(l) ?? l);
