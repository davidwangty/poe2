// Atlas passive trees from PoE2DB: node positions (data_us/data_tw.json) plus what those files leave out —
// the area level a node works from and the boss or quest that unlocks it, which only the node's own page shows.
// Writes data/tree/atlas-1.0-{en,tw}.json and data/tree/atlas-nodes.json.
import path from 'node:path';
import { DATA, http, readJson, writeJson } from './core.mjs';

const TREE = 'https://poe2db.tw/data/atlas-skill-tree/1.0';
const DAY = 864e5;
export const atlasSlug = (en) => en.replace(/['’]/g, '').replace(/ /g, '_');
const text = (html) => html
  .replace(/<br\s*\/?>/g, ' / ').replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&#0?39;|&apos;/g, "'").replace(/&quot;/g, '"')
  .replace(/\s+/g, ' ').trim();

/** The card of one node. A page lists every node with that name, old ones too; the row "PassiveSkillsHash" tells them apart. */
export function parseNodeCard(html, id) {
  const cards = html.split('newItemPopup').slice(1);
  const card = id ? cards.find((c) => new RegExp(`PassiveSkillsHash\\s*(?:<[^>]*>\\s*)*${id}\\b`).test(c)) : cards[0] || html;
  if (!card) return null;
  const props = [...card.matchAll(/<div class="property">([\s\S]*?)<\/div>/g)].map((m) => text(m[1]));
  const stats = [...card.matchAll(/<div class="(?:implicitMod|explicitMod)">([\s\S]*?)<\/div>/g)].map((m) => text(m[1])).filter(Boolean);
  const level = props.map((p) => p.match(/(?:等級\s*|level\s*)(\d+)/i)).find(Boolean);
  const needs = props.filter((p) => /^(需要|Requires)/.test(p));
  return { minLevel: level ? +level[1] : 0, needs, stats };
}

export async function syncAtlas({ delay = 1100, log = console.log } = {}) {
  const [en, tw] = await Promise.all([http(`${TREE}/data_us.json`), http(`${TREE}/data_tw.json`)]);
  writeJson(path.join(DATA, 'tree/atlas-1.0-en.json'), en);
  writeJson(path.join(DATA, 'tree/atlas-1.0-tw.json'), tw);
  const out = {}; const missing = []; const numbers = (list) => (list || []).join(' ').match(/\d+(?:\.\d+)?/g)?.sort().join() || '';
  const list = Object.entries(en.nodes).filter(([, n]) => n.name && (n.isNotable || n.isKeystone || n.variantEffects?.length || /^Atlas\w+Unique/.test(n.id)) && !/DNT/.test(tw.nodes[n.skill]?.name || ''));
  let i = 0; const hover = {};
  const page = async (url) => {
    const t = Date.now(); const body = await http(url, { as: 'text', cacheTtlMs: 7 * DAY });
    if (Date.now() - t > 60) await new Promise((r) => setTimeout(r, delay)); // pages from the cache need no pause
    return body;
  };
  for (const [id, n] of list) {
    const slug = atlasSlug(n.name); const got = {};
    for (const lang of ['tw', 'us']) {
      try {
        // Names with ! ? or … have no page of their own; the tree on every other node page links their card.
        if (!/^[\w\-,.()]+$/.test(slug) && hover[lang]?.[id]) got[lang] = parseNodeCard(await page(hover[lang][id]));
        else {
          const url = `https://poe2db.tw/${lang}/${encodeURIComponent(slug)}`; const html = await page(url);
          const cards = [...html.matchAll(/id="n(\d+)" data-hover="([^"]+)"/g)];
          if (!hover[lang] && cards.length) hover[lang] = Object.fromEntries(cards.map((m) => [m[1], new URL(m[2].replace(/&amp;/g, '&'), `https://poe2db.tw/${lang}/hover`).href])); // English links are only "?s=…"
          got[lang] = parseNodeCard(html, id);
        }
      } catch (e) { got[lang] = null; if (!/404/.test(e.message)) log(`  ! ${slug} ${lang}: ${e.message}`); }
    }
    if (!got.tw && !got.us) { missing.push(`${n.name} (${id})`); continue; }
    out[id] = { en: n.name, zh: tw.nodes[id]?.name || '', key: n.id, minLevel: (got.tw || got.us).minLevel, needs: got.tw?.needs?.[0] || '', needsEn: got.us?.needs?.[0] || '', stats: got.tw?.stats || [], statsEn: got.us?.stats || [] };
    if (numbers(out[id].stats) !== numbers(out[id].statsEn)) log(`  ? ${n.name} (${id}): the Chinese and English effects have different numbers`);
    if (++i % 20 === 0) log(`  ${i}/${list.length}`);
  }
  writeJson(path.join(DATA, 'tree/atlas-nodes.json'), { source: 'https://poe2db.tw/tw/<Node_Name>', fetched: new Date().toISOString().slice(0, 10), nodes: out });
  return { nodes: Object.keys(out).length, missing };
}

export const loadAtlasNodes = () => readJson(path.join(DATA, 'tree/atlas-nodes.json')).nodes;
