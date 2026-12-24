// Sync bilingual item names (bases, uniques, gems, currency) from the open-source
// Exiled-Exchange-2 project (zh-Hant <-> English refName) and gem lists from PoE2DB (tw/us).
import path from 'node:path';
import { DATA, http, writeJson } from './core.mjs';

const EE2 = 'https://raw.githubusercontent.com/Kvan7/Exiled-Exchange-2/master/renderer/public/data';

function ndjson(text) {
  return text.split('\n').filter((l) => l.trim()).map((l) => { try { return JSON.parse(l); } catch { return null; } }).filter(Boolean);
}

export async function syncItems() {
  console.log('  GET Exiled-Exchange-2 cmn-Hant items.ndjson ...');
  const items = ndjson(await http(`${EE2}/cmn-Hant/items.ndjson`, { as: 'text' }));
  const out = items.map((it) => ({
    zh: it.name,
    en: it.refName,
    ns: it.namespace, // GEM, UNIQUE, ITEM, ...
    category: it.craftable?.category ?? it.unique?.base ?? undefined,
    base: it.unique?.base,
    tags: it.tags?.length ? it.tags : undefined,
    gem: it.gem ? true : undefined,
    icon: it.icon,
  }));
  writeJson(path.join(DATA, 'dict', 'items.json'), out);

  console.log('  GET Exiled-Exchange-2 cmn-Hant stats.ndjson ...');
  const stats = ndjson(await http(`${EE2}/cmn-Hant/stats.ndjson`, { as: 'text' }));
  const statOut = stats.map((s) => ({
    en: s.ref,
    zh: s.matchers?.map((m) => m.string).filter(Boolean) ?? [],
    trade: s.trade?.ids ?? undefined,
  }));
  writeJson(path.join(DATA, 'dict', 'item-stats.json'), statOut);

  const byNs = {};
  for (const i of out) byNs[i.ns] = (byNs[i.ns] ?? 0) + 1;
  console.log(`  -> ${out.length} items ${JSON.stringify(byNs)}, ${statOut.length} stat matchers`);
}

// ---------- PoE2DB (poe2db.tw) ----------
const POE2DB = 'https://poe2db.tw';

export function htmlToText(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<style[\s\S]*?<\/style>/gi, '')
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<\/(p|div|tr|li|h\d)>/gi, '\n')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'")
    .replace(/[ \t]+/g, ' ')
    .replace(/\n\s*\n+/g, '\n')
    .trim();
}

/** Extract item links (slug -> name) from a PoE2DB list page. */
function extractLinks(html, lang) {
  const map = new Map();
  const re = new RegExp(`<a[^>]+href="/${lang}/([A-Za-z0-9_%'()\\-]+)"[^>]*>([^<]{1,80})</a>`, 'g');
  for (const m of html.matchAll(re)) {
    const slug = decodeURIComponent(m[1]);
    const name = m[2].trim();
    if (!name || map.has(slug)) continue;
    map.set(slug, name);
  }
  return map;
}

// Navigation/menu slugs to ignore on list pages
const NAV = new Set(['Items', 'Gem', 'Skill_Gems', 'Support_Gems', 'Spirit_Gems', 'Lineage_Supports', 'Modifiers', 'Keywords', 'Desecrated_Modifiers', 'Crafting', 'Quest', 'Ascendancy_class', 'Act', 'Waystones', 'patreon', 'Atlas_Passive_Tree', 'Unique_item', 'Currency', 'Characters']);

export async function syncPoe2db() {
  const pages = {
    skill: 'Skill_Gems',
    support: 'Support_Gems',
    spirit: 'Spirit_Gems',
    lineage: 'Lineage_Supports',
    ascendancy: 'Ascendancy_class',
  };
  const result = {};
  for (const [kind, page] of Object.entries(pages)) {
    try {
      process.stdout.write(`  GET poe2db ${page} (tw+us) ... `);
      const tw = extractLinks(await http(`${POE2DB}/tw/${page}`, { as: 'text', cacheTtlMs: 6 * 3600e3 }), 'tw');
      const us = extractLinks(await http(`${POE2DB}/us/${page}`, { as: 'text', cacheTtlMs: 6 * 3600e3 }), 'us');
      const rows = [];
      for (const [slug, zh] of tw) {
        if (NAV.has(slug)) continue;
        const en = us.get(slug);
        if (!en) continue;
        rows.push({ slug, zh, en, url: `${POE2DB}/tw/${slug}` });
      }
      result[kind] = rows;
      console.log(rows.length);
    } catch (e) {
      console.log('FAILED ' + e.message);
    }
  }
  writeJson(path.join(DATA, 'dict', 'poe2db-index.json'), result);
  return result;
}

/** Fetch one PoE2DB page (tw + us) as plain text, for KB research. */
export async function fetchPoe2dbPage(slug) {
  const [tw, us] = await Promise.all([
    http(`${POE2DB}/tw/${slug}`, { as: 'text', cacheTtlMs: 6 * 3600e3 }),
    http(`${POE2DB}/us/${slug}`, { as: 'text', cacheTtlMs: 6 * 3600e3 }),
  ]);
  const meta = (html) => ({
    title: html.match(/<title>([^<]*)/)?.[1]?.split(' - ')[0]?.trim(),
    desc: html.match(/<meta property="og:description" content="([^"]*)"/)?.[1],
  });
  const body = (html) => {
    const main = html.match(/<div[^>]+class="[^"]*tab-content[^"]*"[\s\S]*/)?.[0] ?? html;
    return htmlToText(main).replace(/^[\s\S]*?\n[ \t]*TR Turkish[ \t]*\n/, '').slice(0, 20000); // drop the site menu when the page has no tabs
  };
  const page = { slug, tw: { ...meta(tw), text: body(tw) }, us: { ...meta(us), text: body(us) } };
  // passive pages have no name in <title>: the official Chinese name is the first text line, the English one is the slug
  if (!/[\u4e00-\u9fff]/.test(page.tw.title ?? '')) page.tw.title = page.tw.text.split('\n').map((l) => l.trim()).find((l) => /[\u4e00-\u9fff]/.test(l) && l.length < 24)?.replace(/ \S+ \/\d+$/, '') || page.tw.title;
  if (/_/.test(page.us.title ?? '') || !page.us.title) page.us.title = slug.replace(/_/g, ' ');
  return page;
}

