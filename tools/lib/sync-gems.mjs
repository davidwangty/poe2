// Every skill, spirit and support gem with its official Chinese card (PoE2DB) -> data/dict/gems.json.
// Used for the cards that open on gem names in the pages, the gem list page and for checking numbers in guides.
// About 1,270 cards: the first run takes some 20 minutes, later runs read the disk cache for a few days.
import path from 'node:path';
import { DATA, http, readJson, writeJson } from './core.mjs';
import { GEM_FIXES, applyFixes } from './zh-fixes.mjs';

const LISTS = { Skill_Gems: 'skill', Spirit_Gems: 'spirit', Support_Gems: 'support', Lineage_Supports: 'lineage' };
const ATTR = { gem_red: 'str', gem_green: 'dex', gem_blue: 'int' };
const text = (h) => h.replace(/<br\s*\/?>/g, '\n').replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&#0?39;/g, "'").replace(/&quot;/g, '"')
  .replace(/\[[^\]|]*\|([^\]]+)\]/g, '$1').replace(/[ \t]+/g, ' ').replace(/ *\n */g, '\n').trim();
const oneLine = (h) => text(h).replace(/\n+/g, ' ');

/** One gem card -> { zh, en, type, tags, tier, ilvl, category, cost, reserve, levels, needs, desc, parts:[{name, props, stats}], quality } */
export function parseGemCard(html) {
  const zh = text(html.match(/<div class="itemName">\s*<span class="lc">([\s\S]*?)<\/span>\s*<\/div>/)?.[1] || ''); if (!zh) return null;
  const type = text(html.match(/<div class="itemName typeLine">\s*<span class="lc">([\s\S]*?)<\/span>\s*<\/div>/)?.[1] || '');
  const en = text(html.match(/<div class="default fst-italic">[\s\S]*?<\/div>\s*<div>([\s\S]*?)<\/div>/)?.[1] || '');
  const card = { zh, en, type, tags: [], props: {}, needs: [], desc: '', parts: [], quality: [] }; let part = null; const cur = () => part || (card.parts.push((part = { name: '', stats: [] })), part);
  const re = /<div class="(property|requirements|secDescrText|explicitMod|hybridProperty|qualityMod|secondaryQualityMod)"[^>]*>([\s\S]*?)<\/div>|<span class="ItemType[^"]*">([\s\S]*?)<\/span>/g;
  for (const [, cls, body, head] of html.matchAll(re)) {
    if (head !== undefined) { part = { name: text(head), stats: [] }; card.parts.push(part); continue; }
    if (/class="secondary collapse"/.test(body)) continue; const t = oneLine(body); if (!t || (/_/.test(t) && !/[\u4e00-\u9fff]/.test(t))) continue; // raw stat ids such as leech_life_equal_to_%
    if (cls === 'property') { const m = t.match(/^([^:：]{1,12})[:：]\s*(.+)$/); if (m) card.props[m[1].trim()] = m[2].trim(); else card.tags = t.split(/\s*,\s*/); }
    else if (cls === 'requirements') card.needs.push(t.replace(/^(輔助需求|需求)\s*[:：]\s*/, (_, k) => (k === '輔助需求' ? '輔助需求 ' : '')));
    else if (cls === 'secDescrText') card.desc = (card.desc ? card.desc + '\n' : '') + text(body);
    else if (cls === 'explicitMod') cur().stats.push(t);
    else if (cls === 'hybridProperty') cur().stats.push(t);
    else card.quality.push(t);
  }
  card.parts = card.parts.filter((p) => p.stats.length);
  const lv = card.props['階級']?.match(/^(\d+)(?:\s*\(物品等級 (\d+)\))?/); if (lv) { card.tier = +lv[1]; if (lv[2]) card.ilvl = +lv[2]; }
  return card;
}

export const gemLines = (c) => { if (!c.parts.length) c.parts.push({ name: '', stats: [] }); return c.parts.map((p) => p.stats); };
const plain = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, '');
export async function syncGems({ log = console.log } = {}) {
  const todo = new Map();
  for (const [page, kind] of Object.entries(LISTS)) {
    const h = await http(`https://poe2db.tw/tw/${page}`, { as: 'text', cacheTtlMs: 864e5 });
    for (const [, cls, hover, slug, name] of h.matchAll(/<a class="(gem_\w+|gemitem)" data-hover="([^"]+)" href="\/tw\/([^"]+)">([^<]+)<\/a>/g)) {
      const id = decodeURIComponent(slug); const old = todo.get(id);
      if (!old || kind === 'spirit' || kind === 'lineage') todo.set(id, { slug: id, kind, attr: ATTR[cls] || old?.attr || '', name: text(name), hover: hover.replace(/&amp;/g, '&') });
    }
  }
  // Skills that an ascendancy node gives when you pick one of its choices (Cadigan's Masterwork, Covenant of Beidat…) are on no list:
  // the names come from the official tree export, the card from the page of the skill.
  const known = new Set([...todo.keys()].map(plain)); const tree = await http('https://raw.githubusercontent.com/grindinggear/poe2-skilltree-export/main/data.json', { cacheTtlMs: 12 * 3600e3 });
  for (const node of Object.values(tree.nodes)) for (const s of node.ascendancyId ? [node, ...(node.variantEffects ?? [])] : []) {
    const en = s.grantedSkill?.typeLine; if (!en || known.has(plain(en))) continue; known.add(plain(en));
    const id = en.replace(/['’]/g, '').replace(/ /g, '_'); todo.set(id, { slug: id, kind: 'skill', attr: '', name: en, hover: `https://poe2db.tw/tw/${id}` });
  }
  const out = []; const bad = []; let n = 0;
  for (const g of todo.values()) {
    if (++n % 100 === 0) log(`  ${n} / ${todo.size}`);
    try {
      const card = parseGemCard(await http(/^https?:/.test(g.hover) ? g.hover : 'https://poe2db.tw/tw/hover' + g.hover, { as: 'text', cacheTtlMs: 5 * 864e5 }));
      if (!card || /DNT/.test(card.zh + card.en)) { bad.push(g.slug); continue; }
      const { slug, kind, attr } = g; out.push({ slug, kind, attr, ...card, en: card.en || card.zh });
    } catch (e) { bad.push(`${g.slug} (${e.message})`); }
  }
  for (const s of applyFixes(out, GEM_FIXES, gemLines)) log('  zh-fixes.mjs: not needed any more: ' + s);
  out.sort((a, b) => a.kind.localeCompare(b.kind) || a.en.localeCompare(b.en));
  writeJson(path.join(DATA, 'dict/gems.json'), out);
  return { gems: out.length, bad };
}

export const loadGems = () => readJson(path.join(DATA, 'dict/gems.json'));
