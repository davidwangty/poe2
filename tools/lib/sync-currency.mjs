// Official description of every currency, omen, essence, catalyst, emotion, rune, soul core, tablet and key
// in Chinese and English (PoE2DB lists) -> data/dict/currency.json. Used for the cards that open on item names.
import path from 'node:path';
import { DATA, http, readJson, writeJson } from './core.mjs';
import { CURRENCY_FIXES, applyFixes } from './zh-fixes.mjs';

// page -> kind shown on the card; the first page that has an item decides
const PAGES = { Stackable_Currency: '通貨', Omen: '預兆', Augment: '鑲嵌物', Tablet: '碑牌', Pinnacle_Keys: '頭目鑰匙', Map_Fragments: '地圖碎片', Trial_Coins: '試煉門票', Vault_Keys: '寶庫鑰匙', Currency: '通貨', Catalysts: '催化劑' };
const text = (h) => h.replace(/<br\s*\/?>\s*/g, '\n').replace(/<[^>]+>/g, '').replace(/&nbsp;?/g, ' ').replace(/&amp;/g, '&').replace(/&#0?39;/g, "'").replace(/&quot;/g, '"').replace(/\[[^\]|]*\|([^\]]+)\]/g, '$1').replace(/[ \t]+/g, ' ').replace(/ *\n */g, '\n').trim();

/** One box of text: a line break inside a sentence is only layout; "紅寶石 前綴: …" and the text after a full stop start a new line. */
const sentences = (t) => t.split('\n').filter(Boolean).reduce((a, l) => { const p = a[a.length - 1]; if (p && !/[:：]/.test(p + l) && !/[。.]$/.test(p)) a[a.length - 1] = p + (/[a-z,]$/i.test(p) ? ' ' : '') + l; else a.push(l); return a; }, []);

export function parseItems(html) {
  return html.split('<div class="d-flex border-top rounded">').slice(1).map((h) => {
    const m = h.match(/<div class="flex-grow-1 ms-2">\s*<a class="([^"]*)"[^>]*? href="(?:\/\w+\/)?([^"]+)"[^>]*>([\s\S]*?)<\/a>/); if (!m) return null; const name = text(m[3]); if (!name) return null;
    const props = {}; const lines = [];
    for (const [, cls, body] of h.slice(m.index + m[0].length).matchAll(/<div class="(property|requirements|implicitMod|explicitMod|secDescrText|descrText|bondedMod|runeMod)"[^>]*>([\s\S]*?)<\/div>/g)) {
      if (/class="secondary collapse"/.test(body)) continue; const t = text(body); if (!t) continue; const p = cls === 'property' && t.match(/^([^:：\n]{1,24})[:：]\s*(.+)$/); if (p) props[p[1].trim()] = p[2].trim(); else if (cls === 'requirements') props['需求'] = t.replace(/^[^:：]+[:：]\s*/, ''); else lines.push(...sentences(t));
    }
    return { slug: decodeURIComponent(m[2]), cls: m[1], name, props, lines };
  }).filter(Boolean);
}

export async function syncCurrency({ log = () => {} } = {}) {
  const out = new Map();
  for (const [page, kind] of Object.entries(PAGES)) {
    const [tw, us] = [await http(`https://poe2db.tw/tw/${page}`, { as: 'text', cacheTtlMs: 864e5 }), await http(`https://poe2db.tw/us/${page}`, { as: 'text', cacheTtlMs: 864e5 })];
    const en = new Map(parseItems(us).map((x) => [x.slug, x])); let n = 0;
    for (const z of parseItems(tw)) {
      const e = en.get(z.slug); if (!e || out.has(z.slug) || /DNT/.test(z.name + e.name) || !/[\u4e00-\u9fff]/.test(z.name) || !z.lines.length) continue; n++;
      out.set(z.slug, { slug: z.slug, zh: z.name, en: e.name, kind, props: z.props, lines: z.lines, linesEn: e.lines });
    }
    log(`  ${page}: ${n}`);
  }
  const list = [...out.values()].sort((a, b) => a.en.localeCompare(b.en)); for (const s of applyFixes(list, CURRENCY_FIXES, (c) => [c.lines])) log('  zh-fixes.mjs: not needed any more: ' + s); writeJson(path.join(DATA, 'dict/currency.json'), list);
  return { items: list.length };
}

export const loadCurrency = () => readJson(path.join(DATA, 'dict/currency.json'));
