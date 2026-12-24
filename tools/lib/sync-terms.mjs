// Official 繁中 <-> English pairs for quests, maps, bosses, NPCs and mechanics, read from the link texts of
// PoE2DB index pages: both languages link to the same page, so the link target pairs the two names.
//   node tools/cli.mjs sync-terms      -> data/dict/terms.json
import path from 'node:path';
import { DATA, http, readJson, writeJson } from './core.mjs';
import { htmlToText } from './sync-db.mjs';

const PAGES = ['Quest', 'Waystones', 'Atlas_Masters', 'Boss', 'Breach', 'Ritual', 'Abyss', 'Expedition', 'Delirium', 'Incursion', 'Tablet', 'Conquerors_of_Wraeclast', 'Stronghold', 'Forgemarks',
  'Trial_of_the_Sekhemas', 'Ultimatum', 'Desecrated_Modifiers', 'Omen', 'Essence', 'Charms', 'Jewels', 'Citadel', 'Strongbox', 'Shrine', 'Monster_Modifiers', 'Liquid_Emotions', 'Catalysts', 'Runeforging', 'Keywords',
  'Act', 'NPC', 'Ascendancy_class', 'Lineage_Supports', 'Forgemasters_Bench', 'Verisium_Anvil', 'Hideout', 'Unique_item', 'Stackable_Currency', 'Waystone',
  'The_Blighted', 'Dark_Mists', 'Restoring_the_Supply', 'Dear_Veronica', 'Pleasure_and_Pain', 'Tribal_Medicine', 'Ancient_Vows', 'Traditions_Toll', 'The_Slithering_Dead', 'The_Edge_of_Oblivion'];
const clean = (s) => s.replace(/<[^>]+>/g, '').replace(/&#39;|&rsquo;/g, "'").replace(/&amp;/g, '&').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();

function links(html) {
  const out = new Map();
  for (const m of html.matchAll(/<a\b[^>]*?href="([^"#?]+)"[^>]*>((?:(?!<\/a>)[\s\S]){1,300}?)<\/a>/g)) {
    if (/^https?:/.test(m[1]) || /<img/.test(m[2])) continue;
    const slug = m[1].split('/').pop(); const text = clean(m[2]);
    if (!slug || !text || text.length > 46) continue;
    if (!out.has(slug)) out.set(slug, new Set()); out.get(slug).add(text);
  }
  return out;
}

// Quest pages name areas and people as plain text; both languages list the same steps in the same order.
function questNames(tw, us) {
  const steps = (html) => {
    const out = new Map(); let cur = null;
    for (const line of htmlToText(html).split('\n').map((l) => l.trim())) {
      const step = line.match(/^(\d{1,3}) (\S.*)$/); const area = line.match(/^Area: ([^,]+?)(?:\s*,.*|\s+NPC:.*)?$/);
      if (step) out.set(step[1], (cur = { text: step[2] })); else if (area && cur && !cur.area) cur.area = area[1].trim();
    }
    return out;
  };
  const a = steps(tw), b = steps(us); const out = [];
  for (const [n, e] of b) {
    const z = a.get(n); if (!z) continue;
    if (z.area && e.area) out.push([e.area, z.area]);
    const who = e.text.match(/^(?:Talk|Speak) (?:to|with) (.+)$/); const zh = z.text.match(/^[和跟與](.+?)(?:交談|對話)$/); if (who && zh) out.push([who[1], zh[1]]);
  }
  return out;
}

export async function syncTerms(pages = PAGES) {
  const file = path.join(DATA, 'dict', 'terms.json');
  const old = readJson(file, []); const map = new Map();
  const add = (en, zh, slug, src) => {
    if (!/^[A-Z0-9'"(]/.test(en) || /DNT|\bUNUSED\b/.test(en + zh) || !/[\u4e00-\u9fff]/.test(zh) || zh === en) return;
    const k = `${en}|${zh}`; if (!map.has(k)) map.set(k, { en, zh, slug, src });
  };
  for (const t of old) if (t.src === 'manual' || pages !== PAGES) map.set(`${t.en}|${t.zh}`, t);
  for (const p of pages) {
    try {
      const [tw, us] = await Promise.all(['tw', 'us'].map((l) => http(`https://poe2db.tw/${l}/${p}`, { as: 'text', cacheTtlMs: 7 * 86400e3 })));
      const a = links(String(tw)), b = links(String(us)); let n = 0;
      for (const [slug, en] of b) {
        const zh = a.get(slug); if (!zh) continue;
        // several texts for one page (e.g. singular and plural): pair them by order
        const E = [...en], Z = [...zh]; for (let i = 0; i < E.length; i++) { const z = Z[i] ?? Z[0]; if (z) { add(E[i], z, decodeURIComponent(slug), p); n++; } }
      }
      for (const [en, zh] of questNames(String(tw), String(us))) { add(en, zh, undefined, p); n++; }
      console.log(`  ${p}: ${n}`);
    } catch (e) { console.log(`  ${p}: skipped (${e.message})`); }
  }
  const list = [...map.values()].sort((x, y) => x.en.localeCompare(y.en) || x.zh.localeCompare(y.zh));
  writeJson(file, list, false);
  return list.length;
}
