// Reference pages built from data/dict/crafting.json (exported from PoB, see tools/pob-headless/export-crafting.mjs):
// what every rune / soul core / idol does in every slot, and what liquid emotions and essences add.
import path from 'node:path';
import { ROOT, DATA, KB, readJson, writeText } from './core.mjs';
import { loadPrices, refreshPrices } from './live-prices.mjs';

const SLOT = { weapon: '物理武器', bow: '弓', crossbow: '十字弓', spear: '長矛', quarterstaff: '細杖', 'one hand mace': '單手錘', 'two hand mace': '雙手錘', 'one hand sword': '單手劍', 'two hand sword': '雙手劍', sword: '劍', dagger: '匕首', trap: '陷阱', talisman: '魔符', caster: '法系武器', wand: '法杖', staff: '長杖', sceptre: '權杖', focus: '法器', armour: '所有防具', helmet: '頭盔', 'body armour': '胸甲', gloves: '手套', boots: '鞋子', buckler: '輕盾', targe: '圓盾', 'crest shield': '紋章盾', 'tower shield': '塔盾' };
const TABS = [
  ['武器', ['weapon', 'bow', 'crossbow', 'spear', 'quarterstaff', 'one hand mace', 'two hand mace', 'one hand sword', 'two hand sword', 'sword', 'dagger', 'trap', 'talisman']],
  ['胸甲', ['body armour']], ['頭盔', ['helmet']], ['手套', ['gloves']], ['鞋子', ['boots']], ['所有防具', ['armour']],
  ['盾與法器', ['buckler', 'targe', 'crest shield', 'tower shield', 'focus']],
  ['法系武器', ['caster', 'wand', 'staff', 'sceptre']],
];
const KIND = { Rune: '符文', SoulCore: '靈魂核心', Idol: '魔偶', AbyssalEye: '深淵邪眼', CongealedMist: '凝固迷霧' };
const FAMILY = [
  ['武器', ['One Hand Mace', 'Two Hand Mace', 'Bow', 'Crossbow', 'Wand', 'Staff', 'Trap', 'Quarterstaff', 'Spear', 'Sceptre']],
  ['防具', ['Body Armour', 'Helmet', 'Gloves', 'Boots', 'TowerShield', 'Buckler', 'Focus', 'Targe', 'CrestShield']],
  ['飾品與腰帶', ['Ring', 'Amulet', 'Belt', 'Quiver']],
];
const JEWELS = { Ruby: '紅玉', Emerald: '綠寶石', Sapphire: '藍玉', Diamond: '鑽石' };
const AFFIX = { Prefix: '前綴', Suffix: '後綴' };

const cell = (t) => t.replaceAll('|', '\\|').replaceAll('\n', ' ');
const line = (l) => cell(l.zh || l.en);
const lines = (m) => m.lines.map(line).join('；');
const name = (x) => (x.zh ? `${x.zh} (${x.en})` : x.en);
const table = (head, rows) => ['<!-- filter -->', `| ${head.join(' | ')} |`, `| ${head.map(() => '---').join(' | ')} |`, ...rows.map((r) => `| ${r.join(' | ')} |`)].join('\n');

