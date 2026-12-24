// The small cards that open when a reader taps a name: official Chinese text of gems, unique items, passives and game terms.
// Sources: data/dict/gems.json (sync-gems), uniques.json (sync-uniques), currency.json (sync-currency), keywords.json (sync-keywords),
// data/tree/nodes-zh.json (sync-tree). The pages hold only an id (data-card="g:Detonate"); the texts are in assets/cards-<kind>.js.
import fs from 'node:fs';
import path from 'node:path';
import { keywordList } from './gen-keywords.mjs';

export const cardKey = (s) => String(s).toLowerCase().replace(/&#39;|’/g, "'").trim();
const CJK = '\\u4e00-\\u9fff';
/** Easier to read: 增加(30—50)%魔力 -> 增加 30–50% 魔力 */
export const tidy = (s) => String(s)
  .replace(/<<support_context_\w+>>|&lt;&lt;support_context_\w+&gt;&gt;/g, '').replace(/(?:&lt;|<)\/?span[\s\S]*?(?:&gt;|>)/g, '')
  .replace(/\[?\b[A-Za-z]+\|([^\]|\[]*?)\]/g, '$1').replace(/\[?\b(?:Projectiles|ElementalDamage|NecroticPoison)\|/g, '')
  .replace(new RegExp(`\\[([${CJK}]+)\\]`, 'g'), '$1').replace(/\]\.$/, '')
  .replace(/metres per Second/g, '公尺／秒').replace(/\(\(?(\d+)(?:—(\d+)\))? Times\)/g, (_, a, b) => `(${b && b !== '0' ? `${a}–${b}` : a} 次)`)
  .replace(/\((-?[\d.]+)—(-?[\d.]+)\)/g, (_, a, b) => (a.startsWith('-') || b.startsWith('-') ? `${a.replace('-', '−')} 到 ${b.replace('-', '−')}` : `${a}–${b}`))
  .replace(/(^|[^\d.])-(?=\d)/g, '$1−')
  .replace(new RegExp(`(?<=[${CJK}])(?=[+−]?\\d)`, 'g'), ' ').replace(new RegExp(`(?<=\\d%?|%)(?=[${CJK}])`, 'g'), ' ')
  .replace(new RegExp(`(?<=[${CJK}，。、：；]) (?=[${CJK}])`, 'g'), '').replace(/ {2,}/g, ' ').trim();

/** Lines that PoE2DB still shows in English on the Chinese card (new since a patch); our own translation. "" drops a line that is out of date. */
const LATE = new Map([
  ['Break Armour equal to (0—20)% of Poison damage', '破甲，數值等同中毒傷害的(0—20)%'],
  ['Consumes 10 Energy per 0.1 seconds of Base Skill Attack Time of Socketed Attacks to create a visage which uses that Attack', '鑲嵌的攻擊技能，基礎攻擊時間每0.1秒消耗10能量，創造一個使用該攻擊的幻影'],
  ['Each Poison affecting enemies you kill is Spread to (3—5) enemies within metres', '擊殺中毒的敵人時，每一層中毒會擴散至(1.6—1.8)公尺內的(3—5)名敵人'],
  ['擊殺敵人時，每一影響的中毒都會擴散至(1.6—1.8)公尺範圍內的一名敵人', ''],
]);
export const gemText = (s) => (/\[DNT/.test(s) ? '' : tidy(LATE.has(s) ? LATE.get(s) : s));

const read = (root, p) => { const f = path.join(root, p); return fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8')) : null; };
const KIND = { support: '輔助寶石', lineage: '族裔輔助', skill: '技能寶石', spirit: '精魂寶石' };

function gemCard(g) {
  const p = g.props; const support = g.kind === 'support' || g.kind === 'lineage'; const facts = [];
  if (support) {
    if (g.tier) facts.push(`階級 ${g.tier}${g.ilvl ? `，${g.ilvl} 級區域起掉落` : ''}`); if (p['類別']) facts.push(`類別 ${p['類別']}`); if (p['消耗加成']) facts.push(`技能消耗 ${p['消耗加成']}`); if (p['額外保留']) facts.push(`額外保留 ${p['額外保留']}`);
    const need = g.needs.map((x) => x.match(/^輔助需求 (.+)$/)?.[1]).filter(Boolean); if (need.length) facts.push(`需求 ${need.join('、')}`);
  } else {
    const lv = p['等級']?.match(/\d+/)?.[0]; const char = g.needs.map((x) => x.match(/等級 \(?(\d+)/)?.[1]).find(Boolean); if (lv && +lv > 1) facts.push(`寶石 ${lv} 級起${char ? `，角色 ${char} 級` : ''}`);
    for (const k of ['消耗', '保留', '冷卻時間', '施放時間', '攻擊時間', '附加攻擊時間', '暴擊率', '攻擊傷害']) if (p[k]) facts.push(`${k} ${p[k].replace('基礎的 ', '')}`);
    const weapon = g.needs.find((x) => !/等級|輔助需求/.test(x)); if (weapon) facts.push(`需要 ${weapon}`);
  }
  const lines = [gemText(g.desc), ...g.parts.flatMap((x) => x.stats.map(gemText).filter((s) => /[\u4e00-\u9fff]/.test(s)).map((s) => (x.name && x.name !== g.zh ? `${x.name}：` : '') + s))];
  const q = [...new Set(g.quality.map(gemText))].filter((s) => /[\u4e00-\u9fff]/.test(s)); if (q.length && !support) lines.push('品質：' + q.join('；'));
  return { sub: [KIND[g.kind], g.type !== '輔助' && g.type, ...g.tags.filter((t) => t !== '族裔')].filter(Boolean).join('、'), facts: tidy(facts.join(' · ')), lines: lines.filter(Boolean).flatMap((l) => l.split('\n')).map(tidy) };
}

/** Map: English name (cardKey) -> [{ id, kind, zh, en, sub, facts, lines, foot }] */
export function loadCards(root) {
  const map = new Map(); const add = (c) => { const k = cardKey(c.en); (map.get(k) || map.set(k, []).get(k)).push(c); };
  const itemZh = new Map((read(root, 'data/dict/items.json') || []).map((x) => [x.en, x.zh]));
  for (const g of read(root, 'data/dict/gems.json') || []) add({ id: 'g:' + g.slug, kind: 'gem', zh: g.zh, en: g.en, ...gemCard(g) });
  for (const u of read(root, 'data/dict/uniques.json') || []) add({ id: 'u:' + u.slug, kind: 'unique', zh: u.zh, en: u.en, sub: `傳奇、${u.baseZh}、${u.kind}`, facts: u.req ? tidy('需求：' + u.req.replace(/,\s*/g, '，')) : '', lines: [...u.implicit, ...u.mods].map(tidy) });
  const SHOW = ['需求', '僅限', '最小詞綴等級', '最大物品等級'];
  for (const c of read(root, 'data/dict/currency.json') || []) add({ id: 'c:' + c.slug, kind: 'item', zh: c.zh, en: c.en, sub: c.kind, facts: tidy(SHOW.filter((k) => c.props[k]).map((k) => `${k}：${c.props[k]}`).join(' · ')), lines: c.lines.map(tidy) });
  // passives with the same name (two "Careful Planning") share one card
  const nodes = new Map(); const put = (n, who) => { const k = n.en; const e = nodes.get(k) || nodes.set(k, { zh: n.zh, en: n.en, kind: n.kind, asc: n.asc, sets: [], recipe: n.recipe }).get(k); const t = n.s.join('\n'); const old = e.sets.find((x) => x.t === t); if (!old) e.sets.push({ t, s: n.s, who }); e.recipe ||= n.recipe; };
  for (const n of Object.values(read(root, 'data/tree/nodes-zh.json') || {})) if (n.kind !== 'small') put(n, '');
  for (const [c, l] of Object.entries(read(root, 'data/tree/class-overrides.json') || {})) for (const n of Object.values(l)) if (n.isNotable && n.zh) put({ en: n.name, zh: n.zh, kind: 'notable', s: n.zhStats }, c);
  const CLASS = { Shadow: '暗影刺客', Monk: '僧侶', Witch: '女巫', Sorceress: '女術者', Duelist: '決鬥者', Mercenary: '傭兵', Warrior: '戰士', Marauder: '野蠻人', Huntress: '女獵人', Ranger: '遊俠', Druid: '德魯伊', Templar: '聖堂武僧' };
  for (const n of nodes.values()) {
    const sub = n.asc ? '昇華天賦' : n.kind === 'keystone' ? '關鍵天賦' : '核心天賦'; const many = n.sets.length > 1;
    add({ id: 'n:' + n.en.replace(/['’]/g, '').replace(/ /g, '_'), kind: 'passive', zh: n.zh || n.en, en: n.en, sub, facts: '', lines: n.sets.flatMap((x) => [...(many ? [x.who ? `【${CLASS[x.who] || x.who}起點附近的版本】` : '【一般版本】'] : []), ...x.s.map(tidy)]), foot: n.recipe ? '項鍊塗油：' + n.recipe.map((r) => itemZh.get(r) || r).join('、') : '' });
  }
  if (fs.existsSync(path.join(root, 'data/dict/keywords.json'))) for (const k of keywordList(root)) add({ id: 'k:' + k.id, kind: 'term', zh: k.zh, en: k.en, sub: '', facts: '', lines: k.text.split('\n') });
  return map;
}

const WANT = { item: ['item'], support: ['gem'], lineage: ['gem'], skill: ['gem'], spirit: ['gem'], unique: ['unique'], notable: ['passive', 'term'], asc: ['passive'], term: ['term'] };
/** The card for an English name, given the type that names.mjs found for it. */
export const findCard = (cards, en, type) => { const l = cards.get(cardKey(en)); if (!l) return null; for (const k of WANT[type] || []) { const c = l.find((x) => x.kind === k); if (c) return c; } return null; };

const TITLE = { gem: '寶石', unique: '傳奇', item: '通貨與材料', passive: '天賦' };
const all = (cards) => [...cards.values()].flat().filter((c) => TITLE[c.kind]);
/** Rows for the site search: "@" + card id opens the card in place. */
export const cardIndex = (cards) => all(cards).map((c) => ['@' + c.id, TITLE[c.kind], `${c.zh} (${c.en})`, '']);

/** One script per kind; the id without its first two letters is the PoE2DB page. prices: loadPrices() */
export function cardScripts(cards, prices) {
  const files = { g: {}, u: {}, n: {}, c: {} };
  const price = (c) => { const x = c.kind !== 'passive' && prices?.find(c.en); if (!x || x.value == null) return ''; const many = x.listings != null; return `參考價 ${prices.text(x)}${x.change7d != null ? `，7 天 ${x.change7d > 0 ? '+' : ''}${x.change7d.toFixed(0)}%` : ''}${many ? `，${x.listings >= 10000 ? '一萬件以上' : x.listings + ' 件'}在賣` : ''}（${prices.date.slice(5)}）`; };
  for (const c of all(cards)) files[c.id[0]][c.id.slice(2)] = [c.zh, c.en, c.sub, c.facts, c.lines, c.foot || '', price(c)];
  return Object.entries(files).map(([k, v]) => [`assets/cards-${k}.js`, `window.POE_CARDS_${k}=${JSON.stringify(v)};\n`]);
}
