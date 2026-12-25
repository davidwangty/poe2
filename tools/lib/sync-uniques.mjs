// Every unique item with its base, requirements and official modifiers in Chinese and English (PoE2DB) -> data/dict/uniques.json.
import path from 'node:path';
import { DATA, http, readJson, writeJson } from './core.mjs';
import { UNIQUE_FIXES, applyFixes } from './zh-fixes.mjs';

const text = (h) => h.replace(/<br\s*\/?>/g, ' ').replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&#0?39;/g, "'").replace(/&quot;/g, '"').replace(/\[[^\]|]*\|([^\]]+)\]/g, '$1').replace(/\s+/g, ' ').trim();

export function parseUniques(html) {
  return html.split('<div class="d-flex border-top rounded">').slice(1).map((h) => {
    const slug = h.match(/<a class="UniqueItem"[^>]* href="\/\w+\/([^"]+)"/)?.[1]; const name = h.match(/<span class="uniqueName">([\s\S]*?)<\/span>/)?.[1]; if (!slug || !name) return null;
    const kind = text(h.match(/<\/a><\/div><div>([^<]*)<\/div>/)?.[1] || ''); const mods = []; const implicit = []; let req = '';
    for (const [, cls, body] of h.matchAll(/<div class="(requirements|implicitMod|explicitMod)"[^>]*>([\s\S]*?)<\/div>/g)) { if (/class="secondary collapse"/.test(body)) continue; const t = text(body); if (!t) continue; if (cls === 'requirements') req = t.replace(/^[^:：]+[:：]\s*/, ''); else (cls === 'implicitMod' ? implicit : mods).push(t); }
    return { slug: decodeURIComponent(slug), name: text(name), base: text(h.match(/<span class="uniqueTypeLine">([\s\S]*?)<\/span>/)?.[1] || ''), kind, req, implicit, mods };
  }).filter(Boolean);
}

export async function syncUniques({ log = console.log } = {}) {
  const [tw, us] = await Promise.all(['tw', 'us'].map((l) => http(`https://poe2db.tw/${l}/Unique_item`, { as: 'text', cacheTtlMs: 6 * 3600e3 })));
  const en = new Map(parseUniques(us).map((x) => [x.slug, x])); const seen = new Set(); const out = [];
  for (const z of parseUniques(tw)) {
    const e = en.get(z.slug); if (!e || seen.has(z.slug) || /DNT/.test(z.name + e.name) || (!/[\u4e00-\u9fff]/.test(z.base + z.mods.join('')))) continue; // not translated yet: still a draft
    seen.add(z.slug);
    out.push({ slug: z.slug, zh: z.name, en: e.name, baseZh: z.base, baseEn: e.base, kind: z.kind, req: z.req, implicit: z.implicit, mods: z.mods, modsEn: e.mods });
  }
  out.sort((a, b) => a.en.localeCompare(b.en));
  for (const s of applyFixes(out, UNIQUE_FIXES, (u) => [u.mods])) log('  zh-fixes.mjs: not needed any more: ' + s);
  writeJson(path.join(DATA, 'dict/uniques.json'), out);
  return { uniques: out.length };
}

export const loadUniques = () => readJson(path.join(DATA, 'dict/uniques.json'));
