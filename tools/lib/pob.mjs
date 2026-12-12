// Path of Building (PoE2) import: pobb.in links, poe.ninja/pastebin raw codes, or raw export strings.
// Decodes the build, translates gems/uniques to 繁體中文, and writes a markdown build note.
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { KB, DATA, http, writeText, writeJson } from './core.mjs';
import { bi, toZh } from './dict.mjs';

export async function resolveCode(input) {
  input = input.trim();
  let m;
  if ((m = input.match(/pobb\.in\/(?:u\/[^/]+\/)?([A-Za-z0-9_-]+)/))) return (await http(`https://pobb.in/${m[1]}/raw`, { as: 'text' })).trim();
  if ((m = input.match(/pastebin\.com\/(?:raw\/)?([A-Za-z0-9]+)/))) return (await http(`https://pastebin.com/raw/${m[1]}`, { as: 'text' })).trim();
  if (/^https?:\/\//.test(input)) return (await http(input, { as: 'text' })).trim();
  return input;
}

export function decodeCode(code) {
  const b64 = code.replace(/-/g, '+').replace(/_/g, '/');
  return zlib.inflateSync(Buffer.from(b64, 'base64')).toString('utf8');
}

const attr = (tag, name) => tag.match(new RegExp(`\\b${name}="([^"]*)"`))?.[1];
const unesc = (s) => (s ?? '').replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');

export function parseBuild(xml) {
  const buildTag = xml.match(/<Build\b[^>]*>/)?.[0] ?? '';
  const build = {
    level: attr(buildTag, 'level'),
    className: attr(buildTag, 'className'),
    ascendancy: attr(buildTag, 'ascendClassName'),
    mainSocketGroup: attr(buildTag, 'mainSocketGroup'),
  };
  const playerStats = {};
  for (const m of xml.matchAll(/<PlayerStat\b[^>]*stat="([^"]+)"[^>]*value="([^"]+)"/g)) playerStats[m[1]] = Number(m[2]);

  const skills = [];
  for (const m of xml.matchAll(/<Skill\b([^>]*)>([\s\S]*?)<\/Skill>/g)) {
    const gems = [...m[2].matchAll(/<Gem\b[^>]*>/g)].map((g) => ({
      name: unesc(attr(g[0], 'nameSpec')) || attr(g[0], 'skillId'),
      level: attr(g[0], 'level'),
      quality: attr(g[0], 'quality'),
      enabled: attr(g[0], 'enabled') !== 'false',
    }));
    if (gems.length) skills.push({ label: unesc(attr(m[1], 'label')), slot: attr(m[1], 'slot'), enabled: attr(m[1], 'enabled') !== 'false', gems });
  }

  const items = {};
  for (const m of xml.matchAll(/<Item\b([^>]*)>([\s\S]*?)<\/Item>/g)) {
    const id = attr(m[1], 'id');
    const lines = unesc(m[2]).split('\n').map((l) => l.trim()).filter(Boolean);
    const rarity = lines.find((l) => l.startsWith('Rarity:'))?.split(':')[1]?.trim();
    const idx = lines.findIndex((l) => l.startsWith('Rarity:'));
    const name = lines[idx + 1];
    const base = rarity === 'UNIQUE' || rarity === 'RARE' ? lines[idx + 2] : null;
    const mods = lines.filter((l) => !/^(Rarity|Unique ID|Item Level|Quality|Sockets|LevelReq|Implicits|Requires|Rune|Selected|Catalyst|Radius|Limited|Prefix|Suffix|Crafted|Corrupted|Armour|Evasion|Energy Shield|Ward|Spirit):/i.test(l) && !/^\{/.test(l)).slice(idx + 3, idx + 15);
    items[id] = { rarity, name, base, mods };
  }
  const slots = [];
  for (const m of xml.matchAll(/<Slot\b[^>]*>/g)) {
    const itemId = attr(m[0], 'itemId');
    if (itemId && itemId !== '0' && items[itemId]) slots.push({ slot: attr(m[0], 'name'), ...items[itemId] });
  }
  const specTag = xml.match(/<Spec\b[^>]*>/)?.[0] ?? '';
  const treeNodes = (attr(specTag, 'nodes') ?? '').split(',').filter(Boolean);
  const notes = unesc(xml.match(/<Notes>([\s\S]*?)<\/Notes>/)?.[1] ?? '').trim();
  return { build, playerStats, skills, slots, treeNodes, treeVersion: attr(specTag, 'treeVersion'), notes };
}

export function buildToMarkdown(b, source) {
  const zhClass = { Warrior: '戰士', Ranger: '遊俠', Huntress: '女獵人', Sorceress: '女術者', Mercenary: '傭兵', Monk: '僧侶', Druid: '德魯伊', Witch: '女巫', Shadow: '暗影刺客', Duelist: '決鬥者' };
  // Map passive node ids -> names using the synced tree.
  let nodeNames = new Map();
  try {
    for (const f of ['keystones', 'notables', 'ascendancy-nodes']) {
      const arr = JSON.parse(fs.readFileSync(path.join(DATA, 'tree', `${f}.json`), 'utf8'));
      for (const n of arr) nodeNames.set(String(n.id), { name: n.name, kind: f });
    }
  } catch { /* tree not synced */ }
  const ps = b.playerStats;
  let md = `# ${b.build.ascendancy || b.build.className} Lv${b.build.level}\n\n`;
  md += `- 職業 Class: ${toZh(b.build.className) ?? zhClass[b.build.className] ?? ''} ${b.build.className} / 昇華 Ascendancy: ${b.build.ascendancy ? bi(b.build.ascendancy) : '-'}\n`;
  md += `- 來源 Source: ${source}\n- 匯入日期: ${new Date().toISOString().slice(0, 10)}\n\n`;
  const keyStats = ['Life', 'EnergyShield', 'Mana', 'Spirit', 'Armour', 'Evasion', 'FireResist', 'ColdResist', 'LightningResist', 'ChaosResist', 'TotalDPS', 'CombinedDPS', 'FullDPS'];
  const shown = keyStats.filter((k) => ps[k] != null);
  if (shown.length) md += `## 數值 Stats\n\n` + shown.map((k) => `- ${k}: ${Math.round(ps[k]).toLocaleString()}`).join('\n') + '\n\n';
  md += `## 技能連結 Skills\n\n`;
  for (const s of b.skills) {
    if (!s.enabled) continue;
    md += `- **${s.label || s.gems[0]?.name}**${s.slot ? ` (${s.slot})` : ''}: ` + s.gems.map((g) => `${bi(g.name)}${g.level ? ' L' + g.level : ''}`).join(' + ') + '\n';
  }
  md += `\n## 裝備 Gear\n\n`;
  for (const it of b.slots) {
    const zhName = it.rarity === 'UNIQUE' ? toZh(it.name) : null;
    md += `- **${it.slot}**: ${zhName ? zhName + ' ' : ''}${it.name}${it.base ? ` — ${bi(it.base)}` : ''} _(${it.rarity ?? ''})_\n`;
  }
  const keyNodes = b.treeNodes.map((id) => nodeNames.get(id)).filter(Boolean);
  if (keyNodes.length) {
    md += `\n## 重要天賦 Key Passives\n\n`;
    for (const k of ['keystones', 'ascendancy-nodes', 'notables']) {
      const list = keyNodes.filter((n) => n.kind === k).map((n) => n.name);
      if (list.length) md += `- **${k}**: ${list.join(', ')}\n`;
    }
  }
  md += `\n- 天賦點數 Allocated nodes: ${b.treeNodes.length}${b.treeVersion ? ` (tree ${b.treeVersion})` : ''}\n`;
  if (b.notes) md += `\n## 作者備註 Notes\n\n${b.notes.replace(/\^x?[0-9A-Fa-f]{1,6}/g, '').slice(0, 4000)}\n`;
  return md;
}

export async function importBuild(input, name) {
  const code = await resolveCode(input);
  const xml = decodeCode(code);
  const parsed = parseBuild(xml);
  const slug = (name || `${parsed.build.ascendancy || parsed.build.className}-lv${parsed.build.level}-${Date.now().toString(36)}`).replace(/[^\w\u3400-\u9fff-]+/g, '-');
  const md = buildToMarkdown(parsed, /^https?:/.test(input) ? input : 'PoB code');
  writeText(path.join(KB, '06-builds', 'imported', `${slug}.md`), md);
  writeJson(path.join(DATA, 'builds', `${slug}.json`), { source: input.startsWith('http') ? input : null, code, parsed });
  return { slug, parsed, md };
}
