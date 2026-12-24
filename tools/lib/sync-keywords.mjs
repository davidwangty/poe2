// Official explanations of every game term (PoE2DB "Keywords", Chinese and English) -> data/dict/keywords.json.
// Used by the mechanics dictionary (gen-keywords.mjs), the explanations that open inside the pages, and names.mjs.
import path from 'node:path';
import { DATA, http, readJson, writeJson } from './core.mjs';

const text = (html) => html.replace(/\r/g, "")
  .replace(/<br\s*\/?>/g, '\n').replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&#0?39;|&apos;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
  .replace(/[ \t]+/g, ' ').replace(/ *\n */g, '\n').replace(/\n{2,}/g, '\n').trim();

export function parseKeywords(html) {
  return [...html.matchAll(/<a href="([^"]*)" class="strong fontinSmallCaps">([\s\S]*?)<\/a><div class="fontinRegular">([\s\S]*?)<\/div><\/div><\/div><\/div>/g)]
    .map((m) => ({ slug: decodeURIComponent(m[1]), name: text(m[2]), text: text(m[3]) }));
}

export async function syncKeywords() {
  const [tw, us] = await Promise.all(['tw', 'us'].map((l) => http(`https://poe2db.tw/${l}/Keywords`, { as: 'text' })));
  const zh = parseKeywords(tw); const en = parseKeywords(us);
  if (!zh.length || zh.length !== en.length || zh.some((x, i) => x.slug !== en[i].slug)) throw new Error(`PoE2DB Keywords: the Chinese (${zh.length}) and English (${en.length}) lists do not match`);
  const seen = new Map(); const out = [];
  zh.forEach((x, i) => {
    if (/DNT|\{/.test(x.name + x.text) || !x.text) return; // unfinished entries
    const n = (seen.get(x.slug) || 0) + 1; seen.set(x.slug, n);
    out.push({ id: x.slug + (n > 1 ? `_${n}` : ''), slug: x.slug, zh: x.name, en: en[i].name, text: x.text, textEn: en[i].text });
  });
  writeJson(path.join(DATA, 'dict/keywords.json'), out);
  return { keywords: out.length, skipped: zh.length - out.length };
}

export const loadKeywords = () => readJson(path.join(DATA, 'dict/keywords.json'));
