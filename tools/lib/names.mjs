// Official bilingual names (繁中 <-> English) with a type and a PoE2DB link, for colouring and checking pages.
import fs from 'node:fs';
import path from 'node:path';

const PAIR = /([\u4e00-\u9fff][\u4e00-\u9fff・．·：0-9A-Za-z ]{0,18}?)\s*[（(]\s*([A-Z][A-Za-zÀ-ÿ'’,:&; \-]{1,44}?)\s*[)）]/g;
export const norm = (s) => String(s).toLowerCase().replace(/&#39;|’/g, "'").trim();
const dbSlug = (en) => encodeURI(String(en || '').replace(/['’]/g, '').replace(/ /g, '_')).replace(/,/g, '%2C').replace(/:/g, '%3A');

export function loadNames(root) {
  const read = (p) => JSON.parse(fs.readFileSync(path.join(root, p), 'utf8'));
  const map = new Map(); // en -> { zh:Set, type, slug }
  const rank = { support: 9, lineage: 9, spirit: 8, skill: 7, unique: 6, notable: 5, asc: 5, atlas: 4, item: 3, term: 1 };
  const add = (en, zh, type, slug) => {
    if (!en) return; const k = norm(en); let e = map.get(k); if (!e) map.set(k, (e = { en, zh: new Set(), type: 'term' }));
    if (zh) e.zh.add(zh); if ((rank[type] || 0) > (rank[e.type] || 0)) e.type = type; if (slug && !e.slug) e.slug = slug;
  };
  const idx = read('data/dict/poe2db-index.json');
  const TYPE = { skill: 'skill', support: 'support', spirit: 'spirit', lineage: 'lineage', ascendancy: 'asc' };
  for (const [cat, arr] of Object.entries(idx)) if (Array.isArray(arr)) for (const x of arr) add(x.en, x.zh, TYPE[cat] || 'item', x.slug);
  for (const x of read('data/dict/items.json')) {
    const type = x.ns === 'UNIQUE' ? 'unique' : x.ns === 'GEM' ? (/Support/i.test(x.category || '') ? 'support' : 'skill') : 'item';
    if (!/DNT/.test(x.en || '')) add(x.en, x.zh, type, type === 'unique' || type === 'item' ? dbSlug(x.en) : undefined);
  }
  for (const f of ['notables', 'keystones']) for (const x of read(`data/tree/${f}.json`)) add(x.name, '', 'notable', dbSlug(x.name));
  for (const x of read('data/tree/ascendancy-nodes.json')) add(x.name, '', 'asc', dbSlug(x.name));
  for (const c of Object.values(read('data/tree/class-overrides.json'))) for (const x of Object.values(c)) add(x.name, '', 'notable', dbSlug(x.name));
  for (const s of read('data/dict/trade-stats.json')) if (s.zh && /^Allocates /.test(s.en || '')) add(s.en.slice(10), s.zh.replace(/^配置/, '').trim(), 'notable', dbSlug(s.en.slice(10)));
  // Atlas tree: node names, and the [Key|word] keywords that both language files share
  const tw = read('data/tree/atlas-1.0-tw.json').nodes; const en = read('data/tree/atlas-1.0-en.json').nodes; const kw = (n) => (n.stats || []).flatMap((x) => [...x.matchAll(/\[(\w+)\|([^\]]+)\]/g)].map((m) => [m[1], m[2]]));
  for (const [id, n] of Object.entries(en)) if (n.name && tw[id]?.name) {
    add(n.name, tw[id].name, 'atlas', dbSlug(n.name));
    const a = new Map(kw(tw[id])); for (const [k, w] of kw(n)) if (a.has(k) && /^[A-Z]/.test(w)) add(w, a.get(k), 'term');
  }
  // currency names from the price snapshot and alloys (both official item names)
  const eco = path.join(root, 'data/economy'); for (const d of fs.existsSync(eco) ? fs.readdirSync(eco) : []) { const p = `data/economy/${d}/latest.json`; if (fs.existsSync(path.join(root, p))) for (const l of Object.values(read(p).types || {})) for (const x of l) if (x.zh) add(x.en || x.name, x.zh, 'item', dbSlug(x.en || x.name)); }
  // runes, soul cores and idols (crafting.json) and names checked by hand (effects-zh.json)
  if (fs.existsSync(path.join(root, 'data/dict/crafting.json'))) for (const x of read('data/dict/crafting.json').augments || []) add(x.en, x.zh, 'item', dbSlug(x.en));
  if (fs.existsSync(path.join(root, 'data/dict/effects-zh.json'))) for (const [en, zh] of Object.entries(read('data/dict/effects-zh.json').names || {})) add(en, zh, 'item', dbSlug(en));
  const terms = path.join(root, 'data/dict/terms.json'); if (fs.existsSync(terms)) for (const t of read('data/dict/terms.json')) add(t.en, t.zh, t.type || 'term', t.slug);
  const dir = path.join(root, 'kb/90-reference/poe2db');
  for (const f of fs.existsSync(dir) ? fs.readdirSync(dir) : []) {
    const m = fs.readFileSync(path.join(dir, f), 'utf8').split('\n', 1)[0].match(/^#\s*(.+?)\s*\/\s*(.+?)\s*$/);
    if (m) add(m[2], m[1], 'term', f.replace(/\.md$/, ''));
  }
  // PoE2DB lists new uniques as "name + base" (綠獠牙 聖域之劍 / Greentusk Sanctuary Sword): split off the known base name
  for (const e of [...map.values()]) {
    const w = e.en.split(' '); for (let i = 1; i < w.length; i++) {
      const base = map.get(norm(w.slice(i).join(' '))); if (!base || base.type !== 'item') continue; const name = w.slice(0, i).join(' ');
      for (const z of e.zh) for (const b of base.zh) if (z.endsWith(' ' + b)) add(name, z.slice(0, -b.length - 1), 'unique', dbSlug(name));
    }
  }
  return map;
}

/** Longest official zh name that the text before "(English)" ends with. */
function matchZh(entry, before) { let best = ''; for (const z of entry.zh) if (before.endsWith(z) && z.length > best.length) best = z; return best; }

/** Wrap 「繁中 (English)」 pairs in already escaped text. */
export function markNames(text, names) {
  return text.replace(PAIR, (all, zhRaw, enRaw) => {
    const en = enRaw.replace(/&#39;/g, "'").replace(/&amp;/g, '&'); const e = names.get(norm(en)); const enHtml = `<span class="en"> ${enRaw}</span>`; // the space is inside, so it disappears at a line break and in 只看中文 mode
    if (!e) return /^[A-Z]{1,4}$/.test(en) ? all : `${zhRaw}${/^(Act|Lv|Tier|T\d)/.test(en) ? ` (${enRaw})` : enHtml}`;
    const zhText = zhRaw.replace(/\s+$/, ''); const zh = matchZh(e, zhText) || zhText.split(/[\s・．·：]+/).pop(); const head = zhText.slice(0, zhText.length - zh.length);
    const t = e.type === 'lineage' ? 'support' : e.type;
    return `${head}${e.slug ? `<a class="nm n-${t}" href="https://poe2db.tw/tw/${e.slug}" target="_blank" rel="noopener">${zh}</a>` : `<span class="nm n-${t}">${zh}</span>`}${enHtml}`;
  });
}

/** Pairs whose English or Chinese half is not official: [{zh,en,why,official}] */
export function checkNames(text, names, allow = new Set()) {
  const out = []; const seen = new Set();
  for (const m of text.replace(/\*\*/g, '').matchAll(/([\u4e00-\u9fff][\u4e00-\u9fff・．·0-9 ]{0,14}?)\s*[（(]\s*`?([A-Z][A-Za-z'’ \-]{2,40}?)`?\s*[)）]/g)) {
    const zh = m[1].trim(); const en = m[2].trim(); const key = zh + '|' + en; if (seen.has(key)) continue; seen.add(key);
    const e = names.get(norm(en));
    if (!e) { if (!allow.has(norm(en))) out.push({ zh, en, why: 'en' }); continue; }
    if (!e.zh.size) continue; const last = zh.split(/[\s・．·]+/).pop();
    if (![...e.zh].some((z) => z.includes(last) || last.includes(z))) out.push({ zh: last, en, why: 'zh', official: [...e.zh].join(' / ') });
  }
  return out;
}