export function genCrafting(root = ROOT) {
  const d = readJson(path.join(DATA, 'dict/crafting.json'));
  const prices = loadPrices(root);
  const price = (x) => { const key = [x.zh, x.en].find((k) => k && prices.ex(k) != null); return key ? { v: prices.ex(key), text: `<!--p:${key}--><!--/p-->` } : { v: -1, text: '—' }; };
  const source = '效果來自 Path of Building 2 收錄的 1.0 遊戲資料，中文取自國際服交易站的官方繁中詞綴；少數沒有官方對照的效果保留英文。合金效果取自 PoE2DB。價格來自 poe.ninja。';

  const augmentRows = (slots) => d.augments.filter((a) => slots.includes(a.slot)).map((a) => ({ a, p: price(a) }))
    .sort((x, y) => slots.indexOf(x.a.slot) - slots.indexOf(y.a.slot) || y.p.v - x.p.v || x.a.en.localeCompare(y.a.en))
    .map(({ a, p }) => [name(a), lines(a), [slots.length > 1 ? SLOT[a.slot] : '', KIND[a.type] || a.type, a.limit ? `限 ${a.limit}` : '', a.lvl > 1 ? `Lv ${a.lvl}` : ''].filter(Boolean).join('，'), p.text]);

  writeText(path.join(KB, '04-mechanics/runes-and-soul-cores-1.0.md'), `<!-- meta: updated=${prices.date}; version=1.0.1; time=查表用; for=想知道某個部位該插什麼的人 -->
<!-- 自動產生：node tools/cli.mjs gen-crafting -->

# 符文與靈魂核心對照表

同一顆符文插在不同部位，效果完全不同。先選部位，再用搜尋框找你要的效果，例如輸入「混沌抗性」「攻擊速度」「精魂」。

> [!TIP] 三個省錢重點
> 1. 符文 **可以直接覆蓋**，舊的會消失。先插便宜的用，之後再換好的。
> 2. 標「限 1」的，全身只能有一顆。
> 3. 價格是 <!--p:@date-->${prices.date}<!--/p--> 國際服快照，「—」代表交易所沒有成交資料。

共 ${new Set(d.augments.map((a) => a.en)).size} 種。空插槽用 **巧匠石 (Artificer's Orb)** 開。

**玩召喚要分清楚兩個詞：** 「友方」包含你的召喚物。「盟友」只指馴服的野獸和狼群，對骷髏和幽魂沒有用。

**一般最多幾孔：** 胸甲和雙手武器 2 孔，頭盔、手套、鞋子、單手武器和盾牌 1 孔。有些底材掉落時就多 1 孔，汙染也可能多 1 孔。

<!-- tabs: augment-slot -->
${TABS.map(([t, s]) => `<!-- tab: ${t} -->\n\n${table(['名稱', '效果', '種類與限制', '價格'], augmentRows(s))}\n`).join('\n')}
<!-- /tabs -->

## 資料來源

${source}
`);

  const emotionRows = (radius, jewels) => d.emotions.filter((e) => e.radius === radius && e.mods.length).map((e) => ({ e, p: price(e) })).sort((a, b) => a.p.v - b.p.v)
    .map(({ e, p }) => [name(e), ...jewels.map((j) => e.mods.filter((m) => m.jewel === j).map((m) => `${AFFIX[m.kind] || m.kind}：${lines(m)}`).join('<br>') || '—'), p.text]);
  const radiusJewels = [...new Set(d.emotions.filter((e) => e.radius).flatMap((e) => e.mods.map((m) => m.jewel)))];
  const ancient = emotionRows(true, radiusJewels);
  const alloys = readJson(path.join(DATA, 'dict/alloys.json'), []);
  const alloyRows = alloys.flatMap((a) => a.mods.map((m) => [m.slot, m.lines.map(cell).join('；'), name(a), price(a).text])).sort((a, b) => a[0].localeCompare(b[0], 'zh-Hant'));
  // essences PoB does not know yet (1.0.1), and the ones it lists without a modifier: take the text of the item card ("部位: 詞綴")
  const cards = readJson(path.join(DATA, 'dict/currency.json'), []).filter((c) => /\bEssence\b/.test(c.en));
  const fromCard = (c) => { const [slot, text] = c.lines.slice(1).join('').split(/:\s*(.*)/s); const t = cell(text || slot); return { zh: c.zh, en: c.en, cells: [/武器|長杖|法杖|裝備/, /裝備|胸甲|頭部|手套|長靴|盾/, /裝備|戒指|項鍊|腰帶/].map((re) => (re.test(slot) ? t : '—')) }; };
  const known = new Set(d.essences.filter((e) => e.mods.length).map((e) => e.en));
  const extra = new Map(cards.filter((c) => !known.has(c.en) && c.lines.length > 1).map((c) => [c.en, fromCard(c)]));
  const essences = [...d.essences, ...[...extra.values()].filter((x) => !d.essences.some((e) => e.en === x.en)).map((x) => ({ ...x, mods: [] }))];
  const essenceRows = essences.map((e) => (extra.has(e.en) ? [name(e), ...extra.get(e.en).cells, price(e).text] : [name(e), ...FAMILY.map(([, slots]) => { const l = [...new Set(e.mods.filter((m) => slots.includes(m.slot)).map(lines).filter(Boolean))]; return l.length ? l.slice(0, 3).join('<br>') + (l.length > 3 ? '<br>…' : '') : '—'; }), price(e).text]));

  writeText(path.join(KB, '04-mechanics/emotions-and-essences-1.0.md'), `<!-- meta: updated=${prices.date}; version=1.0.1; time=查表用; for=想自己做珠寶或裝備的人 -->
<!-- 自動產生：node tools/cli.mjs gen-crafting -->

# 合金、液態情感、精髓對照表

這三種材料都能 **指定** 一條詞綴，是最便宜的客製化方式。

## 合金：指定一條裝備詞綴

合金點在 **稀有裝備** 上，會隨機移除一條詞綴，再加上表裡這條保證的工藝詞綴。工藝詞綴一件裝備只能有一條。

> [!TIP] 怎麼避免弄掉好詞綴
> 先看 **被移除的那一邊**：背包啟動 **左旋結晶之兆** 只移除前綴（<!--p:左旋結晶之兆--><!--/p-->），**右旋結晶之兆** 只移除後綴（<!--p:右旋結晶之兆--><!--/p-->）。便宜裝備不必用，失敗就再買一件。

${table(['部位', '保證詞綴', '合金', '價格'], alloyRows)}

## 液態情感：指定一條珠寶詞綴

拿液態情感點在 **稀有的一般珠寶** 上，會隨機移除一條詞綴，再加上表裡這條 **保證** 出現的詞綴。

> [!TIP] 三色珠寶套組
> **增幅液態憂鬱 (Potent Liquid Melancholy)** 能讓紅玉附加虛弱、綠寶石附加致盲、藍玉附加元素曝曬。三種顏色都鑲著時才會生效，一套材料約 <!--p:增幅液態憂鬱*3--><!--/p-->。

${table(['液態情感', '紅玉', '綠寶石', '藍玉', '價格'], emotionRows(false, ['Ruby', 'Emerald', 'Sapphire']))}
${ancient.length ? `
## 時迭珠寶用的遠古情感

遠古系列只能點在 **時迭珠寶** 上，效果作用於珠寶半徑內的天賦。

${table(['液態情感', ...radiusJewels.map((j) => JEWELS[j] || j), '價格'], ancient)}
` : ''}
## 精髓：指定一條裝備詞綴

低階、一般、高階精髓點在 **魔法裝備** 上，會升成稀有並加上保證詞綴。**完美** 精髓點在稀有裝備上，會先隨機移除一條。同一格列出不同部位的不同數值。

${table(['精髓', ...FAMILY.map(([t]) => t), '價格'], essenceRows)}

## 資料來源

${source}
`);

  const r = refreshPrices(root);
  return { augments: d.augments.length, emotions: d.emotions.length, essences: essences.length, prices: r.tokens, unknown: r.unknown };
}
